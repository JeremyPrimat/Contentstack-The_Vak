# Demo runbook — The Vak on Contentstack (panel, 1 December)

About 15 minutes inside the 40-minute presentation. One story, mostly on **Vak Snow**: a site the marketer edits visually, that reacts to the visitor, schedules New Year content, and gets reviewed by an agent. Everything below was tested in a browser on 29 November.

## 0. Before the panel (the day itself, ~5 min)

1. **Reset the content.** In a terminal:
   ```bash
   node scripts/demo-reset.cjs
   ```
   It puts the Vak Snow home carousel back (Demand agent), resets the Polaris guide and deletes campaigns drafted by the Campaign Builder. It publishes to `development` and `preview`.
2. **Reset the visitor** in the browser window you present from: open each URL once (it clears the engagement counters and the Personalize visitor, then redirects to the home):
   - https://the-vak.contentstackapps.com/?reset-demo
   - https://vak-snow.contentstackapps.com/?reset-demo
3. **Sign in** to https://app.contentstack.com (organisation *JeremyP Partner Engineer*).
4. **Open the tabs**, in this order:

| Tab | URL | What it shows at the start |
|---|---|---|
| 1 | https://the-vak.contentstackapps.com | Group home, banner "Riding from France? Come and see us at The Vak Biarritz and Nice." |
| 2 | https://vak-snow.contentstackapps.com | Snow production home, hero "Flat country, steep ambitions.", same France banner; the hero button is "Shop jackets" (A) or "Beat the Cold" (B), drawn at random by the A/B test |
| 3 | https://vak-snow-preview.contentstackapps.com | Snow **preview** site, "Start Editing" button bottom right |
| 4 | Agent OS → project The Vak → Agents → **Vak SEO Reviewer** → **Executions** | Finished runs (78/100) |

The banner comes from your IP (France). From another country you'll see that country's store, or the base text "Free lens swap on every goggle this winter." if not NL/FR/IT/ES.

## 1. Group site — multi-brand, multi-market, multi-language (1–2 min)

Tab 1, no URL parameter.
- The top banner **"Riding from France? …"** is visible immediately (Personalize, audience "Visitors in France", by IP).
- Three brand cards (Surf, Skate, Snow): one group, one stack per brand, one codebase.
- Click **FR**, then **IT** in the header: same page in four languages; the market banner follows the visitor, not the language.
- Click **Vak Snow → Visit the site →** (or switch to tab 2).

> "Four sites, one codebase, four stacks. A new brand is a stack clone plus a Launch project."

## 2. Vak Snow — main demo vehicle

Tab 2: same France banner (Vak Snow has its own Personalize project), hero **"Flat country, steep ambitions."**

## 3. Content Cloud — visual operations (3–4 min)

Tab 3, the **preview site** (production never shows edit buttons or edit tags).
1. Click **Start Editing** (bottom right) → the home opens **directly in Visual Builder**, environment `preview`.
2. **Select a whole block:** click the **empty space at the top of a section**, e.g. just above the "Shop by category" heading (clicking the heading itself selects the heading field). The block gets a purple outline, the label "Page : Category tiles (Shop by category)" and its toolbar (move up/down, delete).
3. **Add a block:** click the **"+"** on the edge of the selected block → **Add Block** opens with **preview images** of each block and categories (Heroes and campaigns / Products and categories / Brand and stores).
4. Pick one to show it, then **Cancel** (or delete it from the toolbar). Don't save.

> "Developers build the blocks once; marketers compose pages visually, with real previews, without a ticket."

## 4. Data Cloud — seen from the front end (2 min)

Tab 2 (production, fresh visitor after step 0.2).
1. **Geo, already visible:** the France banner.
2. **Behaviour:** open **Jackets** (`/jackets`), back to the home, then **Goggles** (`/goggles`), back to the home.
   From the 2nd category visit, the hero becomes **"Back for more? The cold front is yours."** with **Shop the powder kit**, and the France banner stays.
3. How: each category page view increments a counter (first-party cookie `vak_category_views`) sent to Personalize as the attribute `category_views`; the audience **"Snow enthusiasts"** matches from 2 visits; the experience **"Snow home hero"** serves its variant of the home entry.

