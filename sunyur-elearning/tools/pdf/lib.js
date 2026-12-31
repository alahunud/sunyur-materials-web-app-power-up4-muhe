/* Shared pieces for the printable PDFs (HTML rendered by Chromium): styles, header band, task renderers.
   The look follows the app: Bricolage Grotesque + Atkinson Hyperlegible Next, mandala logo, tick band. */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const FONTS = path.join(__dirname, 'fonts');
const { C } = require('../course.js');

/* The styles use Murphy's colours. A course with its own look (src/css/20_look.css) gets its colours in their place, just before a page is printed. */
const LOOK = path.join(ROOT, 'src', 'css', '20_look.css'), WAS = { '#2a130c': 'ink', '#0b0807': 'ink', '#ff4b2b': 'verm', '#c9341a': 'brick', '#ff8a1f': 'orange', '#12b8a2': 'teal', '#0a7566': 'teal-t', '#ffb627': 'amber', '#ffd9b0': 's1', '#bdeee4': 's2', '#ffc5b8': 's3', '#ffe7a8': 's4', '#fffdf8': 'card', '#e0c08a': 'line', '#e0c8a0': 'line', '#d9b98a': 'line2', '#c9a35e': 'line2', '#6b4a38': 'mut' };
const paint = !fs.existsSync(LOOK) ? html => html : (() => {
  const now = {}; for (const [, k, v] of fs.readFileSync(LOOK, 'utf8').split('}')[0].matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})\b/gi)) now[k] = v;
  return html => html.replace(/#[0-9a-f]{6}\b/gi, h => now[WAS[h.toLowerCase()]] || h).replace(/rgba\(201,163,94,/g, now.line2 ? `rgba(${[1, 3, 5].map(i => parseInt(now.line2.slice(i, i + 2), 16)).join()},` : '$&');
})();

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const blanks = s => esc(s).replace(/___/g, '<span class="blank"></span>');

/* a tiny seeded shuffle so the right-hand column of a matching task is stable between builds */
function shuffle(n, seed) {
  let h = 2166136261; for (const c of String(seed)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } h >>>= 0 || 1;
  const rnd = () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; };
  const idx = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  if (n > 1 && idx.every((v, i) => v === i)) idx.push(idx.shift());
  return idx;
}

const LOGO = (() => {
  let sp = ''; for (let i = 0; i < 16; i++) sp += `<path d="M24 3.5l2.2 5.2h-4.4z" fill="${i % 2 ? '#ff4b2b' : '#ffb627'}" transform="rotate(${i * 22.5} 24 24)"/>`;
  return `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23.5" fill="#0b0807"/>${sp}<circle cx="24" cy="24" r="13.5" fill="none" stroke="#12b8a2" stroke-width="2.2" stroke-dasharray="1.6 2.6"/><circle cx="24" cy="24" r="9" fill="#ff8a1f"/><circle cx="24" cy="24" r="5.2" fill="#0b0807"/><circle cx="24" cy="24" r="2.4" fill="#ffb627"/></svg>`;
})();

