// PDF kit: every page becomes a board, so all pens, shapes, stickers and notes work on it. Export writes a new PDF.
import { app, settings, h, icon, ibtn, toast, clamp, openFiles, saveFile, emit, ask, nid, saveSettings } from './core.js';
import { addAsset, needAsset, assets, boards, newBoard, dirty, lineRects, snapshot, add, canvasAsset, toLocal, zoomOf, W, H, touched } from './scene.js';
import { reg } from './tools.js';
import { setTool } from './input.js';
import { btn, hint, section, row } from './ui.js';

const SCALE = 1.5, docs = new Map(); let lib = null;
async function pdfjs() { if (!lib) { lib = await import('./lib/pdf.js'); lib.GlobalWorkerOptions.workerSrc = new URL('./lib/pdf.worker.js', import.meta.url).href; } return lib; }
async function docOf(id) { if (!docs.has(id)) docs.set(id, (async () => { const a = await needAsset(id); if (!a) throw new Error('missing'); const L = await pdfjs(); return L.getDocument({ data: new Uint8Array(await a.blob.arrayBuffer()), isEvalSupported: false }).promise; })()); return docs.get(id); }
const recent = [];
const kit = app.pdf = {
  async open(file) {
    toast('Opening ' + file.name + ' …', { ms: 9000, key: 'pdf' });
    try {
      const a = await addAsset(file.type ? file : new Blob([file], { type: 'application/pdf' }), file.name), doc = await docOf(a.id), n = doc.numPages, list = [], name = file.name.replace(/\.pdf$/i, '');
      for (let i = 1; i <= n; i++) { const v = (await doc.getPage(i)).getViewport({ scale: SCALE }), b = newBoard({ name: n > 1 ? `${name}, page ${i}` : name, w: Math.round(v.width), h: Math.round(v.height), bg: { type: 'pdf', doc: a.id, page: i } }); b.group = a.id; list.push(b); }
      app.addBoards(list); toast(`${n} page${n > 1 ? 's' : ''} ready. Every tool works on them.`, { key: 'pdf' }); kit.minis(a.id);
    } catch (e) { toast(e?.name === 'PasswordException' ? 'This PDF has a password. Save a copy without it first.' : 'This PDF could not be opened.', { key: 'pdf' }); }
  },
  /** Small pictures of every page for the strip, drawn one by one in the background. */
  async minis(id) { for (const b of boards.filter(x => x.bg.doc === id).slice(0, 80)) { if (b.bg.mini || b.bg.cv) continue; try { const pg = await (await docOf(id)).getPage(b.bg.page), v = pg.getViewport({ scale: 220 / b.w * SCALE }), c = document.createElement('canvas'); c.width = Math.round(v.width); c.height = Math.round(v.height); await pg.render({ canvasContext: c.getContext('2d'), viewport: v }).promise; b.bg.mini = c; emit('thumb', b); } catch { return; } } },
  /** Draws a page once it is needed, and forgets the ones not used lately. */
  async render(b) {
    if (b.bg.busy || b.bg.cv) return b.bg.busy; return (b.bg.busy = (async () => { try { const doc = await docOf(b.bg.doc), pg = await doc.getPage(b.bg.page), v1 = pg.getViewport({ scale: SCALE }), k = clamp(Math.min(2, app.dpr * 1.25), 1, Math.sqrt(9e6 / (b.w * b.h))), v = pg.getViewport({ scale: SCALE * k }), c = document.createElement('canvas'); c.width = Math.round(v.width); c.height = Math.round(v.height); await pg.render({ canvasContext: c.getContext('2d'), viewport: v }).promise; b.bg.cv = c; recent.push(b); if (recent.length > 8) { const o = recent.shift(); if (o !== app.surface && o !== b) o.bg.cv = null; } await kit.words(b, pg, v1); emit('thumb', b); dirty(); } catch { toast('This page could not be drawn.'); } finally { b.bg.busy = null; } })());
  },
  async words(b, pg, v1) {
    if (b._w) return b._w; pg ||= await (await docOf(b.bg.doc)).getPage(b.bg.page); v1 ||= pg.getViewport({ scale: SCALE }); const { Util } = await pdfjs(), t = await pg.getTextContent();
    b._w = t.items.filter(i => i.str?.trim()).map(i => { const m = Util.transform(v1.transform, i.transform), fh = Math.hypot(m[2], m[3]); return { s: i.str, x: m[4], y: m[5] - fh * .86, w: i.width * SCALE, h: fh * 1.12 }; }).sort((p, q) => (Math.abs(p.y - q.y) < Math.min(p.h, q.h) * .5 ? p.x - q.x : p.y - q.y)); return b._w;
  },
  /** The words between two points of a drag, with one box per line. */
  wordsBetween(b, a, z) {
    const L = b._w; if (!L?.length) return null; const near = p => { let best = 0, d = 1e9; L.forEach((i, n) => { const dy = p.y < i.y ? i.y - p.y : p.y > i.y + i.h ? p.y - i.y - i.h : 0, dx = p.x < i.x ? i.x - p.x : p.x > i.x + i.w ? p.x - i.x - i.w : 0, k = dy * 4 + dx; if (k < d) { d = k; best = n; } }); const i = L[best]; return { n: best, c: clamp(Math.round((p.x - i.x) / i.w * i.s.length), 0, i.s.length) }; };
    let s = near(a), e = near(z); if (s.n > e.n || (s.n === e.n && s.c > e.c)) [s, e] = [e, s]; if (s.n === e.n && s.c === e.c) return null; const R = [], T = []; for (let n = s.n; n <= e.n; n++) { const i = L[n], f = n === s.n ? s.c : 0, t = n === e.n ? e.c : i.s.length; if (t <= f) continue; R.push({ left: i.x + i.w * f / i.s.length, top: i.y, width: i.w * (t - f) / i.s.length, height: i.h }); T.push(i.s.slice(f, t)); } return R.length ? { rects: lineRects(R), text: T.join(' ') } : null;
  },
  async find(q) {
    const g = app.surface?.group || boards.find(b => b.bg.type === 'pdf')?.group, out = []; q = q.trim().toLowerCase(); if (!q || !g) return out;
    for (const b of boards.filter(x => x.bg.type === 'pdf' && (x.group || x.bg.doc) === g)) for (const i of await kit.words(b)) { let at = -1; while ((at = i.s.toLowerCase().indexOf(q, at + 1)) >= 0) out.push({ b, r: { x: i.x + i.w * at / i.s.length, y: i.y, w: i.w * q.length / i.s.length, h: i.h } }); } return out;
  }
};