4. **A/B test:** Personalize → project Vak Snow → **Hero CTA test** (A/B Test, Active). Variants **A - Shop jackets (control)** / **B - Beat the Cold (Polaris)**, 50/50, metric **hero_cta_click** (sent by the site on hero CTA clicks), target Everyone. **Analytics** shows the conversion rate per variant (40 simulated visitors, 20/20) and "No significant statistical information yet". B's copy was proposed by Polaris in Visual Builder and written in the variant in Visual Builder (subheading) and via the CMA (button label, see FRICTION_LOG 47).

> "No form, no login: behaviour decides the hero. On an e-commerce site, +1 to 2 % conversion from relevance like this is significant revenue. In production the score would come from the CDP (Lytics)."

## 5. Timeline — 1 January + audience (2 min)

In Visual Builder (tab 3):
1. Bottom centre, switch from **Editor** to **Timeline**. The top bar shows **Today → 1 Jan 2027**. On **Today**, the campaign banner (scroll down) is the live **Cyber Week** one: "Cyber Week: kit up before the cold front.", CTA **Shop Cyber Week**.
2. Click **1 Jan 2027** → scroll to the campaign banner: **"New Year Snow · from 1 January"**, **"New year, first tracks. Start it in the mountains."**, CTA **Shop the New Year drop** (release **"New Year Snow"**, scheduled 1 Jan 2027 00:00 UTC).
3. Right edge, click the **Audiences** icon → **Segmented Experience** → **Audiences**: tick **Snow enthusiasts** (and **Visitors in France**) → close the panel (arrow on its left edge).
   The page now shows the France banner, the hero **"Back for more? The cold front is yours."** and, further down, the New Year banner.
   Tip: if only one audience is applied (e.g. no France banner), click **Today** then **1 Jan 2027** again to reload with both.
4. Click **Today** → the banner goes back to Cyber Week.

> "Today the home runs Cyber Week; on January 1st the release swaps it for the New Year drop, nobody up at midnight. What will a snow-interest visitor in France see on New Year's Day? Scheduled content and audiences, previewed before it exists."

Audience preview also works in **Editor** mode: variant picker **[Base Entry]** → **Snow home hero → Snow enthusiasts** (blue bar "You are viewing the Snow enthusiasts entry variant"; the page reloads once).

## 6. Polaris / Agent OS — on-demand SEO review (2–3 min)

In Visual Builder, open **Polaris** (✦ top right; it shows "Page: Vak Snow home").
1. Type `@vak_seo` → pick **Vak SEO Reviewer** → add "Review this page." → Enter.
2. The form is prefilled with **Page URL path `/`** → **Continue** → 3 tools "Ready, Runs as you" → **Execute**.
3. While it runs (about a minute, 11 steps), switch to **tab 4** → open the latest finished run: score **78/100**, the 3 biggest issues (stronger buyer keywords in the meta title/description, hero image alt text, internal links concentrated on /jackets) and ready-to-paste metadata, e.g.
   - Meta title: *Vak Snow Jackets & Flat-Light Goggles | Gear for the Drive*
   - Meta description: *Pack the van for the Alps. Shop waterproof jackets and flat-light goggles built for grey days, first chair starts, and long road trips south.*
4. Back in Polaris, the live run has finished with the same structure.

> "Polaris built this agent from one paragraph. It runs on demand, as me, read-only: it reviews and proposes, a human decides."

## 7. Reset after a rehearsal

```bash
node scripts/demo-reset.cjs
```
Then `?reset-demo` on the group and Snow sites (step 0.2). Nothing to reset for the release (scheduled, not published) or the SEO agent (read-only).

## Fallbacks if something fails live

| Problem | Fallback |
|---|---|
| Geo banner missing (VPN, other country) | Add `?market=fr` to the URL (override built into the audience). |
| Hero doesn't switch after 2 category visits | `https://vak-snow.contentstackapps.com/?audience=snow-enthusiast` (override in the same audience); or show it in Visual Builder with the variant picker. |
| "Start Editing" missing on the preview site | CMS → stack Vak Snow → **Visual Experience** (top menu) opens the same preview site. |
| A click selects a field instead of the block | Click the empty top padding of the section, not text or images. |
| Timeline shows 404 or an empty page | Reload the Timeline page (a new session is created). If content was published to production only since: `node scripts/mirror-to-preview.cjs`. |
| Timeline says "no upcoming releases" | Releases → **New Year Snow** must be scheduled on `preview` (it is on both `preview` and `development`). |
| SEO agent slow or failing | Tab 4: the finished runs in Executions. |
| Preview site down | Production is separate (tab 2); edit in the CMS entry form with Live Preview. |

