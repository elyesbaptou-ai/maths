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

// ---------- icônes (un seul jeu, en traits) ----------
const ICONS = {
  sigma: '<path d="M18 7V5H6l6 7-6 7h12v-2"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  flask: '<path d="M9 3h6M10 3v6l-5.4 9.4A2 2 0 0 0 6.3 21h11.4a2 2 0 0 0 1.7-2.6L14 9V3"/><path d="M7.5 15h9"/>',
  chart: '<path d="M4 20V11M10 20V5M16 20v-6M3 20h18"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  leaf: '<path d="M5 20c0-9 5-14.5 15-15.5C19 14 13.5 19.5 5 20z"/><path d="M5 20l8-8"/>',
  scale: '<path d="M12 4v16M8 20h8M5 8h14M5 8l-3 6a3 3 0 0 0 6 0zM19 8l-3 6a3 3 0 0 0 6 0z"/>',
  lang: '<path d="M4 5h8M8 3v2M6 5c0 4 2 7 6 9M10 5c-1 4-3 7-6 9"/><path d="M13 21l4-9 4 9M14.5 18h5"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM9 11h6M9 15h4"/>',
  fn: '<path d="M3 3v18h18"/><path d="M6 16c3 0 4-9 7-9s3 6 6 6"/>',
  line: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  ruler: '<path d="M3 16L16 3l5 5L8 21z"/><path d="M7.5 11.5l2 2M10.5 8.5l2 2M13.5 5.5l2 2"/>',
  hash: '<path d="M5 9h14M5 15h14M10 4L8 20M16 4l-2 16"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>',
  check: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  peak: '<path d="M3 20l6-10 4 6 2-3 6 7z"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="M9 14l-2 7 5-3 5 3-2-7"/>',
  timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 2h6"/>',
  redo: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  inbox: '<path d="M3 13h5l1 3h6l1-3h5"/><path d="M5.5 5h13L21 13v6H3v-6z"/>',
  flame: '<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-3 2-4 2.5-6 1 1 1.5 2 2.5 2 0-2-1-4 0-6z"/>',
  play: '<path d="M7 4l12 8-12 8z"/>',
  ok: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  ko: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
};
const icon = n => `<svg class="icn" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n] || ''}</svg>`;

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

// ---------- agenda (évals, devoirs) : agenda.json, rempli depuis admin.html ----------
let AGENDA = [];
function loadAgenda() {
  fetch('agenda.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : []).then(a => {
    AGENDA = Array.isArray(a) ? a : [];
    if (!subj && !stack.length) render();
  }).catch(() => {});
}
const subjOfChap = id => CHAPTERS.some(c => c.id === id) ? 'maths' : (SUBJ_CHAPTERS.find(c => c.id === id) || {}).subj;
function whenLabel(d) {
  const day = new Date(d + 'T12:00:00'), diff = Math.round((day - new Date(todayStr() + 'T12:00:00')) / 864e5);
  if (diff === 0) return "aujourd'hui";
  if (diff === 1) return 'demain';
  const s = day.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  return diff <= 7 ? `${s} · dans ${diff} jours` : s;
}
function AgendaSection() {
  const up = AGENDA.filter(x => x.date >= todayStr()).sort((a, b) => a.date.localeCompare(b.date));
  if (!up.length) return '';
  const isDst = x => /^(dst|ds)$/i.test((x.type || '').trim());
  const groups = [['DST à venir', up.filter(isDst)], ['Autres évals et devoirs', up.filter(x => !isDst(x))]].filter(g => g[1].length);
  return groups.map(([t, list]) => `<section><h2>${t} <span class="count">${list.length}</span></h2>${AgendaList(list)}</section>`).join('');
}

