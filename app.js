// Interface : onglets, cours, cartes mémo, quiz, progression.
const KEY = 'maths2nde_v1';
const EVAL_DATE = '2026-12-01';
const todayStr = () => new Date().toISOString().slice(0, 10);
let S = load();
function load() {
  try { return Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch { return fresh(); }
}
function fresh() { return { xp: 0, days: [], answered: 0, correct: 0, chap: {}, bestEval: null, evals: [], cards: {}, mistakes: [] }; }
function save() { localStorage.setItem(KEY, JSON.stringify(S)); }
function markToday() { const t = todayStr(); if (!S.days.includes(t)) { S.days.push(t); save(); } }
function streak() {
  let n = 0; const d = new Date();
  if (!S.days.includes(todayStr())) d.setDate(d.getDate() - 1);
  for (;;) { const k = d.toISOString().slice(0, 10); if (S.days.includes(k)) { n++; d.setDate(d.getDate() - 1); } else break; }
  return n;
}
const chapStat = id => S.chap[id] || { a: 0, c: 0 };
const pct = (c, a) => a ? Math.round(100 * c / a) : 0;
const level = () => 1 + Math.floor(S.xp / 200);

const app = document.getElementById('app');
let tab = 'home';
let stack = []; // écrans empilés (chapitre, quiz…)
let subj = null; // matière ouverte (null = accueil Seconde C)
const findChap = id => CHAPTERS.find(c => c.id === id) || SUBJ_CHAPTERS.find(c => c.id === id);

function h(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }

// ---------- navigation ----------
function render() {
  app.innerHTML = '';
  const top = stack[stack.length - 1];
  if (top) { app.appendChild(top()); return; }
  if (subj !== 'maths') { app.appendChild(subj ? SubjectPage(subj) : SubjectsHome()); window.scrollTo(0, 0); return; }
  const view = { home: Home, cours: Cours, train: Train, profil: Profil }[tab]();
  app.appendChild(view);
  app.appendChild(TabBar());
  window.scrollTo(0, 0);
}
// Historique : chaque écran empilé = une entrée d'historique (bouton retour Android, geste retour iPhone)
let quizDirty = false, skipConfirm = false;
function push(fn) { stack.push(fn); history.pushState({ d: stack.length, s: subj }, ''); render(); window.scrollTo(0, 0); }
function openSubject(id) { subj = id; tab = 'home'; history.pushState({ d: 0, s: id }, ''); render(); }
function goSubjects() { history.back(); }
history.replaceState({ d: 0, s: null }, '');
function pop() { history.back(); }
function popTo(d) { const n = stack.length - d; if (n > 0) { skipConfirm = true; history.go(-n); } }
window.addEventListener('popstate', e => {
  const d = (e.state && e.state.d) || 0, s = (e.state && e.state.s) || null;
  if (d >= stack.length && s === subj) return;
  if (quizDirty && !skipConfirm && document.querySelector('.quiz') && !confirm('Quitter la série ? Ta progression dans cette série sera perdue.')) {
    history.pushState({ d: stack.length, s: subj }, ''); return;
  }
  skipConfirm = false; quizDirty = false;
  if (d < stack.length) stack.length = d;
  if (s !== subj) { subj = s; tab = 'home'; }
  if (!d) chapTab = 'fiche';
  render(); window.scrollTo(0, 0);
});
function TabBar() {
  const items = [['home', 'Accueil', '<path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>'],
    ['cours', 'Cours', '<path d="M4 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H4zM20 4h-5a3 3 0 0 0-3 3"/><path d="M20 4v15h-6"/>'],
    ['train', "S'entraîner", '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'],
    ['profil', 'Profil', '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6"/>']];
  const el = h(`<nav class="tabbar">${items.map(([id, l, ic]) => `<button data-t="${id}" class="${tab === id ? 'on' : ''}"><svg viewBox="0 0 24 24">${ic}</svg><span>${l}</span></button>`).join('')}</nav>`);
  el.querySelectorAll('button').forEach(b => b.onclick = () => { tab = b.dataset.t; render(); });
  return el;
}

// ---------- Seconde C : accueil des matières ----------
const WEBHOOK = 'https://discord.com/api/webhooks/1577371258251911399/ahVFssaB8af1-Yt35X9CYgd5I0zv1NW4OowDCsxDhlkOiTYRP_xKBITAYCrC095LbIvc';
const FB_KEY = 'secondec_fb_last', FB_WAIT = 60e3;
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const subjOn = s => s.special || (s.chapters && s.chapters.length);
function SubjectsHome() {
  const el = h(`<div class="page">
    <header class="hero"><div class="hello">Mes révisions</div><h1>Seconde C</h1><p class="herop">Choisis une matière : fiches de cours, cartes mémo et QCM.</p></header>
    <section><div class="subjgrid">${SUBJECTS.map(s => `<button class="subj${subjOn(s) ? '' : ' off'}" data-s="${s.id}" style="--c:${s.color}"><span class="si">${s.icon}</span><b>${s.name}</b><small>${s.special ? 'Fonctions, calcul, éval blanche…' : subjOn(s) ? s.chapters.length + ' chapitres' : "Pas disponible pour l'instant"}</small></button>`).join('')}</div></section>
    <section><h2>Ton avis 💬</h2><div class="fbk" id="fbk"></div></section>
  </div>`);
  el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => openSubject(b.dataset.s));
  FeedbackForm(el.querySelector('#fbk'));
  return el;
}
function FeedbackForm(box) {
  let name = '';
  const stepName = () => {
    box.innerHTML = `<label class="fl" for="fbn">Comment tu t'appelles ?</label>
      <input class="fin" id="fbn" maxlength="40" autocomplete="given-name" placeholder="Ton prénom" value="${esc(name)}">
      <button class="btn full" id="fbnext">Suivant</button><p class="fmsg" id="fbm"></p>`;
    const inp = box.querySelector('#fbn');
    const go = () => { name = inp.value.trim(); if (!name) { box.querySelector('#fbm').textContent = 'Écris ton prénom pour continuer.'; inp.focus(); return; } stepMsg(); };
    box.querySelector('#fbnext').onclick = go;
    inp.onkeydown = e => { if (e.key === 'Enter') go(); };
  };
  const stepMsg = () => {
    box.innerHTML = `<label class="fl" for="fbt">Merci ${esc(name)} ! Qu'est-ce qu'il faut <b>améliorer</b>, <b>enlever</b> ou <b>ajouter</b> ?</label>
      <textarea class="fin" id="fbt" rows="5" maxlength="1500" placeholder="Une erreur dans un cours, une matière à ajouter, une idée…"></textarea>
      <div class="row gap"><button class="btn ghost" id="fbback">‹ Retour</button><button class="btn grow" id="fbsend">Envoyer</button></div><p class="fmsg" id="fbm"></p>`;
    const ta = box.querySelector('#fbt'), m = box.querySelector('#fbm'), send = box.querySelector('#fbsend');
    box.querySelector('#fbback').onclick = stepName;
    send.onclick = async () => {
      const msg = ta.value.trim();
      if (msg.length < 3) { m.textContent = 'Écris ton message avant d\'envoyer.'; return; }
      let last = 0; try { last = +localStorage.getItem(FB_KEY) || 0; } catch {}
      const wait = Math.ceil((last + FB_WAIT - Date.now()) / 1000);
      if (wait > 0) { m.textContent = `Attends encore ${wait} s avant d'envoyer un autre message.`; return; }
      send.disabled = true; send.textContent = 'Envoi…'; m.textContent = '';
      try {
        await sendFeedback(name, msg);
        try { localStorage.setItem(FB_KEY, String(Date.now())); } catch {}
        box.innerHTML = `<p class="fok">✓ Merci ${esc(name)}, ton message a bien été envoyé !</p><button class="btn ghost full" id="fbagain">Envoyer un autre message</button>`;
        box.querySelector('#fbagain').onclick = stepMsg;
      } catch (e) {
        send.disabled = false; send.textContent = 'Envoyer';
        m.textContent = "Oups, l'envoi n'a pas marché. Vérifie ta connexion et réessaie.";
      }
    };
  };
  stepName();
}
async function sendFeedback(name, msg) {
  const clean = t => t.replace(/[*_`~|>#\n\r]/g, ' ').trim();
  const fd = new FormData();
  fd.append('payload_json', JSON.stringify({
    username: 'Feedback Seconde C',
    content: (`**Feedback de ${clean(name).slice(0, 40)}**\n` + msg.slice(0, 1500)).slice(0, 1900),
    allowed_mentions: { parse: [] },
  }));
  const r = await fetch(WEBHOOK, { method: 'POST', body: fd });
  if (!r.ok) throw new Error('HTTP ' + r.status);
}
function SubjectPage(id) {
  const s = SUBJECTS.find(x => x.id === id);
  if (!subjOn(s)) {
    const el = h(`<div class="page sub"><div class="topbar"><button class="back">‹ Matières</button><span>${s.name}</span><span></span></div>
      <header class="chhead"><span class="ic xl" style="background:${s.color}">${s.icon}</span><h1>${s.name}</h1></header>
      <div class="empty"><div>📭</div><b>Aucun cours pour l'instant</b><p class="muted">Les cours arrivent bientôt.</p></div></div>`);
    el.querySelector('.back').onclick = goSubjects;
    return el;
  }
  const el = h(`<div class="page sub"><div class="topbar"><button class="back">‹ Matières</button><span>${s.name}</span><span></span></div>
    <header class="chhead"><span class="ic xl" style="background:${s.color}">${s.icon}</span><h1>${s.name}</h1></header>
    <div class="list big">${s.chapters.map(c => { const st = chapStat(c.id); return `<button class="item" data-c="${c.id}"><span class="ic" style="background:${c.color}">${c.icon}</span><span class="grow"><b>${c.short}</b><small class="muted">${c.title}</small><div class="bar"><i style="width:${pct(st.c, st.a)}%;background:${c.color}"></i></div></span><span class="chev">›</span></button>`; }).join('')}</div>
    <section><button class="btn full" id="all" style="background:${s.color}">QCM sur toute la matière · 15 questions</button></section>
  </div>`);
  el.querySelector('.back').onclick = goSubjects;
  el.querySelector('#all').onclick = () => startQuiz('subj:' + s.id);
  el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { chapTab = 'fiche'; push(() => Chapter(b.dataset.c)); });
  return el;
}
function subjSession(chs, n) {
  const pool = shuffle(chs.flatMap(c => c.qcm.map(q => ({ c, q })))).slice(0, n);
  return pool.map(({ c, q }) => ({
    chap: c.id, subj: c.subj, title: 'QCM · ' + c.short, type: 'choice', prompt: `<b>${q.q}</b>`,
    choices: shuffle(q.o), answer: q.o[q.a], answerText: q.o[q.a], explain: steps([q.e]),
  }));
}