const CSS = `
:root{--ink:#2a130c;--verm:#ff4b2b;--brick:#c9341a;--orange:#ff8a1f;--teal:#12b8a2;--teal-t:#0a7566;--amber:#ffb627;--s1:#ffd9b0;--s2:#bdeee4;--s3:#ffc5b8;--s4:#ffe7a8;--card:#fffdf8;--line:#e0c08a;--mut:#6b4a38}
*{box-sizing:border-box}
body{margin:0;font-family:'Atkinson Hyperlegible Next',system-ui,sans-serif;color:var(--ink);line-height:1.42;-webkit-print-color-adjust:exact;print-color-adjust:exact}
h1,h2,h3{font-family:'Bricolage Grotesque',sans-serif;margin:0}
.sheet{break-after:page;position:relative;font-size:calc(9.6pt * var(--z,1))}
.sheet:last-child{break-after:auto}
.hd{display:flex;align-items:center;gap:.7em;justify-content:space-between}
.hd .l{display:flex;align-items:center;gap:.65em}
.hd svg{width:2.55em;height:2.55em;flex:none}
.hd .b{font:700 1.5em/1 'Bricolage Grotesque',sans-serif}
.hd .k{font:700 .66em/1.2 'Atkinson Hyperlegible Next';letter-spacing:.16em;color:var(--brick);text-transform:uppercase;margin-top:.35em}
.hd .r{text-align:right;font-size:.82em;line-height:1.3}
.hd .r b{display:block;color:var(--brick);font-size:1.05em}
.band{display:block;width:100%;height:.62em;margin:.55em 0 .8em}
h1.t{font-weight:800;font-size:2.55em;letter-spacing:-.025em;line-height:1.05}
h1.t i{font-family:'Instrument Serif',serif;font-weight:400;color:var(--brick);letter-spacing:0}
.sub{color:var(--mut);font-size:.88em;margin:.35em 0 .75em}
.chips{display:flex;flex-wrap:wrap;gap:.45em;margin:.1em 0 .9em}
.chips span{border:1.2px solid var(--ink);border-radius:99px;padding:.12em .75em;font-weight:700;font-size:.78em;background:var(--card)}
.chips .c1{background:var(--s1)}.chips .c2{background:var(--s2)}.chips .c3{background:var(--s4)}.chips .c4{background:var(--s3)}
.namebox{display:flex;align-items:center;gap:1.3em;border:1.4px solid var(--ink);border-radius:.9em;background:var(--s4);padding:.45em .9em;box-shadow:0 .16em 0 var(--ink);margin-bottom:.7em;font-size:.95em}
.namebox small{font-size:.82em;margin-right:.35em}
.namebox b{font:700 1.2em 'Bricolage Grotesque'}
.namebox .ln2{display:inline-block;width:8em;border-bottom:1.1px solid var(--ink);margin-left:.4em}
.namebox .sc{display:inline-block;width:2.1em;height:1.55em;border:1.2px solid var(--ink);border-radius:.4em;background:#fff;vertical-align:middle;margin:0 .2em}
.task{display:flex;gap:.55em;align-items:center;margin:.85em 0 .4em;font-weight:700;font-size:1.02em;break-after:avoid}
.task .n{flex:none;width:1.55em;height:1.55em;border-radius:50%;background:var(--orange);border:1.2px solid var(--ink);display:grid;place-items:center;font:800 .8em 'Bricolage Grotesque'}
.box{border:1.3px dashed var(--ink);background:var(--s4);border-radius:.8em;text-align:center;font-weight:700;padding:.3em .8em;margin:.4em 0 .5em;line-height:1.35}
.it{margin:.28em 0;line-height:1.5}
.no{display:inline-block;min-width:1.35em}
.blank{display:inline-block;min-width:4.2em;border-bottom:1.1px solid var(--ink);margin:0 .15em}
.blank.w{min-width:7em}
.two{display:grid;grid-template-columns:1fr 1fr;gap:0 1.5em}
.ln{border-bottom:1px solid #c9a35e;height:1.75em}
.ln.s{height:1.45em}
.q{margin-top:.5em}
.mt{display:grid;grid-template-columns:1fr 1fr;gap:.1em 2em;margin:.3em 0}
.ans{margin:.5em 0 .2em;font-weight:700;display:flex;flex-wrap:wrap;gap:.4em 1.1em}
.ans span i{display:inline-block;width:2.6em;border-bottom:1.1px solid var(--ink);margin-left:.25em}
.opt{font-weight:700;white-space:nowrap;margin-left:.9em;color:var(--mut);font-size:.86em;border:1.1px solid var(--line);border-radius:.6em;padding:.02em .55em;background:var(--card)}
.sq{display:inline-block;width:1.25em;height:1.25em;border:1.2px solid var(--ink);border-radius:.3em;vertical-align:-.25em;margin-right:.5em;background:#fff}
.read{border:1.3px solid var(--ink);border-radius:.8em;background:var(--s1);padding:.55em .8em;margin:.3em 0 .4em;line-height:1.5}
.read b.h{display:block;margin-bottom:.1em;font-family:'Bricolage Grotesque';font-size:1.02em}
.think{border:1.3px solid var(--ink);border-radius:.8em;background:var(--s2);padding:.5em .8em;margin:.3em 0 .35em}
.think .lab{font:700 .72em 'Atkinson Hyperlegible Next';letter-spacing:.15em;color:var(--teal-t);text-transform:uppercase}
.think i{display:block;margin-top:.15em;color:var(--ink)}
table.tb{border-collapse:collapse;width:100%;margin:.3em 0 .4em;font-size:.95em}
table.tb th{background:var(--s4);text-align:left;padding:.25em .5em;border:1.1px solid var(--ink);font-weight:700}
table.tb td{padding:.25em .5em;border:1.1px solid var(--ink);background:var(--card)}
.key{color:#0a7566;font-weight:700}
.draw{border:1.3px dashed var(--ink);border-radius:.8em;background:repeating-linear-gradient(0deg,transparent 0 1.4em,rgba(201,163,94,.18) 1.4em calc(1.4em + 1px)),var(--card);position:relative;margin:.3em 0 .4em}
.draw span{position:absolute;left:.7em;bottom:.35em;font-size:.78em;color:var(--mut);font-style:italic}
`;

