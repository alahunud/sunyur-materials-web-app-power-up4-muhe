# Sunyur e-Learning: Murphy's English course

Twelve weeks, 60 lessons, A2 to B1. The live app is at https://claude.ai/artifact/HEetkiywTt7TFaxXDfsN5X, and this folder builds exactly that page.

![Lesson 7.1, Where do animals live](../docs/course-lesson.jpg)

## Open it on your computer

You need Python 3. Run both commands in this folder.

```bash
python3 tools/build.py
```

```bash
python3 -m http.server 8765 --directory assets
```

Then open http://127.0.0.1:8765 in a browser.

## Where things are

| Path | What it is |
| --- | --- |
| `src/content/` | The course itself: lessons (`10_unit1.js` to `48_unit12.js`), grammar toolkit, glossary, assessment, games, Speak Studio, cue cards, phrasebook |
| `src/app/`, `src/css/`, `src/shell/` | How the app looks and works, and its words in English, Arabic and Chinese |
| `src/manifest.json` | The order in which those files are put together |
| `assets/` | Everything the page loads: 89 photos, 190 recordings, 85 PDFs with small previews, the translator's dictionary and the Brawl Bits game |
| `assets/teach/` | What the Teach button adds for this course: a plan for each lesson, the stickers and the Word card |
| `tools/` | Scripts that build, check and test the app, and make recordings, PDFs, lesson plans for Bolt and stickers |
| `MASTER_PROMPT.md` | The prompt that builds the next student's course from this one |
| `starter/` | What a new course starts with: the sample week with an invented student, and six sets of colours (`starter/looks/`) |
| `next-student/` | The teacher's page that fills in the master prompt and shows the new welcome screen at the same time |
| `teacher-keys/` | For the teacher: the answers to all 60 homework sheets, `pdf/keys.pdf` for Weeks 1 to 4 and `pdf/keys_5-12.pdf` for Weeks 5 to 12, with the private page that offers them. Murphy's app has no link to them |
| `PLAN.md` | The plan for Weeks 5 to 12 |
| `Murphy_Feelings_in_Colour_Homework.pdf` | Extra homework: 40 words for feelings, each with three colours to choose from |
| `work/` | Scratch files. Never saved to the repository |

## Change something

