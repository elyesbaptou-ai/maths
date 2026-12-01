// Compléments : courbes de SES + explications supplémentaires pour chaque chapitre.
// Chargé après subjects.js.

// ---------- graphiques offre / demande ----------
// Repère : quantités 0..10 en abscisse, prix 0..10 en ordonnée.
const SDX = q => 48 + q * 24, SDY = p => 196 - p * 17;
function sdGraph({ title, curves = [], eq = [], hl = [], notes = [], arrows = [] }) {
  const line = (c) => `<g><title>${c.tip || c.label}</title><line class="sd-${c.k}${c.dash ? ' dash' : ''}" x1="${SDX(c.q1)}" y1="${SDY(c.p1)}" x2="${SDX(c.q2)}" y2="${SDY(c.p2)}"/><text class="sd-lab sd-t${c.k}" x="${(c.start ? SDX(c.q1) : SDX(c.q2)) + (c.dx ?? 4)}" y="${(c.start ? SDY(c.p1) : SDY(c.p2)) + (c.dy ?? 4)}" text-anchor="${c.anchor || 'start'}">${c.label}</text></g>`;
  const point = e => `<g><title>${e.tip || 'Équilibre'}</title><line class="sd-guide" x1="${SDX(0)}" y1="${SDY(e.p)}" x2="${SDX(e.q)}" y2="${SDY(e.p)}"/><line class="sd-guide" x1="${SDX(e.q)}" y1="${SDY(e.p)}" x2="${SDX(e.q)}" y2="${SDY(0)}"/><circle class="sd-pt" cx="${SDX(e.q)}" cy="${SDY(e.p)}" r="4.5"/><text class="sd-ax" x="${SDX(0) - 6}" y="${SDY(e.p) + 4}" text-anchor="end">${e.pl || 'P*'}</text><text class="sd-ax" x="${SDX(e.q)}" y="${SDY(0) + 15}" text-anchor="middle">${e.ql || 'Q*'}</text></g>`;
  const band = h => `<g><title>${h.tip}</title><line class="sd-guide" x1="${SDX(0)}" y1="${SDY(h.p)}" x2="${SDX(h.qb)}" y2="${SDY(h.p)}"/><line class="sd-gap" x1="${SDX(h.qa)}" y1="${SDY(h.p)}" x2="${SDX(h.qb)}" y2="${SDY(h.p)}"/><text class="sd-ax" x="${SDX(0) - 6}" y="${SDY(h.p) + 4}" text-anchor="end">${h.pl}</text><text class="sd-note" x="${(SDX(h.qa) + SDX(h.qb)) / 2}" y="${SDY(h.p) + (h.below ? 15 : -7)}" text-anchor="middle">${h.label}</text></g>`;
  const arrow = a => `<line class="sd-arrow" x1="${SDX(a.q1)}" y1="${SDY(a.p1)}" x2="${SDX(a.q2)}" y2="${SDY(a.p2)}" marker-end="url(#sdArr)"/>`;
  const note = n => `<text class="sd-note" x="${SDX(n.q)}" y="${SDY(n.p)}" text-anchor="${n.a || 'start'}">${n.t}</text>`;
  return `<figure class="chart"><svg viewBox="0 0 310 222" role="img" aria-label="${title}">
<defs><marker id="sdArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="sd-head"/></marker><marker id="sdAx" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="sd-axhead"/></marker></defs>
<line class="sd-axis" x1="${SDX(0)}" y1="${SDY(0)}" x2="${SDX(0)}" y2="14" marker-end="url(#sdAx)"/><line class="sd-axis" x1="${SDX(0)}" y1="${SDY(0)}" x2="300" y2="${SDY(0)}" marker-end="url(#sdAx)"/>
<text class="sd-ax" x="${SDX(0) + 6}" y="16">Prix</text><text class="sd-ax" x="300" y="${SDY(0) + 22}" text-anchor="end">Quantités</text>
${hl.map(band).join('')}${curves.map(line).join('')}${eq.map(point).join('')}${arrows.map(arrow).join('')}${notes.map(note).join('')}
</svg><figcaption>${title}</figcaption></figure>`;
}
// Courbes de base : demande p = 10 − q, offre p = q.
const SD_D = { k: 'd', q1: 1, p1: 9, q2: 9, p2: 1, label: 'Demande', tip: 'Demande : décroissante', start: true, dx: 10, dy: -2 };
const SD_O = { k: 'o', q1: 1, p1: 1, q2: 9, p2: 9, label: 'Offre', tip: 'Offre : croissante', dx: -16, dy: -8 };

// ---------- diagramme en barres (une série, une couleur) ----------
function barChart({ title, rows, max, unit = ' %', source }) {
  const h = 26, top = 6, W = 310, L = 118, R = 262;
  const bars = rows.map((r, i) => { const w = Math.max(2, (R - L) * r.v / max), y = top + i * h; return `<g><title>${r.l} : ${String(r.v).replace('.', ',')}${unit}</title><text class="bc-l" x="${L - 8}" y="${y + 13}" text-anchor="end">${r.l}</text><rect class="bc-bar" x="${L}" y="${y + 2}" width="${w}" height="16" rx="4"/><text class="bc-v" x="${L + w + 6}" y="${y + 14}">${String(r.v).replace('.', ',')}${unit}</text></g>`; }).join('');
  return `<figure class="chart"><svg viewBox="0 0 ${W} ${top + rows.length * h + 4}" role="img" aria-label="${title}">${bars}</svg><figcaption>${title}${source ? ` <span>Source : ${source}</span>` : ''}</figcaption></figure>`;
}

// ---------- SES : on place les courbes dans les fiches ----------
(function addSesCharts() {
  const m = SUBJ_CHAPTERS.find(c => c.id === 'ses-marche');
  const g1 = sdGraph({ title: 'Courbe de demande : quand le prix monte, la quantité demandée baisse', curves: [SD_D], eq: [{ q: 2, p: 8, pl: '8 €', ql: '2', tip: 'Prix élevé : peu de demande' }, { q: 7, p: 3, pl: '3 €', ql: '7', tip: 'Prix bas : forte demande' }] });
  const g2 = sdGraph({ title: 'Courbe d\'offre : quand le prix monte, la quantité offerte augmente', curves: [SD_O], eq: [{ q: 2, p: 2, pl: '2 €', ql: '2', tip: 'Prix bas : peu d\'offre' }, { q: 8, p: 8, pl: '8 €', ql: '8', tip: 'Prix élevé : forte offre' }] });
  const g3 = sdGraph({ title: 'Équilibre : l\'offre et la demande se croisent en P* et Q*', curves: [SD_D, SD_O], eq: [{ q: 5, p: 5, tip: 'Équilibre : P* = 5, Q* = 5' }] });
  const g4 = sdGraph({ title: 'Déséquilibres : à 7 €, excédent d\'offre (offre 7 > demande 3), le prix baisse ; à 3 €, pénurie (demande 7 > offre 3), le prix monte', curves: [SD_D, SD_O],
    hl: [{ p: 7, qa: 3, qb: 7, pl: '7 €', label: 'excédent', tip: 'À 7 € : demande 3, offre 7' }, { p: 3, qa: 3, qb: 7, pl: '3 €', label: 'pénurie', below: true, tip: 'À 3 € : offre 3, demande 7' }],
    arrows: [{ q1: 9.4, p1: 7, q2: 9.4, p2: 5.4 }, { q1: 9.4, p1: 3, q2: 9.4, p2: 4.6 }] });
  const g5 = sdGraph({ title: 'Taxe sur le producteur : l\'offre (pointillés) recule vers la gauche, prix ↑ et quantité ↓', curves: [SD_D, SD_O, { k: 'o', dash: true, q1: 0, p1: 2, q2: 7, p2: 9, label: 'Offre 2', tip: 'Offre après la taxe', anchor: 'end', dx: -6, dy: 4 }],
    eq: [{ q: 5, p: 5, pl: 'P1', ql: 'Q1', tip: 'Avant : P1 = 5, Q1 = 5' }, { q: 4, p: 6, pl: 'P2', ql: 'Q2', tip: 'Après : P2 = 6, Q2 = 4' }], arrows: [{ q1: 6.6, p1: 6.6, q2: 5.6, p2: 7.4 }] });
  const g6 = sdGraph({ title: 'Subvention : l\'offre (pointillés) avance vers la droite, prix ↓ et quantité ↑', curves: [SD_D, SD_O, { k: 'o', dash: true, q1: 3, p1: 1, q2: 10, p2: 8, label: 'Offre 2', tip: 'Offre après la subvention', start: true, dx: 8, dy: 4 }],
    eq: [{ q: 5, p: 5, pl: 'P1', ql: 'Q1', tip: 'Avant : P1 = 5, Q1 = 5' }, { q: 6, p: 4, pl: 'P2', ql: 'Q2', tip: 'Après : P2 = 4, Q2 = 6' }], arrows: [{ q1: 6, p1: 6.4, q2: 7.1, p2: 5.6 }] });
  m.html = m.html
    .replace('<li><b>Offre</b> (vendeurs)', g1 + '<li><b>Offre</b> (vendeurs)')
    .replace('<h3>3. L\'équilibre du marché</h3>', g2 + '<h3>3. L\'équilibre du marché</h3>' + g3)
    .replace('<p>C\'est un mécanisme d\'<b>autorégulation</b>', g4 + '<p>C\'est un mécanisme d\'<b>autorégulation</b>')
    .replace(/(<h3>4\. Taxe et subvention<\/h3>[\s\S]*?<\/table>)/, '$1' + g5 + g6);

  const s = SUBJ_CHAPTERS.find(c => c.id === 'ses-socia');
  const b1 = barChart({ title: 'Surpoids ou obésité selon la catégorie sociale (2024)', max: 60, source: 'cours (doc. 8 bis)', rows: [{ l: 'Cadres', v: 41.2 }, { l: 'Prof. intermédiaires', v: 46.1 }, { l: 'Employés', v: 47.3 }, { l: 'Ouvriers', v: 53.5 }] });
  const b2 = barChart({ title: 'Part de femmes selon la spécialité chirurgicale', max: 70, source: 'cours (doc. 5)', rows: [{ l: 'Gynécologie', v: 62.8 }, { l: 'Chirurgie générale', v: 36.3 }, { l: 'Vasculaire', v: 29.2 }, { l: 'Neurochirurgie', v: 23.2 }, { l: 'Orthopédie', v: 10.1 }] });
  const b3 = barChart({ title: 'Score moyen en compréhension de l\'écrit à 15 ans (PISA)', max: 600, unit: '', source: 'cours (doc. 9 ter)', rows: [{ l: 'Élèves favorisés', v: 530 }, { l: 'Élèves défavorisés', v: 460 }] });
  s.html = s.html
    .replace('<p>Chirurgie très genrée', b2 + '<p>Chirurgie très genrée')
    .replace('<li><b>École</b>', b1 + '<li><b>École</b>')
    .replace('<li><b>Groupe de pairs</b>', b3 + '<li><b>Groupe de pairs</b>');
})();

