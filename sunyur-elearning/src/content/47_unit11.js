/* UNIT 11 — STORIES (Week 11)
   Book links: Oxford Discover 1, Units 10–11 (traditional tale and its retelling, what happened, what people did)
   and Great Writing 1, Unit 4 (writing about the past; telling events in order).
   Traditional tale retold in new words; the farmer story is original. All texts re-authored for adult A2–B1 learners. */

SY.passages.u11_soup = {
  title: 'Stone soup',
  paras: [
    'Long ago, a hungry traveller walked into a small village. He knocked on many doors and asked for food, but everybody said, "No. We don\'t have any food." They were afraid, and they closed their doors.',
    'The traveller sat down in the village square. He made a fire, filled a big pot with water and put a round, clean stone in it. A woman looked out of her window. "What are you making?" she asked. "Stone soup," he said. "It is delicious, but it needs a little salt."',
    'The woman brought some salt. Then a man brought carrots, a girl brought potatoes, and the baker brought onions and bread. One by one, the villagers came to the square, and every person added something to the pot.',
    'After an hour, the soup smelled wonderful. The traveller took out the stone, and everyone sat down together. They ate and talked and laughed all evening.',
    'The villagers were happy. "We had very little food," they said, "but together we made a feast." The traveller smiled. The real secret of the soup was not the stone. It was sharing.'
  ]
};

SY.passages.u11_farmer = {
  title: 'The farmer and the hat',
  paras: [
    'Mr Hamid was a farmer in a small village by the sea. Every morning he got up at five o\'clock, ate some rice and fish, and walked to his rice field. He always wore the same old straw hat. It was a very old hat, with a hole at the top.',
    'One hot afternoon, a strong wind came, and the hat flew away. Mr Hamid ran after it, but it was too fast. The hat went over the fence, across the road and into the river. He was very sad. "That was my grandfather\'s hat," he said.',
    'The next day, a boy came to the field. He had the hat in his hands. "I found it in the river," he said. "It was wet, so I put it in the sun. Then I fixed the hole." Mr Hamid could not believe it. The hole was gone!',
    'Mr Hamid wanted to give the boy some money, but the boy said no. "I only want to learn about rice," he said. So Mr Hamid taught him. Every afternoon, the boy came to the field, and the two of them worked together.',
    'A year later, the boy had his own small field. The first rice that he grew was for Mr Hamid. And the old farmer wore his hat again, and this time there was a little flower in it.'
  ]
};

SY.passages.u11_model = {
  title: 'Model story: The lost costume',
  paras: [
    'One evening, Maya was getting ready for the show when she saw that her costume was not in her bag. First, she looked in the dressing room, but she only found a red hat. Then she asked the crew, but nobody had it.',
    'Finally, Omar ran in with a big bag. "I\'m sorry," he said. "Your costume was in my bag by mistake." Everybody laughed, and the show started on time.'
  ]
};

SY.dialogues.u11_weekend = {
  title: 'What did you do at the weekend?',
  cast: { P: ['Priya', 'f2'], O: ['Omar', 'm'] },
  lines: [
    ['P', 'Hi Omar! Did you have a good weekend?'],
    ['O', 'Yes, I did. On Saturday, I went to the beach with my cousins.'],
    ['P', 'Nice! What did you do there?'],
    ['O', 'We swam, played football and ate fish and rice. And you?'],
    ['P', 'I didn\'t go out. I stayed at home and finished my poster.'],
    ['O', 'Did you finish it?'],
    ['P', 'Yes! I sent it to Maya on Sunday night.'],
    ['O', 'Great. Did she like it?'],
    ['P', 'She said it was wonderful.']
  ]
};

SY.dialogues.u11_alibi = {
  title: 'Who ate the cake?',
  cast: { R: ['Rose', 'f2'], O: ['Omar', 'm'], M: ['Maya', 'f'] },
  lines: [
    ['R', 'Somebody ate the last cake in the kitchen at four o\'clock. Omar, what were you doing at four?'],
    ['O', 'I was practising my juggling in the big top. Sam was watching me.'],
    ['R', 'Good. And Maya? What were you doing?'],
    ['M', 'I was working on a poster in the studio. I was listening to music, so I didn\'t hear anything.'],
    ['R', 'Did you see anybody when you were walking to the studio?'],
    ['M', 'Yes. I saw Mr Friendly. He was cooking soup, and he was singing.'],
    ['R', 'So Mr Friendly was busy too. Maya, why is there chocolate on your keyboard?'],
    ['M', 'Oh... well... I was working, and I was very hungry.'],
    ['R', 'Case closed!']
  ]
};