/* ── writing a PDF: one JPEG per page, no library needed ── */
export function makePDF(pages) {
  const enc = new TextEncoder(), parts = [], off = []; let len = 0; const put = x => { const b = typeof x === 'string' ? enc.encode(x) : x; parts.push(b); len += b.length; }, obj = (n, ...body) => { off[n] = len; put(`${n} 0 obj\n`); body.forEach(put); put('\nendobj\n'); };
  put('%PDF-1.4\n'); put(new Uint8Array([37, 226, 227, 207, 211, 10])); obj(1, '<</Type/Catalog/Pages 2 0 R>>'); obj(2, `<</Type/Pages/Count ${pages.length}/Kids[${pages.map((_, i) => `${3 + i * 3} 0 R`).join(' ')}]>>`);
  pages.forEach((p, i) => { const n = 3 + i * 3, W = p.pw.toFixed(2), Hh = p.ph.toFixed(2), s = `q ${W} 0 0 ${Hh} 0 0 cm /I Do Q`; obj(n, `<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W} ${Hh}]/Resources<</XObject<</I ${n + 2} 0 R>>>>/Contents ${n + 1} 0 R>>`); obj(n + 1, `<</Length ${s.length}>>stream\n${s}\nendstream`); obj(n + 2, `<</Type/XObject/Subtype/Image/Width ${p.w}/Height ${p.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${p.jpg.length}>>stream\n`, p.jpg, '\nendstream'); });
  const n = 3 + pages.length * 3, x = len; put(`xref\n0 ${n}\n0000000000 65535 f \n${Array.from({ length: n - 1 }, (_, i) => String(off[i + 1]).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<</Size ${n}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`); return new Blob(parts, { type: 'application/pdf' });
}
export async function boardsToPDF(list) {
  const out = []; for (const b of list) { if (b.bg.type === 'pdf' && !b.bg.cv) await kit.render(b); if (b.bg.src) await needAsset(b.bg.src); for (const L of b.layers) for (const o of L.objs || []) if (o.src) await needAsset(o.src); const k = Math.min(2, Math.sqrt(4.2e6 / (b.w * b.h))), c = snapshot(b, k), blob = await new Promise(r => c.toBlob(r, 'image/jpeg', .9)); out.push({ jpg: new Uint8Array(await blob.arrayBuffer()), w: c.width, h: c.height, pw: b.w / SCALE, ph: b.h / SCALE }); } return makePDF(out);
}
const safe = n => (n || 'boards').replace(/[^\w\u0600-\u06ff\u4e00-\u9fff -]+/g, '').trim().slice(0, 60) || 'boards';
export async function exportPDF() {
  const s = app.surface, set = s.group ? boards.filter(b => b.group === s.group) : s.kind === 'board' && s.bg.type !== 'glass' ? boards.filter(b => !b.group) : boards.filter(b => b.bg.type !== 'glass'); if (!set.length) return toast('Open a PDF or a board first.');
  toast(`Preparing ${set.length} page${set.length > 1 ? 's' : ''} …`); const blob = await boardsToPDF(set); await saveFile(safe(set[0].name.replace(/, page \d+$/, '')) + (s.group ? ' - with notes' : '') + '.pdf', blob);
}