// ---------- explications supplémentaires ----------
const EXTRA = {};

EXTRA['ses-socia'] = {
  add: `
<h3>Pour bien comprendre</h3>
<p><b>Comment la socialisation se fait-elle ?</b> De trois façons qui se combinent :</p>
<ul><li><b>Par inculcation</b> : on t'apprend explicitement une règle (« dis merci », « fais tes devoirs »), avec récompenses et sanctions.</li>
<li><b>Par imprégnation</b> : tu reproduis sans t'en rendre compte ce que tu vois autour de toi (façon de parler, goûts, manières de table).</li>
<li><b>Par interaction</b> : tu t'ajustes aux réactions des autres (moqueries, compliments des pairs).</li></ul>
${B('ex', '<b>Lire un pourcentage correctement</b> : « 53,5 % des ouvriers sont en surpoids ou obèses » se lit : <b>sur 100 ouvriers, environ 53 ou 54 sont en surpoids ou obèses</b>. Ce n\'est pas « 53,5 % des personnes en surpoids sont ouvrières ». Pour comparer : 53,5 − 41,2 = <b>12,3 points de pourcentage</b> d\'écart avec les cadres.')}
${B('warn', '<b>Erreur fréquente</b> : dire que la socialisation « détermine » tout. Elle crée des <b>tendances</b>, pas des destins : une fille peut devenir chirurgienne orthopédiste, un enfant d\'ouvrier peut faire de longues études. On parle de <b>probabilités</b> plus ou moins fortes selon le milieu.')}
<p><b>Norme ou valeur ?</b> La <b>valeur</b> est l'idéal (la politesse, l'égalité, la réussite) ; la <b>norme</b> est la règle concrète qui en découle (dire bonjour, ne pas couper la parole). Une même valeur peut donner des normes différentes selon les sociétés.</p>`,
  cards: [['Socialisation par imprégnation', 'On reproduit sans s\'en rendre compte ce que l\'on voit autour de soi'], ['Point de pourcentage', 'Écart entre deux pourcentages : 53,5 % − 41,2 % = 12,3 points']],
  qcm: [
    { q: 'Un enfant qui reprend sans s\'en rendre compte les expressions de ses parents est socialisé par :', o: ['imprégnation', 'inculcation', 'sanction', 'contrainte légale'], a: 0, e: 'Il imite sans qu\'on lui ait appris explicitement.' },
    { q: '« Dire bonjour en entrant » est :', o: ['une norme', 'une valeur', 'un fait biologique', 'une loi pénale'], a: 0, e: 'C\'est une règle concrète, qui découle de la valeur de politesse.' },
    { q: 'Entre 41,2 % et 53,5 %, l\'écart est de :', o: ['12,3 points de pourcentage', '12,3 %', '30 %', '94,7 points'], a: 0, e: 'On soustrait deux pourcentages : on obtient des points.' },
  ],
};

EXTRA['ses-marche'] = {
  add: `
<h3>Pour bien comprendre</h3>
<p><b>Pourquoi la demande baisse-t-elle quand le prix monte ?</b> Avec le même budget, on peut en acheter moins, et on se tourne vers des produits de remplacement (des <b>substituts</b>). <b>Pourquoi l'offre augmente-t-elle ?</b> Un prix plus élevé rend la production plus rentable : les entreprises produisent plus et de nouvelles arrivent sur le marché.</p>
${B('def', '<b>Se déplacer sur la courbe ou déplacer la courbe ?</b><br>• Si <b>seul le prix change</b>, on se déplace <b>le long</b> de la courbe.<br>• Si <b>autre chose change</b> (revenus, mode, coût de production, taxe, météo…), c\'est <b>toute la courbe</b> qui se déplace.')}
${sdGraph({ title: 'Les revenus augmentent : la demande (pointillés) se déplace vers la droite, prix ↑ et quantité ↑', curves: [SD_D, SD_O, { k: 'd', dash: true, q1: 3, p1: 9, q2: 10, p2: 2, label: 'Demande 2', tip: 'Demande après la hausse des revenus', anchor: 'end', dx: 0, dy: -10 }], eq: [{ q: 5, p: 5, pl: 'P1', ql: 'Q1' }, { q: 6, p: 6, pl: 'P2', ql: 'Q2' }], arrows: [{ q1: 3.2, p1: 6.8, q2: 4.6, p2: 6.8 }] })}
${B('ex', '<b>Méthode pour un exercice de graphique</b> : 1) Quelle courbe bouge (offre ou demande) ? 2) Dans quel sens (gauche = moins, droite = plus) ? 3) Trace la nouvelle courbe. 4) Lis le nouveau prix et la nouvelle quantité d\'équilibre et compare-les aux anciens.')}
<table class="tbl"><tr><th>Événement</th><th>Courbe</th><th>Prix</th><th>Quantité</th></tr>
<tr><td>Hausse des revenus</td><td>demande → droite</td><td>↑</td><td>↑</td></tr>
<tr><td>Le produit passe de mode</td><td>demande → gauche</td><td>↓</td><td>↓</td></tr>
<tr><td>Hausse du coût des matières premières</td><td>offre → gauche</td><td>↑</td><td>↓</td></tr>
<tr><td>Nouvelle machine plus efficace</td><td>offre → droite</td><td>↓</td><td>↑</td></tr></table>`,
  cards: [['Mouvement le long de la courbe', 'Seul le prix du bien change'], ['Déplacement de la courbe', 'Un autre facteur change : revenus, coûts, mode, taxe…'], ['Substitut', 'Produit qui peut en remplacer un autre (beurre / margarine)']],
  qcm: [
    { q: 'Les revenus des ménages augmentent. La courbe de demande :', o: ['se déplace vers la droite', 'se déplace vers la gauche', 'ne bouge pas', 'devient croissante'], a: 0, e: 'À chaque prix, on demande plus : prix et quantité d\'équilibre augmentent.' },
    { q: 'Le prix du pétrole (matière première) monte. Pour l\'essence :', o: ['l\'offre recule, le prix monte', 'la demande monte, le prix baisse', 'rien ne change', 'l\'offre avance, le prix baisse'], a: 0, e: 'Produire coûte plus cher : l\'offre se déplace vers la gauche.' },
    { q: 'Si seul le prix d\'un bien change, on :', o: ['se déplace le long de la courbe', 'déplace toute la courbe', 'change d\'équilibre sans raison', 'supprime la demande'], a: 0, e: 'Les déplacements de courbe viennent des autres facteurs.' },
    { q: 'Une nouvelle technologie rend la production moins chère. Le prix d\'équilibre :', o: ['baisse', 'monte', 'reste identique', 'devient nul'], a: 0, e: 'L\'offre se déplace vers la droite.' },
  ],
};

EXTRA['fr-belami'] = {
  add: `
<h3>Les personnages à connaître</h3>
<table class="tbl"><tr><th>Personnage</th><th>Rôle</th></tr>
<tr><td>Georges Duroy</td><td>le héros arriviste, devenu « Du Roy de Cantel »</td></tr>
<tr><td>Charles Forestier</td><td>ancien camarade de régiment, journaliste, lui ouvre la porte du journal ; meurt malade</td></tr>
<tr><td>Madeleine Forestier</td><td>femme intelligente qui écrit les articles ; épouse Duroy après la mort de Forestier</td></tr>
<tr><td>Clotilde de Marelle</td><td>maîtresse fidèle de Duroy ; sa fille Laurine le surnomme Bel-Ami</td></tr>
<tr><td>M. Walter</td><td>directeur de <i>La Vie française</i>, homme d'affaires</td></tr>
<tr><td>Mme Walter / Suzanne</td><td>la femme du patron, séduite puis délaissée / sa fille, épousée à la fin</td></tr>
<tr><td>Laroche-Mathieu</td><td>député devenu ministre grâce à l'affaire du Maroc</td></tr></table>
<h3>Exemple de paragraphe argumenté</h3>
${B('ex', '<i>Bel-Ami</i>, publié par Maupassant en 1885, dresse le portrait d\'une société corrompue. <b>D\'abord</b>, la presse y est au service de l\'argent : <i>La Vie française</i> n\'a été fondée que pour soutenir les opérations de bourse de Walter, et l\'affaire du Maroc lui permet de s\'enrichir pendant que Laroche-Mathieu devient ministre. <b>Ensuite</b>, la réussite ne récompense pas le mérite : Duroy, qui écrit mal, doit ses articles à Madeleine et son ascension aux femmes qu\'il séduit, appliquant le conseil de Forestier : « c\'est encore par elles qu\'on arrive le plus vite ». <b>Ainsi</b>, la réussite fulgurante de Duroy révèle une société où règnent le paraître, l\'argent et la manipulation.')}
<p><b>Le réalisme</b> : le romancier veut représenter fidèlement la société de son temps (lieux réels de Paris, milieux sociaux précis, argent, détails concrets). Maupassant fut le disciple de Flaubert.</p>`,
  cards: [['Charles Forestier', 'Ancien camarade de Duroy qui le fait entrer au journal'], ['Réalisme', 'Mouvement qui veut représenter fidèlement la société de son temps']],
  qcm: [
    { q: 'Qui écrit en réalité une grande partie des articles de Duroy ?', o: ['Madeleine', 'Clotilde', 'Suzanne', 'Walter'], a: 0, e: 'Elle les rédigeait déjà pour Forestier.' },
    { q: 'Maupassant a été le disciple de :', o: ['Flaubert', 'Voltaire', 'Malraux', 'Racine'], a: 0, e: 'Flaubert, maître du réalisme, l\'a formé à l\'écriture.' },
    { q: 'Le réalisme cherche à :', o: ['représenter fidèlement la société', 'raconter des contes de fées', 'écrire uniquement en vers', 'parler du futur'], a: 0, e: 'Lieux réels, milieux sociaux, argent, détails concrets.' },
  ],
};

