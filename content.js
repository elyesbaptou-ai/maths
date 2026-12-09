// Contenu : chapitres, fiches de cours, cartes mémo, vidéos Yvan Monka, QCM.
// Basé sur le cours recopié en classe + programme de 2nde (septembre → décembre).

const DEMO = {
  // courbes fixes pour les illustrations du cours (valeurs aux abscisses -5..5)
  f1: [-2, -1, 0, 1, 2, 1, 0, -1, 0, 1, 2],
  f2: [3, 2, 1, 0, -1, -2, -1, 0, 1, 2, 3],
  g2: [-3, -2, -1, -2, -1, 0, 1, 0, -1, 0, 1],
};

const CHAPTERS = [
  {
    id: 'fonctions', title: 'Fonctions : image & antécédent', short: 'Fonctions', icon: 'f(x)', color: '#6C5CE7', priority: true,
    videos: [
      { id: 'E4SY8_L-DTA', t: 'LE COURS : Notion de fonction', d: '24 min' },
      { id: '8cytzglu8yc', t: 'Lire graphiquement une image ou un antécédent', d: '4 min' },
      { id: 'FjqPwHS7vE8', t: "Calculer l'image d'un nombre", d: '3 min' },
      { id: '0NakIDu5dQU', t: 'Calculer un antécédent', d: '5 min' },
      { id: 'qkMxFPXRhU8', t: 'Vérifier si un point appartient à une courbe', d: '2 min' },
      { id: 'i8aYSIidNlk', t: 'LE COURS : Variations des fonctions (bonus)', d: '26 min' },
    ],
    html: `
<h3>1. Définition</h3>
<div class="box def"><b>Définition.</b> Soit <i>D</i> un intervalle (ou une réunion d'intervalles) de ℝ. On définit une <b>fonction f</b> sur <i>D</i> en associant à <b>chaque</b> nombre réel <i>x</i> de <i>D</i> un <b>unique</b> nombre réel noté <b>f(x)</b>.</div>
<ul>
<li><i>D</i> = <b>ensemble de définition</b> de f.</li>
<li><i>x</i> = la <b>variable</b> ; c'est un <b>antécédent</b> de f(x).</li>
<li><b>f(x)</b> = l'<b>image</b> de x par f. On note f : x ↦ f(x).</li>
</ul>
<div class="box warn">Un nombre a <b>une seule image</b>. Mais un nombre peut avoir <b>0, 1 ou plusieurs antécédents</b>.</div>

<h3>2. Calculer une image</h3>
<p>On <b>remplace x</b> par le nombre (entre parenthèses s'il est négatif !).</p>
<div class="box ex"><b>Exemple.</b> f(x) = 3x² − 5x + 1.<br>f(−2) = 3 × (−2)² − 5 × (−2) + 1 = 3 × 4 + 10 + 1 = <b>23</b>.<br>L'image de −2 par f est 23.</div>

<h3>3. Calculer un antécédent</h3>
<p>Chercher les antécédents de k, c'est <b>résoudre l'équation f(x) = k</b>.</p>
<div class="box ex"><b>Exemple 1.</b> f(x) = 2x − 3. Antécédent de 7 ?<br>2x − 3 = 7 ⇔ 2x = 10 ⇔ x = <b>5</b>.</div>
<div class="box ex"><b>Exemple 2.</b> f(x) = x². Antécédents de 9 : x² = 9 ⇔ x = <b>3 ou x = −3</b>.<br>Antécédents de −4 : x² = −4 est impossible (un carré est ≥ 0) → <b>aucun</b>.</div>

<h3>4. Courbe représentative</h3>
<div class="box def"><b>Définition.</b> Dans un repère, la <b>courbe 𝒞f</b> d'équation <b>y = f(x)</b> est l'ensemble des points M(x ; y) dont les coordonnées vérifient <b>y = f(x)</b>.</div>
<div class="box prop"><b>Appartenance d'un point.</b> A(x<sub>A</sub> ; y<sub>A</sub>) ∈ 𝒞f <b>si et seulement si</b> f(x<sub>A</sub>) = y<sub>A</sub>.</div>
<div class="box ex"><b>Exemple (cours).</b> 𝒞 : y = 3x² − 5x + 1.<br>A(0 ; 1) : on remplace x par 0 → 3×0² − 5×0 + 1 = 1 = y<sub>A</sub> donc <b>A ∈ 𝒞</b>.<br>B(1 ; 2) : 3×1² − 5×1 + 1 = −1 ≠ 2 donc <b>B ∉ 𝒞</b>.</div>

<h3>5. Lecture graphique</h3>
<div class="demo-graph" data-demo="image"></div>
<ul>
<li><b>Image de a</b> : on part de <b>a sur l'axe des abscisses</b> (horizontal), on va jusqu'à la courbe, on lit sur l'<b>axe des ordonnées</b>. Ici f(−1) = 2.</li>
<li><b>Antécédents de b</b> : on part de <b>b sur l'axe des ordonnées</b>, on va horizontalement vers la courbe (<b>à gauche ET à droite</b> !), on lit les abscisses. Ici les antécédents de 1 sont −2, 0 et 4 (trois antécédents !).</li>
</ul>
<div class="box warn">Image → se lit sur l'axe <b>vertical</b> (ordonnées). Antécédent → se lit sur l'axe <b>horizontal</b> (abscisses).</div>

<h3>6. Bonus : variations</h3>
<ul>
<li>f est <b>croissante</b> sur I si quand x augmente, f(x) augmente : a &lt; b ⇒ f(a) ≤ f(b).</li>
<li>f est <b>décroissante</b> sur I si a &lt; b ⇒ f(a) ≥ f(b).</li>
<li>Le <b>maximum</b> est la plus grande valeur de f(x) ; le <b>minimum</b> la plus petite. On les résume dans un <b>tableau de variations</b> avec des flèches ↗ ↘.</li>
</ul>`,
    cards: [
      ['Que signifie f(3) = 7 ?', "7 est l'image de 3 par f, et 3 est un antécédent de 7."],
      ["Combien d'images peut avoir un nombre ?", "Une seule (unique)."],
      ["Combien d'antécédents peut avoir un nombre ?", "0, 1 ou plusieurs."],
      ["Comment calculer l'image de a ?", "On remplace x par a dans f(x) (parenthèses si a < 0)."],
      ["Comment trouver les antécédents de k ?", "On résout l'équation f(x) = k."],
      ["Quand A(xA ; yA) appartient-il à 𝒞f ?", "Si et seulement si f(xA) = yA."],
      ["Sur quel axe lit-on une image ?", "Sur l'axe des ordonnées (vertical)."],
      ["Sur quel axe lit-on un antécédent ?", "Sur l'axe des abscisses (horizontal)."],
      ["Qu'est-ce que la courbe 𝒞f ?", "L'ensemble des points M(x ; y) tels que y = f(x)."],
    ],
  },
  {
    id: 'graph', title: 'Résolution graphique : f(x) = k, f(x) = g(x)', short: 'Résolution graphique', icon: '∩', color: '#E84393', priority: true,
    videos: [
      { id: 'nwdv78G1kII', t: 'Résoudre graphiquement une équation ou une inéquation', d: '11 min' },
      { id: 'FCUd2muFEyI', t: 'Résoudre graphiquement une équation', d: '3 min' },
      { id: '3_6LcpumUh4', t: 'Résoudre graphiquement une inéquation', d: '6 min' },
      { id: 't6UBUFu9kZA', t: 'EXERCICE : équation ou inéquation graphiquement', d: '6 min' },
    ],
    html: `
<h3>1. Équation f(x) = k</h3>
<div class="box prop"><b>Propriété.</b> Dans un repère, les solutions de l'équation <b>f(x) = k</b> sont les <b>abscisses</b> des points d'intersection de la courbe 𝒞f et de la <b>droite d'équation y = k</b> (droite horizontale).</div>
<div class="demo-graph" data-demo="eqk"></div>
<div class="box ex"><b>Rédaction.</b> « On trace la droite d'équation y = 1. Elle coupe 𝒞f en 3 points d'abscisses −2, 0 et 4. Donc <b>S = {−2 ; 0 ; 4}</b>. »</div>

<h3>2. Équation f(x) = g(x)</h3>
<div class="box prop"><b>Propriété.</b> Les solutions de <b>f(x) = g(x)</b> sont les <b>abscisses des points d'intersection</b> des courbes 𝒞f et 𝒞g.</div>
<div class="demo-graph" data-demo="eqg"></div>
<div class="box ex">Ici 𝒞f et 𝒞g se coupent aux points d'abscisses −1 et 2 (on lit en bas, sur l'axe des x !). Donc <b>S = {−1 ; 2}</b>.</div>

<h3>3. Inéquations</h3>
<div class="box prop">
<b>f(x) ≥ k</b> : abscisses des points de 𝒞f situés <b>au-dessus</b> (ou sur) la droite y = k.<br>
<b>f(x) &lt; k</b> : abscisses des points de 𝒞f <b>strictement en dessous</b> de la droite y = k.<br>
<b>f(x) &lt; g(x)</b> : abscisses des points où 𝒞f est <b>strictement en dessous</b> de 𝒞g.<br>
<b>f(x) ≥ g(x)</b> : 𝒞f est <b>au-dessus ou sur</b> 𝒞g.</div>
<div class="demo-graph" data-demo="ineqk"></div>
<div class="box ex">Sur [−5 ; 5], f(x) ≥ 1 pour <b>S = [−5 ; −3] ∪ [3 ; 5]</b> (partie de la courbe au-dessus de la droite, en vert sur l'axe).</div>

<h3>4. Les crochets (très important !)</h3>
<ul>
<li>Inégalité <b>large</b> (≥ ou ≤) : les points d'intersection sont <b>inclus</b> → crochets <b>fermés</b> vers le nombre.</li>
<li>Inégalité <b>stricte</b> (&gt; ou &lt;) : points d'intersection <b>exclus</b> → crochets <b>ouverts</b>.</li>
<li>Aux bords du domaine (ex. −5 et 5) : on regarde si la courbe est définie en ce point (en général oui → fermé).</li>
<li>Plusieurs morceaux → on les relie par <b>∪</b>.</li>
</ul>
<div class="box warn">Pièges : 1) les solutions sont des <b>x</b> (abscisses), jamais des y ! 2) Équation → <b>S = {…}</b> avec des accolades. Inéquation → <b>intervalles</b>. 3) Pas de point d'intersection → <b>S = ∅</b>.</div>`,
    cards: [
      ['Solutions de f(x) = k ?', "Abscisses des points d'intersection de 𝒞f et de la droite y = k."],
      ['Solutions de f(x) = g(x) ?', "Abscisses des points d'intersection de 𝒞f et 𝒞g."],
      ['Solutions de f(x) < k ?', "Abscisses des points de 𝒞f strictement en dessous de la droite y = k."],
      ['Solutions de f(x) ≥ g(x) ?', "Abscisses des points de 𝒞f au-dessus ou sur 𝒞g."],
      ['Crochets pour une inégalité large (≥, ≤) ?', 'Fermés aux points d\'intersection : ils sont solutions.'],
      ['Crochets pour une inégalité stricte (<, >) ?', 'Ouverts aux points d\'intersection.'],
      ["Comment noter « pas de solution » ?", 'S = ∅'],
      ['La droite y = k est…', 'horizontale (elle passe par k sur l\'axe des ordonnées).'],
    ],
  },
  {
    id: 'intervalles', title: 'Intervalles, valeur absolue, encadrements', short: 'Intervalles', icon: '[ ]', color: '#00B894',
    videos: [
      { id: 'mvJy4LVCmRI', t: 'LE COURS : Les intervalles', d: '19 min' },
      { id: '5-rUuceEgAE', t: 'LE COURS : Valeur absolue', d: '17 min' },
      { id: 'kTJ09D1Bzs0', t: 'Résoudre une inéquation avec valeur absolue', d: '7 min' },
      { id: 'sJIXJT3fdcU', t: "Donner un encadrement d'un nombre réel", d: '6 min' },
      { id: '53VOST9yJfg', t: "Déterminer l'arrondi d'un nombre", d: '7 min' },
    ],
    html: `
<h3>1. Les intervalles</h3>
<p>Soit a et b deux réels avec a &lt; b. Le crochet <b>tourné vers le nombre</b> = nombre <b>inclus</b> ; tourné à l'opposé = <b>exclu</b>.</p>
<table class="tbl">
<tr><th>Intervalle</th><th>Inégalité</th></tr>
<tr><td>[a ; b]</td><td>a ≤ x ≤ b</td></tr>
<tr><td>[a ; b[</td><td>a ≤ x &lt; b</td></tr>
<tr><td>]a ; b]</td><td>a &lt; x ≤ b</td></tr>
<tr><td>]a ; b[</td><td>a &lt; x &lt; b</td></tr>
<tr><td>[a ; +∞[</td><td>x ≥ a</td></tr>
<tr><td>]a ; +∞[</td><td>x &gt; a</td></tr>
<tr><td>]−∞ ; a]</td><td>x ≤ a</td></tr>
<tr><td>]−∞ ; a[</td><td>x &lt; a</td></tr>
</table>
<div class="box warn">Du côté de <b>+∞</b> ou <b>−∞</b>, le crochet est <b>toujours ouvert</b>. ℝ = ]−∞ ; +∞[.</div>
<div class="box ex"><b>Éval précédente.</b> 2 ≤ x ≤ 7 → [2 ; 7] ; x ≥ −2 → [−2 ; +∞[ ; 9 &lt; x ≤ 11 → ]9 ; 11] ; x &lt; 9 → ]−∞ ; 9[.<br>Et [−8 ; −5] ⇔ −8 ≤ x ≤ −5 (le plus petit à gauche !).</div>

<h3>2. Intersection ∩ et union ∪</h3>
<ul>
<li><b>A ∩ B</b> (« A inter B ») : les éléments qui sont <b>dans A ET dans B</b> (partie commune).</li>
<li><b>A ∪ B</b> (« A union B ») : les éléments qui sont <b>dans A OU dans B</b> (on réunit tout).</li>
</ul>
<div class="box ex"><b>Ensembles.</b> A = {1 ; 3 ; 6}, B = {1 ; 2 ; 5 ; 6 ; 7} : A ∩ B = {1 ; 6} et A ∪ B = {1 ; 2 ; 3 ; 5 ; 6 ; 7}.</div>
<div class="box ex"><b>Intervalles.</b> A = ]−∞ ; 5] et B = [−2 ; 7[.<br>Sur une droite graduée, la partie commune va de −2 à 5 : <b>A ∩ B = [−2 ; 5]</b>.<br>Tout ce qui est couvert va de −∞ à 7 : <b>A ∪ B = ]−∞ ; 7[</b>.</div>

<h3>3. Valeur absolue et distance</h3>
<div class="box def"><b>Définition.</b> |x| = x si x ≥ 0 et |x| = −x si x &lt; 0. Ex : |5| = 5, |−7| = 7, |0| = 0.<br><b>|a − b|</b> = <b>distance</b> entre a et b sur la droite graduée.</div>
<div class="box prop"><b>Propriété.</b> |x − a| ≤ r ⇔ a − r ≤ x ≤ a + r ⇔ x ∈ [a − r ; a + r].<br>a = <b>centre</b>, r = <b>rayon</b>. (Avec &lt; : intervalle ouvert ]a − r ; a + r[.)</div>
<div class="box ex"><b>Éval précédente.</b><br>a) |x − 5| ≤ 2 : centre 5, rayon 2 → <b>[3 ; 7]</b>.<br>b) |x + 2| &lt; 3 : |x − (−2)| &lt; 3, centre <b>−2</b> (attention au signe !), rayon 3 → <b>]−5 ; 1[</b>.</div>

<h3>4. Encadrement et arrondi</h3>
<div class="box prop">Pour tout réel x et tout entier n, il existe un décimal d tel que <b>d ≤ x &lt; d + 10⁻ⁿ</b> : c'est l'<b>encadrement décimal de x à 10⁻ⁿ près</b> (n chiffres après la virgule).</div>
<div class="box ex">π ≈ 3,141592653…<br>À 10⁻¹ : 3,1 ≤ π &lt; 3,2 &nbsp;•&nbsp; À 10⁻² : 3,14 ≤ π &lt; 3,15<br>Arrondi au millième (3 chiffres) : <b>3,142</b> (le chiffre suivant est 5 → on arrondit au-dessus).<br>Arrondi au millionième (6 chiffres) : <b>3,141593</b>.</div>`,
    cards: [
      ['−3 < x ≤ 5 en intervalle ?', ']−3 ; 5]'],
      ['x ≥ 4 en intervalle ?', '[4 ; +∞['],
      ['Crochet du côté de l\'infini ?', 'Toujours ouvert.'],
      ['A ∩ B = ?', 'Les éléments dans A ET dans B (partie commune).'],
      ['A ∪ B = ?', 'Les éléments dans A OU dans B (on réunit).'],
      ['|x − a| ≤ r ⇔ ?', 'x ∈ [a − r ; a + r] (centre a, rayon r).'],
      ['|x + 2| < 3 ⇔ ?', 'x ∈ ]−5 ; 1[ (centre −2, rayon 3).'],
      ['Que représente |a − b| ?', 'La distance entre a et b.'],
      ['Encadrement de π à 10⁻² ?', '3,14 ≤ π < 3,15'],
      ['Arrondi de π au millième ?', '3,142'],
    ],
  },
  {
    id: 'ensembles', title: 'Ensembles de nombres', short: 'Ensembles', icon: 'ℝ', color: '#0984E3',
    videos: [
      { id: 'kL-eMNZiARM', t: 'LE COURS : Les ensembles de nombres', d: '8 min' },
      { id: 'pKxTaiqnyHg', t: "Reconnaître la nature d'un nombre", d: '8 min' },
    ],
    html: `
<h3>1. Les 5 ensembles</h3>
<div class="sets">
  <div class="s r">ℝ réels <span>π, √2</span>
    <div class="s q">ℚ rationnels <span>1/3, 2/3</span>
      <div class="s d">𝔻 décimaux <span>3,5 ; −0,41</span>
        <div class="s z">ℤ relatifs <span>−3, −7</span>
          <div class="s n">ℕ <span>0, 3, 15</span></div>
        </div>
      </div>
    </div>
  </div>
</div>
<ul>
<li><b>ℕ</b> : entiers naturels 0 ; 1 ; 2 ; 3 …</li>
<li><b>ℤ</b> : entiers relatifs … −2 ; −1 ; 0 ; 1 ; 2 …</li>
<li><b>𝔻</b> : décimaux, de la forme <b>a / 10ⁿ</b> avec a ∈ ℤ et n ∈ ℕ (nombre fini de chiffres après la virgule).</li>
<li><b>ℚ</b> : rationnels, quotient <b>a / b</b> avec a, b ∈ ℤ et <b>b ≠ 0</b>.</li>
<li><b>ℝ</b> : réels = abscisses de tous les points d'une droite graduée (droite numérique).</li>
</ul>
<div class="box prop"><b>ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ</b> (⊂ = « inclus dans »). On écrit x ∈ ℤ (« appartient ») ou x ∉ 𝔻 (« n'appartient pas »).</div>

<h3>2. Propriétés à connaître</h3>
<div class="box prop"><b>1/3 n'est pas décimal.</b><br><i>Démo par l'absurde :</i> si 1/3 = a/10ⁿ alors 10ⁿ = 3 × a, donc 10ⁿ serait un multiple de 3. Impossible : la somme des chiffres de 10ⁿ vaut 1, qui n'est pas multiple de 3. Donc 1/3 ∉ 𝔻 (mais 1/3 ∈ ℚ).</div>
<div class="box prop">Il existe des réels qui ne sont pas rationnels (irrationnels) : <b>√2</b>, <b>π</b>…</div>

<h3>3. Classer un nombre : SIMPLIFIER d'abord !</h3>
<table class="tbl">
<tr><th>Nombre</th><th>Valeur</th><th>Plus petit ensemble</th></tr>
<tr><td>−10</td><td>−10</td><td>ℤ</td></tr>
<tr><td>15/4</td><td>3,75</td><td>𝔻</td></tr>
<tr><td>√81</td><td>9</td><td>ℕ</td></tr>
<tr><td>√(π²)</td><td>π</td><td>ℝ</td></tr>
<tr><td>2/3</td><td>0,666…</td><td>ℚ</td></tr>
<tr><td>√36 / 2</td><td>3</td><td>ℕ</td></tr>
<tr><td>4,9999</td><td>4,9999</td><td>𝔻</td></tr>
<tr><td>−3,4</td><td>−3,4</td><td>𝔻</td></tr>
<tr><td>0</td><td>0</td><td>ℕ</td></tr>
</table>
<div class="box warn">Si un nombre est dans ℕ, il est aussi dans ℤ, 𝔻, ℚ et ℝ (on met ∈ partout à droite). Ex : 3 ∈ ℕ donc 3 ∈ 𝔻 aussi !</div>`,
    cards: [
      ['Ordre des inclusions ?', 'ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ'],
      ['Forme d\'un nombre décimal ?', 'a / 10ⁿ avec a ∈ ℤ et n ∈ ℕ.'],
      ['Forme d\'un nombre rationnel ?', 'a / b avec a, b ∈ ℤ et b ≠ 0.'],
      ['1/3 est-il décimal ?', 'Non (10ⁿ n\'est jamais multiple de 3). Il est rationnel.'],
      ['√2 est-il rationnel ?', 'Non, il est irrationnel (réel seulement).'],
      ['Plus petit ensemble de √81 ?', 'ℕ (√81 = 9).'],
      ['Plus petit ensemble de 15/4 ?', '𝔻 (15/4 = 3,75).'],
      ['Plus petit ensemble de √(π²) ?', 'ℝ (√(π²) = π).'],
    ],
  },
  {
    id: 'arith', title: 'Multiples, diviseurs, nombres premiers', short: 'Arithmétique', icon: '÷', color: '#FDA43A',
    videos: [
      { id: 'nZNAehFmrBE', t: 'LE COURS : Arithmétique', d: '21 min' },
      { id: '7nU2M-zhAjk', t: 'Résoudre un problème avec multiples et diviseurs', d: '5 min' },
    ],
    html: `
<h3>1. Multiples et diviseurs</h3>
<div class="box def">Soit a et b deux entiers. <b>a est un multiple de b</b> s'il existe un entier k tel que <b>a = k × b</b>. On dit aussi que <b>b est un diviseur de a</b>.</div>
<div class="box prop"><b>Propriété.</b> La somme de deux multiples de a est un multiple de a.<br><i>Démo :</i> b = k × a et c = m × a (k, m entiers). b + c = k×a + m×a = <b>a(k + m)</b> et k + m est entier, donc b + c est un multiple de a.</div>

<h3>2. Pairs et impairs</h3>
<div class="box def">Un nombre <b>pair</b> s'écrit <b>2n</b> ; un nombre <b>impair</b> s'écrit <b>2n + 1</b> (n entier).</div>
<div class="box prop"><b>Le carré d'un nombre impair est impair.</b><br>(2n + 1)² = 4n² + 4n + 1 = <b>2(2n² + 2n) + 1</b>. Comme n est entier, 2n² + 2n est entier, donc c'est de la forme 2k + 1 : impair.</div>
<div class="box ex"><b>Éval précédente — n impair :</b><br>• 2n² = 2 × (n²) → <b>pair</b>.<br>• 4n² + 1 = 2(2n²) + 1 → <b>impair</b>.<br>• n(n + 1) : produit de deux entiers consécutifs, l'un est pair → <b>pair</b>.<br>• n² + 5n + 1 : avec n = 2k + 1, = 4k² + 4k + 1 + 10k + 5 + 1 = 2(2k² + 7k + 3) + 1 → <b>impair</b>.</div>

<h3>3. Nombres premiers</h3>
<div class="box def">Un <b>nombre premier</b> est un entier naturel qui a <b>exactement deux diviseurs distincts</b> : 1 et lui-même.</div>
<ul>
<li><b>1 n'est pas premier</b> (un seul diviseur).</li>
<li><b>2</b> est le <b>seul nombre premier pair</b>.</li>
<li>Premiers &lt; 50 : 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47.</li>
<li>Tout entier ≥ 2 est premier ou <b>produit de nombres premiers</b> : 60 = 2² × 3 × 5.</li>
</ul>
<div class="box ex"><b>Critères de divisibilité.</b> Par 2 : finit par 0, 2, 4, 6, 8. Par 3 : somme des chiffres multiple de 3. Par 5 : finit par 0 ou 5. Par 9 : somme des chiffres multiple de 9. Par 10 : finit par 0.</div>`,
    cards: [
      ['a est multiple de b si…', 'il existe un entier k tel que a = k × b.'],
      ['Écriture d\'un nombre pair / impair ?', 'Pair : 2n. Impair : 2n + 1.'],
      ['Le carré d\'un impair est…', 'impair : (2n+1)² = 2(2n²+2n) + 1.'],
      ['Définition d\'un nombre premier ?', 'Exactement deux diviseurs distincts : 1 et lui-même.'],
      ['1 est-il premier ?', 'Non, il n\'a qu\'un seul diviseur.'],
      ['Seul nombre premier pair ?', '2'],
      ['Décomposer 60 en facteurs premiers', '60 = 2² × 3 × 5'],
      ['n impair : n(n+1) est…', 'pair (deux entiers consécutifs, l\'un est pair).'],
    ],
  },
  {
    id: 'calcul', title: 'Calcul littéral & équations', short: 'Équations', icon: '=', color: '#636E72',
    videos: [
      { id: 'EFgwA5f6-40', t: 'Résoudre une équation produit (1)', d: '3 min' },
      { id: 'sMvrUMUES3s', t: 'Résoudre une équation produit (2)', d: '5 min' },
    ],
    html: `
<h3>1. Identités remarquables</h3>
<div class="box prop">(a + b)² = a² + 2ab + b²<br>(a − b)² = a² − 2ab + b²<br>(a + b)(a − b) = a² − b²</div>

<h3>2. Équation du 1er degré</h3>
<p>On regroupe les x d'un côté, les nombres de l'autre, puis on divise.</p>
<div class="box ex">5x − 3 = 2x + 9 ⇔ 5x − 2x = 9 + 3 ⇔ 3x = 12 ⇔ <b>x = 4</b>.</div>

<h3>3. Équations avec des fractions</h3>
<div class="box ex"><b>Ex 116 a)</b> (4x + 3)/5 = (2x − 1)/6. Produit en croix :<br>6(4x + 3) = 5(2x − 1) ⇔ 24x + 18 = 10x − 5 ⇔ 14x = −23 ⇔ <b>x = −23/14</b>.</div>
<div class="box ex"><b>Ex 116 b)</b> 5/6 − (3x + 4)/4 = 1. On multiplie tout par 12 :<br>10 − 3(3x + 4) = 12 ⇔ 10 − 9x − 12 = 12 ⇔ −9x = 14 ⇔ <b>x = −14/9</b>.</div>

<h3>4. Équation produit nul</h3>
<div class="box prop"><b>Un produit de facteurs est nul si et seulement si l'un au moins de ses facteurs est nul.</b><br>A × B = 0 ⇔ A = 0 ou B = 0.</div>
<div class="box ex"><b>Ex 118 a)</b> 5x(6x + 2) = 0 ⇔ 5x = 0 ou 6x + 2 = 0 ⇔ x = 0 ou x = −1/3. <b>S = {−1/3 ; 0}</b>.<br><b>Ex 118 b)</b> (x/7 + 2)(1 − x) = 0 ⇔ x/7 = −2 ou x = 1 ⇔ <b>S = {−14 ; 1}</b>.</div>

<h3>5. Équations : la méthode générale</h3>
<div class="box prop">On a le droit, <b>des deux côtés en même temps</b> : d'ajouter/soustraire le même nombre (ou les mêmes x) ; de multiplier/diviser par le même nombre <b>non nul</b>.</div>
<p>Selon la forme de l'équation :</p>
<ul><li><b>1er degré</b> (ax + b = cx + d) : x d'un côté, nombres de l'autre, on divise.</li>
<li><b>Avec x²</b> : on met tout d'un côté (… = 0), on <b>factorise</b> (facteur commun ou a² − b² = (a − b)(a + b)), puis <b>produit nul</b>.</li>
<li><b>x² = k</b> : si k > 0, x = √k ou x = −√k ; si k = 0, x = 0 ; si k < 0, <b>aucune solution</b>.</li>
<li><b>Avec x au dénominateur</b> : équation quotient (ci-dessous).</li></ul>
<div class="box ex">x² = 4x ⇔ x² − 4x = 0 ⇔ x(x − 4) = 0 ⇔ x = 0 ou x = 4. <b>S = {0 ; 4}</b> (ne surtout pas diviser par x : on perdrait 0 !)<br>x² − 25 = 0 ⇔ (x − 5)(x + 5) = 0 ⇔ <b>S = {−5 ; 5}</b>.</div>

<h3>6. Discussion du dénominateur (valeur interdite)</h3>
<div class="box prop">On ne divise <b>jamais par 0</b>. Dans A(x)/B(x), les valeurs de x qui annulent le dénominateur B(x) sont <b>interdites</b> : on les cherche en résolvant <b>B(x) = 0</b>.</div>
<div class="box ex">(2x + 1)/(x − 3) : x − 3 = 0 ⇔ x = 3. <b>3 est une valeur interdite</b> ; l'expression existe pour x ≠ 3, c'est-à-dire sur ℝ \ {3}.<br>5/(2x + 8) : 2x + 8 = 0 ⇔ x = −4 → valeur interdite −4.</div>

<h3>7. Équation quotient A(x)/B(x) = 0</h3>
<div class="box prop"><b>Un quotient est nul si et seulement si son numérateur est nul ET son dénominateur n'est pas nul.</b><br>A(x)/B(x) = 0 ⇔ A(x) = 0 et B(x) ≠ 0.</div>
<p><b>Méthode en 3 étapes :</b> ① valeur(s) interdite(s) : B(x) = 0 ; ② on résout A(x) = 0 ; ③ on <b>enlève</b> des solutions les valeurs interdites.</p>
<div class="box ex">(x − 2)/(x + 5) = 0 : interdite −5 ; x − 2 = 0 ⇔ x = 2 ≠ −5 → <b>S = {2}</b>.<br>(x − 3)/(x − 3)… attention : (2x − 6)/(x − 3) = 0 : interdite 3 ; 2x − 6 = 0 ⇔ x = 3 = valeur interdite → <b>S = ∅</b>.<br>(x² − 1)/(x + 1) = 0 : interdite −1 ; x² − 1 = 0 ⇔ x = 1 ou x = −1 ; on enlève −1 → <b>S = {1}</b>.</div>
<p><b>Si le second membre n'est pas 0</b> : A(x)/B(x) = k ⇔ A(x) = k × B(x) avec B(x) ≠ 0 (produit en croix), puis on vérifie que la solution n'est pas interdite.</p>`,
    cards: [
      ['(a + b)² = ?', 'a² + 2ab + b²'],
      ['(a − b)² = ?', 'a² − 2ab + b²'],
      ['(a + b)(a − b) = ?', 'a² − b²'],
      ['Règle du produit nul ?', 'A × B = 0 ⇔ A = 0 ou B = 0.'],
      ['Résoudre 5x(6x + 2) = 0', 'x = 0 ou x = −1/3'],
      ['(4x+3)/5 = (2x−1)/6 : 1re étape ?', 'Produit en croix : 6(4x + 3) = 5(2x − 1).'],
      ['Valeur interdite de (x + 1)/(x − 4) ?', 'x − 4 = 0 ⇔ x = 4 : 4 est interdite.'],
      ['A(x)/B(x) = 0 ⇔ ?', 'A(x) = 0 ET B(x) ≠ 0.'],
      ['(2x − 6)/(x − 3) = 0 : solution ?', 'Aucune ! x = 3 annule le numérateur mais c\'est la valeur interdite → S = ∅.'],
      ['x² = 4x : pourquoi ne pas diviser par x ?', 'On perdrait la solution x = 0. On factorise : x(x − 4) = 0 → S = {0 ; 4}.'],
      ['x² = −9 : solutions ?', 'Aucune : un carré est toujours ≥ 0. S = ∅.'],
    ],
  },
  {
    id: 'methode', title: 'Méthodes : rédiger, résoudre, lire un graphique, vérifier', short: 'Méthodes', icon: 'Mt', color: '#636E72',
    html: `
<h3>1. Rédiger une solution</h3>
<ul><li>Annonce ce que tu fais : « On résout… », « On calcule l’image de 3 par f : »</li>
<li>Une étape par ligne, reliées par <b>⇔</b> (équivalence) ou <b>donc</b>.</li>
<li>Termine par une <b>phrase réponse</b> ou un ensemble de solutions : <b>S = {…}</b>.</li></ul>
<div class="box ex">On résout 3x − 7 = x + 5.<br>3x − x = 5 + 7 ⇔ 2x = 12 ⇔ x = 6.<br>Donc <b>S = {6}</b>.</div>
<h3>2. Résoudre une équation : quelle méthode ?</h3>
<ul><li><b>Premier degré</b> (ax + b = cx + d) : regrouper les x d’un côté, les nombres de l’autre.</li>
<li><b>Avec des x²</b> : tout passer à gauche (= 0), <b>factoriser</b> (facteur commun ou identité remarquable), puis <b>produit nul</b>.</li>
<li><b>Avec des fractions</b> : produit en croix, ou valeurs interdites puis quotient nul.</li>
<li>Ne <b>jamais diviser par x</b> : on perdrait la solution 0.</li></ul>
<h3>3. Lire un graphique</h3>
<ul><li><b>Image de a</b> : on part de a sur l’axe des <b>abscisses</b>, on monte jusqu’à la courbe, on lit l’<b>ordonnée</b>.</li>
<li><b>Antécédents de k</b> : on trace la droite y = k, on lit les <b>abscisses</b> des points d’intersection.</li>
<li><b>f(x) &lt; k</b> : abscisses des points de la courbe <b>en dessous</b> de y = k ; réponse sous forme d’<b>intervalle</b> (crochets selon &lt; ou ≤).</li>
<li>Toujours écrire : « Graphiquement, on lit… ».</li></ul>
<h3>4. Démontrer (parité, divisibilité)</h3>
<ol><li>Écrire l’hypothèse : n pair ⇔ n = 2k ; n impair ⇔ n = 2k + 1 (k entier).</li>
<li>Remplacer et développer.</li>
<li>Mettre sous la forme 2 × (entier) → pair, ou 2 × (entier) + 1 → impair.</li>
<li>Conclure par une phrase.</li></ol>
<h3>5. Vérifier son résultat</h3>
<ul><li>Remplacer la solution dans l’équation de départ.</li>
<li>Contrôler avec la calculatrice (tableau de valeurs, graphique).</li>
<li>Vérifier la cohérence : une image est unique, un carré est positif, une valeur interdite ne peut pas être solution.</li></ul>`,
    cards: [
      ['Fin d’une résolution d’équation', 'Écrire S = {…}'],
      ['Équation avec des x²', 'Tout à gauche, factoriser, produit nul'],
      ['Pourquoi ne pas diviser par x ?', 'On perdrait la solution x = 0'],
      ['Lire l’image de a', 'Partir de a en abscisse, lire l’ordonnée'],
      ['Lire les antécédents de k', 'Abscisses des intersections avec y = k'],
      ['n impair s’écrit', 'n = 2k + 1, k entier'],
      ['Vérifier une solution', 'La remplacer dans l’équation de départ'],
    ],
  },
  {
    id: 'vecteurs', title: 'Vecteurs : translation, égalité, produit par un réel', short: 'Vecteurs', icon: 'AB', color: '#D63031',
    html: `
<h3>1. Translation et vecteur</h3>
<div class="box def"><b>Définition</b> : soit A et B deux points du plan. La translation qui transforme A en B est appelée <b>translation de vecteur AB⃗</b>.</div>
<div class="box prop"><b>Propriété</b> : si A et B sont distincts, le vecteur AB⃗ est caractérisé par :<br>• sa <b>direction</b> : celle de la droite (AB) ;<br>• son <b>sens</b> : de A vers B ;<br>• sa <b>norme</b> : la longueur AB, notée ‖AB⃗‖ (double barre).</div>
<div class="box warn">AB⃗ et BA⃗ ont la <b>même direction</b> et la <b>même norme</b>, mais <b>pas le même sens</b>.</div>
<h3>2. Égalité de deux vecteurs</h3>
<div class="box def"><b>Définition</b> : AB⃗ = CD⃗ signifie que D est l’image de C par la translation de vecteur AB⃗.</div>
<div class="box prop">AB⃗ = CD⃗ si et seulement si :<br>• AB⃗ et CD⃗ ont la même direction, le même sens et la même norme ;<br>• <b>ABDC est un parallélogramme</b> (attention à l’ordre des lettres) ;<br>• les segments <b>[AD] et [BC] ont le même milieu</b>.</div>
<div class="box ex">Pour montrer que ABDC est un parallélogramme, il suffit de montrer que AB⃗ = CD⃗.</div>
<h3>3. Représentants, vecteur nul</h3>
<div class="box def">Un vecteur u⃗ a une infinité de <b>représentants</b> : tous les AB⃗, CD⃗… égaux entre eux.<br>Le vecteur dont les représentants sont AA⃗, BB⃗, CC⃗… est le <b>vecteur nul</b>, noté <b>0⃗</b>.</div>
<h3>4. Produit d’un vecteur par un réel</h3>
<div class="box def">Soit k un réel non nul et u⃗ un vecteur non nul. <b>ku⃗</b> est le vecteur qui a :<br>• la <b>même direction</b> que u⃗ ;<br>• le <b>même sens</b> si k &gt; 0, le <b>sens contraire</b> si k &lt; 0 ;<br>• pour norme <b>|k| × ‖u⃗‖</b>.</div>
<div class="box prop"><b>Règles de calcul</b> (u⃗, v⃗ vecteurs, k, k′ réels) :<br>• k(u⃗ + v⃗) = ku⃗ + kv⃗ &nbsp; ex. : 3(u⃗ + v⃗) = 3u⃗ + 3v⃗<br>• (k + k′)u⃗ = ku⃗ + k′u⃗ &nbsp; ex. : (3 + 5)u⃗ = 3u⃗ + 5u⃗ = 8u⃗<br>• k(k′u⃗) = (kk′)u⃗ &nbsp; ex. : 3(5u⃗) = 15u⃗<br>• 0u⃗ = 0⃗ et k0⃗ = 0⃗</div>`,
    cards: [
      ['Les 3 caractéristiques de AB⃗', 'Direction (droite (AB)), sens (de A vers B), norme (AB)'],
      ['Notation de la norme', '‖AB⃗‖'],
      ['AB⃗ et BA⃗', 'Même direction et norme, sens contraires'],
      ['AB⃗ = CD⃗ ⇔ quel parallélogramme ?', 'ABDC'],
      ['AB⃗ = CD⃗ ⇔ quels segments ont le même milieu ?', '[AD] et [BC]'],
      ['Vecteur nul', '0⃗ = AA⃗ = BB⃗…'],
      ['Sens de ku⃗ si k < 0', 'Contraire de u⃗'],
      ['Norme de ku⃗', '|k| × ‖u⃗‖'],
      ['3(5u⃗) =', '15u⃗'],
      ['(3 + 5)u⃗ =', '8u⃗'],
    ],
  },

];