/* ── signature ── */
async function sign() {
  const place = async url => { const a = await addAsset(await (await fetch(url)).blob(), 'signature'), c = toLocal(W() / 2, H() / 2), w = 260 / zoomOf(); setTool('select'); add({ t: 'img', src: a.id, x: c.x - w / 2, y: c.y - w * a.h / a.w / 2, w, h: w * a.h / a.w }, { label: 'Signature' }); };
  const cv = h('canvas', { width: 1040, height: 360, class: 'sign', 'aria-label': 'Draw your signature here' }), g = cv.getContext('2d'); g.lineWidth = 7; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#16204d'; let last = null, used = false; const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); last = at(e); used = true; }; cv.onpointermove = e => { if (!last) return; const p = at(e); g.beginPath(); g.moveTo(...last); g.lineTo(...p); g.stroke(); last = p; }; cv.onpointerup = () => { last = null; };
  const veil = h('div', { class: 'veil', onpointerdown: e => { if (e.target === veil) veil.remove(); } }, h('div', { class: 'dlg', role: 'dialog', 'aria-label': 'Signature' }, h('h2', {}, 'Sign here'), h('p', {}, 'Draw with the mouse, pen or finger. It is kept in this browser only.'), cv, h('div', { class: 'acts' }, settings.sign && btn('Use saved', () => { veil.remove(); place(settings.sign); }, { cls: 'quiet' }), btn('Clear', () => { g.clearRect(0, 0, 1040, 360); used = false; }, { cls: 'quiet' }), btn('Place it', () => { if (!used) return toast('Draw your signature first.'); const D = g.getImageData(0, 0, 1040, 360).data; let x0 = 1040, y0 = 360, x1 = 0, y1 = 0; for (let y = 0; y < 360; y++) for (let x = 0; x < 1040; x++) if (D[(y * 1040 + x) * 4 + 3]) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } const c = document.createElement('canvas'); c.width = x1 - x0 + 16; c.height = y1 - y0 + 16; c.getContext('2d').drawImage(cv, 8 - x0, 8 - y0); settings.sign = c.toDataURL(); saveSettings(); veil.remove(); place(settings.sign); })))); app.el.ui.append(veil);
}
const STAMPS = [['CHECKED', '#17a35b'], ['WELL DONE', '#2f49e6'], ['CORRECTED', '#e5322d'], ['SEEN', '#12a7e0'], ['LATE', '#ff8616'], ['DRAFT', '#7a7f89'], ['RESUBMIT', '#e6307f'], ['APPROVED', '#17a35b']];

