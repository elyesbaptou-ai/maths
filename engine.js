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
  return s.replace(/−|–/g, '-').replace(/\s+/g, '').replace(/S=/i, '').replace(/x=/gi, '').replace(/ou/gi, ';');
}
function parseNum(s) {
  s = clean(s).replace(',', '.');
  if (!s) return NaN;
  if (/^[-+]?\d+(\.\d+)?\/[-+]?\d+(\.\d+)?$/.test(s)) { const [p, q] = s.split('/').map(Number); return q ? p / q : NaN; }
  if (/^[-+]?(\d+(\.\d*)?|\.\d+)$/.test(s)) return Number(s);
  return NaN;
}
function parseNumSet(s) {
  const c = clean(s);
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
function checkAnswer(q, raw) {
  if (q.kind === 'number') return near(parseNum(raw), q.answer);
  if (q.kind === 'set') { const v = parseNumSet(raw); return !!v && v.length === q.answer.length && v.every((x, i) => near(x, q.answer.slice().sort((a, b) => a - b)[i])); }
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
// Chaque question : { chap, title, prompt (html), graph?, type:'choice'|'input', kind, choices?, answer, answerText, explain, explainGraph? }
const F = { curves: ys => [{ ys, label: '𝒞f' }] };

function qGraphImage() {
  const ys = walk(), i = rnd(0, 10), a = XS[i];
  return {
    chap: 'fonctions', title: 'Lecture graphique', type: 'input', kind: 'number',
    prompt: `Voici la courbe 𝒞f d'une fonction f définie sur [−5 ; 5].<br><b>Lis l'image de ${num(a)} par f.</b>`,
    graph: graphSVG({ curves: F.curves(ys) }), answer: ys[i], answerText: `f(${num(a)}) = ${num(ys[i])}`,
    explain: `On part de <b>${num(a)} sur l'axe des abscisses</b>, on va jusqu'à la courbe, puis on lit sur l'<b>axe des ordonnées</b> : f(${num(a)}) = <b>${num(ys[i])}</b>.`,
    explainGraph: graphSVG({ curves: F.curves(ys), guides: [{ x: a, y: ys[i] }], points: [{ x: a, y: ys[i] }] }),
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
  return {
    chap: asEquation ? 'graph' : 'fonctions', title: asEquation ? 'Résoudre f(x) = k' : 'Antécédents', type: 'input', kind: 'set',
    prompt: asEquation
      ? `Résous graphiquement l'équation <b>f(x) = ${num(k)}</b> sur [−5 ; 5].`
      : `Détermine graphiquement <b>le(s) antécédent(s) de ${num(k)}</b> par f.`,
    graph: graphSVG({ curves: F.curves(ys) }), answer: sol, answerText: asEquation ? 'S = ' + numSetStr(sol) : (sol.length ? numSetStr(sol).replace(/[{}]/g, '') : 'aucun antécédent (∅)'),
    explain: `On trace la droite <b>horizontale y = ${num(k)}</b>. ${sol.length ? `Elle coupe 𝒞f en ${sol.length} point${sol.length > 1 ? 's' : ''} d'abscisse${sol.length > 1 ? 's' : ''} ${sol.map(num).join(' ; ')}. Donc <b>S = ${numSetStr(sol)}</b>.` : `Elle ne coupe pas 𝒞f : <b>S = ∅</b>.`} N'oublie pas de regarder à gauche ET à droite !`,
    explainGraph: graphSVG({ curves: F.curves(ys), hlines: [{ y: k }], points: pts, vguides: pts }),
  };
}

const FLIP_STRICT = { '≥': '>', '>': '≥', '≤': '<', '<': '≤' };
const OPPOSITE = { '≥': '<', '>': '≤', '≤': '>', '<': '≥' };
const REVERSE = { '≥': '≤', '>': '<', '≤': '≥', '<': '>' };
function ineqChoices(v, op) {
  const good = setStr(solveSet(v, op));
  const cands = [setStr(solveSet(v, FLIP_STRICT[op])), setStr(solveSet(v, OPPOSITE[op])), setStr(solveSet(v, REVERSE[op]))];
  // variante : crochets tous inversés
  cands.push(good.replace(/\[|\]/g, ch => ch === '[' ? ']' : '[').replace(/\[−∞/g, ']−∞').replace(/\+∞\]/g, '+∞['));
  const opts = [good];
  for (const c of cands) if (!opts.includes(c) && opts.length < 4) opts.push(c);
  return { good, opts: shuffle(opts) };
}
const opWord = { '≥': 'au-dessus ou sur', '>': 'strictement au-dessus de', '≤': 'en dessous ou sur', '<': 'strictement en dessous de' };

function qGraphIneqK() {
  const ys = walk(), k = chooseK(ys, false), op = pick(['≥', '>', '≤', '<']);
  const v = ys.map(y => y - k), sol = solveSet(v, op), { good, opts } = ineqChoices(v, op);
  return {
    chap: 'graph', title: 'Inéquation f(x) ' + op + ' k', type: 'choice', choices: opts, answer: good,
    prompt: `Résous graphiquement l'inéquation <b>f(x) ${op} ${num(k)}</b> sur [−5 ; 5].`,
    graph: graphSVG({ curves: F.curves(ys) }), answerText: 'S = ' + good,
    explain: `On trace la droite y = ${num(k)} et on garde les x où 𝒞f est <b>${opWord[op]}</b> la droite. ${op === '≥' || op === '≤' ? 'Inégalité large → points d\'intersection <b>inclus</b> (crochets fermés).' : 'Inégalité stricte → points d\'intersection <b>exclus</b> (crochets ouverts).'} <b>S = ${good}</b> (en vert sur l'axe).`,
    explainGraph: graphSVG({ curves: F.curves(ys), hlines: [{ y: k }], solution: sol }),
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
  return {
    chap: 'graph', title: 'Résoudre f(x) = g(x)', type: 'input', kind: 'set',
    prompt: `𝒞f (violet) et 𝒞g (orange) représentent f et g sur [−5 ; 5].<br><b>Résous graphiquement f(x) = g(x).</b>`,
    graph: graphSVG({ curves: FG(f, g) }), answer: sol, answerText: 'S = ' + numSetStr(sol),
    explain: `On cherche les points d'intersection de 𝒞f et 𝒞g, puis on lit leurs <b>abscisses</b> (sur l'axe horizontal, pas les y !). <b>S = ${numSetStr(sol)}</b>.`,
    explainGraph: graphSVG({ curves: FG(f, g), points: pts, vguides: pts }),
  };
}

function qGraphIneqG() {
  const { f, g, d } = pairWalks(), op = pick(['<', '≥', '>', '≤']);
  const sol = solveSet(d, op), { good, opts } = ineqChoices(d, op);
  const w = { '≥': 'au-dessus de (ou sur)', '>': 'strictement au-dessus de', '≤': 'en dessous de (ou sur)', '<': 'strictement en dessous de' }[op];
  return {
    chap: 'graph', title: 'Inéquation f(x) ' + op + ' g(x)', type: 'choice', choices: opts, answer: good,
    prompt: `Résous graphiquement l'inéquation <b>f(x) ${op} g(x)</b> sur [−5 ; 5].`,
    graph: graphSVG({ curves: FG(f, g) }), answerText: 'S = ' + good,
    explain: `On garde les x où 𝒞f (violet) est <b>${w}</b> 𝒞g (orange). ${op === '≥' || op === '≤' ? 'Large → intersections incluses.' : 'Stricte → intersections exclues.'} <b>S = ${good}</b>.`,
    explainGraph: graphSVG({ curves: FG(f, g), solution: sol }),
  };
}

function qCalcImage() {
  const a = pick([1, 2, 3, -1, -2]), b = rnd(-5, 5), c = rnd(-6, 6), x = pick([-3, -2, -1, 1, 2, 3, 4]);
  const val = a * x * x + b * x + c;
  const steps = [];
  if (a) steps.push(`${a === 1 ? '' : a === -1 ? '−' : num(a) + ' × '}${par(x)}²`);
  if (b) steps.push(`${num(b)} × ${par(x)}`);
  if (c) steps.push(num(c));
  const line1 = steps.join(' + ').replace(/\+ −/g, '− ');
  const ax2 = a * x * x, bx = b * x;
  const line2 = [ax2, bx, c].filter((t, i) => i === 0 || t).map(num).join(' + ').replace(/\+ −/g, '− ');
  return {
    chap: 'fonctions', title: "Calculer une image", type: 'input', kind: 'number',
    prompt: `f(x) = ${poly(a, b, c)}<br><b>Calcule l'image de ${num(x)} par f.</b>`,
    answer: val, answerText: `f(${num(x)}) = ${num(val)}`,
    explain: `On remplace x par ${par(x)} :<br>f(${num(x)}) = ${line1}<br>= ${line2}<br>= <b>${num(val)}</b>.${x < 0 ? '<br>⚠️ (' + num(x) + ')² = ' + num(x * x) + ' est positif !' : ''}`,
  };
}

function qCalcAntecedentAffine() {
  const a = pick([2, 3, 4, 5, -2, -3]), b = pick([-7, -5, -4, -3, -1, 1, 2, 3, 5, 6]), k = rnd(-9, 9);
  const ans = (k - b) / a;
  return {
    chap: 'fonctions', title: 'Calculer un antécédent', type: 'input', kind: 'number',
    prompt: `f(x) = ${poly(0, a, b)}<br><b>Calcule l'antécédent de ${num(k)} par f.</b><br><small>Tu peux répondre avec une fraction, ex : 7/3</small>`,
    answer: ans, answerText: 'x = ' + frac(k - b, a),
    explain: `On résout f(x) = ${num(k)} :<br>${poly(0, a, b)} = ${num(k)}<br>⇔ ${num(a)}x = ${num(k)} ${b > 0 ? '− ' + num(b) : '+ ' + num(-b)} = ${num(k - b)}<br>⇔ x = ${num(k - b)}/${par(a)} = <b>${frac(k - b, a)}</b>.`,
  };
}

function qCalcAntecedentSquare() {
  const c = rnd(-5, 5), r = Math.random();
  let k, sol;
  if (r < 0.15) { k = c - rnd(1, 6); sol = []; }
  else if (r < 0.25) { k = c; sol = [0]; }
  else { const s = rnd(1, 6); k = c + s * s; sol = [-s, s]; }
  return {
    chap: 'fonctions', title: 'Antécédents (x²)', type: 'input', kind: 'set',
    prompt: `f(x) = ${poly(1, 0, c)}<br><b>Détermine le(s) antécédent(s) de ${num(k)} par f.</b><br><small>Sépare avec ; — écris ∅ s'il n'y en a pas</small>`,
    answer: sol, answerText: sol.length ? sol.map(num).join(' et ') : 'aucun (∅)',
    explain: `On résout ${poly(1, 0, c)} = ${num(k)} ⇔ x² = ${num(k - c)}.<br>${k - c > 0 ? `x = √${num(k - c)} ou x = −√${num(k - c)}, soit <b>${num(Math.sqrt(k - c))} et ${num(-Math.sqrt(k - c))}</b>.` : k - c === 0 ? 'x² = 0 ⇔ <b>x = 0</b>.' : 'Un carré est toujours positif ou nul : <b>aucun antécédent</b>.'}`,
  };
}

function qPointOnCurve() {
  const a = pick([1, 2, 3, -1, -2]), b = rnd(-4, 4), c = rnd(-5, 5), x = rnd(-3, 3);
  const fx = a * x * x + b * x + c, on = Math.random() < 0.5, y = on ? fx : fx + pick([-3, -2, -1, 1, 2, 3]);
  const good = on ? 'Oui, A ∈ 𝒞f' : 'Non, A ∉ 𝒞f';
  return {
    chap: 'fonctions', title: 'Point sur une courbe', type: 'choice', choices: ['Oui, A ∈ 𝒞f', 'Non, A ∉ 𝒞f'], answer: good, fixedOrder: true,
    prompt: `𝒞f est la courbe de f(x) = ${poly(a, b, c)}.<br><b>Le point A(${num(x)} ; ${num(y)}) appartient-il à 𝒞f ?</b>`,
    answerText: good,
    explain: `On calcule f(x<sub>A</sub>) = f(${num(x)}) = ${num(fx)}. ${on ? `C'est égal à y<sub>A</sub> = ${num(y)} donc <b>A ∈ 𝒞f</b>.` : `Or y<sub>A</sub> = ${num(y)} ≠ ${num(fx)} donc <b>A ∉ 𝒞f</b>.`}`,
  };
}

function qProductNul() {
  const a = pick([1, 2, 3, 5]), b = rnd(-6, 6), c = pick([1, 2, 3, 4, -1]), d = rnd(-6, 6);
  const fac = (p, q) => (q === 0 ? (p === 1 ? 'x' : num(p) + 'x') : '(' + poly(0, p, q) + ')');
  const roots = [{ v: -b / a, t: frac(-b, a) }, { v: -d / c, t: frac(-d, c) }].sort((x, y) => x.v - y.v);
  if (near(roots[0].v, roots[1].v)) roots.pop();
  const sols = roots.map(r => r.v), txt = roots.map(r => r.t);
  return {
    chap: 'calcul', title: 'Équation produit nul', type: 'input', kind: 'set',
    prompt: `<b>Résous l'équation ${fac(a, b)}${fac(c, d)} = 0.</b><br><small>Sépare les solutions avec ; (fractions acceptées)</small>`,
    answer: sols, answerText: 'S = {' + txt.join(' ; ') + '}',
    explain: `Un produit est nul si et seulement si l'un des facteurs est nul :<br>${poly(0, a, b)} = 0 ⇔ x = ${frac(-b, a)}<br>ou ${poly(0, c, d)} = 0 ⇔ x = ${frac(-d, c)}.<br><b>S = {${txt.join(' ; ')}}</b>.`,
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
function qIneqToInterval() {
  const [ineq, iv] = randomInterval();
  return {
    chap: 'intervalles', title: 'Inégalité → intervalle', type: 'input', kind: 'interval',
    prompt: `<b>Écris sous forme d'intervalle l'ensemble des réels x tels que :</b><div class="big">${ineq}</div>`,
    answer: [iv], answerText: intervalStr(iv),
    explain: `${ineq} ⇔ x ∈ <b>${intervalStr(iv)}</b>. Crochet tourné vers le nombre = inclus (≤ ou ≥) ; tourné à l'extérieur = exclu (< ou >). Côté ∞ : toujours ouvert.`,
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
  const variants = new Set(list);
  const opts = shuffle([...variants].slice(0, 4));
  return {
    chap: 'intervalles', title: 'Intervalle → inégalité', type: 'choice', choices: opts, answer: ineq,
    prompt: `<b>Traduis par une (ou des) inégalité(s) :</b><div class="big">x ∈ ${intervalStr(iv)}</div>`,
    answerText: ineq, explain: `x ∈ ${intervalStr(iv)} ⇔ <b>${ineq}</b>. [ tourné vers le nombre → ≤ ; ] tourné vers l'extérieur → <.`,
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
  const inter = Math.random() < 0.55, res = inter ? interOf(A, B) : unionOf(A, B);
  return {
    chap: 'intervalles', title: inter ? 'Intersection' : 'Union', type: 'input', kind: 'interval',
    prompt: `A = ${intervalStr(A)} et B = ${intervalStr(B)}.<br><b>Détermine A ${inter ? '∩' : '∪'} B.</b>`,
    answer: [res], answerText: `A ${inter ? '∩' : '∪'} B = ${intervalStr(res)}`,
    explain: inter
      ? `∩ = partie <b>commune</b> (dans A ET dans B). Sur la droite graduée, A et B se chevauchent de ${num(res.a)} à ${num(res.b)}. Les crochets viennent de l'intervalle qui « borde » à chaque bout : <b>${intervalStr(res)}</b>.`
      : `∪ = on <b>réunit</b> tout (dans A OU dans B). Comme A et B se chevauchent, on va du début de A (${num(res.a)}) à la fin de B (${num(res.b)}) : <b>${intervalStr(res)}</b>.`,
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
  return {
    chap: 'intervalles', title: 'Valeur absolue', type: 'input', kind: 'interval',
    prompt: `<b>Résous l'inéquation (réponds par un intervalle) :</b><div class="big">${expr} ${strict ? '<' : '≤'} ${r}</div>`,
    answer: [iv], answerText: intervalStr(iv),
    explain: `${a < 0 ? `${expr} = |x − (${num(a)})| : attention, le centre est <b>${num(a)}</b> (signe opposé !).<br>` : ''}La distance entre x et ${num(a)} est ${strict ? '<' : '≤'} ${r} : centre <b>${num(a)}</b>, rayon <b>${r}</b>.<br>x ∈ [${num(a)} − ${r} ; ${num(a)} + ${r}] → <b>${intervalStr(iv)}</b>${strict ? ' (ouvert car inégalité stricte)' : ''}.`,
  };
}
const REALS = [['π', '3,14159265'], ['√2', '1,41421356'], ['√3', '1,73205080'], ['√5', '2,23606797'], ['2/3', '0,66666666'], ['√7', '2,64575131'], ['1/7', '0,14285714']];
function qEncadrement() {
  const [name, dec] = pick(REALS), n = rnd(1, 3);
  const [ip, fp] = dec.split(',');
  const d = ip + ',' + fp.slice(0, n), lower = Number(d.replace(',', '.')), step = Math.pow(10, -n);
  const f = v => v.toFixed(n).replace('.', ',');
  const good = `${d} ≤ ${name} < ${f(lower + step)}`;
  const opts = shuffle([good, `${f(lower - step)} ≤ ${name} < ${d}`, `${f(lower)} ≤ ${name} < ${f(lower + 2 * step)}`, n > 1 ? `${ip + ',' + fp.slice(0, n - 1)} ≤ ${name} < ${f(Number((ip + '.' + fp.slice(0, n - 1))) + step * 10)}` : `${ip} ≤ ${name} < ${Number(ip) + 1}`]);
  return {
    chap: 'intervalles', title: 'Encadrement décimal', type: 'choice', choices: [...new Set(opts)], answer: good,
    prompt: `La calculatrice affiche ${name} ≈ ${dec}…<br><b>Donne un encadrement de ${name} à 10⁻${['', '¹', '²', '³'][n]} près.</b>`,
    answerText: good, explain: `10⁻${['', '¹', '²', '³'][n]} → on garde <b>${n} chiffre${n > 1 ? 's' : ''} après la virgule</b> : d = ${d} et d + 10⁻${['', '¹', '²', '³'][n]} = ${f(lower + step)}. Donc <b>${good}</b>.`,
  };
}
function qArrondi() {
  const [name, dec] = pick(REALS), n = rnd(1, 4), names = ['', 'dixième', 'centième', 'millième', 'dix-millième'];
  const v = Number(dec.replace(',', '.')), r = Math.round(v * Math.pow(10, n)) / Math.pow(10, n);
  const next = dec.split(',')[1][n];
  return {
    chap: 'intervalles', title: 'Arrondi', type: 'input', kind: 'number',
    prompt: `${name} ≈ ${dec}…<br><b>Arrondis ${name} au ${names[n]}.</b>`,
    answer: r, answerText: r.toFixed(n).replace('.', ','),
    explain: `Au ${names[n]} = ${n} chiffre${n > 1 ? 's' : ''} après la virgule. Le chiffre suivant est <b>${next}</b> ${Number(next) >= 5 ? '≥ 5 → on arrondit au-dessus' : '< 5 → on garde'} : <b>${r.toFixed(n).replace('.', ',')}</b>.`,
  };
}
function qNature() {
  const [x, set] = pick(NATURE);
  return {
    chap: 'ensembles', title: 'Nature d\'un nombre', type: 'choice', choices: ['ℕ', 'ℤ', '𝔻', 'ℚ', 'ℝ'], answer: set, fixedOrder: true,
    prompt: `<b>Quel est le plus petit ensemble qui contient :</b><div class="big">${x}</div>`,
    answerText: set, explain: `${x} ${({ 'ℕ': 'est un entier naturel', 'ℤ': 'est un entier négatif', '𝔻': 'a un nombre fini de chiffres après la virgule', 'ℚ': "s'écrit comme une fraction mais n'est pas décimal", 'ℝ': "n'est pas rationnel (irrationnel)" })[set]} → <b>${set}</b>. Pense à simplifier d'abord (√81 = 9, √(π²) = π…).`,
  };
}
function qParity() {
  const p = pick(PARITY);
  return {
    chap: 'arith', title: 'Pair ou impair ?', type: 'choice', choices: ['pair', 'impair'], answer: p.r, fixedOrder: true,
    prompt: `n est un entier <b>${p.n}</b>. Le nombre <b>${p.e}</b> est-il pair ou impair ?`,
    answerText: p.r, explain: p.x + ` (n ${p.n} s'écrit ${p.n === 'impair' ? '2k + 1' : '2k'}).`,
  };
}
function qQCM(chap) {
  const pool = chap ? QCM.filter(q => q.c === chap) : QCM;
  const q = pick(pool);
  return { chap: q.c, title: 'QCM', type: 'choice', choices: shuffle(q.o), answer: q.o[q.a], prompt: `<b>${q.q}</b>`, answerText: q.o[q.a], explain: q.e, qcmId: QCM.indexOf(q) };
}

// ---------- modes ----------
const MODES = {
  eval: { name: 'Éval blanche', desc: 'Comme demain : QCM + intervalles + 4 exos fonctions', icon: '📝', n: 20, color: '#E84393',
    plan: () => [qQCM, qQCM, qQCM, () => qQCM('fonctions'), () => qQCM('graph'), qNature,
      qIneqToInterval, qInterUnion, qAbsValue,
      () => qGraphAntecedents(true), qGraphIneqK, qGraphImage,
      qGraphEqG, qGraphIneqG, qGraphEqG,
      qCalcImage, qCalcAntecedentAffine, qCalcAntecedentSquare,
      qPointOnCurve, () => qGraphAntecedents(false)] },
  graph: { name: 'Résolution graphique', desc: 'f(x) = k, f(x) = g(x), inéquations', icon: '📈', n: 10, color: '#6C5CE7', priority: true,
    pool: [() => qGraphAntecedents(true), qGraphIneqK, qGraphEqG, qGraphIneqG, qGraphEqG] },
  image: { name: 'Image & antécédent', desc: 'Calculs et lectures graphiques', icon: '🎯', n: 10, color: '#A29BFE', priority: true,
    pool: [qGraphImage, () => qGraphAntecedents(false), qCalcImage, qCalcAntecedentAffine, qCalcAntecedentSquare, qPointOnCurve] },
  intervalles: { name: 'Intervalles & valeur absolue', desc: 'Inégalités, ∩, ∪, |x − a| ≤ r, arrondis', icon: '📏', n: 10, color: '#00B894',
    pool: [qIneqToInterval, qIntervalToIneq, qInterUnion, qAbsValue, qEncadrement, qArrondi] },
  qcm: { name: 'QCM tout le programme', desc: 'Nombres, intervalles, arithmétique, fonctions', icon: '✅', n: 15, color: '#0984E3',
    pool: [qQCM, qQCM, qQCM, qNature, qParity] },
  express: { name: 'Révision express', desc: '10 questions au hasard', icon: '⚡', n: 10, color: '#FDA43A',
    pool: [qQCM, qGraphImage, () => qGraphAntecedents(true), qGraphEqG, qGraphIneqK, qCalcImage, qCalcAntecedentAffine, qIneqToInterval, qAbsValue, qInterUnion, qParity, qNature] },
};
function chapterPool(chap) {
  const m = {
    fonctions: [qGraphImage, () => qGraphAntecedents(false), qCalcImage, qCalcAntecedentAffine, qCalcAntecedentSquare, qPointOnCurve, () => qQCM('fonctions')],
    graph: MODES.graph.pool.concat([() => qQCM('graph')]),
    intervalles: MODES.intervalles.pool.concat([() => qQCM('intervalles')]),
    ensembles: [qNature, qNature, () => qQCM('ensembles')],
    arith: [qParity, () => qQCM('arith')],
    calcul: [qProductNul, () => qQCM('calcul')],
  };
  return m[chap];
}
function buildSession(modeId, chap) {
  if (chap) { const pool = chapterPool(chap); return Array.from({ length: 8 }, () => pick(pool)()); }
  const m = MODES[modeId];
  const seenQcm = new Set();
  const make = g => { for (let t = 0; t < 8; t++) { const q = g(); if (q.qcmId === undefined || !seenQcm.has(q.qcmId)) { if (q.qcmId !== undefined) seenQcm.add(q.qcmId); return q; } } return g(); };
  if (m.plan) return m.plan().map(make);
  return Array.from({ length: m.n }, () => make(pick(m.pool)));
}
