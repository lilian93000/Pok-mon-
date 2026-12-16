/* =============================================================
   AFA – Module 5, Vie et prévoyance
   Leçon « Réseau d'assurances en bref »

   Assurances sociales et assurances privées, le système des trois
   piliers en détail, la LAMal et les indemnités journalières, le
   chômage, les APG et la maternité, puis la gamme des assureurs
   privés : assurance vie individuelle et collective, assurance
   accidents dans et hors cadre LAA.
   ============================================================= */
(function () {
  const M = (window.AFA_MODULES || []).find(x => x.id === 'm5');
  if (!M) return;
  const q = (o) => Object.assign({ lvl: 'off' }, o);
  const VF = ['Vrai', 'Faux'];

  M.questions.push(

    /* ═════════ Sociales contre privées ═════════ */
    q({
      id: 'v130', chap: 'c1', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, réseau, sociale ou privée',
      q: "Chacune de ces caractéristiques décrit-elle une assurance sociale ou une assurance privée complémentaire ?",
      cols: ['Assurance sociale', 'Assurance privée'],
      rows: [
        "L'affiliation naît de la loi, non d'un contrat",
        "Les prestations sont définies par les CGA et la police",
        "L'assureur est libre de décider avec qui il conclut",
        "Personne ne peut être exclu, même après un cas grave"
      ],
      answer: [0, 1, 1, 0],
      explain: "Tout se joue sur l'origine du lien. Dans le social, la loi impose l'affiliation et garantit l'admission ; dans le privé, c'est un contrat, et l'assureur reste libre de refuser. C'est l'orientation sociale, fondée sur la solidarité, qui fait la différence."
    }),
    q({
      id: 'v131', chap: 'c1', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, réseau, loi applicable',
      q: "La LCA s'applique-t-elle aux assurances sociales ?",
      choices: [
        "Non : chaque assurance sociale est régie par sa propre loi spéciale",
        "Oui, comme à toute assurance pratiquée en Suisse",
        "Oui, mais seulement pour la partie facultative",
        "Elle s'applique à titre supplétif, en l'absence de loi spéciale"
      ],
      answer: [0],
      explain: "LAVS, LAI, LPC, LPP, LAA, LAMal, LACI, LAPG : chaque régime a sa loi, qui fixe elle-même les prestations et les rend obligatoires. La LCA ne gouverne que l'assurance privée — y compris le troisième pilier, qui n'a pas de loi spéciale."
    }),
    q({
      id: 'v132', chap: 'c1', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Vie, réseau, tarification privée',
      q: "Sur quels facteurs un assureur privé calcule-t-il sa prime ?",
      choices: ["L'âge", "Le sexe", "La profession", "L'état de santé", "Le revenu imposable du preneur"],
      answer: [0, 1, 2, 3],
      explain: "La prime suit le risque, et rien d'autre. Dans le social, la cotisation suit le salaire sans égard à l'état de santé — c'est la solidarité. Dans le privé, c'est l'inverse : le risque fait le prix, et un mauvais risque peut même être refusé."
    }),
    q({
      id: 'v133', chap: 'c1', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, réseau, limites des assurances sociales',
      q: "Les limites de la protection sociale : vrai ou faux ?",
      cols: VF,
      rows: [
        "Les assurances sociales garantissent une protection de base.",
        "Elles promettent de rétablir le patrimoine dans son état d'avant le sinistre.",
        "Tous les risques ne sont pas couverts avec le même degré d'intensité.",
        "Certaines catégories de personnes restent insuffisamment protégées."
      ],
      answer: [0, 1, 0, 0],
      explain: "Deux restrictions découlent du principe même : la protection est une base, non une remise en état, et son intensité varie d'un risque à l'autre. D'où les trous que l'assurance privée vient combler — c'est tout le sens du mot « complémentaire »."
    }),
    q({
      id: 'v134', chap: 'c1', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, réseau, lacune de l\'assurance maladie sociale',
      q: "Quelle lacune l'assurance maladie sociale laisse-t-elle à tous ceux qui tirent un revenu d'une activité lucrative ?",
      choices: [
        "Elle ne couvre pas obligatoirement les pertes de gain",
        "Elle ne rembourse pas les médicaments",
        "Elle exclut les maladies psychiques",
        "Elle ne couvre pas les accidents"
      ],
      answer: [0],
      explain: "La LAMal paie les soins, pas le salaire perdu. Un indépendant malade voit ses factures prises en charge et son revenu s'arrêter net. C'est précisément ce vide que comblent les assurances d'indemnités journalières en cas de maladie."
    }),
    q({
      id: 'v135', chap: 'c1', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Un graphiste indépendant de 45 ans s'interroge sur sa retraite. Il cotise à l'AVS depuis toujours.",
      theme: 'Vie, réseau, lacune des indépendants',
      q: "Sur quoi peut-il compter à la retraite s'il ne fait rien de plus ?",
      choices: [
        "Sur la seule couverture des besoins vitaux du premier pilier",
        "Sur l'AVS et la prévoyance professionnelle, obligatoire pour tous les actifs",
        "Sur l'AVS, la PP et les prestations complémentaires",
        "Sur rien : l'AVS ne couvre pas les indépendants"
      ],
      answer: [0],
      explain: "L'AVS est obligatoire pour toute la population, la prévoyance professionnelle ne l'est que pour les salariés. L'indépendant passe donc entre les mailles du filet : il garde les besoins vitaux et perd le maintien du niveau de vie. Il peut adhérer à la PP à titre facultatif, ou se rabattre sur le troisième pilier."
    }),
    q({
      id: 'v136', chap: 'c1', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Vie, réseau, but des complémentaires',
      q: "Pourquoi conclut-on une assurance de personnes complémentaire ?",
      choices: [
        "Pour étendre la protection de base des assurances sociales sur un ou plusieurs risques",
        "Pour combler les lacunes qui découlent de la situation personnelle de l'assuré",
        "Parce que la loi l'impose aux salariés",
        "Pour remplacer entièrement les assurances sociales"
      ],
      answer: [0, 1],
      explain: "Étendre ou combler : deux motifs, jamais remplacer. La complémentaire se greffe sur le socle social, elle ne s'y substitue pas — et elle reste facultative des deux côtés, l'assureur n'étant pas tenu d'offrir une couverture donnée."
    }),

    /* ═════════ Les trois piliers en détail ═════════ */
    q({
      id: 'v137', chap: 'c1', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, trois piliers, bases légales',
      q: "Quelle loi régit chacun de ces régimes ?",
      cols: ['LAVS, LAI et LPC', 'LPP', 'LAA', 'LCA'],
      rows: [
        "Le premier pilier",
        "La prévoyance professionnelle",
        "L'assurance-accidents obligatoire",
        "Le troisième pilier"
      ],
      answer: [0, 1, 2, 3],
      explain: "Le troisième pilier est le seul sans loi spéciale : il relève de la LCA comme toute assurance privée, les CGA et la police en réglant les détails. C'est ce qui explique sa souplesse — et l'importance d'y lire le contrat."
    }),
    q({
      id: 'v138', chap: 'c1', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, trois piliers, rôle de la LPGA',
      q: "À quoi sert la loi fédérale sur la partie générale du droit des assurances sociales ?",
      choices: [
        "Elle définit les notions communes et pose les règles de coordination entre régimes",
        "Elle remplace les lois spéciales de chaque assurance sociale",
        "Elle fixe le montant des rentes AVS et AI",
        "Elle régit les assurances complémentaires privées"
      ],
      answer: [0],
      explain: "La LPGA est la grammaire commune des assurances sociales : elle définit l'invalidité, l'incapacité de gain, le gain assuré, et surtout elle évite les doublons de couverture. Sans elle, chaque loi aurait son propre vocabulaire et les prestations se cumuleraient sans limite."
    }),
    q({
      id: 'v139', chap: 'c1', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, trois piliers, monopole de l\'État',
      q: "L'État détient-il le monopole de chacun de ces régimes ?",
      cols: ['Monopole de l\'État', 'Pas de monopole'],
      rows: [
        "Le premier pilier : AVS, AI et prestations complémentaires",
        "La prévoyance professionnelle",
        "L'assurance-maladie",
        "L'assurance-chômage"
      ],
      answer: [0, 1, 1, 0],
      explain: "Deux monopoles seulement : le premier pilier et le chômage, auxquels s'ajoutent les allocations pour perte de gain. La prévoyance professionnelle et l'assurance-maladie sont ouvertes au marché — caisses de pension, fondations collectives, caisses maladie et assureurs privés s'y font concurrence, sous surveillance."
    }),
    q({
      id: 'v140', chap: 'c1', type: 'single', pts: 1, cx: 'Simple',
      theme: 'Vie, trois piliers, autorité du 1er pilier',
      q: "Quelle est la plus haute autorité compétente pour le premier pilier ?",
      choices: [
        "L'Office fédéral des assurances sociales",
        "La FINMA",
        "Le Secrétariat d'État à l'économie",
        "L'Office fédéral de la santé publique"
      ],
      answer: [0],
      explain: "L'OFAS chapeaute le premier pilier, les caisses de compensation des cantons, des régies d'État et de la Confédération lui étant subordonnées. La FINMA surveille les assureurs privés, le Seco le chômage, l'OFSP l'assurance-maladie sociale."
    }),

    /* ═════════ 2e pilier : organisation ═════════ */
    q({
      id: 'v401', chap: 'c4', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, PP, personnes assurées',
      q: "La prévoyance professionnelle : vrai ou faux ?",
      cols: VF,
      rows: [
        "Elle est rattachée à l'exercice d'une profession.",
        "Le régime est obligatoire pour presque tous les travailleurs dépendants.",
        "Les travailleurs indépendants peuvent y adhérer à titre facultatif.",
        "L'employeur est tenu d'affilier ses employés et de prélever les cotisations."
      ],
      answer: [0, 0, 0, 0],
      explain: "Les quatre sont exactes. L'absence de monopole étatique ne signifie pas l'absence d'obligation : l'employeur doit affilier, mais il choisit à qui. C'est la différence entre un marché réglementé et un monopole."
    }),
    q({
      id: 'v402', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, PP, organisation',
      q: "Comment un employeur organise-t-il la prévoyance professionnelle de son personnel ?",
      choices: [
        "En créant sa propre institution de prévoyance ou en s'affiliant à une institution reconnue",
        "En versant les cotisations directement à la caisse de compensation AVS",
        "En concluant une assurance-vie individuelle pour chaque employé",
        "En s'adressant obligatoirement à la Suva"
      ],
      answer: [0],
      explain: "Deux voies : sa propre caisse de pension, ou l'affiliation à une institution reconnue gérée par une association, un assureur privé ou une banque. Les petites entreprises choisissent presque toujours la seconde, par la fondation collective d'un assureur."
    }),
    q({
      id: 'v403', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, PP, forme juridique',
      q: "Quelle forme juridique les caisses de pension revêtent-elles généralement ?",
      choices: ["La fondation", "La société anonyme", "L'association", "La société coopérative"],
      answer: [0],
      explain: "La fondation sépare le patrimoine de prévoyance de celui de l'entreprise : même si l'employeur fait faillite, les avoirs des assurés restent hors de portée des créanciers. C'est la raison d'être de cette forme, et non une simple convention."
    }),
    q({
      id: 'v404', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, PP, surobligatoire',
      q: "Qu'appelle-t-on prévoyance professionnelle surobligatoire ?",
      choices: [
        "La part de la protection qui va au-delà du minimum exigé par la loi",
        "La prévoyance des travailleurs dont le salaire dépasse le seuil d'entrée",
        "La cotisation supplémentaire due par les assurés de plus de 55 ans",
        "La prévoyance des indépendants affiliés volontairement"
      ],
      answer: [0],
      explain: "L'employeur peut accorder davantage que le minimum légal : salaire assuré au-delà du plafond, prestations de risque plus généreuses, taux de conversion plus favorable. C'est dans ce domaine que les assurances vie collectives jouent leur plus grand rôle."
    }),
    q({
      id: 'v405', chap: 'c4', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, PP, fondation collective',
      q: "Qu'est-ce qu'une fondation collective ?",
      choices: [
        "Une institution de prévoyance par laquelle un assureur exécute la prévoyance de plusieurs entreprises",
        "Une caisse de pension créée en commun par les salariés d'une branche",
        "Un fonds réunissant les avoirs de libre passage non réclamés",
        "Une fondation chargée de verser les prestations complémentaires"
      ],
      answer: [0],
      explain: "Elle mutualise l'administration entre plusieurs employeurs, chacun gardant son plan de prévoyance. C'est la solution des PME, qui n'ont ni la taille ni les moyens d'entretenir leur propre caisse de pension."
    }),

    /* ═════════ Accidents : facultatif et hors LAA ═════════ */
    q({
      id: 'v507', chap: 'c5', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Vie, LAA, assurance facultative',
      q: "Qui peut s'affilier à titre facultatif à l'assurance-accidents selon la LAA ?",
      choices: [
        "Les employeurs qui occupent des travailleurs assurés obligatoirement",
        "Les indépendants",
        "Les membres de la famille d'un entrepreneur qui collaborent sans être assurés obligatoirement",
        "Les retraités sans activité lucrative",
        "Les étudiants"
      ],
      answer: [0, 1, 2],
      explain: "Trois catégories, toutes liées à l'entreprise : le patron, l'indépendant, et le proche qui donne un coup de main sans salaire. Les personnes sans activité lucrative en sont exclues — pour elles, c'est l'assurance-maladie obligatoire qui couvre les suites d'accident."
    }),
    q({
      id: 'v508', chap: 'c5', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, LAA, étendue de l\'assurance facultative',
      q: "Que garantit l'assurance-accidents facultative selon la LAA ?",
      choices: [
        "Les mêmes prestations que l'assurance obligatoire",
        "La moitié des prestations de l'assurance obligatoire",
        "Uniquement les frais de traitement, à l'exclusion des rentes",
        "Des prestations librement convenues avec l'assureur"
      ],
      answer: [0],
      explain: "Facultative quant à l'affiliation, mais identique quant au contenu : un indépendant qui s'assure selon la LAA obtient exactement ce qu'aurait un salarié. Il peut ensuite l'étendre par des complémentaires, comme n'importe quel employeur pour son personnel."
    }),
    q({
      id: 'v509', chap: 'c5', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, accidents, dans ou hors cadre LAA',
      q: "Ces couvertures relèvent-elles de la LAA ou se concluent-elles hors de ce cadre ?",
      cols: ['Cadre LAA', 'Hors LAA'],
      rows: [
        "L'assurance-accidents obligatoire des salariés",
        "L'assurance-accidents facultative de l'indépendant",
        "L'assurance-accidents des visiteurs d'une entreprise",
        "L'assurance-accidents des occupants d'un véhicule"
      ],
      answer: [0, 0, 1, 1],
      explain: "Visiteurs et occupants sortent du cadre : ce sont des produits d'assurance privée, régis par la LCA. L'assurance visiteurs protège clients et visiteurs dans les locaux, plus largement que la RC d'entreprise ; l'assurance occupants couvre ceux qui prennent place dans la voiture."
    }),
    q({
      id: 'v510', chap: 'c5', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Un salarié couvert contre les accidents par son employeur constate que sa police d'assurance-maladie inclut aussi le risque accident.",
      theme: 'Vie, accidents, double couverture',
      q: "Que peut-il faire ?",
      choices: [
        "Demander à son assureur-maladie de rayer la couverture accident de sa police",
        "Rien : la double couverture est imposée par la loi",
        "Résilier son assurance-maladie obligatoire",
        "Demander le remboursement rétroactif de dix ans de primes"
      ],
      answer: [0],
      explain: "La plupart des travailleurs sont assurés deux fois contre l'accident : par la LAA au titre du deuxième pilier, et par la LAMal qui couvre toute la population. Faire rayer la couverture de la police maladie évite de payer deux fois — un réflexe de conseil élémentaire, et souvent oublié."
    }),
    q({
      id: 'v511', chap: 'c5', type: 'single', pts: 1, cx: 'Simple',
      theme: 'Vie, LAA, qui pratique l\'assurance',
      q: "Qui pratique l'assurance-accidents obligatoire en Suisse ?",
      choices: [
        "La Suva pour certaines branches, des assureurs privés pour les autres",
        "La Suva seule, en situation de monopole",
        "Les caisses de compensation AVS",
        "Les caisses maladie exclusivement"
      ],
      answer: [0],
      explain: "La Suva couvre obligatoirement les branches à risque élevé — construction, industrie, transports — le reste revenant aux assureurs privés. Leurs produits doivent dans tous les cas garantir les prestations de la LAA : la concurrence porte sur le service et la prime, pas sur la couverture légale."
    }),

    /* ═════════ Chômage et prestations transitoires ═════════ */
    q({
      id: 'v305', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, AC, organisation',
      q: "Qui applique l'assurance-chômage et qui en assure la haute surveillance ?",
      choices: [
        "Les caisses de chômage cantonales et les offices régionaux de placement, sous la haute surveillance du Seco",
        "Les caisses de compensation AVS, sous la surveillance de l'OFAS",
        "Les assureurs privés, sous la surveillance de la FINMA",
        "Les communes, sous la surveillance des cantons"
      ],
      answer: [0],
      explain: "L'État exerce le monopole du chômage : caisses cantonales pour le versement, offices régionaux de placement pour l'accompagnement, Secrétariat d'État à l'économie pour la haute surveillance. Aucun assureur privé n'y a accès."
    }),
    q({
      id: 'v306', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, AC, prestations transitoires',
      q: "Que prévoit la loi sur les prestations transitoires pour les chômeurs âgés ?",
      choices: [
        "Les personnes exclues de l'assurance-chômage dès 60 ans peuvent demander des prestations jusqu'à la retraite",
        "Les chômeurs de plus de 50 ans touchent des indemnités majorées",
        "Les chômeurs âgés peuvent prendre une retraite anticipée sans réduction",
        "Les employeurs qui engagent un chômeur de plus de 60 ans sont exonérés de cotisations"
      ],
      answer: [0],
      explain: "En vigueur depuis le 1er juillet 2021, la LPtra évite que l'arrivée en fin de droit à 60 ans ne conduise à l'aide sociale. Elle assure l'existence jusqu'à l'âge de référence — un filet tendu entre deux régimes."
    }),

    /* ═════════ APG, maternité et droit au salaire ═════════ */
    q({
      id: 'v307', chap: 'c3', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Vie, APG, conditions du congé de paternité',
      q: "À quelles conditions le père légal a-t-il droit au congé de paternité indemnisé ?",
      choices: [
        "Avoir été assuré obligatoirement au sens de la LAVS pendant les neuf mois précédant la naissance",
        "Avoir exercé une activité lucrative durant au moins cinq mois au cours de cette période",
        "Exercer une activité lucrative au moment de la naissance",
        "Être marié à la mère de l'enfant",
        "Prendre le congé d'un seul tenant"
      ],
      answer: [0, 1, 2],
      explain: "Neuf mois d'assurance, cinq mois d'activité, et une activité au jour de la naissance. Ni le mariage ni la prise en bloc ne sont exigés : le congé de deux semaines se prend librement dans les six mois qui suivent, par jours ou par semaines."
    }),
    q({
      id: 'v308', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, maternité, interdiction de travailler',
      q: "Le travail d'une salariée après l'accouchement : vrai ou faux ?",
      cols: VF,
      rows: [
        "L'interdiction de travailler est absolue pendant les huit premières semaines.",
        "Elle peut y renoncer si elle le souhaite.",
        "Pendant les huit semaines suivantes, elle peut travailler si elle y consent.",
        "Ces règles valent aussi pour les femmes exerçant une profession indépendante."
      ],
      answer: [0, 1, 0, 1],
      explain: "Huit semaines d'interdiction absolue, puis huit semaines où son consentement décide : elle doit le vouloir et ne pas y être contrainte. Ces règles relèvent du droit du travail et ne protègent donc que les salariées, non les indépendantes ni les femmes entrepreneurs."
    }),
    q({
      id: 'v309', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, droit au salaire, durée minimale',
      q: "Pendant combien de temps l'employeur doit-il verser le salaire la première année de service, à défaut de convention plus favorable ?",
      choices: [
        "Trois semaines",
        "Une semaine",
        "Trois mois",
        "Il n'y a aucune obligation la première année"
      ],
      answer: [0],
      explain: "Trois semaines la première année, puis une durée qui croît avec l'ancienneté. La même règle couvre la maladie, l'accident, le service obligatoire et la maternité — et comme toutes les absences d'une année s'additionnent, le compteur s'épuise vite."
    }),
    q({
      id: 'v310', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Un employeur continue de verser l'intégralité du salaire à un collaborateur pendant son service militaire. L'allocation pour perte de gain est inférieure à ce salaire.",
      theme: 'Vie, APG, versement à l\'employeur',
      q: "À qui l'allocation revient-elle ?",
      choices: [
        "À l'employeur, pour autant qu'elle ne dépasse pas le salaire versé",
        "Au collaborateur, qui la cumule avec son salaire",
        "À la caisse de compensation, qui la conserve",
        "Elle est partagée par moitié entre les deux"
      ],
      answer: [0],
      explain: "L'employeur a déjà supporté la perte de gain en payant le salaire : lui laisser l'allocation rétablit l'équilibre. La verser en plus au collaborateur produirait un enrichissement illégitime — il toucherait deux fois pour une seule absence."
    }),
    q({
      id: 'v311', chap: 'c3', type: 'single', pts: 1, cx: 'Simple',
      theme: 'Vie, maternité, régime applicable',
      q: "Quelle loi régit l'allocation de maternité ?",
      choices: [
        "La loi sur les allocations pour perte de gain, dont elle est une extension",
        "La loi sur l'assurance-maladie",
        "Le code des obligations",
        "La loi sur l'assurance-chômage"
      ],
      answer: [0],
      explain: "Dernière née des assurances sociales, entrée en vigueur le 1er juillet 2005, l'assurance maternité a été greffée sur la LAPG plutôt que de recevoir sa propre loi. C'est pourquoi maternité, paternité, prise en charge et adoption relèvent aujourd'hui du même régime que le service militaire."
    }),

    /* ═════════ Indemnités journalières maladie ═════════ */
    q({
      id: 'v312', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, indemnités journalières, LAMal ou LCA',
      q: "L'assurance d'indemnités journalières en cas de maladie : vrai ou faux ?",
      cols: VF,
      rows: [
        "Celle selon la LAMal est une assurance sociale, mais l'affiliation y est facultative.",
        "L'assureur ne peut pas y refuser un mauvais risque.",
        "Celle selon la LCA permet de refuser un candidat malade.",
        "Elle sert à couvrir les frais de traitement."
      ],
      answer: [0, 0, 0, 1],
      explain: "Elle couvre la perte de gain, non les soins — c'est l'assurance obligatoire des soins qui paie les traitements. Et c'est la seule assurance sociale dont l'affiliation soit libre : la preuve en est que l'assureur ne peut pas y écarter un mauvais risque, contrairement à la variante LCA."
    }),
    q({
      id: 'v313', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, indemnités journalières, assurance collective',
      q: "Que garantissent les assurances collectives d'indemnités journalières maladie les plus répandues ?",
      choices: [
        "Un pourcentage du salaire, souvent 80 %, pendant 720 ou 730 jours",
        "Le salaire entier pendant toute la durée de la maladie",
        "Un capital unique versé au terme de la maladie",
        "Le remboursement des frais médicaux au-delà de la franchise"
      ],
      answer: [0],
      explain: "Quatre-vingts pour cent sur environ deux ans : la durée est calculée pour couvrir le délai d'attente de l'AI, qui exige une incapacité d'un an avant d'ouvrir le droit à la rente. L'employeur la conclut le plus souvent de son plein gré, parfois parce qu'une convention collective l'y oblige."
    }),

    /* ═════════ Assurance vie individuelle ═════════ */
    q({
      id: 'v601', chap: 'c6', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, assurance vie, formes',
      q: "À quelle catégorie chacune de ces assurances vie appartient-elle ?",
      cols: ['Assurance de risque', 'Assurance de capitaux', 'Rente viagère'],
      rows: [
        "L'assurance risque décès",
        "L'assurance mixte",
        "L'assurance individuelle pour incapacité de gain",
        "L'assurance de rente de vieillesse"
      ],
      answer: [0, 1, 0, 2],
      explain: "Le critère est la présence d'une part d'épargne. Les assurances de risque n'en ont aucune : elles paient si l'événement survient, rien sinon. Les assurances de capitaux en comportent une, la mixte étant la plus répandue. Les rentes viagères, elles, transforment un capital en revenu à vie."
    }),
    q({
      id: 'v602', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, assurance vie, risque décès',
      q: "Que reçoit l'assuré d'une assurance risque décès encore en vie à l'échéance du contrat ?",
      choices: ["Rien", "Le capital assuré", "Les primes versées, sans intérêts", "La moitié du capital assuré"],
      answer: [0],
      explain: "Rien, et c'est la définition même d'une assurance de risque : la prime achète une protection, pas une épargne. En contrepartie, elle est bien plus faible que celle d'une mixte à capital égal — toute la prime sert à couvrir le risque."
    }),
    q({
      id: 'v603', chap: 'c6', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Vie, assurance vie, assurance mixte',
      q: "L'assurance mixte : vrai ou faux ?",
      cols: VF,
      rows: [
        "Elle associe une part de risque et une part d'épargne.",
        "En cas de décès avant l'échéance, les bénéficiaires reçoivent le capital assuré.",
        "Si le preneur est en vie à l'échéance, il reçoit le capital accumulé.",
        "Elle ne garantit aucun taux d'intérêt minimal."
      ],
      answer: [0, 0, 0, 1],
      explain: "Forme de prévoyance la plus répandue, elle répond à deux besoins d'un coup : protéger les proches d'un décès prématuré et se constituer un capital pour ses vieux jours. L'assureur garantit un taux d'intérêt minimal et verse des excédents s'il en dégage."
    }),
    q({
      id: 'v604', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, assurance vie, rente viagère',
      q: "Que prévoit généralement une assurance de rente viagère si l'assuré décède avant le début du versement ?",
      choices: [
        "La restitution du capital déjà versé",
        "Rien : les primes restent acquises à l'assureur",
        "Le versement de la rente à ses héritiers jusqu'au terme prévu",
        "Le doublement du capital au profit des survivants"
      ],
      answer: [0],
      explain: "La clause de restitution rend la rente viagère acceptable : sans elle, mourir la veille du premier versement ferait tout perdre. L'assuré achète une rente à vie, financée par une prime unique ou par des primes périodiques entièrement payées avant le début des versements."
    }),
    q({
      id: 'v605', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, assurance vie, incapacité de gain',
      q: "À partir de quand les rentes d'une assurance individuelle pour incapacité de gain sont-elles exigibles ?",
      choices: [
        "Au terme d'un délai d'attente convenu",
        "Dès le premier jour de l'incapacité",
        "Dès la reconnaissance de l'invalidité par l'AI",
        "Au terme du contrat seulement"
      ],
      answer: [0],
      explain: "Le délai d'attente articule cette rente avec ce qui la précède — salaire payé par l'employeur, puis indemnités journalières. Le versement dure aussi longtemps que l'incapacité de gain, mais jamais au-delà de l'expiration du contrat."
    }),
    q({
      id: 'v606', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, assurance vie, forme spéciale',
      q: "Qu'est-ce qui caractérise une assurance vie liée à un fonds ?",
      choices: [
        "La part d'épargne est placée dans un fonds de placement",
        "Le capital décès varie selon l'état de santé de l'assuré",
        "Les primes sont versées à une institution de prévoyance",
        "Elle ne couvre que le risque de décès"
      ],
      answer: [0],
      explain: "Le rendement — et le risque — passent à l'assuré : c'est le fonds qui porte la part d'épargne, non plus l'assureur. En échange de cette prise de risque, on espère davantage que le taux garanti d'une mixte classique. C'est la plus courante des formes dites spéciales."
    }),
    q({
      id: 'v607', chap: 'c6', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Vie, assurance vie, pilier de rattachement',
      q: "Dans le cadre de quel pilier l'assurance vie individuelle se conclut-elle surtout ?",
      choices: ["Le troisième pilier", "Le premier pilier", "Le deuxième pilier", "Aucun : elle est indépendante des piliers"],
      answer: [0],
      explain: "Elle est le principal instrument du troisième pilier : elle protège contre la vieillesse, le décès et l'invalidité, et constitue en même temps un capital pouvant garantir des engagements financiers — un crédit hypothécaire, par exemple."
    })
  );
})();
