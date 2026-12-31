# {name}'s course

An English course app made for one student. It grew out of the Sunyur e-Learning Center: lessons, a speaking studio, games, a translator, a level test, PDFs, and a **Teach** button with Hover Deck and Bolt for the teacher.

| Folder | What it holds |
|---|---|
| `sunyur-elearning/src/content` | The course: every lesson, text, word, game and speaking task |
| `sunyur-elearning/src/css/20_look.css` | The colours of the app, the welcome screen and the PDFs |
| `sunyur-elearning/src/app` | How the app works, and its texts in English, Arabic and Chinese |
| `sunyur-elearning/assets` | Photos, recordings, PDFs, the dictionary and the game |
| `sunyur-elearning/teacher-keys` | The private page with the homework answers. Never part of the app |
| `sunyur-elearning/tools` | The scripts that build, record, print and test |
| `hoverdeck-kit/hoverdeck` | The teaching tools. Used as they are |

Work in `sunyur-elearning/`:

```bash
python3 tools/build.py
```
puts the app together: `assets/index.html` opens it with its photos and PDFs, `dist/index.html` is the page for claude.ai.

```bash
node tools/ready.js
```
says what is still to do.

```bash
node tools/lint_content.js && node tools/lint_speak.js && node tools/smoke.js
```
checks every exercise and every page.

`{file}` is in the name of every file the student downloads. The browser keeps the student's answers under the name in `SY.course.save`: never change it once the student has started.
