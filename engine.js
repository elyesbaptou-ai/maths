// Moteur : graphiques SVG, générateurs d'exercices, vérification des réponses.

const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const XS = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];

// ---------- formatage ----------
function num(n) { // nombre → texte français
  if (n === Infinity) return '+∞';
  if (n === -Infinity) return '−∞';
  const r = Math.round(n * 1e6) / 1e6;
  const s = String(Math.abs(r)).replace('.', ',');
  return (r < 0 ? '−' : '') + s;
}
function frac(p, q) { // p/q réduit
  if (q < 0) { p = -p; q = -q; }
  const g = gcd(p, q); p /= g; q /= g;
  if (q === 1) return num(p);
  return (p < 0 ? '−' : '') + Math.abs(p) + '/' + q;
}
function poly(a, b, c) { // ax² + bx + c
  const terms = [];
  if (a) terms.push((a === 1 ? '' : a === -1 ? '−' : num(a)) + 'x²');
  if (b) terms.push((b === 1 ? '' : b === -1 ? '−' : num(b)) + 'x');
  if (c || !terms.length) terms.push(num(c));
  return terms.join(' + ').replace(/\+ −/g, '− ');
}
const par = n => n < 0 ? '(' + num(n) + ')' : num(n);
function intervalStr(iv) {
  if (iv.a === iv.b) return '{' + num(iv.a) + '}';
  const lc = iv.lc && iv.a !== -Infinity, rc = iv.rc && iv.b !== Infinity;
  return (lc ? '[' : ']') + num(iv.a) + ' ; ' + num(iv.b) + (rc ? ']' : '[');
}
function setStr(list) { return list.length ? list.map(intervalStr).join(' ∪ ') : '∅'; }
function numSetStr(arr) { return arr.length ? '{' + arr.slice().sort((a, b) => a - b).map(num).join(' ; ') + '}' : '∅'; }

// ---------- lecture des réponses ----------
function clean(s) {
  s = s.replace(/−|–|—/g, '-').replace(/x\s*∈/gi, '').replace(/S\s*=/i, '').replace(/x\s*=/gi, '');
  if (s.includes('=')) s = s.slice(s.lastIndexOf('=') + 1); // « f(2) = 3 », « x = 3 »
  return s.replace(/\s+/g, '').replace(/ou|et/gi, ';');
}
// Séparateurs d'une liste de solutions : « ; », « , » suivi d'un espace, « et », « ou », ou un simple espace entre deux nombres
function splitList(s) {
  return s.replace(/−|–|—/g, '-').replace(/\s+(et|ou)\s+/gi, ';').replace(/,\s+/g, ';').replace(/(\d)\s+(?=[-+]?\d)/g, '$1;');
}
function parseNum(s) {
  s = clean(s).replace(',', '.');
  if (!s) return NaN;
  if (/^[-+]?\d+(\.\d+)?\/[-+]?\d+(\.\d+)?$/.test(s)) { const [p, q] = s.split('/').map(Number); return q ? p / q : NaN; }
  if (/^[-+]?(\d+(\.\d*)?|\.\d+)$/.test(s)) return Number(s);
  return NaN;
}
function parseNumSet(s, commaSep) {
  let c = clean(splitList(s));
  if (commaSep) c = c.replace(/,/g, ';');
  if (/∅|vide|aucun|pasde/i.test(c) || c === '{}') return [];
  const body = c.replace(/[{}]/g, '');
  if (!body) return null;
  const parts = body.split(';').filter(Boolean);
  const vals = parts.map(p => parseNum(p));
  if (vals.some(isNaN)) return null;
  return vals.sort((a, b) => a - b);
}
function parseEnd(t) {
  t = t.toLowerCase();
  if (/^\+?(∞|inf|oo)$/.test(t)) return Infinity;
  if (/^-(∞|inf|oo)$/.test(t)) return -Infinity;
  return parseNum(t);
}
function parseIntervals(s) {
  let c = clean(s);
  if (/^(∅|vide|aucun)$/i.test(c)) return [];
  if (/^(r|ℝ)$/i.test(c)) return [{ a: -Infinity, b: Infinity, lc: false, rc: false }];
  const pieces = c.split(/∪|U|u/).filter(Boolean);
  const out = [];
  for (let p of pieces) {
    if (/^\{.*\}$/.test(p)) { const v = parseNum(p.slice(1, -1)); if (isNaN(v)) return null; out.push({ a: v, b: v, lc: true, rc: true }); continue; }
    const m = p.match(/^([\[\]])(.+?)[;](.+)([\[\]])$/) || p.match(/^([\[\]])([^,]+),([^,]+)([\[\]])$/);
    if (!m) return null;
    const a = parseEnd(m[2]), b = parseEnd(m[3]);
    if (isNaN(a) || isNaN(b)) return null;
    out.push({ a, b, lc: m[1] === '[', rc: m[4] === ']' });
  }
  return out.sort((x, y) => x.a - y.a);
}
const near = (a, b) => (a === b) || Math.abs(a - b) < 1e-6;
function sameIntervals(u, v) {
  if (!u || u.length !== v.length) return false;
  return u.every((x, i) => {
    const y = v[i];
    const lcx = x.a === -Infinity ? false : x.lc, lcy = y.a === -Infinity ? false : y.lc;
    const rcx = x.b === Infinity ? false : x.rc, rcy = y.b === Infinity ? false : y.rc;
    return near(x.a, y.a) && near(x.b, y.b) && lcx === lcy && rcx === rcy;
  });
}
function readBack(q, raw) {
  if (!raw.trim()) return '';
  if (q.kind === 'number') { const v = parseNum(raw); return isNaN(v) ? null : num(v); }
  if (q.kind === 'set') { const v = parseNumSet(raw); return v ? (v.length ? '{' + v.map(num).join(' ; ') + '}' : '∅') : null; }
  if (q.kind === 'interval') { const v = parseIntervals(raw); return v ? setStr(v) : null; }
  return '';
}
function checkAnswer(q, raw) {
  if (q.kind === 'number') return near(parseNum(raw), q.answer);
  if (q.kind === 'set') {
    const ans = q.answer.slice().sort((a, b) => a - b);
    const same = v => !!v && v.length === ans.length && v.every((x, i) => near(x, ans[i]));
    // « −2,3 » peut vouloir dire −2,3 (décimal) ou {−2 ; 3} : on accepte les deux lectures
    return same(parseNumSet(raw)) || (!raw.includes(';') && same(parseNumSet(raw, true)));
  }
  if (q.kind === 'interval') return sameIntervals(parseIntervals(raw), q.answer);
  return false;
}

