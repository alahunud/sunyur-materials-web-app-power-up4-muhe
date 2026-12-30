/* Top-bar translator (offline word list + pictures, Claude as fallback) and the phrasebook */
const PHR = SYD.phrases || [];
const POSN = { v: 'verb', n: 'noun', adj: 'adjective', adv: 'adverb', q: 'question word', conj: 'conjunction', prep: 'preposition', modal: 'modal verb', phr: 'phrase', saying: 'saying' };
const PHRCATS = SYD.phrasecats || [];
let DICT = null, DICTP = null, TRRES = [], TRQ = '';
const PHOTOW = { climb: 'climb', climbing: 'climb', dance: 'dance', shout: 'shout', laugh: 'laugh', catch: 'catch', jump: 'jump', skip: 'skip', hop: 'hop', bike: 'bike', bicycle: 'bike', ride: 'bike', swim: 'swim', guitar: 'guitar', skateboard: 'skateboard', skate: 'iceskate', sing: 'sing', cook: 'cook', clock: 'clock', time: 'clocks', breakfast: 'breakfast', stage: 'stage', planner: 'planner', schedule: 'planner', timetable: 'planner', student: 'students', students: 'students', lecture: 'students2', seminar: 'students2', rehearsal: 'rehearsal', ballet: 'ballet', handstand: 'handstand', balance: 'slackline', tent: 'tent', circus: 'tent', trapeze: 'hero', acrobat: 'hero', gymnast: 'beam', costume: 'dressup', trampoline: 'trampoline', spotlight: 'spotlight', curtain: 'curtain', poster: 'curtain', 'dress up': 'dressup',
  /* Weeks 5-12 photos */
  applause: 'applause', applaud: 'applause', clap: 'applause', apple: 'apple', autumn: 'autumn', beach: 'beach', campfire: 'campfire', clothes: 'clothes', clothing: 'clothes', compass: 'compass', crowd: 'crowd', audience: 'crowd', den: 'den', desk: 'desk', farmer: 'farmer', farm: 'farmer', fruit: 'fruit', hat: 'hat', hive: 'hive', beehive: 'hive', bee: 'hive', infographic: 'infographic', langkawi: 'langkawi', market: 'market', stall: 'market', mix: 'mixing', mixing: 'mixing', monsoon: 'monsoon', mural: 'mural', nest: 'nest', calculator: 'numbers', number: 'numbers', numbers: 'numbers', orangutan: 'orangutan', owl: 'owl', palette: 'palette', petronas: 'petronas', 'petronas towers': 'petronas', reserve: 'reserve', 'nature reserve': 'reserve', rainforest: 'reserve', jungle: 'reserve', road: 'road', share: 'sharing', sharing: 'sharing', 'sky bridge': 'skybridge', skybridge: 'skybridge', sleep: 'sleep', 'alarm clock': 'sleep', sneakers: 'sneakers', trainers: 'sneakers', soup: 'soup', spring: 'spring', starfish: 'starfish', storybook: 'storybook', summer: 'summer', sunrise: 'sunrise', team: 'team', ticket: 'tickets', tickets: 'tickets', tourist: 'tourists', umbrella: 'umbrella', web: 'web', spider: 'web', wheel: 'wheel', 'colour wheel': 'wheel', winter: 'winter', wishlist: 'wishlist', writing: 'writing' };