EXTRA['fr-grumberg'] = {
  add: `
<h3>Les personnages</h3>
<table class="tbl"><tr><th>Personnage</th><th>Ce qu'il représente</th></tr>
<tr><td>La pauvre bûcheronne</td><td>l'amour inconditionnel, le don de soi</td></tr>
<tr><td>Le pauvre bûcheron</td><td>les préjugés, puis le courage : chacun peut changer</td></tr>
<tr><td>Le père des jumeaux</td><td>l'amour parental : un geste à la fois abandon et sauvetage</td></tr>
<tr><td>L'homme à la tête cassée</td><td>l'altruisme</td></tr>
<tr><td>Rose (la petite fille)</td><td>la vie, l'espoir, la transmission</td></tr></table>
<h3>Le conte détourné</h3>
<ul><li><b>Codes du conte</b> repris : « Il était une fois », la forêt, des personnages sans nom (types), une morale implicite.</li>
<li><b>Détournés</b> : le conte sert à raconter un fait historique tragique, la Shoah. Le merveilleux est remplacé par l'horreur réelle, que l'on devine par des <b>allusions</b>.</li>
<li><b>Registres</b> : <b>tragique</b> (la mort inévitable), <b>pathétique</b> (émouvoir), <b>ironique</b> (moquer l'antisémitisme en montrant son absurdité).</li></ul>
${B('ex', '<b>Pourquoi des allusions plutôt que des descriptions ?</b> Grumberg ne nomme jamais Auschwitz : « un endroit dont on ne revient pas ». Ce détour rend l\'horreur plus forte, car le lecteur comprend lui-même, et montre que l\'extermination dépasse les mots (on parle d\'<b>indicible</b>).')}`,
  cards: [['Registre pathétique', 'Cherche à émouvoir le lecteur, à susciter la pitié'], ['Indicible', 'Ce qu\'on ne peut pas exprimer avec des mots']],
  qcm: [
    { q: 'L\'homme à la tête cassée représente :', o: ['l\'altruisme', 'l\'antisémitisme', 'la cupidité', 'la lâcheté'], a: 0, e: 'Il aide la bûcheronne à sauver l\'enfant.' },
    { q: 'Le registre qui cherche à émouvoir est :', o: ['pathétique', 'comique', 'épique', 'didactique'], a: 0, e: 'Il suscite la pitié et la compassion.' },
    { q: 'Quel code du conte Grumberg reprend-il ?', o: ['« Il était une fois » et la forêt', 'des dialogues en vers', 'un narrateur extraterrestre', 'une fin heureuse pour tous'], a: 0, e: 'Il reprend les codes pour mieux les détourner.' },
  ],
};

EXTRA['fr-khadra'] = {
  add: `
<h3>Le contexte : Cuba</h3>
<ul><li><b>1959</b> : révolution menée par <b>Fidel Castro</b>, qui instaure un régime communiste à parti unique.</li>
<li>Les <b>États-Unis</b> imposent un <b>embargo</b> économique (à partir de 1962).</li>
<li>Années 1990 : après la chute de l'URSS, grave crise économique (la « période spéciale »).</li>
<li><b>2008</b> : Raúl Castro succède à son frère et ouvre un peu l'économie au privé. C'est ce Cuba qui change que découvre Don Fuego.</li></ul>
<h3>Lire un roman et en faire une fiche</h3>
<ol><li><b>Repères</b> : auteur, date, genre, lieu, époque, narrateur.</li>
<li><b>Résumé</b> en 5 à 8 lignes : situation initiale, élément déclencheur, péripéties, fin.</li>
<li><b>Personnages</b> : qui sont-ils, comment évoluent-ils ?</li>
<li><b>Thèmes</b> et <b>sens du titre</b>.</li>
<li><b>Une ou deux citations</b> recopiées avec la page.</li>
<li><b>Ton avis argumenté</b>.</li></ol>`,
  cards: [['Révolution cubaine', '1959, Fidel Castro'], ['Embargo', 'Interdiction de commercer imposée par les États-Unis à Cuba (dès 1962)']],
  qcm: [
    { q: 'La révolution cubaine de Fidel Castro a lieu en :', o: ['1959', '1789', '1917', '2008'], a: 0, e: 'Elle instaure un régime communiste.' },
    { q: 'Que décident les États-Unis contre Cuba à partir de 1962 ?', o: ['Un embargo économique', 'Une alliance militaire', 'L\'annexion de l\'île', 'L\'ouverture des frontières'], a: 0, e: 'L\'interdiction de commercer pèse sur l\'économie cubaine.' },
    { q: 'Dans une fiche de lecture, l\'élément déclencheur est :', o: ['l\'événement qui lance l\'histoire', 'la dernière page', 'le nom de l\'éditeur', 'la morale'], a: 0, e: 'Il rompt la situation initiale.' },
  ],
};

EXTRA['fr-alamo'] = {
  add: `
<h3>Le fort Alamo historique</h3>
<p>En <b>1836</b>, pendant la révolution du Texas contre le Mexique, environ 200 défenseurs texans (dont <b>Davy Crockett</b>) résistent dans la mission fortifiée d'Alamo à l'armée mexicaine, beaucoup plus nombreuse. Ils sont tous tués, mais « <i>Remember the Alamo</i> » devient un cri de ralliement. Le fort est devenu le symbole d'une <b>résistance héroïque et désespérée</b>.</p>
<h3>L'absurde en littérature</h3>
<ul><li>L'absurde montre un monde sans logique, où les situations n'ont pas de sens ou dérapent.</li>
<li>Au théâtre : Ionesco (<i>La Cantatrice chauve</i>, 1950), Beckett (<i>En attendant Godot</i>).</li>
<li>Chez Fabcaro, l'absurde naît du <b>quotidien</b> : une situation banale qui part en vrille, racontée avec le plus grand sérieux.</li></ul>
${B('ex', '<b>Analyser un passage drôle</b> : repère 1) la situation de départ (banale), 2) le décalage (ce qui devient absurde ou exagéré), 3) le procédé (ironie, hyperbole, répétition, chute inattendue), 4) l\'effet : rire, mais aussi critique de nos habitudes ou mélancolie.')}`,
  cards: [['Davy Crockett', 'Un des défenseurs du fort Alamo (1836)'], ['Théâtre de l\'absurde', 'Ionesco, Beckett : un monde sans logique']],
  qcm: [
    { q: 'Le siège du fort Alamo a eu lieu en :', o: ['1836', '1936', '1789', '2024'], a: 0, e: 'Pendant la révolution du Texas.' },
    { q: 'Qui est un auteur du théâtre de l\'absurde ?', o: ['Ionesco', 'Maupassant', 'Voltaire', 'Stendhal'], a: 0, e: '<i>La Cantatrice chauve</i>, 1950.' },
    { q: 'Chez Fabcaro, l\'absurde naît surtout :', o: ['du quotidien qui dérape', 'de la guerre', 'des dieux', 'de la science-fiction'], a: 0, e: 'Une situation banale racontée avec sérieux.' },
  ],
};

EXTRA['fr-roman'] = {
  add: `
<h3>Le roman du XVIIIe au XXIe siècle</h3>
<table class="tbl"><tr><th>Siècle</th><th>Mouvements, formes</th><th>Auteurs</th></tr>
<tr><td>XVIIIe</td><td>Lumières : conte philosophique, roman épistolaire (par lettres)</td><td>Voltaire, Montesquieu, Diderot</td></tr>
<tr><td>XIXe</td><td>romantisme, <b>réalisme</b>, <b>naturalisme</b></td><td>Hugo, Balzac, Stendhal, Flaubert, Maupassant, Zola</td></tr>
<tr><td>XXe</td><td>roman de l'engagement, de l'absurde, nouveau roman</td><td>Proust, Malraux, Camus, Sartre</td></tr>
<tr><td>XXIe</td><td>récits de soi, retour de l'Histoire, humour</td><td>Grumberg, Khadra, Fabcaro</td></tr></table>
<h3>Les outils de l'analyse du récit</h3>
<ul><li><b>Auteur ≠ narrateur</b> : l'auteur est la personne réelle ; le narrateur est la voix qui raconte (interne au récit ou non).</li>
<li><b>Temps du récit</b> : le <b>passé simple</b> pour les actions de premier plan, l'<b>imparfait</b> pour le décor, les descriptions et les habitudes.</li>
<li><b>Ordre</b> : <b>analepse</b> (retour en arrière), <b>prolepse</b> (anticipation).</li>
<li><b>Rythme</b> : <b>scène</b> (temps du récit ≈ temps de l'histoire, dialogues), <b>sommaire</b> (résumé rapide), <b>ellipse</b> (on saute une période), <b>pause</b> (description).</li></ul>
${B('ex', 'Dans <i>Bel-Ami</i>, « Trois ans plus tard… » serait une <b>ellipse</b> ; la description de Paris étouffant dans l\'incipit est une <b>pause</b> ; le dialogue avec Forestier est une <b>scène</b>.')}`,
  cards: [['Analepse / prolepse', 'Retour en arrière / anticipation'], ['Ellipse', 'Période de l\'histoire passée sous silence'], ['Imparfait / passé simple', 'Arrière-plan et descriptions / actions de premier plan']],
  qcm: [
    { q: 'Un retour en arrière dans un récit s\'appelle :', o: ['une analepse', 'une prolepse', 'une ellipse', 'une pause'], a: 0, e: 'La prolepse est une anticipation.' },
    { q: 'Le temps des actions de premier plan dans un récit au passé est :', o: ['le passé simple', 'l\'imparfait', 'le futur', 'le conditionnel'], a: 0, e: 'L\'imparfait sert au décor et aux descriptions.' },
    { q: 'Zola et Maupassant appartiennent au :', o: ['XIXe siècle (réalisme, naturalisme)', 'XVIIIe siècle', 'XXIe siècle', 'Moyen Âge'], a: 0, e: 'Le naturalisme prolonge le réalisme.' },
    { q: 'L\'auteur et le narrateur :', o: ['ne sont pas la même chose', 'sont toujours la même personne', 'n\'existent pas dans un roman', 'sont toujours des personnages'], a: 0, e: 'L\'auteur est réel, le narrateur est une voix du texte.' },
  ],
};

