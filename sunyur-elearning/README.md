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
| `tools/` | Scripts that build, check and test the app, and make recordings and PDFs |
| `teacher-keys/` | For the teacher: the answers to all 60 homework sheets, `pdf/keys.pdf` for Weeks 1 to 4 and `pdf/keys_5-12.pdf` for Weeks 5 to 12, with the private page that offers them. Murphy's app has no link to them |
| `PLAN.md` | The plan for Weeks 5 to 12 |
| `Murphy_Feelings_in_Colour_Homework.pdf` | Extra homework: 40 words for feelings, each with three colours to choose from |
| `work/` | Scratch files. Never saved to the repository |

## Change something

1. Edit the text in `src/content/`.
2. Check it: `node tools/lint_content.js 5` for a week's lessons (here Week 5), `node tools/lint_speak.js` for Speak Studio.
3. Build it: `python3 tools/build.py`.
4. Test it with the server from above still running: `node tools/smoke.js`. It opens all 60 lessons in a real browser. It needs [Playwright](https://playwright.dev).

## Put a change live

1. `python3 tools/build.py --bump` gives the page a new version number and today's date.
2. Ask Claude to update the live app with `dist/index.html` and any new files from `assets/`. A tool that wants a complete web page takes `dist/index.wrapped.html` instead.

Files that are not sent stay as they are. One version can hold 511 files and 256 MB. The app has 452 files (165 MB), so put new recordings into fewer, longer files before adding many more weeks.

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