// ---------- QCM (tout le programme depuis septembre) ----------
const QCM = [
  { c: 'vecteurs', q: 'Le vecteur AB⃗ a pour sens :', o: ['de A vers B', 'de B vers A', 'aucun', 'celui de (AB) dans les deux sens'], a: 0, e: 'Le sens va de l’origine A vers l’extrémité B.' },
  { c: 'vecteurs', q: 'AB⃗ et BA⃗ ont :', o: ['même direction et norme, sens contraires', 'tout en commun', 'des directions différentes', 'des normes différentes'], a: 0, e: 'Seul le sens change.' },
  { c: 'vecteurs', q: 'AB⃗ = CD⃗ équivaut à :', o: ['ABDC est un parallélogramme', 'ABCD est un parallélogramme', 'AB = CD seulement', '(AB) ⊥ (CD)'], a: 0, e: 'Attention à l’ordre : A, B, D, C.' },
  { c: 'vecteurs', q: 'AB⃗ = CD⃗ équivaut à : les segments … ont le même milieu.', o: ['[AD] et [BC]', '[AB] et [CD]', '[AC] et [BD]', '[AB] et [BC]'], a: 0, e: 'Les diagonales du parallélogramme ABDC.' },
  { c: 'vecteurs', q: 'La norme de AB⃗ se note :', o: ['‖AB⃗‖', '|AB|²', '(AB)', '[AB]'], a: 0, e: 'Double barre : c’est la longueur AB.' },
  { c: 'vecteurs', q: 'Si k = −2, le vecteur ku⃗ :', o: ['a le sens contraire de u⃗ et une norme 2 fois plus grande', 'a le même sens que u⃗', 'est nul', 'a une autre direction'], a: 0, e: 'k < 0 : sens contraire ; norme |k| × ‖u⃗‖.' },
  { c: 'vecteurs', q: '3(5u⃗) = ', o: ['15u⃗', '8u⃗', '35u⃗', '3u⃗ + 5'], a: 0, e: 'k(k′u⃗) = (kk′)u⃗.' },
  { c: 'vecteurs', q: '(3 + 5)u⃗ = ', o: ['8u⃗', '15u⃗', '3u⃗ × 5u⃗', '35u⃗'], a: 0, e: '(k + k′)u⃗ = ku⃗ + k′u⃗.' },
  { c: 'vecteurs', q: '0 × u⃗ = ', o: ['0⃗', 'u⃗', '−u⃗', '0'], a: 0, e: 'On obtient le vecteur nul (un vecteur, pas un nombre).' },
  { c: 'vecteurs', q: 'Le vecteur nul a pour représentants :', o: ['AA⃗, BB⃗, CC⃗…', 'AB⃗ et BA⃗', 'aucun', 'les vecteurs de norme 1'], a: 0, e: '0⃗ = AA⃗.' },
  { c: 'methode', q: 'Pour résoudre x² = 5x, on commence par :', o: ['tout passer à gauche et factoriser', 'diviser par x', 'prendre la racine', 'développer'], a: 0, e: 'x² − 5x = 0 ⇔ x(x − 5) = 0 ⇔ x = 0 ou x = 5.' },
  { c: 'methode', q: 'Pour lire les antécédents de 2 sur un graphique, on lit :', o: ['les abscisses des intersections avec y = 2', 'l’ordonnée du point d’abscisse 2', 'l’origine', 'la pente'], a: 0, e: 'Antécédents → abscisses.' },
  { c: 'methode', q: 'Pour démontrer qu’un nombre est impair, on l’écrit sous la forme :', o: ['2 × (entier) + 1', '2 × (entier)', '3 × (entier)', 'entier²'], a: 0, e: 'Impair = 2k + 1.' },
  { c: 'methode', q: 'À la fin d’une résolution d’équation, on écrit :', o: ['S = {…}', 'CQFD seulement', 'rien', 'f(x) = …'], a: 0, e: 'L’ensemble des solutions.' },
  { c: 'methode', q: 'Pour vérifier une solution, on :', o: ['la remplace dans l’équation de départ', 'la multiplie par 2', 'la recopie', 'change de méthode'], a: 0, e: 'Les deux membres doivent être égaux.' },
  { c: 'calcul', q: 'La valeur interdite de (3x + 1)/(x + 7) est :', o: ['−7', '7', '−1/3', 'aucune'], a: 0, e: 'Le dénominateur x + 7 s\'annule pour x = −7 : on ne peut pas diviser par 0.' },
  { c: 'calcul', q: '(x − 5)/(x + 2) = 0 a pour solution(s) :', o: ['S = {5}', 'S = {−2}', 'S = {5 ; −2}', 'S = ∅'], a: 0, e: 'Numérateur nul : x = 5, et 5 ≠ −2 (valeur interdite). S = {5}.' },
  { c: 'calcul', q: '(4x − 8)/(x − 2) = 0 a pour solution(s) :', o: ['S = {2}', 'S = ∅', 'S = {−2}', 'S = {4 ; 2}'], a: 1, e: '4x − 8 = 0 ⇔ x = 2, mais 2 est la valeur interdite (dénominateur nul). Donc S = ∅.' },
  { c: 'calcul', q: 'Un quotient A/B est nul si et seulement si :', o: ['A = 0 et B ≠ 0', 'A = 0 ou B = 0', 'B = 0', 'A = B'], a: 0, e: 'Le numérateur doit être nul et le dénominateur non nul.' },
  { c: 'calcul', q: 'Les solutions de x² = 7x sont :', o: ['{0 ; 7}', '{7}', '{−7 ; 7}', '{0}'], a: 0, e: 'x² − 7x = 0 ⇔ x(x − 7) = 0 ⇔ x = 0 ou x = 7. Diviser par x ferait perdre 0.' },
  { c: 'calcul', q: 'L\'équation x² = −4 a :', o: ['aucune solution', 'deux solutions −2 et 2', 'une solution −2', 'une solution 2'], a: 0, e: 'Un carré est toujours positif ou nul : x² = −4 est impossible.' },
  { c: 'calcul', q: 'x² − 16 = 0 équivaut à :', o: ['(x − 4)(x + 4) = 0', '(x − 4)² = 0', 'x = 4', '(x − 8)(x + 8) = 0'], a: 0, e: 'a² − b² = (a − b)(a + b) avec a = x, b = 4. S = {−4 ; 4}.' },
  // ensembles
  { c: 'ensembles', q: 'Lequel de ces nombres est décimal ?', o: ['1/3', '7/4', '√2', 'π'], a: 1, e: '7/4 = 1,75 = 175/10², donc 7/4 ∈ 𝔻.' },
  { c: 'ensembles', q: '√2 est un nombre…', o: ['décimal', 'entier', 'irrationnel (réel non rationnel)', 'rationnel'], a: 2, e: '√2 ne peut pas s\'écrire a/b : il est irrationnel, donc seulement dans ℝ.' },
  { c: 'ensembles', q: 'Quelle chaîne d\'inclusions est correcte ?', o: ['ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ', 'ℤ ⊂ ℕ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ', 'ℕ ⊂ 𝔻 ⊂ ℤ ⊂ ℚ ⊂ ℝ', 'ℕ ⊂ ℤ ⊂ ℚ ⊂ 𝔻 ⊂ ℝ'], a: 0, e: 'Des entiers naturels aux réels : ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ.' },
  { c: 'ensembles', q: '1/3 est-il un nombre décimal ?', o: ['Oui, car 1/3 = 0,33', 'Non, car 10ⁿ n\'est jamais un multiple de 3', 'Oui, car c\'est une fraction', 'Non, car il est plus petit que 1'], a: 1, e: '1/3 = 0,333… (infini). Si 1/3 = a/10ⁿ alors 10ⁿ = 3a : impossible.' },
  { c: 'ensembles', q: 'Un nombre rationnel s\'écrit :', o: ['a/b avec a, b ∈ ℤ et b ≠ 0', 'a/10ⁿ avec a ∈ ℤ, n ∈ ℕ', 'a × 10ⁿ', '√a avec a ∈ ℕ'], a: 0, e: 'Rationnel = quotient de deux entiers (dénominateur non nul).' },
  { c: 'ensembles', q: 'Le plus petit ensemble contenant √36 / 2 est :', o: ['ℝ', 'ℚ', '𝔻', 'ℕ'], a: 3, e: '√36 / 2 = 6 / 2 = 3 ∈ ℕ. Toujours simplifier avant de classer !' },
  { c: 'ensembles', q: '−3,4 appartient à :', o: ['ℕ', 'ℤ', '𝔻', 'aucun de ces ensembles'], a: 2, e: '−3,4 = −34/10 est décimal (mais pas entier).' },
  // intervalles
  { c: 'intervalles', q: 'x ∈ ]−3 ; 5] signifie :', o: ['−3 < x ≤ 5', '−3 ≤ x < 5', '−3 ≤ x ≤ 5', '−3 < x < 5'], a: 0, e: '] devant −3 : exclu (<). ] après 5 : inclus (≤).' },
  { c: 'intervalles', q: 'L\'ensemble des réels x tels que x < 2 est :', o: [']−∞ ; 2[', ']−∞ ; 2]', ']2 ; +∞[', '[2 ; +∞['], a: 0, e: 'x < 2 : tous les nombres avant 2, 2 exclu.' },
  { c: 'intervalles', q: 'Du côté de +∞ ou −∞, le crochet est :', o: ['toujours ouvert', 'toujours fermé', 'au choix', 'fermé si l\'inégalité est large'], a: 0, e: '∞ n\'est pas un nombre : on ne peut pas l\'inclure.' },
  { c: 'intervalles', q: '[1 ; 6] ∩ [4 ; 9] =', o: ['[4 ; 6]', '[1 ; 9]', '[1 ; 4]', '∅'], a: 0, e: 'Partie commune : de 4 à 6.' },
  { c: 'intervalles', q: '[1 ; 6] ∪ [4 ; 9] =', o: ['[1 ; 9]', '[4 ; 6]', '[1 ; 4] ∪ [6 ; 9]', '[6 ; 9]'], a: 0, e: 'On réunit tout : de 1 à 9.' },
  { c: 'intervalles', q: '|x − 3| ≤ 2 équivaut à :', o: ['x ∈ [1 ; 5]', 'x ∈ [−1 ; 5]', 'x ∈ [3 ; 5]', 'x ∈ ]1 ; 5['], a: 0, e: 'Centre 3, rayon 2 : [3 − 2 ; 3 + 2] = [1 ; 5].' },
  { c: 'intervalles', q: '|x + 4| < 1 équivaut à :', o: ['x ∈ ]−5 ; −3[', 'x ∈ ]3 ; 5[', 'x ∈ [−5 ; −3]', 'x ∈ ]−4 ; 1['], a: 0, e: '|x − (−4)| < 1 : centre −4, rayon 1, strict → ]−5 ; −3[.' },
  { c: 'intervalles', q: 'La distance entre −2 et 5 vaut :', o: ['7', '3', '−7', '10'], a: 0, e: '|5 − (−2)| = |7| = 7.' },
  { c: 'intervalles', q: 'L\'arrondi de π (3,14159265…) au millième est :', o: ['3,142', '3,141', '3,14', '3,1416'], a: 0, e: 'Millième = 3 chiffres après la virgule : 3,141|59… → le chiffre suivant est 5 → 3,142.' },
  { c: 'intervalles', q: 'Encadrement de π à 10⁻² près :', o: ['3,14 ≤ π < 3,15', '3,1 ≤ π < 3,2', '3,141 ≤ π < 3,142', '3,13 ≤ π < 3,14'], a: 0, e: '10⁻² → 2 chiffres après la virgule : 3,14 ≤ π < 3,15.' },
  { c: 'intervalles', q: 'A = {1 ; 3 ; 6} et B = {1 ; 2 ; 5 ; 6 ; 7}. A ∩ B =', o: ['{1 ; 6}', '{1 ; 2 ; 3 ; 5 ; 6 ; 7}', '{3}', '∅'], a: 0, e: 'Éléments à la fois dans A et dans B : 1 et 6.' },
  // arithmétique
  { c: 'arith', q: 'a est un multiple de b si :', o: ['il existe un entier k tel que a = k × b', 'a + b est pair', 'a > b', 'b = a + k'], a: 0, e: 'C\'est la définition du cours.' },
  { c: 'arith', q: 'Lequel est un nombre premier ?', o: ['21', '27', '29', '33'], a: 2, e: '21 = 3×7, 27 = 3×9, 33 = 3×11. 29 n\'a que 1 et 29 comme diviseurs.' },
  { c: 'arith', q: '1 est-il un nombre premier ?', o: ['Non, il n\'a qu\'un seul diviseur', 'Oui', 'Oui, car il divise tous les nombres', 'Non, car il est impair'], a: 0, e: 'Un premier a exactement DEUX diviseurs distincts.' },
  { c: 'arith', q: 'Le seul nombre premier pair est :', o: ['2', '0', '4', 'il n\'y en a pas'], a: 0, e: 'Tout autre nombre pair est divisible par 2.' },
  { c: 'arith', q: 'Un nombre impair s\'écrit (n entier) :', o: ['2n + 1', '2n', 'n + 1', 'n²'], a: 0, e: 'Pair = 2n, impair = 2n + 1.' },
  { c: 'arith', q: 'La somme de deux multiples de 7 est :', o: ['un multiple de 7', 'un nombre premier', 'toujours impair', 'jamais un multiple de 7'], a: 0, e: '7k + 7m = 7(k + m).' },
  { c: 'arith', q: 'Les diviseurs de 12 sont :', o: ['1, 2, 3, 4, 6, 12', '2, 3, 4, 6', '1, 2, 3, 4, 6', '12, 24, 36, 48'], a: 0, e: 'N\'oublie pas 1 et 12 eux-mêmes.' },
  { c: 'arith', q: 'Décomposition de 60 en produit de facteurs premiers :', o: ['2² × 3 × 5', '2 × 30', '4 × 15', '2 × 3 × 10'], a: 0, e: '60 = 2 × 2 × 3 × 5 et 4, 15, 30, 10 ne sont pas premiers.' },
  // calcul
  { c: 'calcul', q: '(2n + 1)² =', o: ['4n² + 4n + 1', '4n² + 1', '2n² + 4n + 1', '4n² + 2n + 1'], a: 0, e: '(a + b)² = a² + 2ab + b² avec a = 2n, b = 1.' },
  { c: 'calcul', q: '(x + 3)(x − 3) =', o: ['x² − 9', 'x² + 9', 'x² − 6x − 9', 'x² − 6'], a: 0, e: '(a + b)(a − b) = a² − b².' },
  { c: 'calcul', q: 'Solutions de 5x(6x + 2) = 0 :', o: ['0 et −1/3', '0 et 1/3', '5 et −2', '−1/3 seulement'], a: 0, e: '5x = 0 → x = 0 ; 6x + 2 = 0 → x = −2/6 = −1/3.' },
  { c: 'calcul', q: 'Un produit de facteurs est nul si et seulement si :', o: ['l\'un au moins des facteurs est nul', 'tous les facteurs sont nuls', 'la somme des facteurs est nulle', 'les facteurs sont opposés'], a: 0, e: 'Règle du produit nul.' },
  // fonctions (priorité)
  { c: 'fonctions', q: 'Si f(2) = 5, alors :', o: ['5 est l\'image de 2 par f', '2 est l\'image de 5 par f', '5 est un antécédent de 2', 'f(5) = 2'], a: 0, e: 'f(antécédent) = image. Ici 2 → 5.' },
  { c: 'fonctions', q: 'Par une fonction f, un nombre a :', o: ['une seule image, mais peut avoir plusieurs antécédents', 'plusieurs images possibles', 'toujours exactement un antécédent', 'jamais d\'antécédent'], a: 0, e: 'L\'image est unique ; les antécédents : 0, 1 ou plusieurs.' },
  { c: 'fonctions', q: 'f(x) = x² − 3. L\'image de −2 est :', o: ['1', '−7', '7', '−1'], a: 0, e: '(−2)² − 3 = 4 − 3 = 1. Parenthèses obligatoires !' },
  { c: 'fonctions', q: 'f(x) = 3x − 4. L\'antécédent de 5 est :', o: ['3', '11', '1/3', '−3'], a: 0, e: '3x − 4 = 5 ⇔ 3x = 9 ⇔ x = 3.' },
  { c: 'fonctions', q: 'f(x) = x² + 3. Le point A(2 ; 7) appartient-il à 𝒞f ?', o: ['Oui, car f(2) = 7', 'Non, car f(2) = 4', 'Non, car f(7) = 2', 'On ne peut pas savoir'], a: 0, e: 'f(2) = 4 + 3 = 7 = y_A donc A ∈ 𝒞f.' },
  { c: 'fonctions', q: 'f(x) = x². Les antécédents de 16 sont :', o: ['−4 et 4', '4 seulement', '256', '8'], a: 0, e: 'x² = 16 ⇔ x = 4 ou x = −4.' },
  { c: 'fonctions', q: 'f(x) = x². Antécédent(s) de −9 :', o: ['aucun', '−3', '3 et −3', '81'], a: 0, e: 'Un carré est toujours ≥ 0 : x² = −9 n\'a pas de solution.' },
  { c: 'fonctions', q: 'La courbe 𝒞f est l\'ensemble des points M(x ; y) tels que :', o: ['y = f(x)', 'x = f(y)', 'y = x', 'f(x) = 0'], a: 0, e: 'Définition de la courbe représentative.' },
  { c: 'fonctions', q: 'Sur un graphique, l\'image d\'un nombre se lit sur :', o: ['l\'axe des ordonnées', 'l\'axe des abscisses', 'la droite y = x', 'l\'origine'], a: 0, e: 'On part de x (abscisses) et on lit f(x) sur l\'axe vertical.' },
  { c: 'graph', q: 'Les solutions de f(x) = k sont :', o: ['les abscisses des points d\'intersection de 𝒞f et de la droite y = k', 'les ordonnées de ces points', 'les images de k', 'le nombre k'], a: 0, e: 'Propriété du cours : ce sont des abscisses (des x).' },
  { c: 'graph', q: 'Les solutions de f(x) = g(x) sont :', o: ['les abscisses des points d\'intersection de 𝒞f et 𝒞g', 'les ordonnées des points d\'intersection', 'les points où 𝒞f coupe l\'axe des abscisses', 'f(0) et g(0)'], a: 0, e: 'On lit les x des points où les deux courbes se croisent.' },
  { c: 'graph', q: 'Les solutions de f(x) < g(x) sont les abscisses des points où :', o: ['𝒞f est strictement en dessous de 𝒞g', '𝒞f est au-dessus de 𝒞g', '𝒞f coupe 𝒞g', '𝒞f coupe l\'axe des abscisses'], a: 0, e: 'f(x) plus petit ⇔ courbe de f plus basse.' },
  { c: 'graph', q: 'Résoudre graphiquement f(x) = 0, c\'est chercher :', o: ['les abscisses des points où 𝒞f coupe l\'axe des abscisses', 'l\'ordonnée à l\'origine', 'f(0)', 'le maximum de f'], a: 0, e: 'La droite y = 0 est l\'axe des abscisses.' },
  { c: 'graph', q: 'Pour f(x) ≥ k, aux points d\'intersection les crochets sont :', o: ['fermés (points inclus)', 'ouverts (points exclus)', 'toujours ouverts', 'il n\'y a pas de crochets'], a: 0, e: '≥ est large : l\'égalité est permise, donc inclus.' },
  { c: 'graph', q: 'La droite d\'équation y = 3 est :', o: ['horizontale', 'verticale', 'passe par l\'origine', 'la bissectrice'], a: 0, e: 'Tous ses points ont pour ordonnée 3 : elle est horizontale.' },
  { c: 'fonctions', q: 'f est croissante sur [0 ; 5]. Alors pour 0 ≤ a < b ≤ 5 :', o: ['f(a) ≤ f(b)', 'f(a) ≥ f(b)', 'f(a) = f(b)', 'f(a) < 0'], a: 0, e: 'Croissante : quand x augmente, f(x) augmente (l\'ordre est conservé).' },
  // ---- questions supplémentaires ----
  { c: 'fonctions', q: "f(x) = 2x² − 1. f(−3) =", o: ['17', '−19', '35', '11'], a: 0, e: "2 × (−3)² − 1 = 2 × 9 − 1 = 17. Attention : (−3)² = 9, pas −9." },
  { c: 'fonctions', q: "f(x) = −x² + 4. L'image de 2 est :", o: ['0', '8', '−8', '4'], a: 0, e: "−(2)² + 4 = −4 + 4 = 0. Le − devant x² reste : −x² = −(x²)." },
  { c: 'fonctions', q: "f(x) = −x². f(−3) =", o: ['−9', '9', '6', '−6'], a: 0, e: "−x² = −(x²). Donc f(−3) = −((−3)²) = −9." },
  { c: 'fonctions', q: "f(x) = (x − 1)(x + 2). f(0) =", o: ['−2', '2', '0', '−1'], a: 0, e: "(0 − 1)(0 + 2) = (−1) × 2 = −2." },
  { c: 'fonctions', q: "f(x) = 5x + 2. L'antécédent de −8 est :", o: ['−2', '−38', '−6/5', '2'], a: 0, e: "5x + 2 = −8 ⇔ 5x = −10 ⇔ x = −2. (−38 serait l'image de −8.)" },
  { c: 'fonctions', q: "f(x) = −2x + 6. L'antécédent de 0 est :", o: ['3', '−3', '6', '0'], a: 0, e: "−2x + 6 = 0 ⇔ −2x = −6 ⇔ x = 3." },
  { c: 'fonctions', q: "f(x) = x² − 5. Les antécédents de 4 sont :", o: ['3 et −3', '3 seulement', '11', '−1'], a: 0, e: "x² − 5 = 4 ⇔ x² = 9 ⇔ x = 3 ou x = −3." },
  { c: 'fonctions', q: "f(x) = x² + 1. Le nombre 0 a combien d'antécédents ?", o: ['aucun', 'un seul', 'deux', 'une infinité'], a: 0, e: "x² + 1 = 0 ⇔ x² = −1 : impossible, un carré est toujours ≥ 0." },
  { c: 'fonctions', q: "f(x) = x². Combien d'antécédents a le nombre 0 ?", o: ['un seul : 0', 'deux', 'aucun', 'une infinité'], a: 0, e: "x² = 0 ⇔ x = 0 : une seule solution." },
  { c: 'fonctions', q: "Tableau de valeurs : x = −1 → f(x) = 4 ; x = 2 → f(x) = 4 ; x = 4 → f(x) = 0. Les antécédents de 4 sont :", o: ['−1 et 2', '0', '4', '−1 seulement'], a: 0, e: "On cherche 4 dans la ligne f(x) et on lit les x correspondants : −1 et 2." },
  { c: 'fonctions', q: "Dans un tableau de valeurs, l'image de x se lit :", o: ['dans la ligne f(x), sous x', 'dans la ligne x', 'toujours dans la 1re colonne', 'on ne peut pas'], a: 0, e: "On repère x sur la 1re ligne et on lit la case juste en dessous." },
  { c: 'fonctions', q: "f(x) = 1/x. Quel nombre n'a pas d'image ?", o: ['0', '1', '−1', '2'], a: 0, e: "On ne peut pas diviser par 0 : 0 n'est pas dans l'ensemble de définition." },
  { c: 'fonctions', q: "f(x) = √x. L'ensemble de définition de f est :", o: ['[0 ; +∞[', ']0 ; +∞[', 'ℝ', ']−∞ ; 0]'], a: 0, e: "La racine carrée n'existe que pour x ≥ 0, et √0 = 0 existe." },
  { c: 'fonctions', q: "La courbe 𝒞f passe par le point A(3 ; −2). Alors :", o: ['f(3) = −2', 'f(−2) = 3', 'f(3) = 3', 'f(0) = −2'], a: 0, e: "A(x ; y) ∈ 𝒞f ⇔ f(x) = y. Ici f(3) = −2." },
  { c: 'fonctions', q: "f(x) = 3x − 1. Quel point est sur 𝒞f ?", o: ['B(2 ; 5)', 'B(2 ; 6)', 'B(5 ; 2)', 'B(0 ; 1)'], a: 0, e: "f(2) = 3 × 2 − 1 = 5, donc B(2 ; 5) ∈ 𝒞f." },
  { c: 'fonctions', q: "Le point d'intersection de 𝒞f avec l'axe des ordonnées a pour coordonnées :", o: ['(0 ; f(0))', '(f(0) ; 0)', '(0 ; 0)', '(1 ; f(1))'], a: 0, e: "Sur l'axe des ordonnées, x = 0 ; le point de la courbe est donc (0 ; f(0))." },
  { c: 'fonctions', q: "Le maximum d'une fonction se lit sur :", o: ["l'axe des ordonnées (c'est une valeur de f(x))", "l'axe des abscisses", 'la droite y = x', "l'origine"], a: 0, e: "Le maximum est la plus grande valeur de f(x) : on la lit sur l'axe vertical. Il est « atteint en » un x." },
  { c: 'fonctions', q: "f est décroissante sur [1 ; 6]. Alors :", o: ['f(2) ≥ f(5)', 'f(2) ≤ f(5)', 'f(2) = f(5)', 'on ne peut rien dire'], a: 0, e: "Décroissante : quand x augmente, f(x) diminue. 2 < 5 donc f(2) ≥ f(5)." },
  { c: 'fonctions', q: "Dans un tableau de variations, une flèche ↗ signifie :", o: ['f est croissante', 'f est décroissante', 'f est positive', 'f est constante'], a: 0, e: "↗ : la fonction monte (croissante). ↘ : elle descend (décroissante)." },
  { c: 'graph', q: "La droite y = k coupe 𝒞f en 3 points. L'équation f(x) = k a :", o: ['3 solutions', '1 solution', 'k solutions', 'aucune solution'], a: 0, e: "Chaque point d'intersection donne une solution (son abscisse)." },
  { c: 'graph', q: "𝒞f et 𝒞g ne se coupent jamais. L'ensemble des solutions de f(x) = g(x) est :", o: ['S = ∅', 'S = ℝ', 'S = {0}', 'on ne peut pas savoir'], a: 0, e: "Pas de point d'intersection → pas de solution → S = ∅." },
  { c: 'graph', q: "𝒞f et 𝒞g se coupent en A(−1 ; 4) et B(2 ; 1). Les solutions de f(x) = g(x) sont :", o: ['−1 et 2', '4 et 1', '−1 et 4', '2 et 1'], a: 0, e: "On garde les abscisses : −1 et 2. Les ordonnées (4 et 1) ne sont pas les solutions." },
  { c: 'graph', q: "Résoudre graphiquement f(x) > 0, c'est chercher les x où 𝒞f est :", o: ["strictement au-dessus de l'axe des abscisses", "en dessous de l'axe des abscisses", "sur l'axe des ordonnées", 'croissante'], a: 0, e: "f(x) > 0 ⇔ 𝒞f au-dessus de la droite y = 0, c'est-à-dire de l'axe des abscisses." },
  { c: 'graph', q: "Sur [−4 ; 4], 𝒞f est au-dessus de y = 2 seulement entre −1 et 3 (inclus). Les solutions de f(x) ≥ 2 sont :", o: ['[−1 ; 3]', ']−1 ; 3[', '[−4 ; −1] ∪ [3 ; 4]', '{−1 ; 3}'], a: 0, e: "≥ : les points d'intersection sont inclus → crochets fermés. S = [−1 ; 3]." },
  { c: 'graph', q: "Même situation : les solutions de f(x) < 2 sur [−4 ; 4] sont :", o: ['[−4 ; −1[ ∪ ]3 ; 4]', '[−4 ; −1] ∪ [3 ; 4]', ']−1 ; 3[', '[−1 ; 3]'], a: 0, e: "C'est l'autre partie, et < est strict : −1 et 3 sont exclus. Les bords −4 et 4 restent inclus." },
  { c: 'graph', q: "Pour résoudre f(x) = 3 graphiquement, on trace :", o: ["la droite horizontale d'équation y = 3", "la droite verticale x = 3", 'la droite y = x + 3', "l'axe des abscisses"], a: 0, e: "Les points d'ordonnée 3 forment la droite horizontale y = 3." },
  { c: 'graph', q: "Une solution de f(x) = g(x) se lit :", o: ["sur l'axe des abscisses", "sur l'axe des ordonnées", 'sur 𝒞f seulement', 'sur 𝒞g seulement'], a: 0, e: "Les solutions sont des x : on les lit sur l'axe horizontal." },
  { c: 'intervalles', q: "−2 ≤ x < 7 se traduit par :", o: ['x ∈ [−2 ; 7[', 'x ∈ ]−2 ; 7]', 'x ∈ [−2 ; 7]', 'x ∈ ]−2 ; 7['], a: 0, e: "≤ → −2 inclus → [ ; < → 7 exclu → [." },
  { c: 'intervalles', q: "x ∈ [−8 ; −5] signifie :", o: ['−8 ≤ x ≤ −5', '−5 ≤ x ≤ −8', 'x ≤ −8', '−8 < x < −5'], a: 0, e: "Le plus petit nombre est à gauche : −8 < −5." },
  { c: 'intervalles', q: "Lequel de ces nombres appartient à ]2 ; 5] ?", o: ['5', '2', '0', '6'], a: 0, e: "] après 5 : 5 est inclus. ] devant 2 : 2 est exclu." },
  { c: 'intervalles', q: "]−∞ ; 3] ∩ [−1 ; +∞[ =", o: ['[−1 ; 3]', ']−∞ ; +∞[', ']−1 ; 3[', '∅'], a: 0, e: "Partie commune : de −1 (inclus) à 3 (inclus)." },
  { c: 'intervalles', q: "[0 ; 2] ∩ [5 ; 8] =", o: ['∅', '[0 ; 8]', '[2 ; 5]', '{2 ; 5}'], a: 0, e: "Les deux intervalles ne se chevauchent pas : aucune partie commune." },
  { c: 'intervalles', q: "|x − 2| < 3 équivaut à :", o: ['x ∈ ]−1 ; 5[', 'x ∈ [−1 ; 5]', 'x ∈ ]−5 ; 1[', 'x ∈ ]2 ; 5['], a: 0, e: "Centre 2, rayon 3, strict : ]2 − 3 ; 2 + 3[ = ]−1 ; 5[." },
  { c: 'intervalles', q: "x ∈ [4 ; 10] équivaut à :", o: ['|x − 7| ≤ 3', '|x − 4| ≤ 10', '|x + 7| ≤ 3', '|x − 3| ≤ 7'], a: 0, e: "Centre = milieu = (4 + 10)/2 = 7 ; rayon = (10 − 4)/2 = 3." },
  { c: 'intervalles', q: "|3 − 8| =", o: ['5', '−5', '11', '−11'], a: 0, e: "|3 − 8| = |−5| = 5. Une valeur absolue est toujours ≥ 0." },
  { c: 'intervalles', q: "L'arrondi de √2 ≈ 1,41421 au centième est :", o: ['1,41', '1,42', '1,4', '1,414'], a: 0, e: "Centième = 2 chiffres : 1,41|4… Le chiffre suivant est 4 < 5 → 1,41." },
  { c: 'ensembles', q: "Lequel de ces nombres n'est PAS rationnel ?", o: ['√3', '0,25', '−7', '2/9'], a: 0, e: "√3 est irrationnel. 0,25 = 1/4, −7 = −7/1 et 2/9 sont des fractions." },
  { c: 'ensembles', q: "−12/4 appartient à :", o: ['ℤ', 'ℕ', 'ℝ seulement', 'aucun ensemble'], a: 0, e: "−12/4 = −3 : c'est un entier relatif (négatif)." },
  { c: 'ensembles', q: "0,333… (3 à l'infini) est :", o: ['rationnel mais pas décimal', 'décimal', 'entier', 'irrationnel'], a: 0, e: "0,333… = 1/3 : c'est une fraction, mais avec une infinité de chiffres → pas décimal." },
  { c: 'ensembles', q: "Le symbole ∉ signifie :", o: ["« n'appartient pas à »", "« est inclus dans »", "« est égal à »", "« intersection »"], a: 0, e: "∈ = appartient, ∉ = n'appartient pas. ⊂ = est inclus dans." },
  { c: 'arith', q: "Lequel est un multiple de 9 ?", o: ['423', '427', '415', '400'], a: 0, e: "4 + 2 + 3 = 9 : la somme des chiffres est un multiple de 9." },
  { c: 'arith', q: "Le nombre 51 est :", o: ['non premier (51 = 3 × 17)', 'premier', 'pair', 'un multiple de 5'], a: 0, e: "5 + 1 = 6 est multiple de 3, donc 51 est divisible par 3 : 51 = 3 × 17." },
  { c: 'arith', q: "Si n est pair, alors n² est :", o: ['pair', 'impair', 'premier', 'ça dépend'], a: 0, e: "n = 2k : n² = 4k² = 2(2k²) → pair." },
  { c: 'arith', q: "La somme de deux nombres impairs est :", o: ['paire', 'impaire', 'première', 'ça dépend'], a: 0, e: "(2a + 1) + (2b + 1) = 2a + 2b + 2 = 2(a + b + 1) → pair." },
  { c: 'calcul', q: "Développer (x + 5)² donne :", o: ['x² + 10x + 25', 'x² + 25', 'x² + 5x + 25', '2x + 10'], a: 0, e: "(a + b)² = a² + 2ab + b² : x² + 2 × x × 5 + 25." },
  { c: 'calcul', q: "La solution de 3x − 7 = x + 5 est :", o: ['6', '−6', '1', '12'], a: 0, e: "3x − x = 5 + 7 ⇔ 2x = 12 ⇔ x = 6." },
];

