// Shared helpers for the kit's own tests. Start them with: node tests/run.cjs
const path = require('path'), fs = require('fs'), http = require('http');
let chromium; try { ({ chromium } = require('playwright')); } catch { console.log('These tests need Playwright. In the kit folder: npm i -D playwright && npx playwright install chromium'); process.exit(2); }
exports.chromium = chromium; exports.KIT = path.resolve(__dirname, '..');
const TYPE = { html: 'text/html', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', pdf: 'application/pdf', txt: 'text/plain', md: 'text/plain', woff2: 'font/woff2', mp3: 'audio/mpeg', mp4: 'video/mp4' };
/** A tiny web server for a folder, on a free port of this computer only. */
exports.serve = root => new Promise(done => { const s = http.createServer((q, r) => { let f = path.normalize(path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname))); if (f !== root && !f.startsWith(root + path.sep)) { r.writeHead(403); return r.end(); } if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': (TYPE[path.extname(f).slice(1).toLowerCase()] || 'application/octet-stream') + ';charset=utf-8', 'cache-control': 'no-store' }); r.end(d); }); }); s.listen(0, '127.0.0.1', () => done({ url: `http://127.0.0.1:${s.address().port}/`, close: () => s.close() })); });

const U = exports.U = process.env.HD_URL, S = exports.S = (process.env.HD_OUT || '.') + path.sep;
if (!U && require.main !== module && !/run\.cjs|check-ebook\.cjs/.test(process.argv[1])) { console.log('Start the tests with: node tests/run.cjs'); process.exit(2); }
let pass = 0, fail = 0; exports.ok = (n, c, x = '') => { c ? pass++ : fail++; console.log((c ? '  ok   ' : '  FAIL ') + n, c ? '' : JSON.stringify(x)); };
exports.end = (name, errs = 0) => { console.log(`\n${name}: ${pass} passed, ${fail} failed, page errors: ${errs}`); process.exitCode = fail || errs ? 1 : 0; };
exports.crash = e => { console.log('TEST CRASH', String(e.message).slice(0, 700)); process.exit(1); };
/** Where something is, once it stands still. A busy computer takes longer to finish a movement. */
exports.still = async l => { let a = await l.boundingBox(); for (let i = 0; i < 25; i++) { await new Promise(r => setTimeout(r, 110)); const b = await l.boundingBox(); if (a && b && Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.width - b.width) < .5) return b; a = b; } return a; };
/** Opens the demo ebook (or another page of the kit) with a few shortcuts for the tests. */
exports.go = async (opt = {}) => {
  const b = await chromium.launch({ args: ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--autoplay-policy=no-user-gesture-required'] }); const c = await b.newContext({ viewport: { width: opt.w || 1440, height: opt.h || 900 }, colorScheme: opt.dark ? 'dark' : 'light', hasTouch: !!opt.touch, isMobile: !!opt.touch, acceptDownloads: true, deviceScaleFactor: opt.dpr || 1 }); const p = await c.newPage(); const errs = [];
  p.on('pageerror', e => { errs.push(e.message); console.log('PAGEERR', e.message, (e.stack || '').split('\n').slice(1, 4).join(' | ').replaceAll(U, '/')); }); p.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_(FAILED|TUNNEL|NAME|INTERNET|CONNECTION)/.test(m.text() + m.location().url)) { errs.push(m.text()); console.log('console.error', m.text().slice(0, 400)); } });
  await p.goto(U + (opt.page || 'index.html') + (opt.hash || '')); await p.waitForTimeout(1100); await p.evaluate(async () => { window.HD = (await import('/hoverdeck/index.js')).HoverDeck; if (!window.keepIntro) clearTimeout(HD.app.intro); });
  p.setDefaultTimeout(5000); const L = (s, o) => p.locator('#hoverdeck').locator(s, o); return { b, c, p, errs, S, L, shot: (n, o) => p.screenshot({ path: S + n + '.png', ...o }), w: ms => p.waitForTimeout(ms), ev: (f, a) => p.evaluate(f, a) };
};
