# Guide de répétition chronométrée — démo du mardi 1er décembre

But : répéter la démo **comme si tu y étais**, chrono en main, et cocher à la fin que tu as montré tout ce que Victor attend : **AXP = Content Cloud + Data Cloud + Agent OS**, **Polaris**, **un agent on demand**.

Format : **15 minutes de démo** dans une présentation de 40 minutes. Chaque étape a une **heure cible** (chrono démarré à 00:00 au moment où tu partages ton écran). Ce que tu dis est en anglais, en *italique* : ne le lis pas, dis-le avec tes mots.

Légende : ▶ ce que tu fais · 👀 ce qui doit apparaître · 💬 ce que tu dis · 🛟 si ça casse.

---

## A. Préparation (à faire 20 minutes avant, pas chronométrée)

1. Terminal :
   ```bash
   node scripts/demo-reset.cjs
   ```
   👀 Il finit par « Vak Snow demo content reset. »
2. Dans **la fenêtre de navigateur que tu vas partager**, ouvre une fois chacun de ces liens (remet le visiteur à zéro) :
   - https://the-vak.contentstackapps.com/?reset-demo
   - https://vak-snow.contentstackapps.com/?reset-demo
3. Connecte-toi à https://app.contentstack.com.
4. Ouvre les onglets, dans cet ordre :

| Onglet | Adresse | 👀 À l'ouverture |
|---|---|---|
| 1 | https://the-vak.contentstackapps.com | Bannière « Riding from France? … », hero « Three boards. One crew. » |
| 2 | https://vak-snow.contentstackapps.com | Même bannière, hero « Flat country, steep ambitions. », bouton **« Shop jackets » ou « Beat the Cold »** selon le groupe A/B tiré au sort |
| 3 | https://vak-snow-preview.contentstackapps.com | Bouton « Start Editing » en bas à droite |
| 4 | Personalize → projet **Vak Snow** → Experiences → **Hero CTA test** → Analytics | Courbe A vs B |
| 5 | Agent OS → projet The Vak → Agents → **Vak SEO Reviewer** → Executions | Un run « Success » |

5. Zoom du navigateur à 110 %, notifications coupées, chrono prêt.
6. **Échauffement** : recharge une fois les onglets 1 à 3 (les sites ne doivent pas « démarrer à froid » pendant la démo).

---

## B. La démo, minute par minute

### 00:00 → 01:30 · Accroche + site groupe (Content Cloud + Data Cloud)

▶ Onglet 1.
💬 *"This is The Vak, a boardsports group from Amsterdam: three brands, four markets, four languages, one platform. I'll show it the way Contentstack talks about itself now: AXP — Content Cloud, Data Cloud and Agent OS, with Polaris as the front door."*
👀 Bannière **« Riding from France? Come and see us at The Vak Biarritz and Nice. »** — sans rien dans l'URL.
💬 *"I haven't done anything: Personalize recognised that I'm in France and the header follows me."*
▶ Clique **FR**, puis **IT** dans l'en-tête.
💬 *"Same page in four languages. The market and the language are separate: a French speaker in Italy gets the Milano store."*
▶ Descends aux cartes marques → **Vak Snow → Visit the site →**.
💬 *"Four sites, one codebase, one stack per brand. A new brand is a stack clone and a Launch project, not a new build."*
🛟 Pas de bannière (VPN, autre pays) : ajoute `?market=fr` à l'URL.

**Checkpoint 01:30** — tu dois être sur Vak Snow.

### 01:30 → 05:00 · Content Cloud : le marketeur édite visuellement

▶ Onglet 3 (site preview).
💬 *"This is the preview site — production never shows edit tools."*
▶ Clique **Start Editing** (bas à droite).
👀 La home s'ouvre **directement dans Visual Builder**, entrée « Vak Snow home ».
▶ Descends à « Shop by category ». Clique **dans l'espace vide juste au-dessus du titre**.
👀 Contour violet, étiquette « Page : Category tiles », barre d'outils (monter, descendre, dupliquer, supprimer).
💬 *"I select the whole block, not a field. I can move it, duplicate it, delete it."*
▶ Clique le **+** sur le bord du bloc.
👀 Fenêtre **Add Block** avec des **images de chaque bloc** et des catégories.
💬 *"Developers build the blocks once, with a preview image. Marketers compose pages from real pictures of the blocks, without a ticket."*
▶ **Cancel**.
🛟 Le clic sélectionne le titre au lieu du bloc : clique plus haut, dans la marge vide.

**Checkpoint 05:00**.

### 05:00 → 08:30 · Data Cloud : ce que voit le visiteur

▶ Onglet 2 (production, visiteur neuf).
💬 *"Now the visitor's side. Geography is already there: France. And look at the button: I'm in an A/B test — I'll come back to that."*
▶ Clique **Women → Jackets** (ou va sur `/jackets`), reviens sur la home, puis **Goggles** (`/goggles`), reviens sur la home.
👀 Le hero devient **« Back for more? The cold front is yours. »** avec **Shop the powder kit**, la bannière France reste.
💬 *"Two visits to snow categories and I'm a 'Snow enthusiast': the home speaks to me. No form, no login — behaviour. On an e-commerce site, one or two percent more conversion from relevance like this is real revenue."*
▶ Onglet 4 (Personalize) → ouvre **Hero CTA test** (A/B Test, Active) → **Configuration** : variantes **A - Shop jackets (control)** et **B - Beat the Cold (Polaris)** à 50/50, métrique **hero_cta_click**, cible « Everyone ». Puis **Analytics**.
👀 Courbe « Conversion Rate » A vs B et le message « No significant statistical information yet ».
💬 *"And when we don't know what works, we test it: half the visitors get 'Shop jackets', half get 'Beat the Cold' — a line Polaris wrote in the Vak Snow voice. Personalize counts clicks on the hero button, and it honestly tells me there isn't enough data yet to call a winner."*
💡 Les chiffres viennent de 40 visiteurs simulés (20/20) : dis-le si on te le demande.
🛟 Le hero ne change pas : `https://vak-snow.contentstackapps.com/?audience=snow-enthusiast`.

