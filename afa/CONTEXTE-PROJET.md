# AFA Suisse — contexte du projet

Fiche de reprise destinée à l'onglet Projet de Claude. Elle contient tout ce
qu'il faut savoir pour continuer le travail sans repartir de zéro : ce qu'est
le site, où vivent les fichiers, comment on publie, les conventions d'écriture,
l'état du contenu, les chiffres de référence et les pièges déjà identifiés.

État au 17 décembre 2026. Artefact en **version 60**.

---

## 1. Le projet

Site d'entraînement à l'examen suisse **« Intermédiaire en assurance AFA »**
(AFA / VBV, Association pour la formation professionnelle en assurance).

Application web d'un seul tenant : HTML, CSS et JavaScript, sans dépendance,
sans build, sans serveur. Routage par `#/`. La progression reste dans le
`localStorage` du navigateur de chacun.

Fonctions : cours, quiz commentés, examen blanc chronométré, duel à deux,
flashcards, suivi de progression.

**Langue de travail : le français.** Code, commentaires, messages de commit,
interface, tout est en français.

---

## 2. Les trois destinations, et comment chacune se met à jour

| Destination | Adresse | Mise à jour |
|---|---|---|
| **Artefact claude.ai** | `https://claude.ai/artifact/SyJtpNRp7HcNXTrcw7QYrt` | Outil Artifact, en passant l'URL |
| **GitHub Pages** | `https://lilian93000.github.io/afa-entrainement/` | **Automatique** au push sur `main` |
| **Netlify** | `https://stupendous-brioche-90aadd.netlify.app` | **À la main** : glisser `index.html` |

Netlify **n'est pas relié** au dépôt : son contenu se dépose à la main, fichier
nommé exactement `index.html`. Le relier au dépôt `afa-entrainement`
(branche `main`, aucune commande de build, publication à la racine)
automatiserait la chose — proposé, pas encore fait.

L'accès à l'API Netlify a été refusé par l'utilisateur. **Ne plus redemander de
credential pour `api.netlify.com`.**

### Les deux dépôts

- **`lilian93000/Pok-mon-`**, branche **`claude/afa-suisse-training-site-k3fxke`**
  — le dépôt de travail. Tout le code source vit dans le dossier `afa/`.
  Ne jamais pousser sur une autre branche sans autorisation explicite.
  Ne jamais ouvrir de pull request sans demande explicite.
- **`lilian93000/afa-entrainement`**, branche **`main`** — le dépôt de
  publication. Contient `index.html`, `README.md`, `.nojekyll`. GitHub Pages
  le sert directement.

---

## 3. Le piège central : l'artefact ne se reconstruit pas depuis le dépôt

**À lire avant toute publication.**

La page publiée contient le **Duel** (`claude.use('db')` + `claude.use('user')`),
le **Suivi des participants** et les **modules 3 et 4**, qui **n'existent pas**
dans `afa/`. Elle est maintenue depuis une autre conversation.

Conséquence : on ne publie **jamais** `afa/afa-site-complet.html` (≈ 1,04 Mo,
construit par `build-single-file.js`) sur l'adresse de l'artefact. Cela
écraserait tout cela.

La seule voie reproductible est le patcheur : on part d'une **sauvegarde** de
l'artefact et on y greffe le module 5 et les correctifs d'interface.

### Chaîne de fabrication

```
sauvegardes/artefact-v55-avant-module-vie-2026-12-17.html   (la base, 1,72 Mo)
        │
        │  python3 sauvegardes/patch-artefact-m5.py  SRC  DST  js/
        │  → 11 correctifs, s'arrête sans rien écrire si une ancre manque
        ▼
   artefact v60  (2,56 Mo)  ──── outil Artifact, avec l'URL ───► claude.ai
        │
        │  python3 sauvegardes/patch-public-v58.py  SRC  DST
        │  → 8 correctifs : le duel hors claude.ai
        ▼
   version publique  ──► index.html du dépôt afa-entrainement  ──► Pages
                     └─► fichier à déposer à la main sur Netlify
```

### Les 11 correctifs de `patch-artefact-m5.py`

1. injection des 14 fichiers du module 5 avant `/* ===== js/app.js ===== */`
2. périmètre d'examen « Vie » ajouté à `EXAM_SCOPES`
3. encadré « À retenir » rendu facultatif (sinon crash sur un chapitre sans `keypoints`)
4. sous-titre de l'en-tête → « modules 1 à 5 »
5. suppression du bandeau d'échéance
6. pied de page → années 2026 et 2027
7. feuille de style des blocs repliables
8. page Cours → grands thèmes dépliables
9. chapitre → sections repliables
10. barre « Tout déplier / Tout replier »
11. câblage des deux boutons dans `wire()`

