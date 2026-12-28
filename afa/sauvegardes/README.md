# Sauvegardes du site AFA

Copies intégrales des versions mises en ligne, prises avant chaque
modification. Rien n'est écrasé ici : on ajoute, on ne remplace pas.

## Pourquoi

La version publiée **ne se reconstruit pas depuis ce dépôt**. Elle contient la
fonction **Duel**, le **suivi des participants** et les **modules 3 et 4**, qui
n'existent pas dans `afa/`. Elle est maintenue depuis une autre conversation.
Ces copies sont donc la seule façon de revenir en arrière hors plateforme.

## Contenu

| Fichier | Ce que c'est |
|---|---|
| `artefact-publie-2026-12-02.html` | La version d'origine, telle que publiée sur claude.ai. Le point de départ de tout le reste. |
| `netlify-avant-correctif-2026-12-02.html` | Ce que servait Netlify avant la correction de la sélection des questions. |
| `github-pages-avant-correctif-2026-12-02.html` | Idem pour GitHub Pages — contenait une version intermédiaire du correctif, depuis remplacée. |
| `afa-public-2026-12-02-selection-corrigee.html` | La version déployée : duel sans compte + sélection des questions corrigée. |
| `patch-public.py` | Le script qui fabrique la version publique à partir de l'originale. Reproductible : il échoue plutôt que d'appliquer un correctif à moitié. |
| `patch-public-v61.py` | À passer **après** `patch-public-v58.py` : seuil de l'examen à 60 % et plafond d'erreurs dans les quiz « difficiles » et « officiels ». |
| `afa-public-v61-seuil-60-selection-2026-12-28.html` | La version publique qui en résulte, servie par GitHub Pages depuis le 28/12/2026. |
| `test-logique.js` | Vérifie la sélection des questions hors navigateur, sur des cas contrôlés. |

## Ce que fabrique `patch-public.py`

Deux familles de modifications, appliquées à `artefact-publie-2026-12-02.html` :

**1. Le duel hors claude.ai.** Le stockage partagé n'existe pas sur un
hébergement statique. Une base locale de substitution expose la même API, et
la série de questions est dérivée du code du duel — premier caractère pour le
périmètre et la longueur, quatre suivants comme graine. Deux joueurs saisissant
le même code tirent la même série sans que rien ne circule ; ils échangent
ensuite un jeton de résultat.

**2. La sélection des questions.** L'ordre d'origine servait les questions
déjà réussies **avant** les erreurs encore en souffrance : une fois le neuf
épuisé, le site reproposait l'acquis, au hasard, donc en boucle. Le nouvel
ordre est : quelques erreurs, puis tout ce qui n'a jamais été vu, puis le reste
du moins servi au plus servi. Le plafond d'erreurs est proportionnel (trois sur
une série de dix) et ne s'applique que tant qu'il reste du neuf — sinon il
forcerait les mêmes erreurs à chaque série.

## Restaurer

Republier le fichier voulu, ou le déposer sur Netlify. Les capacités déclarées
de l'artefact (`db`, `user`) sont conservées d'une republication à l'autre tant
qu'on ne les redéclare pas.

## ⚠️ Avant de republier depuis ce dépôt

`afa/afa-site-complet.html`, construit par `build-single-file.js`, pèse environ
1,04 Mo et **ne contient ni le duel, ni le suivi, ni les modules 3 et 4**. Les
versions ci-dessus en pèsent 1,73. Le publier sur l'adresse de l'artefact
écraserait tout cela.
