/* Teacher answer keys for the homework sheets.
   Output: work/pdf_out/pdf/keys/<name>.pdf + work/pdf_out/thumb/<name>.jpg + meta_keys.json (the name is SY.course.keys, or keys),
   and copies of the PDF and its picture in teacher-keys/ (the Teacher Keys page) */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const { chromium } = require('playwright');
const { ROOT, esc, CSS, header, keyFor, docHTML } = require('./lib.js');
const { C, sheets: weeks, span } = require('../course.js');
const { openRenderer, TMP } = require('./render.js');
const MODELS = require('./data/models.js');
const OUT = path.join(ROOT, 'work', 'pdf_out'), KEYS = C.keys || 'keys';

const KCSS = `
.kt{font:800 2.55em/1.05 'Bricolage Grotesque',sans-serif;letter-spacing:-.025em;margin:.05em 0 .05em}
.kt i{font-family:'Instrument Serif',serif;font-weight:400;color:var(--brick);letter-spacing:0}
.kcap{color:var(--mut);font-size:.88em;margin:.2em 0 .6em}
.kcard{border:1.3px solid var(--ink);border-radius:.8em;background:var(--card);padding:.5em .9em .55em;margin:.55em 0;break-inside:avoid}
.kcard h3{font:800 .86em 'Atkinson Hyperlegible Next',sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--brick);margin:0 0 .15em}
.kn{font-weight:800;margin:.4em 0 .1em;font-family:'Bricolage Grotesque',sans-serif}
.kl{margin:0;padding-left:1.1em;line-height:1.45}
.km{line-height:1.45}
.km i.l{font-style:italic;margin-right:.3em}
.km.open{font-style:italic;color:var(--mut)}
`;

function taskKey(sheetId, x, i) {
  const lines = keyFor(x); const m = MODELS[sheetId + '#' + (i + 1)];
  let body;
  if (lines && lines.length) {
    body = lines.map(l => `<div class="kl">${esc(l)}</div>`).join('');
  } else if (m) {
    if (/^Open task/.test(m)) body = `<div class="km open">${esc(m)}</div>`;
    else body = `<div class="km"><i class="l">Model:</i>${m.split(' / ').map(esc).join('<br>')}</div>`;
  } else {
    console.warn('  no key or model for', sheetId, 'task', i + 1, x.k); body = '<div class="km open">Open task.</div>';
  }
  return `<div class="kn">${i + 1}.</div>${body}`;
}

function cardHTML(s) {
  return `<div class="kcard"><h3>${esc(s.id)} · ${esc(s.hw.title)}</h3>${s.hw.tasks.map((x, i) => taskKey(s.id, x, i)).join('')}</div>`;
}

(async () => {
  const sheets = []; for (const u of weeks) require(`./data/u${u}.js`).forEach(s => sheets.push(s));
  const cards = sheets.map(cardHTML);
  const wrapCss = css => css + KCSS;
  // 1) measure each card at natural size, then pack into pages
  const browser = await chromium.launch();
  const mp = await browser.newPage({ viewport: { width: 695, height: 1000 } });
  fs.mkdirSync(TMP, { recursive: true });
  const f = path.join(TMP, 'keys_measure.html');
  fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8">${require('./lib.js').FONTCSS()}<style>${wrapCss(CSS)}</style></head><body><div class="sheet">${cards.join('')}</div></body></html>`);
  await mp.goto('file://' + f, { waitUntil: 'load' }); await mp.evaluate(() => document.fonts.ready);
  const hs = await mp.evaluate(() => [...document.querySelectorAll('.kcard')].map(e => { const cs = getComputedStyle(e); return e.getBoundingClientRect().height + parseFloat(cs.marginTop) + parseFloat(cs.marginBottom); }));
  await browser.close(); fs.unlinkSync(f);
  const CAP = +process.argv[2] || 1010, FIRST = CAP - 120; // the first page also carries the big title
  const pages = []; let cur = [], used = 0, cap = FIRST;
  sheets.forEach((s, i) => {
    if (cur.length && used + hs[i] > cap) { pages.push(cur); cur = []; used = 0; cap = CAP; }
    cur.push(i); used += hs[i];
  });
  if (cur.length) pages.push(cur);
  console.log('cards', cards.length, 'pages', pages.length, 'per page', pages.map(p => p.length).join(','));
  // 2) build the pages
  const hd = header({ kind: 'Teacher keys', right: `Homework ${sheets[0].id} to ${sheets[sheets.length - 1].id}`, rightSub: 'Teacher only' });
  const html = pages.map((p, k) => `<div class="sheet">${hd}${k === 0 ? `<h1 class="kt">Homework <i>answer keys</i></h1><div class="kcap">Teacher copy for ${span()}. Open tasks show one model answer, not the only answer.</div>` : ''}${p.map(i => cards[i]).join('')}</div>`).join('');
  const r = await openRenderer();
  const fit = await r.pdf(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Homework answer keys ${span('-')}</title>${require('./lib.js').FONTCSS()}<style>${wrapCss(CSS)}</style></head><body>${html}</body></html>`,
    path.join(OUT, `pdf/keys/${KEYS}.pdf`), { footer: `Sunyur e-Learning · Teacher keys · ${span('–')}`, maxZoom: 1.0 });
  await r.close();
  console.log('zoom per page', fit.map(x => x.z).join(' '), '| tight:', fit.filter(x => x.z < 0.85).length);
  // 3) thumbnail of the first page (same size as the other document thumbs)
  fs.mkdirSync(path.join(OUT, 'thumb'), { recursive: true });
  cp.execFileSync('pdftoppm', ['-f', '1', '-l', '1', '-jpeg', '-jpegopt', 'quality=82', '-scale-to-x', '315', '-scale-to-y', '445', '-singlefile', path.join(OUT, `pdf/keys/${KEYS}.pdf`), path.join(OUT, `thumb/${KEYS}`)]);
  for (const [from, to] of [[`pdf/keys/${KEYS}.pdf`, `pdf/${KEYS}.pdf`], [`thumb/${KEYS}.jpg`, `thumb/${KEYS}.jpg`]]) { const dst = path.join(ROOT, 'teacher-keys', to); fs.mkdirSync(path.dirname(dst), { recursive: true }); fs.copyFileSync(path.join(OUT, from), dst); }
  fs.writeFileSync(path.join(OUT, 'meta_keys.json'), JSON.stringify({ pages: pages.length, perPage: pages.map(p => p.length), zoom: fit.map(x => x.z) }));
})();
