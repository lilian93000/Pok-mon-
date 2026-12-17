/* =============================================================
   AFA – Module 5, Vie et prévoyance
   Questions de l'examen ORAL — chapitres c10, c11 et c12

   Tirées de la série 0 officielle, de son questionnaire
   d'entretien et de ses critères d'évaluation. Les questions de
   calcul reprennent les chiffres du cas Imhof-Salamin.
   ============================================================= */
(function () {
  const M = (window.AFA_MODULES || []).find(x => x.id === 'm5');
  if (!M) return;
  const q = (o) => Object.assign({ lvl: 'off' }, o);
  const VF = ['Vrai', 'Faux'];

  M.questions.push(

    /* ═════════════════ c10 — déroulement et barème ═════════════════ */
    q({
      id: 'vo101', chap: 'c10', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Oral Vie, durée du travail préparatoire',
      q: "De combien de temps dispose-t-on pour réaliser le travail préparatoire de l'oral Vie ?",
      choices: ["Trois jours", "Une semaine", "Un jour", "Trois semaines"],
      answer: [0],
      explain: "Ces trois jours couvrent les trois tâches : élaborer le graphique de prévoyance, développer une solution d'assurance, et étudier en détail la feuille d'information de base mise à disposition."
    }),
    q({
      id: 'vo102', chap: 'c10', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Oral Vie, contenu du travail préparatoire',
      q: "Que comprend le travail préparatoire de l'examen oral ?",
      choices: [
        "L'élaboration d'un graphique de prévoyance, avec des outils informatiques ou à la main",
        "Le développement d'une solution d'assurance individuelle, pondérée en fonction des risques et finançable",
        "L'étude détaillée de la feuille d'information de base mise à disposition",
        "La rédaction d'un résumé des thèmes du Circle Vie"
      ],
      answer: [0, 1, 2],
      explain: "Les résumés et autres aides créés pour les différents thèmes ne sont justement pas autorisés et ne sont pas pris en compte dans l'évaluation. Seuls le graphique et la proposition de solution sont évalués."
    }),
    q({
      id: 'vo103', chap: 'c10', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Oral Vie, définition de l\'appel d\'offres',
      q: "Qu'entend l'AFA par « appel d'offres » ?",
      choices: [
        "L'énumération de toutes les informations nécessaires à l'établissement d'une offre",
        "Une offre tarifée obtenue auprès d'au moins deux compagnies",
        "Une mise en concurrence formelle de plusieurs assureurs",
        "Un devis signé par l'assureur"
      ],
      answer: [0],
      explain: "Le candidat n'a donc pas besoin d'obtenir un tarif réel : il doit écrire ce qu'il faudrait transmettre pour en obtenir un. Un exemple figure dans la préparation à l'examen, dans le Circle « Vie »."
    }),
    q({
      id: 'vo104', chap: 'c10', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Oral Vie, délai de dépôt des documents',
      q: "Que se passe-t-il si les documents du travail préparatoire ne sont pas téléchargés dans myAFA à temps ?",
      choices: [
        "On considère que le candidat a échoué à l'examen",
        "Une déduction de points est appliquée",
        "L'examen est reporté à la session suivante",
        "Les documents peuvent être remis le jour même sur papier"
      ],
      answer: [0],
      explain: "Le délai est minuit la veille de l'examen, et la sanction est éliminatoire. C'est la seule règle du règlement qui fait échouer avant même que l'entretien ait commencé."
    }),
    q({
      id: 'vo105', chap: 'c10', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Oral Vie, nombre d\'offres admises',
      q: "Combien d'offres ou d'appels d'offres la proposition de solution peut-elle contenir au maximum ?",
      choices: ["Deux", "Une seule", "Trois", "Il n'y a pas de limite"],
      answer: [0],
      explain: "La check-list de téléchargement précise « maximum 2 offres / appels d'offres ». Les deux peuvent se combiner : une offre pour l'épargne retraite et un appel d'offres pour une rente d'incapacité de gain, par exemple."
    }),
    q({
      id: 'vo106', chap: 'c10', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Oral Vie, barème des quatre parties',
      q: "Combien de points chaque partie de l'examen oral vaut-elle ?",
      cols: ['16 points', '21 points', '20 points', '5 points'],
      rows: [
        "Partie 1 : graphique de prévoyance",
        "Partie 2 : solution d'assurance",
        "Partie 3 : questions individuelles",
        "Partie 4 : comportement individuel"
      ],
      answer: [0, 1, 2, 3],
      explain: "Soit 62 points en tout. La solution d'assurance est la partie la plus lourde, avec un tiers du total — c'est aussi celle qui se prépare entièrement à l'avance."
    }),
    q({
      id: 'vo107', chap: 'c10', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Oral Vie, seuil de réussite',
      q: "Combien de points faut-il obtenir sur les 62 pour réussir l'examen oral ?",
      choices: ["38", "31", "37", "42"],
      answer: [0],
      explain: "L'examen est réussi si 60 % des points sont atteints : 62 × 60 % = 37,2, donc 38 points. C'est le même seuil de 60 % que pour l'écrit du profil."
    }),
    q({
      id: 'vo108', chap: 'c10', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Oral Vie, durée de chaque partie',
      q: "Combien de temps chaque partie de l'entretien dure-t-elle environ ?",
      cols: ['env. 10 minutes', 'env. 12 minutes', 'env. 8 minutes'],
      rows: [
        "Le graphique de prévoyance",
        "La solution d'assurance",
        "Les questions individuelles"
      ],
      answer: [0, 1, 2],
      explain: "10 + 12 + 8 = 30 minutes, la durée totale de l'entretien. Le comportement individuel ne prend pas de temps : il s'évalue sur l'ensemble de la conversation."
    }),
    q({
      id: 'vo109', chap: 'c10', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Oral Vie, thèmes des questions de l\'expert',
      q: "Sur quoi l'expert d'examen interroge-t-il le candidat ?",
      choices: [
        "La situation de prévoyance préparée",
        "Les solutions d'assurance proposées et la feuille d'information de base",
        "Des thèmes généraux relatifs aux connaissances spécialisées « Vie »",
        "La situation personnelle décrite dans le document remis",
        "Les aspects juridiques : LSA, LBA, FATCA, EAR et LPD"
      ],
      answer: [0, 1, 2, 3, 4],
      explain: "Les cinq terrains sont annoncés noir sur blanc dans la situation initiale. Le dernier est celui qu'on prépare le moins et qui rapporte le plus vite : cinq sigles, cinq phrases."
    }),
    q({
      id: 'vo110', chap: 'c10', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Oral Vie, aides autorisées',
      q: "Ces documents peuvent-ils être utilisés pendant l'entretien ?",
      cols: ['Autorisé', 'Non autorisé'],
      rows: [
        "Le graphique de prévoyance préparé et remis",
        "L'offre ou l'appel d'offres remis",
        "Un ordinateur portable",
        "Un résumé personnel des thèmes du Circle Vie"
      ],
      answer: [0, 0, 0, 1],
      explain: "Seuls les documents préparés et remis, ainsi que les documents issus du travail préparatoire, peuvent servir d'aide. Les résumés ne sont ni autorisés ni pris en compte, même à l'oral."
    }),
    q({
      id: 'vo111', chap: 'c10', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Oral Vie, moment de l\'évaluation',
      q: "Quand les experts évaluent-ils le candidat ?",
      choices: [
        "Uniquement après l'entretien, en son absence",
        "Au fur et à mesure, devant lui",
        "À la fin de chaque partie, en annonçant les points",
        "Le lendemain, après délibération de la commission"
      ],
      answer: [0],
      explain: "À ce moment-là, les réponses et l'attribution des points peuvent encore être modifiées ou complétées par la paire d'experts. Le candidat ne connaît donc pas son score en sortant."
    }),
    q({
      id: 'vo112', chap: 'c10', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Oral Vie, check-list des experts',
      q: "Que les experts vérifient-ils sur les documents avant l'entretien ?",
      choices: [
        "Que le graphique de prévoyance est présent et correctement dessiné",
        "Que l'offre ou l'appel d'offres est présent",
        "Que toutes les prestations en espèces sont nommées et chiffrées",
        "Que le salaire et les besoins sont indiqués",
        "Que l'article 45 LSA est présent et personnalisé"
      ],
      answer: [0, 1, 2, 3, 4],
      explain: "Cinq cases, dont la dernière est la plus souvent oubliée : le devoir d'information de l'intermédiaire doit porter les coordonnées et le statut du candidat, pas rester un modèle vierge."
    }),
    q({
      id: 'vo113', chap: 'c10', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Oral Vie, critères du comportement individuel',
      q: "Que les experts évaluent-ils au titre du comportement individuel ?",
      choices: [
        "Le candidat s'exprime de manière claire et compréhensible",
        "Il écoute et comprend les questions qui lui sont posées",
        "Les documents préparés sont clairs et structurés",
        "Il est capable d'expliquer ses documents de manière compréhensible",
        "Il a compris les tenants et aboutissants de la situation initiale"
      ],
      answer: [0, 1, 2, 3, 4],
      explain: "Cinq critères pour cinq points, dont trois se jouent avant l'examen : la clarté des documents, la capacité à les expliquer et la compréhension du cas se préparent pendant les trois jours."
    }),
    q({
      id: 'vo114', chap: 'c10', type: 'single', pts: 1, cx: 'Simple',
      theme: 'Oral Vie, documents à apporter',
      q: "Que faut-il apporter le jour de l'examen ?",
      choices: [
        "Une copie imprimée des documents établis et de la fiche d'information de base",
        "Rien : tout est disponible dans myAFA",
        "Uniquement sa pièce d'identité",
        "Les supports de cours du Circle Vie"
      ],
      answer: [0],
      explain: "Les documents ont beau avoir été téléchargés la veille, l'entretien se mène sur papier autant que sur écran. L'ordinateur portable reste autorisé en parallèle."
    }),

    /* ═════════════════ c11 — le cas Imhof-Salamin ═════════════════ */
    q({
      id: 'vo201', chap: 'c11', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, données de base',
      q: "À qui chacune de ces données correspond-elle ?",
      cols: ['Dominik', 'Alain'],
      rows: [
        "Salaire annuel AVS de 117 500 fr.",
        "Salaire annuel AVS de 84 600 fr.",
        "Profil d'investisseur « croissance »",
        "Fumeur"
      ],
      answer: [0, 1, 0, 1],
      explain: "Alain est architecte, profil équilibré et fumeur ; Dominik est ingénieur de ville, profil croissance et non-fumeur. Le tabagisme d'Alain annonce une surprime sur toute assurance vie de risque."
    }),
    q({
      id: 'vo202', chap: 'c11', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Dominik gagne 117 500 fr. à 90 %. La déduction de coordination entière est de 26 460 fr. et la caisse la réduit au prorata du taux d'occupation.",
      theme: 'Cas Imhof-Salamin, calcul du salaire assuré',
      q: "Quel est son salaire assuré ?",
      choices: ["93 686 fr.", "91 040 fr.", "105 750 fr.", "117 500 fr."],
      answer: [0],
      explain: "26 460 × 0,9 = 23 814 fr., puis 117 500 − 23 814 = 93 686 fr. — exactement le chiffre du certificat. Sans l'adaptation au taux d'occupation on obtiendrait 91 040 fr."
    }),
    q({
      id: 'vo203', chap: 'c11', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, nature de la déduction au prorata',
      q: "La réduction de la déduction de coordination en fonction du taux d'occupation est-elle imposée par la loi ?",
      choices: [
        "Non : c'est une prestation surobligatoire du règlement de la caisse",
        "Oui : la LPP l'impose depuis 2022",
        "Oui : elle est obligatoire pour tout taux inférieur à 100 %",
        "Non : elle est interdite par la LPP"
      ],
      answer: [0],
      explain: "La LPP ne l'exige pas. Elle améliore nettement la couverture des temps partiels — c'est précisément ce que la réforme LPP rejetée en votation en septembre 2024 voulait généraliser."
    }),
    q({
      id: 'vo204', chap: 'c11', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Le plan de prévoyance EIGER fixe la rente d'invalidité à 40 % du salaire annuel. Le salaire AVS de Dominik est de 117 500 fr., son salaire assuré de 93 686 fr.",
      theme: 'Cas Imhof-Salamin, base de la rente d\'invalidité',
      q: "Sur quel montant la rente d'invalidité de 47 000 fr. est-elle calculée ?",
      choices: [
        "Sur le salaire AVS de 117 500 fr.",
        "Sur le salaire assuré de 93 686 fr.",
        "Sur le capital vieillesse probable",
        "Sur la prestation de libre passage"
      ],
      answer: [0],
      explain: "40 % × 117 500 = 47 000 fr. Calculer la rente d'invalidité sur le salaire AVS plutôt que sur le salaire coordonné est encore du surobligatoire, et c'est nettement plus généreux."
    }),
    q({
      id: 'vo205', chap: 'c11', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, structure des prestations de la caisse',
      q: "Quel pourcentage de la rente d'invalidité chaque prestation représente-t-elle ?",
      cols: ['60 %', '20 %'],
      rows: [
        "La rente de conjoint ou de partenaire avant la retraite",
        "La rente d'enfant d'invalide",
        "La rente d'orphelin avant la retraite"
      ],
      answer: [0, 1, 1],
      explain: "Pour Dominik : 60 % × 47 000 = 28 200 fr. et 20 % × 47 000 = 9 400 fr. Après la retraite, les mêmes taux s'appliquent à la rente de vieillesse et non plus à la rente d'invalidité."
    }),
    q({
      id: 'vo206', chap: 'c11', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "La prestation de libre passage de Dominik est de 247 087 fr., dont 142 707,75 fr. relèvent de la LPP.",
      theme: 'Cas Imhof-Salamin, part surobligatoire',
      q: "Quelle est la part surobligatoire de son avoir ?",
      choices: ["104 379,25 fr.", "142 707,75 fr.", "247 087 fr.", "627,35 fr."],
      answer: [0],
      explain: "247 087 − 142 707,75 = 104 379,25 fr., soit plus de 40 % de son avoir. Alain, lui, n'a que 627,35 fr. de surobligatoire : la différence entre les deux dossiers est spectaculaire."
    }),
    q({
      id: 'vo207', chap: 'c11', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, enjeu de la part surobligatoire',
      q: "Pourquoi la part surobligatoire de l'avoir de Dominik est-elle une information de conseil importante ?",
      choices: [
        "Parce que le taux de conversion minimal de 6,8 % ne la protège pas",
        "Parce qu'elle ne peut pas être retirée en capital",
        "Parce qu'elle n'est pas partagée en cas de divorce",
        "Parce qu'elle n'est pas imposable à la sortie"
      ],
      answer: [0],
      explain: "Dans le surobligatoire, ni le taux de conversion, ni le taux d'intérêt minimal, ni les bonifications légales ne s'appliquent : la caisse peut y pratiquer un taux de conversion plus bas."
    }),
    q({
      id: 'vo208', chap: 'c11', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, bonifications du plan EIGER',
      q: "Quelle bonification de vieillesse le plan EIGER prévoit-il selon l'âge ?",
      cols: ['8 %', '11 %', '16 %', '19 %'],
      rows: ["De 25 à 34 ans", "De 35 à 44 ans", "De 45 à 54 ans", "De 55 à 65 ans"],
      answer: [0, 1, 2, 3],
      explain: "Soit un point de plus que le minimum légal à chaque tranche — 7, 10, 15 et 18 % dans la LPP. L'âge correspond à la différence entre l'année civile en cours et l'année de naissance."
    }),
    q({
      id: 'vo209', chap: 'c11', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, traitement des rachats',
      q: "Comment l'avoir provenant de rachats est-il traité dans le plan EIGER ?",
      choices: [
        "Il est géré séparément et n'entre pas dans le calcul des prestations de survivants et d'invalidité",
        "Il augmente proportionnellement toutes les prestations",
        "Il est converti en rente à un taux préférentiel",
        "Il est versé en capital au moment de la retraite"
      ],
      answer: [0],
      explain: "C'est une restriction que beaucoup de clients ignorent : racheter augmente la rente de vieillesse, mais pas la rente d'invalidité ni les rentes de survivants. À dire au client avant qu'il signe."
    }),
    q({
      id: 'vo210', chap: 'c11', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, rente de partenaire',
      q: "Quelle condition le plan EIGER pose-t-il à la rente de partenaire ?",
      cols: ['Communauté de vie confirmée', 'Relation de couple exclusive prouvée d\'au moins cinq ans'],
      rows: [
        "Rente de partenaire avant la retraite",
        "Rente de partenaire après la retraite"
      ],
      answer: [0, 1],
      explain: "L'exigence se durcit après la retraite. Le conjoint marié, lui, a droit à une rente viagère dans tous les cas : Dominik et Alain étant mariés, la question ne se pose pas pour eux — mais l'expert peut la poser."
    }),
    q({
      id: 'vo211', chap: 'c11', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, capital au décès',
      q: "Quel capital au décès le plan EIGER prévoit-il ?",
      cols: ['Le capital vieillesse existant, au moins 100 % du salaire annuel', '100 % du salaire annuel, en plus de la rente'],
      rows: [
        "Lorsqu'aucune rente n'est due",
        "Lorsqu'une rente est due"
      ],
      answer: [0, 1],
      explain: "Dans les deux cas, le plancher est le salaire annuel. Pour Dominik, le capital au décès de 247 087 fr. correspond à sa prestation de libre passage, bien supérieure à ses 117 500 fr. de salaire."
    }),
    q({
      id: 'vo212', chap: 'c11', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, couverture accidents de la caisse',
      q: "Que prévoit le plan EIGER en cas d'accident ?",
      choices: [
        "Les prestations sont limitées au minimum légal LPP, en coordination avec l'assurance-accidents et l'assurance militaire",
        "Les prestations sont identiques à celles dues en cas de maladie",
        "Aucune prestation n'est due, la LAA prenant le relais",
        "Les prestations sont doublées"
      ],
      answer: [0],
      explain: "Trois prestations échappent pourtant à cette limitation et restent acquises quelle que soit la cause : la libération du paiement des contributions, la rente de partenaire des assurés non mariés, et le capital au décès."
    }),
    q({
      id: 'vo213', chap: 'c11', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Dominik et Alain gagnent respectivement 117 500 et 84 600 fr. Leur besoin à la retraite est de 80 % du total des revenus.",
      theme: 'Cas Imhof-Salamin, calcul du besoin de prévoyance',
      q: "À combien s'élève leur besoin de prévoyance annuel ?",
      choices: ["161 680 fr.", "202 100 fr.", "151 575 fr.", "121 260 fr."],
      answer: [0],
      explain: "117 500 + 84 600 = 202 100 fr., puis 202 100 × 80 % = 161 680 fr. Le total des revenus de 202 100 fr. est aussi la valeur du haut de l'axe du graphique de prévoyance."
    }),
    q({
      id: 'vo214', chap: 'c11', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, pourquoi deux phases',
      q: "Pourquoi le graphique de prévoyance « Retraite » comporte-t-il deux colonnes ?",
      choices: [
        "Parce que quatre ans séparent la retraite de Dominik de celle d'Alain",
        "Parce que la 13e rente AVS n'est versée qu'à partir de la deuxième phase",
        "Parce que le besoin de prévoyance change à 70 ans",
        "Parce que la rente LPP est versée en deux temps"
      ],
      answer: [0],
      explain: "Dominik prend sa retraite le 01.09.2043, Alain le 01.11.2047. Pendant ces quatre ans, Alain travaille encore : son salaire de 84 600 fr. figure en « autres recettes » et réduit fortement la lacune."
    }),
    q({
      id: 'vo215', chap: 'c11', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Le revenu annuel moyen déterminant de Dominik pour la retraite est de 90 720 fr., soit exactement trois fois la rente maximale annuelle de l'échelle utilisée.",
      theme: 'Cas Imhof-Salamin, rente AVS de la première phase',
      q: "Quelle rente AVS touche-t-il pendant la première phase, 13e rente comprise ?",
      choices: ["32 760 fr.", "30 240 fr.", "24 570 fr.", "49 140 fr."],
      answer: [0],
      explain: "Il atteint pile le revenu donnant droit à la rente maximale, soit 2 520 fr. par mois : 2 520 × 13 = 32 760 fr. Sur douze mois, le barème attend aussi le chiffre de 30 240 fr."
    }),
    q({
      id: 'vo216', chap: 'c11', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, rentes AVS de la seconde phase',
      q: "Pourquoi chacun ne touche-t-il que 24 570 fr. d'AVS lorsque les deux sont à la retraite ?",
      choices: [
        "À cause du plafonnement du couple : 150 % de la rente maximale, soit 49 140 fr. à partager",
        "Parce que la rente d'Alain est partielle",
        "Parce que le splitting divise les revenus par deux",
        "Parce que la 13e rente n'est versée qu'une fois par couple"
      ],
      answer: [0],
      explain: "2 520 × 150 % = 3 780 fr. par mois, soit 49 140 fr. sur treize mois, donc 24 570 fr. chacun. Le splitting intervient aussi, mais c'est le plafonnement qui explique le chiffre."
    }),
    q({
      id: 'vo217', chap: 'c11', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Phase 1 : 32 760 fr. d'AVS, 36 276 fr. de LPP et 84 600 fr. de salaire. Besoin : 161 680 fr.",
      theme: 'Cas Imhof-Salamin, première lacune',
      q: "Quelle est la lacune de la première phase ?",
      choices: ["8 044 fr.", "54 603 fr.", "28 276 fr.", "92 644 fr."],
      answer: [0],
      explain: "32 760 + 36 276 + 84 600 = 153 636 fr., puis 161 680 − 153 636 = 8 044 fr. Le salaire encore perçu par Alain couvre presque tout le besoin : c'est la phase confortable."
    }),
    q({
      id: 'vo218', chap: 'c11', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Phase 2 : 49 140 fr. d'AVS pour le couple et 57 937 fr. de rentes LPP. Besoin : 161 680 fr.",
      theme: 'Cas Imhof-Salamin, seconde lacune',
      q: "Quelle est la lacune de la seconde phase ?",
      choices: ["54 603 fr.", "8 044 fr.", "107 077 fr.", "46 559 fr."],
      answer: [0],
      explain: "49 140 + 57 937 = 107 077 fr., puis 161 680 − 107 077 = 54 603 fr. La lacune est presque sept fois plus grande qu'en première phase, parce que le salaire d'Alain disparaît."
    }),
    q({
      id: 'vo219', chap: 'c11', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "La lacune de la seconde phase est de 54 603 fr. par année. Le barème attend un capital permettant de la combler jusqu'à l'âge de 85 ans.",
      theme: 'Cas Imhof-Salamin, capital nécessaire',
      q: "Quel capital l'AFA attend-elle comme réponse ?",
      choices: ["1 092 060 fr.", "905 824 fr.", "546 030 fr.", "1 638 090 fr."],
      answer: [0],
      explain: "54 603 × 20 ans = 1 092 060 fr. L'AFA multiplie simplement la plus grande lacune par les vingt ans qui séparent 65 de 85 ans : ni actualisation, ni rendement, ni prise en compte de la phase 1."
    }),
    q({
      id: 'vo220', chap: 'c11', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, capital déjà épargné',
      q: "Quel capital le couple a-t-il déjà constitué, en dehors de la prévoyance professionnelle ?",
      choices: [
        "360 000 fr. : 200 000 et 110 000 d'épargne, plus 50 000 en fonds",
        "310 000 fr. d'épargne seulement",
        "50 000 fr. de fonds seulement",
        "594 000 fr., libre passage compris"
      ],
      answer: [0],
      explain: "L'un des sept critères de la partie 1 est précisément que « le capital épargné est pris en compte ». Ces 360 000 fr. réduisent d'un tiers le capital de 1 092 060 fr. à constituer."
    }),
    q({
      id: 'vo221', chap: 'c11', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, maintien du salaire en cas de maladie',
      q: "Quel régime s'applique à chacun en cas de maladie ?",
      cols: ['100 % jusqu\'au jour 90, puis 80 % jusqu\'au jour 730', '100 % jusqu\'au jour 60, puis 80 % jusqu\'au jour 730'],
      rows: ["Dominik", "Alain"],
      answer: [0, 1],
      explain: "Les deux sont couverts jusqu'au jour 730, soit 24 mois — exactement le délai d'attente de la rente d'invalidité des deux caisses de pension. Le relais se fait donc sans trou."
    }),
    q({
      id: 'vo222', chap: 'c11', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, raccord des délais',
      q: "Pourquoi le délai d'attente de 24 mois des caisses de pension est-il cohérent avec la situation du couple ?",
      choices: [
        "Parce que leurs indemnités journalières maladie courent jusqu'au jour 730, soit 24 mois",
        "Parce que l'AI verse sa rente après 24 mois",
        "Parce que la LAA cesse ses indemnités après 24 mois",
        "Parce que leur employeur paie le salaire pendant 24 mois"
      ],
      answer: [0],
      explain: "L'AI, elle, applique un délai d'attente d'un an. Le délai de 24 mois n'est admis dans la PP que si une assurance collective d'indemnités journalières couvre l'intervalle — c'est bien le cas ici."
    }),
    q({
      id: 'vo223', chap: 'c11', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, besoins exprimés',
      q: "Quel besoin le couple a-t-il exprimé pour chaque risque ?",
      cols: ['100 %', '80 %', '70 %', '80 % du total des revenus'],
      rows: [
        "En cas d'incapacité de gain, pour les deux",
        "En cas de décès, pour Dominik",
        "En cas de décès, pour Alain",
        "À la retraite"
      ],
      answer: [0, 1, 2, 3],
      explain: "Le besoin en cas de décès n'est pas le même pour les deux : 80 % pour Dominik, 70 % pour Alain. Seul le graphique « Retraite » était à réaliser, mais l'expert peut interroger sur les autres."
    }),
    q({
      id: 'vo224', chap: 'c11', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, critères de la partie 1',
      q: "Que les experts cochent-ils lors de l'explication du graphique de prévoyance ?",
      choices: [
        "Les prestations du 1er pilier sont correctement nommées et expliquées",
        "Il est expliqué d'où viennent les chiffres du 2e pilier, à savoir le certificat de caisse de pension",
        "Les deux lacunes annuelles sont données",
        "Le capital épargné est pris en compte et les calculs avec la 13e rente sont corrects",
        "Le candidat propose au moins trois produits d'assureurs différents"
      ],
      answer: [0, 1, 2, 3],
      explain: "La proposition de produits relève de la partie 2. Ici, tout se joue sur la lecture du graphique : nommer, expliquer l'origine des chiffres, donner les lacunes et le capital nécessaire."
    }),
    q({
      id: 'vo225', chap: 'c11', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, millésime des montants',
      q: "Sur quelle rente AVS maximale mensuelle la série 0 est-elle construite ?",
      choices: ["2 520 fr.", "2 560 fr.", "2 450 fr.", "2 450 fr. pour les hommes et 2 520 pour les femmes"],
      answer: [0],
      explain: "D'où les 30 240 fr. sur douze mois et les 32 760 fr. sur treize. Dès 2027 la rente maximale est de 2 560 fr. : Dominik, avec 90 720 fr. de revenu déterminant, n'atteindrait alors plus tout à fait le maximum."
    }),
    q({
      id: 'vo226', chap: 'c11', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, lecture critique du support',
      q: "Le barème écrit « Le revenu de Dominik est pris en compte CHF 84 600 ». Qu'en penser ?",
      choices: [
        "C'est une coquille : 84 600 fr. est le salaire d'Alain, encore actif pendant la première phase",
        "C'est exact : Dominik continue à travailler à temps partiel",
        "C'est exact : 84 600 fr. est le revenu déterminant de Dominik",
        "C'est une erreur de montant : il faudrait lire 117 500 fr."
      ],
      answer: [0],
      explain: "La série contient trois coquilles de prénoms : « Patrick » pour l'héritier du chalet, « Dominik » ici, et « Christian » dans la question sur le fonds. Raisonnez sur les données, jamais sur les noms."
    }),

    /* ═════════════════ c12 — solution, feuille et droit ═════════════════ */
    q({
      id: 'vo301', chap: 'c12', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Appel d\'offres, les deux délais',
      q: "Quels délais l'exemple d'appel d'offres du Circle « Vie » prévoit-il ?",
      cols: ['24 mois', '12 mois'],
      rows: [
        "Le délai d'attente avant le versement de la rente",
        "Le délai avant la libération du paiement des primes"
      ],
      answer: [0, 1],
      explain: "Les deux délais sont volontairement différents : le client cesse de payer ses primes un an avant de commencer à toucher sa rente. Reproduire cette distinction montre qu'on a lu le modèle."
    }),
    q({
      id: 'vo302', chap: 'c12', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Appel d\'offres, éléments constitutifs',
      q: "Quelles informations l'exemple d'appel d'offres contient-il ?",
      choices: [
        "L'événement assuré : incapacité de gain consécutive à une maladie ou un accident",
        "Le montant de la rente annuelle maximale",
        "Le délai d'attente et la durée de la couverture",
        "La périodicité du versement et la prime maximale",
        "Le nom de la compagnie retenue"
      ],
      answer: [0, 1, 2, 3],
      explain: "Un appel d'offres énumère ce qu'il faut pour obtenir une offre : il ne désigne donc aucune compagnie. Noter que l'événement couvre la maladie comme l'accident, ce qui doit être dit explicitement."
    }),
    q({
      id: 'vo303', chap: 'c12', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Oral Vie, critères de la solution d\'assurance',
      q: "Que les experts attendent-ils du résumé de la solution d'assurance ?",
      choices: [
        "Que le potentiel d'épargne soit adapté à la situation de départ",
        "Que le risque de placement corresponde au profil de l'investisseur",
        "Que le risque d'une assurance liée à un fonds soit expliqué, gain comme perte",
        "Que le motif du choix entre 3a et 3b soit expliqué en détail",
        "Que la structure des coûts annuels soit présentée"
      ],
      answer: [0, 1, 2, 3, 4],
      explain: "Cinq critères pour 21 points, la partie la plus lourde de l'examen. Le cinquième — frais de fonds et frais administratifs — est celui que les candidats oublient le plus souvent."
    }),
    q({
      id: 'vo304', chap: 'c12', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Dominik et Alain ont chacun une capacité d'épargne annuelle de 12 000 fr.",
      theme: 'Oral Vie, caractère finançable de la solution',
      q: "Que signifie l'exigence d'une solution « finançable » dans ce cas ?",
      choices: [
        "La prime proposée ne doit pas dépasser leur capacité d'épargne, soit 24 000 fr. par an pour le couple",
        "La prime doit être inférieure au maximum 3a",
        "La prime doit pouvoir être payée par prime unique",
        "La prime doit être couverte par le capital déjà épargné"
      ],
      answer: [0],
      explain: "C'est le premier des cinq critères. Au-delà du maximum 3a — 7 373 fr. en 2027 avec caisse de pension — il faut passer en 3b, ce qui change le traitement fiscal et les clauses bénéficiaires."
    }),
    q({
      id: 'vo305', chap: 'c12', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Pilier 3a, ordre légal des bénéficiaires',
      q: "Quel rang chaque catégorie occupe-t-elle dans la clause bénéficiaire du pilier 3a ?",
      cols: ['1er rang', '2e rang', '3e rang', '4e rang'],
      rows: [
        "Le conjoint survivant ou le partenaire enregistré",
        "Les descendants directs et les proches assimilés",
        "Les parents",
        "Les frères et sœurs"
      ],
      answer: [0, 1, 2, 3],
      explain: "Les autres héritiers viennent au cinquième rang. Le deuxième rang comprend aussi la personne ayant formé avec le défunt une communauté de vie ininterrompue d'au moins cinq ans avant le décès."
    }),
    q({
      id: 'vo306', chap: 'c12', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Pilier 3a, modification de l\'ordre des bénéficiaires',
      q: "Quelle latitude le preneur d'une assurance 3a a-t-il sur l'ordre des bénéficiaires ?",
      choices: [
        "Il peut modifier l'ordre des rangs 3 à 5 seulement",
        "Il peut modifier librement tous les rangs",
        "Il ne peut rien modifier",
        "Il peut modifier les rangs 1 et 2 avec l'accord écrit du conjoint"
      ],
      answer: [0],
      explain: "Les deux premiers rangs sont intangibles : le conjoint ou partenaire enregistré, puis les descendants et proches assimilés. C'est la contrepartie de l'avantage fiscal de la prévoyance liée."
    }),
    q({
      id: 'vo307', chap: 'c12', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie mixte et assurance vie qualifiée',
      q: "À quel produit chaque caractéristique appartient-elle ?",
      cols: ['Assurance vie mixte', 'Assurance vie qualifiée'],
      rows: [
        "Le capital est garanti en cas de vie comme en cas de décès",
        "La part d'épargne est investie dans des fonds de placement",
        "Le client reçoit la contre-valeur de ses parts au prix du marché",
        "L'assureur ne garantit aucune somme, ou une somme minimale très faible"
      ],
      answer: [0, 1, 1, 1],
      explain: "Tout tient dans la dernière ligne : dans l'assurance vie qualifiée, le risque de placement est supporté par le client. C'est la raison d'être de la feuille d'information de base et du régime des art. 39a et suivants LSA."
    }),
    q({
      id: 'vo308', chap: 'c12', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie mixte, rémunération de l\'épargne',
      q: "Comment la part d'épargne d'une assurance vie mixte est-elle rémunérée ?",
      choices: [
        "Par un intérêt garanti sur toute la durée du contrat, actuellement très bas",
        "Par le rendement des fonds choisis par le client",
        "Par la seule participation aux excédents",
        "Elle n'est pas rémunérée"
      ],
      answer: [0],
      explain: "C'est précisément la faiblesse que l'assurance vie qualifiée cherche à corriger, en visant un rendement plus élevé — au prix de la garantie. L'arbitrage entre les deux produits se résume à cela."
    }),
    q({
      id: 'vo309', chap: 'c12', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Feuille d\'information de base, caractéristiques du fonds',
      q: "Que la feuille d'information du fonds Eiger Balanced 50 indique-t-elle ?",
      cols: ['3 sur 7', '50 %', '4 ans'],
      rows: [
        "L'indicateur synthétique de risque",
        "La part d'actions en moyenne",
        "La période de détention recommandée"
      ],
      answer: [0, 1, 2],
      explain: "L'indicateur de risque repose précisément sur l'hypothèse d'une détention de quatre ans. S'y ajoute une part de monnaies étrangères de 30 % en moyenne, donc un risque de change à signaler."
    }),
    q({
      id: 'vo310', chap: 'c12', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Le scénario de tensions du fonds Eiger Balanced 50 ramène 10 000 fr. investis à 4 430 fr. après un an.",
      theme: 'Feuille d\'information de base, scénarios de performance',
      q: "Que faut-il en dire au client ?",
      choices: [
        "Qu'une perte de plus de la moitié du capital est possible en un an, dans des conditions de marché extrêmes",
        "Que ce scénario ne peut pas se produire avec un indicateur de risque de 3 sur 7",
        "Que la perte est couverte par un système de garantie des investisseurs",
        "Que le capital est garanti après quatre ans"
      ],
      answer: [0],
      explain: "Le scénario de tensions indique le montant récupérable dans des conditions de marché extrêmes, soit − 55,7 % sur un an. Les pertes ne sont couvertes par aucun système d'indemnisation ou de garantie des investisseurs."
    }),
    q({
      id: 'vo311', chap: 'c12', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Feuille d\'information de base, structure des coûts',
      q: "À quel poste de coûts chaque taux correspond-il ?",
      cols: ['2,0 %', '1,0 %', '1,2 %', '0,1 %'],
      rows: [
        "Les coûts d'entrée",
        "Les coûts de sortie",
        "Les frais de gestion et d'administration, par an",
        "Les coûts de transaction, par an"
      ],
      answer: [0, 1, 2, 3],
      explain: "Aucune commission de performance n'est prélevée. Sur 10 000 fr., cela donne 424 fr. de coûts la première année et 832 fr. sur quatre ans."
    }),
    q({
      id: 'vo312', chap: 'c12', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Feuille d\'information de base, incidence des coûts',
      q: "Pourquoi l'incidence des coûts tombe-t-elle de 4,2 % la première année à 2,1 % par an ensuite ?",
      choices: [
        "Parce que les coûts d'entrée de 2 % ne sont supportés qu'une fois et s'amortissent sur la durée",
        "Parce que les frais de gestion diminuent avec le temps",
        "Parce que les coûts de transaction disparaissent après un an",
        "Parce que la banque rembourse une partie des frais"
      ],
      answer: [0],
      explain: "C'est l'argument central à opposer à un client qui voudrait sortir au bout d'un an : les frais d'entrée pèsent alors de tout leur poids sur une seule année de rendement."
    }),
    q({
      id: 'vo313', chap: 'c12', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Feuille d\'information de base, adéquation au profil',
      q: "Le fonds Eiger Balanced 50 convient-il au profil d'Alain Imhof-Salamin ?",
      choices: [
        "Oui : son profil est équilibré, et le fonds combine sécurité et rendement avec un risque de 3 sur 7",
        "Non : son profil de croissance appelle une part d'actions plus élevée",
        "Non : il est fumeur, donc classé en risque aggravé",
        "Oui, mais seulement pour un horizon de plus de dix ans"
      ],
      answer: [0],
      explain: "C'est Dominik qui a le profil « croissance » ; pour lui, le même fonds serait prudent — il détient d'ailleurs déjà 50 000 fr. en fonds d'actions SMI. Le barème écrit « Christian », troisième coquille de noms de la série."
    }),
    q({
      id: 'vo314', chap: 'c12', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Privilège successoral, contenu de la réponse',
      q: "Que faut-il dire du privilège successoral de l'assurance vie ?",
      choices: [
        "Le capital n'entre pas dans la masse successorale",
        "Il peut être versé directement, sans attendre la liquidation de la succession",
        "Les proches désignés le reçoivent même s'ils répudient l'héritage",
        "Il échappe à toute imposition"
      ],
      answer: [0, 1, 2],
      explain: "La fiscalité est une question distincte. Le privilège vaut pour les descendants successibles, le conjoint, les parents, les grands-parents et les frères et sœurs désignés comme bénéficiaires."
    }),
    q({
      id: 'vo315', chap: 'c12', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Indépendant, assurances obligatoires',
      q: "Quelles assurances sont obligatoires pour un indépendant en raison individuelle ?",
      choices: [
        "L'AVS, l'AI et les APG",
        "L'assurance-maladie selon la LAMal",
        "L'inclusion du risque accident, dans la LAMal ou par une assurance accidents",
        "La prévoyance professionnelle selon la LPP",
        "L'assurance-chômage"
      ],
      answer: [0, 1, 2],
      explain: "La LPP lui est seulement ouverte à titre facultatif, et l'assurance-chômage lui est entièrement fermée : il ne cotise pas et ne peut pas s'y assurer, même volontairement."
    }),
    q({
      id: 'vo316', chap: 'c12', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Indépendant, différences avec le salarié',
      q: "Qu'est-ce qui distingue l'indépendant du salarié pour l'AVS, l'AI, les APG et l'AC ?",
      choices: [
        "Les taux de cotisation ne sont pas les mêmes",
        "L'indépendant paie 100 % de ses cotisations, le salarié seulement 50 %",
        "L'indépendant ne paie pas de cotisations à l'assurance-chômage",
        "L'indépendant ne cotise pas aux APG"
      ],
      answer: [0, 1, 2],
      explain: "Il cotise bien aux APG, comme à l'AVS et à l'AI. Le barème dégressif des indépendants adoucit la charge des petits revenus, mais il paie seul l'intégralité de ses cotisations."
    }),
    q({
      id: 'vo317', chap: 'c12', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Indépendant, assurances recommandées',
      q: "Quelles assurances de personnes un indépendant devrait-il souscrire selon ses besoins et ses possibilités ?",
      choices: [
        "Des indemnités journalières en cas de maladie et d'accident",
        "Une assurance-accidents facultative",
        "La prévoyance professionnelle facultative",
        "Le pilier 3a, au montant maximal avec ou sans caisse de pension"
      ],
      answer: [0, 1, 2, 3],
      explain: "Les indemnités journalières viennent en premier : c'est la perte de gain qui met une raison individuelle en danger le plus vite. Le 3a dépend ensuite de l'existence ou non d'une caisse de pension."
    }),
    q({
      id: 'vo318', chap: 'c12', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Un indépendant réalise un revenu de 100 000 fr. et n'est affilié à aucune caisse de pension.",
      theme: 'Pilier 3a, déduction de l\'indépendant',
      q: "Quel montant peut-il déduire au titre de la prévoyance liée ?",
      choices: ["20 000 fr.", "7 373 fr.", "36 864 fr.", "10 000 fr."],
      answer: [0],
      explain: "20 % de son revenu, soit 20 000 fr., ce qui reste sous le plafond absolu de 36 864 fr. en 2027. Avec une caisse de pension, le maximum tomberait à 7 373 fr."
    }),
    q({
      id: 'vo319', chap: 'c12', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'AVS, ajournement de la rente',
      q: "Quelles sont les règles de l'ajournement de la rente AVS ?",
      choices: [
        "L'ajournement est possible jusqu'à 70 ans",
        "Il peut être demandé au mois",
        "La rente augmente selon le nombre d'années et de mois d'ajournement",
        "Il est réservé aux assurés ayant une carrière complète"
      ],
      answer: [0, 1, 2],
      explain: "Aucune condition de carrière n'est exigée. Depuis AVS 21, l'ajournement peut en outre être partiel, entre 20 % et 80 % de la rente — une souplesse symétrique de celle de l'anticipation."
    }),
    q({
      id: 'vo320', chap: 'c12', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Fiscalité des prestations LPP',
      q: "Comment chaque forme de prestation de la caisse de pension est-elle imposée ?",
      cols: ['Séparément des autres revenus, à un taux préférentiel', 'À 100 % comme un revenu'],
      rows: [
        "Le versement en capital",
        "Le versement en rente"
      ],
      answer: [0, 1],
      explain: "Cette différence commande tout le conseil sur le choix rente ou capital. Elle vaut aussi pour le pilier 3a, dont le capital est imposé séparément à un taux réduit au moment du retrait."
    }),
    q({
      id: 'vo321', chap: 'c12', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LPP, conséquences d\'un rachat',
      q: "Quelles sont les conséquences d'un rachat dans la caisse de pension ?",
      choices: [
        "Les cotisations versées sont déductibles du revenu imposable de l'année du rachat",
        "L'avoir de vieillesse augmente, donc la rente de vieillesse aussi",
        "Les rentes en cas d'incapacité de gain augmentent, en primauté des cotisations",
        "Le capital au décès est automatiquement doublé"
      ],
      answer: [0, 1, 2],
      explain: "Attention toutefois au règlement : chez EIGER, l'avoir provenant de rachats est géré séparément et n'entre pas dans le calcul des prestations de survivants et d'invalidité. Le règlement prime toujours."
    }),
    q({
      id: 'vo322', chap: 'c12', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Pilier 3b, durée minimale des assurances vie qualifiées',
      q: "Quelle durée minimale le barème exige-t-il pour qu'une assurance vie qualifiée du pilier 3b soit exonérée d'impôt sur le revenu à l'échéance ?",
      choices: ["Dix ans", "Cinq ans", "Quinze ans", "Trois ans"],
      answer: [0],
      explain: "C'est une condition propre aux contrats liés à des fonds, qui s'ajoute aux exigences usuelles de la prime unique : cinq ans de rapport contractuel, bénéficiaire de 60 ans révolus, contrat conclu avant 66 ans."
    }),
    q({
      id: 'vo323', chap: 'c12', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LPP, exemples de prestations surobligatoires',
      q: "Quels exemples concrets de prestations surobligatoires le barème accepte-t-il ?",
      choices: [
        "L'élargissement du cercle des assurés",
        "L'augmentation des prestations en cas de décès et d'invalidité",
        "La prise en charge d'une plus grande partie des primes par l'employeur",
        "L'application du taux de conversion minimal de 6,8 %"
      ],
      answer: [0, 1, 2],
      explain: "Le taux de conversion minimal est au contraire une règle du régime obligatoire, qui ne s'applique pas au surobligatoire. L'expert demande explicitement trois exemples : citez ceux du dossier."
    }),
    q({
      id: 'vo324', chap: 'c12', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LBA, objectif de la loi',
      q: "Quel est l'objectif de la loi sur le blanchiment d'argent ?",
      choices: [
        "Empêcher que des fonds d'origine criminelle ne soient introduits dans le circuit économique légal",
        "Garantir la transparence fiscale entre États",
        "Protéger les données personnelles des clients",
        "Surveiller la solvabilité des assureurs"
      ],
      answer: [0],
      explain: "C'est la formulation exacte attendue par le barème. La transparence fiscale entre États relève de l'EAR, la protection des données de la LPD, et la solvabilité des assureurs de la LSA."
    }),
    q({
      id: 'vo325', chap: 'c12', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'LBA, valeurs patrimoniales visées',
      q: "Quels types de valeurs patrimoniales la LBA vise-t-elle ?",
      choices: [
        "Celles provenant d'activités criminelles",
        "Celles provenant d'infractions fiscales qualifiées, au-delà de 300 000 fr.",
        "Celles destinées au financement du terrorisme",
        "Celles détenues à l'étranger sans déclaration"
      ],
      answer: [0, 1, 2],
      explain: "Trois catégories, et trois seulement. Le seuil de 300 000 fr. porte sur les impôts soustraits par période fiscale, et non sur le montant des valeurs elles-mêmes."
    }),
    q({
      id: 'vo326', chap: 'c12', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'LBA, application aux piliers 3a et 3b',
      q: "Quelles obligations la LBA impose-t-elle selon le pilier ?",
      cols: ['Hors du champ d\'application de la loi', 'Identification du preneur au-delà de 15 000 fr. de primes sur cinq ans'],
      rows: [
        "Une solution du pilier 3a",
        "Une assurance vie individuelle du pilier 3b avec composante épargne"
      ],
      answer: [0, 1],
      explain: "Le seuil se calcule par contrat et sur une période de cinq ans. Le couple Imhof-Salamin envisageant un versement unique en 3b avec 360 000 fr. disponibles, il est franchi d'emblée."
    }),
    q({
      id: 'vo327', chap: 'c12', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Aspects juridiques, à quoi correspond chaque sigle',
      q: "À quel texte chaque obligation se rattache-t-elle ?",
      cols: ['LSA', 'FATCA', 'EAR', 'LPD'],
      rows: [
        "Le devoir d'information de l'intermédiaire et la feuille d'information de base",
        "L'exclusion des personnes assujetties à l'impôt aux États-Unis",
        "L'échange automatique de renseignements fiscaux entre États partenaires",
        "Le devoir d'information lors de la collecte et l'annonce des violations de données"
      ],
      answer: [0, 1, 2, 3],
      explain: "Les cinq sigles arrivent dans la même question de l'expert. FATCA se lit noir sur blanc dans la feuille d'information de base du fonds Eiger, qui exclut la vente aux personnes américaines."
    }),
    q({
      id: 'vo328', chap: 'c12', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LSA, article 45',
      q: "Que doit contenir le document fondé sur l'art. 45 LSA que le candidat joint à son dossier ?",
      choices: [
        "L'identité et l'adresse de l'intermédiaire, son statut lié ou non lié, les assureurs pour lesquels il travaille, qui répond des manquements, le traitement des données et sa rémunération",
        "Le détail des primes et des prestations de l'offre",
        "Les conditions générales de l'assureur retenu",
        "Le profil de risque du client et sa signature"
      ],
      answer: [0],
      explain: "C'est le devoir d'information de l'intermédiaire, à remettre avant la conclusion. La check-list des experts exige qu'il soit « personnalisé » : il doit porter les coordonnées et le statut du candidat."
    }),
    q({
      id: 'vo329', chap: 'c12', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'LPD, entrée en vigueur',
      q: "Depuis quand la loi révisée sur la protection des données est-elle en vigueur ?",
      choices: ["Le 1er septembre 2023", "Le 1er janvier 2022", "Le 1er janvier 2024", "Le 1er juillet 2021"],
      answer: [0],
      explain: "Elle renforce le devoir d'information lors de la collecte, le droit d'accès, la sécurité des données et l'annonce des violations. Une partie de ces obligations se retrouve dans le devoir d'information de l'art. 45 LSA."
    }),
    q({
      id: 'vo330', chap: 'c12', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Cas Imhof-Salamin, conséquences du passage à l\'indépendance',
      q: "Qu'Alain perdrait-il en reprenant le bureau d'architecture comme indépendant ?",
      choices: [
        "Sa caisse Bergen, la LAA obligatoire et tout droit aux prestations de chômage",
        "Sa caisse Bergen seulement",
        "La LAA obligatoire seulement",
        "Rien : son statut de prévoyance serait maintenu"
      ],
      answer: [0],
      explain: "Soit 21 661 fr. de rente de vieillesse probable, 33 840 fr. de rente d'invalidité, 20 304 fr. de rente de partenaire pour Dominik et 158 079 fr. de capital décès. Chiffrer cette perte est le meilleur argument de conseil du cas."
    })
  );
})();
