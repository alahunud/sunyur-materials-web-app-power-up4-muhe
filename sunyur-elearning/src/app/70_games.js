/* Games hub: Think Lab, Argument Builder, Design Detective, Word Pairs, 60-second Sprint */
const GLESSON = { track: [], code: 'G', u: { id: 'g' }, ui: 0 };
const WR = (q, o) => Object.assign({ t: 'write', q }, o);
const GX = () => (ST.gx || (ST.gx = { pairs: {}, sprint: 0, detect: {}, arg: {} }));
const TL = { cat: 'all', i: 0 };
let GTIMER = 0;
const gameCleanup = () => { clearInterval(GTIMER); GTIMER = 0; };

function indexGames() {
  SYD.think.forEach(c => c.items.forEach((it, i) => { it.id = 'G.' + c.cat + '.' + i; it.set = { lesson: GLESSON, ng: false }; it.cat = c.cat; ITEMS[it.id] = it; }));
}
const thinkAll = () => SYD.think.reduce((a, c) => a.concat(c.items), []);
function thinkStats(list) { let s = 0, d = 0; list.forEach(it => { if (resolved(it.id)) { d++; s += IS(it.id).sc || 0; } }); return { s, d, n: list.length }; }
function brainPoints() {
  const g = GX(); const th = thinkStats(thinkAll());
  const det = Object.values(g.detect).reduce((a, b) => a + b, 0);
  const arg = SYD.args.filter(a => resolved('G.arg.' + a.id + '.own')).length;
  return Math.round(th.s * 2 + det * 2 + arg * 10 + Math.floor((g.sprint || 0) / 20));
}
function gameProgress() {
  const pts = $('#tl-pts'); if (pts) { const st = thinkStats(thinkAll()); pts.textContent = t('g.pts', { n: Math.round(st.s * 2) }); }
  const dots = $('#tl-dots'); if (dots) dots.innerHTML = thinkDots();
  const ab = $('#ab-root'); if (ab && AB.t != null && document.activeElement && !document.activeElement.closest('textarea')) arguRefresh();
}

/* ── hub ── */
function gcard(href, ic, tone, title, desc, status, isNew) {
  return `<a class="gcard card ${tone}" href="#${href}"><span class="gi">${ico(ic)}</span>${isNew ? `<span class="sticker gnew">${t('g.new')}</span>` : ''}<h3>${title}</h3><p>${desc}</p><span class="gst">${status}</span></a>`;
}
function vGames() {
  const g = GX(); const th = thinkStats(thinkAll()); const det = Object.keys(g.detect).length;
  const argn = SYD.args.filter(a => resolved('G.arg.' + a.id + '.own')).length; const pb = g.pairs;
  const best = Object.keys(pb).length ? t('g.best', { n: Math.min.apply(null, Object.values(pb)) + ' ' + t('p.moves').toLowerCase() }) : t('g.play');
  const un = gameUnlocked();
  return `<div class="wrap page"><div class="grid" style="gap:.6rem"><p class="eyebrow">${t('nav.games')}</p><h1 class="h-xl">${t('g.title')}</h1><p class="lead">${t('g.lead')}</p>
    <p class="row"><span class="sticker" style="background:var(--teal)">${t('g.points')}: ${brainPoints()}</span></p></div>
    <div class="grid gcards">
      ${gcard('game-think', 'bulb', 'teal', t('g.think.t'), t('g.think.d'), t('g.done', { d: th.d, n: th.n }), true)}
      ${gcard('game-argue', 'pencil', 'amber', t('g.argue.t'), t('g.argue.d'), t('g.done', { d: argn, n: SYD.args.length }), true)}
      ${gcard('game-detect', 'search', 'verm', t('g.detect.t'), t('g.detect.d'), t('g.done', { d: det, n: SYD.detect.length }), true)}
      ${gcard('game-pairs', 'grid', 'orange', t('g.pairs.t'), t('g.pairs.d'), best)}
      ${gcard('game-sprint', 'clock', 'blush', t('g.sprint.t'), t('g.sprint.d'), g.sprint ? t('g.best', { n: g.sprint }) : t('g.play'))}
      ${gcard('arcade', 'game', 'mint', t('g.brawl.t'), t('g.brawl.d'), un ? t('state.unlocked') : ST.game.used ? t('state.locked') : t('state.free'))}
    </div></div>`;
}
const backBtn = () => `<div><a class="btn sm ghost" href="#games">${ico('left', 'flip')}${t('g.back')}</a></div>`;

