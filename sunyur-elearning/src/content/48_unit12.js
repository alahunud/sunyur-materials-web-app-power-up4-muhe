/* UNIT 12 — WANTS, NEEDS AND THE FUTURE (Week 12)
   Book links: Oxford Discover 1, Unit 12 (what we want and what we need; plans for the future) and
   Great Writing 1, Units 5–6 (sentence types and joining sentences; planning and presenting your writing).
   All texts re-authored for adult A2–B1 learners. */

SY.passages.u12_pack = {
  title: 'Wants and needs on tour',
  paras: [
    'Maya is packing for the next city on the tour. Her bag is small, so she has to decide: what does she need, and what does she only want?',
    'She needs her laptop, her drawing tablet and a charger. She also needs a warm jacket because the nights in the mountains are cold. Her friend Omar says, "You don\'t need three pairs of headphones!" Maya laughs.',
    'She wants to take her big camera, but it is heavy, so she decides to use her phone. She wants to buy a souvenir, but she doesn\'t have much space. In the end, she takes only what she needs and a few small things that she wants.',
    'A need is something that you must have. A want is something that is nice to have. Good designers, and good travellers, know the difference.'
  ]
};

SY.passages.u12_plans = {
  title: 'After the tour: three plans',
  paras: [
    'The tour finishes in a few weeks, and everybody has a plan for the future.',
    'Maya is going to study motion design in Melbourne. She is going to start in February, and she is going to share a flat with two friends.',
    'Omar is going to open a small juggling school in his hometown. He isn\'t going to travel for a year. "I\'m going to teach children first," he says.',
    'Sam doesn\'t have a plan yet. "I\'ll decide when I get home," he says. "Maybe I\'ll visit my grandmother, and then I\'ll look for a new job."'
  ]
};

SY.passages.u12_design = {
  title: 'Design in ten years',
  paras: [
    'What will design look like in ten years? Nobody knows, but we can make some guesses.',
    'Posters will move, and they will talk to you. You will see them on your glasses and on your phone, not only on walls.',
    'Computers will help designers with simple jobs, so designers will have more time for ideas. If you learn to use new tools, you will find more work. If you stop learning, it will be difficult.',
    'But some things will not change. People will always like colour, stories and surprises. And a good idea will always be more important than a good tool.'
  ]
};

SY.passages.u12_variety = {
  title: 'Short and long sentences',
  paras: [
    'Good writing has a rhythm, just like good design. If every sentence is short, the text sounds like a robot. If every sentence is long, the reader gets tired.',
    'A simple sentence has one idea: The tour is big. A compound sentence joins two ideas with and, but, or or so: The tour is big, and it visits six cities. A complex sentence uses a word like because, when, if or although: Because the tour is big, it needs many trucks.',
    'Use all three kinds. Start with a short sentence, then add a longer one with more detail. Finally, read your text aloud. Where do you stop to breathe? That is where a full stop or a comma should be.'
  ]
};

SY.passages.u12_model = {
  title: 'Model presentation: My Tour Book',
  paras: [
    'Hello, everybody. This is my Tour Book. It has seven pages and one big idea: a tour is made of colours, places, animals, stories and numbers.',
    'First, I made a colour chart, because colours are my work. Then I wrote about a famous place, and I made a booklet page about the orangutan. My favourite page is the seasons journal, because I love autumn.',
    'Next year, I am going to study design, and I will use these pages in my portfolio. Thank you for listening. Do you have any questions?'
  ]
};

SY.dialogues.u12_shop = {
  title: 'At the outdoor shop',
  cast: { R: ['Rose', 'f2'], O: ['Omar', 'm'] },
  lines: [
    ['R', 'Hello! What would you like?'],
    ['O', 'I\'d like a warm jacket, please. I need it for the mountains.'],
    ['R', 'What size do you want?'],
    ['O', 'Medium, please. And I want a dark colour.'],
    ['R', 'This black one is perfect. It\'s eighty ringgit.'],
    ['O', 'Hmm, that\'s a little expensive. Do you have anything cheaper?'],
    ['R', 'This grey one is sixty ringgit.'],
    ['O', 'Great. I\'ll take it.'],
    ['R', 'Do you need a bag for it?'],
    ['O', 'No, thanks. I don\'t need one. I have my backpack.']
  ]
};