Les textes « avant / après » de chaque correctif sont posés **en tête du
script**, en chaînes brutes (`r"""…"""`), pour rester lisibles et modifiables.

### `patch-public-v58.py`

Substitue au stockage partagé de claude.ai une base locale qui expose la même
API. La série de questions est **dérivée du code du duel** : premier caractère
= périmètre et longueur, quatre suivants = graine. Deux joueurs qui saisissent
le même code tirent la même série sans que rien ne circule ; ils échangent
ensuite un jeton de résultat.

`sauvegardes/patch-public.py` est l'ancienne version : sa source est codée en
dur sur l'artefact du 2 décembre et elle applique en plus le correctif de
sélection des questions, désormais présent en amont. **Superseded** — utiliser
la v58 pour tout artefact ≥ 58.

### Règle des sauvegardes

`afa/sauvegardes/` : **on ajoute, on ne remplace pas.** Chaque version mise en
ligne y est copiée avant modification. Ne jamais supprimer un fichier de ce
dossier sans demande explicite.

---

## 4. Structure du code

```
afa/
├── index.html              charge js/*.js et style.css (version locale : m1, m2, m5)
├── style.css
├── js/
│   ├── app.js              routeur, quiz, examen, flashcards, stats, cours
│   ├── data-module1.js     … modules 1 à 3
│   ├── data-module5-*.js   14 fichiers, le profil Vie
│   └── data-filtre-officiel.js   ne garde que les questions au gabarit officiel
├── afa-site-complet.html   NE JAMAIS PUBLIER sur l'artefact
├── reference-montants-2027.md
├── CONTEXTE-PROJET.md      ce fichier
└── sauvegardes/            copies + patcheurs + README
```

### Les 14 fichiers du module 5, dans l'ordre de chargement

`data-module5-vie.js` crée le module et **doit rester en tête** ; les autres
s'y greffent.

```
vie · risques · reseau · cours · cours-risques · apretenir
questions2 · questions3 · questions4 · questions5 · questions6 · questions7
oral · oral-questions
```

### Schéma d'une question

```js
{
  id: 'v2001',                    // unique sur tout le module
  chap: 'c2',                     // doit exister dans M.chapters
  type: 'single' | 'multi' | 'grid',
  q: "L'énoncé ?",
  ctx: "Mise en situation.",      // facultatif
  choices: [...],                 // single et multi
  cols: [...], rows: [...],       // grid
  answer: [0],                    // indices ; pour une grille : un par ligne
  explain: "…",                   // 60 caractères au moins
  theme: "AVS, calcul de la rente",
  pts: 1 | 2,
  cx: 'Simple' | 'Moyenne',
  lvl: 'off'                      // sinon le filtre officiel l'écarte
}
```

Gabarit officiel AFA : **single = 1 point, grid = 2 points, multi = 2 points**.
Pour une grille, `answer.length === rows.length` et chaque valeur est l'indice
d'une colonne. Une grille vrai/faux dont toutes les lignes sont vraies est
admise si l'explication le dit — l'examen officiel en contient.

### Schéma d'une section de cours

```js
chapitre.sections.push({ h: "Titre", html: "<p>…</p>" });
chapitre.keypoints = ["…", "…"];   // rendu en encadré « À retenir »
```

Classes disponibles dans le `html` : `.tbl-wrap` + `table.tbl`, `.keybox` avec
un `<h4>`, `.tip`, `.formula`, `.ctxbox`.

### Vérification avant commit

```bash
cd afa && node -e "
global.window={AFA_MODULES:[]};
['vie','risques','reseau','questions2','questions3','questions4','questions5',
 'questions6','questions7','oral','oral-questions']
  .forEach(f=>require('./js/data-module5-'+f+'.js'));
const Q=window.AFA_MODULES.find(m=>m.id==='m5').questions;
/* identifiants et énoncés uniques, answer/rows cohérents, indices dans les
   bornes, explications ≥ 60 caractères, pts ∈ {1,2} */
"
```

Puis un passage Playwright sur les routes : `#/`, `#/cours`, `#/quiz`,
`#/examen`, `#/duel`, `#/flash`, `#/stats`, `#/suivi`, un chapitre, un quiz.
Chromium et Playwright sont préinstallés.

---

## 5. État du contenu

