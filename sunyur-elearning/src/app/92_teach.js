/* Teach: Hover Deck and Bolt on top of the course, for the teacher.
   Murphy sees the button and nothing else. No file of the tools is loaded until somebody presses it, and pressing it changes only the
   device it is pressed on. The tools live in hoverdeck/ (the finished kit, never changed here) and teach/ (what belongs to this course:
   the lesson plans, the stickers and the Word card). */
Object.assign(I18N.en, { 'te.on': 'Teach', 'te.off': 'Stop', 'te.on.d': 'Teach: open the teacher’s tools', 'te.off.d': 'Stop: put the teacher’s tools away', 'te.fail': 'The teacher’s tools did not load. Check the internet and press Teach again.' });
Object.assign(I18N.ar, { 'te.on': 'المعلّم', 'te.off': 'إيقاف', 'te.on.d': 'المعلّم: افتح أدوات التدريس', 'te.off.d': 'إيقاف: أخفِ أدوات التدريس', 'te.fail': 'لم تُحمَّل أدوات التدريس. تحقّق من الإنترنت ثم اضغط زر المعلّم مرة أخرى.' });
Object.assign(I18N.zh, { 'te.on': '教师', 'te.off': '停止', 'te.on.d': '教师：打开教学工具', 'te.off.d': '停止：收起教学工具', 'te.fail': '教学工具没有加载。请检查网络，然后再按一次“教师”。' });

const TEACH = { on: false, tools: null };
const teachKept = v => { try { if (v === undefined) return localStorage.getItem('sunyur.teach') === '1'; if (v) localStorage.setItem('sunyur.teach', '1'); else localStorage.removeItem('sunyur.teach'); } catch (e) { /* storage may be blocked: the button still works until the page closes */ } return !!v; };
function teachBtn() {
  const d = esc(t(TEACH.on ? 'te.off.d' : 'te.on.d'));
  return `<button type="button" class="teachbtn" id="teach" data-act="teach" aria-pressed="${TEACH.on}" aria-label="${d}" title="${d}"><svg viewBox="0 0 48 48" aria-hidden="true"><path class="th" d="M24 3.5L41.8 13.7V34.3L24 44.5L6.2 34.3V13.7Z"/><path class="tz" d="M26.8 10.5L14.5 26.3H22.3L20.3 37.8L33.3 21.3H25.2Z"/></svg><span>${t(TEACH.on ? 'te.off' : 'te.on')}</span></button>`;
}
function teachPaint(busy) { const b = $('#teach'); if (!b) return; const had = document.activeElement === b; b.outerHTML = teachBtn(); const n = $('#teach'); n.classList.toggle('busy', !!busy); if (had) n.focus({ preventScroll: true }); requestAnimationFrame(measureTop); }

async function teachStart() {
  TEACH.on = true; document.documentElement.classList.add('teaching'); teachPaint(true);
  try { if (!TEACH.tools) TEACH.tools = await import('./teach/index.js'); await TEACH.tools.start(TEACHAPP); if (!TEACH.on) TEACH.tools.stop(); }
  catch (e) { console.error(e); teachStop(); toast(t('te.fail')); return; }
  teachPaint(false);
}
function teachStop() { teachKept(false); TEACH.on = false; document.documentElement.classList.remove('teaching'); if (TEACH.tools) TEACH.tools.stop(); teachPaint(false); }
function teachToggle() { if (TEACH.on) teachStop(); else { teachKept(true); teachStart(); } }
/** After the welcome screen: on the teacher's own device the tools come back by themselves. */
function teachReady() { if (teachKept() && !TEACH.on) teachStart(); }

/* A name for what is on the screen. The teacher's notes are saved under it, so these names never change.
   Some pages show several things at one address, for example the cue-card conversations: each of them has its own notes. */
