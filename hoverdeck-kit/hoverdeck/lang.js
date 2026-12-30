// Language tools: hear any word, phonetic keys, word stress, colour-coded grammar and sentence frames.
import { app, settings, saveSettings, h, icon, ibtn, emit, toast, setInk, sizeOf } from './core.js';
import { reg, useStamp } from './tools.js';
import { setTool, insertText } from './input.js';
import { addWidget, openWidget } from './class.js';
import { add, toLocal, zoomOf, W, H, fitText } from './scene.js';
import { btn, hint, row, section, seg } from './ui.js';

/* speech: a natural voice where the page offers one, else the voice built into the browser */
let cap; export const warmVoice = () => { if (window.claude?.use) window.claude.use('tts').then(t => { cap = t; }).catch(() => { }); try { speechSynthesis.getVoices(); } catch { /* none */ } };
const local = (text, rate) => new Promise(res => { try { const u = new SpeechSynthesisUtterance(text), vs = speechSynthesis.getVoices(); u.voice = vs.find(v => v.lang === app.cfg.voice) || vs.find(v => /^en[-_]US/.test(v.lang) && /natural|google|samantha|aria/i.test(v.name)) || vs.find(v => /^en/.test(v.lang)) || null; u.lang = u.voice?.lang || app.cfg.voice || 'en-US'; u.rate = rate; u.onend = u.onerror = () => res(); speechSynthesis.cancel(); speechSynthesis.speak(u); setTimeout(res, 1000 + text.length * 220 / rate); } catch { toast('This browser has no voice to read aloud.'); res(); } });
export async function speak(text, rate = 1) { text = String(text || '').trim().slice(0, 1200); if (!text) return; if (cap) { try { await cap.speak(text, { rate: Math.max(.7, rate) }); return; } catch (e) { if (e?.code === 'not_granted') cap = null; } } return local(text, rate); }
app.speak = speak;

const IPA = { Vowels: 'iː ɪ e æ ɑː ɒ ɔː ʊ uː ʌ ɜː ə', 'Two-part vowels': 'eɪ aɪ ɔɪ aʊ oʊ əʊ ɪə eə ʊə', Consonants: 'θ ð ʃ ʒ tʃ dʒ ŋ j ɹ w h', Marks: 'ˈ ˌ ː . /' };
const EX = { 'iː': 'sheep', 'ɪ': 'ship', e: 'bed', 'æ': 'cat', 'ɑː': 'car', 'ɒ': 'hot', 'ɔː': 'door', 'ʊ': 'book', 'uː': 'blue', 'ʌ': 'cup', 'ɜː': 'bird', 'ə': 'about', 'eɪ': 'day', 'aɪ': 'my', 'ɔɪ': 'boy', 'aʊ': 'now', 'oʊ': 'go', 'əʊ': 'go', 'ɪə': 'near', 'eə': 'hair', 'ʊə': 'tour', 'θ': 'think', 'ð': 'this', 'ʃ': 'she', 'ʒ': 'vision', 'tʃ': 'chair', 'dʒ': 'job', 'ŋ': 'sing', j: 'yes', 'ɹ': 'red', w: 'wet', h: 'hat', 'ˈ': 'main stress', 'ˌ': 'second stress', 'ː': 'long', '.': 'syllable break', '/': 'slash' };
const GRAM = [['Noun', '#7fe3ff'], ['Verb', '#ffb3a7'], ['Adjective', '#b8f36b'], ['Adverb', '#ffc58a'], ['Pronoun', '#d3c0ff'], ['Linking word', '#ffe14d']];
const FRAMES = ['I think … because …', 'I agree with …, but …', 'The text says that …', 'It reminds me of …', 'First, … Then, … Finally, …', 'On the one hand, … On the other hand, …', 'Could you explain …?', 'What do you think about …?'];
const typeSymbol = s => { if (!insertText(s)) { const c = toLocal(W() / 2, H() / 2); app.sel = []; add(fitText({ t: 'text', text: s, x: c.x - 40, y: c.y - 30, w: 200, h: 40, fs: Math.max(34, settings.ink.tsize), ff: 'Hanken Grotesk', c: settings.ink.color })); } };
const picked = () => String(getSelection() || '').trim();