EXTRA['fr-langue'] = {
  add: `
<h3>Les fonctions dans la phrase</h3>
<table class="tbl"><tr><th>Fonction</th><th>Question</th><th>Exemple</th></tr>
<tr><td>Sujet</td><td>qui fait l'action ?</td><td><u>Duroy</u> marche.</td></tr>
<tr><td>COD</td><td>verbe + quoi / qui ?</td><td>Il séduit <u>Suzanne</u>.</td></tr>
<tr><td>COI</td><td>verbe + à / de quoi ?</td><td>Il pense <u>à la fortune</u>.</td></tr>
<tr><td>Attribut du sujet</td><td>après être, sembler, devenir…</td><td>Il devient <u>riche</u>.</td></tr>
<tr><td>Complément circonstanciel</td><td>où, quand, comment, pourquoi ?</td><td>Il sort <u>le soir</u>.</td></tr></table>
<h3>Les valeurs du présent</h3>
<ul><li><b>D'énonciation</b> : ce qui se passe au moment où l'on parle (« Je lis »).</li>
<li><b>De vérité générale</b> : toujours vrai (« Le monde est aux forts »).</li>
<li><b>D'habitude</b> : « Tous les soirs, il sort ».</li>
<li><b>De narration</b> (présent historique) : raconte une action passée pour la rendre vivante.</li></ul>
${B('ex', '<b>Les conjonctions de subordination</b> introduisent une subordonnée circonstancielle : <b>quand</b>, lorsque (temps), <b>parce que</b>, puisque (cause), <b>si</b> (condition), <b>bien que</b> (concession), <b>pour que</b> (but), si bien que (conséquence).')}`,
  cards: [['COD / COI', 'Complément sans préposition / avec préposition (à, de)'], ['Présent de vérité générale', 'Énonce une vérité toujours valable'], ['Conjonction de subordination', 'Mot qui introduit une subordonnée (quand, parce que, si…)']],
  qcm: [
    { q: 'Dans « Il pense à la fortune », « à la fortune » est :', o: ['COI', 'COD', 'sujet', 'attribut'], a: 0, e: 'Il est introduit par la préposition « à ».' },
    { q: '« Le monde est aux forts » est un présent :', o: ['de vérité générale', 'd\'énonciation', 'de narration', 'd\'habitude'], a: 0, e: 'Il présente une idée comme toujours vraie.' },
    { q: 'Dans « Il devient riche », « riche » est :', o: ['attribut du sujet', 'COD', 'complément circonstanciel', 'sujet'], a: 0, e: 'Après un verbe d\'état (devenir).' },
    { q: '« Bien que » exprime :', o: ['la concession', 'la cause', 'le temps', 'le but'], a: 0, e: '« Bien qu\'il soit pauvre, il rêve de fortune. »' },
  ],
};

EXTRA['fr-figures'] = {
  add: `
<h3>D'autres figures à connaître</h3>
<table class="tbl"><tr><th>Figure</th><th>Définition</th><th>Exemple</th></tr>
<tr><td><b>Chiasme</b></td><td>structure en miroir A B / B A</td><td>Il faut manger pour vivre et non vivre pour manger.</td></tr>
<tr><td><b>Accumulation</b></td><td>suite de mots de même nature</td><td>soins, attentes, galanteries, soupirs, cadeaux</td></tr>
<tr><td><b>Antiphrase</b></td><td>dire le contraire (ironie)</td><td>« Quel temps magnifique ! » sous la pluie</td></tr>
<tr><td><b>Métonymie</b></td><td>désigner une chose par une autre qui lui est liée</td><td>boire un verre (= son contenu)</td></tr>
<tr><td><b>Allitération</b></td><td>répétition d'un son consonne</td><td>Pour qui sont ces serpents qui sifflent sur vos têtes ?</td></tr>
<tr><td><b>Assonance</b></td><td>répétition d'un son voyelle</td><td>Tout m'afflige et me nuit et conspire à me nuire</td></tr></table>
${B('ex', '<b>Rédiger une analyse</b> : « Dans la phrase “il la séduisait, la captivait, la conquérait”, la <b>gradation</b> des trois verbes montre que Duroy avance par étapes vers son but : la séduction devient une conquête militaire. Le lecteur comprend que Suzanne n\'est qu\'une proie. » → citation + figure + effet + interprétation.')}`,
  cards: [['Chiasme', 'Structure en miroir A B / B A'], ['Allitération / assonance', 'Répétition d\'un son consonne / voyelle'], ['Métonymie', 'Désigner une chose par une autre qui lui est liée (« boire un verre »)']],
  qcm: [
    { q: '« Il faut manger pour vivre et non vivre pour manger » :', o: ['chiasme', 'oxymore', 'litote', 'hyperbole'], a: 0, e: 'Structure en miroir : manger / vivre / vivre / manger.' },
    { q: '« Pour qui sont ces serpents qui sifflent sur vos têtes ? » : la répétition du son [s] est :', o: ['une allitération', 'une assonance', 'une anaphore', 'une litote'], a: 0, e: 'Son consonne répété : allitération.' },
    { q: '« Boire un verre » est :', o: ['une métonymie', 'une métaphore', 'une hyperbole', 'un chiasme'], a: 0, e: 'Le contenant désigne le contenu.' },
  ],
};

EXTRA['hg-period'] = {
  add: `
<h3>Méthode : trouver le siècle d'une date</h3>
${B('prop', '<b>Après J.-C.</b> : on enlève les deux derniers chiffres et on ajoute 1. 1515 → 15 + 1 = <b>XVIe siècle</b>. Attention aux années rondes : 1800 appartient au <b>XVIIIe</b> siècle (1701-1800).<br><b>Avant J.-C.</b> : même calcul, mais on compte à rebours. −490 → <b>Ve siècle av. J.-C.</b>. Plus le nombre est grand, plus c\'est ancien.')}
<ul><li>Il n'y a <b>pas d'année 0</b> : on passe de −1 à 1.</li>
<li>Durée entre −490 et 2026 : 490 + 2026 − 1 = 2515 ans (on retire 1 car pas d'année 0).</li>
<li>Un <b>millénaire</b> = 1000 ans ; le IIIe millénaire a commencé en 2001.</li></ul>
${B('ex', '<b>Chiffres romains</b> : I = 1, V = 5, X = 10, L = 50, C = 100. Un symbole plus petit placé avant se soustrait : IV = 4, IX = 9, XIV = 14, XIX = 19, XXI = 21.')}`,
  cards: [['Siècle de 1515', 'XVIe siècle'], ['Siècle de l\'année 1800', 'XVIIIe siècle (1701-1800)'], ['Année 0', 'Elle n\'existe pas : on passe de −1 à 1']],
  qcm: [
    { q: 'L\'année 1453 appartient au :', o: ['XVe siècle', 'XIVe siècle', 'XVIe siècle', 'XIIIe siècle'], a: 0, e: '14 + 1 = 15.' },
    { q: 'L\'année 1900 appartient au :', o: ['XIXe siècle', 'XXe siècle', 'XVIIIe siècle', 'XXIe siècle'], a: 0, e: 'Le XIXe siècle va de 1801 à 1900.' },
    { q: 'XIX en chiffres arabes :', o: ['19', '21', '11', '9'], a: 0, e: 'X + IX = 10 + 9.' },
    { q: 'L\'année −490 (Marathon) est au :', o: ['Ve siècle av. J.-C.', 'IVe siècle av. J.-C.', 'Ve siècle apr. J.-C.', 'XLIXe siècle'], a: 0, e: '4 + 1 = 5, avant J.-C.' },
  ],
};

EXTRA['hg-athenes'] = {
  add: `
<h3>Pour bien comprendre la démocratie athénienne</h3>
<ul><li><b>Démocratie directe</b> : les citoyens votent eux-mêmes les lois à l'Ecclésia, sur la colline de la Pnyx. Aujourd'hui, en France, la démocratie est surtout <b>représentative</b> (on élit des députés).</li>
<li><b>Tirage au sort</b> : la plupart des charges (Boulè, juges de l'Héliée, archontes) sont tirées au sort, car tout citoyen est jugé capable. Seuls les postes techniques comme les <b>stratèges</b> sont élus.</li>
<li><b>Ostracisme</b> : chaque année, les citoyens peuvent écrire sur un tesson de poterie (<i>ostrakon</i>) le nom d'un homme jugé dangereux ; s'il y a assez de votes, il est exilé 10 ans.</li>
<li><b>Une minorité</b> : au Ve siècle, environ 40 000 citoyens pour une population de l'Attique estimée à 250 000-300 000 habitants.</li></ul>
${B('ex', '<b>Comparer hier et aujourd\'hui</b> : <b>points communs</b> : vote, égalité devant la loi, débats publics, tribunaux populaires (jurys d\'assises). <b>Différences</b> : à Athènes, femmes, esclaves et étrangers sont exclus ; aujourd\'hui le suffrage est universel ; la démocratie actuelle est représentative.')}`,
  cards: [['Démocratie directe / représentative', 'Les citoyens votent eux-mêmes les lois / ils élisent des représentants'], ['Ostracisme', 'Vote pour exiler 10 ans un citoyen jugé dangereux'], ['Pnyx', 'Colline où se réunit l\'Ecclésia']],
  qcm: [
    { q: 'À Athènes, la plupart des magistratures sont attribuées :', o: ['par tirage au sort', 'par héritage', 'par le roi', 'par concours'], a: 0, e: 'Seuls les stratèges sont élus.' },
    { q: 'L\'ostracisme permet :', o: ['d\'exiler 10 ans un citoyen jugé dangereux', 'de condamner à mort', 'd\'élire les stratèges', 'de libérer un esclave'], a: 0, e: 'On vote sur un tesson de poterie (ostrakon).' },
    { q: 'La démocratie athénienne est :', o: ['directe', 'représentative', 'une monarchie', 'une dictature'], a: 0, e: 'Les citoyens votent eux-mêmes les lois.' },
  ],
};