SY.units.push({
  id: 'u11', n: 11, img: 'storybook', pos: 'center 50%', tone: 'cyan',
  title: L('Stories', 'القصص', '故事'),
  tagline: L('Soup from a stone, a farmer and his hat: tell what happened, in order, and write your own story page.', 'حساء من حجر، ومزارع وقبعته: احكِ ما حدث بالترتيب واكتب صفحة قصتك.', '石头汤、农夫和他的帽子：按顺序讲述发生了什么，再写自己的故事页。'),
  tour: L('Story Page', 'صفحة القصة', '故事页'),
  goals: [
    L('Retell a story in order with first, then, next and finally', 'أن تعيد سرد قصة بالترتيب باستخدام first و then و next و finally', '用 first、then、next、finally 按顺序复述故事'),
    L('Use the past simple: regular and irregular verbs, questions and negatives', 'أن تستخدم الماضي البسيط: أفعال منتظمة وغير منتظمة، وأسئلة ونفيًا', '使用一般过去时：规则与不规则动词、疑问句与否定句'),
    L('Use the past continuous with when and while', 'أن تستخدم الماضي المستمر مع when و while', '用 when 和 while 表达过去进行时'),
    L('Tour Book page 7: write a short story', 'صفحة 7 من كتاب الجولة: اكتب قصة قصيرة', '巡演手册第 7 页：写一个短故事')
  ],
  lessons: [
    /* ───────────── 11.1 ───────────── */
    {
      id: 'u11l1', img: 'soup', mins: 55,
      title: L('Once upon a time', 'كان يا ما كان', '很久很久以前'),
      focus: L('A traditional tale; regular past verbs; story order words', 'حكاية تقليدية؛ الأفعال المنتظمة في الماضي؛ كلمات ترتيب القصة', '传统故事；规则动词过去式；故事顺序词'),
      stages: [
        { k: 'warm', blocks: [
          IMG('soup', 'A big pot of soup.', 'center 50%'),
          { b: 'discuss', id: 'u11l1d', qs: ['Do you know a story where people share food? Who told it to you?', 'What story did you like when you were a child? Why?', 'Why do people tell stories? What do stories teach us?'] }
        ] },
        { k: 'vocab', blocks: [
          { b: 'vocab', items: ['traveller', 'village', 'pot', 'fire', 'salt', 'share', 'feast', 'hungry'] },
          { b: 'ex', id: 'u11l1a', title: 't.vocab', inst: 'i.match', items: [
            MT([['traveller', 'a person who goes on a long journey'], ['village', 'a very small town in the country'], ['pot', 'a deep round container for cooking'], ['salt', 'white powder that makes food taste better'], ['feast', 'a very big, special meal'], ['hungry', 'wanting to eat']], 'Read the clues carefully.', 'These words are in the story.')
          ] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u11_soup' },
          { b: 'ex', id: 'u11l1b', title: 't.comp', inst: 'i.choose', items: [
            M('What did the traveller ask the villagers for?', ['Food', 'Money', 'A bed', 'A map'], 0, 'Paragraph 1.', 'He was hungry and asked for food.'),
            M('What did he put in the pot?', ['A stone and water', 'Rice and fish', 'Salt and sugar', 'Only water'], 0, 'Paragraph 2.', 'He put a round, clean stone in a pot of water.'),
            M('What did the woman bring first?', ['Salt', 'Carrots', 'Potatoes', 'Bread'], 0, 'Paragraph 3.', 'The woman brought some salt.'),
            M('How did the villagers feel at the end?', ['Angry', 'Happy', 'Afraid', 'Tired'], 1, 'Last paragraph.', 'The villagers were happy.'),
            TF('The villagers gave the traveller food at the beginning.', 'F', 'Paragraph 1.', 'Everybody said no and closed their doors.'),
            TF('The soup smelled wonderful after an hour.', 'T', 'Paragraph 4.', 'After an hour, the soup smelled wonderful.'),
            M('What is the lesson of the story?', ['Travellers are dangerous.', 'Sharing can make a feast from very little.', 'Stones are good for soup.', 'Cooking is difficult.'], 1, 'Think about the last sentence.', 'The real secret of the soup was sharing.', { lvl: 'B1' })
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'pastreg' },
          { b: 'ex', id: 'u11l1c', title: 't.sounds', inst: 'i.sort', items: [
            ST(['/t/ (as in walked)', '/d/ (as in called)', '/ɪd/ (as in wanted)'], [['walked', 0], ['asked', 0], ['looked', 0], ['called', 1], ['smiled', 1], ['filled', 1], ['wanted', 2], ['added', 2], ['needed', 2]], 'Listen to the sound at the end. After t or d you hear an extra syllable.', 'After t / d: /ɪd/. After voiceless sounds (k, p, s): /t/. After voiced sounds: /d/.')
          ] },
          { b: 'ex', id: 'u11l1e', title: 't.grammar', inst: 'i.gap', items: [
            G('stop → ___ (double the p)', ['stopped'], 'One vowel + one consonant: double it.', 'stopped'),
            G('study → ___ (y → ied)', ['studied'], 'Consonant + y: change y to ied.', 'studied'),
            G('smile → ___ (just add d)', ['smiled'], 'The verb already ends in e.', 'smiled'),
            G('carry → ___', ['carried'], 'Consonant + y.', 'carried'),
            G('The villagers ___ the soup together. (enjoy)', ['enjoyed'], 'Vowel + y: just add ed.', 'enjoyed')
          ] },
          { b: 'ex', id: 'u11l1f', title: 't.sounds', inst: 'i.hear', items: [
            M('Is it present or past? Listen.', ['Present', 'Past'], 0, 'Is there a past ending?', 'walks = present.', { say: 'He walks into the village.' }),
            M('Is it present or past? Listen.', ['Present', 'Past'], 1, 'Listen for -ed at the end.', 'walked = past.', { say: 'He walked into the village.' }),
            M('Is it present or past? Listen.', ['Present', 'Past'], 0, 'asks = present.', 'asks = present.', { say: 'She asks for some food.' }),
            M('Is it present or past? Listen.', ['Present', 'Past'], 1, 'closed = past.', 'closed = past.', { say: 'They closed their doors.' }),
            M('Is it present or past? Listen.', ['Present', 'Past'], 0, 'smells = present.', 'smells = present.', { say: 'The soup smells wonderful.' })
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'grammar', key: 'storyseq' },
          { b: 'speak', id: 'u11l1s', prompt: 'Retell the story of Stone Soup with a partner. Take turns: each person says one sentence. Use first, then, next, after that and finally. Do not look at the text!' },
          { b: 'ex', id: 'u11l1w', title: 't.write', inst: 'i.write', items: [
            W('Retell the story in four sentences. Use first, then (or next) and finally. Use the past simple.', {
              min: 25, must: [['\\bfirst\\b', '"First"'], ['\\b(then|next|after that)\\b', '"Then", "Next" or "After that"'], ['\\bfinally\\b', '"Finally"'], ['\\b\\w+ed\\b|\\b(was|were|went|made|put|came|took|ate|had|said|brought|sat)\\b', 'past tense verbs']],
              model: 'First, a hungry traveller walked into a village. Then he put a stone in a pot of water. Next, the villagers brought salt, carrots and potatoes. Finally, everyone ate the soup together.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 11.2 ───────────── */
    {
      id: 'u11l2', img: 'sharing', mins: 55,
      title: L('What did you do?', 'ماذا فعلت؟', '你做了什么？'),
      focus: L('Irregular past verbs; did / didn\'t; time expressions', 'الأفعال الشاذة في الماضي؛ did / didn\'t؛ تعابير الزمن', '不规则动词过去式；did / didn\'t；时间表达'),
      stages: [
        { k: 'vocab', blocks: [
          IMG('sharing', 'A big meal shared by friends.', 'center 50%'),
          { b: 'vocab', items: ['weekend', 'yesterday', 'ago', 'later', 'finish', 'stay', 'send', 'visit'] },
          { b: 'ex', id: 'u11l2a', title: 't.vocab', inst: 'i.gap', items: [
            G('On ___ I do not go to class. I stay at home.', ['weekends', 'the weekend', 'saturday', 'sunday'], 'Saturday and Sunday.', 'the weekend', { open: true }),
            G('We went to the beach two days ___.', ['ago'], 'Time before now.', 'two days ago'),
            G('I ___ my poster last night. (finish)', ['finished'], 'Regular past.', 'finished'),
            G('She ___ the poster to Maya. (send)', ['sent'], 'Irregular: send → sent.', 'sent')
          ] }
        ] },
        { k: 'listen', blocks: [
          { b: 'text', md: 'Priya and Omar talk about their weekend. Listen, then answer.' },
          { b: 'audio', id: 'd:u11_weekend' },
          { b: 'ex', id: 'u11l2b', title: 't.listen', inst: 'i.listen', items: [
            M('Where did Omar go on Saturday?', ['To the beach', 'To the market', 'To the mountains', 'To work'], 0, 'Listen to his first answer.', 'He went to the beach.'),
            M('Who did he go with?', ['His cousins', 'His teacher', 'His sister', 'His classmates'], 0, 'Listen to "with …".', 'With his cousins.'),
            M('What did they do there?', ['They swam, played football and ate fish and rice.', 'They worked.', 'They slept all day.', 'They painted a picture.'], 0, 'Listen to the three verbs.', 'They swam, played football and ate fish and rice.'),
            M('What did Priya do at the weekend?', ['She stayed at home and finished her poster.', 'She went to the beach.', 'She visited her cousins.', 'She cooked dinner.'], 0, 'She did not go out.', 'She stayed at home and finished her poster.'),
            TF('Priya sent the poster to Maya on Sunday night.', 'T', 'Listen to the day.', 'I sent it to Maya on Sunday night.'),
            M('What did Maya say about the poster?', ['It was wonderful.', 'It was too small.', 'It was late.', 'It was difficult.'], 0, 'The last line.', 'She said it was wonderful.')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'pastirreg' },
          { b: 'ex', id: 'u11l2c', title: 't.words', inst: 'i.match', items: [
            MT([['go', 'went'], ['see', 'saw'], ['make', 'made'], ['eat', 'ate'], ['take', 'took'], ['give', 'gave']], 'These verbs change completely.', 'Learn them in groups.')
          ] },
          { b: 'ex', id: 'u11l2d', title: 't.grammar', inst: 'i.gap', items: [
            G('Yesterday I ___ to the market. (go)', ['went'], 'go → went.', 'went'),
            G('We ___ rice and fish for lunch. (eat)', ['ate'], 'eat → ate.', 'ate'),
            G('He ___ a lot of photos. (take)', ['took'], 'take → took.', 'took'),
            G('They ___ home late. (come)', ['came'], 'come → came.', 'came'),
            G('I ___ a big breakfast. (have)', ['had'], 'have → had.', 'had'),
            G('She ___ hello and smiled. (say)', ['said'], 'say → said.', 'said')
          ] },
          { b: 'grammar', key: 'pastq' },
          { b: 'ex', id: 'u11l2e', title: 't.grammar', inst: 'i.choose', items: [
            M('___ you go to the beach?', ['Do', 'Did', 'Are', 'Does'], 1, 'A question about the past.', 'Did you go …?'),
            M('I ___ go out. I stayed at home.', ['didn\'t', 'don\'t', 'wasn\'t', 'not'], 0, 'Negative, past.', 'I didn\'t go out.'),
            M('What ___ she do on Sunday?', ['did', 'does', 'do', 'was'], 0, 'A wh-question about the past.', 'What did she do?'),
            M('Choose the correct sentence.', ['Did she went home?', 'Did she go home?', 'Did she goed home?', 'Was she go home?'], 1, 'After did, use the base verb.', 'Did she go home?'),
            M('Choose the correct sentence.', ['I didn\'t saw the show.', 'I didn\'t see the show.', 'I not saw the show.', 'I don\'t saw the show.'], 1, 'After didn\'t, use the base verb.', 'I didn\'t see the show.'),
            M('Which word goes with the past simple?', ['yesterday', 'tomorrow', 'next week', 'every day'], 0, 'It is finished.', 'yesterday')
          ] },
          { b: 'ex', id: 'u11l2f', title: 't.words', inst: 'i.order', items: [
            O('What did you do at the weekend?', 'Question word, did, subject, base verb.', 'What did you do at the weekend?'),
            O('We went to the beach two days ago.', 'Time expression at the end.', 'We went to the beach two days ago.'),
            O('I didn\'t go out on Saturday.', 'Subject + didn\'t + verb.', 'I didn\'t go out on Saturday.')
          ] }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u11l2g', title: 't.listen', inst: 'i.dict', items: [
            D('We went to the beach yesterday.', 'Six words.'),
            D('I didn\'t go out on Saturday.', 'Six words.'),
            D('She sent the poster two days ago.', 'Seven words.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u11l2s', prompt: 'Interview your partner about last weekend. Ask five questions with "Did you …?" and "What did you do …?" Then tell the class one interesting thing your partner did.' },
          { b: 'ex', id: 'u11l2w', title: 't.write', inst: 'i.write', items: [
            W('Write three or four sentences about last weekend. Use two irregular past verbs and one time expression (yesterday, ago, last …, on Saturday).', {
              min: 18, must: [['\\b(went|saw|made|ate|took|gave|came|had|said|sent|got|did|drank|wrote|met|bought)\\b', 'an irregular past verb'], ['\\b(yesterday|ago|last|on saturday|on sunday|on friday)\\b', 'a time expression'], ['[.!][\\s\\S]*[.!][\\s\\S]*[.!]', 'Three sentences']],
              model: 'Last Saturday, I went to the mall with my friends. We ate lunch and saw a film. Two days ago, I finished my project.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 11.3 ───────────── */
    {
      id: 'u11l3', img: 'farmer', mins: 55,
      title: L('The farmer and the hat', 'المزارع والقبعة', '农夫和帽子'),
      focus: L('A story from beginning to end; setting, problem, solution', 'قصة من البداية إلى النهاية؛ المكان والمشكلة والحل', '完整的故事；场景、问题、解决'),
      stages: [
        { k: 'warm', blocks: [
          IMG('farmer', 'A farmer in a rice field.', 'center 45%'),
          { b: 'discuss', id: 'u11l3d', qs: ['What is the farmer wearing? Why do farmers wear hats like this?', 'Have you ever lost something that you loved? What happened?', 'Is there something old in your family that is important to you?'] },
          { b: 'vocab', items: ['farmer', 'field', 'straw', 'fence', 'river', 'grandfather', 'fix', 'wind'] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u11_farmer' },
          { b: 'ex', id: 'u11l3a', title: 't.comp', inst: 'i.choose', items: [
            M('What did Mr Hamid always wear?', ['A straw hat', 'A red cap', 'Glasses', 'A scarf'], 0, 'Paragraph 1.', 'He always wore the same old straw hat.'),
            M('What happened one hot afternoon?', ['The hat flew away in the wind.', 'It started to rain.', 'The boy arrived.', 'The river dried up.'], 0, 'Paragraph 2.', 'A strong wind came, and the hat flew away.'),
            M('Where did the hat go?', ['Into the river', 'Into the sea', 'Onto the roof', 'Into a tree'], 0, 'Paragraph 2.', 'Over the fence, across the road and into the river.'),
            M('Who found the hat?', ['A boy', 'A farmer', 'A teacher', 'His wife'], 0, 'Paragraph 3.', 'A boy came to the field with the hat.'),
            M('What did the boy do to the hat?', ['He fixed the hole.', 'He painted it.', 'He sold it.', 'He lost it again.'], 0, 'Paragraph 3.', 'Then I fixed the hole.'),
            TF('Mr Hamid gave the boy some money.', 'F', 'Paragraph 4.', 'The boy said no.'),
            TF('The boy wanted to learn about rice.', 'T', 'Paragraph 4.', '"I only want to learn about rice."'),
            M('What is the main idea of the story?', ['A kind act can start a friendship.', 'Hats are expensive.', 'Rivers are dangerous.', 'Farming is easy.'], 0, 'Think about the boy and Mr Hamid.', 'Kindness started a friendship.', { lvl: 'B1' })
          ] },
          { b: 'ex', id: 'u11l3b', title: 't.seq', inst: 'i.seq', items: [
            { t: 'seq', a: ['The wind blew the hat away.', 'The hat fell into the river.', 'A boy found the hat and fixed it.', 'The boy learned to grow rice.'], h: 'Follow the story from the wind to the rice.', x: 'wind → river → boy finds and fixes the hat → boy learns to grow rice' }
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'storyparts' },
          { b: 'ex', id: 'u11l3c', title: 't.words', inst: 'i.match', items: [
            MT([['setting', 'a small village by the sea'], ['character', 'Mr Hamid, the farmer'], ['problem', 'The wind blew the hat into the river.'], ['solution', 'The boy found the hat and fixed it.'], ['ending', 'A year later, the boy had his own field.']], 'Think: where, who, what went wrong, how it was fixed, how it ended.', 'These are the five parts of the story.')
          ] },
          { b: 'ex', id: 'u11l3e', title: 't.words', inst: 'i.sort', items: [
            ST(['beginning', 'middle', 'end'], [['Mr Hamid was a farmer in a small village.', 0], ['He always wore the same old straw hat.', 0], ['A strong wind blew the hat into the river.', 1], ['A boy found the hat and fixed the hole.', 1], ['The boy learned to grow rice.', 2], ['A year later, the farmer wore his hat again.', 2]], 'Beginning: who and where. Middle: the problem and the solution. End: what happened later.', 'Most stories have a beginning, a middle and an end.')
          ] },
          { b: 'ex', id: 'u11l3f', title: 't.grammar', inst: 'i.choose', items: [
            M('One day, a boy found a wallet. ___ he looked inside.', ['First', 'Finally', 'Later', 'Before'], 0, 'This is the first step.', 'First'),
            M('He found a card with an address. ___ he took the wallet to the house.', ['First', 'Then', 'One day', 'Ago'], 1, 'Next step.', 'Then'),
            M('The owner was very happy. ___ she gave the boy a big smile.', ['Finally', 'First', 'Yesterday', 'When'], 0, 'The last step.', 'Finally'),
            M('Choose the best linking word: "He was cooking ___ the phone rang."', ['when', 'because', 'but', 'so'], 0, 'Two actions at the same time.', 'when', { lvl: 'B1' })
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u11l3s', prompt: 'Tell the story of the farmer and the hat to your partner in one minute, in your own words. Use first, then, next and finally. Your partner listens and asks one question.' },
          { b: 'ex', id: 'u11l3w', title: 't.write', inst: 'i.write', items: [
            W('Write four sentences to summarise the story of the hat. Use four different order words: one day, then, next, finally (or a year later).', {
              min: 28, must: [['\\bone day\\b|\\bone hot afternoon\\b|\\bfirst\\b', 'a beginning word: one day / first'], ['\\b(then|next|after that)\\b', 'then / next / after that'], ['\\b(finally|a year later|in the end)\\b', 'an ending word: finally / a year later'], ['\\b\\w+ed\\b|\\b(was|were|went|made|put|came|took|ate|had|said|found|flew|wore|ran)\\b', 'past tense verbs']],
              model: 'One day, a strong wind blew Mr Hamid\'s hat into the river. Then a boy found it and fixed the hole. Next, the boy asked to learn about rice, so Mr Hamid taught him. A year later, the boy had his own field.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 11.4 ───────────── */
    {
      id: 'u11l4', img: 'campfire', mins: 55,
      title: L('What were you doing?', 'ماذا كنت تفعل؟', '你当时在做什么？'),
      focus: L('Past continuous with when and while; a detective game', 'الماضي المستمر مع when و while؛ لعبة المحقق', '过去进行时与 when、while；侦探游戏'),
      stages: [
        { k: 'warm', blocks: [
          IMG('campfire', 'A pot on a campfire: stories are often told around a fire.', 'center 50%'),
          { b: 'discuss', id: 'u11l4d', qs: ['Where were you at eight o\'clock last night? What were you doing?', 'Who was with you?', 'Do you like detective stories? What makes them exciting?'] },
          { b: 'vocab', items: ['detective', 'alibi', 'suspect', 'clue'] }
        ] },
        { k: 'listen', blocks: [
          { b: 'text', md: 'Somebody ate the last cake! The detective asks questions. Listen and think: who ate it?' },
          { b: 'audio', id: 'd:u11_alibi' },
          { b: 'ex', id: 'u11l4a', title: 't.listen', inst: 'i.listen', items: [
            M('What happened in the kitchen?', ['Somebody ate the last cake.', 'Somebody lost a key.', 'There was a fire.', 'The kitchen was closed.'], 0, 'First line.', 'Somebody ate the last cake at four o\'clock.'),
            M('What was Omar doing at four o\'clock?', ['Practising juggling', 'Cooking', 'Sleeping', 'Painting'], 0, 'Listen to his answer.', 'He was practising his juggling.'),
            M('What was Maya doing at four o\'clock?', ['Working on a poster', 'Juggling', 'Eating', 'Singing'], 0, 'Listen to Maya.', 'She was working on a poster in the studio.'),
            M('What was Mr Friendly doing when Maya saw him?', ['Cooking soup and singing', 'Eating cake', 'Sleeping', 'Juggling'], 0, 'Listen to the middle of the dialogue.', 'He was cooking soup, and he was singing.'),
            M('What did the detective see on the keyboard?', ['Chocolate', 'A key', 'A hat', 'A letter'], 0, 'Near the end.', 'There is chocolate on your keyboard.'),
            TF('Maya was very hungry.', 'T', 'Listen to her last answer.', 'I was working, and I was very hungry.')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'pastcont' },
          { b: 'ex', id: 'u11l4b', title: 't.grammar', inst: 'i.choose', items: [
            M('At four o\'clock, Omar ___ his juggling.', ['practised', 'was practising', 'practises', 'is practising'], 1, 'A longer action at a moment in the past.', 'was practising'),
            M('What ___ you doing at nine o\'clock?', ['was', 'were', 'did', 'are'], 1, 'You + were.', 'What were you doing?'),
            M('I ___ working while she was cooking.', ['was', 'were', 'did', 'am'], 0, 'I + was.', 'I was working'),
            M('I ___ the news when the phone rang.', ['watched', 'was watching', 'watch', 'am watching'], 1, 'A longer action; the phone interrupted it.', 'I was watching the news when the phone rang.'),
            M('When Maya ___ to the studio, she saw Mr Friendly.', ['was walking', 'walks', 'walk', 'is walking'], 0, 'The walking was in progress when she saw him.', 'was walking')
          ] },
          { b: 'ex', id: 'u11l4c', title: 't.grammar', inst: 'i.gap', items: [
            G('She ___ to music when I came in. (listen)', ['was listening'], 'She + was + -ing.', 'was listening'),
            G('They ___ football at six o\'clock. (play)', ['were playing'], 'They + were + -ing.', 'were playing'),
            G('I ___ sleeping. I was watching a film. (not)', ["wasn't", 'was not'], 'Negative of was.', "wasn't"),
            G('It was raining ___ we left the house. (when / while)', ['when'], 'A short action interrupted: use when.', 'when', { open: true })
          ] },
          { b: 'ex', id: 'u11l4d2', title: 't.words', inst: 'i.sort', items: [
            ST(['longer action (was / were + -ing)', 'short action (past simple)'], [['was walking', 0], ['saw a snake', 1], ['were eating', 0], ['the phone rang', 1], ['was raining', 0], ['it started to snow', 1]], 'The long action is in progress; the short action interrupts it.', 'I was walking when I saw a snake.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u11l4s', prompt: 'Alibi game. Student A is the detective. Student B says what they were doing at eight o\'clock last night. A asks four questions: "What were you doing?", "Who was with you?", "Where were you?", "What were you wearing?"' },
          { b: 'ex', id: 'u11l4w', title: 't.write', inst: 'i.write', items: [
            W('Write three sentences: what you were doing at eight o\'clock last night, what another person was doing, and one sentence with when or while.', {
              min: 20, must: [['\\b(was|were)\\s+\\w+ing\\b', 'was / were + -ing'], ['\\b(when|while)\\b', '"when" or "while"'], ['[.!][\\s\\S]*[.!][\\s\\S]*[.!]', 'Three sentences']],
              model: 'At eight o\'clock last night, I was studying in my room. My brother was playing a game. While I was studying, the lights went out.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 11.5 ───────────── */
    {
      id: 'u11l5', img: 'storybook', mins: 60,
      title: L('Tour Book page 7: A story page', 'صفحة 7 من كتاب الجولة: صفحة قصة', '巡演手册第 7 页：故事页'),
      focus: L('Project: a short story; review and checkpoint', 'مشروع: قصة قصيرة؛ مراجعة واختبار قصير', '项目：一个短故事；复习与小测'),
      stages: [
        { k: 'mission', blocks: [
          IMG('storybook', 'An open storybook.', 'center 50%'),
          { b: 'text', md: '**Tour Book page 7: your story page.** Write a short story (about 8 sentences) for the tour book. Choose one idea: **The lost costume**, **A surprise on the tour bus**, or **The night the lights went out**. Use order words (first, then, next, finally), at least two irregular past verbs and one **when / while** sentence. Read the model first.' },
          { b: 'read', id: 'u11_model' },
          { b: 'table', id: 'u11plan', title: 'Plan your story', head: ['Part', 'Think about …'], rows: [['Setting', 'where? when?'], ['Characters', 'who is in the story?'], ['Problem', 'what went wrong?'], ['Solution', 'how did they fix it?'], ['Ending', 'how did everybody feel?']] },
          { b: 'ex', id: 'u11l5w', title: 't.write', inst: 'i.write', items: [
            W('Write your story page: a beginning, a problem, a solution and an ending.', {
              min: 50, tb: 11,
              must: [['\\b(first|then|next|after that|later|finally|one day|one evening|one morning)\\b', 'order words'], ['\\b\\w+ed\\b|\\b(was|were|went|saw|made|ate|took|gave|came|had|said|put|ran|found|sent)\\b', 'past tense verbs'], ['\\b(when|while)\\b', '"when" or "while"'], ['^[A-Z]', 'Starts with a capital letter', 'cs']],
              model: 'One evening, Maya was getting ready for the show when she saw that her costume was not in her bag. First, she looked in the dressing room, but she only found a red hat. Then she asked the crew, but nobody had it. Finally, Omar ran in with a big bag. "I\'m sorry," he said. "Your costume was in my bag by mistake." Everybody laughed, and the show started on time.'
            })
          ] },
          { b: 'speak', id: 'u11l5s', prompt: 'Tell your story to a partner in 45 seconds. Your partner retells it in one sentence and says which part they liked best.' }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u11l5a', title: 't.review', inst: 'i.mixed', items: [
            M('The past of "walk" is ___.', ['walk', 'walked', 'walking', 'walkd'], 1, 'Regular verb.', 'walked'),
            M('The past of "go" is ___.', ['goed', 'gone', 'went', 'going'], 2, 'Irregular.', 'went'),
            G('I ___ (eat) rice and fish yesterday.', ['ate'], 'Irregular.', 'ate'),
            M('___ you see the show last night?', ['Do', 'Did', 'Are', 'Does'], 1, 'Past question.', 'Did you see …?'),
            M('She ___ go out on Sunday. She stayed at home.', ['didn\'t', 'doesn\'t', 'wasn\'t', 'isn\'t'], 0, 'Past negative.', 'didn\'t'),
            M('We went to the beach two days ___.', ['ago', 'before', 'last', 'yesterday'], 0, 'Time before now.', 'ago'),
            M('Which word starts a story?', ['Finally', 'Once upon a time', 'In the end', 'Then'], 1, 'The classic opening.', 'Once upon a time'),
            M('Which word ends a story?', ['First', 'Finally', 'One day', 'Next'], 1, 'The last step.', 'Finally'),
            G('At eight o\'clock I ___ (study).', ['was studying'], 'Past continuous.', 'was studying'),
            M('I was walking home ___ it started to rain.', ['when', 'because', 'but', 'so'], 0, 'A short action interrupted the long one.', 'when'),
            M('The problem of the story is the part where ___.', ['something goes wrong', 'the story ends', 'the characters are introduced', 'the title is written'], 0, 'Think: problem.', 'something goes wrong'),
            M('Which sentence is correct?', ['She didn\'t saw him.', 'She didn\'t see him.', 'She not see him.', 'She doesn\'t saw him.'], 1, 'After didn\'t, use the base verb.', 'She didn\'t see him.', { lvl: 'B1' })
          ] },
          { b: 'ex', id: 'u11l5b', title: 't.listen', inst: 'i.dict', items: [
            D('The traveller put a stone in the pot.', 'Eight words.'),
            D('Mr Hamid wore his old straw hat.', 'Seven words.'),
            D('I was working when you called.', 'Six words.')
          ] }
        ] },
        { k: 'check', blocks: [
          IMG('hat', 'Look at the picture and answer.', 'center 55%', { ratio: '4/3' }),
          { b: 'text', md: '**Exam-style task.** Look at the picture. Complete the sentences, answer the questions, then write two sentences of your own.' },
          { b: 'ex', id: 'u11l5c', title: 't.exam', inst: 'i.short', items: [
            S('What are the hats made of?', [['straw']], 'They are made of straw.', 'Think of Mr Hamid\'s hat.', 'straw', { open: true }),
            S('What colour are the hats?', [['beige', 'cream', 'yellow', 'light', 'brown', 'white', 'gold', 'sand', 'natural']], 'They are light brown / cream.', 'Look at the colour of straw.', 'cream / beige / light brown', { open: true }),
            S('Where are the hats?', [['table', 'sofa', 'chair', 'couch', 'room', 'home', 'house']], 'They are on a table.', 'Look at what is under the hats.', 'on a table / in a room', { open: true }),
            S('Which character in our story wore a hat like this?', [['hamid', 'farmer']], 'Mr Hamid, the farmer.', 'Think of the story.', 'Mr Hamid / the farmer', { open: true })
          ] },
          { b: 'ex', id: 'u11l5x', title: 't.write', inst: 'i.write', items: [
            W('Now write two sentences about the picture. Use a capital letter at the start and a full stop at the end of each sentence.', {
              min: 10, must: [['\\b(is|are|has|have|there is|there are)\\b', 'A verb: is, are, has, have …'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['\\.\\s*$', 'Ends with a full stop', 'cs']],
              model: 'There are some old straw hats on a table. The hats are light brown and they look very old.'
            })
          ] }
        ] }
      ]
    }
  ]
});