export function langPanel(ui) {
  const key = s => h('button', { type: 'button', class: 'ipa', 'data-tip': EX[s] && 'as in ' + EX[s], 'aria-label': `${s}, ${EX[s] || ''}`, onpointerdown: e => e.preventDefault(), onclick: () => typeSymbol(s) }, s);
  return [h('div', { class: 'chips' }, ['sayit', 'saysel', 'texthl', 'textul'].map(ui.chip)),
    section('Word stress', h('div', { class: 'words' }, ['Oo', 'oO', 'Ooo', 'oOo', 'ooO', 'oOoo', 'ooOo'].map(n => h('button', { type: 'button', class: 'stress', 'aria-label': 'Stress pattern ' + n, onclick: () => useStamp({ k: 'stress', n }) }, [...n].map(c => h('i', { class: c === 'O' ? 'b' : '' }))))), hint('Tap a pattern, then tap above the word.')),
    section('Colour the grammar', h('div', { class: 'words' }, GRAM.map(([n, c]) => h('button', { type: 'button', class: 'gram' + (settings.ink.mark === c ? ' on' : ''), style: { '--c': c }, onclick: () => { setInk({ mark: c }); setTool('texthl'); toast(`Select the ${n.toLowerCase()}s on the page.`); } }, n)))),
    section('Phonetic keys', ...Object.entries(IPA).map(([n, l]) => h('div', { class: 'ipas', role: 'group', 'aria-label': n }, l.split(' ').map(key))), hint('While you type in a text box, the symbol goes in at the cursor.')),
    section('Sentence frames', h('div', { class: 'words' }, FRAMES.map(f => btn(f, () => { const c = toLocal(W() / 2, H() / 2), z = zoomOf(); setTool('select'); add({ t: 'shape', sh: 'say', x: c.x - 190 / z, y: c.y - 70 / z, w: 380 / z, h: 140 / z, f: '#ffffff', c: '#1c1a17', s: 3 / z, text: f, tc: '#1c1a17', fs: 26 / z, ff: 'Hanken Grotesk', bd: true }); }, { cls: 'mini' }))))];
}
export function registerLang() {
  addWidget('sayit', { name: 'Say it', icon: 'speech', w: 360, big: 1.5, c: '#b03aa6', build(b, api, s) {
    s.rate ??= 1; const inp = h('input', { id: 'hd-say', class: 'sayin', placeholder: 'Type a word or sentence', autocomplete: 'off', value: s.last || '' }), show = h('p', { class: 'sayword', 'aria-live': 'polite' }, s.last || 'apprehensive'), read = async (n = 1) => { const t = inp.value.trim() || show.textContent; s.last = inp.value.trim(); saveSettings(); show.textContent = t; for (let i = 0; i < n; i++) { show.classList.add('on'); await speak(t, s.rate); show.classList.remove('on'); if (n > 1 && i < n - 1) await new Promise(r => setTimeout(r, 500 + t.length * 60)); } };
    inp.onkeydown = e => { if (e.key === 'Enter') read(); }; inp.oninput = () => { show.textContent = inp.value || '…'; }; b.append(show, inp, seg('Speed', [[1, 'Normal'], [.8, 'Slow'], [.6, 'Very slow']], s.rate, v => { s.rate = v; saveSettings(); }), row(btn('Say it', () => read(), { cls: 'wide', ic: 'volume-2' }), btn('Three times', () => read(3), { cls: 'quiet' })), hint('Listen, then say it back. Three times leaves a gap for the class to repeat.')); api.call = t => { if (t) { inp.value = t; read(); } };
  } });
  reg({ id: 'sayit', name: 'Say it', icon: 'speech', cat: 'lang', run: () => { const t = picked(); openWidget('sayit', t || undefined); }, tip: 'Type a word and hear it, slowly or three times.' });
  reg({ id: 'saysel', name: 'Read selection', icon: 'volume-2', cat: 'lang', run: () => { const t = picked() || (app.sel.length ? '' : ''); if (t) speak(t); else { toast('Select some words in the book first.'); setTool('browse'); } }, tip: 'Reads aloud the words you selected in the book.' });
}