EXTRA['hg-rome'] = {
  add: `
<h3>De la République à l'Empire</h3>
<ul><li><b>La République</b> (509-27 av. J.-C.) : le pouvoir est partagé entre des <b>magistrats</b> élus pour un an (2 <b>consuls</b>), le <b>Sénat</b> (anciens magistrats) et les assemblées du peuple. Au Ier siècle av. J.-C., les guerres civiles l'affaiblissent (César assassiné en 44 av. J.-C.).</li>
<li><b>Le Principat d'Auguste</b> : il garde les apparences de la République mais concentre tous les pouvoirs : commandement des armées (<i>imperium</i>), puissance tribunicienne (droit de veto, inviolabilité), grand pontife (chef de la religion), titre de <i>princeps</i> (premier des citoyens).</li></ul>
<h3>Les héritages de Rome</h3>
<ul><li><b>Langue</b> : le latin, ancêtre du français, de l'italien, de l'espagnol.</li>
<li><b>Droit</b> : le droit romain inspire notre droit (code civil).</li>
<li><b>Ville et architecture</b> : forum, arènes, aqueducs, routes ; nos villes gardent souvent le plan romain.</li>
<li><b>Christianisme</b> : devenu religion de l'Empire, il se diffuse dans tout l'Occident.</li></ul>
${B('def', '<b>Romanisation</b> : adoption par les peuples conquis de la culture romaine (langue, mode de vie, architecture, citoyenneté, religion).')}`,
  cards: [['Consuls', 'Deux magistrats élus pour un an sous la République'], ['Princeps', '« Premier des citoyens » : titre d\'Auguste'], ['Romanisation', 'Adoption de la culture romaine par les peuples conquis']],
  qcm: [
    { q: 'Sous la République romaine, les consuls sont :', o: ['2 magistrats élus pour un an', 'des rois héréditaires', 'des prêtres', 'des esclaves'], a: 0, e: 'Le pouvoir est partagé et limité dans le temps.' },
    { q: 'Auguste se fait appeler princeps, c\'est-à-dire :', o: ['premier des citoyens', 'roi', 'dieu vivant', 'consul à vie'], a: 0, e: 'Il garde les apparences de la République.' },
    { q: 'La romanisation, c\'est :', o: ['l\'adoption de la culture romaine par les peuples conquis', 'la fin de l\'Empire', 'une bataille', 'la religion grecque'], a: 0, e: 'Langue, villes, citoyenneté, religion.' },
  ],
};

EXTRA['hg-medit'] = {
  add: `
<h3>Le contexte</h3>
<ul><li><b>VIIe siècle</b> : naissance de l'islam en Arabie avec Mahomet ; le monde musulman s'étend ensuite de l'Espagne à l'Inde.</li>
<li><b>1054</b> : <b>schisme</b> entre chrétiens d'Occident (catholiques, autour du pape de Rome) et d'Orient (orthodoxes, autour du patriarche de Constantinople).</li>
<li>Les cités italiennes (<b>Venise</b>, <b>Gênes</b>) dominent le commerce méditerranéen : épices, soie, sucre arrivent d'Orient.</li></ul>
<h3>Des relations paradoxales</h3>
${B('ex', '<b>Conflits</b> : croisades, Reconquista, sac de Constantinople (des chrétiens contre des chrétiens !).<br><b>Échanges</b> : commerce, traductions de savants grecs et arabes (Aristote, Avicenne, Averroès), chiffres « arabes » venus d\'Inde, papier.<br><b>Cohabitation</b> : Sicile normande, Tolède : des communautés vivent ensemble, mais de façon inégale.')}
${B('warn', '<b>Ne pas caricaturer</b> : ce n\'est ni un « choc des civilisations » permanent, ni une harmonie parfaite. Il faut montrer à la fois les guerres, les échanges et la cohabitation.')}`,
  cards: [['Schisme de 1054', 'Séparation entre catholiques (Rome) et orthodoxes (Constantinople)'], ['Venise et Gênes', 'Cités italiennes qui dominent le commerce méditerranéen']],
  qcm: [
    { q: 'Le schisme de 1054 sépare :', o: ['catholiques et orthodoxes', 'chrétiens et musulmans', 'Grecs et Romains', 'juifs et chrétiens'], a: 0, e: 'Rome et Constantinople.' },
    { q: 'Les chiffres « arabes » viennent à l\'origine :', o: ['d\'Inde', 'de Rome', 'de Grèce', 'd\'Égypte antique'], a: 0, e: 'Transmis à l\'Occident par le monde arabe.' },
    { q: 'Quelles cités dominent le commerce en Méditerranée ?', o: ['Venise et Gênes', 'Paris et Lyon', 'Athènes et Sparte', 'Tolède et Grenade'], a: 0, e: 'Elles importent épices, soie, sucre.' },
  ],
};

EXTRA['hg-risques'] = {
  add: `
<h3>Deux séismes, deux bilans</h3>
<table class="tbl"><tr><th></th><th>Haïti, janvier 2010</th><th>Japon (Tohoku), mars 2011</th></tr>
<tr><td>Magnitude</td><td>7,0</td><td>9,0 (+ tsunami)</td></tr>
<tr><td>Morts</td><td>plus de 200 000</td><td>environ 18 000</td></tr>
<tr><td>Pays</td><td>parmi les plus pauvres (IDH faible)</td><td>pays riche (IDH élevé)</td></tr>
<tr><td>Bilan</td><td>surtout <b>humain</b></td><td>surtout <b>économique</b> (+ accident nucléaire de Fukushima)</td></tr></table>
<p>Un séisme <b>beaucoup plus fort</b> au Japon a fait <b>bien moins de victimes</b> : c'est la <b>vulnérabilité</b> qui fait la différence (constructions parasismiques, alerte, secours, éducation de la population).</p>
<h3>Exemples de gestion en France</h3>
<ul><li><b>Prévision</b> : Météo-France (vigilance orange, rouge), Vigicrues.</li>
<li><b>Prévention</b> : les <b>PPR</b> (plans de prévention des risques) interdisent de construire en zone inondable ; normes parasismiques ; exercices d'évacuation (PPMS au lycée).</li>
<li><b>Gestion de crise</b> : plan ORSEC, sirènes, FR-Alert sur les téléphones.</li></ul>`,
  cards: [['Haïti 2010 vs Japon 2011', 'Séisme plus faible mais bilan humain bien plus lourd en Haïti : la vulnérabilité compte'], ['PPR', 'Plan de prévention des risques : limite la construction en zone dangereuse']],
  qcm: [
    { q: 'Pourquoi le séisme de Haïti (2010) a-t-il fait plus de morts que celui du Japon (2011), pourtant plus fort ?', o: ['Haïti est beaucoup plus vulnérable', 'Le séisme était plus fort en Haïti', 'Le Japon n\'a pas de population', 'C\'est le hasard'], a: 0, e: 'Constructions fragiles, peu de secours, IDH faible.' },
    { q: 'Interdire de construire en zone inondable relève de :', o: ['la prévention', 'la prévision', 'la résilience', 'la catastrophe'], a: 0, e: 'C\'est le rôle des PPR.' },
    { q: 'Dans un pays riche, une catastrophe provoque surtout :', o: ['des dégâts économiques très coûteux', 'un bilan humain énorme', 'aucun dégât', 'une famine'], a: 0, e: 'Les enjeux matériels sont très importants.' },
  ],
};

EXTRA['hg-methodes'] = {
  add: `
<h3>Exemples à imiter</h3>
${B('ex', '<b>Présenter un document</b> : « Ce document est un <b>extrait</b> de la <i>Vie de Périclès</i>, écrite par l\'historien grec <b>Plutarque</b> au <b>IIe siècle après J.-C.</b>, soit plus de 500 ans après les faits. Il présente l\'action de Périclès, stratège d\'Athènes au Ve siècle av. J.-C., et montre comment il utilise le trésor de la ligue de Délos. »')}
${B('ex', '<b>Introduction d\'une question problématisée</b> (« Athènes, une démocratie impérialiste ? ») : <b>accroche</b> : le Parthénon, symbole d\'Athènes, a été financé par l\'argent de ses alliés. <b>Définitions</b> : la démocratie est… ; l\'impérialisme est la domination d\'un État sur d\'autres. <b>Cadre</b> : Ve siècle av. J.-C. <b>Problématique</b> : comment la démocratie athénienne s\'appuie-t-elle sur la domination des autres cités ? <b>Plan</b> : I. Une démocratie… II. … qui domine ses alliés.')}
<p><b>Les mots de liaison utiles</b> : d'abord, ensuite, de plus, enfin ; en effet (pour justifier) ; ainsi, donc (pour conclure) ; cependant, toutefois (pour nuancer).</p>`,
  cards: [['Les 5 éléments d\'une présentation de document', 'Nature, auteur, date, source, idée générale (+ contexte)'], ['Impérialisme', 'Domination d\'un État sur d\'autres']],
  qcm: [
    { q: 'Pour nuancer une idée, on utilise :', o: ['cependant', 'en effet', 'donc', 'd\'abord'], a: 0, e: '« En effet » justifie, « donc » conclut.' },
    { q: 'Plutarque écrit la <i>Vie de Périclès</i> :', o: ['plus de 500 ans après les faits', 'pendant la vie de Périclès', 'au XXe siècle', 'avant la naissance de Périclès'], a: 0, e: 'Au IIe siècle apr. J.-C. : il faut en tenir compte dans la critique.' },
  ],
};

