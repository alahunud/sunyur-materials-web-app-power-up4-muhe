/* UNIT 3 — THE BALANCING ACT: science of balance, instructions, Olga Korbut, past simple */

SY.passages.u3_balance = {
  title: 'Balancing act',
  paras: [
    'Can you ride a bike, skate on ice or stand on one leg? When you do these things, something helps you not to fall. It is your sense of balance.',
    'Your brain controls this sense. The brain is a very complicated organ, and different parts of it do different jobs. One small part at the back of your head, the cerebellum, controls balance. It also helps your arms, legs and eyes to work together. We call this coordination.',
    "Your eyes and your inner ears send information to the cerebellum all the time. It answers in less than a second: lean left, bend your knee, move your arm. You don't think about it. It just happens.",
    'Without the cerebellum, it would be difficult to walk, or even to stand up. Gymnasts, dancers and skateboarders train this sense every day. The good news is that you can train it too.'
  ]
};

SY.passages.u3_tests = {
  title: 'Test your balance',
  paras: [
    'Test one: the tightrope. Put a long piece of string on the floor in a straight line. Walk along the string slowly to the end. Is it too easy? Try it with your eyes closed, or try walking backwards.',
    "Test two: the paper tower. Work with a partner. Put one paper plate at a time on your partner's head. Your partner mustn't touch the plates. Who can carry the most plates?",
    'Test three: the stork. Stand on one leg and fold your arms. Close your eyes and count the seconds. Stop when your foot touches the floor. Can you reach thirty?'
  ]
};

SY.passages.u3_olga = {
  title: 'Olga Korbut, the queen of balance',
  paras: [
    'One sport that needs a perfect sense of balance is gymnastics. And for many people, the queen of balance is Olga Korbut.',
    'Olga Korbut was born in 1955 in Grodno, a city in Belarus. At that time, Belarus was part of the Soviet Union. As a child she studied at a school with a special programme for young athletes, and she soon began to train for the Olympic team.',
    'At the 1972 Olympic Games in Munich, Olga was seventeen years old and the youngest member of her team. She was small, only one and a half metres tall, but she was very strong. Her routines were fast and exciting, and people around the world loved watching her.',
    "Olga won four gold medals and two silver medals at the Olympic Games of 1972 and 1976. In 1972 she performed new moves that nobody expected. The most famous was the Korbut Flip. Gymnasts don't do this move in competitions today because it is too dangerous.",
    'Olga helped to make gymnastics an exciting sport to watch. But remember: she had to train for many hours every day to become a champion.'
  ],
  display: { 2: 'At the 1972 Olympic Games in Munich, Olga was seventeen years old and the youngest member of her team. She was small, only 1.5 metres tall, but she was very strong. Her routines were fast and exciting, and people around the world loved watching her.' }
};

SY.passages.u3_warmup = {
  title: 'A five-minute warm-up',
  paras: [
    'Before you practise, you must warm up. Cold muscles are slow, and slow muscles get hurt.',
    'First, walk on the spot for one minute. Then stretch your arms above your head and count to ten. Next, bend your knees ten times. After that, stand on one leg for twenty seconds, then change legs. Finally, hop, skip or jump for one minute.',
    "Now your heart is beating faster and your body is warm. You're ready to practise!"
  ]
};

