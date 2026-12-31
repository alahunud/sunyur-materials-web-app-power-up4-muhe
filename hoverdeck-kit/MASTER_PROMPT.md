# Master prompt: put Hover Deck and Bolt into an ebook

*For the teacher: fill in part 1, copy this whole page and paste it into a new Claude chat that can work with files, such as Claude Code. Add the ebook and `HoverDeck_Kit.zip`. Leave a line empty and Claude will decide, then tell you what it chose.*

## 1. This ebook

- **Name:**
- **Where it is:** (attached, a claude.ai link, or "make a new one about ...")
- **Kind:** (pages with names, one long page, pages that slide, a PDF, or not sure)
- **Readers:** (age, level, one student or a class)
- **Main lesson:** (its steps and minutes, or "write a plan from the ebook")
- **Always in Bolt:** (up to five tools, or "you choose")
- **Who sees the tools:** (everyone, or only me, behind a Teach button)
- **Where it will live:** (a private claude.ai page, or another website)
- **Anything else:**

## 2. Your job

Connect a finished teaching toolkit to this ebook, fit it to the ebook's own lessons, prove that it works, and hand it back ready to teach with.

The toolkit is built and tested. Use it as it is. Do not rebuild it from this description, do not write a second toolbar, and do not change files inside the `hoverdeck` folder. Everything one ebook needs can be added from that ebook's own page.

Work through parts 4 to 9 without stopping for permission. Ask only about something you cannot find out and that would be hard to change later: one message, three questions at most.

## 3. The idea to protect

**Hover Deck** is a fan of coloured tabs on the edge of the page, like a book of paint swatches. Fourteen tabs hold every tool: pointers, ink, paint, shapes, text, stickers, GIFs, photos, PDFs, class cards, the lesson, language and boards. Hover over a tab and its card slides out. Move away and it tucks itself back in.

**Bolt** is the yellow hexagon in the corner. It fans out into the few tools the teacher needs this minute. It chooses from the teacher's pins, the lesson step in progress, what is on the screen, and what gets used most.

1. The Deck holds every tool, Bolt holds the few you need now. Never tidy up by removing tools: the teacher asked for all of them.
2. The tools share one size control and one set of colours, and scrolling changes the size. Anything you add does the same.
3. The names and the fourteen tab colours stay. That is how a teacher finds things.
4. While no tool is in use, the ebook works exactly as it did before.

To see it all working, open the demo ebook in the kit, `index.html`, from a web server. The same demo is live in the teacher's account: https://claude.ai/artifact/3cfTYMJdbFrb1JngvhyCJS

## 4. Get the kit

Look in this order:

1. `HoverDeck_Kit.zip`, attached or in the project's files. Unpack it into a folder of its own.
2. The teacher's private handover page, https://claude.ai/artifact/731JPyvBRGkuYNSq4DfeJY (slug `30de811c-8556-4544-bed0-f3df64c78f3d`). Only the teacher's own claude.ai account can open it, so use your artifact tools and not a web fetch: read its file `kit.json` to disk with `read_file` and `paths: ["kit.json"]`. That one file holds the whole kit. Unpack it, with the path it was saved to in place of SAVED_FILE:

```bash
python3 -I -c "
import base64, hashlib, json, pathlib, sys
for f in json.load(open(sys.argv[1], encoding='utf-8'))['files']:
    data = f['text'].encode() if 'text' in f else base64.b64decode(f['base64'])
    assert hashlib.sha256(data).hexdigest() == f['sha256'], f['path']
    path = pathlib.Path('HoverDeck_Kit', f['path'])
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(data)
" SAVED_FILE
```

3. Neither works: ask the teacher for the zip. Do not rebuild the kit.

Then read `README.md`. It has every option, every tool id and every way to add things. This prompt holds only what you need most.

## 5. Look at the ebook

Open it in a browser before you write anything, and find out:

- how a page changes: a name in the address, scrolling, sliding, a new file, or a PDF
- which element holds the page text, and whether it is replaced when the page changes
- what sits on the left edge (50 pixels) and in the bottom right corner (90 pixels), where the tabs and Bolt will be
- whether it has shortcut keys, saved student work, a dark theme, or a live link that people already use

No ebook yet? Copy `starter.html` and build on it. Give every page one big idea, one strong picture made for it, and few words: simple, chic, lively, and easy to explain from. Keep one name in the address for each page, and the text inside `#page`.

## 6. Add it

Copy the `hoverdeck` folder next to the ebook's `index.html`. Put this at the end of `<body>`, in a script tag of its own, so the ebook never depends on it:

```html
<script type="module">
  import { HoverDeck } from './hoverdeck/index.js';
  await HoverDeck.mount({
    book: 'Name of the ebook',                        // notes are saved under this name: never change it later
    root: '#page',                                    // the element that holds the page text
    pageKey: () => location.hash.slice(1) || 'start', // a short, lasting name for the page on screen
    pins: ['laser', 'texthl', 'timer'],               // always in Bolt
    lesson: { title: 'Name of the lesson', steps: [
      { n: 'Guess from the picture', m: 5, k: 'warm', note: 'Cover the title with the curtain.' },
      { n: 'Read together', m: 12, k: 'read' }
    ] }
  });
</script>
```

Then match it to the kind of ebook:

