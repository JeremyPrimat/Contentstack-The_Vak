#!/usr/bin/env node
/**
 * Behavioral personalization on Vak Snow (Personalize project "Vak Snow"):
 *   - custom attribute `category_views`: category pages (Jackets, Goggles…) the visitor opened,
 *     counted by the front end (CategoryTracker, cookie vak_category_views) and sent as a live attribute;
 *   - audience "Snow enthusiasts": category_views > 1 (2 visits), OR ?audience=snow-enthusiast (demo fallback);
 *   - segmented experience "Snow home hero" with one variant "Snow enthusiasts";
 *   - the Vak Snow home (page "/") gets an entry variant whose hero speaks to enthusiasts, in 4 languages, published.
 * Idempotent (matched by name). Uses the Contentstack CLI session (`csdx auth:login`).
 *
 *   node scripts/personalize-snow-enthusiasts.cjs
 */
const fs = require("fs");
const path = require("path");
const U = require(path.join(process.env.HOME, ".npm-global/lib/node_modules/@contentstack/cli/node_modules/@contentstack/cli-utilities"));

const ENV = fs.readFileSync(path.join(__dirname, "..", ".env.local"), "utf8");
const PROJECT = ENV.match(/^VAK_SNOW_PERSONALIZE_PROJECT_UID=(.+)$/m)[1].trim();
const API_KEY = ENV.match(/^VAK_SNOW_API_KEY=(.+)$/m)[1].trim();
const HOME_UID = "blt00c6c7414ceb3ba3";
const EXPERIENCE = "Snow home hero";
const AUDIENCE = "Snow enthusiasts";

