/* =============================================================
   AFA – Module 5 : Vie et prévoyance (profil Vie)

   Plan calqué sur le Circle « Garantie des revenus » de myAFA,
   qui couvre l'ensemble de la matière du profil : les trois
   piliers, la LAA, le droit matrimonial et successoral, et la
   fiscalité.

   Montants : valeurs en vigueur dès le 1er janvier 2027 (fiche
   OFAS du 2 octobre 2026). Voir afa/reference-montants-2027.md.
   Les taux de cotisation proviennent du Guide des assurances
   sociales pour les PME de l'OFAS.

   Gabarit officiel : en-tête de thème, barème, choix unique,
   choix multiple et tableaux d'attribution.
   ============================================================= */
(function () {
  const M = {
    id: 'm5',
    code: 'Module 5',
    title: 'Vie et prévoyance',
    subtitle: "Assurances sociales, les trois piliers, LAA et assurance vie individuelle",
    parcours: 'Profil Vie',
    icon: '💛',
    color: 'amber',
    chapters: [],
    questions: []
  };

  M.chapters = [
    { id: 'c1', title: 'Bases et réseau des assurances sociales',
      resume: "Les risques assurés, l'articulation des assurances sociales et privées, le réseau suisse en un coup d'œil.", sections: [] },
    { id: 'c2', title: '1er pilier — AVS, AI et PC',
      resume: "Personnes assurées, cotisations, prestations, financement, et les prestations complémentaires.", sections: [] },
    { id: 'c3', title: 'Autres assurances sociales — chômage et APG',
      resume: "L'assurance-chômage, les allocations pour perte de gain, la maternité, la paternité, la prise en charge et l'adoption.", sections: [] },
    { id: 'c4', title: '2e pilier — prévoyance professionnelle',
      resume: "La LPP obligatoire et le surobligatoire : vieillesse, survivants et invalidité.", sections: [] },
    { id: 'c5', title: 'Assurance-accidents LAA et complémentaires',
      resume: "L'assurance obligatoire selon la LAA et les couvertures complémentaires accidents.", sections: [] },
    { id: 'c6', title: '3e pilier et assurance-vie individuelle',
      resume: "Prévoyance liée et libre, bases de l'assurance-vie, principaux types de contrat.", sections: [] },
    { id: 'c7', title: 'Bénéficiaires, mariage et succession',
      resume: "Clause bénéficiaire, droit des biens matrimoniaux, droit successoral, mandat pour cause d'inaptitude.", sections: [] },
    { id: 'c8', title: 'Fiscalité de la prévoyance',
      resume: "Imposition des piliers 1, 2, 3a, et du pilier 3b et des contrats de capitalisation.", sections: [] },
    { id: 'c9', title: 'Coordination et calcul des rentes',
      resume: "Calcul des rentes AVS/AI et LPP/LAA, et coordination des prestations entre les régimes.", sections: [] },
    { id: 'c10', title: 'Examen oral — déroulement et barème',
      resume: "Les trois jours de travail préparatoire, les quatre parties de l'entretien, les 62 points et la barre des 60 %.", sections: [] },
    { id: 'c11', title: 'Examen oral — le cas Imhof-Salamin',
      resume: "La série 0 pas à pas : données personnelles, certificats de caisse, graphique de prévoyance et calcul des lacunes.", sections: [] },
    { id: 'c12', title: 'Examen oral — solution, feuille d\'information et droit',
      resume: "L'offre et l'appel d'offres, la feuille d'information de base, la situation personnelle et les aspects juridiques.", sections: [] }
  ];

  const q = (o) => Object.assign({ lvl: 'off' }, o);
  const VF = ['Vrai', 'Faux'];

  M.questions.push(

    /* ═════════ c2 — 1er pilier : personnes assurées et cotisations ═════════ */
    q({
      id: 'v201', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, AVS, personnes assurées',
      q: "L'assujettissement à l'AVS : ces affirmations sont-elles vraies ou fausses ?",
      cols: VF,
      rows: [
        "Toute personne domiciliée en Suisse y est assurée, qu'elle travaille ou non.",
        "Une personne domiciliée à l'étranger mais exerçant une activité lucrative en Suisse y est assurée.",
        "Les personnes sans activité lucrative ne paient pas de cotisations.",
        "L'assurance est obligatoire, sans possibilité d'y renoncer."
      ],
      answer: [0, 0, 1, 0],
      explain: "Deux critères suffisent à être assuré : le domicile ou l'activité lucrative en Suisse. Les personnes sans activité cotisent bel et bien, sur la base de leur fortune et de leur revenu sous forme de rente — avec une cotisation minimale de 541 francs par an."
    }),
    q({
      id: 'v202', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, AVS, début et fin de l\'obligation de cotiser',
      q: "À partir de quand chacune de ces personnes doit-elle cotiser ?",
      cols: ['Dès le 1er janvier qui suit ses 17 ans', 'Dès le 1er janvier qui suit ses 20 ans'],
      rows: [
        "Un apprenti salarié",
        "Un étudiant sans activité lucrative",
        "Une personne au foyer sans revenu"
      ],
      answer: [0, 1, 1],
      explain: "L'activité lucrative avance l'obligation : on cotise dès le 1er janvier qui suit le 17e anniversaire. Sans activité, elle ne commence qu'au 1er janvier qui suit le 20e. L'obligation cesse à l'âge de référence, sauf si l'on continue à travailler."
    }),
    q({
      id: 'v203', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, AVS, taux de cotisation',
      q: "Quel taux AVS/AI/APG un salarié supporte-t-il sur son salaire brut ?",
      choices: ['5,3 %', '10,6 %', '8,7 %', '2,2 %'],
      answer: [0],
      explain: "Le taux global est de 10,6 %, partagé par moitié : 5,3 % retenus sur le salaire, 5,3 % à la charge de l'employeur. L'indépendant, lui, supporte seul 10 % au maximum, avec un barème dégressif pour les petits revenus. Les 2,2 % sont ceux de l'assurance-chômage, également partagés."
    }),
    q({
      id: 'v204', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, AVS, plafonnement et montants',
      q: "Les rentes AVS en 2027 : vrai ou faux ?",
      cols: VF,
      rows: [
        "La rente de vieillesse minimale s'élève à 1 280 francs par mois.",
        "La rente de vieillesse maximale s'élève à 2 560 francs par mois.",
        "Deux conjoints peuvent percevoir ensemble 5 120 francs par mois.",
        "La rente de vieillesse est versée treize fois par an."
      ],
      answer: [0, 0, 1, 0],
      explain: "La maximale vaut exactement le double de la minimale — un repère commode. Mais les rentes d'un couple sont plafonnées à 150 % de la maximale, soit 3 840 francs, et non à 5 120. Depuis 2026, la rente de vieillesse est versée treize fois ; la rente AI, elle, reste à douze."
    }),
    q({
      id: 'v205', chap: 'c2', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Vie, AVS, calcul de la rente',
      q: "De quoi dépend le montant d'une rente de vieillesse AVS ?",
      choices: [
        "Les années de cotisation",
        "Le revenu annuel moyen déterminant",
        "Les bonifications pour tâches éducatives",
        "Les bonifications pour tâches d'assistance",
        "La fortune de l'assuré au moment de la retraite"
      ],
      answer: [0, 1, 2, 3],
      explain: "Trois ingrédients : la durée de cotisation, le revenu moyen et les bonifications. La fortune n'entre pas en ligne de compte pour la rente — elle ne joue que pour les cotisations des personnes sans activité lucrative et pour les prestations complémentaires."
    }),
    q({
      id: 'v206', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Une assurée a cotisé sans interruption depuis ses 21 ans jusqu'à l'âge de référence, avec un revenu moyen élevé.",
      theme: 'Vie, AVS, rente complète',
      q: "À quelle rente peut-elle prétendre ?",
      choices: [
        "La rente maximale, sa durée de cotisation étant complète",
        "Une rente réduite, les années entre 18 et 21 ans manquant",
        "La rente minimale, le revenu n'entrant pas en compte",
        "Une rente proportionnelle à sa fortune"
      ],
      answer: [0],
      explain: "L'échelle 44 compte les années depuis le 1er janvier qui suit le 20e anniversaire : une carrière entamée à 21 ans est donc complète. Une seule année manquante coûte environ 1/44e de la rente, d'où l'intérêt de combler les lacunes de jeunesse tant que c'est possible."
    }),

    /* ═════════ c2 — AI ═════════ */
    q({
      id: 'v207', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, AI, quotité de la rente',
      q: "Quelle quotité de rente AI chaque degré d'invalidité ouvre-t-il ?",
      cols: ['Aucune rente', 'Quart de rente', 'Rente correspondant au degré', 'Rente entière'],
      rows: [
        "Un degré d'invalidité de 35 %",
        "Un degré d'invalidité de 40 %",
        "Un degré d'invalidité de 60 %",
        "Un degré d'invalidité de 75 %"
      ],
      answer: [0, 1, 2, 3],
      explain: "Le système est linéaire depuis 2022. En dessous de 40 %, rien. À 40 % pile, un quart de rente. Entre 50 et 69 %, la quotité épouse le degré — 60 % d'invalidité donnent 60 % de rente. Dès 70 %, la rente est entière, et monter à 90 % n'y change plus rien."
    }),
    q({
      id: 'v208', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, AI, conditions du droit',
      q: "Le droit à la rente AI : vrai ou faux ?",
      cols: VF,
      rows: [
        "La réadaptation prime la rente.",
        "Il faut avoir présenté une incapacité de travail de 40 % en moyenne pendant au moins un an.",
        "La rente est versée au plus tôt six mois après le dépôt de la demande.",
        "Peu importe que l'atteinte vienne d'une maladie, d'un accident ou d'une infirmité congénitale."
      ],
      answer: [0, 0, 0, 0],
      explain: "Les quatre sont exactes, et la cause de l'atteinte est indifférente — c'est ce qui distingue l'AI de la LAA, qui ne couvre que l'accident. Pendant la réadaptation, l'AI verse des indemnités journalières ; la rente n'arrive qu'une fois les mesures épuisées."
    }),
    q({
      id: 'v209', chap: 'c2', type: 'single', pts: 1, cx: 'Simple',
      theme: 'Vie, AI, rente pour enfant',
      q: "Jusqu'à quel âge une rente pour enfant est-elle versée au bénéficiaire d'une rente AI ?",
      choices: [
        "18 ans, ou 25 ans si l'enfant est en formation",
        "16 ans dans tous les cas",
        "20 ans, sans condition",
        "25 ans dans tous les cas"
      ],
      answer: [0],
      explain: "Dix-huit ans est la règle, vingt-cinq l'exception liée à la formation. On retrouve la même limite dans la plupart des régimes sociaux, ce qui en fait un repère transposable."
    }),

    /* ═════════ c2 — Prestations complémentaires ═════════ */
    q({
      id: 'v210', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, PC, nature et conditions',
      q: "Les prestations complémentaires : vrai ou faux ?",
      cols: VF,
      rows: [
        "Elles interviennent lorsque les rentes ne couvrent pas les besoins vitaux.",
        "Elles supposent de percevoir déjà une rente AVS ou AI.",
        "Ce sont des prestations d'aide sociale, remboursables par les héritiers.",
        "Le montant destiné aux besoins vitaux d'une personne seule est de 21 000 francs par an."
      ],
      answer: [0, 0, 1, 0],
      explain: "Les PC ne sont pas de l'aide sociale : ce sont des prestations d'assurance, auxquelles on a droit, et non une avance à rembourser. Elles complètent une rente existante jusqu'à couvrir les besoins vitaux — 21 000 francs pour une personne seule, 31 500 pour un couple."
    }),

    /* ═════════ c3 — Assurance-chômage ═════════ */
    q({
      id: 'v301', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, AC, cotisations et champ',
      q: "L'assurance-chômage : vrai ou faux ?",
      cols: VF,
      rows: [
        "La cotisation est de 1,1 % pour le salarié et autant pour l'employeur.",
        "Elle n'est prélevée que jusqu'à 148 200 francs de salaire annuel.",
        "Les indépendants peuvent s'y assurer à titre facultatif.",
        "Les cotisations sont perçues en même temps que celles de l'AVS/AI/APG."
      ],
      answer: [0, 0, 1, 0],
      explain: "Les indépendants ne sont pas assurables contre le chômage, même volontairement — c'est l'angle mort de leur couverture, et un argument central du conseil en prévoyance. Les 2,2 % se partagent par moitié et s'arrêtent au plafond de 148 200 francs, le même que celui de la LAA."
    }),
    q({
      id: 'v302', chap: 'c3', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Vie, AC, prestations couvertes',
      q: "Dans quelles situations l'assurance-chômage intervient-elle ?",
      choices: [
        "Le chômage complet",
        "La réduction de l'horaire de travail",
        "Les intempéries",
        "L'insolvabilité de l'employeur",
        "La maladie de longue durée du salarié"
      ],
      answer: [0, 1, 2, 3],
      explain: "Quatre prestations, qui débordent largement le chômage complet. La maladie, elle, relève de l'assurance d'indemnités journalières maladie ou de l'obligation de l'employeur selon le CO — jamais de l'AC."
    }),

    /* ═════════ c3 — APG ═════════ */
    q({
      id: 'v303', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, APG, durée des allocations',
      q: "Quelle durée chacune de ces allocations couvre-t-elle ?",
      cols: ['2 semaines', '14 semaines'],
      rows: [
        "L'allocation de maternité",
        "L'allocation de paternité",
        "L'allocation de prise en charge d'un enfant gravement atteint",
        "L'allocation d'adoption"
      ],
      answer: [1, 0, 1, 0],
      explain: "Quatorze semaines pour la mère et pour la prise en charge d'un enfant gravement atteint ; deux semaines pour le père et pour l'adoption. Le réflexe : la durée suit l'intensité de la charge, non le lien de parenté."
    }),
    q({
      id: 'v304', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, APG, montant',
      q: "À combien s'élève l'allocation de maternité ?",
      choices: [
        "80 % du revenu, au maximum 220 francs par jour",
        "100 % du revenu, sans plafond",
        "80 % du revenu, sans plafond",
        "Un forfait de 196 francs par jour"
      ],
      answer: [0],
      explain: "Quatre-vingts pour cent, plafonnés à 220 francs par jour en 2027 — soit un revenu déterminant d'environ 8 250 francs par mois au-delà duquel l'allocation n'augmente plus. C'est précisément là que les assurances complémentaires de l'employeur prennent le relais."
    }),

    /* ═════════ c5 — LAA ═════════ */
    q({
      id: 'v501', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, LAA, champ et financement',
      q: "L'assurance-accidents obligatoire : qui paie la prime ?",
      cols: ['Employeur', 'Salarié'],
      rows: [
        "Les accidents professionnels",
        "Les accidents non professionnels",
        "Les maladies professionnelles"
      ],
      answer: [0, 1, 0],
      explain: "La règle se retient par la logique : ce qui arrive à cause du travail est payé par l'employeur, ce qui arrive en dehors est payé par le salarié. La prime des accidents non professionnels est donc retenue sur le salaire — sauf si l'employeur s'engage à la prendre en charge."
    }),
    q({
      id: 'v502', chap: 'c5', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, LAA, accidents non professionnels',
      q: "À partir de quelle durée de travail un salarié est-il assuré contre les accidents non professionnels ?",
      choices: [
        "Dès huit heures par semaine chez le même employeur",
        "Dès la première heure de travail",
        "Dès vingt heures par semaine",
        "Dès un emploi à plein temps"
      ],
      answer: [0],
      explain: "Huit heures hebdomadaires chez le même employeur : c'est le seuil à retenir. En dessous, le salarié n'est couvert que pour les accidents professionnels et le trajet direct — il doit donc faire couvrir le risque accident par sa caisse-maladie, ce que beaucoup oublient."
    }),
    q({
      id: 'v503', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, LAA, prestations',
      q: "Les prestations de la LAA : vrai ou faux ?",
      cols: VF,
      rows: [
        "Le gain assuré est plafonné à 148 200 francs par an.",
        "L'indemnité journalière s'élève à 80 % du gain assuré.",
        "Elle est versée dès le jour de l'accident.",
        "La rente d'invalidité pour une invalidité totale s'élève à 80 % du gain assuré."
      ],
      answer: [0, 0, 1, 0],
      explain: "L'indemnité journalière n'est due qu'à partir du troisième jour qui suit l'accident ; les deux premiers restent à la charge de l'employeur selon le CO. Le 80 % revient deux fois — pour l'indemnité journalière et pour la rente d'invalidité totale — ce qui en fait le chiffre clé de la LAA."
    }),
    q({
      id: 'v504', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, LAA, rentes de survivants',
      q: "À quelle part du gain assuré chaque rente de survivants correspond-elle ?",
      cols: ['15 %', '25 %', '40 %'],
      rows: [
        "Le conjoint survivant",
        "Un orphelin de père ou de mère",
        "Un orphelin de père et de mère"
      ],
      answer: [2, 0, 1],
      explain: "Quarante, quinze, vingt-cinq — et un plafond global de 70 % du gain assuré lorsque plusieurs rentes se cumulent. Au-delà, les rentes sont réduites proportionnellement."
    }),
    q({
      id: 'v505', chap: 'c5', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Un employé gagne 180 000 francs par an. Il est victime d'un accident de ski et se retrouve en incapacité totale de travail.",
      theme: 'Vie, LAA, plafond du gain assuré',
      q: "Sur quelle base son indemnité journalière LAA est-elle calculée ?",
      choices: [
        "Sur 148 200 francs, le gain assuré étant plafonné",
        "Sur 180 000 francs, son salaire effectif",
        "Sur 92 160 francs, la limite supérieure LPP",
        "Il n'est pas couvert, le ski étant un loisir"
      ],
      answer: [0],
      explain: "Le ski est un accident non professionnel, couvert dès huit heures de travail hebdomadaires. Mais le gain assuré s'arrête à 148 200 francs : l'indemnité vaut 80 % de ce plafond, non de son salaire réel. Les 31 800 francs excédentaires ne sont couverts que par une complémentaire — c'est l'argument du conseil pour les hauts revenus."
    }),
    q({
      id: 'v506', chap: 'c5', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Vie, LAA, complémentaires accidents',
      q: "Que peut apporter une assurance complémentaire accidents ?",
      choices: [
        "La couverture de la part de salaire dépassant 148 200 francs",
        "Un capital en cas d'invalidité ou de décès",
        "Le libre choix du médecin et la chambre privée en cas d'hospitalisation",
        "Le versement de l'indemnité journalière dès le premier jour",
        "La prise en charge des accidents survenus avant la conclusion du contrat"
      ],
      answer: [0, 1, 2, 3],
      explain: "La complémentaire comble ce que la loi laisse de côté : la part de salaire au-delà du plafond, le délai de carence, le confort hospitalier, et des capitaux là où la LAA ne verse que des rentes. Aucune assurance, en revanche, ne couvre un sinistre déjà survenu — c'est l'aléa qui fait l'assurance."
    }),

    /* ═════════ c1 — Bases et réseau ═════════ */
    q({
      id: 'v101', chap: 'c1', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, bases, les trois piliers',
      q: "À quel pilier chacun de ces régimes appartient-il ?",
      cols: ['1er pilier', '2e pilier', '3e pilier'],
      rows: [
        "L'AVS et l'AI",
        "La prévoyance professionnelle LPP",
        "Le pilier 3a bancaire ou d'assurance",
        "Les prestations complémentaires"
      ],
      answer: [0, 1, 2, 0],
      explain: "Les prestations complémentaires appartiennent au premier pilier : elles en garantissent l'objectif, couvrir les besoins vitaux, quand la rente seule n'y suffit pas. Les ranger ailleurs est l'erreur fréquente."
    }),
    q({
      id: 'v102', chap: 'c1', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, bases, but de chaque pilier',
      q: "Quel objectif chaque pilier poursuit-il ?",
      cols: ['Couvrir les besoins vitaux', 'Maintenir le niveau de vie habituel', 'Compléter individuellement'],
      rows: [
        "Le 1er pilier",
        "Le 1er et le 2e pilier ensemble",
        "Le 3e pilier"
      ],
      answer: [0, 1, 2],
      explain: "Le premier pilier assure le minimum vital, le deuxième s'y ajoute pour viser ensemble environ 60 % du dernier salaire, et le troisième comble ce qui manque. Aucun pilier ne suffit seul : c'est la combinaison qui fait le système."
    }),
    q({
      id: 'v103', chap: 'c1', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, bases, obligatoire ou facultatif',
      q: "Ces couvertures sont-elles obligatoires ou facultatives pour un salarié ?",
      cols: ['Obligatoire', 'Facultatif'],
      rows: [
        "L'AVS",
        "La LPP, si le salaire dépasse le seuil d'entrée",
        "L'assurance-accidents selon la LAA",
        "Le pilier 3a"
      ],
      answer: [0, 0, 0, 1],
      explain: "Le troisième pilier est le seul choix libre du salarié — et c'est précisément là que se joue le conseil. Les trois autres s'imposent à lui dès qu'il remplit les conditions, sans qu'il ait à les demander."
    }),
    q({
      id: 'v104', chap: 'c1', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, bases, risques couverts',
      q: "Quels sont les trois risques couverts par le système suisse de prévoyance ?",
      choices: [
        "La vieillesse, le décès et l'invalidité",
        "La vieillesse, la maladie et le chômage",
        "L'accident, la maladie et le décès",
        "La vieillesse, l'accident et la perte de gain"
      ],
      answer: [0],
      explain: "Vieillesse, décès, invalidité : ces trois risques structurent aussi bien l'AVS/AI que la LPP, chacune versant des rentes de vieillesse, de survivants et d'invalidité. Maladie, accident et chômage relèvent d'autres régimes."
    }),
    q({
      id: 'v105', chap: 'c1', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, bases, financement de chaque pilier',
      q: "Quel système de financement chaque pilier applique-t-il ?",
      cols: ['Répartition', 'Capitalisation'],
      rows: [
        "L'AVS",
        "La prévoyance professionnelle",
        "Le pilier 3a"
      ],
      answer: [0, 1, 1],
      explain: "Premier pilier, répartition : les cotisations des actifs paient les rentes en cours, d'où sa sensibilité au vieillissement. Deuxième et troisième piliers, capitalisation : chacun épargne son propre capital, d'où leur sensibilité aux taux d'intérêt."
    }),

    /* ═════════ c9 — Coordination ═════════ */
    q({
      id: 'v901', chap: 'c9', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Un salarié devient invalide à 100 % à la suite d'un accident non professionnel. Son salaire était de 90 000 francs.",
      theme: 'Vie, coordination, surindemnisation',
      q: "Quelle règle s'applique au cumul des prestations AI et LAA ?",
      choices: [
        "Les prestations sont coordonnées pour ne pas dépasser un pourcentage du gain dont l'assuré est privé",
        "Les prestations se cumulent intégralement, chaque assurance versant sa rente complète",
        "Seule la LAA verse, l'AI étant exclue en cas d'accident",
        "Seule l'AI verse, la LAA ne couvrant que les frais médicaux"
      ],
      answer: [0],
      explain: "Les assurances sociales obéissent au principe indemnitaire : on ne doit pas gagner plus invalide qu'actif. La LAA verse une rente complémentaire qui s'ajoute à celle de l'AI jusqu'à un plafond de 90 % du gain assuré, et non deux rentes pleines."
    }),
    q({
      id: 'v902', chap: 'c9', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, coordination, quelle assurance pour quel événement',
      q: "Quelle assurance sociale intervient en premier dans chacune de ces situations ?",
      cols: ['AI', 'LAA', 'APG', 'AC'],
      rows: [
        "Une invalidité consécutive à une maladie",
        "Une invalidité consécutive à un accident de la circulation privée",
        "Un congé de maternité",
        "Une perte d'emploi à la suite d'une restructuration"
      ],
      answer: [0, 1, 2, 3],
      explain: "La cause détermine le régime : la maladie va à l'AI, l'accident à la LAA, la naissance aux APG, la perte d'emploi à l'AC. C'est le premier tri à faire face à n'importe quel cas pratique, avant même de parler de montants."
    })
  );

  (window.AFA_MODULES = window.AFA_MODULES || []).push(M);
})();
