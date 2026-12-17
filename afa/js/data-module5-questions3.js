/* =============================================================
   AFA – Module 5, Vie et prévoyance
   Questions, troisième série

   Comble l'écart entre un cours très fourni (149 sections) et une
   banque trop maigre. Couvre le détail des chapitres c1 à c6 :
   cercle des assurés, séjours à l'étranger, compte individuel,
   flexibilisation AVS 21, mesures de l'AI, organisation de la PP,
   attestation de prévoyance, définition de l'accident, frais LAA,
   conclusion et modification du contrat d'assurance vie.
   Montants valables dès le 1er janvier 2027.
   ============================================================= */
(function () {
  const M = (window.AFA_MODULES || []).find(x => x.id === 'm5');
  if (!M) return;
  const q = (o) => Object.assign({ lvl: 'off' }, o);
  const VF = ['Vrai', 'Faux'];

  M.questions.push(

    /* ═════════════════ c1 — bases ═════════════════ */
    q({
      id: 'v150', chap: 'c1', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Assurance chômage, conditions du droit',
      q: "Quelles conditions un assuré doit-il remplir pour toucher des indemnités de chômage ?",
      choices: [
        "Être sans emploi, totalement ou partiellement",
        "Avoir cotisé douze mois au moins au cours des deux dernières années",
        "Être apte au placement, c'est-à-dire disposé et en mesure d'accepter un travail convenable",
        "Être domicilié en Suisse",
        "Avoir épuisé sa fortune personnelle"
      ],
      answer: [0, 1, 2, 3],
      explain: "L'assurance-chômage ne vérifie jamais la fortune — c'est une assurance, pas une aide sociale. Elle exige en revanche que l'assuré se soumette au contrôle : inscription à l'office régional de placement et recherches d'emploi documentées."
    }),
    q({
      id: 'v151', chap: 'c1', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurances sociales, intensité de la couverture',
      q: "Que signifie l'affirmation selon laquelle les assurances sociales ne couvrent pas tous les risques avec la même intensité ?",
      choices: [
        "Certains risques sont bien couverts, d'autres laissent des lacunes importantes à combler",
        "Les prestations varient selon le canton de domicile",
        "Les prestations varient selon le montant des cotisations versées",
        "Certains risques ne sont couverts que les premières années d'affiliation"
      ],
      answer: [0],
      explain: "C'est l'une des deux limites structurelles du système, avec le fait qu'il ne garantit qu'une protection de base. La perte de gain en cas de maladie en est l'exemple type : les soins sont couverts, le salaire ne l'est pas obligatoirement."
    }),
    q({
      id: 'v152', chap: 'c1', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurances complémentaires, caractère facultatif',
      q: "Un assureur privé est-il tenu d'offrir une couverture complémentaire à qui la demande ?",
      choices: [
        "Non : la conclusion est facultative des deux côtés",
        "Oui, dès lors que le candidat accepte la surprime",
        "Oui, pour les complémentaires d'assurance-maladie uniquement",
        "Oui, si le candidat est déjà assuré au régime obligatoire"
      ],
      answer: [0],
      explain: "C'est la différence décisive avec l'assurance sociale, où l'admission est garantie. Dans le privé, l'assureur évalue le risque et peut refuser, poser une réserve ou demander une surprime."
    }),

    /* ═════════════════ c2 — cercle des assurés et cotisations ═════════════════ */
    q({
      id: 'v250', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, cercle des assurés',
      q: "Ces personnes sont-elles obligatoirement assurées à l'AVS ?",
      cols: ['Assurée', 'Non assurée'],
      rows: [
        "Une étudiante allemande domiciliée en Suisse, sans activité lucrative",
        "Un frontalier français qui travaille à Bâle",
        "Un diplomate italien en poste à Berne",
        "Une fonctionnaire étrangère de l'OMS à Genève"
      ],
      answer: [0, 0, 1, 1],
      explain: "La nationalité ne joue aucun rôle : le domicile ou le lieu de travail suffit, frontaliers compris. En revanche, les diplomates étrangers et les fonctionnaires étrangers des organisations internationales sont libérés en vertu d'accords conclus avec le Conseil fédéral."
    }),
    q({
      id: 'v251', chap: 'c2', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AVS, Suisses travaillant à l\'étranger',
      q: "Quels citoyens suisses travaillant à l'étranger restent obligatoirement assurés à l'AVS ?",
      choices: [
        "Le personnel des ambassades suisses, au service de la Confédération",
        "Les employés d'organisations internationales ayant un accord avec le Conseil fédéral, comme le CICR",
        "Les collaborateurs d'œuvres d'entraide de la DDC, comme Caritas ou Helvetas",
        "Tout Suisse expatrié, quel que soit son employeur",
        "Les Suisses travaillant pour une entreprise étrangère privée"
      ],
      answer: [0, 1, 2],
      explain: "Trois catégories seulement, toutes liées à un service d'intérêt public. La DDC est la Direction du développement et de la coopération ; Helvetas, l'EPER, Swissaid et Terre des Hommes entrent dans la même catégorie."
    }),
    q({
      id: 'v252', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, quitter la Suisse',
      q: "Quelle condition correspond à chaque situation de départ à l'étranger ?",
      cols: ['24 mois au maximum', '5 ans de cotisations et accord de l\'employeur', 'Domicile hors UE et AELE'],
      rows: [
        "Un assuré détaché temporairement par son employeur suisse",
        "Un travailleur qui s'installe à l'étranger tout en restant payé par un employeur suisse",
        "Un ressortissant suisse qui veut adhérer à l'assurance facultative"
      ],
      answer: [0, 1, 2],
      explain: "Trois régimes distincts. Le détachement suppose un travail temporaire et un retour en Suisse. L'assurance facultative exige en outre cinq ans de cotisations préalables et n'est ouverte qu'aux ressortissants suisses et de l'UE/AELE."
    }),
    q({
      id: 'v253', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, séjour à l\'étranger pour études',
      q: "Jusqu'à quel âge une personne séjournant temporairement à l'étranger pour ses études peut-elle rester affiliée à l'AVS ?",
      choices: ["30 ans", "25 ans", "35 ans", "Il n'y a pas de limite d'âge"],
      answer: [0],
      explain: "C'est une exception propre aux étudiants, distincte du maintien ordinaire de l'affiliation qui exige cinq ans de cotisations et l'accord de l'employeur. Au-delà de 30 ans, elle ne joue plus."
    }),
    q({
      id: 'v254', chap: 'c2', type: 'single', pts: 1, cx: 'Simple',
      theme: 'AVS, séjours à l\'étranger, qui renseigner',
      q: "Qui est compétent pour répondre aux questions d'assurances sociales liées à un séjour à l'étranger ?",
      choices: [
        "Les services d'information des caisses de compensation cantonales AVS",
        "Le Département fédéral des affaires étrangères",
        "L'ambassade de Suisse du pays de destination",
        "La FINMA"
      ],
      answer: [0],
      explain: "La Suisse a conclu de nombreux accords internationaux, le plus important étant l'accord sur la libre circulation des personnes avec l'UE. Leur détail n'est pas exigé à l'examen : ce qu'il faut retenir, c'est à qui s'adresser."
    }),
    q({
      id: 'v255', chap: 'c2', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AVS, salaire déterminant',
      q: "Qu'est-ce qui fait partie du salaire déterminant pour l'AVS ?",
      choices: [
        "Le 13e salaire et les gratifications",
        "Les commissions et les participations au bénéfice",
        "Les cadeaux pour années de service et les primes de fidélité",
        "La nourriture et le logement fournis par l'employeur, convertis en numéraire",
        "Les allocations familiales versées par la caisse"
      ],
      answer: [0, 1, 2, 3],
      explain: "Le revenu AVS correspond au salaire brut du certificat de salaire, de base et indemnités comprises. Les prestations en nature en font partie et doivent être converties en argent — c'est le point que l'on oublie le plus souvent."
    }),
    q({
      id: 'v256', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, cotisations des chômeurs',
      q: "Comment les cotisations AVS d'un chômeur sont-elles financées ?",
      choices: [
        "À parts égales entre le chômeur et la caisse de chômage, la part du chômeur étant déduite de l'indemnité",
        "Entièrement par la caisse de chômage",
        "Entièrement par le chômeur, qui les verse lui-même",
        "Par l'ancien employeur, pendant toute la durée du chômage"
      ],
      answer: [0],
      explain: "La caisse de chômage prend la place de l'employeur et en assume la moitié ; le chômeur paie l'autre, prélevée directement sur son indemnité. Sa carrière de cotisation ne s'interrompt donc pas."
    }),
    q({
      id: 'v257', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS 21, âge de référence par cohorte',
      q: "Quel est l'âge de référence de chacune de ces femmes ?",
      cols: ['64 ans + 3 mois', '64 ans + 6 mois', '64 ans + 9 mois', '65 ans'],
      rows: ["Née en 1961", "Née en 1962", "Née en 1963", "Née en 1965"],
      answer: [0, 1, 2, 3],
      explain: "Trois mois de plus par classe d'âge à partir de 1961, l'augmentation ayant débuté en 2025 soit un an après l'entrée en vigueur d'AVS 21. Les femmes nées en 1960 avaient 64 ans en 2024 et ne sont pas concernées."
    }),
    q({
      id: 'v258', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, demande de rente',
      q: "Que se passe-t-il si un assuré atteint l'âge de référence sans rien entreprendre ?",
      choices: [
        "Rien : la caisse ne paie pas d'elle-même, il faut déposer une demande sur formulaire officiel",
        "La rente est versée automatiquement dès le mois suivant",
        "La rente est versée automatiquement, mais réduite de 10 %",
        "La caisse le relance d'office trois mois avant"
      ],
      answer: [0],
      explain: "Le droit naît à l'âge de référence, mais le versement suppose une démarche. C'est vrai aussi pour les prestations complémentaires — l'administration ne verse jamais rien d'elle-même dans le premier pilier."
    }),

    /* ═════════════════ c2 — calcul de la rente ═════════════════ */
    q({
      id: 'v259', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, splitting des revenus du mariage',
      q: "Le partage des revenus entre époux dans l'AVS : vrai ou faux ?",
      cols: VF,
      rows: [
        "Les revenus réalisés pendant les années de mariage sont partagés par moitié.",
        "Le partage a lieu lors du divorce ou lorsque les deux conjoints ont droit à une rente.",
        "Il porte aussi sur les années antérieures au mariage.",
        "Il s'applique également dans la prévoyance professionnelle au moment de la retraite."
      ],
      answer: [0, 0, 1, 1],
      explain: "Le splitting ne concerne que les années de mariage, et seulement le premier pilier. La LPP ignore ce mécanisme : elle connaît le partage de l'avoir en cas de divorce, mais ne plafonne ni ne partage les rentes des couples retraités."
    }),
    q({
      id: 'v260', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, compte individuel',
      q: "Qui rassemble les comptes individuels d'un assuré lorsqu'un cas d'assurance survient ?",
      choices: [
        "La dernière caisse de compensation à laquelle il a adhéré",
        "La première caisse de compensation de sa carrière",
        "L'Office fédéral des assurances sociales",
        "L'assuré lui-même, qui doit les réunir avant de déposer sa demande"
      ],
      answer: [0],
      explain: "En changeant d'employeur on change souvent de caisse, et chacune ouvre son propre compte : la plupart des gens en ont plusieurs. Le registre de la Centrale de compensation AVS aide la dernière caisse dans cette recherche."
    }),
    q({
      id: 'v261', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, facteur de revalorisation',
      q: "À quoi sert le facteur de revalorisation dans le calcul du revenu annuel moyen ?",
      choices: [
        "À compenser le renchérissement survenu pendant les années de cotisations",
        "À réduire les revenus des années les plus élevées",
        "À convertir les revenus étrangers en francs suisses",
        "À majorer les revenus des assurés mariés"
      ],
      answer: [0],
      explain: "Un salaire gagné il y a trente ans ne vaut pas la même chose aujourd'hui. L'OFAS calcule ce facteur chaque année et le publie dans un tableau à caractère obligatoire : les caisses ne peuvent pas s'en écarter."
    }),
    q({
      id: 'v262', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, lecture de l\'échelle 44',
      q: "Quel pourcentage de la rente de vieillesse chacune de ces rentes représente-t-elle dans l'échelle 44 ?",
      cols: ['40 %', '80 %', '120 %'],
      rows: [
        "La rente de veuve ou de veuf",
        "La rente d'orphelin ou pour enfant",
        "La rente de vieillesse majorée pour veuves et veufs"
      ],
      answer: [1, 0, 2],
      explain: "Les colonnes de l'échelle 44 ne sont pas indépendantes : elles se déduisent toutes de la première. La troisième correspond à la majoration de 20 % accordée lorsqu'une rente de vieillesse et une rente de survivant coexistent, tant que le plafond n'est pas atteint."
    }),
    q({
      id: 'v263', chap: 'c2', type: 'single', pts: 1, cx: 'Simple',
      theme: 'AVS, durée de cotisation complète',
      q: "Combien d'années de cotisations faudra-t-il à tous, hommes et femmes, à partir de 2028 ?",
      choices: ["44 ans", "43 ans", "45 ans", "40 ans"],
      answer: [0],
      explain: "Les hommes y sont depuis toujours ; les femmes nées jusqu'en 1960 en comptaient 43, avec une augmentation de trois mois par an pour les cohortes 1961 à 1964. Le chiffre de 44 donne son nom à l'échelle des rentes."
    }),

    /* ═════════════════ c2 — flexibilisation et transition ═════════════════ */
    q({
      id: 'v264', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS 21, flexibilisation de la retraite',
      q: "La flexibilisation introduite par AVS 21 : vrai ou faux ?",
      cols: VF,
      rows: [
        "La rente peut être perçue entre 63 et 70 ans.",
        "Le départ peut être fixé à un mois librement choisi.",
        "La retraite peut être anticipée ou reportée entre 20 % et 80 %.",
        "L'anticipation ou le report à 100 % n'est plus possible."
      ],
      answer: [0, 0, 0, 1],
      explain: "L'anticipation et le report à 100 % restent parfaitement valables : la nouveauté est d'y ajouter le partiel. Avant la réforme, seuls un ou deux ans complets d'anticipation étaient possibles, sans fraction ni choix du mois."
    }),
    q({
      id: 'v265', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, taux de réduction ordinaires',
      q: "De combien la rente est-elle réduite en cas d'anticipation de deux ans, selon les taux ordinaires ?",
      choices: ["13,6 %", "6,8 %", "10 %", "20 %"],
      answer: [0],
      explain: "6,8 % pour un an, 13,6 % pour deux. En cas de perception anticipée au mois, ces taux sont appliqués proportionnellement. Ils valent pour les hommes comme pour les femmes de la génération transitoire, qui bénéficient à part de taux préférentiels."
    }),
    q({
      id: 'v266', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS 21, supplément de base de la génération transitoire',
      q: "Quel supplément de base s'applique selon le revenu annuel moyen ?",
      cols: ['160 fr.', '100 fr.', '50 fr.'],
      rows: [
        "Un revenu annuel moyen bas, jusqu'à 61 440 fr.",
        "Un revenu annuel moyen intermédiaire, de 61 441 à 76 800 fr.",
        "Un revenu annuel moyen élevé, dès 76 801 fr."
      ],
      answer: [0, 1, 2],
      explain: "Le supplément est dégressif : plus le revenu a été faible, plus il est élevé. Le montant effectivement versé est ensuite un pourcentage de ce supplément de base, selon l'année de naissance — de 25 % à 100 %."
    }),
    q({
      id: 'v267', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS 21, anticipation de la génération transitoire',
      q: "À quel âge les femmes de la génération transitoire peuvent-elles percevoir leur rente de façon anticipée ?",
      choices: ["Dès 62 ans", "Dès 63 ans", "Dès 60 ans", "Dès 64 ans seulement"],
      answer: [0],
      explain: "C'est un an de plus que le régime ordinaire, qui démarre à 63 ans. Les taux de réduction y sont en outre préférentiels : à 64 ans et revenu bas, la réduction est même nulle. Les femmes nées en 1961 et 1962 n'en profitent qu'à partir de 2025."
    }),
    q({
      id: 'v268', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, nouveau calcul après l\'âge de référence',
      q: "À quelle condition un nouveau calcul de la rente peut-il être demandé à la fin d'une activité exercée après l'âge de référence ?",
      choices: [
        "Il ne faut pas déjà percevoir la rente complète maximale",
        "Il faut avoir travaillé au moins cinq ans de plus",
        "Il faut avoir renoncé à la franchise dès le départ",
        "Il faut avoir atteint 70 ans"
      ],
      answer: [0],
      explain: "Les revenus perçus après l'âge de référence et la durée de cotisation supplémentaire peuvent alors être pris en compte et augmenter la rente. Pour quelqu'un qui touche déjà 2 560 fr. en 2027, l'opération ne rapporte rien."
    }),

    /* ═════════════════ c2 — prestations ═════════════════ */
    q({
      id: 'v269', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AVS, rente pour enfant de deux parents retraités',
      q: "Deux parents à la retraite ont un enfant mineur. Quelle est la limite du total de leurs rentes pour enfant ?",
      choices: [
        "60 % de la rente de vieillesse maximale",
        "80 % de la rente de vieillesse maximale",
        "40 % de la rente de vieillesse maximale",
        "Il n'y a pas de limite"
      ],
      answer: [0],
      explain: "Chacun reçoit une rente pour enfant, mais d'un montant réduit pour respecter ce plafond. La même limite de 60 % s'applique lorsque les deux parents décèdent et que l'enfant touche deux rentes d'orphelin."
    }),
    q({
      id: 'v270', chap: 'c2', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AVS, moyens auxiliaires',
      q: "Quels moyens auxiliaires les retraités vivant en Suisse peuvent-ils se faire financer en partie ?",
      choices: [
        "La location d'un fauteuil roulant non automobile",
        "Des appareils acoustiques",
        "Des chaussures orthopédiques",
        "Des lunettes-loupes et des perruques",
        "Un véhicule automobile adapté"
      ],
      answer: [0, 1, 2, 3],
      explain: "La contribution vise à développer l'autonomie personnelle et porte sur des moyens répertoriés dans une liste. Noter la nuance sur le fauteuil roulant : c'est le coût de la location, et seulement pour un modèle non automobile."
    }),
    q({
      id: 'v271', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, rente de veuf et réglementation transitoire',
      q: "La rente de veuf AVS : vrai ou faux ?",
      cols: VF,
      rows: [
        "L'ancien régime ne l'accordait qu'aux veufs ayant un enfant de moins de 18 ans.",
        "La Cour européenne des droits de l'homme a jugé cette différence inadmissible.",
        "Depuis le 11 octobre 2022, le veuf y a droit quel que soit l'âge de son enfant.",
        "La nouvelle loi est déjà entrée en vigueur."
      ],
      answer: [0, 0, 0, 1],
      explain: "C'est une réglementation transitoire de l'OFAS qui s'applique en attendant la révision. Le Conseil national a approuvé le projet à l'automne 2025, mais le Conseil des États n'a pas fini et un référendum reste possible : entrée en vigueur en 2027 ou 2028 au plus tôt."
    }),
    q({
      id: 'v272', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS, rente d\'orphelin',
      q: "La rente d'orphelin AVS : vrai ou faux ?",
      cols: VF,
      rows: [
        "Les enfants adoptés et recueillis y ont droit comme les enfants naturels.",
        "Elle est versée jusqu'au 18e anniversaire au moins.",
        "Elle peut se prolonger jusqu'à la fin de la formation, au plus tard à 25 ans.",
        "Elle s'éteint si l'enfant commence un apprentissage rémunéré."
      ],
      answer: [0, 0, 0, 1],
      explain: "Ce qui prolonge la rente, c'est la formation en cours au moment du décès, pas l'absence de revenu. La limite absolue est le 25e anniversaire, et la rente vaut 40 % de la rente de vieillesse."
    }),

    /* ═════════════════ c2 — AI, mesures et transition ═════════════════ */
    q({
      id: 'v273', chap: 'c2', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AI, mesures de réadaptation des adultes',
      q: "Que comprennent les mesures de réadaptation de l'AI pour un adulte ?",
      choices: [
        "L'évaluation de la capacité de gain résiduelle",
        "Le conseil et le placement par les offices AI",
        "Le reclassement professionnel, c'est-à-dire l'apprentissage d'un nouveau métier",
        "Des indemnités journalières pendant la période de réadaptation",
        "Une rente d'invalidité provisoire pendant le recyclage"
      ],
      answer: [0, 1, 2, 3],
      explain: "Les offices AI sont à la fois des centres de conseils et des services de placement. La rente ne vient qu'après : l'invalide ne peut y prétendre que lorsque les mesures de réhabilitation n'ont pas atteint leur but."
    }),
    q({
      id: 'v274', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AI, infirmités congénitales',
      q: "Jusqu'à quel âge l'AI prend-elle en charge les mesures médicales liées à une infirmité congénitale ?",
      choices: [
        "20 ans, même si cela n'a aucun effet direct sur la capacité de gain future",
        "20 ans, mais seulement si la capacité de gain future en dépend",
        "18 ans, sans condition",
        "25 ans si l'assuré est en formation"
      ],
      answer: [0],
      explain: "C'est l'exception la plus large du système : le lien avec la capacité de gain, exigé partout ailleurs, n'est pas requis ici. Après 20 ans, l'assurance obligatoire des soins prend le relais."
    }),
    q({
      id: 'v275', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AI, 6e révision',
      q: "Les deux mesures entrées en vigueur le 1er janvier 2012 : vrai ou faux ?",
      cols: VF,
      rows: [
        "Les prestations transitoires couvrent une rechute survenant dans les trois ans.",
        "L'emploi à l'essai dure six mois.",
        "Pendant l'emploi à l'essai, l'entreprise est liée par un contrat de travail.",
        "Pendant l'emploi à l'essai, le bénéficiaire reçoit des indemnités ou sa rente au lieu d'un salaire."
      ],
      answer: [0, 0, 1, 0],
      explain: "L'absence de contrat de travail est précisément ce qui lève le frein des entreprises : elles peuvent essayer sans s'engager. Ces deux mesures mettent en œuvre le principe « la réadaptation prime la rente »."
    }),
    q({
      id: 'v276', chap: 'c2', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AI, Développement continu 2022',
      q: "Que prévoit la réforme « Développement continu de l'AI » pour les personnes atteintes dans leur santé psychique ?",
      choices: [
        "Une détection précoce possible avant même la prise d'un congé maladie",
        "Un service de location de personnel",
        "Une prolongation à 180 jours du droit aux indemnités de l'assurance chômage après l'arrêt de la rente",
        "Une coopération accrue avec les médecins et les employeurs, les offices AI étant libérés du secret",
        "Une rente minimale garantie dès le premier jour d'incapacité"
      ],
      answer: [0, 1, 2, 3],
      explain: "Entrée en vigueur le 1er janvier 2022, la réforme renforce l'intégration et prévient l'invalidité. La prolongation à 180 jours double presque les 90 jours antérieurs et sécurise le retour à l'emploi."
    }),
    q({
      id: 'v277', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AI, jeunes et apprentis',
      q: "Que reçoit un apprenti suivant des mesures d'intégration de l'AI depuis la réforme de 2022 ?",
      choices: [
        "Une allocation de son employeur équivalant au salaire d'un apprenti, au lieu des indemnités journalières",
        "Les indemnités journalières ordinaires de l'AI",
        "Une rente partielle d'invalidité",
        "Rien : les apprentis sont exclus des mesures"
      ],
      answer: [0],
      explain: "L'objectif est de normaliser sa situation en l'alignant sur celle des autres apprentis. La réforme avance par ailleurs la détection précoce à 13 ans et accorde les mesures d'intégration médicale jusqu'à 25 ans."
    }),
    q({
      id: 'v278', chap: 'c2', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AI, extinction de la rente',
      q: "Dans quels cas une rente AI s'éteint-elle ?",
      choices: [
        "Au décès du bénéficiaire",
        "À l'ouverture du droit à la rente de vieillesse, qui la remplace",
        "À la disparition de l'invalidité",
        "Au remariage du bénéficiaire",
        "Au départ du bénéficiaire à l'étranger"
      ],
      answer: [0, 1, 2],
      explain: "Trois causes, et trois seulement. L'âge de référence ne fait pas perdre la prestation : la rente de vieillesse prend simplement le relais. Le remariage éteint une rente de veuve, pas une rente d'invalidité."
    }),
    q({
      id: 'v279', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AI, dispositions transitoires du système linéaire',
      q: "Quel régime s'applique à chaque assuré au 1er janvier 2022 ?",
      cols: ['Pas de passage au nouveau système', 'Ancien droit tant que le degré ne change pas', 'Nouveau système après 10 ans au plus tard'],
      rows: [
        "Un rentier de 57 ans, né en 1965",
        "Un rentier de 40 ans, né en 1982",
        "Un rentier de 26 ans, né en 1996"
      ],
      answer: [0, 1, 2],
      explain: "Trois tranches d'âge, trois traitements. Les 55 ans et plus gardent l'ancien droit définitivement. Les 30 à 54 ans basculent dès que le degré change avec un effet sur la rente. Les moins de 30 ans basculent au plus tard après dix ans."
    }),
    q({
      id: 'v280', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AI, garde-fous de la transition',
      q: "Les deux garde-fous des dispositions transitoires : vrai ou faux ?",
      cols: VF,
      rows: [
        "Une augmentation du degré d'invalidité ne doit pas diminuer la rente.",
        "Une diminution du degré ne doit pas augmenter la rente.",
        "Un degré passant de 60 à 65 % fait tomber la rente de 75 % à 65 %.",
        "Un changement de degré n'a d'effet que s'il atteint au moins 5 %."
      ],
      answer: [0, 0, 1, 0],
      explain: "Le garde-fou empêche précisément cela : le droit reste à 75 %. La logique des deux règles est la même — la transition ne doit jamais produire un résultat contraire au sens du changement. Le seuil des 5 % figure à l'art. 17 al. 2 LPGA."
    }),

    /* ═════════════════ c2 — financement et PC ═════════════════ */
    q({
      id: 'v281', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AVS/AI, fonds de compensation',
      q: "Les fonds de compensation : vrai ou faux ?",
      cols: VF,
      rows: [
        "Ils sont gérés conjointement par compenswiss.",
        "Le fonds de l'AVS ne doit pas tomber sous le niveau d'une dépense annuelle.",
        "Les fonds de l'AI et de la LAPG ne doivent pas tomber sous 50 % d'une dépense annuelle.",
        "Ils servent à financer durablement les rentes."
      ],
      answer: [0, 0, 0, 1],
      explain: "Ils ne servent qu'à compenser les fluctuations des recettes à court terme. Le financement durable vient des cotisations et des contributions publiques — un fonds de compensation n'est pas une réserve de capitalisation."
    }),
    q({
      id: 'v282', chap: 'c2', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AVS, options de long terme',
      q: "Quelles sont les trois seules options de fond pour résoudre le problème de financement de l'AVS à long terme ?",
      choices: [
        "Travailler plus longtemps",
        "Cotiser davantage",
        "Réduire les rentes",
        "Placer le fonds de compensation en actions",
        "Supprimer les prestations complémentaires"
      ],
      answer: [0, 1, 2],
      explain: "Toutes les propositions avancées — plus d'impôts, hausse des cotisations, baisse des rentes, relèvement de l'âge, ouverture aux travailleurs étrangers — se ramènent à l'une de ces trois. Les recettes annuelles suffisent jusqu'en 2030 environ."
    }),
    q({
      id: 'v283', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AI, situation financière',
      q: "À combien s'élèvent les dettes de l'AI envers l'AVS ?",
      choices: ["Environ dix milliards de francs", "Environ un milliard", "Environ cinquante milliards", "L'AI n'a pas de dette"],
      answer: [0],
      explain: "L'AI est déficitaire depuis plusieurs années et puise dans son fonds de compensation. Elle ne pourrait pas se désendetter à moyen terme par ses propres moyens, les nouvelles rentes ayant à nouveau augmenté depuis 2023."
    }),
    q({
      id: 'v284', chap: 'c2', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Prestations complémentaires, les deux sortes',
      q: "Quelle sorte de prestation complémentaire chaque description vise-t-elle ?",
      cols: ['Prestation périodique', 'Indemnité pour frais'],
      rows: [
        "Combler l'écart entre un revenu trop faible et les dépenses reconnues",
        "Rembourser une facture de dentiste liée à une maladie",
        "Calculée pour une année et servie mensuellement",
        "Exige une demande séparée pour chaque dépense"
      ],
      answer: [0, 1, 0, 1],
      explain: "Deux mécanismes distincts dans le même régime. Le premier est un complément de revenu calculé sur un budget ; le second rembourse des frais au cas par cas, et chaque dépense doit faire l'objet de sa propre demande."
    }),
    q({
      id: 'v285', chap: 'c2', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Prestations complémentaires, ayants droit',
      q: "Quelle condition supplémentaire s'applique aux ressortissants étrangers pour obtenir des prestations complémentaires ?",
      choices: [
        "Un délai de carence, c'est-à-dire un séjour minimal en Suisse",
        "Une autorisation d'établissement de type C",
        "Dix ans de cotisations AVS",
        "Aucune : les conditions sont identiques pour tous"
      ],
      answer: [0],
      explain: "Outre ce délai de carence, il faut vivre en Suisse et être en principe bénéficiaire d'une rente AVS — vieillesse, veuve, veuf, orphelin — ou d'une rente AI."
    }),

    /* ═════════════════ c4 — 2e pilier ═════════════════ */
    q({
      id: 'v450', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, début de l\'affiliation',
      q: "À partir de quand un travailleur adhère-t-il à la caisse de pension de son employeur ?",
      choices: [
        "Dès le premier jour de son travail dans l'entreprise",
        "Dès le premier jour du mois suivant son engagement",
        "Après trois mois d'essai",
        "Dès le versement de son premier salaire"
      ],
      answer: [0],
      explain: "L'assurance obligatoire commence en même temps que les rapports de travail et s'éteint à leur dissolution. C'est aussi vrai lors d'un changement d'employeur : le nouveau prend le relais dès le premier jour de travail."
    }),
    q({
      id: 'v451', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, affiliation facultative des indépendants',
      q: "Auprès de quelle institution un indépendant s'affilie-t-il en général à titre volontaire ?",
      choices: [
        "La caisse de ses employés, ou celle de son association professionnelle s'il n'en a pas",
        "Obligatoirement l'institution supplétive LPP",
        "N'importe quelle banque de son choix",
        "La caisse de compensation AVS de son canton"
      ],
      answer: [0],
      explain: "L'indépendant n'est pas obligé de s'assurer, mais il le peut. Les travailleurs exclus du régime obligatoire — contrats courts, activité accessoire — disposent de la même faculté."
    }),
    q({
      id: 'v452', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, contribution de l\'employeur',
      q: "Quelle est la contribution minimale de l'employeur à la prévoyance professionnelle ?",
      choices: [
        "Au moins la somme des cotisations de tous les employés",
        "Exactement la moitié de la cotisation de chaque employé",
        "Un tiers du total des cotisations",
        "Ce que fixe librement le règlement, sans minimum"
      ],
      answer: [0],
      explain: "La formulation légale porte sur le total, pas sur chaque salarié pris isolément : l'employeur verse au moins autant que l'ensemble de son personnel. Il peut répartir sa contribution différemment selon les collaborateurs."
    }),
    q({
      id: 'v453', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, primes de risque',
      q: "De quoi dépend le montant des primes de risque d'une institution de prévoyance ?",
      choices: [
        "De l'âge et du sexe du travailleur assuré",
        "Du seul âge du travailleur",
        "Du salaire coordonné uniquement",
        "De la branche économique de l'employeur"
      ],
      answer: [0],
      explain: "Comme dans une assurance vie privée, les primes de risque financent les prestations dues aux survivants et aux invalides, et se calculent sur les probabilités de décès et d'invalidité — où l'âge et le sexe pèsent tous deux."
    }),
    q({
      id: 'v454', chap: 'c4', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LPP, affectation des cotisations',
      q: "Que financent les cotisations à la prévoyance professionnelle, en dehors des bonifications de vieillesse et des primes de risque ?",
      choices: [
        "La compensation du renchérissement des rentes d'invalidité et de survivants",
        "La participation au fonds de garantie",
        "Les frais d'administration",
        "Le rachat des années de cotisations manquantes des assurés"
      ],
      answer: [0, 1, 2],
      explain: "Trois autres positions. Noter que la compensation du renchérissement est prescrite par la loi pour les rentes d'invalidité et de survivants, mais pas pour les rentes de vieillesse — c'est une asymétrie souvent testée."
    }),
    q({
      id: 'v455', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, anticipation et ajournement',
      q: "Un assuré peut-il anticiper sa retraite dans le cadre de la prévoyance professionnelle ?",
      choices: [
        "Seulement si le règlement de sa caisse le prévoit",
        "Oui, c'est un droit légal comme dans l'AVS",
        "Non, jamais : l'âge de référence s'impose",
        "Oui, mais uniquement à 100 %"
      ],
      answer: [0],
      explain: "C'est une différence nette avec l'AVS, où la flexibilisation est un droit. Ici, l'étendue de la réduction ou de l'augmentation ressort elle aussi des dispositions réglementaires — il faut donc toujours lire le règlement."
    }),
    q({
      id: 'v456', chap: 'c4', type: 'single', pts: 1, cx: 'Simple',
      theme: 'LPP, taux d\'intérêt minimal',
      q: "Qui fixe le taux d'intérêt minimal rémunérant l'avoir de vieillesse LPP ?",
      choices: ["Le Conseil fédéral", "La FINMA", "Chaque caisse de pension", "L'Office fédéral des assurances sociales"],
      answer: [0],
      explain: "Le Conseil fédéral fixe le taux d'intérêt minimal, comme il prescrit le taux de conversion. En 2027 le premier est de 2,0 % et le second de 6,8 %, identique pour les hommes et pour les femmes."
    }),
    q({
      id: 'v457', chap: 'c4', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, couples mariés',
      q: "Les couples mariés dans la prévoyance professionnelle : vrai ou faux ?",
      cols: VF,
      rows: [
        "Chacun accumule son propre avoir de vieillesse.",
        "Les deux rentes sont plafonnées à 150 % de la rente maximale.",
        "Les revenus du mariage font l'objet d'un splitting.",
        "L'avoir accumulé pendant le mariage est partagé en cas de divorce."
      ],
      answer: [0, 1, 1, 0],
      explain: "Ni splitting ni plafonnement dans la LPP, contrairement à l'AVS : elle traite les conjoints séparément. Elle connaît en revanche le partage de l'avoir en cas de divorce, pour les seules années de mariage."
    }),
    q({
      id: 'v458', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, délai d\'attente de la rente d\'invalidité',
      q: "À quelle condition une caisse de pension peut-elle porter le délai d'attente de la rente d'invalidité à deux ans ?",
      choices: [
        "Si une assurance collective d'indemnités journalières couvre l'obligation de l'employeur, celui-ci payant au moins 50 % des primes",
        "Si l'assuré y consent par écrit",
        "Si le degré d'invalidité est inférieur à 50 %",
        "Si l'assuré a moins de 25 ans"
      ],
      answer: [0],
      explain: "Le délai d'un an est la règle, comme dans l'AI. L'allongement n'est admis que si le salarié reste couvert entre-temps par des indemnités journalières, et que l'employeur contribue réellement à leur financement."
    }),
    q({
      id: 'v459', chap: 'c4', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LPP, attestation de prévoyance',
      q: "Sur quoi l'attestation de prévoyance annuelle renseigne-t-elle l'assuré ?",
      choices: [
        "Son salaire coordonné",
        "Les prestations auxquelles il aura probablement droit",
        "Son avoir de vieillesse",
        "L'organisation et le financement de l'institution de prévoyance",
        "Le rendement des placements de la caisse pour l'année écoulée"
      ],
      answer: [0, 1, 2, 3],
      explain: "Quatre informations obligatoires, envoyées chaque année. Les prestations d'invalidité et de survivants y sont calculées sur le capital prévisionnel : tout changement de salaire les modifie. Les prestations surobligatoires doivent être mentionnées à part."
    }),
    q({
      id: 'v460', chap: 'c4', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, fonds de garantie et institution supplétive',
      q: "Quelle institution assume chacune de ces tâches ?",
      cols: ['Fonds de garantie LPP', 'Institution supplétive LPP'],
      rows: [
        "Verser des subsides aux caisses dont la structure d'âge est défavorable",
        "Appliquer la prévoyance professionnelle pour les chômeurs",
        "Faire office de Centrale du 2e pilier pour les avoirs oubliés",
        "Gérer les comptes de libre passage non transférables"
      ],
      answer: [0, 1, 0, 1],
      explain: "Le fonds de garantie est le filet financier : il paie quand une caisse ou un employeur fait défaut, et retrouve les avoirs oubliés. L'institution supplétive est la caisse de dernier recours : elle assure ceux que personne d'autre n'assure."
    }),
    q({
      id: 'v461', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, fonds de garantie et conventions bilatérales',
      q: "Quel rôle le fonds de garantie LPP joue-t-il dans le cadre des conventions bilatérales avec l'UE ?",
      choices: [
        "Celui d'organisme de liaison pour la prévoyance professionnelle",
        "Celui d'autorité de surveillance des caisses étrangères",
        "Celui de caisse de compensation pour les frontaliers",
        "Il n'y joue aucun rôle"
      ],
      answer: [0],
      explain: "Il garantit la coordination avec les États membres de l'UE et de l'AELE. C'est sa quatrième tâche, à côté des subsides, de la couverture d'insolvabilité et de la Centrale du 2e pilier."
    }),
    q({
      id: 'v462', chap: 'c4', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, statut des deux fondations',
      q: "Le fonds de garantie et l'institution supplétive : vrai ou faux ?",
      cols: VF,
      rows: [
        "Ce sont des fondations.",
        "Elles sont considérées comme des autorités.",
        "Elles sont gérées de manière paritaire.",
        "Elles sont financées par la Confédération."
      ],
      answer: [0, 0, 0, 1],
      explain: "Le fonds de garantie est financé par les cotisations de toutes les institutions de prévoyance, qui lui sont obligatoirement affiliées. Leur statut d'autorité, malgré la forme de la fondation, est une particularité de la LPP."
    }),
    q({
      id: 'v463', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPP, encouragement à la propriété du logement',
      q: "Quelle part de son avoir de vieillesse un assuré peut-il retirer pour acquérir son logement ?",
      choices: [
        "La totalité jusqu'à 50 ans, puis des retraits soumis à restrictions",
        "La moitié à tout âge",
        "Un quart au maximum, comme la prestation en capital",
        "La totalité, à tout âge"
      ],
      answer: [0],
      explain: "La charnière des 50 ans est le point à retenir. Le retrait sert à l'acquisition ou à la construction du propre logement, et son montant doit figurer sur l'attestation de prévoyance."
    }),
    q({
      id: 'v464', chap: 'c4', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LPP, libre passage',
      q: "Où va la prestation de sortie dans chaque situation ?",
      cols: ['À la caisse du nouvel employeur', 'Sur une police ou un compte de libre passage'],
      rows: [
        "L'assuré reprend immédiatement un autre travail",
        "L'assuré reste sans emploi",
        "L'assuré sans emploi retrouve ensuite un poste",
        "L'assuré part en congé sabbatique d'un an"
      ],
      answer: [0, 1, 0, 1],
      explain: "Le compte ou la police de libre passage n'est qu'une étape : dès que l'assuré retrouve un emploi, l'argent est versé à l'institution de son nouvel employeur. La police relève d'une assurance, le compte d'une banque."
    }),
    q({
      id: 'v465', chap: 'c4', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LPP, extensions surobligatoires courantes',
      q: "Sur quoi les solutions surobligatoires portent-elles le plus souvent ?",
      choices: [
        "La libération du paiement des cotisations en cas de maladie et d'accident",
        "L'amélioration des prestations pour survivants, par une rente plus élevée ou un capital décès",
        "L'extension du cercle des ayants droit aux partenaires en union libre",
        "L'extension des prestations de vieillesse aux parts de salaire hors régime obligatoire",
        "La garantie d'un taux de conversion supérieur à 6,8 %"
      ],
      answer: [0, 1, 2, 3],
      explain: "Le surobligatoire relève de la LCA : le taux de conversion légal ne s'y applique pas, et une caisse peut au contraire y pratiquer un taux plus bas. L'union libre doit avoir duré au moins cinq ans pour ouvrir le droit."
    }),

    /* ═════════════════ c5 — LAA ═════════════════ */
    q({
      id: 'v550', chap: 'c5', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, extension aux mesures de l\'AI',
      q: "Depuis le 1er janvier 2022, qui paie la prime LAA des personnes participant à des mesures de l'AI dans un atelier ou une entreprise ?",
      choices: ["L'AI", "L'institution ou l'entreprise d'accueil", "La personne elle-même", "La Suva, à titre gratuit"],
      answer: [0],
      explain: "L'extension vise les personnes qui participent à des mesures selon l'art. 27 al. 1 LAI, pour autant qu'elles soient dans une relation similaire à un contrat de travail. La prime étant payée par l'AI, l'atelier d'accueil n'en supporte pas la charge."
    }),
    q({
      id: 'v551', chap: 'c5', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, indépendants et non-actifs',
      q: "Comment les indépendants et les personnes sans activité lucrative couvrent-ils le risque accident ?",
      choices: [
        "En l'incluant dans leur assurance-maladie obligatoire selon la LAMal",
        "Par une affiliation d'office à la Suva",
        "Par l'assurance-accidents de leur conjoint",
        "Ils ne peuvent pas le couvrir"
      ],
      answer: [0],
      explain: "La LAMal couvre alors au moins les frais de soins et de guérison. L'indépendant peut en outre s'assurer volontairement selon la LAA s'il réside et travaille en Suisse, ce qui lui donne en plus les prestations en espèces."
    }),
    q({
      id: 'v552', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, qualification des événements',
      q: "Comment qualifier chacun de ces événements ?",
      cols: ['Accident professionnel', 'Maladie professionnelle', 'Accident non professionnel'],
      rows: [
        "Un magasinier reçoit une pièce de moteur sur le pied en préparant une commande",
        "Un meunier développe des douleurs pulmonaires dues à la poussière de farine",
        "Une assurée se casse le bras en moto pendant ses vacances",
        "Un monteur chute sur un chantier chez un client"
      ],
      answer: [0, 1, 2, 0],
      explain: "L'accident professionnel se définit par l'exécution de travaux sur ordre et pour le compte de l'employeur, que ce soit dans l'entreprise ou à l'extérieur. La maladie professionnelle doit être due exclusivement ou de manière prépondérante à la nature du travail."
    }),
    q({
      id: 'v553', chap: 'c5', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Mme Valois doit commencer son travail le 1er septembre. Ce jour-là, elle est malade et ne se présente pas.",
      theme: 'LAA, début de l\'assurance',
      q: "À partir de quand est-elle assurée contre les accidents ?",
      choices: [
        "Dès le 1er septembre, date du début du rapport de travail",
        "Dès son premier jour effectivement travaillé",
        "Dès la fin de sa maladie, sur annonce de l'employeur",
        "Elle n'est pas assurée tant qu'elle n'a pas travaillé"
      ],
      answer: [0],
      explain: "L'assurance débute le jour où débute le rapport de travail, même si c'est un dimanche, un jour férié ou un jour de maladie. Si l'employeur avance l'entrée en fonction, la date du rapport change et l'assurance suit."
    }),
    q({
      id: 'v554', chap: 'c5', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "M. Janton travaille deux après-midis par semaine de trois heures, soit six heures hebdomadaires. Il devait commencer le 1er juin mais tombe malade et reste chez lui, où il se blesse.",
      theme: 'LAA, couverture des faibles horaires',
      q: "Est-il couvert ?",
      choices: [
        "Non : couvert seulement contre les accidents professionnels, il subit ici un accident non professionnel",
        "Oui : l'assurance a débuté le 1er juin dans tous les cas",
        "Oui : un accident à domicile est assimilé à un accident professionnel",
        "Non : il n'est assuré qu'après trois mois de travail"
      ],
      answer: [0],
      explain: "Avec moins de huit heures par semaine, il n'a pas de couverture des accidents non professionnels. Son assurance ne commence d'ailleurs que lorsqu'il se met en route pour se rendre à son travail — ce qu'il n'a pas fait."
    }),
    q({
      id: 'v555', chap: 'c5', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, maintien après les rapports de travail',
      q: "À quelle condition la couverture des accidents professionnels est-elle maintenue après la fin des rapports de travail ?",
      choices: [
        "Si l'assuré continue à toucher des indemnités journalières correspondant au moins à la moitié de son salaire",
        "Pendant 31 jours dans tous les cas",
        "Si l'assuré s'inscrit au chômage dans les 30 jours",
        "Elle n'est jamais maintenue"
      ],
      answer: [0],
      explain: "Le maintien dure aussi longtemps que ce droit aux indemnités — qu'elles viennent de l'AA, de l'AI ou des APG. Les 31 jours sont la règle des accidents non professionnels, pas des professionnels."
    }),
    q({
      id: 'v556', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, définition de l\'accident',
      q: "Quel élément de la définition légale de l'accident chaque description vise-t-elle ?",
      cols: ['La cause', 'L\'effet'],
      rows: [
        "Un facteur extérieur extraordinaire",
        "Une atteinte à la santé physique, mentale ou psychique",
        "Un caractère soudain et involontaire",
        "Le décès de la personne"
      ],
      answer: [0, 1, 0, 1],
      explain: "La définition se lit en deux temps : une cause extérieure extraordinaire produisant un effet dommageable soudain et involontaire, puis l'atteinte à la santé ou la mort. En pratique, c'est le caractère extraordinaire de la cause qui est discuté."
    }),
    q({
      id: 'v557', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, frais de traitement',
      q: "La prise en charge des frais par l'assurance-accidents : vrai ou faux ?",
      cols: VF,
      rows: [
        "Il n'y a ni franchise ni quote-part.",
        "Les séjours hospitaliers sont couverts en division commune.",
        "Les cures de réhabilitation sont prises en charge.",
        "Les frais de physiothérapie sont exclus."
      ],
      answer: [0, 0, 0, 1],
      explain: "Les soins des physiothérapeutes et des chiropraticiens sont au contraire couverts, comme les médicaments et les soins des médecins et dentistes. L'absence de franchise est la différence la plus visible avec la LAMal."
    }),
    q({
      id: 'v558', chap: 'c5', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, dommages matériels',
      q: "À quelle condition l'assurance rembourse-t-elle le remplacement d'un appareil auditif ou d'une prothèse dentaire endommagés ?",
      choices: [
        "Seulement si le dommage est en rapport avec une lésion corporelle nécessitant un traitement",
        "Dans tous les cas, s'ils ont été endommagés lors de l'accident",
        "Seulement s'ils avaient été acquis avec l'aide de l'AI",
        "Jamais : ce sont des dommages matériels"
      ],
      answer: [0],
      explain: "C'est une exception à l'exception. L'assuré a droit à la couverture du dommage causé à la chose qui remplace morphologiquement ou fonctionnellement une partie du corps — prothèses, fauteuil roulant — mais ces deux objets sont soumis à une condition supplémentaire."
    }),
    q({
      id: 'v559', chap: 'c5', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, frais de sauvetage et de transport',
      q: "Qu'advient-il du remboursement des frais de sauvetage pour un accident survenu à l'étranger ?",
      choices: [
        "Il est limité",
        "Il est intégral, comme en Suisse",
        "Il est exclu",
        "Il dépend d'un accord avec le pays concerné"
      ],
      answer: [0],
      explain: "L'assurance paie les frais de sauvetage, de dégagement et de transport jusqu'à l'hôpital ou au médecin le plus proche, puis ceux nécessaires à la guérison. Pour l'étranger, le remboursement est plafonné — un point utile à signaler avant un voyage."
    }),
    q({
      id: 'v560', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, objectifs des prestations en espèces',
      q: "Quel objectif chaque prestation en espèces poursuit-elle ?",
      cols: ['Couvrir la perte de gain', 'Couvrir les dépenses dues à l\'impotence', 'Dédommager des séquelles durables'],
      rows: [
        "L'indemnité journalière",
        "La rente d'invalidité",
        "L'allocation pour impotent",
        "L'indemnité pour atteinte à l'intégrité"
      ],
      answer: [0, 0, 1, 2],
      explain: "Quatre prestations pour trois objectifs. L'indemnité pour atteinte à l'intégrité est un prix de la douleur, sans lien avec le revenu : elle se calcule sur le plafond, de sorte que deux assurés aux salaires très différents touchent la même somme."
    }),
    q({
      id: 'v561', chap: 'c5', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LAA, indemnité journalière et salaire',
      q: "Que l'employeur doit-il supporter de sa poche en matière d'indemnités journalières LAA ?",
      choices: [
        "80 % du salaire pendant le délai d'attente de deux jours",
        "Pour les revenus dépassant le salaire maximal LAA, la différence entre l'indemnité et 80 % du salaire",
        "La totalité du salaire pendant toute l'incapacité",
        "Les primes de l'assurance-accidents non professionnels"
      ],
      answer: [0, 1],
      explain: "L'indemnité est en principe versée à l'employeur, à charge pour lui de la reverser à l'employé. Il doit combler le délai d'attente, et la part du salaire qui dépasse le plafond, aussi longtemps que dure son obligation selon l'échelle des années de travail."
    }),
    q({
      id: 'v562', chap: 'c5', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, réduction de la rente après 45 ans',
      q: "Comment la rente d'invalidité est-elle réduite lorsque l'accident survient après 45 ans et que le degré d'invalidité dépasse 40 % ?",
      choices: [
        "De 2 % par année entière écoulée entre les 45 ans et l'accident",
        "De 1 % par année entière écoulée entre les 45 ans et l'accident",
        "De 2 % par année de rente versée",
        "Elle n'est pas réduite au-delà de 40 % d'invalidité"
      ],
      answer: [0],
      explain: "1 % en dessous de 40 % d'invalidité, 2 % au-delà. La réduction ne s'opère qu'au moment où l'assuré atteint l'âge de l'AVS, et elle est introduite progressivement de 2025 à 2029."
    }),
    q({
      id: 'v563', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, indemnité pour atteinte à l\'intégrité',
      q: "Quel pourcentage du gain annuel maximal assuré chaque atteinte représente-t-elle ?",
      cols: ['20 %', '30 %', '40 %', '50 %'],
      rows: ["La perte d'un pouce", "La perte d'un œil", "La perte d'une main", "Une grave défiguration du visage"],
      answer: [0, 1, 2, 3],
      explain: "Les directives figurent en annexe de l'OAA. L'indemnité est un versement unique dont le maximum correspond au gain maximal assuré au moment de l'accident, soit 148 200 fr. en 2027."
    }),
    q({
      id: 'v564', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, indemnité en capital de la veuve',
      q: "Quelle indemnité en capital la veuve reçoit-elle lorsqu'elle ne remplit aucune condition de la rente ?",
      cols: ['1 rente annuelle', '3 rentes annuelles', '5 rentes annuelles'],
      rows: [
        "Moins d'une année de mariage",
        "Entre 1 et 5 ans de mariage",
        "Plus de 5 ans de mariage"
      ],
      answer: [0, 1, 2],
      explain: "L'échelonnement récompense la durée du lien. Les conditions de la rente sont alternatives : avoir des enfants, avoir plus de 45 ans au décès, ou être soi-même invalide aux deux tiers. Le veuf, lui, n'a droit à aucune indemnité en capital de remplacement."
    }),
    q({
      id: 'v565', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, taux des rentes de survivants',
      q: "Quel pourcentage du gain assuré chaque survivant reçoit-il ?",
      cols: ['15 %', '20 %', '25 %', '40 %'],
      rows: [
        "La veuve ou le veuf",
        "Un orphelin de père ou de mère",
        "Un orphelin de père et de mère",
        "Le conjoint divorcé, au maximum"
      ],
      answer: [3, 0, 2, 1],
      explain: "Le conjoint divorcé n'est assimilé au veuf ou à la veuve que si le défunt lui devait des aliments, et sa rente ne dépasse jamais le montant versé pour son entretien, plafonné à 20 % du gain assuré."
    }),
    q({
      id: 'v566', chap: 'c5', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAA, actions récursoires',
      q: "Dans quel ordre l'assureur-accidents procède-t-il face à un tiers responsable ?",
      choices: [
        "Il indemnise l'assuré tout de suite, puis se retourne contre le responsable",
        "Il attend que les responsabilités soient établies avant d'indemniser",
        "Il laisse l'assuré agir lui-même contre le responsable",
        "Il partage l'indemnité avec l'assurance RC du responsable dès le départ"
      ],
      answer: [0],
      explain: "Payer d'abord, se retourner ensuite : l'assuré n'attend jamais. Le produit de ces actions récursoires constitue l'une des trois sources de financement des assureurs-accidents, avec les primes et le rendement des capitaux."
    }),
    q({
      id: 'v567', chap: 'c5', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LAA, entreprises soumises à la Suva',
      q: "Quels secteurs ont l'obligation de s'assurer auprès de la Suva ?",
      choices: [
        "L'industrie du bâtiment",
        "Les entreprises industrielles",
        "Les entreprises de communications et de transports",
        "Les entreprises de travail temporaire",
        "Les cabinets d'avocats et les fiduciaires"
      ],
      answer: [0, 1, 2, 3],
      explain: "La liste comprend aussi les entreprises commerciales relevant des arts et métiers, les écoles des métiers et ateliers protégés, et l'administration fédérale. Les autres entreprises s'assurent auprès d'un assureur privé autorisé ou d'une caisse-maladie reconnue."
    }),
    q({
      id: 'v568', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAA, caisse supplétive',
      q: "Dans quels cas la caisse supplétive LAA intervient-elle ?",
      cols: ['Elle intervient', 'Elle n\'intervient pas'],
      rows: [
        "L'employeur n'est plus en mesure de faire face à ses engagements",
        "L'organisme auprès duquel l'employeur s'est assuré devient insolvable",
        "L'employeur a omis de conclure une assurance complémentaire",
        "La Suva refuse une prestation à un assuré"
      ],
      answer: [0, 0, 1, 1],
      explain: "Elle a été créée par les assureurs privés pratiquant l'assurance-accidents professionnels et leur sert de filet de sécurité. Elle n'arbitre pas les litiges sur les prestations et ne couvre pas le complémentaire."
    }),

    /* ═════════════════ c6 — assurance vie ═════════════════ */
    q({
      id: 'v650', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, autres instruments du 3e pilier',
      q: "L'assurance vie est-elle le seul instrument de la prévoyance individuelle ?",
      choices: [
        "Non : les comptes d'épargne prévoyance des banques poursuivent le même but",
        "Oui, dans le pilier 3a comme dans le 3b",
        "Oui dans le pilier 3a, non dans le 3b",
        "Non, mais les autres instruments ne sont pas déductibles fiscalement"
      ],
      answer: [0],
      explain: "C'est une des trois distinctions que le support pose d'emblée : le 3e pilier et l'assurance vie sont étroitement liés mais ne se confondent pas. L'assurance vie sert d'ailleurs aussi hors prévoyance, comme instrument de crédit."
    }),
    q({
      id: 'v651', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, assurance sur la vie d\'autrui',
      q: "Qu'appelle-t-on une assurance sur la vie d'autrui ?",
      choices: [
        "Un contrat où le preneur d'assurance et la personne assurée sont deux personnes différentes",
        "Un contrat couvrant deux personnes à la fois",
        "Un contrat où le bénéficiaire est une personne morale",
        "Un contrat conclu par un employeur pour son personnel"
      ],
      answer: [0],
      explain: "En général, la personne assurée est aussi celle qui conclut l'assurance. L'assurance sur la vie d'autrui dissocie les deux rôles — à ne pas confondre avec l'assurance sur deux têtes, qui assure deux personnes."
    }),
    q({
      id: 'v652', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Mme Richard élève seule sa fille Bianca. Elle est employée de bureau et décède des suites d'une maladie.",
      theme: 'Assurance vie, lacunes selon le statut',
      q: "À quelles rentes sociales Bianca a-t-elle droit ?",
      choices: [
        "Une rente d'orpheline AVS et une rente d'orpheline de la prévoyance professionnelle",
        "Une rente d'orpheline AVS seulement",
        "Une rente d'orpheline AVS et une rente d'orpheline de l'assurance-accidents",
        "Aucune : seules les assurances privées interviennent"
      ],
      answer: [0],
      explain: "Le décès par maladie exclut l'assurance-accidents. Si Mme Richard avait été indépendante, Bianca n'aurait eu que la rente AVS — c'est toute la lacune de l'indépendant, et l'argument le plus direct pour une assurance vie privée."
    }),
    q({
      id: 'v653', chap: 'c6', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, modes de paiement de la prime',
      q: "La prime annuelle et la prime unique : vrai ou faux ?",
      cols: VF,
      rows: [
        "La prime annuelle peut être fragmentée en versements trimestriels.",
        "Le fractionnement entraîne une légère augmentation de la prime.",
        "La prime unique est surtout utilisée pour l'achat de rentes de vieillesse.",
        "La prime annuelle est rare dans les assurances de risque pur."
      ],
      answer: [0, 0, 0, 1],
      explain: "Elle y est au contraire très répandue, comme dans les assurances de capitaux. La majoration en cas de fractionnement couvre les frais supplémentaires d'encaissement."
    }),
    q({
      id: 'v654', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, dépôt de primes',
      q: "Quelle est la limite du dépôt de primes ouvert au nom de l'assuré ?",
      choices: [
        "L'avoir ne doit pas dépasser le total des primes encore exigibles",
        "L'avoir ne doit pas dépasser une année de primes",
        "L'avoir ne doit pas dépasser la somme d'assurance",
        "Il n'y a pas de limite"
      ],
      answer: [0],
      explain: "Le dépôt sert à payer des primes, pas à placer de l'argent. Le client l'alimente quand il veut et du montant qu'il veut, les sommes portent intérêt comme sur un compte d'épargne, et la prime y est prélevée une fois par an à son échéance."
    }),
    q({
      id: 'v655', chap: 'c6', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, prime de risque',
      q: "Quels facteurs déterminent le montant de la prime de risque d'une assurance vie ?",
      choices: [
        "Les tables de probabilités de décès ou d'invalidité",
        "L'âge de l'assuré",
        "Le sexe de l'assuré",
        "Le montant de la prestation convenue",
        "La durée de cotisation à l'AVS"
      ],
      answer: [0, 1, 2, 3],
      explain: "Les tables sont établies à partir de données statistiques — c'est la loi des grands nombres appliquée à la mortalité. Les trois autres facteurs ajustent ensuite le calcul au cas individuel."
    }),
    q({
      id: 'v656', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, origine des excédents',
      q: "Pourquoi les assureurs vie dégagent-ils en général des excédents ?",
      choices: [
        "Parce qu'ils surévaluent les coûts et les risques et sous-estiment le rendement des capitaux",
        "Parce que la loi leur impose une marge bénéficiaire minimale",
        "Parce que les assurés résilient souvent avant l'échéance",
        "Parce que la FINMA leur garantit un rendement"
      ],
      answer: [0],
      explain: "Cette marge de sécurité leur permet de tenir la prestation promise même en cas de fluctuations défavorables, sur un contrat de dix à trente ans qu'ils ne peuvent ni résilier ni modifier. Les affaires se déroulant mieux que prévu, l'excédent apparaît."
    }),
    q({
      id: 'v657', chap: 'c6', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, financement par capitalisation',
      q: "Que l'assureur constitue-t-il avec les primes encaissées, selon la forme d'assurance ?",
      cols: ['La réserve mathématique', 'Des réserves'],
      rows: [
        "Une assurance de capitaux",
        "Une assurance de rentes viagères",
        "Une assurance risque décès",
        "Une assurance pour incapacité de gain"
      ],
      answer: [0, 0, 1, 1],
      explain: "Les deux mots ne sont pas interchangeables. La réserve mathématique est individuelle et doit correspondre à la somme d'assurance à l'échéance ; les réserves des assurances de risque sont collectives."
    }),
    q({
      id: 'v658', chap: 'c6', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, examen de la proposition',
      q: "Que l'assureur examine-t-il sous l'angle économique lors d'une proposition d'assurance vie ?",
      choices: [
        "Si l'assurance demandée est judicieuse dans le cas du proposant",
        "Si le proposant est surassuré",
        "S'il existe des indices d'une intention de profiter injustement de l'assurance",
        "Si la situation personnelle et financière du proposant est connue",
        "Si le proposant a déjà été refusé par un autre assureur"
      ],
      answer: [0, 1, 2, 3],
      explain: "C'est la recherche d'un risque typiquement subjectif, au détriment de la communauté des assurés. L'analyse médicale et économique a un caractère actuariel, et l'assureur doit en outre vérifier l'authenticité des documents au titre de la LBA."
    }),
    q({
      id: 'v659', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, résiliation anticipée',
      q: "Quand le preneur peut-il résilier son contrat d'assurance vie par anticipation ?",
      choices: [
        "Après un an, s'il a payé la première prime annuelle, quelle que soit la durée convenue",
        "À chaque échéance annuelle, avec trois mois de préavis",
        "Après cinq ans seulement",
        "Jamais : la durée convenue l'engage"
      ],
      answer: [0],
      explain: "La résiliation doit être faite par écrit ou par tout autre moyen permettant d'en établir la preuve par un texte. C'est l'un des trois instruments réglés par la LCA, avec le rachat et la transformation."
    }),
    q({
      id: 'v660', chap: 'c6', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, transformation',
      q: "La transformation en assurance libérée du paiement des primes : vrai ou faux ?",
      cols: VF,
      rows: [
        "L'assurance garde la même nature et la même durée.",
        "Les primes déjà versées sont utilisées comme prime unique.",
        "La prestation est réduite en fonction de la réserve mathématique constituée.",
        "La réduction est d'autant plus faible que le contrat est récent."
      ],
      answer: [0, 0, 0, 1],
      explain: "C'est l'inverse : la prestation est d'autant plus faible que le contrat en est à ses débuts, puisque la réserve mathématique y est encore mince. Les primes déjà versées sont créditées de l'intérêt technique jusqu'à la fin du contrat."
    }),
    q({
      id: 'v661', chap: 'c6', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, cas de transformation',
      q: "Dans quels cas une transformation a-t-elle principalement lieu ?",
      choices: [
        "Sur initiative de l'assureur, après une sommation écrite restée sans effet à l'expiration du délai de grâce",
        "À la demande du client, dans les assurances ayant une valeur de rachat",
        "Dans les assurances de risque pur",
        "Automatiquement, à chaque changement de domicile de l'assuré"
      ],
      answer: [0, 1, 2],
      explain: "Noter la nuance : dans les assurances ayant une valeur de rachat, la transformation suppose la demande du client, alors que l'assureur peut l'imposer en cas de non-paiement. La sommation doit fixer un délai supplémentaire et mentionner la transformation."
    }),
    q({
      id: 'v662', chap: 'c6', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, solutions au-delà de la LCA',
      q: "Quelles solutions plus avantageuses les assureurs prévoient-ils dans leurs CGA et CPA ?",
      choices: [
        "La prise en compte des cotisations déjà versées",
        "La garantie d'assurabilité",
        "Le remboursement intégral des primes en cas de résiliation",
        "La suppression du délai d'attente"
      ],
      answer: [0, 1],
      explain: "La renonciation, le rachat et la transformation sont les moyens prévus par la LCA, mais ce ne sont pas les seuls. La garantie d'assurabilité permet notamment d'augmenter la couverture plus tard sans nouvel examen de santé."
    }),
    q({
      id: 'v663', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, opérations tontinières',
      q: "Qu'est-ce qu'une opération tontinière ?",
      choices: [
        "Un contrat où les versements des assurés sont capitalisés en commun, puis répartis entre survivants ou ayants droit",
        "Un contrat où l'assureur garantit un rendement fixe sur trente ans",
        "Une assurance vie collective conclue par un employeur",
        "Une rente viagère sans restitution"
      ],
      answer: [0],
      explain: "C'est l'une des formes visées par l'art. 39a LSA, avec les opérations de capitalisation et les assurances où le preneur supporte un risque de perte dans le processus d'épargne. Toutes sont des assurances vie qualifiées."
    }),
    q({
      id: 'v664', chap: 'c6', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Assurances vie qualifiées, feuille d\'information de base',
      q: "Que doit contenir la feuille d'information de base ?",
      choices: [
        "Le nom de l'assurance et l'identité de l'entreprise qui la propose",
        "Le type et les caractéristiques de l'assurance",
        "Le profil de risque et de rendement, avec la perte maximale sur le capital investi",
        "Les coûts de l'assurance et les autorisations liées",
        "Le nom du conseiller ayant recommandé le produit"
      ],
      answer: [0, 1, 2, 3],
      explain: "Elle doit permettre de comparer des assurances similaires (art. 39c LSA), être compréhensible et constituer un document à part entière, clairement distinct du matériel publicitaire."
    }),
    q({
      id: 'v665', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurances vie qualifiées, responsabilité',
      q: "Que risque celui qui fournit des indications trompeuses dans une feuille d'information de base ?",
      choices: [
        "Il répond du dommage ainsi causé",
        "Une amende administrative de la FINMA uniquement",
        "Le retrait de son agrément d'intermédiaire",
        "Rien : la feuille n'a qu'une valeur indicative"
      ],
      answer: [0],
      explain: "L'art. 39g LSA institue une responsabilité personnelle, et non une simple règle de forme. La publicité doit en outre mentionner la feuille et la manière de l'obtenir, et son contenu doit concorder avec elle."
    }),
    q({
      id: 'v666', chap: 'c6', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurances vie qualifiées, vérification du caractère approprié',
      q: "Quelle obligation s'impose dans chacune de ces situations ?",
      cols: ['Déconseiller la conclusion', 'Signaler qu\'on ne procédera pas à la vérification', 'Aucune vérification nécessaire'],
      rows: [
        "L'estimation du caractère approprié est négative",
        "Le preneur ne fournit pas assez d'informations",
        "Le contrat est conclu à la demande du preneur sans conseil personnalisé préalable"
      ],
      answer: [0, 1, 2],
      explain: "Un manque de connaissances et d'expérience peut par ailleurs être compensé par les renseignements que le preneur prend lui-même. Tout cela doit être documenté, et le preneur peut en demander copie."
    }),
    q({
      id: 'v667', chap: 'c6', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, les trois besoins couverts',
      q: "Quel besoin chacune de ces utilisations de l'assurance vie satisfait-elle ?",
      cols: ['Invalidité', 'Décès', 'Formation d\'un capital'],
      rows: [
        "Protéger l'assuré et sa famille d'une incapacité de gain",
        "Permettre aux survivants d'amortir l'hypothèque sans vendre la maison",
        "Acquérir son propre logement",
        "Se constituer une rente pont jusqu'à l'ouverture du droit à la retraite"
      ],
      answer: [0, 1, 2, 2],
      explain: "Les trois besoins se combinent librement. La sécurité financière du volet décès est ouverte à tous, aux couples mariés comme à ceux qui vivent en union libre — là où les assurances sociales s'arrêtent."
    }),
    q({
      id: 'v668', chap: 'c6', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance risque décès, structure de base',
      q: "Quel élément de la structure de base chaque description vise-t-elle ?",
      cols: ['Événement assuré', 'Prestation d\'assurance', 'Destinataire'],
      rows: [
        "Le décès de la personne assurée pendant la durée du contrat",
        "Le versement défini dans les CGA et concrétisé dans la police",
        "Le ou les bénéficiaires"
      ],
      answer: [0, 1, 2],
      explain: "Toutes les variantes de l'assurance risque décès reposent sur cette structure. Elles se distinguent ensuite sur deux axes : le nombre de personnes assurées, et la forme de la prestation — capital constant ou décroissant."
    }),
    q({
      id: 'v669', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance risque décès, associés en affaires',
      q: "Pourquoi deux associés concluent-ils une assurance risque décès sur deux têtes ?",
      choices: [
        "Pour assurer la survie financière de l'affaire qu'ils ont créée en commun",
        "Pour couvrir leurs familles respectives",
        "Pour obtenir une déduction fiscale au titre du pilier 3a",
        "Pour garantir leurs salaires en cas de mauvaise année"
      ],
      answer: [0],
      explain: "L'assurance sur deux têtes s'adresse à deux personnes financièrement indépendantes l'une de l'autre qui veulent se protéger mutuellement. En règle générale, c'est l'autre personne, celle qui reste en vie, qui est bénéficiaire."
    }),
    q({
      id: 'v670', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance risque décès, excédents',
      q: "Selon quelle méthode la participation aux excédents est-elle en règle générale redistribuée dans une assurance risque décès ?",
      choices: [
        "La réduction des primes, la part étant déduite de la prime de la période suivante",
        "L'accumulation sur un compte séparé",
        "L'augmentation de la somme d'assurance",
        "Un versement en espèces chaque année"
      ],
      answer: [0],
      explain: "C'est vrai à capital constant comme à capital décroissant. Logique : une assurance de risque pur n'a pas de part d'épargne sur laquelle accumuler, et augmenter la somme assurée ne correspondrait pas au besoin du client."
    }),
    q({
      id: 'v671', chap: 'c6', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Assurance risque décès, usages chez les privés',
      q: "À quoi une assurance risque décès sert-elle pour une personne privée ?",
      choices: [
        "Compléter les rentes du 1er et du 2e pilier en faveur de la famille",
        "Étendre la protection des indépendants, limités au premier pilier",
        "Couvrir les frais de garde en cas de décès d'un conjoint non actif",
        "Garantir le remboursement d'un prêt hypothécaire sans vendre le logement",
        "Remplacer l'assurance-maladie obligatoire"
      ],
      answer: [0, 1, 2, 3],
      explain: "Le décès d'un conjoint non actif a lui aussi des conséquences économiques, surtout avec des enfants en bas âge : le survivant doit payer pour les faire garder. C'est un besoin que les assurances sociales ignorent complètement."
    }),
    q({
      id: 'v672', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance incapacité de gain, paiement des rentes',
      q: "À quelle fréquence les rentes d'une assurance pour incapacité de gain sont-elles en principe versées ?",
      choices: ["Trimestriellement", "Mensuellement", "Annuellement", "Chaque semaine"],
      answer: [0],
      explain: "D'autres modalités peuvent être convenues. La durée maximale dépend du contrat, qui s'éteint en général à l'âge ordinaire de la retraite ; la rente cesse avant si l'assuré retrouve sa capacité de gain ou décède."
    }),
    q({
      id: 'v673', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance en cas de survie avec restitution',
      q: "Qu'est-ce qui distingue l'assurance en cas de survie avec restitution de l'épargne bancaire ?",
      choices: [
        "L'obligation de payer régulièrement les primes, une discipline qui garantit d'atteindre l'objectif",
        "Un rendement garanti supérieur à celui des banques",
        "L'absence totale de frais",
        "La possibilité de retirer son capital à tout moment"
      ],
      answer: [0],
      explain: "C'est son argument de vente décisif : la contrainte est la prestation. En cas de décès, les bénéficiaires reçoivent au moins les primes d'épargne versées, plus selon les CGA les excédents et les intérêts."
    }),
    q({
      id: 'v674', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance liée à un fonds, choix du placement',
      q: "L'assuré d'une assurance vie liée à un fonds peut-il changer de fonds en cours de contrat ?",
      choices: [
        "Oui, en règle générale",
        "Non, le choix initial est définitif",
        "Oui, mais une seule fois",
        "Seulement avec l'accord de la FINMA"
      ],
      answer: [0],
      explain: "L'assureur lui propose une sélection de fonds représentant différents risques, et l'investisseur joue un rôle actif dans le placement. Un fonds à haut risque promet un gain plus élevé, mais expose aussi à de lourdes pertes."
    }),
    q({
      id: 'v675', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Rentes de vieillesse, financement de la rente immédiate',
      q: "Comment une rente de vieillesse immédiate est-elle financée ?",
      choices: [
        "Par une prime unique versée à la conclusion, utilisée comme capital de couverture",
        "Par des primes annuelles pendant toute la durée du versement",
        "Par un prélèvement sur l'avoir de vieillesse LPP",
        "Par la réserve mathématique de l'assureur, sans apport de l'assuré"
      ],
      answer: [0],
      explain: "Elle est le plus souvent conclue par des personnes proches de la retraite légale qui disposent du capital — lequel peut provenir d'une assurance de capitaux dont l'échéance coïncide avec le début de la retraite."
    }),
    q({
      id: 'v676', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Rentes de vieillesse, rente différée',
      q: "À quoi sert le différé dans une rente viagère différée financée par primes annuelles ?",
      choices: [
        "À constituer le capital de couverture nécessaire avant le premier versement",
        "À permettre à l'assureur de vérifier l'état de santé de l'assuré",
        "À reporter l'imposition de la rente",
        "À laisser à l'assuré un droit de rétractation prolongé"
      ],
      answer: [0],
      explain: "Les primes annuelles sont affectées à la réserve mathématique, rémunérée au taux technique, et l'assuré participe aux excédents. Prime unique et primes annuelles peuvent d'ailleurs se combiner."
    }),
    q({
      id: 'v677', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Rentes de vieillesse, rente sur deux têtes',
      q: "Que peut-on prévoir dans une rente de vieillesse sur deux têtes ?",
      choices: [
        "Que la rente sera réduite au premier décès",
        "Que la rente sera doublée au premier décès",
        "Que la rente cessera au premier décès",
        "Que la rente sera partagée entre les héritiers"
      ],
      answer: [0],
      explain: "Par défaut, la rente est versée aussi longtemps qu'une des deux personnes assurées vit. La réduction au premier décès tient compte de la baisse des besoins du survivant, et permet une rente initiale plus élevée. Cette forme convient aux couples mariés ou en union libre."
    }),
    q({
      id: 'v678', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, prêt sur police',
      q: "Que reçoit l'assuré à l'échéance s'il a contracté un prêt sur police et ne l'a pas remboursé ?",
      choices: [
        "La somme d'assurance moins le montant du prêt",
        "La somme d'assurance entière, le prêt étant éteint",
        "Rien : le prêt annule la prestation",
        "La somme d'assurance moins le double du prêt"
      ],
      answer: [0],
      explain: "Le prêt est garanti par la police et l'assuré paie des intérêts en plus de ses primes. Il peut le rembourser, ou attendre l'échéance et ne recevoir que le capital restant."
    }),
    q({
      id: 'v679', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, sécurité du produit',
      q: "Quel argument le support avance-t-il pour justifier la confiance dans les assureurs vie suisses ?",
      choices: [
        "La Suisse n'a connu jusqu'ici aucun cas de faillite d'un assureur vie",
        "Les assureurs vie sont garantis par la Confédération",
        "Un fonds de garantie couvre les assurés en cas de faillite",
        "Les capitaux sont placés exclusivement en obligations d'État"
      ],
      answer: [0],
      explain: "La loi leur impose des règles particulièrement strictes. S'y ajoute la sécurité des placements : le taux technique est garanti pour toute la durée du contrat, de sorte que le client ne subit pas les fluctuations du marché — mais les excédents, eux, ne sont pas garantis."
    })
  );
})();
