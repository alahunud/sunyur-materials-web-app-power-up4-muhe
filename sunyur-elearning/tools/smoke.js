/* Browser smoke test for the whole app.  node tools/smoke.js [address]
   First: python3 tools/build.py  and, in another window,  python3 -m http.server 8765 --directory assets
   Loads every unit and lesson, the student's book, Speak Studio, glossary and downloads in EN, AR and ZH. */
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const { SY, C, units, last, lessons, at, pages, IN } = require('./course.js');
const SHOTS = path.join(__dirname, '..', 'work', 'shots'); fs.mkdirSync(SHOTS, { recursive: true });
const BASE = process.argv[2] || 'http://127.0.0.1:8765/index.html';
const out = { errors: [], warns: [] };
const E = m => { out.errors.push(m); console.log('ERR', m); };
const W = m => { out.warns.push(m); console.log('WARN', m); };

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
  await ctx.addInitScript(k => { try { sessionStorage.setItem(k, '1'); } catch (e) { /* */ } }, IN);
  const page = await ctx.newPage();
  let where = 'load';
  page.on('console', m => { if (m.type() === 'error') { const tx = m.text(); if (!/Failed to load resource/.test(tx)) E(where + ' console: ' + tx.slice(0, 200)); } });
  page.on('pageerror', e => E(where + ' pageerror: ' + String(e).slice(0, 300)));
  page.on('requestfailed', r => { const u = r.url(); if (!/audio\/|pdf\/|\.mp3|\.pdf|fonts|favicon/.test(u)) W(where + ' request failed: ' + u); });
  page.on('response', r => { const u = r.url(); if (r.status() >= 400 && !/audio\/|pdf\/|\.mp3|\.pdf|favicon/.test(u)) W(where + ' HTTP ' + r.status() + ' ' + u); });

  const go = async h => { where = h; await page.goto(BASE + '#' + h); await page.waitForTimeout(80); await page.evaluate(() => window.dispatchEvent(new HashChangeEvent('hashchange'))).catch(() => {}); await page.waitForSelector('#view *', { timeout: 8000 }); };
  const text = () => page.evaluate(() => document.querySelector('#view').innerText);
  const leaks = async tag => { const tx = await text(); const m = tx.match(/\b(undefined|NaN|\[object Object\]|tb\.[a-z.]+|home\.part\d|sp\.cat\.w\d+|dl\.g\.hw\d+|rf\.c\d|tile\.tb\.[td]|state\.pages)\b/g); if (m) E(tag + ' leaks: ' + [...new Set(m)].join(', ')); };

  await page.goto(BASE); await page.waitForSelector('#view *');
  // HOME
  await go('home');
  const nUnits = await page.$$eval('.ucard', e => e.length); if (nUnits !== last) E('home shows ' + nUnits + ' unit cards');
  const nParts = await page.$$eval('.partbar', e => e.length); if (nParts !== C.parts.length) E('home shows ' + nParts + ' part bars');
  const nTiles = await page.$$eval('.tile', e => e.length); console.log('tiles', nTiles);
  const arcs = await page.$$eval('.mandala a', e => e.length); if (arcs !== lessons.length) E('mandala arcs ' + arcs);
  await leaks('home');

  // UNITS + LESSONS
  let lessonsOk = 0, exTotal = 0;
  for (let u = 1; u <= last; u++) {
    await go('unit-' + u);
    const rows = await page.$$eval('.lrow', e => e.length); if (rows !== units[u - 1].lessons.length) E('unit ' + u + ' lesson rows ' + rows);
    await leaks('unit-' + u);
    for (let l = 1; l <= units[u - 1].lessons.length; l++) {
      const id = `lesson-${u}-${l}`; await go(id);
      const info = await page.evaluate(() => ({ h1: (document.querySelector('#view h1') || {}).innerText, stages: document.querySelectorAll('.stage').length, items: document.querySelectorAll('[data-item]').length, imgs: [...document.querySelectorAll('#view img')].filter(i => i.complete && i.naturalWidth === 0).map(i => i.getAttribute('src')), players: document.querySelectorAll('.player').length, tone: getComputedStyle(document.querySelector('[data-u]')).getPropertyValue('--tone').trim() }));
      if (!info.h1 || info.stages < 2) E(id + ' h1=' + info.h1 + ' stages=' + info.stages);
      if (info.items < 8) W(id + ' only ' + info.items + ' rendered items');
      if (info.imgs.length) E(id + ' broken images: ' + info.imgs.join(', '));
      if (u >= 5 && !info.tone) E(id + ' has no unit tone');
      exTotal += info.items; lessonsOk++;
      await leaks(id);
    }
  }
  console.log('lessons rendered', lessonsOk, 'items rendered', exTotal);

  // THE STUDENT'S BOOK
  await go('tourbook');
  let cards = await page.$$eval('.tbpage', e => e.length); if (cards !== pages.length) E('tourbook cards ' + cards);
  await leaks('tourbook');
  // write into page 1 and see it appear
  await go(pages[0].hash);
  const tb = pages[0].l.stages.flatMap(s => s.blocks).flatMap(b => (b.b === 'ex' ? b.items.map((it, i) => (it.tb ? b.id + '.' + i : '')) : [])).find(Boolean), ta = await page.$(`[data-item="${tb}"] textarea`); if (!ta) E('no text box for the page in ' + pages[0].code); else { await ta.fill('Red and yellow make orange. Yellow and blue make green.'); await page.waitForTimeout(300); }
  await go('tourbook');
  const first = await page.$eval('.tbpage .tbtext', e => e.innerText).catch(() => ''); if (!/make orange/.test(first)) E('tour book did not show the written text: ' + first);
  await page.screenshot({ path: SHOTS + '/tourbook.png', fullPage: false });

  // SPEAK STUDIO
  await go('speak-cards'); let chips = await page.$$eval('[data-act="cuwk"]', e => e.length); if (chips !== last + 1) E('cue week chips ' + chips);
  const cueCards = await page.$$eval('.cucard', e => e.length); console.log('cue cards visible', cueCards);
  await go('speak-talk'); const secs = await page.$$eval('.talks', e => e.length); if (secs !== new Set(SY.speak.talks.map(t => t.wk)).size) E('talk sections ' + secs);
  await go('speak-shadow'); chips = await page.$$eval('[data-act="shwk"]', e => e.length); if (chips !== last + 1) E('shadow chips ' + chips);
  await go('speak-role'); await go('speak-pic'); await go('speak-sound');
  await go('speak-cards'); await page.click('[data-act="cutab"][data-t="quick"]'); chips = await page.$$eval('[data-act="cdcat"]', e => e.length); if (chips !== last + 2 + Object.keys(C.cats).length) E('quick card categories ' + chips);
  await leaks('speak-cards');
  await go('speak'); await leaks('speak');

  // GLOSSARY, TOOLKIT, MISSION, DOCS, PROGRESS, ASSESSMENT, GAMES, PHRASEBOOK
  await go('glossary'); chips = await page.$$eval('[data-act="glu"]', e => e.length); if (chips !== last + 1) E('glossary chips ' + chips);
  const rowsAll = await page.$$eval('.grow', e => e.length); console.log('glossary rows', rowsAll);
  await page.click(`[data-act="glu"][data-u="${last}"]`); const rl = await page.$$eval('.grow', e => e.length); console.log(`glossary unit ${last} rows`, rl); if (!rl) E('no glossary rows for unit ' + last);
  await go('toolkit'); const tk = await page.$$eval('.gcard, [data-grammar], .toolcard, .gram', e => e.length); console.log('toolkit blocks', tk);
  for (const h of [...(SY.course ? [] : ['mission']), 'docs', 'progress', 'assessment', 'games', 'phrasebook']) { await go(h); await leaks(h); }

  // LANGUAGES
  for (const lg of ['ar', 'zh']) {
    await go('home'); await page.click(`[data-act="lang"][data-l="${lg}"]`); await page.waitForTimeout(150);
    for (const h of ['home', 'unit-' + at(9, 1).w, at(12, 5).hash, 'tourbook', 'speak-cards']) { await go(h); await leaks(lg + ' ' + h); }
    await page.screenshot({ path: `${SHOTS}/home_${lg}.png` });
  }
  await go('home'); await page.click('[data-act="lang"][data-l="en"]');

  // SCREENSHOTS: desktop + mobile + dark
  await go('home'); await page.screenshot({ path: SHOTS + '/home.png', fullPage: true });
  await go('unit-' + at(9, 1).w); await page.screenshot({ path: SHOTS + '/unit.png' });
  await go(at(10, 2).hash); await page.screenshot({ path: SHOTS + '/lesson.png' });
  await go('progress'); await page.screenshot({ path: SHOTS + '/progress.png', fullPage: true });
  const m = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true });
  await m.addInitScript(k => { try { sessionStorage.setItem(k, '1'); } catch (e) { /* */ } }, IN);
  const mp = await m.newPage();
  for (const h of ['home', 'unit-' + last, at(12, 5).hash, 'tourbook', 'speak-cards']) {
    await mp.goto(BASE + '#' + h); await mp.waitForSelector('#view *'); await mp.waitForTimeout(250);
    const ov = await mp.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth); if (ov > 2) E('mobile horizontal overflow on ' + h + ': ' + ov + 'px');
    if (h === 'home' || h === 'tourbook') await mp.screenshot({ path: `${SHOTS}/m_${h}.png`, fullPage: h === 'tourbook' });
  }
  await browser.close();
  console.log(`\nDONE: ${out.errors.length} errors, ${out.warns.length} warnings`);
  process.exit(out.errors.length ? 1 : 0);
})().catch(e => { console.error('SMOKE CRASH', e); process.exit(2); });
