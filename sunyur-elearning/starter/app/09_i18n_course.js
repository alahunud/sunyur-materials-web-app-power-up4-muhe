/* STARTER: the lines marked with a star belong to the sample course. Write them for the new student, in all three languages. */

/* The sentences of the interface that fit only one course.
   {book} {now} {goal} {weeks} {q} {min} are filled in below, from SY.course and from the course itself. The other texts of the interface fit every student. */
(function () {
  const SYC = window.SY, C = SYC.course, n = SYC.units.length, one = SYC.test;
  const T = {
    en: {
      'home.lead': 'English from the deck of a boat: real situations, sharp games and no boring drills. Start where you are.',        /* ★ */
      'home.st3': 'Look. Ask. Tell.',                                                                                                 /* ★ */
      'g.detect.t': 'Message Detective', 'g.detect.d': 'Find the language mistake hiding in a message from the boat.', 'd.next': 'Next message', /* ★ */
      'ft.note': 'Course texts and exercises were written for Sunyur e-Learning Center. Photographs: Unsplash.',                      /* ★ name the teacher's books here */
      'gl.lead': 'Every key word of the course, with a plain-English meaning, its translation and audio.', 'tile.phrase.d': 'Tap a phrase to show it big, with its translation.', 'tr.hint': 'Type a word in your language or in English.', 'pb.lead': 'Can\'t explain it? Tap a phrase. It opens big with its translation, so you can point to it or read it out.',
      'home.st1': '{now} → {goal}', 'home.st2': '{weeks}', 'home.weeks': 'Your course, week by week', 'home.weeks.sub': 'One unit a week. The last lesson of every week adds a page to your {book}.',
      'tile.test.d': 'A {min}-minute test that rates your level automatically.', 'as.s1': '{min} minutes', 'as.s2': '{q} questions', 'as.a2': '{now} questions', 'as.b1': '{goal} questions', 't.b1': '{goal} challenge',
      'tile.tb.t': '{book}', 'tile.tb.d': 'One page a week. Everything you write, collected in one place.', 'tb.eyebrow': 'Page by page', 'tb.name': '{name}\'s {book}', 'tb.copied': 'Your {book} is copied.',
      'tb.lead': 'The last lesson of every week is one page of your {book}. Write the page in the lesson and it appears here. At the end of the course you present the whole book.', 'rf.c1': 'I greeted the audience and introduced my {book}.',
      'dl.zipnote': 'One folder for each week, with all the homework sheets.', 'ar.h2': 'After that, the game locks until you complete all the lessons in Unit 1.',
      'band.b0.d': 'You understand a few familiar words and phrases. Start again from Unit 1 and take it slowly.', 'band.b1.d': 'You understand simple sentences about everyday life. Read the grammar spotlights again, one unit at a time.',
      'band.b2.d': 'You handle everyday {now} language well. The {goal} questions are your next step.', 'band.b3.d': 'You understand the main points of clear texts and you can explain what you think. Keep building accuracy.', 'band.b4.d': 'A strong {goal} performance. You are ready for more demanding material.',
      'rec.vocab': 'Vocabulary: open the glossary, then do the vocabulary sets of each unit again.', 'rec.grammar': 'Grammar: read the grammar spotlights in the toolkit, then do the grammar sets again.', 'rec.reading': 'Reading: read the texts of each unit again, then do the true or false sets.',
      'rec.listening': 'Listening: play the dialogues again with the transcript, then without it.', 'rec.writing': 'Writing: do the writing tasks again and compare them with the model answers.', 'rec.none': 'No weak areas this time. Try the {goal} questions and take a new test in a week.'
    },
    ar: {
      'home.lead': 'الإنجليزية من على متن قارب: مواقف حقيقية وألعاب ذكية وبلا تمارين مملّة. ابدأ من حيث أنت.',   /* ★ */
      'home.st3': 'انظر. اسأل. احكِ.',                                                                      /* ★ */
      'g.detect.t': 'محقّق الرسائل', 'g.detect.d': 'اعثر على الخطأ اللغوي المختبئ في رسالة من القارب.', 'd.next': 'الرسالة التالية',   /* ★ */
      'ft.note': 'كُتبت نصوص المقرّر وتمارينه لمركز سنيور للتعلّم الإلكتروني. الصور من Unsplash.',               /* ★ */
      'gl.lead': 'كل الكلمات الأساسية في المقرّر، مع معنى مبسّط بالإنجليزية وترجمتها ونطقها.', 'tile.phrase.d': 'اضغط على عبارة لعرضها بخط كبير مع ترجمتها.', 'tr.hint': 'اكتب كلمة بلغتك أو بالإنجليزية.', 'pb.lead': 'لا تستطيع الشرح؟ اضغط على عبارة فتظهر بخط كبير مع ترجمتها، فتشير إليها أو تقرؤها بصوت عالٍ.',
      'home.st1': '{now} ← {goal}', 'home.st2': '{weeks}', 'home.weeks': 'مقرّرك أسبوعًا بعد أسبوع', 'home.weeks.sub': 'وحدة واحدة كل أسبوع. الدرس الأخير من كل أسبوع يضيف صفحة إلى {book}.',
      'tile.test.d': 'اختبار مدته {min} دقيقة يحدّد مستواك تلقائيًّا.', 'as.s1': '{min} دقيقة', 'as.s2': 'عدد الأسئلة: {q}', 'as.a2': 'أسئلة {now}', 'as.b1': 'أسئلة {goal}', 't.b1': 'تحدّي {goal}',
      'tile.tb.t': '{book}', 'tile.tb.d': 'صفحة كل أسبوع. كل ما تكتبه مجموع في مكان واحد.', 'tb.eyebrow': 'صفحة بعد صفحة', 'tb.name': '{book} · {name}', 'tb.copied': 'تم نسخ {book}.',
      'tb.lead': 'الدرس الأخير من كل أسبوع هو صفحة من {book}. اكتب الصفحة في الدرس فتظهر هنا. وفي نهاية المقرّر تقدّم الصفحات كلها.', 'rf.c1': 'حيّيت الجمهور وقدّمت {book}.',
      'dl.zipnote': 'مجلد لكل أسبوع يضم جميع أوراق الواجب.', 'ar.h2': 'بعدها تُقفل اللعبة إلى أن تُكمل جميع دروس الوحدة الأولى.',
      'band.b0.d': 'تفهم بعض الكلمات والعبارات المألوفة. ابدأ من جديد من الوحدة الأولى وتقدّم بهدوء.', 'band.b1.d': 'تفهم جملًا بسيطة عن الحياة اليومية. راجع شروح القواعد وحدة بعد أخرى.',
      'band.b2.d': 'تتعامل جيدًا مع لغة {now} اليومية. أسئلة {goal} هي خطوتك التالية.', 'band.b3.d': 'تفهم النقاط الرئيسية في النصوص الواضحة وتستطيع شرح رأيك. واصل تحسين الدقّة.', 'band.b4.d': 'أداء قوي في مستوى {goal}. أنت مستعد لمواد أكثر تحدّيًا.',
      'rec.vocab': 'المفردات: افتح قائمة المفردات ثم أعد تمارين المفردات في كل وحدة.', 'rec.grammar': 'القواعد: اقرأ شروح القواعد في حقيبة القواعد ثم أعد تمارينها.', 'rec.reading': 'القراءة: اقرأ نصوص كل وحدة من جديد ثم أعد تمارين الصواب والخطأ.',
      'rec.listening': 'الاستماع: شغّل الحوارات مرة أخرى مع النص ثم من دونه.', 'rec.writing': 'الكتابة: أعد مهام الكتابة وقارنها بالإجابات النموذجية.', 'rec.none': 'لا نقاط ضعف هذه المرة. جرّب أسئلة {goal} وأجرِ اختبارًا جديدًا بعد أسبوع.'
    },
    zh: {
      'home.lead': '在甲板上学英语：真实场景、烧脑游戏，没有枯燥的死记硬背。从你现在的水平开始。',   /* ★ */
      'home.st3': '观察。提问。讲述。',                                                 /* ★ */
      'g.detect.t': '留言侦探', 'g.detect.d': '找出船上留言里藏着的语言错误。', 'd.next': '下一条留言',   /* ★ */
      'ft.note': '课程文本与练习为 Sunyur 在线学习中心编写。图片来自 Unsplash。',               /* ★ */
      'gl.lead': '课程中的所有关键词，配有简明英文释义、翻译和读音。', 'tile.phrase.d': '点一句话，即可放大显示并附上翻译。', 'tr.hint': '输入你的语言或英语单词。', 'pb.lead': '说不清楚？点一句话，它会连同翻译放大显示，你可以指给别人看，也可以读出来。',
      'home.st1': '{now} → {goal}', 'home.st2': '{weeks}', 'home.weeks': '你的课程，一周一周来', 'home.weeks.sub': '每周一个单元。每周最后一节课都会为你的{book}增添一页。',
      'tile.test.d': '{min} 分钟测试，自动评定你的水平。', 'as.s1': '{min} 分钟', 'as.s2': '{q} 道题', 'as.a2': '{now} 题目', 'as.b1': '{goal} 题目', 't.b1': '{goal} 挑战',
      'tile.tb.t': '{book}', 'tile.tb.d': '每周一页。你写的所有内容都收集在这里。', 'tb.eyebrow': '一页一页地写', 'tb.name': '{name} 的{book}', 'tb.copied': '{book}已复制。',
      'tb.lead': '每周最后一节课就是{book}的一页。在课上写好，它就会出现在这里。课程结束时，你将展示整本{book}。', 'rf.c1': '我向观众问好并介绍了我的{book}。',
      'dl.zipnote': '每周一个文件夹，包含全部作业单。', 'ar.h2': '之后游戏会锁定，直到你完成第一单元的所有课程。',
      'band.b0.d': '你能理解少量熟悉的词语。建议从第一单元重新开始，慢慢来。', 'band.b1.d': '你能理解关于日常生活的简单句子。请逐个单元复习语法要点。',
      'band.b2.d': '你已较好地掌握日常 {now} 语言。{goal} 题目是你的下一步。', 'band.b3.d': '你能理解清晰文本的要点，并能说明自己的看法。继续提高准确度。', 'band.b4.d': '{goal} 水平表现出色，可以挑战更高难度的材料。',
      'rec.vocab': '词汇：打开词汇表，再重做每个单元的词汇练习。', 'rec.grammar': '语法：阅读语法工具箱里的要点，再重做语法练习。', 'rec.reading': '阅读：重读每个单元的文章，再重做判断题。',
      'rec.listening': '听力：先对照原文再听一遍对话，然后脱稿听。', 'rec.writing': '写作：重做写作任务，并与参考答案对比。', 'rec.none': '这次没有薄弱项。试试 {goal} 题目，一周后再测一次。'
    }
  };
  const q = one.sections.reduce((s, x) => s + (x.pool ? Object.values(x.pick).reduce((a, b) => a + b, 0) : x.forms[0].items ? x.forms[0].items.length : x.forms[0].clips.reduce((a, c) => a + c.items.length, 0)), 0);
  const weeks = { en: n === 1 ? '1 week' : n + ' weeks', ar: n === 1 ? 'أسبوع واحد' : n === 2 ? 'أسبوعان' : n < 11 ? n + ' أسابيع' : n + ' أسبوعًا', zh: n + ' 周' }, hw = { en: 'Homework: ', ar: 'الواجب: ', zh: '作业：' }, wk = { en: 'Week ', ar: 'الأسبوع ', zh: '第 ' }, end = { en: '', ar: '', zh: ' 周' };
  for (const l of ['en', 'ar', 'zh']) {
    const all = I18N[l], fill = { book: C.book[l], now: C.now, goal: C.goal, weeks: weeks[l], q, min: one.minutes };
    for (const k in T[l]) all[k] = T[l][k].replace(/\{(\w+)\}/g, (whole, name) => (name in fill ? fill[name] : whole));
    for (const k in C.tags) all['cu.tag.' + k] = C.tags[k][l];
    for (const k in C.cats) all['sp.cat.' + k] = C.cats[k][l];
    SYC.units.forEach((u, i) => { const name = wk[l] + (i + 1) + end[l] + ' · ' + u.title[l]; all['sp.cat.w' + (i + 1)] = name; all['dl.g.hw' + (i + 1)] = hw[l] + name; });
  }
})();
