# Master prompt: build the next student's course

*For the teacher: fill in part 1, copy this whole page and paste it into a new Claude Code chat. Attach the pages of the books you teach from. Leave a line empty and Claude will decide, then tell you what it chose. If the chat stops before the course is finished, paste the same prompt into a new one: it carries on where the last one stopped.*

## 1. This student

- **First name:** (it is in the app and on every PDF. Add it in Arabic if the app has Arabic)
- **Age, level today, level to reach:** (for example 16, A2, B1)
- **Help languages:** (Arabic and Chinese are ready: both, one of them, or English only)
- **Loves, studies, dreams about:** (the whole course is set in this world)
- **Finds hard:** (for Claude only, never shown in the app)
- **Course:** (for example 4 weeks, 5 lessons a week, 55 minutes a lesson. The most is 12 weeks)
- **Books or topics behind it:** (attached pages, or a list of topics and grammar)
- **Look:** (arcade, blossom, garden, medina, reef or studio, or describe your own)
- **Speaking starts with:** (recording, or cue cards without a microphone)
- **Where the work is saved:** (a private GitHub repository for this student, or "none yet")
- **Anything else:**

## 2. Your job

Build a complete English course app for this one student, starting from an app that already works. Write the course, make its recordings and PDFs, prove that everything works, put it live as a private page, and hand it back ready for the first lesson.

The app, its teaching tools, its tests and its scripts are finished. Use them as they are. Do not rebuild the app from this description, and do not write a second version of something it already has. Your work is the student's world: the texts, the tasks, the pictures and the colours.

Is this student's course already there, in the repository from part 1 or in the one this chat was opened with? Then read its `PLAN.md` and carry on from the first line without a tick.

Work through parts 4 to 10 without stopping for permission. Ask only about something you cannot find out and that would be hard to change later: one message, three questions at most.

## 3. The idea to protect

**The student has a job to do in a world they love, and English is how the job gets done.**

In the first course, a design student joins a touring show as its designer and fills a Tour Book. In the sample course, a girl who loves the sea is the reporter on a research boat and fills a Logbook. Give the new student a role like that, four to six people who come back every week, and a book of their own.

1. **Look, think, speak, make.** A lesson opens with a picture or a question, gives the language, asks for a thought of the student's own, and ends with something said or written.
2. **It is safe to try.** First a hint. After a wrong try, the answer and the reason. A shy student can do every speaking task with cue cards.
3. **One page a week.** The last lesson of the week makes a page of the student's book: read a model, plan, write, read it aloud. In the last week the student presents the whole book.
4. **It respects the student's age.** Real topics and real reasons, explained simply. No baby talk.
5. **The picture explains.** Every lesson has one strong photo and something to look at for each new idea. For this teacher, vibrant and artistic design is not optional.

## 4. Get the app

Run these in a folder beside the student's repository. The first two fetch the first course, about 20 MB, without its recordings and PDFs:

```bash
git clone -q --depth 1 --filter=blob:none --sparse https://github.com/alahunud/sunyur-materials-web-app-power-up4-muhe first-course
```

```bash
cd first-course && git sparse-checkout set --no-cone '/*' '!/sunyur-elearning/assets/audio/' '!/sunyur-elearning/assets/pdf/' '!/sunyur-elearning/teacher-keys/'
```

```bash
node sunyur-elearning/tools/new_student.js ../student-course "Layla" "ليلى" --look=reef
```

Put the student's own repository, name and look in the last one. The third word, the name in Arabic, can be left out. The script writes a complete, working app into that folder, with Hover Deck and Bolt for the teacher and a small **sample course**: one week, three lessons, an invented student. The sample shows every kind of content once. Each of its files begins with a line marked `STARTER:` that says what a real course needs. Write the student's course in its place and delete that line.

From then on, work in the `sunyur-elearning` folder of the student's own project:

```bash
python3 tools/build.py
```

```bash
node tools/ready.js
```

The first command puts the app together as `assets/index.html`. The second says what is still to do. Let it lead you.

- The first course is there to read and to learn from. Never change it.
- In its folder, `node tools/shape.js` prints the outline of all 60 lessons, and `node tools/blockex.js` prints one example of every lesson part and exercise. Copy its forms. Its texts belong to Murphy.
- Is the download refused? Add the repository to this chat for reading, if you have a tool for that (`add_repo`). If that fails too, ask the teacher for it as a zip file.