**Checkpoint 08:30**.

### 08:30 → 11:00 · Timeline : le 1er janvier, pour un fan de neige

▶ Onglet 3 → Visual Builder → en bas au centre, **Editor → Timeline**.
👀 En haut, une ligne **Today → 1 Jan 2027**.
▶ Sur **Today**, descends à la bannière de campagne.
👀 **« Cyber Week · until 6 December »**, **« Cyber Week: kit up before the cold front. »**, bouton **Shop Cyber Week**.
💬 *"Today the home runs Cyber Week."*
▶ Clique **1 Jan 2027**, redescends à la bannière.
👀 **« New Year Snow · from 1 January »**, **« New year, first tracks. Start it in the mountains. »**, bouton **Shop the New Year drop**.
💬 *"This is the release 'New Year Snow', scheduled for January 1st: at midnight it replaces Cyber Week with the New Year drop, nobody has to be awake. I can see the site as it will be that day."*
▶ À droite, icône **Audiences** → **Segmented Experience** → coche **Snow enthusiasts** et **Visitors in France** → ferme le panneau. Clique **Today** puis **1 Jan 2027**.
👀 Bannière France + hero « Back for more? » + bannière Nouvel An.
💬 *"What will a snow-interest visitor in France see on New Year's Day? Scheduled content and audiences, previewed before it exists."*
🛟 404 ou page vide : recharge la page Timeline.

**Checkpoint 11:00**.

### 11:00 → 14:00 · Polaris + agent on demand (Agent OS)

▶ Toujours dans Visual Builder, ouvre **Polaris** (✦ en haut à droite). 👀 Contexte « Page: Vak Snow home ».
▶ Tape `@vak_seo`, choisis **Vak SEO Reviewer**, ajoute « Review this page. », Entrée.
👀 Formulaire prérempli **Page URL path : /** → **Continue** → 3 outils « Ready, Runs as you » → **Execute**.
💬 *"This is an on-demand agent in Agent OS. I launch it from where I work, it runs with my permissions, and it's read-only: it reviews, it doesn't publish."*
▶ Pendant qu'il tourne (~1 min), onglet 5 → ouvre le run **Success**.
👀 Les étapes (lecture de la page, de la voix de marque), score **78/100**, 3 problèmes, meta title et description prêts à coller.
💬 *"And here's a finished run: a score, the three biggest issues, and copy-ready fixes in the Vak Snow voice. Polaris built this agent from one paragraph."*
▶ Reviens dans Polaris : le run en direct est terminé.

**Checkpoint 14:00**.

### 14:00 → 15:00 · Conclusion

💬 *"Content Cloud holds the content, Data Cloud knows the visitor, Agent OS acts on both, and Polaris is how people talk to it. One loop: a signal, an agent, a human decision, a live change — in four markets."*
💬 *"I built it AI-first, with Claude Code and the Contentstack MCP, and I kept a friction log of what I'd improve for partners — happy to go through it."*

**Stop chrono.**

---

## C. Feuille de score (après chaque répétition)

| # | Ce que Victor attend | Montré ? | Heure réelle |
|---|---|---|---|
| 1 | Content Cloud : multi-marques / multi-langues (site groupe) | ☐ | |
| 2 | Content Cloud : Visual Builder, sélection de bloc, « + » avec aperçus | ☐ | |
| 3 | Data Cloud : géo (bannière France sans paramètre) | ☐ | |
| 4 | Data Cloud : comportement (2 catégories → hero Snow enthusiasts) | ☐ | |
| 5 | Data Cloud : A/B test (2 variantes, métrique, résultats) | ☐ | |
| 6 | Timeline : release du 1er janvier + audiences | ☐ | |
| 7 | **Polaris** : utilisé dans le Visual Builder | ☐ | |
| 8 | **Agent OS** : agent **on demand** lancé + résultat d'un run | ☐ | |
| 9 | Phrase AXP de conclusion | ☐ | |
| | **Total** (cible ≤ 15:00) | | |

Si tu dépasses : coupe d'abord le passage FR/IT (étape 00:00), puis l'ouverture de l'A/B test (garde la phrase), puis le run en direct de l'agent (montre seulement le run terminé).

## D. Si on te pose une question en route

- *Lytics ?* — « Connected and collecting events; my trial blocks the audience builder, so a front-end counter stands in for the score. »
- *Pourquoi un site preview séparé ?* — « Editors work on drafts and edit tags; production never ships them. »
- *L'agent peut-il publier ?* — « No: no publish tool, it runs as me, and our workflow requires approval. »
- *Combien de temps pour une nouvelle marque ?* — « Clone the stack, one Launch project, a few lines of config. »

## E. Remise à zéro entre deux répétitions

```bash
node scripts/demo-reset.cjs
```
Puis `?reset-demo` sur le site groupe et sur Vak Snow. Rien d'autre à remettre : la release est programmée (pas publiée) et l'agent SEO ne modifie rien.