EXTRA['pc-mesure'] = {
  add: `
<h3>Exemples corrigés</h3>
${B('ex', '<b>Écriture scientifique</b> : 0,000 52 m = 5,2 × 10⁻⁴ m (2 c.s.) ; 34 500 g = 3,45 × 10⁴ g (3 c.s.). On décale la virgule pour avoir un seul chiffre non nul avant elle.')}
${B('ex', '<b>Calcul avec le bon nombre de c.s.</b> : ρ = m / V avec m = 15,6 g (3 c.s.) et V = 2,0 mL (2 c.s.). La calculatrice donne 7,8 → on garde <b>2 c.s.</b> : ρ = 7,8 g/mL.')}
${B('ex', '<b>Série de mesures</b> : 5 élèves mesurent une durée : 2,1 ; 2,3 ; 2,2 ; 2,4 ; 2,0 s. Moyenne = 11,0 / 5 = 2,2 s. L\'écart-type σ (calculatrice) ≈ 0,16 s, donc u = σ / √5 ≈ 0,07 s. Résultat : <b>t = (2,20 ± 0,07) s</b>.')}
${B('warn', '<b>Erreurs fréquentes</b> : recopier tous les chiffres de la calculatrice ; donner une incertitude avec plus de 2 c.s. ; ne pas mettre la valeur et l\'incertitude avec le même nombre de décimales ; oublier l\'unité.')}`,
  cards: [['0,000 52 en écriture scientifique', '5,2 × 10⁻⁴'], ['Valeur et incertitude', 'Même nombre de décimales : (2,20 ± 0,07) s']],
  qcm: [
    { q: '0,000 52 en écriture scientifique :', o: ['5,2 × 10⁻⁴', '52 × 10⁻⁵', '5,2 × 10⁴', '0,52 × 10⁻³'], a: 0, e: 'Un seul chiffre non nul avant la virgule.' },
    { q: 'm = 15,6 g et V = 2,0 mL. ρ s\'écrit :', o: ['7,8 g/mL', '7,80 g/mL', '7,800 g/mL', '8 g/mL'], a: 0, e: '2,0 a 2 c.s. : le résultat a 2 c.s.' },
    { q: 'Quelle écriture est correcte ?', o: ['t = (2,20 ± 0,07) s', 't = (2,2 ± 0,0714) s', 't = 2,2034 s', 't = (2 ± 0,07)'], a: 0, e: 'Incertitude à 1-2 c.s., mêmes décimales, unité.' },
  ],
};

EXTRA['pc-especes'] = {
  add: `
<h3>Exemples corrigés</h3>
${B('ex', '<b>Identifier un liquide</b> : 20,0 mL d\'un liquide incolore pèsent 15,8 g. ρ = 15,8 / 20,0 = <b>0,790 g/mL</b>, comme l\'éthanol (0,79 g/mL) et pas l\'eau (1,00 g/mL). Densité d = 0,790 : il flotterait sur l\'eau s\'il n\'était pas miscible.')}
${B('ex', '<b>Conversion</b> : ρ = 0,79 g/mL = 0,79 g/cm³ = 790 g/L = <b>790 kg/m³</b>. Astuce : 1 g/mL = 1 kg/L = 1000 kg/m³.')}
${B('ex', '<b>Lire une CCM</b> : le dépôt A (produit à tester) donne 2 taches, à la même hauteur que les dépôts de référence B et C. Le produit A est donc un <b>mélange</b> contenant B et C. Une seule tache = corps pur probable.')}
<p><b>Pourquoi tracer la ligne de dépôt au crayon ?</b> Le graphite ne migre pas avec l'éluant, alors que l'encre d'un stylo se séparerait et fausserait le résultat.</p>`,
  cards: [['1 g/mL en kg/m³', '1000 kg/m³'], ['CCM : 2 taches pour un dépôt', 'Le produit est un mélange de 2 espèces (au moins)']],
  qcm: [
    { q: '0,79 g/mL vaut :', o: ['790 kg/m³', '79 kg/m³', '0,79 kg/m³', '7900 kg/m³'], a: 0, e: '1 g/mL = 1000 kg/m³.' },
    { q: 'Un dépôt donne 3 taches sur la CCM. Le produit est :', o: ['un mélange', 'un corps pur', 'de l\'eau', 'impossible à dire'], a: 0, e: 'Chaque tache correspond à une espèce chimique.' },
    { q: '20,0 mL pèsent 20,0 g. Le liquide est probablement :', o: ['de l\'eau', 'de l\'éthanol', 'de l\'huile', 'du mercure'], a: 0, e: 'ρ = 1,00 g/mL.' },
  ],
};

EXTRA['pc-son'] = {
  add: `
<h3>Exemples corrigés</h3>
${B('ex', '<b>Lire un oscillogramme</b> : 3 motifs occupent 6 divisions, avec un réglage de 1 ms/div. Durée = 6 × 1 = 6 ms pour 3 motifs → T = 6 / 3 = <b>2 ms</b> = 0,002 s → f = 1 / 0,002 = <b>500 Hz</b>.')}
${B('ex', '<b>Orage</b> : on compte 6 s entre l\'éclair et le tonnerre. La lumière arrive presque instantanément ; le son parcourt d = v × t = 340 × 6 = <b>2040 m ≈ 2 km</b>.')}
${B('ex', '<b>Sonar</b> : un bateau émet un ultrason dans l\'eau (1500 m/s) ; l\'écho revient après 0,40 s. Profondeur = 1500 × 0,40 / 2 = <b>300 m</b>.')}
${B('warn', '<b>Pièges</b> : convertir les ms en s avant de calculer f ; diviser par 2 pour un écho (aller-retour) ; le son va plus vite dans les solides et les liquides que dans l\'air.')}`,
  cards: [['Sonar', 'Profondeur = v × Δt / 2 (aller-retour)'], ['2 ms en secondes', '0,002 s']],
  qcm: [
    { q: 'T = 4 ms. Quelle est la fréquence ?', o: ['250 Hz', '4 Hz', '0,25 Hz', '4000 Hz'], a: 0, e: 'f = 1 / 0,004 = 250 Hz.' },
    { q: 'Un sonar dans l\'eau (1500 m/s) reçoit l\'écho après 0,40 s. Profondeur :', o: ['300 m', '600 m', '136 m', '3750 m'], a: 0, e: '1500 × 0,40 / 2.' },
    { q: 'Le son est le plus rapide dans :', o: ['l\'acier', 'l\'air', 'l\'eau', 'le vide'], a: 0, e: '≈ 5000 m/s dans l\'acier.' },
  ],
};

EXTRA['pc-noyau'] = {
  add: `
<h3>Exemples corrigés</h3>
${B('ex', '<b>Composition du fer ⁵⁶₂₆Fe</b> : Z = 26 protons ; N = 56 − 26 = 30 neutrons ; atome neutre → 26 électrons.')}
${B('ex', '<b>Masse d\'un atome de fer</b> : m ≈ A × m<sub>nucléon</sub> = 56 × 1,67 × 10⁻²⁷ = <b>9,35 × 10⁻²⁶ kg</b>. Les électrons sont négligés (environ 2000 fois plus légers).')}
${B('ex', '<b>Charge du noyau de fer</b> : Q = Z × e = 26 × 1,602 × 10⁻¹⁹ = <b>4,17 × 10⁻¹⁸ C</b>.')}
<h3>Les ions</h3>
<ul><li>Un atome qui <b>perd</b> des électrons devient un <b>cation</b> (ion positif) : Na → Na⁺ (11 protons, 10 électrons).</li>
<li>Un atome qui <b>gagne</b> des électrons devient un <b>anion</b> (ion négatif) : Cl → Cl⁻ (17 protons, 18 électrons).</li>
<li>Le <b>noyau ne change pas</b> : seul le nombre d'électrons varie.</li></ul>`,
  cards: [['Cation / anion', 'Ion positif (a perdu des électrons) / ion négatif (en a gagné)'], ['Ion Cl⁻', '17 protons, 18 électrons']],
  qcm: [
    { q: 'L\'ion Na⁺ (Z = 11) possède :', o: ['10 électrons', '11 électrons', '12 électrons', '1 électron'], a: 0, e: 'Il a perdu un électron.' },
    { q: 'Un anion est un atome qui a :', o: ['gagné des électrons', 'perdu des électrons', 'gagné des protons', 'perdu des neutrons'], a: 0, e: 'Il devient négatif.' },
    { q: 'Combien de neutrons dans ⁵⁶₂₆Fe ?', o: ['30', '26', '56', '82'], a: 0, e: 'N = A − Z = 56 − 26.' },
  ],
};

EXTRA['pc-solutions'] = {
  add: `
<h3>Les deux protocoles à connaître</h3>
${B('prop', '<b>Préparer une solution par dissolution</b> (ex : 100,0 mL à 5,0 g/L) :<br>1) Calculer la masse : m = C<sub>m</sub> × V = 5,0 × 0,1000 = 0,50 g.<br>2) Peser 0,50 g de soluté dans une coupelle sur une balance (tarée).<br>3) L\'introduire dans une <b>fiole jaugée</b> de 100,0 mL avec un entonnoir, rincer la coupelle à l\'eau distillée.<br>4) Remplir aux ¾, boucher, agiter pour dissoudre.<br>5) Compléter jusqu\'au <b>trait de jauge</b>, boucher, agiter.')}
${B('prop', '<b>Préparer une solution par dilution</b> : prélever V<sub>mère</sub> avec une <b>pipette jaugée</b>, le verser dans la fiole jaugée, compléter avec de l\'eau jusqu\'au trait de jauge, boucher, agiter.')}
${B('warn', '<b>Ne pas confondre</b> : la <b>concentration en masse</b> C<sub>m</sub> = m<sub>soluté</sub> / V<sub>solution</sub> (en g/L) et la <b>masse volumique</b> ρ = m<sub>solution</sub> / V<sub>solution</sub>. Une eau très salée a C<sub>m</sub> ≈ 35 g/L mais ρ ≈ 1025 g/L.')}`,
  cards: [['Masse à peser pour 100,0 mL à 5,0 g/L', 'm = Cm × V = 0,50 g'], ['Concentration en masse vs masse volumique', 'Masse de soluté / V vs masse de solution / V']],
  qcm: [
    { q: 'Pour préparer 250,0 mL à 4,0 g/L, il faut peser :', o: ['1,0 g', '16 g', '62,5 g', '0,016 g'], a: 0, e: 'm = 4,0 × 0,2500 = 1,0 g.' },
    { q: 'Pour prélever précisément la solution mère, on utilise :', o: ['une pipette jaugée', 'un bécher', 'une éprouvette', 'un entonnoir'], a: 0, e: 'Puis une fiole jaugée pour la solution fille.' },
    { q: 'La concentration en masse se calcule avec :', o: ['la masse de soluté divisée par le volume de solution', 'la masse de solution divisée par son volume', 'le volume divisé par la masse', 'la masse de solvant seule'], a: 0, e: 'C\'est la masse volumique qui utilise la masse de toute la solution.' },
  ],
};

