/* Views, navigation, arcade (game lock), global events */
let ROUTE = { name: 'home' }, CUR = null;
const GL = { q: '', u: 0 };
const NAV = [['home', 'nav.course', 'home'], ['speak', 'nav.speak', 'mic'], ['games', 'nav.games', 'game'], ['phrasebook', 'nav.phrase', 'chat'], ['toolkit', 'nav.study', 'abc'], ['assessment', 'nav.test', 'award'], ['progress', 'nav.me', 'chart']];
const curLesson = () => (ROUTE.name === 'lesson' ? CUR : null);
const NAVMAP = { unit: 'home', lesson: 'home', mission: 'home', tourbook: 'home', arcade: 'games', glossary: 'toolkit', docs: 'progress' };
const navKey = () => (NAVMAP[ROUTE.name] || (/^game-/.test(ROUTE.name) ? 'games' : /^speak-/.test(ROUTE.name) ? 'speak' : ROUTE.name));

function brandMark() {
  let sp = ''; for (let i = 0; i < 16; i++) sp += `<path d="M24 3.5l2.2 5.2h-4.4z" fill="${i % 2 ? 'var(--verm)' : 'var(--amber)'}" transform="rotate(${i * 22.5} 24 24)"/>`;
  return `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23.5" fill="#0b0807"/>${sp}<circle cx="24" cy="24" r="13.5" fill="none" stroke="var(--teal)" stroke-width="2.2" stroke-dasharray="1.6 2.6"/><circle cx="24" cy="24" r="9" fill="var(--orange)"/><circle cx="24" cy="24" r="5.2" fill="#0b0807"/><circle cx="24" cy="24" r="2.4" fill="var(--amber)"/></svg>`;
}
function renderShell() {
  const links = NAV.map(n => `<a href="#${n[0]}" data-nav="${n[0]}">${ico(n[2])}<span>${t(n[1])}</span></a>`).join('');
  $('#shell').innerHTML = `<header class="top" id="top"><div class="wrap top-in">
    <a class="brand" href="#home" aria-label="Sunyur e-Learning Center">${brandMark()}<span lang="en" dir="ltr"><b>Sunyur</b><small>e-Learning Center</small></span></a>
    <nav class="nav" aria-label="${t('nav.course')}">${links}</nav>
    ${teachBtn()}
    <div class="tools">
      <button type="button" class="trbtn" data-act="tropen" aria-expanded="false" aria-controls="trpop" aria-label="${esc(t('tr.open'))}">${ico('search')}<span>${t('tr.ph')}</span><kbd>/</kbd></button>
      <div class="seg" role="group" aria-label="${t('ui.lang')}">${LANGS.map(l => `<button type="button" data-act="lang" data-l="${l[0]}" aria-pressed="${ST.lang === l[0]}" title="${l[2]}" lang="${l[0]}">${l[1]}</button>`).join('')}</div>
      <div class="fsz" dir="ltr" role="group" aria-label="${t('ui.textsize')}"><button type="button" class="a-s" data-act="fs" data-d="-1" aria-label="${t('ui.smaller')}" title="${t('ui.smaller')}">A−</button><output id="fs-out" aria-live="polite">${Math.round(ST.fs * 100)}%</output><button type="button" class="a-l" data-act="fs" data-d="1" aria-label="${t('ui.larger')}" title="${t('ui.larger')}">A+</button></div>
      <button type="button" class="iconbtn" data-act="prefs" aria-label="${t('ui.prefs')}" title="${t('ui.prefs')}" aria-expanded="false" aria-controls="prefs">${ico('sliders')}</button>
    </div>
    <div class="trpop" id="trpop" hidden></div>
    <div class="pop" id="prefs" hidden>
      <div><h3>${t('ui.name')}</h3><input class="search" id="nm-in" data-act="nm" value="${esc(ST.name || '')}" maxlength="24" autocomplete="off" style="width:100%"></div>
      <div><h3>${t('ui.voice')}</h3><div class="seg" role="group">${['f', 'm'].map(v => `<button type="button" data-act="voice" data-v="${v}" aria-pressed="${ST.voice === v}">${t('ui.voice.' + v)}</button>`).join('')}</div></div>
      <div><h3>${t('ui.theme')}</h3><div class="seg" role="group">${['auto', 'light', 'dark'].map(v => `<button type="button" data-act="theme" data-v="${v}" aria-pressed="${ST.theme === v}">${t('ui.theme.' + v)}</button>`).join('')}</div></div>
    </div></div><div class="band"></div></header>
  <main id="view" tabindex="-1"></main>
  <footer class="foot wrap"><p>${t('ft.note')}</p><details><summary>${t('ft.credits')}</summary><p lang="en" dir="ltr" style="margin-top:.5rem">${Object.keys(SYD.photos).map(k => esc(SYD.photos[k])).filter((v, i, a) => a.indexOf(v) === i).join(' · ')} — Unsplash</p></details><p>${t('pr.saved')}</p><p class="ver">${t('ver.updated')} <bdi dir="ltr">${SY_VERSION.at} · v${SY_VERSION.n}</bdi></p></footer>
  <nav class="tabbar" aria-label="${t('nav.course')}">${links}</nav>`;
  measureTop();
}
function measureTop() { const h = $('#top'); if (h) document.documentElement.style.setProperty('--top-h', h.offsetHeight + 'px'); }
function markNav() { const k = navKey(); $$('[data-nav]').forEach(a => { if (a.dataset.nav === k) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); }

/* ── small visuals ── */
function arcPath(cx, cy, r, a0, a1) {
  const p = a => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)];
  const s = p(a0), e = p(a1); return `M${s[0].toFixed(2)} ${s[1].toFixed(2)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${e[0].toFixed(2)} ${e[1].toFixed(2)}`;
}
function ringSVG(pct, cls = 'num') {
  return `<svg class="ring ${cls}" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="18" fill="none" stroke="var(--track)" stroke-width="5"/>${pct > 0 ? (pct >= 100 ? `<circle cx="22" cy="22" r="18" fill="none" stroke="var(--tone,var(--amber))" stroke-width="5"/>` : `<path d="${arcPath(22, 22, 18, 0, 3.6 * pct)}" fill="none" stroke="var(--tone,var(--amber))" stroke-width="5" stroke-linecap="round"/>`) : ''}<text x="22" y="26" text-anchor="middle">${pct >= 100 ? '✓' : pct + '%'}</text></svg>`;
}
function coursePct() { let d = 0, n = 0; LESSONS.forEach(l => { const p = lessonProg(l); d += p.d; n += p.n; }); return Math.floor(100 * d / n); }
function mandalaSVG() {
  let h = ''; const N = SYD.units.length, step = N > 6 ? 5.9 : 16, r0 = N > 6 ? 31 : 37, sw = N > 6 ? 5 : 11.5;
  SYD.units.forEach((u, ui) => {
    const r = r0 + ui * step, n = u.lessons.length, gap = N > 6 ? Math.max(1.6, 4.8 - ui * 0.28) : 6 - ui * 0.9, span = 360 / n - gap;
    u.lessons.forEach((l, li) => {
      const a0 = li * (360 / n) + gap / 2, p = lessonProg(l), f = p.d / p.n;
      h += `<a href="#lesson-${ui + 1}-${li + 1}"><title>${esc(t('lesson', { n: l.code }) + ' · ' + tl(l.title) + ' · ' + p.pct + '%')}</title><path d="${arcPath(100, 100, r, a0, a0 + span)}" stroke="var(--track)" stroke-width="${sw}" fill="none"/>${f > 0 ? `<path d="${arcPath(100, 100, r, a0, a0 + span * f)}" stroke="var(--c${ui + 1})" stroke-width="${sw}" fill="none"/>` : ''}</a>`;
    });
  });
  return `<svg class="mandala" viewBox="0 0 200 200" role="img" aria-label="${esc(t('pr.course') + ': ' + coursePct() + '%')}">${h}<text x="100" y="${N > 6 ? 99 : 102}" text-anchor="middle" font-size="${N > 6 ? 19 : 24}" font-weight="800" fill="currentColor">${coursePct()}%</text><text x="100" y="${N > 6 ? 111 : 116}" text-anchor="middle" font-size="${N > 6 ? 6.5 : 8.5}" font-weight="700" fill="currentColor" opacity=".75">${esc(t('pr.center'))}</text></svg>`;
}
const legendHTML = () => `<div class="legend">${SYD.units.map((u, i) => { const p = unitProg(u); return `<span><i style="background:var(--c${i + 1})"></i>${t('week', { n: i + 1 })} · ${p.d}/${p.n}</span>`; }).join('')}</div>`;
function nextLesson() { return LESSONS.find(l => lessonProg(l).pct < 100) || LESSONS[LESSONS.length - 1]; }
const lessonHref = l => `#lesson-${l.ui + 1}-${l.li + 1}`;
const missionStages = () => [1, 2, 3, 4].filter(n => ST.done['mission' + n]).length;
const bandById = id => SYD.test.bands.find(b => b.id === id) || SYD.test.bands[0];

