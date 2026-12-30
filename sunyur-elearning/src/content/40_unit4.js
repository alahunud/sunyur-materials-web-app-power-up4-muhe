/* UNIT 4 — PRACTICE MAKES PERFECT: a real-life story, perseverance, final mission, review */

SY.passages.u4_story1 = {
  title: 'Born in the Ring — Part 1',
  paras: [
    'Can you imagine living in a circus? Most people can\'t. For me, it is the only home I know.',
    'My name is Anastasia, and I was born in a circus caravan on a cold night between two shows. My parents are trapeze artists. When I was small, I sat at the side of the ring every evening and watched them fly. I had one dream: to stand on that stage with them.',
    "Circus life looks like a holiday, but it follows the clock. In the mornings I had online classes. They started at nine o'clock, and my mother checked my homework every day. I had to do well at school. In the afternoons I trained with my father for hours: first on the trampoline, then on the low trapeze. We stopped at half past seven, when the dinner bell rang.",
    'Every night I wanted to ask him, "When can I perform with you?" But I was afraid of the answer. I was fast and I was strong, but I didn\'t know if I was ready.'
  ]
};

SY.passages.u4_story2 = {
  title: 'Born in the Ring — Part 2',
  paras: [
    'When I was twelve, my father started to teach me a backflip on the trapeze. I couldn\'t do it. For months, I fell into the net ten, twenty, thirty times a day. My father never shouted. He just smiled and said the same three words: "One more time."',
    'One evening I didn\'t want to climb the ladder again. My hands hurt and I felt stupid. My friend Yuri, a young clown, found me behind the tent. He didn\'t say much. He gave me a cup of tea and showed me an old video on his phone. It was me, two years before, falling off the trampoline. "You couldn\'t even jump then," he said. "Look at you now."',
    'So I went back. I practised every day for three more years. Slowly, the backflip changed from terrible to bad, and from bad to good.',
    'Then, last month, it finally happened. After practice my father said quietly, "Saturday. You\'re in the show." I couldn\'t speak. I ran to find Yuri immediately. He laughed and hugged me. "What did I tell you? Practice makes perfect."',
    'On Saturday night, two thousand people watched me fly. I wasn\'t afraid. Now I perform every week. And every morning, before anyone else is awake, I still climb the ladder. One more time.'
  ]
};

SY.passages.u4_grit = {
  title: 'What is perseverance?',
  paras: [
    'Perseverance means that you keep trying when something is difficult. It is not the same as talent. Talent is what you can do today. Perseverance decides what you can do next year.',
    "People with perseverance do three things. First, they practise a little every day, not a lot once a month. Second, they don't give up after a bad day. They ask, \"What can I change tomorrow?\" Third, they accept support. Anastasia didn't learn the backflip alone. Her father taught her, and her friend Yuri helped her when she wanted to stop.",
    'You are learning English in the same way. You couldn\'t read this text a few years ago. You can now.'
  ]
};

SY.passages.u4_present = {
  title: 'Model presentation: my week as a trapeze artist',
  paras: [
    "Good morning, everyone. I'm going to tell you about my week as a trapeze artist.",
    "From Monday to Saturday I wake up at half past six, and I have breakfast at seven o'clock. I always warm up at half past eight. First I stretch, and then I skip for ten minutes.",
    "I practise on Tuesdays and Thursdays at nine o'clock. I climb, jump and catch. I mustn't practise alone, so my partner is always with me.",
    'I have lunch at half past twelve and dinner at half past six, before the evening show. I go to bed at eleven o\'clock.',
    "When I started, I couldn't climb the ladder without help. Now I can fly! Thank you for listening. Do you have any questions?"
  ]
};