EXTRA['snt-perso'] = {
  add: `
<h3>Traces numériques et identité numérique</h3>
<ul><li><b>Traces volontaires</b> : ce que tu publies (photos, commentaires, profils).</li>
<li><b>Traces involontaires</b> : ce qui est enregistré sans que tu le voies : historique, géolocalisation, adresse IP, <b>cookies</b>.</li>
<li><b>Cookie</b> : petit fichier déposé par un site sur ton appareil pour te reconnaître (panier, connexion, publicité ciblée). Le RGPD impose de pouvoir les <b>refuser</b> aussi facilement que de les accepter.</li>
<li><b>Identité numérique</b> : l'image de toi que donnent toutes ces traces. Elle est durable : ce qui est publié peut être copié et rester des années.</li></ul>
${B('ex', '<b>Bons réflexes</b> : régler ses comptes en privé ; un mot de passe différent et long par site (gestionnaire de mots de passe) ; double authentification ; refuser les cookies inutiles ; enlever les métadonnées (GPS) des photos avant de les publier ; réfléchir avant de publier.')}`,
  cards: [['Cookie', 'Petit fichier déposé par un site pour te reconnaître'], ['Identité numérique', 'Image de soi construite par toutes ses traces en ligne']],
  qcm: [
    { q: 'Un cookie est :', o: ['un fichier déposé par un site pour te reconnaître', 'un virus', 'un mot de passe', 'une adresse IP'], a: 0, e: 'Il sert au panier, à la connexion, à la publicité.' },
    { q: 'Ton historique de navigation est une trace :', o: ['involontaire', 'volontaire', 'inexistante', 'publique par défaut'], a: 0, e: 'Il est enregistré sans action de ta part.' },
    { q: 'Quel est le meilleur réflexe pour protéger ses comptes ?', o: ['Un mot de passe différent par site + double authentification', 'Le même mot de passe partout', 'Son prénom comme mot de passe', 'Partager son mot de passe avec ses amis'], a: 0, e: 'Une fuite sur un site ne compromet pas les autres.' },
  ],
};

EXTRA['snt-traitement'] = {
  add: `
<h3>Exemple de table de données</h3>
<table class="tbl"><tr><th>chaîne</th><th>année</th><th>heure</th><th>taux_femmes</th></tr>
<tr><td>TF1</td><td>2019</td><td>20</td><td>38</td></tr>
<tr><td>Arte</td><td>2019</td><td>20</td><td>42</td></tr>
<tr><td>TF1</td><td>2019</td><td>8</td><td>45</td></tr></table>
<p>Ici, la <b>collection</b> contient 3 <b>objets</b> (les lignes), décrits par 4 <b>descripteurs</b> (les colonnes). La case « TF1 / 2019 / 20 h » a la <b>valeur</b> 38. <i>(Valeurs fictives pour l'exemple.)</i></p>
<p>Le même tableau au format <b>CSV</b> :</p>
<pre class="code">chaîne,année,heure,taux_femmes
TF1,2019,20,38
Arte,2019,20,42
TF1,2019,8,45</pre>
${B('ex', '<b>Trier</b> : ranger les lignes selon un descripteur (taux croissant). <b>Filtrer</b> : n\'afficher que les lignes qui vérifient une condition (chaîne = TF1). <b>Calculer</b> : une moyenne, un maximum sur une colonne.')}`,
  cards: [['Collection', 'Ensemble des objets d\'une table (ses lignes)'], ['Trier / filtrer', 'Ranger les lignes / n\'en garder que certaines']],
  qcm: [
    { q: 'Dans une table, une ligne correspond à :', o: ['un objet', 'un descripteur', 'un format', 'un séparateur'], a: 0, e: 'Chaque colonne est un descripteur.' },
    { q: 'Ranger les lignes par taux croissant, c\'est :', o: ['trier', 'filtrer', 'archiver', 'compresser'], a: 0, e: 'Filtrer = garder seulement certaines lignes.' },
    { q: 'Dans un CSV, la première ligne contient souvent :', o: ['les descripteurs', 'la moyenne', 'l\'adresse IP', 'rien'], a: 0, e: 'C\'est la ligne d\'en-tête.' },
  ],
};

EXTRA['snt-cloud'] = {
  add: `
<h3>Le cloud au quotidien</h3>
<ul><li><b>Stockage</b> : photos sauvegardées en ligne, Drive, OneDrive.</li>
<li><b>Logiciels en ligne</b> : messagerie web, traitement de texte en ligne, Pronote ou École Directe.</li>
<li><b>Streaming</b> : musique et vidéos stockées sur des serveurs, envoyées à la demande.</li>
<li><b>Puissance de calcul</b> : l'intelligence artificielle, les jeux en ligne tournent sur des serveurs.</li></ul>
${B('ex', '<b>La règle 3-2-1 de la sauvegarde</b> : <b>3</b> copies de ses fichiers importants, sur <b>2</b> supports différents, dont <b>1</b> hors de chez soi (par exemple dans le cloud). Une synchronisation seule n\'est pas une sauvegarde.')}
<p><b>Où sont les centres de données ?</b> Partout dans le monde, souvent près de sources d'électricité et de fraîcheur (pour le refroidissement). Le lieu compte : les lois du pays où sont stockées les données s'appliquent.</p>`,
  cards: [['Règle 3-2-1', '3 copies, 2 supports, 1 hors de chez soi']],
  qcm: [
    { q: 'La règle 3-2-1 de la sauvegarde signifie :', o: ['3 copies, 2 supports, 1 hors de chez soi', '3 mots de passe, 2 comptes, 1 ordinateur', '3 clouds payants', '3 Go, 2 To, 1 Mo'], a: 0, e: 'Pour survivre à une panne, un vol ou un incendie.' },
    { q: 'Regarder une série en streaming utilise :', o: ['des serveurs distants (cloud)', 'uniquement ton disque dur', 'aucun réseau', 'une clé USB'], a: 0, e: 'Les vidéos sont envoyées à la demande depuis des data centers.' },
  ],
};

EXTRA['snt-internet'] = {
  add: `
<h3>Comment marche Internet ?</h3>
<ul><li>Chaque machine connectée a une <b>adresse IP</b>. En IPv4 : 4 nombres de 0 à 255 (ex : 192.168.1.20). IPv6 a été créé car les adresses IPv4 ne suffisaient plus.</li>
<li>Les données sont découpées en <b>paquets</b> qui voyagent séparément, de <b>routeur</b> en routeur, chacun choisissant le chemin.</li>
<li><b>IP</b> s'occupe de l'adressage et de l'acheminement ; <b>TCP</b> vérifie que tous les paquets arrivent et les remet dans l'ordre (il redemande ceux qui sont perdus).</li>
<li>Le <b>DNS</b> est l'« annuaire » d'Internet : il traduit un nom de domaine (www.exemple.fr) en adresse IP.</li>
<li>Le Web fonctionne en <b>client / serveur</b> : ton navigateur (client) demande une page au serveur avec le protocole <b>HTTP</b> (ou HTTPS, chiffré).</li></ul>
${B('ex', '<b>Que se passe-t-il quand tu tapes une adresse ?</b> 1) Le DNS donne l\'IP du serveur. 2) Ton navigateur envoie une requête HTTP. 3) Le serveur répond avec la page, découpée en paquets TCP/IP. 4) Les paquets traversent les routeurs. 5) Ton navigateur les rassemble et affiche la page.')}`,
  cards: [['Adresse IPv4', '4 nombres de 0 à 255, ex : 192.168.1.20'], ['DNS', 'Annuaire qui traduit un nom de domaine en adresse IP'], ['TCP / IP', 'TCP : vérifie et remet dans l\'ordre les paquets / IP : adresse et achemine']],
  qcm: [
    { q: 'Le DNS sert à :', o: ['traduire un nom de domaine en adresse IP', 'chiffrer les mots de passe', 'stocker les vidéos', 'bloquer les virus'], a: 0, e: 'C\'est l\'annuaire d\'Internet.' },
    { q: 'Quelle adresse IPv4 est valide ?', o: ['192.168.1.20', '300.1.1.1', '192.168.1', 'abc.def.1.2'], a: 0, e: '4 nombres entre 0 et 255.' },
    { q: 'Le rôle de TCP est de :', o: ['vérifier que tous les paquets arrivent et les remettre dans l\'ordre', 'donner un nom aux sites', 'afficher les pages', 'fabriquer les câbles'], a: 0, e: 'IP s\'occupe de l\'acheminement.' },
    { q: 'Les données circulent sur Internet :', o: ['découpées en paquets', 'en un seul bloc', 'par courrier', 'uniquement par satellite'], a: 0, e: 'Chaque paquet peut prendre un chemin différent.' },
  ],
};

EXTRA['snt-python'] = {
  add: `
<h3>Les fonctions</h3>
<pre class="code">def aire_rectangle(longueur, largeur):
    return longueur * largeur

print(aire_rectangle(4, 3))   # 12</pre>
<p><code>def</code> crée une fonction ; ce qu'il y a entre parenthèses sont les <b>paramètres</b> ; <code>return</code> renvoie le résultat.</p>
<h3>Les listes</h3>
<pre class="code">notes = [12, 15, 9]
notes.append(17)          # ajoute à la fin
print(notes[0])           # 12 (on compte à partir de 0)
print(len(notes))         # 4
for n in notes:
    print(n)</pre>
<h3>Lire un message d'erreur</h3>
<table class="tbl"><tr><th>Erreur</th><th>Cause probable</th></tr>
<tr><td><code>SyntaxError</code></td><td>oubli de <b>:</b>, de parenthèse ou de guillemet</td></tr>
<tr><td><code>IndentationError</code></td><td>bloc mal décalé</td></tr>
<tr><td><code>NameError</code></td><td>variable mal écrite ou pas encore créée</td></tr>
<tr><td><code>TypeError</code></td><td>mélange de texte et de nombre (oubli de <code>int()</code>)</td></tr></table>`,
  cards: [['def / return', 'Créer une fonction / renvoyer son résultat'], ['notes[0]', 'Premier élément de la liste (on compte à partir de 0)'], ['NameError', 'Variable mal écrite ou pas encore créée']],
  qcm: [
    { q: 'Avec <code>notes = [12, 15, 9]</code>, que vaut <code>notes[1]</code> ?', o: ['15', '12', '9', 'une erreur'], a: 0, e: 'On compte à partir de 0.' },
    { q: 'Que renvoie <code>len([4, 8, 1, 6])</code> ?', o: ['4', '6', '19', '3'], a: 0, e: 'Le nombre d\'éléments de la liste.' },
    { q: '<code>"3" + 4</code> provoque :', o: ['une TypeError', 'le résultat 7', 'le résultat "34"', 'une NameError'], a: 0, e: 'On ne peut pas additionner un texte et un nombre.' },
    { q: 'Le mot-clé qui renvoie le résultat d\'une fonction :', o: ['return', 'print', 'def', 'input'], a: 0, e: 'print affiche, return renvoie.' },
  ],
};

