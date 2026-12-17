/* =============================================================
   AFA – Module 5, Vie et prévoyance
   LE COURS — leçon « Les risques assurés »

   Première leçon du Circle « Garantie des revenus ». Ces sections
   sont placées EN TÊTE du chapitre c1, avant celles de la leçon
   « Réseau d'assurances en bref », pour suivre l'ordre du parcours.

   Se charge après data-module5-cours.js.
   ============================================================= */
(function () {
  const M = (window.AFA_MODULES || []).find(x => x.id === 'm5');
  if (!M) return;
  const c1 = M.chapters.find(c => c.id === 'c1');
  if (!c1) return;

  const sections = [
    {
      h: "Les huit risques couverts par la prévoyance",
      html: `
        <p>Les assurances sociales et les assurances de personnes complémentaires couvrent
        <b>huit risques</b>, qui ont tous le même dénominateur : ils <b>privent une personne
        de son revenu</b>, ou lui imposent des <b>frais qu'elle ne peut porter seule</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><td><b>La vieillesse</b></td><td><b>Le décès</b></td><td><b>L'accident</b></td><td><b>La maladie</b></td></tr>
          <tr><td><b>L'invalidité</b></td><td><b>Le chômage</b></td><td><b>Le service</b> dans l'armée ou la protection civile</td><td><b>La maternité</b></td></tr>
        </table></div>
        <div class="keybox"><h4>Ce qui n'est pas un risque assuré</h4>
          <p>La <b>faillite de l'entreprise</b> du preneur n'en fait pas partie :
          l'indépendant répond seul du succès de son affaire. De mauvaises affaires, voire
          la faillite, ne font pas de lui un demandeur d'emploi au sens des assurances
          sociales. C'est le trou le plus large de sa couverture, et aucune assurance
          facultative ne le comble.</p>
        </div>
        <p><b>Deux types de conséquences économiques</b> — et un seul risque cumule les
        deux de façon durable :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Risque</th><th>Conséquence économique</th></tr>
          <tr><td>L'âge, le décès, le chômage, le service</td><td><b>Perte de revenu</b></td></tr>
          <tr><td>La maladie, l'accident</td><td><b>Frais de guérison et perte de revenu</b></td></tr>
          <tr><td><b>L'invalidité</b></td><td>Perte de revenu, <b>plus des frais durables</b> de réinsertion et de moyens auxiliaires</td></tr>
        </table></div>
        <p>L'invalidité se distingue des autres : elle ne se contente pas de couper le
        revenu, elle engendre des <b>frais qui continuent après que la perte de gain a été
        compensée</b> — recyclage, fauteuil roulant, réaménagement du logement, véhicule
        adapté.</p>`
    },
    {
      h: "Le risque de vieillesse",
      html: `
        <p>Arrivé à l'âge de la retraite, l'assuré cesse son activité lucrative et perd le
        revenu qui l'accompagnait. Ses besoins, eux, demeurent.</p>
        <div class="keybox"><h4>Pourquoi l'épargne individuelle ne suffit pas</h4>
          <p>Deux raisons, et la première est la plus profonde :</p>
          <ul>
            <li><b>Personne ne peut prévoir jusqu'à quand il vivra</b> — donc ni combien
            épargner, ni pour combien de temps. Ce qui est imprévisible pour un individu
            devient prévisible pour un <b>groupe</b> : la <b>loi des grands nombres</b>
            permet aux actuaires d'estimer l'espérance de vie moyenne et donc les fonds
            nécessaires.</li>
            <li>Les personnes à <b>revenu moyen ou faible</b> ne peuvent tout simplement pas
            faire de grandes économies.</li>
          </ul>
        </div>
        <p><b>L'âge de référence</b> est aujourd'hui de <b>65 ans pour les hommes comme
        pour les femmes</b>, depuis la réforme AVS 21 ; les femmes nées de 1961 à 1969 y
        arrivent par paliers de trois mois. On peut toujours partir avant, par la
        <b>retraite anticipée</b>, ou après, par l'<b>ajournement</b>.</p>
        <p><i>Attention : certains supports de cours impriment encore « 65 ans pour les
        hommes et 64 ans pour les femmes ». C'est l'ancien droit.</i></p>`
    },
    {
      h: "Le risque de décès",
      html: `
        <p>Le défunt lui-même n'a plus besoin de rien : ce sont <b>les survivants</b> qui
        subissent la conséquence économique du décès.</p>
        <div class="keybox"><h4>Qui est un survivant au sens de la prévoyance</h4>
          <p>La notion est <b>étroite</b> : le <b>conjoint survivant</b> et les
          <b>enfants qui n'exercent pas encore d'activité lucrative</b>. Elle suit la
          <b>dépendance financière créée par le lien familial</b>, et non la peine éprouvée
          ni le préjudice subi. Un frère adulte qui vivait sous le même toit, un employeur
          privé de son collaborateur : aucun des deux n'ouvre de droit.</p>
        </div>
        <div class="keybox"><h4>Exemple : la famille Obrist</h4>
          <p>M. et Mme Obrist ont 34 ans et trois enfants de 3, 6 et 9 ans. Il travaille à
          80 % pour <b>6 000 fr.</b> par mois ; elle tient le ménage et travaille un jour par
          semaine pour <b>1 400 fr.</b> M. Obrist décède brusquement d'une crise
          cardiaque.</p>
          <p>Le risque réalisé est la <b>perte du revenu du soutien de famille alors que les
          besoins demeurent</b> : les 6 000 fr. disparaissent quand le loyer, la nourriture
          et l'éducation de trois enfants restent à payer sur 1 400 fr. C'est la définition
          même du risque décès.</p>
        </div>`
    },
    {
      h: "Les risques d'accident et de maladie",
      html: `
        <p>Ces deux risques sont les seuls à produire <b>simultanément</b> des frais et une
        perte de revenu.</p>
        <div class="keybox"><h4>Dommage corporel et dommage matériel</h4>
          <p>Un même accident se répartit entre <b>deux mondes</b>. Les deux jambes cassées
          du conducteur et ses frais de physiothérapie sont un <b>dommage corporel</b> : ils
          relèvent des assurances de personnes. La voiture détruite dans la sortie de route
          est un <b>dommage matériel</b> : elle relève de l'assurance de choses, donc du
          module non-vie. <b>La prévoyance ne traite que du dommage corporel.</b></p>
        </div>
        <p><b>Les trois catégories de frais</b> suivent trois temps : on secourt, on soigne,
        on rétablit.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Sauvetage</th><th>Traitement</th><th>Réhabilitation</th></tr>
          <tr><td>Le transport en ambulance jusqu'à l'hôpital, le dégagement</td><td>Les honoraires du chirurgien, l'hospitalisation, les médicaments</td><td>Les séances de physiothérapie pour réapprendre à marcher, le recyclage</td></tr>
        </table></div>
        <p>Ce sont les coûts les plus directs de l'accident — et <b>même un cas léger se
        chiffre en milliers de francs</b>, avant même toute perte de gain.</p>
        <div class="keybox"><h4>Pourquoi l'indépendant est plus exposé</h4>
          <p>Chez le <b>salarié</b>, l'incapacité de travail et l'incapacité de gain sont
          <b>décalées</b> : l'employeur doit continuer à verser le salaire pendant un
          certain temps, ce qui amortit le choc. Chez l'<b>indépendant</b>, les deux
          <b>coïncident</b> — pas de travail, pas de revenu, <b>dès le premier jour</b>.</p>
        </div>`
    },
    {
      h: "Le risque d'invalidité",
      html: `
        <div class="keybox"><h4>Incapacité de travail et incapacité de gain</h4>
          <p>Le support signale lui-même le piège.</p>
          <ul>
            <li>L'<b>incapacité de travail</b> est <b>temporaire</b> : on est empêché de
            travailler pour un temps. Un employé grippé arrêté dix jours, un vendeur arrêté
            un mois pour dépression puis qui reprend.</li>
            <li>L'<b>incapacité de gain</b> est l'<b>impossibilité, complète ou
            partielle, d'exercer une activité lucrative</b>. Une cavalière paralysée du
            bassin qui ne peut plus exercer son métier ; le même vendeur, jugé incurable
            après deux ans de dépression.</li>
          </ul>
          <p>Le cas du vendeur montre le <b>basculement</b> : la première se transforme en
          la seconde quand elle dure.</p>
        </div>
        <p><b>Quatre causes</b> peuvent conduire à l'invalidité :</p>
        <ul>
          <li>une <b>maladie physique</b> grave ;</li>
          <li>une <b>maladie psychique</b> grave — la dépression grave invalide comme une
          myopathie ;</li>
          <li>un <b>accident</b> ;</li>
          <li>une <b>infirmité congénitale</b>.</li>
        </ul>
        <p>Le licenciement n'en fait pas partie : il relève du chômage, car il supprime le
        revenu <b>sans toucher à la capacité de gain</b>.</p>
        <p><b>Les conséquences économiques</b> sont de trois ordres :</p>
        <ul>
          <li>la <b>perte de gain</b>, qui peut être <b>complète ou partielle</b> ;</li>
          <li>des <b>dépenses supplémentaires durables</b> ;</li>
          <li>des <b>mesures de réinsertion</b>, en général <b>onéreuses</b>.</li>
        </ul>
        <div class="keybox"><h4>Ne plus pouvoir exercer son métier n'est pas ne plus pouvoir travailler</h4>
          <p>Recyclage, apprentissage d'une nouvelle activité et moyens auxiliaires
          permettent souvent de retrouver tout ou partie de son indépendance économique.
          C'est la logique même du principe <b>« la réadaptation prime la rente »</b> que
          l'on retrouvera dans l'AI.</p>
        </div>`
    },
    {
      h: "Les risques de chômage, de service et de maternité",
      html: `
        <p><b>Le chômage.</b> Seuls les <b>travailleurs dépendants</b> — les salariés —
        peuvent être admis dans la communauté des assurés. Les indemnités sont
        <b>limitées dans le temps</b> : elles servent à <b>combler le manque à gagner
        pendant la recherche d'un nouvel emploi</b>. L'indemnité accompagne une transition,
        elle ne remplace pas durablement un salaire — sans limite de durée, l'incitation à
        retrouver un emploi disparaîtrait.</p>
        <p><b>Le service.</b> Un soldat est nourri et logé, et pourtant il subit une perte
        de gain : <b>ses charges fixes continuent de courir alors que son salaire
        s'interrompt</b>. Loyer, primes d'assurance, entretien de la famille — rien de tout
        cela ne s'arrête parce qu'on porte l'uniforme, et la solde de quelques francs par
        jour n'y suffit pas. D'où le régime des allocations pour perte de gain.</p>
        <p><b>La maternité et les congés de famille.</b> Quatre congés, deux durées.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>14 semaines</th><th>14 jours</th></tr>
          <tr>
            <td>Le <b>congé de maternité</b> d'une femme active<br>
            Le <b>congé de prise en charge</b> d'un enfant gravement atteint dans sa santé
            <i>(depuis le 1<sup>er</sup> juillet 2021)</i></td>
            <td>Le <b>congé de paternité</b>, à prendre dans les six mois suivant la naissance
            <i>(depuis le 1<sup>er</sup> janvier 2021)</i><br>
            Le <b>congé d'adoption</b> pour l'accueil d'un enfant de moins de quatre ans
            <i>(depuis le 1<sup>er</sup> janvier 2023)</i></td>
          </tr>
        </table></div>
        <p>Le moyen mnémotechnique : <b>quatorze semaines quand il s'agit de soigner ou de
        relever une mère ; quatorze jours quand il s'agit d'accueillir.</b></p>`
    },
    {
      h: "Récapitulation des risques assurés",
      html: `
        <p>La récapitulation du support tient en une idée : <b>chaque risque se décrit par
        la perte de revenu qu'il provoque, à laquelle s'ajoutent parfois des frais.</b></p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Risque</th><th>Conséquence financière</th></tr>
          <tr><td><b>Âge</b></td><td>La perte du revenu de l'activité lucrative au moment de la retraite</td></tr>
          <tr><td><b>Décès</b></td><td>La perte du revenu après la disparition du soutien de famille</td></tr>
          <tr><td><b>Accident</b> et <b>maladie</b></td><td>Les frais de sauvetage, de traitement et de réhabilitation, <b>puis</b> la perte du revenu</td></tr>
          <tr><td><b>Invalidité</b></td><td>La perte de gain, <b>plus</b> des dépenses supplémentaires durables et des mesures de réinsertion</td></tr>
          <tr><td><b>Chômage</b></td><td>La perte du revenu pendant la recherche d'un emploi</td></tr>
          <tr><td><b>Service</b></td><td>La perte du revenu pendant une affectation d'utilité publique</td></tr>
          <tr><td><b>Maternité</b></td><td>La perte du revenu pendant le congé</td></tr>
        </table></div>
        <div class="keybox"><h4>La ligne de partage à retenir</h4>
          <p><b>L'accident et la maladie cumulent frais et perte de revenu. L'invalidité y
          ajoute des frais durables. L'âge, le décès, le chômage, le service et la maternité
          ne touchent que le revenu.</b> Trois catégories, et c'est sur elles que se
          construit toute la suite du cours : qui paie les frais, qui remplace le revenu,
          et qui finance la réinsertion.</p>
        </div>`
    }
  ];

  // Ces sections ouvrent le chapitre : on les place avant celles déjà chargées.
  c1.sections = sections.concat(c1.sections || []);
})();
