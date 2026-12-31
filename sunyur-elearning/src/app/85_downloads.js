/* Downloads page: PDFs are saved with the `downloads` capability (a save prompt appears; the viewer may decline). */
const DOCS = SYD.docs || [];
const DOCCOUNT = DOCS.length;
const DGROUPS = ['guide', 'speak', 'plans'].concat(Array.from({ length: 12 }, (_, i) => 'hw' + (i + 1)), ['pack']);
let DLC = null;
const dlReady = () => DLC || (DLC = (window.claude && typeof window.claude.use === 'function' ? Promise.resolve(window.claude.use('downloads')).catch(() => null) : Promise.resolve(null)));
const TONEVAR = { orange: 'c1', teal: 'c2', verm: 'c3', amber: 'c4', blush: 's3' };
const dpages = n => (n === 1 ? t('dl.page1') : t('dl.pages', { n }));
function meTabs(active) {
  return `<div class="row tabs2" role="tablist"><a class="chip${active === 'progress' ? ' on' : ''}" href="#progress">${t('me.tab.progress')}</a><a class="chip${active === 'docs' ? ' on' : ''}" href="#docs">${t('me.tab.docs')}</a></div>`;
}
function studyTabs(active) {
  return `<div class="row tabs2" role="tablist"><a class="chip${active === 'toolkit' ? ' on' : ''}" href="#toolkit">${t('study.tab.toolkit')}</a><a class="chip${active === 'glossary' ? ' on' : ''}" href="#glossary">${t('study.tab.glossary')}</a></div>`;
}
function docCard(d, i) {
  const tone = TONEVAR[d.tone] || (/^c\d{1,2}$/.test(d.tone) ? d.tone : 'c4');
  return `<article class="dcard card" style="--dt:var(--${tone});--on-tone:var(${tone[0] === 's' ? '--ink' : `--on-${tone},var(--on-accent)`})"><div class="dth"><img src="${d.thumb}" alt="First page of ${esc(d.title)}" loading="lazy"></div>
    <div class="dbody"><span class="sticker">${esc(d.badge)}</span><h3 lang="en" dir="ltr">${esc(d.title)}</h3><p class="dsub" lang="en" dir="ltr">${esc(d.sub)}</p><p class="dpg">${dpages(d.pages)}</p>
      <div class="row"><button type="button" class="btn sm" data-act="dlsave" data-i="${i}">${ico('book')}${t('dl.btn')}</button><a class="btn sm ghost" href="${d.file}" target="_blank" rel="noopener">${t('dl.open')}</a></div><p class="dlmsg" id="dlm-${i}" role="status"></p></div></article>`;
}
function vDocs() {
  const hwCount = DOCS.filter(d => /^hw\d{1,2}$/.test(d.group)).length;
  const sections = DGROUPS.map(g => { const list = DOCS.map((d, i) => [d, i]).filter(x => x[0].group === g); if (!list.length) return ''; return `<section class="grid" style="gap:.8rem"><h2 class="h-md">${t('dl.g.' + g)}</h2><div class="grid dgrid">${list.map(x => docCard(x[0], x[1])).join('')}</div></section>`; }).join('');
  return `<div class="wrap page">${meTabs('docs')}<div class="grid" style="gap:.6rem"><p class="eyebrow">${t('nav.me')}</p><h1 class="h-xl">${t('dl.title')}</h1><p class="lead">${t('dl.lead')}</p>
    <div class="dsteps"><span><b>1</b>${t('dl.steps1')}</span><span><b>2</b>${t('dl.steps2')}</span><span><b>3</b>${t('dl.steps3')}</span></div>
    ${hwCount ? `<div class="row"><button type="button" class="btn lg" data-act="dlzip">${ico('book')}${t('dl.zip')}</button></div><p class="muted dzn">${t('dl.zipnote')}</p><p class="dlmsg" id="dlm-zip" role="status"></p>` : ''}</div>${sections}</div>`;
}
const dlSay = (el, msg, cls) => { if (el) { el.className = 'dlmsg ' + (cls || ''); el.textContent = msg; } };
async function dlSave(i) {
  const d = DOCS[i]; const m = $('#dlm-' + i); const dl = await dlReady();
  if (!dl) { dlSay(m, t('dl.nosave'), 'bad'); return; }
  dlSay(m, t('dl.get'));
  try { const r = await fetch(d.file); if (!r.ok) throw { code: 'fetch' }; const blob = await r.blob(); await dl.save({ filename: d.name, data: blob }); dlSay(m, t('dl.saved'), 'ok'); }
  catch (e) { dlSay(m, e && e.code === 'declined' ? t('dl.declined') : t('dl.fail'), 'bad'); }
}
const CRC = (() => { const tb = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; tb[n] = c >>> 0; } return tb; })();
const crc32 = u => { let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
function makeZip(list) {
  const enc = new TextEncoder(), parts = [], cen = [], u16 = n => [n & 255, (n >> 8) & 255], u32 = n => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255]; let off = 0;
  for (const f of list) { const nm = enc.encode(f.name), crc = crc32(f.data), sz = f.data.length; const h = new Uint8Array([0x50, 0x4b, 3, 4, ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(crc), ...u32(sz), ...u32(sz), ...u16(nm.length), ...u16(0)]); parts.push(h, nm, f.data); cen.push({ nm, crc, sz, off }); off += h.length + nm.length + sz; }
  let cs = 0; for (const c of cen) { const h = new Uint8Array([0x50, 0x4b, 1, 2, ...u16(20), ...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(c.crc), ...u32(c.sz), ...u32(c.sz), ...u16(c.nm.length), ...u16(0), ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(c.off)]); parts.push(h, c.nm); cs += h.length + c.nm.length; }
  parts.push(new Uint8Array([0x50, 0x4b, 5, 6, 0, 0, 0, 0, ...u16(cen.length), ...u16(cen.length), ...u32(cs), ...u32(off), 0, 0]));
  return new Blob(parts, { type: 'application/zip' });
}
async function dlZip() {
  const m = $('#dlm-zip'); const dl = await dlReady(); if (!dl) { dlSay(m, t('dl.nosave'), 'bad'); return; }
  dlSay(m, t('dl.packing'));
  try {
    const list = []; const hw = DOCS.filter(d => /^hw\d{1,2}$/.test(d.group));
    for (const d of hw) { const r = await fetch(d.file); if (!r.ok) throw { code: 'fetch' }; list.push({ name: 'Murphy_Homework/Week' + d.group.slice(2) + '/' + d.name, data: new Uint8Array(await r.arrayBuffer()) }); }
    await dl.save({ filename: 'Murphy_Homework_All_60.zip', data: makeZip(list) }); dlSay(m, t('dl.saved'), 'ok');
  } catch (e) { dlSay(m, e && e.code === 'declined' ? t('dl.declined') : t('dl.fail'), 'bad'); }
}
function docAct(act, el) {
  if (act === 'dlsave') { dlSave(+el.dataset.i); return true; }
  if (act === 'dlzip') { dlZip(); return true; }
  return false;
}

function hwCard(l) {
  const i = DOCS.findIndex(d => d.id === 'HW' + l.code); if (i < 0) return '';
  const d = DOCS[i];
  return `<div class="card hwcard"><div><p class="eyebrow">${t('dl.hw')}</p><h3 lang="en" dir="ltr">${l.code} · ${esc(d.title)}</h3><p class="dsub" lang="en" dir="ltr">${esc(d.sub)}</p></div><div class="row"><button type="button" class="btn sm" data-act="dlsave" data-i="${i}">${ico('book')}${t('dl.btn')}</button><a class="btn sm ghost" href="#docs">${t('me.tab.docs')}</a></div><p class="dlmsg" id="dlm-${i}" role="status"></p></div>`;
}