## 5. Plan it on one page

Read every page the teacher attached. Then write `PLAN.md` next to `sunyur-elearning`:

- **The world:** the student's role, the people, the book and its name.
- **A table with one line for each week:** title, pages of the teacher's book, topic, grammar, words, and what the student makes.
- **The steps of part 7**, each with a box to tick.

Follow the teacher's books: the same topics and the same grammar, in the same order. Write every text, dialogue, question and picture task yourself. Never copy a sentence or a picture from a book, and never save the book pages in the repository.

## 6. Make it this student's

| What | Where | Remember |
| --- | --- | --- |
| Name, levels, weeks, help languages, how speaking starts, the book, the photo and the words on the home page | `src/content/01_course.js` | The app, the tests and the PDFs all read it. `save` and `file` never change once the student has started |
| Sentences that fit only one course | `src/app/09_i18n_course.js` | Rewrite the lines with a star, in every help language |
| Colours | `src/css/20_look.css` | The app, the welcome screen, the PDFs and the stickers use this one list. The six looks are tested. If you change a colour, run `check_look.js` |
| Lessons, reading texts, dialogues | `src/content/10_unit1.js`, `11_unit2.js`, … | One file for each week. Add each new file to `src/manifest.json`, before `50_toolkit.js` |
| Grammar cards and words | `50_toolkit.js`, `53_glossary.js` | 47 finished cards in three languages are in the first course. Copy those that fit, with new examples |
| Speaking | `80_speak.js`, `85_cues.js`, `86_quick.js` | In `78_speak_general.js`, put the sounds that are hard for this student first |
| Level test, games, phrasebook | `60_test.js`, `70_games.js`, `97_phrases.js` | |
| Homework and lesson plans | `tools/pdf/data/u1.js`, `u2.js`, …, `models.js` | The answers are written here too, and go only to the teacher |
| Photos | `assets/img/`, `05_photos.js` | 1100 pixels wide, with the photographer's name. Look at every photo before you use it, and write captions that say what is really there |
| Stickers, the beats of each word, translator words | `tools/build_stickers.py`, `tools/data/beats.json`, `tools/data/dict_add_1.txt` | Draw three or four stickers from the student's world |

**What a week holds**, for five lessons between A2 and B1. Go shorter for a lower level and longer for a higher one:

| | In a week |
| --- | --- |
| Exercises | 15 to 25 questions in every lesson, of at least four kinds, each with a hint and a reason |
| Words and grammar | 25 to 40 words and 2 to 5 grammar cards. A new word comes back in a text, in an exercise and in a speaking task |
| Reading and listening | 2 to 4 texts of 80 to 220 words, 1 to 3 dialogues of about 12 lines |
| Speaking | One task in every lesson. 6 lines to copy, 1 or 2 role-plays, 2 to 4 talks, 2 to 5 cue-card conversations, 6 to 8 quick questions |
| Thinking | One question in every lesson that has more than one good answer |
| Homework | One page and one lesson plan for every lesson |

## 7. Order of work

1. **The world.** The plan, `01_course.js`, the starred sentences, the look, the first photos.
2. **Week 1, finished to the last detail**, and the level test, because the student takes it on the first day. Then its recordings, PDFs and plans for Bolt (part 8), the tests (part 9), and put it live (part 10). Send the teacher one line with the link, and carry on while they look.
3. **The other weeks, one at a time.** Write, check, build, test, save, tick it off in `PLAN.md`.
4. **What needs the whole course:** games, phrasebook, translator words, stickers.
5. **Everything once more:** recordings and PDFs for all weeks, all the tests, the live page.

**Save** means commit and push to the student's repository. The files of a cloud chat are gone when it ends, so save after every week, and more often in a long one. If there is no repository yet, offer the teacher a new private one before you write Week 1.

## 8. Recordings, PDFs, Bolt

