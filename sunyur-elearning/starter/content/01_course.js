/* STARTER: a small sample course. Write the new student's own, then delete this line. */

/* What belongs to this student and no other. The app, the tests and the PDFs all read it from here. */
SY.course = {
  name: 'Layla',                      // in the app and on every PDF
  file: 'Layla',                      // the start of every file name: letters, digits and _ only
  save: 'layla',                      // the browser keeps the answers under this name. Never change it once the student has started
  weeks: 1, lessons: 3,               // the plan. tools/ready.js counts what is still missing
  langs: ['en', 'ar', 'zh'],          // the help languages, after English. Take one out and it is gone from every page and PDF
  now: 'A2', goal: 'B1',              // the level today and the level to reach. Each question's lvl is one of these two
  speak: 'rec',                       // Speak Studio starts with recording ('rec') or with cue cards and no microphone ('cue'). The student can switch at any time
  book: L('Logbook', 'دفتر الرحلة', '航海日志'),   // the student's own book: one page at the end of every week
  hero: ['diver2', '45% 40%'],        // the photo on the home page, and the part of it that must show
  testPhoto: 'journal',               // the photo next to the level test

  /* the weeks on the home page, in groups: [last week of the group, its title] */
  parts: [[1, L('Welcome aboard', 'أهلًا بك على متن القارب', '欢迎登船')]],

  /* the words that run across the home page */
  ticker: [['harbour', 'ميناء', '港口'], ['wave', 'موجة', '海浪'], ['anchor', 'مرساة', '船锚'], ['crew', 'طاقم', '船员'], ['reef', 'شعاب مرجانية', '珊瑚礁'], ['tide', 'المدّ والجزر', '潮汐'],
    ['turtle', 'سلحفاة', '海龟'], ['lighthouse', 'منارة', '灯塔'], ['captain', 'قبطان', '船长'], ['sunset', 'غروب', '日落'], ['notebook', 'دفتر', '笔记本'], ['dive', 'يغوص', '潜水']],

  /* the two or three sides of this course's world: a label on every cue card */
  tags: { boat: L('On board', 'على متن القارب', '船上'), news: L('Reporting', 'العمل الصحفي', '采访报道') },

  /* the themes of the quick questions, next to Warm-up and the weeks */
  cats: { sea: L('The sea', 'البحر', '大海'), think: L('Think', 'فكّر', '思考') },

  /* words that have their own photo in the translator and on the teacher's Word card: word -> photo */
  wordPhotos: { boat: 'sail', sail: 'sail', sailing: 'sail', diver: 'diver', dive: 'diver', 'at sea': 'wave2', camera: 'diver2', photographer: 'diver2', reef: 'reef', turtle: 'turtle', lighthouse: 'lighthouse',
    harbour: 'harbour', ships: 'harbour2', map: 'map', notebook: 'journal', logbook: 'journal', wave: 'wave', dolphin: 'dolphin3', sunset: 'sunset', deck: 'sunset' },

  /* PDFs: the teacher's books behind each week, the course map and the app guide */
  books: { 1: 'Your coursebook, Unit 1' },
  map: {
    line: 'Welcome aboard', who: 'the sea, diving and baking',
    can: ['Talk about people, their jobs and their routines', 'Say what there is in a place, and where it is', 'Understand a short radio call and a page from a diary', 'Write one clear page for the Logbook and read it aloud'],
    sources: 'All texts, dialogues and exercises are original. Photographs are from Unsplash.'
  },
  guide: {
    pages: 'a page about the crew', phrases: 'class, feelings, life on board, school and meeting people', world: 'the boat, the sea and the Logbook',
    detective: 'Message Detective', week: 'Three lessons of 45 to 60 minutes.'
  }
};