// ---------- courbes ----------
function walk() {
  for (;;) {
    const ys = []; let y = rnd(-3, 3), d = pick([-1, 1]);
    ys.push(y);
    for (let i = 1; i < 11; i++) {
      if (Math.random() < 0.3) d = -d;
      if (y + d > 4 || y + d < -4) d = -d;
      y += d; ys.push(y);
    }
    let turns = 0;
    for (let i = 1; i < 10; i++) if ((ys[i] - ys[i - 1]) * (ys[i + 1] - ys[i]) < 0) turns++;
    if (Math.max(...ys) - Math.min(...ys) >= 4 && turns >= 2 && turns <= 5) return ys;
  }
}
function tangents(ys) {
  const n = ys.length, m = [];
  for (let i = 0; i < n; i++) {
    const s0 = i > 0 ? ys[i] - ys[i - 1] : null, s1 = i < n - 1 ? ys[i + 1] - ys[i] : null;
    if (s0 === null) m.push(s1); else if (s1 === null) m.push(s0);
    else m.push(s0 * s1 <= 0 ? 0 : (s0 + s1) / 2);
  }
  return m;
}
function curvePoints(ys, steps = 10) {
  const m = tangents(ys), pts = [];
  for (let i = 0; i < ys.length - 1; i++) {
    for (let k = 0; k < steps; k++) {
      const t = k / steps, t2 = t * t, t3 = t2 * t;
      const y = (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * m[i + 1];
      pts.push([XS[i] + t, y]);
    }
  }
  pts.push([XS[XS.length - 1], ys[ys.length - 1]]);
  return pts;
}

// Ensemble des x de [-5;5] vérifiant v(x) op 0 (v = valeurs aux nœuds, pas de ±1 ou ±2, jamais de signe strictement inversé entre 2 nœuds)
function solveSet(v, op) {
  const P = { '≥': z => z >= 0, '>': z => z > 0, '≤': z => z <= 0, '<': z => z < 0 }[op];
  const atoms = [];
  for (let i = 0; i < v.length; i++) {
    atoms.push({ n: true, x: XS[i], ok: P(v[i]) });
    if (i < v.length - 1) { const s = v[i] !== 0 ? v[i] : v[i + 1]; atoms.push({ n: false, a: XS[i], b: XS[i + 1], ok: P(s) }); }
  }
  const res = []; let cur = null;
  const close = c => { const l = c.last; if (l.n) { c.b = l.x; c.rc = true; } else { c.b = l.b; c.rc = false; } delete c.last; res.push(c); };
  for (const at of atoms) {
    if (at.ok) { if (!cur) cur = at.n ? { a: at.x, lc: true } : { a: at.a, lc: false }; cur.last = at; }
    else if (cur) { close(cur); cur = null; }
  }
  if (cur) close(cur);
  return res;
}

// ---------- rendu SVG ----------
const U = 26, PAD = 16;
function graphSVG(o) {
  const xmin = -6, xmax = 6, ymin = -5, ymax = 5;
  const W = (xmax - xmin) * U + PAD * 2, H = (ymax - ymin) * U + PAD * 2;
  const X = x => PAD + (x - xmin) * U, Y = y => PAD + (ymax - y) * U;
  let s = `<svg class="graph" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">`;
  for (let x = xmin; x <= xmax; x++) s += `<line class="grid" x1="${X(x)}" y1="${Y(ymin)}" x2="${X(x)}" y2="${Y(ymax)}"/>`;
  for (let y = ymin; y <= ymax; y++) s += `<line class="grid" x1="${X(xmin)}" y1="${Y(y)}" x2="${X(xmax)}" y2="${Y(y)}"/>`;
  s += `<line class="axis" x1="${X(xmin)}" y1="${Y(0)}" x2="${X(xmax)}" y2="${Y(0)}" marker-end="url(#ar)"/>`;
  s += `<line class="axis" x1="${X(0)}" y1="${Y(ymin)}" x2="${X(0)}" y2="${Y(ymax)}" marker-end="url(#ar)"/>`;
  s += `<defs><marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" class="arrowhead"/></marker></defs>`;
  for (let x = xmin + 1; x < xmax; x++) if (x) s += `<text class="tick" x="${X(x)}" y="${Y(0) + 13}" text-anchor="middle">${num(x)}</text>`;
  for (let y = ymin + 1; y < ymax; y++) if (y) s += `<text class="tick" x="${X(0) - 5}" y="${Y(y) + 4}" text-anchor="end">${num(y)}</text>`;
  s += `<text class="tick" x="${X(0) - 5}" y="${Y(0) + 13}" text-anchor="end">0</text>`;
  // zones solution sur l'axe des x
  (o.solution || []).forEach(iv => {
    if (iv.a === iv.b) { s += `<circle class="solpt" cx="${X(iv.a)}" cy="${Y(0)}" r="5"/>`; return; }
    s += `<line class="sol" x1="${X(iv.a)}" y1="${Y(0)}" x2="${X(iv.b)}" y2="${Y(0)}"/>`;
  });
  (o.hlines || []).forEach(h => {
    s += `<line class="hline" x1="${X(xmin)}" y1="${Y(h.y)}" x2="${X(xmax)}" y2="${Y(h.y)}"/>`;
    s += `<text class="hlab" x="${X(xmax) - 4}" y="${Y(h.y) - 5}" text-anchor="end">y = ${num(h.y)}</text>`;
  });
  (o.guides || []).forEach(g => {
    s += `<polyline class="guide" points="${X(g.x)},${Y(0)} ${X(g.x)},${Y(g.y)} ${X(0)},${Y(g.y)}"/>`;
  });
  (o.vguides || []).forEach(g => { s += `<line class="guide" x1="${X(g.x)}" y1="${Y(g.y)}" x2="${X(g.x)}" y2="${Y(0)}"/>`; });
  (o.curves || []).forEach((c, ci) => {
    const pts = curvePoints(c.ys).map(([x, y]) => X(x).toFixed(1) + ',' + Y(y).toFixed(1)).join(' ');
    s += `<polyline class="curve c${ci}" points="${pts}"/>`;
    s += `<circle class="end c${ci}" cx="${X(-5)}" cy="${Y(c.ys[0])}" r="3"/><circle class="end c${ci}" cx="${X(5)}" cy="${Y(c.ys[10])}" r="3"/>`;
    const other = o.curves[1 - ci];
    const up = !other || c.ys[10] > other.ys[10] || (c.ys[10] === other.ys[10] && ci === 0);
    const ly = c.ys[10] + (up ? 0.75 : -0.75);
    s += `<text class="clab c${ci}" x="${X(5) + 6}" y="${Y(Math.max(-4.6, Math.min(4.6, ly))) + 4}">${c.label}</text>`;
  });
  (o.points || []).forEach(p => { s += `<circle class="pt" cx="${X(p.x)}" cy="${Y(p.y)}" r="4.5"/>`; });
  return s + '</svg>';
}

// ---------- générateurs ----------
// Chaque question : { chap, title, prompt, graph?, type:'choice'|'input', kind, choices?, answer, answerText,
//   method (méthode avant de répondre), explain (correction pas à pas), explainGraph?, wrongs? (erreurs fréquentes), why? (pour les choix faux) }
const F = { curves: ys => [{ ys, label: '𝒞f' }] };
const steps = arr => '<ol class="steps">' + arr.filter(Boolean).map(s => `<li>${s}</li>`).join('') + '</ol>';
const listX = arr => arr.map(num).join(' ; ');
const plur = (n, w) => n + ' ' + w + (n > 1 ? 's' : '');

const METHOD = {
  image: steps(["Repère le nombre de départ sur l'<b>axe des abscisses</b> (l'axe horizontal, celui des x).", "Monte ou descends <b>verticalement</b> jusqu'à toucher la courbe.", "Pars <b>horizontalement</b> jusqu'à l'axe des ordonnées (vertical) et lis la valeur.", "Cette valeur est l'<b>image</b> : on écrit f(a) = …"]),
  antec: steps(["Repère le nombre sur l'<b>axe des ordonnées</b> (vertical, celui des y).", "Trace la <b>droite horizontale</b> y = k qui passe par ce nombre.", "Repère <b>tous</b> les points où elle touche la courbe — regarde à gauche ET à droite !", "Pour chaque point, descends (ou monte) jusqu'à l'axe des abscisses et lis le x.", "Ces x sont les solutions. Aucun point → <b>S = ∅</b>."]),
  ineqK: steps(["Trace la droite horizontale <b>y = k</b>.", "Repère les points d'intersection avec 𝒞f et lis leurs <b>abscisses</b>.", "≥ ou > : garde les morceaux de courbe <b>au-dessus</b> de la droite. ≤ ou < : garde ceux <b>en dessous</b>.", "Projette ces morceaux sur l'axe des abscisses : ce sont des intervalles.", "Crochets : ≥/≤ → points d'intersection <b>inclus</b> (crochets fermés) ; >/< → <b>exclus</b> (ouverts). Les bords −5 et 5 sont inclus s'ils vérifient l'inégalité.", "Plusieurs morceaux → relie-les avec <b>∪</b>."]),
  eqG: steps(["Repère les points où <b>𝒞f et 𝒞g se croisent</b>.", "Pour chaque point, descends (ou monte) jusqu'à l'axe des abscisses.", "Lis les <b>x</b> (pas les y !).", "Écris S = {x₁ ; x₂ ; …} avec des accolades."]),
  ineqG: steps(["Repère les points d'intersection de 𝒞f et 𝒞g (leurs abscisses).", "f(x) > g(x) ⇔ 𝒞f est <b>au-dessus</b> de 𝒞g. f(x) < g(x) ⇔ 𝒞f est <b>en dessous</b>.", "Repère les morceaux où c'est vrai et projette-les sur l'axe des abscisses.", "Crochets : large (≥, ≤) → intersections incluses ; stricte (>, <) → exclues.", "Plusieurs morceaux → <b>∪</b>."]),
  calcImage: steps(["Remplace <b>chaque x</b> par le nombre, <b>entre parenthèses</b> s'il est négatif.", "Calcule d'abord les <b>puissances</b> : (−3)² = 9 (positif !).", "Puis les <b>multiplications</b>.", "Puis les <b>additions/soustractions</b> de gauche à droite."]),
  antecAff: steps(["Chercher l'antécédent de k, c'est <b>résoudre f(x) = k</b>.", "Passe le nombre seul de l'autre côté du = en <b>changeant son signe</b>.", "<b>Divise</b> par le nombre devant x.", "Simplifie la fraction si possible."]),
  antecSq: steps(["Résous f(x) = k.", "Isole x² : x² = nombre.", "Si x² = p avec p > 0 : <b>deux</b> solutions, √p et −√p.", "Si x² = 0 : une solution, x = 0.", "Si x² = nombre négatif : <b>aucune</b> solution (un carré est toujours ≥ 0)."]),
  point: steps(["Prends l'abscisse x<sub>A</sub> du point.", "Calcule <b>f(x<sub>A</sub>)</b> en remplaçant x.", "Compare avec l'ordonnée y<sub>A</sub>.", "Égal → A ∈ 𝒞f. Différent → A ∉ 𝒞f."]),
  prodNul: steps(["Règle : un produit est nul <b>si et seulement si</b> l'un des facteurs est nul.", "Écris : 1er facteur = 0 <b>ou</b> 2e facteur = 0.", "Résous chaque petite équation.", "S = {les deux solutions}."]),
  ineqToInt: steps(["Le <b>plus petit</b> nombre se met à gauche, le plus grand à droite.", "≤ ou ≥ → le nombre est inclus → crochet <b>tourné vers le nombre</b> : [a ou b].", "< ou > → exclu → crochet <b>tourné vers l'extérieur</b> : ]a ou b[.", "S'il n'y a pas de 2e borne → on va jusqu'à +∞ ou −∞, toujours avec un crochet <b>ouvert</b>."]),
  intToIneq: steps(["Regarde chaque crochet séparément.", "Crochet tourné vers le nombre → <b>≤</b> (inclus).", "Crochet tourné vers l'extérieur → <b><</b> (exclu).", "Côté ∞ : pas d'inégalité de ce côté-là."]),
  interUnion: steps(["Dessine A et B <b>l'un sous l'autre</b> sur une même droite graduée.", "<b>∩ (inter)</b> : garde seulement la partie couverte par A <b>ET</b> B.", "<b>∪ (union)</b> : garde tout ce qui est couvert par A <b>OU</b> B.", "Pour chaque bout du résultat, reprends le crochet de l'intervalle d'où vient ce bout."]),
  abs: steps(["Écris l'inéquation sous la forme |x − a| : attention, |x + 3| = |x − (−3)| → le centre est <b>−3</b>.", "a est le <b>centre</b>, le nombre de droite est le <b>rayon</b> r.", "|x − a| ≤ r ⇔ x ∈ [a − r ; a + r].", "Avec < : crochets <b>ouverts</b> ]a − r ; a + r[."]),
  encadr: steps(["10⁻¹ → 1 chiffre après la virgule, 10⁻² → 2 chiffres, 10⁻³ → 3 chiffres.", "Coupe le nombre après ce nombre de chiffres (sans arrondir) : c'est d.", "Ajoute 1 au dernier chiffre : c'est d + 10⁻ⁿ.", "Écris d ≤ x < d + 10⁻ⁿ."]),
  arrondi: steps(["Dixième = 1 chiffre après la virgule, centième = 2, millième = 3.", "Regarde le chiffre <b>juste après</b>.", "S'il est 5, 6, 7, 8 ou 9 → ajoute 1 au dernier chiffre gardé.", "S'il est 0, 1, 2, 3 ou 4 → on garde tel quel."]),
  nature: steps(["<b>Simplifie</b> d'abord : √81 = 9, √36 / 2 = 3, √(π²) = π, 12/3 = 4…", "Entier ≥ 0 → <b>ℕ</b>. Entier négatif → <b>ℤ</b>.", "Nombre fini de chiffres après la virgule → <b>𝔻</b>.", "Fraction avec une infinité de décimales (1/3 = 0,333…) → <b>ℚ</b>.", "π, √2, √3, √5… (ni fraction ni décimal) → <b>ℝ</b>."]),
  parity: steps(["n impair s'écrit <b>2k + 1</b>, n pair s'écrit <b>2k</b>.", "Remplace n et développe.", "Mets sous la forme 2 × (…) → <b>pair</b>, ou 2 × (…) + 1 → <b>impair</b>.", "Raccourcis : pair × n'importe quoi = pair ; impair × impair = impair ; impair + impair = pair ; impair + pair = impair."]),
};

// Rappel de cours pour les QCM
const RAPPEL = {
  vecteurs: 'AB⃗ : direction (AB), sens de A vers B, norme AB. AB⃗ = CD⃗ ⇔ ABDC parallélogramme ⇔ [AD] et [BC] ont le même milieu. ku⃗ : même direction, sens selon le signe de k, norme |k|‖u⃗‖.',
  methode: 'Rédiger une étape par ligne avec ⇔, conclure par S = {…}. x² : tout à gauche, factoriser, produit nul. Image : lire l’ordonnée ; antécédents : lire les abscisses. Vérifier en remplaçant.',
  ensembles: 'ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ. Décimal = a/10ⁿ ; rationnel = a/b (b ≠ 0) ; √2 et π sont irrationnels. Toujours simplifier avant de classer.',
  intervalles: 'Crochet tourné vers le nombre = inclus. Côté ∞ toujours ouvert. ∩ = ET (commun), ∪ = OU (tout). |x − a| ≤ r ⇔ x ∈ [a − r ; a + r].',
  arith: 'a multiple de b ⇔ a = k × b. Pair = 2n, impair = 2n + 1. Premier = exactement 2 diviseurs (1 et lui-même) ; 1 n\'est pas premier, 2 est le seul premier pair.',
  calcul: '(a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b². Produit nul : A × B = 0 ⇔ A = 0 ou B = 0.',
  fonctions: 'f(antécédent) = image. Image unique, antécédents : 0, 1 ou plusieurs. Image → calcul f(a) ; antécédent → résoudre f(x) = k. A ∈ 𝒞f ⇔ f(x_A) = y_A.',
  graph: 'f(x) = k → abscisses des intersections de 𝒞f et de y = k. f(x) = g(x) → abscisses des intersections de 𝒞f et 𝒞g. f(x) < g(x) → 𝒞f strictement en dessous de 𝒞g.',
};

function qGraphImage() {
  const ys = walk(), i = rnd(0, 10), a = XS[i], v = ys[i];
  return {
    chap: 'fonctions', title: 'Lecture graphique', type: 'input', kind: 'number', method: METHOD.image,
    prompt: `Voici la courbe 𝒞f d'une fonction f définie sur [−5 ; 5].<br><b>Lis l'image de ${num(a)} par f.</b>`,
    graph: graphSVG({ curves: F.curves(ys) }), answer: v, answerText: `f(${num(a)}) = ${num(v)}`,
    explain: steps([
      `On cherche l'<b>image</b> de ${num(a)} : on part donc de x = ${num(a)} sur l'<b>axe des abscisses</b> (horizontal).`,
      v === 0 ? `La courbe passe exactement sur l'axe des abscisses en x = ${num(a)}.` : `On ${v > 0 ? 'monte' : 'descend'} verticalement jusqu'à la courbe (pointillés roses).`,
      `On part horizontalement vers l'<b>axe des ordonnées</b> (vertical) : on lit <b>${num(v)}</b>.`,
      `Conclusion : <b>f(${num(a)}) = ${num(v)}</b>, « l'image de ${num(a)} par f est ${num(v)} ».`,
    ]),
    wrongs: XS.map((x, j) => ys[j] === a && x !== v ? { v: x, msg: `Tu as cherché un <b>antécédent</b> de ${num(a)} (en partant de l'axe vertical). Pour une image, on part de l'axe <b>horizontal</b>.` } : null).filter(Boolean),
    explainGraph: graphSVG({ curves: F.curves(ys), guides: [{ x: a, y: v }], points: [{ x: a, y: v }] }),
  };
}

function chooseK(ys, allowNone = true) {
  const cnt = {}; ys.forEach(y => cnt[y] = (cnt[y] || 0) + 1);
  const vals = Object.keys(cnt).map(Number);
  const multi = vals.filter(v => cnt[v] >= 2);
  const r = Math.random();
  if (allowNone && r < 0.08) { const out = [-4, -3, -2, -1, 0, 1, 2, 3, 4].filter(v => !cnt[v]); if (out.length) return pick(out); }
  if (multi.length && r < 0.8) return pick(multi);
  return pick(vals);
}

function qGraphAntecedents(asEquation) {
  const ys = walk(), k = chooseK(ys);
  const sol = XS.filter((x, i) => ys[i] === k);
  const pts = sol.map(x => ({ x, y: k }));
  const imgK = XS.includes(k) ? ys[XS.indexOf(k)] : null;
  return {
    chap: asEquation ? 'graph' : 'fonctions', title: asEquation ? 'Résoudre f(x) = k' : 'Antécédents', type: 'input', kind: 'set', method: METHOD.antec,
    prompt: asEquation
      ? `Résous graphiquement l'équation <b>f(x) = ${num(k)}</b> sur [−5 ; 5].<br><small>Sépare les solutions avec ; — écris ∅ s'il n'y en a pas</small>`
      : `Détermine graphiquement <b>le(s) antécédent(s) de ${num(k)}</b> par f.<br><small>Sépare avec ; — écris ∅ s'il n'y en a pas</small>`,
    graph: graphSVG({ curves: F.curves(ys) }), answer: sol,
    answerText: asEquation ? 'S = ' + numSetStr(sol) : (sol.length ? listX(sol) : 'aucun antécédent (∅)'),
    explain: steps([
      asEquation ? `Résoudre f(x) = ${num(k)}, c'est chercher les x dont l'image vaut ${num(k)}.` : `Chercher les antécédents de ${num(k)}, c'est chercher les x tels que f(x) = ${num(k)}.`,
      `On repère ${num(k)} sur l'<b>axe des ordonnées</b> et on trace la droite <b>horizontale y = ${num(k)}</b> (pointillés verts).`,
      sol.length ? `Elle coupe 𝒞f en <b>${plur(sol.length, 'point')}</b> (en rose). On a bien regardé à gauche ET à droite.` : `Elle ne touche <b>jamais</b> la courbe : aucun x n'a pour image ${num(k)}.`,
      sol.length ? `On lit leurs abscisses sur l'axe horizontal : <b>${listX(sol)}</b>.` : '',
      asEquation ? `Conclusion : <b>S = ${numSetStr(sol)}</b>.` : (sol.length ? `Conclusion : ${sol.length > 1 ? 'les antécédents' : "l'antécédent"} de ${num(k)} ${sol.length > 1 ? 'sont' : 'est'} <b>${listX(sol)}</b>.` : `Conclusion : ${num(k)} n'a <b>aucun antécédent</b>.`),
    ]),
    imgOfK: imgK,
    explainGraph: graphSVG({ curves: F.curves(ys), hlines: [{ y: k }], points: pts, vguides: pts }),
  };
}

const FLIP_STRICT = { '≥': '>', '>': '≥', '≤': '<', '<': '≤' };
const OPPOSITE = { '≥': '<', '>': '≤', '≤': '>', '<': '≥' };
const REVERSE = { '≥': '≤', '>': '<', '≤': '≥', '<': '>' };
function ineqChoices(v, op, rhs) {
  const good = setStr(solveSet(v, op));
  const why = {};
  const add = (s, m) => { if (s !== good && !(s in why)) why[s] = m; };
  add(setStr(solveSet(v, FLIP_STRICT[op])), `Ta réponse est celle de f(x) ${FLIP_STRICT[op]} ${rhs} : regarde les <b>crochets</b> aux points d'intersection (${op === '≥' || op === '≤' ? 'inégalité large → inclus' : 'inégalité stricte → exclus'}).`);
  add(setStr(solveSet(v, OPPOSITE[op])), `Ta réponse est celle de f(x) ${OPPOSITE[op]} ${rhs} : tu as pris la partie de la courbe du <b>mauvais côté</b>.`);
  add(setStr(solveSet(v, REVERSE[op])), `Ta réponse est celle de f(x) ${REVERSE[op]} ${rhs} : tu as inversé « au-dessus » et « en dessous ».`);
  add(good.replace(/\[|\]/g, ch => ch === '[' ? ']' : '[').replace(/\[−∞/g, ']−∞').replace(/\+∞\]/g, '+∞['), 'Les nombres sont bons mais <b>tous les crochets sont inversés</b>.');
  const opts = [good, ...Object.keys(why).slice(0, 3)];
  return { good, opts: shuffle(opts), why };
}
const opWord = { '≥': 'au-dessus de (ou sur)', '>': 'strictement au-dessus de', '≤': 'en dessous de (ou sur)', '<': 'strictement en dessous de' };
const bracketWhy = op => op === '≥' || op === '≤'
  ? 'Inégalité <b>large</b> (' + op + ') : l\'égalité est permise, donc les points d\'intersection sont <b>inclus</b> → crochets fermés vers eux.'
  : 'Inégalité <b>stricte</b> (' + op + ') : l\'égalité est interdite, donc les points d\'intersection sont <b>exclus</b> → crochets ouverts.';

function qGraphIneqK() {
  const ys = walk(), k = chooseK(ys, false), op = pick(['≥', '>', '≤', '<']);
  const v = ys.map(y => y - k), sol = solveSet(v, op), { good, opts, why } = ineqChoices(v, op, num(k));
  const inter = XS.filter((x, i) => ys[i] === k);
  return {
    chap: 'graph', title: 'Inéquation f(x) ' + op + ' k', type: 'choice', choices: opts, answer: good, why, method: METHOD.ineqK,
    prompt: `Résous graphiquement l'inéquation <b>f(x) ${op} ${num(k)}</b> sur [−5 ; 5].`,
    graph: graphSVG({ curves: F.curves(ys) }), answerText: 'S = ' + good,
    explain: steps([
      `On trace la droite horizontale <b>y = ${num(k)}</b> (pointillés verts).`,
      `Elle coupe 𝒞f aux abscisses <b>${listX(inter)}</b>.`,
      `f(x) ${op} ${num(k)} ⇔ 𝒞f est <b>${opWord[op]}</b> la droite. On repère ces morceaux de courbe et on les projette sur l'axe des abscisses (en vert).`,
      bracketWhy(op),
      `Aux bords : la courbe est définie de −5 à 5 (points pleins), donc −5 et 5 sont inclus quand ils vérifient l'inégalité.`,
      `Conclusion : <b>S = ${good}</b>.`,
    ]),
    explainGraph: graphSVG({ curves: F.curves(ys), hlines: [{ y: k }], solution: sol, points: inter.map(x => ({ x, y: k })) }),
  };
}

function pairWalks() {
  for (;;) {
    const f = walk(), g = walk();
    const d = f.map((y, i) => y - g[i]);
    if (Math.abs(d[0]) % 2) continue;
    let bad = false; for (let i = 0; i < 10; i++) if (d[i] === 0 && d[i + 1] === 0) bad = true;
    const z = d.filter(x => x === 0).length;
    for (let i = 1; i < 10; i++) if (d[i] === 0 && d[i - 1] * d[i + 1] >= 0) bad = true; // pas de simple contact
    if (!bad && z >= 1 && z <= 3) return { f, g, d };
  }
}
const FG = (f, g) => [{ ys: f, label: '𝒞f' }, { ys: g, label: '𝒞g' }];

function qGraphEqG() {
  const { f, g, d } = pairWalks();
  const sol = XS.filter((x, i) => d[i] === 0);
  const pts = sol.map(x => ({ x, y: f[XS.indexOf(x)] }));
  const yv = [...new Set(pts.map(p => p.y))].sort((a, b) => a - b);
  return {
    chap: 'graph', title: 'Résoudre f(x) = g(x)', type: 'input', kind: 'set', method: METHOD.eqG,
    prompt: `𝒞f (violet) et 𝒞g (orange) représentent f et g sur [−5 ; 5].<br><b>Résous graphiquement f(x) = g(x).</b><br><small>Sépare les solutions avec ;</small>`,
    graph: graphSVG({ curves: FG(f, g) }), answer: sol, answerText: 'S = ' + numSetStr(sol),
    explain: steps([
      `f(x) = g(x) signifie que les deux fonctions donnent la <b>même image</b> : les deux courbes sont au même endroit, elles <b>se croisent</b>.`,
      `On repère les points d'intersection de 𝒞f et 𝒞g : il y en a <b>${sol.length}</b> (en rose).`,
      `On descend (ou monte) jusqu'à l'axe des abscisses : x = <b>${listX(sol)}</b>.`,
      `On donne les <b>x</b>, pas les y (les ordonnées de ces points sont ${listX(pts.map(p => p.y))} : ce n'est pas la réponse).`,
      `Conclusion : <b>S = ${numSetStr(sol)}</b>.`,
    ]),
    yValues: yv,
    explainGraph: graphSVG({ curves: FG(f, g), points: pts, vguides: pts }),
  };
}

function qGraphIneqG() {
  const { f, g, d } = pairWalks(), op = pick(['<', '≥', '>', '≤']);
  const sol = solveSet(d, op), { good, opts, why } = ineqChoices(d, op, 'g(x)');
  const inter = XS.filter((x, i) => d[i] === 0);
  return {
    chap: 'graph', title: 'Inéquation f(x) ' + op + ' g(x)', type: 'choice', choices: opts, answer: good, why, method: METHOD.ineqG,
    prompt: `Résous graphiquement l'inéquation <b>f(x) ${op} g(x)</b> sur [−5 ; 5].`,
    graph: graphSVG({ curves: FG(f, g) }), answerText: 'S = ' + good,
    explain: steps([
      `Les courbes se croisent aux abscisses <b>${listX(inter)}</b>.`,
      `f(x) ${op} g(x) ⇔ 𝒞f (violet) est <b>${opWord[op]}</b> 𝒞g (orange).`,
      `On repère les morceaux où c'est vrai et on les projette sur l'axe des abscisses (en vert).`,
      bracketWhy(op),
      `Conclusion : <b>S = ${good}</b>.`,
    ]),
    explainGraph: graphSVG({ curves: FG(f, g), solution: sol, points: inter.map(x => ({ x, y: f[XS.indexOf(x)] })) }),
  };
}

function qCalcImage() {
  const a = pick([1, 2, 3, -1, -2]), b = rnd(-5, 5), c = rnd(-6, 6), x = pick([-3, -2, -1, 1, 2, 3, 4]);
  const val = a * x * x + b * x + c, x2 = x * x, ax2 = a * x2, bx = b * x;
  const sub = [];
  if (a) sub.push(`${a === 1 ? '' : a === -1 ? '−' : num(a) + ' × '}${par(x)}²`);
  if (b) sub.push(`${num(b)} × ${par(x)}`);
  if (c) sub.push(num(c));
  const line1 = sub.join(' + ').replace(/\+ −/g, '− ');
  const line2 = [ax2, bx, c].filter((t, i) => i === 0 || t).map(num).join(' + ').replace(/\+ −/g, '− ');
  const wrongVal = a * (x < 0 ? -x2 : x2) + b * x + c;
  return {
    chap: 'fonctions', title: 'Calculer une image', type: 'input', kind: 'number', method: METHOD.calcImage,
    prompt: `f(x) = ${poly(a, b, c)}<br><b>Calcule l'image de ${num(x)} par f.</b>`,
    answer: val, answerText: `f(${num(x)}) = ${num(val)}`,
    explain: steps([
      `L'image de ${num(x)}, c'est f(${num(x)}) : on remplace <b>chaque x</b> par ${par(x)}.`,
      `f(${num(x)}) = ${line1}`,
      `Puissance d'abord : ${par(x)}² = ${par(x)} × ${par(x)} = <b>${num(x2)}</b>${x < 0 ? ' (moins × moins = plus !)' : ''}.`,
      `Multiplications : ${a ? `${a === 1 ? '' : num(a) + ' × '}${num(x2)} = ${num(ax2)}` : ''}${a && b ? ' et ' : ''}${b ? `${num(b)} × ${par(x)} = ${num(bx)}` : ''}.`,
      `On additionne : ${line2} = <b>${num(val)}</b>.`,
      `Conclusion : <b>f(${num(x)}) = ${num(val)}</b>.`,
    ]),
    wrongs: x < 0 && wrongVal !== val ? [{ v: wrongVal, msg: `Tu as calculé ${par(x)}² = ${num(-x2)}. Or ${par(x)}² = ${par(x)} × ${par(x)} = <b>+${x2}</b> : un carré est toujours positif !` }] : [],
  };
}

function qCalcAntecedentAffine() {
  const a = pick([2, 3, 4, 5, -2, -3]), b = pick([-7, -5, -4, -3, -1, 1, 2, 3, 5, 6]), k = rnd(-9, 9);
  const ans = (k - b) / a;
  return {
    chap: 'fonctions', title: 'Calculer un antécédent', type: 'input', kind: 'number', method: METHOD.antecAff,
    prompt: `f(x) = ${poly(0, a, b)}<br><b>Calcule l'antécédent de ${num(k)} par f.</b><br><small>Tu peux répondre avec une fraction, ex : 7/3</small>`,
    answer: ans, answerText: 'x = ' + frac(k - b, a),
    explain: steps([
      `Chercher l'antécédent de ${num(k)}, c'est résoudre <b>f(x) = ${num(k)}</b> : ${poly(0, a, b)} = ${num(k)}.`,
      `On passe ${num(b)} de l'autre côté en changeant son signe : ${num(a)}x = ${num(k)} ${b > 0 ? '− ' + num(b) : '+ ' + num(-b)}, donc ${num(a)}x = ${num(k - b)}.`,
      `On divise par ${num(a)} : x = ${num(k - b)} / ${par(a)} = <b>${frac(k - b, a)}</b>.`,
      `Vérification : f(${frac(k - b, a)}) = ${num(a)} × ${frac(k - b, a)} ${b > 0 ? '+ ' + num(b) : '− ' + num(-b)} = ${num(k)} ✓`,
    ]),
    wrongs: [{ v: (k + b) / a, msg: `Erreur de signe : en passant ${num(b)} de l'autre côté du =, il devient <b>${num(-b)}</b>.` }, { v: a * k + b, msg: `Tu as calculé l'<b>image</b> f(${num(k)}). Ici on cherche l'<b>antécédent</b> : il faut résoudre f(x) = ${num(k)}.` }].filter(w => !near(w.v, ans)),
  };
}

function qCalcAntecedentSquare() {
  const c = rnd(-5, 5), r = Math.random();
  let k, sol;
  if (r < 0.15) { k = c - rnd(1, 6); sol = []; }
  else if (r < 0.25) { k = c; sol = [0]; }
  else { const s = rnd(1, 6); k = c + s * s; sol = [-s, s]; }
  const p = k - c;
  return {
    chap: 'fonctions', title: 'Antécédents (x²)', type: 'input', kind: 'set', method: METHOD.antecSq,
    prompt: `f(x) = ${poly(1, 0, c)}<br><b>Détermine le(s) antécédent(s) de ${num(k)} par f.</b><br><small>Sépare avec ; — écris ∅ s'il n'y en a pas</small>`,
    answer: sol, answerText: sol.length ? sol.map(num).join(' et ') : 'aucun (∅)',
    explain: steps([
      `On résout f(x) = ${num(k)} : ${poly(1, 0, c)} = ${num(k)}.`,
      c ? `On isole x² : x² = ${num(k)} ${c > 0 ? '− ' + num(c) : '+ ' + num(-c)} = <b>${num(p)}</b>.` : `Donc x² = <b>${num(p)}</b>.`,
      p > 0 ? `${num(p)} est positif : il y a <b>deux</b> solutions, x = √${num(p)} = ${num(Math.sqrt(p))} ou x = −√${num(p)} = ${num(-Math.sqrt(p))}.` : p === 0 ? `x² = 0 ⇔ x = 0 : une seule solution.` : `${num(p)} est négatif, or un carré est toujours ≥ 0 : <b>aucune solution</b>.`,
      `Conclusion : ${sol.length ? `les antécédents de ${num(k)} sont <b>${sol.map(num).join(' et ')}</b>` : `${num(k)} n'a <b>aucun antécédent</b>`}.${p > 0 ? ' N\'oublie pas la solution négative !' : ''}`,
    ]),
  };
}

function qPointOnCurve() {
  const a = pick([1, 2, 3, -1, -2]), b = rnd(-4, 4), c = rnd(-5, 5), x = rnd(-3, 3);
  const fx = a * x * x + b * x + c, on = Math.random() < 0.5, y = on ? fx : fx + pick([-3, -2, -1, 1, 2, 3]);
  const good = on ? 'Oui, A ∈ 𝒞f' : 'Non, A ∉ 𝒞f';
  const sub = [a ? `${a === 1 ? '' : a === -1 ? '−' : num(a) + ' × '}${par(x)}²` : '', b ? `${num(b)} × ${par(x)}` : '', c ? num(c) : ''].filter(Boolean).join(' + ').replace(/\+ −/g, '− ');
  return {
    chap: 'fonctions', title: 'Point sur une courbe', type: 'choice', choices: ['Oui, A ∈ 𝒞f', 'Non, A ∉ 𝒞f'], answer: good, fixedOrder: true, method: METHOD.point,
    prompt: `𝒞f est la courbe de f(x) = ${poly(a, b, c)}.<br><b>Le point A(${num(x)} ; ${num(y)}) appartient-il à 𝒞f ?</b>`,
    answerText: good,
    why: { [on ? 'Non, A ∉ 𝒞f' : 'Oui, A ∈ 𝒞f']: `Recalcule f(${num(x)}) avec les parenthèses : on trouve ${num(fx)}${on ? ', qui est bien égal à' : ', différent de'} y<sub>A</sub> = ${num(y)}.` },
    explain: steps([
      `A ∈ 𝒞f ⇔ <b>f(x<sub>A</sub>) = y<sub>A</sub></b>. Ici x<sub>A</sub> = ${num(x)} et y<sub>A</sub> = ${num(y)}.`,
      `On calcule f(${num(x)}) = ${sub || '0'} = <b>${num(fx)}</b>.`,
      on ? `${num(fx)} = y<sub>A</sub> : les coordonnées vérifient l'équation y = f(x).` : `${num(fx)} ≠ ${num(y)} : les coordonnées ne vérifient pas y = f(x).`,
      `Conclusion : <b>${on ? 'A ∈ 𝒞f' : 'A ∉ 𝒞f'}</b>.`,
    ]),
  };
}

