/* =============================================================
   AFA – Module 5, Vie et prévoyance
   Questions, quatrième série — chapitres c1 et c3

   Le chapitre 3 était le moins testé de tout le module : 19 sections
   de cours pour 27 questions. Cette série le porte au niveau des
   autres et complète le chapitre d'introduction sur la gamme des
   produits privés et les indemnités journalières maladie.
   Montants valables dès le 1er janvier 2027.
   ============================================================= */
(function () {
  const M = (window.AFA_MODULES || []).find(x => x.id === 'm5');
  if (!M) return;
  const q = (o) => Object.assign({ lvl: 'off' }, o);
  const VF = ['Vrai', 'Faux'];

  M.questions.push(

    /* ═════════════════ c1 — assurance privée et IJ maladie ═════════════════ */
    q({
      id: 'v160', chap: 'c1', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance sociale et privée, origine du lien',
      q: "À quel régime chacune de ces caractéristiques appartient-elle ?",
      cols: ['Assurance sociale', 'Assurance privée'],
      rows: [
        "L'affiliation est imposée par la loi",
        "L'admission est garantie : personne ne peut être exclu",
        "La prime suit le risque — âge, sexe, profession, état de santé",
        "Les prestations sont fixées par les CGA et la police"
      ],
      answer: [0, 0, 1, 1],
      explain: "Toute la colonne de gauche découle de l'orientation sociale, fondée sur la solidarité : la cotisation suit le salaire et non le risque. Le 3e pilier n'a pas de loi spéciale, il relève de la LCA comme n'importe quelle assurance privée."
    }),
    q({
      id: 'v161', chap: 'c1', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie individuelle, les quatre familles',
      q: "Quelles familles de produits l'assurance vie individuelle comprend-elle ?",
      choices: [
        "Les assurances de risque — décès et incapacité de gain",
        "Les assurances de capitaux, avec part d'épargne",
        "Les assurances de rentes viagères",
        "Les formes spéciales, comme l'assurance vie liée à un fonds",
        "Les assurances collectives des fondations de prévoyance"
      ],
      answer: [0, 1, 2, 3],
      explain: "L'assurance vie collective est un produit distinct : elle est conclue par les entreprises ou leurs institutions de prévoyance pour garantir le 2e pilier, et c'est le domaine de la fondation collective. L'individuelle se conclut surtout dans le cadre du 3e pilier."
    }),
    q({
      id: 'v162', chap: 'c1', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance accidents, double couverture',
      q: "Pourquoi conseille-t-on à un salarié de faire rayer la couverture accident de sa police d'assurance-maladie ?",
      choices: [
        "Parce qu'il est déjà assuré contre l'accident par la LAA et paierait deux fois",
        "Parce que la LAMal ne couvre pas correctement les accidents",
        "Parce que la LAA l'exige expressément",
        "Parce que la prime accident de la LAMal n'est pas déductible fiscalement"
      ],
      answer: [0],
      explain: "La plupart des salariés sont assurés deux fois contre l'accident. Attention toutefois au travailleur de moins de huit heures par semaine : lui n'est pas couvert contre les accidents non professionnels et doit garder la couverture de sa caisse-maladie."
    }),
    q({
      id: 'v163', chap: 'c1', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Indemnités journalières maladie, durée usuelle',
      q: "Pourquoi les assurances collectives d'indemnités journalières maladie garantissent-elles le plus souvent 720 ou 730 jours ?",
      choices: [
        "Pour couvrir le délai d'attente de l'AI, qui exige une incapacité d'un an avant d'ouvrir le droit à la rente",
        "Parce que la LAMal fixe cette durée maximale",
        "Parce que l'employeur doit le salaire pendant deux ans",
        "Pour correspondre au délai-cadre de l'assurance chômage"
      ],
      answer: [0],
      explain: "Environ deux ans de couverture donnent de la marge au-delà de l'année d'attente de l'AI et du temps d'instruction du dossier. L'obligation légale de l'employeur, elle, n'est que de trois semaines la première année de service."
    }),
    q({
      id: 'v164', chap: 'c1', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Indemnités journalières maladie, LAMal ou LCA',
      q: "L'assurance individuelle d'indemnités journalières maladie : vrai ou faux ?",
      cols: VF,
      rows: [
        "Conclue selon la LAMal, l'assureur ne peut pas refuser un mauvais risque.",
        "C'est la seule assurance sociale dont l'affiliation soit facultative.",
        "Conclue selon la LCA, l'assureur privé peut sélectionner les risques.",
        "Elle est obligatoire pour tout travailleur non affilié à une collective."
      ],
      answer: [0, 0, 0, 1],
      explain: "Rien n'oblige à la conclure — c'est justement la lacune centrale du système : l'assurance-maladie sociale paie les soins, pas le salaire perdu. L'assuré choisit entre une caisse-maladie, qui doit l'accepter, et un assureur privé, qui peut le refuser."
    }),

    /* ═════════════════ c3 — assurance chômage ═════════════════ */
    q({
      id: 'v340', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, début de l\'obligation de cotiser',
      q: "Quand l'obligation de cotiser à l'assurance chômage prend-elle naissance ?",
      choices: [
        "Avec le début de l'activité lucrative, mais au plus tôt le 1er janvier qui suit le 17e anniversaire",
        "Au premier jour de l'activité lucrative, sans condition d'âge",
        "Le 1er janvier qui suit le 20e anniversaire",
        "À la fin de la scolarité obligatoire"
      ],
      answer: [0],
      explain: "C'est exactement la règle de l'AVS. Elle prend fin à la cessation des rapports de travail, au premier versement de la rente AVS anticipée ou au plus tard à l'âge ordinaire de la retraite : qui travaille au-delà n'a plus droit aux prestations et se trouve libéré de cotiser."
    }),
    q({
      id: 'v341', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, salaire excédentaire',
      q: "Que peut faire le Conseil fédéral du salaire qui dépasse le gain maximal assuré, en temps de crise ?",
      choices: [
        "Le soumettre à cotisations, pour aider les caisses à faire face aux pics de chômage",
        "Le soumettre à un impôt spécial",
        "Rien : la loi ne le permet pas",
        "L'intégrer définitivement dans le gain assuré"
      ],
      answer: [0],
      explain: "C'est l'une des soupapes du financement de l'AC, avec les prêts de la Confédération et des cantons et la possibilité de relever le taux. En temps normal, les parts de salaire supérieures à 148 200 fr. échappent aux cotisations."
    }),
    q({
      id: 'v342', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, quatre situations et cinq prestations',
      q: "Pourquoi l'assurance chômage couvre-t-elle quatre situations mais sert-elle cinq prestations ?",
      choices: [
        "Parce que le chômage proprement dit en compte deux : les indemnités et les mesures relatives au marché du travail",
        "Parce que l'insolvabilité donne droit à deux indemnités distinctes",
        "Parce que les intempéries sont comptées deux fois, pour l'employeur et pour le travailleur",
        "Parce que la cinquième prestation est versée par la Confédération"
      ],
      answer: [0],
      explain: "Les trois autres situations — insolvabilité, réduction de l'horaire, intempéries — ont chacune une seule indemnité. L'assurance garantit à la fois un revenu de substitution temporaire et la possibilité de recourir à des mesures pour faciliter le retour à l'emploi."
    }),
    q({
      id: 'v343', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, perte de travail minimale',
      q: "Quelle perte de travail minimale ouvre le droit aux indemnités de chômage ?",
      choices: [
        "Au moins deux jours, avec répercussion sur le salaire",
        "Au moins cinq jours, avec répercussion sur le salaire",
        "Un demi-jour suffit",
        "Au moins un mois complet"
      ],
      answer: [0],
      explain: "C'est la deuxième des sept conditions vérifiées par les autorités. La répercussion sur le salaire est aussi importante que la durée : une absence compensée ne constitue pas une perte de travail au sens de la loi."
    }),
    q({
      id: 'v344', chap: 'c3', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AC, les sept conditions du droit',
      q: "Quelles conditions figurent parmi les sept vérifiées avant l'octroi des indemnités de chômage ?",
      choices: [
        "Être inscrit à l'office régional de placement en qualité de demandeur d'emploi",
        "Être domicilié en Suisse",
        "Collaborer avec les conseillers de l'ORP, y compris en suivant des cours",
        "Être apte au placement, c'est-à-dire pouvoir et vouloir travailler",
        "Avoir épuisé ses indemnités de vacances"
      ],
      answer: [0, 1, 2, 3],
      explain: "Les sept conditions sont cumulatives : chômage total ou partiel, perte d'emploi d'au moins deux jours, domicile, âge, période de cotisations, aptitude au placement et collaboration avec l'ORP. Aucune ne porte sur la fortune ou les vacances."
    }),
    q({
      id: 'v345', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, prolongation du délai-cadre de cotisation',
      q: "Sur combien d'années la période de douze mois de cotisations peut-elle être recherchée pour une personne ayant des enfants à charge de moins de 10 ans ?",
      choices: ["Quatre ans", "Trois ans", "Deux ans, comme pour tout le monde", "Cinq ans"],
      answer: [0],
      explain: "Le délai-cadre de cotisation est doublé, passant de deux à quatre ans. C'est l'une des deux exceptions à la période de cotisation, l'autre étant la suspension pure et simple de cette exigence."
    }),
    q({
      id: 'v346', chap: 'c3', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AC, suspension de la période de cotisation',
      q: "Pour quels motifs la période de cotisation peut-elle être suspendue, en l'absence d'emploi pendant les douze derniers mois ?",
      choices: [
        "Une formation, à condition d'avoir vécu en Suisse pendant au moins dix ans",
        "Une maladie, un accident ou une maternité",
        "Un séjour en établissement — prison, maison d'éducation",
        "La reprise d'un emploi après un divorce ou une séparation",
        "Un séjour à l'étranger pour convenance personnelle"
      ],
      answer: [0, 1, 2, 3],
      explain: "La perte de salaire du conjoint, pour cause d'invalidité, de chômage ou de faillite, entre dans la même catégorie de changement de situation. La condition des dix ans de domicile ne vaut que pour la formation."
    }),
    q({
      id: 'v347', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AC, aptitude au placement',
      q: "Ces personnes sont-elles aptes au placement ?",
      cols: ['Apte', 'Inapte'],
      rows: [
        "Un assuré malade qui ne peut pas travailler",
        "Une personne occupée à plein temps par sa formation",
        "Un assuré qui refuse un emploi moins bien rémunéré que son ancienne profession",
        "Un assuré prêt à accepter tout emploi jugé convenable"
      ],
      answer: [1, 1, 1, 0],
      explain: "Refuser un emploi convenable parce qu'il ne correspond pas à sa profession ou qu'il est moins bien payé fait considérer l'assuré comme réfractaire au travail, donc inapte. Être apte, c'est non seulement pouvoir mais aussi vouloir travailler."
    }),
    q({
      id: 'v348', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, moment des recherches d\'emploi',
      q: "À partir de quand le demandeur d'emploi doit-il se mettre activement à la recherche d'un travail ?",
      choices: [
        "Dès qu'il sait qu'il va être mis au chômage, et non le jour de son inscription",
        "Dès le jour de son inscription à l'ORP",
        "Dès la fin du délai d'attente de cinq jours",
        "Dès le premier versement de l'indemnité"
      ],
      answer: [0],
      explain: "Il doit fournir aux conseillers en placement les preuves de ses recherches, y compris pour la période précédant l'inscription. Ne pas rechercher assez activement un emploi est l'un des motifs de suspension du droit."
    }),
    q({
      id: 'v349', chap: 'c3', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AC, motifs de suspension du droit',
      q: "Pour quels comportements une suspension du droit aux indemnités peut-elle être prononcée ?",
      choices: [
        "Ne pas rechercher assez activement un nouvel emploi",
        "Violer le devoir de renseigner, par des informations incomplètes ou erronées",
        "Refuser un emploi jugé convenable",
        "Être au chômage par sa propre faute, par exemple après une résiliation sans motifs valables",
        "Déménager dans un autre canton"
      ],
      answer: [0, 1, 2, 3],
      explain: "S'y ajoute le refus de se conformer aux directives de l'ORP, comme participer à un programme de formation. La suspension est une peine : il appartient aux autorités de l'office du travail de la prononcer et d'en fixer la durée."
    }),
    q({
      id: 'v350', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, récidive',
      q: "Que risque un assuré qui récidive après une suspension du droit aux indemnités ?",
      choices: [
        "Les autorités peuvent le priver définitivement de son droit aux prestations",
        "Une suspension doublée, au maximum 120 jours",
        "Une amende administrative",
        "Rien de plus : la suspension maximale reste de 60 jours"
      ],
      answer: [0],
      explain: "La suspension ordinaire va de 1 à 60 jours selon le degré de la faute. La privation définitive est la sanction ultime, réservée à la récidive — elle met fin au droit, et non seulement à son exercice."
    }),
    q({
      id: 'v351', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, rythme des indemnités journalières',
      q: "Combien d'indemnités journalières l'assurance chômage alloue-t-elle par semaine ?",
      choices: ["Cinq", "Six", "Sept", "Quatre"],
      answer: [0],
      explain: "C'est la clé de tous les calculs de durée : 5 × 52 = 260 indemnités par an, donc 520 en deux ans. Un chômeur de moins de 55 ans, avec ses 260 indemnités, n'a donc droit qu'à un an d'indemnisation en pratique."
    }),
    q({
      id: 'v352', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AC, délai d\'attente particulier',
      q: "Quel délai d'attente supplémentaire s'applique dans chaque cas ?",
      cols: ['5, 10 ou 15 jours', '120 jours de plus', 'Aucun délai d\'attente'],
      rows: [
        "Un assuré libéré de l'obligation de cotiser, sans obligations alimentaires",
        "Un assuré libéré de cotisations parce qu'il était en formation scolaire",
        "Un assuré dont le gain assuré est peu élevé"
      ],
      answer: [0, 1, 2],
      explain: "Ces délais s'ajoutent au délai d'attente général de cinq jours. Les 120 jours supplémentaires frappent aussi le perfectionnement professionnel et la libération pour cause de maladie, accident, maternité ou hospitalisation."
    }),
    q({
      id: 'v353', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, indemnités des personnes libérées de cotiser',
      q: "Combien d'indemnités journalières une personne libérée des conditions relatives à la période de cotisation reçoit-elle ?",
      choices: ["90", "260", "400", "520"],
      answer: [0],
      explain: "C'est la durée la plus courte du barème, soit dix-huit semaines environ. Elle n'ayant pas de dernier salaire mensuel, le Conseil fédéral a en outre prévu pour elle un taux forfaitaire au lieu du pourcentage du gain."
    }),
    q({
      id: 'v354', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, indemnités supplémentaires avant la retraite',
      q: "Combien d'indemnités journalières supplémentaires une personne de 55 ans et plus reçoit-elle si elle est à quatre ans de l'âge donnant droit à la rente AVS ?",
      choices: ["120 de plus que les 520", "60 de plus que les 520", "260 de plus que les 520", "Aucune"],
      answer: [0],
      explain: "Soit 640 indemnités en tout, pour une période de cotisation de 24 mois. Cette rallonge reconnaît la difficulté particulière des travailleurs âgés à retrouver un emploi, que la LPtra prend ensuite en charge dès 60 ans."
    }),
    q({
      id: 'v355', chap: 'c3', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AC, fin du droit aux indemnités',
      q: "Dans quels cas les indemnités de chômage cessent-elles d'être versées ?",
      choices: [
        "L'assuré accepte un travail jugé convenable",
        "L'assuré est en fin de droit, ayant reçu toutes ses indemnités",
        "Le délai-cadre expire",
        "L'assuré perd son aptitude au placement pendant plus de 30 jours",
        "L'assuré refuse une seule fois un emploi convenable"
      ],
      answer: [0, 1, 2, 3],
      explain: "Un refus isolé entraîne une suspension, pas la fin du droit. S'ajoutent à cette liste l'âge de la retraite ou le premier versement de la rente AVS anticipée, et le décès de l'assuré."
    }),
    q({
      id: 'v356', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, base de calcul de l\'indemnité',
      q: "Sur quelle base l'indemnité journalière de chômage est-elle calculée ?",
      choices: [
        "Le salaire des six ou douze derniers mois précédant le début du délai-cadre de versement",
        "La moyenne des cinq dernières années de salaire",
        "Le dernier salaire mensuel uniquement",
        "Le salaire assuré déclaré à l'AVS l'année précédente"
      ],
      answer: [0],
      explain: "Le 13e mois et les autres versements en espèces convenus sont calculés au pro rata et ajoutés ; tout ce qui dépasse le gain maximal assuré est écarté. Le gain journalier s'obtient en divisant le salaire mensuel par 21,7, nombre moyen de jours ouvrables."
    }),
    q({
      id: 'v357', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Un assuré sans enfant à charge gagnait 6 510 fr. par mois.",
      theme: 'AC, calcul du gain journalier',
      q: "Quelle est son indemnité journalière brute ?",
      choices: ["210 fr.", "240 fr.", "300 fr.", "180 fr."],
      answer: [0],
      explain: "6 510 ÷ 21,7 = 300 fr. de gain journalier, puis 300 × 70 % = 210 fr., le taux applicable sans obligation d'entretien envers ses propres enfants. Avec des enfants à charge, le taux serait de 80 %, soit 240 fr."
    }),
    q({
      id: 'v358', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, prévoyance professionnelle du chômeur',
      q: "Pour quels risques le chômeur continue-t-il de cotiser à la prévoyance professionnelle ?",
      choices: [
        "L'invalidité et le décès seulement, pas la vieillesse",
        "La vieillesse seulement",
        "Les trois risques, comme un salarié",
        "Aucun : la cotisation PP est suspendue"
      ],
      answer: [0],
      explain: "Sa constitution de capital de retraite s'arrête donc pendant le chômage, alors que sa protection contre les risques se poursuit. C'est l'une des deux subtilités du décompte, avec les allocations familiales, seule ligne qui s'ajoute au lieu de se déduire."
    }),
    q({
      id: 'v359', chap: 'c3', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AC, mesures relatives au marché du travail',
      q: "Que l'assurance chômage finance-t-elle au-delà des cours de reconversion ?",
      choices: [
        "Les frais de déplacement entre le domicile et le lieu des cours",
        "Les frais de séjours hebdomadaires",
        "Des allocations d'initiation au travail, versées au nouvel employeur",
        "Des mesures d'encouragement pour ceux qui veulent se mettre à leur compte",
        "Le rachat des cotisations de prévoyance manquantes"
      ],
      answer: [0, 1, 2, 3],
      explain: "Noter le destinataire de l'allocation d'initiation : elle va au nouvel employeur, pour compenser le temps de formation initiale. Les conditions d'accès aux mesures sont les mêmes que pour les indemnités."
    }),
    q({
      id: 'v360', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, pouvoir de contrainte de l\'ORP',
      q: "L'office régional de placement peut-il obliger un demandeur d'emploi à suivre un cours d'informatique ?",
      choices: [
        "Oui : il peut imposer des mesures destinées à améliorer l'aptitude au placement",
        "Non : la participation est toujours volontaire",
        "Oui, mais seulement avec l'accord de la caisse de chômage",
        "Oui, uniquement pour les assurés de moins de 30 ans"
      ],
      answer: [0],
      explain: "Le refus de se conformer aux directives de l'ORP est d'ailleurs un motif de suspension du droit. Les désirs de formation individuels sont pris en considération, mais ils ne priment pas sur l'appréciation de l'office."
    }),
    q({
      id: 'v361', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPtra, âge d\'accès',
      q: "À partir de quel âge les personnes exclues de l'assurance chômage peuvent-elles demander des prestations transitoires ?",
      choices: ["60 ans", "55 ans", "58 ans", "62 ans"],
      answer: [0],
      explain: "La loi fédérale sur les prestations transitoires pour les chômeurs âgés est en vigueur depuis le 1er juillet 2021. C'est le filet tendu entre la fin de droit et l'AVS, qui évite le passage par l'aide sociale."
    }),
    q({
      id: 'v362', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'AC, indemnité en cas d\'insolvabilité',
      q: "L'indemnité en cas d'insolvabilité : vrai ou faux ?",
      cols: VF,
      rows: [
        "Elle suppose une faillite ouverte, ou une demande de saisie déposée par le travailleur.",
        "Elle couvre les quatre derniers mois de salaire.",
        "Elle est versée par la caisse de chômage publique compétente.",
        "Le travailleur conserve sa créance de salaire contre l'employeur."
      ],
      answer: [0, 0, 0, 1],
      explain: "La créance appartient à la caisse de chômage aussi longtemps qu'elle verse des indemnités, et la caisse peut exiger qu'elle soit distraite de la masse en faillite. Le montant reste par ailleurs limité au montant-limite maximal."
    }),
    q({
      id: 'v363', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, réduction de l\'horaire, consentement du personnel',
      q: "Un employeur peut-il imposer une réduction de l'horaire de travail à son personnel ?",
      choices: [
        "Non : il ne peut pas l'imposer sans l'assentiment des travailleurs",
        "Oui, dès que la caisse de chômage a donné son accord",
        "Oui, c'est un droit de l'employeur en cas de manque de commandes",
        "Oui, mais seulement pour trois mois"
      ],
      answer: [0],
      explain: "Il ne s'agit pas d'un droit. La mesure vise avant tout à éviter les licenciements : les employés acceptent un salaire réduit, et l'employeur maintient les emplois ou renonce à fermer l'entreprise."
    }),
    q({
      id: 'v364', chap: 'c3', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AC, causes de la réduction de l\'horaire',
      q: "Quelles causes peuvent ouvrir le droit à l'indemnité en cas de réduction de l'horaire de travail ?",
      choices: [
        "Un manque de commandes dû à des facteurs économiques défavorables",
        "Une route bloquée par les autorités à cause du danger d'avalanches",
        "La désaffection des touristes pour une région, faute de neige",
        "Des pluies trop fréquentes décourageant la clientèle",
        "La maladie de longue durée du chef d'entreprise"
      ],
      answer: [0, 1, 2, 3],
      explain: "La cause peut donc être économique, administrative ou climatique au sens large, dès lors qu'elle frappe l'exploitation. L'employeur est tenu d'aviser la caisse de chômage, et c'est lui qui reçoit les indemnités puisque c'est lui qui paie les salaires."
    }),
    q({
      id: 'v365', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'AC, cotisations pendant le chômage partiel',
      q: "Sur quelle base les cotisations aux assurances sociales sont-elles prélevées pendant une réduction de l'horaire de travail ?",
      choices: [
        "Sur le plein salaire",
        "Sur le salaire réduit effectivement versé",
        "Sur 80 % du salaire",
        "Elles sont suspendues pendant la réduction"
      ],
      answer: [0],
      explain: "Le travailleur ne subit donc aucune lacune de cotisation du fait du chômage partiel. L'indemnité elle-même se monte à 80 % de la perte de gain, au maximum 80 % du gain maximal assuré par mois."
    }),
    q({
      id: 'v366', chap: 'c3', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AC, intempéries, branches concernées',
      q: "Dans quelles branches l'indemnité en cas d'intempéries est-elle principalement allouée ?",
      choices: [
        "L'industrie du bâtiment",
        "La sylviculture",
        "La pisciculture",
        "L'hôtellerie",
        "Le commerce de détail"
      ],
      answer: [0, 1, 2],
      explain: "L'indemnité est de 80 % du gain assuré, comme celle pour réduction de l'horaire, mais elle est versée au travailleur concerné et non à l'employeur. Même taux, destinataire opposé, cause différente : économique dans un cas, météorologique dans l'autre."
    }),
    q({
      id: 'v367', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurances sociales, nuances du financement par répartition',
      q: "Quelle particularité de financement correspond à chaque régime ?",
      cols: ['Impôts affectés et compenswiss', 'Prêts de la Confédération et des cantons', 'Entièrement financé par les pouvoirs publics'],
      rows: [
        "L'AVS et l'AI",
        "L'assurance chômage",
        "Les prestations complémentaires"
      ],
      answer: [0, 1, 2],
      explain: "Les PC ne connaissent pas la répartition du tout. L'AC n'a aucun impôt affecté mais dispose de trois soupapes : les prêts, la possibilité de relever le taux et l'affectation des intérêts de son fonds au paiement des dépenses."
    }),

    /* ═════════════════ c3 — APG ═════════════════ */
    q({
      id: 'v368', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'APG, vocabulaire de la loi',
      q: "Le vocabulaire du régime des APG : vrai ou faux ?",
      cols: VF,
      rows: [
        "La loi parle de payeurs de cotisations plutôt que de personnes assurées.",
        "Elle parle d'ayants droit, ou de personnes qui font du service.",
        "Les notions de prestations d'assurance ne sont pas employées dans cette loi.",
        "C'est le seul régime social à ne pas employer le mot assurance dans son titre."
      ],
      answer: [0, 0, 0, 1],
      explain: "La loi sur les prestations complémentaires non plus n'emploie pas ce mot. Ce qui est propre aux APG, c'est le remplacement du vocabulaire technique de l'assurance — une particularité que l'examen peut tester directement."
    }),
    q({
      id: 'v369', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'APG, base de calcul des cotisations',
      q: "Sur quelle base les cotisations APG sont-elles calculées pour chaque catégorie ?",
      cols: ['Le salaire AVS', 'Le revenu net', 'La fortune fictive'],
      rows: [
        "Les salariés",
        "Les indépendants",
        "Les personnes sans activité lucrative"
      ],
      answer: [0, 1, 2],
      explain: "Les règles sont analogues à celles de l'AVS, et les cotisations APG, AVS et AI sont prélevées conjointement en un bloc unique. Les personnes mariées dont le conjoint cotise suffisamment sont réputées avoir rempli leur propre devoir."
    }),
    q({
      id: 'v370', chap: 'c3', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'APG, services donnant droit aux allocations',
      q: "Quels services ouvrent le droit aux allocations pour perte de gain ?",
      choices: [
        "Le service militaire dans l'armée, pour les hommes comme pour les femmes",
        "Le service civil",
        "Le service dans la protection civile",
        "Les cours pour moniteurs de Jeunesse et Sport et de jeunes tireurs",
        "Le service de piquet dans une entreprise privée"
      ],
      answer: [0, 1, 2, 3],
      explain: "Le régime couvre les services d'intérêt public, y compris le service dans la Croix-Rouge. Les prestations sont versées pour chaque jour de solde, sous forme d'indemnités journalières."
    }),
    q({
      id: 'v371', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'APG, suppléments et plafond',
      q: "Quels suppléments à l'allocation de base échappent au montant maximal ?",
      cols: ['Payé en sus du maximum', 'Compris dans le maximum'],
      rows: [
        "L'allocation d'exploitation",
        "L'allocation pour frais de garde",
        "L'allocation pour enfant"
      ],
      answer: [0, 0, 1],
      explain: "L'allocation d'exploitation protège les indépendants et les entrepreneurs qui doivent assumer les charges de leur entreprise pendant leur service. L'allocation pour enfant, elle, reste soumise au plafond global."
    }),
    q({
      id: 'v372', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'APG, questionnaire et décompte',
      q: "Que doit faire un salarié de son questionnaire APG ?",
      choices: [
        "Le remettre à son employeur, qui le transmet à la caisse de compensation pour décompte",
        "L'envoyer directement à la caisse de compensation",
        "Le remettre au commandant de son unité",
        "Le conserver et le produire à la fin de l'année"
      ],
      answer: [0],
      explain: "La caisse ne verse des prestations que sur présentation du questionnaire. L'employeur qui continue de payer le salaire pendant le service — volontairement ou en vertu du droit du travail — a le droit de garder les APG pour lui."
    }),
    q({
      id: 'v373', chap: 'c3', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LAPG, ayants droit à l\'allocation de maternité',
      q: "Quelles femmes ont droit à l'allocation de maternité ?",
      choices: [
        "Celles qui travaillaient en Suisse comme salariées",
        "Celles qui travaillaient en Suisse comme indépendantes",
        "Les chômeuses aptes au placement inscrites à l'assurance chômage",
        "Celles qui percevaient des indemnités journalières pour maladie ou accident",
        "Les femmes sans activité lucrative domiciliées en Suisse"
      ],
      answer: [0, 1, 2, 3],
      explain: "Le lien avec une activité lucrative, actuelle ou récemment interrompue, est la condition centrale : une femme au foyer ne perd aucun gain et n'entre donc pas dans le régime. Le droit s'apprécie à l'époque de l'accouchement."
    }),
    q({
      id: 'v374', chap: 'c3', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LAPG, les trois conditions du congé de paternité',
      q: "Quelles sont les trois conditions cumulatives du droit au congé de paternité ?",
      choices: [
        "Avoir été assuré obligatoirement au sens de la LAVS pendant les neuf mois précédant la naissance",
        "Avoir exercé, au cours de cette période, une activité lucrative durant au moins cinq mois",
        "Exercer une activité lucrative au moment de la naissance de l'enfant",
        "Être marié à la mère de l'enfant"
      ],
      answer: [0, 1, 2],
      explain: "Le mariage n'est pas exigé. Le congé, entré en vigueur le 1er janvier 2021, est ouvert aux salariés, aux indépendants et aux demandeurs d'emploi, et réglementé dans la LAPG comme les trois autres allocations."
    }),
    q({
      id: 'v375', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAPG, hospitalisation prolongée du nouveau-né',
      q: "Que peut demander une mère dont le nouveau-né doit rester à l'hôpital plus longtemps que prévu ?",
      choices: [
        "Que les quatorze semaines ne commencent à courir qu'au retour de l'enfant à la maison",
        "Une prolongation du congé de quatorze à vingt semaines",
        "Un doublement de l'indemnité journalière",
        "Rien : le congé court dès l'accouchement dans tous les cas"
      ],
      answer: [0],
      explain: "Le report évite que le congé soit consommé pendant que l'enfant est encore hospitalisé. En temps normal, le droit commence le jour de l'accouchement et prend fin 98 jours plus tard au maximum."
    }),
    q({
      id: 'v376', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAPG, congé de paternité, délai et nombre d\'indemnités',
      q: "Dans quel délai le congé de paternité doit-il être pris, et combien d'indemnités journalières sont versées ?",
      choices: [
        "Dans les six mois suivant la naissance, pour quatorze indemnités",
        "Dans l'année suivant la naissance, pour quatorze indemnités",
        "Dans les six mois suivant la naissance, pour dix indemnités",
        "Dans les trois mois suivant la naissance, pour quatorze indemnités"
      ],
      answer: [0],
      explain: "Deux semaines de congé donnent quatorze indemnités journalières, les APG comptant en jours civils et non en jours ouvrables. Ne pas confondre avec le congé d'adoption, qui dure aussi deux semaines mais se prend dans l'année qui suit l'accueil."
    }),
    q({
      id: 'v377', chap: 'c3', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LAPG, les quatre conditions de l\'allocation de prise en charge',
      q: "Quelles conditions ouvrent le droit à l'allocation de prise en charge ?",
      choices: [
        "L'enfant doit être mineur au moment de la maladie ou de l'accident",
        "L'atteinte grave à la santé doit être prouvée par un certificat médical",
        "Il doit y avoir un besoin accru de soins de la part des parents",
        "Au moins un parent doit interrompre son activité professionnelle",
        "Les deux parents doivent exercer une activité lucrative"
      ],
      answer: [0, 1, 2, 3],
      explain: "La minorité est exigée au moment de la maladie, pas pendant toute la durée du congé : le droit ne prend pas fin prématurément si l'enfant atteint sa majorité pendant le délai-cadre de 18 mois."
    }),
    q({
      id: 'v378', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAPG, modalités de l\'allocation de prise en charge',
      q: "L'allocation de prise en charge : vrai ou faux ?",
      cols: VF,
      rows: [
        "Le congé peut être pris en une fois, à la semaine ou à la journée.",
        "Les parents sont libres de le répartir entre eux.",
        "Le délai-cadre court dès la première indemnité journalière perçue par l'un des deux.",
        "Le droit subsiste même après le décès de l'enfant, jusqu'à épuisement des 98 jours."
      ],
      answer: [0, 0, 0, 1],
      explain: "Le droit s'éteint avant l'expiration du délai-cadre si l'enfant n'est plus gravement atteint dans sa santé, s'il décède, ou si l'indemnité est épuisée plus tôt. Le régime existe depuis le 1er juillet 2021."
    }),
    q({
      id: 'v379', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAPG, congé d\'adoption',
      q: "Le congé d'adoption : vrai ou faux ?",
      cols: VF,
      rows: [
        "L'enfant accueilli doit avoir moins de quatre ans.",
        "Le congé doit être pris dans l'année qui suit l'accueil.",
        "Les deux parents peuvent se partager les deux semaines, mais pas les prendre simultanément.",
        "Il est aussi ouvert à qui adopte l'enfant de son conjoint ou partenaire."
      ],
      answer: [0, 0, 0, 1],
      explain: "Aucune allocation n'est prévue dans ce dernier cas : l'enfant vit déjà dans le ménage, il n'y a pas d'accueil nouveau à organiser. Le congé existe depuis le 1er janvier 2023 et est financé par les APG."
    }),
    q({
      id: 'v380', chap: 'c3', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LAPG, plafond commun aux quatre allocations',
      q: "Que faut-il retenir pour reconstituer les trois montants plafonds des allocations LAPG ?",
      choices: [
        "Le taux de 80 % et l'indemnité journalière maximale de 220 fr.",
        "Le gain annuel maximal de 99 000 fr. seulement",
        "Le gain mensuel maximal de 8 250 fr. seulement",
        "Le nombre de 98 indemnités journalières"
      ],
      answer: [0],
      explain: "8 250 × 12 = 99 000 fr. par an ; 8 250 × 80 % = 6 600 fr. par mois, soit 6 600 ÷ 30 = 220 fr. par jour. Le plafond de 220 fr. est toujours celui de 2027 et vaut pour les quatre allocations : maternité, paternité, prise en charge et adoption."
    }),
    q({
      id: 'v381', chap: 'c3', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LAPG, date d\'entrée en vigueur de chaque allocation',
      q: "Depuis quand chaque allocation du régime des APG existe-t-elle ?",
      cols: ['1er juillet 2005', '1er janvier 2021', '1er juillet 2021', '1er janvier 2023'],
      rows: [
        "L'allocation de maternité",
        "L'allocation de paternité",
        "L'allocation de prise en charge",
        "L'allocation d'adoption"
      ],
      answer: [0, 1, 2, 3],
      explain: "Quatre dates qui marquent l'extension progressive du régime, conçu à l'origine pour le seul service militaire. Toutes les quatre versent 80 % du revenu, plafonné à 220 fr. par jour, et sont financées par les cotisations APG."
    })
  );
})();