| Module | Titre | Chapitres | Sections | Questions |
|---|---|---|---|---|
| m1 | Industrie de l'assurance | 10 | 56 | 198 |
| m2 | Droit de l'assurance | 9 | 36 | 297 |
| m3 | Compliance | 5 | 29 | 118 |
| m4 | Assurances non-vie | 8 | 35 | 418 |
| m5 | **Vie et prévoyance** | 12 | 181 | **579** |
| | | | **337** | **1 610** |

### Le module 5 en détail

| | Chapitre | Sections | Questions |
|---|---|---|---|
| c1 | Bases et réseau des assurances sociales | 13 | 41 |
| c2 | 1er pilier — AVS, AI et PC | 43 | 132 |
| c3 | Chômage et APG | 19 | 69 |
| c4 | 2e pilier — prévoyance professionnelle | 24 | 81 |
| c5 | Assurance-accidents LAA | 21 | 81 |
| c6 | 3e pilier et assurance-vie individuelle | 29 | 103 |
| c7 | Bénéficiaires, mariage et succession | **0** | **0** |
| c8 | Fiscalité de la prévoyance | **0** | **0** |
| c9 | Coordination et calcul des rentes | **0** | 2 |
| c10 | Examen oral — déroulement et barème | 7 | 14 |
| c11 | Examen oral — le cas Imhof-Salamin | 11 | 26 |
| c12 | Examen oral — solution, feuille et droit | 14 | 30 |

**Reste à faire : c7, c8 et c9.** Le matériel n'a pas encore été fourni. Deux
leçons du Circle en cours n'ont pas non plus été envoyées : « Prévoyance
individuelle (3e pilier) » et « Mandat pour cause d'inaptitude et directives
anticipées du patient ».

---

## 6. Montants de référence — 2027

Source : OFAS, décision du Conseil fédéral du 2 octobre 2026, adaptation de
1,59 %. Détail complet dans `reference-montants-2027.md`.

**1er pilier.** Rente de vieillesse 1 280 à 2 560 fr. par mois, plafond du
couple 3 840. Versée **13 fois** ; les rentes de survivants et d'invalidité
restent à 12. Deux rentes annuelles coexistent : **30 720 fr.** sur 12 mois,
qui sert de base aux calculs LPP, et **33 280 fr.** réellement versés. Revenu
déterminant ouvrant le maximum : **92 160 fr.** (3 × 30 720).

**2e pilier.** Seuil d'entrée 23 040 (¾ de 30 720), déduction de coordination
26 880 (⅞), limite supérieure 92 160 (×3), salaire coordonné 3 840 à 65 280.
Taux de conversion **6,8 %**, intérêt minimal 2,0 %, bonifications
7 / 10 / 15 / 18 %.

**3e pilier A.** 7 373 fr. avec caisse de pension, 36 864 fr. sans
(20 % du revenu).

**LAA et AC.** Gain maximal assuré **148 200 fr.** par an, soit 406 fr. par
jour et 324,80 fr. d'indemnité journalière. L'AC reprend ce plafond :
12 350 fr. par mois, taux 2,2 %.

**APG.** 80 % du revenu, **220 fr. par jour** au maximum, pour les quatre
allocations.

**Allocation pour impotent.** AVS 256 / 640 / 1 024 fr. (sur la rente
**minimale**) ; AI 128 à 2 048 fr. (sur la rente **maximale**). D'où le rapport
du simple au double entre les deux régimes.

Les montants **2026**, utiles si l'examen porte sur l'année précédente :
rente 1 260 / 2 520, seuil LPP 22 680, déduction 26 460, limite 90 720,
3a 7 258 / 36 288.

---

## 7. Erreurs et incohérences relevées dans le support myAFA

Elles sont signalées dans le cours plutôt que recopiées. À connaître, l'examen
pouvant reprendre la formulation fautive.

- **Allocation pour impotent AVS** : le support imprime « 252 à 1 008 », qui
  sont les montants 2026, alors que son propre exemple utilise 1 024.
- **Rente d'invalidité par paliers** (« un quart, une demie, trois quarts,
  entière ») : formulation d'**avant 2022**. Le système linéaire est en vigueur
  depuis le 1er janvier 2022. Une question qui propose ces paliers est fausse.
- **LAA** : le support dit qu'une invalidité de 46 % donnerait « un quart de
  rente » dans l'AI et la PP. Sous le système linéaire, elle donne 40 %.
- **M. Pralong** : le texte dit 350 000 fr., le tableau 353 000. Seul
  353 000 × 6,8 % donne les 24 004 fr. annoncés.