/* ── Think Lab ── */
function thinkDots() {
  const list = SYD.think.filter(c => TL.cat === 'all' || c.cat === TL.cat).reduce((a, c) => a.concat(c.items), []);
  return list.map((it, i) => `<button type="button" class="dot${resolved(it.id) ? ' ok' : ''}${i === TL.i ? ' cur' : ''}" data-act="tlgo" data-i="${i}" aria-label="${i + 1}">${i + 1}</button>`).join('');
}
function vThink() {
  const list = SYD.think.filter(c => TL.cat === 'all' || c.cat === TL.cat).reduce((a, c) => a.concat(c.items), []);
  if (TL.i >= list.length) TL.i = 0; const it = list[TL.i]; const cat = SYD.think.find(c => c.cat === it.cat);
  const st = thinkStats(thinkAll()); const all = list.every(x => resolved(x.id));
  const chips = `<button type="button" class="chip${TL.cat === 'all' ? ' on' : ''}" data-act="tlcat" data-c="all">${t('g.cat.all')}</button>` + SYD.think.map(c => { const s = thinkStats(c.items); return `<button type="button" class="chip${TL.cat === c.cat ? ' on' : ''}" data-act="tlcat" data-c="${c.cat}">${esc(tl(c.title))} ${s.d}/${s.n}</button>`; }).join('');
  return `<div class="wrap page"><div class="col grid" style="gap:1.2rem">${backBtn()}
    <div class="grid" style="gap:.5rem"><h1 class="h-xl">${t('g.think.t')}</h1><p class="lead">${t('g.think.d')}</p></div>
    <div class="row" style="gap:.4rem">${chips}</div>
    <div class="row" style="justify-content:space-between"><span class="sticker" id="tl-pts" style="background:var(--teal)">${t('g.pts', { n: Math.round(st.s * 2) })}</span><span class="muted" style="font-size:.9rem">${t('g.why')}</span></div>
    <div class="dots" id="tl-dots">${thinkDots()}</div>
    <div class="deck ${cat.tone}"><span class="sticker${cat.tone === 'blush' ? ' soft' : ''}" style="background:var(--${cat.tone === 'blush' ? 's3' : cat.tone})">${esc(tl(cat.title))}</span>${renderItem(it, TL.i + 1)}</div>
    ${all ? `<div class="donebox card"><h2 class="h-md">${t('g.finished')}</h2></div>` : ''}
    <div class="lfoot"><button type="button" class="btn ghost" data-act="tlprev"${TL.i === 0 ? ' disabled' : ''}>${ico('left', 'flip')}${t('g.prev')}</button><button type="button" class="btn" data-act="tlnext"${TL.i >= list.length - 1 ? ' disabled' : ''}>${t('g.next')}${ico('right', 'flip')}</button></div></div></div>`;
}

