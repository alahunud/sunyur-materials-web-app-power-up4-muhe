/* Brand splash: generative mandala on canvas, then the welcome emblem that opens the app */
function initSplash() {
  const sp = $('#splash'), cv = $('#splash-cv'), shell = $('#shell');
  let seen = false; try { seen = sessionStorage.getItem('sunyur.in') === '1'; } catch (e) { /* */ }
  if (seen) { sp.hidden = true; shell.removeAttribute('inert'); teachReady(); return; }
  const ctx = cv.getContext('2d'); const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const C = { ink: '#fff3e0', ox: '#ffd9b0', ox2: '#ffc5b8', brick: '#ff6a47', verm: '#ff4b2b', orange: '#ff8a1f', amber: '#ffb627', copper: '#ffb784', teal: '#12b8a2', jade: '#86e0d2', cream: '#2a130c' };
  const RINGS = [
    { k: 'disc', r: .046, c: C.verm }, { k: 'ring', r: .060, w: .008, c: C.amber },
    { k: 'tri', r0: .070, r1: .128, n: 16, c: [C.amber, C.orange] }, { k: 'ring', r: .140, w: .006, c: C.teal },
    { k: 'ticks', r0: .150, r1: .180, n: 72, c: C.amber, w: 1.6 }, { k: 'dots', r: .195, n: 48, s: .0046, c: C.cream },
    { k: 'bars', r0: .210, r1: .246, n: 40, c: [C.orange, C.brick, C.amber, C.ox2] }, { k: 'ring', r: .258, w: .007, c: C.jade },
    { k: 'ticks', r0: .268, r1: .306, n: 120, c: C.orange, w: 1.4 }, { k: 'tri', r0: .316, r1: .382, n: 36, c: [C.verm, C.amber, C.teal, C.orange] },
    { k: 'dots', r: .399, n: 90, s: .0042, c: C.amber }, { k: 'bars', r0: .415, r1: .468, n: 64, c: [C.copper, C.ox, C.orange, C.brick] },
    { k: 'ring', r: .482, w: .009, c: C.teal }, { k: 'ticks', r0: .495, r1: .543, n: 180, c: C.amber, w: 1.3 },
    { k: 'tri', r0: .554, r1: .638, n: 48, c: [C.orange, C.verm, C.jade, C.amber] }, { k: 'dots', r: .658, n: 120, s: .005, c: C.cream },
    { k: 'bars', r0: .678, r1: .758, n: 90, c: [C.brick, C.orange, C.ox2, C.amber, C.jade] }, { k: 'ticks', r0: .773, r1: .838, n: 240, c: C.orange, w: 1.3 },
    { k: 'tri', r0: .853, r1: .958, n: 60, c: [C.verm, C.amber, C.teal] }, { k: 'bars', r0: .973, r1: 1.08, n: 120, c: [C.copper, C.ox, C.orange] }
  ];
  let W = 0, H = 0, R = 0, raf = 0, grain = null, boost = 0, bt = 0; const t0 = performance.now();
  function size() {
    const d = Math.min(2, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = Math.round(W * d); cv.height = Math.round(H * d); ctx.setTransform(d, 0, 0, d, 0, 0);
    R = Math.hypot(W, H) / 2 * 1.02;
    if (!grain) { const g = document.createElement('canvas'); g.width = g.height = 256; const x = g.getContext('2d'); for (let i = 0; i < 2600; i++) { x.fillStyle = 'rgba(120,50,10,' + (0.03 + Math.random() * 0.1) + ')'; x.fillRect(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 1.6, 1 + Math.random() * 1.6); } grain = ctx.createPattern(g, 'repeat'); }
  }
  function ring(g, i, time) {
    const dir = i % 2 ? -1 : 1, rot = dir * (0.014 + 0.005 * (i % 3)) * time + boost * dir * 0.9, n = g.n, TAU = Math.PI * 2;
    ctx.save(); ctx.rotate(rot);
    if (g.k === 'disc') { ctx.fillStyle = g.c; ctx.beginPath(); ctx.arc(0, 0, g.r * R, 0, TAU); ctx.fill(); }
    else if (g.k === 'ring') { ctx.strokeStyle = g.c; ctx.lineWidth = Math.max(1.5, g.w * R); ctx.beginPath(); ctx.arc(0, 0, g.r * R, 0, TAU); ctx.stroke(); }
    else if (g.k === 'ticks') { ctx.strokeStyle = g.c; ctx.lineWidth = g.w; ctx.beginPath(); for (let j = 0; j < n; j++) { const a = j / n * TAU, s = Math.sin(a), c = Math.cos(a); ctx.moveTo(s * g.r0 * R, -c * g.r0 * R); ctx.lineTo(s * g.r1 * R, -c * g.r1 * R); } ctx.stroke(); }
    else if (g.k === 'dots') { ctx.fillStyle = g.c; ctx.beginPath(); const rr = Math.max(1.2, g.s * R); for (let j = 0; j < n; j++) { const a = j / n * TAU, x = Math.sin(a) * g.r * R, y = -Math.cos(a) * g.r * R; ctx.moveTo(x + rr, y); ctx.arc(x, y, rr, 0, TAU); } ctx.fill(); }
    else if (g.k === 'tri') { const half = Math.PI / n * 0.8; g.c.forEach((col, ci) => { ctx.fillStyle = col; ctx.beginPath(); for (let j = ci; j < n; j += g.c.length) { const a = j / n * TAU; ctx.moveTo(Math.sin(a - half) * g.r0 * R, -Math.cos(a - half) * g.r0 * R); ctx.lineTo(Math.sin(a) * g.r1 * R, -Math.cos(a) * g.r1 * R); ctx.lineTo(Math.sin(a + half) * g.r0 * R, -Math.cos(a + half) * g.r0 * R); ctx.closePath(); } ctx.fill(); }); }
    else if (g.k === 'bars') { const seg = TAU / n, pad = seg * 0.14, mid = (g.r0 + g.r1) / 2 * R; ctx.lineWidth = (g.r1 - g.r0) * R; g.c.forEach((col, ci) => { ctx.strokeStyle = col; ctx.beginPath(); for (let j = ci; j < n; j += g.c.length) { const a0 = j * seg + pad - Math.PI / 2, a1 = (j + 1) * seg - pad - Math.PI / 2; ctx.moveTo(Math.cos(a0) * mid, Math.sin(a0) * mid); ctx.arc(0, 0, mid, a0, a1); } ctx.stroke(); }); }
    ctx.restore();
  }
  function frame(now) {
    const time = reduce ? 40 : (now - t0) / 1000;
    if (boost) boost = Math.min(1, (now - bt) / 900);
    ctx.fillStyle = C.ink; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(W / 2, H / 2); const zoom = 1 + boost * boost * 0.35; ctx.scale(zoom, zoom);
    RINGS.forEach((g, i) => { const k = reduce ? 1 : Math.max(0, Math.min(1, (time - i * 0.09) / 0.8)); if (k <= 0) return; const e = 1 - Math.pow(1 - k, 3); ctx.save(); ctx.globalAlpha = e; const s = 0.9 + 0.1 * e; ctx.scale(s, s); ring(g, i, time); ctx.restore(); });
    ctx.restore();
    ctx.fillStyle = grain; ctx.fillRect(0, 0, W, H);
    const m = Math.min(W, H), dr = Math.max(250, m * 0.46); const gd = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, dr);
    gd.addColorStop(0, 'rgba(255,243,224,' + (0.95 * (1 - boost)) + ')'); gd.addColorStop(0.62, 'rgba(255,243,224,' + (0.86 * (1 - boost)) + ')'); gd.addColorStop(1, 'rgba(255,243,224,0)'); ctx.fillStyle = gd; ctx.fillRect(0, 0, W, H);
    if (!reduce || boost) raf = requestAnimationFrame(frame);
  }
  let sp2 = ''; for (let i = 0; i < 28; i++) sp2 += `<path d="M100 3l5.2 13h-10.4z" fill="${['#f2a23c', '#cf3d1e', '#2f8570', '#d3792f'][i % 4]}" transform="rotate(${(i * 360 / 28).toFixed(2)} 100 100)"/>`;
  $('#enter svg').innerHTML = `<g class="spin">${sp2}</g><circle cx="100" cy="100" r="76" fill="none" stroke="#f2a23c" stroke-width="2.4" stroke-dasharray="1.5 6.5" stroke-linecap="round"/><circle cx="100" cy="100" r="68" fill="none" stroke="#2f8570" stroke-width="1.4"/>`;
  { const nm = $('#enter .nm'); const who = ST.name || 'Murphy'; if (nm) nm.textContent = who; $('#enter').setAttribute('aria-label', 'Welcome, ' + who + '. Enter Sunyur e-Learning Center'); }
  size(); window.addEventListener('resize', size); raf = requestAnimationFrame(frame);
  setTimeout(() => sp.classList.add('s1'), reduce ? 0 : 500); setTimeout(() => sp.classList.add('s2'), reduce ? 0 : 2500);
  $('#enter').addEventListener('click', () => {
    if (sp.classList.contains('out')) return; try { sessionStorage.setItem('sunyur.in', '1'); } catch (e) { /* */ }
    boost = 0.001; bt = performance.now(); if (reduce) raf = requestAnimationFrame(frame);
    sp.classList.add('out'); shell.removeAttribute('inert');
    setTimeout(() => { cancelAnimationFrame(raf); window.removeEventListener('resize', size); sp.hidden = true; const v = $('#view'); if (v) v.focus({ preventScroll: true }); teachReady(); }, 800);
  });
}

function boot() {
  indexContent(); indexGames(); syncMission(); applyPrefs(); renderShell();
  if (ST.run) resumeTest();
  ROUTE = parseRoute(); renderView(false);
  window.addEventListener('hashchange', route);
  document.addEventListener('click', onClick); document.addEventListener('change', onChange); document.addEventListener('input', onInput); document.addEventListener('keydown', onKey); document.addEventListener('submit', e => { e.preventDefault(); trSubmit(e.target); });
  window.addEventListener('resize', measureTop); if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureTop);
  initSplash();
  if (window.__SYTEST) window.__SYTEST({ AU, ITEMS, SETS, LESSONS, grade, gradeShort, wordCount, ordParts, canon, sayKey, collectSay, SYD, I18N, missionNotes: () => missionNotes(), ST: () => ST });
}
boot();

})();
