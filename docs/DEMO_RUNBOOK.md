# Demo runbook — The Vak on Contentstack (panel, 1 December)

About 15 minutes inside the 40-minute presentation. One story, mostly on **Vak Snow**: a site the marketer edits visually, that reacts to the visitor, schedules New Year content, and gets reviewed by an agent.

## 0. Before the panel (5 min, the day itself)

1. **Reset the demo state.** In a terminal:
   ```bash
   node scripts/demo-reset.cjs
   ```
   It resets the Vak Snow home carousel (Demand agent), the Polaris guide, and deletes campaigns drafted by the agent.
2. **Reset the visitor.** In the browser window you'll present from, open these two URLs once each. They clear the engagement counters and the Personalize visitor, so you start as a brand-new visitor with the default content:
   - https://the-vak.contentstackapps.com/?reset-demo
   - https://vak-snow.contentstackapps.com/?reset-demo
3. **Sign in** to https://app.contentstack.com (organisation *JeremyP Partner Engineer*).
4. **Open the tabs** below, in this order, and leave them on the page shown.

| Tab | URL | What it shows at the start |
|---|---|---|
| 1 | https://the-vak.contentstackapps.com | Group home, banner "Riding from France? …" |
| 2 | https://vak-snow.contentstackapps.com | Snow home (production), hero "Flat country, steep ambitions." |
| 3 | https://vak-snow-preview.contentstackapps.com | Snow **preview** site, with the "Start Editing" button bottom right |
| 4 | Agent OS → The Vak → Agents → **Vak SEO Reviewer** → Executions | The finished run, ready to open |

Keep a private window ready as a fallback for tab 2 (fresh visitor).

## 1. Group site — multi-brand, multi-market, multi-language (1–2 min)

Tab 1.
- **Shows immediately:** the top banner "Riding from France? Come and see us at The Vak Biarritz and Nice." It comes from Personalize, by country (IP), with no URL parameter.
- Point at the 3 brand cards (Surf, Skate, Snow) → "one group, three brands, one stack each".
- Click **FR** then **IT** in the header → "same page, four languages; the market banner follows the visitor, not the language".
- Click **Vak Snow → Visit the site →** (or switch to tab 2).

> Line: "Four sites, one codebase, four stacks. A new brand is a stack clone plus a Launch project."

## 2. Switch to Vak Snow (main demo vehicle)

Tab 2. The same geo banner is there (Vak Snow has its own Personalize project). Hero: **"Flat country, steep ambitions."**

## 3. Content Cloud — visual editing (3–4 min)

Tab 3, the **preview site** (production never shows edit buttons).
1. Click **Start Editing** (bottom right) → the page opens directly in **Visual Builder** (Visual Experience), not in the entry form.
2. **Select a block:** click the empty space of a section (for example to the side of "Shop by category"). The whole block gets the blue outline and its toolbar (move up/down, delete).
3. **Add a block:** hover the top or bottom edge of the selected block → **"+"** → the block picker shows the block types with **preview images**, grouped (Heroes and campaigns / Products and categories / Brand and stores).
4. Pick one (e.g. *Story block*) → it appears in place → **undo** (Ctrl/Cmd+Z, or delete it from the toolbar). Don't save.

> Line: "Developers build the blocks once. Marketers compose pages visually, with real previews, without a ticket."

## 4. Data Cloud — seen from the front end (2 min)

Tab 2 (production, fresh visitor).
1. **Geo, already visible:** the banner says France.
2. **Behaviour:** click **Women → Jackets** (or open `/jackets`), go back to the home, then **Goggles** (`/goggles`), back to the home.
   From the 2nd category visit, the hero changes to **"Back for more? The cold front is yours."** with *Shop the powder kit*.
3. What happened: each category page view increments a counter (first-party cookie) sent to Personalize as an attribute (`category_views`). The audience **"Snow enthusiasts"** matches from 2 visits, and the experience **"Snow home hero"** serves its variant of the home entry.

> Line: "No form, no login: behaviour decides the hero. On an e-commerce site, +1 to 2 % conversion from relevance like this is significant revenue."
> In production the score would come from the CDP (Lytics, connected to this project).

## 5. Timeline — New Year content + audience (2 min)

