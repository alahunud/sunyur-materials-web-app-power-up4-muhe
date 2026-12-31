/* STARTER: a sample week with three short lessons. A real week has 15 to 25 questions in every lesson, and its last lesson makes a page of the student's own book. */

/* UNIT 1: WELCOME ABOARD (Week 1)
   Book link: write here which unit and pages of the teacher's book this week follows. The texts are original. */

SY.passages.u1_day = {
  title: 'A day on the Blue Lantern',
  paras: [
    'The Blue Lantern is a small research boat. Four people live and work on it, and everybody has a job.',
    'Captain Bea wakes up before the sun. She checks the weather, and then she drinks her first coffee on the deck. "A quiet sea is a good sea," she says.',
    'Pablo is the cook. He bakes bread every morning, so the whole boat smells wonderful. He never burns the bread, but he often burns his fingers.',
    'Dr Park studies sea turtles. She dives at nine o\'clock and comes back at half past ten with photos and notes. In the afternoon, she works in her cabin.',
    'And you? You are the reporter. You ask questions, you take photos, and at the end of every week you write one page in the Logbook. People on land read it because they want to know what happens at sea.'
  ]
};
SY.passages.u1_model = {
  title: 'Model page: meet the cook',
  paras: [
    'Pablo is the cook on the Blue Lantern. He is from Peru, and he is very funny. He gets up at five o\'clock every morning because he bakes the bread. There are three things in his kitchen that he loves: a big blue bowl, an old radio and a photo of his family. In the evening he sings on the deck. I think the boat is a happy place because of him.'
  ]
};
SY.dialogues.u1_radio = {
  title: 'What can you see?',
  cast: { B: ['Captain Bea', 'f'], P: ['Pablo', 'm2'], D: ['Dr Park', 'f2'] },
  lines: [
    ['B', 'Good morning! Pablo, can you see the harbour?'],
    ['P', 'Yes, I can. There is a red and white lighthouse next to it.'],
    ['B', 'Are there any boats near the lighthouse?'],
    ['P', 'There are two small boats, and there is a big ship behind them.'],
    ['D', 'Captain, please stop the engine! There is something under our boat.'],
    ['B', 'What is it, Dr Park?'],
    ['D', 'It\'s a turtle. No, wait. There are three turtles! They are swimming in a line.'],
    ['P', 'Is there a baby turtle?'],
    ['D', 'No, there isn\'t. But there are a lot of yellow fish around them.'],
    ['B', 'Beautiful. And our reporter? Are you writing this down?']
  ]
};