SY.units.push({
  id: 'u4', n: 4, img: 'silks', pos: 'center 40%', tone: 'orange',
  title: L('Practice Makes Perfect', 'الممارسة تصنع الإتقان', '熟能生巧'),
  tagline: L('A circus story about perseverance, and your final presentation.', 'قصة من السيرك عن المثابرة، ثم عرضك التقديمي النهائي.', '一个关于毅力的马戏故事，以及你的结课展示。'),
  goals: [
    L('Read and discuss a real-life story', 'أن تقرأ قصة واقعية وتناقشها', '阅读并讨论一个真实故事'),
    L('Tell a story with past tenses and time linkers', 'أن تروي قصة بأزمنة الماضي وروابط الزمن', '用过去时态和时间连接词讲故事'),
    L('Talk about effort and perseverance', 'أن تتحدث عن الجهد والمثابرة', '谈论努力与毅力'),
    L('Final mission: present your schedule', 'المهمة النهائية: قدّم جدولك', '最终任务：展示你的日程')
  ],
  lessons: [
    /* ───────────── 4.1 ───────────── */
    {
      id: 'u4l1', img: 'silks', mins: 55,
      title: L('Born in the ring', 'وُلدت في الحلبة', '生在马戏场'),
      focus: L('Pre-reading and Part 1 of the story', 'ما قبل القراءة والجزء الأول من القصة', '读前准备与故事第一部分'),
      stages: [
        { k: 'warm', blocks: [
          { b: 'img', src: 'silks', cap: 'Aerial artists in rehearsal. Photo: Gerardo Martin Fernandez Vallejo / Unsplash', pos: 'center 35%' },
          { b: 'discuss', id: 'u4l1d', qs: ['Would you like to be part of a circus? Why? Why not?', 'Look at the picture. How old do you think the performers are?', 'What is good about growing up in a circus? What is difficult?'] }
        ] },
        { k: 'vocab', blocks: [
          { b: 'vocab', items: ['trapeze', 'trampoline', 'stage', 'dream', 'afraid', 'ready'] },
          { b: 'ex', id: 'u4l1a', title: 't.vocab', inst: 'i.gap', items: [
            G('Acrobats fly through the air on a ___.', ['trapeze'], 'A bar on two ropes.', 'trapeze'),
            G('You can jump very high on a ___.', ['trampoline'], 'It has strong material that pushes you up.', 'trampoline'),
            G('The actors walked onto the ___ and the audience clapped.', ['stage'], 'The place in a theatre where performers stand.', 'stage'),
            G('I was ___ of the dark when I was a child.', ['afraid', 'scared', 'frightened'], 'A feeling of fear.', 'afraid of'),
            G('Are you ___ for the exam? — Yes, I studied all week.', ['ready'], 'Prepared.', 'ready')
          ] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u4_story1' },
          { b: 'ex', id: 'u4l1b', title: 't.comp', inst: 'i.choose', items: [
            M('Where was Anastasia born?', ['In a hospital in Moscow', 'In a circus caravan', 'On a stage', 'In a school'], 1, 'Read paragraph 2.', '"I was born in a circus caravan …"'),
            M('What do her parents do?', ['They are clowns.', 'They are teachers.', 'They are trapeze artists.', 'They are cooks.'], 2, 'Paragraph 2.', '"My parents are trapeze artists."'),
            M('What was her dream?', ['To leave the circus', 'To perform on stage with her parents', 'To become a teacher', 'To travel alone'], 1, 'Find the word "dream".', '"… to stand on that stage with them."'),
            M('What did she do in the mornings?', ['She trained on the trapeze.', 'She had online classes.', 'She slept.', 'She cooked breakfast.'], 1, 'Paragraph 3.', '"In the mornings I had online classes."'),
            M('What time did training stop?', ["At nine o'clock", 'At midday', 'At half past seven', 'At midnight'], 2, 'When did the dinner bell ring?', '"We stopped at half past seven …"'),
            TF('Anastasia asked her father the question every night.', 'F', 'She WANTED to ask. Did she?', 'She wanted to ask, but she was afraid.'),
            TF('She was sure that she was ready.', 'F', 'Read the last sentence.', '"I didn\'t know if I was ready."')
          ] },
          { b: 'ex', id: 'u4l1c', title: 't.b1', inst: 'i.choose', items: [
            M('"Circus life looks like a holiday, but it follows the clock." This means:', ['Circus people are always on holiday.', 'Life in the circus is carefully organised.', 'There are many clocks in a circus.', 'Circus people are often late.'], 1, 'Think about her mornings and afternoons.', 'Every part of the day has a fixed time.', { lvl: 'B1' }),
            M('Why was she afraid to ask her father?', ['He was an angry man.', 'She did not want to hear "not yet".', 'She did not like the stage.', 'She was too busy.'], 1, '"I was afraid of the answer."', 'She was afraid the answer was no.', { lvl: 'B1' })
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u4l1w', title: 't.write', inst: 'i.write', items: [
            W('What do you think happens next? Write two or three sentences. Use "I think …" and "will" or "is going to".', {
              min: 15, must: [['\\bi think\\b', '"I think …"'], ["\\b(will|won['’]?t|going to|['’]ll)\\b", 'will / is going to']],
              model: "I think her father will say yes soon. First she is going to learn a very difficult move. I think she will fall many times, but she won't stop."
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 4.2 ───────────── */
    {
      id: 'u4l2', img: 'trampoline', mins: 60,
      title: L('One more time', 'مرة أخرى', '再来一次'),
      focus: L('Part 2 of the story; sequencing; feelings', 'الجزء الثاني من القصة؛ ترتيب الأحداث؛ المشاعر', '故事第二部分；事件排序；情感'),
      stages: [
        { k: 'read', blocks: [
          { b: 'img', src: 'trampoline', cap: 'Falling is part of learning. Photo: BenMoses M / Unsplash', pos: 'center 40%' },
          { b: 'read', id: 'u4_story2' },
          { b: 'ex', id: 'u4l2a', title: 't.comp', inst: 'i.choose', items: [
            M('How old was Anastasia when she started to learn the backflip?', ['Four', 'Ten', 'Twelve', 'Fifteen'], 2, 'Read the first sentence.', '"When I was twelve …"'),
            M('What did her father say every time she fell?', ['"Stop now."', '"One more time."', '"Be careful."', '"Great! Again!"'], 1, 'The same three words.', '"One more time."'),
            M('Who is Yuri?', ['Her brother', 'Her teacher', 'A young clown and her friend', 'The director'], 2, 'Paragraph 2.', '"My friend Yuri, a young clown …"'),
            M('What did Yuri show her?', ['A new costume', 'A letter from her mother', 'An old video of her', 'A photo of the stage'], 2, 'It was on his phone.', 'An old video of her falling off the trampoline.'),
            M('How long did she practise after that evening?', ['Three more weeks', 'Three more months', 'Three more years', 'One more year'], 2, 'Paragraph 3.', '"… every day for three more years."'),
            M('How many people watched her first show?', ['Two hundred', 'One thousand', 'Two thousand', 'Twenty thousand'], 2, 'Last paragraph.', '"… two thousand people watched me fly."')
          ] },
          { b: 'ex', id: 'u4l2b', title: 't.seq', inst: 'i.seq', items: [
            { t: 'seq', a: ['Her father started to teach her a backflip.', 'She fell into the net again and again.', 'Yuri showed her an old video.', 'She practised for three more years.', 'Her father said, "You\'re in the show."', 'Two thousand people watched her fly.'], h: 'Follow the paragraphs of Part 2 from top to bottom.', x: 'teach → fall → video → three years → "You\'re in the show" → the performance' }
          ] }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u4l2c', title: 't.vocab', inst: 'i.sort', items: [
            ST(['At the beginning', 'At the end'], [['afraid', 0], ['proud', 1], ['not sure', 0], ['confident', 1], ['nervous', 0], ['happy', 1]], 'At the beginning she "didn\'t know if she was ready". At the end she "wasn\'t afraid".', 'Her feelings change from fear to confidence.')
          ] },
          { b: 'ex', id: 'u4l2d', title: 't.comp', inst: 'i.short', items: [
            S('What does Anastasia do every morning now?', [['climb', 'practis', 'practic', 'train']], 'She climbs the ladder and practises.', 'Read the last three sentences.', '"… every morning … I still climb the ladder."'),
            S('How did she feel at the beginning of the story? (one or two adjectives)', [['afraid', 'scared', 'nervous', 'not sure', 'unsure', 'worried', 'not ready']], 'She was afraid and not sure of herself.', 'Part 1, last paragraph.', '"I was afraid of the answer."'),
            S('How does she feel now?', [['not afraid', "n't afraid", 'confident', 'happy', 'proud', 'brave', 'ready']], "She isn't afraid. She feels confident and happy.", 'Part 2, last paragraph.', '"I wasn\'t afraid."'),
            S('Why did Yuri show her the video?', [['could', 'improv', 'better', 'progress', 'chang', 'learn']], 'To show her how much she had improved.', '"You couldn\'t even jump then. Look at you now."', 'He wanted her to see her progress.', { lvl: 'B1' })
          ] },
          { b: 'grammar', key: 'linkers' },
          { b: 'ex', id: 'u4l2e', title: 't.grammar', inst: 'i.choose', items: [
            M('___ I was twelve, my father started to teach me a backflip.', ['Until', 'When', 'Then', 'Finally'], 1, 'It joins a time with an action.', 'When + past simple'),
            M('We trained ___ half past seven. Then we had dinner.', ['until', 'when', 'after', 'immediately'], 0, 'Up to a time.', 'until = up to a time'),
            M('I practised for years. ___, last month, it happened.', ['Until', 'When', 'Finally', 'Before'], 2, 'After a long time.', 'finally = after a long time'),
            M('I heard the news and ran to find Yuri ___.', ['finally', 'until', 'immediately', 'before'], 2, 'Without waiting.', 'immediately = at once'),
            M('___ the show, I always check my equipment.', ['Before', 'Until', 'Finally', 'Then'], 0, 'Safety first, show second.', 'before + noun')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'discuss', id: 'u4l2p', qs: ['What do you practise every day? Why?', 'Who is your "Yuri"? Who gives you support?', 'Do you agree that practice makes perfect?'] }
        ] }
      ]
    },
    /* ───────────── 4.3 ───────────── */
    {
      id: 'u4l3', img: 'elder', mins: 55,
      title: L('Perseverance', 'المثابرة', '毅力'),
      focus: L('Life skill: not giving up; telling your own story', 'مهارة حياتية: عدم الاستسلام؛ رواية قصتك', '生活技能：不放弃；讲述自己的故事'),
      stages: [
        { k: 'read', blocks: [
          { b: 'img', src: 'elder', cap: 'It is never too late to learn. Photo: Centre for Ageing Better / Unsplash', pos: 'center 25%' },
          { b: 'read', id: 'u4_grit' },
          { b: 'ex', id: 'u4l3a', title: 't.comp', inst: 'i.tfng', ng: true, items: [
            TF('Perseverance and talent are the same thing.', 'F', 'Read sentence 2.', '"It is not the same as talent."'),
            TF('It is better to practise a little every day than a lot once a month.', 'T', 'Find "First" in paragraph 2.', '"… a little every day, not a lot once a month."'),
            TF('People with perseverance never have bad days.', 'F', 'They "don\'t give up after a bad day".', 'They have bad days, but they continue.'),
            TF('Anastasia learned the backflip without any help.', 'F', 'Who taught her? Who helped?', 'Her father taught her and Yuri helped.'),
            TF('Yuri is now a famous clown.', 'NG', 'Does the text tell us about Yuri\'s career?', 'The text does not say.', { lvl: 'B1' })
          ] }
        ] },
        { k: 'vocab', blocks: [
          { b: 'vocab', items: ['perseverance', 'give up', 'improve', 'support', 'proud', 'practice makes perfect'] },
          { b: 'ex', id: 'u4l3b', title: 't.vocab', inst: 'i.gap', items: [
            G("It was very difficult, but I didn't give ___.", ['up'], 'give ___ = stop trying', 'give up'),
            G('My English ___ (improve) a lot last year.', ['improved'], 'Regular past: add -d.', 'improved'),
            G('Thank you for your ___. I couldn\'t do it alone.', ['support', 'help'], 'Help and kindness.', 'support'),
            G('My parents were very ___ of me when I passed the exam.', ['proud'], 'They felt pleased about what I did.', 'proud of'),
            G('Keep ___ (try)! You are getting better.', ['trying'], 'After "keep" we use verb + -ing.', 'keep trying', { lvl: 'B1' }),
            G('Practice makes ___.', ['perfect'], 'The saying from the story.', 'Practice makes perfect.')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'thennow' },
          { b: 'ex', id: 'u4l3c', title: 't.grammar', inst: 'i.gap', items: [
            G("I ___ do backflips then, but I can now.", ["couldn't", 'could not'], 'Then = past, negative ability.', "couldn't … then, but … can now"),
            G("Five years ago I couldn't speak English, but now I ___.", ['can'], 'Now = present ability.', 'can'),
            G('She ___ (fall) thirty times a day.', ['fell'], 'Irregular past of fall.', 'fell'),
            G('He ___ (give) me a cup of tea.', ['gave'], 'Irregular past of give.', 'gave'),
            G('I ___ (run) to find Yuri.', ['ran'], 'Irregular past of run.', 'ran'),
            G('He laughed and ___ (hug) me.', ['hugged'], 'Short verb: double the last letter + ed.', 'hugged')
          ] },
          { b: 'ex', id: 'u4l3d', title: 't.b1', inst: 'i.choose', items: [
            M('I ___ be afraid of speaking in class, but now I enjoy it.', ['use to', 'used to', 'am used', 'was use to'], 1, 'A past habit or state that is finished: ___ to + verb.', 'used to + verb', { lvl: 'B1' }),
            M('Did you ___ play outside every day when you were a child?', ['used to', 'use to', 'using to', 'uses to'], 1, 'After "did", the verb has no -d.', 'Did you use to …?', { lvl: 'B1' }),
            M("She ___ like training, but now she loves it.", ["didn't use to", "didn't used to", "doesn't use to", "not used to"], 0, 'Negative: didn\'t + use to.', "didn't use to", { lvl: 'B1' })
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u4l3w', title: 't.write', inst: 'i.write', items: [
            W('My practice story. Write 80–100 words about something you learned with a lot of practice: a sport, an instrument, a language, driving, cooking … What couldn\'t you do at first? Who helped you? What can you do now?', {
              min: 80, must: [["\\bcouldn['’]?t\\b|\\bcould not\\b", "couldn't (at first)"], ['\\b(when|until|then|finally|after|before|immediately)\\b[\\s\\S]*\\b(when|until|then|finally|after|before|immediately)\\b', 'Two time linkers (when, until, then, finally …)'], ['\\b(helped|taught|showed|supported)\\b', 'Who helped you (helped / taught / showed)'], ['\\b(now i can|i can now|can now|now i)\\b', 'What you can do now']],
              model: "When I was sixteen, I wanted to learn to drive. At first I couldn't even start the car. My hands were wet and I was very nervous. My uncle taught me every Sunday morning in an empty car park. He never shouted. He just said, \"Slowly. Try again.\" I practised for six months. I made a lot of mistakes, but I didn't give up. Finally, last year, I passed my driving test the first time. Now I can drive to university every day, and I drive my uncle to the airport when he travels."
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 4.4 ───────────── */
    {
      id: 'u4l4', img: 'stage', mins: 60,
      title: L('Present your week', 'قدّم أسبوعك', '展示你的一周'),
      focus: L('Final mission: present your schedule to the class', 'المهمة النهائية: قدّم جدولك للصف', '最终任务：向全班展示你的日程'),
      stages: [
        { k: 'listen', blocks: [
          { b: 'img', src: 'curtain', cap: 'The stage is yours. Photo: nooooodles / Unsplash', pos: 'center 62%' },
          { b: 'text', md: 'Listen to a model presentation. Notice how the speaker opens, uses time expressions, and closes.' },
          { b: 'read', id: 'u4_present' },
          { b: 'ex', id: 'u4l4a', title: 't.listen', inst: 'i.choose', items: [
            M('What time does the speaker have breakfast?', ['At half past six', "At seven o'clock", 'At half past eight', "At nine o'clock"], 1, 'Paragraph 2.', '"I have breakfast at seven o\'clock."'),
            M('What does the speaker do in the warm-up?', ['Stretches and skips', 'Climbs and jumps', 'Runs and swims', 'Dances and sings'], 0, '"First I …, and then I …"', '"First I stretch, and then I skip for ten minutes."'),
            M('On which days does the speaker practise?', ['Mondays and Saturdays', 'Tuesdays and Thursdays', 'Every day', 'At the weekend'], 1, 'Paragraph 3.', '"On Tuesdays and Thursdays at nine o\'clock."'),
            M('Why is the partner always there?', ['Because the speaker is lazy', 'Because practising alone is not allowed', 'Because they are friends', 'Because the partner is new'], 1, 'Find "mustn\'t".', '"I mustn\'t practise alone …"'),
            G("When I started, I ___ climb the ladder without help.", ["couldn't", 'could not'], 'Last paragraph.', "couldn't")
          ] },
          { b: 'ex', id: 'u4l4b', title: 't.vocab', inst: 'i.sort', items: [
            ST(['Opening', 'Middle', 'Closing'], [["I'm going to tell you about …", 0], ['First … and then …', 1], ['Thank you for listening.', 2], ['Good morning, everyone.', 0], ['On Tuesdays and Thursdays I …', 1], ['Do you have any questions?', 2]], 'Where do you greet people? Where do you thank them?', 'A clear presentation has an opening, a middle and a closing.')
          ] }
        ] },
        { k: 'mission', blocks: [
          { b: 'text', md: '**Final mission: present your schedule.** Your planner now has meal times, practice times and a warm-up. Check it, then use the notes below to present your week to the class in about two minutes.' },
          { b: 'planner', stage: 4 },
          { b: 'rubric', id: 'u4rub' },
          { b: 'speak', id: 'u4l4s', prompt: 'Present your week to your group. Listeners: ask at least two questions with What time…?, When…?, Why…? or Could you…?' }
        ] }
      ]
    },
    /* ───────────── 4.5 ───────────── */
    {
      id: 'u4l5', img: 'spotlight', mins: 60,
      title: L('Review and exam practice', 'مراجعة وتدريب على الاختبار', '复习与应试练习'),
      focus: L('Mixed review of all four units', 'مراجعة شاملة للوحدات الأربع', '四个单元综合复习'),
      stages: [
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u4l5a', title: 't.review', inst: 'i.mixed', items: [
            M('What time is it?', ['quarter past three', 'quarter to three', 'half past three', "three o'clock"], 0, 'The long hand is on 3 = fifteen minutes past.', 'quarter past three', { clock: '3:15', lvl: 'B1' }),
            M('___ lunch is that? — It\'s Ivan\'s.', ['Who', 'Whose', 'Which', 'Why'], 1, 'Owner.', 'Whose'),
            G('The acrobats get up ___ half past six ___ the morning.', [['at'], ['in']], 'Clock time, then part of the day.', 'at half past six in the morning'),
            G('Look! Marc ___ (catch) Lily.', ['is catching'], 'Now: is + -ing.', 'is catching'),
            M('You ___ touch the trapeze without a technician.', ["mustn't", "don't have to", 'could', 'must'], 0, 'Forbidden.', "mustn't"),
            G("I ___ swim when I was three, but I learned at six.", ["couldn't", 'could not'], 'Not able at three.', "couldn't"),
            M('The cerebellum controls ___.', ['hunger', 'balance', 'memory', 'sleep'], 1, 'Unit 3.', 'balance'),
            G('Olga Korbut ___ (win) four gold medals.', ['won'], 'Irregular.', 'won'),
            O('What time did the training stop?', 'What time + did + subject + verb.', 'What time did … stop?'),
            M('She practised for years. ___, her dream came true.', ['Until', 'Finally', 'Before', 'When'], 1, 'After a long time.', 'Finally'),
            M('We ___ wear a costume for rehearsals. Normal clothes are fine.', ["mustn't", "don't have to", 'must', "couldn't"], 1, 'Not necessary.', "don't have to", { lvl: 'B1' }),
            M('Who ___ Anastasia the backflip?', ['did teach', 'taught', 'did taught', 'teached'], 1, 'Subject question; irregular verb.', 'Who taught …?', { lvl: 'B1' })
          ] },
          { b: 'ex', id: 'u4l5b', title: 't.listen', inst: 'i.dict', items: [
            D("I couldn't skip when I was four.", 'Seven words. A negative ability in the past.'),
            D("You mustn't run in the corridors.", 'Six words. A rule.'),
            D('She won four gold medals.', 'Five words. Past simple.'),
            D('Practice makes perfect.', 'Three words. The saying.')
          ] }
        ] },
        { k: 'check', blocks: [
          { b: 'img', src: 'hoop', cap: 'Photo: Mango Gong / Unsplash', pos: 'center 56%', ratio: '4/3' },
          { b: 'text', md: '**Exam-style task.** Look at the picture. Complete the sentences, answer the questions, then write two sentences of your own. (This follows the format of Cambridge A2 picture-writing tasks.)' },
          { b: 'ex', id: 'u4l5c', title: 't.exam', inst: 'i.short', items: [
            S('Complete: The acrobat is hanging from a ___.', [['hoop', 'ring', 'circle']], 'a hoop', 'It is round and red.', 'a hoop / a ring', { open: true }),
            S('Complete: The background of the picture is ___.', [['dark', 'black']], 'dark / black', 'What colour is behind her?', 'dark / black', { open: true }),
            S('What is the acrobat doing?', [['is'], ['ing']], 'She is performing in the air.', 'Use is + verb-ing.', 'She is performing / hanging / flying …', { open: true }),
            S('Where do you think she is?', [['in', 'at', 'on']], 'I think she is in a circus.', 'Use a preposition: in / at / on.', 'in a circus / on a stage / at a show', { open: true })
          ] },
          { b: 'ex', id: 'u4l5w', title: 't.write', inst: 'i.write', items: [
            W('Now write two sentences about the picture.', {
              min: 10, must: [['[.!][\\s\\S]*[.!]', 'Two complete sentences'], ['\\b(is|are|has|can|must)\\b', 'A verb: is, has, can, must …']],
              model: "The acrobat is wearing a white costume.\nShe must be very strong because she is holding the hoop with one hand."
            })
          ] },
          { b: 'cta', to: 'assessment' }
        ] }
      ]
    }
  ]
});