function qProductNul() {
  const a = pick([1, 2, 3, 5]), b = rnd(-6, 6), c = pick([1, 2, 3, 4, -1]), d = rnd(-6, 6);
  const fac = (p, q) => (q === 0 ? (p === 1 ? 'x' : num(p) + 'x') : '(' + poly(0, p, q) + ')');
  const roots = [{ v: -b / a, t: frac(-b, a) }, { v: -d / c, t: frac(-d, c) }].sort((x, y) => x.v - y.v);
  if (near(roots[0].v, roots[1].v)) roots.pop();
  const sols = roots.map(r => r.v), txt = roots.map(r => r.t);
  const solve = (p, q) => q === 0 ? `${poly(0, p, 0)} = 0 ⇔ x = 0` : `${poly(0, p, q)} = 0 ⇔ ${num(p)}x = ${num(-q)} ⇔ x = <b>${frac(-q, p)}</b>`;
  return {
    chap: 'calcul', title: 'Équation produit nul', type: 'input', kind: 'set', method: METHOD.prodNul,
    prompt: `<b>Résous l'équation ${fac(a, b)}${fac(c, d)} = 0.</b><br><small>Sépare les solutions avec ; (fractions acceptées)</small>`,
    answer: sols, answerText: 'S = {' + txt.join(' ; ') + '}',
    explain: steps([
      `C'est un <b>produit</b> égal à 0 : un produit est nul si et seulement si l'un de ses facteurs est nul.`,
      `1er facteur : ${solve(a, b)}.`,
      `2e facteur : ${solve(c, d)}.`,
      `Conclusion : <b>S = {${txt.join(' ; ')}}</b> (il faut les deux solutions !).`,
    ]),
  };
}

