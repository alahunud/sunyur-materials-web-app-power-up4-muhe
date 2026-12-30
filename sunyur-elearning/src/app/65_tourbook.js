/* Tour Book (Weeks 5–12): the last lesson of each week is one page of the book.
   What the student writes in those lessons is collected here, ready to read, copy or save. */
const tbPages = () => Object.values(ITEMS).filter(it => it.tb).sort((a, b) => a.tb - b.tb).map(it => {
  const l = it.set.lesson, st = IS(it.id), txt = String(st.v || '').trim();
  return { it, l, u: l.u, ui: l.ui, page: it.tb - 4, txt, state: resolved(it.id) && txt ? 'done' : txt ? 'draft' : 'new' };
});
const tbDone = () => tbPages().filter(p => p.state === 'done').length;
const tbTitle = () => t('tb.name', { name: ST.name || 'Murphy' });
function tbCompile() {
  const out = [tbTitle(), ''];
  tbPages().forEach(p => { out.push(`${t('tb.page', { n: p.page })} · ${tl(p.u.tour)} (${t('week', { n: p.ui + 1 })})`, p.txt || `(${t('tb.s.new')})`, ''); });
  return out.join('\n').trim() + '\n';
}
function tbCard(p, compact) {
  const stl = { new: 'todo', draft: 'todo', done: 'ok' }[p.state];
  const body = p.txt ? `<div class="tbtext" lang="en" dir="ltr">${esc(p.txt)}</div>` : `<p class="muted">${t('tb.empty')}</p>`;
  return `<article class="card tbpage" data-u="${p.ui + 1}"><header><span class="tbn" aria-hidden="true">${p.page}</span><div><p class="eyebrow">${t('week', { n: p.ui + 1 })} · ${t('tb.page', { n: p.page })}</p><h3>${esc(tl(p.u.tour))}</h3></div><span class="status ${stl}">${t('tb.s.' + p.state)}</span></header>${body}${compact ? '' : `<div class="row"><a class="btn sm ghost" href="${lessonHref(p.l)}">${t('tb.open', { l: p.l.code })}${ico('right', 'flip')}</a></div>`}</article>`;
}
function tourBookHTML(compact) {
  const ps = tbPages(), d = ps.filter(p => p.state === 'done').length;
  return `<div class="tbook${compact ? ' compact' : ''}" data-tbook><div class="tbbar"><b>${esc(tbTitle())}</b><span>${t('tb.progress', { d, n: ps.length })}</span><div class="meter"><i style="width:${Math.round(100 * d / Math.max(1, ps.length))}%"></i></div></div>
    <div class="grid tbgrid">${ps.map(p => tbCard(p, compact)).join('')}</div>
    <div class="row"><button type="button" class="btn sm" data-act="tbcopy">${ico('copy')}${t('tb.copy')}</button><button type="button" class="btn sm ghost" data-act="tbsave">${ico('book')}${t('tb.save')}</button></div><p class="dlmsg" id="dlm-tb" role="status"></p></div>`;
}
function vTourBook() {
  return `<div class="wrap page"><div class="grid" style="gap:1.4rem"><div class="grid" style="gap:.5rem;max-width:var(--col)"><p class="eyebrow">${t('tb.eyebrow')}</p><h1 class="h-xl">${esc(tbTitle())}</h1><p class="lead">${t('tb.lead')}</p></div>
    ${tourBookHTML(false)}<p class="tip">${ico('bulb')}<span>${t('tb.tip')}</span></p></div></div>`;
}
async function tbSave() {
  const m = $('#dlm-tb'); const dl = await dlReady(); if (!dl) { dlSay(m, t('dl.nosave'), 'bad'); return; }
  dlSay(m, t('dl.get'));
  try { await dl.save({ filename: 'Murphy_Tour_Book.txt', data: new Blob([tbCompile()], { type: 'text/plain;charset=utf-8' }) }); dlSay(m, t('dl.saved'), 'ok'); }
  catch (e) { dlSay(m, e && e.code === 'declined' ? t('dl.declined') : t('dl.fail'), 'bad'); }
}
function tbAct(act) {
  if (act === 'tbcopy') { copyText(tbCompile(), t('tb.copied')); return true; }
  if (act === 'tbsave') { tbSave(); return true; }
  return false;
}