SY.units.push({
  id: 'u1', n: 1, img: 'sail', pos: 'center 60%', tone: 'leaf',
  title: L('Welcome Aboard', 'أهلًا بك على متن القارب', '欢迎登船'),
  tagline: L('Join the crew of the Blue Lantern and write the first page of your Logbook.', 'انضمّ إلى طاقم «الفانوس الأزرق» واكتب الصفحة الأولى من دفتر رحلتك.', '加入“蓝灯号”的船员，写下航海日志的第一页。'),
  tour: L('Meet the crew', 'تعرّف على الطاقم', '认识船员'),
  goals: [
    L('Name the people and places on a boat', 'أن تسمّي الأشخاص والأماكن على متن القارب', '说出船上的人和地方'),
    L('Say what people do every day', 'أن تقول ماذا يفعل الناس كل يوم', '说明人们每天做什么'),
    L('Say what you can see with there is and there are', 'أن تصف ما تراه باستخدام there is و there are', '用 there is 和 there are 描述你看到的东西'),
    L('Logbook page 1: meet the crew', 'الصفحة 1 من دفتر الرحلة: تعرّف على الطاقم', '航海日志第 1 页：认识船员')
  ],
  lessons: [
    /* ───────────── 1.1 ───────────── */
    {
      id: 'u1l1', img: 'sunset', mins: 50,
      title: L('A day on the boat', 'يوم على متن القارب', '船上的一天'),
      focus: L('Life on board; the simple present for routines; reading', 'الحياة على متن القارب؛ المضارع البسيط للروتين؛ القراءة', '船上生活；用一般现在时谈日常作息；阅读'),
      stages: [
        { k: 'warm', blocks: [
          { b: 'gallery', items: [['sail', 'a boat', 'center 60%'], ['sunset', 'the deck at sunset', 'center'], ['diver', 'a diver and a lot of fish', 'center'], ['journal', 'a notebook and a camera', 'center']] },
          { b: 'discuss', id: 'u1l1d', qs: ['Would you like to live on a boat for a month? Why, or why not?', 'What jobs do people have on a boat?', 'What would you miss from home?'] }
        ] },
        { k: 'vocab', blocks: [
          { b: 'vocab', items: ['crew', 'captain', 'deck', 'cabin', 'dive', 'bake', 'reporter', 'at sea'] },
          { b: 'ex', id: 'u1l1a', title: 't.vocab', inst: 'i.match', items: [
            MT([['captain', 'the person who is in charge of a boat'], ['crew', 'all the people who work on a boat'], ['deck', 'the floor of a boat, outside'], ['cabin', 'a small room on a boat'], ['reporter', 'a person who finds and writes the news']], 'Start with the two people you are sure about.', 'Three words are people (captain, crew, reporter) and two are places (deck, cabin).')
          ] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u1_day' },
          { b: 'ex', id: 'u1l1b', title: 't.comp', inst: 'i.tf', items: [
            TF('Captain Bea gets up very early.', 'T', 'Look for "before the sun".', 'She wakes up before the sun.'),
            TF('Pablo often burns the bread.', 'F', 'He burns something, but not the bread.', 'He never burns the bread. He often burns his fingers.'),
            TF('Dr Park dives in the afternoon.', 'F', 'Find the time in paragraph 4.', 'She dives at nine o\'clock in the morning.')
          ] },
          { b: 'ex', id: 'u1l1c', title: 't.comp', inst: 'i.choose', items: [
            M('Why does the boat smell wonderful?', ['Because Pablo bakes bread.', 'Because the sea is quiet.', 'Because Bea makes coffee.', 'Because the cabins are clean.'], 0, 'Look for the word "so" in paragraph 3.', '"He bakes bread every morning, so the whole boat smells wonderful."'),
            M('Why do people on land read the Logbook?', ['To learn how to dive', 'To find out what happens at sea', 'To buy a boat', 'To learn how to bake'], 1, 'Read the last sentence again.', 'They want to know what happens at sea.', { lvl: 'B1' })
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'routines' },
          { b: 'ex', id: 'u1l1e', title: 't.grammar', inst: 'i.gap', items: [
            G('Bea ___ the weather every morning. (check)', ['checks'], 'She + verb + s.', 'checks'),
            G('Pablo and Bea ___ coffee on the deck. (drink)', ['drink'], 'Two people: no s.', 'drink'),
            G('Dr Park ___ sea turtles. (study)', ['studies'], 'y changes to ies.', 'studies'),
            G('Pablo ___ burn the bread. (negative)', ["doesn't", 'does not'], 'He + does not.', "doesn't")
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u1l1f', title: 't.words', inst: 'i.order', items: [
            O('What time do you wake up?', 'Start with the question words.', 'Question words + do + you + verb.'),
            O('She works in her cabin in the afternoon.', 'Who, what, where, when.', 'She works in her cabin in the afternoon.')
          ] },
          { b: 'ex', id: 'u1l1w', title: 't.write', inst: 'i.write', items: [
            W('It is your first day as the reporter. Write three or four sentences about your own day: when you wake up, what you do in the morning and what you do in the evening.', {
              min: 20, must: [['\\b(wake|get) up\\b', 'when you wake up'], ['\\bmorning\\b', 'your morning'], ['\\bevening\\b', 'your evening'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['[.!]\\s*$', 'Ends with a full stop', 'cs']],
              model: 'I wake up at half past six. In the morning I have breakfast and I walk to school. In the evening I bake a cake with my brother, and then I read in bed.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 1.2 ───────────── */
    {
      id: 'u1l2', img: 'lighthouse', mins: 50,
      title: L('What can you see?', 'ماذا ترى؟', '你能看见什么？'),
      focus: L('There is and there are; next to, behind, under; listening; the sounds P and B', 'there is و there are؛ next to و behind و under؛ الاستماع؛ صوتا P و B', 'there is 和 there are；next to、behind、under；听力；P 和 B 的发音'),
      stages: [
        { k: 'warm', blocks: [
          IMG('harbour2', 'Boats near the harbour in the evening.', 'center 60%'),
          { b: 'discuss', id: 'u1l2d', qs: ['How many boats can you see? What colour are they?', 'Where do you think the boats are going?', 'What sounds can you hear in a harbour?'] }
        ] },
        { k: 'listen', blocks: [
          { b: 'audio', id: 'd:u1_radio' },
          { b: 'ex', id: 'u1l2a', title: 't.listen', inst: 'i.listen', items: [
            M('What is next to the harbour?', ['a lighthouse', 'a big ship', 'a beach', 'a school'], 0, 'It is red and white.', 'There is a red and white lighthouse next to it.'),
            G('There are ___ turtles under the boat.', ['three', '3'], 'Dr Park changes her answer.', 'three'),
            TF('There is a baby turtle in the group.', 'F', 'Listen to Pablo\'s question.', 'No, there isn\'t.'),
            M('Why does the captain have to stop the engine?', ['Because Pablo is hungry.', 'Because there are turtles under the boat.', 'Because the harbour is full.', 'Because it is dark.'], 1, 'Who says "please stop"? What does she see?', 'An engine can hurt the turtles.', { lvl: 'B1' })
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'thereis' },
          { b: 'ex', id: 'u1l2b', title: 't.grammar', inst: 'i.gap', items: [
            G('There ___ a lighthouse near the beach.', ['is'], 'One lighthouse.', 'is'),
            G('There ___ two small boats behind the ship.', ['are'], 'Two boats.', 'are'),
            G('___ there any fish in the water?', ['are'], 'A question about more than one.', 'Are')
          ] },
          { b: 'ex', id: 'u1l2c', title: 't.vocab', inst: 'i.sort', items: [
            ST(['there is', 'there are'], [['a map', 0], ['six people', 1], ['an old radio', 0], ['a lot of fish', 1], ['some notebooks', 1], ['a big wave', 0]], 'Ask: one, or more than one?', 'There is + one thing. There are + more than one.')
          ] }
        ] },
        { k: 'sounds', blocks: [
          { b: 'text', md: 'Hold a small piece of paper in front of your mouth. Say **P**: the paper moves. Say **B**: it does not move. Now listen: which word do you hear?' },
          { b: 'ex', id: 'u1l2e', title: 't.sounds', inst: 'i.hear', items: [
            M('Which word do you hear?', ['park', 'bark'], 0, 'Is there a puff of air at the start?', 'park, with a P', { say: 'We can walk in the park.' }),
            M('Which word do you hear?', ['pack', 'back'], 1, 'Your voice starts at once in a B.', 'back, with a B', { say: 'The turtle has a hard back.' }),
            M('Which word do you hear?', ['cap', 'cab'], 0, 'Listen to the end of the word.', 'cap, with a P at the end', { say: 'The captain has a blue cap.' })
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u1l2s', prompt: 'Choose a photo from this week. Do not show it. Describe it with There is and There are. Your partner finds the photo.' }
        ] }
      ]
    },
    /* ───────────── 1.3 ───────────── */
    {
      id: 'u1l3', img: 'journal', mins: 60,
      title: L('Logbook page 1: Meet the crew', 'الصفحة 1 من دفتر الرحلة: تعرّف على الطاقم', '航海日志第 1 页：认识船员'),
      focus: L('Project: write about a person; review and checkpoint', 'مشروع: الكتابة عن شخص؛ مراجعة واختبار قصير', '项目：写一个人物；复习与小测'),
      stages: [
        { k: 'mission', blocks: [
          IMG('journal', 'A reporter needs a map, a notebook and a camera.', 'center 60%'),
          { b: 'text', md: '**Logbook page 1: meet the crew.** People on land want to know who is on the boat. Write about one person: somebody from the crew, or somebody from your own life. Say who it is, what the person does every day, and why you like this person. Read the model first.' },
          { b: 'read', id: 'u1_model' },
          { b: 'table', id: 'u1plan', title: 'Plan your page', head: ['Question', 'Think about …'], rows: [['Who is it?', 'a name and a job'], ['What does the person do every day?', 'bakes, checks, studies, plays …'], ['What is there in the person\'s room or kitchen?', 'There is … There are …'], ['Why do you like this person?', 'because …']] },
          { b: 'ex', id: 'u1l3w', title: 't.write', inst: 'i.write', items: [
            W('Write your Logbook page (5 or 6 sentences) about one person.', {
              min: 40, tb: 1,
              must: [['\\b(is|works|lives)\\b', 'who the person is'], ['\\b(every|always|often|usually|never|morning|evening)\\b', 'what the person does every day'], ['\\bthere (is|are)\\b', 'there is or there are'], ['\\bbecause\\b', 'a reason with because'], ['(\\.[^.]*){5}', 'At least five sentences'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['[.!]\\s*$', 'Ends with a full stop', 'cs']],
              model: 'My grandmother is the captain of our kitchen. She gets up early every day and she bakes bread with olives. There is a small radio next to the window, and there are plants on the table. She always sings when she works. I like her because she tells funny stories. When she laughs, everybody laughs.'
            })
          ] },
          { b: 'speak', id: 'u1l3s', prompt: 'Read your page to your partner, slowly and clearly. Then answer two questions about the person.' }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u1l3a', title: 't.review', inst: 'i.mixed', items: [
            M('The people who work on a boat are the ___.', ['crew', 'deck', 'cabin', 'harbour'], 0, 'A word from lesson 1.', 'crew'),
            G('Dr Park ___ photos of the turtles. (take)', ['takes'], 'She + verb + s.', 'takes'),
            M('___ two maps on the table.', ['There is', 'There are', 'They is', 'It are'], 1, 'Two maps.', 'There are'),
            O('There is a lighthouse next to the harbour.', 'Start with There.', 'There is + one thing + place.'),
            G('Pablo ___ dive. He is afraid of deep water. (negative)', ["doesn't", 'does not'], 'He + does not.', "doesn't"),
            M('Which sentence is correct?', ['She wake up early.', 'She wakes up early.', 'She waking up early.', 'She is wake up early.'], 1, 'She + verb + s.', 'She wakes up early.'),
            M('Which is the best reason to write a Logbook?', ['Paper is cheap.', 'Other people can learn from your trip.', 'The boat is blue.', 'Pens are small.'], 1, 'Think about the readers on land.', 'It shares what you see and learn.', { lvl: 'B1' })
          ] },
          { b: 'ex', id: 'u1l3b', title: 't.listen', inst: 'i.dict', items: [
            D('There are three turtles under the boat.', 'Seven words.'),
            D('Pablo bakes bread every morning.', 'Five words.')
          ] }
        ] },
        { k: 'check', blocks: [
          IMG('diver', 'Look at the picture and answer.', 'center', { ratio: '4/3' }),
          { b: 'text', md: '**Exam-style task.** Look at the picture. Complete the sentence, answer the questions, then write two sentences of your own.' },
          { b: 'ex', id: 'u1l3c', title: 't.exam', inst: 'i.short', items: [
            S('Complete: There are a lot of ___ in the picture.', [['fish']], 'yellow fish', 'What can you see?', 'fish / yellow fish', { open: true }),
            S('Where is the diver?', [['water', 'sea', 'under', 'fish', 'reef', 'next']], 'The diver is under the water, next to the fish.', 'Use under or next to.', 'under the water / next to the fish', { open: true }),
            S('What is the diver doing?', [['swim', 'div', 'look', 'watch']], 'The diver is swimming and looking at the camera.', 'Use is + verb-ing.', 'is swimming / is looking …', { open: true })
          ] },
          { b: 'ex', id: 'u1l3x', title: 't.write', inst: 'i.write', items: [
            W('Now write two sentences about the picture. Use a capital letter at the start and a full stop at the end of each sentence.', {
              min: 10, must: [['\\b(is|are|has|have|can)\\b', 'A verb: is, are, has, can …'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['\\.\\s*$', 'Ends with a full stop', 'cs']],
              model: 'There is a diver in the blue water. There are a lot of yellow fish next to the diver.'
            })
          ] }
        ] }
      ]
    }
  ]
});