// ---------- intervalles ----------
function randomInterval() {
  const t = rnd(0, 7), a = rnd(-9, 5), b = a + rnd(2, 8);
  const L = [
    [`${num(a)} ≤ x ≤ ${num(b)}`, { a, b, lc: true, rc: true }],
    [`${num(a)} ≤ x < ${num(b)}`, { a, b, lc: true, rc: false }],
    [`${num(a)} < x ≤ ${num(b)}`, { a, b, lc: false, rc: true }],
    [`${num(a)} < x < ${num(b)}`, { a, b, lc: false, rc: false }],
    [`x ≥ ${num(a)}`, { a, b: Infinity, lc: true, rc: false }],
    [`x > ${num(a)}`, { a, b: Infinity, lc: false, rc: false }],
    [`x ≤ ${num(b)}`, { a: -Infinity, b, lc: false, rc: true }],
    [`x < ${num(b)}`, { a: -Infinity, b, lc: false, rc: false }],
  ];
  return L[t];
}
function boundSteps(iv) {
  const out = [];
  if (iv.a === -Infinity) out.push(`À gauche, pas de limite : x peut être aussi petit qu'on veut → <b>]−∞</b> (toujours ouvert).`);
  else out.push(`À gauche, ${num(iv.a)} est <b>${iv.lc ? 'inclus' : 'exclu'}</b> (${iv.lc ? '≤' : '<'}) → <b>${iv.lc ? '[' : ']'}${num(iv.a)}</b>${iv.lc ? ' (crochet tourné vers le nombre)' : ' (crochet tourné vers l\'extérieur)'}.`);
  if (iv.b === Infinity) out.push(`À droite, pas de limite : x peut être aussi grand qu'on veut → <b>+∞[</b> (toujours ouvert).`);
  else out.push(`À droite, ${num(iv.b)} est <b>${iv.rc ? 'inclus' : 'exclu'}</b> (${iv.rc ? '≤' : '<'}) → <b>${num(iv.b)}${iv.rc ? ']' : '['}</b>.`);
  return out;
}
function qIneqToInterval() {
  const [ineq, iv] = randomInterval();
  return {
    chap: 'intervalles', title: 'Inégalité → intervalle', type: 'input', kind: 'interval', method: METHOD.ineqToInt,
    prompt: `<b>Écris sous forme d'intervalle l'ensemble des réels x tels que :</b><div class="big">${ineq}</div>`,
    answer: [iv], answerText: intervalStr(iv),
    explain: steps([...boundSteps(iv), `Conclusion : ${ineq} ⇔ x ∈ <b>${intervalStr(iv)}</b>.`]),
  };
}
function qIntervalToIneq() {
  const [ineq, iv] = randomInterval();
  const swap = t => t.replace(/≤|<|≥|>/g, m => ({ '≤': '<', '<': '≤', '≥': '>', '>': '≥' })[m]);
  const rev = t => t.replace(/≤|<|≥|>/g, m => ({ '≤': '≥', '<': '>', '≥': '≤', '>': '<' })[m]);
  let list;
  if (iv.a !== -Infinity && iv.b !== Infinity) {
    const [A, o1, , o2, B] = ineq.split(' ');
    const t = o => o === '≤' ? '<' : '≤';
    list = [ineq, `${A} ${t(o1)} x ${o2} ${B}`, `${A} ${o1} x ${t(o2)} ${B}`, `${A} ${t(o1)} x ${t(o2)} ${B}`];
  } else list = [ineq, swap(ineq), rev(ineq), rev(swap(ineq))];
  const opts = shuffle([...new Set(list)].slice(0, 4));
  const why = {}; opts.forEach(o => { if (o !== ineq) why[o] = rev(o) === ineq || rev(swap(o)) === ineq ? "Tu as inversé le sens : x ∈ [a ; +∞[ veut dire x <b>plus grand</b> que a." : "Regarde bien chaque crochet : tourné vers le nombre → ≤ ; tourné vers l'extérieur → <."; });
  return {
    chap: 'intervalles', title: 'Intervalle → inégalité', type: 'choice', choices: opts, answer: ineq, why, method: METHOD.intToIneq,
    prompt: `<b>Traduis par une (ou des) inégalité(s) :</b><div class="big">x ∈ ${intervalStr(iv)}</div>`,
    answerText: ineq, explain: steps([...boundSteps(iv), `Conclusion : x ∈ ${intervalStr(iv)} ⇔ <b>${ineq}</b>.`]),
  };
}
function interOf(A, B) {
  let a, lc, b, rc;
  if (A.a > B.a) { a = A.a; lc = A.lc; } else if (B.a > A.a) { a = B.a; lc = B.lc; } else { a = A.a; lc = A.lc && B.lc; }
  if (A.b < B.b) { b = A.b; rc = A.rc; } else if (B.b < A.b) { b = B.b; rc = B.rc; } else { b = A.b; rc = A.rc && B.rc; }
  return { a, b, lc, rc };
}
function unionOf(A, B) {
  let a, lc, b, rc;
  if (A.a < B.a) { a = A.a; lc = A.lc; } else if (B.a < A.a) { a = B.a; lc = B.lc; } else { a = A.a; lc = A.lc || B.lc; }
  if (A.b > B.b) { b = A.b; rc = A.rc; } else if (B.b > A.b) { b = B.b; rc = B.rc; } else { b = A.b; rc = A.rc || B.rc; }
  return { a, b, lc, rc };
}
function qInterUnion() {
  const ns = shuffle([-8, -7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4).sort((x, y) => x - y);
  let [p, q, r, s] = ns;
  if (Math.random() < 0.35) p = -Infinity; else if (Math.random() < 0.3) s = Infinity;
  const A = { a: p, b: r, lc: Math.random() < 0.5, rc: Math.random() < 0.5 };
  const B = { a: q, b: s, lc: Math.random() < 0.5, rc: Math.random() < 0.5 };
  if (p === -Infinity) A.lc = false; if (s === Infinity) B.rc = false;
  const inter = Math.random() < 0.55, res = inter ? interOf(A, B) : unionOf(A, B), other = inter ? unionOf(A, B) : interOf(A, B);
  const from = (v, X, nm) => isFinite(v) ? `${num(v)} vient de ${nm}` : '';
  return {
    chap: 'intervalles', title: inter ? 'Intersection' : 'Union', type: 'input', kind: 'interval', method: METHOD.interUnion,
    prompt: `A = ${intervalStr(A)} et B = ${intervalStr(B)}.<br><b>Détermine A ${inter ? '∩' : '∪'} B.</b>`,
    answer: [res], answerText: `A ${inter ? '∩' : '∪'} B = ${intervalStr(res)}`,
    otherAnswer: [other], otherMsg: inter ? "Tu as donné l'<b>union</b> (tout réunir). L'intersection ∩, c'est seulement la partie <b>commune</b>." : "Tu as donné l'<b>intersection</b> (partie commune). L'union ∪, c'est <b>tout</b> réunir.",
    explain: steps([
      `On dessine A (violet) et B (orange) l'un sous l'autre sur une droite graduée (schéma ci-dessous).`,
      inter ? `<b>∩ = ET</b> : on garde la partie couverte par A <b>et</b> par B en même temps. Elle commence à ${num(res.a)} (début de B) et finit à ${num(res.b)} (fin de A).`
        : `<b>∪ = OU</b> : on garde tout ce qui est couvert par A <b>ou</b> par B. Comme ils se chevauchent, ça va de ${num(res.a)} (début de A) à ${num(res.b)} (fin de B).`,
      `Crochets : on reprend ceux de l'intervalle d'où vient chaque bout${isFinite(res.a) ? ` : ${num(res.a)} ${res.lc ? 'inclus → [' : 'exclu → ]'}` : ''}${isFinite(res.b) ? ` ; ${num(res.b)} ${res.rc ? 'inclus → ]' : 'exclu → ['}` : ''}. Côté ∞ : ouvert.`,
      `Conclusion : <b>A ${inter ? '∩' : '∪'} B = ${intervalStr(res)}</b> (en vert).`,
    ]),
    explainGraph: intervalLine(A, B, res),
  };
}
function intervalLine(A, B, R) {
  const vals = [A.a, A.b, B.a, B.b].filter(isFinite);
  const lo = Math.min(...vals) - 2, hi = Math.max(...vals) + 2, W = 320, X = x => 20 + (Math.max(lo, Math.min(hi, x)) - lo) / (hi - lo) * (W - 40);
  let s = `<svg class="graph line" viewBox="0 0 ${W} 120" xmlns="http://www.w3.org/2000/svg">`;
  const row = (iv, y, cls, lab) => {
    s += `<text class="tick" x="6" y="${y + 4}">${lab}</text>`;
    s += `<line class="${cls}" x1="${X(iv.a)}" y1="${y}" x2="${X(iv.b)}" y2="${y}"/>`;
    [['a', 'lc'], ['b', 'rc']].forEach(([e, c], i) => {
      if (!isFinite(iv[e])) return;
      const inc = iv[c], dir = (i === 0) === inc ? 1 : -1;
      s += `<path class="br ${cls}" d="M${X(iv[e]) + dir * 6} ${y - 8} L${X(iv[e])} ${y - 8} L${X(iv[e])} ${y + 8} L${X(iv[e]) + dir * 6} ${y + 8}"/>`;
    });
  };
  s += `<line class="axis" x1="10" y1="100" x2="${W - 8}" y2="100"/>`;
  [...new Set(vals)].forEach(v => s += `<line class="grid" x1="${X(v)}" y1="15" x2="${X(v)}" y2="100"/><text class="tick" x="${X(v)}" y="115" text-anchor="middle">${num(v)}</text>`);
  row(A, 25, 'ia', 'A'); row(B, 50, 'ib', 'B'); row(R, 75, 'ir', '');
  return s + '</svg>';
}
function qAbsValue() {
  const a = rnd(-6, 6), r = rnd(1, 5), strict = Math.random() < 0.4;
  const expr = a === 0 ? '|x|' : a > 0 ? `|x − ${a}|` : `|x + ${-a}|`;
  const iv = { a: a - r, b: a + r, lc: !strict, rc: !strict };
  const ivWrong = { a: -a - r, b: -a + r, lc: !strict, rc: !strict };
  return {
    chap: 'intervalles', title: 'Valeur absolue', type: 'input', kind: 'interval', method: METHOD.abs,
    prompt: `<b>Résous l'inéquation (réponds par un intervalle) :</b><div class="big">${expr} ${strict ? '<' : '≤'} ${r}</div>`,
    answer: [iv], answerText: intervalStr(iv),
    otherAnswer: a ? [ivWrong] : null, otherMsg: `Erreur de signe sur le centre : ${expr} = |x − (${num(a)})|, donc le centre est <b>${num(a)}</b>, pas ${num(-a)}.`,
    explain: steps([
      a < 0 ? `On écrit ${expr} = |x − (${num(a)})| : le centre est <b>${num(a)}</b> (signe opposé à celui qu'on voit !).` : a === 0 ? `|x| = |x − 0| : le centre est 0.` : `${expr} est de la forme |x − a| avec a = <b>${num(a)}</b>.`,
      `|x − ${par(a)}| = <b>distance</b> entre x et ${num(a)}. Elle doit être ${strict ? 'strictement inférieure à' : 'inférieure ou égale à'} ${r} : rayon <b>${r}</b>.`,
      `On part du centre et on va de ${r} à gauche et à droite : ${num(a)} − ${r} = ${num(a - r)} et ${num(a)} + ${r} = ${num(a + r)}.`,
      strict ? `Inégalité stricte (<) → les bornes sont exclues → crochets <b>ouverts</b>.` : `Inégalité large (≤) → les bornes sont incluses → crochets <b>fermés</b>.`,
      `Conclusion : <b>x ∈ ${intervalStr(iv)}</b>.`,
    ]),
  };
}
const REALS = [['π', '3,14159265'], ['√2', '1,41421356'], ['√3', '1,73205080'], ['√5', '2,23606797'], ['2/3', '0,66666666'], ['√7', '2,64575131'], ['1/7', '0,14285714']];
const SUP = ['', '¹', '²', '³'];
function qEncadrement() {
  const [name, dec] = pick(REALS), n = rnd(1, 3);
  const [ip, fp] = dec.split(',');
  const d = ip + ',' + fp.slice(0, n), lower = Number(d.replace(',', '.')), step = Math.pow(10, -n);
  const f = v => v.toFixed(n).replace('.', ',');
  const good = `${d} ≤ ${name} < ${f(lower + step)}`;
  const w1 = `${f(lower - step)} ≤ ${name} < ${d}`, w2 = `${f(lower)} ≤ ${name} < ${f(lower + 2 * step)}`;
  const w3 = n > 1 ? `${ip + ',' + fp.slice(0, n - 1)} ≤ ${name} < ${f(Number((ip + '.' + fp.slice(0, n - 1))) + step * 10)}` : `${ip} ≤ ${name} < ${Number(ip) + 1}`;
  const why = { [w1]: `${name} ≈ ${dec} est plus grand que ${d} : il n'est pas dans cet encadrement.`, [w2]: `L'écart entre les deux bornes doit être exactement 10⁻${SUP[n]} = ${num(step)}.`, [w3]: `Mauvaise précision : 10⁻${SUP[n]} demande <b>${n}</b> chiffre${n > 1 ? 's' : ''} après la virgule.` };
  return {
    chap: 'intervalles', title: 'Encadrement décimal', type: 'choice', choices: shuffle([...new Set([good, w1, w2, w3])]), answer: good, why, method: METHOD.encadr,
    prompt: `La calculatrice affiche ${name} ≈ ${dec}…<br><b>Donne un encadrement de ${name} à 10⁻${SUP[n]} près.</b>`,
    answerText: good, explain: steps([
      `10⁻${SUP[n]} = ${num(step)} → on travaille avec <b>${n} chiffre${n > 1 ? 's' : ''} après la virgule</b>.`,
      `On coupe ${dec} après ${n} chiffre${n > 1 ? 's' : ''} (sans arrondir) : d = <b>${d}</b>.`,
      `On ajoute ${num(step)} : d + 10⁻${SUP[n]} = <b>${f(lower + step)}</b>.`,
      `Conclusion : <b>${good}</b>.`,
    ]),
  };
}
function qArrondi() {
  const [name, dec] = pick(REALS), n = rnd(1, 4), names = ['', 'dixième', 'centième', 'millième', 'dix-millième'];
  const v = Number(dec.replace(',', '.')), r = Math.round(v * Math.pow(10, n)) / Math.pow(10, n);
  const fp = dec.split(',')[1], next = fp[n], trunc = Number(dec.split(',')[0] + '.' + fp.slice(0, n));
  return {
    chap: 'intervalles', title: 'Arrondi', type: 'input', kind: 'number', method: METHOD.arrondi,
    prompt: `${name} ≈ ${dec}…<br><b>Arrondis ${name} au ${names[n]}.</b>`,
    answer: r, answerText: r.toFixed(n).replace('.', ','),
    wrongs: near(trunc, r) ? [] : [{ v: trunc, msg: `Tu as seulement <b>coupé</b> le nombre (troncature). Pour arrondir, regarde le chiffre suivant : ${next} ≥ 5 → on ajoute 1.` }],
    explain: steps([
      `Au ${names[n]} = <b>${n} chiffre${n > 1 ? 's' : ''}</b> après la virgule : ${dec.split(',')[0]},${fp.slice(0, n)}|${fp.slice(n, n + 3)}…`,
      `Le chiffre juste après est <b>${next}</b>.`,
      Number(next) >= 5 ? `${next} ≥ 5 → on ajoute 1 au dernier chiffre gardé.` : `${next} < 5 → on garde le dernier chiffre tel quel.`,
      `Conclusion : ${name} ≈ <b>${r.toFixed(n).replace('.', ',')}</b>.`,
    ]),
  };
}
const NAT_WHY = {
  'ℕ': "c'est un entier positif (ou nul)", 'ℤ': "c'est un entier négatif : pas dans ℕ, mais dans ℤ",
  '𝔻': "il a un nombre fini de chiffres après la virgule, mais ce n'est pas un entier", 'ℚ': "c'est une fraction, mais son écriture décimale est infinie (pas décimal)",
  'ℝ': "il ne s'écrit pas comme une fraction (irrationnel) : il n'est que dans ℝ",
};
const NAT_VAL = { '√81': '√81 = 9', '√(π²)': '√(π²) = π', '√36 / 2': '√36 / 2 = 6 / 2 = 3', '12/3': '12/3 = 4', '15/4': '15/4 = 3,75', '7/20': '7/20 = 0,35', '√16 / (−2)': '√16 / (−2) = 4 / (−2) = −2', '−√25': '−√25 = −5', '−18/6': '−18/6 = −3', '2/3': '2/3 = 0,666…', '1/3': '1/3 = 0,333…', '−1/7': '−1/7 = −0,142857…', '10⁻³': '10⁻³ = 0,001' };
function qNature() {
  const [x, set] = pick(NATURE);
  const order = ['ℕ', 'ℤ', '𝔻', 'ℚ', 'ℝ'], after = order.slice(order.indexOf(set)).join(', ');
  return {
    chap: 'ensembles', title: 'Nature d\'un nombre', type: 'choice', choices: order, answer: set, fixedOrder: true, method: METHOD.nature,
    prompt: `<b>Quel est le plus petit ensemble qui contient :</b><div class="big">${x}</div>`,
    answerText: set,
    why: Object.fromEntries(order.filter(s => s !== set).map(s => [s, order.indexOf(s) < order.indexOf(set) ? `${x} n'est pas dans ${s} : ${NAT_WHY[set]}.` : `${x} est bien dans ${s}, mais il existe un ensemble <b>plus petit</b> qui le contient : ${set}.`])),
    explain: steps([
      NAT_VAL[x] ? `On simplifie : <b>${NAT_VAL[x]}</b>.` : `${x} est déjà sous forme simple.`,
      `${NAT_WHY[set][0].toUpperCase() + NAT_WHY[set].slice(1)}.`,
      `Donc le plus petit ensemble est <b>${set}</b> (et il est aussi dans ${after}).`,
    ]),
  };
}
function qParity() {
  const p = pick(PARITY);
  return {
    chap: 'arith', title: 'Pair ou impair ?', type: 'choice', choices: ['pair', 'impair'], answer: p.r, fixedOrder: true, method: METHOD.parity,
    prompt: `n est un entier <b>${p.n}</b>. Le nombre <b>${p.e}</b> est-il pair ou impair ?`,
    answerText: p.r, explain: steps([`n ${p.n} s'écrit <b>${p.n === 'impair' ? '2k + 1' : '2k'}</b> (k entier).`, p.x, `Conclusion : ${p.e} est <b>${p.r}</b>.`]),
    why: { [p.r === 'pair' ? 'impair' : 'pair']: `Essaie avec un exemple : n = ${p.n === 'impair' ? 3 : 4} → ${p.e.replace(/n/g, `(${p.n === 'impair' ? 3 : 4})`)}. Puis vérifie avec 2k${p.n === 'impair' ? ' + 1' : ''}.` },
  };
}
function qQCM(chap) {
  const pool = chap ? QCM.filter(q => q.c === chap) : QCM;
  const q = pick(pool);
  return {
    chap: q.c, title: 'QCM', type: 'choice', choices: shuffle(q.o), answer: q.o[q.a], prompt: `<b>${q.q}</b>`, answerText: q.o[q.a],
    method: `<p><b>Rappel du cours :</b> ${RAPPEL[q.c]}</p><p>Astuce QCM : élimine d'abord les réponses impossibles, puis vérifie la bonne avec un exemple.</p>`,
    explain: steps([q.e, `<b>Rappel :</b> ${RAPPEL[q.c]}`]), qcmId: QCM.indexOf(q),
  };
}

// ---------- nouveaux types d'exercices ----------
Object.assign(METHOD, {
  table: steps(["La 1re ligne contient les <b>x</b> (antécédents), la 2e les <b>f(x)</b> (images).", "<b>Image de a</b> : trouve a dans la ligne x et lis la case juste en dessous.", "<b>Antécédents de b</b> : trouve <b>toutes</b> les cases b dans la ligne f(x) et lis les x au-dessus.", "Si b n'apparaît pas, on ne peut pas conclure avec le tableau seul (ici, réponds ∅)."]),
  zero: steps(["f(x) = 0, c'est f(x) = k avec k = 0 : la droite y = 0 est l'<b>axe des abscisses</b>.", "Repère tous les points où 𝒞f <b>coupe ou touche</b> l'axe horizontal.", "Lis leurs abscisses : ce sont les solutions."]),
  count: steps(["Trace la droite horizontale y = k.", "Compte les points où elle coupe ou touche 𝒞f (gauche ET droite).", "Nombre de points = nombre de solutions."]),
  maxmin: steps(["Le <b>maximum</b> est l'ordonnée du point le plus <b>haut</b> de la courbe ; le <b>minimum</b>, celle du point le plus <b>bas</b>.", "C'est une valeur de f(x) : elle se lit sur l'<b>axe des ordonnées</b>.", "On dit « le maximum vaut M, il est atteint en x = … »."]),
  eqAlg: steps(["Écris f(x) = g(x) avec les expressions.", "Regroupe les x à gauche (on change le signe en changeant de côté).", "Regroupe les nombres à droite.", "Divise par le nombre devant x."]),
  dist: steps(["La distance entre a et b est <b>|a − b|</b> (ou |b − a|, c'est pareil).", "Calcule la différence, puis enlève le signe moins : une distance est toujours ≥ 0.", "Astuce : sur la droite graduée, compte les unités entre les deux nombres."]),
  sets: steps(["<b>A ∩ B</b> : les éléments qui sont dans A <b>ET</b> dans B (dans les deux).", "<b>A ∪ B</b> : tous les éléments de A <b>OU</b> de B, sans les écrire deux fois.", "Écris le résultat entre accolades, séparés par « ; »."]),
  prime: steps(["Un nombre premier a <b>exactement deux</b> diviseurs : 1 et lui-même.", "Teste la divisibilité par 2, 3, 5, 7… (critères : finit par 0/2/4/6/8 ; somme des chiffres multiple de 3 ; finit par 0/5…).", "Il suffit de tester jusqu'à ce que diviseur × diviseur dépasse le nombre.", "Un seul diviseur trouvé (autre que 1 et lui) → pas premier."]),
  multiple: steps(["a est multiple de b s'il existe un entier k tel que <b>a = k × b</b>.", "Fais la division a ÷ b.", "Résultat entier (reste 0) → oui ; sinon → non."]),
  develop: steps(["Repère l'identité remarquable : (a + b)², (a − b)² ou (a + b)(a − b).", "(a + b)² = a² + <b>2ab</b> + b² — n'oublie pas le double produit !", "(a − b)² = a² − 2ab + b².", "(a + b)(a − b) = a² − b²."]),
  eqFrac: steps(["Fais le <b>produit en croix</b> : (ax + b)/p = (cx + d)/q ⇔ q(ax + b) = p(cx + d).", "Développe les deux côtés.", "Regroupe les x d'un côté, les nombres de l'autre.", "Divise par le nombre devant x et simplifie."]),
});

function valsTable(xs, fx) {
  return `<table class="tbl vals"><tr><th>x</th>${xs.map(x => `<td>${num(x)}</td>`).join('')}</tr><tr><th>f(x)</th>${fx.map(v => `<td>${num(v)}</td>`).join('')}</tr></table>`;
}
function qTableValues() {
  const xs = [-3, -2, -1, 0, 1, 2, 3];
  let fx;
  do { fx = xs.map(() => rnd(-4, 6)); } while (new Set(fx).size > 5);
  const image = Math.random() < 0.45;
  if (image) {
    const i = rnd(0, 6), a = xs[i], v = fx[i];
    const wr = xs.map((x, j) => fx[j] === a && x !== v ? { v: x, msg: `Tu as lu à l'envers : tu as cherché ${num(a)} dans la ligne f(x). Pour l'<b>image</b> de ${num(a)}, on cherche ${num(a)} dans la ligne <b>x</b>.` } : null).filter(Boolean);
    return {
      chap: 'fonctions', title: 'Tableau de valeurs', type: 'input', kind: 'number', method: METHOD.table,
      prompt: `Voici un tableau de valeurs d'une fonction f :${valsTable(xs, fx)}<b>Quelle est l'image de ${num(a)} par f ?</b>`,
      answer: v, answerText: `f(${num(a)}) = ${num(v)}`, wrongs: wr,
      explain: steps([`On cherche l'image de ${num(a)} : on repère <b>${num(a)}</b> dans la ligne des <b>x</b>.`, `On lit la case juste en dessous : <b>${num(v)}</b>.`, `Conclusion : <b>f(${num(a)}) = ${num(v)}</b>.`]),
    };
  }
  const cnt = {}; fx.forEach(v => cnt[v] = (cnt[v] || 0) + 1);
  const multi = Object.keys(cnt).filter(k => cnt[k] > 1).map(Number);
  const b = multi.length && Math.random() < 0.75 ? pick(multi) : pick(fx);
  const sol = xs.filter((x, j) => fx[j] === b);
  return {
    chap: 'fonctions', title: 'Tableau de valeurs', type: 'input', kind: 'set', method: METHOD.table,
    prompt: `Voici un tableau de valeurs d'une fonction f :${valsTable(xs, fx)}<b>D'après le tableau, quel(s) est (sont) le(s) antécédent(s) de ${num(b)} ?</b><br><small>Sépare avec ;</small>`,
    answer: sol, answerText: listX(sol), imgOfK: xs.includes(b) ? fx[xs.indexOf(b)] : null,
    explain: steps([`On cherche les antécédents de ${num(b)} : on cherche <b>${num(b)}</b> dans la ligne des <b>f(x)</b>.`, `On le trouve ${sol.length > 1 ? sol.length + ' fois' : 'une fois'} : on lit les x au-dessus : <b>${listX(sol)}</b>.`, `Conclusion : ${sol.length > 1 ? 'les antécédents' : "l'antécédent"} de ${num(b)} ${sol.length > 1 ? 'sont' : 'est'} <b>${listX(sol)}</b>.`]),
  };
}

function qGraphZero() {
  let ys; do { ys = walk(); } while (!ys.includes(0));
  const sol = XS.filter((x, i) => ys[i] === 0), pts = sol.map(x => ({ x, y: 0 }));
  return {
    chap: 'graph', title: 'Résoudre f(x) = 0', type: 'input', kind: 'set', method: METHOD.zero,
    prompt: `Résous graphiquement l'équation <b>f(x) = 0</b> sur [−5 ; 5].<br><small>Sépare les solutions avec ;</small>`,
    graph: graphSVG({ curves: F.curves(ys) }), answer: sol, answerText: 'S = ' + numSetStr(sol),
    explain: steps([`f(x) = 0 : on cherche les points de 𝒞f d'<b>ordonnée 0</b>, c'est-à-dire sur l'<b>axe des abscisses</b>.`, `𝒞f coupe (ou touche) l'axe horizontal en <b>${plur(sol.length, 'point')}</b> (en rose).`, `Leurs abscisses : <b>${listX(sol)}</b>.`, `Conclusion : <b>S = ${numSetStr(sol)}</b>.`]),
    explainGraph: graphSVG({ curves: F.curves(ys), points: pts }),
  };
}

function qGraphCount() {
  const ys = walk(), k = chooseK(ys);
  const sol = XS.filter((x, i) => ys[i] === k), n = sol.length;
  const choices = ['0', '1', '2', '3', '4'];
  if (n > 4) choices.push(String(n));
  return {
    chap: 'graph', title: 'Nombre de solutions', type: 'choice', choices, answer: String(n), fixedOrder: true, method: METHOD.count,
    prompt: `<b>Combien de solutions l'équation f(x) = ${num(k)} a-t-elle sur [−5 ; 5] ?</b>`,
    graph: graphSVG({ curves: F.curves(ys) }), answerText: `${plur(n, 'solution')}`,
    why: Object.fromEntries(choices.filter(c => c !== String(n)).map(c => [c, Number(c) < n ? `Tu en as oublié : la droite y = ${num(k)} touche la courbe ${n} fois. Regarde tout le graphique, de −5 à 5.` : `Il y en a moins : compte seulement les points où la droite y = ${num(k)} touche vraiment la courbe.`])),
    explain: steps([`On trace la droite horizontale <b>y = ${num(k)}</b>.`, n ? `Elle touche 𝒞f en <b>${plur(n, 'point')}</b>, d'abscisses ${listX(sol)}.` : `Elle ne touche jamais 𝒞f.`, `Conclusion : f(x) = ${num(k)} a <b>${plur(n, 'solution')}</b>.`]),
    explainGraph: graphSVG({ curves: F.curves(ys), hlines: [{ y: k }], points: sol.map(x => ({ x, y: k })), vguides: sol.map(x => ({ x, y: k })) }),
  };
}

function qGraphMaxMin() {
  const ys = walk(), isMax = Math.random() < 0.5;
  const v = isMax ? Math.max(...ys) : Math.min(...ys);
  const at = XS.filter((x, i) => ys[i] === v);
  const wr = at.filter(x => x !== v).map(x => ({ v: x, msg: `${num(x)} est l'abscisse où le ${isMax ? 'maximum' : 'minimum'} est <b>atteint</b>. Le ${isMax ? 'maximum' : 'minimum'} lui-même est une valeur de f(x), lue sur l'axe <b>vertical</b>.` }));
  const opp = isMax ? Math.min(...ys) : Math.max(...ys);
  if (opp !== v) wr.push({ v: opp, msg: `Ça, c'est le <b>${isMax ? 'minimum' : 'maximum'}</b> (point le plus ${isMax ? 'bas' : 'haut'}).` });
  return {
    chap: 'fonctions', title: isMax ? 'Maximum' : 'Minimum', type: 'input', kind: 'number', method: METHOD.maxmin,
    prompt: `<b>Quel est le ${isMax ? 'maximum' : 'minimum'} de f sur [−5 ; 5] ?</b>`,
    graph: graphSVG({ curves: F.curves(ys) }), answer: v, answerText: `${isMax ? 'max' : 'min'} = ${num(v)} (atteint en x = ${listX(at)})`, wrongs: wr,
    explain: steps([`On cherche le point le plus <b>${isMax ? 'haut' : 'bas'}</b> de la courbe (en rose).`, `On lit son ordonnée sur l'axe vertical : <b>${num(v)}</b>.`, `Conclusion : le ${isMax ? 'maximum' : 'minimum'} de f est <b>${num(v)}</b>, atteint en x = ${listX(at)}.`]),
    explainGraph: graphSVG({ curves: F.curves(ys), points: at.map(x => ({ x, y: v })), guides: at.map(x => ({ x, y: v })) }),
  };
}

function qEqAlgFG() {
  let a, b, c, d;
  do { a = rnd(-4, 5); c = rnd(-4, 5); b = rnd(-8, 8); d = rnd(-8, 8); } while (a === c || a === 0 || c === 0 || b === d);
  const p = d - b, q = a - c, ans = p / q;
  return {
    chap: 'fonctions', title: 'f(x) = g(x) par le calcul', type: 'input', kind: 'number', method: METHOD.eqAlg,
    prompt: `f(x) = ${poly(0, a, b)} et g(x) = ${poly(0, c, d)}.<br><b>Résous f(x) = g(x) par le calcul.</b><br><small>Fractions acceptées, ex : 5/3</small>`,
    answer: ans, answerText: 'x = ' + frac(p, q),
    wrongs: [{ v: (b - d) / q, msg: 'Erreur de signe en passant les nombres de l\'autre côté du = : un nombre qui change de côté change de signe.' }, { v: p / (a + c), msg: `Erreur de signe sur les x : on <b>soustrait</b> ${poly(0, c, 0)} des deux côtés, donc on obtient ${num(a)} − ${par(c)} = ${num(q)}.` }].filter(w => isFinite(w.v) && !near(w.v, ans)),
    explain: steps([`On écrit : ${poly(0, a, b)} = ${poly(0, c, d)}.`, `On regroupe les x à gauche : ${num(a)}x − ${par(c)}x = ${num(q)}x.`, `On regroupe les nombres à droite : ${num(d)} − ${par(b)} = ${num(p)}.`, `Donc ${num(q)}x = ${num(p)} ⇔ x = ${num(p)}/${par(q)} = <b>${frac(p, q)}</b>.`, `Graphiquement, c'est l'abscisse du point d'intersection des deux droites 𝒞f et 𝒞g.`]),
  };
}

function qDistance() {
  const a = rnd(-9, 9); let b; do { b = rnd(-9, 9); } while (b === a);
  const d = Math.abs(a - b);
  return {
    chap: 'intervalles', title: 'Distance', type: 'input', kind: 'number', method: METHOD.dist,
    prompt: `<b>Quelle est la distance entre ${num(a)} et ${num(b)} ?</b>`,
    answer: d, answerText: `|${num(a)} − ${par(b)}| = ${num(d)}`,
    wrongs: [{ v: Math.abs(a + b), msg: `Attention aux signes : ${num(a)} − ${par(b)} = ${num(a - b)}, pas ${num(a + b)}.` }].filter(w => w.v !== d),
    explain: steps([`Distance entre a et b = <b>|a − b|</b>.`, `${num(a)} − ${par(b)} = ${num(a - b)}.`, `|${num(a - b)}| = <b>${num(d)}</b> (une distance est toujours positive).`]),
  };
}

function qSetsFinite() {
  const pool = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  const common = pool.slice(0, rnd(1, 3)), A = common.concat(pool.slice(3, 3 + rnd(1, 3))), B = common.concat(pool.slice(6, 6 + rnd(1, 3)));
  const inter = Math.random() < 0.5;
  const res = inter ? common : [...new Set(A.concat(B))];
  const fmt = arr => '{' + arr.slice().sort((x, y) => x - y).join(' ; ') + '}';
  return {
    chap: 'intervalles', title: inter ? 'Intersection d\'ensembles' : 'Union d\'ensembles', type: 'input', kind: 'set', method: METHOD.sets,
    prompt: `A = ${fmt(A)} et B = ${fmt(B)}.<br><b>Détermine A ${inter ? '∩' : '∪'} B.</b><br><small>Sépare avec ;</small>`,
    answer: res, answerText: fmt(res),
    explain: steps([inter ? `∩ = <b>ET</b> : on garde les nombres présents dans A <b>et</b> dans B.` : `∪ = <b>OU</b> : on prend tous les nombres de A et de B.`, inter ? `Nombres communs : ${common.sort((x, y) => x - y).join(', ')}.` : `On les écrit une seule fois (${common.join(', ')} ${common.length > 1 ? 'sont' : 'est'} dans les deux).`, `Conclusion : A ${inter ? '∩' : '∪'} B = <b>${fmt(res)}</b>.`]),
  };
}

const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
function qPrime() {
  const n = Math.random() < 0.45 ? pick(PRIMES.slice(3)) : pick([21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 87, 91, 93, 1, 9, 15, 25, 35, 45, 81]);
  const isP = PRIMES.includes(n);
  let dv = 0; for (let d = 2; d < n; d++) if (n % d === 0) { dv = d; break; }
  const good = isP ? 'Oui, il est premier' : 'Non, il n\'est pas premier';
  return {
    chap: 'arith', title: 'Nombre premier ?', type: 'choice', choices: ['Oui, il est premier', 'Non, il n\'est pas premier'], answer: good, fixedOrder: true, method: METHOD.prime,
    prompt: `<b>Le nombre ${n} est-il premier ?</b>`, answerText: good,
    why: { [isP ? 'Non, il n\'est pas premier' : 'Oui, il est premier']: isP ? `${n} n'est divisible ni par 2, ni par 3, ni par 5, ni par 7… Il n'a que 1 et ${n} comme diviseurs.` : n === 1 ? '1 n\'a qu\'un seul diviseur (lui-même) : il n\'est pas premier.' : `${n} = ${dv} × ${n / dv} : il a d'autres diviseurs que 1 et ${n}.` },
    explain: steps(n === 1 ? ['Un nombre premier a exactement <b>deux</b> diviseurs distincts.', '1 n\'en a qu\'un : <b>1 n\'est pas premier</b>.'] : isP
      ? [`On teste les petits diviseurs : ${n} n'est divisible ni par 2, ni par 3, ni par 5, ni par 7.`, `Comme 11 × 11 = 121 > ${n}, inutile d'aller plus loin.`, `${n} n'a que deux diviseurs, 1 et ${n} : il est <b>premier</b>.`]
      : [`On teste les petits diviseurs : ${n} est divisible par <b>${dv}</b>${dv === 3 ? ` (somme des chiffres ${String(n).split('').join(' + ')} = ${String(n).split('').reduce((s, c) => s + +c, 0)}, multiple de 3)` : dv === 5 ? ' (il finit par 5)' : ''}.`, `${n} = ${dv} × ${n / dv}.`, `Il a d'autres diviseurs que 1 et lui-même : il <b>n'est pas premier</b>.`]),
  };
}

function qMultiple() {
  const b = pick([3, 4, 6, 7, 8, 9, 11, 12, 13, 15]), k = rnd(3, 15), yes = Math.random() < 0.5;
  const a = yes ? k * b : k * b + rnd(1, b - 1);
  const good = yes ? 'Oui' : 'Non';
  return {
    chap: 'arith', title: 'Multiple ?', type: 'choice', choices: ['Oui', 'Non'], answer: good, fixedOrder: true, method: METHOD.multiple,
    prompt: `<b>${a} est-il un multiple de ${b} ?</b>`, answerText: yes ? `Oui : ${a} = ${k} × ${b}` : 'Non',
    why: { [yes ? 'Non' : 'Oui']: yes ? `${a} ÷ ${b} = ${k} tombe juste : ${a} = ${k} × ${b}.` : `${a} ÷ ${b} ne tombe pas juste : ${k} × ${b} = ${k * b} et ${k + 1} × ${b} = ${(k + 1) * b}.` },
    explain: steps([`On divise : ${a} ÷ ${b}.`, yes ? `Ça tombe juste : ${a} = <b>${k} × ${b}</b> avec ${k} entier.` : `${k} × ${b} = ${k * b} et ${k + 1} × ${b} = ${(k + 1) * b} : ${a} est entre les deux, il reste ${a - k * b}.`, `Conclusion : <b>${yes ? `oui, ${a} est un multiple de ${b}` : `non, ${a} n'est pas un multiple de ${b}`}</b>.`]),
  };
}

function qDevelop() {
  const a = rnd(2, 9), t = rnd(0, 2);
  const forms = [
    [`(x + ${a})²`, `x² + ${2 * a}x + ${a * a}`, ['(a + b)² = a² + 2ab + b²', `x² + 2 × x × ${a} + ${a}²`]],
    [`(x − ${a})²`, `x² − ${2 * a}x + ${a * a}`, ['(a − b)² = a² − 2ab + b²', `x² − 2 × x × ${a} + ${a}²`]],
    [`(x + ${a})(x − ${a})`, `x² − ${a * a}`, ['(a + b)(a − b) = a² − b²', `x² − ${a}²`]],
  ];
  const [e, good, [rule, mid]] = forms[t];
  const wrong = [`x² + ${a * a}`, `x² − ${a * a}`, `x² + ${a}x + ${a * a}`, `x² + ${2 * a}x + ${a * a}`, `x² − ${2 * a}x − ${a * a}`, `x² − ${2 * a}x + ${a * a}`].filter(w => w !== good);
  const opts = shuffle([good, ...shuffle(wrong).slice(0, 3)]);
  const why = {}; opts.forEach(o => { if (o !== good) why[o] = t < 2 && (o === `x² + ${a * a}` || o === `x² − ${a * a}`) ? `Tu as oublié le <b>double produit</b> 2ab : ${rule}.` : t === 2 ? `${rule} : il ne reste <b>aucun terme en x</b>, et c'est un <b>moins</b>.` : `Applique exactement la formule : ${rule}.`; });
  return {
    chap: 'calcul', title: 'Développer', type: 'choice', choices: opts, answer: good, why, method: METHOD.develop,
    prompt: `<b>Développe et réduis : ${e}</b>`, answerText: good,
    explain: steps([`On reconnaît : <b>${rule}</b> avec a = x et b = ${a}.`, `${e} = ${mid}`, `= <b>${good}</b>.`]),
  };
}

function qEqFrac() {
  let a, b, c, d, p, q;
  do { a = rnd(1, 5); b = rnd(-6, 6); c = rnd(1, 5); d = rnd(-6, 6); p = pick([2, 3, 4, 5]); q = pick([2, 3, 4, 5, 6]); } while (p === q || q * a === p * c);
  const X = q * a - p * c, N = p * d - q * b, ans = N / X;
  const top = (u, v) => poly(0, u, v);
  return {
    chap: 'calcul', title: 'Équation avec fractions', type: 'input', kind: 'number', method: METHOD.eqFrac,
    prompt: `<b>Résous :</b><div class="big">(${top(a, b)}) / ${p} = (${top(c, d)}) / ${q}</div><small>Fractions acceptées, ex : −23/14</small>`,
    answer: ans, answerText: 'x = ' + frac(N, X),
    explain: steps([`Produit en croix : ${q}(${top(a, b)}) = ${p}(${top(c, d)}).`, `On développe : ${top(q * a, q * b)} = ${top(p * c, p * d)}.`, `On regroupe : ${num(q * a)}x − ${par(p * c)}x = ${num(p * d)} − ${par(q * b)}, soit ${num(X)}x = ${num(N)}.`, `x = ${num(N)}/${par(X)} = <b>${frac(N, X)}</b>.`]),
  };
}

// ---------- niveau difficile ----------
Object.assign(METHOD, {
  hImageFrac: steps(["Remplace x par la fraction <b>entre parenthèses</b>.", "(p/q)² = p²/q² : on met au carré le haut ET le bas.", "Multiplie : a × p²/q² = (a × p²)/q².", "Mets tout au <b>même dénominateur</b> puis additionne.", "Simplifie la fraction à la fin."]),
  hQuadShift: steps(["Résous (x − h)² + c = k ⇔ (x − h)² = k − c.", "Si k − c = s² > 0 : x − h = s <b>ou</b> x − h = −s.", "Donc x = h + s ou x = h − s.", "Si k − c < 0 : aucune solution (un carré est ≥ 0)."]),
  hRational: steps(["Valeur interdite : le dénominateur ne doit pas être nul.", "Résous (x + a)/(x + b) = k ⇔ x + a = k(x + b) (produit en croix).", "Développe, regroupe les x d'un côté.", "Vérifie que la solution n'est pas la valeur interdite."]),
  hParam: steps(["Traduis l'information : « A(m ; v) ∈ 𝒞f » ⇔ f(m) = v.", "Remplace x par m dans l'expression : tu obtiens une équation dont l'inconnue est a.", "Résous cette équation."]),
  hAbsCoef: steps(["Factorise l'intérieur : |3x − 6| = |3(x − 2)| = 3|x − 2|.", "Divise les deux côtés par ce nombre (positif) : 3|x − 2| ≤ 9 ⇔ |x − 2| ≤ 3.", "Centre et rayon → intervalle."]),
  hIntToAbs: steps(["Le <b>centre</b> est le milieu : c = (a + b)/2.", "Le <b>rayon</b> est la moitié de la longueur : r = (b − a)/2.", "x ∈ [a ; b] ⇔ |x − c| ≤ r."]),
  hInterUnion: steps(["Dessine les intervalles sur une même droite graduée.", "∩ : partie commune — si elle n'existe pas, c'est <b>∅</b>.", "∪ : si les intervalles ne se touchent pas, la réponse reste en <b>deux morceaux</b> reliés par ∪.", "Attention aux crochets à chaque bout."]),
  hTyped: steps(["Trace la droite (ou repère l'autre courbe) et les points d'intersection.", "Repère les morceaux où l'inégalité est vraie, de gauche à droite.", "Écris chaque morceau en intervalle : crochets fermés si ≥ ou ≤, ouverts si > ou < (aux intersections) ; bords −5 et 5 fermés.", "Relie les morceaux par ∪. Un point isolé s'écrit {a}."]),
  hFactor: steps(["Mets tout d'un côté pour avoir « … = 0 ».", "<b>Factorise</b> : facteur commun (x² − 5x = x(x − 5)) ou identité a² − b² = (a − b)(a + b).", "Applique la règle du produit nul.", "Ne divise jamais par x : tu perdrais la solution x = 0 !"]),
  hTrue: steps(["Pour montrer que c'est <b>toujours vrai</b> : écris n = 2k ou 2k + 1, ou trois entiers consécutifs n, n + 1, n + 2, et calcule.", "Pour montrer que c'est <b>faux</b> : un seul <b>contre-exemple</b> suffit.", "Teste toujours avec quelques valeurs : n = 0, 1, 2, 3, 4."]),
});

function fracAdd(terms) { // [[num, den], …] → [num, den] réduit
  let n = 0, d = 1;
  for (const [a, b] of terms) { n = n * b + a * d; d = d * b; const g = gcd(n, d); n /= g; d /= g; }
  if (d < 0) { n = -n; d = -d; }
  return [n, d];
}
function qHardImageFrac() {
  const q = pick([2, 3]), p = pick([-2, -1, 1, 2].filter(v => gcd(v, q) === 1).concat(q === 2 ? [3, -3] : [4, -4]));
  const a = pick([1, 2, 3, -1, -2, 6].filter(v => v !== 0)), b = rnd(-4, 4), c = rnd(-3, 3);
  const [N, D] = fracAdd([[a * p * p, q * q], [b * p, q], [c, 1]]);
  const xs = `${p < 0 ? '−' : ''}${Math.abs(p)}/${q}`;
  return {
    chap: 'fonctions', title: 'Image d\'une fraction', type: 'input', kind: 'number', hard: true, method: METHOD.hImageFrac,
    prompt: `f(x) = ${poly(a, b, c)}<br><b>Calcule f(${xs})</b> (donne une fraction irréductible).`,
    answer: N / D, answerText: `f(${xs}) = ${frac(N, D)}`,
    explain: steps([
      `On remplace x par (${xs}) : f(${xs}) = ${a === 1 ? '' : num(a) + ' × '}(${xs})²${b ? ` ${b > 0 ? '+' : '−'} ${Math.abs(b)} × (${xs})` : ''}${c ? ` ${c > 0 ? '+' : '−'} ${Math.abs(c)}` : ''}.`,
      `(${xs})² = ${p * p}/${q * q}, donc ${num(a)} × ${p * p}/${q * q} = ${frac(a * p * p, q * q)}.`,
      b ? `${num(b)} × (${xs}) = ${frac(b * p, q)}.` : '',
      `On additionne au dénominateur ${q * q} : ${frac(a * p * p, q * q)}${b ? ' + ' + frac(b * p, q) : ''}${c ? ' + ' + num(c) : ''} = <b>${frac(N, D)}</b>.`,
    ]),
    wrongs: [{ v: (-a * p * p / (q * q)) + b * p / q + c, msg: `Attention : (${xs})² est <b>positif</b> = ${p * p}/${q * q}.` }].filter(w => !near(w.v, N / D)),
  };
}

function qHardQuadShift() {
  const h = rnd(-4, 4), c = rnd(-4, 4), r = Math.random();
  let k, sol, s = 0;
  if (r < 0.15) { k = c - rnd(1, 5); sol = []; } else { s = rnd(1, 4); k = c + s * s; sol = [h - s, h + s]; }
  const inner = h === 0 ? 'x' : `x ${h > 0 ? '−' : '+'} ${Math.abs(h)}`;
  const fx = `(${inner})²${c ? ` ${c > 0 ? '+' : '−'} ${Math.abs(c)}` : ''}`;
  return {
    chap: 'fonctions', title: 'Antécédents (difficile)', type: 'input', kind: 'set', hard: true, method: METHOD.hQuadShift,
    prompt: `f(x) = ${fx}<br><b>Détermine les antécédents de ${num(k)} par f.</b><br><small>Sépare avec ; — ∅ s'il n'y en a pas</small>`,
    answer: sol, answerText: sol.length ? numSetStr(sol) : '∅',
    explain: steps([
      `On résout ${fx} = ${num(k)} ⇔ (${inner})² = ${num(k - c)}.`,
      sol.length ? `${num(k - c)} = ${s}², donc ${inner} = ${s} <b>ou</b> ${inner} = −${s}.` : `${num(k - c)} < 0 : un carré ne peut pas être négatif → <b>aucune solution</b>.`,
      sol.length ? `x = ${num(h)} + ${s} = ${num(h + s)} ou x = ${num(h)} − ${s} = ${num(h - s)}.` : '',
      `Conclusion : ${sol.length ? `les antécédents de ${num(k)} sont <b>${num(h - s)} et ${num(h + s)}</b>` : `${num(k)} n'a <b>aucun antécédent</b>`}.`,
    ]),
  };
}

function qHardRational() {
  let a, b, k;
  do { a = rnd(-5, 5); b = rnd(-5, 5); k = pick([-3, -2, 2, 3, 4]); } while (a === b || b === 0 || (k * b - a) % (1 - k) !== 0 || (k * b - a) / (1 - k) === -b);
  const x = (k * b - a) / (1 - k);
  const nume = a === 0 ? 'x' : `x ${a > 0 ? '+' : '−'} ${Math.abs(a)}`, deno = `x ${b > 0 ? '+' : '−'} ${Math.abs(b)}`;
  return {
    chap: 'fonctions', title: 'Fonction avec fraction', type: 'input', kind: 'number', hard: true, method: METHOD.hRational,
    prompt: `f(x) = (${nume}) / (${deno}), définie pour x ≠ ${num(-b)}.<br><b>Calcule l'antécédent de ${num(k)} par f.</b>`,
    answer: x, answerText: 'x = ' + num(x),
    explain: steps([
      `Valeur interdite : ${deno} = 0 ⇔ x = ${num(-b)}.`,
      `(${nume}) / (${deno}) = ${num(k)} ⇔ ${nume} = ${num(k)}(${deno}) = ${poly(0, k, k * b)}.`,
      `On regroupe : x − ${par(k)}x = ${num(k * b)} − ${par(a)} ⇔ ${num(1 - k)}x = ${num(k * b - a)}.`,
      `x = ${num(k * b - a)} / ${par(1 - k)} = <b>${num(x)}</b>, qui est bien différent de ${num(-b)} ✓.`,
    ]),
  };
}

function qHardParam() {
  const a = pick([-4, -3, -2, 2, 3, 4, 5]), b = rnd(-6, 6), m = pick([-3, -2, -1, 1, 2, 3]), v = a * m * m + b, quad = Math.random() < 0.5;
  const val = quad ? a * m * m + b : a * m + b;
  return {
    chap: 'fonctions', title: 'Trouver le paramètre', type: 'input', kind: 'number', hard: true, method: METHOD.hParam,
    prompt: `f(x) = a${quad ? 'x²' : 'x'} ${b >= 0 ? '+' : '−'} ${Math.abs(b)}, où a est un nombre inconnu.<br>La courbe 𝒞f passe par le point A(${num(m)} ; ${num(val)}).<br><b>Trouve a.</b>`,
    answer: a, answerText: 'a = ' + num(a),
    explain: steps([
      `A ∈ 𝒞f ⇔ f(${num(m)}) = ${num(val)}.`,
      `f(${num(m)}) = a × ${par(m)}${quad ? '²' : ''} ${b >= 0 ? '+' : '−'} ${Math.abs(b)} = ${quad ? num(m * m) + 'a' : num(m) + 'a'} ${b >= 0 ? '+' : '−'} ${Math.abs(b)}.`,
      `On résout ${quad ? num(m * m) : num(m)}a ${b >= 0 ? '+' : '−'} ${Math.abs(b)} = ${num(val)} ⇔ ${quad ? num(m * m) : num(m)}a = ${num(val - b)} ⇔ a = <b>${num(a)}</b>.`,
    ]),
  };
}

function qHardAbsCoef() {
  const m = pick([2, 3, 4, 5]), c = rnd(-5, 5), r = rnd(1, 4), strict = Math.random() < 0.4;
  const inner = poly(0, m, -m * c);
  const iv = { a: c - r, b: c + r, lc: !strict, rc: !strict };
  return {
    chap: 'intervalles', title: 'Valeur absolue (difficile)', type: 'input', kind: 'interval', hard: true, method: METHOD.hAbsCoef,
    prompt: `<b>Résous (réponds par un intervalle) :</b><div class="big">|${inner}| ${strict ? '<' : '≤'} ${m * r}</div>`,
    answer: [iv], answerText: intervalStr(iv),
    otherAnswer: [{ a: m * c - m * r, b: m * c + m * r, lc: !strict, rc: !strict }], otherMsg: `Tu as pris le centre ${num(m * c)} et le rayon ${m * r} sans diviser par ${m}. Il faut d'abord factoriser : |${inner}| = ${m}|x − ${par(c)}|.`,
    explain: steps([
      `On factorise par ${m} : ${inner} = ${m}(${poly(0, 1, -c)}), donc |${inner}| = ${m} × |${poly(0, 1, -c)}|.`,
      `On divise par ${m} : |${poly(0, 1, -c)}| ${strict ? '<' : '≤'} ${m * r} ÷ ${m} = ${r}.`,
      `Centre ${num(c)}, rayon ${r} : x ∈ ${intervalStr(iv)}.`,
    ]),
  };
}

function qHardIntToAbs() {
  const a = rnd(-8, 4), L = rnd(2, 9), b = a + L, c = (a + b) / 2, r = L / 2;
  const fmtAbs = (cc, rr) => `|x ${cc > 0 ? '−' : '+'} ${num(Math.abs(cc))}| ≤ ${num(rr)}`.replace('|x + 0|', '|x|').replace('|x − 0|', '|x|');
  const good = fmtAbs(c, r);
  const opts = [...new Set([good, fmtAbs(-c, r), fmtAbs(c, L), fmtAbs(a, L)])];
  const why = {}; opts.forEach(o => { if (o !== good) why[o] = o === fmtAbs(-c, r) ? `Signe du centre inversé : le centre est ${num(c)}, donc on écrit |x − (${num(c)})|.` : `Le rayon est la <b>moitié</b> de la longueur : (${num(b)} − ${par(a)})/2 = ${num(r)}, et le centre est le milieu ${num(c)}.`; });
  return {
    chap: 'intervalles', title: 'Intervalle → valeur absolue', type: 'choice', choices: shuffle(opts), answer: good, why, hard: true, method: METHOD.hIntToAbs,
    prompt: `<b>x ∈ [${num(a)} ; ${num(b)}] équivaut à :</b>`, answerText: good,
    explain: steps([`Centre = milieu = (${num(a)} + ${par(b)})/2 = <b>${num(c)}</b>.`, `Rayon = (${num(b)} − ${par(a)})/2 = <b>${num(r)}</b>.`, `Donc x ∈ [${num(a)} ; ${num(b)}] ⇔ <b>${good}</b>.`]),
  };
}

function ivUnionList(A, B) { // union générale (peut rester en 2 morceaux)
  const [P, Q] = A.a < B.a || (A.a === B.a && A.lc) ? [A, B] : [B, A];
  const touch = Q.a < P.b || (Q.a === P.b && (P.rc || Q.lc));
  return touch ? [unionOf(P, Q)] : [P, Q];
}
function ivInterList(A, B) {
  const r = interOf(A, B);
  if (r.a > r.b || (r.a === r.b && !(r.lc && r.rc))) return [];
  return [r];
}
function qHardInterUnion() {
  const rndIv = () => { const a = rnd(-9, 5), b = a + rnd(1, 6); const iv = { a, b, lc: Math.random() < 0.5, rc: Math.random() < 0.5 }; if (Math.random() < 0.2) { iv.a = -Infinity; iv.lc = false; } else if (Math.random() < 0.2) { iv.b = Infinity; iv.rc = false; } return iv; };
  let A, B, inter, res;
  for (;;) {
    A = rndIv(); B = rndIv(); inter = Math.random() < 0.5;
    res = inter ? ivInterList(A, B) : ivUnionList(A, B);
    const special = inter ? res.length === 0 || (res[0] && res[0].a === res[0].b) || (res[0] && sameIntervals([res[0]], [A]) || res[0] && sameIntervals([res[0]], [B])) : res.length === 2 || sameIntervals(res, [A]) || sameIntervals(res, [B]);
    if (special || Math.random() < 0.25) break;
  }
  return {
    chap: 'intervalles', title: inter ? 'Intersection (difficile)' : 'Union (difficile)', type: 'input', kind: 'interval', hard: true, method: METHOD.hInterUnion,
    prompt: `A = ${intervalStr(A)} et B = ${intervalStr(B)}.<br><b>Détermine A ${inter ? '∩' : '∪'} B.</b><br><small>∅ si c'est vide ; utilise ∪ si le résultat est en deux morceaux</small>`,
    answer: res, answerText: `A ${inter ? '∩' : '∪'} B = ${setStr(res)}`,
    explain: steps([
      `On place A (violet) et B (orange) sur une droite graduée.`,
      inter ? (res.length ? `La partie commune va de ${num(res[0].a)} à ${num(res[0].b)}.` : `A et B n'ont <b>aucune partie commune</b>.`) : (res.length === 2 ? `A et B <b>ne se touchent pas</b> : on ne peut pas les fusionner, l'union reste en deux morceaux.` : `A et B se touchent ou se chevauchent : on les fusionne en un seul intervalle.`),
      `Attention aux crochets : un nombre est dans ${inter ? 'A ∩ B s\'il est dans les deux' : 'A ∪ B s\'il est dans au moins l\'un des deux'}.`,
      `Conclusion : <b>A ${inter ? '∩' : '∪'} B = ${setStr(res)}</b>.`,
    ]),
    explainGraph: intervalLine(A, B, res[0] || { a: 0, b: 0, lc: false, rc: false }),
  };
}

function qHardGraphTyped() {
  const withG = Math.random() < 0.5, op = pick(['≥', '>', '≤', '<']);
  let ys, g, v, k;
  if (withG) { const P = pairWalks(); ys = P.f; g = P.g; v = P.d; } else { ys = walk(); k = chooseK(ys, false); v = ys.map(y => y - k); }
  const sol = solveSet(v, op), good = setStr(sol);
  const rhs = withG ? 'g(x)' : num(k);
  const inter = XS.filter((x, i) => v[i] === 0);
  return {
    chap: 'graph', title: 'Inéquation à écrire (difficile)', type: 'input', kind: 'interval', hard: true, method: METHOD.hTyped,
    prompt: `Résous graphiquement <b>f(x) ${op} ${rhs}</b> sur [−5 ; 5]. <b>Écris toi-même</b> l'ensemble des solutions.<br><small>Ex : [−5 ; −2[ ∪ ]1 ; 3]</small>`,
    graph: graphSVG({ curves: withG ? FG(ys, g) : F.curves(ys) }), answer: sol, answerText: 'S = ' + good,
    otherAnswer: solveSet(v, FLIP_STRICT[op]), otherMsg: `Les morceaux sont bons, mais ${bracketWhy(op)}`,
    explain: steps([
      withG ? `Les courbes se croisent en x = ${listX(inter)}.` : `On trace y = ${num(k)} : elle coupe 𝒞f en x = ${listX(inter)}.`,
      `f(x) ${op} ${rhs} ⇔ 𝒞f est <b>${opWord[op]}</b> ${withG ? '𝒞g' : 'la droite'}. Morceaux en vert sur l'axe.`,
      bracketWhy(op),
      `Conclusion : <b>S = ${good}</b>.`,
    ]),
    explainGraph: graphSVG({ curves: withG ? FG(ys, g) : F.curves(ys), hlines: withG ? [] : [{ y: k }], solution: sol }),
  };
}

function qHardFactor() {
  const t = rnd(0, 2);
  let prompt, sol, stepsArr;
  if (t === 0) { const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]); prompt = `x² = ${num(a)}x`; sol = [0, a]; stepsArr = [`On met tout à gauche : x² − ${par(a)}x = 0.`, `Facteur commun x : x(x − ${par(a)}) = 0.`, `Produit nul : x = 0 ou x = ${num(a)}.`, `Si on divisait par x, on perdrait la solution 0 !`]; }
  else if (t === 1) { const a = rnd(2, 9); prompt = `x² − ${a * a} = 0`; sol = [-a, a]; stepsArr = [`On reconnaît a² − b² avec b = ${a} : x² − ${a}² = (x − ${a})(x + ${a}).`, `Produit nul : x − ${a} = 0 ou x + ${a} = 0.`, `x = ${a} ou x = −${a}.`]; }
  else { const p = rnd(-4, 4), b = rnd(1, 5); prompt = `(x ${p >= 0 ? '+' : '−'} ${Math.abs(p)})² − ${b * b} = 0`; sol = [-p - b, -p + b]; stepsArr = [`a² − b² = (a − b)(a + b) avec a = x ${p >= 0 ? '+' : '−'} ${Math.abs(p)} et b = ${b}.`, `(x ${p >= 0 ? '+' : '−'} ${Math.abs(p)} − ${b})(x ${p >= 0 ? '+' : '−'} ${Math.abs(p)} + ${b}) = 0, soit (${poly(0, 1, p - b)})(${poly(0, 1, p + b)}) = 0.`, `Produit nul : x = ${num(b - p)} ou x = ${num(-p - b)}.`]; }
  sol = [...new Set(sol)].sort((x, y) => x - y);
  return {
    chap: 'calcul', title: 'Factoriser pour résoudre', type: 'input', kind: 'set', hard: true, method: METHOD.hFactor,
    prompt: `<b>Résous :</b><div class="big">${prompt}</div><small>Sépare les solutions avec ;</small>`,
    answer: sol, answerText: 'S = ' + numSetStr(sol),
    explain: steps([...stepsArr, `Conclusion : <b>S = ${numSetStr(sol)}</b>.`]),
  };
}

const TRUE_FALSE = [
  ['La somme de trois entiers consécutifs est toujours un multiple de 3.', true, 'n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1) : multiple de 3.'],
  ['Le produit de deux entiers consécutifs est toujours pair.', true, "Parmi n et n + 1, l'un est pair : le produit est pair."],
  ['n² + n + 1 est toujours impair.', true, 'n² + n = n(n + 1) est pair, donc n² + n + 1 est impair.'],
  ["Le carré d'un nombre pair est toujours un multiple de 4.", true, '(2k)² = 4k² : multiple de 4.'],
  ['La somme de deux nombres impairs est impaire.', false, 'Contre-exemple : 1 + 3 = 4 est pair. En fait (2a + 1) + (2b + 1) = 2(a + b + 1) est toujours pair.'],
  ['2n + 1 est un nombre premier pour tout entier n.', false, 'Contre-exemple : n = 4 donne 9 = 3 × 3, pas premier.'],
  ['Tout nombre premier est impair.', false, 'Contre-exemple : 2 est premier et pair.'],
  ['n² − n est toujours pair.', true, 'n² − n = n(n − 1) : produit de deux consécutifs → pair.'],
  ['La somme de deux multiples de 5 est un multiple de 5.', true, '5a + 5b = 5(a + b).'],
  ["Si n est impair, n² − 1 est un multiple de 8.", true, 'n = 2k + 1 : n² − 1 = 4k² + 4k = 4k(k + 1), et k(k + 1) est pair → multiple de 8.'],
  ['Le produit de deux nombres décimaux est toujours décimal.', true, 'a/10ⁿ × b/10ᵐ = ab/10ⁿ⁺ᵐ : encore de la forme entier/10ᵖ.'],
  ['Le quotient de deux décimaux est toujours décimal.', false, 'Contre-exemple : 1 ÷ 3 = 1/3 n\'est pas décimal.'],
  ['√2 × √2 est un nombre irrationnel.', false, '√2 × √2 = 2, qui est entier.'],
  ['La somme de deux irrationnels est toujours irrationnelle.', false, 'Contre-exemple : √2 + (−√2) = 0, rationnel.'],
  ['Un nombre qui a exactement 3 diviseurs est le carré d\'un nombre premier.', true, 'Ex : 4 (1, 2, 4), 9 (1, 3, 9), 25 : p² a pour diviseurs 1, p, p².'],
  ['Si f(2) = f(5), alors f n\'est pas strictement croissante sur [2 ; 5].', true, 'Strictement croissante ⇒ f(2) < f(5). Ici ils sont égaux.'],
  ['Une fonction peut avoir deux images différentes pour un même x.', false, "Par définition, chaque x a une image UNIQUE."],
  ['Si 𝒞f et 𝒞g se coupent en 3 points, f(x) = g(x) a 3 solutions.', true, 'Chaque point d\'intersection donne une solution (son abscisse).'],
];
function qHardTrueFalse() {
  const [st, t, ex] = pick(TRUE_FALSE);
  const good = t ? 'Vrai' : 'Faux';
  return {
    chap: /premier|pair|impair|multiple|diviseur|consécutif/i.test(st) ? 'arith' : /f\(|𝒞f|fonction/.test(st) ? 'fonctions' : 'ensembles',
    title: 'Vrai ou faux ? (difficile)', type: 'choice', choices: ['Vrai', 'Faux'], answer: good, fixedOrder: true, hard: true, method: METHOD.hTrue,
    prompt: `<b>Vrai ou faux ?</b><div class="big" style="font-size:19px">${st}</div>`, answerText: good,
    why: { [t ? 'Faux' : 'Vrai']: t ? 'Essaie avec plusieurs valeurs : ça marche à chaque fois. ' + ex : 'Un seul contre-exemple suffit pour montrer que c\'est faux. ' + ex },
    explain: steps([t ? '<b>Vrai</b> : on le démontre dans le cas général.' : '<b>Faux</b> : un contre-exemple suffit.', ex]),
  };
}

// ---------- diagnostic des erreurs ----------
function diagnose(q, raw) {
  if (q.type === 'choice') return (q.why && q.why[raw]) || '';
  if (q.kind === 'number') {
    const v = parseNum(raw);
    if (isNaN(v)) return "Je n'ai pas compris ton écriture : écris un nombre comme −3, 2,5 ou 7/2.";
    const w = (q.wrongs || []).find(w => near(w.v, v));
    if (w) return w.msg;
    if (near(v, -q.answer)) return 'Tu as le bon nombre mais <b>le mauvais signe</b> : vérifie tes moins.';
    return '';
  }
  if (q.kind === 'set') {
    const v = parseNumSet(raw), ans = q.answer.slice().sort((a, b) => a - b);
    if (!v) return "Je n'ai pas compris : écris les solutions séparées par « ; » (ex : −2 ; 3), ou ∅ s'il n'y en a pas.";
    if (q.yValues && v.length && v.length === q.yValues.length && v.every((x, i) => near(x, q.yValues[i]))) return 'Tu as donné les <b>ordonnées (y)</b> des points. Les solutions sont les <b>abscisses (x)</b> : lis sur l\'axe horizontal !';
    if (q.imgOfK !== undefined && q.imgOfK !== null && v.length === 1 && near(v[0], q.imgOfK) && !ans.some(a => near(a, v[0]))) return 'Tu as calculé une <b>image</b> (en partant de l\'axe horizontal). Pour un antécédent, on part de l\'axe <b>vertical</b> (des y).';
    if (!ans.length) return 'Ici la droite ne touche jamais la courbe : il n\'y a <b>aucune solution</b>, on écrit S = ∅.';
    if (!v.length) return 'Il y a bien des solutions : regarde où la droite (ou l\'autre courbe) touche la courbe.';
    const missing = ans.filter(a => !v.some(x => near(x, a))), extra = v.filter(x => !ans.some(a => near(a, x)));
    if (missing.length && !extra.length) return `Il te manque ${plur(missing.length, 'solution')} : il y a ${ans.length} points d'intersection. Regarde bien à gauche ET à droite.`;
    if (extra.length && !missing.length) return `Tu as ${plur(extra.length, 'solution')} en trop (${listX(extra)}) : vérifie que chaque x correspond vraiment à un point d'intersection.`;
    return '';
  }
  if (q.kind === 'interval') {
    const p = parseIntervals(raw);
    if (!p) return "Je n'ai pas compris ton écriture : utilise les touches, par ex. [−2 ; 5[ ou ]−∞ ; 3].";
    if (p.some(iv => iv.a > iv.b)) return 'Dans un intervalle, le <b>plus petit</b> nombre se met à gauche.';
    if (q.otherAnswer && sameIntervals(p, q.otherAnswer)) return q.otherMsg;
    const ends = l => l.map(iv => [iv.a, iv.b]);
    const same = p.length === q.answer.length && ends(p).every((e, i) => near(e[0], q.answer[i].a) && near(e[1], q.answer[i].b));
    if (same) return 'Les nombres sont bons, mais <b>les crochets sont faux</b>. Inclus (≤, ≥) → crochet tourné vers le nombre ; exclu (<, >) ou ∞ → crochet tourné vers l\'extérieur.';
    return '';
  }
  return '';
}


// ---------- équations : 1er degré, valeur interdite, quotient ----------
Object.assign(METHOD, {
  eqLin: steps(["Regroupe les termes en x d'un côté (on change le signe en changeant de côté).", "Regroupe les nombres de l'autre côté.", "Divise par le nombre devant x (non nul).", "Vérifie en remplaçant x dans les deux membres."]),
  valInt: steps(["Une valeur interdite annule le <b>dénominateur</b>.", "Écris dénominateur = 0 et résous.", "La solution trouvée est la valeur interdite."]),
  eqQuot: steps(["① Valeur interdite : résous dénominateur = 0.", "② Résous numérateur = 0.", "③ Garde la solution seulement si elle n'est <b>pas</b> la valeur interdite ; sinon S = ∅."]),
});
function qEqLin() {
  let a, b, c, d; do { a = rnd(-6, 8); c = rnd(-6, 8); b = rnd(-9, 9); d = rnd(-9, 9); } while (a === c || a === 0);
  const X = a - c, N = d - b;
  return {
    chap: 'calcul', title: 'Équation du 1er degré', type: 'input', kind: 'number', method: METHOD.eqLin,
    prompt: `<b>Résous :</b><div class="big">${poly(0, a, b)} = ${poly(0, c, d)}</div><small>Fractions acceptées</small>`,
    answer: N / X, answerText: 'x = ' + frac(N, X),
    explain: steps([`On regroupe les x à gauche et les nombres à droite : ${num(a)}x − ${par(c)}x = ${num(d)} − ${par(b)}.`, `${num(X)}x = ${num(N)}.`, `x = ${num(N)}/${par(X)} = <b>${frac(N, X)}</b>.`]),
    wrongs: [{ v: (d + b) / X, msg: 'Quand un nombre change de côté, il change de signe : −' + par(b) + ' et non +' + par(b) + '.' }].filter(w => !near(w.v, N / X)),
  };
}
function qValInterdite() {
  const c = pick([1, 1, 2, 3, -1, 4]), d = rnd(-9, 9) || 5, a = rnd(1, 5), b = rnd(-6, 6);
  const v = -d / c;
  return {
    chap: 'calcul', title: 'Valeur interdite', type: 'input', kind: 'number', method: METHOD.valInt,
    prompt: `<b>Quelle est la valeur interdite de l'expression</b><div class="big">(${poly(0, a, b)}) / (${poly(0, c, d)})</div><small>Fractions acceptées</small>`,
    answer: v, answerText: frac(-d, c),
    explain: steps([`On cherche quand le <b>dénominateur</b> s'annule : ${poly(0, c, d)} = 0.`, `${num(c)}x = ${num(-d)} ⇔ x = <b>${frac(-d, c)}</b>.`, `Pour x = ${frac(-d, c)} on diviserait par 0 : c'est la valeur interdite (le numérateur ne compte pas).`]),
    wrongs: [{ v: -b / a, msg: "Ça, c'est la valeur qui annule le <b>numérateur</b>. La valeur interdite annule le <b>dénominateur</b>." }].filter(w => !near(w.v, v)),
  };
}
function qEqQuotient() {
  const c = pick([1, 1, 2, -1]), d = rnd(-7, 7) || 3, vi = -d / c;
  let a = pick([1, 2, 3, -2, 4]), b;
  const trap = Math.random() < 0.3;
  if (trap && Number.isInteger(vi)) b = -a * vi; else { do { b = rnd(-8, 8); } while (near(-b / a, vi)); }
  const z = -b / a, bad = near(z, vi);
  return {
    chap: 'calcul', title: 'Équation quotient', type: 'input', kind: 'set', method: METHOD.eqQuot,
    prompt: `<b>Résous :</b><div class="big">(${poly(0, a, b)}) / (${poly(0, c, d)}) = 0</div><small>Sépare les solutions avec ; — écris ∅ s'il n'y en a pas</small>`,
    answer: bad ? [] : [z], answerText: bad ? 'S = ∅' : `S = {${frac(-b, a)}}`,
    explain: steps([`① Valeur interdite : ${poly(0, c, d)} = 0 ⇔ x = ${frac(-d, c)}.`, `② Numérateur nul : ${poly(0, a, b)} = 0 ⇔ x = ${frac(-b, a)}.`, bad ? `③ ${frac(-b, a)} est justement la valeur interdite : on l'enlève. <b>S = ∅</b>.` : `③ ${frac(-b, a)} ≠ ${frac(-d, c)} : on la garde. <b>S = {${frac(-b, a)}}</b>.`]),
  };
}

// ---------- modes ----------
const MODES = {
  evalall: { name: 'Éval blanche · tout le programme', desc: 'Tous les chapitres : QCM, nombres, intervalles, fonctions, calcul, vecteurs', icon: 'clipboard', n: 20, color: '#E84393',
    plan: () => [qQCM, qQCM, () => qQCM('vecteurs'), () => qQCM('vecteurs'), () => qQCM('methode'),
      qNature, qParity, () => pick([qPrime, qMultiple])(),
      () => pick([qIneqToInterval, qIntervalToIneq])(), qAbsValue, qInterUnion,
      qGraphImage, () => qGraphAntecedents(true), qGraphEqG, qGraphIneqK,
      qCalcImage, qCalcAntecedentAffine,
      qDevelop, qProductNul, qEqQuotient] },
  eval: { name: 'Éval blanche fonctions', desc: 'QCM + intervalles + exos fonctions', icon: 'clipboard', n: 20, color: '#E84393',
    plan: () => [qQCM, qQCM, qQCM, () => qQCM('fonctions'), () => qQCM('graph'), qNature,
      () => pick([qIneqToInterval, qIntervalToIneq])(), qInterUnion, qAbsValue,
      () => pick([() => qGraphAntecedents(true), qGraphZero])(), qGraphIneqK, () => pick([qGraphImage, qGraphCount])(),
      qGraphEqG, qGraphIneqG, () => pick([qGraphEqG, qEqAlgFG])(),
      qCalcImage, qCalcAntecedentAffine, () => pick([qCalcAntecedentSquare, qTableValues])(),
      qPointOnCurve, () => pick([() => qGraphAntecedents(false), qGraphMaxMin])()] },
  eval2: { name: 'Éval blanche n°2', desc: 'Variante : plus de calculs et de tableaux', icon: 'clipboard', n: 20, color: '#D63031',
    plan: () => [() => qQCM('fonctions'), () => qQCM('graph'), () => qQCM('intervalles'), () => qQCM('ensembles'), () => qQCM('arith'), qParity,
      qAbsValue, qIneqToInterval, qSetsFinite,
      qGraphZero, qGraphCount, () => qGraphAntecedents(true),
      qGraphEqG, qGraphIneqG, qEqAlgFG,
      qTableValues, qCalcImage, qCalcAntecedentAffine,
      qGraphMaxMin, qPointOnCurve] },
  fonctions: { name: 'Test fonctions (20 q)', desc: 'Que des fonctions : le cœur de l\'éval', icon: 'fn', n: 20, color: '#6C5CE7', priority: true,
    pool: [qGraphImage, () => qGraphAntecedents(false), () => qGraphAntecedents(true), qGraphZero, qGraphCount, qGraphIneqK, qGraphEqG, qGraphIneqG, qGraphMaxMin, qTableValues, qCalcImage, qCalcAntecedentAffine, qCalcAntecedentSquare, qPointOnCurve, qEqAlgFG, () => qQCM('fonctions'), () => qQCM('graph')] },
  graph: { name: 'Résolution graphique', desc: 'f(x) = k, f(x) = 0, f(x) = g(x), inéquations', icon: 'line', n: 10, color: '#6C5CE7', priority: true,
    pool: [() => qGraphAntecedents(true), qGraphZero, qGraphCount, qGraphIneqK, qGraphEqG, qGraphIneqG, qGraphEqG] },
  image: { name: 'Image & antécédent', desc: 'Calculs, graphiques et tableaux de valeurs', icon: 'target', n: 10, color: '#A29BFE', priority: true,
    pool: [qGraphImage, () => qGraphAntecedents(false), qTableValues, qCalcImage, qCalcAntecedentAffine, qCalcAntecedentSquare, qPointOnCurve, qGraphMaxMin] },
  intervalles: { name: 'Intervalles & valeur absolue', desc: 'Inégalités, ∩, ∪, |x − a| ≤ r, distances, arrondis', icon: 'ruler', n: 10, color: '#00B894',
    pool: [qIneqToInterval, qIntervalToIneq, qInterUnion, qAbsValue, qDistance, qSetsFinite, qEncadrement, qArrondi] },
  nombres: { name: 'Nombres & arithmétique', desc: 'ℕ ℤ 𝔻 ℚ ℝ, pair/impair, premiers, multiples', icon: 'hash', n: 12, color: '#FDA43A',
    pool: [qNature, qParity, qPrime, qMultiple, () => qQCM('ensembles'), () => qQCM('arith')] },
  calcul: { name: 'Calcul & équations', desc: 'Développer, 1er degré, produit nul, quotient, valeurs interdites', icon: 'calc', n: 12, color: '#636E72',
    pool: [qDevelop, qProductNul, qEqFrac, qEqAlgFG, qEqLin, qValInterdite, qEqQuotient, qEqQuotient, qHardFactor, () => qQCM('calcul')] },
  qcm: { name: 'QCM tout le programme', desc: `${QCM.length} questions sur tout depuis septembre`, icon: 'check', n: 20, color: '#0984E3',
    pool: [qQCM, qQCM, qQCM, qQCM, qNature, qParity] },
  marathon: { name: 'Marathon (40 q)', desc: 'Tout mélangé, pour finir en beauté', icon: 'flag', n: 40, color: '#2D3436',
    pool: [qQCM, qQCM, qGraphImage, () => qGraphAntecedents(true), qGraphZero, qGraphCount, qGraphEqG, qGraphIneqK, qGraphIneqG, qGraphMaxMin, qTableValues, qCalcImage, qCalcAntecedentAffine, qCalcAntecedentSquare, qPointOnCurve, qEqAlgFG, qIneqToInterval, qIntervalToIneq, qAbsValue, qInterUnion, qDistance, qSetsFinite, qEncadrement, qArrondi, qParity, qNature, qPrime, qMultiple, qDevelop, qProductNul, qEqFrac, qEqLin, qValInterdite, qEqQuotient, qHardImageFrac, qHardGraphTyped, qHardTrueFalse, qHardFactor, qHardInterUnion] },
  hard: { name: 'Niveau difficile', desc: 'Fractions, paramètres, factorisation, vrai/faux, inéquations à écrire', icon: 'peak', n: 15, color: '#2D3436',
    pool: [qHardImageFrac, qHardQuadShift, qHardRational, qHardParam, qHardAbsCoef, qHardIntToAbs, qHardInterUnion, qHardGraphTyped, qHardGraphTyped, qHardFactor, qHardTrueFalse, qHardTrueFalse, qEqFrac, qEqAlgFG] },
  evalhard: { name: 'Éval blanche difficile', desc: "Même organisation que l'éval, en plus dur", icon: 'award', n: 20, color: '#8E44AD',
    plan: () => [qHardTrueFalse, qHardTrueFalse, () => qQCM('fonctions'), () => qQCM('graph'), () => qQCM('intervalles'), qNature,
      qHardAbsCoef, qHardIntToAbs, qHardInterUnion,
      qHardGraphTyped, qHardGraphTyped, qGraphCount,
      qGraphEqG, qHardGraphTyped, qEqAlgFG,
      qHardImageFrac, qHardQuadShift, qHardRational,
      qHardParam, qHardFactor] },
  express: { name: 'Révision express', desc: '10 questions au hasard', icon: 'timer', n: 10, color: '#FDA43A',
    pool: [qQCM, qGraphImage, () => qGraphAntecedents(true), qGraphEqG, qGraphIneqK, qTableValues, qCalcImage, qCalcAntecedentAffine, qIneqToInterval, qAbsValue, qInterUnion, qParity, qNature] },
};
function chapterPool(chap) {
  const m = {
    fonctions: MODES.image.pool.concat([() => qQCM('fonctions'), () => qQCM('fonctions')]),
    graph: MODES.graph.pool.concat([() => qQCM('graph'), () => qQCM('graph')]),
    intervalles: MODES.intervalles.pool.concat([() => qQCM('intervalles')]),
    ensembles: [qNature, qNature, () => qQCM('ensembles'), () => qQCM('ensembles')],
    arith: [qParity, qPrime, qMultiple, () => qQCM('arith')],
    calcul: MODES.calcul.pool,
    methode: [() => qQCM('methode')],
    vecteurs: [() => qQCM('vecteurs')],
  };
  return m[chap];
}
function buildSession(modeId, chap) {
  if (chap) { const pool = chapterPool(chap); return Array.from({ length: 12 }, () => pick(pool)()); }
  const m = MODES[modeId];
  const seenQcm = new Set();
  const make = g => { for (let t = 0; t < 8; t++) { const q = g(); if (q.qcmId === undefined || !seenQcm.has(q.qcmId)) { if (q.qcmId !== undefined) seenQcm.add(q.qcmId); return q; } } return g(); };
  if (m.plan) return m.plan().map(make);
  return Array.from({ length: m.n }, () => make(pick(m.pool)));
}