1. Edit the text in `src/content/`.
2. Check it: `node tools/lint_content.js 5` for a week's lessons (here Week 5), `node tools/lint_speak.js` for Speak Studio.
3. Build it: `python3 tools/build.py`.
4. Test it with the server from above still running. The tests use a real browser and need [Playwright](https://playwright.dev):
   - `node tools/smoke.js` opens all 60 lessons.
   - `node tools/check_teach.js` uses the app as Murphy, then as the teacher with the tools.
   - `node tools/check_look.js` checks what Murphy sees: a tapped lesson part shows its heading, and all text is easy to read in the light and the dark theme.
5. After a change to a lesson's title, parts or words, run `node tools/build_teach.js` too, so that Bolt's plan and the Word card match. It needs `pdftotext`.

## The Teach button

The button is in `src/app/92_teach.js`. Pressing it loads two folders and changes only the device it is pressed on:

| Folder | What it is | Where to change it |
| --- | --- | --- |
| `assets/hoverdeck/` | Hover Deck and Bolt, the same for every ebook. `build.py` copies it from the kit | [`../hoverdeck-kit/hoverdeck/`](../hoverdeck-kit/README.md), never here |
| `assets/teach/` | What belongs to this course | `index.js` (which tools Bolt offers) and `words.js` (the Word card) by hand, the other two with a script |

- **Lesson plans:** `plans.js` comes from the lessons and from the lesson plan PDFs, through `node tools/build_teach.js`. A new word also needs its beats in `tools/data/beats.json`. The script names the words that have none.
- **Stickers:** `stickers.js` is drawn by `python3 tools/build_stickers.py` (needs `pip install fonttools brotli uharfbuzz`).
- **The teacher's notes** stay in the teacher's own browser. They are saved under the name of the page, from `teachPage()`, so do not rename pages.

## A course for the next student

[MASTER_PROMPT.md](MASTER_PROMPT.md) is made for a new Claude Code chat: fill in part 1, paste it, attach the book pages. Two private pages, which only the teacher can open, help with it: [the card that fills in the prompt](https://claude.ai/artifact/7WsBhhe2oQWQWbXxBVY5Mi) and [the finished sample week](https://claude.ai/artifact/YNEeiFkvMCK8afTUNTDEf2).

By hand, the first step is this command, run in this folder:

```bash
node tools/new_student.js ../../next-course "Layla" "ليلى" --look=reef
```

It writes a complete app into the new folder: the code of this app, Hover Deck and Bolt, and a sample course of one week. Nothing in this folder changes. The looks are `arcade`, `blossom`, `garden`, `medina`, `reef` and `studio`, which is Murphy's.

- In the new folder, `node tools/ready.js` says what is still to do.
- The settings of a student are in one file, `src/content/01_course.js`: name, levels, weeks, help languages, the home page. `tools/course.js` hands it to the tests and the PDF scripts, so the same tools work for Murphy and for every new course.
- Did you change the app here? Then run `new_student.js` once into an empty folder. If a place in the code no longer looks the way the script expects, it names that place and writes nothing.
- After a change to the prompt, a look or the page, `python3 next-student/build.py` puts the page together again in `next-student/site/`.

## Put a change live

1. `python3 tools/build.py --bump` gives the page a new version number and today's date.
2. Ask Claude to update the live app with `dist/index.html` and any new files from `assets/`. A tool that wants a complete web page takes `dist/index.wrapped.html` instead.

Files that are not sent stay as they are. One version can hold 511 files and 256 MB. The app has 497 files (168 MB), so put new recordings into fewer, longer files before adding many more weeks.

The page declares four permissions: `dictation`, `downloads`, `sample` and `tts`. Leave out `microphone`: a page that declares it cannot be shared with a public link, and Murphy would lose access.

## New recordings

The voices are made with [Kokoro](https://github.com/thewh1teagle/kokoro-onnx). You need ffmpeg, `pip install kokoro-onnx numpy`, and two files from [its download page](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) in `work/tts/`: `kokoro-v1.0.onnx` and `voices-v1.0.bin`.

```bash
mkdir -p work/audio/out && node tools/audio_todo.js > work/audio/todo.json
```

```bash
python3 tools/tts.py long work/audio/todo.json work/audio/out
```

```bash
python3 tools/tts.py sprites work/audio/todo.json work/audio/out s9
```

```bash
node tools/merge_audio.js work/audio/out
```

The first command lists what is missing, the next two record it, and the last one puts the recordings into the app. `s9` is the name of the new batch. The app already uses `s1` to `s8`, so take the next free number each time.

## New PDFs

The scripts are in `tools/pdf/`: `build_hw.js` (homework), `build_plans.js` (lesson plans), `build_docs.js` (course map and app guide), `build_speak.js` (speaking packs and cue cards), `build_keys.js` (answer keys) and `build_emotions.js` (Feelings in Colour). After all of them, `finish.js` puts the finished PDFs into `assets/pdf/` and updates the app's list of documents. They need Playwright and `pdftoppm`.

The worksheet texts for Weeks 5 to 12 are in `tools/pdf/data/`: `u5.js` to `u12.js` hold the tasks with their answers, and `models.js` holds the model answers for open tasks. `build_keys.js` also puts the new answer key into `teacher-keys/`. Weeks 1 to 4 are here only as finished PDFs.

New words for the translator: add lines to `tools/data/dict_add_3.txt`, then run `python3 tools/dict_merge.py` (needs `pip install pypinyin`).

## Credits

- **Photos:** from Unsplash. The app names every photographer at the bottom of the page.
- **Fonts for the PDFs:** Bricolage Grotesque, Atkinson Hyperlegible Next and Instrument Serif, under the SIL Open Font License. The licence texts are next to the fonts in `tools/pdf/fonts/`.
- **Books behind the topics:** Power Up for Weeks 1 to 4, Oxford Discover 1 and Great Writing 1 for Weeks 5 to 12. The books are not included.
