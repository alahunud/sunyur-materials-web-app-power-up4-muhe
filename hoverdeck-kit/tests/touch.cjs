// A phone, a tablet and a classroom touch board have no Esc key and no hover: after every tool there is still something to tap that leads back
const { go, ok, end, crash } = require('./lib.cjs');
const SKIP = /^(addpic|openpdf|openfile|savefile|savepng|savepdf)$/; // these open a file window
const LOOK = () => {
  const sr = HD.app.sr, hit = n => { const b = n.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2; if (b.width < 8 || b.height < 8 || x < 0 || y < 0 || x > innerWidth || y > innerHeight) return false; const t = sr.elementFromPoint(x, y); return !!t && (t === n || n.contains(t)); };
  return ['.hex', '.rail button', '.veil button'].filter(s => [...sr.querySelectorAll(s)].some(hit));
};
(async () => {
  let errs = 0;
  const sweep = async (name, w0, h0, board) => {
    const T = await go({ page: 'starter.html', w: w0, h: h0, touch: true }), { ev, p, w } = T, list = (await ev(() => [...HD.app.items.keys()])).filter(i => !SKIP.test(i)), bad = [];
    for (const id of list) {
      await ev(([id, board]) => { HD.app.setPresent(false); if (board && HD.app.surface.kind !== 'board') HD.board({ name: 'Try', w: 900, h: 600 }); if (!board && HD.app.surface.kind === 'board') HD.app.close(); HD.open(HD.app.items.get(id).cat); HD.run(id); }, [id, board]); await w(240);
      let way = await ev(LOOK); for (let i = 0; i < 8 && !way.length; i++) { await w(100); way = await ev(LOOK); } if (!way.length) bad.push(id);
      await p.keyboard.press('Escape'); await ev(() => { HD.app.sr.querySelectorAll('.wid header button:last-child').forEach(b => b.click()); HD.app.sr.querySelectorAll('.veil').forEach(v => v.remove()); HD.setTool('browse'); });
    }
    ok(`${name}: after each of ${list.length} tools there is a way back to tap`, !bad.length, bad); errs += T.errs.length; await T.b.close();
  };
  const phone = async () => {
    const T = await go({ page: 'starter.html', w: 390, h: 800, touch: true, dpr: 2 }), { ev, p, w, L, shot } = T, strips = () => ev(() => [...HD.app.sr.querySelectorAll('.leaf')].map(n => n.dataset.id));
    const apart = async () => { const t = await L('.toast').boundingBox(), h = await L('.hex').boundingBox(), b = await L('.toast button').boundingBox(); return { ok: t.x >= 8 && t.x + t.width <= 382 && b.x + b.width <= t.x + t.width - 8 && (t.y + t.height <= h.y + 14 || t.y >= h.y + h.height), t, h, b }; };
    const twice = async () => { await L('.hex').tap(); await w(450); await L('.hex').tap(); await w(450); };
    await w(400); await L('.rail [data-cat=ink]').tap(); await w(500); await L('.panel header button').last().tap(); await w(400); ok('on a phone the X closes the card and leaves the tabs', await L('.deck.open').count() === 0 && await ev(() => HD.app.deckOn)); await twice(); ok('two taps on Bolt put the Deck away', !(await ev(() => HD.app.deckOn))); let a = await apart(); ok('the message fits the phone and leaves Bolt free', a.ok, a); await shot('touch-away');
    await L('.hex').tap(); await w(500); ok('Bolt is still there and offers the Deck', (await strips()).includes('deck'), await strips()); ok('the message makes room for the fan', await L('.toast').count() === 0); await shot('touch-fan'); await L('.leaf[data-id=deck]').tap(); await w(500); const r = await L('.rail').boundingBox(); ok('one tap brings the tabs back', r.y < 790 && await L('.deck.open').count() === 0, r);
    await ev(async () => { (await import('/hoverdeck/core.js')).settings.bolt.pins = ['laser', 'texthl', 'timer', 'pen', 'spot', 'note']; }); await w(200); await twice(); await L('.hex').tap(); await w(500); ok('even when six pins fill Bolt', (await strips()).includes('deck'), await strips()); await L('.leaf[data-id=deck]').tap(); await w(400);
    await L('.rail [data-cat=board]').scrollIntoViewIfNeeded(); await L('.rail [data-cat=board]').tap(); await w(500); await L('.chip[data-id=present] .cb').tap(); await w(500); a = await apart(); ok('full view: the message fits and Bolt is there', a.ok, a); await shot('touch-full'); await L('.hex').tap(); await w(500); ok('Bolt offers the way out', (await strips()).includes('unfull') && !(await strips()).includes('deck'), await strips()); await L('.leaf[data-id=unfull]').tap(); await w(500); ok('and the page is as before', await ev(() => !HD.app.present) && (await L('.rail').boundingBox()).y < 790);
    await ev(() => HD.run('present')); await w(400); await L('.toast button').tap(); await w(300); ok('Exit on the message works too', await ev(() => !HD.app.present) && await L('.toast').count() === 0); errs += T.errs.length; await T.b.close();
  };
  // a card tucks away for a finger as it does for a mouse
  const cards = async (name, w0, h0) => {
    const T = await go({ page: 'starter.html', w: w0, h: h0, touch: true }), { ev, p, w, L } = T, open = async () => await L('.deck.open').count() === 1, tab = async id => { await L(`.rail [data-cat=${id}]`).tap(); await w(450); }, page = async () => { await p.touchscreen.tap(w0 * .7, h0 * .2); await w(350); }; await w(400);
    await tab('ink'); const a = await open(); await page(); ok(`${name}: a touch on the page tucks the card away`, a && !(await open())); await tab('ink'); await tab('ink'); ok(`${name}: so does a second tap on its tab`, !(await open()));
    await tab('ink'); await L('.chip[data-id=pen] .cb').tap(); await w(350); const during = await open(), n = await ev(() => HD.scene.allObjs().length), c = await T.c.newCDPSession(p), t = (type, pts) => c.send('Input.dispatchTouchEvent', { type, touchPoints: pts }); await t('touchStart', [{ x: w0 * .5, y: h0 * .25 }]); for (let i = 1; i < 8; i++) await t('touchMove', [{ x: w0 * .5 + i * 12, y: h0 * .25 + (i % 2) * 10 }]); await t('touchEnd', []); await w(350);
    ok(`${name}: the first stroke is drawn and the card is gone`, !(await open()) && during === (w0 > 760) && await ev(() => HD.app.tool) === 'pen' && await ev(n => HD.scene.allObjs().length === n + 1, n), [await open(), during, await ev(() => HD.app.tool)]);
    await ev(() => HD.setTool('browse')); if (w0 > 760) { await tab('ink'); await L('.panel header [aria-pressed]').tap(); await page(); ok(`${name}: a pinned card stays`, await open()); } else { await tab('board'); await L('.panel [aria-label*="Lined"], .panel .tile').first().tap(); await w(600); ok(`${name}: opening a board clears the way`, !(await open()) && await ev(() => HD.app.surface.kind) === 'board', [await open(), await ev(() => HD.app.surface.kind)]); }
    errs += T.errs.length; await T.b.close();
  };
  // every strip, tapped at five places along its middle, is the one that answers
  const strips = async () => {
    const T = await go({ page: 'starter.html', w: 390, h: 800, touch: true, dpr: 2 }), { ev, p, w, L } = T, wrong = []; await w(400); await ev(() => { HD.on('ran', d => { window.RAN = d.id; }); });
    for (let i = 0; i < 6; i++) for (const r of [100, 115, 130, 155, 190]) {
      await ev(() => { HD.setTool('browse'); HD.app.sr.querySelectorAll('.wid header button:last-child').forEach(b => b.click()); }); await p.touchscreen.tap(60, 300); await w(300); await L('.hex').tap(); await w(400);
      const g = await ev(([i, r]) => { const h = HD.app.sr.querySelector('.hex').getBoundingClientRect(), n = HD.app.sr.querySelectorAll('.leaf')[i], a = parseFloat(n.style.getPropertyValue('--a')) * Math.PI / 180, x = h.left + h.width / 2 + Math.cos(a) * r, y = h.top + h.height / 2 + Math.sin(a) * r; window.RAN = null; return { x, y, seen: HD.app.sr.elementFromPoint(x, y)?.closest?.('.leaf')?.dataset.id }; }, [i, r]);
      await p.touchscreen.tap(g.x, g.y); await w(40); const ran = await ev(() => window.RAN); if (ran !== g.seen) wrong.push([i, r, g.seen, ran]);
    }
    ok('a finger gets the strip it touches, 30 times out of 30', !wrong.length, wrong); errs += T.errs.length; await T.b.close();
  };
  await Promise.all([strips(), cards('phone', 390, 800), cards('tablet', 1024, 768).then(() => cards('touch board', 1600, 900)), sweep('phone', 390, 800, false), sweep('phone, on a board', 390, 800, true), sweep('tablet', 1024, 768, false), phone()]); end('touch', errs);
})().catch(crash);
