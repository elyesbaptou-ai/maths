// Seconde C : toutes les matières. Maths = l'appli existante (content.js / engine.js).
// Chapitre : { id, title, short, icon, color, html, cards: [[question, réponse]], qcm: [{ q, o: [options], a: index bonne réponse, e: explication }] }
const B = (k, t) => `<div class="box ${k}">${t}</div>`;

// ================= SES =================
const SES_CH = [
  {
    id: 'ses-socia', short: 'Socialisation', icon: 'Soc', color: '#00B894',
    title: 'Comment devenons-nous des acteurs sociaux ? La socialisation',
    html: `
<h3>1. La socialisation : un processus qui dure toute la vie</h3>
${B('def', '<b>Socialisation</b> : processus par lequel un individu apprend et intériorise les <b>normes</b> (règles de conduite) et les <b>valeurs</b> (idéaux) de la société dans laquelle il vit.')}
<ul><li><b>Socialisation primaire</b> : pendant l'enfance (famille, école, pairs, médias).</li>
<li><b>Socialisation secondaire</b> : à l'âge adulte (travail, couple, associations…). Elle peut <b>renforcer</b> ou <b>transformer</b> ce qui a été appris enfant.</li></ul>
${B('ex', '<b>Les femmes chirurgiennes</b> (E. Zolesio, 2009) : souvent des « garçons manqués » enfants (endurance, autorité, combativité) → socialisation primaire atypique. À l\'internat (milieu masculin) elles se <b>masculinisent</b> davantage = socialisation secondaire. Ensuite certaines « mettent en veille » ces dispositions. Les dispositions sont <b>activées ou mises en veille selon le contexte</b>.')}
<p>Chirurgie très genrée : gynécologie 62,8 % de femmes, chirurgie générale 36,3 %, vasculaire 29,2 %, neurochirurgie 23,2 %, orthopédie ≈ 10 % (98 femmes pour 869 hommes).</p>
<h3>2. Durkheim : la société façonne l'individu</h3>
<p>Émile Durkheim (fin XIXe s.) est le <b>fondateur de la sociologie française</b> (<i>De la division du travail social</i>, 1893).</p>
${B('prop', '<b>L\'homme a 2 dimensions</b> : un être <b>individuel</b> (égoïste, asocial) et un être <b>social</b> (morale, empathie) qui s\'apprend par l\'<b>éducation</b>. À travers les parents et les enseignants, c\'est <b>la société</b> qui agit.')}
<p><i>Éducation et sociologie</i> (1922) : l'enfant est une « table presque rase » ; l'éducation lui ajoute un être capable de vie morale et sociale. <i>L'Éducation morale</i> : l'enfant est réceptif et imite.</p>
${B('def', '<b>Fait social</b> (<i>Les Règles de la méthode sociologique</i>, 1895) : manières d\'agir, de penser et de sentir<br>1) qui s\'imposent à nous (<b>contrainte</b>) ;<br>2) communes à tous (<b>collectives, générales</b>) ;<br>3) qui viennent de l\'<b>extérieur</b> (la société).')}
<h3>3. Une socialisation différenciée selon le milieu social</h3>
<ul>
<li><b>Famille</b> : habitudes alimentaires (F. Régnier, 2009). Milieux populaires : repas convivial, plaisir ; milieux favorisés : équilibre, diététique. Surpoids/obésité (2024) : <b>cadres 41,2 %</b>, prof. intermédiaires 46,1 %, employés 47,3 %, <b>ouvriers 53,5 %</b>. Loisirs : détente (ouvriers) / épanouissement (cadres).</li>
<li><b>École</b> : les enfants n'arrivent pas avec les mêmes acquis et l'école <b>valorise inégalement</b> ces dispositions → elle peut <b>reproduire les inégalités</b>. Langage en maternelle 270 vs 238 ; compréhension écrite à 15 ans (PISA) ≈ <b>530 favorisés vs 460 défavorisés</b> ; études supérieures envisagées 89 % vs 69 %.</li>
<li><b>Groupe de pairs</b> : rallyes de la jeunesse bourgeoise (Pinçon &amp; Pinçon-Charlot, <i>Les ghettos du gotha</i>, 2007 : « esprit de cercle », la culture comme « seconde nature ») ; jeunesse populaire (D. Lepoutre, <i>Cœur de banlieue</i> : codes, rites, langage, valorisation de la dureté/masculinité) ; D. Pasquier (<i>Cultures lycéennes</i>, 2005) : la <b>génération</b> rapproche, pression à la conformité (« tyrannie de la majorité »).</li>
<li><b>Médias</b> : TF1 regardée par 56 % des ouvriers vs 29 % des cadres ; Arte 4 % vs 18 %. V. Goulet : la réception est <b>active</b>, le regard critique varie.</li>
</ul>
${B('warn', 'Les instances de socialisation agissent <b>ensemble</b> ; les trajectoires ne sont <b>pas entièrement déterminées</b>.')}
<h3>4. La socialisation de genre</h3>
<ul>
<li><b>Margaret Mead</b> (<i>Mœurs et sexualité en Océanie</i>) : chez les <b>Arapesh</b> hommes et femmes sont doux ; chez les <b>Mundugumor</b> tous deux agressifs ; chez les <b>Chambuli</b> les rôles sont inversés (femme dominante, homme émotif). → Les traits « masculins/féminins » sont <b>construits par la culture</b>, pas naturels.</li>
<li><b>Françoise Héritier</b> : stéréotypes hérités des sociétés anciennes ; catégories dualistes (fort/faible, actif/passif, raison/émotion). On peut s'en défaire : comprendre qu'ils sont <b>socialement construits</b>, volonté politique (manuels scolaires), éducation familiale (« pleurer comme une fille »).</li>
<li><b>Édith Maruéjouls</b> : cour de récré — les garçons occupent le centre (foot), les filles les bords.</li>
<li><b>S. Ruel</b> (2010) : les pairs sont un pôle décisif de l'identité de genre.</li>
<li><b>Anorexie</b> (Scodellaro et al., 2017) : touche plus les filles, adolescentes, de milieux aisés (normes d'excellence et de contrôle de soi) → explication <b>sociale</b> d'un comportement individuel.</li>
</ul>`,
    cards: [
      ['Socialisation', 'Processus par lequel on apprend et intériorise les normes et les valeurs de la société'],
      ['Socialisation primaire / secondaire', 'Primaire : enfance (famille, école…). Secondaire : âge adulte (travail, couple…)'],
      ['Norme / valeur', 'Norme : règle de conduite. Valeur : idéal auquel on adhère'],
      ['Les 3 caractères du fait social (Durkheim)', 'Contraignant, collectif (général), extérieur à l\'individu'],
      ['Instances de socialisation', 'Famille, école, groupe de pairs, médias'],
      ['Ce que montre Margaret Mead', 'Les traits masculins/féminins sont construits par la culture (Arapesh, Mundugumor, Chambuli)'],
      ['Zolesio et les chirurgiennes', 'Socialisation primaire atypique puis masculinisation à l\'internat ; dispositions activées ou mises en veille selon le contexte'],
      ['Obésité : cadres vs ouvriers (2024)', '41,2 % vs 53,5 %'],
      ['Durkheim : l\'enfant à la naissance', '« Table presque rase », être égoïste et asocial que l\'éducation socialise'],
    ],
    qcm: [
      { q: 'La socialisation secondaire se déroule surtout :', o: ['à l\'âge adulte', 'pendant la petite enfance', 'uniquement à l\'école', 'avant la naissance'], a: 0, e: 'Primaire = enfance ; secondaire = âge adulte (travail, couple, associations).' },
      { q: 'Qui est considéré comme le fondateur de la sociologie française ?', o: ['Émile Durkheim', 'Margaret Mead', 'Léon Walras', 'Françoise Héritier'], a: 0, e: 'Durkheim, fin XIXe s. (<i>De la division du travail social</i>, 1893 ; <i>Les Règles</i>, 1895).' },
      { q: 'Lequel n\'est PAS un caractère du fait social selon Durkheim ?', o: ['Il est naturel / biologique', 'Il est contraignant', 'Il est collectif', 'Il est extérieur à l\'individu'], a: 0, e: 'Le fait social est social, donc extérieur, collectif et contraignant — pas naturel.' },
      { q: 'Chez les Chambuli étudiés par M. Mead :', o: ['les rôles de genre sont inversés par rapport à l\'Occident', 'hommes et femmes sont tous doux', 'hommes et femmes sont tous agressifs', 'il n\'y a pas de différence de genre'], a: 0, e: 'Arapesh : tous doux ; Mundugumor : tous agressifs ; Chambuli : femme dominante, homme émotif.' },
      { q: 'Que montre l\'étude de Zolesio sur les femmes chirurgiennes ?', o: ['Les dispositions peuvent être activées ou mises en veille selon le contexte', 'Les femmes sont naturellement moins douées', 'La socialisation s\'arrête à 18 ans', 'La famille ne joue aucun rôle'], a: 0, e: 'Socialisation primaire atypique, puis secondaire (internat) masculinisante, puis mise en veille de certaines dispositions.' },
      { q: 'En 2024, le taux de surpoids/obésité des ouvriers est d\'environ :', o: ['53,5 %', '41,2 %', '29 %', '18 %'], a: 0, e: 'Ouvriers 53,5 % contre 41,2 % pour les cadres : les habitudes alimentaires dépendent du milieu social.' },
      { q: 'Pourquoi l\'école peut-elle reproduire les inégalités ?', o: ['Elle valorise des dispositions déjà familières aux enfants favorisés', 'Les professeurs choisissent leurs élèves', 'Les élèves favorisés ont plus d\'heures de cours', 'Elle ne note que le sport'], a: 0, e: 'Les enfants n\'arrivent pas avec les mêmes acquis ; l\'école récompense ce que certains ont déjà appris en famille.' },
      { q: 'Selon D. Pasquier (<i>Cultures lycéennes</i>), chez les lycéens :', o: ['la génération et les pairs pèsent beaucoup (pression à la conformité)', 'seule la famille compte', 'les médias n\'ont aucun rôle', 'l\'origine sociale ne joue jamais'], a: 0, e: '« La tyrannie de la majorité » : les pairs imposent une conformité, la famille perd une partie de son pouvoir.' },
      { q: 'La chaîne Arte est regardée par :', o: ['18 % des cadres contre 4 % des ouvriers', '56 % des ouvriers', 'autant de cadres que d\'ouvriers', '90 % des cadres'], a: 0, e: 'TF1 : 56 % ouvriers vs 29 % cadres ; Arte : 4 % vs 18 %.' },
      { q: 'L\'anorexie touche davantage les adolescentes de milieux aisés. C\'est un exemple :', o: ['d\'explication sociale d\'un comportement individuel', 'de fait purement biologique', 'de socialisation secondaire au travail', 'd\'homo oeconomicus'], a: 0, e: 'Comme Durkheim avec le suicide : un acte individuel a des causes sociales (normes d\'excellence, de minceur).' },
    ],
  },
  {
    id: 'ses-marche', short: 'Marché & prix', icon: '€', color: '#0984E3',
    title: 'Comment se forment les prix sur un marché ?',
    html: `
<h3>1. Des marchés concrets au modèle</h3>
<p><b>Pourquoi achète-t-on ?</b> intérêt personnel, valeurs (acheter français), traditions (religieuses), pulsions. <b>Pourquoi produit-on ?</b> battre la concurrence (bénéfices), écologie, plaisir d'innover, répondre à la demande…</p>
<table class="tbl"><tr><th>Type de marché</th><th>Vendeurs</th><th>Exemple</th></tr>
<tr><td><b>Monopole</b></td><td>1 seul</td><td>SNCF (ferroviaire) : peut fixer le prix</td></tr>
<tr><td><b>Duopole</b></td><td>2</td><td>Avions : Airbus / Boeing</td></tr>
<tr><td><b>Concurrentiel</b></td><td>très nombreux</td><td>T-shirts : prix fixé par l'offre et la demande</td></tr></table>
${B('def', '<b>Modèle</b> : représentation <b>simplifiée</b> de la réalité. Hypothèses du modèle de marché : 1) <b>concurrence</b> ; 2) <b>rationalité</b> : chacun cherche à satisfaire au mieux son intérêt par un calcul coût/avantage (<b>homo oeconomicus</b>). Le producteur maximise son <b>profit</b>, le consommateur sa <b>satisfaction</b>.')}
<p>Raisonnement <b>hypothético-déductif</b> : on part d'hypothèses et on en déduit des conséquences. La science économique est la « science des choix rationnels ».</p>
<h3>2. Offre et demande</h3>
<ul><li><b>Demande</b> (acheteurs) : <b>décroissante</b> avec le prix (prix élevé → on achète peu).</li>
<li><b>Offre</b> (vendeurs) : <b>croissante</b> avec le prix (prix élevé → on produit plus).</li></ul>
<h3>3. L'équilibre du marché</h3>
${B('prop', 'L\'<b>équilibre</b> est à l\'intersection des courbes : <b>prix d\'équilibre P*</b> et <b>quantité d\'équilibre Q*</b> (quantité échangée).')}
<ul><li>Si <b>D &gt; O</b> (pénurie) → le prix <b>monte</b> → la demande baisse, l'offre monte → O = D.</li>
<li>Si <b>O &gt; D</b> (surplus) → le prix <b>baisse</b> → la demande monte, l'offre baisse → O = D.</li></ul>
<p>C'est un mécanisme d'<b>autorégulation</b> (Léon Walras). Le marché est un lieu d'<b>allocation des ressources</b>.</p>
<h3>4. Taxe et subvention</h3>
<table class="tbl"><tr><th></th><th>Taxe sur le producteur</th><th>Subvention</th></tr>
<tr><td>Courbe d'offre</td><td>se déplace vers la <b>gauche</b></td><td>se déplace vers la <b>droite</b></td></tr>
<tr><td>Prix d'équilibre</td><td>↑ augmente</td><td>↓ baisse</td></tr>
<tr><td>Quantité</td><td>↓ diminue</td><td>↑ augmente</td></tr></table>
${B('ex', '<b>Pourquoi taxer ?</b> recettes fiscales (routes, écoles, hôpitaux, fonctionnaires, aides sociales), réduire la consommation nocive (tabac, alcool, sucre), réduire la pollution (taxe plastique).<br><b>Pourquoi subventionner ?</b> favoriser une activité (agriculture), être compétitif face aux autres pays, augmenter la consommation, encourager les produits non polluants.')}`,
    cards: [
      ['Monopole', 'Un seul vendeur face à de nombreux acheteurs (ex : SNCF)'],
      ['Duopole', 'Deux vendeurs (ex : Airbus et Boeing)'],
      ['Modèle', 'Représentation simplifiée de la réalité'],
      ['Homo oeconomicus', 'Individu rationnel qui calcule coûts et avantages pour maximiser son intérêt'],
      ['Sens de la courbe de demande', 'Décroissante : plus le prix monte, moins on achète'],
      ['Sens de la courbe d\'offre', 'Croissante : plus le prix monte, plus on produit'],
      ['Si la demande dépasse l\'offre', 'Le prix augmente jusqu\'à l\'équilibre'],
      ['Effet d\'une taxe sur le producteur', 'Offre vers la gauche → prix ↑, quantité ↓'],
      ['Effet d\'une subvention', 'Offre vers la droite → prix ↓, quantité ↑'],
    ],
    qcm: [
      { q: 'Le marché ferroviaire avec la SNCF seule est :', o: ['un monopole', 'un duopole', 'un marché concurrentiel', 'un oligopole à 10'], a: 0, e: 'Une seule entreprise face à de nombreux acheteurs : monopole.' },
      { q: 'Airbus et Boeing forment :', o: ['un duopole', 'un monopole', 'un marché concurrentiel', 'une subvention'], a: 0, e: 'Deux vendeurs = duopole.' },
      { q: 'La courbe de demande est :', o: ['décroissante avec le prix', 'croissante avec le prix', 'horizontale', 'verticale'], a: 0, e: 'Plus c\'est cher, moins on achète.' },
      { q: 'Si l\'offre est supérieure à la demande, le prix :', o: ['baisse', 'monte', 'ne change pas', 'devient nul'], a: 0, e: 'Surplus : les vendeurs baissent le prix, la demande remonte et l\'offre baisse jusqu\'à O = D.' },
      { q: 'Une taxe sur le producteur entraîne :', o: ['une hausse du prix et une baisse de la quantité', 'une baisse du prix et une hausse de la quantité', 'une hausse du prix et de la quantité', 'aucun effet'], a: 0, e: 'L\'offre se déplace vers la gauche : prix ↑, quantité ↓.' },
      { q: 'Une subvention déplace la courbe d\'offre :', o: ['vers la droite', 'vers la gauche', 'vers le haut uniquement', 'elle ne bouge pas'], a: 0, e: 'Le producteur peut produire plus au même prix : offre vers la droite, prix ↓, quantité ↑.' },
      { q: 'L\'hypothèse de rationalité signifie que les individus :', o: ['calculent coûts et avantages pour satisfaire au mieux leur intérêt', 'agissent par pulsion', 'suivent toujours la tradition', 'ne pensent qu\'aux autres'], a: 0, e: 'C\'est l\'homo oeconomicus.' },
      { q: 'Le prix d\'équilibre se lit :', o: ['à l\'intersection des courbes d\'offre et de demande', 'au plus haut de la courbe d\'offre', 'à l\'origine du repère', 'là où la demande est nulle'], a: 0, e: 'À l\'intersection : P* et Q*.' },
      { q: 'Un raisonnement qui part d\'hypothèses pour en déduire des conséquences est :', o: ['hypothético-déductif', 'inductif', 'empirique', 'historique'], a: 0, e: 'C\'est la démarche du modèle de marché.' },
      { q: 'Laquelle est une raison de taxer le tabac ?', o: ['Réduire la consommation pour la santé', 'Augmenter la consommation', 'Faire baisser son prix', 'Aider les producteurs'], a: 0, e: 'La taxe fait monter le prix et baisser la quantité consommée.' },
    ],
  },
];

// ================= FRANÇAIS =================
const FR_CH = [
  {
    id: 'fr-belami', short: 'Bel-Ami', icon: 'BA', color: '#E17055',
    title: 'Fiche livre : Bel-Ami, Guy de Maupassant (1885)',
    html: `
<h3>L'essentiel</h3>
${B('def', '<b>Auteur</b> : Guy de Maupassant (1850-1893), écrivain <b>réaliste</b> (proche du naturalisme), maître de la nouvelle.<br><b>Genre</b> : roman réaliste, 1885.<br><b>Lieu / époque</b> : Paris, sous la IIIe République (années 1880).<br><b>Thèmes</b> : <b>l\'arrivisme</b>, l\'ascension sociale, le pouvoir de la presse, l\'argent, la séduction, la corruption politique.')}
<h3>Résumé</h3>
<p><b>Georges Duroy</b>, ancien sous-officier en Algérie, pauvre employé aux Chemins de fer du Nord, rencontre son ancien camarade <b>Forestier</b> qui le fait entrer au journal <i>La Vie française</i> (dirigé par <b>M. Walter</b>). Beau garçon, il utilise les <b>femmes</b> pour monter dans la société : <b>Clotilde de Marelle</b> (sa maîtresse ; c'est sa fille <b>Laurine</b> qui le surnomme « Bel-Ami »), <b>Madeleine Forestier</b> (qu'il épouse après la mort de Forestier et qui écrit ses articles), <b>Mme Walter</b>, puis <b>Suzanne Walter</b>, la fille du patron, qu'il « enlève » pour forcer son mariage. Devenu « Du Roy de Cantel », il finit riche et puissant, promis à une carrière politique.</p>
<h3>La fiche de la prof</h3><div class="prof">
<p>Bel-Ami s’inscrit dans la veine des romans réalistes du XIXe. Le Paris des années 1880 y est décrit, la IIIe République peine à asseoir un régime politique stable. La presse est soumise aux milieux d’argent et révèle une société corrompue, aux mains d’affairistes et de banquiers véreux. Dans ce contexte, le héros, Georges Duroy, ambitieux, comprend parfaitement le système et saura en jouer. Le roman donne à lire sa fulgurante ascension sociale.</p>
<h4>Un roman réaliste : le milieu de la presse à la solde d’un pouvoir politique corrompu</h4>
<p>L’action du roman se déroule  de 1880 à 1883. Il aura donc fallu trois ans à Georges Duroy pour réussir son ascension sociale. Maupassant nous livre donc bien le portrait d’un arriviste, figure dominante de la littérature du XIXe. La société de la IIIe République, corrompue et politiquement peu stable, permet l’émergence d’arrivistes comme Duroy.Le roman montre la collusion entre politique et affaires.  La Vie française, le journal auquel Duroy collabore, est présenté comme entièrement à la solde de l’homme d’affaires Walter, il n’a été fondé que pour soutenir ses « opérations de bourse et entreprises de toute sorte ». La « bande à Walter » est en fait constituée de députés intéressés par toutes les spéculations lancées par le directeur, tous ne pensent qu’à s’enrichir et ce sont eux qui dictent les articles de fond du journal. Ainsi, cette presse sans aucune déontologie manipule l’opinion publique. L’exemple de ces combinaisons frauduleuses est montré dans le roman avec l’affaire du Maroc, inspirée de faits s’étant déroulés dans la réalité en Tunisie. On y voit Duroy, émissaire de Walter, mener une campagne de dénigrement vis-à-vis de la politique coloniale du gouvernement. Cela a pour effet de faire tomber le ministère et de faire chuter à la bourse le cours des valeurs marocaines. Walter et sa bande ont manigancé leur coup en rachetant tout l’emprunt du Maroc pour pouvoir gagner ensuite beaucoup d’argent. Walter en effet s’enrichit considérablement, achète l’hôtel particulier du faubourg Saint-Honoré et son acolyte, le député Laroche-Mathieu gagne un ministère. On voit ainsi une société d’intrigants qui combinent l’argent, la presse et la politique pour conquérir place et fortune.</p>
<h4>La trajectoire ascensionnelle d’un arriviste séduisant</h4>
<p>Georges Duroy est issu d’un milieu très modeste, ses parents tiennent une petite auberge dans un village normand proche de Rouen. Il n’a pas fait d’études mais rêve de réussite. Alors qu’il est installé à Paris, seul lieu possible pour s’élever socialement, son manque d’argent, au début du roman, le ronge : on comprend qu’il est ambitieux et fera tout pour réussir. Sa rencontre avec son ancien camarade de régiment, Forestier, lui sert de tremplin à sa nouvelle vie : il l’introduit dans le monde de la presse et son ascension sociale peut débuter. Engagé comme reporter, Duroy est habile à rédiger de petits textes drôles plein de verve. Il sera très vite nommé chef des échos puis rédacteur politique après son mariage avec la veuve de Forestier, Madeleine, qui contribue pour une grande part à la rédaction des articles. A la fin du roman, il devient rédacteur en chef. Ainsi, on voit que Duroy est animé d’une énergie dévastatrice, il a une ambition effrénée qui ne le fait reculer devant rien. A peine rentré dans le journalisme, il en comprend les ficelles, progresse rapidement. Son enrichissement l’incite à changer de nom et à se faire passer pour noble. Ce marqueur de réussite sociale révèle en lui l’ambitieux. La dernière scène le montre rêvant à sa future carrière politique car, devenu riche et en vu, rien ne lui résistera.</p>
<p>Les femmes participent grandement à son ascension sociale, déjà en lui fournissant de l’argent ou en payant les factures lorsqu’il est désargenté au début du roman, puis en lui permettant des gains, comme Mme Walter qui l’informe de la spéculation possible sur l’affaire du Maroc et lui offre une somme d’argent pour y participer. Duroy détournera aussi une partie de l’héritage du comte Vaudrec destiné à Madeleine. Enfin, l’enlèvement consenti de Suzanne, la fille de son patron Walter, devenu richissime,  lui permet de l’épouser dans la scène finale ; il devient alors très riche et pourra briguer une carrière politique. Duroy semble ainsi avoir mis en pratique les conseils donnés par Forestier au début du récit : « c’est encore par elles [les femmes] qu’on arrive le plus vite ». Duroy a ainsi parfaitement compris sa société où règnent en maître le paraître, le pouvoir de l’argent, la corruption et, pour lui, la femme n’est qu’un moyen de promotion sociale.</p>
<p>Si Duroy réussit par les femmes, c’est qu’il joue de son physique avantageux, il se dit « émerveillé d’être vraiment aussi joli garçon ». Il est sûr de lui, a « la parole facile, du charme dans la voix, beaucoup de grâce dans le regard et une séduction irrésistible dans la moustache », il a « confiance en cette force de séduction qu’il sent en lui, force vague et irrésistible que subissaient toutes les femmes ». Les maîtresses de Duroy au cours du roman sont nombreuses et vont de la prostituée Rachel aux femmes du beau monde, rencontrées après son introduction dans le monde du journalisme. Son surnom de « Bel-Ami » lui est donné par la fille d’une de ses maîtresses, Laurine, la fille de Clotilde de Marelle, qui n’est encore qu’une enfant mais est déjà sensible au charme de Duroy. Le charisme de Duroy est tel que les hommes sont également sensibles à son charme. Walter finit par reconnaître qu’il émane un magnétisme de son rusé rédacteur. Même M. de Marelle, le mari de Clotilde, le trouve « charmant », tout comme le protecteur de Madeleine, le comte de Vaudrec, avec qui il se lie d’amitié.</p>
<h4>Conclusion</h4>
<p>On peut lire Bel-Ami comme un roman d’apprentissage, le  héros évoluant au cours de trois ans socialement et intellectuellement.  Si Duroy réussit dans sa quête arriviste, c’est parce qu’il est représentatif de cette société corrompue où d’habiles parvenus peuvent s’élever socialement. Son ascension fulgurante montre qu’il a compris plus que tout autre le fonctionnement de cette société.</p>
</div>
<h3>Les extraits étudiés et leurs procédés</h3>
<ul>
<li><b>Incipit</b> : portrait d'un « mauvais sujet des romans populaires » ; moustache qui « semblait mousser » (<b>métaphore</b>). Paris « chaude comme une étuve » (<b>comparaison</b>, <b>hyperbole</b>) ; la ville « sue », les égouts « soufflaient par leurs bouches de granit » (<b>personnifications</b>) ; « tous les jours, tous les soirs » (<b>parallélisme</b>) ; « Comment se présenterait-elle ? » (<b>discours indirect libre</b>) ; <b>focalisation interne</b>.</li>
<li><b>La rêverie</b> : « il s'était remis à rêvasser, il imaginait, il épousait » (<b>gradation</b>) ; la locomotive « comme un gros lapin » (comparaison) ; « un baiser d'amour…, un baiser de désir vers la fortune convoitée » (parallélisme).</li>
<li><b>Mme de Marelle</b> : « une femme mariée ! une femme du monde ! du vrai monde ! » (<b>gradation</b>, exclamations, discours indirect libre) ; énumération des « soins infinis… soupirs, cadeaux ».</li>
<li><b>Suzanne à la soirée</b> : « yeux d'émail fin », « ravissante poupée » (<b>métaphores</b>) ; « Papa… paon » (jeu de mots, image du père vaniteux) ; « Comment n'y ai-je pas songé ? » (<b>anaphore</b>, monologue intérieur) ; l'envie « goutte à goutte comme un fiel » (<b>comparaison</b>).</li>
<li><b>L'enlèvement de Suzanne</b> : « l'irrésistible filet de sa tendresse » (<b>métaphore</b> de la chasse, du piège) ; « il la séduisait, la captivait, la conquérait » (<b>gradation</b>) ; « âme légère de poupée » (<b>périphrase péjorative</b>) ; « il songeait » / « Suzanne aussi songeait » (<b>parallélisme</b> : calcul de Duroy contre rêve romantique de Suzanne).</li>
<li><b>Un arriviste déterminé</b> : « Le monde est aux forts », « La victoire est aux audacieux » ; jalousie envers Forestier ; l'Arc de triomphe « géant informe » (<b>personnification</b>) = la conquête de Paris.</li>
</ul>
${B('ex', '<b>Problématique type</b> : « La réussite sociale de Duroy permet de nous questionner sur la société de l\'époque » (presse corrompue, argent, place des femmes).')}`,
    cards: [
      ['Auteur et date de Bel-Ami', 'Guy de Maupassant, 1885'],
      ['Mouvement littéraire', 'Réalisme (proche du naturalisme)'],
      ['Nom complet du héros', 'Georges Duroy, puis « Du Roy de Cantel »'],
      ['Le journal de Duroy', '<i>La Vie française</i>, dirigé par M. Walter'],
      ['Qui surnomme Duroy « Bel-Ami » ?', 'Laurine, la fille de Clotilde de Marelle'],
      ['Durée de l\'action', '1880 à 1883 : 3 ans d\'ascension'],
      ['Origine sociale de Duroy', 'Très modeste : parents aubergistes dans un village normand près de Rouen'],
      ['Carrière de Duroy au journal', 'Reporter → chef des échos → rédacteur politique → rédacteur en chef'],
      ['L\'affaire du Maroc', 'Campagne de presse qui fait tomber le ministère : Walter s\'enrichit, Laroche-Mathieu devient ministre'],
      ['Conseil de Forestier sur les femmes', '« c\'est encore par elles qu\'on arrive le plus vite »'],
      ['Bel-Ami : quel type de roman ?', 'Roman réaliste, et roman d\'apprentissage (d\'un arriviste)'],
      ['« chaude comme une étuve »', 'Comparaison (+ hyperbole)'],
      ['« il la séduisait, la captivait, la conquérait »', 'Gradation'],
      ['« l\'irrésistible filet de sa tendresse »', 'Métaphore (chasse, piège)'],
      ['Thème principal du roman', 'L\'arrivisme : réussir socialement grâce aux femmes et à la presse'],
    ],
    qcm: [
      { q: 'Bel-Ami a été publié en :', o: ['1885', '1789', '1933', '2019'], a: 0, e: 'Maupassant, 1885, sous la IIIe République.' },
      { q: 'Georges Duroy est avant tout :', o: ['un arriviste', 'un révolutionnaire', 'un saint', 'un paysan heureux'], a: 0, e: 'Il utilise les femmes et la presse pour monter dans la société.' },
      { q: 'Avant le journalisme, Duroy travaille :', o: ['aux Chemins de fer du Nord', 'dans une banque', 'à l\'armée en Chine', 'chez un notaire'], a: 0, e: 'Il est un modeste employé aux Chemins de fer du Nord, après avoir été sous-officier en Algérie.' },
      { q: '« la ville chaude comme une étuve » est :', o: ['une comparaison', 'une métaphore', 'une anaphore', 'une antithèse'], a: 0, e: 'Outil de comparaison « comme ».' },
      { q: '« les égouts soufflaient par leurs bouches de granit » est :', o: ['une personnification', 'une litote', 'une gradation', 'une périphrase'], a: 0, e: 'On prête aux égouts une bouche et un souffle humains.' },
      { q: '« une femme mariée ! une femme du monde ! du vrai monde ! » est :', o: ['une gradation', 'une antithèse', 'un euphémisme', 'une comparaison'], a: 0, e: 'Les termes sont de plus en plus forts.' },
      { q: '« Comment se présenterait-elle ? » (pensée de Duroy sans guillemets) est du :', o: ['discours indirect libre', 'discours direct', 'discours indirect', 'récit au passé simple'], a: 0, e: 'On entend la pensée du personnage sans verbe introducteur ni guillemets.' },
      { q: 'Dans Bel-Ami, la focalisation dominante est :', o: ['interne (on suit Duroy)', 'externe uniquement', 'omnisciente uniquement', 'il n\'y a pas de narrateur'], a: 0, e: 'Le lecteur voit souvent par les yeux de Duroy.' },
      { q: 'Quelle femme Duroy épouse-t-il en premier ?', o: ['Madeleine Forestier', 'Suzanne Walter', 'Mme de Marelle', 'Mme Walter'], a: 0, e: 'Il épouse la veuve de Forestier, qui l\'aide à écrire ses articles ; il épousera Suzanne à la fin.' },
      { q: 'Qui donne à Duroy le surnom de « Bel-Ami » ?', o: ['Laurine, la fille de Clotilde de Marelle', 'Madeleine Forestier', 'M. Walter', 'Rachel'], a: 0, e: 'C\'est une enfant, déjà sensible à son charme (fiche de la prof).' },
      { q: 'Combien de temps dure l\'ascension de Duroy ?', o: ['3 ans (1880-1883)', '3 mois', '20 ans', 'toute une vie'], a: 0, e: 'L\'action se déroule de 1880 à 1883 : une ascension fulgurante.' },
      { q: 'Le journal <i>La Vie française</i> sert surtout à :', o: ['soutenir les opérations de bourse de Walter', 'informer honnêtement le public', 'défendre les ouvriers', 'publier des romans'], a: 0, e: 'Presse sans déontologie, à la solde de l\'argent et de la politique.' },
      { q: 'L\'affaire du Maroc montre :', o: ['la collusion entre presse, politique et argent', 'la victoire de l\'armée française', 'l\'honnêteté des députés', 'la pauvreté de Walter'], a: 0, e: 'Walter s\'enrichit, Laroche-Mathieu devient ministre.' },
      { q: 'D\'où vient Georges Duroy ?', o: ['D\'un milieu très modeste : ses parents tiennent une auberge près de Rouen', 'D\'une famille noble', 'D\'une famille de banquiers parisiens', 'D\'Algérie'], a: 0, e: 'Il change ensuite de nom (Du Roy de Cantel) pour se faire passer pour noble.' },
      { q: '« c\'est encore par elles qu\'on arrive le plus vite » : qui donne ce conseil sur les femmes ?', o: ['Forestier', 'Walter', 'Madeleine', 'Laroche-Mathieu'], a: 0, e: 'Au début du récit ; Duroy l\'appliquera à la lettre.' },
      { q: 'À la fin du roman, Duroy devient :', o: ['rédacteur en chef et épouse Suzanne Walter', 'pauvre et seul', 'ministre de la Guerre', 'reporter débutant'], a: 0, e: 'Riche, il peut viser une carrière politique.' },
      { q: '« Le monde est aux forts » montre que Duroy :', o: ['est prêt à tout pour réussir', 'est timide', 'refuse l\'argent', 'veut quitter Paris'], a: 0, e: 'C\'est la devise de l\'arriviste.' },
    ],
  },
  {
    id: 'fr-grumberg', short: 'La plus précieuse…', icon: 'PM', color: '#636E72',
    title: 'Fiche livre : La plus précieuse des marchandises, Jean-Claude Grumberg (2019)',
    html: `
<h3>L'essentiel</h3>
${B('def', '<b>Auteur</b> : Jean-Claude Grumberg (né en 1939), dramaturge ; son père a été déporté.<br><b>Genre</b> : un <b>conte</b> (« Il était une fois… »), court récit publié en 2019 (adapté en film d\'animation en 2024).<br><b>Contexte</b> : la <b>Seconde Guerre mondiale</b> et la <b>Shoah</b> (génocide des Juifs par les nazis).<br><b>Thèmes</b> : la déportation, l\'humanité au milieu de la barbarie, l\'amour maternel, l\'espoir.')}
<h3>Résumé</h3>
<p>Dans un grand bois vivent une <b>pauvre bûcheronne</b> et un pauvre bûcheron. Elle regarde passer les <b>trains</b> (qui vont à <b>Auschwitz</b>) et croit qu'ils transportent des « marchandises ». Un jour, d'un wagon de déportés, un <b>père</b> jette l'un de ses jumeaux, une petite fille (<b>Rose</b>), enveloppée dans un <b>châle de prière</b>. La bûcheronne recueille l'enfant : c'est pour elle « la plus précieuse des marchandises ». Le <b>bûcheron</b> la rejette d'abord (c'est une enfant de « sans-cœur »), puis change : il tue les miliciens venus la chercher et le paie de sa vie. <b>L'homme à la tête cassée</b> aide aussi la bûcheronne. Le père, lui, survit au camp, où il est employé comme <b>coiffeur</b>.</p>
<h3>La fiche de la prof</h3><div class="prof">
<p>J-C. Grumberg s’inspire du conte pour son récit La plus précieuse des marchandises (2019). Il en reprend les codes narratifs (cadre de la forêt, personnages archétypaux, morale implicite) tout en les détournant pour traiter un sujet historique tragique. L’histoire est celle d’un bébé jeté d’un train de déportés à destination d’Auschwitz et recueilli par un couple de bûcherons. Ainsi, Grumberg, avec ce récit en forme de conte prolonge-t-il ce que l’on a nommé la littérature de la Shoah, des textes rédigés au lendemain de la Seconde Guerre mondiale et témoignant des expériences vécues par des déportés ayant survécu aux camps de la mort.</p>
<h4>Un conte pour dire l’horreur</h4>
<p>Plutôt que de décrire l’horreur de la déportation, avec l’acheminement en train des déportés, leur arrivée  dans les camps, Grumberg préfère recourir à des images, des allusions, des détours narratifs. Il n’évoque jamais explicitement Auschwitz ni les chambres à gaz mais parle d’un « endroit dont on ne revient pas », « un lieu où l’on se transforme en fumée ». Le père des jumeaux qui survit au camp est employé comme coiffeur, il a la charge de raser les nouveaux arrivants et de ce fait participe au processus de mise à mort voulue par les nazis avec les Sonderkommandos.</p>
<p>L’antisémitisme ambiant est aussi présent et tourné en dérision par le conteur. Le texte ne parle pas de juifs mais de « sans-cœur ». Le bûcheron, lorsqu’il refuse d’accueillir le bébé, rend compte des préjugés existant contre les juifs. Mais l’antisémitisme est tourné en dérision par le conteur qui en souligne l’absurdité par le biais de l’ironie. De même, les figures de SS et de miliciens sont dépeintes comme des caricatures grotesques et effrayantes par leur brutalité.</p>
<h4>Un conte proposant une leçon humaine</h4>
<p>Les personnages du conte incarnent différentes facettes de l’humanité confrontés à la peur, à l’horreur. La bûcheronne représente l’amour inconditionnel, le don de soi. Miséreuse, elle fait tout pour sauver l’enfant et elle l’aime simplement. L’homme à la tête cassée incarne aussi cette forme d’altruisme. Le bûcheron qui rejette d’abord l’enfant parce que juif évolue au cours du récit. Ainsi, lorsque les miliciens le lui demandent, il les tue mais le paie de sa vie. Ce personnage illustre l’idée que chacun a le pouvoir de changer, que la haine n’est pas une fatalité.</p>
<p>Le père de Rose, en jetant son enfant hors du train dans l’espoir qu’elle survive, agit dans un acte de désespoir et d’amour. Ce geste paradoxal est à la fois un abandon et un sauvetage. Il sait que le bébé a peu de chance de survivre mais il veut lui offrir la possibilité d’échapper à la mort. Ce sacrifice met en lumière la puissance de l’amour parental, qui transcende toute logique et tout instinct de possession.</p>
<h4>Un conte pour faire réfléchir sur l’Histoire</h4>
<p>L’extermination des juifs voulue par le régime nazi est montrée dans le conte comme une haine irrationnelle conduisant à l’inhumanité la plus totale. Elle transforme les bourreaux en exécutants insensibles et les victimes en « marchandises » destinées aux fours crématoires. Le conte illustre cette période de l’Histoire de la Seconde Guerre mondiale avec la barbarie nazie et leur entreprise de déshumanisation et d’extermination. La description de ce processus de destruction, où tout est organisé pour anéantir jusqu’à la mémoire des victimes, rend compte de l’horreur absolue du système nazi.</p>
<p>L’image de la « marchandise » est au centre du conte. Elle permet de mettre en lumière la manière dont les nazis ont réduit les êtres humains à de simples objets dépourvus de valeur. Dès leur arrivée dans les camps, les déportés sont dépouillés de leurs biens et sont triés, ou éliminés immédiatement ou jugés aptes au travail. Cette déshumanisation est renforcée à la fin du conte, lors de la libération des camps par les armées des Alliés, à la fin de la guerre. Les nazis ne veulent laisser aucune trace et tentent de se débarrasser des derniers corps comme des fours crématoires. Mais Grumberg détourne aussi l’image du corps marchandisé avec le bébé sauvé, devenu « la plus précieuse des marchandises », ce qui inverse totalement la logique nazie. Là où le régime nazi considérait les juifs comme des marchandises sans valeur, l’auteur attribue à cette enfant une importance infinie et affirme que la vie humaine est ce qu’il y a de plus précieux. En redonnant une place centrale à l’enfant, en faisant d’elle un symbole de survie et d’espoir, Grumberg oppose à la logique de destruction nazie une logique de préservation et de transmission.</p>
<h4>Conclusion</h4>
<p>Un conte comme La plus précieuse des marchandises permet de représenter l’indicible de la Shoah. En choisissant le conte, Grumberg ajoute une distance ironique et philosophique pour évoquer un drame historique.</p>
</div>
<h3>Les passages étudiés</h3>
<ul>
<li><b>Le bébé jeté du train</b> : un vieillard asthmatique crie « Ne fais pas ça ! » en <b>yiddish</b> ; l'instinct du père pour sauver son enfant ; <b>parallélismes</b> et <b>anaphores</b> ; présenté comme une fiction, une anecdote racontée.</li>
<li><b>Chapitre 18 : la fin de la guerre</b> : la <b>libération des camps</b> (armée soviétique, en Pologne) ; têtes de mort des SS, crématoires ; les nazis veulent <b>effacer les traces du crime</b> ; « Tenir, tenir, ça va bien finir » (répétition, <b>discours indirect libre</b>).</li>
</ul>
${B('ex', '<b>Problématique</b> : comment une scène dramatique peut-elle donner une <b>lueur d\'espoir</b> ? → la forme du conte rend l\'horreur lisible pour tous, et le geste du père et de la bûcheronne montre que l\'humanité survit.')}
${B('warn', 'Le titre est <b>ironique et bouleversant</b> : pour les nazis, les déportés sont traités comme des marchandises ; pour la bûcheronne, l\'enfant est la chose la plus précieuse au monde.')}`,
    cards: [
      ['Genre de La plus précieuse des marchandises', 'Un conte (« Il était une fois… »)'],
      ['Auteur et date', 'Jean-Claude Grumberg, 2019'],
      ['Contexte historique', 'Seconde Guerre mondiale, Shoah, déportation en train'],
      ['Qui recueille le bébé ?', 'La pauvre bûcheronne (le bébé s\'appelle Rose)'],
      ['Dans quoi le bébé est-il enveloppé ?', 'Un châle de prière (tallit)'],
      ['Langue du cri « Ne fais pas ça ! »', 'Le yiddish'],
      ['Sens du titre', 'Les déportés traités comme des marchandises / l\'enfant, trésor le plus précieux'],
      ['Que raconte le chapitre 18 ?', 'La fin de la guerre et la libération des camps'],
      ['Comment le conte nomme-t-il les Juifs ?', 'Les « sans-cœur » (l\'antisémitisme est tourné en dérision par l\'ironie)'],
      ['Comment est évoqué Auschwitz ?', 'Jamais nommé : « un endroit dont on ne revient pas », « un lieu où l\'on se transforme en fumée »'],
      ['Que fait le père au camp ?', 'Il est coiffeur : il rase les nouveaux arrivants'],
      ['Évolution du bûcheron', 'Il rejette l\'enfant puis la défend : il tue les miliciens et meurt. La haine n\'est pas une fatalité'],
      ['Ce que représente la bûcheronne', 'L\'amour inconditionnel, le don de soi'],
      ['Le geste du père', 'À la fois un abandon et un sauvetage : un acte de désespoir et d\'amour'],
      ['Comment le titre inverse la logique nazie', 'Les nazis traitent les Juifs en marchandises sans valeur ; l\'enfant devient la plus précieuse : la vie humaine vaut tout'],
    ],
    qcm: [
      { q: 'La plus précieuse des marchandises est :', o: ['un conte', 'une pièce de théâtre', 'un recueil de poèmes', 'une autobiographie'], a: 0, e: 'Il commence comme un conte : « Il était une fois… ».' },
      { q: 'Le récit se déroule pendant :', o: ['la Seconde Guerre mondiale', 'la Révolution française', 'la Première croisade', 'la guerre du Péloponnèse'], a: 0, e: 'Les trains de déportés de la Shoah.' },
      { q: 'Que croit transporter le train pour la bûcheronne ?', o: ['des marchandises', 'des soldats', 'du bois', 'des touristes'], a: 0, e: 'D\'où le titre : les déportés sont traités comme des marchandises.' },
      { q: 'Le père jette son enfant du train pour :', o: ['le sauver', 'le punir', 'l\'abandonner par colère', 'le vendre'], a: 0, e: 'C\'est un geste d\'amour et d\'instinct pour lui donner une chance de vivre.' },
      { q: 'Le bébé est enveloppé dans :', o: ['un châle de prière', 'un drapeau', 'un manteau militaire', 'un journal'], a: 0, e: 'Le châle de prière juif (tallit).' },
      { q: 'Quel est l\'effet de la forme du conte ?', o: ['Rendre l\'horreur lisible et garder une lueur d\'espoir', 'Rendre le récit comique', 'Cacher la Shoah', 'Faire un récit scientifique'], a: 0, e: 'Le conte met à distance l\'horreur et montre que l\'humanité survit.' },
      { q: 'Au chapitre 18, que veulent faire les nazis ?', o: ['Effacer les traces de leur crime', 'Libérer les déportés', 'Ouvrir les camps', 'Fêter la victoire'], a: 0, e: 'À la fin de la guerre, ils cherchent à effacer les preuves.' },
      { q: 'Comment le conte désigne-t-il les Juifs ?', o: ['les « sans-cœur »', 'les « marchands »', 'les « voyageurs »', 'il les nomme directement'], a: 0, e: 'Le conteur tourne en dérision l\'antisémitisme par l\'ironie.' },
      { q: 'Le mot « Auschwitz » ou « chambre à gaz » apparaît-il dans le conte ?', o: ['Non : Grumberg utilise des images et des allusions', 'Oui, à chaque chapitre', 'Seulement dans le titre', 'Oui, dans la première phrase'], a: 0, e: '« un endroit dont on ne revient pas », « un lieu où l\'on se transforme en fumée ».' },
      { q: 'Que devient le bûcheron ?', o: ['Il finit par défendre l\'enfant, tue les miliciens et meurt', 'Il livre l\'enfant aux miliciens', 'Il part en Amérique', 'Il devient SS'], a: 0, e: 'Chacun peut changer : la haine n\'est pas une fatalité.' },
      { q: 'Quel travail fait le père au camp ?', o: ['Coiffeur', 'Cuisinier', 'Bûcheron', 'Médecin'], a: 0, e: 'Il rase les nouveaux arrivants et participe ainsi malgré lui au processus de mise à mort.' },
      { q: 'La bûcheronne incarne :', o: ['l\'amour inconditionnel et le don de soi', 'la cupidité', 'la peur et la lâcheté', 'l\'antisémitisme'], a: 0, e: 'Misérable, elle fait tout pour sauver l\'enfant.' },
      { q: 'Le geste du père qui jette son enfant est :', o: ['à la fois un abandon et un sauvetage', 'un acte de colère', 'un accident', 'un ordre des SS'], a: 0, e: 'Un acte de désespoir et d\'amour parental.' },
      { q: 'Pourquoi Grumberg choisit-il le conte ?', o: ['Pour représenter l\'indicible avec une distance ironique et philosophique', 'Pour faire un livre pour bébés', 'Pour inventer une histoire sans lien avec l\'Histoire', 'Pour écrire un manuel d\'histoire'], a: 0, e: 'Conclusion de la fiche : le conte permet de dire l\'horreur de la Shoah.' },
      { q: '« Tenir, tenir, ça va bien finir » est :', o: ['une répétition (pensée du personnage)', 'une antithèse', 'une métaphore filée', 'une litote'], a: 0, e: 'Répétition de « tenir », en discours indirect libre.' },
    ],
  },
  {
    id: 'fr-khadra', short: 'Dieu n\'habite pas…', icon: 'DH', color: '#FDCB6E',
    title: 'Fiche livre : Dieu n\'habite pas La Havane, Yasmina Khadra (2016)',
    html: `
<h3>L'essentiel</h3>
${B('def', '<b>Auteur</b> : Yasmina Khadra, pseudonyme de <b>Mohammed Moulessehoul</b>, écrivain algérien (ancien officier de l\'armée, il a pris les prénoms de sa femme).<br><b>Genre</b> : roman, 2016.<br><b>Lieu</b> : <b>Cuba</b>, La Havane, à la fin de l\'ère Castro.<br><b>Thèmes</b> : la musique (la rumba), la vieillesse, la liberté, l\'amour, un pays qui change.')}
<h3>Résumé (début du roman)</h3>
<p><b>Juan Del Monte Jonava</b>, surnommé <b>« Don Fuego »</b>, est un chanteur de rumba d'une soixantaine d'années, célèbre dans les cabarets de La Havane. Avec l'essoufflement du régime castriste et les privatisations, il <b>perd son travail</b>. Errant dans la ville, il rencontre <b>Mayensi</b>, une jeune fille mystérieuse qui a fui sa campagne, et en tombe amoureux. Le roman suit ce dernier élan de vie d'un homme vieillissant dans un Cuba en pleine transformation.</p>
${B('prop', '<b>Fin du roman</b> (fiche méthode du professeur) : Dom Fuego finit par <b>faire le deuil</b> de sa vie passée et de sa dernière histoire d’amour. En dissertation, c’est un exemple de héros qui <b>réussit</b> sa quête, et de personnage <b>en crise</b> qui fait réfléchir sur l’homme.')}
<h3>Pistes d'analyse</h3>
<ul><li>Un <b>narrateur à la 1re personne</b> (Don Fuego) : focalisation interne, nostalgie.</li>
<li>Le titre : un pays où l'on a perdu ses repères, où la foi et l'espoir semblent absents.</li>
<li>La musique comme <b>raison de vivre</b> et comme identité.</li>
<li>Le contexte historique : la fin d'une époque politique à Cuba (Fidel Castro).</li></ul>`,
    cards: [
      ['Auteur de Dieu n\'habite pas La Havane', 'Yasmina Khadra (Mohammed Moulessehoul), écrivain algérien'],
      ['Date de publication', '2016'],
      ['Surnom du héros Juan Del Monte', '« Don Fuego »'],
      ['Métier du héros', 'Chanteur de rumba dans les cabarets de La Havane'],
      ['Jeune fille rencontrée par Don Fuego', 'Mayensi'],
      ['Lieu et contexte', 'Cuba, fin de l\'ère Castro, privatisations'],
    ],
    qcm: [
      { q: 'Yasmina Khadra est le pseudonyme de :', o: ['Mohammed Moulessehoul', 'Fabrice Caro', 'Jean-Claude Grumberg', 'Guy de Maupassant'], a: 0, e: 'Ancien officier algérien, il a pris les prénoms de sa femme.' },
      { q: 'Le roman se déroule :', o: ['à Cuba', 'en Algérie', 'à Paris', 'au Mexique'], a: 0, e: 'À La Havane, capitale de Cuba.' },
      { q: 'Don Fuego est :', o: ['un chanteur de rumba', 'un médecin', 'un soldat', 'un journaliste'], a: 0, e: 'Il chante la rumba dans les cabarets.' },
      { q: 'Pourquoi Don Fuego perd-il son travail ?', o: ['Le régime change et privatise', 'Il est malade', 'Il part en exil', 'Il se dispute avec sa femme'], a: 0, e: 'Le régime castriste s\'essouffle et les établissements sont privatisés.' },
      { q: 'Mayensi est :', o: ['une jeune fille qui a fui sa campagne', 'la fille de Don Fuego', 'une chanteuse célèbre', 'une policière'], a: 0, e: 'Don Fuego tombe amoureux de cette jeune fille mystérieuse.' },
      { q: 'Le livre a été publié en :', o: ['2016', '1885', '2024', '1927'], a: 0, e: 'Dieu n\'habite pas La Havane : 2016.' },
    ],
  },
  {
    id: 'fr-alamo', short: 'Fort Alamo', icon: 'FA', color: '#A29BFE',
    title: 'Fiche livre : Fort Alamo, Fabrice Caro (Fabcaro), 2024',
    html: `
<h3>Carte d'identité du livre</h3>
${B('def', '<b>Auteur</b> : <b>Fabrice Caro</b>, dit <b>Fabcaro</b> (né en 1973). Auteur de BD (<i>Zaï zaï zaï zaï</i>, scénariste d\'<i>Astérix</i>) et romancier (<i>Le Discours</i>, <i>Broadway</i>, <i>Samouraï</i>, <i>Journal d\'un scénario</i>).<br><b>Genre</b> : roman, <b>comédie noire</b> mêlée de mélancolie.<br><b>Parution</b> : Gallimard, collection Sygne, <b>3 octobre 2024</b> (rentrée littéraire), environ 190 pages. En poche chez <b>Folio</b> depuis février 2026.')}
<h3>Résumé</h3>
<p><b>Le point de départ.</b> Cyril, le narrateur, est un père de famille et professeur dans un lycée. Au supermarché, un homme lui passe devant à la caisse. Agacé, Cyril lui souhaite intérieurement le pire. Quelques instants plus tard, l'homme s'effondre, foudroyé (un AVC). Cyril s'en veut, et se demande s'il n'y est pas pour quelque chose.</p>
<p><b>Une série inquiétante.</b> D'autres incidents suivent : le chien du voisin, qui aboyait sans cesse, meurt ; un automobiliste pressé qui l'a doublé finit dans le fossé ; une collègue désagréable du lycée meurt à son tour. Tous ont un point commun : ils avaient agacé Cyril. Il finit par se croire doté d'un <b>pouvoir terrible</b> : faire mourir ceux qui l'énervent. Ce doute le plonge dans une <b>angoisse existentielle</b>.</p>
<p><b>En toile de fond, le deuil.</b> Cyril vient de perdre sa <b>mère</b>. Avec son frère <b>Laurent</b>, il doit vider la <b>maison de son enfance</b>, mais il repousse sans cesse le moment : c'est un champion de la procrastination. Approchent aussi les <b>fêtes de Noël</b> : les cadeaux, le repas chez son frère et sa belle-sœur… et la peur de « tuer » quelqu'un d'autre, sa belle-sœur par exemple.</p>
${B('prop', '<b>Fin du roman</b> (fiche méthode du professeur) : Cyril, le professeur d’histoire dépressif, <b>sort de sa dépression</b>. En dissertation, c’est un exemple de héros qui <b>réussit</b>, et de personnage confronté à une situation douloureuse qui se bat pour s’en sortir.')}
<h3>Les personnages</h3>
<ul>
<li><b>Cyril</b> : narrateur, professeur, marié, deux enfants. Un anti-héros ordinaire, râleur et lâche, au regard <b>sarcastique</b> sur le monde.</li>
<li><b>Laurent</b> : son frère, avec qui il doit vider la maison familiale.</li>
<li><b>La belle-sœur</b> : chez qui a lieu le repas de Noël, et que Cyril a peur de « tuer ».</li>
<li><b>La mère</b> : morte avant le début du roman, présente à travers les souvenirs et la maison d'enfance.</li>
<li><b>Les « victimes »</b> : le resquilleur du supermarché, le chien du voisin, le conducteur pressé, une collègue du lycée. Ce sont des figures des petites contrariétés de la vie quotidienne.</li>
</ul>
<h3>Narration et construction</h3>
<ul>
<li>Récit à la <b>1re personne</b> : on est dans la tête de Cyril, on partage ses pensées, ses mauvaises pensées et sa culpabilité.</li>
<li>Pas de découpage en chapitres : le texte se lit <b>d'une seule traite</b>, comme un long monologue intérieur.</li>
<li>Un <b>fil fantastique</b> (le pouvoir est-il réel ou n'est-ce qu'une suite de coïncidences ?) qui rappelle le doute du récit fantastique, à rapprocher par exemple du <i>Veston ensorcelé</i> de Buzzati.</li>
</ul>
<h3>Les thèmes</h3>
<ul>
<li><b>La culpabilité</b> et la responsabilité : peut-on être coupable d'une pensée ?</li>
<li><b>Le deuil</b> et la <b>nostalgie de l'enfance</b> : vider la maison, c'est dire adieu à son passé.</li>
<li><b>Les irritations du quotidien</b> : files d'attente, voisins, conducteurs, hiérarchie, cadeaux de Noël… une satire de la vie de la classe moyenne.</li>
<li><b>La famille</b> : les repas de fêtes, les relations entre frères.</li>
<li><b>L'angoisse</b> et la solitude derrière le rire.</li>
</ul>
<h3>Le titre : pistes d'interprétation</h3>
<p>Le roman n'explique pas directement son titre ; c'est à toi de l'interpréter. Le <b>fort Alamo</b> (Texas, 1836) est le symbole d'un siège désespéré. On peut y voir :</p>
<ul><li>un homme <b>assiégé</b> par le monde extérieur et ses agacements, qui se défend comme il peut ;</li>
<li>la <b>maison d'enfance</b> comme dernier refuge, le « fort » qu'on n'arrive pas à abandonner ;</li>
<li>un clin d'œil aux <b>westerns</b> et aux jeux d'enfants, en lien avec la nostalgie.</li></ul>
<h3>Le style et l'humour</h3>
<ul><li><b>L'absurde</b> : une idée folle (tuer par la pensée) traitée avec le plus grand sérieux.</li>
<li><b>Le sarcasme qui se retourne contre le narrateur</b> : en se moquant des autres, Cyril révèle ses propres défauts et fragilités.</li>
<li><b>L'ironie</b> et l'<b>autodérision</b>.</li>
<li><b>L'hyperbole</b> : l'exagération des petits malheurs.</li>
<li>Le <b>mélange des registres</b> : comique et tragique (la mort, le deuil) dans la même scène.</li>
<li>Une écriture simple et fluide, proche de l'oral.</li></ul>
${B('ex', '<b>Problématique possible</b> : comment Fabcaro fait-il rire avec la mort et le deuil ?<br><b>I.</b> Un comique de l\'absurde né du quotidien (situations banales qui dérapent, pouvoir imaginaire).<br><b>II.</b> Un narrateur sarcastique qui se démasque lui-même (lâcheté, mauvaise foi, culpabilité).<br><b>III.</b> Un rire mélancolique : derrière l\'humour, le deuil, l\'enfance perdue et l\'angoisse.')}
<h3>La réception</h3>
<p>Le livre a été plutôt bien accueilli : les lecteurs saluent l'humour et la justesse du regard. Certains critiques le trouvent toutefois plus triste que les précédents romans de l'auteur, et jugent le dernier tiers un peu répétitif.</p>`,
    cards: [
      ['Vrai nom de Fabcaro', 'Fabrice Caro'],
      ['Éditeur et date', 'Gallimard, octobre 2024 (Folio en 2026)'],
      ['Narrateur', 'Cyril, professeur et père de famille, à la 1re personne'],
      ['Scène de départ', 'Un resquilleur au supermarché s\'effondre juste après que Cyril lui a souhaité le pire'],
      ['Le « pouvoir » de Cyril', 'Il se croit capable de faire mourir ceux qui l\'agacent'],
      ['Frère de Cyril', 'Laurent, avec qui il doit vider la maison de leur mère'],
      ['Deuil dans le roman', 'La mort récente de la mère de Cyril'],
      ['Période de l\'action', 'Avant et pendant les fêtes de Noël'],
      ['Ton de Fabcaro', 'Comédie noire : absurde, sarcasme, autodérision, mélancolie'],
      ['Ironie', 'Dire le contraire de ce qu\'on pense pour se moquer'],
      ['Absurde', 'Situation illogique racontée comme si elle était normale'],
      ['Le fort Alamo historique', 'Siège au Texas (1836) : symbole d\'une résistance désespérée'],
    ],
    qcm: [
      { q: 'Fabcaro est :', o: ['Fabrice Caro, auteur de BD et romancier', 'un peintre espagnol', 'un philosophe des Lumières', 'un chanteur de rumba'], a: 0, e: 'Auteur de <i>Zaï zaï zaï zaï</i>, du <i>Discours</i>, de <i>Fort Alamo</i>…' },
      { q: 'Le ton de Fort Alamo est surtout :', o: ['une comédie noire et mélancolique', 'épique et guerrier', 'tragique et en vers', 'scientifique'], a: 0, e: 'Humour absurde et sarcasme, mêlés au deuil.' },
      { q: 'Dire le contraire de ce que l\'on pense pour se moquer, c\'est :', o: ['l\'ironie', 'la litote', 'l\'anaphore', 'la comparaison'], a: 0, e: 'Procédé clé de l\'humour de Fabcaro.' },
      { q: 'Fort Alamo est paru en :', o: ['2024', '2016', '1885', '2019'], a: 0, e: 'Gallimard, octobre 2024.' },
      { q: 'Le titre évoque :', o: ['un siège célèbre, l\'image d\'un homme assiégé', 'une plage', 'un roi de France', 'un tableau'], a: 0, e: 'Le fort Alamo (Texas, 1836) : résistance désespérée.' },
      { q: 'Où commence l\'histoire ?', o: ['à la caisse d\'un supermarché', 'dans une tranchée', 'sur un bateau', 'au tribunal'], a: 0, e: 'Un homme passe devant Cyril, qui lui souhaite le pire ; l\'homme s\'effondre.' },
      { q: 'Que croit Cyril ?', o: ['qu\'il fait mourir ceux qui l\'agacent', 'qu\'il est immortel', 'qu\'il lit dans les pensées', 'qu\'il voyage dans le temps'], a: 0, e: 'Une suite de morts le persuade qu\'il a un pouvoir terrible.' },
      { q: 'Quel deuil Cyril traverse-t-il ?', o: ['la mort de sa mère', 'la mort de sa femme', 'la mort de son fils', 'aucun'], a: 0, e: 'Il doit vider la maison d\'enfance avec son frère Laurent.' },
      { q: 'Comment s\'appelle le frère de Cyril ?', o: ['Laurent', 'Georges', 'Fabrice', 'Davy'], a: 0, e: 'Ils doivent vider ensemble la maison de leur mère.' },
      { q: 'Le roman est raconté :', o: ['à la 1re personne par Cyril', 'à la 3e personne par un narrateur omniscient', 'sous forme de lettres', 'en vers'], a: 0, e: 'On partage les pensées et la culpabilité du narrateur.' },
      { q: 'Qu\'est-ce que Cyril repousse sans cesse ?', o: ['vider la maison de sa mère', 'passer son permis', 'déménager à l\'étranger', 'écrire un roman'], a: 0, e: 'Il est un champion de la procrastination.' },
      { q: 'À quelle période de l\'année se passe le roman ?', o: ['à l\'approche de Noël', 'en plein été', 'à la rentrée de septembre', 'à Pâques'], a: 0, e: 'Cadeaux, repas de famille chez le frère et la belle-sœur.' },
      { q: 'Le sarcasme de Cyril finit surtout par :', o: ['révéler ses propres défauts', 'le rendre héroïque', 'faire de lui un saint', 'n\'avoir aucun effet'], a: 0, e: 'Le rire se retourne contre le narrateur.' },
      { q: 'Mêler le comique et la mort dans une même scène, c\'est :', o: ['un mélange des registres', 'une rime', 'une didascalie', 'un alexandrin'], a: 0, e: 'Comédie noire : on rit de choses graves.' },
    ],
  },
  {
    id: 'fr-nommur', short: 'Le Nom sur le mur', icon: 'NM', color: '#A29BFE',
    title: 'Fiche livre : Le Nom sur le mur, Hervé Le Tellier (2024)',
    html: `
<h3>Carte d'identité du livre</h3>
${B('def', '<b>Auteur</b> : <b>Hervé Le Tellier</b> (né en 1957), prix <b>Goncourt 2020</b> pour <i>L\'Anomalie</i>, membre et président de l\'<b>Oulipo</b> (groupe d\'écrivains qui joue avec les contraintes d\'écriture, comme Perec et Queneau).<br><b>Genre</b> : <b>récit</b> à mi-chemin entre l\'<b>enquête</b>, la biographie et l\'autobiographie ; illustré de photos et de documents.<br><b>Parution</b> : Gallimard, <b>avril 2024</b>, environ 170 pages. En poche chez Folio.')}
<h3>Résumé</h3>
<p><b>Le point de départ.</b> Hervé Le Tellier achète une maison dans la <b>Drôme provençale</b>. Sur un mur, il découvre un nom gravé : <b>André Chaix</b>. Il apprend qu'il s'agit d'un jeune <b>résistant</b> tué par les soldats allemands en <b>1944</b>, à <b>20 ans</b>.</p>
<p><b>L'enquête.</b> L'auteur ne sait presque rien de lui et part à sa recherche à partir de traces fragmentaires : témoignages, archives, une exposition sur la Résistance dans la Drôme (avec des photos d'André et de son frère), une boîte contenant ses papiers d'identité et l'article de journal annonçant ses obsèques. Il découvre un jeune homme ordinaire, fils de boulanger, amoureux de sa fiancée <b>Simone</b>, engagé dans le maquis.</p>
<p><b>Les réflexions.</b> Le récit s'élargit : l'auteur s'interroge sur l'<b>Occupation</b>, la <b>collaboration</b>, ce qui pousse les uns à résister et les autres à obéir. Il convoque le film <i>Nuit et Brouillard</i> (Resnais, 1956), l'<b>expérience de Milgram</b> sur la soumission à l'autorité et le film <i>La Vague</i>. Il fait aussi des liens avec sa propre vie, notamment le souvenir d'une jeune femme qu'il a aimée, morte à 20 ans. Il montre enfin ses choix d'écrivain, ce qu'il décide d'écrire ou non.</p>
<h3>Les personnes du livre</h3>
<ul>
<li><b>André Chaix</b> : jeune résistant drômois (maquis, FFI), mort en 1944 à 20 ans. Une vie brève et une mort « sans éclat », comme beaucoup d'autres.</li>
<li><b>Simone</b> : sa fiancée.</li>
<li><b>Hervé Le Tellier</b> : l'auteur, à la fois <b>narrateur et enquêteur</b>, qui intervient à la 1re personne.</li>
<li><b>Des figures citées</b> : Stanley Milgram, Alain Resnais, et les auteurs de l'Oulipo.</li>
</ul>
${B('warn', 'Attention : ce ne sont pas des personnages inventés. André Chaix a réellement existé ; c\'est ce qui fait de ce livre un <b>récit</b> et non un roman de fiction.')}
<h3>Narration et construction</h3>
<ul>
<li>Un <b>narrateur-auteur</b> : Le Tellier raconte son enquête et ses doutes.</li>
<li>Un texte en <b>fragments</b> qui mêle plusieurs fils : la vie d'André Chaix, l'enquête de l'auteur, sa propre vie, des réflexions sur l'Histoire.</li>
<li>Des <b>documents</b> insérés (photos, papiers, article) qui servent de preuves, comme dans une enquête historique.</li>
<li>Un récit <b>réflexif</b> : l'auteur commente sa façon d'écrire et ses hésitations.</li>
</ul>
<h3>Les thèmes</h3>
<ul>
<li><b>La mémoire</b> : sauver de l'oubli un nom, une vie ordinaire.</li>
<li><b>La Résistance et l'Occupation</b> (1940-1944).</li>
<li><b>L'obéissance et la liberté</b> : pourquoi certains collaborent, pourquoi d'autres résistent ?</li>
<li><b>La fragilité de la démocratie</b> face aux extrêmes, hier et aujourd'hui.</li>
<li><b>La jeunesse fauchée</b> : mourir à 20 ans.</li>
<li><b>Le rapport entre histoire et littérature</b> : comment écrire sur une personne réelle sans la trahir ?</li>
</ul>
<h3>Le titre</h3>
<p>« Le nom sur le mur » désigne le nom gravé d'André Chaix, point de départ de l'enquête. On peut y voir aussi les <b>noms des monuments aux morts et des plaques commémoratives</b> : des noms que l'on lit sans savoir qui se cache derrière. Le livre redonne une histoire à ce nom.</p>
<h3>Le style</h3>
<ul><li>Une écriture <b>sobre</b>, qui refuse le grand discours héroïque.</li>
<li>Un ton parfois <b>malicieux</b>, typique de l'auteur.</li>
<li>Un mélange de genres : <b>enquête, biographie, autobiographie, essai</b>.</li></ul>
${B('ex', '<b>Lien avec le programme</b> (le roman et le récit : littérature et histoire) : comme Stendhal à Waterloo ou Malraux à Shanghai, Le Tellier écrit sur un moment historique, mais du point de vue d\'un individu ordinaire. Différence : ici, tout est réel et l\'auteur se met en scène dans son enquête.')}
<h3>La réception</h3>
<p>Le livre a été bien accueilli : la presse a salué la façon dont l'auteur « fait revivre » un résistant oublié. Certains critiques ont trouvé l'enquête un peu dispersée.</p>`,
    cards: [
      ['Auteur du Nom sur le mur', 'Hervé Le Tellier (Goncourt 2020 pour L\'Anomalie)'],
      ['Oulipo', 'Groupe d\'écrivains qui écrivent sous contrainte (Perec, Queneau, Le Tellier)'],
      ['Date et éditeur', 'Gallimard, avril 2024'],
      ['Genre', 'Récit : enquête, biographie et autobiographie mêlées'],
      ['André Chaix', 'Jeune résistant drômois tué en 1944, à 20 ans'],
      ['Point de départ', 'Un nom gravé sur le mur de la maison achetée par l\'auteur dans la Drôme'],
      ['Simone', 'La fiancée d\'André Chaix'],
      ['Expérience de Milgram', 'Expérience sur la soumission à l\'autorité, citée par l\'auteur'],
      ['Nuit et Brouillard', 'Film d\'Alain Resnais (1956) sur les camps, cité dans le livre'],
      ['Thème central', 'La mémoire : sauver une vie ordinaire de l\'oubli'],
    ],
    qcm: [
      { q: 'Qui a écrit Le Nom sur le mur ?', o: ['Hervé Le Tellier', 'Max de Paz', 'Fabcaro', 'Jean-Claude Grumberg'], a: 0, e: 'Prix Goncourt 2020 pour <i>L\'Anomalie</i>.' },
      { q: 'Quel est le point de départ du livre ?', o: ['un nom gravé sur un mur de sa maison', 'une lettre trouvée dans un grenier', 'un rêve', 'une photo sur Internet'], a: 0, e: 'Le nom d\'André Chaix, dans une maison de la Drôme.' },
      { q: 'Qui était André Chaix ?', o: ['un jeune résistant tué en 1944', 'un général de Napoléon', 'un écrivain de l\'Oulipo', 'un soldat de 14-18'], a: 0, e: 'Il est mort à 20 ans, tué par les soldats allemands.' },
      { q: 'Dans quel département se passe l\'enquête ?', o: ['la Drôme', 'la Bretagne', 'le Nord', 'la Corse'], a: 0, e: 'La Drôme provençale.' },
      { q: 'Le Nom sur le mur est plutôt :', o: ['un récit-enquête sur une personne réelle', 'un roman de science-fiction', 'une pièce de théâtre', 'un recueil de poèmes'], a: 0, e: 'André Chaix a réellement existé.' },
      { q: 'Comment s\'appelle la fiancée d\'André ?', o: ['Simone', 'Élise', 'Madeleine', 'Clotilde'], a: 0, e: 'Simone, évoquée à travers leur amour.' },
      { q: 'Quelle expérience sur l\'obéissance l\'auteur cite-t-il ?', o: ['l\'expérience de Milgram', 'l\'expérience de Pavlov', 'la loi de Newton', 'l\'expérience de Rutherford'], a: 0, e: 'Pour comprendre pourquoi des gens obéissent à des ordres inhumains.' },
      { q: 'Le narrateur du livre est :', o: ['l\'auteur lui-même, qui mène l\'enquête', 'André Chaix', 'un narrateur omniscient', 'Simone'], a: 0, e: 'Le Tellier se met en scène et commente ses choix d\'écriture.' },
      { q: 'L\'Oulipo est :', o: ['un groupe d\'écrivains qui écrivent sous contrainte', 'un réseau de résistants', 'un prix littéraire', 'un journal'], a: 0, e: 'Fondé en 1960 ; Perec, Queneau, Le Tellier en font partie.' },
      { q: 'Le thème principal du livre est :', o: ['la mémoire d\'une vie ordinaire', 'la conquête spatiale', 'la vie à la cour de Versailles', 'le sport'], a: 0, e: 'Redonner une histoire à un nom oublié.' },
    ],
  },
  {
    id: 'fr-manche', short: 'La Manche', icon: 'LM', color: '#A29BFE',
    title: 'Fiche livre : La Manche, Max de Paz (2024)',
    html: `
<h3>Carte d'identité du livre</h3>
${B('def', '<b>Auteur</b> : <b>Max de Paz</b>, né en <b>2002</b>, étudiant parisien (philosophie, sciences sociales). C\'est son <b>premier roman</b>, écrit à une vingtaine d\'années.<br><b>Genre</b> : <b>roman</b> court, sous forme de <b>monologue</b>.<br><b>Parution</b> : Gallimard, <b>février 2024</b>, environ 125 pages. En poche chez Folio (2025).<br><b>Dédicace</b> : à un sans-abri mort de froid à Paris en février 2023.')}
<h3>Résumé</h3>
<p><b>La situation.</b> Le narrateur a une vingtaine d'années. Il vit dans la rue à <b>Paris</b>, dans le <b>Ve arrondissement</b>, autour du <b>Panthéon</b>, de la rue Mouffetard et de la Contrescarpe. Il « fait la manche » : il demande de l'argent aux passants.</p>
<p><b>Le quotidien de la rue.</b> Il raconte ses journées : le froid, la faim, les pièces qu'on donne ou qu'on refuse, le regard (ou l'indifférence) des passants, la police, les disputes pour les meilleurs emplacements. Il présente ses compagnons : <b>Philippe</b>, <b>Moussa</b>, <b>Tamás</b>.</p>
<p><b>Son histoire.</b> Peu à peu, par petites touches, il révèle comment il en est arrivé là : une famille qui s'est défaite, un frère aîné tombé dans l'alcool et la drogue, la chute dans la rue.</p>
<p><b>Élise.</b> Il rencontre <b>Élise</b>, une jeune femme de la rue, poétesse « écorchée vive ». Elle prend une place à part dans sa vie et lui redonne de l'espoir. Sa <b>colère</b>, d'abord retenue, se transforme en <b>révolte</b> contre l'injustice.</p>
${B('prop', '<b>Fin du récit</b> (fiche méthode du professeur) : le jeune SDF <b>ne parvient pas à sortir de la rue</b> et <b>commet l’irréparable</b> à la fin. En dissertation, c’est un exemple de héros qui <b>échoue</b>, mais qui reste intéressant car il fait réfléchir sur la société.')}
<h3>Les personnages</h3>
<ul>
<li><b>Le narrateur</b> : jeune sans-abri d'une vingtaine d'années, lucide, drôle et en colère.</li>
<li><b>Philippe</b> : installé place du Panthéon, il lit beaucoup ; c'est le « chouchou » des passants, celui qui reçoit le plus.</li>
<li><b>Moussa</b> : installé rue de l'Estrapade ; il reçoit moins de dons que Philippe, ce qui montre une <b>charité inégale</b> (et parfois raciste).</li>
<li><b>Tamás</b> : un Rom qui vit dans la rue avec sa famille, plus agressif avec les passants.</li>
<li><b>Élise</b> : jeune femme poétesse, tourmentée ; elle compte beaucoup pour le narrateur.</li>
<li><b>Le frère aîné</b> : apprenti pâtissier, tombé dans l'alcool et la drogue ; il était un modèle pour le narrateur.</li>
<li><b>Les passants</b> : le « public » de la manche, généreux, gênés ou indifférents.</li>
</ul>
<h3>Narration et construction</h3>
<ul>
<li>Récit à la <b>1re personne</b> : le narrateur nous parle directement, comme dans un <b>monologue</b>.</li>
<li><b>Chapitres très courts</b>, comme des instantanés de la vie de rue.</li>
<li>Le passé du narrateur est révélé <b>par fragments</b> au fil du livre (retours en arrière).</li>
</ul>
<h3>Les thèmes</h3>
<ul>
<li><b>La pauvreté et l'exclusion</b> : la vie des sans-abri à Paris.</li>
<li><b>Le regard des autres</b> : être vu, ignoré, jugé.</li>
<li><b>La charité</b> et ses limites : qui reçoit, qui ne reçoit pas, et pourquoi.</li>
<li><b>L'injustice sociale</b> : des gens dorment dehors à côté d'immeubles vides.</li>
<li><b>La dignité</b>, la solidarité et l'amour (Élise) dans la misère.</li>
<li><b>La colère et la révolte</b>.</li>
</ul>
<h3>Le titre</h3>
<p>« Faire <b>la manche</b> », c'est mendier, demander de l'argent dans la rue (à l'origine, en tendant sa manche ou la main). Le titre résume le quotidien du narrateur : sa survie dépend des pièces des autres.</p>
<h3>Le style</h3>
<ul><li>Une <b>langue orale</b> et familière : suppression du « ne » de la négation (« je vais pas me plaindre »), argot.</li>
<li>Des <b>phrases courtes</b> et percutantes.</li>
<li>Un <b>humour</b> qui allège la noirceur sans la cacher : on rit, puis on est touché.</li>
<li>Un <b>registre réaliste</b> : description précise des lieux réels de Paris.</li></ul>
${B('ex', '<b>Problématique possible</b> : comment Max de Paz donne-t-il une voix aux invisibles ?<br><b>I.</b> Un narrateur qui parle directement au lecteur (1re personne, oralité, monologue).<br><b>II.</b> Une peinture réaliste et sans misérabilisme de la rue (lieux précis, humour, compagnons).<br><b>III.</b> Une critique de la société (indifférence, charité inégale, injustice) qui fait naître la révolte.')}
<h3>La réception</h3>
<p>Le roman a été salué comme un <b>premier roman « coup de poing »</b>, plein d'humour et d'empathie. Quelques critiques trouvent que les sans-abri y sont parfois un peu idéalisés.</p>`,
    cards: [
      ['Auteur de La Manche', 'Max de Paz, né en 2002 (premier roman)'],
      ['Date et éditeur', 'Gallimard, février 2024'],
      ['Narrateur', 'Un jeune sans-abri d\'une vingtaine d\'années, à la 1re personne'],
      ['Lieu', 'Paris, Ve arrondissement (Panthéon, Mouffetard, Contrescarpe)'],
      ['Faire la manche', 'Mendier, demander de l\'argent aux passants'],
      ['Élise', 'Jeune poétesse de la rue qui redonne espoir au narrateur'],
      ['Philippe', 'Le sans-abri du Panthéon, grand lecteur, « chouchou » des passants'],
      ['Moussa', 'Sans-abri qui reçoit moins que Philippe : charité inégale'],
      ['Style de La Manche', 'Oral, familier, phrases courtes, humour'],
      ['Thèmes', 'Pauvreté, regard des autres, charité, injustice, révolte'],
    ],
    qcm: [
      { q: 'Qui a écrit La Manche ?', o: ['Max de Paz', 'Hervé Le Tellier', 'Guy de Maupassant', 'Yasmina Khadra'], a: 0, e: 'Premier roman d\'un auteur né en 2002.' },
      { q: 'Que signifie « faire la manche » ?', o: ['mendier dans la rue', 'traverser la mer', 'coudre un vêtement', 'faire du sport'], a: 0, e: 'Demander de l\'argent aux passants.' },
      { q: 'Où vit le narrateur ?', o: ['dans la rue, dans le Ve arrondissement de Paris', 'dans un château en Normandie', 'à Marseille', 'à la campagne'], a: 0, e: 'Autour du Panthéon et de la rue Mouffetard.' },
      { q: 'Le récit est mené :', o: ['à la 1re personne par le narrateur sans-abri', 'à la 3e personne', 'sous forme de lettres', 'en vers'], a: 0, e: 'Un monologue qui s\'adresse au lecteur.' },
      { q: 'Qui est Élise ?', o: ['une jeune poétesse de la rue', 'la mère du narrateur', 'une policière', 'une passante riche'], a: 0, e: 'Elle redonne espoir au narrateur.' },
      { q: 'Pourquoi Philippe reçoit-il plus que Moussa ?', o: ['les passants ont une charité inégale', 'il chante mieux', 'il est plus jeune', 'il vend des journaux'], a: 0, e: 'Le roman montre une générosité sélective, parfois raciste.' },
      { q: 'Quelle caractéristique a la langue du roman ?', o: ['elle est orale et familière', 'elle est en vieux français', 'elle est en alexandrins', 'elle est très soutenue'], a: 0, e: 'Ex. : la négation sans « ne ».' },
      { q: 'En quelle année est paru La Manche ?', o: ['2024', '1885', '2016', '2020'], a: 0, e: 'Gallimard, février 2024.' },
      { q: 'Comment le passé du narrateur est-il raconté ?', o: ['par fragments, au fil du livre', 'en entier au premier chapitre', 'jamais', 'dans une préface'], a: 0, e: 'Famille défaite, frère aîné tombé dans la drogue…' },
      { q: 'Quel sentiment grandit chez le narrateur ?', o: ['la colère, qui devient révolte', 'l\'indifférence', 'la joie de vivre dans la rue', 'l\'ennui'], a: 0, e: 'Contre l\'injustice et l\'indifférence.' },
    ],
  },
  {
    id: 'fr-roman', short: 'Roman & histoire', icon: 'R', color: '#D63031',
    title: 'Le roman et le récit du XVIIIe au XXIe siècle : littérature et histoire',
    html: `
<h3>Texte 1 : Voltaire, Candide (1759)</h3>
${B('def', '<b>Voltaire</b> : philosophe des <b>Lumières</b> (XVIIIe s.) qui critique la société. <b>Candide</b> est un <b>conte philosophique</b> ; le titre est le nom du personnage principal. L\'épisode du <b>« nègre de Surinam »</b> dénonce l\'<b>esclavage</b> : « C\'est à ce prix que vous mangez du sucre en Europe ».')}
<h3>Texte 2 : Stendhal, La Chartreuse de Parme (1839)</h3>
<p>Fabrice del Dongo, jeune héros <b>idéaliste</b> qui admire <b>Napoléon</b>, se retrouve à la bataille de <b>Waterloo</b> sans rien comprendre : inexpérimenté, il ne mesure pas le danger. La guerre est vue par un regard naïf (<b>focalisation interne</b>), ce qui la démythifie.</p>
<h3>Texte 3 : Malraux, La Condition humaine (1933) — l'incipit</h3>
<ul><li><b>Roman historique</b> : Chine, <b>Shanghai, 21 mars 1927</b>, période pré-révolutionnaire (nationalistes de Tchang Kaï-chek alliés aux communistes).</li>
<li><b>Tchen</b>, terroriste, doit tuer un homme endormi sous une moustiquaire. Début <b>in medias res</b> (au milieu de l'action).</li></ul>
${B('ex', '<b>Problématique</b> : comment le romancier crée-t-il du <b>suspense</b> ?<br><b>I. Le débat intérieur de Tchen</b> : discours indirect libre, presque un roman policier, <b>antithèse</b> fermeté / « chair d\'homme », écriture <b>cinématographique</b> (lumière du building).<br><b>II. Un passage à l\'acte difficile</b> : dilemme entre ses idées et l\'acte (« Assassiner n\'est pas seulement tuer ») ; champ lexical du malaise ; scène immobile comme un arrêt sur image ; hyperbole.')}
<h3>Méthode : le paragraphe argumenté</h3>
<ol><li>Une phrase générale (thème, contexte).</li><li>2 à 4 arguments développés avec des <b>exemples</b> précis (« Dans… de…, le personnage de… »).</li><li>Une phrase <b>bilan</b>.</li></ol>`,
    cards: [
      ['Genre de Candide', 'Conte philosophique (Voltaire, Lumières)'],
      ['Ce que dénonce « le nègre de Surinam »', 'L\'esclavage'],
      ['In medias res', 'Le récit commence au milieu de l\'action'],
      ['Incipit', 'Le début d\'un roman'],
      ['Cadre de La Condition humaine', 'Shanghai, 21 mars 1927'],
      ['Personnage de l\'incipit de Malraux', 'Tchen, qui doit tuer un homme endormi'],
      ['Fabrice chez Stendhal', 'Jeune idéaliste, admirateur de Napoléon, perdu à Waterloo'],
    ],
    qcm: [
      { q: 'Candide de Voltaire est :', o: ['un conte philosophique', 'un roman réaliste', 'une tragédie', 'un recueil de poèmes'], a: 0, e: 'Voltaire, philosophe des Lumières, utilise le conte pour critiquer la société.' },
      { q: 'L\'épisode du « nègre de Surinam » dénonce :', o: ['l\'esclavage', 'la guerre de Cent Ans', 'la Révolution', 'la presse'], a: 0, e: '« C\'est à ce prix que vous mangez du sucre en Europe. »' },
      { q: 'L\'incipit de La Condition humaine commence :', o: ['in medias res', 'par un portrait de l\'auteur', 'par la fin de l\'histoire', 'par une lettre'], a: 0, e: 'On est plongé directement dans l\'action : Tchen va tuer.' },
      { q: 'La Condition humaine se déroule à :', o: ['Shanghai en 1927', 'Paris en 1885', 'Waterloo en 1815', 'La Havane'], a: 0, e: 'Chine pré-révolutionnaire, 21 mars 1927.' },
      { q: 'Quel procédé Malraux utilise-t-il pour créer du suspense ?', o: ['Le débat intérieur de Tchen et une scène presque immobile', 'Un narrateur qui raconte la fin dès le début', 'Des dialogues comiques', 'Une chanson'], a: 0, e: 'Discours indirect libre, hésitation, arrêt sur image.' },
      { q: 'Malraux a publié La Condition humaine en :', o: ['1933', '1759', '1885', '2019'], a: 0, e: 'Prix Goncourt 1933.' },
      { q: 'Chez Stendhal, Fabrice à Waterloo est :', o: ['naïf et inexpérimenté', 'un général expérimenté', 'un espion anglais', 'absent de la bataille'], a: 0, e: 'Son regard naïf démythifie la guerre.' },
    ],
  },
  {
    id: 'fr-langue', short: 'Syntaxe & récit', icon: 'Ab', color: '#00CEC9',
    title: 'Langue : formation des mots, syntaxe, discours et focalisation',
    html: `
<h3>1. Formation des mots</h3>
${B('ex', '<b>in</b> | <b>contest</b>able | <b>ment</b> = <b>préfixe</b> + <b>radical</b> + <b>suffixe</b> (ici suffixe adverbial « -ment »).')}
<h3>2. Relier les propositions</h3>
<table class="tbl"><tr><th>Relation</th><th>Comment ?</th><th>Exemple</th></tr>
<tr><td><b>Juxtaposition</b></td><td>ponctuation (virgule, point-virgule)</td><td>Je le vis, je marchai vers lui.</td></tr>
<tr><td><b>Coordination</b></td><td>conjonction de coordination (mais, ou, et, donc, or, ni, car) ou adverbe (puis…)</td><td>Je pris le métro puis me rendis au travail.</td></tr>
<tr><td><b>Subordination</b></td><td>principale + subordonnée (quand, que, parce que, qui…)</td><td>Quand je pris le métro, je trouvai qu'il y avait du monde.</td></tr></table>
${B('def', '<b>Proposition subordonnée relative</b> : introduite par un <b>pronom relatif</b> (qui, que, quoi, dont, où, lequel…), elle complète un nom (l\'antécédent). Ex : « Le livre <u>que je lis</u> ».<br><b>Relative substantive</b> (sans antécédent) : elle a la fonction d\'un GN. Ex : « <u>Qui dort</u> dîne », « Je sais <u>ce que tu veux</u> ».')}
<h3>3. Rapporter les paroles</h3>
<ul><li><b>Discours direct</b> : guillemets, verbe de parole, temps du dialogue. « Je viendrai », dit-il.</li>
<li><b>Discours indirect</b> : subordonnée introduite par un verbe de parole. Il dit qu'il viendrait.</li>
<li><b>Discours indirect libre</b> : les pensées/paroles du personnage sont mêlées au récit, <b>sans guillemets ni verbe introducteur</b>. Viendrait-il ? Oui, il viendrait.</li></ul>
<h3>4. Les points de vue (focalisations)</h3>
<ul><li><b>Interne</b> : on voit par les yeux d'un personnage.</li>
<li><b>Externe</b> : le narrateur décrit de l'extérieur, comme une caméra, sans connaître les pensées.</li>
<li><b>Omnisciente</b> : le narrateur sait tout (pensées de tous, passé, futur).</li></ul>`,
    cards: [
      ['Préfixe / radical / suffixe de « incontestablement »', 'in- / contest / -able-ment'],
      ['Juxtaposition', 'Propositions reliées par une ponctuation'],
      ['Coordination', 'Propositions reliées par une conjonction de coordination (mais, ou, et, donc, or, ni, car)'],
      ['Subordination', 'Une proposition principale + une proposition subordonnée'],
      ['Pronoms relatifs', 'qui, que, quoi, dont, où, lequel…'],
      ['Discours indirect libre', 'Paroles ou pensées mêlées au récit, sans guillemets ni verbe introducteur'],
      ['Focalisation interne', 'On voit par les yeux d\'un personnage'],
      ['Focalisation omnisciente', 'Le narrateur sait tout de tous les personnages'],
    ],
    qcm: [
      { q: '« Je le vis, je marchai vers lui » : les propositions sont :', o: ['juxtaposées', 'coordonnées', 'subordonnées', 'relatives'], a: 0, e: 'Elles sont reliées par une simple virgule.' },
      { q: '« Il pleut, donc je reste » : « donc » marque :', o: ['une coordination', 'une subordination', 'une juxtaposition', 'une relative'], a: 0, e: 'Donc fait partie de « mais, ou, et, donc, or, ni, car ».' },
      { q: 'Dans « Le livre que je lis est long », « que je lis » est :', o: ['une subordonnée relative', 'une principale', 'une proposition coordonnée', 'un complément circonstanciel de temps'], a: 0, e: 'Introduite par le pronom relatif « que », elle complète l\'antécédent « livre ».' },
      { q: 'Dans « incontestablement », « in- » est :', o: ['un préfixe', 'un suffixe', 'le radical', 'une terminaison verbale'], a: 0, e: 'Préfixe privatif placé avant le radical.' },
      { q: 'Quel pronom n\'est PAS un pronom relatif ?', o: ['mais', 'dont', 'où', 'lequel'], a: 0, e: '« mais » est une conjonction de coordination.' },
      { q: '« Viendrait-elle ? Il n\'en savait rien. » (sans guillemets) est du :', o: ['discours indirect libre', 'discours direct', 'discours indirect', 'dialogue théâtral'], a: 0, e: 'La pensée du personnage est fondue dans le récit.' },
      { q: 'Un narrateur qui connaît les pensées de tous les personnages adopte une focalisation :', o: ['omnisciente', 'interne', 'externe', 'neutre seulement'], a: 0, e: 'Omniscient = qui sait tout.' },
      { q: '« Quand je pris le métro, je trouvai qu\'il y avait du monde » contient :', o: ['des subordonnées', 'uniquement des juxtapositions', 'aucun verbe conjugué', 'une seule proposition'], a: 0, e: '« Quand je pris le métro » et « qu\'il y avait du monde » sont subordonnées à « je trouvai ».' },
    ],
  },
  {
    id: 'fr-figures', short: 'Figures de style', icon: 'FS', color: '#E84393',
    title: 'Les figures de style',
    html: `
<h3>Les figures d'analogie (rapprocher)</h3>
<table class="tbl"><tr><th>Figure</th><th>Définition</th><th>Exemple</th></tr>
<tr><td><b>Comparaison</b></td><td>rapproche 2 éléments avec un <b>outil</b> (comme, tel, pareil à…)</td><td>Paris chaude <u>comme</u> une étuve</td></tr>
<tr><td><b>Métaphore</b></td><td>comparaison <b>sans outil</b></td><td>le filet de sa tendresse</td></tr>
<tr><td><b>Personnification</b></td><td>donner des traits humains à une chose/un animal</td><td>la ville sue ; les égouts soufflaient</td></tr>
<tr><td><b>Allégorie</b></td><td>représenter une idée abstraite par une image concrète</td><td>la Mort avec sa faux</td></tr></table>
<h3>Les figures d'insistance</h3>
<table class="tbl"><tr><th>Figure</th><th>Définition</th><th>Exemple</th></tr>
<tr><td><b>Anaphore</b></td><td>répétition d'un mot <b>en début</b> de phrases/vers</td><td>Comment n'y ai-je pas songé ? Comment…</td></tr>
<tr><td><b>Gradation</b></td><td>termes d'intensité <b>croissante</b></td><td>il la séduisait, la captivait, la conquérait</td></tr>
<tr><td><b>Énumération</b></td><td>liste d'éléments</td><td>soins, attentes, galanteries, soupirs, cadeaux</td></tr>
<tr><td><b>Hyperbole</b></td><td><b>exagération</b></td><td>je meurs de faim</td></tr>
<tr><td><b>Parallélisme</b></td><td>même construction répétée</td><td>une voix jeune, une voix heureuse</td></tr></table>
<h3>Les figures d'opposition et d'atténuation</h3>
<table class="tbl"><tr><th>Figure</th><th>Définition</th><th>Exemple</th></tr>
<tr><td><b>Antithèse</b></td><td>oppose 2 idées dans une phrase</td><td>fermeté / chair d'homme</td></tr>
<tr><td><b>Oxymore</b></td><td>2 mots contraires <b>collés</b></td><td>cette obscure clarté</td></tr>
<tr><td><b>Litote</b></td><td>dire moins pour suggérer plus</td><td>Va, je ne te hais point</td></tr>
<tr><td><b>Euphémisme</b></td><td>adoucir une réalité dure</td><td>il nous a quittés (= il est mort)</td></tr>
<tr><td><b>Périphrase</b></td><td>remplacer un mot par une expression</td><td>la Ville Lumière (Paris) ; « âme légère de poupée »</td></tr>
<tr><td><b>Ironie</b></td><td>dire le contraire de ce qu'on pense</td><td>Bravo, quelle réussite ! (après un échec)</td></tr></table>
${B('warn', '<b>Méthode</b> : on ne se contente jamais de nommer une figure. Toujours : <b>citation + figure + effet</b> (« la comparaison “chaude comme une étuve” souligne l\'atmosphère étouffante de Paris »).')}`,
    cards: [
      ['Comparaison', 'Rapprochement avec un outil (comme, tel, pareil à)'],
      ['Métaphore', 'Rapprochement sans outil de comparaison'],
      ['Personnification', 'Prêter des caractéristiques humaines à une chose ou un animal'],
      ['Anaphore', 'Répétition d\'un mot en début de phrase ou de vers'],
      ['Gradation', 'Suite de termes d\'intensité croissante'],
      ['Hyperbole', 'Exagération'],
      ['Antithèse vs oxymore', 'Antithèse : idées opposées dans la phrase. Oxymore : 2 mots contraires collés (« obscure clarté »)'],
      ['Litote', 'Dire moins pour suggérer plus (« Je ne te hais point »)'],
      ['Euphémisme', 'Atténuer une réalité pénible (« il s\'est éteint »)'],
      ['Périphrase', 'Remplacer un mot par une expression (« le roi des animaux »)'],
    ],
    qcm: [
      { q: '« Ses yeux brillaient comme des étoiles » :', o: ['comparaison', 'métaphore', 'anaphore', 'litote'], a: 0, e: 'Présence de l\'outil « comme ».' },
      { q: '« Cette femme est une rose » :', o: ['métaphore', 'comparaison', 'gradation', 'euphémisme'], a: 0, e: 'Rapprochement sans outil de comparaison.' },
      { q: '« Le vent hurlait dans la nuit » :', o: ['personnification', 'oxymore', 'litote', 'parallélisme'], a: 0, e: 'Hurler est une action humaine (ou animale) prêtée au vent.' },
      { q: '« Va, cours, vole, et nous venge ! » :', o: ['gradation', 'antithèse', 'litote', 'périphrase'], a: 0, e: 'Les verbes vont en s\'intensifiant (Corneille).' },
      { q: '« Cette obscure clarté » :', o: ['oxymore', 'antithèse', 'comparaison', 'hyperbole'], a: 0, e: 'Deux termes contraires directement accolés.' },
      { q: '« Va, je ne te hais point » (= je t\'aime) :', o: ['litote', 'hyperbole', 'métaphore', 'anaphore'], a: 0, e: 'On dit moins pour faire entendre plus.' },
      { q: '« Il nous a quittés » pour dire « il est mort » :', o: ['euphémisme', 'hyperbole', 'oxymore', 'gradation'], a: 0, e: 'On atténue une réalité pénible.' },
      { q: '« Je meurs de soif » :', o: ['hyperbole', 'litote', 'euphémisme', 'antithèse'], a: 0, e: 'Exagération.' },
      { q: '« Rome, l\'unique objet de mon ressentiment ! Rome… Rome… » : la répétition en tête est :', o: ['une anaphore', 'une litote', 'un oxymore', 'une périphrase'], a: 0, e: 'Répétition d\'un même mot en début de phrase.' },
      { q: '« La Ville Lumière » pour Paris :', o: ['périphrase', 'métaphore filée', 'oxymore', 'litote'], a: 0, e: 'Une expression remplace le nom.' },
      { q: '« Une voix jeune, une voix heureuse » :', o: ['parallélisme', 'oxymore', 'litote', 'euphémisme'], a: 0, e: 'Même construction répétée (nom + adjectif).' },
    ],
  },
];

// ================= HISTOIRE-GÉO =================
const HG_CH = [
  {
    id: 'hg-period', short: 'Périodisation', icon: 'Pé', color: '#B7791F',
    title: 'Histoire : la périodisation (pourquoi découper le temps ?)',
    html: `
<p>Depuis longtemps on mesure le temps (calendriers, horloges, montres). La <b>périodisation</b> se met en place au <b>XIXe siècle</b>, par besoin pratique (travail, fêtes religieuses…).</p>
<p><b>Problématique</b> : pourquoi le découpage du temps utilisé en France ne va-t-il pas de soi ?</p>
<h3>1. Les 4 grandes périodes (découpage français)</h3>
<table class="tbl"><tr><th>Période</th><th>Début</th><th>Fin</th></tr>
<tr><td><b>Antiquité</b></td><td>invention de l'écriture (≈ 3500 av. J.-C.)</td><td>chute de l'Empire romain d'Occident (<b>476</b>)</td></tr>
<tr><td><b>Moyen Âge</b></td><td>476</td><td>Christophe Colomb en Amérique (<b>12 octobre 1492</b>)</td></tr>
<tr><td><b>Époque moderne</b></td><td>1492</td><td>Révolution française (<b>14 juillet 1789</b>)</td></tr>
<tr><td><b>Époque contemporaine</b></td><td>1789</td><td>aujourd'hui</td></tr></table>
<h3>2. D'autres ruptures possibles</h3>
<ul><li>Antiquité / Moyen Âge : 337 (Constantin chrétien), <b>392</b> (Théodose fait du christianisme la religion officielle), <b>395</b> (partage de l'empire).</li>
<li>Moyen Âge / moderne : <b>1453</b> (prise de Constantinople) ou 1492.</li>
<li>Moderne / contemporaine : 1792 (République), 1815…</li></ul>
<h3>3. D'autres civilisations, d'autres découpages</h3>
<p>Chine : période ancienne (premiers caractères chinois), période <b>impériale</b> à partir de <b>221 av. J.-C.</b> (<b>Qin Shi Huang</b>, 1er empereur), période contemporaine avec la <b>République</b> proclamée en <b>1911</b> (<b>Sun Yat-sen</b>).</p>
<h3>4. Siècles, dynasties, époques</h3>
${B('def', '<b>Calendrier grégorien</b> (1582) : calendrier solaire utilisé en Occident. Un siècle commence l\'année 1 : le XVIIIe siècle = <b>1701-1800</b>.')}
<ul><li>Les historiens adaptent : le « <b>siècle des Lumières</b> » va de <b>1715</b> (mort de Louis XIV) à <b>1789</b>.</li>
<li><b>Dynasties</b> : Tudor (1485-1603), Stuart (à partir de 1603).</li>
<li><b>Époques</b> : entre-deux-guerres (1918-1939), Trente Glorieuses (1945-1975).</li>
<li>Pour les historiens, le XXe siècle commence vraiment en <b>1914</b> (début de la Grande Guerre) : on découpe selon des <b>ruptures politiques ou militaires</b>.</li>
<li>La « <b>Belle Époque</b> » (1900-1914) : expression née <b>après</b> la Première Guerre mondiale ; les Français ont pris conscience après coup d’avoir vécu une période favorable.</li></ul>
<p>Quel que soit le découpage, l’outil essentiel est la <b>frise chronologique</b>.</p>
${B('warn', 'Les noms des périodes sont des <b>constructions des historiens</b>, faites après coup : la périodisation n\'est pas naturelle.')}`,
    cards: [
      ['Les 4 périodes de l\'histoire', 'Antiquité, Moyen Âge, époque moderne, époque contemporaine'],
      ['Début de l\'Antiquité', 'Invention de l\'écriture, vers 3500 av. J.-C.'],
      ['476', 'Chute de l\'Empire romain d\'Occident : fin de l\'Antiquité'],
      ['1492', 'Christophe Colomb en Amérique : début de l\'époque moderne'],
      ['1789', 'Révolution française : début de l\'époque contemporaine'],
      ['XVIIIe siècle', '1701-1800'],
      ['Siècle des Lumières', '1715 (mort de Louis XIV) – 1789'],
      ['221 av. J.-C. en Chine', 'Qin Shi Huang, premier empereur'],
      ['1911 en Chine', 'Proclamation de la République par Sun Yat-sen'],
    ],
    qcm: [
      { q: 'Le Moyen Âge commence en :', o: ['476', '1492', '1789', '3500 av. J.-C.'], a: 0, e: 'Chute de l\'Empire romain d\'Occident.' },
      { q: 'L\'époque moderne commence en :', o: ['1492', '476', '1789', '1453 uniquement'], a: 0, e: 'Arrivée de Christophe Colomb en Amérique (12 octobre 1492). On propose parfois 1453.' },
      { q: 'L\'Antiquité commence avec :', o: ['l\'invention de l\'écriture', 'la naissance de Rome', 'la fin de la préhistoire glaciaire', 'la mort d\'Auguste'], a: 0, e: 'Vers 3500 av. J.-C.' },
      { q: 'Le XVIIIe siècle correspond aux années :', o: ['1701-1800', '1800-1899', '1700-1799', '1801-1900'], a: 0, e: 'Un siècle commence l\'année 1.' },
      { q: 'Pour les historiens, le siècle des Lumières va de :', o: ['1715 à 1789', '1701 à 1800', '1789 à 1815', '1492 à 1789'], a: 0, e: 'De la mort de Louis XIV à la Révolution.' },
      { q: 'Qui proclame la République en Chine en 1911 ?', o: ['Sun Yat-sen', 'Qin Shi Huang', 'Tchang Kaï-chek', 'Mao Zedong'], a: 0, e: 'Sun Yat-sen, premier président.' },
      { q: 'Le calendrier grégorien est :', o: ['un calendrier solaire de 1582', 'un calendrier lunaire chinois', 'le calendrier de la Rome antique', 'un calendrier musulman'], a: 0, e: 'Instauré en 1582, toujours utilisé en Occident.' },
      { q: 'Pourquoi la périodisation « ne va pas de soi » ?', o: ['C\'est une construction des historiens, variable selon les pays', 'Les dates sont inconnues', 'Elle est fixée par la loi', 'Elle est la même partout'], a: 0, e: 'Elle varie selon les civilisations et les choix des historiens.' },
    ],
  },
  {
    id: 'hg-athenes', short: 'Athènes', icon: 'Α', color: '#2D98DA',
    title: 'Histoire : l\'empreinte athénienne (démocratie et impérialisme)',
    html: `
<p><b>Thème 1, chapitre 1 : la Méditerranée antique, les empreintes grecques et romaines.</b></p>
<p><b>Problématique</b> : comment se fait-il que la démocratie athénienne et l’Empire romain, apparus dans l’Antiquité, soient encore des modèles politiques et culturels influents de nos jours ?</p>
${B('def', '<b>Cité</b> : une ville et son territoire, avec une autorité politique. <b>Démocratie</b> : <i>dêmos</i> (peuple) + <i>kratos</i> (pouvoir).')}
<h3>1. La naissance de la démocratie</h3>
<ul><li>Vers 700 av. J.-C. : Athènes est une <b>oligarchie</b> (pouvoir d'une minorité d'aristocrates).</li>
<li><b>508-507 av. J.-C.</b> : réformes de <b>Clisthène</b> → <b>isonomie</b> (égalité des citoyens devant la loi), création de la <b>Boulè</b>.</li></ul>
<table class="tbl"><tr><th>Institution</th><th>Rôle</th></tr>
<tr><td><b>Ecclésia</b></td><td>assemblée des citoyens : vote les lois, la guerre, le budget, l'ostracisme</td></tr>
<tr><td><b>Boulè</b></td><td>conseil de <b>500</b> citoyens tirés au sort : prépare les lois</td></tr>
<tr><td><b>Magistrats</b></td><td>exécutent : <b>stratèges</b> (élus, armée), archontes</td></tr>
<tr><td><b>Héliée</b></td><td>tribunal populaire (juge les infractions)</td></tr>
<tr><td><b>Ostracisme</b></td><td>vote permettant de <b>bannir</b> un citoyen jugé dangereux pour la démocratie</td></tr></table>
${B('warn', 'Seuls les <b>citoyens</b> votent : hommes, libres, nés de parents athéniens, de plus de <b>18 ans</b>. Femmes, esclaves et métèques (étrangers) sont exclus.')}
<h3>2. Face aux Perses, Athènes devient puissante</h3>
<ul><li><b>490</b> : victoire de <b>Marathon</b> ; <b>480</b> : victoire navale de <b>Salamine</b>.</li>
<li><b>478</b> : <b>ligue de Délos</b>, alliance militaire de cités contre les Perses ; les alliés versent un tribut (<b>phoros</b>) → Athènes domine : c'est l'<b>impérialisme</b>.</li></ul>
<h3>3. Le Ve siècle : Périclès</h3>
<p><b>Périclès</b>, élu <b>stratège 15 fois</b> de suite à partir de 461. Il crée le <b>misthos</b> (indemnité pour siéger) afin que les pauvres participent. Il utilise le <b>trésor de la ligue</b> (transféré de Délos à Athènes en 454) pour construire le <b>Parthénon</b> sur l'Acropole : action ambiguë, contestée par les alliés (source : Plutarque, <i>Vie de Périclès</i>).</p>
<h3>4. Les faiblesses</h3>
<ul><li><b>431-404</b> : guerre du <b>Péloponnèse</b> contre <b>Sparte</b> ; Athènes vaincue en 404 → oligarchie des Trente, démocratie rétablie en 403.</li>
<li><b>Philippe II de Macédoine</b> bat les Grecs à <b>Chéronée (338)</b>. En <b>322</b>, la démocratie athénienne est abolie.</li>
<li><b>146 av. J.-C.</b> : la Grèce devient une province romaine.</li></ul>`,
    cards: [
      ['Clisthène (508-507 av. J.-C.)', 'Réformes fondatrices de la démocratie : isonomie, Boulè'],
      ['Isonomie', 'Égalité des citoyens devant la loi'],
      ['Ecclésia', 'Assemblée des citoyens qui vote les lois'],
      ['Boulè', 'Conseil de 500 citoyens tirés au sort qui prépare les lois'],
      ['Héliée', 'Tribunal populaire'],
      ['Misthos', 'Indemnité versée aux citoyens pour participer à la vie politique'],
      ['Ligue de Délos (478)', 'Alliance contre les Perses dominée par Athènes ; tribut = phoros'],
      ['Marathon / Salamine', '490 / 480 av. J.-C. : victoires contre les Perses'],
      ['Guerre du Péloponnèse', '431-404 av. J.-C., Athènes contre Sparte'],
      ['Qui est exclu de la citoyenneté ?', 'Femmes, esclaves, métèques (étrangers)'],
    ],
    qcm: [
      { q: 'Les réformes de Clisthène datent de :', o: ['508-507 av. J.-C.', '27 av. J.-C.', '212 apr. J.-C.', '1095'], a: 0, e: 'Naissance de la démocratie athénienne.' },
      { q: 'La Boulè est composée de :', o: ['500 citoyens tirés au sort', 'tous les citoyens', '10 stratèges élus', 'juges professionnels'], a: 0, e: 'Elle prépare les lois votées par l\'Ecclésia.' },
      { q: 'Quelle institution vote les lois ?', o: ['L\'Ecclésia', 'L\'Héliée', 'La Boulè', 'Le Sénat'], a: 0, e: 'L\'assemblée des citoyens.' },
      { q: 'Qui pouvait voter à Athènes ?', o: ['Les hommes libres nés de parents athéniens', 'Tous les habitants', 'Les femmes et les hommes', 'Les métèques'], a: 0, e: 'Femmes, esclaves et métèques sont exclus.' },
      { q: 'La ligue de Délos est fondée en :', o: ['478 av. J.-C.', '490 av. J.-C.', '338 av. J.-C.', '146 av. J.-C.'], a: 0, e: 'Alliance contre les Perses, dominée par Athènes.' },
      { q: 'Le misthos sert à :', o: ['permettre aux citoyens pauvres de participer', 'payer les esclaves', 'financer la guerre contre Sparte', 'élire les stratèges'], a: 0, e: 'Indemnité créée sous Périclès.' },
      { q: 'Périclès finance le Parthénon avec :', o: ['le trésor de la ligue de Délos', 'des impôts sur les esclaves', 'l\'or perse', 'les dons de Sparte'], a: 0, e: 'Un usage contesté par les alliés : c\'est l\'impérialisme athénien.' },
      { q: 'La guerre du Péloponnèse oppose Athènes à :', o: ['Sparte', 'la Perse', 'Rome', 'la Macédoine'], a: 0, e: '431-404 av. J.-C. ; Athènes est vaincue.' },
      { q: 'La bataille de Chéronée (338) voit la victoire de :', o: ['Philippe II de Macédoine', 'Périclès', 'Clisthène', 'Auguste'], a: 0, e: 'Les cités grecques perdent leur indépendance ; démocratie abolie en 322.' },
      { q: 'La victoire navale de Salamine a lieu en :', o: ['480 av. J.-C.', '490 av. J.-C.', '404 av. J.-C.', '31 av. J.-C.'], a: 0, e: 'Marathon 490 (terre), Salamine 480 (mer).' },
    ],
  },
  {
    id: 'hg-rome', short: 'Rome', icon: 'R', color: '#C0392B',
    title: 'Histoire : l\'empreinte romaine (de la République à l\'Empire)',
    html: `
<h3>1. Au Ier siècle av. J.-C., de la République à l’Empire</h3>
<ul><li>La <b>République</b> (<i>res publica</i>, « chose publique ») est gouvernée par le <b>Sénat</b> au nom du peuple. Dès le <b>IIe siècle av. J.-C.</b>, elle traverse de graves crises.</li>
<li>Les <b>conquêtes</b> fragilisent un régime prévu pour une simple cité : gouverner un territoire immense devient difficile.</li>
<li>En <b>70 av. J.-C.</b> (date du cours), la citoyenneté est donnée à tous les hommes libres d’Italie : de <b>400 000 à 1 million</b> de citoyens.</li>
<li>Les conquêtes enrichissent les <b>généraux</b>, qui se disputent le pouvoir : rivalité entre <b>Marc Antoine</b> et <b>Octave</b>.</li></ul>
<h3>2. Auguste et le Principat</h3>
<ul><li><b>31 av. J.-C.</b> : Octave bat Marc-Antoine à <b>Actium</b>.</li>
<li><b>16 janvier 27 av. J.-C.</b> : le Sénat lui donne le titre d'<b>Auguste</b> → naissance de l'<b>Empire</b> (le <b>Principat</b>).</li>
<li>Il garde les institutions républicaines (Sénat, <b>SPQR</b> = <i>Senatus PopulusQue Romanus</i>) mais concentre les pouvoirs et prépare sa succession (Tibère).</li>
<li>Ses titres : <b>Princeps</b> (« le premier » des citoyens) et <b>Augustus</b> (titre divin). Il se présente comme le <b>restaurateur de la paix et de la République</b> : il laisse croire que la République n’a pas disparu.</li></ul>
${B('ex', '<b>Statue d\'Auguste de Prima Porta</b> : général victorieux (<i>imperator</i>), geste de l\'<b>adlocutio</b> (prise de parole), cuirasse rappelant la victoire sur les Parthes, Cupidon = descendance de Vénus via Jules César → propagande.')}
<h3>3. Un immense empire organisé</h3>
<ul><li>En Italie, tous les hommes libres sont citoyens romains. Le reste est divisé en <b>provinces</b> : <b>sénatoriales</b> (pacifiées, ex : Gaule narbonnaise) et <b>impériales</b> (avec armée, ex : Bretagne).</li>
<li>Le <b>limes</b> = frontière fortifiée (ex : <b>mur d'Hadrien</b>). Armée : <b>légionnaires</b> romains + soldats locaux (<b>auxiliaires</b>), qui obtiennent la citoyenneté après leur service.</li>
<li>La <b>cité</b> est le centre de la vie politique et culturelle. 3 sortes : de <b>droit romain</b> (tous les hommes libres sont citoyens), de <b>droit latin</b> (seuls les anciens magistrats deviennent citoyens), <b>pérégrines</b> (habitants libres = sujets de l’empereur, pas citoyens).</li>
<li><b>Édit de Caracalla (212)</b> : citoyenneté à <b>tous les hommes libres</b> de l'Empire → fin des différences entre cités, la romanisation se renforce.</li></ul>
<h3>4. La romanisation, un brassage culturel et religieux</h3>
<ul><li>Villes sur le modèle romain : plan en <b>damier</b>, forum, théâtre, amphithéâtre, aqueduc. Ex : <b>Nîmes</b> (colonie en 27 av. J.-C. : Maison carrée, arènes, pont du Gard).</li>
<li>« <b>Du pain et des jeux</b> » (<i>panem et circenses</i>) offerts par l'empereur.</li>
<li><b>Culte impérial</b> (hommage à l’empereur et à sa famille), auquel tous doivent participer ; les <b>cultes locaux</b> sont conservés, surtout dans les campagnes (sanctuaires des dieux locaux) : c’est un <b>brassage religieux</b>.</li></ul>
<h3>5. Un empire qui se christianise : Constantin</h3>
<p>Étude de document du cours : montrer que <b>Constantin</b> s’assure le <b>contrôle de l’Empire</b> et <b>consolide la place de l’Église</b>.</p>
<table class="tbl"><tr><th>Date</th><th>Événement</th></tr>
<tr><td>312</td><td>Constantin vainc au pont Milvius</td></tr>
<tr><td>313</td><td><b>Édit de Milan</b> : liberté de culte pour les chrétiens</td></tr>
<tr><td>325</td><td>Concile de <b>Nicée</b></td></tr>
<tr><td>330</td><td><b>Constantinople</b>, nouvelle capitale</td></tr>
<tr><td>392</td><td>Théodose : christianisme <b>religion officielle</b></td></tr>
<tr><td>395</td><td>Partage de l'Empire (Occident / Orient)</td></tr>
<tr><td>476</td><td>Fin de l'Empire romain d'Occident</td></tr></table>`,
    cards: [
      ['Actium (31 av. J.-C.)', 'Octave bat Marc-Antoine'],
      ['16 janvier 27 av. J.-C.', 'Octave reçoit le titre d\'Auguste : début de l\'Empire'],
      ['SPQR', 'Senatus PopulusQue Romanus : le Sénat et le peuple romain'],
      ['Limes', 'Frontière fortifiée de l\'Empire (ex : mur d\'Hadrien)'],
      ['Édit de Caracalla (212)', 'Citoyenneté romaine pour tous les hommes libres de l\'Empire'],
      ['Panem et circenses', 'Du pain et des jeux offerts au peuple'],
      ['Édit de Milan (313)', 'Constantin autorise le christianisme'],
      ['392', 'Théodose fait du christianisme la religion officielle'],
      ['Provinces sénatoriales / impériales', 'Pacifiées / avec armée, contrôlées par l\'empereur'],
    ],
    qcm: [
      { q: 'Octave devient Auguste en :', o: ['27 av. J.-C.', '31 av. J.-C.', '212', '476'], a: 0, e: 'Le 16 janvier 27 av. J.-C., titre accordé par le Sénat.' },
      { q: 'La bataille d\'Actium oppose Octave à :', o: ['Marc-Antoine', 'Jules César', 'Hannibal', 'Constantin'], a: 0, e: '31 av. J.-C.' },
      { q: 'L\'édit de Caracalla (212) :', o: ['donne la citoyenneté à tous les hommes libres', 'interdit le christianisme', 'crée le limes', 'partage l\'Empire'], a: 0, e: 'Il renforce la romanisation.' },
      { q: 'Le mur d\'Hadrien est un exemple de :', o: ['limes', 'forum', 'aqueduc', 'culte impérial'], a: 0, e: 'Frontière fortifiée en Bretagne.' },
      { q: 'Une province « impériale » est :', o: ['une province avec une armée, contrôlée par l\'empereur', 'une province pacifiée gérée par le Sénat', 'une cité grecque', 'l\'Italie'], a: 0, e: 'Les provinces pacifiées sont sénatoriales.' },
      { q: 'L\'édit de Milan date de :', o: ['313', '392', '325', '476'], a: 0, e: 'Constantin accorde la liberté de culte.' },
      { q: 'Le christianisme devient religion officielle en :', o: ['392 avec Théodose', '313 avec Constantin', '27 av. J.-C.', '476'], a: 0, e: 'Théodose, 392.' },
      { q: 'Dans la statue de Prima Porta, le geste du bras levé est :', o: ['l\'adlocutio (prise de parole)', 'un salut militaire moderne', 'un geste de prière', 'un signe de défaite'], a: 0, e: 'Auguste s\'adresse aux soldats ou au peuple.' },
      { q: 'Nîmes illustre :', o: ['la romanisation (Maison carrée, arènes)', 'la démocratie athénienne', 'la Reconquista', 'les croisades'], a: 0, e: 'Colonie romaine dès 27 av. J.-C.' },
      { q: 'Constantinople devient capitale en :', o: ['330', '1204', '1453', '476'], a: 0, e: 'Fondée par Constantin.' },
    ],
  },
  {
    id: 'hg-medit', short: 'Méditerranée médiévale', icon: 'Mé', color: '#8E44AD',
    title: 'Histoire : la Méditerranée médiévale, carrefour de trois civilisations',
    html: `
<p><b>Thème 1, chapitre 2 : la Méditerranée médiévale, espace d’échanges et de conflits à la croisée de trois civilisations.</b></p>
<p>Dans l’Antiquité, la Méditerranée était unie dans l’Empire romain (un régime, une langue, le latin, puis une religion, le christianisme). Au Moyen Âge, elle est partagée entre <b>trois civilisations</b>. Aux <b>XIIe-XIIIe siècles</b> (Moyen Âge central), l’Occident chrétien et le monde musulman sont <b>en expansion</b>, l’Empire byzantin est <b>affaibli</b>.</p>
<p><b>Problématique</b> : pourquoi les trois civilisations présentes sur les rives de la Méditerranée aux XIIe et XIIIe siècles entretiennent-elles des relations aussi paradoxales ?</p>
<table class="tbl"><tr><th>Civilisation</th><th>Religion</th><th>Centre</th></tr>
<tr><td>Occident chrétien</td><td>catholique (pape)</td><td>Rome</td></tr>
<tr><td>Empire byzantin</td><td>chrétien orthodoxe</td><td>Constantinople</td></tr>
<tr><td>Monde musulman</td><td>islam</td><td>Bagdad, Le Caire, Cordoue…</td></tr></table>
<p>Elles <b>échangent</b> (commerce, savoirs) mais se <b>font la guerre</b> (motifs religieux et territoriaux).</p>
<h3>1. Les croisades</h3>
${B('def', '<b>Croisade</b> : expédition militaire et religieuse des chrétiens contre les ennemis de leur foi, pour libérer Jérusalem. Les croisés portent une croix ; ils reçoivent l\'<b>indulgence plénière</b> (pardon des péchés).')}
<table class="tbl"><tr><th>Date</th><th>Événement</th></tr>
<tr><td>27 nov. <b>1095</b></td><td>Appel de <b>Clermont</b> par le pape <b>Urbain II</b></td></tr>
<tr><td>15 juillet <b>1099</b></td><td>Prise de <b>Jérusalem</b> et massacre ; création des <b>États latins d'Orient</b></td></tr>
<tr><td>1144</td><td>Chute d'Édesse</td></tr>
<tr><td>1146</td><td><b>Bernard de Clairvaux</b> prêche la 2e croisade à <b>Vézelay</b></td></tr>
<tr><td><b>1187</b></td><td><b>Saladin</b> reprend Jérusalem (Hattin)</td></tr>
<tr><td><b>1204</b></td><td>4e croisade : <b>sac de Constantinople</b> par les croisés</td></tr>
<tr><td><b>1291</b></td><td>Chute d'Acre, après l’échec de la 8e croisade : fin des États latins</td></tr></table>
<p>Aux XIIe-XIIIe siècles, <b>six autres croisades</b> sont lancées pour défendre les États latins. Le sac de Constantinople (1204) marque la <b>rupture définitive</b> entre chrétiens d’Orient et d’Occident.</p>
<p>Ordres religieux et militaires : <b>Templiers</b>, Hospitaliers.</p>
<h3>2. La Reconquista (péninsule Ibérique)</h3>
<p>Reconquête progressive de la péninsule par les <b>royaumes chrétiens</b>, soutenue par le pape : <b>1085</b> prise de Tolède, <b>1212</b> victoire de Las Navas de Tolosa, <b>1492</b> prise de <b>Grenade</b> (fin de la Reconquista). Après 1212, seul le <b>royaume de Grenade</b> reste musulman.</p>
<p>Dans certains royaumes chrétiens, les musulmans gardent des droits (ex : <b>charte des Maures</b>, Portugal, 1208).</p>
<h3>3. Des échanges commerciaux intenses</h3>
<ul><li>À partir du <b>XIe siècle</b>, le commerce méditerranéen est dominé par les villes italiennes : <b>Venise</b>, <b>Gênes</b>, <b>Pise</b>, qui signent des accords avec les Byzantins et les musulmans.</li>
<li>Elles créent des <b>comptoirs</b> dans les grands ports : Constantinople, Alexandrie, Tunis, Acre, Antioche.</li>
<li>On importe des <b>produits de luxe</b> : épices, soie, pierres précieuses. Les navires voyagent en <b>convois</b> (pirates) ; les marchands créent des <b>compagnies commerciales</b>.</li>
<li>Les marchandises sont revendues dans les <b>foires de Champagne</b> et les villes du Rhin (Strasbourg) : la Méditerranée est un <b>carrefour</b> entre Europe, Asie et Afrique.</li>
<li>Étude de document : <b>Venise</b>, grande puissance maritime, obtient des <b>privilèges commerciaux</b> (méthode : citer le texte entre guillemets avec les lignes, puis expliquer avec le cours).</li></ul>
<h3>4. Une circulation des idées</h3>
<ul><li>Les musulmans conservent et <b>traduisent du grec vers l’arabe</b> les œuvres antiques : <b>Aristote</b>, <b>Euclide</b>, <b>Pythagore</b>.</li>
<li>Savants musulmans : mathématiques, médecine, astronomie, géographie ; les bibliothèques s’enrichissent.</li>
<li>À partir du <b>XIIe siècle</b>, les chrétiens découvrent ces savoirs. Centres de <b>traduction</b> (grec/arabe → latin) : <b>Tolède</b>, <b>Palerme</b>. Les ouvrages sont étudiés dans les <b>universités</b>. En <b>1142</b>, première traduction latine du <b>Coran</b> (Pierre le Vénérable).</li></ul>
<h3>5. Des espaces de côtoiement religieux</h3>
<ul><li>Dans le monde musulman et les territoires reconquis (Espagne, Sicile, États latins), <b>chrétiens, musulmans et juifs cohabitent</b>.</li>
<li><b>Sicile normande</b> : chrétiens, musulmans et juifs cohabitent (mais quartiers séparés, mariages mixtes interdits). Malgré tout, ils coopèrent (commerce, artisanat, métiers).</li>
<li>La <b>chapelle palatine</b> de Palerme = <b>syncrétisme</b> : plan en croix (chrétien), mosaïques dorées (byzantines), décors géométriques en marbre (musulmans).</li></ul>`,
    cards: [
      ['Appel de Clermont', '27 novembre 1095, pape Urbain II : lancement de la 1re croisade'],
      ['Prise de Jérusalem', '15 juillet 1099'],
      ['Saladin reprend Jérusalem', '1187'],
      ['1204', 'Sac de Constantinople par les croisés (4e croisade)'],
      ['1291', 'Fin des États latins d\'Orient (chute d\'Acre)'],
      ['Reconquista : 3 dates', '1085 Tolède, 1212 Las Navas de Tolosa, 1492 Grenade'],
      ['Indulgence plénière', 'Pardon de tous les péchés promis aux croisés'],
      ['Syncrétisme', 'Mélange d\'éléments de cultures différentes (chapelle palatine)'],
      ['Centres de traduction', 'Tolède et Palerme'],
    ],
    qcm: [
      { q: 'Qui lance la 1re croisade à Clermont en 1095 ?', o: ['Le pape Urbain II', 'Bernard de Clairvaux', 'Saladin', 'Constantin'], a: 0, e: '27 novembre 1095.' },
      { q: 'Jérusalem est prise par les croisés en :', o: ['1099', '1095', '1187', '1291'], a: 0, e: '15 juillet 1099.' },
      { q: 'En 1187, Jérusalem est reprise par :', o: ['Saladin', 'Urbain II', 'les Byzantins', 'les Normands'], a: 0, e: 'Après la bataille de Hattin.' },
      { q: 'En 1204, les croisés pillent :', o: ['Constantinople', 'Jérusalem', 'Grenade', 'Rome'], a: 0, e: 'La 4e croisade se retourne contre l\'Empire byzantin chrétien.' },
      { q: 'La Reconquista s\'achève en 1492 avec la prise de :', o: ['Grenade', 'Tolède', 'Cordoue', 'Acre'], a: 0, e: 'Dernier royaume musulman d\'Espagne.' },
      { q: 'Qui prêche la 2e croisade à Vézelay en 1146 ?', o: ['Bernard de Clairvaux', 'Urbain II', 'Pierre le Vénérable', 'Théodose'], a: 0, e: 'À la demande du pape Eugène III.' },
      { q: 'La chapelle palatine de Palerme est un exemple de :', o: ['syncrétisme', 'croisade', 'Reconquista', 'schisme'], a: 0, e: 'Elle mêle arts latin, byzantin et musulman.' },
      { q: 'L\'Empire byzantin est de religion :', o: ['chrétienne orthodoxe', 'catholique', 'musulmane', 'juive'], a: 0, e: 'Capitale : Constantinople.' },
      { q: 'Les États latins d\'Orient disparaissent en :', o: ['1291', '1099', '1453', '1204'], a: 0, e: 'Chute d\'Acre.' },
      { q: 'Tolède et Palerme sont célèbres pour :', o: ['leurs centres de traduction', 'leurs batailles navales', 'être des capitales byzantines', 'les Jeux olympiques'], a: 0, e: 'Textes grecs et arabes traduits en latin.' },
    ],
  },
  {
    id: 'hg-risques', short: 'Risques', icon: 'Ri', color: '#E67E22',
    title: 'Géographie : les sociétés face aux risques',
    html: `
<p><b>Thème 1 : sociétés et environnements, des équilibres fragiles. Chapitre 1.</b> Toutes les sociétés sont exposées aux risques, mais à des degrés différents : conséquences et réponses sont <b>inégales</b>.</p>
<p><b>Problématique</b> : les sociétés humaines peuvent-elles s'adapter à des risques toujours plus nombreux et toujours plus violents ?</p>
<h3>1. Le vocabulaire</h3>
${B('def', '<b>Risque</b> (définition du cours) : danger pouvant menacer les populations et les aménagements.<br><b>Aléa</b> : phénomène dangereux qui peut se produire.<br><b>Enjeux</b> : vies et aménagements menacés.<br><b>Risque</b> = aléa × vulnérabilité (aléa + enjeux).<br><b>Catastrophe</b> : risque qui se réalise.<br><b>Vulnérabilité</b> : fragilité d\'une société face à un aléa.')}
<h3>2. De nombreux risques</h3>
<ul><li><b>Naturels</b> : séismes et volcans (limites des plaques tectoniques, <b>ceinture de feu du Pacifique</b> ; <b>points chauds</b> à l’intérieur des plaques, ex : Hawaï ; ex : séisme au Maroc 2023). Volcans <b>explosifs</b>, les plus dangereux (mont Saint Helens, États-Unis) ; volcans <b>effusifs</b>, coulées de lave, moins dangereux (Piton de la Fournaise, La Réunion) ; <b>climatiques</b> : tempêtes, tornades (Grandes Plaines des États-Unis), <b>cyclones</b> (eaux &gt; 26 °C), inondations.</li>
<li><b>Sanitaires</b> : épidémies localisées, surtout en zone tropicale (ex : <b>paludisme</b>, transmis par les moustiques) et <b>pandémies</b> (mondiales : VIH/Sida, Covid-19), favorisées par la <b>mondialisation</b>.</li>
<li><b>Technologiques / industriels</b>, en augmentation (production, stockage et transport de matières dangereuses) : explosions (port de <b>Beyrouth, 2020</b>), fuites (pollution de l’air, de l’eau, des sols), plateformes offshore (marée noire de <b>Deepwater Horizon, 2010</b>, golfe du Mexique).</li></ul>
<h3>3. Une vulnérabilité inégale</h3>
<table class="tbl"><tr><th></th><th>Pays pauvres (IDH faible)</th><th>Pays riches (IDH élevé)</th></tr>
<tr><td>Bilan humain</td><td><b>élevé</b> (manque de prévention, de secours)</td><td>plus faible</td></tr>
<tr><td>Bilan matériel</td><td>plus faible</td><td><b>très coûteux</b></td></tr></table>
<p>Vulnérabilité <b>faible</b> dans les pays développés, <b>forte</b> en Afrique subsaharienne, au Moyen-Orient et en Asie du Sud. <b>IDH</b> = PIB/hab + espérance de vie + scolarisation. La <b>métropolisation</b> et la <b>littoralisation</b> augmentent les dégâts dans les régions très peuplées.</p>
<p>Étude de cas du cours : la <b>forêt amazonienne</b>, un environnement fragile soumis aux pressions et aux risques.</p>
<h3>4. Gérer les risques</h3>
<ul><li><b>Prévision</b> : détecter le risque (satellites, collecte d’informations).</li>
<li><b>Prévention</b> : informer, limiter la construction en zone à risque, normes.</li>
<li><b>Gestion de crise</b> : coordonner les secours, limiter les dégâts.</li>
<li><b>Résilience</b> : capacité d'une société à se relever après une catastrophe. Avec le temps, la <b>mémoire du risque</b> peut diminuer.</li></ul>
<h3>5. Gérer sur le long terme</h3>
<ul><li><b>Changement climatique</b> : plus de canicules, d’incendies, montée du niveau de la mer.</li>
<li><b>COP</b> et accords internationaux pour limiter le réchauffement ; <b>transition environnementale</b> : adapter les sociétés et réduire les gaz à effet de serre.</li>
<li><b>Intérêts divergents</b> : certains États privilégient l’économie (ex : retrait des États-Unis de l’<b>accord de Paris</b>, annoncé par Donald Trump en <b>2017</b>).</li></ul>
${B('prop', '<b>Conclusion</b> : toutes les sociétés font face à des risques variés, mais leur vulnérabilité dépend de leur développement et du changement climatique. Elles gèrent les risques en <b>amont</b> (prévision, prévention) et en <b>aval</b> (secours, éducation) : l’adaptation est possible mais demande de gros efforts financiers et de comportement.')}`,
    cards: [
      ['Aléa', 'Phénomène dangereux qui peut se produire'],
      ['Enjeux', 'Personnes et biens menacés'],
      ['Risque', 'Aléa × vulnérabilité (aléa + enjeux)'],
      ['Catastrophe', 'Risque qui se réalise'],
      ['Résilience', 'Capacité d\'une société à se relever après une catastrophe'],
      ['Prévision vs prévention', 'Prévision : détecter. Prévention : informer et réduire l\'exposition'],
      ['Ceinture de feu', 'Zone de volcans et séismes autour du Pacifique'],
      ['Température pour un cyclone', 'Eaux de plus de 26 °C'],
      ['IDH', 'Indice de développement humain : revenu, santé (espérance de vie), éducation'],
    ],
    qcm: [
      { q: 'Le risque, c\'est :', o: ['la rencontre d\'un aléa et d\'enjeux vulnérables', 'uniquement l\'aléa', 'une catastrophe passée', 'un phénomène sans danger'], a: 0, e: 'Risque = aléa × vulnérabilité.' },
      { q: 'Un aléa est :', o: ['un phénomène dangereux qui peut se produire', 'une personne menacée', 'une aide humanitaire', 'une loi'], a: 0, e: 'Ex : un séisme possible.' },
      { q: 'Les cyclones se forment au-dessus d\'eaux de plus de :', o: ['26 °C', '10 °C', '0 °C', '40 °C'], a: 0, e: 'Eaux tropicales chaudes.' },
      { q: 'L\'explosion du port de Beyrouth (2020) est un risque :', o: ['industriel / technologique', 'naturel', 'sanitaire', 'climatique'], a: 0, e: 'Lié à l\'activité humaine.' },
      { q: 'Dans un pays à IDH faible, une catastrophe provoque surtout :', o: ['un bilan humain élevé', 'un coût matériel énorme mais peu de victimes', 'aucun dégât', 'une hausse de l\'IDH'], a: 0, e: 'Faute de prévention et de secours.' },
      { q: 'La résilience est :', o: ['la capacité à se relever après une catastrophe', 'la prévision des séismes', 'un type de volcan', 'la mondialisation'], a: 0, e: 'Dernière étape de la gestion des risques.' },
      { q: 'Informer la population et interdire de construire en zone inondable relève de :', o: ['la prévention', 'la prévision', 'la gestion de crise', 'la résilience'], a: 0, e: 'Prévenir = réduire l\'exposition avant la catastrophe.' },
      { q: 'Une pandémie est :', o: ['une épidémie à l\'échelle mondiale', 'une épidémie très localisée', 'un risque industriel', 'un séisme'], a: 0, e: 'Ex : Covid-19, VIH.' },
      { q: 'La ceinture de feu se situe autour de :', o: ['l\'océan Pacifique', 'l\'océan Atlantique', 'la Méditerranée', 'l\'Antarctique'], a: 0, e: 'Nombreux volcans et séismes.' },
    ],
  },
  {
    id: 'hg-energie', short: 'Énergie', icon: 'En', color: '#2C3E50',
    title: 'Géographie : des ressources énergétiques sous pression',
    html: `
<p><b>Thème 1, chapitre 2.</b> <b>Problématique</b> : comment répondre aux besoins énergétiques croissants des sociétés humaines sans pour autant nuire à l’environnement ?</p>
${B('prop', '<b>Accroche</b> : l’<b>invasion de l’Ukraine par la Russie (24 février 2022)</b> a bouleversé le marché mondial de l’énergie : l’UE achète beaucoup moins de gaz et de pétrole russes et le prix des hydrocarbures flambe. L’énergie est une <b>ressource vitale</b> : elle assure la survie de l’homme au quotidien (chauffage, ballon d’eau chaude, gazinière…).')}
<h3>1. Des ressources énergétiques particulièrement convoitées</h3>
<h4>A. Des ressources inégalement réparties</h4>
<ul><li><b>Énergies fossiles</b> (pétrole, gaz, charbon) : réserves <b>inégalement réparties</b> ; le charbon est concentré dans <b>6 pays</b>, qui ont <b>82 %</b> des réserves mondiales.</li>
<li><b>Commerce mondial</b> : les énergies fossiles sont vendues à l’échelle mondiale (charbon, gaz, pétrole).</li>
<li><b>Énergie nucléaire</b> : plus de <b>10 % de l’électricité mondiale</b>, utilisée dans une <b>quinzaine de pays</b> (chiffre du cours), principalement riches.</li>
<li><b>Énergies renouvelables</b> : hydraulique, solaire, éolien, géothermie et biomasse, environ <b>10 %</b> de la production énergétique mondiale.</li>
<li><b>Hausse de la consommation</b> : la demande énergétique a presque <b>triplé entre 1970 et 2017</b> (de 5 à 13 milliards de tonnes équivalent pétrole).</li>
<li><b>Une forte dépendance</b> : les sociétés restent <b>dépendantes des énergies fossiles</b>.</li></ul>
<h4>B. L’accès aux énergies, un reflet du développement</h4>
<ul><li><b>Accès inégal à l’électricité</b> : dans les pays du Nord, plus de <b>80 %</b> de la population y a accès.</li>
<li><b>Niveaux de développement inégaux</b> : l’Amérique, l’Europe, la Russie et l’Océanie ont un <b>IDH élevé ou très élevé</b>.</li>
<li><b>Développement moyen</b> : surtout en <b>Afrique australe</b> et en <b>Asie du Sud</b>. <b>Développement faible</b> : surtout en <b>Afrique subsaharienne</b>, où l’accès à l’électricité est <b>inférieur à 40 %</b>.</li>
<li><b>Lien entre développement et énergie</b> : plus un pays est développé, plus sa population a accès à l’énergie, grâce aux <b>moyens financiers</b> et aux <b>infrastructures</b>.</li></ul>
<h3>2. Les ressources énergétiques, sources de tensions</h3>
<h4>A. Des tensions économiques</h4>
<ul><li><b>Hausse des prix</b> : plus de consommation et <b>épuisement des réserves</b>.</li>
<li><b>Prix instables</b> : le prix du pétrole (en dollars) a été multiplié par <b>5 depuis 1971</b>, au rythme des crises économiques et géopolitiques (ex : 2008).</li>
<li><b>Rôle des pays producteurs</b> : l’<b>OPEP</b> (Organisation des pays exportateurs de pétrole) et les grands producteurs (Russie, États-Unis, Arabie saoudite) contrôlent les quantités produites et <b>influencent les prix</b>.</li>
<li><b>Grandes firmes pétrolières</b> : elles exploitent les gisements et vendent les carburants (<b>ExxonMobil, BP, Shell, Total, Gazprom</b>).</li>
<li><b>Conséquences</b> : la hausse des prix de l’énergie <b>ralentit la croissance</b> des économies et <b>augmente l’inflation</b>. Ex de la France : en 2022, les carburants ont dépassé <b>2 € le litre</b> et l’inflation a atteint <b>5,6 %</b>.</li></ul>
<h4>B. Des tensions géopolitiques</h4>
<ul><li><b>Zones de tensions</b> : océan glacial <b>Arctique</b>, <b>Afrique du Nord</b>, <b>Moyen-Orient</b> et <b>mer de Chine</b>.</li>
<li><b>Course aux ressources</b> : les firmes pétrolières cherchent à s’approprier les réserves d’énergie inexploitées.</li>
<li><b>Forte concurrence</b> : les entreprises se disputent les <b>licences d’exploitation</b> accordées par les États.</li>
<li><b>Espaces stratégiques</b> : les réserves sont dans le sous-sol des pays, dans leur <b>ZEE</b> ou dans les eaux internationales.</li>
<li><b>Des tensions plutôt que des guerres</b> : les ressources énergétiques provoquent des <b>rivalités</b>, mais ne sont pas forcément à l’origine des guerres.</li></ul>
<p>Étude de cas du cours : l’<b>Arctique</b>, fragilité et attractivité.</p>
<h4>C. Des tensions environnementales</h4>
<ul><li><b>Changement climatique</b> : plus on consomme d’énergie (fossile), plus on émet de <b>CO₂</b>, ce qui accélère le réchauffement climatique.</li>
<li><b>Principaux pollueurs</b> : Chine, États-Unis, Inde, Russie, Union européenne.</li>
<li><b>Effets inégaux</b> : entre 2000 et 2017, les émissions ont baissé de <b>6 %</b> en Amérique du Nord et dans l’UE, mais augmenté ailleurs dans le monde.</li>
<li><b>Objectif difficile</b> : limiter le réchauffement à <b>+1,5 °C</b> (accord de <b>Glasgow, COP26, 2021</b>).</li>
<li><b>Désaccords entre États</b> : les pays d’Europe du Nord reprochent aux grandes puissances de ne pas faire assez d’efforts ; les <b>pays du Sud</b> demandent aux pays riches de <b>financer davantage</b> la lutte contre le réchauffement.</li></ul>
<h3>3. Une transition énergétique encore difficile et incomplète</h3>
<h4>A. Une baisse de la consommation des énergies fossiles ?</h4>
<ul><li>La <b>part</b> du pétrole baisse (<b>41 % en 1965 → 31 % en 2016</b>), celle du charbon aussi (<b>38 % → 28 %</b>) ; celle du <b>gaz augmente</b> (17 % → 21 %).</li>
<li>Mais les <b>volumes</b> consommés augmentent : pétrole <b>3 333 Mtep en 1990 → 4 357 Mtep en 2020</b> (dépendance des grandes puissances, croissance économique).</li>
<li>La consommation de gaz a <b>doublé</b> grâce au <b>gaz de schiste</b> (États-Unis, Canada), malgré ses conséquences environnementales.</li></ul>
${B('warn', 'Même si la <b>part</b> de certaines énergies fossiles diminue, leur <b>consommation mondiale</b> continue d’augmenter.')}
<h4>B. Une très faible part pour les énergies renouvelables</h4>
<ul><li>Elles couvrent seulement <b>15 % des besoins</b> mondiaux en 2020, mais leur production a été <b>multipliée par 100</b> entre 2000 et 2018.</li>
<li>Production concentrée : États-Unis, Canada, Brésil, UE, Chine, Inde, Japon.</li>
<li>L’<b>éolien</b> se développe au début des années 2000, puis le <b>solaire</b> dans les années 2010, grâce aux aides financières et aux politiques publiques.</li>
<li>Limites : les éoliennes causent une pollution visuelle et sonore (sur terre et en mer). Étude de cas du cours : les <b>États-Unis</b>.</li></ul>
<h4>C. La recherche d’une meilleure efficacité énergétique</h4>
<ul><li>Échelle <b>mondiale</b> : accords internationaux (COP26, Glasgow, 2021). Échelle <b>nationale</b> : campagnes de sensibilisation. Échelle <b>locale</b> : subventions pour la <b>rénovation énergétique</b> des logements.</li>
<li>Limites : engagements de la COP26 <b>insuffisants</b> pour +1,5 °C d’ici 2100, habitudes difficiles à changer, rénovations pas encore généralisées.</li></ul>
${B('def', '<b>À retenir</b> : ressources <b>inégalement réparties</b> et accès <b>inégal</b> (lié au développement) ; trois types de tensions : <b>économiques</b> (prix, OPEP, inflation), <b>géopolitiques</b> (Arctique, Moyen-Orient, mer de Chine, ZEE), <b>environnementales</b> (CO₂, +1,5 °C, COP26). Une <b>transition énergétique</b> en cours mais incomplète : le défi est de répondre à des besoins croissants en réduisant les fossiles et en augmentant les renouvelables.')}`,
    cards: [
      ['Problématique du chapitre énergie', 'Comment répondre aux besoins énergétiques croissants des sociétés sans nuire à l’environnement ?'],
      ['Événement de 2022 qui a bouleversé le marché de l’énergie', 'L’invasion de l’Ukraine par la Russie (24 février 2022)'],
      ['Énergies renouvelables (5)', 'Hydraulique, solaire, éolien, géothermie, biomasse'],
      ['Évolution de la demande énergétique 1970-2017', 'Multipliée par 3 environ (de 5 à 13 milliards de tonnes équivalent pétrole)'],
      ['Part du nucléaire', 'Un peu plus de 10 % de l’électricité mondiale'],
      ['OPEP', 'Organisation des pays exportateurs de pétrole : contrôle les quantités produites et influence les prix'],
      ['Prix du pétrole depuis 1971', 'Multiplié par 5, avec de fortes variations liées aux crises'],
      ['Conséquences économiques de la hausse des prix de l’énergie', 'Ralentit la croissance et augmente l’inflation'],
      ['Zones de tensions énergétiques', 'Arctique, Afrique du Nord, Moyen-Orient, mer de Chine'],
      ['ZEE', 'Zone économique exclusive : espace maritime où un État exploite les ressources'],
      ['Objectif de la COP26', 'Limiter le réchauffement à +1,5 °C (Glasgow, 2021)'],
      ['Principaux émetteurs de CO₂', 'Chine, États-Unis, Inde, Russie, Union européenne'],
    ],
    qcm: [
      { q: 'Quel événement de 2022 a bouleversé le marché mondial de l’énergie ?', o: ['L’invasion de l’Ukraine par la Russie', 'La COP26', 'Le Covid-19', 'La crise de 2008'], a: 0, e: 'Le 24 février 2022.' },
      { q: 'Entre 1970 et 2017, la demande énergétique mondiale a été multipliée par environ :', o: ['3', '10', '1,5', '30'], a: 0, e: 'De 5 à 13 milliards de tonnes équivalent pétrole.' },
      { q: 'Laquelle n’est PAS une énergie renouvelable ?', o: ['Le gaz naturel', 'La géothermie', 'La biomasse', 'L’éolien'], a: 0, e: 'Le gaz est une énergie fossile.' },
      { q: 'Le nucléaire produit environ :', o: ['un peu plus de 10 % de l’électricité mondiale', '80 % de l’électricité mondiale', '1 %', 'la moitié de l’énergie mondiale'], a: 0, e: 'Utilisé surtout par les pays riches.' },
      { q: 'L’OPEP est :', o: ['l’Organisation des pays exportateurs de pétrole', 'une firme pétrolière française', 'un accord sur le climat', 'une ONG écologiste'], a: 0, e: 'Elle influence les prix en contrôlant la production.' },
      { q: 'Une hausse des prix de l’énergie a pour conséquence :', o: ['un ralentissement de la croissance et plus d’inflation', 'une baisse de l’inflation', 'plus de croissance partout', 'aucun effet'], a: 0, e: 'Ex : la France en 2022, carburants au-dessus de 2 €/L.' },
      { q: 'Laquelle n’est PAS une zone de tensions énergétiques citée dans le cours ?', o: ['L’Europe du Nord', 'L’Arctique', 'Le Moyen-Orient', 'La mer de Chine'], a: 0, e: 'Les zones citées : Arctique, Afrique du Nord, Moyen-Orient, mer de Chine.' },
      { q: 'Les régions où l’accès à l’électricité est le plus faible sont :', o: ['l’Afrique subsaharienne et l’Asie du Sud', 'l’Europe et l’Océanie', 'l’Amérique du Nord', 'la Russie'], a: 0, e: 'Ce sont aussi les régions à IDH faible ou moyen.' },
      { q: 'L’objectif de l’accord de Glasgow (COP26, 2021) est de limiter le réchauffement à :', o: ['+1,5 °C', '+5 °C', '+0,5 °C', '+3 °C'], a: 0, e: 'Un objectif difficile à atteindre.' },
      { q: 'Que demandent les pays du Sud aux pays riches ?', o: ['De financer davantage la lutte contre le réchauffement', 'D’arrêter d’acheter leur pétrole', 'De quitter l’OPEP', 'De construire des centrales à charbon'], a: 0, e: 'Désaccords entre États sur la répartition des efforts.' },
      { q: 'Entre 2000 et 2017, les émissions de l’Amérique du Nord et de l’UE ont :', o: ['baissé de 6 %', 'doublé', 'augmenté de 6 %', 'disparu'], a: 0, e: 'Mais elles ont augmenté dans d’autres régions du monde.' },
      { q: 'Pourquoi un pays développé a-t-il un meilleur accès à l’énergie ?', o: ['Grâce à ses moyens financiers et ses infrastructures', 'Parce qu’il a toujours plus de réserves', 'Parce qu’il ne consomme pas de fossiles', 'Par hasard'], a: 0, e: 'Accès à l’énergie et développement vont ensemble.' },
    ],
  },
  {
    id: 'hg-methodes', short: 'Méthodes HG', icon: 'Mt', color: '#27AE60',
    title: 'Méthodes : étude de document, croquis, question problématisée',
    html: `
<h3>1. L'étude critique de document(s)</h3>
<ul><li><b>Présenter</b> : nature, auteur, date, source, idée générale, contexte.</li>
<li><b>Introduction</b> : thème, contexte, présentation des documents, <b>problématique</b>, plan.</li>
<li><b>Développement</b> : une idée + une <b>citation</b> du document + tes <b>connaissances</b>.</li>
<li><b>Critique</b> : un document n'est jamais objectif (point de vue de l'auteur, propagande…).</li>
<li><b>Conclusion</b> : bilan, limites du document.</li></ul>
${B('warn', 'Erreurs à éviter : faire une dissertation sans le document, <b>paraphraser</b> (recopier en d\'autres mots), traiter les documents séparément.')}
<h3>2. Le croquis</h3>
${B('def', '<b>TOLE</b> : <b>T</b>itre, <b>O</b>rientation, <b>L</b>égende, <b>É</b>chelle.')}
<ul><li>Légende organisée en <b>parties</b> (comme un plan).</li>
<li>Figurés <b>de surface</b> (aplats de couleur), <b>ponctuels</b> (points), <b>linéaires</b> (flèches, traits).</li>
<li>Ordre : d'abord les surfaces (crayons de couleur), puis ponctuels et linéaires (feutre), puis la nomenclature et le titre.</li>
<li>Nomenclature : <b>ÉTATS</b> en majuscules noires, villes en minuscules noires, <b>OCÉANS</b> en majuscules bleues, mers en minuscules bleues.</li></ul>
<h3>3. La réponse à une question problématisée</h3>
<ul><li>Analyser le sujet : quoi ? quand ? qui ? où ?</li>
<li>Plan en 2-3 parties : <b>chronologique</b>, <b>thématique</b> ou chrono-thématique.</li>
<li>Intro : accroche, définition des termes, limites, problématique, annonce du plan.</li>
<li>Un <b>exemple précis</b> par argument ; conclusion = bilan qui répond à la problématique.</li></ul>`,
    cards: [
      ['TOLE', 'Titre, Orientation, Légende, Échelle'],
      ['3 types de figurés', 'De surface, ponctuels, linéaires'],
      ['Comment écrire un nom d\'État sur un croquis ?', 'En majuscules noires'],
      ['Comment écrire un nom d\'océan ?', 'En majuscules bleues'],
      ['Paraphrase', 'Erreur : répéter le document avec d\'autres mots sans l\'expliquer'],
      ['Présenter un document', 'Nature, auteur, date, source, contexte, idée générale'],
      ['Types de plans', 'Chronologique, thématique, chrono-thématique'],
    ],
    qcm: [
      { q: 'TOLE signifie :', o: ['Titre, Orientation, Légende, Échelle', 'Texte, Ordre, Lieu, Époque', 'Thème, Objet, Liste, Exemple', 'Titre, Origine, Lecture, Explication'], a: 0, e: 'Les 4 éléments obligatoires d\'une carte.' },
      { q: 'Sur un croquis, on commence par :', o: ['les figurés de surface', 'le titre', 'la nomenclature', 'les flèches'], a: 0, e: 'Surfaces au crayon de couleur d\'abord, puis ponctuels/linéaires, puis noms et titre.' },
      { q: 'Le nom d\'un océan s\'écrit :', o: ['en majuscules bleues', 'en minuscules noires', 'en majuscules noires', 'en rouge'], a: 0, e: 'Mers en minuscules bleues.' },
      { q: 'Paraphraser un document, c\'est :', o: ['le répéter sans l\'expliquer', 'le critiquer', 'le présenter', 'le comparer'], a: 0, e: 'Il faut expliquer avec tes connaissances.' },
      { q: 'Pourquoi critiquer un document ?', o: ['Parce qu\'il n\'est jamais totalement objectif', 'Parce qu\'il est toujours faux', 'Pour le recopier', 'Ce n\'est pas demandé'], a: 0, e: 'L\'auteur a un point de vue, un but.' },
      { q: 'Une flèche sur un croquis est un figuré :', o: ['linéaire', 'de surface', 'ponctuel', 'textuel'], a: 0, e: 'Flux, frontières, axes…' },
    ],
  },
];

// ================= PHYSIQUE-CHIMIE =================
const PC_CH = [
  {
    id: 'pc-mesure', short: 'Mesure & incertitude', icon: '±', color: '#0097E6',
    title: 'Chapitre 0 : chiffres significatifs et incertitudes',
    html: `
<h3>1. Les chiffres significatifs</h3>
${B('def', 'Les <b>chiffres significatifs</b> (c.s.) sont tous les chiffres d\'un nombre <b>sauf les zéros à gauche</b>.<br>0,0250 → 3 c.s. (2, 5, 0) ; 7,7 × 10³ → 2 c.s. ; 1500 → 4 c.s.')}
<p>Un résultat de calcul a <b>autant de c.s. que la donnée qui en a le moins</b>. Utiliser l'écriture scientifique a × 10<sup>n</sup> (1 ≤ a &lt; 10).</p>
<h3>2. Incertitude</h3>
<ul><li>Une mesure n'est jamais exacte : on écrit <b>X = (x ± u(X)) unité</b>.</li>
<li>u(X) s'écrit avec <b>2 chiffres significatifs au plus</b> (souvent 1) et x a le même nombre de décimales.</li>
<li>Pour N mesures : valeur = moyenne, et u = σ / √N (σ = écart-type).</li></ul>
${B('ex', 'ρ = (7,7 ± 0,3) × 10³ kg/m³. Fer : 7,87 × 10³ → compatible (écart 0,17 ≤ 0,3). Zinc : 7,14 × 10³ → écart 0,56 &gt; 0,3, non compatible. Le métal est du <b>fer</b>.')}
${B('prop', 'Une mesure est <b>compatible</b> avec une valeur de référence si |x − x<sub>réf</sub>| ≤ u(X).')}`,
    cards: [
      ['Combien de c.s. dans 0,0250 ?', '3'],
      ['Combien de c.s. dans 3,0 × 10⁵ ?', '2'],
      ['Règle des c.s. pour un résultat', 'Autant de c.s. que la donnée qui en a le moins'],
      ['Écriture d\'une mesure', 'X = (x ± u(X)) unité'],
      ['Incertitude sur N mesures', 'u = σ / √N'],
      ['Mesure compatible', '|x − x réf| ≤ u(X)'],
    ],
    qcm: [
      { q: 'Combien de chiffres significatifs dans 0,0042 ?', o: ['2', '4', '5', '1'], a: 0, e: 'Les zéros à gauche ne comptent pas : 4 et 2.' },
      { q: 'Combien de chiffres significatifs dans 12,00 ?', o: ['4', '2', '3', '1'], a: 0, e: 'Les zéros à droite comptent.' },
      { q: 'On mesure ρ = (7,7 ± 0,3) × 10³ kg/m³. Quel métal est compatible ?', o: ['Fer (7,87 × 10³)', 'Zinc (7,14 × 10³)', 'Aucun', 'Les deux'], a: 0, e: '|7,87 − 7,7| = 0,17 ≤ 0,3 ; |7,14 − 7,7| = 0,56 > 0,3.' },
      { q: 'L\'incertitude-type pour N mesures vaut :', o: ['σ / √N', 'σ × N', 'σ / N²', '√σ'], a: 0, e: 'Plus on fait de mesures, plus l\'incertitude baisse.' },
      { q: '3,0 × 2,456 donne, avec le bon nombre de c.s. :', o: ['7,4', '7,368', '7', '7,37'], a: 0, e: '3,0 a 2 c.s. → résultat avec 2 c.s. : 7,4.' },
    ],
  },
  {
    id: 'pc-especes', short: 'Espèces chimiques', icon: 'Es', color: '#44BD32',
    title: 'Chapitre 1 : identification des espèces chimiques',
    html: `
<h3>1. Corps purs et mélanges</h3>
<ul><li><b>Entité chimique</b> : atome, molécule ou ion. <b>Espèce chimique</b> : ensemble d'entités identiques.</li>
<li><b>Corps pur</b> : une seule espèce. <b>Mélange</b> : plusieurs espèces, <b>homogène</b> (on ne distingue qu'une phase) ou <b>hétérogène</b>. Deux liquides <b>miscibles</b> forment un mélange homogène.</li>
<li>Pourcentage massique : p = m<sub>espèce</sub> / m<sub>totale</sub> × 100 (ex : laiton 65,0 % de cuivre).</li>
<li><b>Air</b> : 78 % de diazote N₂, 21 % de dioxygène O₂, 1 % d'autres gaz ; ρ<sub>air</sub> ≈ 1,2 g/L.</li></ul>
<h3>2. Caractéristiques physiques</h3>
<ul><li>Un corps pur change d'état à <b>température constante</b> (palier) : eau, fusion 0 °C, ébullition 100 °C.</li>
<li><b>Masse volumique</b> ρ = m / V. Eau : 1,00 g/mL = 1000 kg/m³ ; éthanol : 0,79 g/mL (ébullition 78 °C).</li>
<li><b>Densité</b> d = ρ / ρ<sub>eau</sub> (<b>sans unité</b>) ; si d &lt; 1 le liquide flotte sur l'eau.</li>
<li>Conversions : 1 m³ = 1000 L ; 1 L = 1000 mL ; 1 cm³ = 1 mL.</li></ul>
<h3>3. Tests chimiques</h3>
<table class="tbl"><tr><th>Espèce</th><th>Test</th><th>Résultat</th></tr>
<tr><td>Eau</td><td>sulfate de cuivre anhydre</td><td>blanc → <b>bleu</b></td></tr>
<tr><td>CO₂</td><td>eau de chaux</td><td><b>se trouble</b></td></tr>
<tr><td>O₂</td><td>bûchette incandescente</td><td><b>se rallume</b></td></tr>
<tr><td>H₂</td><td>flamme</td><td>petite <b>détonation</b> (« aboiement »)</td></tr></table>
<h3>4. La chromatographie sur couche mince (CCM)</h3>
<ul><li>Phase fixe (plaque de silice), <b>éluant</b> = phase mobile qui monte par <b>capillarité</b>.</li>
<li>Ligne de dépôt au <b>crayon</b>, à 1 cm du bas, au-dessus de l'éluant.</li>
<li>Rapport frontal : <b>R<sub>f</sub> = d<sub>espèce</sub> / d<sub>éluant</sub></b> (entre 0 et 1). Même hauteur = même espèce.</li></ul>`,
    cards: [
      ['Test de l\'eau', 'Sulfate de cuivre anhydre : blanc → bleu'],
      ['Test du CO₂', 'L\'eau de chaux se trouble'],
      ['Test du dioxygène', 'Une bûchette incandescente se rallume'],
      ['Test du dihydrogène', 'Petite détonation à la flamme'],
      ['Masse volumique', 'ρ = m / V'],
      ['Densité', 'd = ρ / ρ eau, sans unité'],
      ['Composition de l\'air', '78 % N₂, 21 % O₂, 1 % autres'],
      ['Rapport frontal', 'Rf = distance espèce / distance éluant'],
      ['Corps pur et changement d\'état', 'Température constante (palier)'],
    ],
    qcm: [
      { q: 'Pour mettre en évidence le CO₂, on utilise :', o: ['l\'eau de chaux', 'le sulfate de cuivre anhydre', 'une bûchette incandescente', 'une flamme'], a: 0, e: 'L\'eau de chaux se trouble.' },
      { q: 'Le sulfate de cuivre anhydre devient bleu en présence :', o: ['d\'eau', 'de dioxygène', 'de CO₂', 'de dihydrogène'], a: 0, e: 'Test de l\'eau.' },
      { q: 'Une bûchette incandescente se rallume : c\'est du :', o: ['dioxygène', 'dihydrogène', 'diazote', 'dioxyde de carbone'], a: 0, e: 'O₂ entretient la combustion.' },
      { q: 'Quelle est la proportion de diazote dans l\'air ?', o: ['78 %', '21 %', '1 %', '50 %'], a: 0, e: '78 % N₂, 21 % O₂.' },
      { q: '50 mL d\'éthanol pèsent 39,5 g. Sa masse volumique est :', o: ['0,79 g/mL', '1,27 g/mL', '0,079 g/mL', '89,5 g/mL'], a: 0, e: 'ρ = m/V = 39,5/50 = 0,79 g/mL.' },
      { q: 'La densité de l\'éthanol (ρ = 0,79 g/mL) vaut :', o: ['0,79', '0,79 g/mL', '790 kg/m³', '1,27'], a: 0, e: 'd = ρ/ρeau = 0,79/1,00 = 0,79, sans unité.' },
      { q: 'En CCM, une tache monte à 3,0 cm et l\'éluant à 6,0 cm. Rf =', o: ['0,50', '2,0', '3,0', '9,0'], a: 0, e: 'Rf = 3,0/6,0 = 0,50.' },
      { q: 'La ligne de dépôt d\'une CCM se trace :', o: ['au crayon, au-dessus du niveau de l\'éluant', 'au stylo, sous l\'éluant', 'au feutre, en haut', 'on n\'en trace pas'], a: 0, e: 'L\'encre migrerait ; et les dépôts ne doivent pas tremper dans l\'éluant.' },
      { q: 'Un corps pur se reconnaît car pendant un changement d\'état :', o: ['sa température reste constante', 'sa température augmente toujours', 'sa masse change', 'il change de couleur'], a: 0, e: 'C\'est le palier de température.' },
      { q: '1 cm³ =', o: ['1 mL', '1 L', '1 dm³', '10 mL'], a: 0, e: '1 dm³ = 1 L et 1 cm³ = 1 mL.' },
    ],
  },
  {
    id: 'pc-son', short: 'Le son', icon: 'Son', color: '#9C88FF',
    title: 'Chapitre 2 : émission et perception d\'un son',
    html: `
<h3>1. Émission et propagation</h3>
<ul><li>Un son est produit par la <b>vibration</b> d'un objet (une <b>caisse de résonance</b> l'amplifie).</li>
<li>Chaîne : <b>émetteur → milieu de propagation → récepteur</b>. Le son a besoin d'un <b>milieu matériel</b> : il ne se propage <b>pas dans le vide</b> (expérience de la cloche à vide).</li>
<li>Vitesse : air ≈ <b>340 m/s</b>, eau ≈ 1500 m/s, acier ≈ 5000 m/s (lumière : 3 × 10⁸ m/s).</li></ul>
${B('prop', '<b>v = d / Δt</b>. <b>Écho</b> : le son fait l\'aller-retour, donc D = v × Δt / 2 (ex : Δt = 1,2 s → D = 340 × 1,2 / 2 = 204 m).<br>Orage : 3 s entre l\'éclair et le tonnerre ≈ 1 km.')}
<h3>2. Signal périodique</h3>
<ul><li><b>Période T</b> (s) : durée d'un motif. Mesurer plusieurs motifs : T = Δt / N.</li>
<li><b>Fréquence f = 1 / T</b> (Hz). Ex : T = 2,0 ms → f = 1 / 0,0020 = 500 Hz.</li>
<li><b>Hauteur</b> = fréquence : son <b>aigu</b> = f grande, son <b>grave</b> = f petite. La₃ = 440 Hz.</li>
<li>Infrasons &lt; 20 Hz (éléphants) ; <b>audibles 20 Hz – 20 kHz</b> ; ultrasons &gt; 20 kHz (chauves-souris).</li>
<li><b>Timbre</b> = forme du signal. Son <b>pur</b> = sinusoïdal (diapason) ; son <b>composé</b> = instrument.</li></ul>
<h3>3. Intensité et niveau sonore</h3>
<ul><li>L'<b>amplitude</b> est liée à l'<b>intensité</b> I (W/m²). Le <b>niveau d'intensité sonore</b> L s'exprime en <b>décibels (dB)</b>.</li>
<li>0 dB : seuil d'audibilité ; 60 dB : conversation ; 85 dB : dangereux au-delà de 8 h ; 100 dB : 15 min ; <b>120 dB : seuil de douleur</b>.</li>
<li><b>+10 dB = intensité × 10</b> ; +3 dB divise par 2 la durée d'exposition acceptable ; bouchons ≈ −20 dB.</li></ul>`,
    cards: [
      ['Vitesse du son dans l\'air', '≈ 340 m/s'],
      ['Le son dans le vide ?', 'Il ne se propage pas'],
      ['Relation fréquence/période', 'f = 1 / T'],
      ['Domaine audible', '20 Hz à 20 000 Hz'],
      ['Hauteur d\'un son', 'Liée à la fréquence (aigu = f élevée)'],
      ['Timbre', 'Forme du signal : distingue deux instruments'],
      ['Seuil de douleur', '120 dB'],
      ['+10 dB', 'Intensité sonore multipliée par 10'],
      ['Distance d\'un obstacle par écho', 'D = v × Δt / 2'],
    ],
    qcm: [
      { q: 'Le son ne se propage pas :', o: ['dans le vide', 'dans l\'eau', 'dans l\'acier', 'dans l\'air'], a: 0, e: 'Il lui faut un milieu matériel.' },
      { q: 'Un signal de période T = 2,0 ms a une fréquence de :', o: ['500 Hz', '2 Hz', '0,5 Hz', '2000 Hz'], a: 0, e: 'f = 1/T = 1/0,0020 = 500 Hz.' },
      { q: 'Un son de 30 kHz est :', o: ['un ultrason', 'un infrason', 'audible', 'un son grave'], a: 0, e: 'Au-delà de 20 kHz.' },
      { q: 'L\'écho revient après 1,2 s (v = 340 m/s). La falaise est à :', o: ['204 m', '408 m', '283 m', '170 m'], a: 0, e: 'Aller-retour : D = 340 × 1,2 / 2 = 204 m.' },
      { q: 'Plus un son est aigu :', o: ['plus sa fréquence est grande', 'plus sa période est grande', 'plus il est fort', 'plus il est lent'], a: 0, e: 'Hauteur = fréquence.' },
      { q: 'Ce qui distingue un piano d\'une guitare jouant la même note :', o: ['le timbre', 'la fréquence', 'la vitesse du son', 'la période'], a: 0, e: 'Même hauteur, formes de signal différentes.' },
      { q: 'Si le niveau sonore passe de 60 à 70 dB, l\'intensité :', o: ['est multipliée par 10', 'augmente de 10 %', 'double', 'ne change pas'], a: 0, e: '+10 dB = intensité × 10.' },
      { q: 'Le seuil de douleur est d\'environ :', o: ['120 dB', '60 dB', '0 dB', '85 dB'], a: 0, e: '0 dB = seuil d\'audibilité, 120 dB = douleur.' },
      { q: 'Sur un oscillogramme, 4 motifs durent 8,0 ms. T =', o: ['2,0 ms', '32 ms', '4,0 ms', '0,5 ms'], a: 0, e: 'T = Δt / N = 8,0 / 4 = 2,0 ms.' },
      { q: 'Un son pur a un signal :', o: ['sinusoïdal', 'carré', 'quelconque', 'nul'], a: 0, e: 'Ex : le diapason.' },
    ],
  },
  {
    id: 'pc-noyau', short: 'Noyau de l\'atome', icon: 'At', color: '#E1B12C',
    title: 'Chapitre 3 : le noyau de l\'atome',
    html: `
<h3>1. Histoire</h3>
<p>Thomson découvre l'<b>électron</b> (1897) ; <b>Rutherford</b> découvre le <b>noyau</b> (1911, feuille d'or) puis le proton (1919) ; Chadwick le <b>neutron</b> (1932).</p>
<h3>2. Composition</h3>
<table class="tbl"><tr><th>Particule</th><th>Charge</th><th>Masse</th></tr>
<tr><td>Proton</td><td>+e</td><td>1,673 × 10⁻²⁷ kg</td></tr>
<tr><td>Neutron</td><td>0</td><td>1,675 × 10⁻²⁷ kg</td></tr>
<tr><td>Électron</td><td>−e</td><td>9,109 × 10⁻³¹ kg</td></tr></table>
<p>Charge élémentaire : <b>e = 1,602 × 10⁻¹⁹ C</b>. Un nucléon est environ <b>2000 fois</b> (1836) plus lourd qu'un électron.</p>
${B('def', 'Notation <b><sup>A</sup><sub>Z</sub>X</b> : <b>Z</b> = numéro atomique = nombre de <b>protons</b> ; <b>A</b> = nombre de masse = nombre de <b>nucléons</b> ; <b>N = A − Z</b> neutrons. Un atome est <b>neutre</b> : autant d\'électrons que de protons.')}
<ul><li>Charge du noyau : Q = Z × e.</li>
<li>Masse de l'atome ≈ masse du noyau ≈ <b>A × 1,67 × 10⁻²⁷ kg</b> (ex : or, A = 197 → 3,29 × 10⁻²⁵ kg).</li>
<li><b>Isotopes</b> : même Z, A différent (ex : carbone 12 et 14).</li>
<li>Taille : atome ≈ 10⁻¹⁰ m, noyau ≈ 10⁻¹⁵ m → rapport 10⁵ : l'atome est essentiellement <b>vide</b> (structure <b>lacunaire</b>).</li>
<li><b>Ion</b> monoatomique : atome qui a gagné ou perdu des électrons. Ca²⁺ : 20 protons, 18 électrons.</li></ul>
<p>Z à connaître : H 1, He 2, C 6, N 7, O 8, Na 11, Mg 12, Al 13, Cl 17, Ca 20, Fe 26, Cu 29, Au 79.</p>`,
    cards: [
      ['Z', 'Numéro atomique = nombre de protons'],
      ['A', 'Nombre de masse = nombre de nucléons'],
      ['Nombre de neutrons', 'N = A − Z'],
      ['Charge élémentaire e', '1,602 × 10⁻¹⁹ C'],
      ['Isotopes', 'Même Z, A différent'],
      ['Taille atome / noyau', '10⁻¹⁰ m / 10⁻¹⁵ m (rapport 100 000)'],
      ['Masse d\'un nucléon', '≈ 1,67 × 10⁻²⁷ kg'],
      ['Ion Ca²⁺', '20 protons, 18 électrons'],
      ['Qui a découvert le noyau ?', 'Rutherford (1911)'],
    ],
    qcm: [
      { q: 'Pour ²³₁₁Na, le nombre de neutrons est :', o: ['12', '11', '23', '34'], a: 0, e: 'N = A − Z = 23 − 11 = 12.' },
      { q: 'Z représente le nombre de :', o: ['protons', 'neutrons', 'nucléons', 'molécules'], a: 0, e: 'Numéro atomique.' },
      { q: 'Deux isotopes ont :', o: ['le même Z mais un A différent', 'le même A mais un Z différent', 'des électrons différents uniquement', 'la même masse'], a: 0, e: 'Ex : ¹²C et ¹⁴C.' },
      { q: 'L\'ion Ca²⁺ (Z = 20) possède :', o: ['18 électrons', '20 électrons', '22 électrons', '2 électrons'], a: 0, e: 'Il a perdu 2 électrons.' },
      { q: 'L\'atome a une structure lacunaire car :', o: ['le noyau est 100 000 fois plus petit que l\'atome', 'il n\'a pas de noyau', 'les électrons sont dans le noyau', 'il est très lourd'], a: 0, e: '10⁻¹⁰ m / 10⁻¹⁵ m = 10⁵.' },
      { q: 'La charge du noyau de carbone (Z = 6) vaut :', o: ['6 × 1,602 × 10⁻¹⁹ C', '0 C', '−6e', '12e'], a: 0, e: 'Q = Z × e ≈ 9,6 × 10⁻¹⁹ C.' },
      { q: 'La masse d\'un atome est concentrée :', o: ['dans le noyau', 'dans les électrons', 'dans le vide', 'de façon égale partout'], a: 0, e: 'Un nucléon pèse ~2000 fois plus qu\'un électron.' },
      { q: 'Qui a découvert le noyau atomique ?', o: ['Rutherford', 'Thomson', 'Chadwick', 'Newton'], a: 0, e: 'Expérience de la feuille d\'or, 1911.' },
      { q: 'Un atome est électriquement neutre car il a :', o: ['autant d\'électrons que de protons', 'autant de neutrons que de protons', 'aucun électron', 'autant de nucléons que d\'électrons'], a: 0, e: 'Les charges +e et −e se compensent.' },
    ],
  },
  {
    id: 'pc-solutions', short: 'Solutions aqueuses', icon: 'Sol', color: '#00A8FF',
    title: 'Chapitre 4 : les solutions aqueuses',
    html: `
<h3>1. Vocabulaire</h3>
${B('def', '<b>Solution</b> = <b>soluté</b> (espèce dissoute) + <b>solvant</b> (qui dissout). Si le solvant est l\'eau : solution <b>aqueuse</b> (notée aq). Solution ionique (conduit le courant) ou moléculaire (ne conduit pas).')}
<h3>2. Concentration en masse</h3>
${B('prop', '<b>C<sub>m</sub> = m / V</b> en g/L (m en g, V en L).')}
<ul><li>Sérum physiologique : 9,0 g/L (4,5 g de sel dans 500 mL).</li>
<li>Ex : 100 mL à 1,0 g/L contient m = C<sub>m</sub> × V = 1,0 × 0,100 = 0,10 g.</li>
<li><b>Solubilité</b> : masse maximale qu'on peut dissoudre par litre ; au-delà la solution est <b>saturée</b>.</li>
<li><b>Échelle de teinte</b> : on compare la couleur pour estimer une concentration.</li></ul>
<h3>3. La dilution</h3>
${B('prop', 'Lors d\'une dilution, la <b>masse de soluté se conserve</b> :<br><b>C<sub>mère</sub> × V<sub>mère</sub> = C<sub>fille</sub> × V<sub>fille</sub></b><br>Facteur de dilution : <b>F = C<sub>mère</sub> / C<sub>fille</sub> = V<sub>fille</sub> / V<sub>mère</sub></b> (F &gt; 1).')}
${B('ex', 'Diluer 10 fois pour obtenir 100,0 mL : prélever V<sub>mère</sub> = 100,0 / 10 = 10,0 mL avec une <b>pipette jaugée</b>, verser dans une <b>fiole jaugée</b> de 100,0 mL, compléter avec de l\'eau jusqu\'au trait de jauge, boucher et agiter.')}`,
    cards: [
      ['Soluté / solvant', 'Soluté : espèce dissoute. Solvant : liquide qui dissout'],
      ['Concentration en masse', 'Cm = m / V (g/L)'],
      ['Conservation lors d\'une dilution', 'Cmère × Vmère = Cfille × Vfille'],
      ['Facteur de dilution', 'F = Cmère / Cfille = Vfille / Vmère'],
      ['Solution saturée', 'On ne peut plus dissoudre de soluté'],
      ['Sérum physiologique', '9,0 g/L de chlorure de sodium'],
      ['Matériel de dilution', 'Pipette jaugée + fiole jaugée'],
    ],
    qcm: [
      { q: 'On dissout 4,5 g de sel dans 500 mL. Cm =', o: ['9,0 g/L', '2,25 g/L', '0,009 g/L', '4,5 g/L'], a: 0, e: 'Cm = 4,5 / 0,500 = 9,0 g/L.' },
      { q: 'Quelle masse de soluté dans 100 mL d\'une solution à 1,0 g/L ?', o: ['0,10 g', '100 g', '1,0 g', '10 g'], a: 0, e: 'm = Cm × V = 1,0 × 0,100 = 0,10 g.' },
      { q: 'Une solution de 2,0 g/L est diluée 4 fois. Sa concentration devient :', o: ['0,50 g/L', '8,0 g/L', '2,0 g/L', '6,0 g/L'], a: 0, e: 'Cfille = Cmère / F = 2,0 / 4.' },
      { q: 'Pour diluer 10 fois et obtenir 50,0 mL, on prélève :', o: ['5,0 mL de solution mère', '500 mL', '10 mL', '50 mL'], a: 0, e: 'Vmère = Vfille / F = 50,0 / 10 = 5,0 mL.' },
      { q: 'Lors d\'une dilution, ce qui se conserve, c\'est :', o: ['la masse de soluté', 'la concentration', 'le volume', 'la couleur'], a: 0, e: 'On ajoute seulement du solvant.' },
      { q: 'Dans l\'eau sucrée, le soluté est :', o: ['le sucre', 'l\'eau', 'le verre', 'l\'air'], a: 0, e: 'L\'eau est le solvant.' },
      { q: 'Une solution dans laquelle on ne peut plus dissoudre de soluté est :', o: ['saturée', 'diluée', 'mère', 'ionique'], a: 0, e: 'On a atteint la solubilité.' },
      { q: 'Pour préparer précisément une solution fille, on utilise :', o: ['une fiole jaugée', 'un bécher', 'une éprouvette à pied', 'un verre'], a: 0, e: 'Avec une pipette jaugée pour le prélèvement.' },
    ],
  },
];

// ================= SNT (d'après le padlet de la prof) =================
const SNT_CH = [
  {
    id: 'snt-perso', short: 'Données personnelles', icon: 'RGPD', color: '#5B6EE1',
    title: 'Thème 1 · Activité 1 : les données personnelles, le RGPD et les métadonnées',
    videos: [{ id: 'aHxv_2BMJfw', t: 'Vidéo de l\'activité 1', d: 'padlet SNT', by: 'Padlet de la classe' }, { id: 'iMD3pWAFXEY', t: 'Vidéo de l\'activité 1', d: 'padlet SNT', by: 'Padlet de la classe' }],
    html: `
<h3>1. Données personnelles et open data</h3>
${B('def', '<b>Donnée personnelle</b> : toute information qui permet d\'identifier une personne, directement (nom, photo) ou indirectement (adresse IP, numéro de téléphone, date de naissance + ville…).<br><b>Open data</b> (données ouvertes) : données publiques mises à disposition de tous, librement réutilisables (ex : <i>data.gouv.fr</i>). Elles ne doivent pas permettre d\'identifier des personnes.')}
<h3>2. Le RGPD</h3>
<p>Le <b>Règlement général sur la protection des données</b> s'applique dans l'Union européenne depuis <b>2018</b>. En France, c'est la <b>CNIL</b> qui le fait respecter.</p>
<ul><li><b>Consentement</b> : on doit pouvoir accepter ou refuser la collecte de ses données (case non pré-cochée, refus aussi simple que l'acceptation).</li>
<li><b>Droit d'accès</b> : savoir quelles données un organisme possède sur nous et en obtenir une copie.</li>
<li><b>Droit de rectification</b> et <b>droit d'opposition</b> : contrôler ce qui est fait des données.</li>
<li><b>Droit à l'effacement</b> (« droit à l'oubli ») : se faire « oublier ».</li>
<li><b>Portabilité</b> : récupérer ses données pour les emporter ailleurs.</li></ul>
<h3>3. TP : exercer son droit d'accès</h3>
${B('ex', '<b>Le droit d\'accès permet de</b> : savoir si l\'organisme traite nos données ; en obtenir une <b>copie</b> ; connaître les <b>finalités</b> (pourquoi elles sont utilisées), les <b>destinataires</b>, la <b>durée de conservation</b>. Il ne permet pas d\'obtenir les données des autres utilisateurs.')}
<ul><li>Où trouver à qui écrire : rubriques « Politique de confidentialité », « Vie privée », « Données personnelles », « Mentions légales » (formulaire, e-mail ou courrier).</li>
<li>Demander les données <b>en langage clair</b>, pour pouvoir les comprendre (pas de codes techniques).</li>
<li>Délai de réponse normal : <b>1 mois</b>.</li>
<li>L'organisme ne peut <b>pas</b> exiger automatiquement une pièce d'identité : seulement s'il a un <b>doute raisonnable</b> sur l'identité.</li>
<li>Garder une <b>copie</b> de la demande (preuve de la date). Sans réponse : relancer, puis <b>réclamation auprès de la CNIL</b>.</li></ul>
<h3>4. Les métadonnées</h3>
${B('def', '<b>Métadonnées</b> : « données sur les données » d\'un fichier : auteur, date de création et de modification, taille, logiciel utilisé, pour une photo l\'appareil et parfois la <b>position GPS</b>…<br>On les voit avec un clic droit sur le fichier → <b>Propriétés</b>.')}
<p>Elles servent à classer et retrouver les fichiers. On peut les <b>modifier ou supprimer</b> (« Supprimer les propriétés et les informations personnelles ») pour protéger sa vie privée avant de partager un fichier.</p>`,
    cards: [
      ['Donnée personnelle', 'Information qui permet d\'identifier une personne, directement ou indirectement'],
      ['RGPD', 'Règlement général sur la protection des données (UE, 2018)'],
      ['Qui fait respecter le RGPD en France ?', 'La CNIL'],
      ['Droit à l\'oubli', 'Droit à l\'effacement de ses données'],
      ['Ce que donne le droit d\'accès', 'Savoir si nos données sont traitées, en avoir une copie, connaître finalités, destinataires et durée de conservation'],
      ['Délai de réponse à une demande d\'accès', '1 mois'],
      ['Pas de réponse après relance ?', 'Réclamation auprès de la CNIL, en gardant les preuves'],
      ['Métadonnées', 'Données qui décrivent un fichier (auteur, dates, taille, GPS…)'],
      ['Open data', 'Données publiques librement réutilisables'],
    ],
    qcm: [
      { q: 'Laquelle est une donnée personnelle ?', o: ['Une adresse e-mail', 'La température moyenne à Paris', 'Le prix d\'un ticket de métro', 'Le nombre d\'habitants d\'une ville'], a: 0, e: 'Elle permet d\'identifier une personne.' },
      { q: 'En France, l\'autorité qui fait respecter le RGPD est :', o: ['la CNIL', 'l\'Arcep', 'l\'ADEME', 'le CERN'], a: 0, e: 'Commission nationale de l\'informatique et des libertés.' },
      { q: 'Le RGPD s\'applique depuis :', o: ['2018', '1969', '1993', '2030'], a: 0, e: 'Dans toute l\'Union européenne.' },
      { q: 'Le droit d\'accès NE permet PAS :', o: ['d\'obtenir les données des autres utilisateurs', 'd\'obtenir une copie de ses données', 'de connaître les destinataires', 'de connaître la durée de conservation'], a: 0, e: 'On n\'accède qu\'à ses propres données.' },
      { q: 'Pour une demande simple, l\'organisme doit répondre en :', o: ['1 mois', '24 heures', '7 jours', '1 an'], a: 0, e: 'Délai normal du RGPD.' },
      { q: 'Un organisme peut-il exiger automatiquement une copie de la carte d\'identité ?', o: ['Non, seulement en cas de doute raisonnable sur l\'identité', 'Oui, toujours', 'Oui, avec la photo', 'Seulement pour les mineurs'], a: 0, e: 'Il ne doit demander que ce qui est nécessaire.' },
      { q: 'Noa n\'a pas de réponse après un mois et une relance. Il doit :', o: ['faire une réclamation auprès de la CNIL avec ses preuves', 'publier les données de l\'entreprise', 'abandonner', 'demander les mots de passe des autres'], a: 0, e: 'Démarche citoyenne et responsable.' },
      { q: 'Les métadonnées d\'une photo peuvent révéler :', o: ['le lieu de la prise de vue (GPS)', 'les pensées du photographe', 'le mot de passe du téléphone', 'rien du tout'], a: 0, e: 'D\'où l\'intérêt de les supprimer avant de partager.' },
      { q: 'Où voit-on les métadonnées d\'un fichier ?', o: ['Clic droit → Propriétés', 'Dans la corbeille', 'Dans le nom du fichier uniquement', 'On ne peut pas les voir'], a: 0, e: 'Onglet Détails des propriétés.' },
      { q: 'Le « droit à l\'oubli » correspond au droit :', o: ['à l\'effacement', 'd\'accès', 'de portabilité', 'de vote'], a: 0, e: 'Faire supprimer ses données.' },
    ],
  },
  {
    id: 'snt-traitement', short: 'Traitement des données', icon: 'CSV', color: '#2E9E8F',
    title: 'Thème 1 · Activité 2 : le traitement des données',
    videos: [{ id: 'IJJgcZ2DEs0', t: 'MOOC SNT : Données, comment les manipuler', d: 'padlet SNT', by: 'Padlet de la classe' }],
    html: `
<h3>1. Les formats de données</h3>
<p>Les données sont codées en <b>bits</b> (0 ou 1). Elles sont structurées et stockées dans un fichier dont l'<b>extension</b> indique le <b>format</b>, c'est-à-dire la façon dont les données sont codées (et donc quel logiciel peut l'ouvrir).</p>
<table class="tbl"><tr><th>Catégorie</th><th>Formats</th></tr>
<tr><td>Image</td><td>PNG, JPEG, GIF, BMP</td></tr>
<tr><td>Son</td><td>MP3, WAV, WMA</td></tr>
<tr><td>Vidéo</td><td>MPEG, WEBM, AVI, MP4</td></tr>
<tr><td>Page</td><td>PDF, HTML, PHP</td></tr>
<tr><td>Texte</td><td>TXT, ODT, DOC</td></tr>
<tr><td>Exécutable</td><td>EXE, BAT, BIN</td></tr>
<tr><td>Archive</td><td>ZIP, RAR</td></tr></table>
${B('def', '<b>Interopérabilité</b> : capacité d\'un système à fonctionner avec d\'autres systèmes, sans restriction d\'accès. Des formats standards permettent d\'échanger des données entre programmes.')}
<h3>2. Représenter les données</h3>
<p>Les données sont rangées dans des <b>tables</b> (tableaux) ou des listes. Un <b>tableur</b> (Excel, LibreOffice Calc) permet de les structurer, les traiter et les représenter : courbes, histogrammes (barres), diagrammes circulaires, nuages de points…</p>
<h3>3. Manipuler une table : l'exemple de data.gouv.fr</h3>
<ul><li>Fichier « temps de parole des hommes et des femmes à la télévision et à la radio » au format <b>CSV</b> (valeurs séparées par un <b>séparateur</b>, ici la virgule).</li>
<li>Ouvert directement, tout est dans une seule colonne : il faut l'<b>importer</b> (Données → À partir du texte) en précisant le séparateur.</li></ul>
${B('def', '<b>Descripteur</b> : mot ou groupe de mots qui caractérise une information de la table (c\'est l\'en-tête d\'une colonne : chaîne, année, heure, taux d\'expression des femmes…). Chaque ligne est un <b>objet</b> (un enregistrement), chaque colonne un descripteur, chaque case une <b>valeur</b>.')}
<p>L'outil <b>Filtrer</b> (et <b>Trier</b>) permet de ne garder que certaines lignes ou de classer les valeurs, par exemple pour trouver les 3 meilleurs et les 3 plus mauvais scores.</p>`,
    cards: [
      ['Extension d\'un fichier', 'Indique son format, donc la façon dont les données sont codées'],
      ['Interopérabilité', 'Capacité de systèmes différents à fonctionner ensemble et à échanger des données'],
      ['Descripteur', 'En-tête de colonne qui caractérise une information de la table'],
      ['CSV', 'Format texte de table : valeurs séparées par un séparateur (virgule, point-virgule)'],
      ['Tableur', 'Logiciel pour structurer, traiter et représenter des données (Excel, Calc)'],
      ['Filtrer', 'Ne garder que les lignes qui respectent une condition'],
      ['Formats d\'image', 'PNG, JPEG, GIF, BMP'],
      ['Formats d\'archive', 'ZIP, RAR'],
    ],
    qcm: [
      { q: 'MP3 est un format de :', o: ['son', 'image', 'vidéo', 'archive'], a: 0, e: 'Comme WAV et WMA.' },
      { q: 'ZIP est un format :', o: ['d\'archive', 'd\'image', 'exécutable', 'de son'], a: 0, e: 'Comme RAR : il regroupe et compresse des fichiers.' },
      { q: 'L\'extension d\'un fichier indique :', o: ['son format', 'son auteur', 'sa date de création', 'son mot de passe'], a: 0, e: 'Elle dit comment les données sont codées.' },
      { q: 'L\'interopérabilité, c\'est :', o: ['la capacité de systèmes différents à fonctionner ensemble', 'la vitesse d\'Internet', 'le chiffrement des données', 'la suppression des métadonnées'], a: 0, e: 'Grâce à des formats standards.' },
      { q: 'Dans une table de données, un descripteur est :', o: ['l\'en-tête d\'une colonne', 'une ligne', 'une case vide', 'le nom du fichier'], a: 0, e: 'Ex : « chaîne », « année », « heure ».' },
      { q: 'Dans un fichier CSV, les valeurs sont :', o: ['séparées par un séparateur (virgule…)', 'dessinées', 'compressées en ZIP', 'chiffrées'], a: 0, e: 'CSV = Comma-Separated Values.' },
      { q: 'Pour ne garder que les lignes d\'une chaîne de télé, on utilise :', o: ['un filtre', 'une archive', 'les métadonnées', 'une extension'], a: 0, e: 'Outil Filtrer du tableur.' },
      { q: 'Les données informatiques sont codées en :', o: ['bits (0 ou 1)', 'lettres', 'couleurs', 'décimales'], a: 0, e: 'Le bit est un chiffre binaire.' },
    ],
  },
  {
    id: 'snt-cloud', short: 'Le cloud', icon: 'NET', color: '#3D8BD9',
    title: 'Thème 1 · Activité 3 : le cloud (avec la correction)',
    videos: [{ id: '5YawCCUxa_E', t: 'Qu\'est-ce que le cloud ?', d: 'padlet SNT', by: 'Padlet de la classe' }, { id: 'iiHxCX76bYU', t: 'L\'impact des clouds sur l\'environnement (RTS)', d: 'padlet SNT', by: 'Padlet de la classe' }],
    html: `
<h3>1. Qu'est-ce que le cloud ?</h3>
${B('def', '<b>Cloud</b> = « nuage » en anglais : des ressources informatiques accessibles <b>par un réseau</b> (stockage, logiciels, puissance de calcul). Les données ne sont pas dans un nuage immatériel : elles sont sur des <b>supports physiques</b> (disques, SSD), dans des <b>serveurs</b> regroupés dans des <b>centres de données</b> (data centers).')}
<ul><li><b>Avantages</b> : accéder à ses fichiers depuis plusieurs appareils, les partager en choisissant les droits (lecture ou modification).</li>
<li><b>Limites</b> : l'accès dépend du réseau et du service ; pannes, erreurs ou suppressions restent possibles → garder une <b>sauvegarde indépendante</b>.</li></ul>
<h3>2. Comparer les offres gratuites (nov. 2026)</h3>
<table class="tbl"><tr><th></th><th>Google Drive</th><th>OneDrive</th><th>Proton Drive</th></tr>
<tr><td>Gratuit</td><td>15 Go (partagés avec Gmail/Photos)</td><td>5 Go</td><td>5 Go</td></tr>
<tr><td>Édition en ligne</td><td>Docs, Sheets, Slides</td><td>Word, Excel, PowerPoint web</td><td>Proton Docs et Sheets</td></tr>
<tr><td>Confidentialité</td><td>chiffrement</td><td>chiffrement</td><td>chiffrement <b>de bout en bout</b></td></tr></table>
<p>Tous permettent le partage par lien et l'accès web, ordinateur et mobile. Les quotas peuvent changer.</p>
<h3>3. Synchronisation, partage, sauvegarde</h3>
<ul><li><b>Synchronisation</b> : répercute les modifications entre appareils (documents, photos, vidéos, notes, contacts, agendas, courriels…). Hors connexion, les changements partent après reconnexion ; si deux copies sont modifiées, il peut y avoir des <b>conflits</b>.</li>
<li><b>Partage</b> : fixe qui peut <b>lire</b> ou <b>modifier</b>. <b>Coédition</b> : modifier un document à plusieurs en même temps.</li></ul>
${B('warn', 'La synchronisation <b>ne remplace pas une sauvegarde</b> : une erreur ou une suppression se propage sur tous les appareils. Une sauvegarde garde une <b>copie indépendante</b>, récupérable après un incident.')}
<h3>4. Consommation des centres de données</h3>
<table class="tbl"><tr><th>Année</th><th>Électricité</th><th>Part mondiale</th></tr>
<tr><td>2024</td><td>≈ 415 TWh</td><td>≈ 1,5 %</td></tr>
<tr><td>2025</td><td>≈ 485 TWh</td><td>—</td></tr>
<tr><td>2030 (projection)</td><td>≈ 950 TWh</td><td>≈ 3 %</td></tr></table>
${B('ex', 'De 2025 à 2030 : hausse de 950 − 485 = <b>465 TWh</b> ; facteur 950 / 485 ≈ <b>1,96</b> ; hausse ≈ <b>96 %</b>. On ne peut pas prolonger cette évolution mécaniquement (jusqu\'en 2049 par exemple) : une projection repose sur des hypothèses. 1 TWh = 1 milliard de kWh. Ces chiffres ne concernent que les data centers, pas tout le numérique (appareils, réseaux).')}
<p>Les deux grands postes de consommation : les <b>équipements informatiques</b> (serveurs, stockage, réseau) et le <b>refroidissement</b>.</p>
<h3>5. Réduire son impact</h3>
<ul><li>Faire durer ses appareils (réparer, acheter reconditionné) : la fabrication pèse lourd.</li>
<li>Baisser la qualité vidéo, désactiver la lecture automatique, préférer l'audio.</li>
<li>Préférer Ethernet ou Wi-Fi, limiter les transferts et synchronisations inutiles.</li>
<li>Éviter les doublons inutiles, éteindre les équipements.</li></ul>
<p>Outil : <a href="https://impactco2.fr/outils/usagenumerique" target="_blank" rel="noopener">simulateur Impact CO2</a>.</p>`,
    cards: [
      ['Où sont réellement les données du cloud ?', 'Sur des disques dans des serveurs, regroupés dans des centres de données'],
      ['Avantages du cloud', 'Accès depuis plusieurs appareils, partage avec des droits choisis'],
      ['Synchronisation vs sauvegarde', 'La synchro répercute aussi les erreurs ; la sauvegarde garde une copie indépendante'],
      ['Chiffrement de bout en bout', 'Seuls l\'expéditeur et le destinataire peuvent lire les données (Proton Drive)'],
      ['Conso des data centers en 2024', '≈ 415 TWh, environ 1,5 % de l\'électricité mondiale'],
      ['Projection 2030', '≈ 950 TWh, environ 3 %'],
      ['2 grands postes de consommation d\'un data center', 'Les équipements informatiques et le refroidissement'],
      ['1 TWh', '1 milliard de kWh'],
    ],
    qcm: [
      { q: 'Les données stockées « dans le cloud » se trouvent :', o: ['sur des disques dans des centres de données', 'dans les nuages du ciel', 'uniquement sur ton téléphone', 'nulle part'], a: 0, e: 'Le nuage est une image : ce sont des serveurs physiques.' },
      { q: 'Pourquoi la synchronisation ne remplace-t-elle pas une sauvegarde ?', o: ['Une suppression se propage sur tous les appareils', 'Elle est trop lente', 'Elle est payante', 'Elle ne marche que sur ordinateur'], a: 0, e: 'Seule une copie indépendante permet de récupérer après un incident.' },
      { q: 'Quel service propose le chiffrement de bout en bout ?', o: ['Proton Drive', 'Google Drive', 'OneDrive', 'aucun'], a: 0, e: 'D\'après le tableau de l\'activité.' },
      { q: 'Espace gratuit de Google Drive :', o: ['15 Go partagés avec Gmail et Photos', '5 Go', '1 To', 'illimité'], a: 0, e: 'OneDrive et Proton Drive : 5 Go.' },
      { q: 'Consommation des data centers en 2030 (projection) :', o: ['≈ 950 TWh', '≈ 415 TWh', '≈ 485 TWh', '≈ 50 TWh'], a: 0, e: 'Environ 3 % de l\'électricité mondiale.' },
      { q: 'De 485 à 950 TWh, le facteur multiplicatif est environ :', o: ['1,96', '0,51', '465', '96'], a: 0, e: '950 / 485 ≈ 1,96 (soit +96 %).' },
      { q: 'Les deux grands postes de consommation d\'un data center :', o: ['équipements informatiques et refroidissement', 'éclairage et chauffage', 'ascenseurs et parkings', 'imprimantes et écrans'], a: 0, e: 'Il faut évacuer la chaleur des serveurs.' },
      { q: 'Quel geste réduit l\'impact du numérique ?', o: ['Garder son téléphone plus longtemps', 'Regarder les vidéos en 4K partout', 'Activer la lecture automatique', 'Multiplier les copies inutiles'], a: 0, e: 'La fabrication des appareils pèse beaucoup.' },
      { q: 'Peut-on prolonger la hausse 2025-2030 jusqu\'en 2049 ?', o: ['Non, une projection repose sur des hypothèses qui changent', 'Oui, c\'est certain', 'Oui, il suffit de multiplier par 2', 'Non, car les data centers fermeront'], a: 0, e: 'Une projection n\'est pas une certitude.' },
    ],
  },
  {
    id: 'snt-internet', short: 'Internet : histoire', icon: 'WWW', color: '#C2410C',
    title: 'Thème 2 · Activité 1 : Internet, les repères historiques',
    html: `
<p><b>Problématique</b> : comment est-on passé de quelques ordinateurs reliés à un réseau mondial utilisé par des milliards de personnes ?</p>
<h3>1. Les origines</h3>
<ul><li>Fin des années 1960 : des chercheurs américains veulent faire communiquer des ordinateurs éloignés. Projet <b>ARPANET</b>, financé par une agence du ministère de la Défense des <b>États-Unis</b>.</li>
<li><b>1969</b> : première communication sur ARPANET, entre <b>universités et centres de recherche</b> (UCLA et Stanford).</li>
<li><b>1971</b> : en France, le projet <b>Cyclades</b> (Louis Pouzin) contribue aux recherches sur les réseaux.</li>
<li><b>1983</b> : ARPANET adopte les protocoles <b>TCP/IP</b>.</li></ul>
${B('def', '<b>Protocole</b> : ensemble de règles de communication communes. Grâce à TCP/IP, des réseaux <b>différents</b> peuvent s\'interconnecter : c\'est le « réseau des réseaux », <b>Internet</b>.')}
<h3>2. Internet n'est pas le Web</h3>
<ul><li><b>Internet</b> : le réseau qui relie les machines (câbles, routeurs, protocole IP).</li>
<li><b>Le Web</b> (World Wide Web) : un <b>service</b> d'Internet, des pages reliées par des <b>liens hypertextes</b> (le courrier électronique est un autre service).</li>
<li>Le Web est inventé par <b>Tim Berners-Lee</b> en <b>1989</b> au <b>CERN</b> (Genève). En <b>1993</b>, le CERN met le Web dans le <b>domaine public</b> (libre et gratuit), ce qui facilite sa diffusion.</li></ul>
<h3>3. Frise</h3>
<table class="tbl"><tr><th>Date</th><th>Événement</th></tr>
<tr><td>1969</td><td>1re communication sur ARPANET</td></tr>
<tr><td>1971</td><td>Projet Cyclades (France)</td></tr>
<tr><td>1983</td><td>ARPANET passe à TCP/IP</td></tr>
<tr><td>1989</td><td>Invention du Web (Tim Berners-Lee, CERN)</td></tr>
<tr><td>1993</td><td>Le Web passe dans le domaine public</td></tr></table>
<p>Ressources du padlet : <a href="https://www.radiofrance.fr/franceculture/arpanet-l-ancetre-d-internet-a-50-ans-1234941" target="_blank" rel="noopener">Arpanet a 50 ans (France Culture)</a> · <a href="https://home.cern/fr/science/computing/birth-web/" target="_blank" rel="noopener">La naissance du Web (CERN)</a> · <a href="https://ressources.numeres.net/id-57" target="_blank" rel="noopener">vidéo d'introduction</a> · <a href="https://numeres.net/9782206103389/res/9782206103389-ht5-snt-03/index.html" target="_blank" rel="noopener">Je teste mes connaissances</a>.</p>`,
    cards: [
      ['ARPANET', 'Ancêtre d\'Internet, projet américain financé par la Défense (1969)'],
      ['Cyclades', 'Projet français de réseau lancé en 1971'],
      ['TCP/IP', 'Protocoles adoptés par ARPANET en 1983 : règles communes pour relier des réseaux différents'],
      ['Protocole', 'Ensemble de règles de communication communes'],
      ['Internet vs Web', 'Internet = le réseau ; le Web = un service d\'Internet (pages et liens)'],
      ['Inventeur du Web', 'Tim Berners-Lee, 1989, au CERN'],
      ['1993', 'Le CERN met le Web dans le domaine public'],
    ],
    qcm: [
      { q: 'La première communication sur ARPANET a lieu en :', o: ['1969', '1983', '1989', '1993'], a: 0, e: 'Entre universités américaines (UCLA, Stanford).' },
      { q: 'ARPANET a été développé :', o: ['aux États-Unis', 'en France', 'en Suisse', 'au Japon'], a: 0, e: 'Financé par le ministère de la Défense américain.' },
      { q: 'ARPANET adopte TCP/IP en :', o: ['1983', '1969', '1971', '2001'], a: 0, e: 'Le 1er janvier 1983.' },
      { q: 'Qui a inventé le Web ?', o: ['Tim Berners-Lee', 'Bill Gates', 'Louis Pouzin', 'Steve Jobs'], a: 0, e: 'En 1989, au CERN.' },
      { q: 'Le Web a été inventé :', o: ['au CERN', 'à la NASA', 'chez Google', 'à l\'ARPA'], a: 0, e: 'Le CERN, à Genève.' },
      { q: 'Quelle décision de 1993 a facilité la diffusion du Web ?', o: ['Le CERN l\'a mis dans le domaine public', 'Il est devenu payant', 'Il a été interdit en Europe', 'Il a fusionné avec ARPANET'], a: 0, e: 'Libre et gratuit pour tous.' },
      { q: 'Le Web est :', o: ['un service qui utilise Internet', 'un autre nom d\'Internet', 'un câble sous-marin', 'un protocole de 1969'], a: 0, e: 'Internet est le réseau ; le Web, les e-mails… sont des services.' },
      { q: 'Pourquoi des règles communes (protocoles) sont-elles indispensables ?', o: ['Pour que des réseaux différents puissent communiquer', 'Pour rendre Internet payant', 'Pour accélérer les ordinateurs', 'Pour supprimer les virus'], a: 0, e: 'TCP/IP permet l\'interconnexion des réseaux.' },
      { q: 'Le projet français Cyclades date de :', o: ['1971', '1989', '1999', '1959'], a: 0, e: 'Il a contribué aux recherches sur les réseaux.' },
    ],
  },
  {
    id: 'snt-python', short: 'Python', icon: 'PY', color: '#3776AB',
    title: 'Parcours d\'apprentissage Python',
    html: `
<p>Un <b>algorithme</b> est une suite d'instructions précises pour réaliser une tâche. Un <b>programme</b> est sa traduction dans un langage que l'ordinateur exécute, ici <b>Python 3</b>. Pour t'entraîner sans rien installer : <a href="https://basthon.fr/" target="_blank" rel="noopener">Basthon</a> (bac à sable du padlet).</p>
<h3>1. Afficher et stocker</h3>
<pre class="code">print("Bonjour")          # affiche un message
nb_photos = 12            # affectation : nom = valeur
nb_photos = nb_photos + 3 # mise à jour : 15</pre>
<p>Choisir des noms clairs (sans espace ni accent, ne commençant pas par un chiffre).</p>
<h3>2. Calculer et demander</h3>
<table class="tbl"><tr><th>Opération</th><th>Python</th><th>Exemple</th></tr>
<tr><td>+ − ×</td><td><code>+ - *</code></td><td><code>3 * 4</code> → 12</td></tr>
<tr><td>Division</td><td><code>/</code></td><td><code>7 / 2</code> → 3.5</td></tr>
<tr><td>Quotient entier</td><td><code>//</code></td><td><code>125 // 60</code> → 2</td></tr>
<tr><td>Reste</td><td><code>%</code></td><td><code>125 % 60</code> → 5</td></tr>
<tr><td>Puissance</td><td><code>**</code></td><td><code>2 ** 3</code> → 8</td></tr></table>
<pre class="code">age = int(input("Ton âge ? "))  # input() renvoie du TEXTE, int() le change en nombre</pre>
<h3>3. Conditions</h3>
<pre class="code">if lum &lt; 100:
    print("sombre")
elif lum &lt; 500:
    print("normal")
else:
    print("lumineux")</pre>
<p>Une comparaison (<code>&lt; &gt; &lt;= &gt;= == !=</code>) donne un <b>booléen</b> : <code>True</code> ou <code>False</code>. On combine avec <code>and</code>, <code>or</code>, <code>not</code>. Attention : <code>=</code> affecte, <code>==</code> compare. Le bloc est défini par l'<b>indentation</b> (4 espaces) après les <b>:</b>.</p>
<h3>4. Boucles</h3>
<pre class="code">total = 0                 # initialiser avant la boucle
for numero in range(3):   # numero vaut 0, 1, 2
    total = total + 5
print(total)              # 15

compteur = 3
while compteur &gt; 0:       # condition testée avant chaque tour
    compteur = compteur - 1</pre>
${B('warn', '<b>Pièges</b> : oublier les <b>:</b>, mauvaise indentation, oublier <code>int()</code> autour d\'<code>input()</code>, <code>range(3)</code> s\'arrête à <b>2</b>, une boucle <code>while</code> dont la condition reste vraie ne s\'arrête jamais.')}`,
    cards: [
      ['Algorithme', 'Suite d\'instructions précises pour réaliser une tâche'],
      ['print()', 'Affiche un message ou une valeur'],
      ['input()', 'Demande une saisie ; renvoie toujours du texte'],
      ['int()', 'Transforme un texte en nombre entier'],
      ['= et ==', '= affecte une valeur ; == compare deux valeurs'],
      ['range(3)', 'Donne 0, 1, 2'],
      ['17 // 5 et 17 % 5', '3 (quotient) et 2 (reste)'],
      ['Booléen', 'Valeur True ou False (résultat d\'une comparaison)'],
      ['Bloc en Python', 'Défini par l\'indentation après les deux-points'],
    ],
    qcm: [
      { q: 'Que vaut <code>17 // 5</code> ?', o: ['3', '2', '3.4', '85'], a: 0, e: '// donne le quotient entier.' },
      { q: 'Que vaut <code>17 % 5</code> ?', o: ['2', '3', '3.4', '0'], a: 0, e: '% donne le reste : 17 = 5 × 3 + 2.' },
      { q: '<code>range(4)</code> fournit :', o: ['0, 1, 2, 3', '1, 2, 3, 4', '0, 1, 2, 3, 4', '4'], a: 0, e: 'On commence à 0 et on s\'arrête avant 4.' },
      { q: 'Pourquoi écrire <code>int(input(...))</code> ?', o: ['input() renvoie du texte, int() le convertit en nombre', 'Pour afficher plus vite', 'Pour arrondir', 'Ce n\'est jamais utile'], a: 0, e: 'Sinon "3" + "4" donnerait "34".' },
      { q: 'Après <code>x = 5</code> puis <code>x = x + 2</code>, x vaut :', o: ['7', '5', '2', '52'], a: 0, e: 'On remplace x par 5 + 2.' },
      { q: 'Quel symbole compare deux valeurs ?', o: ['==', '=', ':', '//'], a: 0, e: '= sert à affecter.' },
      { q: '<code>3 &gt; 5</code> vaut :', o: ['False', 'True', '-2', 'une erreur'], a: 0, e: 'Une comparaison donne un booléen.' },
      { q: 'Avec <code>total = 0</code> puis <code>for i in range(3): total = total + 4</code>, total vaut :', o: ['12', '4', '0', '16'], a: 0, e: '3 tours de +4.' },
      { q: 'En Python, un bloc (if, for, while) est délimité par :', o: ['l\'indentation après les deux-points', 'des accolades', 'des parenthèses', 'le mot end'], a: 0, e: '4 espaces par niveau.' },
      { q: 'Que fait <code>elif</code> ?', o: ['Teste une autre condition si la précédente est fausse', 'Termine le programme', 'Répète une instruction', 'Affiche un texte'], a: 0, e: 'Contraction de « else if ».' },
    ],
  },
];

// ================= SVT (d'après svtformysteries.wordpress.com, articles 2C 2026-2027) =================
const SVT_CH = [
  {
    id: 'svt-microbiote', short: 'Microbiotes & santé', icon: 'Mi', color: '',
    title: 'Chapitre 1 : microbiotes et santé',
    html: `
<h3>1. Définitions</h3>
${B('def', '<b>Microbiote</b> : ensemble des micro-organismes (bactéries, archées, champignons/levures, protozoaires) et des virus qui vivent <b>sur et dans</b> le corps humain. On en connaît 7 en 2026 : intestinal (le plus important), buccal, cutané (peau), pulmonaire, génital (vaginal, utérin), mammaire, cérébral.<br><b>Dysbiose</b> : composition déséquilibrée, altérée du microbiote. Elle est <b>corrélée</b> à des maladies (diabète de type 2, obésité, maladies cardiovasculaires, neurodégénératives, dépression, certains cancers…).')}
<h3>2. Un microbiote qui varie</h3>
<ul><li><b>Selon l'endroit du corps</b> : chaque zone a ses espèces (<i>E. coli</i> dans l'intestin, <i>Staphylococcus</i> sur la peau). Sur la peau, les replis humides (aisselle) et les zones sèches (front) n'ont pas les mêmes bactéries : chaque espèce a sa <b>niche écologique</b> (humidité, température, pH…).</li>
<li><b>Selon l'individu</b> : il est <b>unique</b>, comme une empreinte digitale. Sur environ 400 espèces par personne, seul ⅓ est commun d'une personne à l'autre ; il existe un socle de 15 à 20 espèces présentes chez tous.</li>
<li><b>En nombre</b> : 420 g de bactéries dans le côlon × 9,2 × 10¹⁰ bactéries/g ≈ <b>38 × 10¹² bactéries</b>, du même ordre que nos 30 × 10¹² cellules humaines.</li>
<li><b>Selon l'âge</b> : il se met en place à la <b>naissance</b>. Voie basse → bactéries vaginales de la mère (<i>Lactobacillus</i>) ; césarienne → bactéries de la peau (staphylocoques). Nourrisson : beaucoup de <i>Bifidobacterium</i> (lait) ; vers 3 ans, avec la diversification alimentaire, il ressemble à celui de l'adulte.</li>
<li><b>Selon l'alimentation</b> : changer de régime (carné ↔ végétarien) modifie la diversité en <b>quelques jours</b>, de façon <b>réversible</b>. Les <b>antibiotiques</b> réduisent la diversité et peuvent provoquer une dysbiose.</li></ul>
<h3>3. Les rôles du microbiote intestinal</h3>
${B('ex', '<b>Nutrition (souris axéniques = sans microbes)</b> : une souris qui reçoit le microbiote d\'une personne obèse stocke plus de graisse (+10 %) que celle qui reçoit le microbiote d\'une personne mince, avec le <b>même régime</b>. Après coélevage, le microbiote « mince » remplace en partie l\'autre et la souris perd de la graisse. → Le microbiote <b>cause</b> une différence de stockage des graisses.')}
${B('ex', '<b>Défense</b> : <i>Clostridium difficile</i> provoque des colites graves, souvent après un traitement antibiotique (4 % des gens en sont porteurs sains). Les antibiotiques détruisent le microbiote normal et laissent la place au pathogène ; une <b>transplantation fécale</b> d\'un microbiote sain le bloque durablement : <b>effet barrière</b> (compétition pour l\'espace et les ressources).<br><b>Inflammation</b> : la bactérie <i>Faecalibacterium prausnitzii</i>, absente chez les malades de Crohn, réduit l\'inflammation chez la souris : effet <b>anti-inflammatoire</b>, régulation du système immunitaire.')}
<p>Le microbiote participe aussi à la <b>digestion</b> (90 % de nos enzymes intestinales sont bactériennes) et dialogue avec le <b>système nerveux</b>. Ces expériences de <b>transfert</b> prouvent un lien de <b>cause à effet</b>, pas seulement une corrélation.</p>
<h3>4. Symbiose</h3>
${B('def', '<b>Symbiose</b> (grec <i>sun</i> = avec, <i>bios</i> = vie) : association étroite et durable entre 2 organismes.<br><b>Mutualisme</b> : bénéfices réciproques (« gagnant-gagnant »). <b>Commensalisme</b> : favorable à l\'un, neutre pour l\'autre. Un hôte peut héberger un partenaire mutualiste, commensal… ou un parasite.')}
<p>Les microbes du microbiote sont en <b>compétition</b> pour l'espace et la nourriture (dans l'intestin, milieu sans dioxygène où se font des fermentations). Certains microbes normalement bénins peuvent devenir pathogènes si le système immunitaire s'affaiblit.</p>
<h3>5. Les fibres végétales</h3>
<ul><li><b>Quoi ?</b> Des sucres complexes à longues chaînes (paroi des cellules végétales), que nos propres cellules intestinales ne savent <b>pas digérer</b>.</li>
<li><b>Où ?</b> Légumes, légumineuses (lentilles, pois, haricots), fruits, oléagineux (noix, amandes), céréales complètes. Les Français en mangent ≈ <b>17,5 g/jour</b> au lieu de <b>30 g</b> (ANSES).</li>
<li><b>Pourquoi ?</b> Nos bactéries les découpent en chaîne : plus on mange de fibres, plus le microbiote est <b>diversifié</b> (signe de bonne santé). Leur dégradation produit des <b>AGCC</b> (acides gras à chaîne courte : acétate, propionate, butyrate) qui nourrissent la paroi de l'intestin, limitent l'inflammation, donnent la satiété et protègent du cancer du côlon. Les fibres facilitent aussi le transit.</li></ul>
<h3>6. Fiabilité d'une source</h3>
<p>Une vidéo TikTok ou un témoignage n'ont pas la valeur d'une étude. La <b>pyramide de la preuve</b> classe les sources : opinions et témoignages en bas ; études de cas, puis études d'observation ; essais contrôlés randomisés ; au sommet, les <b>méta-analyses</b> (synthèse de nombreuses études). Une <b>corrélation</b> (deux choses qui varient ensemble) n'est pas une <b>causalité</b>.</p>
<p>Pour aller plus loin : la séquençage haut débit de l'ADN a permis d'identifier plus de 4000 espèces dans l'intestin, alors que la plupart ne se cultivent pas en laboratoire.</p>`,
    cards: [
      ['Microbiote', 'Ensemble des micro-organismes et virus qui vivent sur et dans le corps'],
      ['Dysbiose', 'Déséquilibre de la composition du microbiote, corrélé à des maladies'],
      ['Niche écologique', 'Conditions (humidité, pH, température…) dont une espèce a besoin pour se développer'],
      ['Nombre de bactéries intestinales', '≈ 38 × 10¹² : même ordre que nos cellules (≈ 30 × 10¹²)'],
      ['Naissance par voie basse / césarienne', 'Bactéries vaginales de la mère (Lactobacillus) / bactéries de la peau'],
      ['Effet de l\'alimentation sur le microbiote', 'Rapide (quelques jours) et réversible'],
      ['Souris axénique', 'Souris élevée sans aucun micro-organisme'],
      ['Transplantation fécale', 'Transfert d\'un microbiote sain pour corriger une dysbiose (ex : C. difficile)'],
      ['Mutualisme / commensalisme', 'Bénéfice pour les deux / bénéfice pour l\'un, neutre pour l\'autre'],
      ['AGCC', 'Acides gras à chaîne courte produits par les bactéries à partir des fibres : protègent l\'intestin'],
      ['Apport en fibres', '≈ 17,5 g/jour en France, 30 g recommandés'],
    ],
    qcm: [
      { q: 'Le microbiote humain est composé :', o: ['de micro-organismes et de virus vivant sur et dans le corps', 'uniquement de bactéries pathogènes', 'de nos propres cellules intestinales', 'uniquement de virus'], a: 0, e: 'Bactéries, archées, champignons, protozoaires et virus.' },
      { q: 'Une dysbiose est :', o: ['un déséquilibre du microbiote', 'une bactérie bénéfique', 'un antibiotique', 'une fibre végétale'], a: 0, e: 'Elle est corrélée à de nombreuses maladies.' },
      { q: 'Un bébé né par césarienne reçoit surtout des bactéries :', o: ['de la peau de la mère', 'vaginales de la mère', 'du lait en poudre', 'aucune'], a: 0, e: 'Par voie basse : bactéries vaginales (Lactobacillus).' },
      { q: 'Changer de régime alimentaire pendant 4 jours :', o: ['modifie vite le microbiote, de façon réversible', 'ne change rien', 'change le microbiote pour toujours', 'détruit tout le microbiote'], a: 0, e: 'La diversité revient à sa valeur de départ après le retour au régime habituel.' },
      { q: 'Pourquoi utiliser des souris axéniques ?', o: ['Elles n\'ont aucun microbe : on peut tester l\'effet d\'un microbiote transféré', 'Elles sont plus grosses', 'Elles digèrent mieux les fibres', 'Elles résistent aux antibiotiques'], a: 0, e: 'Seul le microbiote transféré change entre les lots.' },
      { q: 'La souris qui reçoit le microbiote d\'une personne obèse :', o: ['stocke plus de graisse, avec le même régime', 'maigrit', 'ne change pas', 'meurt'], a: 0, e: 'Le microbiote cause une différence de stockage des graisses.' },
      { q: 'Contre Clostridium difficile, la transplantation fécale :', o: ['restaure un microbiote qui bloque durablement la bactérie', 'tue toutes les bactéries', 'remplace les antibiotiques par des vaccins', 'n\'a aucun effet'], a: 0, e: 'Effet barrière par compétition pour l\'espace et les ressources.' },
      { q: 'Une association étroite où les deux partenaires sont gagnants est :', o: ['un mutualisme', 'un commensalisme', 'un parasitisme', 'une dysbiose'], a: 0, e: 'Le mutualisme est une forme de symbiose.' },
      { q: 'Les fibres végétales :', o: ['ne sont pas digérées par nos cellules, mais par nos bactéries', 'sont digérées par nos enzymes humaines', 'sont des protéines', 'nuisent au microbiote'], a: 0, e: 'Les bactéries les découpent et produisent des AGCC protecteurs.' },
      { q: 'Combien de fibres faudrait-il manger par jour ?', o: ['30 g', '17,5 g', '3 g', '300 g'], a: 0, e: 'Les Français n\'en mangent que 17,5 g environ.' },
      { q: 'En haut de la pyramide de la preuve, on trouve :', o: ['les méta-analyses', 'les témoignages', 'les vidéos TikTok', 'les opinions d\'experts'], a: 0, e: 'Elles font la synthèse de nombreuses études.' },
      { q: 'Le nombre de bactéries intestinales est :', o: ['du même ordre que le nombre de nos cellules', '1000 fois plus petit', '1 million de fois plus grand', 'nul'], a: 0, e: '≈ 38 × 10¹² bactéries pour ≈ 30 × 10¹² cellules.' },
    ],
  },
  {
    id: 'svt-pathogenes', short: 'Agents pathogènes', icon: 'Pa', color: '',
    title: 'Chapitre 2 : agents pathogènes et maladies vectorielles',
    html: `
<h3>1. Agents pathogènes et transmission</h3>
${B('def', '<b>Agent pathogène</b> : virus, certaines bactéries ou certains eucaryotes (ex : protozoaires) qui vivent aux dépens d\'un <b>hôte</b> en lui causant des symptômes (ils le rendent malade).<br><b>Vecteur</b> : être vivant (souvent un insecte) qui transmet le pathogène d\'un hôte à un autre ; il est indispensable au pathogène (maturation, multiplication).<br><b>Réservoir</b> : population (humaine ou animale, malade ou non) qui héberge le pathogène.')}
<ul><li><b>Transmission directe</b> : contact entre personnes ou par le milieu (air, eau).</li>
<li><b>Transmission vectorielle</b> : par un vecteur biologique, comme un moustique.</li></ul>
<table class="tbl"><tr><th>Maladie</th><th>Pathogène</th><th>Vecteur</th></tr>
<tr><td>Paludisme</td><td><i>Plasmodium</i> (eucaryote)</td><td>moustique <b>anophèle femelle</b></td></tr>
<tr><td>Dengue</td><td>virus</td><td>moustique <b>Aedes</b> (tigre)</td></tr></table>
<h3>2. Vocabulaire des épidémies</h3>
<ul><li><b>Épidémie</b> : propagation rapide d'une maladie contagieuse au même moment, au même endroit (épizootie chez les animaux).</li>
<li><b>Pandémie</b> : épidémie à l'échelle mondiale (grippe, Covid-19, variole).</li>
<li><b>Endémie</b> : présence habituelle d'une maladie dans une région.</li>
<li><b>Porteur sain</b> : porte le pathogène sans symptômes mais peut contaminer.</li>
<li><b>Cycle évolutif</b> : succession des étapes de la vie d'un organisme (naissance, croissance, reproduction, mort) ; pour un pathogène, il passe souvent par plusieurs hôtes.</li>
<li><b>Zoonose</b> : maladie qui passe de l'animal à l'humain (ex : Covid-19), favorisée par l'élevage et la déforestation.</li></ul>
<h3>3. Lutter contre les maladies</h3>
${B('prop', 'Connaître le mode de transmission (et le vecteur) permet de choisir les moyens de <b>prophylaxie</b> (prévention).<br><b>Mesures individuelles</b> : hygiène, gestes barrières, moustiquaires, répulsifs, vaccination.<br><b>Mesures collectives</b> : campagnes de vaccination, lutte contre les vecteurs (supprimer les eaux stagnantes), surveillance.')}
<ul><li><b>Vaccin</b> : stimule le système immunitaire adaptatif et sa <b>mémoire</b> pour réagir vite lors d'un second contact.</li>
<li><b>Traitements</b> : médicaments (antibiotiques contre les bactéries, antiviraux, antiparasitaires).</li></ul>
${B('warn', 'Le <b>changement climatique</b> étend l\'aire de répartition de certains vecteurs (le moustique tigre en France) et donc des maladies hors de leurs zones historiques.')}`,
    cards: [
      ['Agent pathogène', 'Virus, bactérie ou eucaryote qui vit aux dépens d\'un hôte et le rend malade'],
      ['Vecteur', 'Être vivant (souvent un insecte) qui transmet le pathogène d\'un hôte à l\'autre'],
      ['Réservoir', 'Population humaine ou animale qui héberge le pathogène'],
      ['Paludisme', 'Plasmodium, transmis par l\'anophèle femelle'],
      ['Dengue', 'Virus transmis par le moustique Aedes'],
      ['Épidémie / pandémie / endémie', 'Propagation locale rapide / mondiale / présence habituelle dans une région'],
      ['Porteur sain', 'Porte le pathogène sans symptômes, peut contaminer'],
      ['Prophylaxie', 'Ensemble des mesures de prévention'],
      ['Zoonose', 'Maladie transmise de l\'animal à l\'humain'],
      ['Vaccin', 'Stimule la mémoire immunitaire pour réagir vite au 2e contact'],
    ],
    qcm: [
      { q: 'Le paludisme est transmis par :', o: ['l\'anophèle femelle', 'le moustique Aedes', 'l\'eau du robinet', 'la toux'], a: 0, e: 'Le pathogène est Plasmodium, un eucaryote.' },
      { q: 'La dengue est causée par :', o: ['un virus transmis par Aedes', 'une bactérie de l\'eau', 'Plasmodium', 'un champignon'], a: 0, e: 'Le moustique tigre en fait partie.' },
      { q: 'Un vecteur est :', o: ['un être vivant qui transmet le pathogène', 'un médicament', 'un symptôme', 'un vaccin'], a: 0, e: 'Souvent un insecte, indispensable au cycle du pathogène.' },
      { q: 'Une pandémie est :', o: ['une épidémie mondiale', 'une maladie habituelle dans une région', 'une maladie des plantes', 'un porteur sain'], a: 0, e: 'Ex : Covid-19.' },
      { q: 'L\'endémie désigne :', o: ['la présence habituelle d\'une maladie dans une région', 'une épidémie mondiale', 'un vaccin', 'une épidémie animale'], a: 0, e: 'Ex : le paludisme dans certaines zones tropicales.' },
      { q: 'Un porteur sain :', o: ['n\'a pas de symptômes mais peut contaminer', 'est immunisé et ne transmet rien', 'est forcément malade', 'est un moustique'], a: 0, e: 'D\'où la difficulté à contrôler certaines épidémies.' },
      { q: 'Supprimer les eaux stagnantes est une mesure :', o: ['collective de lutte contre les vecteurs', 'de traitement', 'de vaccination', 'inutile'], a: 0, e: 'Les larves de moustiques s\'y développent.' },
      { q: 'Un vaccin agit en :', o: ['stimulant la mémoire du système immunitaire', 'tuant directement les moustiques', 'détruisant le microbiote', 'remplaçant les antibiotiques'], a: 0, e: 'La réponse est plus rapide au second contact.' },
      { q: 'Une zoonose est :', o: ['une maladie passée de l\'animal à l\'humain', 'une maladie des plantes', 'un traitement', 'un vecteur'], a: 0, e: 'Favorisée par l\'élevage et la déforestation.' },
      { q: 'Pourquoi des maladies tropicales arrivent-elles en France ?', o: ['Le changement climatique étend l\'aire des vecteurs', 'Les vaccins ne marchent plus', 'Les moustiques sont plus gros', 'Les pathogènes deviennent des plantes'], a: 0, e: 'Ex : le moustique tigre.' },
    ],
  },
  {
    id: 'svt-procreation', short: 'Procréation & sexualité', icon: 'Pr', color: '',
    title: 'Chapitre 3 : procréation, sexualité et identité sexuelle',
    html: `
<p><b>Problématique</b> : comment se met en place et fonctionne l'appareil reproducteur, et comment les connaissances scientifiques permettent-elles de maîtriser la procréation et de préserver la santé sexuelle ?</p>
${B('def', '<b>Hormone</b> : substance produite par des cellules endocrines, libérée dans le <b>sang</b>, qui agit sur des <b>cellules cibles</b> possédant des récepteurs spécifiques. (À ne pas confondre avec un neuromédiateur comme la dopamine, qui agit localement entre deux neurones.)<br><b>Hormones sexuelles</b> : produites par les gonades : <b>testostérone</b> (testicules), <b>œstrogènes</b> (œstradiol) et <b>progestérone</b> (ovaires).')}
<h3>1. La mise en place du sexe biologique (4 étapes)</h3>
<ol><li><b>Sexe génétique</b> (fécondation) : 46,XX ou 46,XY. Le chromosome Y porte le gène <b>SRY</b>.</li>
<li><b>Sexe gonadique</b> (6e-8e semaine) : la gonade d'abord indifférenciée devient un <b>testicule</b> si SRY s'exprime, sinon un <b>ovaire</b>.</li>
<li><b>Sexe phénotypique</b> (9e-18e semaine) : les testicules fœtaux sécrètent la <b>testostérone</b> (développe les canaux de Wolff en voies génitales masculines) et l'<b>AMH</b> (fait régresser les canaux de Müller). Sans ces hormones (XX), les canaux de Müller deviennent trompes, utérus et vagin.</li>
<li><b>Puberté</b> : forte hausse des hormones sexuelles → caractères sexuels secondaires, production de gamètes, cycles chez la femme.</li></ol>
<p><b>Variations du développement sexuel</b> (personnes intersexes) : chromosomiques (Klinefelter XXY, Turner X0), hormonales, ou insensibilité aux androgènes (XY mais tissus insensibles à la testostérone).</p>
<h3>2. La régulation hormonale</h3>
${B('prop', 'L\'<b>hypothalamus</b> libère la <b>GnRH</b> de façon pulsatile → l\'<b>hypophyse</b> sécrète <b>LH</b> et <b>FSH</b> → elles stimulent les <b>gonades</b> → les hormones sexuelles exercent un <b>rétrocontrôle</b> sur le complexe hypothalamo-hypophysaire.<br><b>Rétrocontrôle négatif</b> : une hausse de l\'hormone fait baisser la sécrétion du régulateur. <b>Positif</b> : une hausse la fait augmenter.')}
<ul><li><b>Chez l'homme (continu)</b> : la LH stimule les cellules de Leydig qui produisent la testostérone ; FSH + testostérone → production continue de spermatozoïdes. Rétrocontrôle <b>négatif permanent</b> → taux stable.</li>
<li><b>Chez la femme (cycle de 28 jours)</b> :
<ul><li><b>Phase folliculaire</b> (J1-J13) : la FSH fait grandir un follicule qui sécrète des œstrogènes ; rétrocontrôle négatif ; l'endomètre s'épaissit.</li>
<li><b>Ovulation</b> (J14) : beaucoup d'œstrogènes → le rétrocontrôle devient <b>positif</b> → <b>pic de LH</b> → ovulation. La glaire cervicale devient perméable.</li>
<li><b>Phase lutéale</b> (J15-J28) : le follicule devient le <b>corps jaune</b> (œstrogènes + <b>progestérone</b>). Sans fécondation il régresse, les hormones chutent → <b>règles</b>.</li></ul></li></ul>
<h3>3. Maîtriser la procréation</h3>
<ul><li><b>Contraceptifs barrières</b> : préservatifs masculin et féminin (<b>seuls à protéger aussi des IST</b>), diaphragme, DIU au cuivre.</li>
<li><b>Contraceptifs hormonaux</b> : pilules, implant, patch, anneau, DIU hormonal. Les hormones de synthèse exercent un <b>rétrocontrôle négatif</b> permanent → pas de pic de LH, <b>pas d'ovulation</b> ; elles épaississent aussi la glaire et limitent le développement de l'endomètre.</li>
<li><b>Contraception d'urgence</b> (jusqu'à 3 à 5 jours selon la molécule) : retarde l'ovulation. <b>IVG</b> médicamenteuse ou instrumentale.</li>
<li><b>AMP</b> (aide médicale à la procréation) en cas d'infertilité : insémination artificielle, <b>FIVETE</b> (fécondation in vitro puis transfert d'embryon), <b>ICSI</b> (un spermatozoïde injecté dans l'ovocyte).</li></ul>
<h3>4. Les IST</h3>
<p>Le vagin a un microbiote protecteur (bactéries lactiques, pH acide). Les IST (bactéries, virus, parasites) se transmettent lors des rapports sexuels, parfois par le sang ou de la mère à l'enfant. Certaines se soignent (chlamydiose, gonorrhée, syphilis), d'autres non (VIH, herpès) ; des vaccins existent (hépatite B, papillomavirus HPV). <b>Préservatif</b> et <b>dépistage</b> (gratuit sans ordonnance pour plusieurs IST avant 26 ans) sont indispensables.</p>
<h3>5. Cerveau, plaisir et identité</h3>
<ul><li>Le plaisir active le <b>circuit de la récompense</b> : des neurones de l'<b>aire tegmentale ventrale</b> libèrent de la <b>dopamine</b> dans le noyau accumbens et le cortex préfrontal. Chez l'humain, les facteurs affectifs, cognitifs (consentement) et culturels comptent beaucoup.</li>
<li><b>Sexe biologique</b> : chromosomes, gonades, hormones, anatomie. <b>Identité de genre</b> : sentiment intime d'être un homme, une femme ou ni l'un ni l'autre (cisgenre si elle correspond au sexe assigné, transgenre sinon). <b>Expression de genre</b> : manière de l'exprimer. <b>Orientation sexuelle</b> : attirance envers autrui.</li></ul>`,
    cards: [
      ['Hormone', 'Substance libérée dans le sang qui agit sur des cellules cibles à récepteurs'],
      ['Gène SRY', 'Sur le chromosome Y : oriente la gonade vers un testicule'],
      ['Rôle de l\'AMH', 'Fait régresser les canaux de Müller chez le fœtus XY'],
      ['Les 4 étapes du sexe biologique', 'Génétique, gonadique, phénotypique, puberté'],
      ['Axe de régulation', 'Hypothalamus (GnRH) → hypophyse (LH, FSH) → gonades → rétrocontrôle'],
      ['Rétrocontrôle négatif', 'Une hausse de l\'hormone fait baisser la sécrétion du régulateur'],
      ['Déclenchement de l\'ovulation', 'Beaucoup d\'œstrogènes → rétrocontrôle positif → pic de LH'],
      ['Corps jaune', 'Follicule après l\'ovulation : sécrète œstrogènes et progestérone'],
      ['Action de la pilule', 'Rétrocontrôle négatif permanent : pas de pic de LH, pas d\'ovulation'],
      ['Seul contraceptif qui protège des IST', 'Le préservatif'],
      ['Circuit de la récompense', 'Neurones de l\'aire tegmentale ventrale qui libèrent de la dopamine'],
      ['Identité de genre', 'Sentiment intime d\'être un homme, une femme, ou en dehors de cette binarité'],
    ],
    qcm: [
      { q: 'Le gène SRY se trouve sur :', o: ['le chromosome Y', 'le chromosome X', 'tous les chromosomes', 'l\'ADN des mitochondries'], a: 0, e: 'Il oriente la gonade vers un testicule.' },
      { q: 'Sans gène SRY fonctionnel, la gonade devient :', o: ['un ovaire', 'un testicule', 'un utérus', 'rien'], a: 0, e: 'C\'est le sexe gonadique (6e-8e semaine).' },
      { q: 'L\'AMH sécrétée par le testicule fœtal :', o: ['fait régresser les canaux de Müller', 'développe l\'utérus', 'déclenche l\'ovulation', 'produit des ovocytes'], a: 0, e: 'La testostérone, elle, développe les canaux de Wolff.' },
      { q: 'Quelle glande sécrète la LH et la FSH ?', o: ['L\'hypophyse', 'L\'hypothalamus', 'L\'ovaire', 'Le testicule'], a: 0, e: 'Sous l\'action de la GnRH de l\'hypothalamus.' },
      { q: 'L\'ovulation est déclenchée par :', o: ['un pic de LH', 'une chute de FSH', 'la progestérone seule', 'les règles'], a: 0, e: 'Dû au rétrocontrôle positif des œstrogènes à forte dose.' },
      { q: 'Un rétrocontrôle négatif signifie :', o: ['une hausse de l\'hormone fait baisser la sécrétion du régulateur', 'une hausse entraîne une hausse', 'l\'hormone n\'a aucun effet', 'le cycle s\'arrête'], a: 0, e: 'Il maintient un taux stable (ex : testostérone).' },
      { q: 'Après l\'ovulation, le follicule devient :', o: ['le corps jaune', 'l\'endomètre', 'un ovocyte', 'le placenta'], a: 0, e: 'Il sécrète œstrogènes et progestérone.' },
      { q: 'La pilule combinée empêche la grossesse surtout en :', o: ['bloquant l\'ovulation par rétrocontrôle négatif', 'tuant les spermatozoïdes', 'protégeant des IST', 'provoquant les règles'], a: 0, e: 'Plus de pic de LH, glaire épaissie, endomètre peu développé.' },
      { q: 'Le seul moyen de contraception qui protège aussi des IST :', o: ['le préservatif', 'la pilule', 'l\'implant', 'le DIU hormonal'], a: 0, e: 'Masculin ou féminin.' },
      { q: 'La FIVETE consiste à :', o: ['féconder in vitro puis transférer l\'embryon dans l\'utérus', 'bloquer l\'ovulation', 'vacciner contre le HPV', 'retirer le corps jaune'], a: 0, e: 'L\'ICSI injecte en plus un spermatozoïde dans l\'ovocyte.' },
      { q: 'Le neuromédiateur clé du circuit de la récompense est :', o: ['la dopamine', 'la testostérone', 'la FSH', 'l\'AMH'], a: 0, e: 'Libéré par les neurones de l\'aire tegmentale ventrale.' },
      { q: 'L\'identité de genre est :', o: ['le sentiment intime d\'être un homme, une femme ou autre', 'le caryotype', 'l\'attirance envers autrui', 'la façon de s\'habiller'], a: 0, e: 'L\'attirance = orientation sexuelle ; l\'apparence = expression de genre.' },
    ],
  },
  {
    id: 'svt-methode', short: 'Méthode SVT', icon: 'Mt', color: '',
    title: 'Méthode : analyser des documents pour résoudre une problématique',
    html: `
<h3>1. Poser la question</h3>
<ul><li>En haut de la copie : la <b>problématique</b> (ou « Montrons que… ») avec une ou plusieurs <b>hypothèses</b> (H1, H2) à valider ou invalider.</li>
<li>Pas de « le doc. 1 nous indique… » : on écrit le <b>statut</b> du document, à quoi il sert (« Doc. 2 : teste H1 »).</li></ul>
<h3>2. Définitions</h3>
<table class="tbl"><tr><th>Mot</th><th>Sens</th></tr>
<tr><td>Fait</td><td>observation ou mesure vérifiable et reproductible</td></tr>
<tr><td>Hypothèse</td><td>explication proposée, testable</td></tr>
<tr><td>Argument</td><td>fait + « donc » + conclusion partielle</td></tr>
<tr><td>Preuve</td><td>faits convergents qui rendent une hypothèse solide (toujours provisoire)</td></tr></table>
<h3>3. Exploiter un indice, en une phrase</h3>
${B('prop', '<b>Statut → Constat chiffré → Interprétation → Lien avec un autre document.</b><br>Ex : « Le doc. 2 teste H1 : le lot éclairé mesure 12 cm contre 4 cm à l\'obscurité (× 3), donc la lumière accélère la croissance, ce que confirme le doc. 3 à l\'échelle cellulaire. »')}
${B('warn', '<b>Erreurs classiques</b> : décrire sans chiffrer, paraphraser, interpréter sans constat, conclure avec un seul document, confondre <b>corrélation</b> et <b>cause</b>, ignorer un document qui contredit l\'hypothèse.')}
<p><b>Règle des deux expériences</b> : elles ne sont comparables que si <b>un seul facteur change</b> (le lot témoin sert de référence).</p>
<h3>4. Chiffrer un écart</h3>
<table class="tbl"><tr><th>Je veux dire</th><th>Calcul</th><th>Ex : 4 → 12</th></tr>
<tr><td>une différence</td><td>V<sub>f</sub> − V<sub>i</sub></td><td>+8</td></tr>
<tr><td>une comparaison</td><td>V₂ ÷ V₁</td><td>× 3</td></tr>
<tr><td>une variation relative</td><td>(V<sub>f</sub> − V<sub>i</sub>) ÷ V<sub>i</sub> × 100</td><td>+200 %</td></tr>
<tr><td>une part du total</td><td>partie ÷ total × 100</td><td>3 sur 12 = 25 %</td></tr></table>
<p>Un écart n'est <b>significatif</b> que s'il dépasse nettement l'incertitude de mesure (repère : ≥ 2 × l'incertitude). Sinon : « on ne peut pas conclure ».</p>
<h3>5. Le compte rendu</h3>
<ul><li><b>Introduction</b> : accroche, mots-clés définis, <b>problématique soulignée</b>, annonce du plan.</li>
<li><b>Développement</b> : plan apparent, un paragraphe = une idée = un argument + un exemple tiré des documents (numéros visibles).</li>
<li><b>Conclusion</b> : réponse à la problématique, idéalement avec un <b>schéma-bilan</b>.</li>
<li>Critères : pertinence, cohérence, concision, clarté, complétude, rigueur.</li></ul>`,
    cards: [
      ['Fait', 'Observation ou mesure vérifiable et reproductible'],
      ['Hypothèse', 'Explication proposée et testable'],
      ['Argument', 'Fait + « donc » + conclusion partielle'],
      ['Les 4 temps d\'un indice', 'Statut → constat chiffré → interprétation → lien avec un autre doc'],
      ['Règle des deux expériences', 'Comparables seulement si un seul facteur change'],
      ['Variation relative', '(Vf − Vi) ÷ Vi × 100'],
      ['Écart significatif', 'Nettement plus grand que l\'incertitude (≥ 2 ×)'],
    ],
    qcm: [
      { q: 'Une valeur passe de 4 à 12. La variation relative est :', o: ['+200 %', '+8 %', '× 3 %', '+300 %'], a: 0, e: '(12 − 4) ÷ 4 × 100 = 200 %.' },
      { q: 'Deux expériences sont comparables si :', o: ['un seul facteur change', 'tous les facteurs changent', 'elles ont le même résultat', 'elles sont faites le même jour'], a: 0, e: 'Sinon on ne sait pas quel facteur a causé la différence.' },
      { q: 'Un argument, c\'est :', o: ['un fait + « donc » + une conclusion partielle', 'une opinion', 'une hypothèse', 'une citation du cours'], a: 0, e: 'On fait parler les indices.' },
      { q: '12,0 g et 12,1 g mesurés avec une balance à ± 0,1 g :', o: ['écart non significatif', 'écart très significatif', 'la balance est cassée', 'on doit conclure à un effet'], a: 0, e: 'L\'écart est égal à l\'incertitude.' },
      { q: 'Quelle est une erreur classique ?', o: ['Confondre corrélation et cause', 'Chiffrer ses constats', 'Relier deux documents', 'Écrire la problématique'], a: 0, e: 'Deux choses qui varient ensemble ne sont pas forcément liées par une cause.' },
      { q: 'Dans le compte rendu, la problématique se place :', o: ['dans l\'introduction, soulignée', 'à la fin', 'nulle part', 'dans chaque paragraphe'], a: 0, e: 'Avec l\'accroche, les mots-clés et l\'annonce du plan.' },
    ],
  },
];

const EN_CH = [
  {
    id: 'en-manchester', short: 'Manchester', icon: 'MA', color: '',
    title: 'Manchester, the first industrial city (vocabulaire et civilisation)',
    html: `
<h3>Manchester : ce qu’il faut savoir</h3>
<ul>
<li>A big (large) city in the <b>North-West of England</b>, about <b>260 km</b> from London.</li>
<li>About <b>570 000 inhabitants</b> (2023), around 600 000 people (souls).</li>
<li>Manchester is <b>the first city in the world to have been industrialised</b> and it played an important role during the <b>Industrial Revolution</b> (cotton mills, the spinning industry).</li>
<li>It is sometimes considered as <b>the second city of England</b> for its economic, cultural and sporting importance.</li>
<li>Well known (famous, reputed) for its sculptures, its concert halls, its football clubs.</li>
</ul>
${B('def', '<b>The Victorian era / period</b> (1837-1901) : le règne de la reine Victoria, période de l’<b>industrialisation</b> de la Grande-Bretagne.<br><b>Benjamin Disraeli</b> : Prime Minister in the Victorian era, at the head of <b>the Cabinet</b> (l’ensemble du gouvernement). From a Jewish family but Anglican, <b>conservative</b>, Victoria’s favourite Prime Minister. Politician, novelist and statesman, he wrote about <b>the working class</b> (ceux qui venaient travailler en ville dans des conditions effroyables). He took important decisions about the Ottoman Empire and <b>strengthened the British Empire</b>, notably by making Victoria <b>Empress of India</b> (1876).')}
<h3>Décrire une ville</h3>
<ul>
<li>a big / large city ; located in… (situé dans) ; 600 000 people / souls</li>
<li>famous / well known / reputed <b>for</b> its sculptures</li>
<li>concert halls / houses ; the Town Hall (la mairie)</li>
<li>the cityscape (le paysage urbain) ; the skyline (la ligne d’horizon des toits et tours)</li>
<li>sightseeing = faire du tourisme ; state-of-the-art = ultra-moderne, récent ; to lure = attirer</li>
<li>to date back to = dater de (9th century = IXe siècle)</li>
</ul>
<h3>La ville industrielle du XIXe siècle</h3>
<ul>
<li>to belch (smoke) = cracher, vomir de la fumée ; smoke / fumes ; <b>smog = smoke + fog</b></li>
<li>pestilence → pestilent (pestilentiel) ; nuisances (sonores…) ; grim = sombre, sinistre</li>
<li>the working-class place / area / neighbourhood = le quartier ouvrier</li>
<li>a row of houses = une rangée de maisons ; <b>terraced houses</b> = maisons mitoyennes en rangée</li>
<li><b>dreadful slums</b> = d’affreux taudis ; a bathtub = une baignoire ; wattle = maison en torchis</li>
<li>to be disused = être désaffecté ; the remains of industry ; to glimpse = apercevoir</li>
<li>an outbreak = le début, l’éclatement (d’une épidémie, d’une guerre)</li>
<li>landlords = propriétaires ; high rents = loyers élevés ; the close outskirts = la proche banlieue ; the suburbs = la banlieue (plus loin)</li>
<li>employment → to employ (= to recruit) ; to be furnished / provided with → to furnish / to provide</li>
<li>the stills = images extraites d’un film ; beyond = au-delà</li>
</ul>
<h3>Les migrants venus de toute l’Europe</h3>
<ul><li>Poles = les Polonais ; Italians (Italy) ; Scots = les Écossais.</li>
<li>He is <b>a Scot</b> = He is <b>Scottish</b> (nom ≠ adjectif).</li></ul>
${B('warn', '<b>H muet</b> : seulement 4 mots courants où le h ne se prononce pas : <b>honest, hour, honour, heir</b> (féminin : heiress). On dit donc <i>an hour, an honest man</i>.')}
<h3>Mots et expressions utiles</h3>
<ul>
<li><b>thanks to</b> (grâce à, positif) ≠ <b>because of</b> (à cause de)</li>
<li><b>when it comes to</b>… (quand il s’agit de…), we have…</li>
<li><b>as</b> + groupe verbal (comme) : <i>as I said</i> ; <b>like</b> + nom commun / nom propre : <i>like Manchester</i></li>
<li><b>such</b> + groupe nominal : <i>such a big city</i> ; such… that… (tellement… que)</li>
<li>distinction (nom) / distinctive (adjectif)</li>
<li>to quote → a quotation / a quote = une citation</li>
<li>to lead the way = to set the example (montrer l’exemple)</li>
<li>to help someone do something / to help someone to do something (aider quelqu’un à faire) ; dans ton cours : sans <i>to</i> = permettre à, avec <i>to</i> = aider à</li>
<li>to strengthen (renforcer) → strong → strength (la force)</li>
</ul>
${B('ex', '<b>Expliquer une citation</b> : <i>This quote means that Manchester was a city so industrially developed at that time that other countries could not match it.</i><br>Structure : <b>This quote means that</b> + idée reformulée + <b>so</b> + adjectif + <b>that</b> + conséquence.')}`,
    cards: [
      ['Où est Manchester ?', 'In the North-West of England, about 260 km from London'],
      ['Pourquoi Manchester est célèbre ?', 'First city in the world to have been industrialised (Industrial Revolution)'],
      ['The Victorian era', 'Le règne de Victoria (1837-1901), industrialisation de la Grande-Bretagne'],
      ['Benjamin Disraeli', 'Conservative Prime Minister, Victoria’s favourite ; made her Empress of India'],
      ['smog', 'smoke + fog'],
      ['terraced houses', 'Maisons mitoyennes en rangée'],
      ['dreadful slums', 'D’affreux taudis'],
      ['the working-class neighbourhood', 'Le quartier ouvrier'],
      ['thanks to ≠ because of', 'Grâce à (positif) ≠ à cause de'],
      ['as / like', 'as + groupe verbal ; like + nom'],
      ['4 mots avec h muet', 'honest, hour, honour, heir'],
      ['He is a Scot = ?', 'He is Scottish'],
      ['to lure', 'Attirer'],
      ['state-of-the-art', 'Ultra-moderne, dernier cri'],
      ['landlords / high rents', 'Propriétaires / loyers élevés'],
      ['the suburbs', 'La banlieue (plus éloignée que the outskirts)'],
      ['to strengthen', 'Renforcer (strong → strength)'],
    ],
    qcm: [
      { q: 'Manchester is located in…', o: ['the North-West of England', 'the South of Scotland', 'Wales', 'the East of Ireland'], a: 0, e: 'About 260 km from London.' },
      { q: 'Manchester is famous because it was…', o: ['the first industrialised city in the world', 'the capital of England', 'a Roman port', 'the birthplace of Shakespeare'], a: 0, e: 'Key role in the Industrial Revolution.' },
      { q: 'Smog is a mix of…', o: ['smoke and fog', 'smell and dog', 'snow and frog', 'sun and fog'], a: 0, e: 'Typical of industrial cities.' },
      { q: '« Terraced houses » means :', o: ['des maisons mitoyennes en rangée', 'des maisons avec terrasse', 'des châteaux', 'des immeubles de bureaux'], a: 0, e: 'Typical working-class houses.' },
      { q: 'Which word has a silent h ?', o: ['hour', 'house', 'happy', 'hotel'], a: 0, e: 'honest, hour, honour, heir.' },
      { q: '« Grâce à » se dit :', o: ['thanks to', 'because of', 'such as', 'as'], a: 0, e: 'Because of = à cause de.' },
      { q: 'Complete : « ___ Manchester, many cities became industrial. »', o: ['Like', 'As', 'Such', 'When'], a: 0, e: 'Like + nom.' },
      { q: 'Disraeli was…', o: ['a conservative Prime Minister', 'a king', 'a painter', 'an American president'], a: 0, e: 'Victoria’s favourite Prime Minister.' },
      { q: 'Disraeli made Victoria…', o: ['Empress of India', 'Queen of France', 'President', 'Prime Minister'], a: 0, e: 'He strengthened the British Empire.' },
      { q: '« He is a Scot » is the same as :', o: ['He is Scottish', 'He is a Scottish', 'He is Scotland', 'He is Scotch'], a: 0, e: 'Scot = nom, Scottish = adjectif.' },
      { q: '« Landlords » are :', o: ['les propriétaires', 'les seigneurs de guerre', 'les locataires', 'les ouvriers'], a: 0, e: 'High rents = loyers élevés.' },
      { q: 'The Victorian era is the period of…', o: ['industrialisation in Britain', 'the Roman Empire', 'the Second World War', 'the Middle Ages'], a: 0, e: '1837-1901.' },
    ],
  },
  {
    id: 'en-sorayah', short: 'Sorayah & Curry Mile', icon: 'CM', color: '',
    title: 'Sorayah and the Curry Mile : compréhension, réponses et traduction',
    html: `
<h3>Le document</h3>
<p>Le texte étudié en classe parle de <b>Sorayah</b>, dont la famille est liée au <b>Curry Mile</b> de Manchester (une rue célèbre pour ses restaurants indiens et pakistanais) et au restaurant <b>Kohinoor</b>. Son père possédait déjà un restaurant quand elle est née ; c’était un homme déterminé et persévérant, dont elle est très fière.</p>
<h3>Réponses rédigées (modèles du cours)</h3>
<ul>
<li>When Sorayah was born, her father <b>already owned</b> a restaurant. (= he <b>used to own</b> a restaurant)</li>
<li>She was very / quite <b>proud of</b> her father / <b>of having</b> her father work there… = something <b>of which she was very proud</b>.</li>
<li>He was quite a <b>determined</b> / serious person. He <b>persevered</b> very much / was quite persevering.</li>
<li>She <b>congratulated</b> her father <b>for</b> his efforts and his seriousness / <b>soundness</b> (a sound person = une personne sérieuse), because he inspired her very much.</li>
<li>She always felt that her own success was also her father’s.</li>
<li>She had a successful idea which <b>was never surpassed</b> / which nobody could ever surpass / was ever able to surpass.</li>
<li>She felt proud because Kohinoor was a huge and beautiful restaurant inspired by her idea. It was unique and successful and she was happy because <b>her dream had come true</b>.</li>
</ul>
<h3>Vocabulaire</h3>
<ul>
<li>to grin = sourire (de toutes ses dents) ; to gloat over = se réjouir (méchamment) du malheur des autres</li>
<li>business ventures = entreprises, projets commerciaux</li>
<li>to be able to = être capable de ; to be fond of = apprécier, aimer beaucoup</li>
<li>to own = posséder → the owner ; to surpass = dépasser, surpasser</li>
</ul>
<h3>Thème (traduction français → anglais)</h3>
<ol>
<li><i>Sorayah aime beaucoup le restaurant Curry Mile même si elle ne vit pas à Manchester.</i><br>→ Sorayah <b>quite enjoys</b> / <b>is very much fond of</b> the Curry Mile restaurant <b>even if</b> she does not live in Manchester.</li>
<li><i>Le restaurant C.M. représente toute son enfance mais c’est aussi toute l’histoire de sa famille.</i><br>→ The C.M. restaurant represents all her childhood / her whole childhood but it’s also all her <b>family story</b>.</li>
<li><i>Son père lui a toujours rappelé ce que les gens avec une forte détermination sont capables d’accomplir.</i><br>→ Her father always reminded her what people with strong determination are able to achieve.</li>
<li><i>Lorsqu’elle revint à Manchester, elle fut très fière de constater la réussite de son père.</i><br>→ When she came back to Manchester, she was very proud to see her father’s success.</li>
</ol>
${B('warn', '<b>Family story</b> : ici « family » a une valeur d’<b>adjectif</b> (il décrit « story »), donc on ne met pas de « s ». En anglais, l’adjectif est <b>invariable</b> et se place <b>avant</b> le nom.')}`,
    cards: [
      ['to own', 'Posséder (the owner = le propriétaire)'],
      ['to be proud of', 'Être fier de'],
      ['to persevere', 'Persévérer'],
      ['a sound person', 'Une personne sérieuse, fiable'],
      ['to congratulate someone for/on', 'Féliciter quelqu’un pour'],
      ['to gloat over', 'Se réjouir méchamment du malheur des autres'],
      ['to grin', 'Sourire largement'],
      ['business ventures', 'Entreprises, projets commerciaux'],
      ['to be fond of', 'Apprécier, aimer beaucoup'],
      ['her dream had come true', 'Son rêve s’était réalisé'],
      ['Pourquoi « family story » sans s ?', 'Family est adjectif : invariable'],
      ['to surpass', 'Dépasser, surpasser'],
    ],
    qcm: [
      { q: '« Être fier de » se dit :', o: ['to be proud of', 'to be proud for', 'to be fond to', 'to be pride of'], a: 0, e: 'She was very proud of her father.' },
      { q: '« Son rêve s’était réalisé » :', o: ['her dream had come true', 'her dream has true', 'her dream was came true', 'her dream comes truth'], a: 0, e: 'Past perfect : had + participe passé.' },
      { q: 'Dans « family story », family est :', o: ['un adjectif, donc sans s', 'un pluriel', 'un verbe', 'une faute'], a: 0, e: 'Les adjectifs anglais sont invariables.' },
      { q: '« A sound person » est :', o: ['une personne sérieuse', 'une personne bruyante', 'un musicien', 'une personne endormie'], a: 0, e: 'Sound = solide, sérieux.' },
      { q: '« To gloat over » signifie :', o: ['se réjouir du malheur des autres', 'flotter', 'grossir', 'pleurer'], a: 0, e: 'Avec un sourire malveillant.' },
      { q: '« Même si » se traduit :', o: ['even if', 'even though if', 'as if', 'so that'], a: 0, e: '…even if she does not live in Manchester.' },
      { q: '« Apprécier beaucoup » :', o: ['to be very fond of', 'to be fond with', 'to fond', 'to be found of'], a: 0, e: 'Fond of + nom ou V-ing.' },
      { q: 'When Sorayah was born, her father ___ a restaurant.', o: ['already owned', 'has already owned', 'already owns', 'is owning'], a: 0, e: 'Prétérit : action datée dans le passé.' },
    ],
  },
  {
    id: 'en-usedto', short: 'Used to / would', icon: 'UT', color: '',
    title: 'Grammaire : prétérit, used to, be used to et would',
    html: `
<h3>Exemple du cours (manuel p. 86)</h3>
<p><i>When I was in the U.S., I <b>had</b> / <b>used to have</b> / <b>was used to having</b> / <b>would have</b> cereals and muffins for breakfast.</i></p>
<h3>1. Le prétérit simple : I had cereals</h3>
${B('def', 'Le prétérit exprime le <b>passé révolu</b>, le <b>récit daté</b>, en <b>rupture totale avec le présent</b>. Il fait toujours référence à un <b>moment repère</b> (l’action ou la date citée).')}
<h3>2. Used to / be used to</h3>
<ul>
<li><b>used to + base verbale</b> = habitude passée qui n’existe plus (≈ prétérit). <i>I used to have cereals.</i> = J’avais l’habitude de… / Je prenais…<br>« used to » n’a <b>pas d’infinitif complet</b> : il s’utilise <b>toujours au prétérit</b> (on ne dit pas <i>I use to</i>).</li>
<li><b>to be used to + V-ing</b> (gérondif) = <b>être habitué à</b>. <i>I was used to having cereals.</i><br>« to be used to » a un infinitif complet : il s’emploie à <b>tous les temps</b>, et c’est <b>be</b> qui prend la marque du temps (<i>I am / was / will be used to…</i>).</li>
</ul>
${B('warn', 'Ne pas confondre : <b>to use</b> = utiliser ; <b>used to + verbe</b> = habitude passée ; <b>be used to + V-ing</b> = être habitué à.<br>Ex. : <i>I used to live in this house</i> (j’habitais dans cette maison).')}
<h3>3. Would : I would have cereals</h3>
<ul>
<li><b>Would</b> est un <b>auxiliaire modal</b>.</li>
<li>Dans environ <b>80 % des cas</b>, il exprime le <b>conditionnel</b> : <i>I would like</i>.</li>
<li>Deuxième sens, moins fréquent : <b>l’habitude, la répétition, la fréquence dans un repère passé</b> (équivalent du prétérit simple). C’est le <b>would fréquentatif</b>, traduit par un <b>imparfait</b> : <i>Every morning, he would read the paper</i> = chaque matin, il lisait le journal.</li>
<li>Il exprime aussi la <b>volonté</b> : would est la version « désactualisée » (passée) de <b>will</b>, qui exprime la volonté (willpower, to be willing to).</li>
<li><b>Will</b> peut aussi être fréquentatif : il se traduit alors par un <b>présent</b>.</li>
</ul>
<h3>Récapitulatif</h3>
<div class="box prop">I <b>had</b> cereals → fait passé daté<br>I <b>used to have</b> cereals → habitude passée révolue<br>I <b>was used to having</b> cereals → j’étais habitué à en prendre<br>I <b>would have</b> cereals → habitude répétée (récit), traduit par l’imparfait</div>`,
    cards: [
      ['Valeur du prétérit simple', 'Passé révolu, récit daté, rupture avec le présent'],
      ['used to + ?', 'Base verbale : habitude passée révolue'],
      ['be used to + ?', 'V-ing : être habitué à'],
      ['À quel temps s’utilise « used to » ?', 'Toujours au prétérit (pas d’infinitif complet)'],
      ['Dans « be used to », quel mot porte le temps ?', 'be (am / was / will be used to)'],
      ['Would fréquentatif', 'Habitude répétée dans le passé, traduit par l’imparfait'],
      ['Sens principal de would', 'Le conditionnel (environ 80 % des cas)'],
      ['Would et will', 'Would = forme passée de will (volonté)'],
      ['I used to live in this house', 'J’habitais (avant) dans cette maison'],
      ['to use / used to', 'Utiliser / avoir l’habitude de (dans le passé)'],
    ],
    qcm: [
      { q: 'When I was a child, I ___ play football every day.', o: ['used to', 'was used to', 'use to', 'am used to'], a: 0, e: 'Habitude passée : used to + base verbale.' },
      { q: 'I am used to ___ early.', o: ['getting up', 'get up', 'got up', 'gets up'], a: 0, e: 'be used to + V-ing.' },
      { q: '« Used to » s’emploie :', o: ['uniquement au prétérit', 'à tous les temps', 'uniquement au présent', 'au futur'], a: 0, e: 'Pas d’infinitif complet.' },
      { q: 'Le would fréquentatif se traduit par :', o: ['un imparfait', 'un conditionnel', 'un futur', 'un passé simple'], a: 0, e: 'Habitude répétée dans le passé.' },
      { q: 'Dans 80 % des cas, would exprime :', o: ['le conditionnel', 'l’habitude', 'l’obligation', 'le futur'], a: 0, e: 'I would like…' },
      { q: '« I was used to having cereals » signifie :', o: ['j’étais habitué à prendre des céréales', 'j’utilisais des céréales', 'je prendrai des céréales', 'je n’aime pas les céréales'], a: 0, e: 'be used to + V-ing.' },
      { q: 'Le prétérit simple exprime :', o: ['un passé révolu, coupé du présent', 'une action en cours', 'un futur proche', 'une habitude présente'], a: 0, e: 'Avec un repère passé.' },
      { q: 'Every Sunday, my grandfather ___ tell us stories.', o: ['would', 'will be', 'is used', 'use'], a: 0, e: 'Would fréquentatif = habitude passée.' },
    ],
  },
  {
    id: 'en-modals', short: 'Modaux & perfect', icon: 'MD', color: '',
    title: 'Grammaire : present perfect, past perfect et modaux de probabilité',
    html: `
<h3>Present perfect et past perfect</h3>
<ul><li><b>I have been</b> : <b>present perfect</b> (have + participe passé) → lien entre passé et présent : bilan, expérience, action qui dure jusqu’à maintenant.</li>
<li><b>I had been</b> : <b>past perfect</b> (had + participe passé) → antériorité dans le passé (« plus-que-parfait ») : <i>her dream had come true</i>.</li></ul>
<h3>Les modaux et la probabilité (valeur épistémique)</h3>
${B('def', 'La <b>valeur épistémique</b> d’un modal exprime le <b>degré de certitude</b> du locuteur : le pourcentage de chance que l’action se produise.')}
<div class="box prop">That <b>will</b> be Peter / That’s Peter → certitude<br>That <b>must</b> be Peter → environ 90 % (quasi certain)<br>That <b>may</b> be Peter → environ 50 %<br>That <b>might</b> / <b>could</b> be Peter → environ 20 % (simple possibilité)<br>That <b>can’t</b> be Peter → impossible</div>
<h3>Règles de construction</h3>
<ul><li>Après un modal : la <b>base verbale</b> (sans « to ») : <i>I must eat</i>, <i>It must be Noa</i> (≠ <i>to eat</i>, <i>to be</i>).</li>
<li>Les modaux ne prennent <b>pas de s</b> à la 3e personne et pas de « do » : <i>She can swim. Can she swim?</i></li>
<li><b>Auxiliaires de temps</b> : do, be, have. <b>Auxiliaires modaux</b> : can, could, may, might, must, shall, should, will, would.</li>
<li><b>Should</b> = conseil (<i>You should rest</i>) ou forte probabilité (<i>He should be home by now</i>).</li></ul>`,
    cards: [
      ['I have been', 'Present perfect : lien passé-présent'],
      ['I had been', 'Past perfect : antériorité dans le passé'],
      ['Valeur épistémique', 'Degré de certitude exprimé par un modal'],
      ['must (probabilité)', 'Environ 90 % : quasi certain'],
      ['may (probabilité)', 'Environ 50 %'],
      ['might / could', 'Environ 20 % : simple possibilité'],
      ['Après un modal', 'Base verbale sans to'],
      ['Auxiliaires de temps', 'do, be, have'],
      ['should', 'Conseil ou forte probabilité'],
      ['That can’t be Peter', 'Ce n’est pas possible que ce soit Peter'],
    ],
    qcm: [
      { q: '« That must be Peter » exprime :', o: ['une quasi-certitude (≈ 90 %)', 'une simple possibilité', 'une obligation', 'un conseil'], a: 0, e: 'Must épistémique.' },
      { q: 'Quel modal exprime la plus faible probabilité ?', o: ['might', 'must', 'will', 'should'], a: 0, e: 'Might ≈ 20 %.' },
      { q: 'Après un modal, on met :', o: ['la base verbale', 'to + verbe', 'V-ing', 'le participe passé'], a: 0, e: 'I must eat.' },
      { q: '« I had been » est au :', o: ['past perfect', 'present perfect', 'prétérit simple', 'futur'], a: 0, e: 'had + participe passé.' },
      { q: 'Lequel est un auxiliaire de temps ?', o: ['have', 'can', 'must', 'may'], a: 0, e: 'do, be, have.' },
      { q: '« You should see a doctor » exprime :', o: ['un conseil', 'une certitude absolue', 'une interdiction', 'un passé'], a: 0, e: 'Should = conseil.' },
      { q: 'She ___ swim very well.', o: ['can', 'cans', 'can to', 'is can'], a: 0, e: 'Pas de s, pas de to.' },
    ],
  },
  {
    id: 'en-methode', short: 'Méthodes d’anglais', icon: 'Mt', color: '',
    title: 'Méthodes d’anglais : compréhension, expression écrite, document, traduction, oral',
    html: `
<h3>1. Répondre à une question de compréhension</h3>
<ol><li>Repère le <b>mot interrogatif</b> (who, what, when, where, why, how) et le temps de la question.</li>
<li>Réponds par une <b>phrase complète</b>, au <b>même temps</b> que la question, avec tes propres mots.</li>
<li>Justifie avec une <b>citation courte</b> entre guillemets et la ligne : <i>“…” (l. 12)</i>.</li></ol>
${B('ex', '<b>Q</b> : Why was Sorayah proud of her father?<br><b>R</b> : She was proud of him because he was a determined person who persevered: “…” (l. 8).')}
<h3>2. Présenter un document</h3>
<ul><li>Nature : <i>This document is a text / an extract from a novel / an article / a photograph / a poster / a painting…</i></li>
<li>Source et date : <i>It was written by… / taken from… / published in…</i></li>
<li>Thème : <i>It deals with… / It is about… / It shows…</i></li>
<li>Idée principale : <i>The main idea is that…</i></li></ul>
<h3>3. Décrire une image</h3>
<ul><li>Situer : <i>In the foreground</i> (au premier plan), <i>in the background</i> (à l’arrière-plan), <i>in the middle</i>, <i>on the left / right</i>, <i>at the top / bottom</i>.</li>
<li>Décrire au <b>présent continu</b> : <i>A man is walking…</i></li>
<li>Interpréter : <i>It seems that… / It may represent… / This picture shows that…</i></li>
<li>Exemple du cours : <i>This is a patchwork of different photographs.</i></li></ul>
<h3>4. Expliquer une citation</h3>
<p><i>This quote means that</i> + reformulation. <i>The author wants to show that… / In other words, …</i></p>
<h3>5. L’expression écrite</h3>
<ul><li><b>Plan</b> : introduction (reformule le sujet), 2 ou 3 arguments, conclusion (<i>To conclude / All in all / In a nutshell</i>).</li>
<li><b>Mots de liaison</b> : <i>First of all</i> → oblige à avoir <i>Secondly</i> (et <i>Thirdly</i>) ; <i>Moreover / Furthermore</i> (de plus) ; <i>However</i> (cependant) ; <i>On the one hand… on the other hand</i> ; <i>Therefore</i> (donc) ; <i>For example / For instance</i> ; <i>thanks to ≠ because of</i>.</li>
<li><b>Donner son avis</b> : <i>In my opinion / I think that / As far as I am concerned / I agree / disagree with…</i></li>
<li><b>Enrichir</b> : <i>such + nom</i>, <i>so + adjectif + that</i>, <i>when it comes to</i>, relatives (<i>which, who, of which</i>).</li></ul>
${B('warn', 'Relis-toi : <b>s</b> à la 3e personne du présent, <b>adjectifs invariables et avant le nom</b>, prétérit des verbes irréguliers, <b>a/an</b> (an hour, an honest man), pas de « to » après un modal.')}
<h3>6. La traduction (thème)</h3>
<ol><li>Lis toute la phrase et repère le <b>temps</b> (passé simple / imparfait → prétérit ; plus-que-parfait → past perfect).</li>
<li>Traduis le <b>sens</b>, pas mot à mot (« aimer beaucoup » → <i>to be very fond of / to quite enjoy</i>).</li>
<li>Vérifie l’<b>ordre des mots</b> : adjectif avant le nom, nom en position d’adjectif au singulier (<i>family story</i>).</li></ol>
<h3>7. L’oral (prise de parole en continu)</h3>
<ul><li>Annonce ton plan : <i>First I will present…, then…, finally…</i></li>
<li>Parle à partir de <b>mots-clés</b>, pas d’un texte rédigé.</li>
<li>Pour gagner du temps : <i>Well… / Let me think… / How can I put it?</i></li></ul>`,
    cards: [
      ['Répondre à une question', 'Phrase complète, même temps que la question, citation + ligne'],
      ['Présenter un document', 'Nature, source, date, thème (It deals with…), idée principale'],
      ['Au premier plan / à l’arrière-plan', 'In the foreground / in the background'],
      ['Expliquer une citation', 'This quote means that…'],
      ['First of all oblige à…', 'Secondly (et Thirdly)'],
      ['Cependant / De plus / Donc', 'However / Moreover / Therefore'],
      ['Donner son avis', 'In my opinion / As far as I am concerned'],
      ['Conclure', 'To conclude / All in all / In a nutshell'],
      ['Décrire une image : quel temps ?', 'Le présent continu (be + V-ing)'],
      ['Traduction : passé simple ou imparfait →', 'Prétérit (ou would / used to pour une habitude)'],
    ],
    qcm: [
      { q: '« Au premier plan » se dit :', o: ['in the foreground', 'in the background', 'at first', 'in front plan'], a: 0, e: 'Background = arrière-plan.' },
      { q: 'Pour présenter le thème d’un document :', o: ['It deals with…', 'It deals about…', 'It speaks of me…', 'It is dealing to…'], a: 0, e: 'Ou : It is about…' },
      { q: 'Si tu écris « First of all », tu dois ensuite écrire :', o: ['Secondly', 'Lastly only', 'Firstly', 'Never mind'], a: 0, e: 'Énumération logique.' },
      { q: '« However » signifie :', o: ['cependant', 'de plus', 'donc', 'par exemple'], a: 0, e: 'Connecteur d’opposition.' },
      { q: 'Pour justifier une réponse de compréhension :', o: ['citation courte + ligne', 'recopier tout le paragraphe', 'ne rien citer', 'écrire en français'], a: 0, e: '“…” (l. 12).' },
      { q: 'Pour décrire une image, on utilise surtout :', o: ['le présent continu', 'le past perfect', 'le futur', 'le conditionnel'], a: 0, e: 'A man is walking…' },
      { q: '« In a nutshell » sert à :', o: ['conclure', 'introduire', 'donner un exemple', 's’opposer'], a: 0, e: 'En bref.' },
    ],
  },
];

const ES_CH = [
  {
    id: 'es-retrato', short: 'El retrato', icon: 'RT', color: '',
    title: '¿De frente o de perfil? Representación de uno mismo',
    html: `
<h3>La séquence</h3>
${B('def', '<b>Eje</b> : Representación de uno mismo y relación con los demás.<br><b>Título</b> : ¿De frente o de perfil?<br><b>Problemática</b> : ¿Qué verdad aparece en un retrato?')}
<h3>Doc. p. 16 : une bande dessinée autobiographique</h3>
<ul>
<li>Los dos personajes son <b>idénticos</b> : tienen el mismo rostro y una camisa azul. Son <b>la misma persona</b>.</li>
<li>Utiliza la <b>segunda persona del singular</b> (tú) porque <b>se habla a sí mismo</b>.</li>
<li>Esto nos permite comprender que el autor relata algo del <b>pasado</b>, como su <b>infancia</b>.</li>
<li>El autor <b>se representa a sí mismo</b> dentro del cómic : en la <b>viñeta</b> 4 se ve una mano terminando de dibujar, y en la 6 aparece dibujándose a sí mismo dos veces.</li>
<li>Contar su historia en un <b>tebeo</b> (une BD) le permite <b>expresarse y comprenderse mejor</b> a sí mismo : puede reflexionar sobre lo que aprende, lo que le preocupa y lo que le apasiona, y expresar sus emociones y pensamientos mediante las viñetas.</li>
</ul>
<h3>Doc. p. 18 : la imagen y la identidad</h3>
<p>El texto habla de un hombre que <b>reflexiona sobre su imagen y su identidad</b>. Un día encuentra un retrato de él y un amigo le dice que se parece mucho a él. El hombre piensa que una foto o un retrato <b>no muestran siempre cómo somos realmente</b> ; nuestra imagen <b>cambia con el tiempo</b>. Para él, nuestra identidad está relacionada con <b>nuestros recuerdos, nuestras experiencias y las personas que conocemos</b>.</p>
<h3>« A su imagen y semejanza », Gabriel García Márquez</h3>
<ul>
<li><b>Gabriel García Márquez</b> : escritor <b>colombiano</b> (premio Nobel de literatura 1982).</li>
<li>Texto <b>autobiográfico</b> : el autor cuenta una <b>experiencia personal</b>.</li>
<li>Cuenta que encontró en su casa de <b>México</b> un retrato suyo pintado por <b>Enrique Estrada</b>, un pintor que <b>nunca lo había visto</b> : se inspiró en sus libros y en algunas fotos.</li>
<li>El autor se sorprende porque el retrato <b>se parece mucho</b> a él.</li>
<li>Tema : la imagen que tenemos de nosotros mismos y <b>cómo nos ven los demás</b> ; conocer a una persona no depende solamente de su aspecto físico, sino también de su <b>personalidad</b>.</li>
</ul>
<h3>Doc. p. 19 : un retrato de Frida Kahlo</h3>
<p>Retrato de <b>Frida Kahlo</b> (famosa pintora mexicana) pintado por el artista <b>Ricardo Cavolo</b> en 2014. Frida lleva <b>flores en el pelo</b> y está rodeada de animales, frutas y elementos de la <b>cultura mexicana</b>. La obra es muy colorida y original : Frida parece una mujer <b>fuerte, creativa y apasionada</b>.</p>
<h3>Expression écrite (sujets du cours)</h3>
<ul><li>¿Qué situaciones de la letra se podrían aplicar a la vida de un adolescente hoy en día?</li>
<li>Soy yo porque… (podéis incluir retos que hayáis superado o cualidades que os hagan sentir únicos).</li>
<li>¿Es importante ser uno/a mismo/a aunque los demás no te acepten? ¿Por qué?</li></ul>
${B('warn', '<b>En ≠ A ≠ De</b> : <b>en</b> = situation, localisation (en México) ; <b>a</b> = destination, mouvement (voy a Madrid) ; <b>de</b> = appartenance, origine (el retrato de Frida).')}
<h3>Vocabulaire</h3>
<ul><li>el retrato = le portrait ; el autorretrato = l’autoportrait ; el rostro / la cara = le visage</li>
<li>la viñeta = la case (de BD) ; el tebeo / el cómic = la BD</li>
<li>parecerse a = ressembler à ; reconocerse = se reconnaître</li>
<li>de frente = de face ; de perfil = de profil</li>
<li>los recuerdos = les souvenirs ; la infancia = l’enfance</li></ul>`,
    cards: [
      ['Problemática de la secuencia', '¿Qué verdad aparece en un retrato?'],
      ['el retrato / el autorretrato', 'Le portrait / l’autoportrait'],
      ['la viñeta', 'La case d’une BD'],
      ['el tebeo', 'La bande dessinée'],
      ['parecerse a', 'Ressembler à'],
      ['de frente / de perfil', 'De face / de profil'],
      ['García Márquez', 'Écrivain colombien, auteur de « A su imagen y semejanza »'],
      ['Enrique Estrada', 'Peintre qui a fait le portrait de García Márquez sans l’avoir jamais vu'],
      ['Ricardo Cavolo', 'Artiste qui a peint un portrait de Frida Kahlo (2014)'],
      ['Frida Kahlo', 'Célèbre peintre mexicaine'],
      ['En ≠ A ≠ De', 'Localisation ≠ destination ≠ appartenance'],
      ['los recuerdos', 'Les souvenirs'],
    ],
    qcm: [
      { q: '¿Quién escribió « A su imagen y semejanza »?', o: ['Gabriel García Márquez', 'Frida Kahlo', 'Pablo Picasso', 'Ricardo Cavolo'], a: 0, e: 'Escritor colombiano.' },
      { q: 'García Márquez es un escritor…', o: ['colombiano', 'mexicano', 'español', 'argentino'], a: 0, e: 'Aunque vivía en México.' },
      { q: '¿Quién pintó el retrato de García Márquez?', o: ['Enrique Estrada', 'Frida Kahlo', 'Diego Rivera', 'Velázquez'], a: 0, e: 'Sin haberlo visto nunca.' },
      { q: 'Una « viñeta » es…', o: ['una case de BD', 'un vin', 'une vigne', 'un portrait'], a: 0, e: 'El tebeo está hecho de viñetas.' },
      { q: '« Parecerse a » significa…', o: ['ressembler à', 'paraître', 'apparaître', 'se préparer'], a: 0, e: 'El retrato se parece mucho a él.' },
      { q: 'En el cómic, el autor usa « tú » porque…', o: ['se habla a sí mismo', 'habla a su madre', 'es un error', 'habla al lector'], a: 0, e: 'Segunda persona del singular.' },
      { q: 'El retrato de Frida Kahlo es de…', o: ['Ricardo Cavolo (2014)', 'Goya (1800)', 'Picasso (1937)', 'Dalí (1931)'], a: 0, e: 'Muy colorido y original.' },
      { q: '« El retrato de Frida » : « de » indica…', o: ['la pertenencia', 'la destinación', 'la localización', 'el tiempo'], a: 0, e: 'En ≠ A ≠ De.' },
      { q: 'Según el texto p. 18, nuestra identidad depende de…', o: ['nuestros recuerdos, experiencias y personas que conocemos', 'solo nuestra cara', 'nuestro dinero', 'nuestra ropa'], a: 0, e: 'Y nuestra imagen cambia con el tiempo.' },
    ],
  },
  {
    id: 'es-mayores', short: 'Los mayores', icon: 'MY', color: '',
    title: 'Las relaciones entre generaciones : la tía Nana y la soledad de los mayores',
    html: `
<h3>« La tía Nana » (fragmento de un cuento)</h3>
<ul>
<li>Tema : la <b>relación</b> entre una mujer mayor y su <b>sobrina nieta</b> (petite-nièce).</li>
<li>La tía Nana se llama <b>Mónica</b>. Tiene <b>sesenta y cinco años</b> y es una mujer que ha cuidado de <b>varias generaciones</b> de su familia.</li>
<li>Es la <b>tía abuela</b> de la joven, porque es la hermana de su abuela y la tía de su madre.</li>
<li>La llamaban <b>Nana</b> porque trabajaba como <b>niñera</b> y cuidaba a los niños de sus hermanas y de sus sobrinos.</li>
<li>Juntas veían las telenovelas, se peinaban mutuamente, hacían la lista para la feria (la compra). Se encontraban en la <b>cocina</b> : la tía planchaba mientras la chica se sentaba a verla ; escuchaban la radio, <b>compartían el silencio</b> y se entendían de maravilla.</li>
<li>Lo que llama la atención : la <b>relación especial</b> entre la joven y la tía Nana ; nunca están solas y se entienden perfectamente incluso sin hablar mucho.</li>
</ul>
${B('def', '<b>Tener una relación cercana / amical</b> = avoir une relation proche, amicale.')}
<h3>Una campaña de concienciación</h3>
<p>El documento es una <b>campaña de concienciación</b> (de sensibilisation). <b>Paquita</b>, una mujer mayor, habla a su esposo (le recuerda la pastilla) y a su nieta (« Toma y gástatelo en tus cosillas » : prends et dépense-le pour tes petites affaires). Al final <b>sonríe</b> porque está feliz de <b>recordar la época en que eran jóvenes</b>, ella y su marido, y muy guapos : eso explica el muñeco que representa a su esposo.</p>
<h3>La soledad de los mayores</h3>
<p><b>¿De qué manera los jóvenes pueden reducir la soledad de las personas mayores?</b></p>
${B('ex', '<b>Modelo de respuesta</b> : En mi opinión, los jóvenes pueden ayudar a reducir la soledad de las personas mayores de muchas maneras. Por ejemplo, pueden pasar tiempo con ellos, hablar, escuchar sus historias pasadas y hacer actividades juntos. Creo que es importante visitar a las personas mayores porque muchas veces necesitan compañía y atención. También podemos ayudarles con la compra o a utilizar las nuevas tecnologías para comunicarse con su familia. Todos podemos hacer un pequeño esfuerzo para ayudar a las personas mayores y que se sientan menos solas.')}
<p><b>Los beneficios de la convivencia entre generaciones</b> : permite compartir experiencias, transmitir conocimientos y valores, aprender unos de otros y luchar contra la soledad.</p>
<h3>L’obligation</h3>
<ul><li><b>Personnelle</b> : <b>tener que + infinitivo</b> (tener s’accorde avec le sujet) : <i>Tengo que estudiar para aprobar el examen.</i></li>
<li><b>Impersonnelle</b> : <b>hay que + infinitivo</b> : <i>Hay que proteger el planeta Tierra.</i></li></ul>
<h3>Vocabulaire</h3>
<ul><li>los mayores / las personas mayores = les personnes âgées ; la soledad = la solitude</li>
<li>la tía abuela = la grand-tante ; la sobrina nieta = la petite-nièce ; los nietos = les petits-enfants</li>
<li>cuidar a / de = s’occuper de ; la niñera = la nourrice</li>
<li>la convivencia = la cohabitation, le vivre-ensemble ; compartir = partager</li></ul>`,
    cards: [
      ['¿Cómo se llama la tía Nana?', 'Mónica, 65 años'],
      ['¿Por qué la llamaban Nana?', 'Trabajaba como niñera y cuidaba a los niños de la familia'],
      ['la tía abuela', 'La grand-tante'],
      ['la sobrina nieta', 'La petite-nièce'],
      ['la soledad', 'La solitude'],
      ['las personas mayores', 'Les personnes âgées'],
      ['una campaña de concienciación', 'Une campagne de sensibilisation'],
      ['Obligation personnelle', 'tener que + infinitivo'],
      ['Obligation impersonnelle', 'hay que + infinitivo'],
      ['la convivencia', 'La cohabitation, le vivre-ensemble'],
      ['Beneficios de la convivencia', 'Compartir experiencias, transmitir valores, aprender, luchar contra la soledad'],
      ['cuidar a alguien', 'S’occuper de quelqu’un'],
    ],
    qcm: [
      { q: '¿Cuántos años tiene la tía Nana?', o: ['65', '56', '75', '45'], a: 0, e: 'Sesenta y cinco años.' },
      { q: 'La tía Nana es ___ de la joven.', o: ['la tía abuela', 'la madre', 'la hermana', 'la prima'], a: 0, e: 'Hermana de su abuela.' },
      { q: 'La llamaban Nana porque…', o: ['trabajaba como niñera', 'era muy pequeña', 'cantaba nanas', 'era su nombre real'], a: 0, e: 'Cuidaba a los niños de la familia.' },
      { q: '« Tengo que estudiar » expresa…', o: ['una obligación personal', 'una obligación impersonal', 'un deseo', 'un pasado'], a: 0, e: 'Tener que + infinitivo.' },
      { q: '« Hay que proteger el planeta » expresa…', o: ['una obligación impersonal', 'una obligación personal', 'una posibilidad', 'un recuerdo'], a: 0, e: 'Hay que + infinitivo.' },
      { q: 'Una campaña de concienciación sirve para…', o: ['sensibilizar al público', 'vender un producto', 'contar un cuento', 'enseñar matemáticas'], a: 0, e: 'Ici, sur les personnes âgées.' },
      { q: '« La soledad » significa…', o: ['la solitude', 'le soleil', 'la solidarité', 'la saleté'], a: 0, e: 'La soledad de los mayores.' },
      { q: '¿Por qué sonríe Paquita al final?', o: ['recuerda cuando eran jóvenes ella y su marido', 'ha ganado dinero', 'su nieta se va', 'ha perdido la pastilla'], a: 0, e: 'Eran muy guapos.' },
    ],
  },
  {
    id: 'es-pasado', short: 'Los tiempos del pasado', icon: 'PS', color: '',
    title: 'Grammaire : imperfecto, pretérito indefinido, pretérito perfecto',
    html: `
<h3>Repaso : los verbos en pasado</h3>
<p>Trois temps du passé : l’<b>imperfecto</b>, le <b>pretérito perfecto simple</b> (= <b>pretérito indefinido</b>) et le <b>pretérito perfecto compuesto</b>. Formation : <b>radical + terminaciones</b> (suffixes), selon le groupe -AR ou -ER/-IR.</p>
<h3>1. El imperfecto (≈ imparfait)</h3>
<div class="box prop"><b>-AR</b> (cantar) : cant<b>aba</b>, cant<b>abas</b>, cant<b>aba</b>, cant<b>ábamos</b>, cant<b>abais</b>, cant<b>aban</b><br><b>-ER / -IR</b> (comer, vivir) : com<b>ía</b>, com<b>ías</b>, com<b>ía</b>, com<b>íamos</b>, com<b>íais</b>, com<b>ían</b></div>
<p><b>Utilización</b> : la narración, la <b>descripción</b>, los <b>hábitos</b> (acciones repetidas), una acción del pasado <b>lenta</b> (qui dure).<br>Irréguliers : <b>ser</b> → era ; <b>ir</b> → iba ; <b>ver</b> → veía.</p>
<h3>2. El pretérito indefinido (≈ passé simple / passé composé)</h3>
<div class="box prop"><b>-AR</b> (cantar) : cant<b>é</b>, cant<b>aste</b>, cant<b>ó</b>, cant<b>amos</b>, cant<b>asteis</b>, cant<b>aron</b><br><b>-ER / -IR</b> (comer, vivir) : com<b>í</b>, com<b>iste</b>, com<b>ió</b>, com<b>imos</b>, com<b>isteis</b>, com<b>ieron</b></div>
<p><b>Utilización</b> : acción <b>terminada</b> del pasado, de <b>corta duración</b>, en un <b>momento concreto</b> (ayer, en 2003, un día…).<br>Irréguliers fréquents : ser / ir → fui, fuiste, fue… ; tener → tuve ; hacer → hice ; estar → estuve ; decir → dije.</p>
<h3>3. El pretérito perfecto compuesto (≈ passé composé récent)</h3>
<div class="box prop"><b>Haber</b> au présent de l’indicatif + <b>participio</b> (-AR → <b>-ado</b> ; -ER/-IR → <b>-ido</b>)<br>yo <b>he</b>, tú <b>has</b>, él/ella/usted <b>ha</b>, nosotros/as <b>hemos</b>, vosotros/as <b>habéis</b>, ellos/as <b>han</b> + cant<b>ado</b>, com<b>ido</b>, viv<b>ido</b></div>
<p><b>Utilización</b> : acción terminada en el pasado <b>muy reciente</b> (hoy, esta semana, este año…).</p>
${B('warn', 'Quand on parle du passé, on utilise surtout l’<b>imperfecto</b> (décor, habitudes) et l’<b>indefinido</b> (actions ponctuelles). Ex. : <i>Mientras la tía <b>planchaba</b>, la chica <b>llegó</b>.</i>')}
<h3>Identifier un verbe (exercice du cours)</h3>
<ul><li>era → ser, imperfecto ; llamaban → llamar, imp. ; hacían → hacer, imp. ; tenía → tener, imp. ; apuntaba → apuntar, imp.</li>
<li>son → ser, presente ; recuerdo → recordar, pres. ; vuelvo → volver, pres. ; crezco → crecer, pres. ; envejece → envejecer, pres. ; encontramos → encontrarse, pres. ; juegan → jugar, pres. ; peinamos → peinarse, pres. ; digo → decir, pres. ; cuesta → costar, pres. ; sigue → seguir, pres.</li></ul>
${B('ex', '<b>Méthode</b> : pour identifier un verbe, cherche ① l’<b>infinitif</b> (radical + -ar/-er/-ir ; attention aux diphtongues : recuerdo → recordar, vuelvo → volver), ② la <b>personne</b> (terminaison), ③ le <b>temps</b> (-aba/-ía = imperfecto ; -é/-ó/-ió = indefinido ; he/has/ha + -ado/-ido = perfecto).')}`,
    cards: [
      ['Imperfecto de cantar (yo)', 'cantaba'],
      ['Imperfecto de comer (nosotros)', 'comíamos'],
      ['Uso del imperfecto', 'Narración, descripción, hábitos, acción lenta'],
      ['Indefinido de cantar (él)', 'cantó'],
      ['Indefinido de vivir (ellos)', 'vivieron'],
      ['Uso del indefinido', 'Acción terminada, corta, en un momento concreto'],
      ['Formación del perfecto compuesto', 'haber (presente) + participio'],
      ['Participio de -AR / -ER/-IR', '-ado / -ido'],
      ['Haber au présent', 'he, has, ha, hemos, habéis, han'],
      ['Uso del perfecto compuesto', 'Acción terminada muy reciente'],
      ['Imperfecto de ser', 'era'],
      ['Indefinido de ser / ir (yo)', 'fui'],
      ['Indefinido de tener (yo)', 'tuve'],
      ['Indefinido de hacer (yo)', 'hice'],
    ],
    qcm: [
      { q: 'Imperfecto de « hablar » (yo) :', o: ['hablaba', 'hablé', 'he hablado', 'hablo'], a: 0, e: '-AR → -aba.' },
      { q: 'Indefinido de « comer » (él) :', o: ['comió', 'comía', 'ha comido', 'comí'], a: 0, e: '-ER → -ió.' },
      { q: '« Hemos vivido » está en…', o: ['pretérito perfecto compuesto', 'imperfecto', 'indefinido', 'presente'], a: 0, e: 'haber + participio.' },
      { q: 'Para describir una costumbre del pasado se usa…', o: ['el imperfecto', 'el indefinido', 'el futuro', 'el imperativo'], a: 0, e: 'Hábitos, descripción.' },
      { q: 'Ayer ___ al cine (yo, ir).', o: ['fui', 'iba', 'he ido', 'voy'], a: 0, e: 'Momento concreto terminado : indefinido.' },
      { q: '« Recuerdo » viene del verbo…', o: ['recordar', 'recuerdar', 'recorder', 'recurrir'], a: 0, e: 'Diphtongue o → ue.' },
      { q: 'Participio de « vivir » :', o: ['vivido', 'vivado', 'viviendo', 'vivo'], a: 0, e: '-IR → -ido.' },
      { q: 'Indefinido de « cantar » (ellos) :', o: ['cantaron', 'cantaban', 'cantaran', 'han cantado'], a: 0, e: '-AR → -aron.' },
      { q: '« Era » es el imperfecto de…', o: ['ser', 'ir', 'estar', 'haber'], a: 0, e: 'Irregular : era, eras, era…' },
      { q: 'Esta mañana ___ (yo, desayunar) cereales.', o: ['he desayunado', 'desayunaba', 'desayunaré', 'desayunara'], a: 0, e: 'Passé très récent (esta mañana) : perfecto compuesto.' },
    ],
  },
  {
    id: 'es-methode', short: 'Méthodes d’espagnol', icon: 'Mt', color: '',
    title: 'Méthodes d’espagnol : présenter un document, expression écrite, oral',
    html: `
<h3>1. Présenter un document</h3>
<ul><li>Nature : <i>El documento es un texto / un fragmento de un cuento / una campaña de concienciación / un cómic / un retrato / una foto…</i></li>
<li>Auteur et date : <i>Fue escrito / pintado por… en… ; Es de…</i></li>
<li>Thème : <i>El tema es… / El texto habla de… / Trata de…</i></li>
<li>Pour approfondir (aide du cours) : <i>Lo esencial de mi documento es… / Lo interesante, lo importante es… / Lo que me gusta es… / Lo que pienso es…</i></li></ul>
${B('ex', '<b>Exemple</b> : El texto se titula « A su imagen y semejanza ». Fue escrito por Gabriel García Márquez, un escritor colombiano. Es un texto autobiográfico porque el autor cuenta una experiencia personal.')}
<h3>2. Décrire une image</h3>
<ul><li><i>En primer plano</i> (au premier plan), <i>en segundo plano</i>, <i>al fondo</i> (au fond), <i>a la izquierda / a la derecha</i>, <i>en el centro</i>, <i>arriba / abajo</i>.</li>
<li>Décrire : <i>Se ve… / Hay… / Aparece…</i> ; une personne : <i>lleva</i> (elle porte), <i>parece</i> (elle a l’air) + adjectif.</li>
<li>Interpréter : <i>El artista quiere mostrar que… / Podemos pensar que…</i></li></ul>
<h3>3. Répondre aux questions de compréhension</h3>
<ul><li>Réponds par une <b>phrase complète</b> en reprenant les mots de la question.</li>
<li>Justifie avec une citation : <i>Lo dice en la línea 5 : « … »</i>.</li>
<li>Questions « ¿Por qué…? » → réponse « Porque… ».</li></ul>
<h3>4. L’expression écrite (EE)</h3>
<ul><li><b>Introduction</b> : reformule la question.</li>
<li><b>Donner son avis</b> : <i>En mi opinión / Creo que / Pienso que / Para mí</i>.</li>
<li><b>Organiser</b> : <i>Primero, … Luego / Después, … Además (de plus), … También (aussi), … Sin embargo (cependant), … Por ejemplo, …</i></li>
<li><b>Exprimer l’obligation</b> : <i>tener que + inf. / hay que + inf.</i> ; l’importance : <i>Es importante + inf.</i></li>
<li><b>Conclure</b> : <i>Para concluir / En conclusión / Todos podemos…</i></li></ul>
${B('warn', 'Relis-toi : <b>accents</b> (está, también, más), <b>ser / estar</b>, accord des adjectifs, <b>¿ ?</b> et <b>¡ !</b> au début et à la fin, conjugaison au bon temps du passé.')}
<h3>5. L’oral</h3>
<ul><li>Annonce le plan : <i>Primero voy a presentar el documento, luego…</i></li>
<li>Parle avec des <b>mots-clés</b>, regarde ton public.</li>
<li>Pour réfléchir : <i>Pues… / Bueno… / A ver…</i></li></ul>`,
    cards: [
      ['Présenter le thème', 'El tema es… / El texto habla de… / Trata de…'],
      ['L’essentiel de mon document est…', 'Lo esencial de mi documento es…'],
      ['Au premier plan / au fond', 'En primer plano / al fondo'],
      ['Donner son avis', 'En mi opinión / Creo que / Para mí'],
      ['Cependant', 'Sin embargo'],
      ['De plus / aussi', 'Además / también'],
      ['Conclure', 'Para concluir / En conclusión'],
      ['Elle porte / elle a l’air', 'Lleva / parece'],
      ['Ponctuation espagnole', '¿ ? et ¡ ! au début et à la fin'],
    ],
    qcm: [
      { q: '« Au premier plan » se dit :', o: ['en primer plano', 'al fondo', 'en primero', 'a la frente'], a: 0, e: 'Al fondo = au fond.' },
      { q: '« Sin embargo » signifie :', o: ['cependant', 'sans doute', 'en plus', 'par exemple'], a: 0, e: 'Connecteur d’opposition.' },
      { q: 'Pour donner son avis :', o: ['En mi opinión…', 'En mi opinion de…', 'Para mi opinión es…', 'Yo opino de que…'], a: 0, e: 'Ou : Creo que…' },
      { q: '« El texto trata de… » sert à :', o: ['présenter le thème', 'conclure', 'donner un exemple', 's’opposer'], a: 0, e: 'Trata de = parle de.' },
      { q: 'En espagnol, le point d’interrogation se met :', o: ['au début (¿) et à la fin (?)', 'seulement à la fin', 'seulement au début', 'jamais'], a: 0, e: '¿Por qué?' },
      { q: '« Lleva flores en el pelo » :', o: ['elle porte des fleurs dans les cheveux', 'elle lave des fleurs', 'elle vend des fleurs', 'elle dessine des fleurs'], a: 0, e: 'Llevar = porter.' },
    ],
  },
];

const METH = {
fr: {
    id: 'fr-methode', short: 'Méthodes de français', icon: 'Mt', color: '',
    title: 'Méthodes de français : analyser un texte, commentaire, paragraphe argumenté',
    html: `
<h3>1. Lire et analyser un texte</h3>
<ol><li><b>Situer</b> : auteur, œuvre, date, genre (roman, récit, conte, théâtre, poésie), mouvement ou contexte.</li>
<li><b>Repérer</b> : qui parle (narrateur, point de vue / focalisation), à qui, de quoi, où, quand.</li>
<li><b>Identifier le registre</b> : comique, tragique, pathétique, ironique, épique, lyrique, réaliste…</li>
<li><b>Relever les procédés</b> : champs lexicaux, figures de style, temps des verbes, types de phrases, rythme, ponctuation.</li></ol>
${B('def', '<b>Le trio d’analyse</b> : <b>citation</b> + <b>procédé</b> nommé + <b>interprétation</b> (l’effet produit).<br><i>Ex. : « … » (l. 4) : l’<b>hyperbole</b> souligne l’ambition démesurée de Duroy.</i>')}
<h3>2. Le commentaire de texte</h3>
<ul><li><b>Introduction</b> : accroche (contexte, auteur), présentation du texte (situation dans l’œuvre, thème), <b>problématique</b> (une question sur le « comment » et le « pourquoi »), annonce du plan.</li>
<li><b>Développement</b> : 2 ou 3 parties ; chaque partie a une idée directrice et 2 ou 3 sous-parties, chacune construite avec des trios d’analyse.</li>
<li><b>Transitions</b> : une phrase qui fait le bilan de la partie et annonce la suivante.</li>
<li><b>Conclusion</b> : réponse à la problématique, bilan, ouverture (autre œuvre, autre texte).</li></ul>
${B('warn', 'Erreurs à éviter : <b>paraphraser</b> (raconter le texte), lister des procédés sans les interpréter, citer sans guillemets ni ligne, oublier la problématique.')}
<h3>3. Le paragraphe argumenté</h3>
<ol><li>Une phrase d’<b>idée générale</b> qui répond à la question.</li>
<li>2 à 4 <b>arguments</b>, chacun avec un <b>exemple précis</b> (« Dans <i>Bel-Ami</i> de Maupassant, le personnage de… »).</li>
<li>Des <b>connecteurs</b> : d’abord, ensuite, de plus, en effet, ainsi, cependant, enfin.</li>
<li>Une phrase <b>bilan</b>.</li></ol>
<h3>4. Insérer une citation</h3>
<ul><li>Courte, entre guillemets, avec la ligne : « … » (l. 12).</li>
<li>Intégrée à ta phrase : <i>Le narrateur évoque « un sourire de mépris » (l. 8), ce qui montre…</i></li>
<li>Coupure avec […] si tu enlèves des mots.</li></ul>
<h3>5. Réussir une question d’interprétation ou une fiche de lecture</h3>
<ul><li>Réponds clairement dès la première phrase, puis justifie avec le texte.</li>
<li>Pour un livre : auteur, date, genre, narrateur, personnages, résumé, thèmes, procédés, ton avis argumenté.</li></ul>`,
    cards: [
      ['Le trio d’analyse', 'Citation + procédé + interprétation'],
      ['Problématique', 'Question sur le comment et le pourquoi du texte'],
      ['Plan de l’introduction du commentaire', 'Accroche, présentation, problématique, annonce du plan'],
      ['Conclusion du commentaire', 'Réponse à la problématique, bilan, ouverture'],
      ['Paraphrase', 'Erreur : raconter le texte au lieu de l’analyser'],
      ['Paragraphe argumenté', 'Idée générale, arguments + exemples, connecteurs, bilan'],
      ['Citer correctement', 'Guillemets + ligne, intégrée à la phrase'],
      ['Transition', 'Bilan de la partie + annonce de la suivante'],
    ],
    qcm: [
      { q: 'Le trio d’analyse comprend :', o: ['citation, procédé, interprétation', 'titre, auteur, date', 'intro, partie, conclusion', 'thème, rime, strophe'], a: 0, e: 'Toujours expliquer l’effet du procédé.' },
      { q: 'La problématique est :', o: ['une question qui guide le commentaire', 'le résumé du texte', 'la biographie de l’auteur', 'la conclusion'], a: 0, e: 'Elle porte sur le comment et le pourquoi.' },
      { q: 'Paraphraser, c’est :', o: ['raconter le texte sans l’analyser', 'citer le texte', 'conclure', 'faire une transition'], a: 0, e: 'Erreur fréquente.' },
      { q: 'L’ouverture se place :', o: ['à la fin de la conclusion', 'dans l’accroche', 'dans chaque partie', 'avant la problématique'], a: 0, e: 'Lien avec une autre œuvre.' },
      { q: 'Une citation doit être :', o: ['courte, entre guillemets, avec la ligne', 'longue et sans guillemets', 'résumée', 'en note de bas de page'], a: 0, e: '« … » (l. 12).' },
      { q: 'Un paragraphe argumenté finit par :', o: ['une phrase bilan', 'une question', 'une citation seule', 'un exemple'], a: 0, e: 'Il conclut l’idée.' },
    ],
},
ses: {
    id: 'ses-methode', short: 'Méthodes de SES', icon: 'Mt', color: '',
    title: 'Méthodes de SES : lire les données, répondre, argumenter',
    html: `
<h3>1. Répondre à une question : la méthode AEI</h3>
${B('def', '<b>A</b>ffirmer (l’idée, avec le vocabulaire du cours) → <b>E</b>xpliquer (le mécanisme, le « pourquoi ») → <b>I</b>llustrer (un exemple ou une donnée chiffrée du document).')}
${B('ex', '<b>Q</b> : Pourquoi la socialisation est-elle différenciée selon le milieu social ?<br><b>A</b> : Les instances de socialisation transmettent des normes et des valeurs différentes selon le milieu social. <b>E</b> : La famille, l’école, les pairs et les médias n’agissent pas de la même façon… <b>I</b> : Par exemple, d’après le document, 56 % des ouvriers… contre 29 % des cadres.')}
<h3>2. Présenter et lire un document</h3>
<ul><li><b>Présenter</b> : nature (tableau, graphique, texte), source, date, champ (qui ? où ?), unité.</li>
<li><b>Faire une phrase avec une donnée</b> : <i>Selon l’INSEE, en 2023, en France, 56 % des ouvriers…</i> (source, date, lieu, valeur avec l’unité).</li></ul>
<h3>3. Les calculs à connaître</h3>
<div class="box prop"><b>Proportion (part)</b> = partie / ensemble × 100<br><b>Taux de variation</b> = (valeur d’arrivée − valeur de départ) / valeur de départ × 100<br><b>Coefficient multiplicateur</b> = valeur d’arrivée / valeur de départ<br><b>Points de pourcentage</b> : écart entre deux pourcentages (de 20 % à 25 % = +5 points, pas +5 %)</div>
<ul><li>Coefficient 2 = « multiplié par 2 » = hausse de 100 %.</li>
<li>Un taux de variation négatif = baisse.</li></ul>
<h3>4. Lire un graphique offre / demande</h3>
<ul><li>La <b>demande</b> diminue quand le prix augmente (courbe décroissante) ; l’<b>offre</b> augmente avec le prix (courbe croissante).</li>
<li>L’<b>équilibre</b> est au croisement : prix et quantité d’équilibre.</li>
<li>Un choc (taxe, subvention, mode…) <b>déplace</b> une courbe : compare l’ancien et le nouvel équilibre.</li></ul>
<h3>5. Construire une argumentation</h3>
<ul><li>Introduction : définir les mots-clés, problématique, annonce du plan.</li>
<li>Un paragraphe = une idée, avec AEI.</li>
<li>Utilise les <b>notions du cours</b> (socialisation primaire, normes, marché concurrentiel…) et les <b>auteurs</b> (Durkheim, Walras…).</li></ul>`,
    cards: [
      ['Méthode AEI', 'Affirmer, Expliquer, Illustrer'],
      ['Taux de variation', '(arrivée − départ) / départ × 100'],
      ['Coefficient multiplicateur', 'arrivée / départ'],
      ['Proportion', 'partie / ensemble × 100'],
      ['De 20 % à 25 %', '+5 points de pourcentage'],
      ['Coefficient 2', 'Multiplié par 2 = hausse de 100 %'],
      ['Phrase avec une donnée', 'Source, date, lieu, valeur et unité'],
      ['Équilibre de marché', 'Croisement de l’offre et de la demande'],
    ],
    qcm: [
      { q: 'Un prix passe de 50 € à 60 €. Le taux de variation est :', o: ['+20 %', '+10 %', '+16,7 %', '+1,2 %'], a: 0, e: '(60 − 50)/50 × 100 = 20 %.' },
      { q: 'Un chômage passe de 8 % à 10 % : il augmente de…', o: ['2 points de pourcentage', '2 %', '20 points', '10 %'], a: 0, e: 'Écart entre deux pourcentages = points.' },
      { q: 'Coefficient multiplicateur de 40 à 120 :', o: ['3', '80', '2', '0,33'], a: 0, e: '120 / 40 = 3.' },
      { q: 'AEI signifie :', o: ['Affirmer, Expliquer, Illustrer', 'Analyser, Écrire, Imaginer', 'Annoncer, Énumérer, Interpréter', 'Argumenter, Exemplifier, Insister'], a: 0, e: 'Méthode de réponse.' },
      { q: 'Un coefficient multiplicateur de 2 correspond à :', o: ['une hausse de 100 %', 'une hausse de 2 %', 'une hausse de 200 %', 'une baisse'], a: 0, e: '(2 − 1) × 100 = 100 %.' },
      { q: 'Pour utiliser une donnée, il faut citer :', o: ['source, date, lieu, valeur et unité', 'seulement la valeur', 'seulement la source', 'rien'], a: 0, e: 'Phrase complète.' },
    ],
},
pc: {
    id: 'pc-methode', short: 'Méthodes de PC', icon: 'Mt', color: '',
    title: 'Méthodes de physique-chimie : résoudre et rédiger un exercice',
    html: `
<h3>1. Résoudre un exercice en 5 étapes</h3>
<ol><li><b>Lire</b> l’énoncé en entier et <b>relever les données</b> avec leurs unités (m = 2,5 g ; V = 250 mL).</li>
<li><b>Identifier</b> ce qu’on cherche et la <b>relation</b> du cours qui le relie aux données.</li>
<li><b>Convertir</b> dans les unités du Système international ou celles de la formule.</li>
<li>Écrire la <b>formule littérale</b>, puis l’<b>application numérique</b>.</li>
<li>Donner le <b>résultat</b> avec l’<b>unité</b> et le bon nombre de <b>chiffres significatifs</b>, puis vérifier qu’il est cohérent.</li></ol>
${B('ex', '<b>Exemple</b> : on dissout m = 2,5 g de sel dans V = 250 mL. Cm ?<br>Conversion : V = 250 mL = 0,250 L.<br>Formule : Cm = m / V.<br>Application : Cm = 2,5 / 0,250 = 10 g·L⁻¹ (2 c.s.).')}
<h3>2. Les conversions à maîtriser</h3>
<ul><li>1 L = 1 000 mL = 1 dm³ ; 1 mL = 1 cm³.</li>
<li>1 kg = 1 000 g ; 1 g = 1 000 mg.</li>
<li>1 s = 1 000 ms ; f (Hz) = 1 / T (s).</li>
<li>Puissances de 10 : k = 10³, m = 10⁻³, µ = 10⁻⁶, n = 10⁻⁹.</li></ul>
<h3>3. Chiffres significatifs et incertitudes</h3>
<ul><li>Le résultat a autant de c.s. que la donnée la <b>moins précise</b>.</li>
<li>Écrire un résultat de mesure : X = (valeur ± u(X)) unité.</li>
<li>Comparer à une référence : compatible si l’écart ≤ u(X).</li></ul>
<h3>4. Exploiter un graphique</h3>
<ul><li>Lire les axes (grandeur, unité) ; repérer une période sur plusieurs motifs pour plus de précision (mesure de n T puis division par n).</li>
<li>Droite passant par l’origine → proportionnalité ; coefficient directeur = rapport des deux grandeurs.</li></ul>
<h3>5. Rédiger un protocole expérimental</h3>
<ul><li>Matériel précis (verrerie : fiole jaugée, pipette jaugée, balance…).</li>
<li>Étapes numérotées, à l’impératif ou à l’infinitif.</li>
<li>Règles de sécurité (blouse, lunettes, gants).</li></ul>
${B('warn', 'Ne jamais donner un résultat <b>sans unité</b>. Toujours écrire la formule <b>avant</b> les nombres.')}`,
    cards: [
      ['5 étapes d’un exercice', 'Données, relation, conversions, formule puis calcul, résultat avec unité'],
      ['1 L = ? mL', '1 000 mL'],
      ['1 mL = ? cm³', '1 cm³'],
      ['Préfixe m (milli)', '10⁻³'],
      ['Préfixe µ (micro)', '10⁻⁶'],
      ['Chiffres significatifs du résultat', 'Comme la donnée la moins précise'],
      ['Écriture d’un résultat de mesure', 'X = (valeur ± u(X)) unité'],
      ['Mesurer une période précisément', 'Mesurer n périodes puis diviser par n'],
      ['Droite passant par l’origine', 'Proportionnalité'],
    ],
    qcm: [
      { q: '250 mL = ?', o: ['0,250 L', '2,50 L', '25 L', '0,025 L'], a: 0, e: '1 L = 1 000 mL.' },
      { q: 'Dans un calcul, on écrit d’abord :', o: ['la formule littérale', 'le résultat', 'l’unité seule', 'la conclusion'], a: 0, e: 'Puis l’application numérique.' },
      { q: '3,2 × 1,456 = 4,6592. Avec les bons c.s. :', o: ['4,7', '4,659', '4,6592', '5'], a: 0, e: '3,2 a 2 c.s. : on garde 2 c.s.' },
      { q: 'Le préfixe k signifie :', o: ['10³', '10⁻³', '10⁶', '10⁻⁶'], a: 0, e: 'kilo.' },
      { q: 'Pour mesurer une période avec précision :', o: ['mesurer plusieurs périodes et diviser', 'mesurer une seule période', 'estimer à l’œil', 'utiliser la fréquence du voisin'], a: 0, e: 'Réduit l’erreur de lecture.' },
      { q: 'Un résultat sans unité est :', o: ['incomplet (faux)', 'acceptable', 'plus précis', 'obligatoire'], a: 0, e: 'Toujours une unité.' },
    ],
},
snt: {
    id: 'snt-methode', short: 'Méthodes de SNT', icon: 'Mt', color: '',
    title: 'Méthodes de SNT : lire un document technique, écrire un programme',
    html: `
<h3>1. Répondre aux questions sur un document</h3>
<ul><li>Repère les <b>mots-clés</b> techniques (protocole, adresse IP, serveur, donnée, métadonnée…) et donne leur <b>définition</b>.</li>
<li>Réponds avec une phrase complète, puis un <b>exemple concret</b> (tirée du document ou de la vie quotidienne).</li>
<li>Pour un <b>enjeu</b> (vie privée, environnement, sécurité) : avantage + limite + solution.</li></ul>
<h3>2. Écrire un algorithme ou un programme Python</h3>
<ol><li><b>Comprendre</b> : quelles entrées ? quelle sortie attendue ? Fais un exemple à la main.</li>
<li><b>Décomposer</b> en étapes (pseudo-code) : variables, conditions (si… alors… sinon), boucles (pour, tant que).</li>
<li><b>Coder</b> : bonne indentation, noms de variables clairs, deux-points après if / for / while / def.</li>
<li><b>Tester</b> avec plusieurs valeurs, dont un cas limite (0, liste vide…).</li></ol>
${B('ex', '<b>Exemple</b> : afficher les nombres pairs de 0 à 10.<br><span class="code">for i in range(0, 11, 2):<br>&nbsp;&nbsp;&nbsp;&nbsp;print(i)</span>')}
<h3>3. Lire un programme : le tableau de suivi</h3>
<ul><li>Fais un tableau avec une colonne par variable et une ligne par étape.</li>
<li>Exécute le programme « à la main » ligne par ligne.</li></ul>
${B('warn', 'Erreurs fréquentes : oublier les <b>deux-points</b>, mauvaise <b>indentation</b>, confondre <b>=</b> (affectation) et <b>==</b> (comparaison), <span class="code">range(5)</span> va de 0 à 4.')}`,
    cards: [
      ['4 étapes pour programmer', 'Comprendre, décomposer, coder, tester'],
      ['= et ==', 'Affectation / comparaison'],
      ['range(5)', '0, 1, 2, 3, 4'],
      ['Après if / for / while / def', 'Deux-points et indentation'],
      ['Tableau de suivi', 'Une colonne par variable, une ligne par étape'],
      ['Répondre sur un enjeu', 'Avantage + limite + solution'],
    ],
    qcm: [
      { q: 'range(3) donne :', o: ['0, 1, 2', '1, 2, 3', '0, 1, 2, 3', '3'], a: 0, e: 'S’arrête avant 3.' },
      { q: 'En Python, == sert à :', o: ['comparer', 'affecter', 'additionner', 'afficher'], a: 0, e: '= affecte une valeur.' },
      { q: 'Après une ligne « if x > 0 », il faut :', o: ['les deux-points puis un bloc indenté', 'un point-virgule', 'rien', 'des accolades'], a: 0, e: 'Syntaxe Python.' },
      { q: 'Pour vérifier un programme, on le teste :', o: ['avec plusieurs valeurs, dont des cas limites', 'une seule fois', 'jamais', 'sans données'], a: 0, e: 'Ex. 0 ou liste vide.' },
    ],
},
};

const SES_SCI = {
  id: 'ses-sciences', short: 'Éco, socio, science po', icon: 'Sc', color: '#6C5CE7',
  title: 'Bilan : sciences économiques, sociologie, sciences politiques',
  html: `
<p>Les trois disciplines des SES étudient la société, mais avec des <b>objets</b>, des <b>méthodes</b> et une <b>vision de l’homme</b> différents.</p>
<table class="tbl"><tr><th></th><th>Sciences économiques</th><th>Sociologie</th></tr>
<tr><td><b>Objet</b></td><td>La <b>production des richesses</b>, leur utilisation, leur répartition</td><td>Le <b>comportement des hommes et des femmes en société</b></td></tr>
<tr><td><b>Questions</b></td><td>Comment produire efficacement ? Comment utiliser (consommer, investir) efficacement les ressources ? Comment répartir, allouer efficacement les <b>ressources rares</b> ? (le marché)</td><td>Comment des individus <b>font-ils société</b> ? Comment expliquer, comprendre les comportements sociaux ?</td></tr>
<tr><td><b>Méthodes</b></td><td><b>Modèle</b> reposant sur des <b>hypothèses simplificatrices</b> : rareté des ressources, rationalité des comportements individuels. Modèle = représentation simplifiée de la réalité.</td><td><b>Observation</b>, <b>enquêtes qualitatives</b> (entretiens) et <b>quantitatives</b> (questionnaires, statistiques)</td></tr>
<tr><td><b>Raisonnement</b></td><td><b>Hypothético-déductif</b> : poser des hypothèses puis dérouler le raisonnement. Expliquer les phénomènes économiques à partir des <b>choix des individus</b>, supposés rationnels, calculateurs (coûts / avantages) et intéressés.</td><td><b>Inductif</b> : partir de l’observation de faits particuliers pour en tirer des <b>généralités</b>. Expliquer et comprendre les comportements replacés dans leur <b>contexte</b>, sensibles aux <b>contraintes sociales</b>.</td></tr>
<tr><td><b>Vision de l’homme</b></td><td><b>Homo œconomicus</b> : individu rationnel, calculateur et intéressé</td><td><b>Homo sociologicus</b> : individu soumis à des contraintes sociales</td></tr>
<tr><td><b>Définition</b></td><td>Science des <b>choix rationnels</b> en situation de <b>rareté</b></td><td>Science des <b>comportements contraints</b> par l’environnement social</td></tr></table>
${B('def', '<b>Les sciences politiques</b> forment la troisième discipline : elles étudient le <b>pouvoir</b>, l’État, les institutions, les élections et la participation politique. Complète la colonne avec ce que ton professeur a donné en cours.')}
${B('prop', '<b>Lien avec les chapitres</b> : le <b>marché</b> utilise la démarche économique (modèle, homo œconomicus) ; la <b>socialisation</b> et Durkheim utilisent la démarche sociologique (contraintes sociales, enquêtes).')}`,
  cards: [
    ['Objet des sciences économiques', 'La production des richesses, leur utilisation et leur répartition'],
    ['Objet de la sociologie', 'Le comportement des hommes et des femmes en société'],
    ['Hypothèses du modèle économique', 'Rareté des ressources et rationalité des comportements individuels'],
    ['Modèle', 'Représentation simplifiée de la réalité'],
    ['Raisonnement hypothético-déductif', 'Poser des hypothèses puis en déduire des conséquences'],
    ['Raisonnement inductif', 'Partir de faits particuliers observés pour en tirer des généralités'],
    ['Homo œconomicus', 'Individu rationnel, calculateur et intéressé'],
    ['Homo sociologicus', 'Individu soumis à des contraintes sociales'],
    ['Définition des sciences économiques', 'Science des choix rationnels en situation de rareté'],
    ['Définition de la sociologie', 'Science des comportements contraints par l’environnement social'],
    ['Méthodes de la sociologie', 'Observation, enquêtes qualitatives et quantitatives'],
  ],
  qcm: [
    { q: 'L’objet des sciences économiques est :', o: ['la production, l’utilisation et la répartition des richesses', 'le comportement des individus en société', 'le pouvoir politique', 'l’histoire des peuples'], a: 0, e: 'La socio étudie les comportements en société.' },
    { q: 'L’homo sociologicus est un individu :', o: ['soumis à des contraintes sociales', 'rationnel et calculateur', 'totalement libre', 'qui maximise son profit'], a: 0, e: 'L’homo œconomicus, lui, est rationnel et calculateur.' },
    { q: 'Le raisonnement de la sociologie est surtout :', o: ['inductif', 'hypothético-déductif', 'mathématique uniquement', 'religieux'], a: 0, e: 'On part de l’observation de faits particuliers.' },
    { q: 'Les deux hypothèses du modèle économique sont :', o: ['rareté des ressources et rationalité', 'abondance et altruisme', 'contraintes sociales et normes', 'pouvoir et élections'], a: 0, e: 'Le modèle simplifie la réalité à partir de ces hypothèses.' },
    { q: 'Un entretien approfondi avec 20 personnes est une enquête :', o: ['qualitative', 'quantitative', 'hypothético-déductive', 'économique'], a: 0, e: 'Quantitative = questionnaires sur un grand nombre, statistiques.' },
    { q: 'La science économique est définie comme :', o: ['la science des choix rationnels en situation de rareté', 'la science des comportements contraints', 'la science du pouvoir', 'la science des marchés financiers seulement'], a: 0, e: 'Les ressources sont rares, il faut choisir.' },
    { q: '« Comment des individus font-ils société ? » est une question de :', o: ['sociologie', 'sciences économiques', 'sciences politiques', 'physique'], a: 0, e: 'C’est la question fondatrice de la sociologie.' },
    { q: 'Un modèle est :', o: ['une représentation simplifiée de la réalité', 'une copie exacte de la réalité', 'une loi votée', 'une enquête de terrain'], a: 0, e: 'Il repose sur des hypothèses simplificatrices.' },
  ],
};
const SES_CALC = {
  id: 'ses-calculs', short: 'Formules de calcul', icon: '%', color: '#E17055',
  title: 'SES : les calculs et leurs phrases modèles',
  html: `
<p>Pour chaque question chiffrée : repère le <b>mot-clé</b>, fais le <b>bon calcul</b>, puis rédige avec la <b>phrase modèle</b>. Exemple suivi : les femmes licenciées à la Fédération française de savate (FFSavate).</p>
<h3>1. Une part (une seule année)</h3>
${B('def', '« Quelle <b>part</b> / quel % / quel poids représente X <b>dans</b> Y en 2013 ? »<br><b>% de répartition</b> = (Élément / Ensemble) × 100')}
<p><i>Phrase modèle</i> : En 2013, en France, les femmes représentent 30,2 % des licenciés de la FFSavate. <b>Ne pas écrire le mot « part »</b> dans la phrase.</p>
<h3>2. L’évolution d’une part (deux %)</h3>
${B('def', '« Calculez l’<b>évolution de la part</b> / du pourcentage entre 2013 et 2024 »<br><b>Points de %</b> = % arrivée − % départ')}
<p><i>Phrase modèle</i> : Entre 2013 et 2024, en France, la part des femmes parmi les licenciés a augmenté de <b>8,7 points de pourcentage</b>, passant de 30,2 % à 38,9 %.</p>
${B('warn', 'Quand on compare deux pourcentages, on parle en <b>points</b>, jamais en %.')}
<h3>3. L’évolution d’un nombre : taux de variation</h3>
${B('def', '« À l’aide d’un <b>taux de variation</b> » / « de combien (en %) a augmenté le <b>nombre</b> »<br><b>Taux de variation</b> = ((VA − VD) / VD) × 100<br>VA = valeur d’arrivée, VD = valeur de départ.')}
<p><i>Phrase modèle</i> : Entre 2013 et 2024, en France, le nombre de femmes licenciées a augmenté de <b>52 %</b>.</p>
<h3>4. Multiplié par : coefficient multiplicateur</h3>
${B('def', '« <b>Par combien</b> a été multiplié… » / « à l’aide d’un <b>coefficient multiplicateur</b> »<br><b>CM</b> = VA / VD')}
<p><i>Phrase modèle</i> : Entre 2013 et 2024, en France, le nombre de femmes licenciées a été <b>multiplié par 1,52</b>.</p>
<h3>5. Indice base 100</h3>
${B('def', '« Calculez l’<b>indice</b> (base 100 en 2013) » / « s’il y avait eu 100… »<br><b>Indice</b> = (VA / VD) × 100')}
<p><i>Phrase modèle</i> : S’il y avait eu 100 femmes licenciées en 2013 en France, il y en aurait eu <b>152</b> en 2024.</p>
<h3>6. La signification d’un chiffre</h3>
${B('def', '« Donnez la <b>signification</b> de 14 719 » : une phrase avec <b>5 éléments</b> : <b>source + date + lieu + qui/quoi + chiffre avec unité</b>.')}
<p><i>Phrase modèle</i> : Selon le ministère des Sports, en 2013, en France, 14 719 femmes étaient licenciées à la Fédération française de savate.</p>
<h3>Récapitulatif</h3>
<table class="tbl"><tr><th>Mot-clé</th><th>Calcul</th><th>Résultat de l’exemple</th></tr>
<tr><td>Part (1 année)</td><td>Élément / Ensemble × 100</td><td>30,2 %</td></tr>
<tr><td>Évolution d’une part</td><td>% arrivée − % départ</td><td>+8,7 points</td></tr>
<tr><td>Évolution d’un nombre</td><td>(VA − VD) / VD × 100</td><td>+52 %</td></tr>
<tr><td>Multiplié par</td><td>VA / VD</td><td>× 1,52</td></tr>
<tr><td>Indice base 100</td><td>VA / VD × 100</td><td>152</td></tr>
<tr><td>Signification</td><td>source + date + lieu + qui/quoi + chiffre</td><td>14 719 femmes</td></tr></table>
${B('prop', '<b>Astuce</b> : les trois calculs d’évolution d’un nombre se déduisent l’un de l’autre. CM = 1,52 ⇔ indice = 152 ⇔ taux de variation = +52 %. Taux de variation = indice − 100 = (CM − 1) × 100.')}`,
  cards: [
    ['Calcul d’une part (% de répartition)', '(Élément / Ensemble) × 100'],
    ['Évolution d’une part entre deux années', 'En points de % : % arrivée − % départ'],
    ['Taux de variation', '((VA − VD) / VD) × 100'],
    ['Coefficient multiplicateur', 'CM = VA / VD'],
    ['Indice base 100', 'I = (VA / VD) × 100'],
    ['Les 5 éléments d’une phrase de signification', 'Source + date + lieu + qui/quoi + chiffre avec unité'],
    ['Mot à ne pas écrire dans la phrase d’une part', 'Le mot « part »'],
    ['Passer d’un CM à un taux de variation', 'Taux = (CM − 1) × 100'],
    ['Passer d’un indice à un taux de variation', 'Taux = indice − 100'],
    ['« De combien (en %) a augmenté le nombre » : quel calcul ?', 'Un taux de variation'],
  ],
  qcm: [
    { q: '« Quelle part représentent les femmes dans les licenciés en 2013 ? » Quel calcul ?', o: ['(Élément / Ensemble) × 100', '(VA − VD) / VD × 100', 'VA / VD', '% arrivée − % départ'], a: 0, e: 'Une seule année : % de répartition.' },
    { q: 'Une part passe de 30,2 % à 38,9 %. L’évolution est de :', o: ['+8,7 points de pourcentage', '+8,7 %', '+28,8 %', '× 1,29'], a: 0, e: 'Entre deux %, on parle en points.' },
    { q: 'Le taux de variation se calcule :', o: ['((VA − VD) / VD) × 100', '(VA / VD) × 100', 'VA − VD', '((VA − VD) / VA) × 100'], a: 0, e: 'On divise toujours par la valeur de départ.' },
    { q: 'Un nombre passe de 200 à 300. Le coefficient multiplicateur est :', o: ['1,5', '50', '150', '0,67'], a: 0, e: 'CM = 300 / 200 = 1,5.' },
    { q: 'Un nombre passe de 200 à 300. L’indice base 100 de l’arrivée vaut :', o: ['150', '50', '1,5', '300'], a: 0, e: 'I = 300 / 200 × 100 = 150.' },
    { q: 'Un indice de 152 correspond à un taux de variation de :', o: ['+52 %', '+152 %', '+1,52 %', '−48 %'], a: 0, e: 'Taux = indice − 100.' },
    { q: 'Un coefficient multiplicateur de 0,8 signifie :', o: ['une baisse de 20 %', 'une hausse de 80 %', 'une baisse de 80 %', 'une hausse de 8 %'], a: 0, e: '(0,8 − 1) × 100 = −20 %.' },
    { q: 'Une phrase de signification contient :', o: ['source, date, lieu, qui/quoi, chiffre avec unité', 'seulement le chiffre', 'le calcul détaillé', 'une opinion personnelle'], a: 0, e: '5 éléments obligatoires.' },
    { q: '« S’il y avait eu 100… en 2013, il y en aurait eu… » : c’est la phrase modèle de :', o: ['l’indice base 100', 'la part', 'les points de %', 'la signification'], a: 0, e: 'Indice = VA / VD × 100.' },
    { q: '« Par combien a été multiplié le nombre de licenciés ? » Quel calcul ?', o: ['VA / VD', 'VA − VD', '(VA − VD) / VD × 100', 'Élément / Ensemble × 100'], a: 0, e: 'C’est le coefficient multiplicateur.' },
  ],
};
SES_CH.push(SES_SCI, SES_CALC);
// Compléments tirés des diaporamas d'histoire-géo (cartes et QCM ajoutés aux chapitres existants)
const HG_ADD = {
  'hg-period': {
    cards: [
      ['Belle Époque', '1900-1914 : expression née après la Première Guerre mondiale'],
      ['Début du XXe siècle pour les historiens', '1914, début de la Grande Guerre'],
      ['Outil essentiel pour situer les périodes', 'La frise chronologique'],
    ],
    qcm: [
      { q: 'L’expression « Belle Époque » (1900-1914) est apparue :', o: ['après la Première Guerre mondiale', 'en 1900', 'au Moyen Âge', 'pendant la Révolution française'], a: 0, e: 'Les noms d’époques sont donnés après coup.' },
      { q: 'Pour les historiens, le XXe siècle commence vraiment en :', o: ['1914', '1901', '1900', '1945'], a: 0, e: 'Début de la Grande Guerre : une rupture militaire.' },
      { q: 'Quand la périodisation se met-elle en place ?', o: ['Au XIXe siècle', 'Dans l’Antiquité', 'Au Moyen Âge', 'En 1945'], a: 0, e: 'Par besoin pratique (travail, fêtes religieuses).' },
    ],
  },
  'hg-athenes': {
    cards: [
      ['Ostracisme', 'Vote permettant de bannir un citoyen jugé dangereux pour la démocratie'],
      ['Qui participe à la vie politique à Athènes ?', 'Les citoyens : hommes libres de plus de 18 ans, nés de parents athéniens'],
    ],
    qcm: [
      { q: 'L’ostracisme permet de :', o: ['bannir un citoyen jugé dangereux pour la démocratie', 'élire les stratèges', 'tirer au sort la Boulè', 'déclarer la guerre aux Perses'], a: 0, e: 'Un vote de l’Ecclésia.' },
      { q: 'Qui est exclu de la vie politique athénienne ?', o: ['Les femmes, les esclaves et les métèques', 'Les stratèges', 'Les citoyens pauvres', 'Les hommes de plus de 18 ans'], a: 0, e: 'Seuls les citoyens masculins libres participent.' },
    ],
  },
  'hg-rome': {
    cards: [
      ['Res publica', '« Chose publique » : la République romaine, gouvernée par le Sénat au nom du peuple'],
      ['Pourquoi la République entre-t-elle en crise ?', 'Les conquêtes rendent l’immense territoire difficile à gouverner et enrichissent des généraux rivaux'],
      ['Princeps', '« Le premier » des citoyens : titre d’Octave-Auguste'],
      ['Cité de droit latin', 'Seuls les anciens magistrats deviennent citoyens romains'],
      ['Cité pérégrine', 'Habitants libres mais sujets de l’empereur, pas citoyens'],
    ],
    qcm: [
      { q: 'Quelle bataille fait d’Octave le seul maître de Rome ?', o: ['Actium (31 av. J.-C.)', 'Marathon (490 av. J.-C.)', 'Salamine (480 av. J.-C.)', 'Chéronée (338 av. J.-C.)'], a: 0, e: 'Il bat Marc Antoine et met fin à la République.' },
      { q: 'Pendant la République, Rome est gouvernée par :', o: ['le Sénat au nom du peuple', 'un empereur', 'l’Ecclésia', 'un roi'], a: 0, e: 'Res publica = « chose publique ».' },
      { q: 'Dans une cité de droit latin :', o: ['seuls les anciens magistrats deviennent citoyens', 'tous les hommes libres sont citoyens', 'personne n’est citoyen', 'seuls les soldats sont citoyens'], a: 0, e: 'Droit romain : tous citoyens ; pérégrine : sujets.' },
      { q: 'Comment un soldat auxiliaire obtient-il la citoyenneté romaine ?', o: ['Après son service dans l’armée', 'À sa naissance', 'En payant un tribut', 'Jamais'], a: 0, e: 'L’armée diffuse la citoyenneté.' },
      { q: 'Quelle était la rivalité majeure à la fin de la République ?', o: ['Marc Antoine contre Octave', 'Périclès contre Clisthène', 'Rome contre Sparte', 'Constantin contre Théodose'], a: 0, e: 'Elle se termine à Actium en 31 av. J.-C.' },
    ],
  },
  'hg-medit': {
    cards: [
      ['Villes qui dominent le commerce méditerranéen', 'Venise, Gênes, Pise'],
      ['Comptoir', 'Établissement commercial dans un port étranger (Constantinople, Alexandrie, Tunis, Acre, Antioche)'],
      ['Produits de luxe importés', 'Épices, soie, pierres précieuses'],
      ['Où sont revendues les marchandises ?', 'Foires de Champagne, villes du Rhin (Strasbourg)'],
      ['Auteurs grecs traduits en arabe', 'Aristote, Euclide, Pythagore'],
      ['1142', 'Première traduction latine du Coran'],
      ['Chapelle palatine de Palerme', 'Syncrétisme : plan en croix (chrétien), mosaïques dorées (byzantines), décors géométriques en marbre (musulmans)'],
      ['Après 1212, quel royaume reste musulman ?', 'Le royaume de Grenade (jusqu’en 1492)'],
    ],
    qcm: [
      { q: 'Quelles villes dominent le commerce en Méditerranée à partir du XIe siècle ?', o: ['Venise, Gênes, Pise', 'Rome, Paris, Londres', 'Bagdad, Le Caire, Cordoue', 'Athènes, Sparte, Corinthe'], a: 0, e: 'Les villes italiennes signent des accords avec Byzantins et musulmans.' },
      { q: 'Aux XIIe-XIIIe siècles, quelle civilisation est affaiblie ?', o: ['L’Empire byzantin', 'L’Occident chrétien', 'Le monde musulman', 'Aucune'], a: 0, e: 'Occident chrétien et monde musulman sont en expansion.' },
      { q: 'Les musulmans traduisent les œuvres grecques :', o: ['du grec vers l’arabe', 'du latin vers le grec', 'de l’arabe vers le chinois', 'ils ne les traduisent pas'], a: 0, e: 'Puis Tolède et Palerme les traduisent en latin.' },
      { q: 'Dans la chapelle palatine de Palerme, les mosaïques dorées sont d’influence :', o: ['byzantine', 'musulmane', 'romaine antique', 'grecque antique'], a: 0, e: 'Plan en croix = chrétien ; marbre géométrique = musulman.' },
      { q: 'Les marchandises de Méditerranée sont revendues :', o: ['dans les foires de Champagne', 'uniquement à Venise', 'en Amérique', 'à Athènes'], a: 0, e: 'Et dans les villes du Rhin comme Strasbourg.' },
      { q: 'Le sac de Constantinople (1204) provoque :', o: ['la rupture définitive entre chrétiens d’Orient et d’Occident', 'la fin de la Reconquista', 'la création des États latins', 'la prise de Jérusalem par Saladin'], a: 0, e: '4e croisade.' },
    ],
  },
  'hg-risques': {
    cards: [
      ['Point chaud', 'Zone volcanique à l’intérieur d’une plaque (ex : Hawaï)'],
      ['Volcan explosif vs effusif', 'Explosif : très dangereux (mont Saint Helens). Effusif : coulées de lave, moins dangereux (Piton de la Fournaise)'],
      ['Exemple d’épidémie tropicale', 'Le paludisme, transmis par les moustiques'],
      ['Régions les plus vulnérables', 'Afrique subsaharienne, Moyen-Orient, Asie du Sud'],
      ['Exemple d’intérêts divergents face au climat', 'Retrait des États-Unis de l’accord de Paris annoncé par Donald Trump en 2017'],
    ],
    qcm: [
      { q: 'Hawaï est un exemple de :', o: ['point chaud', 'ceinture de feu', 'risque industriel', 'cyclone'], a: 0, e: 'Volcanisme à l’intérieur d’une plaque.' },
      { q: 'Le Piton de la Fournaise (La Réunion) est un volcan :', o: ['effusif', 'explosif', 'éteint', 'sous-marin uniquement'], a: 0, e: 'Coulées de lave, moins dangereux.' },
      { q: 'Le paludisme est :', o: ['une épidémie transmise par les moustiques', 'une pandémie mondiale comme le Covid-19', 'un risque industriel', 'un risque climatique'], a: 0, e: 'Favorisé par les conditions tropicales.' },
      { q: 'En 2017, Donald Trump annonce le retrait des États-Unis :', o: ['de l’accord de Paris', 'de l’OPEP', 'de la COP26', 'de l’ONU'], a: 0, e: 'Exemple d’intérêts économiques qui freinent l’action climatique.' },
      { q: 'Avec le temps, après une catastrophe :', o: ['la mémoire du risque peut diminuer', 'le risque disparaît', 'l’aléa devient nul', 'la vulnérabilité augmente toujours'], a: 0, e: 'D’où l’importance de l’éducation.' },
    ],
  },
  'hg-energie': {
    cards: [
      ['Part du pétrole dans la consommation (1965 → 2016)', '41 % → 31 %'],
      ['Énergie fossile dont la part augmente', 'Le gaz (17 % → 21 %), grâce au gaz de schiste'],
      ['Part des renouvelables en 2020', 'Environ 15 % des besoins énergétiques mondiaux'],
      ['Grandes firmes pétrolières', 'ExxonMobil, BP, Shell, Total, Gazprom'],
      ['Inflation en France en 2022', '5,6 % (carburants au-dessus de 2 €/L)'],
      ['Accès à l’électricité en Afrique subsaharienne', 'Moins de 40 % de la population'],
      ['Efficacité énergétique à 3 échelles', 'Mondiale : accords (COP26) ; nationale : sensibilisation ; locale : subventions pour la rénovation'],
    ],
    qcm: [
      { q: 'Entre 1965 et 2016, la part du pétrole dans la consommation mondiale :', o: ['baisse (41 % → 31 %)', 'augmente (31 % → 41 %)', 'reste stable', 'tombe à 0'], a: 0, e: 'Mais les volumes consommés augmentent.' },
      { q: 'Quelle énergie fossile voit sa part augmenter ?', o: ['Le gaz', 'Le charbon', 'Le pétrole', 'Aucune'], a: 0, e: 'Essor du gaz de schiste aux États-Unis et au Canada.' },
      { q: 'En 2020, les renouvelables couvrent environ :', o: ['15 % des besoins mondiaux', '50 %', '80 %', '1 %'], a: 0, e: 'Production multipliée par 100 entre 2000 et 2018.' },
      { q: 'Laquelle n’est PAS une grande firme pétrolière ?', o: ['Airbus', 'ExxonMobil', 'Total', 'Gazprom'], a: 0, e: 'Les firmes citées : ExxonMobil, BP, Shell, Total, Gazprom.' },
      { q: 'Subventionner la rénovation énergétique des logements se fait à l’échelle :', o: ['locale', 'mondiale', 'continentale', 'aucune'], a: 0, e: 'Mondiale : accords ; nationale : campagnes de sensibilisation.' },
      { q: 'Pourquoi la transition énergétique est-elle incomplète ?', o: ['Engagements insuffisants, habitudes difficiles à changer, rénovations rares', 'Parce qu’il n’y a plus de pétrole', 'Parce que les renouvelables n’existent pas', 'Parce que tous les pays sont d’accord'], a: 0, e: 'Les engagements de la COP26 ne suffisent pas pour +1,5 °C.' },
    ],
  },
};
HG_CH.forEach(c => { const a = HG_ADD[c.id]; if (a) { c.cards.push(...a.cards); c.qcm.push(...a.qcm); } });

// ---------- DST commun de physique-chimie du 15 décembre ----------
const PC_DST = {
  id: 'pc-dst', short: 'DST du 15 décembre', icon: 'DST', color: '#E84118',
  title: 'DST commun : espèces chimiques, solutions aqueuses, le son',
  html: `
${B('warn', '<b>Consignes du professeur</b> : maîtriser les <b>relations mathématiques</b>, les <b>conversions d’unités</b> et les <b>protocoles expérimentaux</b>. Apprendre les définitions ne suffit pas : il faut raisonner, justifier et se débrouiller seul. <b>Calculatrice indispensable.</b> Revois aussi tes exercices corrigés et tes TP.')}
<h3>Ce qu’il faut savoir (liste du professeur)</h3>
<table class="tbl"><tr><th>Chapitre</th><th>Notions</th></tr>
<tr><td><b>1. Identification des espèces chimiques</b></td><td>Corps purs et mélanges · tests d’identification · masse volumique et conversions · chromatographie</td></tr>
<tr><td><b>2. Composition des solutions aqueuses</b></td><td>Soluté, solvant, solution · concentration massique · masse volumique ≠ concentration massique · calculs de dissolution et de dilution · protocoles et choix de la verrerie</td></tr>
<tr><td><b>3. Émission et perception du son</b></td><td>Émission et propagation · période, fréquence, lecture de graphique · hauteur, timbre, intensité · audible, infrasons, ultrasons · vitesse du son</td></tr></table>
<h3>1. Les formules à connaître</h3>
<table class="tbl"><tr><th>Grandeur</th><th>Formule</th><th>Unités</th></tr>
<tr><td>Masse volumique</td><td><b>ρ = m / V</b></td><td>g/mL, g/L, kg/m³</td></tr>
<tr><td>Densité</td><td><b>d = ρ / ρ<sub>eau</sub></b></td><td>sans unité</td></tr>
<tr><td>Concentration massique</td><td><b>C<sub>m</sub> = m<sub>soluté</sub> / V<sub>solution</sub></b></td><td>g/L</td></tr>
<tr><td>Dilution</td><td><b>C<sub>0</sub> × V<sub>0</sub> = C<sub>1</sub> × V<sub>1</sub></b></td><td>la masse de soluté se conserve</td></tr>
<tr><td>Facteur de dilution</td><td><b>F = C<sub>0</sub> / C<sub>1</sub> = V<sub>1</sub> / V<sub>0</sub></b></td><td>sans unité, F &gt; 1</td></tr>
<tr><td>Fréquence</td><td><b>f = 1 / T</b></td><td>f en Hz, T en s</td></tr>
<tr><td>Vitesse</td><td><b>v = d / Δt</b></td><td>m/s, d en m, Δt en s</td></tr></table>
${B('def', '<b>Masse volumique ≠ concentration massique</b> : ρ = masse de la <b>solution</b> / volume de solution ; C<sub>m</sub> = masse du <b>soluté</b> / volume de solution. Les deux s’expriment en g/L mais ne mesurent pas la même chose.')}
<h3>2. Les conversions</h3>
<ul><li>Volumes : <b>1 L = 1 dm³ = 1 000 mL = 1 000 cm³</b> ; 1 mL = 1 cm³ ; <b>1 m³ = 1 000 L</b>.</li>
<li>Masses : 1 kg = 1 000 g ; 1 g = 1 000 mg.</li>
<li>Masse volumique : <b>1 g/mL = 1 g/cm³ = 1 kg/L = 1 000 g/L = 1 000 kg/m³</b>. Eau : ρ = 1,0 g/mL.</li>
<li>Temps et fréquence : 1 ms = 0,001 s ; 1 kHz = 1 000 Hz.</li></ul>
${B('warn', 'Toujours <b>convertir avant de calculer</b> : V en L pour avoir C<sub>m</sub> en g/L, T en s pour avoir f en Hz.')}
<h3>3. Les tests d’identification</h3>
<table class="tbl"><tr><th>Espèce</th><th>Test</th><th>Résultat positif</th></tr>
<tr><td>Eau</td><td>sulfate de cuivre anhydre (blanc)</td><td>devient <b>bleu</b></td></tr>
<tr><td>Dioxyde de carbone</td><td>eau de chaux</td><td><b>se trouble</b></td></tr>
<tr><td>Dioxygène</td><td>bûchette incandescente</td><td><b>se rallume</b></td></tr>
<tr><td>Dihydrogène</td><td>flamme</td><td>petite <b>détonation</b></td></tr></table>
<p>Un <b>corps pur</b> se reconnaît à ses caractéristiques physiques (température de fusion ou d’ébullition constante, masse volumique). Un <b>mélange</b> contient plusieurs espèces : homogène (une seule phase) ou hétérogène.</p>
<h3>4. La chromatographie (CCM)</h3>
<ul><li>Ligne de dépôt au <b>crayon</b>, au-dessus du niveau de l’<b>éluant</b> ; l’éluant monte par capillarité.</li>
<li>Une espèce <b>pure</b> donne <b>une seule tache</b>. Deux taches à la <b>même hauteur</b> = même espèce : on identifie en comparant avec des références.</li></ul>
<h3>5. Protocoles et verrerie</h3>
<p><b>Dissolution</b> (préparer V d’une solution de concentration C<sub>m</sub>) : calculer m = C<sub>m</sub> × V ; peser m avec une <b>balance</b> (coupelle, spatule) ; verser dans une <b>fiole jaugée</b> avec un entonnoir et rincer ; remplir aux 3/4 d’eau distillée, agiter pour dissoudre ; compléter <b>jusqu’au trait de jauge</b> ; boucher et homogénéiser.</p>
<p><b>Dilution</b> : calculer V<sub>0</sub> = C<sub>1</sub> × V<sub>1</sub> / C<sub>0</sub> ; prélever V<sub>0</sub> de solution mère avec une <b>pipette jaugée</b> (et une propipette) ; verser dans une <b>fiole jaugée</b> de volume V<sub>1</sub> ; compléter à l’eau distillée jusqu’au trait de jauge ; boucher et homogénéiser.</p>
${B('def', '<b>Choix de la verrerie</b> : pour un volume <b>précis</b>, on utilise la <b>pipette jaugée</b> (prélever) et la <b>fiole jaugée</b> (préparer). Le bécher et l’éprouvette graduée ne sont <b>pas assez précis</b>.')}
<h3>6. Le son</h3>
<ul><li>Un son est produit par un objet qui <b>vibre</b> ; il se propage dans un <b>milieu matériel</b>, <b>pas dans le vide</b>. Vitesse dans l’air ≈ <b>340 m/s</b> ; plus rapide dans l’eau et les solides.</li>
<li>Sur un graphique : mesurer <b>plusieurs périodes</b> puis diviser, pour plus de précision ; puis f = 1 / T.</li>
<li><b>Hauteur</b> ↔ fréquence (aigu = f élevée) ; <b>timbre</b> ↔ forme du signal ; <b>intensité</b> ↔ amplitude, niveau sonore en <b>dB</b> (sonomètre).</li>
<li><b>Audible</b> : 20 Hz à 20 kHz ; <b>infrasons</b> &lt; 20 Hz ; <b>ultrasons</b> &gt; 20 kHz.</li></ul>`,
  cards: [
    ['Masse volumique', 'ρ = m / V'],
    ['Concentration massique', 'Cm = m(soluté) / V(solution), en g/L'],
    ['Différence ρ et Cm', 'ρ : masse de la solution / volume ; Cm : masse du soluté / volume de solution'],
    ['Relation de dilution', 'C0 × V0 = C1 × V1 (la masse de soluté se conserve)'],
    ['Facteur de dilution', 'F = C0 / C1 = V1 / V0'],
    ['1 g/mL en kg/m³', '1 000 kg/m³'],
    ['1 m³ en L', '1 000 L'],
    ['Verrerie pour prélever un volume précis', 'La pipette jaugée'],
    ['Verrerie pour préparer une solution de volume précis', 'La fiole jaugée'],
    ['Test du dioxyde de carbone', 'L’eau de chaux se trouble'],
    ['Test de l’eau', 'Le sulfate de cuivre anhydre devient bleu'],
    ['Infrasons et ultrasons', 'Infrasons < 20 Hz ; ultrasons > 20 kHz'],
    ['Relation fréquence-période', 'f = 1 / T (f en Hz, T en s)'],
    ['Vitesse du son dans l’air', 'Environ 340 m/s'],
  ],
  qcm: [
    { q: 'On dissout 5 g de sel dans 250 mL de solution. Cm vaut :', o: ['20 g/L', '1,25 g/L', '50 g/L', '0,02 g/L'], a: 0, e: 'Cm = 5 / 0,250 = 20 g/L (V en L).' },
    { q: 'Pour prélever précisément 10,0 mL de solution mère, on utilise :', o: ['une pipette jaugée', 'un bécher', 'une éprouvette graduée', 'un erlenmeyer'], a: 0, e: 'La verrerie jaugée est la plus précise.' },
    { q: 'On dilue 10 fois une solution à 50 g/L. La concentration de la solution fille est :', o: ['5 g/L', '500 g/L', '60 g/L', '40 g/L'], a: 0, e: 'C1 = C0 / F = 50 / 10.' },
    { q: 'Pour préparer 100 mL à 2 g/L à partir d’une solution à 20 g/L, on prélève :', o: ['10 mL', '1 mL', '20 mL', '50 mL'], a: 0, e: 'V0 = C1 × V1 / C0 = 2 × 100 / 20.' },
    { q: '0,8 g/mL vaut :', o: ['800 kg/m³', '0,8 kg/m³', '8 kg/m³', '80 kg/m³'], a: 0, e: '1 g/mL = 1 000 kg/m³.' },
    { q: 'Un liquide de 50 mL a une masse de 40 g. Sa masse volumique est :', o: ['0,80 g/mL', '1,25 g/mL', '2 000 g/mL', '90 g/mL'], a: 0, e: 'ρ = m / V = 40 / 50.' },
    { q: 'La masse volumique d’une solution et sa concentration massique :', o: ['ne mesurent pas la même masse', 'sont toujours égales', 'n’ont pas d’unité', 'ne dépendent pas du volume'], a: 0, e: 'ρ : masse de solution ; Cm : masse de soluté.' },
    { q: 'L’eau de chaux qui se trouble prouve la présence de :', o: ['dioxyde de carbone', 'dioxygène', 'eau', 'dihydrogène'], a: 0, e: 'Test caractéristique du CO₂.' },
    { q: 'En CCM, une espèce pure donne :', o: ['une seule tache', 'deux taches', 'aucune tache', 'une tache sur la ligne de dépôt seulement'], a: 0, e: 'Un mélange donne plusieurs taches.' },
    { q: 'Sur un oscillogramme, 4 périodes durent 8 ms. La fréquence est :', o: ['500 Hz', '2 Hz', '0,5 Hz', '2 000 Hz'], a: 0, e: 'T = 2 ms = 0,002 s ; f = 1 / 0,002.' },
    { q: 'Un son de 30 kHz est :', o: ['un ultrason', 'un infrason', 'un son audible grave', 'un son audible aigu'], a: 0, e: 'Au-dessus de 20 kHz.' },
    { q: 'Le timbre d’un son dépend :', o: ['de la forme du signal', 'de sa fréquence uniquement', 'de son amplitude uniquement', 'de la vitesse du son'], a: 0, e: 'Hauteur ↔ fréquence ; intensité ↔ amplitude.' },
    { q: 'Le son ne se propage pas :', o: ['dans le vide', 'dans l’eau', 'dans l’air', 'dans les solides'], a: 0, e: 'Il a besoin d’un milieu matériel.' },
    { q: 'Dans une dissolution, la dernière étape avant d’homogénéiser est :', o: ['compléter jusqu’au trait de jauge', 'peser le soluté', 'chauffer la solution', 'filtrer'], a: 0, e: 'Puis on bouche et on retourne la fiole.' },
  ],
};
PC_CH.unshift(PC_DST);
const DSTS = [{ subj: 'pc', date: '2026-12-15', title: 'DST commun de physique-chimie', chap: 'pc-dst', chaps: ['pc-dst', 'pc-especes', 'pc-solutions', 'pc-son'],
  points: ['Identification des espèces chimiques', 'Composition des solutions aqueuses', 'Émission et perception du son'] }];

const SES_EVAL = {
  id: 'ses-eval', short: 'Éval du 11 décembre', icon: 'Év', color: '#0984E3',
  title: 'Éval de SES : formules, courbes, raisonnement et cours',
  html: `
${B('warn', 'Éval d’<b>économie uniquement</b> (pas de socialisation). Le professeur a annoncé : <b>des formules</b>, <b>des courbes à faire</b>, <b>du raisonnement</b> et <b>du cours</b>. Prends une règle et un crayon pour les graphiques, et une calculatrice.')}
<h3>1. Les formules</h3>
<table class="tbl"><tr><th>Question</th><th>Calcul</th><th>Phrase</th></tr>
<tr><td>Part, %, poids (1 année)</td><td><b>Élément / Ensemble × 100</b></td><td>« En 2013, en France, X représente 30,2 % de Y. »</td></tr>
<tr><td>Évolution d’une part (2 %)</td><td><b>% arrivée − % départ</b></td><td>en <b>points de %</b>, jamais en %</td></tr>
<tr><td>Évolution d’un nombre</td><td><b>(VA − VD) / VD × 100</b></td><td>« a augmenté de 52 % »</td></tr>
<tr><td>Multiplié par</td><td><b>CM = VA / VD</b></td><td>« a été multiplié par 1,52 »</td></tr>
<tr><td>Indice base 100</td><td><b>VA / VD × 100</b></td><td>« s’il y avait eu 100…, il y en aurait 152 »</td></tr>
<tr><td>Signification d’un chiffre</td><td>pas de calcul</td><td>source + date + lieu + qui/quoi + chiffre et unité</td></tr></table>
<p>Liens : CM = 1 + TV/100 ; TV = (CM − 1) × 100 ; indice = CM × 100. Un TV négatif est une baisse.</p>
<h3>2. Les courbes à faire : offre et demande</h3>
<p><b>Construire le graphique à partir d’un tableau</b> :</p>
<ul><li><b>Titre</b>, puis les axes : <b>prix en ordonnée</b> (vertical), <b>quantité en abscisse</b> (horizontal), avec les <b>unités</b>.</li>
<li>Une <b>échelle régulière</b> sur chaque axe ; place chaque point (quantité, prix) à la règle puis relie-les.</li>
<li><b>Nomme</b> chaque courbe : la <b>demande est décroissante</b>, l’<b>offre est croissante</b>.</li>
<li>L’<b>équilibre</b> E est au croisement : trace les pointillés vers les axes et lis <b>P*</b> et <b>Q*</b>.</li>
<li>Pour une <b>taxe</b> sur les producteurs : l’offre se déplace vers la <b>gauche</b> (vers le haut) ; pour une <b>subvention</b>, vers la <b>droite</b>. Trace la nouvelle courbe en pointillés et compare E et E’.</li></ul>
<p>Exemple : D = 100, 80, 60, 40, 20 et O = 20, 40, 60, 80, 100 pour des prix de 1 à 5 € ; taxe de 1 € par unité.</p>
<svg viewBox="0 0 420 270" style="width:100%;max-width:460px;display:block;margin:10px 0" font-size="11" fill="currentColor">
<line x1="60" y1="230" x2="395" y2="230" stroke="currentColor"/><line x1="60" y1="230" x2="60" y2="8" stroke="currentColor"/>
<text x="395" y="250" text-anchor="end">Quantité</text><text x="66" y="14">Prix (€)</text>
<text x="52" y="198" text-anchor="end">1</text><text x="52" y="162" text-anchor="end">2</text><text x="52" y="126" text-anchor="end">3</text><text x="52" y="90" text-anchor="end">4</text><text x="52" y="54" text-anchor="end">5</text>
<text x="112" y="244" text-anchor="middle">20</text><text x="164" y="244" text-anchor="middle">40</text><text x="216" y="244" text-anchor="middle">60</text><text x="268" y="244" text-anchor="middle">80</text><text x="320" y="244" text-anchor="middle">100</text>
<polyline points="320,194 112,50" fill="none" stroke="#0984E3" stroke-width="2.5"/>
<polyline points="112,194 320,50" fill="none" stroke="#E17055" stroke-width="2.5"/>
<polyline points="86,176 294,32" fill="none" stroke="#E17055" stroke-width="2" stroke-dasharray="6 4"/>
<line x1="60" y1="122" x2="216" y2="122" stroke="currentColor" stroke-dasharray="3 3" opacity=".6"/><line x1="216" y1="122" x2="216" y2="230" stroke="currentColor" stroke-dasharray="3 3" opacity=".6"/>
<circle cx="216" cy="122" r="4"/><circle cx="190" cy="104" r="4"/>
<text x="118" y="54" fill="#0984E3">Demande</text>
<text x="316" y="44" fill="#E17055" text-anchor="end">Offre</text>
<text x="290" y="26" fill="#E17055" text-anchor="end">Offre avec taxe</text>
<text x="224" y="136">E (3 € ; 60)</text><text x="182" y="96" text-anchor="end">E' (3,50 € ; 50)</text>
</svg>
${B('prop', 'Lecture : sans taxe, P* = 3 € et Q* = 60. Avec la taxe, le prix monte à 3,50 € et la quantité échangée baisse à 50.')}
<h3>3. Le raisonnement</h3>
<p>Un raisonnement en SES est une <b>chaîne de causes et de conséquences</b> : chaque maillon est relié par « donc », « ce qui entraîne », « par conséquent ».</p>
<ul><li><b>Pénurie</b> (D &gt; O) → les acheteurs sont prêts à payer plus → le <b>prix monte</b> → la demande baisse et l’offre augmente → retour à l’<b>équilibre</b>.</li>
<li><b>Surplus</b> (O &gt; D) → les vendeurs baissent leurs prix → la demande augmente et l’offre baisse → équilibre. C’est l’<b>autorégulation</b> du marché (Walras).</li>
<li><b>Taxe</b> → produire coûte plus cher → l’offre diminue → le prix d’équilibre monte → la quantité échangée baisse.</li>
<li><b>Subvention</b> → produire coûte moins cher → l’offre augmente → le prix d’équilibre baisse → la quantité échangée augmente.</li></ul>
${B('def', 'Méthode <b>AEI</b> pour rédiger : <b>Affirmer</b> l’idée avec le vocabulaire du cours, <b>Expliquer</b> le mécanisme, <b>Illustrer</b> avec un chiffre ou un exemple du document.')}
<h3>4. Le cours à savoir</h3>
<ul><li><b>La science économique</b> : étudie la production, l’utilisation et la répartition des richesses ; « science des choix rationnels en situation de rareté » ; raisonnement <b>hypothético-déductif</b> ; <b>homo œconomicus</b> (rationnel, calculateur, intéressé).</li>
<li><b>Marché</b> : modèle, hypothèses (concurrence, rationalité), monopole / duopole / concurrence, offre, demande, équilibre, taxe, subvention.</li>
<li><b>Pourquoi taxer ou subventionner</b> : recettes, réduire une consommation nocive ou la pollution / soutenir une activité, la compétitivité, les produits non polluants.</li></ul>`,
  cards: [
    ['Axe des ordonnées d’un graphique offre / demande', 'Le prix'],
    ['Axe des abscisses d’un graphique offre / demande', 'La quantité'],
    ['Forme de la courbe de demande', 'Décroissante : plus le prix monte, moins on achète'],
    ['Forme de la courbe d’offre', 'Croissante : plus le prix monte, plus on produit'],
    ['Lire l’équilibre sur le graphique', 'Au croisement des courbes : pointillés vers les axes pour lire P* et Q*'],
    ['Effet d’une taxe sur la courbe d’offre', 'Elle se déplace vers la gauche : prix ↑, quantité ↓'],
    ['Effet d’une subvention sur la courbe d’offre', 'Elle se déplace vers la droite : prix ↓, quantité ↑'],
    ['Que se passe-t-il en cas de pénurie (D > O) ?', 'Le prix monte, la demande baisse, l’offre augmente, jusqu’à l’équilibre'],
    ['Que se passe-t-il en cas de surplus (O > D) ?', 'Le prix baisse, la demande augmente, l’offre baisse, jusqu’à l’équilibre'],
    ['Passer du taux de variation au CM', 'CM = 1 + TV / 100'],
    ['Méthode AEI', 'Affirmer, Expliquer, Illustrer'],
    ['Les éléments indispensables d’un graphique', 'Titre, axes nommés avec unités, échelle régulière, courbes nommées'],
  ],
  qcm: [
    { q: 'Sur un graphique offre / demande, le prix se place :', o: ['en ordonnée (axe vertical)', 'en abscisse (axe horizontal)', 'sur les deux axes', 'dans la légende seulement'], a: 0, e: 'La quantité est en abscisse.' },
    { q: 'Prix 1 à 5 € ; demande 100, 80, 60, 40, 20 ; offre 20, 40, 60, 80, 100. Le prix d’équilibre est :', o: ['3 €', '1 €', '5 €', '2 €'], a: 0, e: 'À 3 €, offre = demande = 60.' },
    { q: 'Prix (€) : 1, 2, 3, 4, 5. Demande : 100, 80, 60, 40, 20. Offre : 20, 40, 60, 80, 100. À 2 €, il y a :', o: ['une pénurie de 40 unités', 'un surplus de 40 unités', 'l’équilibre', 'une pénurie de 80 unités'], a: 0, e: 'D = 80 et O = 40 : D > O, le prix va monter.' },
    { q: 'Une taxe sur les producteurs :', o: ['déplace l’offre vers la gauche, le prix monte', 'déplace la demande vers la droite', 'déplace l’offre vers la droite, le prix baisse', 'ne change rien'], a: 0, e: 'Produire coûte plus cher : l’offre diminue.' },
    { q: 'Un nombre passe de 200 à 250. Le taux de variation est :', o: ['+25 %', '+50 %', '+20 %', '×25'], a: 0, e: '(250 − 200) / 200 × 100.' },
    { q: 'Un taux de variation de +30 % correspond à un coefficient multiplicateur de :', o: ['1,3', '30', '0,3', '3'], a: 0, e: 'CM = 1 + 30/100.' },
    { q: 'Une part passe de 40 % à 46 %. Elle a augmenté de :', o: ['6 points de pourcentage', '6 %', '15 points', '46 %'], a: 0, e: 'Entre deux %, on parle en points.' },
    { q: 'Le raisonnement des économistes est :', o: ['hypothético-déductif', 'inductif', 'uniquement statistique', 'historique'], a: 0, e: 'Les sociologues raisonnent plutôt par induction.' },
    { q: 'Quand il y a un surplus (O > D) :', o: ['le prix baisse', 'le prix monte', 'la demande disparaît', 'l’offre augmente'], a: 0, e: 'Les vendeurs baissent les prix pour écouler leurs produits.' },
    { q: 'Que manque-t-il le plus souvent sur un graphique noté faux ?', o: ['Le titre, les unités ou les noms des courbes', 'Des couleurs', 'Une photo', 'La date du jour'], a: 0, e: 'Titre, axes avec unités, échelle, courbes nommées.' },
  ],
};
SES_CH.unshift(SES_EVAL);
DSTS.push({ subj: 'ses', date: '2026-12-11', title: 'Éval de SES', label: 'Éval blanche', chap: 'ses-eval', chaps: ['ses-eval', 'ses-calculs', 'ses-marche', 'ses-methode'],
  pointsLabel: 'Au programme', points: ['économie uniquement', 'formules', 'courbes à faire', 'raisonnement', 'cours'] });
FR_CH.push(METH.fr); SES_CH.push(METH.ses); PC_CH.push(METH.pc); SNT_CH.push(METH.snt);

const FR_DISSERT = {
    id: 'fr-dissert', short: 'Dissertation', icon: 'Di', color: '#6C5CE7',
    title: 'Fiche méthode : la dissertation sur le roman',
    html: `
${B('def', '<b>Objectifs</b> : produire un raisonnement sur les œuvres lues cette année (<i>Bel-Ami</i> de Maupassant, <i>La plus précieuse des marchandises</i> de J.-C. Grumberg et les quatre romans du prix LDM : <i>Dieu n’habite pas La Havane</i>, <i>Fort Alamo</i>, <i>Le Nom sur le mur</i>, <i>La Manche</i>).<br>Organiser son développement en 2 ou 3 parties qui répondent à la problématique. Montrer sa connaissance des œuvres, sa réflexion et sa rédaction.')}
<h3>1. Comprendre le sujet</h3>
<ul><li>Le sujet est une <b>question</b>, parfois appuyée sur une <b>citation</b>.</li>
<li><b>Étape 1</b> : souligner les <b>mots-clés</b> et les <b>définir</b>.</li>
<li><b>Étape 2</b> : <b>reformuler</b> le sujet pour en tirer une <b>problématique</b>.</li>
<li>La problématique <b>induit le plan</b>.</li></ul>
<h3>2. Choisir son plan</h3>
<ul><li>Le sujet invite à <b>définir</b> ou à <b>commenter</b> (« à quelles conditions… », « comment… ») → <b>plan thématique</b>, en 2 ou 3 parties organisées de façon logique et progressive.</li>
<li>Le sujet appelle une réponse par <b>oui ou non</b>, invite à un <b>débat</b> → <b>plan dialectique</b> en 3 parties : <b>thèse, antithèse, synthèse</b>.</li></ul>
${B('ex', '<b>Sujet 1</b> : « À quelles conditions, selon vous, un personnage de roman ou de récit parvient-il à éveiller et retenir votre intérêt ? »<br>« À quelles conditions » appelle une définition → <b>plan thématique</b>. Mots-clés : « personnage de roman, de récit », « éveiller l’intérêt » du lecteur.<br>Problématique : quels personnages retiennent notre intérêt ? Quels critères retenir ?<br><b>I.</b> Un personnage en crise ou ambigu nous invite à réfléchir sur l’homme (Duroy dans <i>Bel-Ami</i>, Dom Fuego dans <i>Dieu n’habite pas La Havane</i>).<br><b>II.</b> Un personnage confronté à une situation douloureuse, qui se bat pour s’en sortir, peut être un modèle (le jeune SDF narrateur de <i>La Manche</i> ; le professeur d’histoire dépressif de <i>Fort Alamo</i>).<br><b>III.</b> Un personnage en quête de vérité nous fait réfléchir sur l’homme et la société (Hervé Le Tellier reconstituant l’histoire du résistant André Chaix dans <i>Le Nom sur le mur</i> ; le conte de Grumberg inspiré de la Shoah, qui interroge le choix du père d’abandonner son bébé).')}
${B('ex', '<b>Sujet 2</b> : « Attendez-vous des héros de roman ou de récit qu’ils réussissent ? »<br>La question appelle oui ou non → <b>plan dialectique</b>. Mots-clés : « héros » (personnages principaux), « réussir » (la quête finit bien, le personnage obtient ce qu’il cherchait).<br>Problématique : faut-il que le personnage réussisse pour être intéressant ? Que dire des personnages négatifs qui réussissent ?<br><b>I.</b> Les héros qui réussissent (Dom Fuego finit par faire le deuil de sa vie passée et de son dernier amour ; Cyril, dans <i>Fort Alamo</i>, sort de sa dépression).<br><b>II.</b> Les héros qui échouent (André Chaix, résistant tué en 1944 ; le jeune SDF de <i>La Manche</i>, qui ne parvient pas à sortir de la rue et commet l’irréparable à la fin).<br><b>III.</b> Réussite ou échec, le personnage reste intéressant car il fait réfléchir sur la nature humaine et la société (l’arrivisme de Duroy, qui réussit mais reste ambigu ; le bébé jeté du train par son père, qui survit).')}
<h3>3. Le plan détaillé (au brouillon)</h3>
<ul><li>Trouver les <b>sous-parties</b> : ce seront les paragraphes (§) à rédiger.</li>
<li>Plan en 3 parties : au moins <b>2 §</b> par partie (6 § en tout). Plan en 2 parties : <b>3 §</b> par partie (6 § en tout).</li>
<li>Un § bien développé fait <b>15 à 20 lignes</b> et s’appuie sur un <b>exemple précis</b> d’un roman lu dans l’année.</li></ul>
${B('warn', 'Ces consignes (6 §, 15-20 lignes) valent pour un devoir de 4 h en Première. En Seconde, adapte la longueur au temps donné, mais garde la même structure.')}
<h3>4. Rédiger</h3>
<ul><li><b>Structure</b> : introduction, développement en 2 ou 3 parties, conclusion.</li>
<li><b>Présentation</b> : sauter une ligne après l’introduction, entre les grandes parties et avant la conclusion. Un <b>alinéa</b> à chaque paragraphe. Entre deux § d’une même partie : aller à la ligne <b>sans sauter de ligne</b>.</li></ul>
<p><b>L’introduction</b> en trois points :</p>
<ol><li><b>Amorce</b> en lien avec le sujet.</li>
<li><b>Reprise du sujet</b> (mots-clés définis) avec la <b>problématique</b>. Une citation se recopie en entier, avec le nom de l’auteur.</li>
<li><b>Annonce du plan</b> : seulement les grandes parties. Pour un plan dialectique, on peut les formuler en questions.</li></ol>
<p><b>Le paragraphe</b> a toujours la même structure :</p>
<ol><li><b>Idée principale</b> annoncée en une courte phrase.</li>
<li><b>Exemple précis</b> tiré d’une œuvre, <b>expliqué et argumenté</b> en fonction de la partie.</li>
<li><b>Phrase bilan</b> qui synthétise et répond au sujet et au thème de la partie.</li></ol>
<p><b>La conclusion</b> fait le bilan, répond à la problématique, et peut finir par une <b>ouverture</b>.</p>
${B('prop', '<b>Connecteurs utiles</b> : d’abord, de plus, en outre (ajout) ; cependant, pourtant, néanmoins (opposition) ; ainsi, c’est pourquoi, donc (conséquence) ; par exemple, c’est le cas de (illustration) ; certes… mais (concession).')}`,
    cards: [
      ['Première étape face au sujet', 'Souligner les mots-clés et les définir'],
      ['« À quelles conditions… » appelle un plan', 'Thématique'],
      ['Question à laquelle on répond oui ou non', 'Plan dialectique : thèse, antithèse, synthèse'],
      ['Combien de § en tout ?', '6 (2 par partie en 3 parties, 3 par partie en 2 parties)'],
      ['Longueur d’un § développé', '15 à 20 lignes, avec un exemple précis'],
      ['Les 3 temps de l’introduction', 'Amorce, reprise du sujet + problématique, annonce du plan'],
      ['Structure d’un paragraphe', 'Idée, exemple expliqué, phrase bilan'],
      ['Annonce du plan', 'Seulement les grandes parties, pas les sous-parties'],
      ['Où saute-t-on une ligne ?', 'Après l’intro, entre les parties, avant la conclusion'],
      ['Héros qui échoue (prix LDM)', 'André Chaix ; le jeune SDF de La Manche'],
      ['Héros qui réussit (prix LDM)', 'Dom Fuego (fait son deuil) ; Cyril (sort de sa dépression)'],
    ],
    qcm: [
      { q: 'Le sujet « À quelles conditions un personnage éveille-t-il notre intérêt ? » appelle :', o: ['un plan thématique', 'un plan dialectique', 'un plan chronologique', 'aucun plan'], a: 0, e: 'Il demande de définir des conditions, pas de débattre.' },
      { q: '« Attendez-vous des héros qu’ils réussissent ? » appelle :', o: ['un plan dialectique', 'un plan thématique', 'un résumé', 'un commentaire'], a: 0, e: 'On peut répondre oui ou non : on débat.' },
      { q: 'Les trois parties d’un plan dialectique :', o: ['thèse, antithèse, synthèse', 'introduction, développement, conclusion', 'idée, exemple, bilan', 'amorce, problématique, plan'], a: 0, e: 'Thèse, antithèse, synthèse.' },
      { q: 'Dans l’annonce du plan, on donne :', o: ['les grandes parties seulement', 'toutes les sous-parties', 'les exemples', 'la conclusion'], a: 0, e: 'Les sous-parties ne s’annoncent pas.' },
      { q: 'Un paragraphe de dissertation se termine par :', o: ['une phrase bilan qui répond au sujet', 'une citation', 'une question', 'un nouvel exemple'], a: 0, e: 'Idée, exemple expliqué, bilan.' },
      { q: 'Entre deux paragraphes d’une même partie :', o: ['on va à la ligne sans sauter de ligne', 'on saute deux lignes', 'on écrit un titre', 'on ne va pas à la ligne'], a: 0, e: 'On saute une ligne seulement entre les grandes parties.' },
      { q: 'Un sujet donné sous forme de citation se reprend dans l’introduction :', o: ['intégralement, avec le nom de l’auteur', 'en résumé', 'pas du tout', 'en conclusion seulement'], a: 0, e: 'On recopie la citation et on cite l’auteur.' },
      { q: 'Exemple de héros qui échoue selon la fiche :', o: ['le jeune SDF de La Manche', 'Cyril dans Fort Alamo', 'Dom Fuego', 'Duroy'], a: 0, e: 'Il ne sort pas de la rue et commet l’irréparable.' },
      { q: 'Duroy, dans Bel-Ami, est cité en III du sujet 2 car :', o: ['il réussit mais reste ambigu', 'il échoue', 'il meurt', 'il est résistant'], a: 0, e: 'Son arrivisme fait réfléchir sur la société.' },
      { q: 'Un § bien développé (devoir de Première) fait :', o: ['15 à 20 lignes', '3 lignes', '1 page et demie', '50 lignes'], a: 0, e: 'Avec un exemple précis d’un roman lu.' },
    ],
  };

const FR_ORAL = {
    id: 'fr-oral', short: 'Oral et éloquence', icon: 'Or', color: '#0984E3',
    title: 'Méthodes pour l’oral : prendre la parole, argumenter, convaincre',
    html: `
<h3>1. Préparer son oral</h3>
<ul><li><b>Une idée par phrase</b>. Un oral se comprend à l’oreille : phrases courtes, plan simple.</li>
<li>Écrire sur une fiche <b>des mots-clés</b>, pas un texte entier : on ne lit pas, on parle.</li>
<li><b>Rédiger en entier</b> seulement la première et la dernière phrase : c’est là qu’on a le plus de stress.</li>
<li><b>S’entraîner à voix haute</b>, chronomètre en main, si possible devant quelqu’un ou en s’enregistrant.</li></ul>
<h3>2. Structurer son discours</h3>
<ol><li><b>Accroche</b> : une question, un chiffre, une courte anecdote, une citation. Jamais « Alors euh, je vais vous parler de… ».</li>
<li><b>Annonce</b> : « Je vais d’abord…, puis…, enfin… ». Le public sait où il va.</li>
<li><b>Développement</b> : 2 ou 3 arguments, chacun avec un <b>exemple précis</b> (une œuvre, un fait, un chiffre).</li>
<li><b>Transitions dites à voix haute</b> : « Voilà pour le premier point ; voyons maintenant… ».</li>
<li><b>Conclusion</b> : on répond clairement à la question, puis une phrase forte ou une ouverture.</li></ol>
${B('def', '<b>Les trois leviers de la persuasion</b> (Aristote) :<br><b>Ethos</b> : l’image de l’orateur (crédible, calme, honnête).<br><b>Logos</b> : la logique des arguments et des preuves.<br><b>Pathos</b> : les émotions qu’on suscite chez le public.')}
<h3>3. La voix et le corps</h3>
<ul><li><b>Débit</b> : plus lent qu’à l’écrit dans sa tête. Le stress fait accélérer : ralentir volontairement.</li>
<li><b>Volume et articulation</b> : parler pour le fond de la salle, finir ses mots.</li>
<li><b>Les silences</b> : une pause avant une idée importante la met en valeur. Un silence vaut mieux qu’un « euh ».</li>
<li><b>Le regard</b> : balayer toute la salle, regarder le jury, pas sa feuille ni le plafond.</li>
<li><b>La posture</b> : debout, appuis stables, mains visibles (pas dans les poches, pas de stylo qu’on tripote).</li>
<li><b>L’intonation</b> : varier la hauteur de voix ; une voix monotone endort.</li></ul>
<h3>4. Les procédés de l’éloquence</h3>
<ul><li><b>Question rhétorique</b> : « Peut-on vraiment rester indifférent ? » Elle implique le public.</li>
<li><b>Anaphore</b> : répéter un mot en début de phrase pour marteler une idée (« Nous voulons…, nous voulons…, nous voulons… »).</li>
<li><b>Rythme ternaire</b> : trois éléments, plus facile à retenir et plus percutant.</li>
<li><b>Exemple concret</b> ou anecdote : on se souvient d’une histoire plus que d’une idée abstraite.</li>
<li><b>Antithèse</b> : opposer deux idées pour frapper (« Ce n’est pas un échec, c’est une leçon »).</li>
<li><b>Adresse au public</b> : « vous », « nous », pour créer un lien.</li></ul>
<h3>5. Argumenter et débattre à l’oral</h3>
<ul><li>Formuler une <b>thèse claire</b> dès le début : « Je pense que…, pour deux raisons. »</li>
<li><b>Concession puis réfutation</b> : « Certes…, mais… ». Reconnaître un point adverse rend crédible.</li>
<li><b>Écouter</b> l’autre jusqu’au bout et <b>reformuler</b> : « Si je comprends bien, tu dis que… ».</li>
<li>Critiquer l’<b>idée</b>, jamais la personne.</li></ul>
<h3>6. Répondre aux questions du jury</h3>
<ul><li>Prendre <b>deux secondes</b> pour réfléchir : c’est normal et bien vu.</li>
<li>Si on n’a pas compris : « Pouvez-vous reformuler la question ? »</li>
<li>Si on ne sait pas : le dire honnêtement, puis proposer une piste : « Je ne suis pas sûr, mais je pense que… ».</li>
<li>Réponse courte et précise, appuyée sur un exemple.</li></ul>
<h3>7. Gérer le stress</h3>
<ul><li><b>Respiration</b> avant de commencer : inspirer 4 secondes, expirer 6 secondes, plusieurs fois.</li>
<li>Connaître <b>par cœur la première phrase</b> : une fois lancé, le stress baisse.</li>
<li>Le stress est normal et invisible en grande partie pour le public.</li>
<li>En cas de trou : regarder sa fiche, reprendre la dernière idée, continuer. Personne ne connaît ton texte.</li></ul>
<h3>8. Lecture à voix haute d’un texte</h3>
<ul><li>Respecter la <b>ponctuation</b> : petite pause à la virgule, vraie pause au point.</li>
<li>Faire les <b>liaisons</b> obligatoires et, en poésie, compter les syllabes (e muet prononcé devant consonne).</li>
<li>Mettre le <b>ton</b> selon le registre : ironique, pathétique, comique.</li>
<li>Lever les yeux de temps en temps vers le public.</li></ul>
${B('warn', '<b>À éviter</b> : lire sa feuille, parler trop vite, les tics (« euh », « du coup », « genre », « voilà »), tourner le dos au public, s’excuser au début (« désolé, je suis pas très préparé »).')}`,
    cards: [
      ['Ethos', 'L’image et la crédibilité de l’orateur'],
      ['Logos', 'La logique : arguments et preuves'],
      ['Pathos', 'Les émotions suscitées chez le public'],
      ['Que mettre sur sa fiche d’oral ?', 'Des mots-clés, pas un texte entier'],
      ['Phrases à rédiger en entier', 'La première et la dernière'],
      ['Remplacer un « euh » par', 'Un silence'],
      ['Anaphore', 'Répétition d’un mot en début de phrase pour marteler'],
      ['Question rhétorique', 'Question qui n’attend pas de réponse, implique le public'],
      ['Concession', '« Certes…, mais… » : on reconnaît un point adverse'],
      ['Où regarder ?', 'Toute la salle, le jury, pas la feuille'],
      ['Question non comprise', '« Pouvez-vous reformuler la question ? »'],
      ['Contre le stress', 'Respirer lentement, connaître sa 1re phrase par cœur'],
    ],
    qcm: [
      { q: 'Le pathos, c’est :', o: ['faire appel aux émotions du public', 'la crédibilité de l’orateur', 'la logique des arguments', 'la conclusion'], a: 0, e: 'Ethos = orateur, logos = raison, pathos = émotions.' },
      { q: 'L’ethos désigne :', o: ['l’image et la crédibilité de l’orateur', 'les émotions', 'les preuves chiffrées', 'le plan'], a: 0, e: 'Être crédible, calme, honnête.' },
      { q: 'Sur sa fiche d’oral, il vaut mieux écrire :', o: ['des mots-clés', 'tout le texte', 'rien du tout', 'uniquement la bibliographie'], a: 0, e: 'On parle, on ne lit pas.' },
      { q: 'Pour remplacer un « euh » :', o: ['marquer un silence', 'dire « du coup »', 'parler plus vite', 'regarder sa feuille'], a: 0, e: 'Un silence paraît maîtrisé.' },
      { q: '« Nous voulons la paix, nous voulons la justice, nous voulons l’avenir » utilise :', o: ['une anaphore et un rythme ternaire', 'une litote', 'une métaphore filée', 'un oxymore'], a: 0, e: 'Répétition en début de groupe, trois éléments.' },
      { q: 'Face à une question du jury qu’on ne comprend pas :', o: ['demander de reformuler', 'répondre au hasard', 'se taire', 'changer de sujet'], a: 0, e: 'C’est légitime et bien perçu.' },
      { q: '« Certes, les réseaux sociaux isolent, mais ils créent aussi des liens » est :', o: ['une concession suivie d’une réfutation', 'une question rhétorique', 'une anaphore', 'une accroche'], a: 0, e: 'Certes… mais : on reconnaît puis on nuance.' },
      { q: 'Une bonne accroche d’oral :', o: ['une question, un chiffre ou une anecdote', '« Alors euh je vais parler de… »', 'des excuses', 'la conclusion'], a: 0, e: 'Elle capte l’attention dès la première phrase.' },
      { q: 'Quand on stresse, le débit a tendance à :', o: ['accélérer, il faut ralentir', 'ralentir', 'rester identique', 'disparaître'], a: 0, e: 'Ralentir volontairement.' },
      { q: 'Dans un débat, on critique :', o: ['l’idée, pas la personne', 'la personne', 'le jury', 'rien'], a: 0, e: 'Argumenter, ce n’est pas attaquer.' },
    ],
  };

FR_CH.push(FR_DISSERT, FR_ORAL);

const SUBJECTS = [
  { id: 'maths', name: 'Maths', icon: 'sigma', color: '#4F46E5', special: true },
  { id: 'fr', name: 'Français', icon: 'book', color: '#B4533A', chapters: FR_CH },
  { id: 'hg', name: 'Histoire-Géo', icon: 'globe', color: '#8A6A1C', chapters: HG_CH },
  { id: 'pc', name: 'Physique-Chimie', icon: 'flask', color: '#1F7A8C', chapters: PC_CH },
  { id: 'ses', name: 'SES', icon: 'chart', color: '#2F7D4F', chapters: SES_CH },
  { id: 'snt', name: 'SNT', icon: 'monitor', color: '#3B5BA9', chapters: SNT_CH },
  { id: 'svt', name: 'SVT', icon: 'leaf', color: '#4D7C2A', chapters: SVT_CH },
  { id: 'emc', name: 'EMC', icon: 'scale', color: '#5F6B7A', chapters: [] },
  { id: 'en', name: 'Anglais', icon: 'lang', color: '#2F5D9E', chapters: EN_CH },
  { id: 'es', name: 'Espagnol', icon: 'lang', color: '#B23A48', chapters: ES_CH },
];
const SUBJ_CHAPTERS = SUBJECTS.flatMap(s => (s.chapters || []).map(c => Object.assign(c, { subj: s.id, color: s.color })));
CHAPTERS.forEach(c => { c.color = SUBJECTS[0].color; });
