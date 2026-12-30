// The same script for every page of the ebook. The name of the file is the name of the page, and the lesson carries on from file to file.
import { HoverDeck } from '../../hoverdeck/index.js';
const TITLES = { 'index.html': 'The platform', '2.html': 'The dining car', '3.html': 'Morning' };
await HoverDeck.mount({
  book: 'The night train',
  root: 'main',
  pageKey: () => location.pathname.split('/').pop() || 'index.html',
  pageName: key => TITLES[key] || key,
  pins: ['texthl', 'curtain', 'timer'],
  lesson: { title: 'The night train', steps: [
    { n: 'Where are they going?', m: 5, k: 'warm', note: 'Look only at the picture. Cover the text with the curtain.' },
    { n: 'Read the three pages', m: 12, k: 'read' },
    { n: 'Tell a journey', m: 10, k: 'talk', note: 'In pairs: a long journey you remember.' },
    { n: 'One new word', m: 3, k: 'wrap' }
  ] }
});