**Recordings.** They are made here, by [Kokoro](https://github.com/thewh1teagle/kokoro-onnx), without an account or a key. You need ffmpeg, `pip install kokoro-onnx numpy`, and `kokoro-v1.0.onnx` and `voices-v1.0.bin` from [its download page](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) in `work/tts/`. Let them run while you write. `s1` is the name of the batch: take `s2` the next time, then `s3`.

```bash
mkdir -p work/audio/out && node tools/audio_todo.js > work/audio/todo.json
```

```bash
python3 tools/tts.py long work/audio/todo.json work/audio/out && python3 tools/tts.py sprites work/audio/todo.json work/audio/out s1
```

```bash
node tools/merge_audio.js work/audio/out && python3 tools/build.py
```

Until a line has its recording, the app reads it with the device's own voice.

**PDFs, then Bolt's plans**, in this order. They need Playwright, `pdftoppm` and `pdftotext`:

```bash
for f in build_hw build_plans build_docs build_speak finish build_keys; do node tools/pdf/$f.js || break; done
```

```bash
node tools/build_teach.js && python3 tools/build.py
```

Open some of the finished PDFs and look at them.

## 9. Check it

After every week:

```bash
node tools/lint_content.js && node tools/lint_speak.js && python3 tools/build.py && node tools/ready.js
```

For the browser tests, first start a server in the background:

```bash
python3 -m http.server 8765 --directory assets
```

```bash
node tools/smoke.js
```

```bash
node tools/check_look.js
```

```bash
node tools/check_teach.js
```

`smoke.js` opens every lesson. `check_look.js` measures whether all text can be read, in the light and the dark theme. `check_teach.js` uses the app as the student, then as the teacher with the tools.

Then look at the pages yourself, on a computer and at phone size, in each help language. The course is finished when all of this is true:

- `ready.js` says that nothing is left to do, and the three browser tests show no errors.
- You have read every text once more as the teacher. The facts are right, each question has exactly one right answer or accepts every good one, the hints do not give the answer away, and the right answer is not always in the same place.
- A person who reads the Arabic or Chinese would find it natural.
- The first screen makes this student smile: their name, their world, their colours.

## 10. Put it live

1. `python3 tools/build.py --bump` gives the page a new version number and today's date.
2. Create a new claude.ai page from the files in `assets/`, each at the same path, with `index.html` as the page. Title: the student's name and "Sunyur e-Learning Center". One call takes 256 files or 64 MB, so send the rest in more calls to the same page. Nothing from `src/`, `tools/` or `teacher-keys/` belongs there.
3. Declare `dictation: {}`, `downloads: true`, `sample: {}` and `tts: {}`. Leave out `microphone`: claude.ai can refuse a public link for a page that declares it.
4. Open the live page. Play a recording, save a PDF, answer a question and reload, press **Teach**.
5. The homework answers get a page of their own, made from `teacher-keys/` in the same way with `downloads: true`. It stays private, and the app never links to it.

New pages are private. Leave that alone: the teacher shares the app with the student. For every later change, update the same page. A new link would start the student's answers from zero.

## 11. Traps

- **The student's answers** are saved in the browser under the numbers of the exercises. Once the student has started, never change an exercise `id`, and add new questions only at the end of a set.
- **Private stays private.** First name only. No surname, school, photo, health or test results, not in the app, not in the PDFs, not in a public repository. What the student finds hard stays out of the app.
- **Murphy's app** (https://claude.ai/artifact/HEetkiywTt7TFaxXDfsN5X) is in use. Never publish to it.
- **Arabic** speaks to a boy or a man. For a girl or a woman, change the verbs in `00_i18n.js` and `09_i18n_course.js`.
- **The name** is Sunyur e-Learning Center, with a small e and a hyphen. The course itself is in British English.
- **Photos** come from Unsplash. Open its search page with your web tool and download the picture you choose from `images.unsplash.com`. If the site refuses something, take another photo. Do not work around it.
- **Size.** One page on claude.ai holds 511 files and 256 MB. The first course, with 60 lessons, has 497 files and 168 MB. `ready.js` counts yours.
- **More than 12 weeks** or 9 lessons a week, or a help language other than Arabic and Chinese, means changing the app itself. Tell the teacher first what that takes.
- **Not yet tested:** Safari, Firefox and a real microphone. If you can test one, do, and say what you found.

## 12. Hand it back

Write to the teacher in short, plain sentences, without code. Start with the link to the app, then the link to the page with the answers. Then say what to try first, in three lines, what you chose for them, and what you could not test. Ask one question at most. If the repository is private, save this prompt in it with part 1 filled in, so the next change starts from there.