// ---------- accueil ----------
function daysLeft() { const d = Math.ceil((new Date(EVAL_DATE + 'T08:00:00') - new Date()) / 864e5); return d; }
function Home() {
  const dl = daysLeft(), st = streak();
  const evalTxt = dl > 1 ? `dans ${dl} jours` : dl === 1 ? 'demain' : dl === 0 ? "aujourd'hui" : 'passée';
  const el = h(`<div class="page">
    <header class="hero">
      <button class="backlink" id="toSubj">‹ Matières</button>
      <div class="row between"><div><div class="hello">Maths 2nde</div><h1>Révise ton éval</h1></div>
      <div class="flame" title="Série de jours">🔥 ${st}</div></div>
      <div class="evalcard">
        <div class="eyebrow">Évaluation ${evalTxt}</div>
        <ul class="checklist">
          <li><b>QCM</b> sur tout depuis septembre</li>
          <li><b>1 exo</b> intervalles / valeur absolue</li>
          <li><b>2 exos</b> fonctions : f(x) = k, f(x) = g(x)…</li>
          <li><b>1 exo</b> calcul d'image / antécédent</li>
          <li><b>1 exo</b> fonctions</li>
        </ul>
        <button class="btn white" id="goEval">Lancer l'éval blanche · 20 questions</button>
      </div>
    </header>
    <section>
      <div class="stats3">
        <div><b>${S.xp}</b><span>XP</span></div>
        <div><b>${pct(S.correct, S.answered)}%</b><span>réussite</span></div>
        <div><b>${S.bestEval === null ? '—' : S.bestEval + '/20'}</b><span>meilleure éval</span></div>
      </div>
    </section>
    <section><h2>Priorité : les fonctions ⭐</h2>
      <div class="grid2">
        ${modeCard('graph')}${modeCard('image')}
      </div>
    </section>
    <section><h2>Progression par chapitre</h2>
      <div class="list">${CHAPTERS.map(c => { const s = chapStat(c.id); return `<button class="item" data-c="${c.id}"><span class="ic" style="background:${c.color}">${c.icon}</span><span class="grow"><b>${c.short}</b>${c.priority ? ' <em class="tag">priorité</em>' : ''}<div class="bar"><i style="width:${pct(s.c, s.a)}%;background:${c.color}"></i></div></span><span class="muted">${s.a ? pct(s.c, s.a) + '%' : 'à faire'}</span></button>`; }).join('')}</div>
    </section>
    <section><button class="btn ghost full" id="express">⚡ Révision express (10 questions)</button></section>
  </div>`);
  el.querySelector('#toSubj').onclick = goSubjects;
  el.querySelector('#goEval').onclick = () => startQuiz('eval');
  el.querySelector('#express').onclick = () => startQuiz('express');
  el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => startQuiz(b.dataset.m));
  el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => push(() => Chapter(b.dataset.c)));
  return el;
}
function modeCard(id) {
  const m = MODES[id];
  return `<button class="mode" data-m="${id}" style="--c:${m.color}"><span class="mi">${m.icon}</span><b>${m.name}</b><small>${m.desc}</small></button>`;
}

