/* =============================================================
   AFA – Module 5, Vie et prévoyance
   LE COURS

   Reconstruction du support officiel AFA du profil Vie, Circle par
   Circle, à partir des pages de myAFA. Les montants sont ceux
   valables dès le 1er janvier 2027 (voir reference-montants-2027.md).

   Ce fichier ne contient aucune question : il remplit les `sections`
   des chapitres de m5. Il se charge après data-module5-vie.js.
   ============================================================= */
(function () {
  const M = (window.AFA_MODULES || []).find(x => x.id === 'm5');
  if (!M) return;
  const ch = (id) => M.chapters.find(c => c.id === id);
  const put = (id, sections) => { const c = ch(id); if (c) c.sections = (c.sections || []).concat(sections); };

  /* ═══════════════════════════════════════════════════════════
     c1 — Bases et réseau des assurances sociales
     Leçon « Réseau d'assurances en bref »
     ═══════════════════════════════════════════════════════════ */
  put('c1', [
    {
      h: "Assurances sociales et assurances privées : la ligne de partage",
      html: `
        <p>Tout le système suisse de prévoyance repose sur une distinction qu'il faut
        pouvoir énoncer sans hésiter : <b>d'où vient le lien d'assurance</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th></th><th>Assurance sociale</th><th>Assurance privée</th></tr>
          <tr><td><b>Origine du lien</b></td><td>La <b>loi</b> — l'affiliation est imposée</td><td>Un <b>contrat</b> librement conclu</td></tr>
          <tr><td><b>Prestations</b></td><td>Fixées par la loi</td><td>Fixées par les CGA et la police</td></tr>
          <tr><td><b>Admission</b></td><td><b>Garantie</b> : personne ne peut être exclu</td><td>L'assureur est <b>libre</b> de refuser</td></tr>
          <tr><td><b>Prime / cotisation</b></td><td>Suit le <b>salaire</b> (solidarité)</td><td>Suit le <b>risque</b> : âge, sexe, profession, état de santé</td></tr>
          <tr><td><b>Loi applicable</b></td><td>Une <b>loi spéciale</b> par régime (LAVS, LAI, LPC, LPP, LAA, LAMal, LACI, LAPG)</td><td>La <b>LCA</b></td></tr>
        </table></div>
        <p>C'est l'<b>orientation sociale</b>, fondée sur la solidarité, qui explique toute
        la colonne de gauche. Le 3<sup>e</sup> pilier n'a pas de loi spéciale : il relève
        de la LCA comme n'importe quelle assurance privée.</p>`
    },
    {
      h: "Les deux limites de la protection sociale",
      html: `
        <p>Les assurances sociales ne promettent pas de tout réparer. Deux restrictions
        découlent de leur principe même :</p>
        <ul>
          <li>Elles garantissent une <b>protection de base</b>, et non le rétablissement
          du patrimoine dans son état d'avant le sinistre ;</li>
          <li>Tous les risques ne sont <b>pas couverts avec la même intensité</b>.</li>
        </ul>
        <p>D'où des lacunes, que l'assurance privée vient combler — c'est tout le sens du
        mot <b>complémentaire</b>. Deux exemples qui reviennent constamment :</p>
        <ul>
          <li><b>L'assurance maladie sociale paie les soins, pas le salaire perdu.</b>
          La couverture de la perte de gain en cas de maladie n'est pas obligatoire.</li>
          <li><b>L'indépendant n'est pas soumis au 2<sup>e</sup> pilier.</b> Il garde la
          couverture des besoins vitaux et perd le maintien du niveau de vie.</li>
        </ul>
        <p>On conclut donc une assurance de personnes complémentaire pour <b>étendre</b> la
        protection de base sur un ou plusieurs risques, ou pour <b>combler</b> les lacunes
        qui découlent de la situation personnelle de l'assuré. Jamais pour remplacer.</p>`
    },
    {
      h: "Le système des trois piliers",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr><th></th><th>1<sup>er</sup> pilier<br>prévoyance étatique</th><th>2<sup>e</sup> pilier<br>prévoyance professionnelle</th><th>3<sup>e</sup> pilier<br>prévoyance individuelle</th></tr>
          <tr><td><b>Pour qui</b></td><td>Obligatoire pour <b>toute la population</b></td><td>Obligatoire pour les <b>travailleurs dépendants</b></td><td><b>Facultative</b></td></tr>
          <tr><td><b>Objectif</b></td><td>Couverture des <b>besoins vitaux</b></td><td><b>Maintien de manière appropriée du niveau de vie antérieur</b> (= protection de base avec le 1<sup>er</sup> pilier)</td><td><b>Extension</b> de la protection de base (compléments individuels au 1<sup>er</sup> et 2<sup>e</sup> pilier)</td></tr>
          <tr><td><b>Contenu</b></td><td>AVS, AI, prestations complémentaires (PC)</td><td>Prévoyance professionnelle (PP), assurance-accidents (AA)</td><td>Prévoyance liée (3a), prévoyance libre (3b)</td></tr>
          <tr><td><b>Prestations</b></td><td>Indemnité journalière (AI), rentes (AVS et AI), allocation pour impotent (AVS et AI)</td><td>Indemnité journalière (AA), rentes (PP et AA), frais de traitement et de guérison (AA)</td><td>Capital ou rente selon la solution d'assurance</td></tr>
        </table></div>
        <p><b>Les autres assurances sociales</b>, hors tableau : assurance maladie sociale,
        assurance chômage, allocations pour perte de gain, allocation de maternité, de
        paternité, de prise en charge et d'adoption.</p>
        <div class="keybox"><h4>La LPGA</h4>
          <p>La loi fédérale sur la <b>partie générale du droit des assurances sociales</b>
          est la grammaire commune du système : elle définit les notions valables partout
          (invalidité, incapacité de gain, gain assuré) et pose les <b>règles de
          coordination</b> qui évitent qu'un même dommage soit indemnisé deux fois.</p>
        </div>`
    },
    {
      h: "Monopoles de l'État et autorités de surveillance",
      html: `
        <p>Contrairement à une idée reçue, l'État ne détient pas le monopole de toutes les
        assurances sociales. Il n'en détient que deux — trois avec les APG.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Régime</th><th>Monopole ?</th><th>Autorité suprême</th></tr>
          <tr><td>1<sup>er</sup> pilier : AVS, AI, PC</td><td><b>Oui</b></td><td><b>OFAS</b> — Office fédéral des assurances sociales</td></tr>
          <tr><td>Assurance-chômage</td><td><b>Oui</b></td><td><b>Seco</b> — caisses cantonales et ORP pour l'exécution</td></tr>
          <tr><td>Prévoyance professionnelle</td><td>Non</td><td>Autorités de surveillance LPP</td></tr>
          <tr><td>Assurance-maladie sociale</td><td>Non</td><td>OFSP</td></tr>
          <tr><td>Assureurs privés</td><td>Non</td><td>FINMA</td></tr>
        </table></div>
        <p>L'absence de monopole ne signifie pas l'absence d'obligation : l'employeur
        <b>doit</b> affilier son personnel à la prévoyance professionnelle, mais il
        <b>choisit</b> l'institution. C'est la différence entre un marché réglementé et un
        monopole.</p>`
    },
    {
      h: "La gamme des produits des assureurs privés",
      html: `
        <ul>
          <li><b>Assurance vie individuelle</b> — protège contre la vieillesse, le décès et
          l'invalidité. Conclue surtout dans le cadre du <b>3<sup>e</sup> pilier</b>. Quatre
          familles : assurances de risque (décès, incapacité de gain), assurances de
          capitaux (avec part d'épargne, surtout les mixtes), assurances de rentes viagères,
          formes spéciales (assurance vie liée à un fonds).</li>
          <li><b>Assurance vie collective</b> — conclue par les entreprises ou leurs
          institutions de prévoyance pour garantir la PP vieillesse, survivants et
          invalidité. C'est le domaine de la <b>fondation collective</b>.</li>
          <li><b>Assurance accidents</b> — collective (protection de base obligatoire du
          2<sup>e</sup> pilier, extensible par des complémentaires) ; <b>facultative selon
          la LAA</b> pour les employeurs, les indépendants et les membres de la famille qui
          collaborent sans être assurés obligatoirement ; <b>individuelle hors cadre
          LAA</b> pour les personnes sans activité lucrative, les visiteurs d'une entreprise
          et les occupants d'un véhicule.</li>
          <li><b>Assurance maladie</b> — les assureurs privés se limitent pour l'essentiel
          aux <b>indemnités journalières en cas de maladie</b> : collectives pour les
          entreprises, individuelles pour les privés.</li>
        </ul>
        <div class="keybox"><h4>Deux réflexes de conseil</h4>
          <ul>
            <li>Les assurances accidents <b>hors cadre LAA</b> (visiteurs, occupants) sont
            des produits d'assurance privée, régis par la <b>LCA</b>.</li>
            <li>La plupart des salariés sont assurés <b>deux fois</b> contre l'accident :
            par la LAA et par la LAMal. On fait <b>rayer la couverture accident de la
            police maladie</b> plutôt que de payer deux fois.</li>
          </ul>
        </div>`
    },
    {
      h: "Indemnités journalières en cas de maladie",
      html: `
        <p>La loi oblige l'employeur à verser le salaire entier pendant une certaine
        période — <b>trois semaines la première année de service</b>, puis une durée qui
        croît avec l'ancienneté. C'est insuffisant en cas de maladie de longue durée, et
        plus encore pour les travailleurs qui ont peu d'années de service.</p>
        <ul>
          <li><b>Assurance collective pour entreprises.</b> Conclue le plus souvent
          volontairement, parfois imposée par une <b>convention collective de travail</b>.
          Les formules les plus répandues garantissent <b>un certain pourcentage du salaire
          — p. ex. 80 % — pendant 720 ou 730 jours</b>. Cette durée d'environ deux ans
          couvre le délai d'attente de l'AI, qui exige une incapacité d'un an avant
          d'ouvrir le droit à la rente.</li>
          <li><b>Assurance individuelle.</b> Pour qui n'est pas affilié à une collective.
          Au choix : <b>selon la LAMal</b> auprès d'une caisse maladie — seule assurance
          sociale dont l'affiliation soit <b>facultative</b>, et où l'assureur <b>ne peut
          pas refuser</b> un mauvais risque — ou <b>selon la LCA</b> auprès d'un assureur
          privé, qui peut alors sélectionner.</li>
        </ul>`
    }
  ]);

  /* ═══════════════════════════════════════════════════════════
     c2 — 1er pilier : AVS, AI et PC
     Leçons « AVS, AI et PC en bref » et « Personnes assurées et cotisations »
     ═══════════════════════════════════════════════════════════ */
  put('c2', [
    {
      h: "Le but du premier pilier",
      html: `
        <p>L'AVS, l'AI et les PC forment le premier pilier de la prévoyance
        <b>vieillesse, décès et invalidité</b>. C'est la prévoyance étatique.</p>
        <ul>
          <li><b>L'AVS</b> couvre les risques de <b>vieillesse</b> et de <b>décès</b> ;</li>
          <li><b>L'AI</b> couvre le risque d'<b>invalidité</b> ;</li>
          <li><b>Les PC</b> interviennent quand les deux premières ne suffisent pas.</li>
        </ul>
        <p>Le premier pilier vise à garantir une <b>base d'existence</b> aux personnes
        âgées, aux invalides et aux survivants. L'expression est à prendre <b>à la
        lettre</b> : l'AVS et l'AI doivent couvrir les « besoins vitaux ». Si leurs
        prestations n'y suffisent pas, l'État verse des <b>prestations complémentaires</b>.
        Grâce à cette manne supplémentaire du premier pilier, les assurés dans le besoin
        disposent du <b>minimum vital</b>.</p>
        <div class="keybox"><h4>Pourquoi AVS et AI s'étudient ensemble</h4>
          <p>Elles sont étroitement liées et fonctionnent en grande partie de la même
          manière — mêmes caisses, mêmes cotisations, même échelle de rentes. Les
          différences se rencontrent surtout au niveau des <b>prestations</b>.</p>
        </div>`
    },
    {
      h: "La rente maximale et le revenu qui y donne droit (2027)",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Année 2027</th><th>par mois (CHF)</th><th>par année (CHF)</th></tr>
          <tr><td>Rente de vieillesse maximale</td><td><b>2 560</b></td><td><b>30 720</b></td></tr>
          <tr><td>Revenu annuel moyen pour l'obtenir</td><td>7 680</td><td><b>92 160</b></td></tr>
        </table></div>
        <p>Deux rapports à mémoriser, parce qu'ils relient le 1<sup>er</sup> et le
        2<sup>e</sup> pilier :</p>
        <ul>
          <li>Le revenu annuel moyen qui donne droit à la rente maximale vaut
          <b>trois fois</b> la rente maximale annuelle : 3 × 30 720 = <b>92 160</b>.</li>
          <li>Ce même chiffre de 92 160 fr. est la <b>limite supérieure du salaire annuel
          LPP</b>. Le piège d'examen fonctionne dans les deux sens.</li>
        </ul>
        <p>Rente de vieillesse <b>minimale</b> : 1 280 fr. par mois. Plafond pour un couple
        (deux rentes individuelles) : 3 840 fr. par mois. La rente de vieillesse est versée
        <b>13 fois</b> ; la rente AI reste à 12 versements.</p>`
    },
    {
      h: "Qui fait partie du cercle des personnes assurées",
      html: `
        <p><b>Sont obligatoirement assurés :</b></p>
        <ul>
          <li>Les personnes <b>non actives</b> qui ont leur <b>domicile en Suisse</b> —
          surtout les enfants, les étudiants et les personnes au foyer. <b>La nationalité
          ne joue aucun rôle.</b></li>
          <li>Les personnes qui <b>habitent et / ou travaillent en Suisse</b>, salariés
          comme indépendants, quelle que soit leur nationalité. Les <b>frontaliers</b> —
          qui travaillent en Suisse mais sont domiciliés à l'étranger — sont en principe
          également soumis à l'AVS.</li>
          <li>Les <b>citoyens suisses qui travaillent à l'étranger</b> :
            <ul>
              <li>au service de la <b>Confédération</b> (p. ex. le personnel des ambassades suisses) ;</li>
              <li>au service d'<b>organisations internationales</b> avec lesquelles le Conseil fédéral a conclu un accord (CICR, Croissant-Rouge) ;</li>
              <li>au service d'<b>organisations d'entraide de la DDC</b>, la Direction du développement et de la coopération (Caritas, Helvetas, EPER, Swissaid, Terre des Hommes).</li>
            </ul>
          </li>
        </ul>
        <p><b>Ne sont pas assurées</b>, bien qu'elles aient leur domicile ou leur lieu de
        travail en Suisse :</p>
        <ul>
          <li>les <b>diplomates étrangers</b>, surtout le personnel des ambassades ;</li>
          <li>les <b>fonctionnaires étrangers des organisations internationales</b>,
          libérés de l'obligation de s'assurer en vertu d'un accord conclu avec le Conseil
          fédéral — p. ex. les collaborateurs étrangers de l'ONU, de l'OIT ou de l'OMS à
          Genève.</li>
        </ul>`
    },
    {
      h: "Quitter la Suisse : maintien, détachement, assurance facultative",
      html: `
        <p><b>Principe :</b> les personnes qui quittent la Suisse ne sont en principe plus
        soumises à l'AVS. Trois exceptions :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Situation</th><th>Conditions</th></tr>
          <tr>
            <td><b>Assurés détachés à l'étranger</b><br>— restent soumis à l'AVS</td>
            <td>Travail <b>temporaire</b> à l'étranger, <b>24 mois au maximum</b> en
            général, pour le compte d'un employeur <b>en Suisse</b>, avec retour en Suisse
            une fois le travail terminé.</td>
          </tr>
          <tr>
            <td><b>Maintien de l'affiliation</b><br>— travailleurs qui s'installent à
            l'étranger et y travaillent</td>
            <td>Continuer à être payé par un employeur en Suisse ; avoir été soumis à
            l'obligation de cotiser pendant <b>5 ans au moins</b> avant le départ ; et
            <b>l'accord de l'employeur</b>.<br>Peuvent aussi rester affiliées les personnes
            qui séjournent temporairement à l'étranger <b>pour faire des études</b> et qui
            n'ont pas dépassé <b>30 ans</b>.</td>
          </tr>
          <tr>
            <td><b>Assurance facultative</b></td>
            <td>Réservée aux ressortissants <b>suisses et de l'UE / AELE</b> ; avoir cotisé
            <b>au moins 5 ans</b> à l'AVS avant de quitter la Suisse ; et le nouveau
            domicile doit se trouver <b>en dehors de l'UE et de l'AELE</b>.</td>
          </tr>
        </table></div>
        <p>Pour les <b>mineurs</b> et les <b>personnes mariées sans activité lucrative</b>
        qui étaient libérés du paiement des cotisations pour une raison quelconque, les
        années de domicile en Suisse comptent comme <b>années d'assurance</b>.</p>
        <div class="keybox"><h4>Accords internationaux</h4>
          <p>Avant un long voyage ou un séjour à l'étranger, il faut vérifier ses droits.
          La Suisse a conclu de nombreux accords contenant des règles spéciales ; le plus
          important est l'<b>accord sur la libre circulation des personnes</b> avec l'UE.
          Son détail n'est pas exigé à l'examen. Ce qu'il faut retenir : les <b>services
          d'information des caisses de compensation cantonales AVS</b> sont compétents pour
          toute question d'assurances sociales liée à un séjour à l'étranger.</p>
        </div>`
    },
    {
      h: "Qui est soumis à l'obligation de cotiser",
      html: `
        <p>Tous les assurés doivent cotiser, mais la <b>durée</b> de cette obligation
        n'est pas la même pour tous.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>De la naissance au 31 décembre de l'année du <b>17<sup>e</sup></b> anniversaire</th>
            <th>Dès le 1<sup>er</sup> janvier qui suit le <b>17<sup>e</sup></b> anniversaire, jusqu'au 31 décembre de l'année des <b>20 ans</b></th>
            <th>Dès le 1<sup>er</sup> janvier qui suit le <b>20<sup>e</sup></b> anniversaire, jusqu'à l'<b>âge de référence</b></th>
            <th>Après l'<b>âge de référence</b></th>
          </tr>
          <tr>
            <td><b>Pas d'obligation de cotiser</b></td>
            <td>Obligation <b>seulement</b> pour les personnes exerçant une <b>activité lucrative</b> (principale ou accessoire)</td>
            <td>Obligation pour les personnes exerçant une activité lucrative <b>et</b> pour les personnes <b>sans activité lucrative</b></td>
            <td>Obligation <b>uniquement</b> pour qui continue à exercer une activité lucrative, à l'exclusion des montants-limites non soumis à l'AVS</td>
          </tr>
        </table></div>
        <div class="keybox"><h4>Deux exemples du support</h4>
          <ul>
            <li><b>Remo Vinet</b> commence son apprentissage le 5 août 2026 et aura 16 ans
            le 3 novembre. Il devra cotiser <b>à partir du 1<sup>er</sup> janvier 2028</b>,
            premier jour de l'année qui suit celle de son 17<sup>e</sup> anniversaire.</li>
            <li><b>Julianne Mollet</b> a eu 19 ans le 3 mars 2025. Elle étudie à HEC, ses
            cours sont payés par ses parents, elle n'a pas d'activité lucrative. Elle devra
            cotiser <b>à partir du 1<sup>er</sup> janvier 2027</b> : les personnes non
            actives cotisent dès l'année qui suit celle de leur 20<sup>e</sup>
            anniversaire.</li>
          </ul>
        </div>
        <p>Les salariés ne sont pas les seuls à devoir cotiser : les <b>employeurs</b> y
        sont également tenus. <b>Travailleur et employeur paient chacun la moitié</b> ; les
        <b>indépendants</b> s'acquittent de la totalité. Les cotisations des <b>chômeurs</b>
        sont partagées à parts égales entre le chômeur et la caisse de chômage, la part du
        chômeur étant déduite de l'indemnité.</p>`
    },
    {
      h: "L'âge de référence (AVS 21)",
      html: `
        <p>La réforme <b>AVS 21</b> est entrée en vigueur le <b>1<sup>er</sup> janvier
        2024</b>. Le terme « âge de la retraite » y est remplacé par <b>« âge de
        référence »</b>.</p>
        <p>L'âge de référence des femmes est augmenté progressivement de <b>trois mois par
        an</b>. L'augmentation a débuté <b>un an après</b> l'entrée en vigueur, soit en
        <b>2025</b>. Les femmes nées en <b>1960</b> avaient 64 ans en 2024 et ne sont donc
        pas concernées.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Année de naissance</th><th>Âge de référence</th></tr>
          <tr><td>1961</td><td>64 ans + 3 mois</td></tr>
          <tr><td>1962</td><td>64 ans + 6 mois</td></tr>
          <tr><td>1963</td><td>64 ans + 9 mois</td></tr>
          <tr><td>1964 et suivantes</td><td>65 ans</td></tr>
        </table></div>
        <p>À partir de <b>2028</b>, l'âge de référence des femmes est le même que celui des
        hommes : <b>65 ans</b>. Le même âge de référence s'applique à la <b>prévoyance
        professionnelle</b>.</p>`
    },
    {
      h: "Cotisations des salariés : le salaire déterminant et les taux",
      html: `
        <p>La cotisation AVS se calcule au prorata du <b>revenu du travail</b> — on parle de
        <b>salaire déterminant</b> ou de <b>revenu AVS</b>. Le taux et l'assiette diffèrent
        selon qu'il s'agit de travailleurs dépendants, d'indépendants ou de personnes sans
        activité lucrative.</p>
        <p>Pour les salariés, le revenu AVS correspond au <b>salaire brut tel qu'il figure
        sur le certificat de salaire</b> : le salaire de base <b>augmenté des
        indemnités</b> — commissions, 13<sup>e</sup> mois, gratifications, cadeaux pour
        années de service, participations au bénéfice, primes de fidélité. Les
        <b>prestations en nature</b> (nourriture, logement) en font également partie et
        doivent être converties en numéraire.</p>
        <p>Les cotisations sont versées à la <b>caisse de compensation AVS</b>.
        L'<b>employeur est responsable du prélèvement</b> : il déduit la part de l'employé
        à chaque paiement de salaire. Comme les caisses de compensation gèrent aussi l'AI et
        les APG, les cotisations de ces <b>trois</b> assurances sont prélevées <b>en
        bloc</b>, moitié par l'employeur et moitié par le travailleur.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Taux 2027 (du salaire AVS)</th><th>Total</th><th>dont ½ travailleur</th><th>dont ½ employeur</th></tr>
          <tr><td>AVS</td><td>8,70 %</td><td>4,35 %</td><td>4,35 %</td></tr>
          <tr><td>AI</td><td>1,40 %</td><td>0,70 %</td><td>0,70 %</td></tr>
          <tr><td>APG</td><td>0,50 %</td><td>0,25 %</td><td>0,25 %</td></tr>
          <tr><th>Total</th><th>10,6 %</th><th>5,3 %</th><th>5,3 %</th></tr>
        </table></div>
        <p>Les <b>frais d'administration</b> des caisses sont facturés aux
        <b>employeurs</b>. Ils varient selon la caisse de compensation mais ne dépassent pas
        <b>5 % de la somme des cotisations AVS/AI/APG</b> (part employeur et part
        travailleur réunies).</p>
        <div class="keybox"><h4>Exemple</h4>
          <p>Cotisations AVS, AI et APG = 19 825 fr. → frais d'administration de 5 % =
          <b>991,25 fr.</b></p>
        </div>`
    },
    {
      h: "Cotisations des indépendants : le barème dégressif",
      html: `
        <p>Les travailleurs indépendants versent la <b>totalité</b> des cotisations à la
        caisse de compensation <b>de leur canton</b> ou à celle de <b>leur association
        professionnelle</b>. Le taux dépend du <b>revenu net soumis à cotisation</b>,
        déterminé sur la base des <b>impôts sur le revenu</b>.</p>
        <p>Pour l'année en cours, la caisse perçoit des <b>cotisations provisoires</b>
        fondées sur les revenus actuels. Dès que les autorités fiscales lui communiquent le
        montant définitif de l'impôt sur le revenu, elle calcule les <b>cotisations
        définitives</b> et, selon le cas, demande un supplément ou procède à un
        remboursement.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Revenu AVS/AI/APG 2027</th><th>Taux</th></tr>
          <tr><td>Revenu supérieur à <b>61 500 fr.</b> (taux fixe)</td><td><b>10 %</b></td></tr>
          <tr><td>59 000 à 61 500 fr.</td><td>9,321 %</td></tr>
          <tr><td>…</td><td>…</td></tr>
          <tr><td>10 300 à 17 700 fr.</td><td>5,371 %</td></tr>
          <tr><td>0 à 10 300 fr.</td><td><b>541 fr. par année</b> (cotisation minimale)</td></tr>
        </table></div>
        <p>C'est un <b>barème dégressif</b> : plus le revenu est faible, plus le taux
        baisse, jusqu'à la cotisation minimale. Les deux bornes à retenir sont
        <b>10 300</b> et <b>61 500</b> fr.</p>`
    },
    {
      h: "Cotisations des personnes sans activité lucrative : la fortune fictive",
      html: `
        <p>Même ceux qui n'ont pas de revenu professionnel doivent cotiser. L'obligation
        commence le <b>1<sup>er</sup> janvier de l'année qui suit le 20<sup>e</sup>
        anniversaire</b>. Comme les indépendants, ils versent leurs cotisations à la
        <b>caisse cantonale de compensation</b>.</p>
        <p>Le calcul se fonde sur deux éléments : la <b>fortune</b> et le <b>revenu sous
        forme de rente</b> (revenu de remplacement ou de substitution).</p>
        <div class="keybox"><h4>Ce qui ne compte pas comme revenu sous forme de rente</h4>
          <ul>
            <li>les prestations de l'<b>AI</b> ;</li>
            <li>les <b>prestations complémentaires</b> à l'AVS et à l'AI ;</li>
            <li>les <b>prestations transitoires</b> pour chômeurs âgés.</li>
          </ul>
        </div>
        <p>Le <b>tableau synoptique des taux de cotisations</b> établi par l'OFAS fixe la
        cotisation ; il est <b>contraignant</b>. Le revenu AVS est calculé sur une
        <b>fortune technique, dite fictive</b> :</p>
        <p style="text-align:center"><b>Fortune (déclaration fiscale) + 20 × revenu annuel
        sous forme de rentes (sauf rentes AI) = fortune fictive</b></p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Fortune fictive 2027</th><th>Cotisations AVS/AI/APG par année</th></tr>
          <tr><td>9 160 000 fr. et plus</td><td>maximum <b>27 050 fr.</b></td></tr>
          <tr><td>…</td><td>…</td></tr>
          <tr><td>460 000 à 510 000 fr.</td><td>869,20 fr.</td></tr>
          <tr><td>410 000 à 460 000 fr.</td><td>763,20 fr.</td></tr>
          <tr><td>360 000 à 410 000 fr.</td><td>657,20 fr.</td></tr>
          <tr><td>inférieure à 360 000 fr.</td><td>minimum <b>541 fr.</b></td></tr>
        </table></div>
        <div class="keybox"><h4>Les deux exemples du support</h4>
          <ul>
            <li><b>Mme Bluche</b>, 22 ans, étudiante, sans fortune, ses études payées par
            ses parents. L'aide des parents <b>n'est pas un revenu de substitution</b> :
            elle paie la cotisation minimale, <b>541 fr.</b></li>
            <li><b>M. Dulac</b>, invalide depuis un accident de voiture, perçoit une rente
            AI de 21 600 fr. et une rente AA de 21 240 fr. par année ; sa déclaration
            fiscale fait état d'une fortune de 55 000 fr.<br>
            Fortune fictive = 55 000 + (20 × 21 240) = <b>479 800 fr.</b> → cotisation
            <b>869,20 fr.</b> La rente AI de 21 600 fr. <b>n'entre pas</b> dans le
            calcul.</li>
          </ul>
          <p>S'y ajoutent les frais d'administration de la caisse, <b>5 % au maximum</b>.</p>
        </div>`
    },
    {
      h: "Cas spécial : le conjoint au foyer",
      html: `
        <p>Lorsque, dans un couple marié ou en partenariat enregistré, <b>les deux
        conjoints travaillent</b>, chacun est soumis à cotisations et paie celles qui
        correspondent à son propre revenu — peu importe qu'il soit salarié ou
        indépendant.</p>
        <p>Il en va autrement lorsque l'un des conjoints <b>renonce à son activité
        lucrative</b>. Celui qui reste au foyer <b>remplit automatiquement son devoir de
        cotiser</b> si son partenaire verse <b>au moins le double de la cotisation minimale
        AVS des personnes sans activité lucrative</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Année 2027 — libération de l'obligation de cotiser</th></tr>
          <tr><td>Cotisations AVS du conjoint actif supérieures à <b>1 082 fr. par
          année</b> (= 2 × le montant minimal de 541 fr.)</td></tr>
        </table></div>
        <div class="keybox"><h4>Exemple</h4>
          <p><b>M. Vuillaume</b> est homme au foyer : il s'occupe du ménage et des enfants.
          Sa femme est cheffe de service dans une fiduciaire. En tant que salariée, ses
          cotisations AVS sont déduites directement de son salaire.</p>
          <p>Mme Vuillaume gagne <b>76 000 fr. par an</b> (salaire AVS). Avec son employeur,
          elle verse annuellement <b>8 056 fr.</b> de cotisations AVS/AI/APG — soit
          exactement 76 000 × 10,6 %. Sa contribution dépassant largement le double de la
          cotisation minimale des personnes non actives, <b>son mari ne devra rien
          payer</b>.</p>
        </div>`
    },
    {
      h: "Récapitulation — personnes assurées et cotisations",
      html: `
        <p><b>Personnes assurées à l'AVS</b></p>
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>Régime obligatoire</th>
            <td>
              <ul>
                <li>Personnes non actives domiciliées en Suisse</li>
                <li>Personnes actives habitant et travaillant en Suisse</li>
                <li>Frontaliers travaillant en Suisse mais domiciliés à l'étranger</li>
                <li>Citoyens suisses travaillant à l'étranger au service de la Confédération, de certaines organisations internationales et des œuvres d'entraide reconnues par la Confédération</li>
              </ul>
            </td>
          </tr>
          <tr>
            <th>Ne sont pas assurés</th>
            <td>
              <ul>
                <li>Les diplomates étrangers en Suisse</li>
                <li>Les fonctionnaires étrangers d'organisations internationales basées en Suisse</li>
              </ul>
            </td>
          </tr>
          <tr>
            <th>Maintien de l'affiliation à l'AVS / assurance facultative</th>
            <td>Dans certains cas, les ressortissants suisses séjournant à l'étranger peuvent rester affiliés à l'AVS ou s'assurer facultativement.</td>
          </tr>
        </table></div>

        <p><b>Personnes soumises à cotisation</b></p>
        <ul>
          <li>Les cotisations des <b>salariés</b> sont payées pour <b>moitié par
          l'employeur et moitié par l'employé</b>.</li>
          <li>Les <b>indépendants</b> et les <b>personnes sans activité lucrative</b>
          paient les cotisations <b>de leur propre poche</b>.</li>
        </ul>

        <p><b>Âge de référence</b> — à partir de 2025, l'âge de référence des femmes passe
        de 64 à 65 ans par tranches successives de <b>3 mois</b>. L'augmentation concerne
        pour la première fois les femmes nées en <b>1961</b> (âge de référence : 64 ans
        + 3 mois). À partir de <b>2028</b>, l'âge de référence est le même pour les femmes
        et pour les hommes : <b>65 ans</b>.</p>

        <p><b>Montant des cotisations</b> — les cotisations AVS/AI/APG sont perçues
        <b>en bloc</b>.</p>
        <ul>
          <li><b>Salariés</b> : le <b>salaire brut</b> mentionné sur la fiche de salaire est
          déterminant. L'employeur déduit les cotisations des travailleurs à chaque
          paiement de salaire et les <b>reverse ensuite avec sa propre part</b> à la caisse
          de compensation compétente.</li>
          <li><b>Indépendants</b> : c'est le <b>revenu net AVS</b> qui fait foi. Les
          cotisations sont versées directement à la caisse de compensation AVS
          compétente.</li>
          <li><b>Personnes non actives</b> : le calcul s'effectue sur la base d'une
          <b>fortune fictive</b> ; le taux correspondant est fourni par le <b>tableau
          synoptique des taux de cotisations de l'OFAS</b>. L'époux ou l'épouse sans
          activité lucrative est <b>libéré(e)</b> de l'obligation de cotiser si son conjoint
          s'acquitte déjà du <b>double de la cotisation minimale</b> AVS des personnes non
          actives.</li>
        </ul>
        <p>Les barèmes officiels sont publiés sur <b>www.avs-ai.ch</b>.</p>

        <div class="keybox"><h4>Une nuance à connaître : cotiser après l'âge de référence</h4>
          <p>Le tableau principal précise que l'obligation ne subsiste que pour qui
          poursuit une activité lucrative, <b>à l'exclusion des montants-limites non soumis
          à l'AVS</b> (la franchise des rentiers). La récapitulation ajoute l'autre face de
          la règle : ces cotisations versées après l'âge de référence peuvent servir à
          <b>combler des années de cotisation manquantes</b>. Les deux formulations ne se
          contredisent pas — l'une porte sur ce qui est exonéré, l'autre sur ce que la
          cotisation rapporte.</p>
        </div>`
    },

    /* ----- Leçon « Prestations des assurances AVS et AI » ----- */
    {
      h: "Les prestations de l'AVS et de l'AI en bref",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>Prestations AVS couvrant le risque de <b>vieillesse</b></th>
            <th>Prestations de l'AVS pour les <b>survivants</b></th>
            <th>Prestations de l'AI en cas d'<b>incapacité de gain</b></th>
          </tr>
          <tr>
            <td><ul><li>Rente de vieillesse</li><li>Rente pour enfant</li><li>Allocation pour impotent</li><li>Moyens auxiliaires</li></ul></td>
            <td><ul><li>Rente de veuve</li><li>Rente de veuf</li><li>Rente d'orphelin</li></ul></td>
            <td><ul><li>Mesures de réinsertion dans la vie active</li><li>Moyens auxiliaires</li><li>Rente AI</li><li>Rente pour enfant</li><li>Allocation pour impotent</li></ul></td>
          </tr>
        </table></div>
        <div class="keybox"><h4>La règle qu'on oublie</h4>
          <p>Lorsque l'âge de référence est atteint, le droit aux prestations de vieillesse
          commence — mais <b>la caisse de compensation ne paie pas d'elle-même</b>. Celui
          qui veut faire valoir ses droits doit adresser sa demande à la caisse sur un
          <b>formulaire officiel</b>.</p>
        </div>`
    },
    {
      h: "La rente de vieillesse : les deux facteurs",
      html: `
        <p>La rente de vieillesse est une somme d'argent versée <b>mensuellement</b> aux
        personnes qui ont atteint l'âge de référence. Son <b>montant</b> dépend de
        <b>deux facteurs</b>, et de deux seulement :</p>
        <ul>
          <li>la <b>somme des années de cotisations</b> ;</li>
          <li>le <b>revenu annuel moyen déterminant</b>.</li>
        </ul>
        <p>Le premier décide si la rente est <b>complète ou partielle</b>, le second
        <b>à quel niveau</b> de l'échelle 44 elle se situe. Les deux questions sont
        indépendantes : on peut avoir un revenu élevé et une rente réduite par des lacunes,
        comme l'inverse.</p>`
    },
    {
      h: "Durée de cotisation : rente complète ou rente partielle",
      html: `
        <p>Avec la réforme AVS 21, l'âge de référence des femmes est progressivement relevé
        de 64 à 65 ans. Les <b>hommes</b> doivent avoir cotisé <b>44 ans</b> comme
        auparavant ; les <b>femmes nées jusqu'en 1960</b>, <b>43 ans</b>, avec une
        augmentation de trois mois par an pour les années <b>1961 à 1964</b>. À partir de
        <b>2028, hommes et femmes doivent avoir 44 années de cotisation.</b></p>
        <ul>
          <li>Seuls les assurés qui ont payé leurs cotisations <b>pendant toute la durée</b>
          de leur assujettissement à l'AVS ont droit à une <b>rente complète</b>.</li>
          <li>Les autres reçoivent une <b>rente partielle</b>. Les cotisations non versées
          pendant des années de séjour ou d'études à l'étranger réduisent la rente complète
          d'un certain pourcentage.</li>
        </ul>
        <p><b>Formule de la rente partielle :</b></p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Rente partielle</th><td>=</td><td>rente complète <b>×</b> nombre d'années de cotisations <b>payées</b><br><b>÷</b> nombre d'années de cotisations <b>dues</b></td></tr>
        </table></div>`
    },
    {
      h: "Les trois moyens de combler une lacune de cotisations",
      html: `
        <p>Il existe <b>peu</b> de moyens de combler les lacunes — trois exactement, et
        chacun a sa condition propre.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Moyen</th><th>Condition</th><th>Portée</th></tr>
          <tr>
            <td><b>Années de jeunesse</b></td>
            <td>Avoir versé des cotisations AVS <b>entre 18 et 20 ans</b> — typiquement les apprentis</td>
            <td><b>3 années</b> de cotisations au maximum</td>
          </tr>
          <tr>
            <td><b>Mois d'appoint</b></td>
            <td>Lacune <b>antérieure au 1<sup>er</sup> janvier 1979</b>, et la personne était assurée ou pouvait le devenir à ce moment-là</td>
            <td>Selon le total des années entières de cotisation :<br>• jusqu'à <b>12 mois</b> pour <b>20 à 26</b> années<br>• jusqu'à <b>24 mois</b> pour <b>27 à 33</b> années<br>• jusqu'à <b>36 mois</b> pour <b>34 et plus</b></td>
          </tr>
          <tr>
            <td><b>Rattrapage</b></td>
            <td>Des cotisations étaient <b>dues</b> et n'ont pas été versées</td>
            <td>Les <b>5 dernières années</b>, pas davantage</td>
          </tr>
        </table></div>
        <div class="keybox"><h4>Exemple : M. Fric</h4>
          <p>Né le 11 novembre 1961, 20 ans en 1981, l'année de sa maturité. Études à
          l'Université de Genève de 1982 à sa licence en 1986 — il paie régulièrement les
          cotisations des personnes non actives pendant toutes ses années d'études. Une
          année en entreprise, puis <b>12 mois de tour du monde : les cotisations de 1988
          ne sont pas payées</b>. Retour en Suisse en 1989, il y travaille jusqu'en 1994.
          <b>De 1995 à 1997, deuxième formation aux États-Unis.</b> Retour définitif en
          1998.</p>
          <p>Lacune : <b>4 années</b> (1988, puis 1995 à 1997), soit environ <b>10 % de la
          rente complète</b>. Noter que les années d'études en Suisse ne créent aucune
          lacune — il a cotisé comme personne non active ; ce sont les années <b>à
          l'étranger</b> qui coûtent.</p>
        </div>`
    },
    {
      h: "Le revenu annuel moyen déterminant et le compte individuel",
      html: `
        <p>Les revenus varient beaucoup sur 43 ou 44 ans. L'AVS en tient compte en prenant
        le <b>revenu annuel moyen</b> de l'activité lucrative comme base de calcul.</p>
        <p>La caisse de compensation tient un <b>compte individuel</b> pour chacun de ses
        affiliés et y inscrit les revenus pour lesquels des cotisations ont été payées. En
        changeant d'employeur on change souvent de caisse, et la nouvelle ouvre un autre
        compte : la plupart des gens ont donc <b>plusieurs comptes individuels</b>.</p>
        <p>Lorsqu'un cas d'assurance survient, <b>la dernière caisse</b> à laquelle l'assuré
        a adhéré doit rassembler tous les comptes individuels existants. Le registre de la
        <b>Centrale de compensation AVS</b> l'aide dans cette démarche.</p>
        <p><b>Formule (personne non mariée) :</b></p>
        <div class="tbl-wrap"><table class="tbl">
          <tr>
            <th>Revenu annuel moyen déterminant</th>
            <td>=</td>
            <td>Somme de tous les revenus annuels inscrits sur les comptes individuels<br>
            <b>×</b> le facteur de revalorisation<br>
            <b>÷</b> nombre d'années de cotisations</td>
            <td>+</td>
            <td>Bonifications pour tâches éducatives <b>ou</b> pour tâches d'assistance<br>
            <b>÷</b> nombre d'années de cotisations</td>
          </tr>
        </table></div>
        <p>Le <b>facteur de revalorisation</b> est un indice par lequel la somme des revenus
        est revalorisée pour compenser le <b>renchérissement</b> survenu pendant les années
        de cotisations. L'OFAS le calcule chaque année et le publie dans un tableau à
        <b>caractère obligatoire</b>.</p>`
    },
    {
      h: "Bonifications pour tâches éducatives et pour tâches d'assistance",
      html: `
        <p>Ce ne sont <b>pas des prestations en espèces</b> : ce sont des <b>majorations du
        revenu</b>, prises en considération lors du calcul de la rente <b>seulement</b>.
        Personne ne les touche sur son compte en banque.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th></th><th>Bonifications pour tâches éducatives (BTE)</th><th>Bonifications pour tâches d'assistance (BTA)</th></tr>
          <tr><td><b>Qui</b></td><td>Celui qui a exercé l'<b>autorité parentale</b> sur un ou plusieurs enfants de <b>moins de 16 ans</b>, pour chaque année concernée</td><td>Celui qui prend en charge des <b>parents nécessitant des soins</b></td></tr>
          <tr><td><b>Montant</b></td><td colspan="2"><b>Le triple de la rente de vieillesse annuelle minimale</b> en vigueur au moment de la naissance du droit à la rente</td></tr>
          <tr><td><b>Démarche</b></td><td><b>Automatique</b></td><td><b>Demande écrite, renouvelable chaque année</b>, auprès de la caisse cantonale de compensation</td></tr>
        </table></div>
        <div class="keybox"><h4>Les trois pièges</h4>
          <ul>
            <li><b>BTE et BTA ne sont pas cumulables.</b></li>
            <li>Pour les BTE, <b>l'année de naissance n'est pas comptée</b>, et l'année où
            l'enfant atteint 16 ans est comptée <b>en totalité</b>.</li>
            <li>Pour les personnes mariées, la bonification est <b>répartie par moitié</b>
            entre les deux conjoints, en fonction de la durée du mariage.</li>
          </ul>
        </div>`
    },
    {
      h: "L'échelle 44",
      html: `
        <p>Le revenu annuel moyen déterminant permet de lire la <b>rente de vieillesse
        complète</b> dans une liste publiée par l'OFAS : l'<b>échelle 44</b>. Les rentes
        étant périodiquement adaptées au renchérissement, il faut <b>toujours utiliser
        l'échelle la plus récente</b> — www.ahv-iv.ch → Formulaires → Listes diverses →
        Échelle de rentes 44.</p>
        <p>L'échelle comporte plusieurs colonnes ; <b>la première est la plus importante</b>
        pour le calcul de la rente de vieillesse. Quelques repères de l'échelle 2027
        (montants mensuels en francs) :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Revenu annuel moyen déterminant<br><i>jusqu'à</i></th><th>Rente de vieillesse<br>et d'invalidité</th><th>Rente de veuve / veuf</th><th>Rente d'orphelin<br>ou pour enfant</th></tr>
          <tr><td>15 360</td><td><b>1 280</b> <i>(minimum)</i></td><td>1 024</td><td>512</td></tr>
          <tr><td>30 720</td><td>1 613</td><td>1 290</td><td>645</td></tr>
          <tr><td>46 080</td><td>1 946</td><td>1 556</td><td>778</td></tr>
          <tr><td>59 904</td><td>2 130</td><td>1 704</td><td>852</td></tr>
          <tr><td>61 440</td><td>2 150</td><td>1 720</td><td>860</td></tr>
          <tr><td>76 800</td><td>2 355</td><td>1 884</td><td>942</td></tr>
          <tr><td>92 160 <i>et plus</i></td><td><b>2 560</b> <i>(maximum)</i></td><td>2 048</td><td>1 024</td></tr>
        </table></div>
        <p>À lire dans ce tableau : la rente de veuve ou de veuf vaut <b>80 %</b> de la
        rente de vieillesse, la rente d'orphelin ou pour enfant <b>40 %</b>. La rente
        plafonne à 2 560 fr. dès que le revenu déterminant atteint 92 160 fr. — au-delà, un
        revenu plus élevé n'apporte plus rien.</p>`
    },
    {
      h: "La 13e rente de vieillesse",
      html: `
        <p>Depuis <b>2026</b>, une <b>rente mensuelle supplémentaire</b> est versée chaque
        année <b>en décembre</b> ; le premier versement a eu lieu en décembre 2026. Elle
        correspond à <b>un douzième de la rente de vieillesse annuelle</b> et est versée
        <b>automatiquement</b>, en même temps que la rente de décembre, à qui a droit à une
        rente de vieillesse ce mois-là.</p>
        <p><b>Ne sont pas pris en compte</b> dans son calcul : les rentes pour enfants, les
        rentes complémentaires, et les suppléments de rente des femmes de la génération de
        transition AVS 21.</p>
        <div class="keybox"><h4>13 fois ou 12 fois ?</h4>
          <ul>
            <li><b>Seules les rentes de vieillesse</b> sont versées <b>13 fois</b> par an.</li>
            <li>Les rentes de <b>survivants</b> et d'<b>invalidité</b> restent à <b>12</b> versements.</li>
          </ul>
        </div>
        <p><b>Montants annuels des rentes AVS dès 2027, 13<sup>e</sup> rente comprise :</b></p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><td>Rente minimale annuelle</td><td><b>16 640 fr.</b></td><td><i>1 280 × 13</i></td></tr>
          <tr><td>Rente maximale annuelle</td><td><b>33 280 fr.</b></td><td><i>2 560 × 13</i></td></tr>
          <tr><td>Rente maximale annuelle pour un couple marié</td><td><b>49 920 fr.</b></td><td><i>3 840 × 13</i></td></tr>
        </table></div>
        <div class="keybox"><h4>Attention au piège des deux « rentes annuelles »</h4>
          <p>La rente maximale annuelle <b>effectivement versée</b> est de <b>33 280 fr.</b>
          (13 mois). Mais les charnières de la <b>LPP</b> se calculent toujours sur
          <b>30 720 fr.</b> (12 mois) : seuil d'entrée = ¾ de 30 720 = 23 040, déduction de
          coordination = ⅞ de 30 720 = 26 880, limite supérieure = 3 × 30 720 = 92 160. Ne
          jamais appliquer le chiffre de la 13<sup>e</sup> rente aux calculs LPP.</p>
        </div>`
    },
    {
      h: "Flexibilisation de la retraite (AVS 21)",
      html: `
        <p>Depuis la réforme AVS 21, la rente de vieillesse peut être perçue <b>entre 63 et
        70 ans</b>, à partir d'un <b>mois librement choisi</b> — alors que jusque-là seuls
        un ou deux <b>années complètes</b> d'anticipation étaient possibles.</p>
        <ul>
          <li>Rente perçue <b>avant</b> l'âge de référence → elle est <b>réduite</b>.</li>
          <li>Rente perçue <b>après</b> l'âge de référence → l'assuré bénéficie d'un
          <b>supplément</b>.</li>
        </ul>
        <p>Il est en outre possible de demander une <b>retraite anticipée partielle et / ou
        un report partiel</b> : la retraite peut être anticipée ou reportée <b>entre 20 % et
        80 %</b>. L'anticipation ou le report à <b>100 %</b> reste également valable.</p>
        <div class="keybox"><h4>Exemple de combinaison</h4>
          <p>Perception anticipée de <b>20 %</b> de la rente, puis perception d'un nouveau
          <b>30 %</b> à l'atteinte de l'âge de référence, et <b>ajournement des 50 %
          restants</b>.</p>
        </div>
        <p><b>Taux de réduction ordinaires</b>, valables pour les hommes comme pour les
        femmes de la génération transitoire : <b>6,8 % pour un an</b> d'anticipation et
        <b>13,6 % pour deux ans</b>. En cas de perception anticipée au mois, ces taux sont
        appliqués <b>proportionnellement</b>.</p>`
    },
    {
      h: "Mesures de compensation pour la génération transitoire",
      html: `
        <p>La <b>génération transitoire</b> se compose des femmes <b>nées de 1961 à
        1969</b>. Elles profitent de <b>deux mesures de compensation</b> :</p>
        <ul>
          <li>celles qui perçoivent leur rente <b>à partir de l'âge de référence</b>
          touchent un <b>supplément à vie</b> sur leur rente de vieillesse ;</li>
          <li>celles qui la perçoivent <b>de manière anticipée</b> profitent de <b>taux de
          réduction inférieurs</b>.</li>
        </ul>
        <p><b>Le supplément de base</b> dépend du revenu annuel moyen :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><td>Revenu annuel moyen <b>bas</b> (≤ 61 440 fr.)</td><td><b>160 fr.</b></td></tr>
          <tr><td>Revenu annuel moyen <b>intermédiaire</b> (61 441 à 76 800 fr.)</td><td><b>100 fr.</b></td></tr>
          <tr><td>Revenu annuel moyen <b>élevé</b> (≥ 76 801 fr.)</td><td><b>50 fr.</b></td></tr>
        </table></div>
        <p>Le supplément effectivement versé est un <b>pourcentage de ce supplément de
        base</b>, qui dépend de l'année de naissance :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Année de naissance</th><th>Âge de référence</th><th>Supplément mensuel<br>(en % du supplément de base)</th></tr>
          <tr><td>1961</td><td>64 ans + 3 mois</td><td>25 %</td></tr>
          <tr><td>1962</td><td>64 ans + 6 mois</td><td>50 %</td></tr>
          <tr><td>1963</td><td>64 ans + 9 mois</td><td>75 %</td></tr>
          <tr><td>1964</td><td>65 ans</td><td><b>100 %</b></td></tr>
          <tr><td>1965</td><td>65 ans</td><td><b>100 %</b></td></tr>
          <tr><td>1966</td><td>65 ans</td><td>81 %</td></tr>
          <tr><td>1967</td><td>65 ans</td><td>63 %</td></tr>
          <tr><td>1968</td><td>65 ans</td><td>44 %</td></tr>
          <tr><td>1969</td><td>65 ans</td><td>25 %</td></tr>
        </table></div>
        <p>La courbe monte jusqu'aux cohortes <b>1964 et 1965</b>, qui touchent 100 %, puis
        redescend : ce sont elles qui subissent le relèvement en entier sans avoir eu le
        temps de s'y préparer.</p>
        <p>Les femmes de la génération transitoire peuvent percevoir leur rente <b>dès
        62 ans</b>, avec des taux de réduction préférentiels :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Perception anticipée à l'âge de</th><th>Revenu annuel moyen bas</th><th>Revenu intermédiaire</th><th>Revenu élevé</th></tr>
          <tr><td>64 ans</td><td><b>0 %</b></td><td>2,5 %</td><td>3,5 %</td></tr>
          <tr><td>63 ans</td><td>2 %</td><td>4,5 %</td><td>6,5 %</td></tr>
          <tr><td>62 ans</td><td>3 %</td><td>6,5 %</td><td>10,5 %</td></tr>
        </table></div>
        <p>Les femmes nées en <b>1961 et 1962</b> pouvaient anticiper dès 2023 ou 2024, soit
        avant l'entrée en vigueur des mesures de compensation : elles ne bénéficient de
        <b>taux préférentiels qu'à partir de 2025</b>.</p>`
    },
    {
      h: "Activité lucrative après l'âge de référence",
      html: `
        <p>Qui exerce une activité lucrative après l'âge de référence et perçoit un salaire
        soumis à l'AVS bénéficie d'une <b>franchise de 1 400 fr. par mois</b>, soit
        <b>16 800 fr. par an</b>. Cette franchise était jusqu'ici déduite <b>dans tous les
        cas</b> ; <b>depuis 2024, il est possible de choisir de la déduire ou non</b>.</p>
        <p>À la fin de l'activité lucrative, un <b>nouveau calcul de la rente de
        vieillesse</b> peut être demandé sous certaines conditions, et il peut entraîner une
        <b>augmentation</b> : les revenus perçus après l'âge de référence et, le cas
        échéant, la durée de cotisation supplémentaire sont pris en compte. Avec une
        condition : <b>il ne faut pas déjà percevoir la rente complète maximale</b>
        (2027 : 2 560 fr.).</p>
        <div class="keybox"><h4>Pourquoi renoncer à la franchise</h4>
          <p>Renoncer à la franchise signifie cotiser sur la totalité du salaire — donc
          payer davantage, mais aussi inscrire davantage sur son compte individuel. Cela
          n'a d'intérêt que pour qui n'a <b>pas encore atteint la rente maximale</b> ou
          cherche à <b>combler des lacunes</b>. Pour quelqu'un qui touche déjà 2 560 fr., la
          renonciation ne rapporte rien.</p>
        </div>`
    },
    {
      h: "Rente partielle : l'exemple chiffré de M. Fric",
      html: `
        <p>M. Fric avait <b>4 années de lacunes</b> après son tour du monde et ses séjours à
        l'étranger : <b>40 années de cotisations au lieu de 44</b>.</p>
        <p>Hypothèse : la caisse calcule sa rente sur un revenu annuel moyen de
        <b>60 000 fr.</b> S'il bénéficiait d'une rente complète, il recevrait <b>2 130 fr.</b>
        selon l'échelle 44 de 2027. Mais ses lacunes ne lui donnent droit qu'à une rente
        partielle :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Rente partielle</th><td>=</td><td>2 130 <b>×</b> 40 <b>÷</b> 44</td><td>=</td><td><b>1 936 fr.</b></td></tr>
        </table></div>
        <p>Ces 4 années de cotisations manquantes lui coûtent en définitive <b>194 fr. par
        mois</b> — à vie.</p>`
    },
    {
      h: "La rente de vieillesse pour un couple",
      html: `
        <p>Les personnes mariées reçoivent <b>chacune leur propre rente</b>, versée au
        moment où elles atteignent individuellement l'âge de référence. Les personnes ayant
        conclu un <b>partenariat enregistré</b> sont assimilées aux couples mariés.</p>
        <div class="keybox"><h4>Exemple : M. et Mme Verdun</h4>
          <ul>
            <li><b>M. Verdun</b> a eu 65 ans le 3 mars 2025 → il reçoit sa rente dès le
            <b>1<sup>er</sup> avril 2025</b>.</li>
            <li><b>Mme Verdun</b> aura 64 ans le 10 octobre 2025 → elle recevra sa rente
            à partir du <b>1<sup>er</sup> février 2026</b>, l'âge de référence des femmes
            nées en 1961 étant de 64 ans + 3 mois.</li>
          </ul>
          <p>À retenir de ces deux dates : la rente commence le <b>mois qui suit</b> celui
          où l'âge de référence est atteint.</p>
        </div>
        <p>Le calcul présente deux particularités :</p>
        <ul>
          <li><b>Le plafonnement.</b> Le total des deux rentes d'un couple marié ne peut
          dépasser <b>150 % du montant maximal de la rente de vieillesse simple</b>. S'il
          est dépassé, les rentes sont réduites à ce pourcentage. En 2027 : 2 560 × 150 % =
          <b>3 840 fr. par mois</b>.</li>
          <li><b>Le splitting</b> (partage) du revenu acquis pendant les années de mariage.
          Les revenus réalisés durant le mariage sont <b>répartis par moitié</b> entre les
          deux conjoints : la moitié du revenu moyen du mari est créditée au compte AVS de
          sa femme, et la moitié de celui de l'épouse au compte AVS du mari. Le partage se
          fait <b>en même temps pour les bonifications</b> pour tâches éducatives et pour
          tâches d'assistance.</li>
        </ul>
        <div class="keybox"><h4>Ce que fait le splitting</h4>
          <p>Mme Verdun n'a pas exercé d'activité lucrative pendant son mariage : son revenu
          annuel moyen est faible. Le splitting lui crédite la moitié du revenu moyen de son
          mari, <b>ce qui augmente sa rente</b>. Le splitting corrige donc le déséquilibre
          créé par une répartition inégale du travail rémunéré dans le couple.</p>
        </div>`
    },
    {
      h: "La rente pour enfant",
      html: `
        <p>Le parent qui, à l'âge de la retraite, a encore des enfants <b>mineurs ou en
        formation</b> a droit à une <b>rente pour enfant</b>, qui <b>s'ajoute</b> à sa rente
        de vieillesse.</p>
        <p>Elle est d'une <b>durée limitée</b> : versée jusqu'au <b>18<sup>e</sup>
        anniversaire</b> de l'enfant, ou jusqu'à la <b>fin de la formation</b>, mais
        <b>jamais au-delà de ses 25 ans révolus</b>.</p>
        <p>Son montant correspond à <b>40 % de la rente de vieillesse</b> du parent
        retraité — c'est la colonne « rente d'orphelin ou pour enfant » de l'échelle 44.</p>
        <p>Lorsque <b>les deux parents sont à la retraite</b>, chacun des deux conjoints
        reçoit une rente pour enfant, mais d'un montant <b>réduit</b> : le total des deux
        rentes ne doit pas dépasser <b>60 % de la rente de vieillesse maximale</b>.</p>
        <div class="keybox"><h4>Exemple : M. Bloc</h4>
          <p>65 ans, à la retraite, il reçoit tous les mois sa rente de vieillesse. Il a eu
          un enfant à 53 ans ; son fils a aujourd'hui 12 ans. M. Bloc reçoit, <b>en plus</b>
          de sa rente AVS, une rente pour enfant de <b>40 % de sa rente de vieillesse</b>.</p>
        </div>`
    },
    {
      h: "L'allocation pour impotent de l'AVS",
      html: `
        <p>De nombreuses personnes ne sont plus, ou qu'imparfaitement, en mesure
        d'accomplir les <b>actes ordinaires de la vie</b> — se lever, s'habiller, se laver,
        manger — en raison de leur handicap. On parle alors d'<b>impotence</b>. Ces
        personnes <b>dépendent de l'aide de tiers</b> et habitent souvent dans des
        établissements spécialisés.</p>
        <ul>
          <li>L'impotence peut être <b>grave, moyenne ou légère</b> ;</li>
          <li>le bénéficiaire doit être <b>domicilié en Suisse</b> ;</li>
          <li>le droit est soumis à un <b>délai de carence de six mois</b> : l'impotence
          doit avoir duré au moins six mois <b>sans interruption</b>.</li>
        </ul>
        <div class="keybox"><h4>Montants 2027 — et une incohérence du support</h4>
          <p>Le texte de la leçon annonce une fourchette de <b>252 à 1 008 fr.</b> par
          mois, mais l'exemple de Mme Faure — hémiplégique, degré grave, en EMS — parle
          de <b>1 024 fr.</b> Les deux ne peuvent pas être justes en même temps.</p>
          <p>L'explication : l'allocation de l'AVS se calcule en pourcentage de la <b>rente
          de vieillesse minimale</b> — 20 % pour une impotence légère, 50 % pour une
          moyenne, 80 % pour une grave.</p>
          <div class="tbl-wrap"><table class="tbl">
            <tr><th>Degré</th><th>% de la rente minimale</th><th>2026 (min. 1 260 fr.)</th><th><b>2027 (min. 1 280 fr.)</b></th></tr>
            <tr><td>Léger</td><td>20 %</td><td>252 fr.</td><td><b>256 fr.</b></td></tr>
            <tr><td>Moyen</td><td>50 %</td><td>630 fr.</td><td><b>640 fr.</b></td></tr>
            <tr><td>Grave</td><td>80 %</td><td>1 008 fr.</td><td><b>1 024 fr.</b></td></tr>
          </table></div>
          <p>La fourchette « 252 à 1 008 » est donc celle de <b>2026</b> : le support n'a
          pas été mis à jour sur cette phrase, alors que l'exemple l'a été. <b>Pour 2027,
          retenir 256 à 1 024 fr.</b></p>
        </div>`
    },
    {
      h: "Contribution aux frais des moyens auxiliaires",
      html: `
        <p>Les retraités vivant en Suisse ont droit à une contribution aux frais des
        <b>moyens auxiliaires</b> nécessaires pour développer leur <b>autonomie
        personnelle</b>. Ces moyens sont répertoriés dans une <b>liste</b> : on y trouve
        par exemple le coût de la <b>location</b> d'un fauteuil roulant non automobile, des
        appareils acoustiques, des chaussures orthopédiques, des lunettes-loupes, des
        perruques.</p>`
    },
    {
      h: "La rente de survivants AVS : le principe",
      html: `
        <p>La rente de survivants a pour but d'empêcher que le décès d'un conjoint ne mette
        <b>financièrement en difficulté</b> l'autre conjoint et ses enfants.</p>
        <p>Le <b>partenariat enregistré</b> est assimilé au mariage : le partenaire
        survivant prend la position d'un <b>veuf</b> — et donc, jusqu'à la révision en
        cours, le régime le moins favorable.</p>
        <p>Trois types de prestations : la <b>rente de veuve</b>, la <b>rente de veuf</b> et
        la <b>rente d'orphelin</b>.</p>`
    },
    {
      h: "La rente de veuve",
      html: `
        <p>Si le mari décède, son épouse reçoit une rente de veuve égale à <b>80 % de la
        rente du défunt</b>, si <b>l'une des deux</b> conditions suivantes est remplie :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Condition</th><th>Détail</th></tr>
          <tr>
            <td><b>Avec enfant</b> — durée illimitée</td>
            <td>Elle a <b>un ou plusieurs enfants au moment du veuvage</b>. Peu importe
            qu'il s'agisse d'enfants communs, de la veuve, du défunt ou d'enfants adoptés,
            et peu importe qu'ils soient <b>adultes et déjà indépendants</b>.</td>
          </tr>
          <tr>
            <td><b>Sans enfant</b> — durée illimitée</td>
            <td>Elle a <b>45 ans révolus</b> <u>et</u> est mariée depuis <b>au moins cinq
            ans</b> au moment du décès.</td>
          </tr>
        </table></div>
        <div class="keybox"><h4>Deux cas opposés</h4>
          <ul>
            <li><b>M. Ramon</b> décède d'un accident. Il laisse une femme et deux enfants
            de 7 et 13 ans. Mme Ramon a droit à une rente de veuve <b>qui ne s'éteindra
            qu'à sa mort ou à son remariage</b>.</li>
            <li><b>M. Sodal</b> meurt subitement. Le mariage a duré 10 ans, mais Mme Sodal
            a <b>44 ans</b>. Les deux conditions sans enfant sont cumulatives : la durée du
            mariage est remplie, l'âge ne l'est pas. <b>Elle n'a pas droit à la rente de
            veuve.</b></li>
          </ul>
        </div>
        <p><b>L'épouse divorcée</b> a également droit à une rente de veuve, pour autant
        qu'elle remplisse les conditions sur la durée du mariage, l'âge au moment du décès
        et / ou la présence d'enfants.</p>
        <p><b>Extinction :</b> la rente de veuve s'éteint au <b>décès</b> de l'ayant droit
        ou à son <b>remariage</b>.</p>`
    },
    {
      h: "Coexistence d'une rente de survivant et d'une rente de vieillesse ou d'invalidité",
      html: `
        <p>S'il existe en même temps un droit à une rente de vieillesse <b>et</b> à une
        rente de veuve ou de veuf, <b>seule la rente la plus élevée est versée</b>. La même
        règle s'applique entre une rente d'invalidité et une rente de survivant : on ne
        cumule jamais deux rentes du premier pilier.</p>
        <p>Mais il y a un correctif en faveur des petites rentes : <b>la propre rente de
        vieillesse ou d'invalidité est augmentée de 20 %</b>, pour autant que la rente
        maximale ne soit pas atteinte. C'est l'objet de la deuxième colonne de l'échelle 44,
        intitulée « rente de vieillesse et d'invalidité pour veuves / veufs ».</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Revenu annuel moyen déterminant</th><th>Rente ordinaire</th><th>Rente majorée de 20 %</th></tr>
          <tr><td>jusqu'à 15 360</td><td>1 280</td><td><b>1 536</b></td></tr>
          <tr><td>jusqu'à 30 720</td><td>1 613</td><td><b>1 935</b></td></tr>
          <tr><td>jusqu'à 61 440</td><td>2 150</td><td><b>2 560</b> <i>(plafonné au maximum)</i></td></tr>
        </table></div>
        <p>La majoration de 20 % cesse donc de produire son effet dès que le plafond de
        2 560 fr. est atteint.</p>`
    },
    {
      h: "La rente de veuf et la révision en cours",
      html: `
        <p><b>Le régime ancien :</b> les veufs avaient droit à une rente de <b>80 %</b> de
        la rente du défunt, mais <b>uniquement s'ils avaient un enfant à charge de moins de
        18 ans</b>, et la rente était <b>limitée dans le temps</b> jusqu'au
        18<sup>e</sup> anniversaire du plus jeune enfant.</p>
        <p>Selon un jugement de la <b>Cour européenne des droits de l'homme</b>, cette
        différence de traitement par rapport aux veuves est <b>inadmissible</b>. Le
        législateur suisse doit éliminer cette inégalité.</p>
        <p>En attendant la révision de la loi, la <b>réglementation transitoire de
        l'OFAS</b>, en vigueur depuis le <b>11 octobre 2022</b>, s'applique aux veufs avec
        enfants :</p>
        <ul>
          <li>un homme veuf a droit à une rente de veuf — <b>tout comme une femme veuve</b>
          — si, au moment du veuvage, il a <b>un ou plusieurs enfants</b>,
          <b>indépendamment de l'âge de l'enfant</b> ;</li>
          <li>le droit ne s'éteint plus aux 18 ans du plus jeune enfant mais, comme pour la
          rente de veuve, <b>au remariage, au décès, ou au remplacement par une rente plus
          élevée</b>.</li>
        </ul>
        <div class="keybox"><h4>Où en est la révision</h4>
          <p>Le Conseil fédéral veut éliminer l'inégalité et adapter le système à
          l'évolution de la société. Le <b>23 octobre 2024</b>, il a pris connaissance des
          résultats de la consultation et adopté le message à l'attention du Parlement. Le
          <b>Conseil national a approuvé le projet à l'automne 2025</b>. Le Conseil des
          États doit encore achever l'examen, les divergences doivent être éliminées, et un
          référendum reste possible : la nouvelle réglementation <b>n'entrera en vigueur
          qu'en 2027 ou 2028 au plus tôt</b>.</p>
        </div>`
    },
    {
      h: "La rente d'orphelin",
      html: `
        <p>Les enfants dont le père ou la mère est décédé(e) reçoivent une rente d'orphelin
        qui se monte à <b>40 % de la rente de vieillesse</b>. Les <b>enfants adoptés et
        recueillis</b> sont ayants droit au même titre que les <b>enfants naturels</b>.</p>
        <p>La rente est d'une <b>durée limitée</b> :</p>
        <ul>
          <li>jusqu'au <b>18<sup>e</sup> anniversaire</b> de l'enfant ;</li>
          <li>et jusqu'à la <b>fin de la formation</b> si l'enfant ne l'avait pas encore
          terminée au moment du décès, <b>mais pas au-delà de son 25<sup>e</sup>
          anniversaire</b>.</li>
        </ul>
        <p>Lorsque <b>les deux parents décèdent</b>, les enfants reçoivent en principe
        <b>deux rentes</b>, dont la somme ne peut excéder <b>60 % de la rente de vieillesse
        maximale</b> — la même limite que pour la rente pour enfant de deux parents
        retraités.</p>
        <div class="keybox"><h4>Exemple</h4>
          <p>La petite <b>Sarah</b>, 6 ans, vient de perdre son père. Elle recevra une rente
          équivalant à <b>40 % de la rente de vieillesse de son père</b>.</p>
        </div>`
    },
    {
      h: "L'AI : « la réadaptation prime la rente »",
      html: `
        <p>C'est le principe directeur de l'assurance-invalidité, et la clé de toute
        question sur l'AI. Cette assurance a pour but de <b>rétablir la capacité de gain</b>
        des personnes handicapées. L'idée de base : toute personne en âge de travailler
        doit, dans toute la mesure du possible, <b>pourvoir à son entretien</b>.</p>
        <p>Les <b>mesures de réhabilitation</b> sont donc au cœur de l'action de l'AI. Un
        invalide ne peut faire valoir son droit à la rente d'invalidité ou, selon les cas, à
        l'allocation pour impotent, <b>que lorsque ces mesures n'ont pas atteint leur
        but</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th colspan="2">Mesures de réinsertion professionnelles et moyens auxiliaires</th></tr>
          <tr><td colspan="2">
            <ul>
              <li><b>Mesures d'ordre professionnel, scolaire et médical</b> (le médical jusqu'à l'âge de 20 ans seulement) pour permettre à l'assuré de retrouver sa capacité de gain</li>
              <li><b>Moyens et appareils auxiliaires</b> servant à développer l'autonomie personnelle du handicapé dans sa vie professionnelle et privée</li>
              <li><b>Indemnités journalières</b> pendant la durée de la période de réadaptation</li>
            </ul>
          </td></tr>
          <tr><th>Le but est atteint</th><th>Le but n'est pas ou n'est que partiellement atteint</th></tr>
          <tr>
            <td><b>Pas de rente</b><br>La personne handicapée peut pourvoir à son entretien.</td>
            <td><b>Rente AI</b> et éventuellement <b>rente pour enfant</b> :
              <ul>
                <li><b>Rente complète</b> en cas d'invalidité permanente (la personne n'est plus en mesure de gagner sa vie)</li>
                <li><b>Rente partielle</b> en cas d'invalidité partielle (elle est encore en partie capable de gagner sa vie)</li>
                <li><b>Rente pour enfant</b> jusqu'à 18 ans révolus, et jusqu'à 25 ans révolus s'il est en formation</li>
              </ul>
            </td>
          </tr>
          <tr><td colspan="2"><b>Droit éventuel à l'allocation pour impotent</b> — le montant varie : il est par exemple <b>plus élevé si la personne vit à la maison</b> et non dans un foyer.</td></tr>
        </table></div>`
    },
    {
      h: "Les mesures de réadaptation de l'AI",
      html: `
        <p><b>Personnes adultes.</b> Lorsqu'un adulte ne peut plus exercer son métier par
        suite de maladie ou d'accident, l'assurance évalue d'abord sa <b>capacité de gain
        résiduelle</b>.</p>
        <ul>
          <li>Les <b>offices AI</b> sont à la fois des <b>centres de conseils</b> et des
          <b>services de placement</b>. Le <b>reclassement professionnel</b> — apprentissage
          d'un nouveau métier — fait partie de ces mesures.</li>
          <li>Entre l'évaluation des aptitudes résiduelles et le recyclage proprement dit,
          l'invalide reçoit des <b>indemnités journalières</b>.</li>
          <li>L'AI prend en charge les <b>moyens auxiliaires</b> : fauteuils roulants,
          sièges et plates-formes de monte-escaliers, équipement spécial pour ordinateurs.</li>
        </ul>
        <div class="keybox"><h4>Les deux exceptions médicales</h4>
          <ul>
            <li><b>Assurés jusqu'à 20 ans</b> : l'AI prend en charge des <b>mesures
            médicales</b>, pour autant qu'elles servent à la réadaptation professionnelle et
            soient appropriées à l'amélioration durable de la capacité de gain ou à la
            prévention d'une incapacité de gain.</li>
            <li><b>Infirmités congénitales</b> : l'AI prend en charge les mesures médicales
            nécessaires jusqu'à 20 ans, <b>même si cela n'a aucun effet direct sur la
            capacité de gain future</b>. Après 20 ans, l'<b>assurance obligatoire des
            soins</b> prend le relais.</li>
          </ul>
        </div>
        <p><b>La 6<sup>e</sup> révision de l'AI</b> met en œuvre le principe « la
        réadaptation prime la rente ». Ses premières mesures sont en vigueur depuis le
        <b>1<sup>er</sup> janvier 2012</b> :</p>
        <ul>
          <li>les <b>prestations transitoires</b> compensent les pertes de revenu lorsqu'une
          personne a repris une activité lucrative ou augmenté son degré d'emploi mais que
          sa capacité de travail baisse à nouveau <b>dans les trois ans</b> pour des
          raisons sanitaires ;</li>
          <li>l'<b>emploi à l'essai</b> incite les entreprises à engager des bénéficiaires
          de rente à titre d'essai. Il dure <b>6 mois</b>, l'entreprise <b>n'est pas liée
          par un contrat de travail</b>, et le bénéficiaire continue de recevoir des
          indemnités journalières ou sa rente <b>au lieu d'un salaire</b>.</li>
        </ul>`
    },
    {
      h: "La réforme « Développement continu de l'AI » (2022)",
      html: `
        <p>Entrée en vigueur le <b>1<sup>er</sup> janvier 2022</b>, elle poursuit les
        efforts des 5<sup>e</sup> et 6<sup>e</sup> révisions : renforcer l'intégration et
        <b>prévenir</b> l'invalidité.</p>
        <p><b>Pour les personnes atteintes dans leur santé psychique :</b></p>
        <ul>
          <li>la <b>détection précoce</b> peut avoir lieu <b>avant même que le congé de
          maladie soit pris</b> ;</li>
          <li>allongement et individualisation des mesures d'insertion socioprofessionnelle ;</li>
          <li>introduction d'un <b>service de location de personnel</b>, pour que les
          employeurs rencontrent des employés potentiels ;</li>
          <li>après l'arrêt de la rente, la période de droit aux indemnités journalières de
          l'assurance-chômage est prolongée à <b>180 jours</b> (contre 90 auparavant) ;</li>
          <li><b>coopération accrue avec les médecins et les employeurs</b>, les offices AI
          étant libérés de l'obligation de confidentialité.</li>
        </ul>
        <p><b>Pour les enfants et les adolescents</b>, l'AI paie notamment une partie de
        l'<b>écolage</b> des écoles spécialisées et le coût des <b>mesures
        thérapeutiques</b> nécessaires (p. ex. logopédie), les <b>moyens auxiliaires</b>
        pour les actes quotidiens, et les <b>mesures médicales</b> liées à une infirmité
        congénitale <b>jusqu'à 20 ans révolus</b>.</p>
        <p>La réforme ajoute un suivi plus étroit des enfants atteints d'infirmités
        congénitales complexes. La <b>liste des infirmités congénitales</b> est actualisée :
        d'autres maladies rares y sont incluses, tandis que les infirmités traitables avec
        peu d'efforts passent à l'<b>assurance obligatoire des soins</b>.</p>
        <p>Pour les <b>adolescents et jeunes atteints dans leur santé psychique</b>, les
        rentes ne devraient être accordées qu'après épuisement de toutes les mesures
        d'intégration :</p>
        <ul>
          <li>détection précoce et mesures d'insertion socioprofessionnelle dès l'âge de
          <b>13 ans</b> ;</li>
          <li>au lieu des indemnités journalières de l'AI, les <b>apprentis</b> reçoivent de
          l'employeur une <b>allocation équivalente au salaire d'un apprenti</b> ;</li>
          <li>les mesures d'intégration médicale de l'AI sont accordées pendant l'intégration
          professionnelle, au maximum <b>jusqu'à 25 ans</b>.</li>
        </ul>`
    },
    {
      h: "Les quatre conditions du droit à une rente AI",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>1. Incapacité de gain</th><td>Les autorités de l'AI n'accordent des rentes que lorsque l'assuré <b>n'est plus en mesure de pourvoir à son entretien</b> : il ne peut plus gagner sa vie, ou qu'en partie seulement.</td></tr>
          <tr><th>2. Avoir 18 ans révolus</th><td>Les rentes AI ne sont versées qu'<b>après l'âge de 18 ans révolus</b>.</td></tr>
          <tr><th>3. Délai d'attente d'une année</th><td>Dans presque tous les cas, l'AI prescrit un <b>délai d'attente d'une année</b> pendant laquelle l'incapacité de travail doit avoir été constante d'<b>au moins 40 %</b>, sans interruption notable.</td></tr>
          <tr><th>4. Cotisations pendant 3 années</th><td>A droit à une rente ordinaire l'assuré qui compte <b>trois années au moins</b> de cotisations.</td></tr>
        </table></div>
        <div class="keybox"><h4>Incapacité de travail ≠ incapacité de gain</h4>
          <div class="tbl-wrap"><table class="tbl">
            <tr><th></th><th>Incapacité de <b>travail</b></th><th>Incapacité de <b>gain</b></th></tr>
            <tr><td><b>Définition</b></td><td>La personne est empêchée de poursuivre son activité lucrative ou d'accomplir ses tâches habituelles en raison d'une atteinte à sa santé</td><td>La personne n'est <b>plus en mesure de travailler du tout</b> : elle ne peut même plus envisager d'exercer une <b>autre</b> activité, même après d'éventuelles mesures de réhabilitation</td></tr>
            <tr><td><b>Qui décide</b></td><td>Le <b>médecin</b>, pendant le délai d'attente d'une année</td><td>Les <b>autorités AI</b>, après l'expiration du délai d'attente d'une année</td></tr>
            <tr><td><b>Mesure</b></td><td>L'atteinte à la santé</td><td>La <b>diminution de la capacité de gain</b></td></tr>
          </table></div>
          <p><b>Exemple : Mme Coray</b>, calligraphe, souffre d'une allergie aux substances
          contenues dans ses couleurs. Son médecin lui signe un certificat d'arrêt de
          travail — <b>cela ne veut pas dire qu'elle est incapable de gagner sa vie</b> :
          elle peut occuper un autre poste sans contact direct avec la peinture. La
          situation serait différente si ses poumons étaient endommagés au point de ne lui
          permettre de travailler que quelques heures par jour : une <b>incapacité de gain
          partielle</b> lui serait alors reconnue.</p>
        </div>
        <p><b>Extinction de la rente AI</b> — trois cas, et trois seulement : au <b>décès</b>
        du bénéficiaire, à l'<b>ouverture du droit à la rente de vieillesse</b> (âge de
        référence), et à la <b>disparition de l'invalidité</b> (cas rares).</p>`
    },
    {
      h: "Degré d'invalidité et système de rentes linéaire",
      html: `
        <p>Le <b>degré d'invalidité</b> s'exprime en pourcentage et indique l'étendue de
        l'incapacité de gain. Il se mesure différemment selon la personne :</p>
        <ul>
          <li><b>Personnes actives</b> : à la <b>perte de gain causée par le handicap</b> —
          la différence en pourcentage entre le revenu avant et après l'invalidité ;</li>
          <li><b>Personnes non actives</b> : à la <b>diminution de leur capacité à accomplir
          les tâches habituelles</b>.</li>
        </ul>
        <p>Depuis le <b>1<sup>er</sup> janvier 2022</b>, un <b>système de rentes
        linéaire</b> est en vigueur, jugé plus juste et destiné à augmenter l'incitation à
        travailler :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Degré d'invalidité</th><th>Rente</th></tr>
          <tr><td>0 % – 39 %</td><td><b>0 %</b> — pas de rente</td></tr>
          <tr><td>40 %</td><td>25 %</td></tr>
          <tr><td>41 %</td><td>27,5 %</td></tr>
          <tr><td>42 %</td><td>30 %</td></tr>
          <tr><td>…</td><td><i>+ 2,5 points par point de degré</i></td></tr>
          <tr><td>49 %</td><td>47,5 %</td></tr>
          <tr><td>50 % – 69 %</td><td><b>rente = degré d'invalidité</b></td></tr>
          <tr><td>dès 70 %</td><td><b>100 %</b> — rente entière</td></tr>
        </table></div>
        <div class="keybox"><h4>Les deux exemples, et comment les retrouver</h4>
          <ul>
            <li><b>M. Adan</b>, menuisier, problèmes de dos, degré d'invalidité
            <b>58 %</b>. On est dans la tranche 50–69 % : la rente vaut le degré, soit
            <b>58 %</b>.</li>
            <li><b>Mme Rosier</b>, femme au foyer, hémorragie cérébrale, degré <b>45 %</b>
            (elle a perdu 45 % de sa capacité à exécuter ses travaux habituels). On est dans
            la tranche 40–49 % : 25 % + (5 × 2,5) = <b>37,5 %</b>.</li>
          </ul>
        </div>
        <p>Une rente AI en cours n'est adaptée que si la modification du degré d'invalidité
        a <b>un effet sur la rente</b> : le changement a un effet si le degré varie d'<b>au
        moins 5 %</b> ou augmente à 100 % (<b>art. 17 al. 2 LPGA</b>).</p>`
    },
    {
      h: "Dispositions transitoires du système linéaire",
      html: `
        <p>Le système linéaire s'applique à tous les droits à rente <b>nouvellement acquis
        à partir du 1<sup>er</sup> janvier 2022</b>. Pour les rentes qui existaient déjà, le
        législateur a prévu des règles transitoires, fondées sur l'<b>âge de l'assuré au
        moment de l'entrée en vigueur</b> :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Âge au 1<sup>er</sup> janvier 2022</th><th>Règle</th></tr>
          <tr>
            <td><b>55 ans et plus</b><br>(nés en 1966 et avant)</td>
            <td><b>Pas de passage</b> au nouveau système : le droit précédent reste applicable.</td>
          </tr>
          <tr>
            <td><b>De 30 à 54 ans</b><br>(cohortes 1967 à 1991)</td>
            <td>Le droit précédent reste applicable <b>tant que le degré d'invalidité ne change pas avec un effet sur la rente</b>. En cas de modification, la rente est convertie au nouveau droit — <b>avec deux garde-fous</b> (voir ci-dessous).</td>
          </tr>
          <tr>
            <td><b>Moins de 30 ans</b><br>(nés en 1992 et après)</td>
            <td>Le nouveau système s'applique <b>après 10 ans au plus tard</b>. Si la nouvelle rente devait être <b>inférieure</b> à la précédente, le montant en francs de la rente précédente continue d'être versé jusqu'à ce que le degré change avec un effet sur la rente.</td>
          </tr>
        </table></div>
        <div class="keybox"><h4>Les deux garde-fous : jamais d'effet pervers</h4>
          <ul>
            <li><b>Une augmentation du degré ne doit pas diminuer la rente.</b> Un degré de
            60 % donnait jusqu'ici une rente de 75 % ; sous la nouvelle loi, une augmentation
            à 65 % donnerait 65 %, soit <b>moins</b>. Le droit reste donc à <b>75 %</b>.</li>
            <li><b>Une diminution du degré ne doit pas augmenter la rente.</b> Un degré de
            59 % donnait une rente de 50 % ; sous la nouvelle loi, une diminution à 54 %
            donnerait 54 %, soit <b>plus</b>. Le droit reste donc à <b>50 %</b>.</li>
          </ul>
          <p>La logique est la même dans les deux cas : la transition ne doit jamais produire
          un résultat contraire au sens du changement.</p>
        </div>`
    },
    {
      h: "Le montant de la rente AI, la rente pour enfant et l'allocation pour impotent",
      html: `
        <p>Le degré d'invalidité indique <b>quel pourcentage de la rente complète</b> reçoit
        la personne handicapée — il ne dit rien de son <b>montant</b>. Celui-ci se calcule
        exactement comme la rente de vieillesse, en trois étapes :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>1. Fixation du revenu annuel moyen déterminant</th><td>Tous les revenus inscrits sur les comptes individuels pour lesquels des cotisations ont été payées, multipliés par le <b>facteur de revalorisation</b>, plus les éventuelles <b>bonifications</b> pour tâches éducatives ou d'assistance. La rente entière se lit ensuite dans l'<b>échelle 44</b>.</td></tr>
          <tr><th>2. Prise en compte des lacunes de cotisations</th><td>En cas de lacunes, la rente entière est réduite d'un pourcentage : l'assuré ne reçoit plus qu'une <b>rente partielle</b>.</td></tr>
          <tr><th>3. Prise en compte du degré d'invalidité</th><td>L'AI ne verse qu'<b>une</b> prestation. Selon le degré, l'assuré reçoit la rente entière ou un <b>pourcentage</b> de celle-ci.</td></tr>
        </table></div>
        <p><b>Rente pour enfant.</b> Les bénéficiaires d'une rente AI qui ont des enfants ont
        droit à une rente d'enfant de <b>40 % de leur rente AI</b>, pour <b>chacun des
        enfants</b> qui recevrait une rente d'orphelin s'ils venaient à manquer. Elle est
        versée jusqu'au <b>18<sup>e</sup> anniversaire</b>, et au-delà si la formation n'est
        pas terminée, <b>au maximum jusqu'à 25 ans révolus</b>.</p>
        <p><b>Allocation pour impotent de l'AI.</b> Même définition que dans l'AVS — une
        somme versée aux personnes handicapées qui dépendent de tiers pour les actes
        quotidiens de la vie. L'AI verse entre <b>128 et 2 048 fr. par mois</b>.</p>
        <div class="keybox"><h4>Pourquoi l'AI paie deux fois plus que l'AVS</h4>
          <p>L'allocation de l'<b>AI</b> se calcule sur la rente <b>maximale</b>
          (2 560 fr. en 2027) : 80 % pour une impotence grave à domicile = <b>2 048 fr.</b>
          Celle de l'<b>AVS</b> se calcule sur la rente <b>minimale</b> (1 280 fr.) :
          80 % = <b>1 024 fr.</b> Le même degré d'impotence vaut donc le double à l'AI qu'à
          l'AVS. En établissement, les montants de l'AI sont réduits au quart, d'où le
          plancher de 128 fr.</p>
        </div>`
    },
    {
      h: "Récapitulation — ce que la synthèse ajoute sur l'AI",
      html: `
        <p>La récapitulation de la leçon reprend l'essentiel, mais elle glisse <b>deux
        précisions</b> qui n'apparaissent pas dans le corps du cours.</p>
        <div class="keybox"><h4>1. Le supplément de carrière</h4>
          <p>Le revenu annuel déterminant de la <b>rente AI</b> n'est pas calculé tout à
          fait comme celui de la rente de vieillesse. À la somme des revenus des comptes
          individuels, multipliée par le facteur de revalorisation, s'ajoutent :</p>
          <ul>
            <li>les <b>bonifications pour tâches éducatives</b> ou <b>pour tâches
            d'assistance</b> — comme dans l'AVS ;</li>
            <li><b>et le supplément de carrière</b> — qui, lui, <b>n'existe pas dans
            l'AVS</b>.</li>
          </ul>
          <p>La logique : une personne devenue invalide jeune n'a pas pu réaliser la
          carrière, et donc la progression de salaire, qu'elle aurait connue. Sans
          correctif, son revenu déterminant serait figé sur ses salaires de début de
          carrière et sa rente en souffrirait toute sa vie.</p>
        </div>
        <div class="keybox"><h4>2. Ce qui remplace la rente AI à l'âge de référence</h4>
          <p>La rente AI s'éteint à l'ouverture du droit à la retraite — et la
          récapitulation précise ce que le corps du cours laissait implicite : <b>elle est
          remplacée par la rente de vieillesse</b>. Le bénéficiaire ne perd donc rien, il
          change de régime. Les trois causes d'extinction restent : le <b>décès</b>, la
          <b>disparition de l'invalidité</b>, et l'<b>âge de référence</b>.</p>
        </div>
        <p>Pour le reste, la synthèse confirme les montants et les règles déjà vus : rente
        de veuve et de veuf à <b>80 %</b>, rente d'orphelin à <b>40 %</b> avec le plafond
        de <b>60 % de la rente maximale</b> pour deux rentes, rente pour enfant de l'AI à
        <b>40 % de la rente AI</b>, droit à la rente AI pour les assurés de <b>plus de
        18 ans</b>, et rattrapage des cotisations dues sur une période maximale de
        <b>5 ans</b>.</p>`
    },
    /* ----- Leçon « Financement de l'AVS et de l'AI » ----- */
    {
      h: "Le financement par répartition",
      html: `
        <p>L'AVS et l'AI sont financées par le <b>système de la répartition</b> : les
        cotisants d'aujourd'hui financent les rentes de vieillesse, de survivants et
        d'invalidité de ceux qui les reçoivent. Rien n'est capitalisé pour soi-même — c'est
        l'opposé exact du 2<sup>e</sup> pilier.</p>
        <p>Trois sources alimentent le système :</p>
        <ul>
          <li>les <b>assurés</b> versent des cotisations ;</li>
          <li>leurs <b>employeurs</b> aussi ;</li>
          <li>les <b>pouvoirs publics</b> versent des contributions.</li>
        </ul>
        <p>Au niveau fédéral, ces contributions proviennent des recettes de l'imposition
        sur le <b>tabac</b>, sur les <b>eaux distillées</b>, sur les <b>maisons de jeux</b>,
        et de <b>1,6 % de la TVA</b>. La Confédération verse à l'AVS/AI une <b>part</b> des
        recettes de la TVA, mais la <b>totalité</b> de celles qui proviennent du tabac, des
        eaux distillées et des maisons de jeux.</p>
        <div class="keybox"><h4>Les fonds de compensation</h4>
          <p>L'AVS et l'AI gèrent des fonds de compensation <b>distincts</b>, administrés
          conjointement par <b>compenswiss</b>. Ils servent à compenser les <b>fluctuations
          des recettes à court terme</b> — pas à financer le système.</p>
          <ul>
            <li>Le fonds de l'<b>AVS</b> ne doit pas être inférieur au niveau d'<b>une
            dépense annuelle</b> ;</li>
            <li>les fonds de l'<b>AI</b> et de la <b>LAPG</b> ne doivent pas être inférieurs
            à <b>50 % d'une dépense annuelle</b>.</li>
          </ul>
        </div>`
    },
    {
      h: "Les problèmes de financement de l'AVS et de l'AI",
      html: `
        <p><b>L'AVS est solide à court terme.</b> Selon les experts, ses recettes annuelles
        suffiront à payer les rentes jusqu'en <b>2030</b> — et la réforme AVS 21 n'a pas
        déplacé cet horizon. L'avenir est moins rose à long terme : l'allongement de
        l'espérance de vie et la baisse des naissances creusent un déséquilibre toujours
        plus marquant. Il n'y aura plus assez de cotisants pour financer les prestations des
        ayants droit.</p>
        <p>Les propositions avancées ont toutes leurs perdants :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Proposition</th><th>Ce qu'elle signifie</th></tr>
          <tr><td>Augmenter la contribution de l'État</td><td>Plus d'impôts</td></tr>
          <tr><td>Augmenter les cotisations</td><td>Réduction du revenu et charges accrues pour les employeurs</td></tr>
          <tr><td>Diminuer les rentes</td><td>Économie sur le dos des personnes âgées</td></tr>
          <tr><td>Augmenter l'âge de la retraite</td><td>Réduction de la durée du versement des rentes</td></tr>
          <tr><td>Les riches renoncent à l'AVS</td><td>Rupture avec le principe d'universalité</td></tr>
          <tr><td>Ouvrir les frontières aux travailleurs étrangers</td><td>Étendre le noyau d'actifs supportant les rentes</td></tr>
        </table></div>
        <p>Ce qui est encore plus problématique que de choisir, c'est d'évaluer les
        <b>effets secondaires</b> de chaque solution sur le bien-être de la population et
        sur le développement économique de la Suisse. On comprend pourquoi les différents
        groupes d'intéressés ont tant de peine à trouver un compromis.</p>
        <div class="keybox"><h4>La phrase à retenir</h4>
          <p>« À long terme, il n'existe en fait que <b>trois options</b> pour résoudre le
          problème : <b>travailler plus longtemps, cotiser davantage, ou réduire les
          rentes</b>. » Toutes les propositions ci-dessus se ramènent à l'une des trois.
          Aussi impopulaires qu'elles soient, la politique ne pourra pas éviter de les
          affronter.</p>
        </div>
        <p><b>L'AI, elle, est déjà dans les chiffres rouges.</b> Depuis <b>2017</b>, le
        nombre de nouvelles rentes est en hausse ; relativement stable mais à un niveau
        élevé de 2020 à 2022, il a de nouveau augmenté significativement <b>depuis
        2023</b>. L'AI est déficitaire depuis plusieurs années et doit <b>puiser dans son
        fonds de compensation</b> pour continuer à fournir ses prestations. La Confédération
        table en outre sur des <b>taux de sortie plus faibles que prévu</b>.</p>
        <p>Les hausses viennent notamment des rentes de personnes travaillant <b>à temps
        partiel</b> et de personnes souffrant d'une <b>addiction</b> ou d'une <b>maladie
        psychique</b>, en particulier chez les jeunes. Les causes sont complexes et âprement
        discutées : une partie de la classe politique y voit des abus et parle de
        « pseudo-invalides », d'autres incriminent un climat de travail délétère qui rend
        les gens malades, d'autres encore accusent les entreprises de se débarrasser de
        leurs travailleurs en les mettant à l'invalidité.</p>
        <p>Conséquence : l'AI ne pourrait pas se désendetter à moyen terme par ses propres
        moyens. Ses <b>dettes envers l'AVS s'élèvent à environ dix milliards de
        francs</b>.</p>`
    },
    {
      h: "Les prestations complémentaires (PC)",
      html: `
        <p>Les rentes AVS et AI suffisent à peine aux besoins vitaux. Dans le système des
        trois piliers, la plupart des bénéficiaires perçoivent certes d'autres prestations
        du 2<sup>e</sup> ou du 3<sup>e</sup> pilier — et pourtant le revenu de nombreux
        citoyens ne suffit pas à couvrir leur <b>base d'existence</b>. Pour ces personnes
        dans la précarité, l'État a prévu les <b>prestations complémentaires</b>, cette
        manne supplémentaire qui leur permet de couvrir leurs besoins vitaux.</p>
        <p><b>Ayants droit.</b> Seules les personnes <b>vivant en Suisse</b>. Un <b>délai de
        carence</b> — un séjour minimal en Suisse — est appliqué aux ressortissants
        étrangers. Il faut en principe être <b>bénéficiaire d'une rente AVS</b> (vieillesse,
        veuve, veuf, orphelin) <b>ou d'une rente AI</b>.</p>
        <div class="keybox"><h4>Les PC ne s'obtiennent pas automatiquement</h4>
          <p>Une <b>demande écrite</b> doit être déposée auprès de l'office compétent, qui
          tient à la disposition du requérant les <b>formulaires officiels</b>. Même logique
          que pour la rente de vieillesse : l'administration ne verse rien d'elle-même.</p>
        </div>
        <p><b>Deux sortes de prestations</b> — et elles ne se demandent pas de la même
        façon :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th></th><th>Prestations périodiques</th><th>Indemnités pour frais</th></tr>
          <tr><td><b>Objet</b></td><td>Combler l'<b>écart entre le revenu trop faible et les dépenses</b> de l'assuré</td><td>Payer des <b>dépenses découlant d'une maladie ou d'une invalidité</b> — le dentiste, par exemple</td></tr>
          <tr><td><b>Calcul</b></td><td>Calculées pour une <b>année</b>, servies <b>mensuellement</b></td><td>Au cas par cas</td></tr>
          <tr><td><b>Demande</b></td><td>Une seule</td><td><b>Une demande séparée pour chaque dépense</b></td></tr>
        </table></div>
        <p>N'y ont droit que les personnes <b>dans le besoin</b>. La loi fixe les
        <b>dépenses maximales autorisées</b> et les autorités compétentes en tiennent compte
        dans l'établissement du <b>budget</b> de l'ayant droit. Lorsque les ressources de
        l'assuré, ajoutées à sa fortune personnelle, ne suffisent plus à couvrir ses
        dépenses d'entretien, les PC <b>comblent la différence</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Dépenses reconnues d'une personne</th><th>Revenus déterminants d'une personne</th></tr>
          <tr>
            <td><ul><li>Besoins vitaux</li><li>Logement</li><li>Assurance-maladie</li><li>(éventuellement d'autres dépenses)</li></ul></td>
            <td><ul><li>Rentes</li><li>Fortune</li><li>etc.</li></ul></td>
          </tr>
          <tr><th colspan="2">L'écart entre les deux colonnes = les prestations complémentaires</th></tr>
        </table></div>
        <div class="keybox"><h4>Le piège du financement</h4>
          <p>Les PC <b>ne sont pas financées par les cotisations des assurés</b> mais
          uniquement par les <b>pouvoirs publics</b> : Confédération, cantons et, au besoin,
          communes. C'est ce qui les distingue radicalement de l'AVS et de l'AI, alors
          qu'elles appartiennent au même premier pilier.</p>
        </div>`
    }
  ]);

  /* ═══════════════════════════════════════════════════════════
     c3 — Autres assurances sociales : l'assurance chômage
     ═══════════════════════════════════════════════════════════ */
  put('c3', [
    {
      h: "L'assurance chômage : qui est assuré",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Assurés</th><th>Pas assurés</th></tr>
          <tr>
            <td>Les <b>travailleurs dépendants</b> (salariés) :
              <ul>
                <li>domiciliés en Suisse ;</li>
                <li>dès la <b>fin de l'école obligatoire</b> jusqu'au <b>premier versement
                de la rente AVS anticipée</b> ou, au plus tard, jusqu'à l'<b>âge ordinaire
                de la retraite</b>.</li>
              </ul>
            </td>
            <td>
              <ul>
                <li>Les <b>indépendants</b> et les entreprises</li>
                <li>Les personnes <b>sans activité lucrative</b></li>
              </ul>
              <p><b>On ne peut pas s'assurer facultativement à l'assurance chômage !</b></p>
            </td>
          </tr>
        </table></div>
        <p>C'est une différence majeure avec la LAA, où l'indépendant peut adhérer à titre
        facultatif. Ici, pas d'issue : qui travaille à son compte n'a <b>aucune</b>
        couverture chômage, ni obligatoire ni volontaire. C'est l'une des grandes lacunes
        de l'indépendant, avec l'absence de 2<sup>e</sup> pilier obligatoire.</p>`
    },
    {
      h: "Cotisations de l'assurance chômage",
      html: `
        <p>Travailleurs et employeurs sont soumis à l'obligation de cotiser, chacun pour
        <b>la moitié</b>. Mais <b>l'employeur est le seul débiteur envers l'assurance</b> :
        c'est lui qui prélève les cotisations sur le salaire de ses employés et les
        transmet, avec sa propre part, à la <b>caisse de compensation AVS</b> compétente —
        les caisses AVS étant responsables de l'encaissement des cotisations AVS/AI/APG.</p>
        <p>Les cotisations sont prélevées en pourcentage du <b>salaire assuré</b>. Point
        clé : le <b>gain maximal assuré est le même que celui de l'assurance-accidents
        obligatoire (LAA)</b>. Les parties du salaire qui le dépassent ne sont pas soumises
        à cotisations.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Année 2024 <i>(chiffres imprimés dans le support)</i></th><th></th></tr>
          <tr><td>Salaire annuel maximal assuré — égal à celui de l'assurance-accidents</td><td><b>148 200 fr.</b></td></tr>
          <tr><td>Gain maximal assuré par mois</td><td><b>12 350 fr.</b></td></tr>
          <tr><td>Taux de cotisation</td><td><b>2,2 %</b> — 1,1 % travailleur, 1,1 % employeur</td></tr>
        </table></div>
        <div class="keybox"><h4>Attention : cette leçon est restée en 2024</h4>
          <p>Contrairement aux pages sur l'AVS, qui portent les montants 2027, celle-ci
          affiche encore l'année <b>2024</b>. Ce qui est structurel et sûr : le plafond de
          l'AC <b>suit</b> celui de la LAA, et le montant mensuel est le douzième de
          l'annuel (148 200 ÷ 12 = 12 350). Le taux de <b>2,2 %</b> partagé par moitié est
          stable. En revanche, <b>vérifiez le plafond LAA de l'année de votre examen</b>
          avant de citer un chiffre en francs.</p>
        </div>
        <p>Le Conseil fédéral peut soumettre à cotisations la <b>partie excédentaire</b> du
        salaire — celle qui dépasse le salaire maximal assuré — <b>en temps de crise</b>,
        pour aider les caisses à faire face aux pics de chômage.</p>
        <p><b>Début et fin de l'obligation de cotiser :</b></p>
        <ul>
          <li>elle <b>prend naissance</b> avec le début de l'activité lucrative, mais au
          plus tôt le 1<sup>er</sup> janvier de l'année qui suit le <b>17<sup>e</sup>
          anniversaire</b> — exactement comme pour l'AVS ;</li>
          <li>elle <b>prend fin</b> à la cessation des rapports de travail, au premier
          versement de la rente AVS anticipée, ou au plus tard à l'âge ordinaire de la
          retraite. Qui continue à travailler au-delà n'a <b>plus droit aux prestations</b>
          de l'assurance chômage, et se trouve de ce fait <b>libéré de l'obligation de
          cotiser</b>.</li>
        </ul>`
    },
    {
      h: "Protection d'assurance et les cinq prestations",
      html: `
        <p>L'assurance chômage garantit deux choses :</p>
        <ul>
          <li>un <b>revenu de substitution temporaire</b> aux travailleurs qui ne touchent
          plus de salaire, ou qu'une partie seulement, en raison d'une perte d'emploi, de
          l'insolvabilité de leur employeur, d'une réduction de leur horaire de travail ou
          d'une interruption causée par les intempéries ;</li>
          <li>la possibilité de recourir à des <b>mesures relatives au marché du travail</b>
          pour faciliter le retour à l'emploi.</li>
        </ul>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Situation</th><th>Prestation</th></tr>
          <tr><td rowspan="2"><b>Chômage</b></td><td>Indemnités de chômage</td></tr>
          <tr><td>Mesures relatives au marché du travail</td></tr>
          <tr><td><b>Insolvabilité de l'employeur</b></td><td>Indemnité d'insolvabilité</td></tr>
          <tr><td><b>Réduction de l'horaire de travail</b></td><td>Indemnité en cas de réduction de l'horaire de travail</td></tr>
          <tr><td><b>Interruption forcée due aux intempéries</b><br><i>dans certaines branches économiques seulement</i></td><td>Indemnité en cas d'intempéries</td></tr>
        </table></div>
        <p>Quatre situations, <b>cinq prestations</b> : c'est le chômage proprement dit qui
        en compte deux.</p>`
    },
    {
      h: "Les sept conditions du droit aux indemnités de chômage",
      html: `
        <p>Les indemnités journalières ne sont <b>pas automatiquement allouées</b> aux
        travailleurs qui s'inscrivent au chômage. Les autorités compétentes vérifient sept
        conditions.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>1. Chômage total ou partiel</th><td>Être inscrit à l'<b>office régional de placement</b> en qualité de demandeur d'emploi, et en outre : être à la recherche d'un emploi <b>à la suite d'un licenciement</b>, <u>ou</u> à la recherche d'un emploi à temps complet ou partiel pour <b>combler le vide laissé par une réduction de l'horaire</b>, <u>ou</u> avoir <b>vainement essayé de renouer</b> avec la vie professionnelle.</td></tr>
          <tr><th>2. Perte de l'emploi</th><td>Une perte de travail d'<b>au moins 2 jours</b>, avec répercussion sur le salaire.</td></tr>
          <tr><th>3. Domicile en Suisse</th><td>Seules les personnes <b>domiciliées en Suisse</b> ont droit aux indemnités.</td></tr>
          <tr><th>4. Âge</th><td>Le droit naît à la <b>fin de la scolarité obligatoire</b> et dure jusqu'à ce que l'assuré touche une rente AVS anticipée, au plus tard jusqu'à l'<b>âge ordinaire de la retraite</b>.</td></tr>
          <tr><th>5. Période de cotisations</th><td><b>Principe :</b> pendant les <b>deux ans</b> précédant le début du chômage, le travailleur doit avoir payé des cotisations pendant <b>douze mois au moins</b>.</td></tr>
          <tr><th>6. Être apte au placement</th><td>Être prêt à accepter n'importe quel emploi <b>jugé convenable</b> pour lui. Être apte au placement, c'est non seulement <b>pouvoir</b> mais aussi <b>vouloir</b> travailler.</td></tr>
          <tr><th>7. Collaborer avec l'ORP</th><td>Coopérer avec les conseillers de l'ORP, qui peuvent obliger l'assuré à participer à des séances d'information et à suivre des cours — reconversion, formation continue.</td></tr>
        </table></div>
        <div class="keybox"><h4>Le cas des frontaliers</h4>
          <p>Les frontaliers — qui travaillent en Suisse mais sont domiciliés à l'étranger —
          <b>doivent cotiser</b> à l'assurance chômage en Suisse, mais <b>les prestations
          leur sont versées par leur pays de domicile</b>. Ils cotisent ici et touchent
          ailleurs.</p>
        </div>`
    },
    {
      h: "Les deux exceptions à la période de cotisation",
      html: `
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Prolongation du délai-cadre</th><th>Suspension de la période de cotisation</th></tr>
          <tr>
            <td>12 mois de cotisations dans les <b>quatre années</b> précédant le chômage —
            au lieu de deux — pour les personnes qui ont des <b>enfants à charge de moins de
            10 ans</b>.</td>
            <td>Pas d'emploi pendant les douze derniers mois pour cause de :
              <ul>
                <li><b>formation</b> — à condition que l'assuré ait vécu en Suisse pendant
                au moins <b>10 ans</b> ;</li>
                <li><b>maladie, accident ou maternité</b> — toujours pour autant que
                l'assuré ait vécu en Suisse pendant cette période ;</li>
                <li><b>séjour dans un établissement</b> : prison, maison d'éducation, etc.</li>
              </ul>
              <p>Également : la reprise d'un emploi après une période sans activité
              lucrative en raison d'un <b>changement de situation</b>, notamment un
              <b>divorce ou une séparation</b>, ou la <b>perte de salaire du conjoint</b>
              (invalidité, chômage, faillite).</p>
            </td>
          </tr>
        </table></div>`
    },
    {
      h: "Aptitude au placement et suspension du droit",
      html: `
        <p>Sont <b>inaptes au placement</b> les malades et les accidentés qui ne peuvent pas
        travailler, ainsi que les personnes occupées à plein temps par leur formation.</p>
        <p>Sont considérées comme <b>réfractaires au travail</b>, et par conséquent inaptes
        au placement, les personnes qui refusent de participer activement à la recherche
        d'un emploi, ou qui refusent d'accepter un emploi jugé convenable pour elles parce
        qu'il ne correspond pas à leur profession et / ou parce qu'il est moins bien
        rémunéré.</p>
        <p>Le demandeur d'emploi doit se mettre <b>immédiatement et activement</b> à la
        recherche d'un travail convenable <b>dès qu'il sait qu'il va être mis au
        chômage</b> — et non le jour de son inscription. Il doit fournir aux conseillers en
        placement de l'ORP les <b>preuves</b> de ses recherches.</p>
        <div class="keybox"><h4>La suspension du droit (jours bloqués)</h4>
          <p>C'est une <b>peine</b>. Il appartient aux <b>autorités de l'office du
          travail</b> de la prononcer et d'en fixer la durée. L'assuré ne reçoit rien
          pendant un certain nombre de jours.</p>
          <p>Elle est prise à l'encontre des assurés qui : ne recherchent pas assez
          activement un nouvel emploi ; violent le <b>devoir de renseigner</b> (informations
          incomplètes ou erronées aux autorités) ; refusent un emploi jugé convenable ; sont
          au chômage <b>par leur propre faute</b> (résiliation sans motifs valables,
          licenciement pour faute) ; ne se conforment pas aux directives de l'ORP, par
          exemple en refusant de participer à un programme de formation.</p>
          <p>Durée : de <b>1 à 60 jours</b> selon le degré de la faute. En cas de
          <b>récidive</b>, les autorités peuvent même <b>priver définitivement</b> l'assuré
          de son droit aux prestations.</p>
        </div>`
    },
    {
      h: "Début, durée et fin des indemnités journalières",
      html: `
        <p>Les prestations sont allouées sous forme d'indemnités journalières. L'assurance
        en alloue <b>5 par semaine</b> — c'est la clé de tous les calculs de durée.</p>
        <p><b>Début :</b> dès que l'assuré s'est inscrit à l'Office du travail <b>et après
        la fin du délai d'attente</b>. Les indemnités ne sont pas versées immédiatement.</p>
        <ul>
          <li><b>Délai d'attente général : 5 jours.</b> Quelques groupes d'assurés en sont
          exceptés, pour éviter des cas sociaux extrêmes.</li>
          <li><b>Délai d'attente particulier</b>, supplémentaire, pour les assurés
          <b>libérés de l'obligation de cotiser</b> : <b>5, 10 ou 15 jours</b> en général
          pour les personnes sans obligations alimentaires, et <b>120 jours</b> de plus pour
          les personnes en formation scolaire, en perfectionnement professionnel, ou
          libérées de cotisations pour cause de maladie, accident, maternité ou
          hospitalisation.</li>
          <li>Le délai d'attente <b>ne s'applique pas</b> aux personnes dont le gain assuré
          est peu élevé.</li>
        </ul>
        <p><b>Durée :</b> les indemnités sont limitées à un nombre maximal de jours.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Situation</th><th>Indemnités journalières</th></tr>
          <tr><td>Jusqu'à 55 ans, période de cotisation de <b>12 mois</b> dans le délai-cadre</td><td><b>260</b></td></tr>
          <tr><td>Jusqu'à 55 ans, période de cotisation de <b>18 mois</b></td><td><b>400</b></td></tr>
          <tr><td><b>Dès 55 ans</b>, période de cotisation de <b>24 mois</b></td><td><b>520</b><br><i>+ 120 pour les personnes qui sont à 4 ans de l'âge donnant droit à la rente AVS</i></td></tr>
          <tr><td>Bénéficiaires d'une <b>rente AI</b> (degré d'invalidité d'au moins 40 %), période de cotisation de 24 mois</td><td><b>520</b></td></tr>
          <tr><td>Personnes <b>libérées</b> des conditions relatives à la période de cotisation</td><td><b>90</b></td></tr>
        </table></div>
        <div class="keybox"><h4>D'où viennent 260 et 520</h4>
          <p>5 indemnités par semaine × 52 semaines = <b>260 par an</b>, donc <b>520 en deux
          ans</b>. Les indemnités doivent être touchées en l'espace de <b>deux ans</b> — le
          délai-cadre pour le versement — parfois prolongé, par exemple juste avant la
          retraite. Un chômeur de moins de 55 ans n'a donc droit qu'à <b>un an</b>
          d'indemnités en pratique. La menace d'un chômage de longue durée motive à prendre
          des emplois temporaires pour ne pas être en fin de droit avant l'expiration du
          délai-cadre de 2 ans.</p>
        </div>
        <p><b>Fin :</b> les indemnités cessent d'être versées lorsque l'assuré <b>accepte un
        travail jugé convenable</b> ; lorsqu'il est <b>en fin de droit</b>, c'est-à-dire
        qu'il a reçu le nombre d'indemnités auquel il avait droit ; à l'<b>expiration du
        délai-cadre</b> ; à l'âge de la retraite ou au premier versement de la rente AVS
        anticipée ; à la <b>perte de l'aptitude au placement</b> (maladie, accident)
        pendant <b>plus de 30 jours</b> ; au <b>décès</b> de l'assuré.</p>`
    },
    {
      h: "Le montant des indemnités journalières",
      html: `
        <p><b>La base.</b> Les indemnités se calculent sur le salaire des <b>six ou douze
        derniers mois</b> précédant le début du délai-cadre prévu pour le versement de la
        prestation. Le 13<sup>e</sup> mois et les autres versements en espèces convenus sont
        calculés <b>au pro rata et ajoutés</b>. Tout ce qui dépasse le gain maximal assuré
        n'est pas pris en considération.</p>
        <p><b>Le gain journalier</b> s'obtient en divisant le salaire mensuel par le nombre
        de jours ouvrables que compte le mois — <b>21,7 en moyenne</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Situation de l'assuré</th><th>Taux</th></tr>
          <tr><td>Il <b>n'a pas</b> d'obligation d'entretien envers ses propres enfants</td><td><b>70 %</b> du gain journalier</td></tr>
          <tr><td>Il <b>a</b> des enfants à charge</td><td><b>80 %</b> du gain journalier</td></tr>
        </table></div>
        <p>Le montant ainsi obtenu est l'<b>indemnité de chômage brute</b>. Pour obtenir le
        montant net :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><td>Indemnité de chômage <b>brute</b></td><td></td></tr>
          <tr><td><b>+</b> allocations familiales</td><td><i>pour les enfants, et éventuellement les suppléments pour formation</i></td></tr>
          <tr><td><b>−</b> cotisations AVS/AI/APG</td><td><i>part du travailleur</i></td></tr>
          <tr><td><b>−</b> ½ de la prime AA</td><td><i>pour les accidents non professionnels</i></td></tr>
          <tr><td><b>−</b> cotisations PP</td><td><i>pour les risques invalidité et décès, <b>sauf vieillesse</b></i></td></tr>
          <tr><th>= Indemnité journalière <b>nette</b></th><td></td></tr>
        </table></div>
        <div class="keybox"><h4>Deux détails qui font des questions</h4>
          <ul>
            <li>Les allocations familiales <b>s'ajoutent</b>, elles ne se déduisent pas :
            c'est la seule ligne positive du calcul.</li>
            <li>Le chômeur continue de cotiser à la prévoyance professionnelle pour les
            <b>risques décès et invalidité uniquement</b> — <b>pas pour la vieillesse</b>.
            Sa constitution de capital de retraite s'arrête donc pendant son chômage, alors
            que sa protection contre les risques, elle, se poursuit.</li>
          </ul>
        </div>
        <p>Les personnes libérées des conditions relatives à la période de cotisation n'ont
        pas de dernier salaire mensuel : le Conseil fédéral a prévu pour elles un <b>taux
        forfaitaire</b>.</p>`
    },
    {
      h: "Les mesures relatives au marché du travail et la LPtra",
      html: `
        <p>Les indemnités de chômage ne sont qu'une <b>aide temporaire</b> pendant que
        l'assuré cherche un emploi — ce qui est loin d'être facile, surtout pour les peu
        qualifiés. Pour améliorer leurs aptitudes et augmenter leurs chances sur le marché
        du travail, l'assurance chômage met des <b>conseillers</b> à leur disposition et
        <b>finance des cours</b> de reconversion, de perfectionnement ou de retour à la
        profession.</p>
        <p>Les <b>conditions à remplir sont les mêmes</b> que pour les indemnités de
        chômage : l'assuré doit satisfaire aux exigences de la période de cotisation ou en
        être libéré. Les <b>offices régionaux de placement (ORP)</b> sont compétents en la
        matière. Ils peuvent même <b>obliger</b> un demandeur d'emploi à participer à des
        mesures destinées à améliorer son aptitude au placement — suivre des cours
        d'informatique, par exemple. Les désirs de formation individuels sont également
        pris en considération.</p>
        <p>Au-delà des cours, l'assurance chômage paie, pendant un certain temps :</p>
        <ul>
          <li>le coût des <b>déplacements</b> entre le domicile et le lieu des cours ;</li>
          <li>les frais de <b>séjours hebdomadaires</b> ;</li>
          <li>des <b>allocations d'initiation au travail</b>, versées <b>au nouvel
          employeur</b> ;</li>
          <li>des <b>mesures d'encouragement</b> pour les personnes qui veulent se mettre à
          leur compte.</li>
        </ul>
        <div class="keybox"><h4>La LPtra</h4>
          <p>La loi fédérale sur les <b>prestations transitoires pour les chômeurs âgés</b>
          est en vigueur depuis le <b>1<sup>er</sup> juillet 2021</b>. Les personnes exclues
          de l'assurance chômage <b>à partir de 60 ans</b> peuvent, si nécessaire, demander
          des prestations transitoires pour assurer leur existence <b>jusqu'à la
          retraite</b>. C'est le filet tendu entre la fin de droit et l'AVS, qui évite le
          passage par l'aide sociale.</p>
        </div>`
    },
    {
      h: "Insolvabilité, réduction de l'horaire de travail et intempéries",
      html: `
        <p><b>Indemnité en cas d'insolvabilité.</b> Une entreprise est insolvable lorsqu'elle
        ne peut plus faire face à ses engagements ; une des conséquences est le retard dans
        le paiement des salaires — les travailleurs ne sont pas payés pour le travail qu'ils
        ont fourni. Ils peuvent faire valoir leur droit à une indemnité pour perte de
        salaire auprès de la <b>caisse de chômage publique</b> compétente.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Conditions</th><td><b>Faillite ouverte</b> de l'employeur, ou dépôt par le travailleur d'une <b>demande de saisie</b> pour créance de salaire à l'encontre de l'employeur.</td></tr>
          <tr><th>Montant</th><td>Le paiement des <b>4 derniers mois de salaire</b>, assuré jusqu'à concurrence du <b>montant-limite maximal</b>. La créance du travailleur <b>appartient à la caisse de chômage</b> aussi longtemps qu'elle verse des indemnités ; la caisse peut exiger qu'elle soit <b>distraite de la masse en faillite</b>.</td></tr>
        </table></div>
        <p><b>Indemnité en cas de réduction de l'horaire de travail</b> — le chômage
        partiel.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Conditions</th><td>Réduction temporaire ou interruption complète de l'exploitation d'une entreprise, due à des <b>facteurs économiques défavorables</b> comme un manque de commandes. <b>Il ne s'agit pas d'un droit</b> : l'employeur <b>ne peut pas l'imposer à son personnel sans son assentiment</b>. La mesure vise surtout à éviter les licenciements — les employés travaillent moins, ou arrêtent de travailler pendant un certain temps, et se contentent d'un salaire réduit ; en contrepartie, l'employeur maintient les emplois, licencie moins, ou renonce à fermer l'entreprise.<br>Le chômage partiel peut aussi résulter de <b>mesures prises par les autorités</b> qui empêchent les travailleurs de se rendre à leur travail — une route bloquée à cause du danger d'avalanches — ou de la <b>désaffection des touristes</b> pour une région, en raison d'un manque chronique de neige ou de pluies trop fréquentes.</td></tr>
          <tr><th>Montant</th><td><b>80 % de la perte de gain</b>, au maximum 80 % du gain maximal assuré par mois. Les <b>cotisations aux assurances sociales continuent d'être prélevées sur le plein salaire</b>.</td></tr>
          <tr><th>Qui reçoit</th><td>L'employeur est tenu d'<b>aviser la caisse de chômage</b> de la réduction, et c'est <b>lui qui reçoit les indemnités</b> — parce que c'est lui qui doit payer les salaires aux employés : plein salaire pour les heures de travail effectuées, plus l'indemnité de chômage.</td></tr>
        </table></div>
        <p><b>Indemnité en cas d'intempéries.</b></p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Conditions</th><td>Interruption de travail et perte de commandes causées par de <b>mauvaises conditions météorologiques</b>. Les indemnités sont principalement allouées dans l'<b>industrie du bâtiment, la sylviculture et la pisciculture</b>.</td></tr>
          <tr><th>Montant</th><td><b>80 % du gain assuré</b>.</td></tr>
          <tr><th>Qui reçoit</th><td>Elle est versée <b>au travailleur concerné</b>.</td></tr>
        </table></div>
        <div class="keybox"><h4>Le contraste à retenir</h4>
          <p>Même taux de <b>80 %</b>, mais <b>destinataire opposé</b> : l'indemnité pour
          <b>réduction de l'horaire</b> va à l'<b>employeur</b>, celle pour
          <b>intempéries</b> va au <b>travailleur</b>. Et la cause diffère : économique dans
          un cas, météorologique dans l'autre.</p>
        </div>`
    },
    {
      h: "Le financement de l'assurance chômage",
      html: `
        <p>L'assurance chômage fonctionne elle aussi selon le <b>système de la
        répartition</b> : les cotisations des travailleurs et des employeurs versées au
        cours d'une période doivent couvrir les prestations <b>et les charges
        administratives</b> de cette même période.</p>
        <p>Le <b>fonds de compensation AC</b> compense les fluctuations. Particularité : les
        <b>intérêts de ce fonds</b> — le rendement des capitaux placés — sont également
        affectés au paiement des dépenses.</p>
        <p>Lorsque les moyens sont insuffisants pour couvrir les charges, la
        <b>Confédération et les cantons accordent des prêts</b>. En outre, en périodes
        difficiles, la Confédération peut <b>augmenter le taux de cotisations</b> des
        assurés soumis à l'obligation de cotiser, et l'appliquer aussi aux <b>salaires
        excédentaires</b>.</p>
        <div class="keybox"><h4>Trois répartitions, trois nuances</h4>
          <ul>
            <li><b>AVS / AI</b> : fonds alimenté aussi par des impôts affectés — tabac, eaux
            distillées, maisons de jeux, 1,6 % de TVA — et géré par compenswiss.</li>
            <li><b>AC</b> : pas d'impôt affecté, mais des <b>prêts</b> de la Confédération et
            des cantons, la possibilité de relever le taux, et les intérêts du fonds
            affectés aux dépenses.</li>
            <li><b>PC</b> : pas de répartition du tout — entièrement financées par les
            <b>pouvoirs publics</b>.</li>
          </ul>
        </div>`
    },
    {
      h: "Les allocations pour perte de gain (APG) : le vocabulaire",
      html: `
        <p>Le régime des APG règle le <b>revenu de substitution</b> des personnes tenues
        d'accomplir un <b>service pour l'État</b> — des services d'intérêt public. En tout
        premier lieu le <b>service militaire</b>, mais aussi d'autres services.</p>
        <div class="keybox"><h4>Une loi qui n'emploie pas le vocabulaire de l'assurance</h4>
          <p>Dans le régime des APG, on parle de <b>payeurs de cotisations</b> — les
          personnes soumises à l'obligation de cotiser — et d'<b>ayants droit</b>, ou
          personnes qui font du service, pour les destinataires des allocations. Les notions
          de « <b>personnes assurées</b> » et de « <b>prestations d'assurance</b> »,
          pourtant courantes en technique d'assurance, <b>ne sont pas utilisées dans cette
          loi</b>. C'est une particularité que l'examen peut tester directement.</p>
        </div>`
    },
    {
      h: "APG : payeurs de cotisations et calcul",
      html: `
        <p>Les règles relatives à l'obligation de cotiser sont <b>analogues à celles de
        l'AVS</b>. Les cotisants aux APG sont donc :</p>
        <ul>
          <li>les <b>salariés</b> travaillant en Suisse et leurs <b>employeurs</b> ;</li>
          <li>les <b>indépendants</b> dont le lieu de travail est en Suisse ;</li>
          <li>les <b>personnes non actives</b> domiciliées en Suisse.</li>
        </ul>
        <p>Le calcul s'effectue de la même manière que dans l'AVS, c'est-à-dire <b>en pour
        cent du revenu</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Catégorie</th><th>Qui verse</th><th>Base de calcul</th></tr>
          <tr><td><b>Salariés</b></td><td>L'employeur les prélève et les déduit chaque mois du salaire, avec celles de l'AVS/AI. La part du salarié ne représente que <b>la moitié</b> ; l'autre moitié est à la charge de l'employeur.</td><td>Le <b>salaire AVS</b></td></tr>
          <tr><td><b>Indépendants</b></td><td>Ils paient <b>l'intégralité</b> des cotisations APG/AVS/AI à la caisse de compensation compétente.</td><td>Le <b>revenu net</b></td></tr>
          <tr><td><b>Personnes non actives</b></td><td>Elles versent leurs cotisations à la caisse de compensation compétente. <b>Seule exception</b> : les personnes mariées dont le conjoint paie suffisamment de cotisations pour qu'elles soient considérées comme ayant rempli leur propre devoir de cotiser.</td><td>La fortune fictive, comme dans l'AVS</td></tr>
        </table></div>
        <p>Les cotisations APG, AVS et AI sont <b>prélevées conjointement</b> — c'est le
        bloc unique déjà vu dans le chapitre sur le premier pilier.</p>`
    },
    {
      h: "APG : les ayants droit et le montant de l'allocation",
      html: `
        <p>Les prestations APG sont versées <b>pour chaque jour de solde</b>, sous forme
        d'<b>indemnités journalières</b>. Sont considérés comme services :</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Service</th><th>Service civil</th><th>Cours pour moniteurs de Jeunesse et Sport</th><th>Cours pour moniteurs de jeunes tireurs</th></tr>
          <tr><td><ul><li>dans l'<b>armée</b> (hommes et femmes)</li><li>dans la <b>protection civile</b></li><li>dans la <b>Croix-Rouge</b></li></ul></td><td></td><td></td><td></td></tr>
        </table></div>
        <p><b>Le montant.</b> L'allocation comprend l'<b>allocation de base</b> et, le cas
        échéant, trois suppléments :</p>
        <ul>
          <li>l'<b>allocation pour enfant</b> ;</li>
          <li>l'<b>allocation d'exploitation</b>, pour les indépendants et les entrepreneurs
          qui doivent assumer les charges de l'entreprise pendant leur service ;</li>
          <li>l'<b>allocation pour frais de garde</b> — les coûts supplémentaires qu'une
          personne encourt dans sa sphère privée pour faire garder les enfants dont elle est
          personnellement responsable.</li>
        </ul>
        <div class="keybox"><h4>Le plafond et ses deux exceptions</h4>
          <p>L'allocation totale — base plus suppléments — est <b>limitée à un certain
          montant</b>. Mais les <b>allocations d'exploitation et de garde sont payées en sus
          du montant maximal</b>. Elles échappent donc au plafond, contrairement à
          l'allocation pour enfant.</p>
        </div>`
    },
    {
      h: "APG : décompte, paiement et financement",
      html: `
        <p>Les personnes qui font du service reçoivent un <b>questionnaire APG</b>. La
        caisse de compensation compétente <b>ne verse des prestations que sur présentation
        du questionnaire</b>.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Qui</th><th>À qui remettre le questionnaire</th><th>Qui touche l'allocation</th></tr>
          <tr>
            <td><b>Salariés</b></td>
            <td>À leur <b>employeur</b>, qui le transmet à la caisse de compensation pour décompte</td>
            <td>L'employeur qui paie son employé pendant sa période de service — volontairement ou par obligation de continuer à payer le salaire en vertu du droit du travail — <b>a le droit de garder les APG pour lui</b></td>
          </tr>
          <tr>
            <td><b>Indépendants</b> et <b>personnes sans activité lucrative</b></td>
            <td><b>Directement à la caisse</b> de compensation compétente</td>
            <td>La caisse leur verse <b>directement</b> l'allocation qui leur est due</td>
          </tr>
        </table></div>
        <p><b>Financement.</b> Les APG sont financées selon la <b>méthode de la
        répartition</b> : les recettes d'une période servent à couvrir les allocations de
        cette même période, et le <b>fonds de compensation</b> compense les fluctuations.</p>
        <div class="keybox"><h4>La différence avec l'AVS et l'AI</h4>
          <p>Les recettes proviennent <b>uniquement des cotisations</b> des personnes
          soumises à cotisations — salariés, indépendants, employeurs et personnes non
          actives. <b>Les APG ne reçoivent pas de subventions des pouvoirs publics</b>,
          contrairement à l'AVS et à l'AI qui touchent les recettes du tabac, des eaux
          distillées, des maisons de jeux et 1,6 % de la TVA.</p>
        </div>`
    },
    {
      h: "Maternité et paternité : qui a droit",
      html: `
        <p><b>Allocation de maternité.</b> Sont assurées les femmes qui, à l'époque de
        l'accouchement :</p>
        <ul>
          <li>travaillaient en Suisse en tant que <b>salariées</b> ou en tant
          qu'<b>indépendantes</b> ;</li>
          <li>étaient <b>demandeuses d'emploi</b> — chômeuses aptes au placement inscrites
          à l'AC ;</li>
          <li>ou percevaient des <b>indemnités journalières pour incapacité de travail</b>
          pour cause de <b>maladie</b> ou d'<b>accident</b>.</li>
        </ul>
        <p><b>Congé de paternité.</b> Entré en vigueur le <b>1<sup>er</sup> janvier
        2021</b>, il est lui aussi réglementé dans la <b>LAPG</b>. <b>Salariés,
        indépendants et demandeurs d'emploi</b> y ont droit si les trois conditions
        suivantes sont remplies :</p>
        <ul>
          <li>avoir été assuré obligatoirement au sens de la LAVS pendant les <b>neuf
          mois</b> précédant la naissance ;</li>
          <li>avoir exercé, au cours de cette période, une activité lucrative durant <b>au
          moins cinq mois</b> ;</li>
          <li>exercer une activité lucrative <b>au moment de la naissance</b> de
          l'enfant.</li>
        </ul>
        <p><b>Cotisations.</b> Les allocations de maternité et de paternité sont financées
        par le régime des APG : les cotisations sont <b>comprises dans celles des APG</b>,
        payées par les travailleurs, les employeurs, les indépendants dont le lieu de
        travail est en Suisse et les personnes sans activité lucrative domiciliées en
        Suisse.</p>`
    },
    {
      h: "Maternité et paternité : durée et montant",
      html: `
        <p><b>Le droit à l'allocation de maternité</b> commence <b>le jour de
        l'accouchement</b> et prend fin <b>14 semaines plus tard — 98 jours au
        maximum</b>.</p>
        <ul>
          <li>Il <b>s'éteint auparavant</b> si la mère reprend <b>complètement ou
          partiellement</b> son travail avant la fin du congé maternité. Reprendre même à
          temps partiel fait donc tomber le droit entier.</li>
          <li>Lorsque le nouveau-né doit rester à l'hôpital <b>plus longtemps que prévu</b>,
          la mère peut demander que les 14 semaines <b>ne commencent à courir qu'à son
          retour à la maison</b>, après que l'enfant a quitté l'hôpital.</li>
        </ul>
        <p><b>Le congé de paternité</b> est de <b>deux semaines</b> et peut être demandé
        dans les <b>six mois</b> suivant la naissance. <b>14 indemnités journalières</b>
        sont versées.</p>
        <div class="tbl-wrap"><table class="tbl">
          <tr><th>Montant <i>(chiffres 2025 du support)</i></th><th></th></tr>
          <tr><td>Pourcentage du revenu</td><td><b>80 %</b></td></tr>
          <tr><td>Gain maximal assuré — salariées</td><td>8 250 fr. par mois</td></tr>
          <tr><td>Gain maximal assuré — indépendantes</td><td>99 000 fr. par année</td></tr>
          <tr><td><b>Indemnité journalière maximale</b></td><td><b>220 fr. par jour</b></td></tr>
        </table></div>
        <div class="keybox"><h4>Les trois chiffres se déduisent l'un de l'autre</h4>
          <p>8 250 × 12 = <b>99 000</b> par an. 8 250 × 80 % = 6 600 par mois, soit
          6 600 ÷ 30 = <b>220 par jour</b>. Il suffit donc de retenir <b>220 fr.</b> et le
          taux de <b>80 %</b> pour reconstruire le reste. Ce plafond de 220 fr. est
          <b>toujours celui de 2027</b> et vaut pour les <b>quatre</b> allocations :
          maternité, paternité, prise en charge et adoption.</p>
        </div>
        <p><b>Qui touche l'argent.</b> Les <b>salariées</b> reçoivent les allocations de
        <b>leurs employeurs</b>. Ceux-ci peuvent <b>les garder</b> s'ils continuent à verser
        le salaire pendant le congé maternité — c'est l'obligation de continuer à payer le
        salaire pour incapacité de travail non imputable à l'assurée. Les femmes
        <b>indépendantes</b> et celles <b>au chômage</b> doivent adresser leur demande
        <b>directement à la caisse de compensation</b> compétente ; elles paient également
        des cotisations AVS/AI/APG.</p>`
    },
    {
      h: "L'allocation de prise en charge",
      html: `
        <p>Depuis le <b>1<sup>er</sup> juillet 2021</b>, les <b>parents salariés ou
        indépendants</b> ont droit à un congé de <b>14 semaines au maximum</b> s'ils
        s'occupent de leur <b>enfant gravement atteint dans sa santé</b>.</p>
        <ul>
          <li>Le congé peut être pris <b>en une fois, à la semaine ou à la journée</b>, et
          les parents sont <b>libres de le répartir entre eux</b>.</li>
          <li><b>98 indemnités journalières</b> au maximum, versées dans un <b>délai-cadre
          de 18 mois</b>.</li>
          <li>L'indemnité se calcule comme l'allocation de maternité : <b>80 % du revenu
          moyen</b>, sans dépasser <b>220 fr. par jour</b>.</li>
          <li>Un droit analogue existe pour les parents qui perçoivent des indemnités
          journalières de l'assurance chômage, ou des indemnités journalières pour cause de
          maladie ou d'accident.</li>
        </ul>
        <p><b>Les quatre conditions :</b></p>
        <ul>
          <li>l'enfant à garder doit encore être <b>mineur</b> au moment de la maladie ou de
          l'accident ;</li>
          <li>l'<b>atteinte grave à la santé</b> doit être prouvée par un <b>certificat
          médical</b> ;</li>
          <li>il doit y avoir un <b>besoin accru de soins</b> de la part des parents ;</li>
          <li><b>au moins un parent</b> doit interrompre son activité professionnelle pour
          s'occuper de l'enfant.</li>
        </ul>
        <div class="keybox"><h4>Le délai-cadre de 18 mois</h4>
          <p>Il <b>commence à courir le jour où le premier des deux parents perçoit une
          indemnité journalière</b> et se termine au plus tard 18 mois après cette première
          indemnité. Le droit s'éteint avant l'expiration du délai-cadre si l'enfant
          <b>n'est plus gravement atteint</b> dans sa santé, s'il <b>décède</b>, ou si le
          droit à l'indemnité est <b>épuisé plus tôt</b>.</p>
          <p><b>Mais le droit ne prend pas fin prématurément si l'enfant atteint sa majorité
          pendant la période-cadre.</b> La minorité est exigée au moment de la maladie, pas
          pendant toute la durée du congé.</p>
        </div>
        <p>L'allocation de prise en charge est traitée dans le cadre de la <b>LAPG</b> et
        financée par les APG.</p>`
    },
    {
      h: "Le congé d'adoption",
      html: `
        <p>Depuis le <b>1<sup>er</sup> janvier 2023</b>, les personnes qui exercent une
        activité lucrative et accueillent un <b>enfant de moins de quatre ans</b> en vue de
        son adoption bénéficient d'un congé de <b>deux semaines</b>, financé par le régime
        des APG.</p>
        <ul>
          <li>L'allocation se monte à <b>80 % du revenu lucratif moyen</b>, mais au plus à
          <b>220 fr. par jour</b>.</li>
          <li>Le congé doit être pris <b>dans le courant de l'année qui suit l'accueil</b>
          de l'enfant.</li>
          <li>Si les deux parents exercent une activité lucrative, ils peuvent <b>se
          partager</b> les deux semaines — <b>sans toutefois pouvoir les prendre
          simultanément</b>.</li>
          <li><b>Aucune allocation</b> n'est prévue pour les personnes qui adoptent
          <b>l'enfant de leur conjoint ou partenaire</b>.</li>
        </ul>
        <div class="keybox"><h4>Les quatre allocations de la LAPG en un coup d'œil</h4>
          <div class="tbl-wrap"><table class="tbl">
            <tr><th>Allocation</th><th>En vigueur depuis</th><th>Durée</th><th>Délai pour en bénéficier</th></tr>
            <tr><td><b>Maternité</b></td><td>1<sup>er</sup> juillet 2005</td><td><b>14 semaines</b> (98 jours)</td><td>Dès le jour de l'accouchement, d'un seul tenant</td></tr>
            <tr><td><b>Paternité</b></td><td>1<sup>er</sup> janvier 2021</td><td><b>2 semaines</b> (14 indemnités)</td><td>Dans les <b>6 mois</b> suivant la naissance</td></tr>
            <tr><td><b>Prise en charge</b></td><td>1<sup>er</sup> juillet 2021</td><td><b>14 semaines</b> (98 jours)</td><td>Délai-cadre de <b>18 mois</b></td></tr>
            <tr><td><b>Adoption</b></td><td>1<sup>er</sup> janvier 2023</td><td><b>2 semaines</b></td><td>Dans l'<b>année</b> qui suit l'accueil</td></tr>
          </table></div>
          <p>Même taux pour les quatre — <b>80 % du revenu, plafonné à 220 fr. par
          jour</b> — et même financement : les <b>APG</b>.</p>
        </div>`
    }
  ]);
})();