const F = { q: '', hits: [], at: -1 }; // the search stays while pages turn
export function pdfPanel(ui) {
  const has = boards.some(b => b.bg.type === 'pdf'), box = h('input', { type: 'search', id: 'hd-find', placeholder: 'Find words in the PDF', autocomplete: 'off', value: F.q }), info = h('p', { class: 'hint', 'aria-live': 'polite' }, F.hits.length && F.at >= 0 ? `${F.at + 1} of ${F.hits.length}` : ''), say = t => { const n = app.el.deck.querySelector('.find + .hint') || info; n.textContent = t; };
  const show = async d => { if (!F.hits.length) return; F.at = (F.at + d + F.hits.length) % F.hits.length; const m = F.hits[F.at]; if (app.surface !== m.b) await app.open(m.b); app.draft = { t: 'mark', st: 'hl', c: '#ff9d2e', rects: [m.r] }; const v = m.b.view; v.y = H() / 2 - (m.r.y + m.r.h / 2) * v.z; say(`${F.at + 1} of ${F.hits.length}`); dirty(); };
  const go = async () => { say('Looking …'); F.q = box.value; F.hits = await kit.find(F.q); F.at = -1; if (F.hits.length) show(1); else say('No match. Scanned PDFs have no text to find.'); }; box.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); F.hits.length && F.q === box.value ? show(1) : go(); } };
  return [h('div', { class: 'chips' }, ['openpdf', 'texthl', 'textul', 'textst', 'textsq', 'note', 'text', 'signit', 'savepdf'].map(ui.chip)), has ? section('Find', h('div', { class: 'find' }, box, ibtn('search', 'Find', go), ibtn('chevron-up', 'Previous match', () => show(-1)), ibtn('chevron-down', 'Next match', () => show(1))), info) : hint('Open a worksheet, a reader or a marked paper. Pages become boards you can write on, and you can save a new PDF with everything on it.'),
    section('Marking stamps', h('div', { class: 'words' }, STAMPS.map(([t, c]) => h('button', { type: 'button', class: 'inkstamp', style: { '--c': c }, onclick: () => { const p = toLocal(W() / 2, H() / 2), z = zoomOf(), w = (t.length * 21 + 60) / z; setTool('select'); add({ t: 'shape', sh: 'round', x: p.x - w / 2, y: p.y - 32 / z, w, h: 64 / z, f: null, c, s: 5 / z, text: t, tc: c, fs: 32 / z, ff: 'Hanken Grotesk', bd: true, r: -.12, o: .9 }, { label: 'Stamp' }); } }, t))))];
}
export function registerPDF() {
  reg({ id: 'openpdf', name: 'Open PDF', icon: 'file-up', cat: 'pdf', run: async () => { const [f] = await openFiles('application/pdf,.pdf'); if (f) kit.open(f); }, tip: 'Stays on this device. Nothing is uploaded.' });
  reg({ id: 'signit', name: 'Sign', icon: 'signature', cat: 'pdf', run: sign }); reg({ id: 'savepdf', name: 'Save as PDF', icon: 'file-down', cat: 'pdf', run: exportPDF, tip: 'A new PDF with your notes drawn on it.' });
}