function AgendaList(up) {
  return `<div class="list">${up.map(x => {
    const subs = [].concat(x.subj || []).map(id => SUBJECTS.find(v => v.id === id)).filter(Boolean);
    const chs = [].concat(x.chap || []).map(findChap).filter(Boolean);
    const one = subs.length === 1 ? subs[0] : {};
    return `<div class="item agenda"><span class="ic" style="--c:${one.color || 'var(--accent)'}">${icon(one.icon || 'clipboard')}</span><span class="grow"><small class="when">${esc(x.type || '')} · ${whenLabel(x.date)}</small><b>${esc(subs.map(s => s.name).join(' + '))}${x.title ? ' · ' + esc(x.title) : ''}</b>${x.note ? `<small class="muted">${esc(x.note)}</small>` : ''}${chs.length ? `<span class="revise">${chs.map(c => `<button class="chipbtn" data-go="${esc(c.id)}">Réviser : ${esc(c.short)}</button>`).join('')}</span>` : ''}</span></div>`;
  }).join('')}</div>`;
}

function SubjectsHome() {
  const el = h(`<div class="page">
    <header class="hero"><h1>Seconde C</h1><p class="herop">${SUBJECTS.filter(subjOn).length} matières · ${SUBJ_CHAPTERS.length + CHAPTERS.length} chapitres · fiches de cours, cartes mémo et QCM corrigés.</p></header>
    ${AgendaSection()}
    <section><div class="subjgrid">${SUBJECTS.map(s => `<button class="subj${subjOn(s) ? '' : ' off'}" data-s="${s.id}"><span class="ic" style="--c:${s.color}">${icon(s.icon)}</span><b>${s.name}</b><small>${s.special ? `${CHAPTERS.length} chapitres · exercices` : subjOn(s) ? s.chapters.length + ' chapitres' : "Pas disponible pour l'instant"}</small></button>`).join('')}</div></section>
    <section><h2>Une remarque sur le site ?</h2><div class="fbk" id="fbk"></div></section>
    <footer class="foot"><a href="admin.html">${icon('clipboard')}Gestion de l'agenda</a></footer>
  </div>`);
  el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => openSubject(b.dataset.s));
  el.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { const id = b.dataset.go; openSubject(subjOfChap(id)); chapTab = 'fiche'; push(() => Chapter(id)); });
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
        box.innerHTML = `<p class="fok">Merci ${esc(name)}, ton message a bien été envoyé !</p><button class="btn ghost full" id="fbagain">Envoyer un autre message</button>`;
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
const SUBJ_TITLE = { fr: 'le français', hg: "l'histoire-géo", pc: 'la physique-chimie', ses: 'les SES', snt: 'la SNT', svt: 'les SVT', emc: "l'EMC", en: "l'anglais", es: "l'espagnol" };
function dstOf(sid) { return (typeof DSTS === 'undefined' ? [] : DSTS).find(d => d.subj === sid && d.date >= todayStr()); }
function dstCard(sid) {
  const d = dstOf(sid);
  if (!d) return '';
  const n = Math.ceil((new Date(d.date + 'T08:00:00') - new Date()) / 864e5);
  const when = new Date(d.date + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  return `<section><div class="evalcard dstcard">
    <div class="eyebrow">${d.title} · ${when} · ${n <= 0 ? "aujourd'hui" : n === 1 ? 'demain' : 'dans ' + n + ' jours'}</div>
    <p>${d.pointsLabel || "Chapitres"} : ${d.points.join(' · ')}.</p>
    <button class="btn white" data-k="dst">${d.label || 'DST blanc'} · 20 questions</button>
    <div class="row gap" style="margin-top:8px"><button class="btn ghost grow" data-c="${d.chap}">Fiche de révision</button><button class="btn ghost grow" data-x="${d.chap}">Exercices corrigés</button></div>
  </div></section>`;
}
function weakChapters(chs) {
  const sc = c => { const st = chapStat(c.id); return st.a ? st.c / st.a : -1; };
  const todo = chs.filter(c => !chapStat(c.id).a);
  return (todo.length ? shuffle(todo) : [...chs].sort((a, b) => sc(a) - sc(b))).slice(0, 2);
}
function SubjectPage(id) {
  const s = SUBJECTS.find(x => x.id === id);
  if (!subjOn(s)) {
    const el = h(`<div class="page sub"><div class="topbar"><button class="back">‹ Matières</button><span>${s.name}</span><span></span></div>
      <header class="chhead"><span class="ic xl" style="--c:${s.color}">${icon(s.icon)}</span><h1>${s.name}</h1></header>
      <div class="empty">${icon('inbox')}<b>Aucun cours pour l'instant</b><p class="muted">Les cours arrivent bientôt.</p></div></div>`);
    el.querySelector('.back').onclick = goSubjects;
    return el;
  }
  const chs = s.chapters, st = streak();
  const tot = chs.reduce((t, c) => { const x = chapStat(c.id); t.a += x.a; t.c += x.c; return t; }, { a: 0, c: 0 });
  const best = (S.sbest || {})[s.id];
  const nEx = chs.reduce((n, c) => n + exosOf(c).length, 0);
  const tile = (k, ic, name, desc) => `<button class="mode" data-k="${k}"><span class="mi">${icon(ic)}</span><b>${name}</b><small>${desc}</small></button>`;
  const el = h(`<div class="page">
    <header class="hero">
      <button class="backlink" id="toSubj">‹ Matières</button>
      <div class="row between"><div><div class="hello">${s.name} · ${chs.length} chapitres</div><h1>Révise ${SUBJ_TITLE[s.id] || s.name}</h1></div>
      <div class="flame" title="Jours de révision d'affilée">${icon('flame')}${st} j</div></div>
      <div class="evalcard">
        <div class="eyebrow">Éval blanche</div>
        <p>20 questions sur tous les chapitres : QCM, questions de cours et exercices rédigés, notée sur 20.</p>
        <button class="btn white" data-k="seval">Lancer l'éval blanche · 20 questions</button>
      </div>
    </header>
    ${dstCard(s.id)}
    <section>
      <div class="stats3">
        <div><b>${chs.filter(c => chapStat(c.id).a).length}/${chs.length}</b><span>chapitres travaillés</span></div>
        <div><b>${pct(tot.c, tot.a)} %</b><span>réussite sur ${tot.a} rép.</span></div>
        <div><b>${best == null ? '—' : num(best) + '/20'}</b><span>meilleure éval</span></div>
      </div>
    </section>
    <section><h2>S'entraîner</h2>
      <div class="grid2">
        ${tile('prac', 'redo', 'Exercices', `10 exercices à rédiger, avec corrigé (${nEx} au total)`)}
        ${tile('subj', 'check', 'QCM', '15 questions sur toute la matière')}
        ${tile('rest', 'book', 'Questions de cours', '10 notions à retrouver de mémoire')}
        ${tile('weak', 'target', 'Points faibles', 'QCM sur tes chapitres les moins réussis')}
      </div>
    </section>
    <section><h2>Progression par chapitre</h2>
      <div class="list">${chs.map(c => { const x = chapStat(c.id); return `<button class="item" data-c="${c.id}"><span class="ic" style="--c:${c.color}">${c.icon}</span><span class="grow"><b>${c.short}</b><div class="bar"><i style="width:${pct(x.c, x.a)}%;background:${c.color}"></i></div></span><span class="muted">${x.a ? pct(x.c, x.a) + '%' : 'à faire'}</span></button>`; }).join('')}</div>
    </section>
    <section><button class="btn ghost full" data-k="expr">${icon('timer')}Révision express · 10 questions</button></section>
  </div>`);
  el.querySelector('#toSubj').onclick = goSubjects;
  el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => startQuiz(b.dataset.k + ':' + s.id));
  el.querySelectorAll('[data-x]').forEach(b => b.onclick = () => startQuiz('prac', b.dataset.x));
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

const normT = t => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/<[^>]+>/g, ' ').replace(/[’`]/g, "'").replace(/[^a-z0-9'%+,.;-]+/g, ' ').replace(/\s+/g, ' ').trim();
function autoCheck(q, given) {
  const g = normT(given);
  if (!g) return false;
  if (q.keys) return q.keys.some(k => { const n = normT(k); return g === n || (n.length >= 4 && g.includes(n)); });
  const bare = t => t.replace(/[,.;]/g, ' ');
  const words = bare(normT(q.answerText)).split(' ').filter(w => w.length > 3);
  if (!words.length) return false;
  const gb = bare(g);
  return words.filter(w => gb.includes(w)).length / words.length >= 0.7;
}
// Question de cours : 4 propositions, les fausses sont les réponses d'autres cartes du même chapitre.
function cardQ(c, [f, b]) {
  const others = shuffle([...new Set(c.cards.map(x => x[1]).filter(x => x !== b))]).slice(0, 3);
  if (others.length < 3) return { chap: c.id, subj: c.subj, title: 'Question de cours · ' + c.short, type: 'open', short: true, auto: true,
    prompt: `<b>${f}</b><br><small class="muted">Réponds de mémoire, puis compare avec la correction.</small>`, answerText: b, explain: b };
  return { chap: c.id, subj: c.subj, title: 'Question de cours · ' + c.short, type: 'choice',
    prompt: `<b>${f}</b><br><small class="muted">Choisis la bonne réponse.</small>`, choices: shuffle([b, ...others]), answer: b, answerText: b, explain: steps([b]) };
}
const exoQ = (c, e) => ({ chap: c.id, subj: c.subj, title: 'Exercice · ' + c.short, type: 'open', short: !!e.k, keys: e.k,
  prompt: `<b>${e.q}</b>`, answerText: e.k ? e.r : 'voir le corrigé', explain: e.r });
const exosOf = c => (typeof EXOS !== 'undefined' && EXOS[c.id]) || [];
function practiceSession(chs, n) {
  const ex = shuffle(chs.flatMap(c => exosOf(c).map(e => exoQ(c, e))));
  const cd = shuffle(chs.flatMap(c => c.cards.map(x => cardQ(c, x))));
  const nEx = Math.min(ex.length, Math.ceil(n * 0.6));
  return shuffle(ex.slice(0, nEx).concat(cd.slice(0, n - nEx)));
}
function evalSession(chs) {
  const ex = shuffle(chs.flatMap(c => exosOf(c).map(e => exoQ(c, e)))).slice(0, 5);
  const cd = shuffle(chs.flatMap(c => c.cards.map(x => cardQ(c, x)))).slice(0, 5);
  return subjSession(chs, 20 - ex.length - cd.length).concat(cd, ex);
}

// ---------- accueil ----------
function daysLeft() { const d = Math.ceil((new Date(EVAL_DATE + 'T08:00:00') - new Date()) / 864e5); return d; }
function Home() {
  const st = streak();
  const el = h(`<div class="page">
    <header class="hero">
      <button class="backlink" id="toSubj">‹ Matières</button>
      <div class="row between"><div><div class="hello">Maths 2nde</div><h1>Révise tes maths</h1></div>
      <div class="flame" title="Jours de révision d'affilée">${icon('flame')}${st} j</div></div>
      <div class="evalcard">
        <div class="eyebrow">Éval blanche</div>
        <p>20 questions sur tous les chapitres, exercices et QCM, notée sur 20.</p>
        <button class="btn white" id="goEval">Lancer l'éval blanche · 20 questions</button>
      </div>
    </header>
    <section>
      <div class="stats3">
        <div><b>${S.xp}</b><span>XP</span></div>
        <div><b>${pct(S.correct, S.answered)} %</b><span>réussite sur ${S.answered} rép.</span></div>
        <div><b>${S.bestEval === null ? '—' : S.bestEval + '/20'}</b><span>meilleure éval</span></div>
      </div>
    </section>
    <section><h2>Exercices par thème</h2>
      <div class="grid2">
        ${modeCard('graph')}${modeCard('image')}${modeCard('intervalles')}${modeCard('calcul')}
      </div>
    </section>
    <section><h2>Progression par chapitre</h2>
      <div class="list">${CHAPTERS.map(c => { const s = chapStat(c.id); return `<button class="item" data-c="${c.id}"><span class="ic" style="--c:${c.color}">${c.icon}</span><span class="grow"><b>${c.short}</b><div class="bar"><i style="width:${pct(s.c, s.a)}%;background:${c.color}"></i></div></span><span class="muted">${s.a ? pct(s.c, s.a) + '%' : 'à faire'}</span></button>`; }).join('')}</div>
    </section>
    <section><button class="btn ghost full" id="express">${icon('timer')}Révision express · 10 questions</button></section>
  </div>`);
  el.querySelector('#toSubj').onclick = goSubjects;
  el.querySelector('#goEval').onclick = () => startQuiz('evalall');
  el.querySelector('#express').onclick = () => startQuiz('express');
  el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => startQuiz(b.dataset.m));
  el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => push(() => Chapter(b.dataset.c)));
  return el;
}
function modeCard(id) {
  const m = MODES[id];
  return `<button class="mode" data-m="${id}" style="--c:${m.color}"><span class="mi">${icon(m.icon)}</span><b>${m.name}</b><small>${m.desc}</small></button>`;
}

// ---------- cours ----------
function Cours() {
  const el = h(`<div class="page"><header class="plain"><h1>Cours</h1><p class="muted">Fiches, cartes mémo et vidéos d'Yvan Monka</p></header>
    <div class="list big">${CHAPTERS.map((c, i) => `<button class="item" data-c="${c.id}"><span class="ic" style="--c:${c.color}">${c.icon}</span><span class="grow"><small class="muted">Chapitre ${i + 1}</small><b>${c.title}</b></span><span class="chev">›</span></button>`).join('')}</div></div>`);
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
    <header class="chhead" style="--c:${c.color}"><span class="ic xl" style="--c:${c.color}">${c.icon}</span><h1>${c.title}</h1></header>
    <div class="seg">${segs.map(([k, l]) => `<button data-k="${k}" class="${chapTab === k ? 'on' : ''}">${l}</button>`).join('')}</div>
    <div id="cbody"></div>
    <div class="sticky">${c.subj ? `<div class="row gap"><button class="btn ghost grow" id="prac">Exercices</button><button class="btn grow" id="train">QCM</button></div>` : `<button class="btn full" id="train">S'entraîner sur ce chapitre</button>`}</div>
  </div>`);
  el.querySelector('.back').onclick = () => pop();
  el.querySelector('#train').onclick = () => startQuiz(null, id);
  if (c.subj) el.querySelector('#prac').onclick = () => startQuiz('prac', id);
  el.querySelectorAll('.seg button').forEach(b => b.onclick = () => { chapTab = b.dataset.k; render(); });
  const body = el.querySelector('#cbody');
  if (chapTab === 'fiche') {
    body.innerHTML = `<article class="course">${c.html}</article>`;
    body.querySelectorAll('.demo-graph').forEach(d => d.innerHTML = demoGraph(d.dataset.demo));
  } else if (chapTab === 'cartes') body.appendChild(Cards(c));
  else body.innerHTML = `<div class="videos">${c.videos.map(v => `<a class="video" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener"><img loading="lazy" src="https://i.ytimg.com/vi/${v.id}/mqdefault.jpg" alt=""><span><b>${v.t}</b><small>${v.by || 'Yvan Monka'} · ${v.d}</small></span></a>`).join('')}</div>`;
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
    <div class="row gap"><button class="btn ghost grow" id="again">À revoir</button><button class="btn grow" id="know">Je savais</button></div></div>`);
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
    <button class="mode wide" data-m="evalall"><span class="mi">${icon('clipboard')}</span><span><b>${MODES.evalall.name}</b><small>${MODES.evalall.desc} · noté sur 20</small></span></button>
    <button class="mode wide" data-m="eval"><span class="mi">${icon('clipboard')}</span><span><b>Éval blanche fonctions et intervalles</b><small>${MODES.eval.desc} · noté sur 20</small></span></button>
    <button class="mode wide" data-m="eval2"><span class="mi">${icon('clipboard')}</span><span><b>Éval blanche n°2</b><small>${MODES.eval2.desc} · noté sur 20</small></span></button>
    <h2>Fonctions</h2>
    <button class="mode wide" data-m="fonctions"><span class="mi">${icon('fn')}</span><span><b>${MODES.fonctions.name}</b><small>${MODES.fonctions.desc}</small></span></button>
    <div class="grid2" style="margin-top:12px">${modeCard('graph')}${modeCard('image')}</div>
    <h2>Le reste du programme</h2><div class="grid2">${modeCard('intervalles')}${modeCard('nombres')}${modeCard('calcul')}${modeCard('qcm')}</div>
    <h2>Pour aller plus loin</h2>
    <button class="mode wide" data-m="evalhard"><span class="mi">${icon('award')}</span><span><b>${MODES.evalhard.name}</b><small>${MODES.evalhard.desc} · noté sur 20</small></span></button>
    <button class="mode wide" data-m="hard"><span class="mi">${icon('peak')}</span><span><b>${MODES.hard.name}</b><small>${MODES.hard.desc}</small></span></button>
    <h2>Tout mélangé</h2>
    <div class="grid2">${modeCard('marathon')}${modeCard('express')}</div>
    <div class="grid2" style="margin-top:12px"><button class="mode" id="mist"><span class="mi">${icon('redo')}</span><b>Mes erreurs</b><small>${S.mistakes.length} question${S.mistakes.length > 1 ? 's' : ''} à revoir</small></button></div>
    <div class="tip"><b>Astuce saisie</b> : pour un ensemble de solutions, sépare par « ; » (ex : −2 ; 3). Pour un intervalle, utilise les touches [ ] ; ∞ ∪ sous la zone de réponse.</div>
  </div>`);
  el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => startQuiz(b.dataset.m));
  el.querySelector('#mist').onclick = () => startQuiz('mistakes');
  return el;
}

// ---------- quiz ----------
function startQuiz(mode, chap, replace) {
  let qs;
  const [kind, sid] = (mode || '').split(':');
  const sub = sid ? SUBJECTS.find(s => s.id === sid) : null;
  const ch = chap ? findChap(chap) : null;
  if (mode === 'mistakes') qs = shuffle(S.mistakes).slice(0, 10).map(m => JSON.parse(m));
  else if (sub) {
    const C = sub.chapters, rest = n => shuffle(C.flatMap(c => c.cards.map(x => cardQ(c, x)))).slice(0, n);
    qs = kind === 'prac' ? practiceSession(C, 10) : kind === 'seval' ? evalSession(C) : kind === 'dst' ? evalSession((dstOf(sub.id) || { chaps: [] }).chaps.map(findChap).filter(Boolean)) : kind === 'rest' ? rest(10)
      : kind === 'weak' ? subjSession(weakChapters(C), 10)
      : kind === 'expr' ? shuffle(subjSession(C, 5).concat(rest(3), shuffle(C.flatMap(c => exosOf(c).map(e => exoQ(c, e)))).slice(0, 2)))
      : subjSession(C, 15);
  }
  else if (ch && ch.subj) qs = mode === 'prac' ? practiceSession([ch], 8) : subjSession([ch], 10);
  else qs = buildSession(mode, chap);
  if (!qs.length) { alert("Bravo, tu n'as plus aucune erreur à revoir."); if (replace) popTo(stack.length - 1); return; }
  const title = ch ? ch.short + (mode === 'prac' ? ' · exercices' : '') : mode === 'mistakes' ? 'Mes erreurs' : sub ? ({ dst: ((dstOf(sub.id) || {}).label || 'DST blanc') + ' · ', seval: 'Éval blanche · ', prac: 'Exercices · ', rest: 'Questions de cours · ', weak: 'Points faibles · ', expr: 'Express · ' }[kind] || 'QCM · ') + sub.name : MODES[mode].name;
  const run = { mode, chap, qs, i: 0, score: 0, results: [], title };
  quizDirty = false;
  if (replace) { stack[stack.length - 1] = () => Quiz(run); render(); window.scrollTo(0, 0); } else push(() => Quiz(run));
}
function Quiz(run) {
  const q = run.qs[run.i];
  const el = h(`<div class="page quiz">
    <div class="qtop"><button class="x" aria-label="Quitter la série">${icon('x')}</button><div class="bar grow"><i style="width:${100 * run.i / run.qs.length}%"></i></div><span class="muted">${run.i + 1}/${run.qs.length}</span></div>
    <div class="qcard">
      <div class="qtag${q.hard ? ' hard' : ''}">${q.hard ? 'Difficile · ' : ''}${q.title}</div>
      <div class="qprompt">${q.prompt}</div>
      ${q.graph ? `<div class="gwrap">${q.graph}</div>` : ''}
      ${q.method ? `<details class="method"><summary>Méthode : comment faire ?</summary>${q.method}</details>` : ''}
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
      <div class="fbh">${ok ? icon('ok') + 'Bonne réponse' : icon('ko') + 'Pas tout à fait'}</div>
      ${ok || (q.type === 'open' && !q.short) ? '' : `<div class="fbans">Bonne réponse : <b>${q.answerText}</b></div>`}
      ${!ok && diag ? `<div class="diag"><b>Ton erreur :</b> ${diag}</div>` : ''}
      <div class="fbt">${q.type === 'open' ? 'Corrigé' : 'Correction détaillée'}</div>
      <div class="fbx">${q.explain}</div>
      ${q.explainGraph ? `<div class="gwrap">${q.explainGraph}</div>` : ''}
      ${!ok && q.method ? `<details class="method" open><summary>La méthode à retenir</summary>${q.method}</details>` : ''}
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
  } else if (q.type === 'open') {
    ans.innerHTML = q.short
      ? `<div class="inputrow"><input id="inp" autocomplete="off" spellcheck="false" enterkeyhint="done" placeholder="Ta réponse"></div><button class="btn full" id="ok" style="margin-top:14px">Valider</button>`
      : `<div class="inputrow"><textarea id="inp" rows="7" placeholder="Rédige ta réponse ici (au brouillon si tu préfères), puis affiche le corrigé."></textarea></div><button class="btn full" id="ok" style="margin-top:14px">Voir le corrigé</button>`;
    const inp = ans.querySelector('#inp');
    const submit = () => {
      if (done) return;
      if (q.short && !inp.value.trim()) { inp.classList.add('shake'); setTimeout(() => inp.classList.remove('shake'), 400); return; }
      const given = inp.value.trim() || '(rédigé au brouillon)';
      inp.disabled = true; ans.querySelector('#ok').remove();
      if ((q.keys || q.auto) && autoCheck(q, given)) { inp.classList.add('good'); finish(true, given); return; }
      const fb = el.querySelector('#fb');
      fb.innerHTML = `<div class="feedback"><div class="fbt">${q.short ? 'Réponse attendue' : 'Corrigé'}</div><div class="fbx">${q.explain}</div>
        <p class="muted">Compare honnêtement avec ta réponse.</p>
        <div class="row gap"><button class="btn ghost grow" id="ko">À revoir</button><button class="btn grow" id="yes">J'avais bon</button></div></div>`;
      fb.querySelector('#yes').onclick = () => { inp.classList.add('good'); finish(true, given); };
      fb.querySelector('#ko').onclick = () => { inp.classList.add('bad'); finish(false, given); };
      setTimeout(() => fb.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    };
    ans.querySelector('#ok').onclick = submit;
    if (q.short) inp.onkeydown = e => { if (e.key === 'Enter') submit(); };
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
      rb.innerHTML = r === '' ? '' : r === null ? 'Écriture non reconnue — utilise les touches ci-dessous' : 'Je lis : <b>' + r + '</b>';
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
  const graded = ['eval', 'eval2', 'evalhard', 'evalall'].includes(run.mode) || /^(seval|dst):/.test(run.mode || '');
  if ((run.mode || '').startsWith('seval:')) { const k = run.mode.slice(6); S.sbest = S.sbest || {}; S.sbest[k] = Math.max(S.sbest[k] ?? 0, note); save(); }
  if (['eval', 'eval2', 'evalhard', 'evalall'].includes(run.mode)) { S.bestEval = Math.max(S.bestEval ?? 0, note); S.evals.push({ d: todayStr(), note }); save(); }
  const msg = note >= 16 ? 'Excellent, tu es prêt(e).' : note >= 12 ? 'Bien joué. Revois tes erreurs.' : note >= 8 ? "C'est en progrès, refais une série." : 'Relis les fiches puis réessaie.';
  const wrong = run.results.filter(r => !r.ok);
  const el = h(`<div class="page result">
    <div class="ring" style="--p:${100 * sc / n}"><div><b>${graded ? num(note) + '/20' : sc + '/' + n}</b><small>${run.title}</small></div></div>
    <h1 class="center">${msg}</h1>
    <p class="center muted">+${sc * 10} XP · ${pct(sc, n)}% de bonnes réponses</p>
    ${wrong.length ? `<h2>À revoir (${wrong.length})</h2><div class="review">${wrong.map(r => `<details><summary>${r.q.title}</summary><div class="qprompt">${r.q.prompt}</div><p>Ta réponse : <s>${r.given}</s><br>Bonne réponse : <b>${r.q.answerText}</b></p>${r.diag ? `<div class="diag">${r.diag}</div>` : ''}<div class="fbx">${r.q.explain}</div>${r.q.method ? `<details class="method"><summary>La méthode à retenir</summary>${r.q.method}</details>` : ''}${r.q.explainGraph ? `<div class="gwrap">${r.q.explainGraph}</div>` : ''}</details>`).join('')}</div>` : '<p class="center">Aucune erreur, parfait.</p>'}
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
    <div class="stats3"><div><b>${streak()}</b><span>jours de suite</span></div><div><b>${S.answered}</b><span>questions</span></div><div><b>${known}/${total}</b><span>cartes sues</span></div></div>
    <h2>Réussite par chapitre</h2>
    <div class="list">${CHAPTERS.map(c => { const s = chapStat(c.id); return `<div class="item"><span class="ic" style="--c:${c.color}">${c.icon}</span><span class="grow"><b>${c.short}</b><div class="bar"><i style="width:${pct(s.c, s.a)}%;background:${c.color}"></i></div></span><span class="muted">${s.c}/${s.a}</span></div>`; }).join('')}</div>
    <h2>Éval blanches</h2>
    <div class="list">${S.evals.length ? S.evals.slice(-6).reverse().map(e => `<div class="item"><span class="grow">${e.d.split('-').reverse().join('/')}</span><b>${num(e.note)}/20</b></div>`).join('') : '<p class="muted">Pas encore d\'éval blanche.</p>'}</div>
    <h2>Badges</h2>
    <div class="badges">${badges().map(b => `<div class="badge ${b.ok ? 'on' : ''}"><span>${icon(b.i)}</span><small>${b.t}</small></div>`).join('')}</div>
    <button class="btn ghost full danger" id="reset">Réinitialiser ma progression</button>
  </div>`);
  el.querySelector('#reset').onclick = () => { if (confirm('Tout effacer ?')) { S = fresh(); save(); render(); } };
  return el;
}
function badges() {
  const g = chapStat('graph'), f = chapStat('fonctions');
  return [
    { i: 'play', t: 'Première série', ok: S.answered >= 1 },
    { i: 'line', t: '10 exos graphiques', ok: g.c >= 10 },
    { i: 'target', t: '10 images/antéc.', ok: f.c >= 10 },
    { i: 'clipboard', t: 'Éval ≥ 10/20', ok: (S.bestEval ?? 0) >= 10 },
    { i: 'award', t: 'Éval ≥ 16/20', ok: (S.bestEval ?? 0) >= 16 },
    { i: 'ok', t: '100 questions', ok: S.answered >= 100 },
  ];
}

render();
loadAgenda();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