- **Attestation de prévoyance modèle** : 62 900 − 37 175 implique une
  déduction de 25 725 fr., pas 26 880.
- **Incapacité de gain** : la récapitulation dit « 3 à 24 mois après la perte
  de la capacité de gain », le corps du cours « dès que l'invalidité a été
  reconnue ».
- Une récapitulation s'affiche **en italien** (bug de localisation myAFA).

### Et dans la série 0 de l'examen oral

- Trois **coquilles de prénoms** : « Patrick » pour l'héritier du chalet,
  « Dominik » pour le salaire de 84 600 fr. qui est celui d'Alain,
  « Christian » pour le profil d'Alain.
- Le barème attend un critère **ESG** que la feuille d'information remise ne
  mentionne nulle part.
- La feuille annonce « 4,8 % avant frais et 4,8 % net de frais », ce qui est
  incompatible avec une incidence de coûts de 2,1 %.
- L'appel d'offres type court jusqu'au 30.06.2060, soit les 75 ans du client,
  alors qu'un pilier 3a s'arrête en principe à l'âge de référence.

---

## 8. L'examen oral du profil Vie

**Déroulement.** Trois jours de travail préparatoire : un graphique de
prévoyance, une solution d'assurance sous forme d'offre ou d'appel d'offres
(deux au maximum), et l'étude de la feuille d'information de base. Dépôt dans
myAFA **au plus tard à minuit la veille** — hors délai, le candidat est réputé
avoir échoué. Seuls le graphique et la proposition sont évalués ; les résumés
personnels sont interdits.

**Barème.** Graphique 16 points, solution 21, questions individuelles 20,
comportement 5 — **62 points**, réussite à 60 %, soit **38 points**. Entretien
de 30 minutes chronométrées.

**Le cas Imhof-Salamin** (série 0) est reconstitué dans c11, tous calculs
refaits. Deux résultats que le support ne donne pas :

- Les salaires assurés de 93 686 et 60 786 fr. s'expliquent par une déduction
  de coordination **réduite au prorata du taux d'occupation** :
  26 460 × 0,9 = 23 814. C'est du surobligatoire, la LPP ne l'impose pas.
- Le capital de 1 092 060 fr. attendu est simplement la lacune de la seconde
  phase **multipliée par vingt ans** : 54 603 × 20. Ni actualisation, ni
  rendement.

Attention : la série 0 est construite sur une rente AVS maximale de
**2 520 fr.** par mois, pas sur les 2 560 fr. de 2027.

---

## 9. Conventions et consignes permanentes

- **Français** partout, y compris les messages de commit, qui sont détaillés et
  expliquent le pourquoi.
- Développer sur `claude/afa-suisse-training-site-k3fxke` ; pousser avec
  `git push -u origin <branche>` et réessayer jusqu'à quatre fois en cas
  d'erreur réseau.
- **Pas de pull request** sans demande explicite.
- **Ne jamais désactiver la vérification TLS ni `HTTPS_PROXY`.**
- Ne jamais transmettre les données personnelles de l'utilisateur à un service
  externe.
- Ne pas redemander de credential pour `api.netlify.com` (refusé).
- Sauvegarder l'artefact avant toute republication, et vérifier que la version
  en ligne correspond bien à la dernière sauvegarde locale — quelqu'un d'autre
  peut l'avoir modifiée depuis une autre conversation.
- Tester avant de publier : validation des données, puis Playwright sur les
  routes principales et sur les deux formats de question.
- L'abonnement de réveil de l'artefact n'a jamais pu être enregistré
  (`mint_needs_approval`) : cette session **n'est pas** prévenue des
  republications ni des commentaires.

---

## 10. Historique des versions de l'artefact

| Version | Contenu |
|---|---|
| 55 | Avant le module Vie — la base du patcheur |
| 57 | Module Vie : 180 questions |
| 58 | 579 questions, dont les trois chapitres de l'examen oral |
| 59 | Sections d'un chapitre repliables |
| 60 | Page Cours en grands thèmes dépliables |

Un bug du duel **propre à la version publique** a été corrigé au passage : le
premier caractère du code encodait le périmètre et la longueur sur huit
variantes d'un alphabet de 32 caractères, ce qui ne laissait de la place qu'à
deux périmètres. Le périmètre Vie poussait l'indice hors de l'alphabet et la
création du duel échouait en silence. Le nombre de variantes se déduit
désormais de l'alphabet et du nombre de périmètres.
