/* =============================================================
   AFA – Module 5, Vie et prévoyance
   Questions, septième série — chapitre c6, assurance vie

   Bases légales, bénéficiaires et clause standard, les trois
   grandes formes, la conclusion du contrat et ses trois étapes,
   les quatre privilèges de l'assurance vie, capital constant ou
   décroissant, et les quatre axes des rentes de vieillesse.
   ============================================================= */
(function () {
  const M = (window.AFA_MODULES || []).find(x => x.id === 'm5');
  if (!M) return;
  const q = (o) => Object.assign({ lvl: 'off', chap: 'c6' }, o);
  const VF = ['Vrai', 'Faux'];

  M.questions.push(

    /* ───────── Bases légales ───────── */
    q({
      id: 'v6101', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, bases légales',
      q: "Quelle loi règle chacun de ces aspects de l'assurance vie ?",
      cols: ['LCA', 'LPP', 'LSA', 'Code civil'],
      rows: [
        "Les rapports juridiques entre le client et l'assureur",
        "Les avantages fiscaux du pilier 3a",
        "Les exigences supplémentaires sur la distribution des assurances vie qualifiées",
        "Les règles successorales applicables aux prestations en cas de décès"
      ],
      answer: [0, 1, 2, 3],
      explain: "Six lois en tout : il faut y ajouter la législation fiscale de la Confédération et des cantons, et la LBA, qui impose un devoir de diligence quant à l'acceptation des fonds pour les assurances de capitaux du pilier 3b."
    }),
    q({
      id: 'v6102', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, successions',
      q: "Dans quelle partie du code civil les règles successorales applicables à l'assurance vie se trouvent-elles ?",
      choices: ["Au Livre 5e", "Au Livre 1er", "Au Livre 3e", "Au Livre 4e"],
      answer: [0],
      explain: "L'assurance vie couvrant le risque de décès, les successions y ont nécessairement un rôle à jouer. C'est d'ailleurs sur ce terrain que se jouent les privilèges en droit successoral, l'un des quatre avantages du produit."
    }),
    q({
      id: 'v6103', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, portée d\'une modification des CGA',
      q: "À qui s'appliquent les nouvelles dispositions lorsqu'un assureur modifie ses CGA ou ses CPA ?",
      choices: [
        "Aux nouveaux contrats uniquement : un contrat signé il y a vingt ans reste régi par les conditions de l'époque",
        "À tous les contrats, dès leur prochaine échéance annuelle",
        "À tous les contrats, après accord écrit du preneur",
        "Aux contrats de moins de cinq ans seulement"
      ],
      answer: [0],
      explain: "L'assureur est tenu de fournir la prestation convenue pendant toute la durée, souvent vingt ou trente ans : il n'a la possibilité ni de se départir du contrat ni de le modifier avant terme."
    }),
    q({
      id: 'v6104', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, devoir de diligence LBA',
      q: "Sur quoi porte le devoir de diligence que la LBA impose aux assureurs vie ?",
      choices: [
        "L'acceptation des fonds pour les assurances de capitaux du pilier 3b",
        "Le calcul des primes de risque",
        "La publicité des produits",
        "Le placement des réserves mathématiques"
      ],
      answer: [0],
      explain: "Concrètement, l'assureur doit vérifier l'authenticité des documents du preneur d'assurance et du bénéficiaire lors de l'examen de la proposition. Une assurance de capitaux peut servir à blanchir : d'où ce contrôle."
    }),

    /* ───────── Bénéficiaires ───────── */
    q({
      id: 'v6105', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, destinataire selon le type de prestation',
      q: "Qui reçoit la prestation dans chaque cas ?",
      cols: ['Le bénéficiaire désigné, encore en vie', 'Le preneur d\'assurance, presque toujours'],
      rows: [
        "Une prestation déclenchée par le décès de l'assuré",
        "Une prestation dépendant de la survie de l'assuré à l'échéance du contrat"
      ],
      answer: [0, 1],
      explain: "Dans les deux cas, le preneur peut en avoir disposé autrement. La distinction compte parce qu'elle commande la clause bénéficiaire : en cas de vie, désigner un tiers est l'exception."
    }),
    q({
      id: 'v6106', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, liberté de désignation du bénéficiaire',
      q: "Qui le preneur d'une assurance du pilier 3b peut-il désigner comme bénéficiaire ?",
      choices: [
        "Son conjoint, son compagnon ou sa compagne de vie",
        "Ses enfants et petits-enfants",
        "Un associé en affaires ou un ami",
        "Une personne morale, comme une organisation caritative",
        "Uniquement ses héritiers légaux"
      ],
      answer: [0, 1, 2, 3],
      explain: "La liberté est en principe totale dans la prévoyance libre. Elle est en revanche limitée par les dispositions légales dans la prévoyance liée du pilier 3a — c'est l'une des contreparties de l'avantage fiscal."
    }),
    q({
      id: 'v6107', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, clause bénéficiaire standard',
      q: "Quel est l'ordre de la clause bénéficiaire standard d'une assurance risque décès du pilier 3b ?",
      cols: ['1er rang', '2e rang', '3e rang', '4e rang'],
      rows: [
        "Le conjoint survivant",
        "À défaut, les enfants",
        "À défaut, les parents",
        "Puis les frères et sœurs"
      ],
      answer: [0, 1, 2, 3],
      explain: "Les autres héritiers viennent au cinquième rang. Cette clause figure en principe dans toutes les propositions d'assurance vie et fait foi si le preneur n'en a pas disposé autrement."
    }),
    q({
      id: 'v6108', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Pilier 3a, assouplissement de la désignation des bénéficiaires',
      q: "Quelle nouveauté entre en vigueur début juin 2027 pour les titulaires d'un compte du pilier 3a ?",
      choices: [
        "Ils pourront désigner leurs enfants comme premiers bénéficiaires, même s'ils sont mariés ou en partenariat enregistré",
        "Ils pourront désigner une personne morale comme bénéficiaire",
        "Ils pourront retirer leur capital sans condition d'âge",
        "Ils pourront cumuler deux comptes auprès du même établissement"
      ],
      answer: [0],
      explain: "Cette souplesse nouvelle permet de tenir compte des familles recomposées. C'est une modification toute récente du régime de la prévoyance liée : la date est très probablement testable."
    }),

    /* ───────── Les trois grandes formes ───────── */
    q({
      id: 'v6109', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, les trois grandes formes',
      q: "À quelle famille chacun de ces contrats appartient-il ?",
      cols: ['Assurance de risque', 'Assurance de capitaux', 'Assurance de rentes viagères'],
      rows: [
        "Une assurance pour incapacité de gain",
        "Une assurance mixte avec part d'épargne",
        "Une rente de vieillesse achetée par prime unique",
        "Une assurance risque décès sur deux têtes"
      ],
      answer: [0, 1, 2, 0],
      explain: "Les assurances de capitaux sont aussi appelées assurances constitutives de capital : elles comprennent une partie épargne et très souvent une partie risque décès. Les assurances de risque, elles, n'ont aucune valeur d'épargne."
    }),
    q({
      id: 'v6110', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, assurance additionnelle de libération des primes',
      q: "Que garantit l'assurance additionnelle de libération du paiement des primes ?",
      choices: [
        "Que l'assureur paie les primes à la place de l'assuré devenu incapable de gagner sa vie, de sorte que l'assurance principale ne s'éteint pas",
        "Que les primes sont remboursées à l'échéance du contrat",
        "Que les primes ne seront pas augmentées pendant la durée du contrat",
        "Que l'assuré peut suspendre le paiement des primes à sa guise"
      ],
      answer: [0],
      explain: "C'est l'assurance additionnelle qu'il ne faut jamais oublier : sans elle, l'invalidité ferait tomber la prévoyance au moment précis où elle devient indispensable. La plupart des assurances vie la prévoient en complément."
    }),
    q({
      id: 'v6111', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance de capitaux, double prestation',
      q: "Qui reçoit la prestation d'une assurance de capitaux dans chaque cas ?",
      cols: ['Le preneur ou le bénéficiaire désigné dans la police', 'Le bénéficiaire désigné pour le cas de décès'],
      rows: [
        "L'assuré est en vie à la fin du contrat",
        "L'assuré décède en cours d'assurance"
      ],
      answer: [0, 1],
      explain: "Les deux composantes du contrat se déclenchent dans des circonstances opposées, et ne versent jamais ensemble. C'est ce qui fait de l'assurance de capitaux un produit à la fois d'épargne et de prévoyance."
    }),
    q({
      id: 'v6112', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance de rentes, notion de restitution',
      q: "Qu'appelle-t-on la restitution dans une assurance de rentes viagères ?",
      choices: [
        "Le remboursement au bénéficiaire du capital restant, lorsque l'assuré décède avant de l'avoir épuisé",
        "Le remboursement des primes en cas de résiliation anticipée",
        "La restitution des excédents accumulés",
        "Le remboursement de la prime unique si l'assuré renonce dans les quatorze jours"
      ],
      answer: [0],
      explain: "Elle porte sur la partie du capital qui n'avait pas encore été utilisée au décès, conformément aux conventions de la police et des CGA. C'est l'un des quatre axes de variation des rentes de vieillesse."
    }),

    /* ───────── Conclusion du contrat ───────── */
    q({
      id: 'v6113', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, délai de réponse de l\'assureur',
      q: "De combien de temps l'assureur dispose-t-il pour faire connaître sa décision ?",
      cols: ['14 jours', '4 semaines'],
      rows: [
        "Une proposition ordinaire",
        "Une proposition pour laquelle un examen médical est exigé"
      ],
      answer: [0, 1],
      explain: "Le délai est prolongé pour laisser le temps à l'examen et à son interprétation. Passé ce délai, le proposant n'est plus lié par sa proposition."
    }),
    q({
      id: 'v6114', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, obligation du proposant',
      q: "Qu'est-ce que la LCA impose au proposant lors de l'envoi de sa proposition ?",
      choices: [
        "Communiquer par écrit toutes les informations importantes pour l'évaluation du risque, de manière précise et conforme à la vérité",
        "Joindre un certificat médical dans tous les cas",
        "Déclarer uniquement les maladies dont il souffre au moment de la proposition",
        "Fournir une attestation de son employeur"
      ],
      answer: [0],
      explain: "Pour les assurances sur la vie, l'état de santé de l'assuré est particulièrement important, mais sa situation économique l'est tout autant. Une réponse inexacte expose à la réticence et à ses conséquences."
    }),
    q({
      id: 'v6115', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, seuil de l\'examen médical',
      q: "À partir de quelle somme assurée un examen médical est-il en général exigé dans une assurance risque décès ?",
      choices: ["Environ 250 000 fr.", "Environ 100 000 fr.", "Environ 50 000 fr.", "Environ 500 000 fr."],
      answer: [0],
      explain: "La limite dépend du type d'assurance et de la politique de l'entreprise. En dessous, l'assureur s'en tient aux déclarations écrites du proposant — ce qui rend l'exactitude de ces déclarations d'autant plus déterminante."
    }),
    q({
      id: 'v6116', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, réserve, exclusion et surprime',
      q: "À quelle modalité d'acceptation chaque description correspond-elle ?",
      cols: ['Réserve', 'Exclusion', 'Surprime'],
      rows: [
        "Temporaire et conditionnelle : par exemple qu'une maladie ne se déclare pas dans les cinq premières années",
        "Un certain risque n'est pas couvert pendant toute la durée du contrat",
        "Un supplément de prime pour un risque de santé prévisible, sans rien retirer de la couverture"
      ],
      answer: [0, 1, 2],
      explain: "Les trois peuvent se combiner, et l'assureur peut aussi accepter sans condition ou refuser purement et simplement. La nuance à retenir : la réserve est temporaire, l'exclusion est définitive, la surprime ne touche pas à l'étendue de la couverture."
    }),
    q({
      id: 'v6117', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, caractère de l\'analyse de la proposition',
      q: "Quel caractère l'analyse médicale et économique de la proposition revêt-elle ?",
      choices: [
        "Un caractère actuariel",
        "Un caractère purement administratif",
        "Un caractère contractuel",
        "Un caractère judiciaire"
      ],
      answer: [0],
      explain: "Elle sert à situer le risque par rapport aux tables de mortalité et d'invalidité sur lesquelles la prime est construite. C'est pourquoi la surassurance et les indices d'une intention de profiter injustement de l'assurance sont examinés : ce sont des risques subjectifs."
    }),

    /* ───────── Les quatre avantages ───────── */
    q({
      id: 'v6118', type: 'multi', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, les quatre avantages propres',
      q: "Quels avantages distinguent l'assurance vie des autres instruments de prévoyance et de placement ?",
      choices: [
        "Des privilèges en droit successoral",
        "Des privilèges en droit des poursuites",
        "Des privilèges fiscaux",
        "La sécurité du produit et des placements",
        "La garantie d'un rendement supérieur à celui des banques"
      ],
      answer: [0, 1, 2, 3],
      explain: "Les privilèges fiscaux tiennent à l'appartenance de l'assurance vie aux deux prévoyances, celle du pilier 3a et celle du 3b. Aucun rendement supérieur n'est promis : seul le taux technique est garanti, pas les excédents."
    }),
    q({
      id: 'v6119', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, privilège en droit successoral',
      q: "Le privilège en droit successoral : vrai ou faux ?",
      cols: VF,
      rows: [
        "Les héritiers héritent automatiquement de la fortune comme des dettes du défunt.",
        "Ils peuvent répudier la succession pour échapper aux dettes.",
        "La renonciation à la succession n'affecte pas les assurances vie.",
        "Le privilège vaut pour n'importe quel bénéficiaire désigné."
      ],
      answer: [0, 0, 0, 1],
      explain: "Le privilège ne joue qu'en faveur du conjoint survivant, des enfants ou petits-enfants, des parents, et des frères et sœurs. Un ami ou une personne morale désignés comme bénéficiaires n'en profitent pas."
    }),
    q({
      id: 'v6120', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "M. Rostand meurt en laissant une femme, deux enfants et des dettes dépassant largement son avoir. Sa femme et ses enfants répudient la succession, et l'office des poursuites se saisit de ses biens.",
      theme: 'Assurance vie, privilège successoral, cas pratique',
      q: "Qu'advient-il de l'assurance vie conclue en leur faveur ?",
      choices: [
        "Elle est le seul bien qui ne sera pas réalisé : ils recevront la somme d'assurance immédiatement après le décès",
        "Elle tombe dans la masse comme les autres biens, la succession ayant été répudiée",
        "Elle est réalisée, mais la moitié revient aux bénéficiaires",
        "Elle est bloquée jusqu'à la clôture de la liquidation"
      ],
      answer: [0],
      explain: "Le privilège produit tout son effet dans ce cas de figure : répudier la succession ne fait pas perdre la prestation d'assurance. C'est l'argument le plus concret du produit pour un indépendant endetté."
    }),
    q({
      id: 'v6121', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurances vie qualifiées, publicité',
      q: "La publicité pour une assurance vie qualifiée : vrai ou faux ?",
      cols: VF,
      rows: [
        "Elle doit être clairement identifiable comme telle.",
        "Elle doit mentionner la feuille d'information de base et la manière de l'obtenir.",
        "Son contenu doit concorder avec celui de la feuille d'information de base.",
        "Elle peut tenir lieu de feuille d'information de base si elle en reprend les cinq indications."
      ],
      answer: [0, 0, 0, 1],
      explain: "La feuille doit au contraire constituer un document à part entière, clairement distinct du matériel publicitaire. Celui qui y fournit des indications trompeuses répond du dommage ainsi causé, selon l'art. 39g LSA."
    }),
    q({
      id: 'v6122', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Poursuites, voie applicable selon le débiteur',
      q: "Quelle voie de poursuite s'applique à chaque débiteur ?",
      cols: ['Poursuite par voie de saisie', 'Poursuite par voie de faillite'],
      rows: [
        "Une personne privée",
        "Une entreprise"
      ],
      answer: [0, 1],
      explain: "Dans le premier cas les valeurs patrimoniales sont saisies, dans le second elles tombent dans la masse en faillite. Le privilège de la LCA protège la police dans les deux situations, lorsque ses conditions sont remplies."
    }),

    /* ───────── Crédit et nantissement ───────── */
    q({
      id: 'v6123', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, prêt sur police et nantissement',
      q: "À quelle opération chaque description correspond-elle ?",
      cols: ['Prêt sur police', 'Nantissement de la police'],
      rows: [
        "Le prêteur est l'assureur lui-même",
        "Le prêteur est un tiers, typiquement une banque",
        "La police ne fait que garantir le crédit ouvert",
        "L'assuré paie des intérêts en plus de ses primes"
      ],
      answer: [0, 1, 1, 0],
      explain: "Dans les deux cas, la prestation finale est amputée d'autant. Lorsque la prestation devient exigible, l'argent revient au créancier gagiste en remboursement du crédit — c'est tout le sens du gage."
    }),
    q({
      id: 'v6124', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, condition du prêt sur police',
      q: "Quel type d'assurance vie permet de contracter un prêt sur police ?",
      choices: [
        "Une assurance du pilier 3b comportant une composante d'épargne",
        "Une assurance risque décès pur",
        "Une assurance pour incapacité de gain",
        "Toute assurance vie, quelle que soit sa forme"
      ],
      answer: [0],
      explain: "Il faut un capital accumulé pour qu'il y ait quelque chose à prêter : une assurance de risque pur n'a pas de valeur de rachat. Le prêt est garanti par la police elle-même."
    }),

    /* ───────── Capital constant ou décroissant ───────── */
    q({
      id: 'v6125', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Risque décès, capital constant ou décroissant',
      q: "Quelle forme convient à chaque besoin ?",
      cols: ['Capital constant', 'Capital décroissant'],
      rows: [
        "Le besoin de fortune du bénéficiaire reste le même pendant toute la durée du contrat",
        "Le besoin du bénéficiaire diminue régulièrement",
        "Le preneur veut en outre économiser sur ses primes"
      ],
      answer: [0, 1, 1],
      explain: "La leçon de méthode tient en une phrase : la courbe de l'assurance épouse la courbe du besoin. Le capital décroissant diminue d'année en année d'un même montant, convenu à la conclusion du contrat."
    }),
    q({
      id: 'v6126', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "Les époux Brand ont deux enfants de 5 et 6 ans. M. Brand est indépendant ; sa femme tient le ménage et envisage un retour à la vie professionnelle quand les enfants auront 12 ans. Il veut protéger les siens jusqu'à ce que ses enfants aient 25 ans.",
      theme: 'Risque décès, choix du capital constant',
      q: "Quelle forme leur convient, et pourquoi ?",
      choices: [
        "Un capital constant : le besoin de Mme Brand sera bref, mais celui des enfants ira plutôt croissant",
        "Un capital décroissant : le besoin diminue à mesure que les enfants grandissent",
        "Un capital décroissant : Mme Brand va retravailler",
        "Une assurance de capitaux mixte, pour cumuler épargne et protection"
      ],
      answer: [0],
      explain: "Le raisonnement ne suit pas l'intuition : statistiquement, le coût d'un enfant augmente avec l'âge — formation, logement. La décroissance serait donc à contretemps du besoin réel."
    }),
    q({
      id: 'v6127', type: 'single', pts: 2, cx: 'Moyenne',
      ctx: "M. et Mme Hess, tous deux actifs, achètent une maison 500 000 fr. et contractent une hypothèque de 350 000 fr. qu'ils comptent ramener à 200 000 fr. en dix ans.",
      theme: 'Risque décès, calcul du capital décroissant',
      q: "De combien la somme d'assurance doit-elle décroître chaque année ?",
      choices: ["15 000 fr.", "20 000 fr.", "35 000 fr.", "10 000 fr."],
      answer: [0],
      explain: "(350 000 − 200 000) ÷ 10 = 15 000 fr. par année, exactement le rythme de l'amortissement. Si l'un d'eux décède entre-temps, la charge resterait trop lourde pour le survivant : l'assurance épouse donc la courbe de la dette."
    }),

    /* ───────── Rentes de vieillesse ───────── */
    q({
      id: 'v6128', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Rentes de vieillesse, les quatre axes de variation',
      q: "À quel axe de variation chaque couple d'options se rattache-t-il ?",
      cols: ['Début du versement', 'Durée du versement', 'Personnes assurées', 'Restitution'],
      rows: [
        "Rente immédiate ou rente différée",
        "Rente viagère ou rente temporaire",
        "Une tête ou deux têtes",
        "Avec ou sans restitution"
      ],
      answer: [0, 1, 2, 3],
      explain: "Les quatre axes se combinent librement. « Une rente viagère différée sur deux têtes avec restitution » n'est pas du jargon : c'est une position sur chacun des quatre, qu'il suffit de reconstruire à partir du besoin du client."
    }),
    q({
      id: 'v6129', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Rentes de vieillesse, mécanisme de base',
      q: "Que fait l'assureur du capital qu'il encaisse pour financer une rente de vieillesse ?",
      choices: [
        "Il l'affecte à la réserve mathématique, à partir de laquelle les rentes seront payées",
        "Il le place dans un fonds de garantie",
        "Il le verse sur un compte d'épargne au nom de l'assuré",
        "Il le répartit entre tous les rentiers de son portefeuille"
      ],
      answer: [0],
      explain: "Le preneur achète ses rentes : il doit fournir le capital pour les financer, et ce prix d'achat devient la réserve mathématique. Le mécanisme est le même quelles que soient les variantes choisies."
    }),
    q({
      id: 'v6130', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Rentes temporaires, raison d\'être',
      q: "Pourquoi conclut-on une rente de vieillesse temporaire plutôt que viagère ?",
      choices: [
        "Notamment pour se constituer un pont financier jusqu'à l'ouverture du droit aux prestations AVS et PP",
        "Parce que la loi interdit les rentes viagères avant l'âge de référence",
        "Parce qu'elle coûte moins cher à capital égal",
        "Parce qu'elle garantit la restitution du capital"
      ],
      answer: [0],
      explain: "L'autre raison est l'allongement de l'espérance de vie, qui a fortement renchéri le prix des rentes viagères : le capital à verser est bien plus élevé qu'il y a vingt ans pour la même rente."
    }),
    q({
      id: 'v6131', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Rentes de vieillesse, comparaison temporaire et viagère',
      q: "À capital égal, comment une rente temporaire se compare-t-elle à une rente viagère ?",
      choices: [
        "Elle est plus élevée, le même capital étant réparti sur moins d'années",
        "Elle est plus faible, la garantie de durée étant moins bonne",
        "Elle est identique, seule la durée changeant",
        "Elle est plus élevée, mais seulement après 80 ans"
      ],
      answer: [0],
      explain: "D'où la stratégie moderne : concentrer le revenu sur les années où l'on peut encore en profiter, plutôt que de l'étaler jusqu'à 95 ans. Beaucoup de gens planifient aujourd'hui une vie active jusqu'à 80 ans, projets de voyages compris."
    }),
    q({
      id: 'v6132', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Rentes de vieillesse, avec ou sans restitution',
      q: "À quelle variante chaque caractéristique correspond-elle ?",
      cols: ['Avec restitution', 'Sans restitution'],
      rows: [
        "Au décès, le capital restant échoit aux bénéficiaires ou aux héritiers",
        "Pour un capital de départ identique, la rente est un peu plus élevée",
        "Elle convient aux personnes qui ne veulent pas désigner de bénéficiaires",
        "Elle est le plus souvent choisie par les personnes qui ont des proches"
      ],
      answer: [0, 1, 1, 0],
      explain: "La restitution n'est pas gratuite : elle se paie en rente plus basse. C'est un arbitrage pur entre profiter du capital de son vivant et en laisser à ses proches — la question de conseil à poser frontalement au client."
    }),
    q({
      id: 'v6133', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Rentes sans restitution, effet de la longévité',
      q: "Quel est l'effet d'une longue vie sur une rente sans restitution ?",
      choices: [
        "L'assuré épuise son capital et continue de toucher sa rente : l'opération lui est favorable",
        "La rente est réduite une fois le capital épuisé",
        "L'assuré doit verser un capital complémentaire",
        "La rente devient temporaire"
      ],
      answer: [0],
      explain: "C'est le principe même de la rente viagère : l'assureur supporte le risque de longévité. L'inverse vaut pour l'assuré qui décède tôt, puisqu'aucun capital restant n'est remboursé — d'où l'arbitrage avec la restitution."
    }),
    q({
      id: 'v6134', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Rentes sur deux têtes, règle de base',
      q: "Jusqu'à quand une rente sur deux têtes est-elle versée, sauf convention contraire ?",
      choices: [
        "Aussi longtemps que l'une des deux personnes assurées vit",
        "Jusqu'au premier décès",
        "Jusqu'au décès de la personne la plus âgée",
        "Pendant une durée fixée au contrat"
      ],
      answer: [0],
      explain: "Le contrat peut cependant prévoir que la rente sera réduite au premier décès, ce qui tient compte de la baisse des besoins du survivant et permet une rente initiale plus élevée. Cette forme convient aux couples mariés comme à ceux qui vivent en union libre."
    }),

    /* ───────── Divers ───────── */
    q({
      id: 'v6135', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, taux technique et excédents',
      q: "Qu'est-ce qui est garanti dans une assurance vie classique, et qu'est-ce qui ne l'est pas ?",
      choices: [
        "Le taux technique est garanti pour toute la durée du contrat ; les excédents ne le sont pas",
        "Les excédents sont garantis, le taux technique est révisable chaque année",
        "Les deux sont garantis pour toute la durée du contrat",
        "Ni l'un ni l'autre ne sont garantis"
      ],
      answer: [0],
      explain: "C'est la phrase qui résume toute la promesse du produit : un plancher sûr, et un bonus incertain par-dessus. Le client n'a donc pas à craindre les fluctuations du marché sur la part garantie."
    }),
    q({
      id: 'v6136', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, assurance sur deux têtes et sur la vie d\'autrui',
      q: "Qu'est-ce qui distingue une assurance sur deux têtes d'une assurance sur la vie d'autrui ?",
      choices: [
        "La première assure deux personnes ; la seconde dissocie le preneur d'assurance et la personne assurée",
        "La première est toujours une assurance de capitaux",
        "La seconde exige le consentement écrit du bénéficiaire",
        "Il n'y a aucune différence : ce sont deux noms pour la même opération"
      ],
      answer: [0],
      explain: "La confusion est fréquente parce que les deux situations font intervenir plus d'une personne. Dans l'assurance sur deux têtes, c'est en règle générale l'autre personne assurée, celle qui reste en vie, qui est bénéficiaire."
    }),
    q({
      id: 'v6137', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, assurance collective',
      q: "Qui conclut une assurance vie collective, et dans quel but ?",
      choices: [
        "Les entreprises ou leurs institutions de prévoyance, pour garantir la PP vieillesse, survivants et invalidité",
        "Les associations professionnelles, pour couvrir leurs membres indépendants",
        "Les particuliers, pour assurer plusieurs membres d'une même famille",
        "Les banques, pour garantir leurs crédits hypothécaires"
      ],
      answer: [0],
      explain: "C'est le domaine de la fondation collective, à distinguer de l'assurance vie individuelle, conclue surtout dans le cadre du 3e pilier. Les deux figurent pourtant dans la même gamme de produits des assureurs privés."
    }),
    q({
      id: 'v6138', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, à qui s\'adresse le risque décès',
      q: "À quel besoin chacune de ces situations correspond-elle ?",
      cols: ['Protéger la famille d\'une perte de revenu', 'Garantir une dette', 'Protéger une entreprise commune'],
      rows: [
        "Un indépendant sans 2e pilier, père de deux enfants",
        "Un couple qui vient de contracter une hypothèque",
        "Deux associés financièrement indépendants l'un de l'autre"
      ],
      answer: [0, 1, 2],
      explain: "Les trois usages coexistent, et le besoin détermine la forme : capital constant pour une famille, décroissant pour une hypothèque amortie, et assurance sur deux têtes pour des associés."
    }),
    q({
      id: 'v6139', type: 'single', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, décès d\'un conjoint non actif',
      q: "Pourquoi le décès d'un conjoint sans activité lucrative a-t-il des conséquences économiques ?",
      choices: [
        "Le survivant doit payer pour faire garder les enfants en bas âge",
        "Il perd sa rente de veuf ou de veuve de l'AVS",
        "Il doit rembourser les cotisations du conjoint non actif",
        "Il n'en a aucune : aucun revenu n'est perdu"
      ],
      answer: [0],
      explain: "C'est un besoin que les assurances sociales ignorent complètement, puisqu'elles raisonnent en perte de gain. L'assurance risque décès est le seul instrument qui le couvre."
    }),
    q({
      id: 'v6140', type: 'grid', pts: 2, cx: 'Moyenne',
      theme: 'Assurance vie, trois notions voisines à distinguer',
      q: "Quelle notion correspond à chaque définition ?",
      cols: ['Réserve mathématique', 'Valeur de rachat', 'Prime de risque'],
      rows: [
        "Le capital individuel constitué pour garantir la somme d'assurance à l'échéance",
        "Ce que le preneur reçoit s'il met fin à son contrat par anticipation",
        "La part de la prime qui finance le risque de décès ou d'invalidité"
      ],
      answer: [0, 1, 2],
      explain: "Les trois se rapportent à des moments différents du contrat : la réserve mathématique est une position comptable, la valeur de rachat un droit du preneur, la prime de risque un élément du prix. Une assurance de risque pur n'a ni réserve individuelle ni valeur de rachat."
    })
  );
})();
