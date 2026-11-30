# Guide de répétition — les gestes, minute par minute

Ce guide ne contient **que ce que tu fais et ce qui doit apparaître à l'écran**. Le texte à dire est dans le script préparé avec Cowork ([DEMO_SCRIPT.md](DEMO_SCRIPT.md)), avec les mêmes sections et les mêmes timings.

Chrono : 00:00 quand tu partages ton écran. Cible : **15:00**.

Légende : ▶ tu fais · 👀 ce qui doit apparaître · 🛟 si ça casse.

---

## A. Préparation (20 minutes avant, hors chrono)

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
| 1 | https://the-vak.contentstackapps.com | Bannière « Riding from France? … » |
| 2 | https://vak-snow.contentstackapps.com | Même bannière, hero « Flat country, steep ambitions. » |
| 3 | https://vak-snow-preview.contentstackapps.com | Bouton « Start Editing » en bas à droite |
| 4 | Agent OS → projet The Vak → Agents → **Vak SEO Reviewer** → Executions | Un run « Success » |

5. Zoom du navigateur à 110 %, notifications coupées.
6. Recharge une fois les onglets 1 à 3 (pas de démarrage à froid pendant la démo).
7. La slide « Three things to look for » prête à l'écran.

---

## B. La démo

### 00:00 → 00:30 · Slide « Three things to look for »

▶ Slide à l'écran. Rien à cliquer.

### 00:30 → 02:30 · 1. Le site du groupe

▶ Onglet 1.
👀 Bannière **« Riding from France? Come and see us at The Vak Biarritz and Nice. »**, sans rien dans l'URL.
▶ Descends jusqu'aux trois cartes marques (Surf, Skate, Snow), montre-les.
▶ Clique **FR** dans l'en-tête, puis **IT**, puis **EN**.
👀 La page change de langue, la bannière France reste.
▶ Remonte et montre la bannière.
🛟 Pas de bannière (VPN, autre pays) : ajoute `?market=fr` à l'URL.

**Checkpoint 02:30**

### 02:30 → 05:30 · 2. Le site Snow et l'édition visuelle

▶ Onglet 3 (site preview).
▶ Clique **Start Editing** (bas à droite).
👀 La home s'ouvre dans **Visual Builder**, entrée « Vak Snow home ».
▶ Descends à « Shop by category ». Clique **dans l'espace vide juste au-dessus du titre**.
👀 Contour violet, étiquette « Page : Category tiles », barre d'outils du bloc.
▶ Clique le **+** sur le bord du bloc.
👀 Fenêtre **Add Block** avec les images des blocs et les catégories à gauche.
▶ Tape « story » dans la recherche → clique **Story block** → **Add**.
▶ Ferme le panneau de droite (flèche sur son bord gauche).
👀 Le nouveau bloc en modèle : « Eyebrow », « Add a heading », « Tell the story in a few sentences… », « Button label », « Add an image ».
▶ Double-clique **Add a heading**, tape un titre (ex. « Our first trip of the season »).
▶ Clique dans l'espace vide du nouveau bloc → **corbeille** dans sa barre d'outils. **Ne sauvegarde pas.**
🛟 Le clic sélectionne le titre au lieu du bloc : clique plus haut, dans la marge vide.
🛟 Le bloc ne se supprime pas : recharge la page et choisis de quitter sans enregistrer.

**Checkpoint 05:30**

### 05:30 → 08:30 · 3. La personnalisation, côté visiteur

▶ Onglet 2 (production).
👀 Bannière France en haut, hero « Flat country, steep ambitions. ».
▶ Clique **Women → Jackets** (ou va sur `/jackets`).
▶ Clique le logo **Vak Snow** (retour home).
▶ Va sur **Goggles** (`/goggles`).
▶ Clique le logo **Vak Snow**.
👀 Le hero devient **« Back for more? The cold front is yours. »** avec le bouton **Shop the powder kit**. La bannière France est toujours là.
▶ Reste sur ce hero le temps de l'exemple chiffré.
🛟 Le hero ne change pas : ouvre `https://vak-snow.contentstackapps.com/?audience=snow-enthusiast`.