## Checklist — verify it yourself

- [ ] `?reset-demo` on both sites redirects to the home; Snow hero = "Flat country, steep ambitions."
- [ ] Group home shows "Riding from France?" with no parameter; FR/IT switch the language.
- [ ] Vak Snow production shows the same banner; `/jackets` then `/goggles` then home → "Back for more? The cold front is yours."
- [ ] Production has no edit button; `https://vak-snow.contentstackapps.com/?live_preview=x` still has no edit tags.
- [ ] Preview site shows **Start Editing** → Visual Builder opens on "Vak Snow home" (not the form).
- [ ] Clicking the empty top of "Shop by category" selects the block; "+" opens Add Block with images.
- [ ] Variant picker → Snow enthusiasts → hero changes.
- [ ] Timeline: Today = "Cyber Week: kit up before the cold front."; 1 Jan 2027 = "New year, first tracks…"; Audiences → Snow enthusiasts + France → hero and banner change.
- [ ] Polaris in Visual Builder: `@vak_seo_reviewer` runs and ends with a score and fixes; Executions shows earlier runs.
- [ ] `node scripts/demo-reset.cjs --dry-run` runs without error.

## What isn't available, and why

| Item | Status | Reason | During the demo |
|---|---|---|---|
| SDK per-field **Edit** button opening Visual Builder | Not used | Outside the CMS it opens the entry **form** (`editButton`); the SDK's **Start Editing** button (`editInVisualBuilderButton`) is the one that opens Visual Builder, so we use it. | Start Editing. |
| Visitor counter in localStorage | Cookie instead | The server must read it on the next request to pick the variant (localStorage isn't sent to the server). Reset with `?reset-demo`. | — |
| Audience preview in Visual Builder (SSR) | Works, with our code | Visual Builder only posts the selected variant to the iframe; we reload the page with `?variant=` (FRICTION_LOG 45). | Expect one reload. |
| Lytics audiences | Not shown | The trial blocks the Lytics audience builder; the counter stands in. | Say it, show the Lytics dashboard. |
| A preview site per brand | Snow only | Launch trial: 5 environments (4 sites + 1 preview). | — |
| Preview site login | Off | Contentstack Authentication on Launch needs an OAuth grant and redirects inside the Visual Builder iframe. The site is unlisted and shows published content; drafts only with a CMS preview hash. | — |

## Where things are (for questions)

- Preview site: Launch project **vak-snow**, environment **preview** (`EDIT_MODE=preview`). Production: `EDIT_MODE=off`.
- Contentstack environment **preview** (Vak Snow): default Live Preview environment; base URLs on the preview site; mirrors production's published versions (`scripts/mirror-to-preview.cjs`).
- Personalize project **Vak Snow**: experiences "Local announcement by country", "Snow home hero" (priority over the A/B test) and the A/B test "Hero CTA test" (event `hero_cta_click`); audiences "Visitors in …" and "Snow enthusiasts"; attribute `category_views`. Scripts: `SITE=SNOW node scripts/personalize-geo.cjs`, `node scripts/personalize-snow-enthusiasts.cjs`.
- Release **New Year Snow** (`blt60b402aa1b184bdd`): First Tracks campaign v10 (New Year copy), scheduled 2027-01-01 00:00 UTC on `development` and `preview`. The published version (v12, en-us) is today's Cyber Week copy; the release keeps v10 because release items are pinned to a version.
- Agent **Vak SEO Reviewer** (Agent OS, project The Vak): On Demand, input *Page URL path*; tools Get All Entries by Content Type, Get Single Entry, Brand Kit voice profile (Vak Snow); read-only.
- Diagnostics: on the preview site, `<meta name="vak-preview-status">` says `ok` or why a preview request fell back to published content.
