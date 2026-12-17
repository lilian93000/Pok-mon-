/* =============================================================
   AFA – Module 5, Vie et prévoyance
   Examen ORAL du profil Vie — chapitres c10, c11 et c12

   Reconstitué à partir de la série 0 officielle « Module : Vie
   (examen oral) — Situation initiale » (15 pages), du questionnaire
   d'entretien avec ses critères d'évaluation, et de l'exemple
   d'appel d'offres du Circle « Vie ».

   Tous les chiffres du cas ont été recalculés et vérifiés : salaires
   assurés, rentes des certificats, totaux du graphique, lacunes et
   capital nécessaire. Les écarts et coquilles du support sont
   signalés là où ils apparaissent.

   Attention : la série 0 est construite sur la rente AVS maximale de
   2 520 fr. par mois. Nos autres chapitres utilisent les montants
   2027 (2 560 fr.). Les deux jeux de chiffres sont donnés.
   ============================================================= */
(function () {
  const M = (window.AFA_MODULES || []).find(x => x.id === 'm5');
  if (!M) return;
  const ch = (id) => M.chapters.find(c => c.id === id);
  const put = (id, sections) => { const c = ch(id); if (c) c.sections = (c.sections || []).concat(sections); };
  const set = (id, pts) => { const c = ch(id); if (c) c.keypoints = pts; };

  /* ═══════════════════════════════════════════════════════════
     c10 — Déroulement et barème
     ═══════════════════════════════════════════════════════════ */
  put('c10', [
    {
      h: "Ce que l'examen oral Vie est exactement",
      html: `<p>Le profil Vie se joue en deux épreuves : un examen écrit, et un <b>examen oral</b> de
      30 minutes mené par un expert. L'oral n'est pas un interrogatoire de connaissances : c'est un
      <b>entretien technique autour d'un cas client</b> que vous avez préparé vous-même pendant trois jours.</p>
      <p>L'expert vous pose des questions sur cinq terrains :</p>
      <ul>
        <li>la <b>situation de prévoyance</b> que vous avez préparée ;</li>
        <li>la ou les <b>solutions d'assurance</b> proposées, et la feuille d'information de base fournie
            concernant les contrats d'assurance-vie qualifiés ;</li>
        <li>des <b>thèmes généraux</b> relatifs aux connaissances spécialisées « Vie » ;</li>
        <li>la <b>situation personnelle</b> telle que décrite dans le document remis ;</li>
        <li>les <b>aspects juridiques</b> : LSA, LBA, FATCA, EAR, LPD.</li>
      </ul>
      <div class="tip">Les détails figurent dans le <b>profil de qualification</b> et dans le
      <b>règlement d'examen</b>, tous deux publiés sur le site de l'AFA.</div>`
    },
    {
      h: "Le travail préparatoire : trois jours, trois tâches",
      html: `<p>Vous disposez de <b>3 jours</b> pour réaliser le travail préparatoire, qui comprend
      exactement trois tâches :</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>1</th><td>Élaborer un <b>graphique de prévoyance</b>, avec des outils informatiques ou à la main.</td></tr>
        <tr><th>2</th><td>Développer une <b>solution d'assurance individuelle</b>, pondérée en fonction des risques
          et <b>finançable</b>, sous forme d'<b>offre</b> ou d'<b>appel d'offres</b>.</td></tr>
        <tr><th>3</th><td><b>Étudier en détail</b> la feuille d'information de base mise à disposition.</td></tr>
      </table></div>
      <div class="keybox"><h4>La définition officielle de l'appel d'offres</h4>
      <p>« Par appels d'offres, on entend l'<b>énumération de toutes les informations nécessaires à
      l'établissement d'une offre</b>. » Autrement dit : vous n'avez pas besoin d'un devis tarifé d'une
      compagnie, vous devez écrire ce qu'il faudrait pour en obtenir un. Un exemple se trouve dans la
      préparation à l'examen, dans le Circle « Vie ».</p></div>`
    },
    {
      h: "Ce qui compte, ce qui ne compte pas, et le délai qui tue",
      html: `<p>Deux règles du support méritent d'être lues deux fois :</p>
      <ul>
        <li><b>Seuls le graphique de prévoyance et la proposition de solution</b> sont pris en compte pour
        l'évaluation du travail préparatoire. Les résumés et autres aides que vous créeriez pour les différents
        thèmes <b>ne sont pas autorisés</b> et ne seront pas pris en compte dans l'évaluation.</li>
        <li>Tous les documents doivent être téléchargés dans <b>myAFA au plus tard à minuit la veille de
        l'examen</b>. <b>Si ce délai n'est pas respecté, on considère que le candidat ou la candidate a échoué
        à l'examen.</b></li>
      </ul>
      <p>La check-list de téléchargement ne comporte que deux lignes :</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Téléchargement</th><td>Graphique de prévoyance</td></tr>
        <tr><th>Téléchargement</th><td>Proposition de solution (<b>maximum 2 offres / appels d'offres</b>)</td></tr>
      </table></div>
      <div class="tip">Le jour de l'examen, venez avec une <b>copie imprimée</b> des documents que vous avez
      établis et de la fiche d'information de base envoyée pour la préparation.</div>`
    },
    {
      h: "Les quatre parties et les 62 points",
      html: `<div class="tbl-wrap"><table class="tbl">
        <tr><th>Partie</th><th>Durée</th><th>Points max.</th></tr>
        <tr><td>1. Graphique de prévoyance</td><td>env. 10 min.</td><td>± 16 points</td></tr>
        <tr><td>2. Solution d'assurance</td><td>env. 12 min.</td><td>± 21 points</td></tr>
        <tr><td>3. Questions individuelles</td><td>env. 8 min.</td><td>± 20 points</td></tr>
        <tr><td>4. Comportement individuel</td><td>—</td><td>5 points</td></tr>
        <tr><th>TOTAL</th><th>30 min.</th><th>± 62 points</th></tr>
      </table></div>
      <div class="formula">L'examen est réussi si <b>60 % des points</b> sont atteints.<br>
      62 × 60 % = 37,2 → il faut <b>38 points sur 62</b>.</div>
      <p>Les trois premières parties pèsent 57 points sur 62, soit 92 % du total. La partie 2, la solution
      d'assurance, est à elle seule la plus lourde : <b>21 points</b>, un tiers de l'examen.</p>`
    },
    {
      h: "Le déroulement minute par minute",
      html: `<p>L'entretien dure <b>30 minutes</b>, chronométrées : l'expert démarre un minuteur au début et
      l'arrête à la fin de la conversation. Vous pouvez utiliser votre <b>ordinateur portable</b> pour mener
      l'entretien.</p>
      <p><b>Seuls</b> les documents préparés et remis, ainsi que les documents issus du travail préparatoire,
      peuvent être utilisés comme aides.</p>
      <p>L'évaluation s'effectue <b>uniquement après l'entretien, en votre absence</b> : à ce moment-là, les
      réponses et l'attribution des points peuvent encore être modifiées ou complétées par la paire d'experts.</p>
      <div class="tip">Avant même de vous faire entrer, les experts vérifient que tous les documents attendus
      sont là et que le graphique est <b>correctement dessiné et complet</b>. Un document manquant se paie avant
      que vous ayez dit un mot.</div>`
    },
    {
      h: "Les cinq points du comportement individuel",
      html: `<p>La partie 4 ne vaut que 5 points, mais elle ne demande aucune connaissance technique — c'est le
      meilleur rapport effort/points de l'examen. Les experts cochent :</p>
      <ul>
        <li>Il ou elle <b>s'exprime de manière claire et compréhensible</b>.</li>
        <li>Il ou elle <b>écoute et comprend</b> les questions qui lui sont posées.</li>
        <li>Les <b>documents préparés</b> ont été conçus de manière <b>claire et structurée</b>.</li>
        <li>Il ou elle est capable d'<b>expliquer</b> les documents préparés de manière claire et compréhensible.</li>
        <li>Il ou elle a <b>compris les tenants et aboutissants de la situation initiale</b>.</li>
      </ul>
      <div class="keybox"><h4>Trois de ces cinq points se gagnent avant l'examen</h4>
      <p>La clarté des documents, la capacité à les expliquer et la compréhension du cas se préparent pendant les
      trois jours. Soignez la mise en page du graphique et de l'offre : elle est notée pour elle-même.</p></div>`
    },
    {
      h: "La check-list des experts avant l'entretien",
      html: `<p>Avant votre entrée, les experts cochent cinq cases sur vos documents :</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><td>Graphique de prévoyance</td></tr>
        <tr><td>Offre / appel d'offre</td></tr>
        <tr><td>Toutes les <b>prestations en espèces sont nommées</b> et le montant est indiqué</td></tr>
        <tr><td>Le <b>salaire et les besoins</b> sont indiqués</td></tr>
        <tr><td><b>Article 45 LSA personnalisé</b></td></tr>
      </table></div>
      <div class="tip">La cinquième ligne est celle qu'on oublie. L'art. 45 LSA impose à l'intermédiaire
      d'informer le preneur par écrit, avant la conclusion : son identité et son adresse, s'il est lié ou non lié,
      les entreprises d'assurance pour lesquelles il travaille, qui répond des manquements et renseignements
      erronés, le traitement des données personnelles et sa rémunération. « Personnalisé » signifie qu'il doit
      porter <b>vos</b> coordonnées et <b>votre</b> statut, pas un modèle vierge.</div>`
    }
  ]);

  /* ═══════════════════════════════════════════════════════════
     c11 — Le cas Imhof-Salamin
     ═══════════════════════════════════════════════════════════ */
  put('c11', [
    {
      h: "La situation initiale",
      html: `<div class="ctxbox"><p>Dominik et Alain se connaissent depuis toujours : même village, même ski
      club. En couple depuis vingt ans, ils sont très fiers de faire partie des premiers couples valaisans à
      s'être mariés dès l'entrée en vigueur du mariage pour tous. L'un des deux a hérité du chalet familial,
      qu'ils ont rénové petit à petit avec l'aide de leurs amis. Tous deux travaillent à <b>90 % annualisés</b>.</p>
      <p>Alain est architecte dans un petit bureau spécialisé dans les constructions en bois. Le propriétaire
      veut remettre son entreprise et partir à la retraite : il a proposé à Alain de <b>reprendre le bureau</b>
      et de devenir indépendant.</p>
      <p>Ils font un grand voyage par an et une bonne partie de leur épargne y passe. Pour décider, le couple
      veut connaître ses <b>prévisions à la retraite</b> et obtenir des propositions concrètes pour une
      <b>assurance épargne à primes périodiques</b>. Ils ont trouvé une <b>feuille d'information de base</b> sur
      Internet qu'ils aimeraient mieux comprendre, et envisagent un <b>versement unique dans le pilier 3b</b>.</p></div>
      <p>Trois annexes accompagnent le cas : les données personnelles, les informations sur les caisses de
      pension, et la feuille d'information de base pour une assurance vie qualifiée.</p>
      <div class="tip">Le texte du support nomme « Patrick » l'héritier du chalet, alors que le couple s'appelle
      Dominik et Alain. C'est l'une des trois coquilles de noms de la série : raisonnez sur les <b>données</b>,
      jamais sur les prénoms.</div>`
    },
    {
      h: "Les données personnelles",
      html: `<div class="tbl-wrap"><table class="tbl">
        <tr><th></th><th>Dominik</th><th>Alain</th></tr>
        <tr><td>Âge (date de naissance)</td><td>47 (22.08)</td><td>43 (04.10)</td></tr>
        <tr><td>Profession</td><td>Ingénieur de ville</td><td>Architecte</td></tr>
        <tr><td>Statut</td><td>salarié</td><td>salarié</td></tr>
        <tr><td>Temps de travail</td><td>90 %</td><td>90 %</td></tr>
        <tr><td>Salaire annuel AVS</td><td>117 500 fr.</td><td>84 600 fr.</td></tr>
        <tr><td>Fumeur</td><td>non</td><td><b>oui</b></td></tr>
        <tr><td>Compte d'épargne</td><td>200 000 fr.</td><td>110 000 fr.</td></tr>
        <tr><td>Compte de dépôt</td><td>50 000 fr. (fonds en actions SMI)</td><td>—</td></tr>
        <tr><td>Capacité d'épargne annuelle</td><td>12 000 fr.</td><td>12 000 fr.</td></tr>
        <tr><td>Profil d'investisseur</td><td>Croissance</td><td><b>Équilibré</b></td></tr>
        <tr><td>Libre passage en suspens</td><td>—</td><td>—</td></tr>
        <tr><td>Revenu moyen AVS (retraite)</td><td>90 720 fr.</td><td>81 648 fr.</td></tr>
        <tr><td>Revenu moyen AVS (incapacité de gain)</td><td>83 160 fr.</td><td>76 624 fr.</td></tr>
        <tr><td>Revenu moyen AVS (décès)</td><td>87 696 fr.</td><td>78 624 fr.</td></tr>
      </table></div>
      <p>Domicile : Sandmattenstrasse 9, 3900 Brig-Glis (VS), <b>propriétaires</b>. Mariage depuis <b>3 ans</b>
      (le 15.07), régime de la <b>participation aux acquêts</b>. <b>Aucun enfant.</b></p>
      <div class="keybox"><h4>Quatre détails qui commandent tout le conseil</h4>
      <ul>
        <li><b>Alain fume</b> : surprime probable sur toute assurance vie de risque.</li>
        <li><b>Profils d'investisseur différents</b> : croissance pour Dominik, équilibré pour Alain — c'est la
        clé de la question sur le fonds Eiger Balanced 50.</li>
        <li><b>Pas d'enfants</b> : les rentes d'enfant et d'orphelin des certificats ne se déclenchent pas, mais
        il faut savoir les citer.</li>
        <li><b>Mariés</b> : splitting et plafonnement AVS s'appliquent, et le partenaire a droit aux rentes de
        conjoint des deux caisses.</li>
      </ul></div>`
    },
    {
      h: "Maintien du salaire et indemnités journalières",
      html: `<div class="tbl-wrap"><table class="tbl">
        <tr><th></th><th>Dominik</th><th>Alain</th></tr>
        <tr><td>Salaire en cas d'accident</td><td>100 % jusqu'au jour 90</td><td>Selon la loi</td></tr>
        <tr><td>IJ accident (LAA)</td><td>Selon la loi dès le 91<sup>e</sup> jour</td><td>Selon la loi</td></tr>
        <tr><td>Salaire en cas de maladie</td><td>100 % jusqu'au jour 90</td><td>100 % jusqu'au jour 60</td></tr>
        <tr><td>IJ maladie</td><td>80 % du jour 91 au jour 730</td><td>80 % du jour 61 au jour 730</td></tr>
      </table></div>
      <p>Les besoins exprimés par le couple :</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><td>En cas d'incapacité de gain</td><td>100 %</td><td>100 %</td></tr>
        <tr><td>En cas de décès</td><td>80 %</td><td>70 %</td></tr>
        <tr><td>À la retraite</td><td colspan="2"><b>80 % du total des revenus</b></td></tr>
      </table></div>
      <div class="keybox"><h4>Le raccord parfait du jour 730</h4>
      <p>Les indemnités journalières maladie s'arrêtent au <b>jour 730</b>, soit 24 mois. Les deux caisses de
      pension versent leur rente d'invalidité après un <b>délai d'attente de 24 mois</b>. Le relais est donc sans
      trou — et c'est exactement pourquoi l'appel d'offres du Circle « Vie » retient lui aussi 24 mois de délai
      d'attente pour la rente d'incapacité de gain.</p></div>`
    },
    {
      h: "Le certificat de la caisse EIGER — Dominik",
      html: `<p>Caisse de pension EIGER, entreprise myCity, contrat n° 2/533384. Né le 22.08.1978, retraite au
      <b>01.09.2043</b>. Début de l'assurance 01.01.2025, taux d'occupation 90 %.</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><td>Salaire AVS</td><td>117 500 fr.</td></tr>
        <tr><td><b>Salaire assuré</b></td><td><b>93 686 fr.</b></td></tr>
        <tr><td>Rente de vieillesse probable</td><td>36 276 fr.</td></tr>
        <tr><td>Capital vieillesse probable</td><td>647 785 fr.</td></tr>
        <tr><td>Rente d'invalidité complète, après 24 mois</td><td>47 000 fr.</td></tr>
        <tr><td>Rente d'enfant d'invalide, après 24 mois</td><td>9 400 fr.</td></tr>
        <tr><td>Libération du paiement des contributions</td><td>après 3 mois</td></tr>
        <tr><td>Rente de conjoint / de partenaire (couverture élargie)</td><td>28 200 fr.</td></tr>
        <tr><td>Rente d'orphelin, par enfant</td><td>9 400 fr.</td></tr>
        <tr><td>Capital au décès</td><td>247 087 fr.</td></tr>
        <tr><td>Dépense annuelle totale</td><td>17 304 fr. (8 652 employeur + 8 652 employé)</td></tr>
        <tr><td>Prestation de libre passage</td><td>247 087 fr., <b>dont LPP 142 707,75</b></td></tr>
        <tr><td>Rachat maximal</td><td>130 005 fr.</td></tr>
      </table></div>
      <div class="formula">Part surobligatoire du libre passage : 247 087 − 142 707,75 = <b>104 379,25 fr.</b></div>
      <p>Dominik a donc plus de <b>40 % de son avoir dans le surobligatoire</b>. C'est une information de conseil
      majeure : cette part n'est pas protégée par le taux de conversion minimal de 6,8 %.</p>`
    },
    {
      h: "Le certificat de la caisse Bergen — Alain",
      html: `<p>Caisse de pension Bergen, entreprise myChalet. Né le 04.10.1982, retraite au <b>01.11.2047</b>.
      Début de l'assurance 01.01.2025, taux d'occupation 90 %.</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><td>Salaire AVS</td><td>84 600 fr.</td></tr>
        <tr><td><b>Salaire assuré</b></td><td><b>60 786 fr.</b></td></tr>
        <tr><td>Rente de vieillesse probable</td><td>21 661 fr.</td></tr>
        <tr><td>Capital vieillesse probable</td><td>326 829 fr.</td></tr>
        <tr><td>Rente d'invalidité complète, après 24 mois</td><td>33 840 fr.</td></tr>
        <tr><td>Rente d'enfant d'invalide</td><td>6 768 fr.</td></tr>
        <tr><td>Rente de conjoint / de partenaire</td><td>20 304 fr.</td></tr>
        <tr><td>Rente d'orphelin, par enfant</td><td>6 768 fr.</td></tr>
        <tr><td>Capital au décès</td><td>158 079 fr.</td></tr>
        <tr><td>Dépense annuelle totale</td><td>11 380,80 fr. (5 690,40 + 5 690,40)</td></tr>
        <tr><td>Prestation de libre passage</td><td>147 122 fr., <b>dont LPP 146 494,65</b></td></tr>
        <tr><td>Rachat maximal</td><td>73 056 fr.</td></tr>
      </table></div>
      <div class="formula">Part surobligatoire du libre passage : 147 122 − 146 494,65 = <b>627,35 fr.</b></div>
      <p>Le contraste est frappant : Alain est assuré presque intégralement dans l'obligatoire, Dominik pour
      moitié seulement. Les deux caisses versent pourtant la même contribution paritaire, moitié employeur,
      moitié employé.</p>`
    },
    {
      h: "D'où sortent les salaires assurés — le calcul à savoir refaire",
      html: `<p>C'est la question que l'expert pose en premier : « d'où viennent ces chiffres ? » Le salaire
      assuré n'est pas le salaire AVS, et il n'est pas non plus le salaire coordonné ordinaire : la déduction de
      coordination a été <b>réduite au prorata du taux d'occupation</b>.</p>
      <div class="formula">Déduction de coordination entière : ⅞ × 30 240 = 26 460 fr.<br>
      Réduite à 90 % : 26 460 × 0,9 = <b>23 814 fr.</b><br><br>
      Dominik : 117 500 − 23 814 = <b>93 686 fr.</b> ✓<br>
      Alain&nbsp;&nbsp;&nbsp;: 84 600 − 23 814 = <b>60 786 fr.</b> ✓</div>
      <p>Les deux certificats tombent juste. Cette adaptation au taux d'occupation est <b>surobligatoire</b> :
      la LPP ne l'impose pas. Elle améliore nettement la couverture des temps partiels — c'est précisément ce
      que la réforme LPP rejetée en 2024 voulait généraliser.</p>
      <div class="tip">Avec les montants 2027, la déduction entière serait de ⅞ × 30 720 = 26 880 fr., soit
      24 192 fr. au prorata de 90 %. Le principe ne change pas, seuls les chiffres bougent.</div>`
    },
    {
      h: "D'où sortent les rentes des certificats",
      html: `<p>Le plan de prévoyance EIGER donne la clé : la <b>rente d'invalidité vaut 40 % du salaire
      annuel</b>, et tout le reste s'en déduit.</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Prestation</th><th>Règle</th><th>Dominik</th><th>Alain</th></tr>
        <tr><td>Rente d'invalidité</td><td>40 % du salaire annuel AVS</td><td>40 % × 117 500 = <b>47 000</b></td><td>40 % × 84 600 = <b>33 840</b></td></tr>
        <tr><td>Rente de conjoint / partenaire</td><td>60 % de la rente d'invalidité</td><td>28 200</td><td>20 304</td></tr>
        <tr><td>Rente d'enfant d'invalide</td><td>20 % de la rente d'invalidité</td><td>9 400</td><td>6 768</td></tr>
        <tr><td>Rente d'orphelin</td><td>20 % de la rente d'invalidité</td><td>9 400</td><td>6 768</td></tr>
      </table></div>
      <p>Noter que la rente d'invalidité se calcule sur le <b>salaire AVS</b> (117 500), pas sur le salaire
      assuré (93 686) : c'est encore du surobligatoire, et c'est généreux.</p>
      <div class="keybox"><h4>Après la retraite, la base change</h4>
      <p>Les mêmes pourcentages — 60 % pour le partenaire, 20 % pour l'orphelin — s'appliquent alors à la
      <b>rente de vieillesse</b> et non plus à la rente d'invalidité. Savoir dire sur quelle base on calcule vaut
      un point à l'oral.</p></div>`
    },
    {
      h: "Le plan de prévoyance EIGER : les points à citer",
      html: `<ul>
        <li><b>Bonifications de vieillesse</b> : 8 % de 25 à 34 ans, 11 % de 35 à 44, 16 % de 45 à 54, 19 % de
        55 à 65. L'âge correspond à la différence entre l'année civile en cours et l'année de naissance.</li>
        <li><b>Taux d'intérêt</b> au moment de l'offre : 1,25 % sur la part LPP comme sur la part surobligatoire.</li>
        <li><b>Rente de vieillesse</b> = avoir de vieillesse × taux de conversion au moment du départ. Versement
        en capital total ou partiel sur demande.</li>
        <li><b>Rente d'enfant de pensionné</b> : 20 % de la rente de vieillesse, jusqu'à 18 ans ou 25 ans en formation.</li>
        <li><b>Rachat</b> : l'avoir provenant de rachats est <b>géré séparément</b> et n'est <b>pas pris en compte</b>
        dans le calcul des prestations de survivants et d'invalidité.</li>
        <li><b>Capital au décès</b> : si aucune rente n'est due, le capital vieillesse existant, au moins 100 % du
        salaire annuel ; si une rente est due, 100 % du salaire annuel <b>en plus</b> de la rente.</li>
        <li><b>Rente de partenaire</b> : avant la retraite, communauté de vie confirmée ; après la retraite,
        relation de couple exclusive prouvée d'au moins <b>cinq ans sans interruption</b>.</li>
        <li><b>Couverture accidents</b> : en cas d'accident, les prestations sont limitées au minimum légal LPP,
        en coordination avec l'assurance-accidents et l'assurance militaire. Mais la libération du paiement des
        contributions, la rente de partenaire des assurés non mariés et le capital au décès sont acquis
        <b>indépendamment</b> de la cause, maladie ou accident.</li>
      </ul>
      <div class="tip">Les bonifications du plan EIGER sont supérieures d'un point au minimum légal (7 / 10 / 15 / 18 %)
      à chaque tranche d'âge. Encore du surobligatoire — et l'explication de l'avoir confortable de Dominik.</div>`
    },
    {
      h: "Le graphique de prévoyance « Retraite » : les deux phases",
      html: `<p>Dominik prend sa retraite le 01.09.2043, Alain le 01.11.2047 : <b>quatre ans d'écart</b>. Le
      graphique comporte donc deux colonnes, et c'est tout l'exercice.</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Rentes annuelles</th><th>Âge 65/60 → 69/65</th><th>Âge 69/65 à vie</th></tr>
        <tr><th colspan="3">Rentes 1<sup>er</sup> pilier</th></tr>
        <tr><td>AVS, rente de vieillesse (Dominik)</td><td>32 760</td><td>24 570</td></tr>
        <tr><td>AVS, rente de vieillesse (Alain)</td><td>—</td><td>24 570</td></tr>
        <tr><td><b>Total 1<sup>er</sup> pilier</b></td><td><b>32 760</b></td><td><b>49 140</b></td></tr>
        <tr><th colspan="3">Rentes 2<sup>e</sup> pilier</th></tr>
        <tr><td>LPP Eiger, rente en cas de vie (Dominik)</td><td>36 276</td><td>36 276</td></tr>
        <tr><td>LPP Bergen, rente en cas de vie (Alain)</td><td>—</td><td>21 661</td></tr>
        <tr><td><b>Total 2<sup>e</sup> pilier</b></td><td><b>36 276</b></td><td><b>57 937</b></td></tr>
        <tr><td><b>Total prestations de prévoyance</b></td><td><b>69 036</b></td><td><b>107 077</b></td></tr>
        <tr><td>Autres recettes (salaire d'Alain)</td><td>84 600</td><td>—</td></tr>
        <tr><td><b>Besoin de prévoyance</b></td><td><b>161 680</b></td><td><b>161 680</b></td></tr>
        <tr><td><b>Lacune</b></td><td><b>− 8 044</b></td><td><b>− 54 603</b></td></tr>
      </table></div>
      <div class="tip">Le barème des experts écrit « le revenu de Dominik est pris en compte CHF 84 600 ».
      84 600 fr. est le salaire d'<b>Alain</b> : deuxième coquille de noms du support. Ce qui compte, c'est que
      le salaire du conjoint encore actif figure bien en « autres recettes » dans la première phase.</div>`
    },
    {
      h: "Tous les calculs du graphique, refaits",
      html: `<p><b>1. Le besoin de prévoyance.</b> Le couple veut 80 % du total des revenus.</p>
      <div class="formula">117 500 + 84 600 = 202 100 fr.<br>202 100 × 80 % = <b>161 680 fr.</b></div>
      <p>202 100 fr. est aussi la valeur du haut de l'axe du graphique.</p>
      <p><b>2. La rente AVS de Dominik seul.</b> Son revenu moyen déterminant est de 90 720 fr. — exactement
      3 × 30 240, le revenu qui ouvre la rente maximale de l'échelle utilisée. Il touche donc le maximum.</p>
      <div class="formula">2 520 × 12 = 30 240 fr. &nbsp;|&nbsp; 2 520 × 13 = <b>32 760 fr.</b> (13<sup>e</sup> rente comprise)</div>
      <p><b>3. Les deux rentes AVS du couple.</b> Le plafonnement pour couple mariés s'applique : 150 % de la
      rente maximale individuelle.</p>
      <div class="formula">2 520 × 150 % = 3 780 fr./mois<br>
      3 780 × 12 = 45 360 fr. &nbsp;|&nbsp; 3 780 × 13 = <b>49 140 fr.</b><br>
      Soit <b>24 570 fr. chacun</b>.</div>
      <p><b>4. Les deux lacunes.</b></p>
      <div class="formula">Phase 1 : 69 036 + 84 600 = 153 636 ; 161 680 − 153 636 = <b>8 044 fr.</b><br>
      Phase 2 : 161 680 − 107 077 = <b>54 603 fr.</b></div>
      <p><b>5. Le capital nécessaire.</b> Le barème attend 1 092 060 fr. pour combler la lacune jusqu'à 85 ans.
      L'AFA multiplie simplement la <b>plus grande</b> lacune par les 20 ans qui séparent 65 de 85 ans :</p>
      <div class="formula">54 603 × 20 = <b>1 092 060 fr.</b></div>
      <p>Ni actualisation, ni rendement, ni prise en compte de la phase 1 plus favorable : un calcul volontairement
      simple, qu'il faut savoir reproduire tel quel.</p>
      <div class="keybox"><h4>Avec les montants 2027, les chiffres changent</h4>
      <p>La série 0 travaille avec une rente maximale de 2 520 fr. par mois. Dès 2027 elle est de 2 560 fr. :
      la rente de Dominik passerait à 33 280 fr. (2 560 × 13) et le plafond du couple à 49 920 fr.
      (3 840 × 13). Le revenu ouvrant le maximum passe de 90 720 à 92 160 fr. — et Dominik, avec 90 720 fr.,
      n'atteindrait alors <b>plus tout à fait</b> la rente maximale. Vérifiez toujours quelle année sert de base
      à votre série.</p></div>`
    },
    {
      h: "Les sept critères de la partie 1",
      html: `<p>La question d'ouverture est : « Pouvez-vous m'expliquer <i>en détail</i> ce graphique de
      prévoyance Retraite ? » — 3 minutes maximum. Les experts cochent :</p>
      <ul>
        <li>Les prestations en espèces du 1<sup>er</sup> pilier sont <b>correctement nommées et expliquées</b>
        (rente de retraite Dominik 30 240 / 32 760, en commun max. 45 360 / 49 140).</li>
        <li>Les prestations du 2<sup>e</sup> pilier sont citées correctement et il est <b>expliqué d'où viennent
        ces chiffres</b> (certificat de caisse de pension) : Alain 21 661, Dominik 36 276.</li>
        <li>Le <b>revenu</b> encore perçu pendant la première phase est pris en compte : 84 600 fr.</li>
        <li>Les deux lacunes sont données : <b>8 044</b> et <b>54 603 fr. par année</b>.</li>
        <li>Le besoin d'assurance avéré et la solution proposée sont expliqués de manière compréhensible :
        <b>capital de 1 092 060 fr.</b> nécessaire pour combler la lacune jusqu'à 85 ans.</li>
        <li>Le <b>capital épargné est pris en compte</b> (200 000 + 110 000 + 50 000 = 360 000 fr.).</li>
        <li>Les réponses et calculs <b>avec la 13<sup>e</sup> rente AVS</b> sont également corrects.</li>
      </ul>
      <div class="tip">Deux critères se gagnent sans connaissance technique : citer les deux versions de chaque
      rente, 12 et 13 mois, et dire à voix haute que les 360 000 fr. d'épargne réduisent le capital à constituer.</div>`
    }
  ]);

  /* ═══════════════════════════════════════════════════════════
     c12 — Solution, feuille d'information, droit
     ═══════════════════════════════════════════════════════════ */
  put('c12', [
    {
      h: "L'exemple d'appel d'offres du Circle « Vie »",
      html: `<p>Le modèle fourni porte sur une <b>rente en cas d'incapacité de gain</b> en prévoyance liée
      (pilier 3a), pour un client fictif né le 22.03.1985 :</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><td>Événement assuré</td><td>Incapacité de gain consécutive à une <b>maladie ou un accident</b></td></tr>
        <tr><td>Prestation</td><td>Rente annuelle maximale de <b>24 000 fr.</b>, après le délai d'attente</td></tr>
        <tr><td>Délai d'attente</td><td><b>24 mois</b></td></tr>
        <tr><td>Durée de la couverture</td><td>01.07.2025 – 30.06.2060</td></tr>
        <tr><td>Versement de la rente</td><td>Mensuel</td></tr>
        <tr><td>Libération du paiement des primes</td><td><b>12 mois</b></td></tr>
        <tr><td>Prime maximale</td><td>± 1 000 fr.</td></tr>
      </table></div>
      <div class="keybox"><h4>Les deux délais d'attente ne sont pas les mêmes</h4>
      <p>La rente démarre après <b>24 mois</b>, la libération des primes après <b>12 mois</b>. C'est voulu :
      le client cesse de payer bien avant de toucher. Reproduire cette distinction dans votre propre appel
      d'offres montre que vous avez lu le modèle.</p></div>
      <div class="tip">La durée indiquée mène le client à 75 ans. Dans le pilier 3a, la couverture s'arrête en
      principe à l'âge de référence, au plus tard cinq ans après si l'activité se poursuit. À vérifier avant de
      recopier cette ligne telle quelle dans votre propre document.</div>`
    },
    {
      h: "Les cinq critères de la solution d'assurance",
      html: `<p>Partie 2, question d'ouverture : « Vous avez soumis une proposition pour une assurance qui
      permettrait d'épargner pour la retraite. Pouvez-vous résumer les principaux points de cette offre ? »
      — 3 minutes. Les cinq cases du barème :</p>
      <ul>
        <li>Le <b>potentiel d'épargne</b> est adapté à la situation de départ.</li>
        <li>Le <b>risque de placement</b> du type d'assurance d'épargne choisi correspond au <b>profil de
        l'investisseur</b>.</li>
        <li>Le risque d'une <b>assurance liée à un fonds</b> est correctement expliqué : risque de gain
        <b>et de perte</b>.</li>
        <li>Le <b>motif du choix 3a ou 3b</b> est expliqué en détail.</li>
        <li>Le candidat présente la <b>structure des coûts annuels</b> : frais de fonds et frais administratifs.</li>
      </ul>
      <div class="keybox"><h4>« Finançable » n'est pas un mot en l'air</h4>
      <p>Le couple a une capacité d'épargne de <b>12 000 fr. par an chacun</b>, soit 24 000 fr. Une prime
      annuelle qui dépasserait ce montant ferait perdre le premier critère. Le maximum 3a avec caisse de pension
      est de <b>7 373 fr.</b> en 2027 : au-delà, il faut passer en 3b.</p></div>`
    },
    {
      h: "L'ordre des bénéficiaires dans le pilier 3a",
      html: `<p>Question posée telle quelle à l'oral. L'ordre est <b>fixé par la loi</b>, contrairement au 3b :</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>1</th><td>Le <b>conjoint survivant</b> ou le ou la partenaire enregistré.</td></tr>
        <tr><th>2</th><td>Les <b>descendants directs</b>, ainsi que les personnes à l'entretien desquelles le
        défunt subvenait de façon substantielle, ou la personne qui avait formé avec lui une <b>communauté de vie
        ininterrompue d'au moins cinq ans</b> immédiatement avant le décès, ou qui doit subvenir à l'entretien
        d'un ou plusieurs enfants communs.</td></tr>
        <tr><th>3</th><td>Les <b>parents</b>.</td></tr>
        <tr><th>4</th><td>Les <b>frères et sœurs</b>.</td></tr>
        <tr><th>5</th><td>Les <b>autres héritiers</b>.</td></tr>
      </table></div>
      <p>Le preneur d'assurance peut <b>modifier l'ordre des rangs 3 à 5</b> — et eux seuls. Les rangs 1 et 2
      sont intangibles.</p>
      <div class="tip">À partir de début <b>juin 2027</b>, les titulaires d'un compte 3a gagnent en souplesse :
      ils pourront désigner leurs enfants comme premiers bénéficiaires même s'ils sont mariés ou en partenariat
      enregistré. Mentionner cette nouveauté à l'oral fait la différence.</div>`
    },
    {
      h: "Assurance vie mixte ou assurance vie qualifiée",
      html: `<div class="tbl-wrap"><table class="tbl">
        <tr><th></th><th>Assurance vie mixte</th><th>Assurance vie qualifiée</th></tr>
        <tr><td>Part d'épargne</td><td>Rémunérée sur toute la durée du contrat, à un intérêt <b>actuellement très bas</b></td><td>Investie dans des <b>fonds de placement</b></td></tr>
        <tr><td>Objectif</td><td>Sécurité</td><td>Rendement plus élevé que la mixte</td></tr>
        <tr><td>Prestation en cas de vie</td><td><b>Capital garanti</b></td><td>La <b>contre-valeur des parts de fonds</b>, au prix du marché</td></tr>
        <tr><td>Prestation en cas de décès</td><td><b>Capital garanti</b></td><td>Selon le contrat</td></tr>
        <tr><td>Choix du placement</td><td>Aucun</td><td>Plusieurs <b>stratégies</b> au choix, selon le profil de risque</td></tr>
        <tr><td>Garantie de l'assureur</td><td>Totale</td><td><b>Aucune, ou une somme minimale très faible</b></td></tr>
      </table></div>
      <p>C'est la dernière ligne qui doit sortir de votre bouche : dans une assurance vie qualifiée, le risque de
      placement est <b>supporté par le client</b>. C'est d'ailleurs la raison d'être de la feuille d'information
      de base et de toute la réglementation des art. 39a et suivants LSA.</p>`
    },
    {
      h: "La feuille d'information de base Eiger Balanced 50",
      html: `<p>Le document remis est un <b>document d'informations clés</b> de la banque fictive Eiger, pour le
      fonds Eiger Balanced 50. Les éléments à citer :</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><td>Nature</td><td>Fonds contractuel à compartiments multiples au sens de la <b>LPCC</b>, fiche
        <b>PRIIP</b> approuvée en Suisse, émetteur surveillé par la <b>FINMA</b></td></tr>
        <tr><td>Durée</td><td>Pas de date d'échéance, type <b>ouvert</b> ; l'émetteur peut résilier par anticipation</td></tr>
        <tr><td>Composition</td><td><b>50 % d'actions</b> en moyenne, 30 % de monnaies étrangères, approche
        <b>multi-gestionnaire</b></td></tr>
        <tr><td>Investisseurs visés</td><td>Non professionnels, connaissance financière <b>basique</b>, pouvant
        accepter une perte, horizon <b>moyen terme</b></td></tr>
        <tr><td>Indicateur de risque</td><td><b>3 sur 7</b> — catégorie faible à moyenne, sur une hypothèse de
        détention de 4 ans</td></tr>
        <tr><td>Période de détention recommandée</td><td><b>4 ans</b></td></tr>
        <tr><td>Banque dépositaire</td><td>Eiger Banque SA</td></tr>
      </table></div>
      <p><b>Scénarios de performance</b> pour 10 000 fr. investis :</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Scénario</th><th>Après 1 an</th><th>Après 4 ans</th></tr>
        <tr><td>Tensions</td><td>4 430 fr. (− 55,7 %)</td><td>4 990 fr. (− 15,9 %)</td></tr>
        <tr><td>Défavorable</td><td>8 280 fr. (− 17,2 %)</td><td>9 490 fr. (− 1,3 %)</td></tr>
        <tr><td>Intermédiaire</td><td>10 040 fr. (0,4 %)</td><td>11 150 fr. (2,8 %)</td></tr>
        <tr><td>Favorable</td><td>11 700 fr. (17,0 %)</td><td>11 950 fr. (4,6 %)</td></tr>
      </table></div>
      <div class="tip">Le barème d'évaluation mentionne « durabilité (ESG) comme critère de sélection » et
      « objectif : performance stable ». La fiche Eiger remise ne parle ni d'ESG ni de ces objectifs — elle parle
      d'une « évolution stable de la valeur » obtenue par l'approche multi-gestionnaire. Décrivez <b>la fiche que
      vous avez réellement reçue</b>, pas un modèle de réponse.</div>`
    },
    {
      h: "Les coûts du fonds — le critère qu'on oublie",
      html: `<p>Le cinquième critère de la partie 2 est la structure des coûts. Sur 10 000 fr. investis :</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Poste</th><th>Taux</th><th>Montant</th></tr>
        <tr><td>Coûts d'entrée</td><td>2,0 % du montant souscrit</td><td>jusqu'à 200 fr.</td></tr>
        <tr><td>Coûts de sortie</td><td>1,0 % du placement</td><td>97 fr.</td></tr>
        <tr><td>Frais de gestion et d'administration</td><td>1,2 % par an</td><td>121 fr.</td></tr>
        <tr><td>Coûts de transaction</td><td>0,1 % par an</td><td>9 fr.</td></tr>
        <tr><td>Commissions liées aux résultats</td><td>aucune</td><td>0 fr.</td></tr>
      </table></div>
      <div class="formula">Coûts totaux : <b>424 fr. après 1 an</b>, <b>832 fr. après 4 ans</b><br>
      Incidence des coûts : <b>4,2 % la première année</b>, puis <b>2,1 % par an</b></div>
      <p>L'incidence de la première année est le chiffre qui frappe : les frais d'entrée de 2 % sont amortis sur
      une seule année. C'est l'argument central à opposer à un client qui voudrait sortir au bout d'un an.</p>
      <div class="tip">Le support imprime un rendement attendu de « 4,8 % avant déduction des frais et 4,8 % net
      de frais », ce qui ne peut pas être vrai avec une incidence de coûts de 2,1 %. Ne reprenez pas ces deux
      chiffres tels quels si l'expert vous interroge dessus.</div>`
    },
    {
      h: "Le fonds convient-il au client ?",
      html: `<p>Question posée telle quelle : « Le fonds décrit est-il adapté au profil de risque d'Alain
      Imhof-Salamin ? » La réponse attendue est <b>oui</b>, et le raisonnement tient en une ligne :</p>
      <div class="formula">Profil d'Alain : <b>équilibré</b> → fonds « Balanced 50 », indicateur de risque
      <b>3 sur 7</b>, mise sur une combinaison de sécurité et de rendement → <b>cohérent</b>.</div>
      <p>Pour Dominik, dont le profil est « croissance », le même fonds serait prudent : il supporterait une part
      d'actions plus élevée. Il détient d'ailleurs déjà 50 000 fr. en fonds d'actions SMI.</p>
      <div class="tip">Le barème écrit « ce fonds pourrait convenir à Christian ». Troisième coquille de noms de
      la série : personne ne s'appelle Christian dans ce cas. Répondez sur Alain.</div>`
    },
    {
      h: "Le privilège successoral",
      html: `<p>Trois éléments de réponse, tels que le barème les attend :</p>
      <ul>
        <li>Le capital provenant de l'assurance vie <b>n'entre pas dans la masse successorale</b>.</li>
        <li>Avantage pratique : il peut être <b>versé directement</b>, sans attendre la liquidation de la succession.</li>
        <li>Si des <b>descendants successibles, un conjoint, les parents, les grands-parents ou les frères et
        sœurs</b> sont désignés comme bénéficiaires, le droit à la prestation leur revient <b>même s'ils
        répudient l'héritage</b>.</li>
      </ul>
      <p>C'est l'argument décisif pour un indépendant endetté — et Alain s'apprête précisément à le devenir.</p>`
    },
    {
      h: "Partie 3 : Alain devient indépendant",
      html: `<p>Le fil rouge de la troisième partie est la reconversion d'Alain. Trois questions s'enchaînent.</p>
      <p><b>Quelles assurances sont obligatoires pour un indépendant ?</b></p>
      <ul>
        <li><b>AVS, AI, APG</b> — le bloc de cotisations du premier pilier</li>
        <li><b>Assurance-maladie selon la LAMal</b></li>
        <li>L'<b>inclusion du risque accident</b> : dans l'assurance-maladie, ou dans une assurance-accidents
        individuelle ou facultative</li>
      </ul>
      <p><b>Qu'est-ce qui change par rapport au salarié ?</b></p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><td>Taux de cotisation</td><td>Différents : barème dégressif pour l'indépendant</td></tr>
        <tr><td>Qui paie</td><td>L'indépendant paie <b>100 %</b> des cotisations ; le salarié n'en paie que 50 %</td></tr>
        <tr><td>Chômage</td><td>L'indépendant <b>ne cotise pas à l'AC</b> — et ne peut pas s'y assurer</td></tr>
      </table></div>
      <p><b>Que devrait-il souscrire, en raison individuelle ?</b></p>
      <ul>
        <li>Des <b>indemnités journalières</b> en cas de maladie et/ou d'accident</li>
        <li>Selon les besoins et les possibilités, une <b>assurance-accidents facultative</b></li>
        <li>Selon les besoins et les possibilités, la <b>LPP facultative</b></li>
        <li>Selon les besoins et les possibilités, le <b>pilier 3a</b>, au montant maximal avec ou sans caisse de pension</li>
      </ul>
      <div class="keybox"><h4>Ce qu'Alain perdrait du jour au lendemain</h4>
      <p>Sa caisse Bergen : 21 661 fr. de rente de vieillesse probable, 33 840 fr. de rente d'invalidité,
      20 304 fr. de rente de partenaire pour Dominik, 158 079 fr. de capital décès. Plus la LAA obligatoire, plus
      le droit au chômage. Chiffrer cette perte est le meilleur argument de conseil du cas.</p></div>`
    },
    {
      h: "Le 3a de l'indépendant, et l'ajournement de la rente AVS",
      html: `<p><b>Quel montant un indépendant au revenu de 100 000 fr., sans caisse de pension, peut-il
      déduire ?</b></p>
      <div class="formula">20 % × 100 000 = <b>20 000 fr.</b></div>
      <p>Le plafond absolu sans caisse de pension est de <b>36 864 fr.</b> en 2027 (40 % de la limite supérieure
      LPP de 92 160 fr.) : les 20 000 fr. passent largement. Avec une caisse de pension, le maximum tombe à
      <b>7 373 fr.</b> (8 % de 92 160).</p>
      <p><b>Les règles de l'ajournement de la rente AVS :</b></p>
      <ul>
        <li>Ajournement possible <b>jusqu'à 70 ans</b></li>
        <li>L'ajournement est possible <b>au mois</b> depuis AVS 21</li>
        <li>La rente <b>augmente</b> selon le nombre d'années et de mois d'ajournement</li>
      </ul>
      <div class="tip">Depuis AVS 21, l'ajournement peut aussi être <b>partiel</b>, entre 20 % et 80 % de la
      rente. L'anticipation, symétriquement, est ouverte dès 63 ans — 62 ans pour les femmes de la génération
      transitoire.</div>`
    },
    {
      h: "La fiscalité : LPP et prime unique 3b",
      html: `<p><b>Les prestations LPP :</b></p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><td>Versement en <b>capital</b></td><td>Imposé <b>séparément</b> des autres revenus, à un
        <b>taux préférentiel</b></td></tr>
        <tr><td>Versement en <b>rente</b></td><td>Imposé <b>à 100 % comme un revenu</b></td></tr>
      </table></div>
      <p><b>Les conséquences d'un rachat dans la caisse de pension :</b> les cotisations versées sont
      <b>déductibles du revenu imposable</b> de l'année du rachat, et l'avoir de vieillesse augmente, donc la
      rente de vieillesse et les rentes en cas d'incapacité de gain aussi — c'est la logique de la
      <b>primauté des cotisations</b>. L'objectif est triple : augmenter l'avoir, combler les lacunes de
      prévoyance, économiser des impôts.</p>
      <p><b>La prime unique du pilier 3b</b> est exonérée de l'impôt sur le revenu à l'échéance si les conditions
      usuelles sont réunies : rapport contractuel d'au moins <b>5 ans</b>, bénéficiaire âgé d'au moins
      <b>60 ans</b> révolus, contrat conclu avant les <b>66 ans</b> de l'assuré. Le barème de l'examen insiste
      sur un point particulier :</p>
      <div class="keybox"><h4>Les assurances vie qualifiées : 10 ans</h4>
      <p>« Pour les assurances-vie qualifiées : elles doivent être souscrites pour une <b>durée minimale de
      10 ans</b>. » C'est la condition supplémentaire propre aux contrats liés à des fonds — et celle que
      l'expert attend ici, le couple envisageant justement un versement unique en 3b.</p></div>`
    },
    {
      h: "Obligatoire et surobligatoire : les exemples attendus",
      html: `<p>L'expert demande explicitement <b>trois exemples concrets</b>. Le barème accepte :</p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Obligatoire</th><th>Surobligatoire</th></tr>
        <tr><td>= dispositions légales</td><td>= prestations au-delà des dispositions légales</td></tr>
        <tr><td>La couverture légale minimale doit <b>toujours</b> être garantie</td><td>N'est <b>pas</b>
        obligatoire : facultative</td></tr>
      </table></div>
      <p>Les trois exemples concrets :</p>
      <ul>
        <li><b>Élargissement du cercle des assurés</b></li>
        <li><b>Augmentation des prestations</b> en cas de décès et d'invalidité</li>
        <li><b>Prise en charge d'une plus grande partie des primes par l'employeur</b></li>
      </ul>
      <div class="tip">Le cas vous en tend trois autres sur un plateau : la déduction de coordination réduite au
      prorata des 90 %, les bonifications de 8/11/16/19 % au lieu de 7/10/15/18 %, et la rente d'invalidité
      calculée sur le salaire AVS plutôt que sur le salaire assuré. Citer les exemples du dossier plutôt que des
      généralités vaut toujours mieux.</div>`
    },
    {
      h: "La LBA : objectif, valeurs visées, seuils",
      html: `<p><b>L'objectif de la loi</b> : empêcher que des <b>fonds d'origine criminelle</b> ne soient
      introduits dans le circuit économique légal.</p>
      <p><b>Les trois types de valeurs patrimoniales visées :</b></p>
      <ul>
        <li>Les valeurs provenant d'<b>activités criminelles</b></li>
        <li>Les valeurs provenant d'<b>infractions fiscales qualifiées</b> — au-delà de <b>300 000 fr.</b>
        d'impôts soustraits par période fiscale</li>
        <li>Les valeurs destinées au <b>financement du terrorisme</b></li>
      </ul>
      <p><b>Ce qui s'applique concrètement à une solution d'assurance vie :</b></p>
      <div class="tbl-wrap"><table class="tbl">
        <tr><th>Pilier 3a</th><td><b>Ne relève pas</b> du champ d'application de la LBA</td></tr>
        <tr><th>Pilier 3b</th><td>Pour une assurance vie individuelle <b>avec composante épargne</b>, le preneur
        doit être <b>identifié</b> s'il s'engage à verser des primes <b>supérieures à 15 000 fr. par contrat sur
        une période de cinq ans</b></td></tr>
      </table></div>
      <div class="keybox"><h4>Pourquoi cette question tombe sur ce cas précis</h4>
      <p>Le couple envisage un <b>versement unique en 3b</b>, avec 360 000 fr. d'épargne disponible. Le seuil
      des 15 000 fr. est franchi d'emblée : l'identification du preneur et la vérification de l'authenticité des
      documents sont obligatoires. Le dire spontanément montre que vous reliez le droit au dossier.</p></div>`
    },
    {
      h: "LSA, FATCA, EAR et LPD en quatre phrases",
      html: `<div class="tbl-wrap"><table class="tbl">
        <tr><th>LSA</th><td>Surveillance des assureurs et des intermédiaires. <b>Art. 45</b> : devoir
        d'information de l'intermédiaire, à personnaliser et à joindre au dossier. <b>Art. 39a et suivants</b> :
        régime des <b>assurances vie qualifiées</b>, feuille d'information de base, vérification du caractère
        approprié, et responsabilité personnelle de l'art. 39g pour des indications trompeuses.</td></tr>
        <tr><th>LBA</th><td>Identification du cocontractant et de l'ayant droit économique, clarifications
        particulières, communication au Bureau de communication. Seuil de 15 000 fr. sur cinq ans pour une
        assurance vie 3b avec épargne.</td></tr>
        <tr><th>FATCA</th><td>Législation <b>américaine</b> imposant l'identification des personnes assujetties à
        l'impôt aux États-Unis. La fiche Eiger l'applique : les parts du fonds ne peuvent être ni proposées, ni
        vendues, ni livrées aux États-Unis ou à des personnes ayant la nationalité, le domicile ou une obligation
        de déclaration fiscale américaine.</td></tr>
        <tr><th>EAR</th><td>Échange automatique de renseignements en matière fiscale entre la Suisse et ses États
        partenaires. Les assurances vie <b>rachetables</b> entrent dans le champ des comptes déclarables.</td></tr>
        <tr><th>LPD</th><td>Loi révisée sur la protection des données, en vigueur depuis le
        <b>1<sup>er</sup> septembre 2023</b> : devoir d'information lors de la collecte, droit d'accès, sécurité
        des données, annonce des violations. Le devoir d'information de l'art. 45 LSA en reprend une partie.</td></tr>
      </table></div>
      <div class="tip">Ces cinq sigles arrivent tous dans la même question. Préparez une phrase par sigle et
      une illustration tirée du dossier : FATCA se lit noir sur blanc dans la feuille d'information de base, la
      LBA se déclenche sur le versement unique 3b, et l'art. 45 LSA figure sur la check-list des experts.</div>`
    }
  ]);

  /* ───────── À retenir ───────── */
  set('c10', [
    "Trois jours de travail préparatoire : graphique de prévoyance, solution d'assurance, étude de la feuille d'information de base.",
    "Seuls le graphique et la proposition de solution sont évalués ; les résumés personnels ne sont ni autorisés ni comptés.",
    "Téléchargement dans myAFA au plus tard à minuit la veille : hors délai, le candidat est réputé avoir échoué.",
    "Maximum 2 offres ou appels d'offres.",
    "Un appel d'offres est l'énumération de toutes les informations nécessaires à l'établissement d'une offre.",
    "Quatre parties : graphique 16 pts, solution 21 pts, questions individuelles 20 pts, comportement 5 pts — total 62.",
    "60 % des points pour réussir : 38 points sur 62.",
    "Entretien de 30 minutes chronométrées ; ordinateur portable autorisé ; seuls les documents du travail préparatoire servent d'aide.",
    "L'évaluation a lieu après l'entretien, en l'absence du candidat.",
    "Check-list des experts : graphique, offre, prestations en espèces nommées et chiffrées, salaire et besoins indiqués, art. 45 LSA personnalisé.",
    "Venir avec une copie imprimée de ses documents et de la fiche d'information de base."
  ]);
  set('c11', [
    "Dominik 117 500 fr. et Alain 84 600 fr. de salaire AVS, tous deux à 90 %, mariés, sans enfant, propriétaires.",
    "Déduction de coordination réduite au prorata du taux d'occupation : 26 460 × 0,9 = 23 814 fr. — d'où les salaires assurés de 93 686 et 60 786 fr.",
    "Rente d'invalidité des deux caisses : 40 % du salaire AVS ; partenaire 60 % de cette rente ; enfant et orphelin 20 %.",
    "Libre passage de Dominik : 247 087 fr. dont 142 707,75 LPP, soit 104 379,25 fr. de surobligatoire ; Alain n'a que 627,35 fr.",
    "Quatre ans séparent les deux retraites : 01.09.2043 pour Dominik, 01.11.2047 pour Alain — d'où deux phases dans le graphique.",
    "Besoin de prévoyance : 80 % de 202 100 = 161 680 fr.",
    "Phase 1 : 32 760 AVS + 36 276 LPP + 84 600 de salaire = 153 636 → lacune de 8 044 fr.",
    "Phase 2 : 49 140 AVS + 57 937 LPP = 107 077 → lacune de 54 603 fr.",
    "Plafonnement du couple : 150 % de la rente maximale, soit 24 570 fr. chacun sur treize mois.",
    "Capital nécessaire : 54 603 × 20 ans = 1 092 060 fr. jusqu'à 85 ans.",
    "Capital déjà épargné à prendre en compte : 200 000 + 110 000 + 50 000 = 360 000 fr.",
    "Toujours donner les deux versions des rentes AVS : douze mois et treize mois.",
    "La série 0 travaille sur une rente maximale de 2 520 fr. ; dès 2027 elle vaut 2 560 fr."
  ]);
  set('c12', [
    "L'appel d'offres type : événement, prestation, délai d'attente, durée, périodicité, libération des primes, prime maximale.",
    "Deux délais distincts : rente après 24 mois, libération des primes après 12 mois.",
    "La solution doit être finançable : la capacité d'épargne du couple est de 12 000 fr. par personne et par an.",
    "Maximum 3a en 2027 : 7 373 fr. avec caisse de pension, 36 864 fr. sans — 20 % du revenu pour l'indépendant.",
    "Ordre légal des bénéficiaires 3a : conjoint, descendants et proches assimilés, parents, frères et sœurs, autres héritiers ; seuls les rangs 3 à 5 sont modifiables.",
    "Assurance vie qualifiée : part d'épargne en fonds, aucune garantie ou garantie minimale très faible, risque de placement supporté par le client.",
    "Fonds Eiger Balanced 50 : indicateur de risque 3 sur 7, 50 % d'actions, détention recommandée 4 ans, coûts totaux 424 fr. la première année.",
    "Profil équilibré d'Alain = fonds Balanced 50 ; profil croissance de Dominik = part d'actions plus élevée.",
    "Privilège successoral : le capital échappe à la masse, est versé directement, et subsiste même en cas de répudiation pour les proches énumérés.",
    "Indépendant : AVS, AI, APG et LAMal obligatoires, risque accident à inclure ; pas d'AC ; LPP et 3a facultatifs.",
    "L'indépendant paie 100 % de ses cotisations, le salarié 50 %.",
    "Ajournement AVS jusqu'à 70 ans, au mois, avec augmentation de la rente.",
    "LPP : capital imposé séparément à taux préférentiel, rente imposée à 100 % comme un revenu.",
    "Prime unique 3b : 5 ans de contrat, 60 ans révolus, conclusion avant 66 ans — et 10 ans pour les assurances vie qualifiées.",
    "LBA : le 3a est hors champ ; en 3b avec épargne, identification dès 15 000 fr. de primes par contrat sur cinq ans.",
    "Trois valeurs patrimoniales visées par la LBA : origine criminelle, infraction fiscale qualifiée au-delà de 300 000 fr., financement du terrorisme."
  ]);
})();