// ---------- cours ----------
function Cours() {
  const el = h(`<div class="page"><header class="plain"><h1>Cours</h1><p class="muted">Fiches, cartes mémo et vidéos d'Yvan Monka</p></header>
    <div class="list big">${CHAPTERS.map((c, i) => `<button class="item" data-c="${c.id}"><span class="ic" style="background:${c.color}">${c.icon}</span><span class="grow"><small class="muted">Chapitre ${i + 1}</small><b>${c.title}</b>${c.priority ? '<em class="tag">priorité éval</em>' : ''}</span><span class="chev">›</span></button>`).join('')}</div></div>`);
  el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => push(() => Chapter(b.dataset.c)));
  return el;
}
let chapTab = 'fiche';
function Chapter(id) {
  const c = findChap(id);
  const segs = [['fiche', 'Fiche'], ['cartes', 'Cartes mémo']].concat(c.videos && c.videos.length ? [['videos', 'Vidéos']] : []);
  if (!segs.some(x => x[0] === chapTab)) chapTab = 'fiche';
  const el = h(`<div class="page sub">
    <div class="topbar" style="--c:${c.color}"><button class="back">‹ Retour</button><span>${c.short}</span><span></span></div>
    <header class="chhead" style="--c:${c.color}"><span class="ic xl" style="background:${c.color}">${c.icon}</span><h1>${c.title}</h1></header>
    <div class="seg">${segs.map(([k, l]) => `<button data-k="${k}" class="${chapTab === k ? 'on' : ''}">${l}</button>`).join('')}</div>
    <div id="cbody"></div>
    <div class="sticky"><button class="btn full" id="train" style="background:${c.color}">${c.subj ? 'QCM sur ce chapitre' : "S'entraîner sur ce chapitre"}</button></div>
  </div>`);
  el.querySelector('.back').onclick = () => pop();
  el.querySelector('#train').onclick = () => startQuiz(null, id);
  el.querySelectorAll('.seg button').forEach(b => b.onclick = () => { chapTab = b.dataset.k; render(); });
  const body = el.querySelector('#cbody');
  if (chapTab === 'fiche') {
    body.innerHTML = `<article class="course">${c.html}</article>`;
    body.querySelectorAll('.demo-graph').forEach(d => d.innerHTML = demoGraph(d.dataset.demo));
  } else if (chapTab === 'cartes') body.appendChild(Cards(c));
  else body.innerHTML = `<div class="videos">${c.videos.map(v => `<a class="video" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener"><img loading="lazy" src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" alt=""><span><b>${v.t}</b><small>Yvan Monka · ${v.d}</small></span></a>`).join('')}</div>`;
  return el;
}
function demoGraph(k) {
  if (k === 'image') return graphSVG({ curves: [{ ys: DEMO.f1, label: '𝒞f' }], guides: [{ x: -1, y: 2 }], points: [{ x: -1, y: 2 }, { x: -2, y: 1 }, { x: 0, y: 1 }, { x: 4, y: 1 }], hlines: [{ y: 1 }] });
  if (k === 'eqk') { const p = [-2, 0, 4].map(x => ({ x, y: 1 })); return graphSVG({ curves: [{ ys: DEMO.f1, label: '𝒞f' }], hlines: [{ y: 1 }], points: p, vguides: p }); }
  if (k === 'eqg') { const p = [{ x: -1, y: -1 }, { x: 2, y: 0 }]; return graphSVG({ curves: [{ ys: DEMO.f2, label: '𝒞f' }, { ys: DEMO.g2, label: '𝒞g' }], points: p, vguides: p }); }
  if (k === 'ineqk') return graphSVG({ curves: [{ ys: DEMO.f2, label: '𝒞f' }], hlines: [{ y: 1 }], solution: solveSet(DEMO.f2.map(y => y - 1), '≥') });
  return '';
}
function Cards(c) {
  let i = 0, flipped = false;
  const deck = shuffle(c.cards);
  const el = h(`<div class="cards"><div class="cardwrap"><div class="flip"><div class="face front"></div><div class="face back"></div></div></div>
    <p class="muted center" id="cnt"></p>
    <div class="row gap"><button class="btn ghost grow" id="again">À revoir</button><button class="btn grow" id="know" style="background:${c.color}">Je savais ✓</button></div></div>`);
  const flip = el.querySelector('.flip');
  const show = () => {
    const [q, a] = deck[i];
    flipped = false; flip.classList.remove('on');
    el.querySelector('.front').innerHTML = `<small>Question</small><div>${q}</div><em>Touche pour retourner</em>`;
    el.querySelector('.back').innerHTML = `<small>Réponse</small><div>${a}</div>`;
    el.querySelector('#cnt').textContent = `${i + 1} / ${deck.length}`;
  };
  flip.onclick = () => { flipped = !flipped; flip.classList.toggle('on', flipped); };
  const next = ok => { S.cards[c.id + ':' + deck[i][0]] = ok; if (ok) S.xp += 2; save(); i = (i + 1) % deck.length; show(); };
  el.querySelector('#know').onclick = () => next(true);
  el.querySelector('#again').onclick = () => next(false);
  show();
  return el;
}

