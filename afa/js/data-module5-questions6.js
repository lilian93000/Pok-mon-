/* =============================================================
   AFA – Module 5, Vie et prévoyance
   Questions, sixième série — chapitres c4 et c5

   Deuxième pilier dans le détail : étendue de la protection selon
   l'âge, calcul de la rente, avoir prévisionnel, prestations aux
   survivants, capitalisation et ses quatre garde-fous, frontière
   de l'obligatoire et du surobligatoire. Puis la LAA : chemin du
   travail, assurance par convention, lésions assimilées, liste des
   maladies, indemnités journalières, rentes, réductions et refus.
   Montants valables dès le 1er janvier 2027.
   ============================================================= */
(function () {
  const M = (window.AFA_MODULES || []).find(x => x.id === 'm5');
  if (!M) return;
  const q4 = (o) => Object.assign({ lvl: 'off', chap: 'c4' }, o);
  const q5 = (o) => Object.assign({ lvl: 'off', chap: 'c5' }, o);
  const VF = ['Vrai', 'Faux'];

  M.questions.push(

    /* ═════════════════ c4 — prévoyance professionnelle ═════════════════ */
    q4({
      id: 'v4001', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Deuxième pilier, composition',
      q: "Quels régimes le deuxième pilier englobe-t-il ?",
      choices: [
        "La prévoyance professionnelle vieillesse, survivants et invalidité, et l'assurance accidents",
        "La seule prévoyance professionnelle selon la LPP",
        "La prévoyance professionnelle et l'assurance-maladie",
        "La prévoyance professionnelle et la prévoyance individuelle liée"
      ],
      answer: [0],
      explain: "Deux régimes, et pas un seul : la PP selon la LPP et l'AA selon la LAA. C'est une erreur fréquente que de réduire le deuxième pilier à la caisse de pension."
    }),
    q4({
      id: 'v4002', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Deuxième pilier, objectif du maintien du niveau de vie',
      q: "Qui garantit le maintien approprié du niveau de vie antérieur ?",
      choices: [
        "Le premier et le deuxième pilier ensemble, pas le deuxième seul",
        "Le deuxième pilier à lui seul",
        "Le deuxième et le troisième pilier ensemble",
        "Le troisième pilier à lui seul"
      ],
      answer: [0],
      explain: "C'est l'objectif du couple : le deuxième pilier étend la couverture du premier, il ne la remplace pas. D'où le mécanisme du salaire coordonné, qui déduit précisément la part déjà couverte par l'AVS."
    }),
    q4({
      id: 'v4003', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, cotisations des chômeurs',
      q: "Pourquoi les cotisations à la prévoyance professionnelle sont-elles moins élevées pour les bénéficiaires d'indemnités de chômage ?",
      choices: [
        "Parce que l'épargne vieillesse n'est pas financée : seuls les risques de décès et d'invalidité sont couverts",
        "Parce que la caisse de chômage en prend la moitié à sa charge",
        "Parce que le salaire coordonné est calculé sur l'indemnité et non sur l'ancien salaire",
        "Parce que la loi fixe un taux réduit pour les chômeurs"
      ],
      answer: [0],
      explain: "Le chômeur reste protégé contre le décès et l'invalidité mais ne constitue plus de capital : sa cotisation ne finance que les primes de risque. Son avoir de vieillesse est donc gelé pendant toute la durée du chômage."
    }),
    q4({
      id: 'v4004', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, début de la couverture vieillesse',
      q: "À partir de quand la protection pour le risque vieillesse commence-t-elle ?",
      choices: [
        "Le 1er janvier de l'année qui suit le 24e anniversaire",
        "Le 1er janvier de l'année qui suit le 17e anniversaire",
        "Le jour du 25e anniversaire",
        "Dès le premier jour de travail, quel que soit l'âge"
      ],
      answer: [0],
      explain: "Le jeune travailleur est donc assuré sept ans contre le décès et l'invalidité avant de commencer à épargner. Cela explique aussi pourquoi les rentes de survivants des jeunes sont faibles : la période productrice d'intérêts est brève."
    }),
    q4({
      id: 'v4005', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, les trois catégories de prestations',
      q: "À quelle catégorie chacune de ces prestations appartient-elle ?",
      cols: ['Vieillesse', 'Invalidité', 'Survivants'],
      rows: [
        "La rente de vieillesse",
        "La rente d'invalidité",
        "La rente de viduité",
        "La rente d'orphelin"
      ],
      answer: [0, 1, 2, 2],
      explain: "Chaque catégorie comporte en outre une rente pour enfant : rente pour enfant du retraité, rente d'enfant d'invalide, et rente d'orphelin pour les survivants. Toutes les trois valent 20 % de la rente principale."
    }),
    q4({
      id: 'v4006', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, prestation en capital',
      q: "Quelle part de son avoir de vieillesse l'assuré a-t-il le droit de retirer en capital ?",
      choices: [
        "Au moins un quart, le reste étant versé en rentes réduites en proportion",
        "La moitié au maximum",
        "La totalité, à son choix",
        "Rien : la prestation est obligatoirement viagère"
      ],
      answer: [0],
      explain: "Le quart est un minimum légal : le règlement peut être plus généreux. La prestation de vieillesse reste en principe viagère, et presque tous les ayants droit bénéficient d'une rente leur vie durant."
    }),
    q4({
      id: 'v4007', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, définition du surobligatoire',
      q: "Que désigne exactement le terme d'assurance surobligatoire ?",
      choices: [
        "Toute extension du minimum légal prévu par la LPP",
        "Les seules prestations assurées au-delà du salaire maximum LPP",
        "Les prestations réservées aux cadres",
        "Les assurances conclues individuellement par les employés"
      ],
      answer: [0],
      explain: "La définition est volontairement large : dès qu'une caisse fait mieux que le minimum légal, on est dans le surobligatoire, que ce soit sur le salaire assuré, le cercle des ayants droit ou le montant des rentes."
    }),
    q4({
      id: 'v4008', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Le compte de vieillesse de M. Pralong accuse un solde de 353 000 fr. au moment de sa retraite.",
      theme: 'LPP, calcul de la rente de vieillesse',
      q: "Quelle rente annuelle en découle au taux de conversion de 2027 ?",
      choices: ["24 004 fr.", "23 800 fr.", "25 416 fr.", "22 592 fr."],
      answer: [0],
      explain: "353 000 × 6,8 % = 24 004 fr. de rente viagère annuelle, soit un peu plus de 2 000 fr. par mois. Le texte du support annonce 350 000 fr., mais seul 353 000 donne exactement 24 004 : il faut se fier au tableau de calcul."
    }),
    q4({
      id: 'v4009', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, les trois paramètres prescrits',
      q: "Quelle valeur chacun de ces paramètres prend-il en 2027 ?",
      cols: ['2,0 %', '6,80 %', '7, 10, 15 ou 18 %'],
      rows: [
        "Le taux d'intérêt minimal",
        "Le taux de conversion",
        "La bonification de vieillesse, selon l'âge"
      ],
      answer: [0, 1, 2],
      explain: "Les trois sont prescrits par le Conseil fédéral pour le seul régime obligatoire : dans le surobligatoire, ils ne s'appliquent pas. Le taux de conversion est identique pour les hommes et pour les femmes."
    }),
    q4({
      id: 'v4010', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, histoire du taux de conversion',
      q: "Quel était le taux de conversion LPP jusqu'à la fin 2004 ?",
      choices: ["7,2 %", "6,8 %", "6,4 %", "7,5 %"],
      answer: [0],
      explain: "L'espérance de vie augmentant, il a été ramené progressivement à 6,8 % d'ici 2014. Dans l'intervalle, hommes et femmes se voyaient appliquer un taux différent, en raison de l'augmentation simultanée de la rente AVS des femmes."
    }),
    q4({
      id: 'v4011', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, contrepartie de la baisse du taux de conversion',
      q: "Quelle contrepartie a accompagné l'abaissement du taux de conversion de 7,2 à 6,8 % ?",
      choices: [
        "La réduction de la déduction de coordination, qui a augmenté le salaire coordonné et donc l'avoir de vieillesse",
        "L'augmentation du taux d'intérêt minimal",
        "L'abaissement du seuil d'entrée LPP",
        "L'augmentation de la contribution de l'employeur"
      ],
      answer: [0],
      explain: "Ce double mouvement a permis d'éviter une baisse sensible des futures rentes : on répartit l'avoir sur plus d'années, mais l'avoir lui-même est plus important. La logique est la même que celle des mesures de compensation d'AVS 21."
    }),
    q4({
      id: 'v4012', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, les trois réformes rejetées',
      q: "Quel était le contenu de chacun de ces projets soumis au peuple ?",
      cols: ['Taux de conversion de 6,8 à 6,4 %', 'Prévoyance vieillesse 2020, taux à 6 %', 'Réforme LPP avec supplément de rente transitoire'],
      rows: [
        "La votation du 7 mars 2010",
        "La votation du 24 septembre 2017",
        "La votation du 22 septembre 2024"
      ],
      answer: [0, 1, 2],
      explain: "Les trois ont été rejetées par le peuple. Le taux de conversion minimal reste donc 6,8 % : toute question qui suppose qu'il a été abaissé depuis est fausse."
    }),
    q4({
      id: 'v4013', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, leçon tirée du refus de 2017',
      q: "Quelle leçon a été tirée du rejet de Prévoyance vieillesse 2020 ?",
      choices: [
        "Réformer l'AVS et la PP dans un seul projet était trop complexe : on procède désormais par deux propositions distinctes",
        "Il fallait renoncer à toute baisse du taux de conversion",
        "Il fallait d'abord relever l'âge de la retraite des hommes",
        "Il fallait soumettre la réforme au Parlement seulement"
      ],
      answer: [0],
      explain: "C'est ainsi qu'AVS 21 a pu passer en 2022, séparément. La réforme LPP de 2024, elle, visait à renforcer le financement du deuxième pilier, à maintenir le niveau des rentes et à améliorer la couverture des personnes à temps partiel."
    }),
    q4({
      id: 'v4014', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, avoir de vieillesse prévisionnel',
      q: "Comment se compose l'avoir de vieillesse prévisionnel qui sert à calculer une rente d'invalidité ?",
      choices: [
        "Le solde du compte à la survenance de l'invalidité, intérêts compris, plus les bonifications futures sans les intérêts",
        "Le solde du compte à la survenance de l'invalidité seulement",
        "Les bonifications futures seulement, avec intérêts composés",
        "Le solde du compte multiplié par le nombre d'années jusqu'à la retraite"
      ],
      answer: [0],
      explain: "C'est la subtilité du calcul : les intérêts comptent pour le passé, pas pour l'avenir. On ne connaît pas l'avoir qui sera disponible à la retraite, il faut donc l'extrapoler, puis lui appliquer le taux de conversion."
    }),
    q4({
      id: 'v4015', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, conditions de la rente de viduité',
      q: "Ce conjoint survivant a-t-il droit à une rente de viduité ?",
      cols: ['Rente de viduité', 'Indemnité en capital seulement'],
      rows: [
        "Une veuve de 38 ans avec un enfant à charge",
        "Un veuf de 52 ans, marié depuis 20 ans, sans enfant à charge",
        "Une veuve de 40 ans, mariée depuis 3 ans, sans enfant",
        "Un veuf de 47 ans, marié depuis 2 ans, sans enfant"
      ],
      answer: [0, 0, 1, 1],
      explain: "Deux conditions alternatives : avoir au moins un enfant à charge, ou avoir plus de 45 ans et au moins cinq ans de mariage. Le troisième cas échoue sur l'âge, le quatrième sur la durée du mariage — les deux exigences vont ensemble."
    }),
    q4({
      id: 'v4016', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, indemnité en capital du conjoint survivant',
      q: "À combien se monte l'indemnité en capital versée au conjoint survivant qui ne remplit pas les conditions de la rente ?",
      choices: [
        "Trois fois la rente annuelle de viduité",
        "Une fois la rente annuelle de viduité",
        "Cinq fois la rente annuelle de viduité",
        "Un échelon de 1, 3 ou 5 rentes selon la durée du mariage"
      ],
      answer: [0],
      explain: "Le montant est fixe dans la PP, contrairement à la LAA où l'indemnité de la veuve est échelonnée de 1 à 5 rentes selon la durée du mariage. Ne pas confondre les deux barèmes."
    }),
    q4({
      id: 'v4017', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, durée de la rente de viduité',
      q: "Jusqu'à quand la rente de viduité est-elle servie ?",
      choices: [
        "À vie, ou jusqu'au remariage",
        "Pendant dix ans au maximum",
        "Jusqu'à l'âge de référence du survivant",
        "Jusqu'à ce que le dernier enfant ait 25 ans"
      ],
      answer: [0],
      explain: "Le remariage est la seule cause d'extinction en dehors du décès — c'est l'un des rares cas où l'état civil éteint une prestation. La rente se monte à 60 % de la rente de vieillesse ou d'invalidité du défunt."
    }),
    q4({
      id: 'v4018', type: 'grid', pts: 2, cx: 'Moyenne',
      ctx: "Mme Artois, médecin cheffe de 48 ans, meurt en activité. Son mari s'occupait du ménage et des deux enfants de 12 et 15 ans.",
      theme: 'LPP, base de calcul des prestations aux survivants',
      q: "Sur quelle rente les prestations se calculent-elles, et à quel taux ?",
      cols: ['60 % de la rente d\'invalidité qu\'elle aurait touchée', '20 % de la rente d\'invalidité qu\'elle aurait touchée', '60 % de sa rente de vieillesse'],
      rows: [
        "La rente de M. Artois",
        "La rente de chacun des deux enfants"
      ],
      answer: [0, 1],
      explain: "Comme elle n'était pas encore à la retraite, la base est la rente d'invalidité, et non la rente de vieillesse. Si le défunt était déjà retraité, c'est sa rente de vieillesse qui sert de base, avec les mêmes taux de 60 et 20 %."
    }),
    q4({
      id: 'v4019', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "M. Koller, 70 ans et retraité, décède. Mme Koller a 58 ans, ils étaient mariés depuis 35 ans, et leurs enfants ont 30 et 34 ans.",
      theme: 'LPP, prestations aux survivants, cas pratique',
      q: "Qui a droit à quoi ?",
      choices: [
        "Mme Koller touche 60 % de la rente de vieillesse de son mari ; les enfants ne reçoivent rien",
        "Mme Koller touche 60 % et chaque enfant 20 %",
        "Mme Koller touche une indemnité en capital, les enfants rien",
        "Personne ne touche rien, le défunt étant déjà retraité"
      ],
      answer: [0],
      explain: "Elle remplit la deuxième condition : plus de 45 ans et plus de cinq ans de mariage. Les enfants, eux, avaient plus de 25 ans au moment du décès : la rente d'orphelin n'est plus due."
    }),
    q4({
      id: 'v4020', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, égalité entre veufs et veuves',
      q: "Qu'est-ce qui distingue la prévoyance professionnelle du premier pilier en matière de survivants ?",
      choices: [
        "Elle met veufs et veuves sur pied d'égalité",
        "Elle n'accorde de rente qu'aux veuves",
        "Elle plafonne les rentes de survivants à 150 %",
        "Elle n'accorde de rente qu'en cas de décès par accident"
      ],
      answer: [0],
      explain: "C'est précisément l'inégalité du premier pilier que la Cour européenne des droits de l'homme a jugée inadmissible, et qui fait l'objet de la révision en cours. La LAA, elle, reste inégalitaire sur ce point."
    }),
    q4({
      id: 'v4021', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, surindemnisation',
      q: "À quelle condition une caisse de pension peut-elle réduire ses prestations lorsque le total dépasse 90 % du gain ?",
      choices: [
        "Seulement si son règlement le prévoit",
        "Dans tous les cas, la loi l'imposant",
        "Seulement avec l'accord de l'assuré",
        "Seulement si l'AI a déjà réduit sa propre rente"
      ],
      answer: [0],
      explain: "Le règlement de la caisse s'applique : la réduction n'est pas automatique. La même règle vaut pour les prestations de survivants, les rentes de la PP étant en général versées en complément de celles de l'AI ou de l'AVS."
    }),
    q4({
      id: 'v4022', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LPP, conséquences de la faillite d\'une caisse',
      q: "Quelles seraient les conséquences de la faillite d'une caisse de pension ?",
      choices: [
        "Les bénéficiaires de rentes ne recevraient plus rien",
        "Les salariés actifs perdraient l'avoir de vieillesse déjà accumulé",
        "Les cotisations déjà versées seraient remboursées par la Confédération",
        "Les rentes seraient reprises par l'AVS"
      ],
      answer: [0, 1],
      explain: "Ni la Confédération ni l'AVS n'interviennent : c'est précisément pour cela que la LPP a prévu quatre garde-fous, dont le fonds de garantie, auquel toutes les institutions sont obligatoirement affiliées."
    }),
    q4({
      id: 'v4023', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LPP, les quatre garde-fous de la capitalisation',
      q: "Quels garde-fous la LPP a-t-elle prévus contre la faillite d'une caisse de pension ?",
      choices: [
        "Une surveillance cantonale ou fédérale",
        "Un organe de contrôle qui examine chaque année la gestion et le placement de la fortune",
        "Un expert agréé en matière de prévoyance professionnelle, qui établit un rapport écrit",
        "Le fonds de garantie, auquel l'affiliation est obligatoire",
        "Une garantie de la Confédération sur les avoirs de vieillesse"
      ],
      answer: [0, 1, 2, 3],
      explain: "La faillite d'une caisse aurait des conséquences dramatiques : plus de rentes pour les bénéficiaires, et perte de l'avoir déjà accumulé pour les actifs. L'expert vérifie que la caisse offre en tout temps la garantie de remplir ses engagements."
    }),
    q4({
      id: 'v4024', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, primauté des cotisations et des prestations',
      q: "À quel système chaque caractéristique se rattache-t-elle ?",
      cols: ['Primauté des cotisations', 'Primauté des prestations'],
      rows: [
        "Ce sont les cotisations qui sont fixées en premier",
        "Le montant de la prestation est garanti à l'avance",
        "La prestation dépend de l'avoir accumulé pendant la vie active",
        "Une augmentation de salaire crée un trou dans le financement"
      ],
      answer: [0, 1, 0, 1],
      explain: "Presque toutes les caisses ont adopté la primauté des cotisations, précisément à cause de ce trou : il faut le combler par une hausse des cotisations ou un rachat. Le même problème surgit lors d'un changement de caisse."
    }),
    q4({
      id: 'v4025', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, avantage de la primauté des prestations',
      q: "Quel avantage la primauté des prestations offre-t-elle à l'employé ?",
      choices: [
        "Un avantage sécuritaire : il sait à l'avance ce qu'il touchera",
        "Des cotisations plus faibles",
        "Un rendement garanti supérieur",
        "La possibilité de racheter librement des années"
      ],
      answer: [0],
      explain: "En primauté des cotisations, l'employé vit au contraire avec une incertitude sur le montant final, puisque celui-ci dépend de l'avoir accumulé et de son rendement. La sécurité se paie en rigidité pour la caisse."
    }),
    q4({
      id: 'v4026', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, frontière de l\'obligatoire dans le salaire',
      q: "De quel régime chaque partie du salaire relève-t-elle ?",
      cols: ['Assurance obligatoire', 'Assurance surobligatoire'],
      rows: [
        "Le salaire coordonné",
        "La partie du salaire inférieure au seuil d'entrée",
        "La partie du salaire supérieure au salaire maximum LPP"
      ],
      answer: [0, 1, 1],
      explain: "La frontière ne passe pas entre deux contrats mais à l'intérieur du salaire. Dans la partie obligatoire, les règles sur les bonifications, le taux d'intérêt minimal et le taux de conversion doivent être respectées ; ailleurs, non."
    }),
    q4({
      id: 'v4027', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LPP, dispositions inapplicables au surobligatoire',
      q: "Quelles dispositions légales ne s'appliquent pas à l'assurance surobligatoire ?",
      choices: [
        "Celles relatives aux bonifications de vieillesse",
        "Celle relative au taux d'intérêt minimal",
        "Celle relative au taux de conversion",
        "Celles relatives à l'affiliation obligatoire au fonds de garantie"
      ],
      answer: [0, 1, 2],
      explain: "Le régime surobligatoire offre beaucoup plus de liberté — et c'est exactement ce qui le rend moins protecteur : une caisse peut y appliquer un taux de conversion inférieur à 6,8 %. L'affiliation au fonds de garantie, elle, reste obligatoire."
    }),
    q4({
      id: 'v4028', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, plafond du surobligatoire',
      q: "Quel est le salaire maximal assurable dans le régime surobligatoire en 2027 ?",
      choices: [
        "921 600 fr., soit dix fois le plafond LPP",
        "92 160 fr., le plafond LPP lui-même",
        "460 800 fr., soit cinq fois le plafond LPP",
        "Il n'y a pas de plafond"
      ],
      answer: [0],
      explain: "10 × 92 160 = 921 600 fr. Tout ce qui dépasse ce montant ne peut plus être couvert par la prévoyance du personnel, ni dans l'obligatoire ni dans le surobligatoire : la liberté du surobligatoire a donc une limite."
    }),
    q4({
      id: 'v4029', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, bénéficiaires des extensions surobligatoires',
      q: "À qui l'extension des rentes de survivants et d'invalidité profite-t-elle surtout ?",
      choices: [
        "Aux jeunes travailleurs, dont la période de cotisations productrice d'intérêts est brève",
        "Aux travailleurs proches de la retraite",
        "Aux cadres supérieurs uniquement",
        "Aux travailleurs à temps partiel"
      ],
      answer: [0],
      explain: "Leur rente obligatoire est faible parce que l'avoir prévisionnel est calculé sur une courte période et sur un salaire en général peu élevé. Le règlement peut aussi prévoir un capital décès en plus des rentes."
    }),
    q4({
      id: 'v4030', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, union libre dans le surobligatoire',
      q: "Quelle durée minimale l'union libre doit-elle avoir atteinte pour que le partenaire puisse être inclus dans le cercle des ayants droit ?",
      choices: ["Cinq ans", "Deux ans", "Dix ans", "Un an"],
      answer: [0],
      explain: "L'extension vaut aussi pour les partenaires de même sexe, et pour les personnes à l'entretien desquelles le défunt subvenait en grande partie. Tout cela relève du règlement de la caisse, pas de la loi."
    }),
    q4({
      id: 'v4031', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, caisse enveloppante et solution splitting',
      q: "À quelle organisation chaque caractéristique correspond-elle ?",
      cols: ['Caisse enveloppante', 'Solution splitting'],
      rows: [
        "Minimum légal et surobligatoire réunis dans un seul contrat",
        "L'assuré reçoit deux attestations et deux règlements",
        "Choisie lorsque l'entreprise octroie le surobligatoire à tout son personnel",
        "Aussi appelée assurance des cadres ou assurance Bel-étage"
      ],
      answer: [0, 1, 0, 1],
      explain: "Le moyen mnémotechnique le plus sûr : une attestation, c'est l'enveloppante ; deux attestations, c'est le splitting. Dans ce dernier, la catégorie privilégiée est le plus souvent celle des cadres, d'où le nom d'étage noble."
    }),
    q4({
      id: 'v4032', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, mesures en faveur des travailleurs âgés',
      q: "Quelle mesure correspond à chaque situation ?",
      cols: ['Maintien du salaire assuré au niveau antérieur', 'Poursuite des cotisations jusqu\'à 70 ans'],
      rows: [
        "Un assuré de 59 ans réduit son taux d'activité, avec une baisse de salaire de 40 %",
        "Un assuré souhaite continuer à travailler après l'âge ordinaire de la retraite"
      ],
      answer: [0, 1],
      explain: "La première mesure s'ouvre à partir de 58 ans et suppose une diminution de salaire de 50 % au maximum. Les deux visent à encourager la participation des travailleurs âgés au marché du travail."
    }),
    q4({
      id: 'v4033', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, distinguer les trois institutions supplétives',
      q: "Quelle institution correspond à chaque description ?",
      cols: ['Caisse supplétive LAA', 'Institution supplétive LPP', 'Fonds de garantie LPP'],
      rows: [
        "Filet de sécurité des assureurs privés accidents contre l'insolvabilité",
        "Caisse de prévoyance de dernier recours pour les chômeurs et les employeurs sans caisse",
        "Centrale du 2e pilier pour les avoirs oubliés"
      ],
      answer: [0, 1, 2],
      explain: "Trois noms voisins pour trois rôles distincts : l'un couvre l'insolvabilité en matière d'accidents, l'autre assure ceux que personne n'assure, le troisième protège financièrement la prévoyance professionnelle."
    }),
    q4({
      id: 'v4034', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, contradiction du support sur la rente d\'invalidité',
      q: "Une question propose les réponses « un quart de rente, une demie, trois quarts, une rente entière ». Que faut-il en penser ?",
      choices: [
        "C'est la formulation de l'ancien droit, remplacée depuis 2022 par le système linéaire",
        "C'est la formulation correcte du droit en vigueur",
        "C'est la formulation propre à la LAA",
        "C'est la formulation du surobligatoire"
      ],
      answer: [0],
      explain: "La récapitulation du support n'a pas été mise à jour alors que le corps de la même leçon décrit le système linéaire. Les paliers ne subsistent que pour les rentes en cours soumises aux dispositions transitoires."
    }),
    q4({
      id: 'v4035', type: 'grid', pts: 2, cx: 'Moyenne',
      ctx: "Un assuré de la prévoyance professionnelle présente un degré d'invalidité de 46 %.",
      theme: 'LPP, application du système linéaire',
      q: "Quelle fraction de la rente entière lui revient dans chaque régime ?",
      cols: ['40 %', '46 %', '25 %'],
      rows: [
        "Dans la prévoyance professionnelle",
        "Dans l'assurance-invalidité",
        "Dans l'assurance-accidents"
      ],
      answer: [0, 0, 1],
      explain: "25 + (6 × 2,5) = 40 % dans l'AI comme dans la PP, qui appliquent le même barème. L'AA, elle, ne connaît pas de paliers : la rente suit exactement le degré, soit 46 % — et son seuil d'entrée est de 10 % au lieu de 40 %."
    }),
    q4({
      id: 'v4036', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, rente d\'enfant d\'invalide',
      q: "À combien s'élève la rente d'enfant d'un bénéficiaire de rente d'invalidité de la PP ?",
      choices: [
        "20 % de la rente d'invalidité, par enfant à charge",
        "40 % de la rente d'invalidité, par enfant à charge",
        "60 % de la rente d'invalidité, pour l'ensemble des enfants",
        "20 % de la rente de vieillesse maximale"
      ],
      answer: [0],
      explain: "Elle est versée jusqu'au 18e anniversaire, prolongée jusqu'à la fin des études si l'enfant est encore en formation, au maximum jusqu'à 25 ans. Dans l'AI, le taux correspondant est de 40 %."
    }),
    q4({
      id: 'v4037', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, délai d\'attente de la rente d\'invalidité',
      q: "Quel est le délai d'attente ordinaire avant le versement d'une rente d'invalidité de la PP ?",
      choices: ["Un an, comme dans l'AI", "Six mois", "Deux ans", "Trois mois"],
      answer: [0],
      explain: "Le parallélisme avec l'AI est voulu : les deux régimes se coordonnent, la PP venant compléter l'AI. L'extension à deux ans n'est admise que si une assurance collective d'indemnités journalières prend le relais entre-temps."
    }),
    q4({
      id: 'v4038', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, âge de référence dans le deuxième pilier',
      q: "L'âge de référence de la prévoyance professionnelle est-il le même que celui de l'AVS ?",
      choices: [
        "Oui : depuis AVS 21, il est identique et uniformisé pour les femmes à partir de 2028",
        "Non : il reste de 65 ans pour les hommes et de 64 ans pour les femmes",
        "Non : il est fixé librement par chaque caisse",
        "Oui, mais seulement dans le régime surobligatoire"
      ],
      answer: [0],
      explain: "Le relèvement progressif de trois mois par classe d'âge, à partir de 1961 et dès le 1er janvier 2025, vaut pour les deux piliers. Ce qui reste propre à la caisse, c'est la possibilité d'anticiper ou d'ajourner."
    }),
    q4({
      id: 'v4039', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, financement de la capitalisation',
      q: "De quoi le capital de couverture d'un assuré est-il formé ?",
      choices: [
        "Des cotisations versées à parts égales par l'assuré et l'employeur, plus le rendement du capital",
        "Des seules cotisations de l'employeur",
        "Des cotisations et d'une contribution de la Confédération",
        "Des cotisations et du produit du fonds de garantie"
      ],
      answer: [0],
      explain: "Le rendement comprend les intérêts et les intérêts composés de l'avoir existant — c'est le troisième cotisant, souvent décisif sur quarante ans. Aucun pouvoir public ne finance la prévoyance professionnelle."
    }),
    q4({
      id: 'v4040', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, exemple de l\'entreprise XY',
      q: "Que change une caisse dont le règlement couvre l'entier du salaire et non le seul salaire coordonné ?",
      choices: [
        "Les cotisations sont plus élevées, mais les bonifications et donc les rentes le sont aussi",
        "Les cotisations restent les mêmes, seules les rentes augmentent",
        "Le taux de conversion légal s'applique à l'ensemble du salaire",
        "La caisse sort du champ de la surveillance"
      ],
      answer: [0],
      explain: "C'est l'extension surobligatoire la plus courante en matière de vieillesse : plus l'avoir de vieillesse est important, plus la rente est confortable. Elle couvre à la fois la part sous le seuil d'entrée et celle au-dessus du plafond."
    }),

    /* ═════════════════ c5 — assurance-accidents ═════════════════ */
    q5({
      id: 'v5001', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, couverture selon l\'horaire hebdomadaire',
      q: "Contre quoi ces personnes sont-elles assurées ?",
      cols: ['AP, MP et ANP', 'AP et MP seulement', 'ANP seulement'],
      rows: [
        "Un salarié travaillant 20 heures par semaine chez le même employeur",
        "Un salarié travaillant 6 heures par semaine chez le même employeur",
        "Un demandeur d'emploi touchant des indemnités journalières de l'AC"
      ],
      answer: [0, 1, 2],
      explain: "Le seuil des huit heures hebdomadaires auprès du même employeur décide de la couverture des accidents non professionnels. Le chômeur, lui, n'a plus d'activité professionnelle : seuls les ANP le concernent."
    }),
    q5({
      id: 'v5002', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, destinataire de l\'indemnité journalière',
      q: "L'indemnité journalière LAA peut-elle être versée directement au travailleur ?",
      choices: [
        "Oui, si l'employeur et le travailleur en conviennent ainsi",
        "Non : elle est toujours versée à l'employeur",
        "Non : elle est toujours versée au travailleur",
        "Oui, dès que les rapports de travail ont pris fin"
      ],
      answer: [0],
      explain: "En principe elle va à l'employeur, à charge pour lui de la reverser en lieu et place du salaire qu'il est tenu de continuer à payer. L'arrangement inverse est possible, mais il suppose l'accord des deux parties."
    }),
    q5({
      id: 'v5003', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, enjeu de la qualification du trajet',
      q: "Quelle est la conséquence pratique de la qualification du trajet pour un travailleur occupé plus de huit heures par semaine ?",
      choices: [
        "Elle change qui paie la prime : l'employeur seul pour les AP, le travailleur pouvant être mis à contribution pour les ANP",
        "Elle change le montant des prestations",
        "Elle change le délai d'attente des indemnités journalières",
        "Elle n'a aucune conséquence"
      ],
      answer: [0],
      explain: "Comme il est couvert dans les deux cas, la qualification ne modifie pas son droit. Elle détermine en revanche la branche qui supporte le sinistre, et donc la charge de la prime."
    }),
    q5({
      id: 'v5004', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, origine de la caisse supplétive',
      q: "Qui a créé la caisse supplétive LAA, et à qui sert-elle de filet de sécurité ?",
      choices: [
        "Les assureurs privés pratiquant l'assurance-accidents professionnels, pour eux-mêmes",
        "La Confédération, pour les employeurs sans assurance",
        "La Suva, pour les branches qui ne lui sont pas soumises",
        "Les caisses-maladie reconnues, pour leurs assurés"
      ],
      answer: [0],
      explain: "C'est une création des assureurs privés, et non une institution étatique. Elle intervient quand l'employeur ne peut plus faire face à ses engagements, ou quand l'organisme auprès duquel il s'est assuré devient insolvable."
    }),
    q5({
      id: 'v5005', type: 'grid', pts: 2, cx: 'Moyenne',
      ctx: "M. Bless a donné son congé pour le 30 juin et commence un nouvel emploi le 1er novembre. De juillet à octobre, il est en Angleterre pour un séjour linguistique privé.",
      theme: 'LAA, couverture entre deux emplois',
      q: "Quelle est sa protection pendant chaque période ?",
      cols: ['MP, AP et ANP', 'ANP seulement, au titre des 31 jours', 'ANP par assurance par convention'],
      rows: [
        "Jusqu'au 30 juin",
        "Du 1er au 31 juillet",
        "Du 1er août au 31 octobre",
        "Dès le 1er novembre"
      ],
      answer: [0, 1, 2, 0],
      explain: "Les trois mois d'août à octobre font moins de six mois : la convention couvre tout son séjour. Sans elle, il aurait été sans protection accidents dès le 1er août, son assurance-maladie ne couvrant alors que les soins."
    }),
    q5({
      id: 'v5006', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, frais funéraires',
      q: "Comment les frais funéraires sont-ils pris en charge par l'assurance-accidents ?",
      choices: [
        "Remboursés à hauteur d'un montant limite maximal",
        "Remboursés intégralement, sans plafond",
        "Remboursés à 80 %, comme les prestations en espèces",
        "Ils ne sont pas couverts"
      ],
      answer: [0],
      explain: "L'assurance paie en outre le transport du corps jusqu'au lieu où la personne sera ensevelie. C'est aussi la seule prestation qui subsiste lorsque l'assurance refuse tout le reste pour faute intentionnelle de l'assuré."
    }),
    q5({
      id: 'v5007', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, indemnité journalière et jours non ouvrables',
      q: "L'indemnité journalière LAA est-elle due les dimanches et les jours fériés ?",
      choices: [
        "Oui : elle est due pour chaque jour, le calcul partant d'une division par 365",
        "Non : seuls les jours ouvrables sont indemnisés",
        "Non : l'assurance alloue cinq indemnités par semaine",
        "Oui, mais à un taux réduit de moitié"
      ],
      answer: [0],
      explain: "C'est une différence nette avec l'assurance chômage, qui n'alloue que cinq indemnités par semaine. Ici le gain annuel est divisé par 365, puis l'indemnité vaut 80 % du résultat : 148 200 ÷ 365 × 80 % = 324,80 fr."
    }),
    q5({
      id: 'v5008', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, limite des lésions assimilées',
      q: "Dans quel cas l'assureur peut-il refuser ses prestations pour une lésion figurant sur la liste ?",
      choices: [
        "Lorsque le dommage est principalement dû à l'usure ou à la maladie",
        "Lorsque l'assuré a agi par négligence légère",
        "Lorsque la lésion survient pendant les loisirs",
        "Lorsque l'assuré ne peut pas désigner de cause extérieure"
      ],
      answer: [0],
      explain: "C'est la seule porte de sortie de l'assureur. La récapitulation le formule autrement : la prestation ne peut être réduite ou refusée que lorsque les lésions sont manifestement dues à une maladie antérieure ou à des phénomènes dégénératifs."
    }),
    q5({
      id: 'v5009', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, liste des maladies professionnelles',
      q: "Quelle conséquence la liste des maladies professionnelles a-t-elle sur la preuve ?",
      cols: ['Reconnue automatiquement, sauf cause prépondérante autre', 'L\'assuré doit prouver le lien avec son activité'],
      rows: [
        "L'affection figure sur la liste de l'Annexe 1 de l'OLAA",
        "L'affection ne figure pas sur la liste"
      ],
      answer: [0, 1],
      explain: "La preuve d'un lien de cause à effet manifeste est en général difficile à apporter : la liste renverse la charge de la preuve pour les affections les mieux documentées. Hors liste, la tâche de l'assuré est souvent insurmontable."
    }),
    q5({
      id: 'v5010', type: 'grid', pts: 2, cx: 'Moyenne',
      ctx: "Mme Solioz est secrétaire dans une étude d'avocat et travaille beaucoup à l'écran.",
      theme: 'LAA, maladies professionnelles, cas pratique',
      q: "Ces affections seront-elles reconnues comme maladies professionnelles ?",
      cols: ['Reconnue', 'Non reconnue'],
      rows: [
        "Des tendinites chroniques aux poignets, causées par une pression constante sur les nerfs",
        "Une tumeur au cerveau qu'elle attribue à l'électrosmog des écrans"
      ],
      answer: [0, 1],
      explain: "La première figure sur la liste : l'assurance est tenue de fournir ses prestations. La seconde n'y figure pas et rien n'est prouvé ; il lui faudrait démontrer que le travail à l'écran est à l'origine de son mal."
    }),
    q5({
      id: 'v5011', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, compétence subsidiaire de l\'assurance-maladie',
      q: "Qui prend en charge une atteinte à la santé qui n'est imputable ni à un accident ni à l'activité professionnelle ?",
      choices: [
        "L'assurance-maladie",
        "La caisse supplétive LAA",
        "L'employeur, au titre de son obligation de payer le salaire",
        "L'assurance-invalidité"
      ],
      answer: [0],
      explain: "La règle vaut pour les atteintes à la santé, les dommages corporels, les lésions assimilées et les maladies. D'où l'enjeu de la qualification : un même traitement coûte plusieurs centaines de francs en maladie et rien en accident."
    }),
    q5({
      id: 'v5012', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, charge des primes',
      q: "Qui supporte la prime de chaque branche ?",
      cols: ['Entièrement l\'employeur', 'Peut être répercutée sur le travailleur'],
      rows: [
        "Les accidents professionnels",
        "Les maladies professionnelles",
        "Les accidents non professionnels"
      ],
      answer: [0, 0, 1],
      explain: "L'employeur est le seul débiteur de l'assurance pour l'ensemble des cotisations, mais il peut répercuter la part ANP sur ses employés. S'il en assume la totalité, il le fait volontairement et en leur faveur."
    }),
    q5({
      id: 'v5013', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, unité de calcul des primes',
      q: "Dans quelle unité les primes de l'assurance-accidents sont-elles fixées ?",
      choices: [
        "En pour mille du salaire brut",
        "En pour cent du salaire brut, comme l'AVS",
        "En francs par jour travaillé",
        "En pour cent du salaire coordonné"
      ],
      answer: [0],
      explain: "C'est une particularité de la LAA. Le salaire assuré reste limité à 148 200 fr. en 2027, et le montant dépend aussi de la nature de l'activité de l'entreprise, les activités étant réparties en classes de risques."
    }),
    q5({
      id: 'v5014', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA et AC, origine du plafond commun',
      q: "D'où vient le gain maximal assuré de l'assurance chômage ?",
      choices: [
        "De la LAA, qui le fixe pour les deux assurances",
        "De la LACI, qui le fixe pour les deux",
        "De l'AVS, par référence à la rente maximale",
        "Du Conseil fédéral, chaque année séparément"
      ],
      answer: [0],
      explain: "Le plafond LAA de 148 200 fr. commande celui de l'AC, et le gain mensuel maximal de 12 350 fr. en découle directement par division par douze. Il était déjà à ce niveau en 2024 et le reste en 2027."
    }),
    q5({
      id: 'v5015', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, les cinq prestations pour soins et frais',
      q: "Ces frais sont-ils pris en charge au titre des prestations pour soins et remboursement de frais ?",
      cols: ['Pris en charge', 'Pas pris en charge à ce titre'],
      rows: [
        "Le traitement médical et les séjours hospitaliers en division commune",
        "Les frais d'acquisition ou de location de moyens auxiliaires simples et appropriés",
        "Les frais de transport du corps et les frais funéraires",
        "La perte de gain pendant l'incapacité de travail"
      ],
      answer: [0, 0, 0, 1],
      explain: "La perte de gain relève des prestations en espèces, pas du remboursement de frais. Les cinq postes de cette catégorie sont le traitement médical, les moyens auxiliaires, certains dommages matériels, les frais de transport et de sauvetage, et les frais funéraires."
    }),
    q5({
      id: 'v5016', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, début des indemnités journalières',
      q: "À partir de quel jour les indemnités journalières LAA sont-elles versées ?",
      choices: [
        "Dès le troisième jour après l'accident, soit un délai d'attente de deux jours",
        "Dès le premier jour",
        "Dès le sixième jour, soit un délai d'attente de cinq jours",
        "Dès le trente et unième jour"
      ],
      answer: [0],
      explain: "Le délai d'attente est donc très court, à comparer aux cinq jours de l'assurance chômage. Pendant ces deux jours, c'est l'employeur qui doit de sa poche 80 % du salaire."
    }),
    q5({
      id: 'v5017', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, montants journaliers 2027',
      q: "À quoi correspond chacun de ces montants en 2027 ?",
      cols: ['148 200 fr.', '406 fr.', '324,80 fr.'],
      rows: [
        "Le salaire maximal assuré LAA",
        "Le gain journalier maximal assuré",
        "L'indemnité journalière maximale assurée"
      ],
      answer: [0, 1, 2],
      explain: "148 200 ÷ 365 = 406 fr., puis 406 × 80 % = 324,80 fr. Noter la division par 365 et non par le nombre de jours ouvrables : l'indemnité est due pour chaque jour, dimanches et jours fériés compris."
    }),
    q5({
      id: 'v5018', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LAA, fin des indemnités journalières',
      q: "Quand les indemnités journalières LAA cessent-elles d'être versées ?",
      choices: [
        "Lorsque l'assuré recouvre sa capacité de travail",
        "Au décès de l'assuré",
        "À l'ouverture du droit à la rente d'invalidité",
        "À l'expiration d'un délai-cadre de deux ans"
      ],
      answer: [0, 1, 2],
      explain: "La LAA ne connaît pas de délai-cadre : il n'y a pas de durée maximale d'indemnisation comme dans l'assurance chômage. Le droit aux indemnités prend fin dès que les conditions de la rente d'invalidité sont remplies."
    }),
    q5({
      id: 'v5019', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, seuil de la rente d\'invalidité',
      q: "À partir de quel degré d'invalidité une rente LAA est-elle versée ?",
      choices: ["10 %", "40 %", "25 %", "50 %"],
      answer: [0],
      explain: "C'est la première des deux grandes différences avec l'AI et la PP, dont le seuil est de 40 % : une atteinte légère qui ne donne droit à rien dans l'AI ouvre un droit dans l'AA. La seconde différence est l'absence de paliers."
    }),
    q5({
      id: 'v5020', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, montant de la rente d\'invalidité',
      q: "À combien s'élève la rente d'invalidité LAA en cas d'invalidité totale ?",
      choices: [
        "80 % du salaire assuré",
        "90 % du salaire assuré",
        "100 % du salaire assuré",
        "70 % du salaire assuré"
      ],
      answer: [0],
      explain: "Elle est réduite en conséquence lorsque l'invalidité est partielle, très exactement au pourcentage du degré. Les 90 % que l'on rencontre ailleurs sont le plafond de coordination entre l'AI, l'AA et la PP, pas le taux de la rente."
    }),
    q5({
      id: 'v5021', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, accident après l\'âge de référence',
      q: "Un assuré qui exerce encore une activité lucrative après l'âge de référence a-t-il droit à une rente d'invalidité en cas d'accident ?",
      choices: [
        "Non : l'accident doit se produire avant l'âge de référence",
        "Oui, mais réduite de moitié",
        "Oui, aux mêmes conditions que les autres assurés",
        "Oui, jusqu'à 70 ans seulement"
      ],
      answer: [0],
      explain: "Il reste couvert pour les soins et les indemnités journalières, mais pas pour la rente : celle-ci remplace un revenu d'activité que l'AVS couvre déjà. C'est une limite importante à connaître dans le conseil aux travailleurs âgés."
    }),
    q5({
      id: 'v5022', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, ordre des trois rentes d\'invalidité',
      q: "Quel rôle chaque rente joue-t-elle dans la coordination ?",
      cols: ['Versée en premier, toujours en totalité', 'Complète les autres jusqu\'à 90 % du gain assuré', 'Vient en dernier, pour ce qui manque encore'],
      rows: [
        "La rente AI",
        "La rente d'invalidité AA",
        "La rente d'invalidité PP"
      ],
      answer: [0, 1, 2],
      explain: "L'AI paie tout, l'AA complète jusqu'à 90 %, la PP bouche ce qui manque encore — d'où le nom de rente complémentaire donné à la rente AA. Le plafond global est de 90 % du gain assuré."
    }),
    q5({
      id: 'v5023', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, intervention de la PP malgré la rente complémentaire',
      q: "Dans quel cas la prévoyance professionnelle verse-t-elle encore des prestations malgré la rente complémentaire AA ?",
      choices: [
        "Lorsque l'AI et l'AA n'atteignent pas 90 % du salaire, par exemple parce que le revenu dépassait le plafond LAA",
        "Lorsque l'assuré en fait la demande",
        "Lorsque le degré d'invalidité dépasse 70 %",
        "Jamais : la rente complémentaire épuise le droit"
      ],
      answer: [0],
      explain: "Les 90 % se calculent sur le gain assuré LAA, plafonné à 148 200 fr. : au-delà, le pourcentage du salaire réel est plus faible et la PP intervient, avec ses prestations légales et, si cela a été convenu, ses prestations surobligatoires."
    }),
    q5({
      id: 'v5024', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, allocation pour impotent, barème 2027',
      q: "Quel montant mensuel correspond à chaque degré d'impotence ?",
      cols: ['812 fr.', '1 624 fr.', '2 436 fr.'],
      rows: ["Impotence légère", "Impotence moyenne", "Impotence grave"],
      answer: [0, 1, 2],
      explain: "Le calcul se fait sur le gain journalier maximal assuré de 406 fr., multiplié par 2, 4 ou 6. Ces allocations sont payées mensuellement, et le droit suppose un besoin permanent de l'aide d'autrui."
    }),
    q5({
      id: 'v5025', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, nature de l\'indemnité pour atteinte à l\'intégrité',
      q: "Comment l'indemnité pour atteinte à l'intégrité doit-elle être comprise ?",
      choices: [
        "Comme le prix de la douleur, pour les atteintes physiques ou mentales subies",
        "Comme un complément de la rente d'invalidité",
        "Comme une avance sur les frais de soins futurs",
        "Comme une indemnité pour perte de gain future"
      ],
      answer: [0],
      explain: "C'est un versement unique, sans lien avec le revenu : elle se calcule sur le plafond, de sorte que deux assurés aux revenus très différents touchent exactement la même somme pour la même atteinte."
    }),
    q5({
      id: 'v5026', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LAA, atteintes réputées importantes et durables',
      q: "Quelles atteintes la LAA répute-t-elle importantes et durables ?",
      choices: [
        "La perte d'un membre : doigts, main, bras, pied, jambe",
        "Les très graves défigurations",
        "Les graves atteintes aux fonctions cérébrales",
        "Toute incapacité de travail supérieure à six mois"
      ],
      answer: [0, 1, 2],
      explain: "La durée de l'incapacité relève des indemnités journalières, pas de l'atteinte à l'intégrité. Les directives d'évaluation sont fixées en annexe de l'OAA et expriment l'indemnité en pour cent du salaire annuel maximal assuré."
    }),
    q5({
      id: 'v5027', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Un assuré perd une main dans un accident professionnel en 2027.",
      theme: 'LAA, calcul de l\'indemnité pour atteinte à l\'intégrité',
      q: "Quelle indemnité lui revient ?",
      choices: ["59 280 fr.", "29 640 fr.", "44 460 fr.", "74 100 fr."],
      answer: [0],
      explain: "La perte d'une main vaut 40 % du plafond LAA : 148 200 × 40 % = 59 280 fr. Le barème se retient par paliers de dix points — pouce 20 %, œil 30 %, main 40 %, grave défiguration du visage 50 %."
    }),
    q5({
      id: 'v5028', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, conditions de la rente de veuf',
      q: "Ce veuf a-t-il droit à une rente de survivant ?",
      cols: ['Droit à la rente', 'Aucun droit'],
      rows: [
        "Il a des enfants à charge ayant droit à une rente d'orphelin AA",
        "Il est lui-même invalide aux deux tiers",
        "Il a 50 ans, est marié depuis 20 ans, sans enfant et sans invalidité"
      ],
      answer: [0, 0, 1],
      explain: "Le veuf n'a ni la condition d'âge de 45 ans ni le droit à l'indemnité en capital de remplacement : sans enfant à charge et sans invalidité des deux tiers, il n'a rien. Une veuve dans la même situation toucherait au moins un capital."
    }),
    q5({
      id: 'v5029', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, condition commune aux rentes de survivants',
      q: "Quelle condition s'applique au mariage pour ouvrir le droit à une rente de survivant LAA ?",
      choices: [
        "Il doit avoir été conclu avant l'accident",
        "Il doit avoir duré au moins cinq ans",
        "Il doit avoir été conclu avant le décès",
        "Aucune condition ne porte sur le mariage"
      ],
      answer: [0],
      explain: "Épouser une personne déjà accidentée n'ouvre donc aucun droit. La condition vaut pour le veuf comme pour la veuve, et s'ajoute aux conditions propres à chacun."
    }),
    q5({
      id: 'v5030', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, limites de réduction des rentes de survivants',
      q: "Quelle limite s'applique selon la composition du cercle des survivants ?",
      cols: ['70 % du gain assuré', '90 % du gain assuré'],
      rows: [
        "Rentes de veuve ou de veuf et d'orphelins",
        "Rentes de veuve ou de veuf, d'orphelins et du conjoint divorcé"
      ],
      answer: [0, 1],
      explain: "Au-delà, les rentes sont proportionnellement réduites. Cette réduction est interne à l'assurance-accidents, entre les survivants eux-mêmes : elle ne se confond pas avec le plafond de coordination de 90 % entre l'AVS, l'AA et la PP."
    }),
    q5({
      id: 'v5031', type: 'grid', pts: 2, cx: 'Moyenne',
      ctx: "M. Poulin, épicier, meurt dans un accident en laissant sa femme et quatre enfants de 4 à 15 ans.",
      theme: 'LAA, cas chiffré de M. Poulin',
      q: "Quelles sont les trois étapes du raisonnement, dans l'ordre ?",
      cols: ['Première étape', 'Deuxième étape', 'Troisième étape'],
      rows: [
        "Déterminer qui a droit à une rente : 4 × 15 % plus 1 × 40 %, soit 100 %",
        "Vérifier si le total dépasse la limite des 70 %, et réduire en conséquence",
        "Vérifier la coordination à 90 % avec les rentes AVS, puis le droit éventuel à la PP"
      ],
      answer: [0, 1, 2],
      explain: "La limite des 70 % s'applique ici — veuve et enfants, sans conjoint divorcé — et le total de 100 % la dépasse. On réduit d'abord entre survivants, on coordonne ensuite entre assurances : les deux étapes se suivent sans se confondre."
    }),
    q5({
      id: 'v5032', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, prestations entièrement dues en cas de concours de causes',
      q: "Lorsque l'accident n'est pas la seule cause du dommage, ces prestations sont-elles réduites ?",
      cols: ['Entièrement à la charge de l\'assurance', 'Réduites de façon appropriée'],
      rows: [
        "Les prestations de soins et le remboursement des frais",
        "L'allocation pour impotent et les indemnités journalières",
        "Les prestations d'invalidité et pour survivants",
        "L'indemnité pour atteinte à l'intégrité"
      ],
      answer: [0, 0, 1, 1],
      explain: "La ligne de partage sépare le court terme du long terme : les soins et les indemnités journalières sont dus intégralement, les prestations durables sont réduites au prorata de la part imputable à l'accident."
    }),
    q5({
      id: 'v5033', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, les trois degrés de la faute',
      q: "Quelle conséquence chaque degré de faute entraîne-t-il ?",
      cols: ['Aucune réduction', 'Réduction des seules indemnités journalières', 'Refus de toute prestation, sauf les frais funéraires'],
      rows: [
        "Une négligence légère",
        "Une négligence grave, lors d'un accident non professionnel",
        "Une faute intentionnelle, comme une automutilation"
      ],
      answer: [0, 1, 2],
      explain: "La réduction pour négligence grave ne porte que sur les deux premières années qui suivent l'accident et ne peut excéder la moitié du montant ; les autres prestations sont allouées sans restriction."
    }),
    q5({
      id: 'v5034', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "M. Sautier roule à 130 km/h sur une route limitée à 80, perd le contrôle de son véhicule et finit contre un arbre, grièvement blessé.",
      theme: 'LAA, négligence grave, cas pratique',
      q: "Quelles seront les conséquences sur ses prestations ?",
      choices: [
        "Ses indemnités journalières seront réduites de moitié au maximum pendant deux ans ; ses frais de soins sont intégralement pris en charge",
        "Toutes ses prestations seront refusées",
        "Ses frais de soins seront réduits de moitié, ses indemnités journalières intégrales",
        "Aucune conséquence : l'excès de vitesse est une négligence légère"
      ],
      answer: [0],
      explain: "L'excès de vitesse constitue une négligence grave, pas une faute intentionnelle. Comme il s'agit d'un accident non professionnel, la réduction est possible — elle ne le serait pas pour un accident professionnel."
    }),
    q5({
      id: 'v5035', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, les deux systèmes de financement',
      q: "Selon quel système chaque prestation est-elle financée ?",
      cols: ['Couverture des besoins, par les recettes courantes', 'Capitalisation, par les réserves mathématiques'],
      rows: [
        "Les indemnités journalières",
        "Les prestations de soins et le traitement médical",
        "Les rentes d'invalidité en cours",
        "Les rentes de survivants en cours"
      ],
      answer: [0, 0, 1, 1],
      explain: "L'assurance-accidents est la seule assurance sociale à combiner les deux systèmes. Les rentes sont des engagements fixes et de longue durée, pour lesquels il faut constituer une provision à hauteur de la réserve actuarielle requise."
    }),
    q5({
      id: 'v5036', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, assurances complémentaires, assureur compétent',
      q: "Qui peut offrir des assurances complémentaires à l'assurance-accidents obligatoire ?",
      choices: [
        "Les assureurs privés seulement : la Suva n'en a pas le droit",
        "La Suva seulement",
        "La Suva et les assureurs privés",
        "Les caisses-maladie reconnues seulement"
      ],
      answer: [0],
      explain: "C'est une limite du monopole de la Suva : elle détient l'obligatoire dans les branches à risque, mais le complémentaire lui est fermé. Il en découle que ces assurances relèvent de la LCA et non de la LAA."
    }),
    q5({
      id: 'v5037', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LAA, extensions complémentaires des indemnités journalières',
      q: "Que peut ajouter une assurance complémentaire en matière d'indemnités journalières ?",
      choices: [
        "L'inclusion des entreprises téméraires, que l'obligatoire exclut ou réduit",
        "L'augmentation des indemnités jusqu'à 90 voire 100 % du gain assuré",
        "Le versement des indemnités pendant le délai d'attente de deux jours",
        "La suppression du seuil d'invalidité de 10 %"
      ],
      answer: [0, 1, 2],
      explain: "Les trois répondent à des lacunes précises de l'obligatoire. La couverture du salaire excédentaire est une quatrième extension : sans elle, c'est l'employeur qui comble de sa poche la différence au-delà de 148 200 fr."
    })
  );
})();