const FONTCSS = () => `<link rel="stylesheet" href="${path.relative(path.join(ROOT, 'work', 'pdf_tmp'), path.join(FONTS, 'local.css')).replace(/\\/g, '/')}">`;

const BAND = '<svg class="band" viewBox="0 0 1200 11" preserveAspectRatio="xMinYMid slice" aria-hidden="true"><defs><pattern id="bp" width="8" height="11" patternUnits="userSpaceOnUse"><circle cx="2" cy="2.6" r="1.7" fill="#ff4b2b"/><circle cx="6" cy="8.1" r="1.7" fill="#12b8a2"/></pattern></defs><rect width="1200" height="11" fill="url(#bp)"/></svg>';
const header = ({ kind, right, rightSub }) => `<div class="hd"><div class="l">${LOGO}<div><div class="b">Sunyur e-Learning</div><div class="k">${C.name}'s English Studio · ${esc(kind)}</div></div></div><div class="r"><b>${esc(right)}</b>${esc(rightSub || '')}</div></div>${BAND}`;

/* ── task renderers ── */
const T = {
  gap: (x, no) => `<div class="task"><span class="n">${no}</span>${esc(x.t)}</div>${x.box ? `<div class="box">${x.box.map(esc).join(' · ')}</div>` : ''}${x.items.map((s, i) => `<div class="it"><span class="no">${i + 1}.</span>${blanks(String(s).split('|')[0])}</div>`).join('')}`,
  match: (x, no, seed) => {
    const idx = shuffle(x.pairs.length, seed + x.t); const L = 'abcdefgh';
    return `<div class="task"><span class="n">${no}</span>${esc(x.t)}</div><div class="mt"><div>${x.pairs.map((p, i) => `<div class="it"><span class="no">${i + 1}.</span>${esc(p[0])}</div>`).join('')}</div><div>${idx.map((k, i) => `<div class="it"><span class="no">${L[i]}.</span>${esc(x.pairs[k][1])}</div>`).join('')}</div></div><div class="ans">${x.pairs.map((p, i) => `<span>${i + 1}<i></i></span>`).join('')}</div>`;
  },
  tf: (x, no) => `<div class="task"><span class="n">${no}</span>${esc(x.t)}</div>${x.items.map((s, i) => `<div class="it"><span class="no">${i + 1}.</span>${esc(s[0])}<span class="opt">T / F</span></div>`).join('')}`,
  choice: (x, no) => `<div class="task"><span class="n">${no}</span>${esc(x.t)}</div>${x.items.map((s, i) => `<div class="it"><span class="no">${i + 1}.</span>${blanks(s[0])}<span class="opt">${x.opts.map(esc).join(' / ')}</span></div>`).join('')}`,
  fix: (x, no) => `<div class="task"><span class="n">${no}</span>${esc(x.t)}</div>${x.items.map((s, i) => `<div class="it"><span class="no">${i + 1}.</span>${esc(s[0])}</div><div class="ln s"></div>`).join('')}`,
  order: (x, no) => `<div class="task"><span class="n">${no}</span>${esc(x.t)}</div>${x.items.map((s, i) => `<div class="it"><span class="no">${i + 1}.</span>${s[0].map(esc).join(' / ')}</div><div class="ln s"></div>`).join('')}`,
  num: (x, no) => `<div class="task"><span class="n">${no}</span>${esc(x.t)}</div>${x.items.map(s => `<div class="it"><span class="sq"></span>${esc(s)}</div>`).join('')}`,
  tick: (x, no) => `<div class="task"><span class="n">${no}</span>${esc(x.t)}</div>${x.items.map(s => `<div class="it"><span class="sq"></span>${esc(s)}</div>`).join('')}`,
  write: (x, no) => `<div class="task"><span class="n">${no}</span>${esc(x.t)}</div>${x.frame ? `<div class="box" style="font-weight:400;font-style:italic">${esc(x.frame)}</div>` : ''}${(x.qs && x.qs.length) ? x.qs.map(q => `<div class="q">${esc(q)}</div>${'<div class="ln"></div>'.repeat(x.n || 1)}`).join('') : '<div class="ln"></div>'.repeat(x.n || 3)}`,
  read: (x, no) => `<div class="task"><span class="n">${no}</span>${esc(x.t)}</div><div class="read"><b class="h">${esc(x.title)}</b>${esc(x.text)}</div>${x.qs.map((q, i) => `<div class="q"><span class="no">${i + 1}.</span>${esc(q[0])}</div><div class="ln s"></div>`).join('')}`,
  table: (x, no) => `<div class="task"><span class="n">${no}</span>${esc(x.t)}</div><table class="tb"><tr>${x.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr>${x.rows.map(r => `<tr>${r.map(c => `<td>${c === '___' ? '<span class="blank w"></span>' : esc(c)}</td>`).join('')}</tr>`).join('')}</table>${(x.qs || []).map((q, i) => `<div class="q"><span class="no">${i + 1}.</span>${esc(q[0])}</div><div class="ln s"></div>`).join('')}`,
  draw: (x, no) => `<div class="task"><span class="n">${no}</span>${esc(x.t)}</div><div class="draw" style="height:${x.h || 34}mm"><span>${esc(x.cap || '')}</span></div>`,
  think: (x, no) => `<div class="task"><span class="n">${no}</span>${esc(x.head || 'Think it through.')}</div><div class="think"><span class="lab">Think</span><div>${esc(x.txt)}</div>${x.frame ? `<i>${esc(x.frame)}</i>` : ''}</div>${'<div class="ln"></div>'.repeat(x.n || 3)}`
};