function teachPage() {
  const r = ROUTE.name, q = s => String(s || '').trim().toLowerCase(), S = SYD.speak; let sub = '';
  if (r === 'unit') return 'unit-' + (ROUTE.a + 1); if (r === 'lesson') return `lesson-${ROUTE.a + 1}-${ROUTE.b + 1}`;
  if (r === 'speak-cards') { const f = SPK.cards; sub = f.tab === 'quick' ? `quick-${f.cat}-${f.i}` : SPK.cue.id ? SPK.cue.id : f.wk || f.lvl ? `list-${f.wk}-${f.lvl}` : ''; }
  else if (r === 'speak-role') sub = SPK.role.id;
  else if (r === 'speak-talk') sub = SPK.talk.id;
  else if (r === 'speak-shadow') { const f = SPK.shadow, x = S.shadow.filter(x => !f.wk || x.wk === f.wk)[f.k]; sub = x ? S.shadow.indexOf(x) : ''; }
  else if (r === 'speak-pic') sub = (S.pics[SPK.pic.k] || {}).id;
  else if (r === 'speak-sound') sub = SPK.sound.tab + (SPK.sound.tab === 'pairs' ? '-' + SPK.sound.g : '');
  else if (r === 'game-think') sub = TL.cat + '-' + TL.i;
  else if (r === 'game-argue') sub = AB.t == null ? '' : AB.t + (AB.s ? '-' + AB.s : '');
  else if (r === 'game-detect') sub = DT.i;
  else if (r === 'assessment') sub = ST.run ? `test-${ST.run.start.toString(36)}-${ST.run.cur || 0}` : TV === 'result' ? 'result-' + ST.tests.length : '';
  else if (r === 'phrasebook') sub = PB.c === 'all' && !PB.q ? '' : PB.c + (PB.q ? '-' + q(PB.q) : '');
  else if (r === 'glossary') sub = !GL.u && !GL.q ? '' : GL.u + (GL.q ? '-' + q(GL.q) : '');
  return r + (sub === '' || sub == null ? '' : '/' + sub);
}
/** The same name in words, for "Copy highlights". */
function teachName(key) {
  const [r, sub] = String(key).split('/'), E = I18N.en, en = x => (typeof x === 'string' ? x : x.en); let m;
  if ((m = /^lesson-(\d+)-(\d)$/.exec(r))) { const l = SYD.units[m[1] - 1].lessons[m[2] - 1]; return `Lesson ${m[1]}.${m[2]}: ${en(l.title)}`; }
  if ((m = /^unit-(\d+)$/.exec(r))) return `Week ${m[1]}: ${en(SYD.units[m[1] - 1].title)}`;
  const n = { home: 'Course', toolkit: E['tk.title'], glossary: E['gl.title'], assessment: E['nav.test'], arcade: E['ar.title'], progress: E['pr.title'], mission: E['m.title'], tourbook: 'Tour Book', phrasebook: E['nav.phrase'], games: E['g.title'], docs: E['dl.title'], speak: E['sp.title'] }[r] || E['sp.' + r.slice(6) + '.t'] || E['g.' + r.slice(5) + '.t'] || r;
  const c = r === 'speak-cards' ? cueById(sub) : r === 'speak-role' ? SYD.speak.roles.find(x => x.id === sub) : r === 'speak-talk' ? SYD.speak.talks.find(x => x.id === sub) : null; return c ? `${n}: ${c.title}` : n;
}

/* the recorded voice again, slower and not deeper: for a word that is hard to say */
async function saySlow(text, rate) {
  const spr = ADATA().spr[ST.voice], e = spr && spr.map[sayKey(text)]; stopAudio(); if (!e) return deviceSpeak(text); const turn = AU.turn; // another sound has begun since: this one is not wanted any more
  try {
    if (!AU.ctx) AU.ctx = new (window.AudioContext || window.webkitAudioContext)();
    const buf = await loadSprite(spr.files[e[0]]); if (turn !== AU.turn) return; const hz = buf.sampleRate, from = Math.floor(e[1] * hz), pcm = buf.getChannelData(0).subarray(from, from + Math.floor(e[2] * hz)), v = new DataView(new ArrayBuffer(44 + pcm.length * 2));
    const str = (at, s) => { for (let i = 0; i < s.length; i++) v.setUint8(at + i, s.charCodeAt(i)); };
    str(0, 'RIFF'); v.setUint32(4, 36 + pcm.length * 2, true); str(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, hz, true); v.setUint32(28, hz * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, pcm.length * 2, true);
    for (let i = 0; i < pcm.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, pcm[i])) * 32767, true);
    const url = URL.createObjectURL(new Blob([v], { type: 'audio/wav' })), el = AU.slow = new Audio(url); el.preservesPitch = true; el.defaultPlaybackRate = el.playbackRate = rate || 0.65; el.onended = el.onpause = () => URL.revokeObjectURL(url); await el.play();
  } catch (err) { if (turn === AU.turn) say(text); }
}

/* what teach/index.js may use from the app */
const TEACHAPP = {
  page: teachPage, name: teachName, say, saySlow, quiet: () => stopAudio(), toggle: teachToggle,
  next: () => { const l = nextLesson(); return l.code.replace('.', '-'); },
  stage: (id, i) => { const go = () => { const s = document.getElementById('st-' + i); if (s) s.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }; if (teachPage() === 'lesson-' + id) go(); else { location.hash = 'lesson-' + id; setTimeout(go, 200); } },
  word: w => { const g = GLOSS[w] || [], k = keyOf(w), d = DICT && DICT.byKey.get(k), p = PHOTOW[k]; return { def: g[3], ex: g[6], tr: ST.lang === 'ar' ? g[4] : ST.lang === 'zh' ? g[5] : '', lang: ST.lang, img: p ? imgSrc(p) : '', glyph: (d && d.g) || '' }; },
  words: loadDict
};