/* ── Argument Builder ── */
const AB = { t: null, s: null };
const PARTS = ['claim', 'reason', 'ex', 'close'];
function argItem(tid, stance, part) {
  const id = 'G.arg.' + tid + '.' + stance + '.' + part; if (ITEMS[id]) return ITEMS[id];
  const tp = SYD.args.find(a => a.id === tid); let opts;
  const src = tp[stance];
  if (part === 'close') opts = [`For these reasons, I ${stance}.`, 'The end of the paragraph is here.', 'So... I forgot what to say.'];
  else opts = src[part];
  const order = seedShuffle(3, id); const o = order.map(i => opts[i]); const a = o.indexOf(opts[0]);
  const Q = { claim: 'g.p1', reason: 'g.p2', ex: 'g.p3', close: 'g.p4' };
  const H = { claim: 'Which sentence tells us your opinion clearly?', reason: 'Which reason is about the topic, not only about you?', ex: 'Which example is specific and connected to the reason?', close: 'A good ending repeats your opinion.' };
  const X = { claim: 'A clear claim states your opinion in one full sentence.', reason: 'A strong reason is about the topic. A personal feeling or "everyone says so" is weak.', ex: 'A good example is specific: who, what or when.', close: 'The ending reminds the reader of your opinion.' };
  const it = { t: 'mcq', q: t(Q[part]), o, a, h: H[part], x: X[part], id, set: { lesson: GLESSON, ng: false }, correct: opts[0] };
  ITEMS[id] = it; return it;
}
function argOwn(tid) {
  const id = 'G.arg.' + tid + '.own'; if (ITEMS[id]) return ITEMS[id];
  const it = WR(t('g.own.p'), { min: 35, must: [['\\bbecause\\b', 'because'], ['\\bfor example\\b|\\bfor instance\\b', 'for example'], ['\\b(in conclusion|for these reasons|so|that is why|therefore)\\b', 'an ending (for these reasons, so, that is why)']], model: 'I think students should use more group work because it helps them speak. For example, in my last class I learned two new words from a classmate. That is why I believe group work is useful for everyone.' });
  it.id = id; it.set = { lesson: GLESSON, ng: false }; ITEMS[id] = it; return it;
}
function argStatus(tp) { return resolved('G.arg.' + tp.id + '.own'); }
function argBody() {
  const tp = SYD.args.find(a => a.id === AB.t);
  if (!AB.s) return `<div class="grid" style="gap:1rem"><h2 class="h-md" lang="en" dir="ltr">${esc(tp.q)}</h2><p>${t('g.stance')}</p><div class="row"><button type="button" class="btn lg" data-act="abstance" data-s="agree">${t('g.agree')}</button><button type="button" class="btn lg ghost" data-act="abstance" data-s="disagree">${t('g.disagree')}</button><button type="button" class="btn sm ghost" data-act="abback">${t('g.change')}</button></div></div>`;
  const done = []; let cur = null;
  for (const p of PARTS) { const it = argItem(tp.id, AB.s, p); if (resolved(it.id)) done.push(it.correct); else { cur = it; break; } }
  const para = done.join(' ');
  const built = `<div class="built card" lang="en" dir="ltr"><p class="eyebrow">${t(cur ? 'g.build' : 'g.para')}</p><p class="builtp">${para ? esc(para) : '…'}</p>${cur ? '' : `<div class="row"><button type="button" class="btn sm" data-act="abcopy">${ico('copy')}${t('g.copy')}</button></div>`}</div>`;
  const head = `<div class="row" style="justify-content:space-between"><h2 class="h-md" lang="en" dir="ltr">${esc(tp.q)}</h2><button type="button" class="btn sm ghost" data-act="abback">${t('g.change')}</button></div><p class="muted">${t('g.stance')} <b>${t(AB.s === 'agree' ? 'g.agree' : 'g.disagree')}</b></p>`;
  const steps = `<div class="abstep">${PARTS.map((p, i) => `<span class="${i < done.length ? 'ok' : i === done.length ? 'cur' : ''}">${i + 1}</span>`).join('')}</div>`;
  if (cur) return `<div class="grid" style="gap:1rem">${head}${steps}${built}${renderItem(cur, done.length + 1)}</div>`;
  const own = argOwn(tp.id);
  return `<div class="grid" style="gap:1rem">${head}${steps}${built}<h3 class="h-md">${t('g.own')}</h3>${renderItem(own, 0)}</div>`;
}
function arguRefresh() { const r = $('#ab-root'); if (r) r.innerHTML = argBody(); }
function vArgue() {
  const topics = SYD.args.map(a => `<button type="button" class="gcard card amber abtopic" data-act="abtopic" data-t="${a.id}"><img src="${imgSrc(a.pic)}" alt="" loading="lazy"><h3 lang="en" dir="ltr">${esc(a.q)}</h3>${argStatus(a) ? `<span class="sticker" style="background:var(--teal)">${t('g.topicdone')}</span>` : ''}</button>`).join('');
  return `<div class="wrap page"><div class="col grid" style="gap:1.2rem">${backBtn()}<div class="grid" style="gap:.5rem"><h1 class="h-xl">${t('g.argue.t')}</h1><p class="lead">${t('g.argue.d')}</p></div>
    <div id="ab-root">${AB.t == null ? `<h2 class="h-md">${t('g.pick')}</h2><div class="grid abtopics">${topics}</div>` : argBody()}</div></div></div>`;
}