/* teacher key: the same tasks with the answers filled in */
function keyFor(x) {
  switch (x.k) {
    case 'gap': return x.items.map((s, i) => `${i + 1}. ${String(s).split('|')[1] || ''}`);
    case 'match': return x.pairs.map((p, i) => `${i + 1} → ${p[1]}`);
    case 'tf': case 'choice': return x.items.map((s, i) => `${i + 1}. ${s[1]}`);
    case 'fix': case 'order': return x.items.map((s, i) => `${i + 1}. ${s[1]}`);
    case 'num': return [x.key.map((n, i) => `${i + 1}→${n}`).join('   ')];
    case 'read': return x.qs.map((q, i) => `${i + 1}. ${q[1]}`);
    case 'table': return x.key ? x.key.map((q, i) => `${i + 1}. ${q}`) : (x.qs || []).map((q, i) => `${i + 1}. ${q[1]}`);
    default: return Array.isArray(x.key) ? x.key.map((q, i) => `${i + 1}. ${q}`) : null;
  }
}

function homeworkHTML(sheet, unitTitle, wk) {
  let no = 0; const seed = 'hw' + sheet.id;
  const tasks = sheet.tasks.map(x => T[x.k](x, ++no, seed)).join('');
  return `<div class="sheet">${header({ kind: 'Homework', right: `Week ${wk} · Lesson ${sheet.id}`, rightSub: unitTitle })}
    <h1 class="t">${esc(sheet.title)}</h1><div class="sub">${esc(sheet.sub)} · Week ${wk}</div>
    <div class="namebox"><span><small>Name</small><b>${esc(C.name)}</b></span><span><small>Date</small><span class="ln2"></span></span><span><small>Score</small><span class="sc"></span> / <span class="sc"></span></span></div>
    ${tasks}</div>`;
}

const docHTML = (body, title) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${esc(title)}</title>${FONTCSS()}<style>${CSS}</style></head><body>${body}</body></html>`;
const footerTpl = left => `<div style="width:100%;font-size:6.5pt;color:#6b4a38;padding:0 13mm;display:flex;justify-content:space-between;font-family:Helvetica,Arial,sans-serif"><span>${esc(left)}</span><span>Page <span class="pageNumber"></span> of <span class="totalPages"></span></span></div>`;

module.exports = { paint, ROOT, esc, blanks, shuffle, LOGO, CSS, FONTCSS, header, T, keyFor, homeworkHTML, docHTML, footerTpl };
