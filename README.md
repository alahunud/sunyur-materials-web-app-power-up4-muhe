# sunyur-materials-web-app-power-up4-muhe

![The Sunyur e-Learning course on a laptop and a phone, and Hover Deck open over an ebook](docs/cover.jpg)

Two projects for teaching English. Each one works on its own, and Murphy's course has the teaching tools built in.

| Project | What it is | Start here |
| --- | --- | --- |
| [**Sunyur e-Learning**](sunyur-elearning/) | Murphy's 12-week English course, from A2 to B1 | [Open the live app](https://claude.ai/artifact/HEetkiywTt7TFaxXDfsN5X) |
| [**Hover Deck + Bolt**](hoverdeck-kit/) | Teaching tools that sit on top of any ebook | [Add it to an ebook in one minute](hoverdeck-kit/README.md#start-in-one-minute) |

Murphy's course is also the starting point for the next student's: [one prompt builds a new one](#a-course-for-the-next-student).

## Sunyur e-Learning

Murphy studies graphic design, so the course treats English like a design studio: look, think, speak, make.

| A week | A lesson |
| --- | --- |
| ![Week 9, The Four Seasons: aims on the left, lessons on the right](docs/course-week.jpg) | ![Lesson 7.1, Where do animals live: photo cards with a sound button](docs/course-lesson.jpg) |

- **60 lessons** in 12 weeks. From Week 5, every week ends with a page for Murphy's Tour Book, a small portfolio.
- **Speak Studio** with 36 cue-card conversations, 104 quick questions, role-plays and talks.
- **Six games**, a 15-minute assessment that suggests a level, a phrasebook and a translator.
- **Help in Arabic and Chinese** at the touch of a button.
- **Recordings** of every dialogue and reading text. Reading texts have two voices to choose from.
- **85 PDFs** to print: homework, lesson plans, speaking packs and the app guide.

### The Teach button

![Lesson 7.3 with the tools: coloured tabs on the left, a highlighted word, the Word card, a sticker, and Bolt counting down the reading time](docs/course-teach.jpg)

Press **Teach** in the top bar, the button with the yellow bolt, and Hover Deck and Bolt open over the course. Until then nothing of them is loaded.

- **A plan for each of the 60 lessons.** Press Start: the clock runs, the page moves to the right part, and Bolt changes its tools from step to step.
- **The Word card** shows the words of the lesson one by one: hear it, hear it slowly, clap the beats, see the meaning, tick it off.
- **Eight stickers** drawn for this course.

[Open it on your computer, change it, test it](sunyur-elearning/README.md)

### A course for the next student

![The welcome screen in six colour worlds: Reef, Garden, Arcade, Medina, Blossom and Studio, each with another name](docs/six-worlds.jpg)

The same app, with another name, another world and other colours. The student has a job to do in a world they love, and English is how the job gets done.

1. Fill in part 1 of the [master prompt](sunyur-elearning/MASTER_PROMPT.md): the student's first name, level, interests and books.
2. Paste the whole prompt into a new [Claude Code](https://claude.ai/code) chat and attach the pages of the books.
3. Claude writes the course, records it, makes the PDFs, tests everything and hands back a private link. If the chat stops, the same prompt carries on in a new one.

Under the hood, `new_student.js` copies the app without Murphy's texts and puts a small sample course in their place: one week with an invented student, Layla, on a research boat.

## Hover Deck + Bolt

![Hover Deck's coloured tabs on the left edge of an ebook, and Bolt's fan of tools in the corner](docs/hover-deck.jpg)

- **Hover Deck** is a fan of 14 coloured tabs on the edge of the page. They hold every tool: pointers, pens, paint, shapes, stickers, GIFs, photo and PDF editing, class tools and more.
- **Bolt** is the yellow hexagon in the corner. It offers the few tools the teacher needs this minute.
- **The next ebook:** fill in part 1 of the [master prompt](hoverdeck-kit/MASTER_PROMPT.md) and paste it into a new chat.

[Everything it can do](hoverdeck-kit/README.md)

## Left out on purpose

- **Anything a script can make again:** built pages, the kit's zip file, scratch files, and the 340 MB speech model behind the recordings.
- **Passwords and access keys.** Neither project uses any, and [.gitignore](.gitignore) keeps such files out.
