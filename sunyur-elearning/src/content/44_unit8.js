/* UNIT 8 — PARAGRAPH BASICS (Week 8)
   Book links: Great Writing 1, Unit 2 "Paragraph Basics" (what a paragraph is, topic / supporting / concluding sentences,
   titles, ordering ideas, editing checklist; Words to Know). All texts re-authored for adult A2–B1 learners. */

SY.passages.u8_healthy = {
  title: 'Staying Healthy on Tour',
  paras: [
    'Staying healthy is very important for a circus artist. First, artists need enough sleep, so they go to bed before midnight. Second, they eat good food, such as fruit, vegetables and rice, because it gives them energy. Also, they drink a lot of water during the day. In addition, they stretch before every show, so they do not hurt their bodies. Finally, they take short breaks to relax between shows. For these reasons, healthy habits help artists perform well and stay safe.'
  ]
};

SY.passages.u8_travel = {
  title: 'Travelling Safely',
  paras: [
    'Travelling with a circus can be dangerous if people are not careful. Every day the trucks drive for many hours, and the roads can be busy. To avoid an accident, the drivers take a break every three hours. They also check the trucks before every trip, because a small problem can damage the whole vehicle. During the night, the drivers sleep and a second team takes over. The safety rules are strict, but they protect everybody on the tour.'
  ]
};

SY.passages.u8_model = {
  title: 'Model page: Staying Healthy as a Designer',
  paras: [
    'Designers need healthy habits because they work for many hours at a desk. First, they should sit well and take a break every hour. Next, they should drink water and eat fruit instead of sweets. Also, they need seven or eight hours of sleep, so they can think clearly. For example, a tired designer can make many mistakes with colours and sizes. In addition, a short walk gives new ideas. For these reasons, healthy habits make a designer more creative and more careful.'
  ]
};

SY.dialogues.u8_edit = {
  title: 'Checking a paragraph',
  cast: { M: ['Maya', 'f'], O: ['Omar', 'm'] },
  lines: [
    ['M', 'Omar, can you check my paragraph? I want to be sure it is correct.'],
    ['O', 'Sure. First, is there a title?'],
    ['M', 'Yes. It is "my day at the big top".'],
    ['O', 'Good. But does every important word start with a capital letter?'],
    ['M', 'Oh, no. I wrote everything in small letters.'],
    ['O', 'Let\'s fix that. Next: what is your topic sentence?'],
    ['M', 'I love my job because every day is different.'],
    ['O', 'That is clear. Now check the supporting sentences. Do they all talk about your job?'],
    ['M', 'Yes, except this one: "My sister has a red car."'],
    ['O', 'That doesn\'t belong here. Take it out.'],
    ['M', 'You are right. Thank you! What about the ending?'],
    ['O', 'You need a concluding sentence. Something like: "That is why I love my job."'],
    ['M', 'Perfect. I will write it now.']
  ]
};