let auth;
async function req(base, method, p, body, extra = {}) {
  const res = await fetch(base + p, { method, headers: { "Content-Type": "application/json", ...auth, ...extra }, body: body && JSON.stringify(body) });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${p} → ${res.status} ${text}`);
  return text ? JSON.parse(text) : null;
}
const p13n = (method, p, body) => req("https://personalize-api.contentstack.com", method, p, body, { "x-project-uid": PROJECT });
const cma = (method, p, body, version) => req("https://api.contentstack.io/v3", method, p, body, { api_key: API_KEY, ...(version ? { api_version: version } : {}) });

// Hero shown to snow enthusiasts (first slide replaced, second slide kept).
const HERO = {
  "en-us": { eyebrow: "Picked for you", heading: "Back for more? The cold front is yours.", subheading: "You keep coming back to our jackets and goggles. Here is the kit our crew packs for a powder weekend.", cta: "Shop the powder kit" },
  "fr-fr": { eyebrow: "Choisi pour toi", heading: "Encore toi ? Le front froid est à toi.", subheading: "Tu reviens sans cesse vers nos vestes et nos masques. Voici ce que l'équipe emporte pour un week-end de poudreuse.", cta: "Voir le kit poudreuse" },
  "it-it": { eyebrow: "Scelto per te", heading: "Ancora tu? Il fronte freddo è tuo.", subheading: "Continui a tornare sulle nostre giacche e maschere. Ecco cosa mette in valigia la crew per un weekend di neve fresca.", cta: "Scopri il kit neve fresca" },
  "es-es": { eyebrow: "Elegido para ti", heading: "¿Otra vez tú? El frente frío es tuyo.", subheading: "Vuelves una y otra vez a nuestras chaquetas y máscaras. Esto es lo que el equipo lleva para un finde de nieve polvo.", cta: "Ver el kit de nieve polvo" },
};

async function main() {
  await U.managementSDKClient({ host: "api.contentstack.io" });
  const oauth = U.configHandler.get("oauthAccessToken");
  auth = oauth ? { authorization: `Bearer ${oauth}` } : { authtoken: U.configHandler.get("authtoken") };

  // 1. Attribute
  let attr = (await p13n("GET", "/attributes")).find((a) => a.key === "category_views");
  if (!attr) attr = await p13n("POST", "/attributes", { name: "Category page views", key: "category_views", description: "Category pages (Jackets, Goggles…) the visitor opened on the brand site, counted in the front end" });
  console.log(`attribute category_views: ${attr.uid}`);

  // 2. Audience
  const definition = {
    __type: "RuleCombination",
    combinationType: "OR",
    rules: [
      { __type: "Rule", attribute: { __type: "CustomAttributeReference", ref: attr.uid }, attributeMatchCondition: "NUMBER_GREATER_THAN", attributeMatchOptions: { __type: "NumberMatchOptions", value: 1 }, invertCondition: false },
      { __type: "Rule", attribute: { __type: "PresetAttributeReference", ref: "QUERY_PARAMETERS" }, attributeMatchCondition: "JSON_MATCH", attributeMatchOptions: { __type: "JSONMatchOptions", pointer: "/audience", matchCondition: "STRING_EQUALS", matchOptions: { __type: "StringMatchOptions", value: "snow-enthusiast" }, invertCondition: false }, invertCondition: false },
    ],
  };
  let audience = (await p13n("GET", "/audiences")).find((a) => a.name === AUDIENCE);
  if (!audience) audience = await p13n("POST", "/audiences", { name: AUDIENCE, description: "Opened at least 2 category pages (Jackets, Goggles…), or ?audience=snow-enthusiast (demo fallback)", definition });
  console.log(`audience ${AUDIENCE}: ${audience.uid}`);

  // 3. Experience, activated
  let exp = (await p13n("GET", "/experiences")).find((e) => e.name === EXPERIENCE);
  if (!exp) exp = await p13n("POST", "/experiences", { name: EXPERIENCE, description: "Home hero for visitors who keep browsing snow gear", __type: "SEGMENTED" });
  const versions = await p13n("GET", `/experiences/${exp.uid}/versions`);
  if (!versions.some((v) => v.status === "ACTIVE")) {
    const variants = [{ __type: "SegmentedVariant", name: AUDIENCE, audiences: [audience.uid], audienceCombinationType: "OR" }];
    const draft = versions.find((v) => v.status === "DRAFT");
    if (draft) await p13n("PUT", `/experiences/${exp.uid}/versions/${draft.uid}`, { status: "ACTIVE", variants });
    else await p13n("POST", `/experiences/${exp.uid}/versions`, { status: "ACTIVE", variants });
  }
  for (let i = 0; i < 20; i++) {
    exp = await p13n("GET", `/experiences/${exp.uid}`);
    if (exp._cms?.variants?.["0"]) break;
    await new Promise((r) => setTimeout(r, 3000));
  }
  const variantUid = exp._cms.variants["0"];
  console.log(`experience ${EXPERIENCE}: shortUid ${exp.shortUid}, CMS variant ${variantUid}`);

  // 4. Variant group linked to the page content type
  const group = (await cma("GET", "/variant_groups")).variant_groups.find((g) => g.uid === exp._cms.variantGroup);
  if (!group.content_types.some((c) => c.uid === "page")) {
    await cma("PUT", `/variant_groups/${group.uid}`, { name: group.name, content_types: [...group.content_types, { uid: "page", status: "linked" }] });
    console.log(`variant group ${group.uid} linked to page`);
  }

  // 5. Home entry variant per locale (sections with the enthusiast hero), published
  for (const [locale, t] of Object.entries(HERO)) {
    const base = (await cma("GET", `/content_types/page/entries/${HOME_UID}?locale=${locale}&include_fallback=true`)).entry;
    const sections = JSON.parse(JSON.stringify(base.sections));
    const hero = sections.find((s) => s.hero_carousel).hero_carousel;
    const slide = hero.slides[0];
    Object.assign(slide, { eyebrow: t.eyebrow, heading: t.heading, subheading: t.subheading });
    slide.cta = { ...slide.cta, label: t.cta, link: { href: "/jackets", title: t.cta } };
    // Asset fields are saved as UIDs (the CMA returns them expanded).
    const assetsToUids = (node) => {
      if (Array.isArray(node)) return node.map(assetsToUids);
      if (!node || typeof node !== "object") return node;
      if (node.uid && node.content_type && node.filename) return node.uid;
      return Object.fromEntries(Object.entries(node).map(([k, v]) => [k, assetsToUids(v)]));
    };
    const payload = assetsToUids(sections);
    const saved = await cma("PUT", `/content_types/page/entries/${HOME_UID}/variants/${variantUid}?locale=${locale}`, {
      entry: { sections: payload, _variant: { _change_set: ["sections"] } },
    });
    await cma("POST", `/content_types/page/entries/${HOME_UID}/publish`, {
      entry: { environments: ["development"], locales: [locale], variants: [{ uid: variantUid, version: saved.entry._version }] },
      locale,
    }, "3.2");
    console.log(`home variant ${locale}: saved + published`);
  }
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