SY.dialogues.u12_weather = {
  title: 'If it rains tomorrow',
  cast: { P: ['Priya', 'f2'], S: ['Sam', 'm2'] },
  lines: [
    ['P', 'Sam, what\'s the weather forecast for tomorrow?'],
    ['S', 'It will be cloudy in the morning, and it might rain in the afternoon.'],
    ['P', 'If it rains, we\'ll move the show inside the big top.'],
    ['S', 'And if it doesn\'t rain?'],
    ['P', 'Then we\'ll do it outside, at the beach. It will be beautiful at sunset.'],
    ['S', 'When will we start the sound check?'],
    ['P', 'As soon as the crew finishes the stage, I\'ll call you.'],
    ['S', 'Okay. I\'ll bring the umbrellas, just in case.'],
    ['P', 'Good idea. Thanks, Sam!']
  ]
};

SY.units.push({
  id: 'u12', n: 12, img: 'sunrise', pos: 'center 55%', tone: 'gold',
  title: L('Wants, Needs and the Future', 'الرغبات والاحتياجات والمستقبل', '想要、需要与未来'),
  tagline: L('Plan, predict and present: finish your Tour Book and share it with the world.', 'خطّط وتوقّع وقدّم: أنهِ كتاب الجولة وشاركه مع العالم.', '规划、预测、展示：完成你的巡演手册，把它分享给世界。'),
  tour: L('Final Presentation', 'العرض النهائي', '最终展示'),
  goals: [
    L('Talk about wants and needs, and ask politely', 'أن تتحدث عن الرغبات والاحتياجات وتطلب بأدب', '谈论想要与需要，礼貌地提出要求'),
    L('Talk about plans and predictions with going to and will', 'أن تتحدث عن الخطط والتوقعات باستخدام going to و will', '用 going to 和 will 谈论计划与预测'),
    L('Use the first conditional and join sentences for variety', 'أن تستخدم الشرط الأول وتربط الجمل لتنويع الكتابة', '使用第一条件句，并连接句子使文章更多样'),
    L('Tour Book page 8: present your Tour Book', 'صفحة 8 من كتاب الجولة: قدّم كتاب الجولة', '巡演手册第 8 页：展示你的巡演手册')
  ],
  lessons: [
    /* ───────────── 12.1 ───────────── */
    {
      id: 'u12l1', img: 'wishlist', mins: 55,
      title: L('Wants and needs', 'الرغبات والاحتياجات', '想要与需要'),
      focus: L('want and need; would like; a packing list', 'want و need؛ would like؛ قائمة الأمتعة', 'want 与 need；would like；行李清单'),
      stages: [
        { k: 'warm', blocks: [
          IMG('wishlist', 'A hand writing a list.', 'center 45%'),
          { b: 'discuss', id: 'u12l1d', qs: ['What do you carry in your bag every day? Make a list.', 'Name one thing you need and one thing you only want. How are they different?', 'What do you always take on a trip? What do you never take?'] },
          { b: 'vocab', items: ['need', 'want', 'pack', 'heavy', 'useful', 'souvenir', 'charger', 'list'] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u12_pack' },
          { b: 'ex', id: 'u12l1a', title: 't.comp', inst: 'i.choose', items: [
            M('Why must Maya decide what to take?', ['Her bag is small.', 'She has no money.', 'She hates travelling.', 'Her friend is waiting.'], 0, 'Paragraph 1.', 'Her bag is small.'),
            M('What does Maya need because the nights are cold?', ['A warm jacket', 'A big camera', 'Three pairs of headphones', 'A souvenir'], 0, 'Paragraph 2.', 'She needs a warm jacket.'),
            M('What does Omar say?', ['"You don\'t need three pairs of headphones!"', '"You need a bigger bag!"', '"Take your camera!"', '"Buy a souvenir!"'], 0, 'Paragraph 2.', 'You don\'t need three pairs of headphones.'),
            M('Why does Maya decide not to take the big camera?', ['It is heavy.', 'It is broken.', 'It is expensive.', 'It is old.'], 0, 'Paragraph 3.', 'It is heavy, so she uses her phone.'),
            TF('A need is something that is nice to have.', 'F', 'Last paragraph.', 'A want is nice to have. A need is something that you must have.'),
            TF('Maya takes only what she needs and a few small things she wants.', 'T', 'Paragraph 3.', 'In the end she takes only what she needs and a few small things she wants.')
          ] }
        ] },
        { k: 'listen', blocks: [
          { b: 'text', md: 'Omar is at an outdoor shop. Listen and answer.' },
          { b: 'audio', id: 'd:u12_shop' },
          { b: 'ex', id: 'u12l1b', title: 't.listen', inst: 'i.listen', items: [
            M('What does Omar want to buy?', ['A warm jacket', 'A map', 'A bag', 'Shoes'], 0, 'First line.', 'A warm jacket.'),
            M('Why does he need it?', ['For the mountains', 'For the beach', 'For a party', 'For work'], 0, 'Listen to the reason.', 'He needs it for the mountains.'),
            M('Which size does he want?', ['Small', 'Medium', 'Large', 'Extra large'], 1, 'Listen to the size.', 'Medium.'),
            M('How much is the grey jacket?', ['60 ringgit', '70 ringgit', '80 ringgit', '90 ringgit'], 0, 'The black one is more expensive.', 'The grey one is sixty ringgit.'),
            TF('Omar buys the black jacket.', 'F', 'Listen to what he says after the price.', 'He says "I\'ll take it" about the grey one.'),
            TF('Omar needs a bag for the jacket.', 'F', 'Last two lines.', 'He doesn\'t need one. He has his backpack.')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'wantneed' },
          { b: 'ex', id: 'u12l1c', title: 't.grammar', inst: 'i.choose', items: [
            M('I ___ a charger for my laptop.', ['need', 'needs', 'am needing', 'needing'], 0, 'I + base form.', 'I need a charger.'),
            M('She wants ___ a souvenir.', ['to buy', 'buy', 'buying', 'bought'], 0, 'want + to + verb.', 'She wants to buy a souvenir.'),
            M('You don\'t ___ three pairs of headphones.', ['need', 'needs', 'to need', 'needing'], 0, 'After don\'t: base form.', 'You don\'t need three pairs.'),
            M('Which sentence is polite in a shop?', ['I want that jacket.', 'I\'d like that jacket, please.', 'Give me that jacket.', 'That jacket!'], 1, 'Use would like.', 'I\'d like that jacket, please.'),
            M('Which sentence is correct?', ['He needs to go now.', 'He need to go now.', 'He needs go now.', 'He needing to go now.'], 0, 'He + needs + to + verb.', 'He needs to go now.')
          ] },
          { b: 'ex', id: 'u12l1e', title: 't.grammar', inst: 'i.gap', items: [
            G('Maya ___ a warm jacket. (need)', ['needs'], 'She + needs.', 'needs'),
            G('I ___ to visit Japan one day. (want)', ['want'], 'I + want.', 'want'),
            G('We ___ to hurry. The show starts at eight. (need)', ['need'], 'We + need.', 'need'),
            G('___ you like a drink? — Yes, please.', ['would'], 'A polite offer.', 'Would you like a drink?')
          ] },
          { b: 'ex', id: 'u12l1f', title: 't.words', inst: 'i.sort', items: [
            ST(['need (must have)', 'want (nice to have)'], [['a passport', 0], ['a souvenir', 1], ['water', 0], ['a big camera', 1], ['a charger', 0], ['a third pair of headphones', 1]], 'Ask: can I travel without it?', 'A need is something you must have.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u12l1s', prompt: 'Role-play at a shop. Student A is the shop assistant; student B is the customer. Say what you would like, ask for a size or a colour, ask the price and say "I\'ll take it." Then swap roles.' },
          { b: 'ex', id: 'u12l1w', title: 't.write', inst: 'i.write', items: [
            W('Write a packing list for a trip: three things you need and two things you want. Give a reason for each one with "because".', {
              min: 24, must: [['\\bneed', '"need"'], ['\\bwant', '"want"'], ['\\bbecause\\b', '"because"']],
              model: 'I need a warm jacket because the nights are cold. I need my charger because my phone is old. I need a map because I don\'t know the city. I want a camera because I love photos. I want a souvenir because it is nice to remember the trip.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 12.2 ───────────── */
    {
      id: 'u12l2', img: 'road', mins: 55,
      title: L('I\'m going to…', 'سوف أقوم بـ…', '我打算……'),
      focus: L('Plans and intentions with be going to; listening for plans', 'الخطط والنوايا مع be going to؛ الاستماع للخطط', '用 be going to 谈计划与打算；听计划'),
      stages: [
        { k: 'warm', blocks: [
          IMG('road', 'A long road: where does it go?', 'center 55%'),
          { b: 'discuss', id: 'u12l2d', qs: ['What are you going to do next weekend?', 'Where do you want to be in five years?', 'What is one big plan that you have for your future?'] },
          { b: 'vocab', items: ['future', 'apply', 'flat', 'hometown', 'teach', 'travel', 'decide', 'maybe'] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u12_plans' },
          { b: 'ex', id: 'u12l2a', title: 't.comp', inst: 'i.choose', items: [
            M('What is Maya going to study?', ['Motion design', 'Cooking', 'Medicine', 'Music'], 0, 'Paragraph 2.', 'She is going to study motion design.'),
            M('Where is she going to study?', ['In Melbourne', 'In Penang', 'In Beijing', 'In Cairo'], 0, 'Paragraph 2.', 'In Melbourne.'),
            M('What is Omar going to open?', ['A juggling school', 'A café', 'A shop', 'A gym'], 0, 'Paragraph 3.', 'A small juggling school.'),
            M('Who doesn\'t have a plan yet?', ['Sam', 'Maya', 'Omar', 'Nobody'], 0, 'Paragraph 4.', 'Sam doesn\'t have a plan yet.'),
            TF('Omar is going to travel for a year.', 'F', 'Paragraph 3.', 'He isn\'t going to travel for a year.'),
            M('What does Sam say?', ['"I\'ll decide when I get home."', '"I\'m going to study."', '"I have a big plan."', '"I\'ll stay on tour."'], 0, 'Paragraph 4.', 'I\'ll decide when I get home.')
          ] }
        ] },
        { k: 'listen', blocks: [
          { b: 'ex', id: 'u12l2b', title: 't.sounds', inst: 'i.hear', items: [
            M('Listen. What is the plan?', ['Study design', 'Teach design', 'Buy a design book', 'Visit a design museum'], 0, 'Listen to the verb after "going to".', 'He is going to study design.', { say: 'I\'m going to study design next year.' }),
            M('Listen. What is she going to do?', ['Visit her grandmother', 'Start a new job', 'Move to a new flat', 'Take a holiday'], 2, 'Listen to the noun at the end.', 'She is going to move to a new flat.', { say: 'She is going to move to a new flat in May.' }),
            M('Listen. Is it a plan or a negative plan?', ['A plan', 'A negative plan'], 1, 'Listen for "not".', 'They aren\'t going to travel.', { say: 'They aren\'t going to travel this summer.' }),
            M('Listen. What question do you hear?', ['What are you going to do after the tour?', 'What did you do after the tour?', 'What do you do after the tour?', 'What are you doing after the tour?'], 0, 'Listen to the verb forms.', 'What are you going to do after the tour?', { say: 'What are you going to do after the tour?' })
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'goingto' },
          { b: 'ex', id: 'u12l2c', title: 't.grammar', inst: 'i.gap', items: [
            G('Maya ___ study in Melbourne. (going to)', ['is going to'], 'She + is going to + verb.', 'is going to'),
            G('I ___ visit my family next month. (going to)', ['am going to', "i'm going to"], 'I + am going to.', 'am going to'),
            G('They ___ travel this year. (not going to)', ["aren't going to", 'are not going to'], 'Negative: aren\'t.', "aren't going to"),
            G('___ you going to apply for the job?', ['are'], 'You + are.', 'Are you going to …?')
          ] },
          { b: 'ex', id: 'u12l2d2', title: 't.grammar', inst: 'i.choose', items: [
            M('Look at those dark clouds! It ___ rain.', ['is going to', 'will to', 'goes to', 'is go to'], 0, 'You can see the evidence now.', 'It is going to rain.'),
            M('What ___ you going to do after the tour?', ['are', 'do', 'will to', 'is'], 0, 'You + are.', 'What are you going to do?'),
            M('Choose the correct sentence.', ['She going to study.', 'She is going to study.', 'She is going study.', 'She goes to study.'], 1, 'is + going + to + verb.', 'She is going to study.')
          ] },
          { b: 'ex', id: 'u12l2e', title: 't.words', inst: 'i.order', items: [
            O('What are you going to do after the tour?', 'Question word, are, you, going to, verb.', 'What are you going to do after the tour?'),
            O('I\'m not going to travel next year.', 'I\'m not going to + verb.', 'I\'m not going to travel next year.')
          ] },
          { b: 'ex', id: 'u12l2f', title: 't.listen', inst: 'i.dict', items: [
            D('Maya is going to study in Melbourne.', 'Seven words.'),
            D('I\'m going to open a school.', 'Six words.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u12l2s', prompt: 'Tell your partner three plans: one for next weekend, one for next year and one for the future. Use "I\'m going to …". Your partner asks "Why?" about one of them.' },
          { b: 'ex', id: 'u12l2w', title: 't.write', inst: 'i.write', items: [
            W('Write four sentences about your plans. Use "going to" at least three times.', {
              min: 24, must: [['going to[\\s\\S]*going to[\\s\\S]*going to', '"going to" three times'], ['[.!][\\s\\S]*[.!][\\s\\S]*[.!][\\s\\S]*[.!]', 'Four sentences']],
              model: 'Next weekend, I am going to visit my cousins. Next year, I am going to finish my first design course. After that, I am going to apply for a job in a studio. I am not going to stop learning.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 12.3 ───────────── */
    {
      id: 'u12l3', img: 'compass', mins: 55,
      title: L('What will happen?', 'ماذا سيحدث؟', '将会发生什么？'),
      focus: L('Predictions with will and might; the first conditional; as soon as', 'التوقعات مع will و might؛ الشرط الأول؛ as soon as', '用 will 和 might 做预测；第一条件句；as soon as'),
      stages: [
        { k: 'warm', blocks: [
          IMG('compass', 'A compass on a map.', 'center 40%'),
          { b: 'discuss', id: 'u12l3d', qs: ['Do you want to know your future? Why or why not?', 'What do you think life will be like in ten years?', 'What will design be like in ten years? Will robots do the work of designers?'] },
          { b: 'vocab', items: ['forecast', 'might', 'probably', 'promise', 'prediction', 'tool', 'robot', 'project'] }
        ] },
        { k: 'listen', blocks: [
          { b: 'text', md: 'Priya and Sam plan an open-air show. Listen and answer.' },
          { b: 'audio', id: 'd:u12_weather' },
          { b: 'ex', id: 'u12l3a', title: 't.listen', inst: 'i.listen', items: [
            M('What will the weather be like in the morning?', ['Sunny', 'Cloudy', 'Rainy', 'Windy'], 1, 'Listen to the forecast.', 'It will be cloudy in the morning.'),
            M('When might it rain?', ['In the morning', 'In the afternoon', 'At night', 'It will not rain'], 1, 'Listen to "might".', 'It might rain in the afternoon.'),
            M('What will they do if it rains?', ['Move the show inside the big top', 'Cancel the show', 'Wait for the sun', 'Do the show at the beach'], 0, 'Listen to Priya.', 'If it rains, we\'ll move the show inside the big top.'),
            M('Where will they do the show if it doesn\'t rain?', ['At the beach', 'In the big top', 'In the car park', 'In a hotel'], 0, 'Listen to Priya\'s answer.', 'At the beach.'),
            TF('Sam will bring the umbrellas.', 'T', 'Near the end.', 'I\'ll bring the umbrellas, just in case.'),
            M('When will Priya call Sam?', ['As soon as the crew finishes the stage', 'Before breakfast', 'At sunset', 'Tomorrow night'], 0, 'Listen to the time clause.', 'As soon as the crew finishes the stage, I\'ll call you.')
          ] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u12_design' },
          { b: 'ex', id: 'u12l3b', title: 't.comp', inst: 'i.choose', items: [
            M('Where will people see posters in ten years?', ['Only on walls', 'On their glasses and on their phones', 'Only in newspapers', 'In museums'], 1, 'Paragraph 2.', 'On glasses and phones, not only on walls.'),
            M('Why will designers have more time for ideas?', ['Computers will help with simple jobs.', 'They will work less.', 'There will be fewer posters.', 'Nobody will pay them.'], 0, 'Paragraph 3.', 'Computers will do the simple jobs.'),
            M('What will happen if you learn new tools?', ['You will find more work.', 'You will lose your job.', 'You will stop designing.', 'Nothing will change.'], 0, 'Paragraph 3.', 'If you learn new tools, you will find more work.'),
            TF('Colour, stories and surprises will not be popular in the future.', 'F', 'Last paragraph.', 'People will always like colour, stories and surprises.'),
            M('What does the writer think is most important?', ['A good idea', 'A good tool', 'A big screen', 'A fast computer'], 0, 'Last sentence.', 'A good idea will always be more important than a good tool.', { lvl: 'B1' })
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'willpred' },
          { b: 'grammar', key: 'firstcond' },
          { b: 'ex', id: 'u12l3c', title: 't.grammar', inst: 'i.choose', items: [
            M('If it rains, we ___ inside the tent.', ['will stay', 'stay', 'stayed', 'are staying'], 0, 'If + present, will + base verb.', 'will stay'),
            M('If you study hard, you ___ the exam.', ['will pass', 'pass', 'passed', 'would pass'], 0, 'Result: will.', 'will pass'),
            M('We\'ll start ___ the crew finishes the stage.', ['as soon as', 'as soon', 'soon as', 'soon'], 0, 'A time clause.', 'as soon as'),
            M('It ___ rain this afternoon. I\'m not sure.', ['might', 'will to', 'must', 'is going'], 0, 'Possible, not certain.', 'might'),
            M('I\'m cold. ___ close the window.', ['I\'ll', 'I\'m going to', 'I close', 'I will to'], 0, 'A sudden decision.', 'I\'ll close the window.')
          ] },
          { b: 'ex', id: 'u12l3d2', title: 't.grammar', inst: 'i.gap', items: [
            G('If I ___ him, I\'ll tell him. (see)', ['see'], 'Present simple after if.', 'see'),
            G('She ___ come if it rains. (not)', ["won't", 'will not'], 'Negative of will.', "won't"),
            G('If we leave now, we ___ be on time. (will)', ['will', "'ll"], 'Result clause.', 'will'),
            G('I\'ll call you as soon as I ___. (arrive)', ['arrive'], 'Present simple after as soon as.', 'arrive')
          ] },
          { b: 'ex', id: 'u12l3e', title: 't.words', inst: 'i.sort', items: [
            ST(['plan (going to)', 'sudden decision or promise (will)'], [['I\'m going to study design.', 0], ['I\'ll carry that bag for you.', 1], ['We\'re going to move to a new flat.', 0], ['I\'ll call you tomorrow, I promise.', 1], ['They\'re going to open a school.', 0], ['Wait! I\'ll help you.', 1]], 'Is it already planned, or decided now?', 'Going to = a plan. Will = a decision now, an offer or a promise.')
          ] },
          { b: 'ex', id: 'u12l3f', title: 't.words', inst: 'i.order', items: [
            O('If it rains, we\'ll move the show inside.', 'If-clause first, then a comma.', 'If it rains, we\'ll move the show inside.'),
            O('I\'ll call you as soon as I arrive.', 'Main clause first this time.', 'I\'ll call you as soon as I arrive.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u12l3s', prompt: 'Make three predictions about the world in ten years ("I think … will …"). Your partner agrees ("Me too") or disagrees ("I don\'t think so") and gives a reason.' },
          { b: 'ex', id: 'u12l3w', title: 't.write', inst: 'i.write', items: [
            W('Write three "if" sentences about tomorrow: what you will do, depending on the weather or on other things.', {
              min: 20, must: [['\\bif\\b[\\s\\S]*\\b(will|won\'t|\'ll)\\b', '"if" + "will"'], ['[.!][\\s\\S]*[.!][\\s\\S]*[.!]', 'Three sentences']],
              model: 'If it rains tomorrow, I will stay at home and draw. If it is sunny, I will go to the park with my friends. If I finish my work early, I will watch a film.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 12.4 ───────────── */
    {
      id: 'u12l4', img: 'team', mins: 55,
      title: L('Mix it up', 'نوّع في كتابتك', '让句子多样起来'),
      focus: L('Simple, compound and complex sentences; joining sentences', 'الجمل البسيطة والمركبة والمعقدة؛ ربط الجمل', '简单句、并列句与复合句；连接句子'),
      stages: [
        { k: 'warm', blocks: [
          IMG('team', 'A team: strong sentences work together like a team.', 'center 50%'),
          { b: 'discuss', id: 'u12l4d', qs: ['Read this: "The tour is big. It visits six cities. It has many trucks." How does it sound?', 'In design, what makes a poster interesting: only big shapes, or big and small shapes together?', 'Is the same true for writing?'] },
          { b: 'vocab', items: ['rhythm', 'compound', 'complex', 'although', 'join', 'vary', 'aloud', 'reader'] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u12_variety' },
          { b: 'ex', id: 'u12l4a', title: 't.comp', inst: 'i.choose', items: [
            M('What happens if every sentence is short?', ['The text sounds like a robot.', 'The reader gets tired.', 'The text is perfect.', 'The text is too long.'], 0, 'Paragraph 1.', 'The text sounds like a robot.'),
            M('What does a compound sentence use to join two ideas?', ['and, but, or, so', 'because, when, if', 'only commas', 'only full stops'], 0, 'Paragraph 2.', 'And, but, or, so.'),
            M('Which word makes a complex sentence?', ['because', 'and', 'but', 'or'], 0, 'Paragraph 2.', 'because / when / if / although'),
            TF('You should only use long sentences.', 'F', 'Paragraph 3.', 'Use all three kinds.'),
            M('How can you find where a full stop or a comma should go?', ['Read the text aloud and notice where you breathe.', 'Count the words.', 'Use a dictionary.', 'Ask a friend to write it.'], 0, 'Last paragraph.', 'Read aloud: where do you stop to breathe?')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'sentencetypes' },
          { b: 'ex', id: 'u12l4b', title: 't.words', inst: 'i.sort', items: [
            ST(['simple', 'compound (and / but / or / so)', 'complex (because / when / if / although)'], [['The tour is big.', 0], ['The tour is big, and it visits six cities.', 1], ['Because the tour is big, it needs many trucks.', 2], ['I like autumn, but I prefer summer.', 1], ['When it rains, we stay inside.', 2], ['Omar juggles.', 0]], 'Look for and / but / so, or for because / when / if.', 'Simple = one idea. Compound = two ideas joined. Complex = a main idea and a reason, time or condition.')
          ] },
          { b: 'ex', id: 'u12l4c', title: 't.grammar', inst: 'i.gap', items: [
            G('We wanted to swim, ___ it was raining. (contrast)', ['but'], 'Two opposite ideas.', 'but'),
            G('You can pay by card ___ cash. (choice)', ['or'], 'A choice.', 'or'),
            G('It was raining, ___ we stayed inside. (result)', ['so'], 'A result.', 'so'),
            G('___ it was raining, we went to the beach. (although)', ['although'], 'A surprising contrast.', 'Although it was raining, we went to the beach.', { lvl: 'B1' }),
            G('I was tired ___ I went to the show. (contrast)', ['but', 'so but'], 'Pick one word.', 'but', { open: true })
          ] },
          { b: 'ex', id: 'u12l4d2', title: 't.grammar', inst: 'i.choose', items: [
            M('Join the sentences: "I was tired. I went to the show."', ['I was tired, but I went to the show.', 'I was tired because I went to the show.', 'I was tired so I went the show.', 'I was tired but, I went to the show.'], 0, 'Two ideas that contrast.', 'I was tired, but I went to the show.'),
            M('Choose the best word: "The tent is big, ___ it has 1,200 seats."', ['and', 'but', 'or', 'because'], 0, 'Adding information.', 'and'),
            M('Which sentence is correct?', ['I was tired I went to bed.', 'I was tired, so I went to bed.', 'I was tired, I went to bed.', 'I was tired so, I went to bed.'], 1, 'Join with a comma + so.', 'I was tired, so I went to bed.'),
            M('Which sentence is a complex sentence?', ['When it rains, we stay inside.', 'It rains.', 'It rains, and we stay inside.', 'We stay inside.'], 0, 'Look for when / because / if / although.', 'When it rains, we stay inside.')
          ] },
          { b: 'ex', id: 'u12l4e', title: 't.words', inst: 'i.order', items: [
            O('Although it was raining, we went to the beach.', 'Although + clause, comma, main clause.', 'Although it was raining, we went to the beach.'),
            O('The tour is big, and it visits six cities.', 'Two ideas joined by and.', 'The tour is big, and it visits six cities.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u12l4s', prompt: 'Read one of your Tour Book pages aloud to a partner. Where do you stop to breathe? Your partner marks the places with a / and you decide if you need a comma or a full stop there.' },
          { b: 'ex', id: 'u12l4w', title: 't.write', inst: 'i.write', items: [
            W('Improve this text: "The tour is big. It visits six cities. It has many trucks." Write it again with one compound sentence and one complex sentence.', {
              min: 12, must: [['\\b(and|but|or|so)\\b', 'a compound sentence: and / but / or / so'], ['\\b(because|when|if|although|while)\\b', 'a complex sentence: because / when / if / although'], ['^[A-Z]', 'Starts with a capital letter', 'cs']],
              model: 'The tour is big, and it visits six cities. Because it is so big, it needs many trucks.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 12.5 ───────────── */
    {
      id: 'u12l5', img: 'applause', mins: 60,
      title: L('Tour Book page 8: The final presentation', 'صفحة 8 من كتاب الجولة: العرض النهائي', '巡演手册第 8 页：最终展示'),
      focus: L('Project: present your Tour Book; final review and checkpoint', 'مشروع: قدّم كتاب الجولة؛ مراجعة نهائية واختبار قصير', '项目：展示你的巡演手册；终期复习与小测'),
      stages: [
        { k: 'mission', blocks: [
          IMG('applause', 'An audience applauds. This is your moment.', 'center 50%'),
          { b: 'text', md: '**Final mission: present your Tour Book.** Open your Tour Book below. Choose **three favourite pages**. Write a **one-minute presentation**: an introduction, three highlights (use the past simple for what you made and the present for what you like) and a plan for the future (use **going to** or **will**). Finish with thanks. Read the model first.' },
          { b: 'tourbook' },
          { b: 'read', id: 'u12_model' },
          { b: 'table', id: 'u12plan', title: 'Plan your presentation', head: ['Part', 'Think about …'], rows: [['Introduction', 'Hello, my name is … This is my Tour Book.'], ['Highlight 1', 'my first favourite page and why'], ['Highlight 2', 'my second favourite page and why'], ['Highlight 3', 'my third favourite page and why'], ['The future', 'I\'m going to … / I will …'], ['Closing', 'Thank you. Do you have any questions?']] },
          { b: 'ex', id: 'u12l5w', title: 't.write', inst: 'i.write', items: [
            W('Write your one-minute presentation (about eight sentences).', {
              min: 60, tb: 12,
              must: [['\\b(going to|will)\\b', 'a future form: going to / will'], ['\\b(first|then|next|finally|also|because)\\b', 'order words or because'], ['\\bthank', 'thanks at the end'], ['^[A-Z]', 'Starts with a capital letter', 'cs']],
              model: 'Hello, everybody. This is my Tour Book. It has seven pages and one big idea: a tour is made of colours, places, animals, stories and numbers.\nFirst, I made a colour chart, because colours are my work. Then I wrote about a famous place, and I made a booklet page about the orangutan. My favourite page is the seasons journal, because I love autumn.\nNext year, I am going to study design, and I will use these pages in my portfolio. Thank you for listening. Do you have any questions?'
            })
          ] },
          { b: 'speak', id: 'u12l5s', prompt: 'Present your Tour Book to the class or your teacher in about one minute. Show your three favourite pages. Listeners: ask at least one question with What, Why or When.' },
          { b: 'rubric', id: 'u12rub', crit: 'rf' }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u12l5a', title: 't.review', inst: 'i.mixed', items: [
            M('A ___ is something that you must have.', ['need', 'want', 'wish', 'dream'], 0, 'Think: must have.', 'need'),
            M('I ___ to visit Japan one day.', ['want', 'wants', 'am wanting', 'wanting'], 0, 'I + want.', 'want'),
            M('Which sentence is polite?', ['I want that jacket.', 'I\'d like that jacket, please.', 'Give me that jacket.', 'That jacket now.'], 1, 'Would like.', 'I\'d like that jacket, please.'),
            G('Maya ___ study motion design. (going to)', ['is going to'], 'Plan.', 'is going to'),
            M('Look at the clouds! It ___ rain.', ['is going to', 'will to', 'goes to', 'going to'], 0, 'Evidence now.', 'is going to'),
            M('If it rains, we ___ inside.', ['will stay', 'stay', 'stayed', 'are stay'], 0, 'First conditional.', 'will stay'),
            M('I\'ll call you ___ I arrive.', ['as soon as', 'as soon', 'soon as', 'as quick'], 0, 'A time clause.', 'as soon as'),
            M('It ___ snow tonight. Nobody is sure.', ['might', 'must', 'will to', 'is'], 0, 'Possible.', 'might'),
            M('Which sentence is compound?', ['The tour is big, and it visits six cities.', 'The tour is big.', 'Because the tour is big, it needs trucks.', 'Big tour.'], 0, 'Two ideas joined by and.', 'The tour is big, and it visits six cities.'),
            M('Which sentence is complex?', ['Although it rained, we went out.', 'We went out.', 'We went out, and we had fun.', 'It rained.'], 0, 'Look for although.', 'Although it rained, we went out.'),
            M('A good ending to a presentation is ___.', ['Thank you for listening.', 'The end of the sky.', 'Good morning.', 'Hello again.'], 0, 'Closing phrase.', 'Thank you for listening.'),
            M('Which is better for the reader?', ['One kind of sentence only', 'A mix of short and long sentences', 'Only long sentences', 'No full stops'], 1, 'Sentence variety.', 'A mix of short and long sentences.', { lvl: 'B1' })
          ] },
          { b: 'ex', id: 'u12l5b', title: 't.listen', inst: 'i.dict', items: [
            D('If it rains, we will stay inside.', 'Seven words.'),
            D('I am going to study design next year.', 'Eight words.'),
            D('Thank you for listening.', 'Four words.')
          ] }
        ] },
        { k: 'check', blocks: [
          IMG('sunrise', 'Look at the picture and answer.', 'center 55%', { ratio: '4/3' }),
          { b: 'text', md: '**Exam-style task.** Look at the picture. Complete the sentences, answer the questions, then write two sentences of your own.' },
          { b: 'ex', id: 'u12l5c', title: 't.exam', inst: 'i.short', items: [
            S('Complete: The sun is coming up behind the ___.', [['mountain', 'hill', 'cloud']], 'mountains', 'What is in front of the sun?', 'mountains / hills / clouds', { open: true }),
            S('What colours can you see in the sky?', [['orange', 'pink', 'purple', 'red', 'yellow']], 'orange and pink', 'Think about the sunrise.', 'orange / pink / purple', { open: true }),
            S('What time of day is it?', [['morning', 'sunrise', 'dawn', 'early', 'evening', 'sunset']], 'It is early morning.', 'Is the sun going up or down?', 'morning / sunrise', { open: true }),
            S('What are you going to do tomorrow? Write one sentence with "going to".', [['going to']], 'I am going to study.', 'Use am / is / are + going to + verb.', 'I\'m going to …', { open: true })
          ] },
          { b: 'ex', id: 'u12l5x', title: 't.write', inst: 'i.write', items: [
            W('Now write two sentences about the picture. Use a capital letter at the start and a full stop at the end of each sentence.', {
              min: 10, must: [['\\b(is|are|has|have|there is|there are)\\b', 'A verb: is, are, has, have …'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['\\.\\s*$', 'Ends with a full stop', 'cs']],
              model: 'The sun is coming up over the mountains. The sky is orange and pink, and it looks beautiful.'
            })
          ] },
          { b: 'cta', to: 'assessment' }
        ] }
      ]
    }
  ]
});