/* ── views ── */
const TICK = [['layout', 'تخطيط', '版式'], ['colour', 'لون', '颜色'], ['font', 'خط', '字体'], ['contrast', 'تباين', '对比'], ['poster', 'ملصق', '海报'], ['sketch', 'رسم أولي', '草图'], ['deadline', 'موعد التسليم', '截止日期'], ['feedback', 'ملاحظات', '反馈'], ['draft', 'مسودة', '草稿'], ['portfolio', 'ملف الأعمال', '作品集'], ['grid', 'شبكة', '网格'], ['balance', 'توازن', '平衡'], ['texture', 'ملمس', '质感'], ['palette', 'لوحة ألوان', '调色板']];
function tickerHTML() {
  const one = TICK.map(w => `<span><b>${w[0]}</b> · <span lang="ar" dir="rtl">${w[1]}</span> · <span lang="zh">${w[2]}</span></span>`).join('<i>✦</i>') + '<i>✦</i>';
  return `<div class="ticker" dir="ltr" aria-hidden="true"><div class="tk">${one}${one}</div></div>`;
}
const homeTiles = () => (typeof PHR !== 'undefined' ? PHR.length : 0);
function vHome() {
  const nx = nextLesson(), started = LESSONS.some(l => lessonProg(l).d > 0);
  const last = ST.tests[ST.tests.length - 1];
  const unlocked = unitDone(SYD.units[0]);
  const ucard = (u, i) => { const p = unitProg(u); return `<a class="ucard card" href="#unit-${i + 1}" data-u="${i + 1}"><div class="ucard-img"><img loading="lazy" src="${imgSrc(u.img)}" alt="" style="object-position:${u.pos || 'center'}"><span class="wk">${t('week', { n: i + 1 })}</span></div><div class="ucard-b"><h3>${esc(tl(u.title))}</h3><p>${esc(tl(u.tagline))}</p><div class="meter"><i style="width:${p.pct}%"></i></div><div class="meter-l"><span>${t('lessons.count', { d: p.d, n: p.n })}</span><span>${p.pct}%</span></div></div></a>`; };
  const PARTS = [[0, 4, 'home.part1'], [4, 8, 'home.part2'], [8, 12, 'home.part3']].filter(x => SYD.units.length > x[0]);
  const units = PARTS.map(([a, b, k]) => { const us = SYD.units.slice(a, b); const d = us.reduce((n, u) => n + unitProg(u).d, 0), n = us.reduce((m, u) => m + unitProg(u).n, 0); return `<div class="grid" style="gap:.7rem"><div class="partbar"><h3>${t(k)}</h3><span>${t('lessons.count', { d, n })}</span></div><div class="grid units">${us.map((u, j) => ucard(u, a + j)).join('')}</div></div>`; }).join('');
  const tile = (href, ic, tt, d, state, lock) => `<a class="tile card" href="#${href}"><span class="ti">${ico(ic)}</span><h3>${tt}</h3><p>${d}</p><span class="state${lock ? ' lock' : ''}">${state}</span></a>`;
  return `<div class="wrap page">
    <section class="poster">
      <div class="poster-txt"><span class="sticker">${t('home.hi', { name: esc(ST.name || 'Murphy') })}</span><h1 class="h-xl">${t('home.h1')}</h1><p class="lead">${t('home.lead')}</p>
        <div class="row"><a class="btn lg" href="${lessonHref(nx)}">${t(started ? 'home.continue' : 'home.start')}${ico('right', 'flip')}</a><a class="btn lg ghost" href="#games">${ico('game')}${t('nav.games')}</a></div>
        <p class="upnext"><b>${t('home.next')}</b> · ${t('lesson', { n: nx.code })} · ${esc(tl(nx.title))}</p></div>
      <div class="poster-art" aria-hidden="false"><span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span>
        <figure class="arch"><img src="${imgSrc('dressup')}" alt="" style="object-position:50% 25%"></figure>
        <a class="mini" href="#progress" aria-label="${esc(t('pr.course') + ': ' + coursePct() + '%')}">${mandalaSVG()}</a>
        <span class="sticker s2">${t('home.st1')}</span><span class="sticker s3">${t('home.st2')}</span><span class="sticker s4">${t('home.st3')}</span></div>
    </section>
    ${tickerHTML()}
    <section class="grid"><div class="sect-h"><div><h2 class="h-lg">${t('home.weeks')}</h2><p class="muted">${t('home.weeks.sub')}</p></div></div>${units}</section>
    <section class="grid"><h2 class="h-lg">${t('home.tools')}</h2><div class="grid tiles">
      ${tile('speak', 'mic', t('tile.speak.t'), t('tile.speak.d'), t('sp.pts') + ': ' + voicePts())}
      ${tile('games', 'game', t('tile.games.t'), t('tile.games.d'), t('state.games'))}
      ${tile('phrasebook', 'chat', t('tile.phrase.t'), t('tile.phrase.d'), t('state.phrases', { n: homeTiles() }))}
      ${tile('assessment', 'award', t('tile.test.t'), t('tile.test.d'), last ? t('state.best', { b: bandById(last.band).label }) : t('state.none'))}
      ${tile('mission', 'cal', t('tile.mission.t'), t('tile.mission.d'), t('state.stage', { d: missionStages() }))}
      ${tile('tourbook', 'book', t('tile.tb.t'), t('tile.tb.d'), t('state.pages', { d: tbDone(), n: tbPages().length }))}
      ${tile('toolkit', 'abc', t('tile.study.t'), t('tile.study.d'), SYD.toolkit.length + ' · ' + SYD.glossary.length)}
      ${tile('docs', 'book', t('tile.docs.t'), t('tile.docs.d'), t('state.pdfs', { n: typeof DOCCOUNT !== 'undefined' ? DOCCOUNT : '' }))}
    </div></section></div>`;
}
function vUnit(ui) {
  const u = SYD.units[ui]; if (!u) return vHome(); const p = unitProg(u);
  const rows = u.lessons.map((l, li) => { const lp = lessonProg(l); const sc = lessonScore(l); return `<a class="lrow card" href="${lessonHref(l)}">${ringSVG(lp.pct)}<img class="lthumb" loading="lazy" src="${imgSrc(l.img)}" alt=""><div><h3>${l.code} · ${esc(tl(l.title))}</h3><p>${esc(tl(l.focus))}</p></div><div class="meta">${t('mins', { n: l.mins })}<br>${lp.pct === 100 ? t('status.complete') + (sc != null ? ' · ' + sc + '%' : '') : lp.d ? t('status.left', { n: lp.n - lp.d }) : t('status.new')}</div></a>`; }).join('');
  return `<div class="wrap page" data-u="${ui + 1}">
    <nav class="crumbs"><a href="#home">${t('nav.course')}</a>${ico('right', 'flip')}<span>${t('unit', { n: ui + 1 })}</span></nav>
    <section class="uhead"><img src="${imgSrc(u.img)}" alt="" style="object-position:${u.pos || 'center'}"><div class="uhead-in"><p class="eyebrow">${t('week', { n: ui + 1 })} · ${t('unit', { n: ui + 1 })}</p><h1 class="h-xl">${esc(tl(u.title))}</h1><p>${esc(tl(u.tagline))}</p><div class="meter" style="max-width:22rem;--track:rgba(255,244,226,.2)"><i style="width:${p.pct}%"></i></div></div><div class="spikes" style="position:relative;z-index:1"></div></section>
    <section class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,19rem),1fr));gap:1.6rem;align-items:start">
      <div class="grid"><h2 class="h-md">${t('unit.goals')}</h2><ul class="goals">${u.goals.map(g => `<li>${ico('check')}<span>${esc(tl(g))}</span></li>`).join('')}</ul></div>
      <div class="grid"><h2 class="h-md">${t('unit.lessons')}</h2><div class="lessons">${rows}</div></div>
    </section></div>`;
}
const STAGE_T = k => t('s.' + k);
function stageDone(l, si) { const tr = l.track.filter(x => x.si === si); return tr.length > 0 && tr.every(x => (x.k === 'i' ? resolved(x.id) : ST.done[x.id])); }
function stageNavHTML(l) {
  const p = lessonProg(l);
  return `<div class="wrap snrow"><div class="in">${l.stages.map((s, si) => `<a href="#" data-act="jump" data-to="st-${si}" class="${stageDone(l, si) ? 'done' : ''}">${stageDone(l, si) ? ico('check') : si + 1} ${STAGE_T(s.k)}</a>`).join('')}</div><span class="pct">${p.pct}%</span></div>`;
}
function doneBoxHTML(l) {
  const p = lessonProg(l); const idx = LESSONS.indexOf(l), nx = LESSONS[idx + 1];
  if (p.pct < 100) return p.d > 0 ? `<p class="tip">${ico('info')}<span>${t('l.left', { n: p.n - p.d })} <a href="#" data-act="jumpopen">${t('l.jump')}</a></span></p>` : '';
  const sc = lessonScore(l); const mk = sc == null ? '' : t(sc >= 85 ? 'mastery.hi' : sc >= 60 ? 'mastery.mid' : 'mastery.lo');
  const unit = unitDone(l.u) ? `<p><b>${t(l.ui === 0 ? 'l.unlock' : 'l.unitdone', { n: l.ui + 1 })}</b></p>` : '';
  return `<div class="donebox card"><h2 class="h-md">${ico('check')} ${t('l.done.t')}</h2><p>${sc != null ? t('l.done.d', { s: sc }) + ' ' + mk : ''}</p>${unit}<div class="row">${nx ? `<a class="btn" href="${lessonHref(nx)}">${t('l.next')}${ico('right', 'flip')}</a>` : `<a class="btn" href="#assessment">${ico('award')}${t('cta.b')}</a>`}<a class="btn ghost" href="#unit-${l.ui + 1}">${t('l.backunit')}</a></div></div>`;
}
function lessonChrome(l) { if (curLesson() !== l) return; const n = $('#stagenav'); if (n) n.innerHTML = stageNavHTML(l); const d = $('#donebox'); if (d) d.innerHTML = doneBoxHTML(l); }
function onProgress(l, before) {
  if (!l || !l.track || !l.track.length) { gameProgress(); return; }
  $$('[data-set]').forEach(el => { const b = SETS[el.dataset.set]; const c = $('[data-count]', el); if (b && c) c.textContent = setCount(b); });
  lessonChrome(l);
  if (!before && lessonProg(l).pct === 100) { toast(t('l.done.t')); if (unitDone(l.u)) setTimeout(() => toast(t(l.ui === 0 ? 'l.unlock' : 'l.unitdone', { n: l.ui + 1 })), 3300); }
}
function vLesson(ui, li) {
  const u = SYD.units[ui], l = u && u.lessons[li]; if (!l) return vHome(); CUR = l;
  const idx = LESSONS.indexOf(l), pv = LESSONS[idx - 1], nx = LESSONS[idx + 1];
  const stages = l.stages.map((s, si) => `<section class="stage" id="st-${si}"><div class="stage-h"><span class="n">${si + 1}</span><h2>${STAGE_T(s.k)}</h2></div>${s.blocks.map(renderBlock).join('')}</section>`).join('');
  return `<div data-u="${ui + 1}"><div class="wrap" style="padding-block:1.4rem 1rem"><div class="col lhead">
      <nav class="crumbs"><a href="#home">${t('nav.course')}</a>${ico('right', 'flip')}<a href="#unit-${ui + 1}">${t('unit', { n: ui + 1 })} · ${esc(tl(u.title))}</a></nav>
      <p class="eyebrow">${t('week', { n: ui + 1 })} · ${t('lesson', { n: l.code })}</p><h1 class="h-xl" style="font-size:clamp(1.9rem,4.6vw,2.9rem)">${esc(tl(l.title))}</h1><p class="lead">${esc(tl(l.focus))}</p>
      <div class="meta"><span class="chip">${ico('clock')}${t('mins', { n: l.mins })}</span><span class="chip">A2</span><span class="chip b1">B1</span></div></div></div>
    <div class="stagenav" id="stagenav">${stageNavHTML(l)}</div>
    <div class="wrap page" style="padding-top:1.6rem"><div class="col grid" style="gap:2.6rem">${stages}<div id="donebox">${doneBoxHTML(l)}</div>${hwCard(l)}
      <div class="lfoot">${pv ? `<a class="btn ghost" href="${lessonHref(pv)}">${ico('left', 'flip')}${t('l.prev')}</a>` : '<span></span>'}${nx ? `<a class="btn ghost" href="${lessonHref(nx)}">${t('l.next')}${ico('right', 'flip')}</a>` : ''}</div></div></div></div>`;
}
function vToolkit() {
  return `<div class="wrap page"><div class="col grid" style="gap:1.6rem">${studyTabs('toolkit')}<div class="grid" style="gap:.5rem"><p class="eyebrow">${t('nav.study')}</p><h1 class="h-xl">${t('tk.title')}</h1><p class="lead">${t('tk.lead')}</p></div>
    ${SYD.units.map((u, i) => `<section class="grid" data-u="${i + 1}"><div class="stage-h"><span class="n">${i + 1}</span><h2>${esc(tl(u.title))}</h2></div>${SYD.toolkit.filter(g => g.u === i + 1).map(g => grammarCard(g.key)).join('')}</section>`).join('')}</div></div>`;
}
function glossRows() {
  const q = GL.q.trim().toLowerCase();
  const rows = SYD.glossary.filter(g => (!GL.u || g[2] === GL.u) && (!q || g[0].toLowerCase().includes(q) || g[3].toLowerCase().includes(q) || g[4].includes(q) || g[5].includes(q)));
  if (!rows.length) return `<p class="muted">${t('gl.none')}</p>`;
  return rows.map(g => `<div class="grow card">${sayBtn(g[0], '', t('v.word'))}<span lang="en" dir="ltr"><b>${esc(g[0])}</b><span class="pos">${esc(g[1])} · ${t('unit', { n: g[2] })}</span></span><span class="def" lang="en" dir="ltr">${esc(g[3])}</span><span class="ar" lang="ar" dir="rtl">${esc(g[4])}</span><span class="zh" lang="zh">${esc(g[5])}</span></div>`).join('');
}
function vGlossary() {
  return `<div class="wrap page">${studyTabs('glossary')}<div class="grid" style="gap:.5rem"><p class="eyebrow">${t('nav.study')}</p><h1 class="h-xl">${t('gl.title')}</h1><p class="lead">${t('gl.lead')}</p></div>
    <div class="filters"><input class="search" id="gl-q" type="search" placeholder="${t('gl.search')}" aria-label="${t('gl.search')}" value="${esc(GL.q)}" data-act="glq"><div class="row" id="gl-u">${Array.from({ length: SYD.units.length + 1 }, (_, n) => n).map(n => `<button type="button" class="chip${GL.u === n ? ' on' : ''}" data-act="glu" data-u="${n}">${n ? t('unit', { n }) : t('gl.all')}</button>`).join('')}</div></div>
    <div class="glist" id="gl-list">${glossRows()}</div></div>`;
}
function vProgress() {
  let s = 0, n = 0; LESSONS.forEach(l => { const sc = lessonScore(l); if (sc != null) { s += sc; n++; } });
  const table = SYD.units.map((u, i) => `<tbody data-u="${i + 1}"><tr><th colspan="3" style="color:var(--fg);font-size:.95rem;letter-spacing:0;text-transform:none;padding-top:1rem"><span style="display:inline-block;width:.8em;height:.8em;border-radius:3px;background:var(--c${i + 1});margin-inline-end:.5em"></span>${t('unit', { n: i + 1 })} · ${esc(tl(u.title))}</th></tr>${u.lessons.map(l => { const p = lessonProg(l), sc = lessonScore(l); return `<tr><td><a href="${lessonHref(l)}">${l.code} · ${esc(tl(l.title))}</a></td><td>${p.pct}%</td><td>${sc == null ? '–' : sc + '%'}</td></tr>`; }).join('')}</tbody>`).join('');
  const tests = ST.tests.length ? `<div class="scroll"><table class="tbl"><thead><tr><th>${t('pr.date')}</th><th>${t('pr.result')}</th><th>${t('pr.level')}</th><th>${t('pr.time')}</th></tr></thead><tbody>${ST.tests.slice().reverse().map(x => `<tr><td>${new Date(x.date).toLocaleDateString()}</td><td>${x.score} / ${x.total} (${x.pct}%)</td><td>${bandById(x.band).label}</td><td>${mmss(x.secs)}</td></tr>`).join('')}</tbody></table></div>` : `<p class="muted">${t('pr.notests')}</p>`;
  return `<div class="wrap page">${meTabs('progress')}<div class="grid" style="gap:.5rem"><p class="eyebrow">${t('nav.me')}</p><h1 class="h-xl">${t('pr.title')}</h1><p class="lead">${t('pr.lead')}</p></div>
    <section class="grid" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr));gap:1.6rem;align-items:start">
      <div class="card rcard" style="justify-items:center">${mandalaSVG()}${legendHTML()}<div class="steps" style="width:100%"><div class="step"><b>${coursePct()}%</b><span>${t('pr.course')}</span></div><div class="step"><b>${n ? Math.round(s / n) + '%' : '–'}</b><span>${t('pr.score')}</span></div></div></div>
      <div class="card" style="padding:1rem 1.1rem"><div class="scroll"><table class="tbl"><thead><tr><th>${t('unit.lessons')}</th><th>${t('pr.course')}</th><th>${t('pr.score')}</th></tr></thead>${table}</table></div></div>
    </section>
    <section class="grid"><h2 class="h-lg">${t('pr.tests')}</h2>${tests}</section>
    <section class="grid"><p class="muted">${t('pr.saved')}</p><div><button type="button" class="btn ghost sm" data-act="reset">${ico('refresh')}${t('pr.reset')}</button></div></section></div>`;
}
function vMission() {
  const where = { 1: '1.5', 2: '2.5', 3: '3.5', 4: '4.4' };
  return `<div class="wrap page"><div class="col grid" style="gap:1.6rem"><div class="grid" style="gap:.5rem"><p class="eyebrow">${t('s.mission')}</p><h1 class="h-xl">${t('m.title')}</h1><p class="lead">${t('m.lead')}</p></div>
    <figure><img src="${imgSrc('planner')}" alt="" style="object-position:center 45%"><figcaption lang="en" dir="ltr">Photo: Estée Janssens / Unsplash</figcaption></figure>
    ${[1, 2, 3, 4].map(n => `<div class="grid" style="gap:.5rem">${plannerHTML(n)}<a href="#lesson-${where[n].replace('.', '-')}" style="font-size:.9rem">${t('m.open', { l: where[n] })}</a></div>`).join('')}
    ${rubricHTML('u4rub')}</div></div>`;
}