Tab 3 → Visual Builder (Start Editing on the home).
1. Bottom centre of Visual Builder, switch **Editor → Timeline**. The top bar shows a line from **Today** to **1 Jan 2027** (01:00 Paris time).
2. Click **1 Jan 2027** → scroll to the campaign banner: it becomes the **New Year drop**: "New Year Snow · from 1 January", "New year, first tracks. Start it in the mountains.", CTA *Shop the New Year drop*. This comes from the release **"New Year Snow"**, scheduled for 1 Jan 2027 00:00 UTC on `preview` and `development`.
3. Click **Today** → back to "Pack the van. The Alps are calling."
4. Audience: switch back to **Editor**, open the variant picker (it shows **[Base Entry]**) → **Snow home hero → Snow enthusiasts**. A blue bar says you're viewing the "Snow enthusiasts" variant and the hero becomes "Back for more? The cold front is yours." (the page reloads once in the iframe).

> Line: "What will a snow-interest visitor see on New Year's Day? Content scheduled by release, plus the audience, previewed before it exists."

## 6. Polaris / Agent OS — on-demand SEO review (2–3 min)

From Visual Builder (tab 3), open **Polaris** (✦, top right).
1. Type `@vak_seo_reviewer` → Polaris shows the agent's input form → **Page URL path:** `/` → **Continue** → **Connect** (3 tools, "Runs as you") → **Execute**.
2. While it runs (~40 s), switch to **tab 4** → open the finished run: **Execution completed, 4 steps**, score **78/100**, three issues (meta keywords, image alt text, internal links all pointing to /jackets) and ready-to-paste metadata:
   - Meta title: *Vak Snow Jackets & Flat-Light Goggles | Gear for the Drive*
   - Meta description: *Pack the van for the Alps. Shop waterproof jackets and flat-light goggles built for grey days, first chair starts, and long road trips south.*
3. Back in Polaris, the live run has finished: same structure.

> Line: "Polaris built this agent from a paragraph. It runs on demand, as me, read-only: it reviews and proposes, a human decides."

## 7. Reset after a rehearsal

```bash
node scripts/demo-reset.cjs
```
Then open `?reset-demo` on the group and Snow sites (step 0.2). Nothing to reset for the release (scheduled, not published) or the SEO agent (read-only).

## Fallbacks if something fails live

| Problem | Fallback |
|---|---|
| Geo banner missing (VPN, unusual IP) | Add `?market=fr` to the URL (an override built into the audience). |
| Hero doesn't switch after 2 category visits | Add `?audience=snow-enthusiast` to the home URL (demo override in the same audience), or show it in Visual Builder with the variant picker. |
| "Start Editing" button missing on the preview site | Open Visual Builder from the CMS: stack Vak Snow → **Visual Experience** (top menu) → it opens the preview site. |
| "+" or block selection doesn't respond | Reload Visual Builder once; otherwise edit a field directly and say block tags are in the code (`Sections.tsx`). |
| Timeline doesn't show the New Year banner | Open Releases → **New Year Snow**: 1 item (First Tracks v10), deploy scheduled 1 Jan 2027; show the entry's version 10. |
| SEO agent slow or failing | Tab 4: the finished run in Executions. |
| Launch preview site down | Production is separate (tab 2); do the editing part in the CMS entry form with Live Preview. |

## Where things are (for questions)

- Preview site: Launch project **vak-snow**, environment **preview** (`EDIT_MODE=preview`); production `EDIT_MODE` is unset and never renders the SDK outside the CMS.
- Contentstack environment **preview** (Vak Snow) = default Live Preview environment, base URLs on the preview site.
- Personalize project **Vak Snow**: experiences "Local announcement by country" and "Snow home hero", audiences "Visitors in …" and "Snow enthusiasts", attribute `category_views`. Setup scripts: `scripts/personalize-geo.cjs` (`SITE=SNOW`), `scripts/personalize-snow-enthusiasts.cjs`.
- Release **New Year Snow** (uid `blt60b402aa1b184bdd`): First Tracks campaign version 10, deploy scheduled 2027-01-01 00:00. The current draft (v11) is the live text, so editors don't see New Year copy before 1 January.
- Agent **Vak SEO Reviewer** (Agent OS, project The Vak): On Demand, input *Page URL path*, tools Get All Entries by Content Type, Get Single Entry, Brand Kit voice profile (Vak Snow). Read-only.
