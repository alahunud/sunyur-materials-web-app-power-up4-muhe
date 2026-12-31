# Hover Deck and Bolt

A teaching layer for any ebook or web page. Version 1.1.2.

**Hover Deck** is a fan of coloured tabs on the edge of the page, like a book of paint swatches. Fourteen tabs hold every tool. Hover over a tab and its card slides out; move away and it tucks itself back in. With a finger, tap a tab to open its card and touch anything else to tuck it away. The X on a card puts the whole Deck away, and Bolt then offers "Show the Deck". On a phone the X closes only the card.

**Bolt** is the yellow hexagon in the corner. It fans out into the few tools the teacher needs this minute, chosen from their own pins, the lesson step in progress, what is on the screen and what they use most.

The kit is plain JavaScript. There is nothing to install and nothing to build: one folder, one script tag. It lives in its own shadow root, so the ebook's styles and the Deck's styles never mix.

- [Start in one minute](#start-in-one-minute)
- [Options](#options)
- [Kinds of ebook](#kinds-of-ebook)
- [Lesson plans](#lesson-plans)
- [Every tool and its id](#every-tool-and-its-id)
- [Add your own](#add-your-own)
- [The whole interface](#the-whole-interface)
- [What is saved, and where](#what-is-saved-and-where)
- [Publishing](#publishing)
- [Tests](#tests)
- [Limits](#limits)
- [Files, credits and licences](#files-credits-and-licences)

## What is in this folder

| Path | What it is |
| --- | --- |
| `hoverdeck/` | The kit. Copy this folder whole. |
| `MASTER_PROMPT.md` | The handover prompt for the next ebook. Fill in part 1 and paste it into a new chat. |
| `starter.html` | A small finished ebook to copy when there is no ebook yet. |
| `examples/` | One working page for each kind of ebook, and one that brings its own tools. |
| `index.html`, `img/` | The demo ebook, "My friend Anak". |
| `tests/` | About 300 browser checks, and `check-ebook.cjs`, which tries the Deck on your ebook. |
| `tools/` | The scripts that made the icons and the GIFs. Only needed to make more. |
| `handover/` | The handover page, and `python3 handover/build.py`, which packs the kit and that page after a change. |

## Start in one minute

1. Copy the `hoverdeck` folder next to the ebook's `index.html`.
2. Put this at the end of `<body>`, in a script tag of its own:

```html
<script type="module">
  import { HoverDeck } from './hoverdeck/index.js';
  await HoverDeck.mount({
    book: 'How bees talk',                            // notes are saved under this name: never change it later
    root: '#page',                                    // the element that holds the page text
    pageKey: () => location.hash.slice(1) || 'read'   // a short, lasting name for the page on screen
  });
</script>
```

3. Open the ebook from a web server, not by double-clicking the file. `npx serve` or `python3 -m http.server` will do.

## Options

`HoverDeck.mount({ ... })`. Every option has a sensible default. Give `book`, `root` and `pageKey` every time.

| Option | What it does |
| --- | --- |
| `book` | The name notes are saved under. Default: the page title. Changing it hides the notes made before. |
| `root` | The element that holds the page text, as a selector or an element. Default: `<main>`, else the body. Notes attach to the blocks inside it. If the ebook replaces this element, give a selector, so it can be found again. |
| `pageKey` | A function that names the page on screen. Default: the `#name` in the address. Each name has its own notes. |
| `pageName` | A function that turns a page name into words for "Copy highlights", for example `k => TITLES[k]`. |
| `lesson` | The lesson plan, or a function of the page name that returns one. See [Lesson plans](#lesson-plans). |
| `stickers` | The ebook's own stickers: `[{ name, src }]`. `src` is SVG text, a picture address or a file. A white cut-out edge is added. |
| `pins` | Tool ids that always stay in Bolt, for example `['laser', 'texthl', 'timer']`. |
| `hide` | Tool ids to leave out. |
| `keys` | `false` turns off the shortcuts, except Esc. For ebooks that use letter keys or Ctrl K themselves. |
| `theme` | `'light'` or `'dark'`. Default: follows `data-theme` on `<html>`, then the device. |
| `open`, `pinned`, `cat` | Whether the Deck starts open, starts pinned open, and which tab it opens first. |
| `roster` | Names for the picker and groups. For sample names only: anyone who can open the ebook can read them. |
| `voice` | The browser voice for "Say it", for example `'en-GB'`. |
| `fonts` | `false` stops the Deck loading its fonts from Google Fonts. |
| `claude` | `false` removes "Draft a plan with Claude". |
| `samples` | Sample notes for a page that has none yet: `{ pageName: surface => { ... } }`. |
| `assets` | The address of the `hoverdeck` folder, when it is not beside the script. |

`open`, `pinned`, `cat`, `pins` and `roster` set up a new device. After that the teacher's own choices win.

## Kinds of ebook

| The ebook | What to set | Working example |
| --- | --- | --- |
| Pages named in the address (`#unit-1`) | `pageKey: () => location.hash.slice(1) \|\| 'start'` | `starter.html` |
| One long page | `pageKey: () => 'all'`. Without this, a contents link such as `#unit-2` would count as a new page and hide the notes. | `examples/long-page.html` |
| Pages that slide, flip or fade | `root` is the strip that holds all the pages, and `pageKey` returns the page number. Notes travel with the page as it moves. | `examples/page-turner.html` |
| One file for each page | The same script in every file, the same `book`, and `pageKey: () => location.pathname.split('/').pop() \|\| 'index.html'`. The lesson, the timer and open cards carry on from file to file. | `examples/many-files` |
| A PDF | A small cover page. Every PDF page opens as a board, so all the tools work on it. | `examples/pdf-book.html` |
| Students use the same link | Load the kit only after a Teach button is pressed. Students download none of it. This hides the tools, it does not lock them. | `examples/teach-button.html` |
| It needs tools of its own | Add them from the ebook's page. Never change the kit for one ebook. | `examples/own-tools.html` |
| Pages inside an iframe | Put the script in the page inside the frame, not around it. | |

Built with React, Vue or similar: mount once, after the first page is drawn, with a selector for `root`.

**Room on the page.** The tabs take 50 pixels on the left edge, or along the bottom on a phone, so move a sidebar or a bottom bar of the ebook over by that much. Do it with padding, so that the bar's own colour runs on under the tabs. Bolt sits in the bottom right corner. If the ebook has a fixed button or bar there, Bolt starts above it. The teacher can drag Bolt anywhere. To move the tabs to the right side, drag the top of an open card across the screen.

## Lesson plans

```js
lesson: { title: 'How bees talk', steps: [
  { n: 'Guess the dance', m: 4, k: 'warm', note: 'Play the video without sound.' },
  { n: 'Read together', m: 10, k: 'read' }
] }
```

`n` is the name, `m` the minutes, `k` the kind of step, `note` a line for the teacher. The kind decides which tools Bolt brings forward:

| Kind | For | Bolt brings |
| --- | --- | --- |
| `warm` | Warm up | Talk cards, Lucky wheel, Turn and talk, Dice and coin |
| `teach` | Teach | Laser pointer, Spotlight, Highlight words, Pen, Eyes on me |
| `read` | Read | Highlight words, Spotlight, Magnifier, Say it, Sticky note |
| `practise` | Practise | Who is next?, Timer, Pen, Eraser, Quiet work |
| `talk` | Talk | Turn and talk, Group up, Talk cards, Timer, Voice level |
| `make` | Create | Glass sheet, Sticky note, Timer, Quiet work, Paintbrush |
| `check` | Check | Quick vote, Who is next?, Team scores, Tick sticker, Big reveal |
| `wrap` | Wrap up | Exit ticket, Celebrate, Talk cards, Save as PDF |

One plan for each unit: `lesson: page => PLANS[page]`. A page without a plan keeps the last one, and a lesson in progress is never swapped. A "Teach this lesson" button can call `HoverDeck.lesson.load(plan)`.

The teacher can change the plan in the Deck, and those changes are kept. If the ebook's plan is rewritten later, the new one takes over and the teacher is offered "Keep mine".

## Every tool and its id

Use these ids in `pins`, `hide`, `HoverDeck.run(id)`, lesson kinds and Bolt rules.

| Tab | Tools |
| --- | --- |
| Point | `browse` use the book, `laser`, `spot` spotlight, `lens` magnifier, `arrow` big arrow, `vanish` vanishing ink, `curtain` |
| Ink | `pen`, `marker`, `hl` highlighter, `texthl` highlight words, `textul` underline words, `textst` strike words, `textsq` wavy line, `erase`, `select`, `undo`, `redo` |
| Paint | `brush`, `pencil`, `calli` calligraphy, `chalk`, `spray`, `water` watercolour, `neon`, `rainbow`, `pixel`, `fill`, `pick` pick a colour, `area` select area, `glass` paint over the page |
| Shapes | `shape` (54 shapes), `line`, `arrowl` arrow, `arrow2` two-way arrow, `elbow` connector, `dots` dotted ends |
| Text | `text` text box, `note` sticky note, `num` number dots |
| Stickers | `stamp`, `stamp-yes` tick sticker (56 stickers, 24 word badges, emoji) |
| GIFs | 16 looping GIFs, and any of the teacher's own |
| Photo | `addpic`, `picboard` picture as board, `crop`, `mirror`, `flip`, `turnpic`, `cutout` cut out a colour, and filters and layers on the card |
| PDF | `openpdf`, `signit`, `savepdf`, and find, stamps and page tools on the card |
| Class | `timer`, `picker` pick a student, `groups`, `score` team scores, `voice` voice level, `poll` quick vote, `wheel`, `dice`, `prompt` talk cards, `brain` brain break, `sounds`, `stopw` stopwatch, `clockw` clock, `roster` class list |
| Lesson | `flow` lesson on screen, `next` next step, `startl` start or pause |
| Language | `sayit`, `saysel` read selection, and word stress, grammar colours, phonetic keys and sentence frames on the card |
| Boards | `clearink`, `savepng` save picture, `savefile` save everything, `openfile`, `notes` copy highlights, `present` full view, `unfull` leave it, `deck` show the Deck again, `help`, and 14 papers from lined to Venn |
| Moves, in Bolt | `m-eyes` eyes on me, `m-quiet` quiet work, `m-pairs` turn and talk, `m-pick` who is next?, `m-group` group up, `m-break` brain break, `m-yay` celebrate, `m-fire` fireworks, `m-reveal` big reveal, `m-exit` exit ticket |

A Move runs several tools in one tap: Quiet work sets the voice level to zero, starts five minutes and shows a banner.

**Keys.** V use the book, L laser, S spotlight, M magnifier, I vanishing ink, P pen, K marker, H highlighter, W highlight words, U underline, E eraser, X select, B brush, F fill, T text, N sticky note, G arrow, `[` and `]` smaller and bigger, Ctrl Z undo, Ctrl K find any tool, Alt B Bolt, Esc put the tool away. Letter keys work only while a tool is in use or a board is open, so typing in the ebook is safe.

## Add your own

`examples/own-tools.html` does all of this in one page. Everything added this way shows under "For this book" on its card, in search and in Bolt.

```js
// An icon: 24 by 24, drawn with lines
HoverDeck.icons.target2 = '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>';

// An action: does something once
HoverDeck.reg({ id: 'hint', name: 'Show a hint', icon: 'lightbulb', cat: 'text', tip: 'One hint for this page.',
  run: () => HoverDeck.fx.banner('Look at the picture again', { color: '#ff7a1a' }) });

// A drawing tool: down, move and up get { x, y } on the page and { cx, cy } on the screen
HoverDeck.reg({ id: 'dotty', name: 'Dots', icon: 'target2', cat: 'ink', draws: true, cursor: 'crosshair', size: { min: 6, max: 80, def: 18 }, opts: ['color', 'size'],
  down(p) { HoverDeck.add({ t: 'shape', sh: 'ellipse', x: p.x - 9, y: p.y - 9, w: 18, h: 18, f: '#e6307f', c: '#e6307f', s: 0 }, { select: false }); }, move() { }, up() { } });

// A floating card. `saved` is remembered on this device
HoverDeck.widget.add('mood', { name: 'Mood check', icon: 'heart', w: 300, c: '#ff7a1a', cat: 'class', tip: 'How is everyone?', build(box, api, saved) { box.textContent = 'Hello'; } });

// A Move
HoverDeck.moves.add({ id: 'm-freeze', name: 'Freeze', icon: 'bell', say: 'Gong and ten seconds', do() { HoverDeck.play('gong'); HoverDeck.timer.start(10, 'freeze'); HoverDeck.widget.open('timer', null); } });

// A sticker
await HoverDeck.stickers.add('Sun', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="18" fill="#ffc917"/></svg>');

// A kind of lesson step. Add it before mount
HoverDeck.kinds.predict = { n: 'Predict', c: '#ff7a1a', ic: 'eye', t: ['curtain', 'm-pairs'] };

// A rule for Bolt: when `on` is true, bring these tools forward and say why
HoverDeck.rules.unshift({ id: 'story', on: () => HoverDeck.app.page === 'story', why: 'You are on the story page', t: { curtain: 45, texthl: 40 } });
```

- `cat` is one of `point ink paint shapes text stick gif photo pdf class lesson lang board`.
- An action has `run`. A tool has `down`, `move` and `up`, and may have `size`, `opts`, `cursor`, `key`, `hover(p)`, `cancel()`, `on()` and `off()`.
- Weights in a rule: pins score 200, the lesson step 36 and less, everyday tools about 10. Use 40 to 60 to bring something to the front.
- Built-in icons are the names in `hoverdeck/icons.js`. For any other [Lucide](https://lucide.dev) icon, copy its inner shapes into `HoverDeck.icons.name`.

**Things for `HoverDeck.add(...)`.** All take `x, y, w, h` and `r` for the turn.

| `t` | Also needs |
| --- | --- |
| `text` | `text, fs` size, `c` colour, `ff` font, `bg` background, `note: true` for a sticky note |
| `shape` | `sh` (`rect ellipse tri star say ...`, see `shapes.js`), `f` fill, `c` line colour, `s` line width, `text`, `tc` text colour |
| `sticker` | `id2`: a sticker id, or `own-` and the name in small letters for one of your own |
| `emoji` | `ch` |
| `gif` | `src: 'stock:star'` and the other names in `hoverdeck/gifs` |
| `line` | `x1, y1, x2, y2, c, s` |

## The whole interface

```js
HoverDeck.run('laser')                 // use any tool or action by its id; HoverDeck.setTool('browse') puts it away
HoverDeck.open('stick')                // slides that card out; HoverDeck.close() puts the whole Deck away, tabs too
HoverDeck.timer.start(300, 'reading')  HoverDeck.timer.pause()
HoverDeck.lesson.play()  .pause()  .go(2)  .load(plan)  .state()
HoverDeck.widget.open('wheel')  .close('wheel')  .add(id, card)
HoverDeck.fx.confetti()  .cannons()  .fireworks()  .banner('Well done', { color: '#17a35b' })  .curtain()
HoverDeck.play('bell')                 // bell chime ding buzz tada drum clap whistle gong pop tick suspense
HoverDeck.speak('apprehensive')
HoverDeck.board({ name: 'Venn', bg: { type: 'venn', color: '#ffffff' } })   // plain lines esl grid dots axes tchart venn kwl frayer story mind time stress
HoverDeck.files([file])                // opens a picture or a PDF as if it had been dropped on the page
HoverDeck.add(thing)  .reg(tool)  .moves.add(move)  .stickers.add(name, src)
const off = HoverDeck.on('ran', ({ id }) => { ... })   // off() stops listening
```

Useful events: `ready`, `tool`, `ran`, `surface` (the page or a board), `added`, `history`, `saved`, `unsaved`, `boards`, `timer`, `timer-end`, `lesson`, `lesson-tick`, `roster`.

## What is saved, and where

Everything stays in the browser it was made in. Nothing is sent anywhere.

- Notes, boards and pictures are in IndexedDB, under the name in `book`.
- Settings, the class list, pins and lesson plans are in localStorage, shared by all the ebooks on the same site.
- A running lesson, the timer, open cards and the open board survive a reload in the same tab for two minutes.
- **Boards, Save everything** makes one file with all the notes. **Open saved file** brings them in on another computer.
- If a browser refuses to save, the teacher is told once and offered a file.

Notes hold on to the block of text they were made on. They find it by its `id` or `data-id`, else by its place on the page. Highlights also remember their own words, so they survive small edits. Give the paragraphs of a changing ebook an `id` or `data-id`.

## Publishing

**On claude.ai**, as a page made of files: publish `index.html` with the whole `hoverdeck` folder and the ebook's own files, keeping every path. Then declare these capabilities, together with any the ebook already has:

| Capability | Gives the Deck | Without it |
| --- | --- | --- |
| `downloads: true` | Saving pictures, PDFs and notes | A message says saving is not available |
| `tts: {}` | "Say it" in a natural voice | The browser's own voice |
| `sample: {}` | "Draft a plan with Claude" | The button is not shown |

Leave out `microphone: {}`. claude.ai can refuse a public link for a page that declares it. Only "Listen to the room" on the voice level card uses it, and without it the level is set by hand. Add it only to an ebook that will never need a public link.

**On any other website**, upload the ebook and the `hoverdeck` folder. It works from any host over https. If the site sets a content security policy, allow its own scripts, styles and workers, `blob:` and `data:` pictures, `blob:` media, and `fonts.googleapis.com` with `fonts.gstatic.com`, or set `fonts: false`.

## Tests

```bash
npm i -D playwright && npx playwright install chromium
```
```bash
node tests/run.cjs
```
```bash
node tests/check-ebook.cjs ../my-ebook
```

The first two test the kit itself, in about a minute. One of the tests uses the Deck at random and watches for faults; `HD_SEED=42 HD_SECONDS=60 node tests/run.cjs random` takes another walk. The last command opens your ebook, tries the Deck on it, says in plain words what is wrong, warns when the tabs cover a button of the ebook, and saves five pictures to look at. Add `--click "#teach"` when the Deck is behind a button, and `--hash "#unit-1"` to start on another page.

## Limits

- Tested in Chromium at computer, tablet and phone sizes. Not yet tested in Safari or Firefox, or with a real microphone.
- It works on the ebook's page, not on top of other programs on the computer.
- It does not open from a double-clicked file (`file://`): browsers block modules there.
- A web page itself cannot be saved as a picture or a PDF with its notes. Boards and PDF files can.
- Notes do not move between devices by themselves.
- A window opened with `dialog.showModal()` covers the Deck. Text inside iframes, canvases and pictures cannot be highlighted. A `transform` or `filter` on `<body>` moves the Deck out of place.
- The Deck's own words are in English. It stays left-to-right on right-to-left pages, and text boxes follow the language typed in them.

## Files, credits and licences

| File in `hoverdeck/` | What it does |
| --- | --- |
| `index.js` | Starts everything, watches the ebook, holds the public interface |
| `core.js` | Settings, events, saving, dialogs, sounds |
| `scene.js` | Notes, boards, layers, drawing, undo, anchoring |
| `input.js` | Mouse, pen, touch, wheel, keys, selection, text editing |
| `tools.js`, `shapes.js`, `stickers.js`, `photo.js`, `pdfkit.js` | The tools |
| `deck.js`, `ui.js`, `hoverdeck.css` | The Deck |
| `bolt.js` | Bolt and its rules |
| `class.js`, `lesson.js`, `plan.js`, `lang.js`, `fx.js` | Class cards and Moves, lesson flow, plans by Claude, language tools, confetti and banners |
| `icons.js`, `gifs/`, `lib/` | Icons, GIFs, PDF.js and perfect-freehand |

- Icons: [Lucide](https://lucide.dev), ISC licence (`lib/LICENSE-lucide.txt`).
- PDF.js 4.10.38, Apache 2.0 (`lib/LICENSE-pdfjs.txt`). perfect-freehand 1.2.2, MIT (`lib/LICENSE-freehand.txt`).
- Stickers, GIFs, shapes and sounds were made for this kit.
- Photos in the demo: orangutan by Smithsonian, forest by Andrea Huls Pareja, both on Unsplash.