/* ── arcade: one free match, then locked until Unit 1 is complete ── */
const G = { open: false, trial: false, started: false, ended: false, ready: false, timer: 0, tried: 0 };
const gameUnlocked = () => unitDone(SYD.units[0]);
const canPlay = () => gameUnlocked() || !ST.game.used;
function vArcade() {
  const un = gameUnlocked(), p = unitProg(SYD.units[0]);
  const status = un ? `<p class="status ok">${ico('unlock')}${t('ar.unlocked')}</p>` : ST.game.used ? `<p class="status" style="color:var(--bad)">${ico('lock')}${t('ar.locked', { p: p.pct })}</p>` : `<p class="status todo">${ico('game')}${t('ar.free')}</p>`;
  const btn = canPlay() ? `<button type="button" class="btn lg" data-act="play">${ico('play')}${t(un ? 'ar.play' : 'ar.playfree')}</button>` : `<button type="button" class="btn lg ghost" data-act="play">${ico('lock')}${t('ar.play')}</button><a class="btn lg" href="#unit-1">${t('ar.go')}${ico('right', 'flip')}</a>`;
  return `<div class="wrap page"><div class="grid" style="gap:.5rem"><div>${backBtn()}</div><p class="eyebrow">${t('nav.arcade')}</p><h1 class="h-xl">${t('ar.title')}</h1><p class="lead">${t('ar.lead')}</p></div>
    <section class="arc"><div class="arc-art" lang="en" dir="ltr"><div>BRAWL BITS<small>2D ARENA BRAWLER</small></div></div>
      <div class="card arc-card">${status}${!un ? `<div class="meter" data-u="1"><i style="width:${p.pct}%"></i></div>` : ''}<div class="row">${btn}</div><h2 class="h-md">${t('ar.how')}</h2><ol class="howlist"><li>${t('ar.h1')}</li><li>${t('ar.h2')}</li><li>${t('ar.h3')}</li></ol><p class="muted" style="font-size:.88rem">${t('ar.keys')}</p></div></section></div>`;
}
function lockModal() {
  const p = unitProg(SYD.units[0]);
  modal(`<div class="lockico">${ico('lock')}</div>
    <div class="tri">
      <div lang="en" dir="ltr"><b>Game locked</b><span>You have used your free match. Complete all five lessons in Unit 1 to unlock the game.</span></div>
      <div lang="ar" dir="rtl"><b>اللعبة مقفلة</b><span>لقد استخدمت جولتك المجانية. أكمل الدروس الخمسة في الوحدة الأولى لفتح اللعبة.</span></div>
      <div lang="zh" dir="ltr"><b>游戏已锁定</b><span>你已用完免费的一局。完成第一单元的全部五节课即可解锁游戏。</span></div>
    </div>
    <div class="meter" data-u="1"><i style="width:${p.pct}%"></i></div><div class="meter-l"><span><bdi lang="en" dir="ltr">Unit 1</bdi> · <bdi lang="ar" dir="rtl">الوحدة الأولى</bdi> · <bdi lang="zh">第一单元</bdi></span><span>${p.pct}%</span></div>
    <div class="row" style="justify-content:flex-end"><button type="button" class="btn ghost" data-act="modal-close"><bdi lang="en" dir="ltr">Close</bdi> · <bdi lang="ar" dir="rtl">إغلاق</bdi> · <bdi lang="zh">关闭</bdi></button><a class="btn" href="#unit-1" data-act="modal-close-nav"><bdi lang="en" dir="ltr">Go to Unit 1</bdi> · <bdi lang="ar" dir="rtl">إلى الوحدة الأولى</bdi> · <bdi lang="zh">前往第一单元</bdi></a></div>`, 'Game locked');
}
function postLock(v) { const fr = $('#gameframe'); if (fr && fr.contentWindow) fr.contentWindow.postMessage({ dst: 'brawl-bits', type: 'lock', locked: !!v }, '*'); }
function openGame() {
  if (!canPlay()) return lockModal();
  stopAudio(); Object.assign(G, { open: true, trial: !gameUnlocked(), started: false, ended: false, ready: false, tried: 0 });
  const el = document.createElement('div'); el.className = 'gamewrap'; el.id = 'gamewrap';
  el.innerHTML = `<div class="gamebar"><span id="gamemsg">${G.trial ? t('ar.trial') : t('ar.loading')}</span><button type="button" class="btn sm" data-act="game-exit">${ico('x')}${t('ar.exit')}</button></div><iframe id="gameframe" title="Brawl Bits" src="game/brawl-bits.html" allow="autoplay; fullscreen; gamepad"></iframe>`;
  $('#layer').appendChild(el); clearTimeout(G.timer); G.timer = setTimeout(gameFallback, 3500);
}
function gameFallback() {
  if (!G.open || G.ready) return;
  if (!G.tried) { G.tried = 1; fetch('game/brawl-bits.html').then(r => r.ok ? r.text() : Promise.reject()).then(html => { const fr = $('#gameframe'); if (fr && !G.ready) { fr.removeAttribute('src'); fr.srcdoc = html; G.timer = setTimeout(gameFallback, 7000); } }).catch(() => { G.tried = 2; gameFallback(); }); return; }
  const m = $('#gamemsg'); if (m) m.innerHTML = `${t('ar.fail')} <a href="game/brawl-bits.html" target="_blank" rel="noopener" style="color:#ffc93c">${t('ar.open')}</a>`;
}
function closeGame() {
  const el = $('#gamewrap'); if (el) el.remove(); clearTimeout(G.timer); const lock = G.trial && G.started && !gameUnlocked(); G.open = false;
  if (ROUTE.name === 'arcade' || ROUTE.name === 'home') renderView(true);
  if (lock) lockModal();
}
window.addEventListener('message', e => {
  const d = e.data; if (!d || d.src !== 'brawl-bits' || !G.open) return; const fr = $('#gameframe'); if (!fr || e.source !== fr.contentWindow) return;
  const msg = $('#gamemsg');
  if (d.type === 'ready') { G.ready = true; clearTimeout(G.timer); if (!G.trial && msg) msg.textContent = 'Brawl Bits'; postLock(false); try { fr.focus(); } catch (err) { /* */ } }
  else if (d.type === 'start') { if (G.trial) { G.started = true; ST.game.used = 1; save(); postLock(true); } }
  else if (d.type === 'end') { if (G.trial) { G.ended = true; if (msg) msg.textContent = t('ar.ended'); setTimeout(() => { if (G.open && G.ended) closeGame(); }, 6500); } }
  else if (d.type === 'blocked') closeGame();
});