EXTRA['svt-microbiote'] = {
  add: `
<h3>Bien raisonner sur une expérience</h3>
${B('def', '<b>Lot témoin</b> : lot identique au lot testé sauf pour le facteur étudié ; il sert de référence. Ex : souris axéniques sans transfert de microbiote.<br><b>Corrélation</b> : deux choses varient ensemble. <b>Causalité</b> : l\'une provoque l\'autre. Seule une <b>expérience</b> (on change un seul facteur) prouve une cause.')}
${B('ex', '<b>Exemple</b> : les personnes obèses ont un microbiote moins diversifié (corrélation). Est-ce le microbiote qui fait grossir, ou l\'alimentation qui change le microbiote ? Le <b>transfert</b> chez des souris axéniques nourries pareil montre que le microbiote <b>peut causer</b> un stockage de graisse.')}
<h3>Antibiotiques et microbiote</h3>
<ul><li>Les antibiotiques tuent les bactéries <b>pathogènes</b>, mais aussi une partie des bactéries <b>utiles</b> du microbiote → risque de dysbiose.</li>
<li>Ils sont <b>inefficaces contre les virus</b> (rhume, grippe).</li>
<li>Trop d'antibiotiques favorise les <b>bactéries résistantes</b> : « Les antibiotiques, c'est pas automatique ».</li></ul>`,
  cards: [['Lot témoin', 'Identique au lot testé sauf pour le facteur étudié'], ['Corrélation vs causalité', 'Varier ensemble vs l\'un provoque l\'autre (prouvé par expérience)'], ['Antibiotiques et virus', 'Les antibiotiques ne marchent pas contre les virus']],
  qcm: [
    { q: 'Un lot témoin sert à :', o: ['avoir une référence pour comparer', 'tester plusieurs facteurs à la fois', 'remplacer l\'expérience', 'rien'], a: 0, e: 'Seul le facteur étudié change entre témoin et lot testé.' },
    { q: 'Les antibiotiques soignent :', o: ['les infections bactériennes', 'la grippe', 'le rhume', 'toutes les maladies'], a: 0, e: 'Ils sont inefficaces contre les virus.' },
    { q: 'Deux choses qui varient ensemble montrent :', o: ['une corrélation', 'forcément une cause', 'une expérience', 'une dysbiose'], a: 0, e: 'Il faut une expérience pour prouver une cause.' },
  ],
};

EXTRA['svt-pathogenes'] = {
  add: `
<h3>Le cycle du paludisme</h3>
<ol><li>Un moustique <b>anophèle femelle</b> infecté pique un humain et injecte le parasite <i>Plasmodium</i>.</li>
<li>Le parasite se multiplie d'abord dans le <b>foie</b>, puis dans les <b>globules rouges</b>, qu'il fait éclater → <b>fièvres</b>, anémie, parfois la mort.</li>
<li>Un autre anophèle pique ce malade, aspire des parasites qui se transforment dans le moustique.</li>
<li>Le moustique peut alors contaminer une nouvelle personne.</li></ol>
${B('prop', '<b>Agir à chaque étape</b> : contre la piqûre (moustiquaires imprégnées d\'insecticide, répulsifs, vêtements longs), contre le vecteur (supprimer les eaux stagnantes où vivent les larves), contre le parasite (médicaments antipaludéens), par la vaccination (vaccins recommandés par l\'OMS depuis 2021 pour les enfants en zone à risque).')}
<p>Le paludisme reste l'une des maladies infectieuses les plus mortelles, surtout en <b>Afrique subsaharienne</b> et chez les jeunes enfants.</p>
${B('warn', '<b>Le moustique tigre</b> (<i>Aedes albopictus</i>), arrivé en France métropolitaine en 2004, est aujourd\'hui présent dans la majorité des départements. Il peut transmettre la dengue, le chikungunya et le Zika : des cas de transmission locale apparaissent chaque été.')}`,
  cards: [['Cycle du Plasmodium chez l\'humain', 'D\'abord le foie, puis les globules rouges (fièvres)'], ['Moustique tigre', 'Aedes albopictus : dengue, chikungunya, Zika ; en France depuis 2004']],
  qcm: [
    { q: 'Chez l\'humain, Plasmodium se multiplie d\'abord dans :', o: ['le foie', 'les poumons', 'le cerveau', 'l\'estomac'], a: 0, e: 'Puis dans les globules rouges.' },
    { q: 'Une moustiquaire imprégnée agit contre :', o: ['la piqûre du vecteur', 'le parasite dans le sang', 'les virus du rhume', 'les bactéries intestinales'], a: 0, e: 'Elle empêche la transmission.' },
    { q: 'Le moustique tigre peut transmettre :', o: ['la dengue', 'le paludisme', 'la tuberculose', 'le tétanos'], a: 0, e: 'Ainsi que le chikungunya et le Zika.' },
  ],
};

EXTRA['svt-procreation'] = {
  add: `
<h3>Le cycle en un tableau</h3>
<table class="tbl"><tr><th></th><th>Phase folliculaire</th><th>Ovulation</th><th>Phase lutéale</th></tr>
<tr><td>Jours</td><td>J1 → J13</td><td>≈ J14</td><td>J15 → J28</td></tr>
<tr><td>Ovaire</td><td>un follicule grandit</td><td>libération de l'ovocyte</td><td>corps jaune</td></tr>
<tr><td>Hormones</td><td>œstrogènes ↑</td><td>pic de LH</td><td>progestérone ↑</td></tr>
<tr><td>Utérus</td><td>règles puis épaississement</td><td>glaire perméable</td><td>dentelle utérine</td></tr></table>
${B('ex', '<b>Et s\'il y a fécondation ?</b> L\'embryon s\'implante dans l\'utérus (nidation) et produit une hormone, l\'<b>hCG</b>, qui maintient le corps jaune : la progestérone reste élevée, il n\'y a pas de règles. Les <b>tests de grossesse</b> détectent l\'hCG dans les urines.')}
${B('warn', '<b>Idées reçues</b> : « on ne peut pas tomber enceinte pendant les règles » → c\'est possible (les spermatozoïdes survivent plusieurs jours et les cycles varient) ; « la pilule protège des IST » → non, seul le préservatif protège.')}`,
  cards: [['hCG', 'Hormone produite par l\'embryon, qui maintient le corps jaune ; détectée par les tests de grossesse'], ['Nidation', 'Implantation de l\'embryon dans la paroi de l\'utérus']],
  qcm: [
    { q: 'Les tests de grossesse détectent :', o: ['l\'hCG', 'la LH', 'la testostérone', 'la dopamine'], a: 0, e: 'Hormone produite par l\'embryon.' },
    { q: 'En cas de grossesse, il n\'y a pas de règles car :', o: ['le corps jaune est maintenu et la progestérone reste élevée', 'les ovaires disparaissent', 'la FSH augmente fortement', 'l\'utérus se vide'], a: 0, e: 'L\'hCG maintient le corps jaune.' },
    { q: 'La pilule protège-t-elle des IST ?', o: ['Non, seul le préservatif protège', 'Oui, totalement', 'Oui, sauf du VIH', 'Seulement la pilule progestative'], a: 0, e: 'La pilule agit sur l\'ovulation, pas sur les pathogènes.' },
  ],
};

EXTRA['svt-methode'] = {
  add: `
<h3>Exemple complet</h3>
${B('ex', '<b>Problématique</b> : le microbiote intestinal peut-il faire varier la masse graisseuse ? <b>H1</b> : le microbiote influence le stockage des graisses.<br><b>Doc. 1 (protocole)</b> : teste H1 : des souris axéniques reçoivent le microbiote d\'une personne mince ou obèse, <b>même régime</b> (un seul facteur change).<br><b>Doc. 2 (résultats)</b> : la souris « obèse » gagne environ 10 % de masse grasse contre presque 0 % pour la souris « mince » : l\'écart est net. <b>Donc</b> le microbiote reçu modifie le stockage des graisses, ce que confirme le doc. 3 (après coélevage, le microbiote « mince » s\'installe et la souris perd de la graisse).<br><b>Conclusion</b> : H1 est validée : le microbiote peut causer une variation de masse graisseuse.')}`,
  qcm: [
    { q: 'Dans un raisonnement, « Doc. 1 : teste H1 » indique :', o: ['le statut du document', 'un constat chiffré', 'la conclusion', 'une erreur'], a: 0, e: 'On dit à quoi sert le document pour répondre.' },
    { q: 'Une hypothèse est validée quand :', o: ['le résultat obtenu est celui attendu si elle est vraie', 'on la répète plusieurs fois', 'le professeur l\'accepte', 'elle est écrite en premier'], a: 0, e: 'Sinon elle est invalidée.' },
  ],
};

// ---------- fusion dans les chapitres ----------
Object.entries(EXTRA).forEach(([id, x]) => {
  const c = SUBJ_CHAPTERS.find(ch => ch.id === id);
  if (!c) return;
  if (x.add) c.html += x.add;
  if (x.cards) c.cards.push(...x.cards);
  if (x.qcm) c.qcm.push(...x.qcm);
});