SY.units.push({
  id: 'u8', n: 8, img: 'writing', pos: 'center 50%', tone: 'violet',
  title: L('Paragraph Basics', 'أساسيات الفقرة', '段落写作基础'),
  tagline: L('Build a clear paragraph: a title, a topic sentence, good details and an ending.', 'ابنِ فقرة واضحة: عنوان وجملة موضوع وتفاصيل جيدة وخاتمة.', '写出清晰的段落：标题、主题句、有力的细节和结尾句。'),
  tour: L('Paragraph: staying healthy', 'فقرة: البقاء بصحة جيدة', '段落：保持健康'),
  goals: [
    L('Name the parts of a paragraph', 'أن تسمّي أجزاء الفقرة', '说出段落的组成部分'),
    L('Write a clear topic sentence and good supporting sentences', 'أن تكتب جملة موضوع واضحة وجملًا داعمة جيدة', '写出清晰的主题句和有力的支持句'),
    L('Order ideas with linking words and finish with a concluding sentence', 'أن ترتّب الأفكار بكلمات الربط وتختم بجملة ختامية', '用连接词排列想法，并以结尾句收束'),
    L('Tour Book page 4: write a paragraph with a title', 'صفحة 4 من كتاب الجولة: اكتب فقرة بعنوان', '巡演手册第 4 页：写一段带标题的短文')
  ],
  lessons: [
    /* ───────────── 8.1 ───────────── */
    {
      id: 'u8l1', img: 'writing', mins: 55,
      title: L('What is a paragraph?', 'ما هي الفقرة؟', '什么是段落？'),
      focus: L('The parts of a paragraph; a model text', 'أجزاء الفقرة؛ نص نموذجي', '段落的组成；范文'),
      stages: [
        { k: 'warm', blocks: [
          IMG('writing', 'A blank page is the start of every paragraph.', 'center 45%'),
          { b: 'discuss', id: 'u8l1d', qs: ['What do you write every week: emails, notes, captions, messages? Which are paragraphs?', 'What makes a text easy to read?', 'How is a paragraph different from one sentence?'] }
        ] },
        { k: 'vocab', blocks: [
          { b: 'vocab', items: ['energy', 'relax', 'plan', 'check', 'careful', 'comfortable'] },
          { b: 'ex', id: 'u8l1a', title: 't.vocab', inst: 'i.gap', items: [
            G('Fruit and rice give you ___ for the whole day.', ['energy'], 'The power to be active.', 'energy'),
            G('After the show, the artists sit down to ___ and drink tea.', ['relax'], 'To rest and feel calm.', 'relax'),
            G('Before a long trip, we always ___ our plans.', ['check'], 'To look carefully and make sure.', 'check'),
            G('Please be ___ with the glass. It is very old.', ['careful'], 'Thinking about what you do.', 'careful'),
            G('I want to ___ my week before Monday. (decide what to do)', ['plan'], 'Think about what you will do.', 'plan'),
            G('This chair is very ___. I can sit here all day.', ['comfortable'], 'It gives a nice, relaxed feeling.', 'comfortable')
          ] }
        ] },
        { k: 'read', blocks: [
          { b: 'text', md: 'Read the paragraph. Notice the **title**, the **first sentence** and the **last sentence**.' },
          { b: 'read', id: 'u8_healthy' },
          { b: 'ex', id: 'u8l1b', title: 't.comp', inst: 'i.choose', items: [
            M('What is the topic of the paragraph?', ['Circus tricks', 'Staying healthy on tour', 'Travelling by truck', 'Cooking rice'], 1, 'Read the title and the first sentence.', 'Staying healthy on tour.'),
            M('Why do artists eat fruit, vegetables and rice?', ['Because they are cheap', 'Because they give energy', 'Because they taste sweet', 'Because it is a rule'], 1, 'Sentence 3.', '"… because it gives them energy."'),
            M('What do artists do before every show?', ['They run', 'They stretch', 'They sleep', 'They eat'], 1, 'Sentence 5.', 'They stretch before every show.'),
            TF('Artists go to bed after midnight.', 'F', 'Sentence 2.', '"… they go to bed before midnight."'),
            TF('The paragraph has only one main idea.', 'T', 'Everything is about staying healthy.', 'One paragraph = one main idea.'),
            S('Which phrase begins the last sentence?', [['for these reasons']], 'For these reasons', 'Look at the end of the paragraph.', 'For these reasons, …', { open: true })
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'paragraph' },
          { b: 'ex', id: 'u8l1c', title: 't.rules', inst: 'i.sort', items: [
            ST(['Topic sentence', 'Supporting sentence', 'Concluding sentence'], [['Staying healthy is very important for a circus artist.', 0], ['First, artists need enough sleep.', 1], ['They eat good food because it gives them energy.', 1], ['In addition, they stretch before every show.', 1], ['They take short breaks to relax between shows.', 1], ['For these reasons, healthy habits help artists perform well and stay safe.', 2]], 'The topic sentence introduces the idea. The concluding sentence finishes it.', 'First sentence = topic. Last sentence = conclusion. The sentences between them = support.')
          ] },
          { b: 'ex', id: 'u8l1e', title: 't.rules', inst: 'i.choose', items: [
            M('A paragraph is ___.', ['one sentence about many ideas', 'a group of sentences about one main idea', 'a list of words', 'a title'], 1, 'One paragraph = one idea.', 'A group of sentences about one main idea.'),
            M('Where is the topic sentence usually?', ['At the beginning', 'In the middle', 'At the end', 'In the title'], 0, 'It introduces the idea.', 'Usually the first sentence.'),
            M('What does a concluding sentence do?', ['It starts a new idea.', 'It ends the paragraph.', 'It gives a title.', 'It asks a question.'], 1, 'Think about "For these reasons …"', 'It ends the paragraph and repeats the main idea.'),
            TF('The first line of a paragraph moves in a little (an indent).', 'T', 'This is how you show a new paragraph.', 'Yes: indent the first line.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u8l1w', title: 't.write', inst: 'i.write', items: [
            W('Write one topic sentence about sleep, food or exercise. Say the topic and what you think about it.', {
              min: 8, must: [['\\b(important|good|helps?|needs?|necessary|useful|essential|healthy|bad)\\b', 'an idea: important / good / helps …'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['\\.\\s*$', 'Ends with a full stop', 'cs']],
              model: 'Sleep is very important for everyone who works hard.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 8.2 ───────────── */
    {
      id: 'u8l2', img: 'sleep', mins: 55,
      title: L('Topic sentences', 'جمل الموضوع', '主题句'),
      focus: L('A good topic sentence; the controlling idea; sentences that do not belong', 'جملة موضوع جيدة؛ الفكرة الضابطة؛ الجمل التي لا تنتمي', '好的主题句；控制性观点；不属于本段的句子'),
      stages: [
        { k: 'warm', blocks: [
          IMG('sleep', 'Sleep: the first healthy habit.', 'center 40%'),
          { b: 'discuss', id: 'u8l2d', qs: ['What time do you go to bed? Is that enough sleep for you?', 'What is the most dangerous thing you do in a week? (Travelling? Cooking? Cycling?)', 'How do you keep safe when you travel?'] },
          { b: 'vocab', items: ['accident', 'danger', 'damage', 'traffic', 'patient', 'bother'] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u8_travel' },
          { b: 'ex', id: 'u8l2a', title: 't.comp', inst: 'i.choose', items: [
            M('What is the topic sentence of the paragraph?', ['Travelling with a circus can be dangerous if people are not careful.', 'Every day the trucks drive for many hours.', 'The safety rules are strict.', 'During the night, the drivers sleep.'], 0, 'It is the first sentence.', 'The first sentence introduces the idea: travelling can be dangerous.'),
            M('How often do the drivers take a break?', ['Every hour', 'Every three hours', 'Every day', 'Every week'], 1, 'Sentence 3.', '"… take a break every three hours."'),
            M('Why do they check the trucks before every trip?', ['A small problem can damage the whole vehicle.', 'The trucks are very old.', 'The roads are empty.', 'It is a game.'], 0, 'Sentence 4.', '"… because a small problem can damage the whole vehicle."'),
            TF('Only one team drives the trucks.', 'F', 'Sentence 5.', 'A second team takes over during the night.'),
            S('Which sentence ends the paragraph? Write the last three words.', [['protect everybody on the tour', 'everybody on the tour', 'on the tour']], 'The safety rules … protect everybody on the tour.', 'Look at the last sentence.', 'protect everybody on the tour', { open: true })
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'topicsent' },
          { b: 'ex', id: 'u8l2b', title: 't.rules', inst: 'i.choose', items: [
            M('Which is the best topic sentence for a paragraph about food on tour?', ['Food is food.', 'Healthy food gives circus artists the energy they need.', 'Today I ate rice at one o\'clock.', 'The cook has a red hat.'], 1, 'Not too general, not too specific.', 'It names the topic AND says something about it.'),
            M('Which topic sentence is too general?', ['Sleep is good.', 'Artists need eight hours of sleep before a big show.', 'Sleep helps the body and the brain to recover.', 'A short sleep after lunch gives energy.'], 0, 'It does not say what exactly about sleep.', '"Sleep is good." says nothing specific.'),
            M('Which topic sentence is too specific?', ['I woke up at 6:30 this morning.', 'A good morning routine gives you energy.', 'Mornings are important for designers.', 'Morning habits help me to work well.'], 0, 'It is only one small detail.', 'One small fact is not an idea for a whole paragraph.'),
            M('"Staying healthy is very important for a circus artist." What is the controlling idea?', ['is very important for a circus artist', 'Staying', 'a circus', 'healthy is'], 0, 'The controlling idea says what you will write about the topic.', 'Topic: staying healthy. Controlling idea: it is very important for a circus artist.', { lvl: 'B1' })
          ] },
          { b: 'ex', id: 'u8l2c', title: 't.rules', inst: 'i.pick', items: [
            PK('Which sentence does NOT belong in a paragraph about travelling safely?', ['Drivers take a break every three hours.', 'They check the trucks before every trip.', 'My favourite colour is purple.', 'Rules protect everybody on the tour.'], [2], 'Look for the sentence about a different topic.', 'Every sentence must support the topic sentence. The colour sentence is off topic.')
          ] }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u8l2e', title: 't.vocab', inst: 'i.gap', items: [
            G('A car ___ can hurt people and damage vehicles.', ['accident'], 'Something bad that happens by mistake.', 'accident'),
            G('The road is full of ___ at five o\'clock. There are too many cars.', ['traffic'], 'Cars, trucks and buses.', 'traffic'),
            G('Be careful! There is ___ near the edge of the roof.', ['danger'], 'The chance of something bad.', 'danger'),
            G('The rain can ___ the paintings if we leave them outside.', ['damage'], 'To harm something.', 'damage'),
            G('A ___ person waits calmly and doesn\'t get angry.', ['patient'], 'Calm when you wait.', 'patient'),
            G('Please don\'t ___ me. I\'m trying to finish my work.', ['bother', 'disturb'], 'To disturb someone.', 'bother')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u8l2w', title: 't.write', inst: 'i.write', items: [
            W('Write a topic sentence for each topic: 1) eating well, 2) sleeping enough, 3) driving safely.', {
              min: 20, must: [['\\b(eat|eating|food)\\b', 'eating'], ['\\b(sleep|sleeping|rest)\\b', 'sleeping'], ['\\b(driv|road|truck|car|safe)', 'driving'], ['[.!][\\s\\S]*[.!][\\s\\S]*[.!]', 'Three sentences']],
              model: 'Eating well gives artists the energy to perform. Enough sleep helps the body and the brain to recover. Safe driving protects everybody on the road.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 8.3 ───────────── */
    {
      id: 'u8l3', img: 'fruit', mins: 55,
      title: L('Supporting sentences and order', 'الجمل الداعمة والترتيب', '支持句与顺序'),
      focus: L('Linking words; putting sentences in order; examples', 'كلمات الربط؛ ترتيب الجمل؛ الأمثلة', '连接词；句子排序；举例'),
      stages: [
        { k: 'warm', blocks: [
          IMG('fruit', 'A healthy breakfast gives energy.', 'center 50%'),
          { b: 'discuss', id: 'u8l3d', qs: ['What do you eat for breakfast? Is it healthy?', 'Which food from your culture do you like most? How does it taste?', 'What do you celebrate with special food?'] },
          { b: 'vocab', items: ['amazing', 'extremely', 'taste', 'fan', 'culture', 'celebrate'] }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u8l3a', title: 't.vocab', inst: 'i.gap', items: [
            G('This mango tastes ___ sweet. I love it!', ['extremely'], 'Very, very.', 'extremely'),
            G('The ___ of this soup is spicy and fresh.', ['taste'], 'The flavour.', 'taste'),
            G('The view from the mountain was ___!', ['amazing'], 'Very surprising and very good.', 'amazing'),
            G('Every country has its own ___: food, music and traditions.', ['culture'], 'Ideas, customs and art of a group.', 'culture'),
            G('I am a big ___ of that band. I have all their songs.', ['fan'], 'Someone who loves it.', 'fan'),
            G('In my country we ___ the new year with a big dinner.', ['celebrate'], 'To do something special for a happy day.', 'celebrate')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'writelink' },
          { b: 'ex', id: 'u8l3b', title: 't.grammar', inst: 'i.gap', items: [
            G('___, I wake up at six and drink water. (the first thing)', ['first', 'first of all'], 'The first step.', 'First, …'),
            G('___, I stretch for ten minutes. (the next thing)', ['next', 'then', 'after that'], 'The step after the first.', 'Next, …'),
            G('Fruit is a good snack. ___, it is cheap. (one more reason)', ['also', 'in addition', 'besides'], 'Add another reason.', 'Also, …'),
            G('Many foods give energy. ___, rice and bananas are very good. (an example)', ['for example', 'for instance'], 'Give an example.', 'For example, …'),
            G('___, I walk to the studio. (the last step)', ['finally', 'last', 'lastly'], 'The last step.', 'Finally, …')
          ] },
          { b: 'ex', id: 'u8l3c', title: 't.seq', inst: 'i.seq', items: [
            { t: 'seq', a: ['I have a simple morning routine that gives me energy.', 'First, I wake up at six and drink a glass of water.', 'Next, I stretch for ten minutes.', 'Then I eat a healthy breakfast.', 'After that, I check my plan for the day.', 'Finally, I walk to the studio.'], h: 'The topic sentence comes first. Then follow the linking words: First, Next, Then, After that, Finally.', x: 'topic sentence → First → Next → Then → After that → Finally' }
          ] },
          { b: 'ex', id: 'u8l3e', title: 't.grammar', inst: 'i.choose', items: [
            M('Which linking word introduces an example?', ['For example,', 'Finally,', 'Next,', 'First,'], 0, 'Think: "such as".', 'For example, …'),
            M('Which linking word adds one more reason?', ['In addition,', 'First,', 'For example,', 'Finally,'], 0, 'It means "and also".', 'In addition, …'),
            M('Which sentence uses a comma correctly after the linking word?', ['Next I stretch.', 'Next, I stretch.', 'Next I, stretch.', 'Next; I stretch.'], 1, 'A comma goes after First, Next, Then, Finally.', 'Next, I stretch.'),
            O('First, I wake up at six.', 'Linking word + comma + subject + verb.', 'First, I wake up at six.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u8l3s', prompt: 'Tell your partner your morning routine in four sentences. Use First, Next, Then and Finally. Your partner counts the linking words.' },
          { b: 'ex', id: 'u8l3w', title: 't.write', inst: 'i.write', items: [
            W('Here is a topic sentence: "Fruit is a good snack for artists." Add three supporting sentences with linking words (First, Also, For example, In addition …).', {
              min: 20, must: [['\\b(first|also|for example|in addition|next|then|finally)\\b', 'a linking word'], ['\\b(fruit|banana|apple|mango|energy|sweet|healthy|cheap)\\b', 'about the topic: fruit'], ['[.!][\\s\\S]*[.!][\\s\\S]*[.!]', 'Three sentences']],
              model: 'First, fruit gives the body quick energy. Also, it is cheap and easy to carry. For example, a banana is the perfect snack before a show.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 8.4 ───────────── */
    {
      id: 'u8l4', img: 'desk', mins: 55,
      title: L('Titles and endings', 'العناوين والخاتمة', '标题与结尾'),
      focus: L('Titles; concluding sentences; editing checklist', 'العناوين؛ الجمل الختامية؛ قائمة التدقيق', '标题；结尾句；修改清单'),
      stages: [
        { k: 'listen', blocks: [
          IMG('desk', 'A designer\'s desk: checking and editing.', 'center 45%'),
          { b: 'text', md: 'Maya wants Omar to check her paragraph. Listen: what does he check, and what must she fix?' },
          { b: 'audio', id: 'd:u8_edit' },
          { b: 'ex', id: 'u8l4a', title: 't.listen', inst: 'i.listen', items: [
            M('What does Omar check first?', ['The title', 'The topic sentence', 'The ending', 'The spelling'], 0, 'He asks: "is there a title?"', 'The title.'),
            M('What is wrong with Maya\'s title?', ['It has no capital letters.', 'It is too long.', 'It has a full stop.', 'It has no title.'], 0, 'Omar asks about capital letters.', 'She wrote everything in small letters.'),
            M('What is Maya\'s topic sentence?', ['I love my job because every day is different.', 'My sister has a red car.', 'That is why I love my job.', 'Every day is the same.'], 0, 'Omar asks: "what is your topic sentence?"', 'I love my job because every day is different.'),
            M('Which sentence does not belong?', ['My sister has a red car.', 'Every day is different.', 'I meet new people.', 'I learn new skills.'], 0, 'Omar says: "That doesn\'t belong here."', '"My sister has a red car."'),
            TF('Maya already has a concluding sentence.', 'F', 'Omar says "You need a concluding sentence."', 'She still needs to write the ending.'),
            M('Which concluding sentence does Omar suggest?', ['That is why I love my job.', 'First, I love my job.', 'My job is a red car.', 'Next, I go home.'], 0, 'Last lines.', '"That is why I love my job."')
          ] }
        ] },
        { k: 'vocab', blocks: [
          { b: 'vocab', items: ['compete', 'connect', 'dream', 'during', 'explain', 'explore', 'organized'] },
          { b: 'ex', id: 'u8l4b', title: 't.vocab', inst: 'i.gap', items: [
            G('Many artists ___ in the big festival every year.', ['compete'], 'To try to win.', 'compete'),
            G('Wi-Fi lets us ___ our phones to the internet.', ['connect'], 'To join.', 'connect'),
            G('My ___ is to design posters for a big theatre.', ['dream'], 'Something you hope to do one day.', 'dream'),
            G('Please don\'t talk ___ the show.', ['during'], 'While the show is happening.', 'during'),
            G('Can you ___ the rule again? I don\'t understand.', ['explain'], 'To make it clear.', 'explain'),
            G('We want to ___ the old part of the city on our free day.', ['explore'], 'To travel around and learn.', 'explore'),
            G('She is very ___. Her desk is always tidy and her plans are clear.', ['organized', 'organised'], 'Everything is in the right place.', 'organized')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'titles' },
          { b: 'ex', id: 'u8l4c', title: 't.rules', inst: 'i.choose', items: [
            M('Which title is correct?', ['staying healthy on tour', 'Staying Healthy on Tour', 'Staying healthy on tour.', 'STAYING HEALTHY ON TOUR'], 1, 'Capital letters for the important words, and no full stop.', 'Staying Healthy on Tour'),
            M('Which is a good concluding sentence for a paragraph about sleep?', ['That is why sleep is important for everyone.', 'I like pizza.', 'Next, I eat breakfast.', 'First, go to bed.'], 0, 'It finishes the idea.', 'That is why sleep is important for everyone.'),
            TF('A title ends with a full stop.', 'F', 'A title is not a sentence.', 'No full stop after a title.'),
            M('Which phrase can begin a concluding sentence?', ['For these reasons,', 'First,', 'For example,', 'Next,'], 0, 'It sums up the ideas.', 'For these reasons, …'),
            M('Find the mistake: "My Day At The Big Top." (a title)', ['It has a full stop.', 'It has too many words.', 'It has no capital letters.', 'It has no verb.'], 0, 'Titles have no end punctuation.', 'Remove the full stop.', { lvl: 'B1' })
          ] },
          { b: 'ex', id: 'u8l4d', title: 't.rules', inst: 'i.pick', items: [
            PK('Editing checklist: which things should you check in your paragraph?', ['a title with capital letters', 'a clear topic sentence', 'sentences that do not belong', 'a concluding sentence', 'the colour of your pen', 'capital letters and full stops'], [0, 1, 2, 3, 5], 'Think about all the lessons this week.', 'Check the title, the topic sentence, off-topic sentences, the ending and capitals + full stops.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u8l4w', title: 't.write', inst: 'i.write', items: [
            W('Write a title and a concluding sentence for a paragraph about "Staying healthy as a designer". Put the title on the first line.', {
              min: 12, must: [['^[A-Z]', 'The title starts with a capital letter', 'cs'], ['\\b(that is why|for these reasons|in conclusion|so)\\b', 'a concluding phrase'], ['\\b(healthy|designer|habits|energy|sleep)\\b', 'about the topic']],
              model: 'Staying Healthy as a Designer\nFor these reasons, healthy habits help a designer to be creative and careful.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 8.5 ───────────── */
    {
      id: 'u8l5', img: 'desk', mins: 60,
      title: L('Tour Book page 4: Staying healthy', 'صفحة 4 من كتاب الجولة: الحفاظ على الصحة', '巡演手册第 4 页：保持健康'),
      focus: L('Project: write a paragraph with a title; review and checkpoint', 'مشروع: اكتب فقرة بعنوان؛ مراجعة واختبار قصير', '项目：写一段带标题的短文；复习与小测'),
      stages: [
        { k: 'mission', blocks: [
          { b: 'text', md: '**Tour Book page 4: staying healthy.** Write a paragraph (7 to 9 sentences) with a title. Choose: **Staying Healthy as a Designer**, or a topic of your own. Read the model, then plan: a topic sentence, three or four supporting sentences with linking words, and a concluding sentence.' },
          { b: 'read', id: 'u8_model' },
          { b: 'text', md: '**Editing checklist.** ☐ A title with capital letters, no full stop · ☐ A clear topic sentence · ☐ Every sentence is about one idea · ☐ Linking words: First, Next, Also, For example · ☐ A concluding sentence · ☐ A capital letter at the start and a full stop at the end of every sentence.' },
          { b: 'ex', id: 'u8l5w', title: 't.write', inst: 'i.write', items: [
            W('Write your paragraph. Put the title on the first line, then write 7 to 9 sentences.', {
              min: 70, tb: 8,
              must: [['(\\.[^.]*){7}', 'At least seven sentences'], ['\\b(first|next|also|in addition|for example|then|finally)\\b', 'a linking word'], ['\\b(for these reasons|in conclusion|that is why|so)\\b', 'a concluding phrase'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['[.!]\\s*$', 'Ends with a full stop', 'cs']],
              model: 'Staying Healthy as a Designer\nDesigners need healthy habits because they work for many hours at a desk. First, they should sit well and take a break every hour. Next, they should drink water and eat fruit instead of sweets. Also, they need seven or eight hours of sleep, so they can think clearly. For example, a tired designer can make many mistakes with colours and sizes. In addition, a short walk gives new ideas. For these reasons, healthy habits make a designer more creative and more careful.'
            })
          ] },
          { b: 'speak', id: 'u8l5s', prompt: 'Read your paragraph aloud. Your partner listens for the topic sentence and the concluding sentence and says them back. Then swap.' }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u8l5a', title: 't.review', inst: 'i.mixed', items: [
            M('A paragraph has ___ main idea(s).', ['one', 'two', 'many', 'no'], 0, 'Lesson 1.', 'one'),
            M('The sentence that introduces the idea is the ___ sentence.', ['topic', 'concluding', 'supporting', 'title'], 0, 'It comes first.', 'topic'),
            M('Which word begins a concluding sentence?', ['For these reasons,', 'First,', 'Next,', 'Then'], 0, 'It sums up.', 'For these reasons,'),
            G('___, I wake up at six. (first step)', ['first', 'first of all'], 'The beginning.', 'First'),
            G('Fruit is cheap. ___, it gives energy. (one more reason)', ['also', 'in addition'], 'And also.', 'Also / In addition'),
            M('Which title is correct?', ['My Day at the Big Top', 'my day at the big top', 'My Day at the Big Top.', 'MY DAY AT THE BIG TOP.'], 0, 'Capital letters, no full stop.', 'My Day at the Big Top'),
            PK('Which sentence does not belong in a paragraph about sleep?', ['Sleep helps the brain to rest.', 'Tired people make mistakes.', 'My cousin has a new phone.', 'Eight hours is a good amount.'], [2], 'Find the off-topic idea.', 'The phone sentence is off topic.'),
            G('Wi-Fi helps us ___ our phones to the internet.', ['connect'], 'To join.', 'connect'),
            M('"I have a simple routine." This is a ___ sentence.', ['topic', 'title', 'question', 'concluding'], 0, 'It introduces the idea.', 'topic'),
            M('Be ___! The floor is wet.', ['careful', 'comfortable', 'organized', 'amazing'], 0, 'A warning.', 'careful'),
            M('The weather can ___ the equipment. It is very wet.', ['damage', 'celebrate', 'relax', 'explore'], 0, 'To harm.', 'damage'),
            M('Which sentence is the best topic sentence?', ['Exercise is good for designers because it gives them energy and new ideas.', 'Exercise.', 'I ran 5 km on Tuesday.', 'Exercise, sleep and food.'], 0, 'A topic AND an idea about it.', 'The first one.', { lvl: 'B1' })
          ] },
          { b: 'ex', id: 'u8l5b', title: 't.listen', inst: 'i.dict', items: [
            D('First, artists need enough sleep.', 'Five words.'),
            D('That is why I love my job.', 'Seven words.'),
            D('Every sentence must support the topic.', 'Six words.')
          ] }
        ] },
        { k: 'check', blocks: [
          IMG('fruit', 'Look at the picture and answer.', 'center 50%', { ratio: '4/3' }),
          { b: 'text', md: '**Exam-style task.** Look at the picture. Complete the sentences, answer the questions, then write two sentences of your own.' },
          { b: 'ex', id: 'u8l5c', title: 't.exam', inst: 'i.short', items: [
            S('Complete: There is a bowl of ___ on the table.', [['fruit', 'food', 'breakfast']], 'fruit / food', 'What is in the bowl?', 'fruit / breakfast', { open: true }),
            S('What colour are the grapes?', [['green']], 'green', 'Look at the top right of the picture.', 'green', { open: true }),
            S('Is this a healthy breakfast? Why?', [['yes'], ['fruit', 'healthy', 'energy', 'vegetable', 'good', 'avocado', 'bread']], 'Yes, it is. It has fruit.', 'Say yes or no, then give a reason with because.', 'Yes, because it has fruit and bread.', { open: true }),
            S('Where is the orange juice?', [['left', 'top']], 'It is on the left.', 'Look at the top left.', 'on the left / at the top left', { open: true })
          ] },
          { b: 'ex', id: 'u8l5x', title: 't.write', inst: 'i.write', items: [
            W('Now write two sentences about the picture. Use a capital letter at the start and a full stop at the end of each sentence.', {
              min: 10, must: [['\\b(is|are|has|have|there is|there are)\\b', 'A verb: is, are, has, have …'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['\\.\\s*$', 'Ends with a full stop', 'cs']],
              model: 'There is a bowl of fruit and bread on the table. It looks like a healthy breakfast.'
            })
          ] }
        ] }
      ]
    }
  ]
});
