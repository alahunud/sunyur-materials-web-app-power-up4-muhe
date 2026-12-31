/* What the tests and the PDF scripts need to know about the course. Weeks, lessons and pages are counted from src/content, so a longer
   or shorter course changes nothing here. A course's own words (the student's name, the books, the portfolio) are in SY.course, in
   src/content/01_course.js. Murphy's course is older than that file, so his words are below. */
const fs = require('fs'), path = require('path');
const { loadSY } = require('./load_content.js');
const SY = loadSY();

const MURPHY = {
  name: 'Murphy', file: 'Murphy', save: 'sunyur', now: 'A2', goal: 'B1', book: 'Tour Book', keys: 'keys_5-12',
  weeks: 12, lessons: 5, parts: [4, 8, 12], cats: { design: 'Design', think: 'Think' }, tags: { circus: 'Circus', design: 'Design', mix: 'Circus + design' },
  books: { 5: 'Oxford Discover 1, Unit 4 · Great Writing 1, Unit 1', 6: 'Great Writing 1, Unit 1', 7: 'Oxford Discover 1, Units 5–6', 8: 'Great Writing 1, Unit 2', 9: 'Oxford Discover 1, Units 7–8', 10: 'Oxford Discover 1, Unit 9 · Great Writing 1, Unit 3', 11: 'Oxford Discover 1, Units 10–11 · Great Writing 1, Unit 4', 12: 'Oxford Discover 1, Unit 12 · Great Writing 1, Units 5–6' },
  map: {
    line: 'Colours to the final presentation', who: 'graphic design',
    can: ['Describe colours, places, animals, seasons and numbers in clear sentences', 'Write a clear paragraph with a title, a topic sentence, details and an ending', 'Tell a story in the past with order words, and talk about plans and predictions', 'Present his finished Tour Book in two to three minutes (final presentation)', 'Use the translator and phrasebook to ask for help when he cannot explain'],
    sources: 'Weeks 5 to 12 follow the topics and skills of Oxford Discover 1 and Great Writing 1, in the order of the school syllabus. All texts, dialogues and exercises are original and written for an adult A2 to B1 learner; they are not copied from the books. Photographs are from Unsplash.'
  },
  guide: {
    pages: 'a colour chart, a famous place, an animal booklet, a healthy-habits paragraph, a seasons journal, an infographic text, a story and, in Week 12, your final presentation',
    phrases: 'class, feelings, design studio talk, campus and meeting people', world: 'circus, design, colours, places, animals and the Tour Book', detective: 'Design Detective',
    week: 'Five lessons of 50 to 60 minutes: three in class time and two on your own.'
  }
};
/* the English name, when a name is written in three languages */
const en = x => (x && x.en) || x, names = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, en(v)]));
const C = SY.course ? { ...SY.course, book: en(SY.course.book), tags: names(SY.course.tags), cats: names(SY.course.cats) } : MURPHY;

const units = SY.units, last = units.length;
/** every lesson with its week (w), its place in the week (n), its number (7.1) and its address in the app (lesson-7-1) */
const lessons = units.flatMap((u, i) => u.lessons.map((l, k) => ({ l, u, w: i + 1, n: k + 1, id: l.id, code: `${i + 1}.${k + 1}`, hash: `lesson-${i + 1}-${k + 1}` })));
/** the lesson at this place, or the nearest one that this course has */
const at = (w, n) => { const ww = Math.min(w, last), nn = Math.min(n, units[ww - 1].lessons.length); return lessons.find(x => x.w === ww && x.n === nn); };
/** the pages of the student's portfolio: the writing tasks with a page number (tb) */
const pages = lessons.filter(x => x.l.stages.some(s => s.blocks.some(b => b.b === 'ex' && b.items.some(i => i.tb))));

/* the weeks that have worksheet texts in tools/pdf/data. Murphy's Weeks 1 to 4 are here only as finished PDFs */
const sheets = units.map((u, i) => i + 1).filter(w => fs.existsSync(path.join(__dirname, 'pdf', 'data', `u${w}.js`)));
/** "Weeks 5 to 12", with the given word or line between the numbers, or "Week 1" */
const span = (mid = ' to ', list = sheets) => (list.length === 1 ? `Week ${list[0]}` : `Weeks ${list[0]}${mid}${list[list.length - 1]}`);
const WORDS = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'], word = n => WORDS[n] || String(n);
const s = n => (n === 1 ? '' : 's');
/** lessons in a week, in words: "five", or "three to five" when the weeks differ */
const each = (() => { const n = units.map(u => u.lessons.length), a = Math.min(...n), b = Math.max(...n); return a === b ? word(a) : `${word(a)} to ${word(b)}`; })();

module.exports = { SY, C, units, last, lessons, at, pages, sheets, span, word, s, each, SAVE: C.save + '.elc.v1', IN: C.save + '.in', TEACH: C.save + '.teach' };
if (require.main === module) console.log(`${C.name}: ${last} week${s(last)}, ${lessons.length} lessons, ${pages.length} ${C.book} pages, worksheets for ${sheets.length ? span() : 'no week yet'}`);