// ---------- entraînement ----------
function Train() {
  const el = h(`<div class="page"><header class="plain"><h1>S'entraîner</h1><p class="muted">Exercices générés au hasard : jamais les mêmes !</p></header>
    <button class="mode wide" data-m="eval" style="--c:${MODES.eval.color}"><span class="mi">📝</span><span><b>Éval blanche (comme demain)</b><small>${MODES.eval.desc} · noté sur 20</small></span></button>
    <button class="mode wide" data-m="eval2" style="--c:${MODES.eval2.color}"><span class="mi">🧾</span><span><b>Éval blanche n°2</b><small>${MODES.eval2.desc} · noté sur 20</small></span></button>
    <h2>Fonctions ⭐</h2>
    <button class="mode wide" data-m="fonctions" style="--c:${MODES.fonctions.color}"><span class="mi">🔥</span><span><b>${MODES.fonctions.name}</b><small>${MODES.fonctions.desc}</small></span></button>
    <div class="grid2" style="margin-top:12px">${modeCard('graph')}${modeCard('image')}</div>
    <h2>Le reste du programme</h2><div class="grid2">${modeCard('intervalles')}${modeCard('nombres')}${modeCard('calcul')}${modeCard('qcm')}</div>
    <h2>Pour aller plus loin 🧠</h2>
    <button class="mode wide" data-m="evalhard" style="--c:${MODES.evalhard.color}"><span class="mi">🏆</span><span><b>${MODES.evalhard.name}</b><small>${MODES.evalhard.desc} · noté sur 20</small></span></button>
    <button class="mode wide" data-m="hard" style="--c:${MODES.hard.color};margin-top:12px"><span class="mi">🧠</span><span><b>${MODES.hard.name}</b><small>${MODES.hard.desc}</small></span></button>
    <h2>Tout mélangé</h2>
    <div class="grid2">${modeCard('marathon')}${modeCard('express')}</div>
    <div class="grid2" style="margin-top:12px"><button class="mode" id="mist" style="--c:#d63031"><span class="mi">🔁</span><b>Mes erreurs</b><small>${S.mistakes.length} question${S.mistakes.length > 1 ? 's' : ''} à revoir</small></button></div>
    <div class="tip"><b>Astuce saisie</b> : pour un ensemble de solutions, sépare par « ; » (ex : −2 ; 3). Pour un intervalle, utilise les touches [ ] ; ∞ ∪ sous la zone de réponse.</div>
  </div>`);
  el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => startQuiz(b.dataset.m));
  el.querySelector('#mist').onclick = () => startQuiz('mistakes');
  return el;
}

