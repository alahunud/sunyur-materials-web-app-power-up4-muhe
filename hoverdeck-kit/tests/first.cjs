// Every tool, action, card and Move works when it is the very first thing used: on a page, and on a board
const { go, ok, end, crash } = require('./lib.cjs');
const SKIP = /^(addpic|openpdf|openfile|savefile|savepng|savepdf|present)$/; // these open a file window or the full screen
(async () => {
  let errs = 0;
  await Promise.all([false, true].map(async board => {
    const T = await go({ page: 'starter.html' }), { ev, p, w } = T, bad = [], list = (await ev(() => [...HD.app.items.keys()])).filter(i => !SKIP.test(i));
    if (!board) { await ev(() => HD.run('shape')); await p.mouse.click(700, 500); await w(200); ok('a shape can be drawn before one is chosen', await ev(() => HD.scene.allObjs().at(-1)?.sh === 'rect')); await ev(() => HD.run('stamp')); await p.mouse.click(400, 300); await w(200); ok('and a sticker too', await ev(() => HD.scene.allObjs().at(-1)?.t === 'sticker')); await ev(() => { HD.scene.undo(); HD.scene.undo(); HD.setTool('browse'); }); }
    for (const id of list) {
      const n = T.errs.length; await ev(([id, board]) => { if (board && HD.app.surface.kind !== 'board') HD.board({ name: 'Try', w: 900, h: 600 }); if (!board && HD.app.surface.kind === 'board') HD.app.close(); HD.run(id); }, [id, board]);
      await p.mouse.move(520, 330); await p.mouse.down(); await p.mouse.move(600, 380, { steps: 2 }); await p.mouse.up(); if (T.errs.length > n) bad.push([id, T.errs.at(-1)]);
      await p.keyboard.press('Escape'); await ev(() => { HD.app.sr.querySelectorAll('.wid header button:last-child').forEach(b => b.click()); HD.setTool('browse'); });
    }
    ok(`every tool works cold on a ${board ? 'board' : 'page'}`, list.length > 78 && !bad.length, bad.slice(0, 6)); errs += T.errs.length; await T.b.close();
  })); end('first', errs);
})().catch(crash);