/* ── Design Detective ── */
const DT = { i: 0, phase: 'find', tries: 0, hint: false, bad: false, shown: false };
const isPunct = w => /^[.,?!:;]$/.test(w);
function dtToks(d) { return d.text.split(' '); }
function dtScore() { return Object.values(GX().detect).reduce((a, b) => a + b, 0); }
function vDetect() {
  const g = GX(); const all = SYD.detect;
  if (!DT.started) { DT.started = true; const f = all.findIndex((x, i) => g.detect[i] == null); DT.i = f < 0 ? all.length : f; }
  if (DT.i >= all.length) {
    return `<div class="wrap page"><div class="col grid" style="gap:1.2rem">${backBtn()}<h1 class="h-xl">${t('g.detect.t')}</h1><div class="donebox card"><h2 class="h-md">${t('g.finished')}</h2><p>${t('d.score', { s: dtScore(), t: all.length * 2 })}</p><div class="row"><button type="button" class="btn" data-act="dtreset">${t('d.reset')}</button></div></div></div></div>`;
  }
  const d = all[DT.i]; const toks = dtToks(d); const done = DT.phase === 'done';
  const words = toks.map((w, k) => {
    if (isPunct(w)) return `<span class="pw">${esc(w)}</span>`;
    const cls = done && k === d.err ? ' fixed' : (DT.phase !== 'find' && k === d.err ? ' found' : '');
    const label = done && k === d.err ? d.fix[0] : w;
    return `<button type="button" class="tw${cls}" data-act="dtok" data-k="${k}"${DT.phase !== 'find' ? ' disabled' : ''}>${esc(label)}</button>`;
  }).join(' ');
  let ui = '';
  if (DT.phase === 'find') ui = `<p class="dtmsg">${DT.bad ? t('d.fine') : t('d.find')}</p>`;
  else if (DT.phase === 'fix') { const opts = seedShuffle(3, 'dt' + DT.i).map(j => d.fix[j]); ui = `<p class="dtmsg ok">${t('d.fix')}</p><div class="row" lang="en" dir="ltr">${opts.map(o => `<button type="button" class="btn ghost" data-act="dtfix" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>${DT.bad ? `<p class="dtmsg">${t('d.wrong')}</p>` : ''}`; }
  else ui = `<div class="fb"><div class="f-ok">${ico('check')}<span dir="auto">${DT.shown ? esc(t('d.shown', { w: toks[d.err], c: d.fix[0], why: d.why })) : esc(t('d.ok', { why: d.why }))}</span></div></div><div class="row"><button type="button" class="btn" data-act="dtnext">${t('d.next')}${ico('right', 'flip')}</button></div>`;
  const hintBox = DT.hint && !done ? `<div class="fb"><div class="f-hint">${ico('bulb')}<span lang="en" dir="ltr">${esc(d.hint)}</span></div></div>` : '';
  const acts = !done ? `<div class="row">${!DT.hint ? `<button type="button" class="btn sm ghost" data-act="dthint">${ico('bulb')}${t('d.hint')}</button>` : ''}${DT.tries > 0 ? `<button type="button" class="btn sm ghost" data-act="dtshow">${ico('eye')}${t('d.show')}</button>` : ''}</div>` : '';
  const dots = all.map((x, i) => `<span class="dot${g.detect[i] != null ? ' ok' : ''}${i === DT.i ? ' cur' : ''}">${i + 1}</span>`).join('');
  return `<div class="wrap page"><div class="col grid" style="gap:1.2rem">${backBtn()}<div class="grid" style="gap:.5rem"><h1 class="h-xl">${t('g.detect.t')}</h1><p class="lead">${t('g.detect.d')}</p></div>
    <div class="dots">${dots}</div>
    <div class="mock k-${d.kind} ${d.theme}" lang="en" dir="ltr"><div class="mock-k">${esc(d.kind)}</div><div class="mock-t">${esc(d.title)}</div><div class="mock-b">${words}</div></div>
    ${ui}${hintBox}${acts}</div></div>`;
}

/* ── Word Pairs ── */
const PR = { n: 6, cards: [], open: [], busy: false, moves: 0, matched: 0, t0: 0, over: false, secs: 0 };
function prNew(n) {
  gameCleanup(); const pool = shuffle(SYD.pics.slice()).slice(0, n); const cards = [];
  pool.forEach((p, i) => { cards.push({ id: i + 'a', pair: i, kind: 'pic', key: p[0], word: p[1] }); cards.push({ id: i + 'b', pair: i, kind: 'word', key: p[0], word: p[1] }); });
  Object.assign(PR, { n, cards: shuffle(cards), open: [], busy: false, moves: 0, matched: 0, t0: 0, over: false, secs: 0 });
}
function prGrid() {
  return PR.cards.map((c, i) => {
    const on = PR.open.includes(i) || c.done;
    const face = c.kind === 'pic' ? `<img src="${imgSrc(c.key)}" alt="" loading="eager">` : `<span lang="en" dir="ltr">${esc(c.word)}</span>`;
    return `<button type="button" class="pcd${on ? ' on' : ''}${c.done ? ' done' : ''}" data-act="prflip" data-i="${i}" aria-label="${on ? esc(c.kind === 'pic' ? c.word : c.word) : t('p.card', { n: i + 1 })}"${on ? ' aria-pressed="true"' : ''}><span class="back"></span><span class="face">${face}</span></button>`;
  }).join('');
}
function prStats() { const m = $('#pr-moves'), tm = $('#pr-time'); if (m) m.textContent = PR.moves; if (tm) tm.textContent = mmss(PR.secs); }
function vPairs() {
  if (!PR.cards.length) prNew(6);
  const best = GX().pairs[PR.n];
  const win = PR.over ? `<div class="donebox card"><h2 class="h-md">${t('p.win', { m: PR.moves })}</h2><p>${'★'.repeat(PR.moves <= PR.n + 3 ? 3 : PR.moves <= PR.n + 7 ? 2 : 1)} · ${mmss(PR.secs)}</p><div class="row"><button type="button" class="btn" data-act="prnew" data-n="${PR.n}">${t('g.again')}</button></div></div>` : '';
  return `<div class="wrap page"><div class="col grid" style="gap:1.2rem">${backBtn()}<div class="grid" style="gap:.5rem"><h1 class="h-xl">${t('g.pairs.t')}</h1><p class="lead">${t('p.tap')}</p></div>
    <div class="row" style="justify-content:space-between"><div class="seg"><button type="button" data-act="prnew" data-n="6" aria-pressed="${PR.n === 6}">${t('p.easy')}</button><button type="button" data-act="prnew" data-n="8" aria-pressed="${PR.n === 8}">${t('p.normal')}</button></div>
    <span class="sticker soft" style="background:var(--s2)">${t('p.moves')}: <b id="pr-moves">${PR.moves}</b> · ${t('p.time')}: <b id="pr-time">${mmss(PR.secs)}</b>${best ? ' · ' + t('g.best', { n: best }) : ''}</span></div>
    <div class="pgrid2 n${PR.n}" id="pr-grid">${prGrid()}</div>${win}</div></div>`;
}
function prFlip(i) {
  const c = PR.cards[i]; if (!c || c.done || PR.busy || PR.open.includes(i)) return;
  if (!PR.t0) { PR.t0 = Date.now(); GTIMER = setInterval(() => { PR.secs = Math.round((Date.now() - PR.t0) / 1000); prStats(); }, 1000); }
  PR.open.push(i); $('#pr-grid').innerHTML = prGrid();
  if (PR.open.length < 2) return;
  PR.moves++; prStats(); const [a, b] = PR.open.map(k => PR.cards[k]);
  if (a.pair === b.pair) {
    a.done = b.done = true; PR.open = []; PR.matched++; say(a.word); $('#pr-grid').innerHTML = prGrid();
    if (PR.matched === PR.n) { gameCleanup(); PR.over = true; PR.secs = Math.round((Date.now() - PR.t0) / 1000); const g = GX(); g.pairs[PR.n] = Math.min(g.pairs[PR.n] || 999, PR.moves); save(); renderView(true); }
  } else { PR.busy = true; setTimeout(() => { PR.open = []; PR.busy = false; const gr = $('#pr-grid'); if (gr) gr.innerHTML = prGrid(); }, 900); }
}

/* ── 60-second Sprint ── */
const SP = { on: false, left: 60, score: 0, streak: 0, q: null, miss: [], over: false, lock: false };
function spQuestion() {
  const useClock = Math.random() < 0.3;
  if (useClock) {
    const h = 1 + Math.floor(Math.random() * 12), m = [0, 15, 30, 45][Math.floor(Math.random() * 4)]; const tm = h + ':' + String(m).padStart(2, '0'); const ans = timeWords(tm);
    const opts = new Set([ans]); while (opts.size < 4) { const h2 = 1 + Math.floor(Math.random() * 12), m2 = [0, 15, 30, 45][Math.floor(Math.random() * 4)]; opts.add(timeWords(h2 + ':' + String(m2).padStart(2, '0'))); }
    SP.q = { kind: 'clock', tm, ans, opts: shuffle([...opts]) };
  } else {
    const p = SYD.pics[Math.floor(Math.random() * SYD.pics.length)]; const opts = new Set([p[1]]); while (opts.size < 4) opts.add(SYD.pics[Math.floor(Math.random() * SYD.pics.length)][1]);
    SP.q = { kind: 'pic', key: p[0], ans: p[1], opts: shuffle([...opts]) };
  }
}
function spBody() {
  const q = SP.q;
  const media = q.kind === 'clock' ? `<div class="spm clock">${clockSVG(q.tm, 'lg')}</div>` : `<div class="spm"><img src="${imgSrc(q.key)}" alt=""></div>`;
  return `<div class="sphud"><span class="sticker soft" style="background:var(--s4)">${t('s.score')}: <b>${SP.score}</b></span><span class="sticker soft" style="background:var(--s2)">${t('s.streak')}: <b>${SP.streak}</b></span><span class="sticker soft${SP.left <= 10 ? ' low' : ''}" style="background:var(--s3)">${t('s.left')}: <b>${SP.left}</b></span></div>
    <p class="eyebrow">${t(q.kind === 'clock' ? 's.time' : 's.what')}</p>${media}<div class="spopts" lang="en" dir="ltr">${q.opts.map(o => `<button type="button" class="btn ghost lg" data-act="spans" data-v="${esc(o)}">${esc(o)}</button>`).join('')}</div>`;
}
function vSprint() {
  const g = GX(); let body;
  if (SP.over) {
    const miss = SP.miss.filter((w, i, a) => a.indexOf(w) === i).slice(0, 8);
    body = `<div class="donebox card"><h2 class="h-md">${t('s.over')}</h2><p class="h-xl" style="font-size:3rem">${SP.score}</p><p>${g.sprint ? t('g.best', { n: g.sprint }) : ''}</p>${miss.length ? `<p class="eyebrow">${t('s.missed')}</p><div class="row" lang="en" dir="ltr">${miss.map(w => `<span class="chip">${esc(w)} ${sayBtn(w)}</span>`).join('')}</div>` : ''}<div class="row"><button type="button" class="btn lg" data-act="spstart">${t('g.again')}</button></div></div>`;
  } else if (SP.on) body = `<div id="sp-play">${spBody()}</div>`;
  else body = `<div class="card gcard sprules"><p>${t('s.rules')}</p><p>${g.sprint ? t('g.best', { n: g.sprint }) : ''}</p><div class="row"><button type="button" class="btn lg" data-act="spstart">${ico('play')}${t('g.start')}</button></div></div>`;
  return `<div class="wrap page"><div class="col grid" style="gap:1.2rem">${backBtn()}<div class="grid" style="gap:.5rem"><h1 class="h-xl">${t('g.sprint.t')}</h1><p class="lead">${t('g.sprint.d')}</p></div>${body}</div></div>`;
}
function spStart() {
  gameCleanup(); Object.assign(SP, { on: true, left: 60, score: 0, streak: 0, miss: [], over: false, lock: false }); spQuestion(); renderView(true);
  GTIMER = setInterval(() => { SP.left--; if (SP.left <= 0) spEnd(); else { const p = $('#sp-play'); if (p) { const s = $('.sphud .sticker:last-child b', p); if (s) s.textContent = SP.left; } } }, 1000);
}
function spEnd() { gameCleanup(); SP.on = false; SP.over = true; const g = GX(); if (SP.score > (g.sprint || 0)) g.sprint = SP.score; save(); renderView(true); }
function spAnswer(v, el) {
  if (SP.lock || !SP.on) return; SP.lock = true; const ok = v === SP.q.ans;
  if (ok) { SP.streak++; SP.score += 10 + Math.min(10, SP.streak * 2); } else { SP.streak = 0; SP.miss.push(SP.q.ans); }
  if (el) el.classList.add(ok ? 'ok' : 'no');
  setTimeout(() => { SP.lock = false; if (!SP.on) return; spQuestion(); const p = $('#sp-play'); if (p) p.innerHTML = spBody(); }, ok ? 280 : 650);
}

/* ── actions ── */
function gameAct(act, el) {
  switch (act) {
    case 'tlcat': TL.cat = el.dataset.c; TL.i = 0; renderView(true); return true;
    case 'tlgo': TL.i = +el.dataset.i; renderView(true); return true;
    case 'tlnext': TL.i++; renderView(true); window.scrollTo(0, 0); return true;
    case 'tlprev': TL.i = Math.max(0, TL.i - 1); renderView(true); window.scrollTo(0, 0); return true;
    case 'abtopic': AB.t = el.dataset.t; AB.s = null; arguRefresh(); renderView(true); return true;
    case 'abstance': AB.s = el.dataset.s; arguRefresh(); return true;
    case 'abback': AB.t = null; AB.s = null; renderView(true); return true;
    case 'abcopy': { const tp = SYD.args.find(a => a.id === AB.t); const para = PARTS.map(p => argItem(tp.id, AB.s, p).correct).join(' '); copyText(para, t('g.copied')); return true; }
    case 'dtok': {
      const d = SYD.detect[DT.i]; const k = +el.dataset.k;
      if (k === d.err) { DT.phase = 'fix'; DT.bad = false; } else { DT.bad = true; DT.tries++; }
      renderView(true); return true;
    }
    case 'dtfix': {
      const d = SYD.detect[DT.i];
      if (el.dataset.v === d.fix[0]) { const g = GX(); g.detect[DT.i] = (DT.tries || DT.hint || DT.wrongFix) ? 1 : 2; save(); DT.phase = 'done'; DT.bad = false; } else { DT.bad = true; DT.wrongFix = true; DT.tries++; }
      renderView(true); return true;
    }
    case 'dthint': DT.hint = true; renderView(true); return true;
    case 'dtshow': { GX().detect[DT.i] = 0; save(); DT.phase = 'done'; DT.shown = true; renderView(true); return true; }
    case 'dtnext': Object.assign(DT, { i: DT.i + 1, phase: 'find', tries: 0, hint: false, bad: false, shown: false, wrongFix: false }); renderView(true); window.scrollTo(0, 0); return true;
    case 'dtreset': { GX().detect = {}; save(); Object.assign(DT, { i: 0, started: true, phase: 'find', tries: 0, hint: false, bad: false, shown: false, wrongFix: false }); renderView(true); return true; }
    case 'prnew': prNew(+el.dataset.n); renderView(true); return true;
    case 'prflip': prFlip(+el.dataset.i); return true;
    case 'spstart': spStart(); return true;
    case 'spans': spAnswer(el.dataset.v, el); return true;
  }
  return false;
}