**Checkpoint 08:30**

### 08:30 → 11:30 · 4. La Timeline

▶ Onglet 3 (Visual Builder) → en bas au centre, clique **Timeline**.
👀 En haut, la ligne **Today → 1 Jan 2027**.
▶ Sur **Today**, descends avec la molette dans l'aperçu jusqu'à la bannière de campagne (sous « Shop by category » et « Best sellers »).
⚠️ Le haut de page est identique aux deux dates : le changement est **dans la bannière**.
👀 **« Cyber Week · until 6 December »**, **« Cyber Week: kit up before the cold front. »**, bouton **Shop Cyber Week**.
▶ Clique **1 Jan 2027**, redescends à la bannière.
👀 **« New Year Snow · from 1 January »**, **« New year, first tracks. Start it in the mountains. »**, bouton **Shop the New Year drop**.
▶ À droite, icône **Audiences** → **Segmented Experience** → coche **Snow enthusiasts** et **Visitors in France** → ferme le panneau.
▶ Clique **Today** puis **1 Jan 2027** (pour appliquer les deux audiences).
👀 En haut : bannière France + hero « Back for more? ». En descendant : la bannière Nouvel An.
🛟 404 ou page vide : recharge la page Timeline.

**Checkpoint 11:30**

### 11:30 → 14:30 · 5. Polaris et Agent OS

▶ Repasse en **Editor** (en bas au centre).
▶ Ouvre **Polaris** (✦ en haut à droite).
👀 Contexte « Page: Vak Snow home ».
▶ Tape `@vak_seo`, choisis **Vak SEO Reviewer**, ajoute « review this page », Entrée.
👀 Carte **VAK SEO REVIEWER · Waiting for input**, étape **Connect** (« Prefilled from your last run »), 3 outils **Ready · Runs as you**.
▶ Clique **Execute**.
🛟 Elle s'ouvre sur **On Demand Inputs** : vérifie **Page URL path = /** → **Continue** → **Execute**.
▶ Pendant qu'il tourne (~1 min) : onglet 4 → ouvre le dernier run **Success**.
👀 Score **78/100**, les 3 problèmes, le meta title et la meta description prêts à coller.
▶ Reviens dans l'onglet 3 : montre le run en direct (terminé ou en cours).
🛟 Le run en direct échoue ou traîne : reste sur le run terminé de l'onglet 4.

**Checkpoint 14:30**

### 14:30 → 15:00 · Conclusion

▶ Rien à cliquer (ou ta slide de conclusion).

**Stop chrono.**

---

## C. Feuille de score (après chaque répétition)

| # | Montré | Fait ? | Heure réelle |
|---|---|---|---|
| 1 | Site groupe : 3 marques, FR/IT, bannière France | ☐ | |
| 2 | Visual Builder : Start Editing, sélection de bloc, « + » avec images | ☐ | |
| 3 | Nouveau bloc en modèle, titre tapé sur la page, non sauvegardé | ☐ | |
| 4 | Comportement : 2 catégories → hero « Back for more? » | ☐ | |
| 5 | Timeline : Cyber Week aujourd'hui → New Year au 1er janvier | ☐ | |
| 6 | Timeline + audiences (enthusiast + France) | ☐ | |
| 7 | Polaris : agent SEO lancé depuis Visual Builder | ☐ | |
| 8 | Agent OS : run terminé (78/100) montré | ☐ | |
| | **Total** (cible ≤ 15:00) | | |

Si tu dépasses : coupe d'abord FR/IT (section 1), puis la saisie du titre dans le nouveau bloc (section 2), puis le retour au run en direct (section 5).

## D. Remise à zéro entre deux répétitions

```bash
node scripts/demo-reset.cjs
```
Puis `?reset-demo` sur le site groupe et sur Vak Snow (étape A.2). Rien d'autre à remettre : la release est programmée (pas publiée), le bloc de test n'a pas été sauvegardé et l'agent SEO ne modifie rien.
