/* Teacher answer keys for the 40 homework sheets of Weeks 5-12 (same look as the Week 1-4 keys).
   Output: work/pdf_out/pdf/keys/keys_5-12.pdf + work/pdf_out/thumb/keys_5-12.jpg + meta_keys.json,
   and copies of the PDF and its picture in teacher-keys/ (the Teacher Keys page) */
const fs = require('fs'), path = require('path'), cp = require('child_process');
const { chromium } = require('playwright');
const { ROOT, esc, CSS, header, keyFor, docHTML } = require('./lib.js');
const { openRenderer, TMP } = require('./render.js');
const MODELS = require('./data/models.js');
const OUT = path.join(ROOT, 'work', 'pdf_out');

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
  const sheets = []; for (let u = 5; u <= 12; u++) require(`./data/u${u}.js`).forEach(s => sheets.push(s));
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
  const hd = header({ kind: 'Teacher keys', right: 'Homework 5.1 to 12.5', rightSub: 'Teacher only' });
  const html = pages.map((p, k) => `<div class="sheet">${hd}${k === 0 ? `<h1 class="kt">Homework <i>answer keys</i></h1><div class="kcap">Teacher copy for Weeks 5 to 12. Open tasks show one model answer, not the only answer.</div>` : ''}${p.map(i => cards[i]).join('')}</div>`).join('');
  const r = await openRenderer();
  const fit = await r.pdf(`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Homework answer keys Weeks 5-12</title>${require('./lib.js').FONTCSS()}<style>${wrapCss(CSS)}</style></head><body>${html}</body></html>`,
    path.join(OUT, 'pdf/keys/keys_5-12.pdf'), { footer: 'Sunyur e-Learning · Teacher keys · Weeks 5–12', maxZoom: 1.0 });
  await r.close();
  console.log('zoom per page', fit.map(x => x.z).join(' '), '| tight:', fit.filter(x => x.z < 0.85).length);
  // 3) thumbnail of the first page (same size as the other document thumbs)
  fs.mkdirSync(path.join(OUT, 'thumb'), { recursive: true });
  cp.execFileSync('pdftoppm', ['-f', '1', '-l', '1', '-jpeg', '-jpegopt', 'quality=82', '-scale-to-x', '315', '-scale-to-y', '445', '-singlefile', path.join(OUT, 'pdf/keys/keys_5-12.pdf'), path.join(OUT, 'thumb/keys_5-12')]);
  for (const [from, to] of [['pdf/keys/keys_5-12.pdf', 'pdf/keys_5-12.pdf'], ['thumb/keys_5-12.jpg', 'thumb/keys_5-12.jpg']]) fs.copyFileSync(path.join(OUT, from), path.join(ROOT, 'teacher-keys', to));
  fs.writeFileSync(path.join(OUT, 'meta_keys.json'), JSON.stringify({ pages: pages.length, perPage: pages.map(p => p.length), zoom: fit.map(x => x.z) }));
})();