const arNorm = s => String(s || '').replace(/[ً-ْـ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').trim();
const zhNorm = s => String(s || '').replace(/[（(].*?[）)]/g, '').trim();
const keyOf = en => String(en).toLowerCase().replace(/\s*\(.*?\)/g, '').replace(/[’]/g, "'").trim();
const speakOf = en => String(en).replace(/\s*\(.*?\)/g, '').replace(/\s*\/\s*.*$/, '').trim();

function prepDict(d) {
  const all = []; const byKey = new Map();
  (d.core || []).forEach(r => { const e = { en: r[0], ar: r[1], zh: r[2], py: r[3], g: r[4], src: 'core', key: keyOf(r[0]) }; all.push(e); if (!byKey.has(e.key)) byKey.set(e.key, e); });
  SYD.glossary.forEach(g => { const k = keyOf(g[0]); const hit = byKey.get(k); if (hit) { hit.def = g[3]; hit.ex = g[6]; hit.pos = g[1]; if (!hit.zhg) hit.zhg = g[5]; } else { const e = { en: g[0], ar: g[4], zh: g[5], py: '', g: '', src: 'gl', key: k, def: g[3], ex: g[6], pos: g[1] }; all.push(e); byKey.set(k, e); } });
  (d.emo || []).forEach(r => { const k = keyOf(r[1]); if (byKey.has(k)) { const h = byKey.get(k); if (!h.g) h.g = r[0]; return; } const e = { en: r[1], ar: r[2], zh: r[3], py: '', g: r[0], src: 'emo', key: k }; all.push(e); byKey.set(k, e); });
  all.forEach(e => { e.arn = arNorm(e.ar); e.zhn = zhNorm(e.zh); e.zhs = e.zhn.split(/\s*[\/、;；]\s*/); e.ars = e.arn.split(/\s*[\/،,]\s*/); });
  return { all, byKey };
}
function loadDict() {
  if (DICTP) return DICTP;
  DICTP = fetch('data/dict.json').then(r => { if (!r.ok) throw new Error('dict'); return r.json(); }).catch(() => ({ core: [], emo: [] })).then(d => { DICT = prepDict(d); return DICT; });
  return DICTP;
}
function stems(w) {
  const o = [w]; const add = x => { if (x && x.length > 1 && !o.includes(x)) o.push(x); };
  if (/ies$/.test(w)) add(w.slice(0, -3) + 'y'); if (/(es)$/.test(w)) add(w.slice(0, -2)); if (/s$/.test(w)) add(w.slice(0, -1));
  if (/ing$/.test(w)) { const b = w.slice(0, -3); add(b); add(b + 'e'); if (/(.)\1$/.test(b)) add(b.slice(0, -1)); }
  if (/ed$/.test(w)) { const b = w.slice(0, -2); add(b); add(b + 'e'); add(w.slice(0, -1)); if (/(.)\1$/.test(b)) add(b.slice(0, -1)); if (/ied$/.test(w)) add(w.slice(0, -3) + 'y'); }
  if (/ly$/.test(w)) add(w.slice(0, -2)); if (/er$/.test(w)) add(w.slice(0, -2));
  return o;
}
const detect = q => (/[؀-ۿ]/.test(q) ? 'ar' : /[㐀-鿿]/.test(q) ? 'zh' : 'en');
function searchDict(q) {
  q = q.trim(); if (!q || !DICT) return { lang: 'en', res: [] }; const lang = detect(q); const out = [];
  if (lang === 'en') {
    const ql = q.toLowerCase().replace(/[’]/g, "'"); const st = stems(ql); const toks = ql.split(/\s+/);
    DICT.all.forEach(e => {
      let s = 0; const k = e.key;
      if (k === ql) s = 100; else if (st.includes(k)) s = 94;
      else if (ql.length >= 2 && k.startsWith(ql)) s = 78 - Math.min(10, k.length - ql.length);
      else if (toks.length > 1 && toks.every(t => k.includes(t))) s = 66;
      else if (ql.length >= 3 && k.split(/[\s\/]+/).some(w => w === ql || st.includes(w))) s = 58;
      else if (ql.length >= 3 && k.includes(ql)) s = 40;
      if (s) out.push([s + (e.src === 'core' ? 6 : e.src === 'gl' ? 4 : 0), e]);
    });
  } else if (lang === 'ar') {
    const qn = arNorm(q);
    DICT.all.forEach(e => { let s = 0; if (e.ars.includes(qn)) s = 100; else if (qn.length >= 4 && e.arn.startsWith(qn)) s = 80; else if (qn.length >= 2 && e.ars.some(a => a.split(' ').includes(qn))) s = 70; if (s) out.push([s + (e.src === 'core' ? 6 : 0), e]); });
  } else {
    DICT.all.forEach(e => { let s = 0; if (e.zhs.includes(q)) s = 100; else if (e.zhn === q) s = 98; else if (e.zhn.startsWith(q)) s = 75; else if (e.zhn.includes(q)) s = 56; if (s) out.push([s + (e.src === 'core' ? 6 : 0), e]); });
  }
  out.sort((a, b) => b[0] - a[0] || a[1].key.length - b[1].key.length);
  return { lang, res: out.slice(0, 8).map(x => x[1]) };
}

/* ── cards ── */
function picOf(e) {
  const pk = PHOTOW[e.key];
  if (pk) return `<span class="trc-pic photo"><img src="${imgSrc(pk)}" alt="" loading="lazy"></span>`;
  if (e.g) return `<span class="trc-pic glyph" aria-hidden="true">${esc(e.g)}</span>`;
  return `<span class="trc-pic letter" aria-hidden="true">${esc(e.en.charAt(0).toUpperCase())}</span>`;
}
function trCard(e, i, opts = {}) {
  const sp = speakOf(e.en);
  const enh = opts.head ? 'h3' : 'p';
  const zh = e.zh + (e.py ? ` <i class="py">${esc(e.py)}</i>` : '');
  return `<article class="trc${opts.head ? ' top' : ''}" data-i="${i}">${picOf(e)}<div class="trc-b">
    <div class="trc-en" lang="en" dir="ltr"><${enh}>${esc(e.en)}</${enh}>${sayBtn(sp, '', t('v.word'))}${e.pos ? `<span class="pos">${esc(POSN[e.pos] || e.pos)}</span>` : ''}</div>
    <p class="trc-ar" lang="ar" dir="rtl">${esc(e.ar)}</p><p class="trc-zh" lang="zh">${zh}</p>
    ${opts.head && e.def ? `<p class="trc-def" lang="en" dir="ltr"><span><b>${t('tr.meaning')}:</b> ${esc(e.def)}</span></p>` : ''}
    ${opts.head && e.ex ? `<p class="trc-def" lang="en" dir="ltr">${sayBtn(e.ex, '', t('v.ex'))} ${esc(e.ex)}</p>` : ''}
    <div class="trc-act"><button type="button" class="btn sm" data-act="trshow" data-i="${i}">${ico('eye')}${t('tr.show')}</button>${opts.head ? `<a class="btn sm ghost" href="https://unsplash.com/s/photos/${encodeURIComponent(sp)}" target="_blank" rel="noopener">${ico('search')}${t('tr.pics')}</a>` : ''}</div></div></article>`;
}
function showCard(en, ar, zh, py) {
  const sp = speakOf(en);
  modal(`<div class="showc"><div class="showc-en" lang="en" dir="ltr">${esc(en)}</div><div class="row" style="justify-content:center">${sayBtn(sp, 'big', t('b.listen'))}</div>
    <div class="showc-ar" lang="ar" dir="rtl">${esc(ar)}</div><div class="showc-zh" lang="zh">${esc(zh)}</div>${py ? `<div class="showc-py" lang="zh">${esc(py)}</div>` : ''}
    <div class="row" style="justify-content:center"><button type="button" class="btn ghost" data-act="modal-close">${t('tr.close')}</button></div></div>`, en);
  const sc = $('.scrim .modal'); if (sc) sc.classList.add('wide');
}

/* ── popover ── */
const QUICK = () => PHR.filter(p => p[0] === 'help').slice(0, 5);
function trPanel() {
  return `<form class="tr-form" id="tr-form" role="search"><label class="sr" for="tr-in">${t('tr.ph')}</label>
    <input id="tr-in" class="tr-in" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(t('tr.ph'))}…" value="${esc(TRQ)}" dir="auto">
    <button type="submit" class="iconbtn" aria-label="${esc(t('tr.open'))}">${ico('search')}</button></form>
    <p class="tr-hint">${t('tr.hint')}</p><div id="tr-res" aria-live="polite"></div>
    <div class="tr-foot"><a class="btn sm ghost" href="#phrasebook" data-act="trclose">${ico('chat')}${t('tr.book')}</a></div>`;
}
function trRender() {
  const box = $('#tr-res'); if (!box) return; const q = TRQ.trim();
  if (!q) {
    box.innerHTML = `<p class="tr-q">${t('tr.quick')}</p><div class="tr-chips" lang="en" dir="ltr">${QUICK().map((p, i) => `<button type="button" class="chip" data-act="trphrase" data-i="${PHR.indexOf(p)}">${esc(p[1])}</button>`).join('')}</div>`;
    TRRES = []; return;
  }
  if (!DICT) { box.innerHTML = `<p class="tr-q">${t('tr.loading')}</p>`; loadDict().then(trRender); return; }
  const r = searchDict(q); TRRES = r.res;
  const words = q.split(/\s+/).length;
  if (!r.res.length) {
    const ask = `<button type="button" class="btn sm" data-act="trask">${ico('chat')}${t('tr.ask')}</button>`;
    const g = encodeURIComponent(q); const tl2 = r.lang === 'en' ? (ST.lang === 'zh' ? 'zh-CN' : 'ar') : 'en';
    box.innerHTML = `<p class="tr-q">${t('tr.none')}</p><div class="row">${ask}<a class="btn sm ghost" href="https://translate.google.com/?sl=auto&tl=${tl2}&text=${g}&op=translate" target="_blank" rel="noopener">${t('tr.web')}</a></div><div id="tr-claude"></div>`;
    return;
  }
  const top = trCard(r.res[0], 0, { head: true });
  const rest = r.res.slice(1).map((e, i) => trCard(e, i + 1)).join('');
  box.innerHTML = top + (rest ? `<p class="tr-q">${t('tr.more')}</p><div class="tr-list">${rest}</div>` : '') + (words > 2 ? `<div class="row" style="margin-top:.6rem"><button type="button" class="btn sm ghost" data-act="trask">${ico('chat')}${t('tr.sent')}</button></div><div id="tr-claude"></div>` : '');
}
function trOpen() {
  const p = $('#trpop'); if (!p) return; p.hidden = false; p.innerHTML = trPanel(); trRender();
  const b = $('[data-act="tropen"]'); if (b) b.setAttribute('aria-expanded', 'true');
  const pf = $('#prefs'); if (pf) pf.hidden = true;
  setTimeout(() => { const i = $('#tr-in'); if (i) { i.focus(); i.select(); } }, 30);
  loadDict().then(() => { if (!$('#trpop').hidden) trRender(); });
}
function trClose() { const p = $('#trpop'); if (p) p.hidden = true; const b = $('[data-act="tropen"]'); if (b) b.setAttribute('aria-expanded', 'false'); }
async function trAsk() {
  const q = TRQ.trim(); const box = $('#tr-claude') || $('#tr-res'); if (!q) { toast(t('tr.type')); return; }
  box.innerHTML = `<p class="tr-q">${t('tr.asking')}</p>`;
  let sample = null; try { sample = window.claude && window.claude.use ? await window.claude.use('sample') : null; } catch (e) { sample = null; }
  if (!sample) { box.innerHTML = `<p class="tr-q">${t('tr.askfail')}</p>`; return; }
  const prompt = 'You are a bilingual dictionary for an English learner at A2-B1 level. Helper languages: Arabic and Simplified Chinese. ' +
    'Translate the input. If it is English, give Arabic and Simplified Chinese. If it is Arabic or Chinese, give the English first, then the other helper language. ' +
    'Use simple, natural wording. Reply with JSON only, no markdown: {"en":"","ar":"","zh":"","pinyin":"","note":"one short usage tip in very simple English"}. Input: ' + JSON.stringify(q);
  try {
    const r = await sample(prompt, { modelTier: 'quick' });
    const m = /\{[\s\S]*\}/.exec(r.text || ''); const o = JSON.parse(m ? m[0] : r.text);
    TRRES = [{ en: o.en, ar: o.ar, zh: o.zh, py: o.pinyin || '', g: '', key: keyOf(o.en || q), src: 'ai' }];
    box.innerHTML = `<p class="tr-q">${t('tr.claude')}</p><article class="trc top" data-i="0"><span class="trc-pic letter" aria-hidden="true">✦</span><div class="trc-b"><div class="trc-en" lang="en" dir="ltr"><h3>${esc(o.en)}</h3>${sayBtn(String(o.en || '').slice(0, 140), '', t('v.word'))}</div><p class="trc-ar" lang="ar" dir="rtl">${esc(o.ar)}</p><p class="trc-zh" lang="zh">${esc(o.zh)} ${o.pinyin ? `<i class="py">${esc(o.pinyin)}</i>` : ''}</p>${o.note ? `<p class="trc-def" lang="en" dir="ltr">${esc(o.note)}</p>` : ''}<div class="trc-act"><button type="button" class="btn sm" data-act="trshow" data-i="0">${ico('eye')}${t('tr.show')}</button></div></div></article>`;
  } catch (e) { box.innerHTML = `<p class="tr-q">${t('tr.askfail')}</p>`; }
}

/* ── phrasebook page ── */
const PB = { q: '', c: 'all' };
function phraseCard(p, i) {
  return `<button type="button" class="phr" data-act="trphrase" data-i="${i}" aria-label="${esc(p[1])}"><span class="phr-en" lang="en" dir="ltr">${esc(p[1])}</span><span class="phr-ar" lang="ar" dir="rtl">${esc(p[2])}</span><span class="phr-zh" lang="zh">${esc(p[3])}<i class="py">${esc(p[4])}</i></span></button>`;
}
function pbBody() {
  const q = PB.q.trim().toLowerCase();
  return PHRCATS.filter(c => PB.c === 'all' || PB.c === c[0]).map(c => {
    const rows = PHR.map((p, i) => [p, i]).filter(x => x[0][0] === c[0] && (!q || x[0][1].toLowerCase().includes(q) || x[0][2].includes(q) || x[0][3].includes(q)));
    if (!rows.length) return '';
    return `<section class="pcat ${c[2]}"><div class="pcat-h"><h2>${esc(c[1][ST.lang] || c[1].en)}</h2><span class="chip">${t('pb.count', { n: rows.length })}</span></div><div class="phrgrid">${rows.map(x => phraseCard(x[0], x[1])).join('')}</div></section>`;
  }).join('') || `<p class="muted">${t('gl.none')}</p>`;
}
function vPhrasebook() {
  return `<div class="wrap page"><div class="grid" style="gap:.6rem"><p class="eyebrow">${t('nav.phrase')}</p><h1 class="h-xl">${t('pb.title')}</h1><p class="lead">${t('pb.lead')}</p></div>
    <div class="filters"><input class="search" id="pb-q" type="search" placeholder="${esc(t('pb.search'))}" aria-label="${esc(t('pb.search'))}" value="${esc(PB.q)}" data-act="pbq" dir="auto"><button type="button" class="btn" data-act="tropen">${ico('search')}${t('tr.open')}</button></div>
    <div class="row" id="pb-c"><button type="button" class="chip${PB.c === 'all' ? ' on' : ''}" data-act="pbc" data-c="all">${t('pb.all')}</button>${PHRCATS.map(c => `<button type="button" class="chip${PB.c === c[0] ? ' on' : ''}" data-act="pbc" data-c="${c[0]}">${esc(c[1][ST.lang] || c[1].en)}</button>`).join('')}</div>
    <div class="grid" style="gap:2rem" id="pb-body">${pbBody()}</div></div>`;
}
function trAct(act, el) {
  switch (act) {
    case 'tropen': { const p = $('#trpop'); if (p && !p.hidden && el.classList.contains('trbtn')) trClose(); else trOpen(); return true; }
    case 'trclose': trClose(); return true;
    case 'trshow': { const e = TRRES[+el.dataset.i]; if (e) showCard(e.en, e.ar, e.zh, e.py); return true; }
    case 'trphrase': { const p = PHR[+el.dataset.i]; if (p) showCard(p[1], p[2], p[3], p[4]); return true; }
    case 'trask': trAsk(); return true;
    case 'pbc': PB.c = el.dataset.c; $$('#pb-c .chip').forEach(c => c.classList.toggle('on', c.dataset.c === PB.c)); $('#pb-body').innerHTML = pbBody(); return true;
  }
  return false;
}
function trInput(el) {
  if (el.id === 'tr-in') { TRQ = el.value; trRender(); return true; }
  if (el.dataset.act === 'pbq') { PB.q = el.value; $('#pb-body').innerHTML = pbBody(); return true; }
  return false;
}
function trSubmit(form) {
  if (form.id !== 'tr-form') return false;
  const i = $('#tr-in'); TRQ = i ? i.value : TRQ; trRender();
  if (TRQ.trim() && DICT && !searchDict(TRQ).res.length) trAsk();
  return true;
}