// Expressions avec n impair / pair (style de l'éval précédente)
const PARITY = [
  { n: 'impair', e: '2n²', r: 'pair', x: '2n² = 2 × n² : c\'est 2 × (un entier) → pair.' },
  { n: 'impair', e: '4n² + 1', r: 'impair', x: '4n² + 1 = 2(2n²) + 1 → de la forme 2k + 1 → impair.' },
  { n: 'impair', e: 'n(n + 1)', r: 'pair', x: 'n et n + 1 sont consécutifs : l\'un des deux est pair → le produit est pair.' },
  { n: 'impair', e: 'n² + 5n + 1', r: 'impair', x: 'n = 2k + 1 : n² + 5n + 1 = 4k² + 14k + 7 = 2(2k² + 7k + 3) + 1 → impair.' },
  { n: 'impair', e: 'n²', r: 'impair', x: '(2k + 1)² = 2(2k² + 2k) + 1 → impair.' },
  { n: 'impair', e: 'n + 1', r: 'pair', x: '2k + 1 + 1 = 2(k + 1) → pair.' },
  { n: 'impair', e: '3n', r: 'impair', x: '3(2k + 1) = 6k + 3 = 2(3k + 1) + 1 → impair.' },
  { n: 'impair', e: 'n² + 1', r: 'pair', x: 'n² est impair, impair + 1 = pair.' },
  { n: 'impair', e: 'n² + n', r: 'pair', x: 'n² + n = n(n + 1) : produit de deux consécutifs → pair.' },
  { n: 'pair', e: 'n² + 1', r: 'impair', x: 'n = 2k : 4k² + 1 = 2(2k²) + 1 → impair.' },
  { n: 'pair', e: '3n + 2', r: 'pair', x: 'n = 2k : 6k + 2 = 2(3k + 1) → pair.' },
  { n: 'pair', e: 'n + 7', r: 'impair', x: 'n = 2k : 2k + 7 = 2(k + 3) + 1 → impair.' },
];

// Nature des nombres (plus petit ensemble)
const NATURE = [
  ['−10', 'ℤ'], ['15/4', '𝔻'], ['√81', 'ℕ'], ['√(π²)', 'ℝ'], ['2/3', 'ℚ'], ['√36 / 2', 'ℕ'],
  ['4,9999', '𝔻'], ['−3,4', '𝔻'], ['0', 'ℕ'], ['π', 'ℝ'], ['√2', 'ℝ'], ['1/3', 'ℚ'],
  ['12/3', 'ℕ'], ['7/20', '𝔻'], ['−1/7', 'ℚ'], ['√16 / (−2)', 'ℤ'], ['−√25', 'ℤ'], ['10⁻³', '𝔻'], ['√5', 'ℝ'], ['−18/6', 'ℤ'],
];
