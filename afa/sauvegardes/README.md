# Sauvegardes de l'artefact publié

Copies intégrales de la page publiée sur claude.ai, prises à une date donnée.

## À quoi ça sert

La version publiée **ne vient pas de ce dépôt**. Elle contient des choses que le
dépôt n'a pas : la fonction **Duel** (stockage partagé `db` + `user`), le **suivi
des participants**, et les **modules 3 et 4**. Elle est maintenue depuis une autre
conversation.

Ces copies servent donc à deux choses :

1. **Filet de sécurité.** Si une personne ayant le niveau Éditeur abîme la page,
   on repart d'ici. L'artefact garde aussi son propre historique de versions côté
   claude.ai ; ceci en est le double, hors plateforme.
2. **Référence.** Pour savoir ce que contient réellement la version en ligne avant
   de republier quoi que ce soit depuis ce dépôt.

## ⚠️ Avant toute republication

`afa/afa-site-complet.html`, fabriqué par `build-single-file.js` à partir du
dépôt, pèse environ 1,04 Mo et **ne contient ni le duel, ni le suivi, ni les
modules 3 et 4**. La version en ligne en pèse 1,72.

Republier le bundle du dépôt sur l'adresse de l'artefact **écrase tout cela**.
Ne le faites qu'en connaissance de cause.

## Contenu

| Fichier | Date | Taille | Contient |
|---------|------|--------|----------|
| `artefact-publie-2026-12-02.html` | 2 déc. 2026 | 1,72 Mo | Duel, suivi des participants, modules 1 à 4 |

## Restaurer

Republier le fichier voulu à l'adresse de l'artefact. Les capacités déclarées
(`db`, `user`) sont conservées d'une republication à l'autre tant qu'on ne les
redéclare pas explicitement.