/* ── modal ── */
function modal(html, label) {
  closeModal(); const el = document.createElement('div'); el.className = 'scrim'; el.id = 'scrim';
  el.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-label="${esc(label || '')}"><div class="modal-b">${html}</div></div>`;
  $('#layer').appendChild(el); const f = $('.btn', el); if (f) f.focus();
}
function closeModal() { const el = $('#scrim'); if (el) el.remove(); }

/* ── router ── */
function parseRoute() {
  const h = (location.hash || '#home').slice(1); let m;
  if ((m = /^unit-(\d{1,2})$/.exec(h))) return { name: 'unit', a: +m[1] - 1 };
  if (/^game-(think|argue|detect|pairs|sprint)$/.test(h)) return { name: h };
  if (/^speak-(shadow|role|talk|pic|sound|cards)$/.test(h)) return { name: h };
  if ((m = /^lesson-(\d{1,2})-(\d)$/.exec(h))) return { name: 'lesson', a: +m[1] - 1, b: +m[2] - 1 };
  if (['toolkit', 'glossary', 'assessment', 'arcade', 'progress', 'mission', 'tourbook', 'phrasebook', 'games', 'docs', 'speak'].includes(h)) return { name: h };
  return { name: 'home' };
}
function renderView(keepScroll) {
  const y = window.scrollY; const v = $('#view'); if (!v) return; let html;
  switch (ROUTE.name) {
    case 'unit': html = vUnit(ROUTE.a); break;
    case 'lesson': html = vLesson(ROUTE.a, ROUTE.b); break;
    case 'toolkit': html = vToolkit(); break;
    case 'glossary': html = vGlossary(); break;
    case 'assessment': html = vTest(); break;
    case 'arcade': html = vArcade(); break;
    case 'progress': html = vProgress(); break;
    case 'mission': html = vMission(); break;
    case 'tourbook': html = vTourBook(); break;
    case 'phrasebook': html = vPhrasebook(); break;
    case 'games': html = vGames(); break;
    case 'docs': html = vDocs(); break;
    case 'speak': html = vSpeak(); break;
    case 'speak-shadow': html = vShadow(); break;
    case 'speak-role': html = vRole(); break;
    case 'speak-talk': html = vTalk(); break;
    case 'speak-pic': html = vPic(); break;
    case 'speak-sound': html = vSound(); break;
    case 'speak-cards': html = vCards(); break;
    case 'game-think': html = vThink(); break;
    case 'game-argue': html = vArgue(); break;
    case 'game-detect': html = vDetect(); break;
    case 'game-pairs': html = vPairs(); break;
    case 'game-sprint': html = vSprint(); break;
    default: html = vHome();
  }
  v.innerHTML = html; markNav();
  if (keepScroll) window.scrollTo(0, y); else { window.scrollTo(0, 0); }
}
function route() { trClose(); gameCleanup(); speakCleanup(); SP.on = false; stopAudio(); if (SW.t0) { SW.t0 = 0; cancelAnimationFrame(SW.raf); } ROUTE = parseRoute(); if (ROUTE.name !== 'speak-cards') { SPK.cue.id = null; SPK.cards.tab = 'conv'; } const p = $('#prefs'); if (p) p.hidden = true; renderView(false); }

/* ── global events ── */
function onClick(e) {
  const el = e.target.closest('[data-act]'); const pop = $('#prefs');
  if (pop && !pop.hidden && !e.target.closest('#prefs') && !(el && el.dataset.act === 'prefs')) { pop.hidden = true; const b = $('[data-act="prefs"]'); if (b) b.setAttribute('aria-expanded', 'false'); }
  const trp = $('#trpop'); if (trp && !trp.hidden && !e.target.closest('#trpop') && !e.target.closest('#scrim') && !(el && el.dataset.act === 'tropen')) trClose();
  if (e.target.id === 'scrim') return closeModal();
  if (!el) return; const act = el.dataset.act;
  if (el.tagName === 'A' && el.getAttribute('href') === '#') e.preventDefault();
  if (exAct(act, el)) return;
  if (testAct(act, el)) return;
  if (trAct(act, el)) return;
  if (gameAct(act, el)) return;
  if (speakAct(act, el)) return;
  if (docAct(act, el)) return;
  if (tbAct(act)) return;
  switch (act) {
    case 'lang': ST.lang = el.dataset.l; save(); applyPrefs(); renderShell(); renderView(true); break;
    case 'fs': { const i = Math.max(0, Math.min(FS.length - 1, FS.indexOf(ST.fs) + (+el.dataset.d))); ST.fs = FS[i < 0 ? 1 : i]; save(); applyPrefs(); const o = $('#fs-out'); if (o) o.textContent = Math.round(ST.fs * 100) + '%'; requestAnimationFrame(measureTop); break; }
    case 'prefs': { trClose(); pop.hidden = !pop.hidden; el.setAttribute('aria-expanded', String(!pop.hidden)); break; }
    case 'voice': ST.voice = el.dataset.v; save(); stopAudio(); $$('[data-act="voice"]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === ST.voice))); renderView(true); break;
    case 'theme': ST.theme = el.dataset.v; save(); applyPrefs(); $$('[data-act="theme"]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === ST.theme))); break;
    case 'pp': togglePlayer(el.closest('.player')); break;
    case 'rate': ST.rate = ST.rate === 1 ? 0.75 : 1; save(); $$('.rate').forEach(b => { b.textContent = ST.rate + '×'; }); AU.el.playbackRate = ST.rate; break;
    case 'say': say(el.dataset.say, el); break;
    case 'jump': { const s = document.getElementById(el.dataset.to); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); break; }
    case 'jumpopen': { const l = curLesson(); if (!l) break; const x = l.track.find(k => !(k.k === 'i' ? resolved(k.id) : ST.done[k.id])); if (!x) break; const tg = x.k === 'i' ? document.querySelector(`[data-item="${CSS.escape(x.id)}"]`) : (document.getElementById('tk-' + x.id) || $(`[data-planner="${x.id.slice(-1)}"]`) || $(`[data-rubric="${x.id}"]`) || $(`[data-sw="${x.id}"]`)); if (tg) tg.scrollIntoView({ behavior: 'smooth', block: 'center' }); break; }
    case 'plday': ST.mission.day = el.dataset.d; save(); refreshPlanners(); break;
    case 'plcopy': { const m = ST.mission, src = m.days[m.day || 'mon'] || {}; const l = curLesson(), before = l ? lessonProg(l).pct === 100 : false; DAYS.forEach(k => { m.days[k] = Object.assign({}, src); }); syncMission(); save(); refreshPlanners(); toast(t('m.copied')); if (l) onProgress(l, before); break; }
    case 'plnotes': copyText(missionNotes(), t('m.copiedn')); break;
    case 'rub': { const id = el.dataset.id; const l = curLesson(), before = l ? lessonProg(l).pct === 100 : false; const r = ST.rub[id] || (ST.rub[id] = []); r[+el.dataset.i] = +el.dataset.n; if ([0, 1, 2, 3, 4].every(i => r[i])) ST.done[id] = 1; save(); const box = el.closest('[data-rubric]'); if (box) box.outerHTML = rubricHTML(id); if (l) onProgress(l, before); break; }
    case 'sw': swToggle(el.dataset.id); break;
    case 'glu': GL.u = +el.dataset.u; $$('#gl-u .chip').forEach(c => c.classList.toggle('on', +c.dataset.u === GL.u)); $('#gl-list').innerHTML = glossRows(); break;
    case 'reset': modal(`<h2>${t('pr.reset')}</h2><p>${t('pr.reset.q')}</p><div class="row" style="justify-content:flex-end"><button type="button" class="btn ghost" data-act="modal-close">${t('pr.cancel')}</button><button type="button" class="btn verm" data-act="reset-yes">${t('pr.reset.yes')}</button></div>`, t('pr.reset')); break;
    case 'reset-yes': { const keep = { lang: ST.lang, fs: ST.fs, voice: ST.voice, theme: ST.theme, rate: ST.rate, game: ST.game }; ST = Object.assign(DEF(), keep); Object.keys(TMP).forEach(k => delete TMP[k]); save(); closeModal(); renderView(false); break; }
    case 'modal-close': closeModal(); break;
    case 'modal-close-nav': closeModal(); break;
    case 'play': openGame(); break;
    case 'game-exit': closeGame(); break;
    case 'teach': teachToggle(); break;
  }
}
function copyText(txt, okMsg) {
  const fb = () => { const ta = document.createElement('textarea'); ta.value = txt; ta.style.cssText = 'position:fixed;inset:20% 10%;z-index:99;padding:1rem'; ta.setAttribute('aria-label', 'Copy this text'); $('#layer').appendChild(ta); ta.select(); ta.addEventListener('blur', () => ta.remove()); };
  try { navigator.clipboard.writeText(txt).then(() => toast(okMsg), fb); } catch (e) { fb(); }
}
function onChange(e) {
  const el = e.target; if (!el.dataset) return;
  if (el.dataset.act === 'pl') plannerChange(el);
  else if (el.dataset.act === 'tick') { const l = curLesson(), before = l ? lessonProg(l).pct === 100 : false; if (el.checked) ST.done[el.dataset.id] = 1; else delete ST.done[el.dataset.id]; save(); if (l) onProgress(l, before); }
}
function onInput(e) {
  const el = e.target; if (!el.dataset) return; const act = el.dataset.act;
  if (trInput(el)) return;
  if (act === 'nm') { ST.name = el.value.trim().slice(0, 24) || 'Murphy'; save(); return; }
  if (act === 'gap' || act === 'txt') exInput(el);
  else if (act === 'seek') { const d = AU.el.duration; if (AU.cur === el.closest('.player') && d && isFinite(d)) AU.el.currentTime = el.value / 1000 * d; }
  else if (act === 'glq') { GL.q = el.value; $('#gl-list').innerHTML = glossRows(); }
}
function onKey(e) {
  if (e.key === 'Escape') { if ($('#scrim')) { closeModal(); return; } const p = $('#prefs'); if (p && !p.hidden) p.hidden = true; trClose(); return; }
  if (e.key === '/' && !(e.target.matches && e.target.matches('input,textarea,select'))) { e.preventDefault(); trOpen(); return; }
  if (e.key === 'Enter' && e.target.matches && e.target.matches('input.gapin, input.txtin')) { const art = e.target.closest('[data-item]'); const it = art && ITEMS[art.dataset.item]; if (it && it.mode !== 't') { e.preventDefault(); delete MSG[it.id]; checkItem(it); } }
}