| Kind of ebook | What changes | Copy from |
| --- | --- | --- |
| Pages named in the address (`#unit-1`) | Nothing | `starter.html` |
| One long page | `pageKey: () => 'all'` | `examples/long-page.html` |
| Pages that slide, flip or fade | `root` is the strip that holds all the pages, `pageKey` returns the page number | `examples/page-turner.html` |
| One file for each page | The same script and the same `book` in every file, `pageKey: () => location.pathname.split('/').pop() \|\| 'index.html'` | `examples/many-files` |
| A PDF | A small cover page. Each PDF page opens as a board | `examples/pdf-book.html` |
| Only the teacher sees the tools | Load the kit after a Teach button is pressed. This hides the tools, it does not lock them: a student who presses it changes only their own screen | `examples/teach-button.html` |
| Many units | `lesson: page => PLANS[page]`, one plan for each unit | |

## 7. Make it belong to this ebook

- **Lesson.** Write the plan from what is really in the ebook: four to seven steps with short names, and minutes that add up to the lesson. `k` is `warm`, `teach`, `read`, `practise`, `talk`, `make`, `check` or `wrap`. It decides which tools Bolt brings forward, so choose it with care. `note` tells the teacher what to do, in one line.
- **Stickers.** Draw four to eight from the ebook's own world, as bold, flat SVG shapes, and pass them as `stickers: [{ name, src }]`. The white cut-out edge is added for you.
- **Bolt.** Pin what the teacher chose in part 1. If they left it to you, pin three. Common ids: `laser spot lens pen texthl note select curtain timer picker groups wheel poll score sayit m-eyes m-pairs m-quiet m-yay`.
- **Something of its own.** Add one card, Move or tool only if the ebook has a routine that calls for it. `examples/own-tools.html` shows how to add each kind.
- **Room.** Move the ebook's own sidebar or buttons out from under the tabs: 50 pixels on the left edge, or 50 along the bottom on a phone. Give a coloured sidebar that much extra padding instead of pushing it aside: its colour then runs on under the tabs, and no bare strip shows. Bolt finds a free place above the ebook's own fixed buttons by itself.
- **Look.** Leave the Deck's own look alone. The ebook comes through in its lesson, stickers and cards. Whatever you draw should be vibrant, artistic and clear at a glance. For this teacher that is not optional.

## 8. Check it

```bash
node tests/check-ebook.cjs path/to/the/ebook
```

Run it in the kit folder. It needs Playwright; `README.md` says how to get it. Add `--click "#teach"` when the Deck is behind a button. It opens the ebook at computer and phone size, in light and dark, tries the Deck on it, and says in plain words what is wrong. Fix every line marked FIX, look into every line marked LOOK, and open the pictures it saves.

Then use it as a teacher would. It is finished when all of this is true:

- With no tool in use, every link, button, game and text box in the ebook works as before.
- A highlight stays on its words after you turn the page, reload, and make the text bigger.
- Scrolling makes the laser bigger and smaller. Esc puts it away.
- With a finger, a tap on a coloured tab opens its card, and touching the page tucks it away. Many classroom screens have no mouse and no Esc key.
- When you start the lesson, Bolt's tools change from step to step.
- A sticker, the timer, a board and one Move work. The ebook's own stickers come first on the Stickers card.
- The Deck does not show in print.
- It looks right in light, in dark and on a phone, with no errors in the console.
- With a Teach button, students load nothing from the kit.

## 9. Publish it

**On claude.ai.** Publish from files and keep every path: the ebook, its own files and the whole `hoverdeck` folder. Nothing else from the kit is needed. Then declare `downloads: true, tts: {}, sample: {}` together with everything the ebook already declares, because a new declaration replaces the old one. If one of them is refused, leave it out: the Deck works without it.

**Leave the microphone out.** Do not declare `microphone: {}`. claude.ai can refuse a public link for a page that declares it, and students without an account need that link. Only "Listen to the room" on the voice level card uses it, and the teacher can set that level by hand. Add it only if the teacher asks for it and the ebook will never need a public link.

**An ebook that is already live.** Read the live version first. Republish to the same link only if the teacher asked you to change the live ebook. The same link keeps the students' saved work. If they did not ask, publish a separate copy.

**Who can see it.** A new page is private to the teacher. Leave that alone and let the teacher share it.

**Another website.** Upload the ebook and the `hoverdeck` folder. It has to be opened from a web address, not by double-clicking a file.

## 10. Traps

- `book` and the page names are for good. Change them and the notes made before are hidden.
- Never write real student names in the ebook. The teacher types them in Class, Class list, and they stay on the teacher's device. `roster` is only for sample names.
- If the ebook replaces its page element, give `root` as a selector, not as an element.
- If the text will be edited later, give the paragraphs an `id` or `data-id`, so notes find them again.
- If the ebook uses letter keys or Ctrl K, add `keys: false`.
- A `transform` or `filter` on `<body>` moves the Deck out of place. A `dialog.showModal()` window covers it. If the ebook sits in an iframe, the script goes inside the frame.
- Notes stay in the browser they were made in. Boards, Save everything moves them to another computer.
- Not yet tested: Safari, Firefox and a real microphone. If you can test one, do, and say what you found.

## 11. Changing the kit itself

Do this only when the teacher wants something in every ebook, not for one ebook alone.

1. Work in the kit folder, not in an ebook. `README.md` has a map of the files.
2. Never rename a tool id or anything that is saved. Teachers' pins and notes depend on them.
3. Add a test for what you change, and run `node tests/run.cjs` until it shows no problems.
4. Raise the version in `hoverdeck/core.js` and `package.json`.
5. Run `python3 handover/build.py`. Publish the files it writes to the same handover page, so the next chat gets the new kit.
6. Put the new `hoverdeck` folder into the ebooks the teacher names. Nothing else in them changes.

## 12. Hand it back

Write to the teacher in short, plain sentences, without code. Start with the link or the file. Then say what to try first, in three lines, what you chose for them, and what you could not test. Ask one question at most. Keep the finished ebook, and this prompt with part 1 filled in, in one folder, so the next change starts from there.