// ---------- quiz ----------
function startQuiz(mode, chap, replace) {
  let qs;
  const sub = mode && mode.startsWith('subj:') ? SUBJECTS.find(s => s.id === mode.slice(5)) : null;
  if (mode === 'mistakes') qs = shuffle(S.mistakes).slice(0, 10).map(m => JSON.parse(m));
  else if (sub) qs = subjSession(sub.chapters, 15);
  else if (chap && findChap(chap).subj) qs = subjSession([findChap(chap)], 10);
  else qs = buildSession(mode, chap);
  if (!qs.length) { alert("Bravo, tu n'as plus aucune erreur à revoir ! 🎉"); if (replace) popTo(stack.length - 1); return; }
  const title = chap ? findChap(chap).short : mode === 'mistakes' ? 'Mes erreurs' : sub ? sub.name : MODES[mode].name;
  const run = { mode, chap, qs, i: 0, score: 0, results: [], title };
  quizDirty = false;
  if (replace) { stack[stack.length - 1] = () => Quiz(run); render(); window.scrollTo(0, 0); } else push(() => Quiz(run));
}
function Quiz(run) {
  const q = run.qs[run.i];
  const el = h(`<div class="page quiz">
    <div class="qtop"><button class="x" aria-label="Quitter">✕</button><div class="bar grow"><i style="width:${100 * run.i / run.qs.length}%"></i></div><span class="muted">${run.i + 1}/${run.qs.length}</span></div>
    <div class="qcard">
      <div class="qtag${q.hard ? ' hard' : ''}">${q.hard ? '🧠 ' : ''}${q.title}</div>
      <div class="qprompt">${q.prompt}</div>
      ${q.graph ? `<div class="gwrap">${q.graph}</div>` : ''}
      ${q.method ? `<details class="method"><summary>💡 Méthode : comment faire ?</summary>${q.method}</details>` : ''}
      <div id="ans"></div>
    </div>
    <div id="fb"></div>
  </div>`);
  el.querySelector('.x').onclick = () => { if (!quizDirty || confirm('Quitter la série ?')) { skipConfirm = true; pop(); } };
  const ans = el.querySelector('#ans');
  let done = false;
  const finish = (ok, given) => {
    if (done) return; done = true; quizDirty = true;
    const diag = ok ? '' : diagnose(q, given);
    run.results.push({ q, ok, given, diag });
    if (ok) run.score++;
    S.answered++; if (ok) { S.correct++; S.xp += 10; }
    const cs = chapStat(q.chap); cs.a++; if (ok) cs.c++; S.chap[q.chap] = cs;
    const key = JSON.stringify(q);
    if (q.subj) { /* les erreurs des autres matières ne vont pas dans « Mes erreurs » (maths) */ }
    else if (!ok) { if (!S.mistakes.includes(key)) S.mistakes.push(key); if (S.mistakes.length > 40) S.mistakes.shift(); }
    else if (run.mode === 'mistakes') S.mistakes = S.mistakes.filter(m => m !== key);
    markToday(); save();
    const fb = el.querySelector('#fb');
    fb.innerHTML = `<div class="feedback ${ok ? 'ok' : 'ko'}">
      <div class="fbh">${ok ? '✓ Bravo !' : '✗ Pas tout à fait'}</div>
      ${ok ? '' : `<div class="fbans">Bonne réponse : <b>${q.answerText}</b></div>`}
      ${!ok && diag ? `<div class="diag">🔎 <b>Ton erreur :</b> ${diag}</div>` : ''}
      <div class="fbt">📖 Correction détaillée</div>
      <div class="fbx">${q.explain}</div>
      ${q.explainGraph ? `<div class="gwrap">${q.explainGraph}</div>` : ''}
      ${!ok && q.method ? `<details class="method" open><summary>💡 La méthode à retenir</summary>${q.method}</details>` : ''}
      <button class="btn full" id="next">${run.i + 1 < run.qs.length ? 'Continuer' : 'Voir mon résultat'}</button></div>`;
    fb.querySelector('#next').onclick = () => {
      run.i++;
      if (run.i < run.qs.length) { stack[stack.length - 1] = () => Quiz(run); render(); window.scrollTo(0, 0); }
      else { quizDirty = false; stack[stack.length - 1] = () => Result(run); render(); window.scrollTo(0, 0); }
    };
    setTimeout(() => fb.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    navigator.vibrate && navigator.vibrate(ok ? 15 : [30, 40, 30]);
  };
  if (q.type === 'choice') {
    const opts = q.fixedOrder ? q.choices : q.choices;
    ans.innerHTML = `<div class="choices ${opts.length > 4 ? 'inline' : ''}">${opts.map((o, i) => `<button data-i="${i}">${o}</button>`).join('')}</div>`;
    ans.querySelectorAll('button').forEach(b => b.onclick = () => {
      if (done) return;
      const v = opts[b.dataset.i], ok = v === q.answer;
      ans.querySelectorAll('button').forEach(x => { if (opts[x.dataset.i] === q.answer) x.classList.add('good'); x.disabled = true; });
      if (!ok) b.classList.add('bad');
      finish(ok, v);
    });
  } else {
    const keys = q.kind === 'interval' ? ['[', ']', ';', '−', '∞', '+∞', '∪', '/'] : q.kind === 'set' ? [';', '−', '/', ',', '∅'] : ['−', '/', ','];
    const ph = { number: 'ex : −3 ou 7/2 ou 1,5', set: 'ex : −2 ; 3   (∅ si aucune)', interval: 'ex : [−2 ; 5[' }[q.kind];
    ans.innerHTML = `<div class="inputrow"><input id="inp" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" inputmode="${q.kind === 'number' ? 'decimal' : 'text'}" placeholder="${ph}"></div>
      <div class="readback" id="rb"></div>
      <div class="keys">${keys.map(k => `<button data-k="${k}">${k}</button>`).join('')}<button data-k="⌫">⌫</button></div>
      <button class="btn full" id="ok">Valider</button>`;
    const inp = ans.querySelector('#inp'), rb = ans.querySelector('#rb');
    const showRead = () => {
      const r = readBack(q, inp.value);
      rb.innerHTML = r === '' ? '' : r === null ? '⚠️ Écriture non reconnue — utilise les touches ci-dessous' : 'Je lis : <b>' + r + '</b>';
      rb.className = 'readback' + (r === null ? ' warn' : '');
    };
    inp.oninput = showRead;
    ans.querySelectorAll('.keys button').forEach(b => {
      b.onpointerdown = e => e.preventDefault(); // garde le curseur, n'ouvre/ferme pas le clavier
      b.onclick = () => {
        const focused = document.activeElement === inp;
        const k = b.dataset.k, p = focused ? (inp.selectionStart ?? inp.value.length) : inp.value.length;
        if (k === '⌫') { if (p > 0) { inp.value = inp.value.slice(0, p - 1) + inp.value.slice(p); if (focused) inp.setSelectionRange(p - 1, p - 1); } }
        else { const t = k === ';' ? ' ; ' : k === '∪' ? ' ∪ ' : k; inp.value = inp.value.slice(0, p) + t + inp.value.slice(p); if (focused) inp.setSelectionRange(p + t.length, p + t.length); }
        showRead();
      };
    });
    const submit = () => {
      if (done || !inp.value.trim()) { inp.classList.add('shake'); setTimeout(() => inp.classList.remove('shake'), 400); return; }
      const ok = checkAnswer(q, inp.value);
      inp.blur(); rb.remove();
      inp.classList.add(ok ? 'good' : 'bad'); inp.disabled = true; ans.querySelector('#ok').remove();
      ans.querySelector('.keys').remove();
      finish(ok, inp.value);
    };
    ans.querySelector('#ok').onclick = submit;
    inp.onkeydown = e => { if (e.key === 'Enter') submit(); };
  }
  return el;
}
function Result(run) {
  const n = run.qs.length, sc = run.score, note = Math.round(20 * sc / n * 2) / 2;
  if (['eval', 'eval2', 'evalhard'].includes(run.mode)) { S.bestEval = Math.max(S.bestEval ?? 0, note); S.evals.push({ d: todayStr(), note }); save(); }
  const msg = note >= 16 ? 'Excellent, tu es prêt(e) ! 🎉' : note >= 12 ? 'Bien joué ! Revois tes erreurs 💪' : note >= 8 ? "C'est en progrès, refais une série !" : 'Relis les fiches puis réessaie 📚';
  const wrong = run.results.filter(r => !r.ok);
  const el = h(`<div class="page result">
    <div class="ring" style="--p:${100 * sc / n}"><div><b>${['eval', 'eval2', 'evalhard'].includes(run.mode) ? num(note) + '/20' : sc + '/' + n}</b><small>${run.title}</small></div></div>
    <h1 class="center">${msg}</h1>
    <p class="center muted">+${sc * 10} XP · ${pct(sc, n)}% de bonnes réponses</p>
    ${wrong.length ? `<h2>À revoir (${wrong.length})</h2><div class="review">${wrong.map(r => `<details><summary>${r.q.title}</summary><div class="qprompt">${r.q.prompt}</div><p>Ta réponse : <s>${r.given}</s><br>Bonne réponse : <b>${r.q.answerText}</b></p>${r.diag ? `<div class="diag">🔎 ${r.diag}</div>` : ''}<div class="fbx">${r.q.explain}</div>${r.q.method ? `<details class="method"><summary>💡 La méthode à retenir</summary>${r.q.method}</details>` : ''}${r.q.explainGraph ? `<div class="gwrap">${r.q.explainGraph}</div>` : ''}</details>`).join('')}</div>` : '<p class="center">Aucune erreur, parfait ! ✨</p>'}
    <div class="row gap"><button class="btn ghost grow" id="home">Accueil</button><button class="btn grow" id="again">Recommencer</button></div>
  </div>`);
  el.querySelector('#home').onclick = () => { tab = 'home'; popTo(0); };
  el.querySelector('#again').onclick = () => startQuiz(run.mode, run.chap, true);
  return el;
}

// ---------- profil ----------
function Profil() {
  const known = Object.entries(S.cards).filter(([k, v]) => v && CHAPTERS.some(c => k.startsWith(c.id + ':'))).length, total = CHAPTERS.reduce((s, c) => s + c.cards.length, 0);
  const el = h(`<div class="page"><header class="plain"><h1>Profil</h1></header>
    <div class="profile"><div class="avatar">∑</div><div><b>Niveau ${level()}</b><div class="bar"><i style="width:${(S.xp % 200) / 2}%"></i></div><small class="muted">${S.xp} XP · ${200 - S.xp % 200} XP avant le niveau ${level() + 1}</small></div></div>
    <div class="stats3"><div><b>🔥 ${streak()}</b><span>jours de suite</span></div><div><b>${S.answered}</b><span>questions</span></div><div><b>${known}/${total}</b><span>cartes sues</span></div></div>
    <h2>Réussite par chapitre</h2>
    <div class="list">${CHAPTERS.map(c => { const s = chapStat(c.id); return `<div class="item"><span class="ic" style="background:${c.color}">${c.icon}</span><span class="grow"><b>${c.short}</b><div class="bar"><i style="width:${pct(s.c, s.a)}%;background:${c.color}"></i></div></span><span class="muted">${s.c}/${s.a}</span></div>`; }).join('')}</div>
    <h2>Éval blanches</h2>
    <div class="list">${S.evals.length ? S.evals.slice(-6).reverse().map(e => `<div class="item"><span class="grow">${e.d.split('-').reverse().join('/')}</span><b>${num(e.note)}/20</b></div>`).join('') : '<p class="muted">Pas encore d\'éval blanche.</p>'}</div>
    <h2>Badges</h2>
    <div class="badges">${badges().map(b => `<div class="badge ${b.ok ? 'on' : ''}"><span>${b.i}</span><small>${b.t}</small></div>`).join('')}</div>
    <button class="btn ghost full danger" id="reset">Réinitialiser ma progression</button>
  </div>`);
  el.querySelector('#reset').onclick = () => { if (confirm('Tout effacer ?')) { S = fresh(); save(); render(); } };
  return el;
}
function badges() {
  const g = chapStat('graph'), f = chapStat('fonctions');
  return [
    { i: '🚀', t: 'Première série', ok: S.answered >= 1 },
    { i: '📈', t: '10 exos graphiques', ok: g.c >= 10 },
    { i: '🎯', t: '10 images/antéc.', ok: f.c >= 10 },
    { i: '📝', t: 'Éval ≥ 10/20', ok: (S.bestEval ?? 0) >= 10 },
    { i: '🏆', t: 'Éval ≥ 16/20', ok: (S.bestEval ?? 0) >= 16 },
    { i: '💯', t: '100 questions', ok: S.answered >= 100 },
  ];
}

render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
