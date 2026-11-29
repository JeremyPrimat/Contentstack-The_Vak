#!/usr/bin/env node
/**
 * Mirrors what is published on `development` (production) to the `preview` environment of a stack,
 * version for version: entries (per locale), entry variants (Personalize) and assets.
 *
 * Why: Timeline previews an environment's publish state at a date. With nothing published on `preview`,
 * "today" was an empty site (404); only the entries of a scheduled release existed on 1 January.
 *
 *   node scripts/mirror-to-preview.cjs            # Vak Snow
 *   SITE=SURF node scripts/mirror-to-preview.cjs  # another stack (needs its own preview environment)
 *   node scripts/mirror-to-preview.cjs --dry-run
 */
const fs = require("fs");
const path = require("path");
const U = require(path.join(process.env.HOME, ".npm-global/lib/node_modules/@contentstack/cli/node_modules/@contentstack/cli-utilities"));

const SITE = (process.env.SITE || "SNOW").toUpperCase();
const ENV = fs.readFileSync(path.join(__dirname, "..", ".env.local"), "utf8");
const API_KEY = ENV.match(new RegExp(`^VAK_${SITE}_API_KEY=(.+)$`, "m"))[1].trim();
const DRY = process.argv.includes("--dry-run");
const FROM = "development";
const TO = "preview";

let headers;
async function cma(method, p, body, version) {
  const res = await fetch("https://api.contentstack.io/v3" + p, {
    method,
    headers: { ...headers, ...(version ? { api_version: version } : {}) },
    body: body && JSON.stringify(body),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(`${method} ${p} → ${res.status} ${JSON.stringify(json).slice(0, 300)}`);
  return json;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  await U.managementSDKClient({ host: "api.contentstack.io" });
  const oauth = U.configHandler.get("oauthAccessToken");
  headers = { api_key: API_KEY, "Content-Type": "application/json", ...(oauth ? { authorization: `Bearer ${oauth}` } : { authtoken: U.configHandler.get("authtoken") }) };

  const envs = (await cma("GET", "/environments")).environments;
  const from = envs.find((e) => e.name === FROM);
  if (!envs.some((e) => e.name === TO)) throw new Error(`No "${TO}" environment on this stack`);
  const locales = (await cma("GET", "/locales")).locales.map((l) => l.code);
  let count = 0;

  // Assets published on development
  for (let skip = 0; ; skip += 100) {
    const { assets } = await cma("GET", `/assets?include_publish_details=true&limit=100&skip=${skip}`);
    for (const a of assets) {
      const pub = (a.publish_details || []).filter((d) => d.environment === from.uid);
      if (!pub.length) continue;
      const locs = [...new Set(pub.map((d) => d.locale))];
      if (!DRY) await cma("POST", `/assets/${a.uid}/publish`, { asset: { environments: [TO], locales: locs } });
      count++;
    }
    if (assets.length < 100) break;
  }
  console.log(`assets: ${count}`);

  // Entries: the version published on development, per locale
  const cts = (await cma("GET", "/content_types?limit=100")).content_types.map((c) => c.uid);
  let entries = 0;
  for (const ct of cts) {
    for (const locale of locales) {
      const { entries: list } = await cma("GET", `/content_types/${ct}/entries?locale=${locale}&include_publish_details=true&limit=100`);
      for (const e of list) {
        if (e.locale !== locale) continue; // not localized in this locale (fallback copy)
        const pub = (e.publish_details || []).find((d) => d.environment === from.uid && d.locale === locale);
        if (!pub) continue;
        if (!DRY) {
          await cma("POST", `/content_types/${ct}/entries/${e.uid}/publish?locale=${locale}`, {
            entry: { environments: [TO], locales: [locale] },
            locale,
            version: pub.version,
          });
          await sleep(120);
        }
        entries++;
        console.log(`${ct}/${e.title} [${locale}] v${pub.version}`);
      }
    }
  }
  console.log(`entries: ${entries}`);

  // Entry variants (Personalize) of the content types linked to variant groups
  const groups = (await cma("GET", "/variant_groups")).variant_groups;
  const variantCts = [...new Set(groups.flatMap((g) => g.content_types.map((c) => c.uid)))];
  let variants = 0;
  for (const ct of variantCts) {
    const { entries: list } = await cma("GET", `/content_types/${ct}/entries?locale=en-us&limit=100`);
    for (const e of list) {
      for (const locale of locales) {
        const res = await cma("GET", `/content_types/${ct}/entries/${e.uid}/variants?locale=${locale}`).catch(() => ({ entries: [] }));
        for (const v of res.entries || []) {
          const uid = v._variant?._uid || v.uid;
          if (!DRY) {
            await cma("POST", `/content_types/${ct}/entries/${e.uid}/publish`, {
              entry: { environments: [TO], locales: [locale], variants: [{ uid, version: v._version }] },
              locale,
            }, "3.2");
            await sleep(120);
          }
          variants++;
          console.log(`variant ${ct}/${e.title} [${locale}] ${uid} v${v._version}`);
        }
      }
    }
  }
  console.log(`variants: ${variants}`);
  console.log(DRY ? "Dry run: nothing published." : `Mirrored ${FROM} → ${TO}.`);
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