SY.units.push({
  id: 'u3', n: 3, img: 'slackline', pos: 'center 30%', tone: 'teal',
  title: L('The Balancing Act', 'فنّ التوازن', '平衡的艺术'),
  tagline: L('How your brain keeps you standing, and the gymnast who amazed the world.', 'كيف يُبقيك دماغك واقفًا، ولاعبة الجمباز التي أذهلت العالم.', '大脑如何让你保持站立，以及那位震惊世界的体操运动员。'),
  goals: [
    L('Understand a short science text about balance', 'أن تفهم نصًّا علميًّا قصيرًا عن التوازن', '读懂一篇关于平衡的科普短文'),
    L('Give and follow instructions', 'أن تعطي التعليمات وتتّبعها', '给出并听懂指令'),
    L('Tell a life story in the past simple', 'أن تروي سيرة حياة بالماضي البسيط', '用一般过去时讲述人物生平'),
    L('Mission stage 3: add a warm-up routine', 'المهمة ٣: إضافة تمارين الإحماء', '任务三：加入热身环节')
  ],
  lessons: [
    /* ───────────── 3.1 ───────────── */
    {
      id: 'u3l1', img: 'ballet', mins: 55,
      title: L('Your sense of balance', 'حاسّة التوازن لديك', '你的平衡感'),
      focus: L('Science reading: the brain and balance', 'قراءة علمية: الدماغ والتوازن', '科普阅读：大脑与平衡'),
      stages: [
        { k: 'warm', blocks: [
          { b: 'gallery', small: true, items: [['ballet', 'ballet', 'center 30%'], ['skatesunset', 'skateboarding', 'center 35%'], ['slackline', 'slacklining', 'center 30%'], ['beam', 'gymnastics', 'center 30%']] },
          { b: 'ex', id: 'u3l1a', title: 't.warm', inst: 'i.pick', items: [
            PK('Which of these activities need a good sense of balance?', ['standing on one leg', 'sleeping', 'dancing ballet', 'skateboarding', 'reading a book', 'ice skating', 'riding a bike', 'watching a film'], [0, 2, 3, 5, 6], 'Ask yourself: can I fall over while I do this?', 'You need balance for every activity where your body can fall.')
          ] }
        ] },
        { k: 'science', blocks: [
          { b: 'read', id: 'u3_balance' },
          { b: 'brain' },
          { b: 'ex', id: 'u3l1b', title: 't.comp', inst: 'i.choose', items: [
            M('What helps you not to fall when you ride a bike?', ['Your strong legs', 'Your sense of balance', 'Your eyes only', 'The bike'], 1, 'Read the first paragraph again.', '"It is your sense of balance."'),
            M('Which part of the brain controls balance?', ['The front part', 'The whole brain', 'The cerebellum', 'The inner ear'], 2, 'Find the scientific word in paragraph 2.', '"… the cerebellum, controls balance."'),
            M('Where is the cerebellum?', ['At the front of your head', 'At the back of your head', 'In your ears', 'In your legs'], 1, 'Paragraph 2: "One small part at the … of your head".', 'At the back of your head.'),
            M('What is "coordination"?', ['When different body parts work together', 'When you think very fast', 'When you sleep well', 'When you train every day'], 0, 'Read the sentence before "We call this coordination."', 'Arms, legs and eyes working together.'),
            M('What sends information to the cerebellum?', ['Your arms and legs', 'Your heart', 'Your eyes and inner ears', 'Your knees'], 2, 'Look at the start of paragraph 3.', '"Your eyes and your inner ears send information …"'),
            TF('You have to think carefully every time you balance.', 'F', 'Find "You don\'t think about it".', '"You don\'t think about it. It just happens."'),
            TF('Only professional athletes can train their sense of balance.', 'F', 'Read the last sentence of the text.', '"The good news is that you can train it too."')
          ] },
          { b: 'ex', id: 'u3l1c', title: 't.vocab', inst: 'i.match', items: [
            MT([['organ', 'a part of the body with a special job'], ['control', 'to make something work the way you want'], ['complicated', 'having many parts; not simple'], ['sense', 'a natural ability such as seeing or hearing'], ['coordination', 'body parts working well together']], 'Find each word in the text and read the sentence around it.', 'All five words are in your glossary.')
          ] }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u3l1d', title: 't.grammar', inst: 'i.gap', items: [
            G('The brain is a very complicated ___.', ['organ'], 'A part of the body with a special job.', 'organ'),
            G('The cerebellum ___ balance.', ['controls'], 'The cerebellum = it. Add -s.', 'controls'),
            G('Your eyes and ears ___ information to the brain.', ['send'], 'Eyes and ears = they. No -s.', 'send'),
            G('It answers in ___ than a second.', ['less'], 'The opposite of "more".', 'less than a second'),
            G('Without the cerebellum, it would be ___ to walk.', ['difficult', 'hard'], 'The opposite of "easy".', 'difficult', { lvl: 'B1' })
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'discuss', id: 'u3l1p', qs: ['Which other activities need a sense of balance?', 'Do you have good balance? How do you know?', 'Which job needs the best balance: a waiter, a builder, a surfer or a dancer? Why?'] }
        ] }
      ]
    },
    /* ───────────── 3.2 ───────────── */
    {
      id: 'u3l2', img: 'slackline', mins: 50,
      title: L('Test your balance', 'اختبر توازنك', '测测你的平衡'),
      focus: L('Instructions and sequence words', 'التعليمات وكلمات الترتيب', '指令与顺序词'),
      stages: [
        { k: 'read', blocks: [
          { b: 'img', src: 'slackline', cap: 'One step at a time. Photo: Casey Horner / Unsplash', pos: 'center 30%' },
          { b: 'read', id: 'u3_tests' },
          { b: 'ex', id: 'u3l2a', title: 't.comp', inst: 'i.choose', items: [
            M('What do you need for test one?', ['Paper plates', 'A long piece of string', 'A bicycle', 'A partner'], 1, 'Read the second sentence of test one.', '"Put a long piece of string on the floor …"'),
            M('How can you make test one more difficult?', ['Walk faster', 'Use a shorter string', 'Close your eyes or walk backwards', 'Carry a plate'], 2, 'Find "Is it too easy?"', '"Try it with your eyes closed, or try walking backwards."'),
            M('In test two, how many plates do you add each time?', ['One', 'Two', 'Five', 'Ten'], 0, 'Find "at a time".', '"Put one paper plate at a time …"'),
            TF('In test two, your partner can hold the plates with their hands.', 'F', 'Find "mustn\'t".', '"Your partner mustn\'t touch the plates."'),
            M('When do you stop counting in test three?', ['After thirty seconds', 'When your foot touches the floor', 'When you open your eyes', 'When your partner says stop'], 1, 'Find the sentence that starts with "Stop".', '"Stop when your foot touches the floor."')
          ] }
        ] },
        { k: 'practice', blocks: [
          { b: 'stopwatch', id: 'stork' },
          { b: 'grammar', key: 'imper' },
          { b: 'ex', id: 'u3l2b', title: 't.grammar', inst: 'i.gap', items: [
            G('___ a long piece of string on the floor.', ['put', 'place'], 'An instruction starts with the base verb.', 'Put …'),
            G('___ along the string slowly.', ['walk'], 'What do you do with your feet?', 'Walk …'),
            G("___ touch the plates!", ["don't", 'do not'], 'A negative instruction.', "Don't + verb"),
            G('___ your eyes and count the seconds.', ['close', 'shut'], 'The opposite of "open".', 'Close your eyes'),
            G('Stand ___ one leg.', ['on'], 'Preposition: on / in / at?', 'on one leg')
          ] },
          { b: 'ex', id: 'u3l2c', title: 't.seq', inst: 'i.seq', items: [
            { t: 'seq', a: ['First, put a piece of string on the floor.', 'Then stand at one end of the string.', 'Next, walk slowly along the string.', 'After that, try it with your eyes closed.', 'Finally, try walking backwards.'], h: 'Look at the first word of each sentence: First, Then, Next, After that, Finally.', x: 'First → Then → Next → After that → Finally.' }
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u3l2w', title: 't.write', inst: 'i.write', items: [
            W('Invent a new balance test for your classmates. Write four or five instructions. Use First, Then, Next and Finally.', {
              min: 25, must: [['\\bfirst\\b', 'First'], ['\\b(then|next)\\b', 'Then / Next'], ['\\bfinally\\b', 'Finally'], ["\\b(don['’]?t|mustn['’]?t)\\b", "One negative instruction (Don't … / You mustn't …)"]],
              model: "The book test. First, put a book on your head. Then stand up straight and look at the wall. Next, walk slowly to the door. Don't touch the book with your hands! Finally, turn around and walk back."
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 3.3 ───────────── */
    {
      id: 'u3l3', img: 'beam2', mins: 60,
      title: L('The queen of balance', 'ملكة التوازن', '平衡女王'),
      focus: L('Culture: Olga Korbut; reading for facts', 'ثقافة: أولغا كوربوت؛ القراءة لاستخراج الحقائق', '文化：奥尔加·科尔布特；信息查读'),
      stages: [
        { k: 'warm', blocks: [
          { b: 'img', src: 'beam2', cap: 'A gymnast on the balance beam. Photo: Naveen Ketterer / Unsplash', pos: 'center 45%' },
          { b: 'discuss', id: 'u3l3d', qs: ['Do you watch the Olympic Games? Which sports?', 'What do gymnasts need: strength, balance, courage, or all three?'] }
        ] },
        { k: 'culture', blocks: [
          { b: 'text', md: 'Read quickly and find the answer to one question: **What new move did Olga Korbut perform in 1972?** Then listen and read again.' },
          { b: 'read', id: 'u3_olga' },
          { b: 'ex', id: 'u3l3a', title: 't.comp', inst: 'i.short', items: [
            S('What new move did Olga Korbut perform in 1972?', [['korbut flip', 'flip']], 'The Korbut Flip.', 'Scan paragraph 4 for a name with capital letters.', '"The most famous was the Korbut Flip."')
          ] },
          { b: 'ex', id: 'u3l3b', title: 't.mind', inst: 'i.mind', layout: 'mind', center: 'Olga Korbut', items: [
            G('born in ___', ['1955', 'grodno', 'belarus', '1955 in grodno'], 'Look for a year in paragraph 2.', 'born in 1955 (in Grodno)'),
            G('___ years old in the 1972 Olympics', ['seventeen', '17'], 'Paragraph 3.', 'seventeen'),
            G('small but very ___', ['strong'], 'Paragraph 3: "She was small … but she was very …"', 'strong'),
            G('very ___ and ___ routines', [['fast', 'exciting'], ['exciting', 'fast']], 'Two adjectives in paragraph 3.', 'fast and exciting', { anyOrder: true }),
            G('won ___ gold medals and ___ silver medals', [['four', '4'], ['two', '2']], 'Paragraph 4.', 'four gold, two silver'),
            G('invented a move called the ___', ['korbut flip'], 'Two words with capital letters.', 'the Korbut Flip'),
            G('helped make ___ an exciting sport to watch', ['gymnastics'], 'The last paragraph.', 'gymnastics')
          ] },
          { b: 'ex', id: 'u3l3c', title: 't.comp', inst: 'i.tfng', ng: true, items: [
            TF('Olga Korbut was born in Russia.', 'F', 'Which country is Grodno in?', 'Grodno is in Belarus.'),
            TF('She was the oldest gymnast in her team in 1972.', 'F', 'Find "youngest".', 'She was the youngest member.'),
            TF('She was taller than most gymnasts.', 'F', 'How tall was she?', 'She was small: only 1.5 metres tall.'),
            TF('She won medals at two different Olympic Games.', 'T', 'Which two years are in paragraph 4?', '1972 and 1976.'),
            TF('Gymnasts still perform the Korbut Flip in competitions.', 'F', 'Why don\'t they do it today?', 'It is too dangerous.'),
            TF('Olga\'s parents were gymnasts too.', 'NG', 'Does the text mention her parents?', 'The text says nothing about her parents.', { lvl: 'B1' }),
            TF('Olga became a champion without much training.', 'F', 'Read the last sentence.', 'She had to train for many hours every day.', { lvl: 'B1' })
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'discuss', id: 'u3l3p', qs: ['Would you like to be a gymnast? Why? Why not?', 'Olga was 17 at the Olympics. What were you doing at 17?', 'Is it right to stop a move because it is too dangerous?'] }
        ] }
      ]
    },
    /* ───────────── 3.4 ───────────── */
    {
      id: 'u3l4', img: 'leap', mins: 60,
      title: L('Talking about the past', 'الحديث عن الماضي', '谈论过去'),
      focus: L('Past simple; questions with did; but, because, so', 'الماضي البسيط؛ الأسئلة بـ did؛ but و because و so', '一般过去时；did 疑问句；but、because、so'),
      stages: [
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'past' },
          { b: 'ex', id: 'u3l4a', title: 't.vocab', inst: 'i.match', items: [
            MT([['begin', 'began'], ['win', 'won'], ['have', 'had'], ['make', 'made'], ['fall', 'fell'], ['teach', 'taught'], ['run', 'ran'], ['tell', 'told']], 'These are irregular. Say them aloud: begin, began …', 'Irregular verbs do not take -ed. You have to learn them.')
          ] },
          { b: 'ex', id: 'u3l4b', title: 't.grammar', inst: 'i.gap', items: [
            G('Olga Korbut ___ (be) born in 1955.', ['was'], 'She = was or were?', 'was born'),
            G('She ___ (study) at a special sports school.', ['studied'], 'Regular verb ending in consonant + y: change y to i and add -ed.', 'study → studied'),
            G('She ___ (begin) to train for the Olympic team.', ['began'], 'Irregular: begin → ?', 'began'),
            G('In 1972 she ___ (perform) new moves.', ['performed'], 'Regular: add -ed.', 'performed'),
            G('She ___ (win) four gold medals.', ['won'], 'Irregular: win → ?', 'won'),
            G('People around the world ___ (love) watching her.', ['loved'], 'Regular verb ending in -e: add -d.', 'loved'),
            G('She ___ (have) to train for many hours.', ['had'], 'Irregular: have → ?', 'had to train'),
            G("Her routines ___ (not be) slow. They were fast.", ["weren't", 'were not'], 'Routines = they. Negative of were.', "weren't")
          ] }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u3l4c', title: 't.words', inst: 'i.order', items: [
            O('When was Olga Korbut born?', 'With "be" there is no "did".', 'When was … born?'),
            O('How many gold medals did she win?', 'How many + noun + did + subject + verb.', 'did + base verb: did she win'),
            O('Where did she study as a child?', 'Question word + did + subject + verb.', 'Where did she study?'),
            O('What did she perform in 1972?', 'What + did + she + verb.', 'What did she perform?')
          ] },
          { b: 'ex', id: 'u3l4d', title: 't.grammar', inst: 'i.choose', items: [
            M('She was small, ___ she was very strong.', ['because', 'so', 'but', 'or'], 2, 'The two ideas are a contrast.', 'but = contrast'),
            M("Gymnasts don't do the Korbut Flip today ___ it is too dangerous.", ['but', 'because', 'so', 'and'], 1, 'The second part gives the reason.', 'because = reason'),
            M('Her routines were exciting, ___ people loved watching her.', ['so', 'because', 'but', 'or'], 0, 'The second part is the result.', 'so = result'),
            M('She wanted to be a champion, ___ she trained every day.', ['but', 'because', 'so', 'or'], 2, 'Training is the result of her wish.', 'so = result'),
            M('___ she was only seventeen, she won three gold medals in Munich.', ['Because', 'Although', 'So', 'But'], 1, 'It is a surprise: young, but successful.', 'Although = a surprising contrast', { lvl: 'B1' })
          ] },
          { b: 'ex', id: 'u3l4e', title: 't.sounds', inst: 'i.hear', items: [
            M('Which year do you hear?', ['1955', '1965', '1995', '1915'], 0, 'We say years in two parts: nineteen + fifty-five.', 'nineteen fifty-five', { say: 'She was born in nineteen fifty-five.' }),
            M('Which year do you hear?', ['1962', '1972', '1976', '1927'], 1, 'Listen to the second part of the year.', 'nineteen seventy-two', { say: 'The Olympic Games were in Munich in nineteen seventy-two.' }),
            M('Which year do you hear?', ['1967', '1970', '1976', '1996'], 2, 'seventy-…?', 'nineteen seventy-six', { say: 'She won another gold medal in nineteen seventy-six.' }),
            M('Which year do you hear?', ['2008', '2018', '2028', '2080'], 2, 'Twenty + twenty-eight.', 'twenty twenty-eight', { say: 'The next Summer Olympic Games are in twenty twenty-eight.' })
          ] },
          { b: 'ex', id: 'u3l4f', title: 't.sounds', inst: 'i.sort', items: [
            ST(['/t/', '/d/', '/ɪd/'], [['helped', 0], ['loved', 1], ['started', 2], ['practised', 0], ['trained', 1], ['wanted', 2], ['performed', 1], ['watched', 0], ['invented', 2]], 'Say the verb aloud. An extra syllable /ɪd/ comes only after t or d.', 'After t or d → /ɪd/. After p, k, s, ch, sh → /t/. After other sounds → /d/.', { lvl: 'B1', sayItems: true })
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u3l4w', title: 't.write', inst: 'i.write', items: [
            W('Write a short profile (60–80 words) of an athlete or artist you admire. Where and when was the person born? What did he or she do? Why do you admire him or her?', {
              min: 60, must: [['\\bwas born\\b', '"was born"'], ['\\b\\w+ed\\b[\\s\\S]*\\b\\w+ed\\b', 'Two regular past verbs (-ed)'], ['\\b(won|began|had|made|became|went|got|took|came)\\b', 'One irregular past verb'], ['\\b(because|but|so)\\b', 'A linker: because, but or so']],
              model: "Nicol David was born in 1983 in Penang, Malaysia. She started to play squash when she was five. She trained very hard, and she became world number one in 2006. She won eight world titles and stayed at number one for nine years. I admire her because she was small but very fast, and she never gave up, even after difficult matches."
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 3.5 ───────────── */
    {
      id: 'u3l5', img: 'handstand', mins: 60,
      title: L('Warm up!', 'هيّا إلى الإحماء!', '热身！'),
      focus: L('Mission stage 3; unit checkpoint', 'المرحلة ٣ من المهمة؛ مراجعة الوحدة', '任务三；单元检测'),
      stages: [
        { k: 'listen', blocks: [
          { b: 'img', src: 'handstand', cap: 'Balance starts with a warm body. Photo: Marvin Alexander Avila / Unsplash', pos: 'center 55%' },
          { b: 'read', id: 'u3_warmup' },
          { b: 'ex', id: 'u3l5a', title: 't.seq', inst: 'i.seq', items: [
            { t: 'seq', a: ['Walk on the spot for one minute.', 'Stretch your arms above your head.', 'Bend your knees ten times.', 'Stand on one leg for twenty seconds.', 'Hop, skip or jump for one minute.'], h: 'Follow the sequence words in the text: First, Then, Next, After that, Finally.', x: 'walk → stretch → bend → stand on one leg → hop, skip or jump' }
          ] },
          { b: 'ex', id: 'u3l5b', title: 't.comp', inst: 'i.choose', items: [
            M('Why must you warm up?', ['Because cold muscles get hurt easily', 'Because it is fun', 'Because the teacher is late', 'Because you are tired'], 0, 'Read the first paragraph.', '"Cold muscles are slow, and slow muscles get hurt."'),
            M('How long do you stand on each leg?', ['Ten seconds', 'Twenty seconds', 'One minute', 'Ten minutes'], 1, 'Find "stand on one leg".', '"… for twenty seconds, then change legs."'),
            G('___ your arms above your head.', ['stretch'], 'Make your arms long.', 'Stretch your arms'),
            G('___ your knees ten times.', ['bend'], 'Your knees are not straight when you do this.', 'Bend your knees')
          ] }
        ] },
        { k: 'mission', blocks: [
          { b: 'text', md: '**Mission stage 3: add a warm-up routine.** Work in groups. Think of a warm-up activity for your practice. Decide where to put it in your schedule.' },
          { b: 'planner', stage: 3 }
        ] },
        { k: 'check', blocks: [
          { b: 'ex', id: 'u3chk', title: 't.check', inst: 'i.mixed', items: [
            M('The part of the brain that controls balance is the ___.', ['inner ear', 'cerebellum', 'organ', 'muscle'], 1, 'A long scientific word.', 'cerebellum'),
            M('"Coordination" means your body parts ___.', ['are very strong', 'work well together', 'are tired', 'move slowly'], 1, 'Arms, legs and eyes …', 'work well together'),
            G('First, ___ a piece of string on the floor.', ['put', 'place'], 'An instruction: base verb.', 'put'),
            G('Olga Korbut ___ (win) four gold medals.', ['won'], 'Irregular.', 'won'),
            G('She ___ (begin) training when she was a child.', ['began'], 'Irregular.', 'began'),
            O('Where did she study as a child?', 'Question word + did + subject + verb.', 'Where did she study?'),
            M('She was small ___ very strong.', ['so', 'because', 'but', 'then'], 2, 'Contrast.', 'but'),
            TF('Gymnasts perform the Korbut Flip in competitions today.', 'F', 'It is too dangerous.', 'They don\'t do it today.'),
            M('How many medals ___ in total?', ['she won', 'did she win', 'did she won', 'she did win'], 1, 'did + subject + base verb', 'did she win', { lvl: 'B1' }),
            M('___ the Korbut Flip? — Olga Korbut.', ['Who did invent', 'Who invented', 'Who did invented', 'Who was invent'], 1, 'Who is the subject. No "did".', 'Who invented …?', { lvl: 'B1' })
          ] }
        ] }
      ]
    }
  ]
});

