# AFA Suisse — version publique

Site d'entraînement à l'examen **Intermédiaire en assurance AFA**, publié à
l'adresse <https://lilian93000.github.io/Pok-mon-/afa/>.

Un seul fichier, `index.html` : ni installation, ni compte, ni serveur. Il
s'ouvre dans n'importe quel navigateur et toute la progression reste dans le
navigateur de la personne qui l'utilise.

## Origine

Cette page est la version publiée sur claude.ai, adaptée pour fonctionner hors
de la plateforme. Sur claude.ai, le site s'appuie sur le stockage partagé
(`db` et `user`) pour le duel, le suivi des participants et la progression
rattachée au compte. Rien de tout cela n'existe sur un hébergement statique,
et le code le détecte déjà : le suivi s'affiche comme indisponible et la
progression bascule sur le stockage du navigateur.

## Le duel sans compte

Seul le duel demandait une adaptation. Il reposait sur une base partagée ;
il repose désormais sur le **code du duel lui-même** :

- le premier caractère du code porte le périmètre (Base ou Non-vie) et la
  longueur (10 ou 20 questions) ;
- les quatre suivants servent de graine à un tirage déterministe.

Deux joueurs qui saisissent le même code obtiennent donc **exactement la même
série**, sans que rien ne circule entre eux. À la fin, chacun obtient un jeton
de résultat à transmettre à l'autre ; celui qui le colle voit le classement
complet et le vainqueur.

Conséquence voulue : **personne ne peut rien modifier**. Le site est servi en
lecture seule depuis ce dépôt, il n'y a ni compte à créer, ni niveau d'accès à
accorder, ni invitation à renouveler.

## Mise à jour

Le workflow `.github/workflows/deploy.yml` publie la totalité du dépôt à chaque
poussée sur cette branche. Remplacer `afa/index.html` suffit donc à mettre le
site à jour.

La version de référence, telle que publiée sur claude.ai, est conservée dans
la branche de travail sous `afa/sauvegardes/`.
