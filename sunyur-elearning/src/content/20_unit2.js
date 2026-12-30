/* UNIT 2 — IN MOTION: activity verbs, present continuous, must / mustn't, could / couldn't */

SY.passages.u2_scene = {
  title: 'Four o\'clock in the big top',
  paras: [
    "It's four o'clock in the big top and everyone is busy. Two acrobats are dressing up in gold costumes. The dancers in purple are dancing near the stage. Ivan is laughing at one of the clown's jokes, and Rose is shouting instructions through a megaphone.",
    'High above them, Lily is climbing a ladder to the trapeze. On the floor, three young artists are warming up: one is hopping, one is skipping, and one is jumping on a trampoline. Marc is waiting on the platform. In a moment, he is going to catch Lily in the air.'
  ]
};

SY.passages.u2_chant = {
  title: 'Practice time — a rehearsal chant',
  verse: true,
  paras: [
    "Hop and skip, then dance and climb.\nJump to your places, it's practice time!",
    "Costumes on. We must dress up.\nThe clock is running. We mustn't stop.",
    'Are you ready? Are you in?\nYou must be quiet when we begin.',
    "You mustn't shout, you mustn't run.\nYou must stay focused till we're done.",
    "Catch your partner, hold on tight.\nShe mustn't fall from such a height.",
    "Smile, don't laugh. Now stand up straight.\nThe show must start, and it can't be late!"
  ]
};

SY.dialogues.u2_childhood = {
  title: 'When I was four',
  cast: { P: ['Peter', 'm'], D: ['Daisy', 'f'] },
  lines: [
    ['P', "Daisy, you're so good with the skipping rope. Could you skip when you were little?"],
    ['D', "Not at all! When I was four, I couldn't skip. I always fell over the rope. But I could hop on one leg for a long time. I played hopscotch every day in front of our house."],
    ['P', "Hopscotch! I was terrible at that. I couldn't hop. I had no balance."],
    ['D', 'So what could you do?'],
    ['P', 'I could ride a bike. My grandfather taught me when I was three. By four, I could ride without help.'],
    ['D', "Three? That's early! I couldn't ride a bike until I was seven."],
    ['P', 'And when could you skip?'],
    ['D', 'When I was six. My sister taught me. Now I skip for ten minutes in every warm-up.'],
    ['P', "I still can't skip very well."],
    ['D', "Come on, I'll teach you. Practice makes perfect!"]
  ]
};

SY.dialogues.u2_practice = {
  title: 'When do you practise?',
  cast: { M: ['Maya', 'f'], I: ['Ivan', 'm3'] },
  lines: [
    ['M', 'Ivan, when do you practise?'],
    ['I', "I practise on Tuesdays and Thursdays at five o'clock."],
    ['M', 'What do you do?'],
    ['I', 'First I skip for ten minutes. Then I jump and climb.'],
    ['M', 'Do you practise at the weekend?'],
    ['I', 'On Saturdays, yes. In the morning, at half past eight. I never practise on Sundays.'],
    ['M', 'How long is each practice?'],
    ['I', 'Two hours. Twice a week I also lift weights in the evening.']
  ]
};

SY.units.push({
  id: 'u2', n: 2, img: 'dance', pos: 'center 40%', tone: 'vermilion',
  title: L('In Motion', 'في حركة', '动起来'),
  tagline: L('Activity verbs, rehearsal rules, and what you could do as a child.', 'أفعال الحركة، قواعد التدريب، وما كنت تستطيع فعله في طفولتك.', '动作动词、排练规则，以及你小时候会做的事。'),
  goals: [
    L('Use nine activity verbs to describe a scene', 'أن تستخدم تسعة أفعال حركة لوصف مشهد', '用九个动作动词描述场景'),
    L('Give rules with must and mustn\'t', 'أن تصوغ القواعد بـ must و mustn\'t', '用 must 和 mustn\'t 表达规则'),
    L('Talk about past ability with could and couldn\'t', 'أن تتحدث عن القدرة في الماضي بـ could و couldn\'t', '用 could 和 couldn\'t 谈论过去的能力'),
    L('Mission stage 2: add practice times', 'المهمة ٢: إضافة أوقات التدريب', '任务二：加入练习时间')
  ],
  lessons: [
    /* ───────────── 2.1 ───────────── */
    {
      id: 'u2l1', img: 'dance', mins: 55,
      title: L('Action words', 'أفعال الحركة', '动作词汇'),
      focus: L('Nine activity verbs; describing what is happening', 'تسعة أفعال حركة؛ وصف ما يحدث الآن', '九个动作动词；描述正在发生的事'),
      stages: [
        { k: 'vocab', blocks: [
          { b: 'text', md: 'Circus artists need many skills. Look, listen and repeat the nine verbs. Then do the action if you can!' },
          { b: 'gallery', items: [['catch', 'catch', 'center 25%'], ['dance', 'dance'], ['shout', 'shout'], ['laugh', 'laugh'], ['dressup', 'dress up'], ['jump', 'jump', 'center 40%'], ['hop', 'hop'], ['skip', 'skip'], ['climb', 'climb']] },
          { b: 'ex', id: 'u2l1a', title: 't.vocab', inst: 'i.match', items: [
            MT([['hop', 'jump on one foot'], ['skip', 'jump over a rope again and again'], ['catch', 'take hold of something in the air'], ['climb', 'go up using your hands and feet'], ['shout', 'speak very loudly'], ['dress up', 'put on special clothes']], 'Say each verb and do the action in your head.', 'These definitions are in your glossary too.')
          ] },
          { b: 'ex', id: 'u2l1b', title: 't.vocab', inst: 'i.choose', items: [
            M('What is the person doing?', ['She is hopping.', 'She is climbing.', 'She is skipping.', 'She is dancing.'], 2, 'Look at her hands. What is she holding?', 'She has a rope: she is skipping.', { img: 'skip' }),
            M('What is the person doing?', ['He is climbing.', 'He is jumping.', 'He is catching.', 'He is hopping.'], 0, 'He is going up a wall with his hands and feet.', 'He is climbing.', { img: 'climb' }),
            M('What is the person doing?', ['He is laughing.', 'He is dancing.', 'He is shouting.', 'He is singing.'], 2, 'He is using a megaphone to be very loud.', 'He is shouting.', { img: 'shout' }),
            M('What are the people doing?', ['They are shouting.', 'They are laughing.', 'They are dressing up.', 'They are skipping.'], 1, 'Look at their faces. Something is funny.', 'They are laughing.', { img: 'laugh' })
          ] }
        ] },
        { k: 'read', blocks: [
          { b: 'img', src: 'rehearsal', cap: 'Rehearsal. Photo: Hamish Kale / Unsplash', pos: 'center 60%' },
          { b: 'read', id: 'u2_scene' },
          { b: 'ex', id: 'u2l1c', title: 't.comp', inst: 'i.tf', items: [
            TF('The dancers are wearing gold costumes.', 'F', 'Who is in gold? Who is in purple?', 'The acrobats are in gold. The dancers are in purple.'),
            TF('Rose is using a megaphone.', 'T', 'Find "shouting".', '"Rose is shouting instructions through a megaphone."'),
            TF('Lily is already on the trapeze.', 'F', 'Is she on the trapeze, or going to it?', 'She is still climbing the ladder.'),
            TF('Three young artists are warming up on the floor.', 'T', 'Find "warming up".', 'One is hopping, one is skipping, one is jumping.'),
            TF('Marc is going to catch Lily.', 'T', 'Read the last sentence.', '"… he is going to catch Lily in the air."')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'prescont' },
          { b: 'ex', id: 'u2l1d', title: 't.grammar', inst: 'i.gap', items: [
            G('The dancers ___ (dance) near the stage.', ['are dancing'], 'Dancers = they. Use are + verb-ing. Careful with the "e".', 'dance → dancing: are dancing'),
            G('One artist ___ (hop) on the floor.', ['is hopping'], 'Short verb ending consonant-vowel-consonant: double the last letter.', 'hop → hopping: is hopping'),
            G('Lily ___ (climb) the ladder.', ['is climbing'], 'Lily = she. is + verb-ing.', 'is climbing'),
            G('Ivan ___ (laugh) at a joke.', ['is laughing'], 'is + verb-ing.', 'is laughing'),
            G('Two acrobats ___ (dress) up.', ['are dressing'], 'Two acrobats = they.', 'are dressing up'),
            G('What ___ Rose doing? — She is shouting.', ['is'], 'Rose = she.', 'What is Rose doing?')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u2l1w', title: 't.write', inst: 'i.write', items: [
            W('Look at the rehearsal photo above, or imagine your own circus scene. Write three sentences about what the people are doing. Example: "Two acrobats are dressing up."', {
              min: 12, must: [['\\b(is|are)\\s+\\w+ing\\b[\\s\\S]*\\b(is|are)\\s+\\w+ing\\b[\\s\\S]*\\b(is|are)\\s+\\w+ing\\b', 'Three verbs in the present continuous (is/are + -ing)'], ['[.!]', 'Full stops at the end of sentences']],
              model: 'Six artists are standing on the stage.\nA woman in black is talking to the group.\nTwo men are stretching their arms.'
            })
          ] },
          { b: 'speak', id: 'u2l1s', prompt: 'Describe a picture from this lesson to a partner. Your partner points to the correct photo. "The people in purple clothes are dancing."' }
        ] }
      ]
    },
    /* ───────────── 2.2 ───────────── */
    {
      id: 'u2l2', img: 'dressup', mins: 55,
      title: L('Rehearsal rules', 'قواعد التدريب', '排练规则'),
      focus: L("must and mustn't; have to", "must و mustn't؛ have to", "must 与 mustn't；have to"),
      stages: [
        { k: 'listen', blocks: [
          { b: 'text', md: 'Before every rehearsal the artists say this chant together. Listen, then read it aloud with the rhythm. Do the actions as you say the verbs.' },
          { b: 'read', id: 'u2_chant' },
          { b: 'ex', id: 'u2l2a', title: 't.comp', inst: 'i.choose', items: [
            M('According to the chant, what must the artists do first?', ['Go home', 'Put their costumes on', 'Eat dinner', 'Shout loudly'], 1, 'Look at verse 2.', '"Costumes on. We must dress up."'),
            M('When must they be quiet?', ['When they begin', 'After the show', 'At lunchtime', 'Never'], 0, 'Look at verse 3.', '"You must be quiet when we begin."'),
            M("Which two things are NOT allowed?", ['Smiling and standing', 'Catching and holding', 'Shouting and running', 'Hopping and skipping'], 2, 'Find "mustn\'t" in verse 4.', '"You mustn\'t shout, you mustn\'t run."'),
            M('Why must the partner "hold on tight"?', ['Because the music is loud', 'Because she must not fall', 'Because the show is late', 'Because they are tired'], 1, 'Read the next line of the same verse.', '"She mustn\'t fall from such a height."')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'must' },
          { b: 'ex', id: 'u2l2b', title: 't.rules', inst: 'i.choose', items: [
            M('You ___ check your equipment before you climb.', ['must', "mustn't"], 0, 'Is this necessary for safety?', 'must = it is necessary.'),
            M('You ___ use your phone on the trapeze.', ['must', "mustn't"], 1, 'Is this allowed?', "mustn't = it is not allowed."),
            M('Artists ___ warm up before practice.', ['must', "mustn't"], 0, 'A warm-up protects your body.', 'must warm up'),
            M('You ___ eat a big meal just before training.', ['must', "mustn't"], 1, 'Remember "a full stomach" from Unit 1.', "mustn't eat a big meal"),
            M('The catcher ___ watch his partner all the time.', ['must', "mustn't"], 0, 'If he looks away, his partner falls.', 'must watch'),
            M('Visitors ___ walk under the net during practice.', ['must', "mustn't"], 1, 'It is dangerous under the net.', "mustn't walk under the net")
          ] },
          { b: 'ex', id: 'u2l2c', title: 't.words', inst: 'i.order', items: [
            O('You must be quiet in the rehearsal.', 'Subject + must + verb (no "to").', 'must + base verb'),
            O("She mustn't fall into the net.", "Subject + mustn't + verb.", "mustn't + base verb"),
            O('We have to be there five minutes before.', 'Subject + have to + verb.', 'have to + base verb')
          ] },
          { b: 'ex', id: 'u2l2d', title: 't.b1', inst: 'i.choose', items: [
            M("It's Saturday. You ___ come to the workshop today. It's your free day.", ["mustn't", "don't have to", 'must', 'have to'], 1, 'It is not necessary. You can come if you want.', "don't have to = it is not necessary (but it is allowed).", { lvl: 'B1' }),
            M('You ___ touch the ropes. Only the technicians can do that.', ["don't have to", "mustn't", 'have to', "doesn't have to"], 1, 'It is forbidden.', "mustn't = it is forbidden.", { lvl: 'B1' }),
            M('Ivan ___ pay for lunch. Meals are free for the artists.', ["mustn't", "doesn't have to", 'has to', 'must'], 1, 'Ivan = he. It is not necessary to pay.', "doesn't have to = not necessary.", { lvl: 'B1' }),
            M('"We haven\'t got time" means:', ["We don't have time.", 'We have a lot of time.', 'We had time.', "We mustn't be late."], 0, '"Have got" is common in British English.', "haven't got = don't have", { lvl: 'B1' })
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'discuss', id: 'u2l2p', qs: ["Let's talk about parties. Do you like dressing up for parties?", 'What clothes do you wear to a wedding or a celebration?', 'Is there a festival in your country where people dress up?'] },
          { b: 'ex', id: 'u2l2w', title: 't.write', inst: 'i.write', items: [
            W("Write four rules for your university library, laboratory or classroom. Use must twice and mustn't twice.", {
              min: 20, must: [['\\bmust\\b(?!n)[\\s\\S]*\\bmust\\b(?!n)', 'must — two times'], ["\\bmustn['’]?t\\b[\\s\\S]*\\bmustn['’]?t\\b", "mustn't — two times"]],
              model: "You must be quiet in the library.\nYou must bring your student card.\nYou mustn't eat or drink near the computers.\nYou mustn't use your phone in the reading room."
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 2.3 ───────────── */
    {
      id: 'u2l3', img: 'hop', mins: 55,
      title: L('When I was four', 'عندما كنتُ في الرابعة', '我四岁的时候'),
      focus: L("Past ability: could and couldn't; was and were", "القدرة في الماضي: could و couldn't؛ was و were", "过去的能力：could 与 couldn't；was 与 were"),
      stages: [
        { k: 'warm', blocks: [
          { b: 'discuss', id: 'u2l3d', qs: ['What games did you play when you were a child?', 'Which was easier for you: riding a bike or swimming?'] }
        ] },
        { k: 'listen', blocks: [
          { b: 'text', md: 'Daisy and Peter are two performers. During a break, they talk about their childhood. Listen: which activity could each of them do at the age of **four**?' },
          { b: 'gallery', small: true, items: [['hop', 'a  hopping'], ['skip', 'b  skipping'], ['bike', 'c  riding a bike']] },
          { b: 'audio', id: 'd:u2_childhood' },
          { b: 'ex', id: 'u2l3a', title: 't.listen', inst: 'i.choose', items: [
            M('Daisy at four: which picture?', ['a  hopping', 'b  skipping', 'c  riding a bike'], 0, 'Daisy played a street game every day. Which action do you need for hopscotch?', 'Daisy could hop on one leg. She couldn\'t skip or ride a bike.'),
            M('Peter at four: which picture?', ['a  hopping', 'b  skipping', 'c  riding a bike'], 2, 'Who taught Peter when he was three?', 'Peter could ride a bike. His grandfather taught him.'),
            M('Why couldn\'t Peter hop?', ['He was too tall.', 'He had no balance.', 'He had no friends.', 'He was afraid.'], 1, 'Listen to what Peter says after "I couldn\'t hop".', '"I couldn\'t hop. I had no balance."'),
            M('How old was Daisy when she learned to ride a bike?', ['Three', 'Four', 'Six', 'Seven'], 3, 'She says "I couldn\'t ride a bike until I was …".', '"… until I was seven."'),
            M('Who taught Daisy to skip?', ['Her grandfather', 'Her sister', 'Peter', 'Her teacher'], 1, 'Listen after "When I was six".', '"My sister taught me."'),
            TF('Peter can skip very well now.', 'F', 'Listen to Peter\'s last sentence.', '"I still can\'t skip very well."')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'could' },
          { b: 'ex', id: 'u2l3b', title: 't.grammar', inst: 'i.gap', items: [
            G('I ___ hop on one leg when I was four. It was easy for me.', ['could'], 'It was easy, so the ability is positive.', 'could + base verb'),
            G("Daisy ___ skip when she was four. She always fell.", ["couldn't", 'could not'], 'She always fell, so the ability is negative.', "couldn't + base verb"),
            G('When Peter ___ three, his grandfather taught him to ride a bike.', ['was'], 'Peter = he. Past of "is".', 'he was'),
            G('We ___ very good at hopscotch when we ___ children.', [['were'], ['were']], 'We = plural. Past of "are" (two times).', 'we were … we were'),
            G('___ you swim when you were five? — Yes, I could.', ['could'], 'The short answer helps you.', 'Could you …? — Yes, I could.'),
            G('I could ride a bike, but I ___ ride a skateboard.', ["couldn't", 'could not'], '"But" shows a contrast.', "could … but couldn't …"),
            G('My sister and I ___ born in the same year. We are twins.', ['were'], 'My sister and I = we.', 'we were born'),
            G('He could ___ (play) the guitar at six.', ['play'], 'After could, use the verb with no "to" and no "-s".', 'could + base verb: could play')
          ] },
          { b: 'ex', id: 'u2l3c', title: 't.words', inst: 'i.order', items: [
            O('I could hop on one leg when I was four.', 'Start with "I could".', 'could + verb … when + was'),
            O("She couldn't ride a bike until she was seven.", 'couldn\'t + verb … until …', "couldn't … until …"),
            O('Could you skip when you were little?', 'Questions start with Could.', 'Could + subject + verb …?')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u2l3w', title: 't.write', inst: 'i.write', items: [
            W("Think about when you were four. Write three sentences about what you could and couldn't do.", {
              min: 15, must: [['\\bcould\\b(?!n)', 'One sentence with could'], ["\\bcouldn['’]?t\\b|\\bcould not\\b", "One sentence with couldn't"], ['\\bwhen i was\\b', 'The phrase "when I was …"']],
              model: "When I was four, I could count to twenty.\nI could swim with armbands, but I couldn't swim under water.\nI couldn't ride a bike without help."
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 2.4 ───────────── */
    {
      id: 'u2l4', img: 'skateboard', mins: 55,
      title: L('Could you …?', 'هل كنتَ تستطيع …؟', '你那时会……吗？'),
      focus: L('Questions and short answers; managed to', 'الأسئلة والإجابات القصيرة؛ managed to', '疑问句与简短回答；managed to'),
      stages: [
        { k: 'vocab', blocks: [
          { b: 'gallery', items: [['bike', 'ride a bike'], ['swim', 'swim'], ['guitar', 'play the guitar'], ['skateboard', 'ride a skateboard', 'center 30%'], ['iceskate', 'skate', 'center 30%'], ['sing', 'sing'], ['cook', 'cook'], ['dance', 'dance']] },
          { b: 'ex', id: 'u2l4a', title: 't.vocab', inst: 'i.gap', items: [
            G('ride a ___ (two wheels, no engine)', ['bike', 'bicycle'], 'You pedal it.', 'ride a bike'),
            G('play the ___ (six strings)', ['guitar'], 'A musical instrument.', 'play the guitar'),
            G('ride a ___ (a board with four small wheels)', ['skateboard'], 'Look at the fourth photo.', 'ride a skateboard'),
            G('climb ___ (tall plants in a forest)', ['trees', 'a tree'], 'Children love climbing them in the park.', 'climb trees')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'couldq' },
          { b: 'ex', id: 'u2l4b', title: 't.grammar', inst: 'i.choose', items: [
            M('Could you ride a bike when you were three? — No, ___.', ["I couldn't", "I can't", "I wasn't", "I didn't"], 0, 'Repeat the same helper verb in the short answer.', "No, I couldn't."),
            M('Could your brother swim at five? — Yes, ___.', ['he can', 'he could', 'he was', 'he did'], 1, 'The question uses "could".', 'Yes, he could.'),
            M('___ Lily climb trees when she was a child?', ['Was', 'Did', 'Could', 'Were'], 2, 'You are asking about ability in the past.', 'Could Lily climb …?'),
            M('Could they skate? — No, ___.', ["they weren't", "they couldn't", "they can't", "they don't"], 1, 'They + could, negative.', "No, they couldn't.")
          ] },
          { b: 'ex', id: 'u2l4c', title: 't.words', inst: 'i.order', items: [
            O('Could you play the guitar when you were ten?', 'Could + you + verb …', 'Could you play …?'),
            O('Could your parents ride a skateboard?', 'Could + your parents + verb …', 'Could your parents ride …?'),
            O('What could you cook when you were a teenager?', 'Question word first, then could.', 'What could you cook …?')
          ] }
        ] },
        { k: 'read', blocks: [
          { b: 'table', id: 'u2survey', title: 'Class survey: what could you do at the age of five? (20 students)', head: ['Activity', 'Could', "Couldn't"], rows: [['sing a song', '20', '0'], ['ride a bike', '14', '6'], ['swim', '8', '12'], ['skate', '3', '17'], ['cook an egg', '1', '19']] },
          { b: 'ex', id: 'u2l4d', title: 't.comp', inst: 'i.readtable', items: [
            M('How many students could swim at five?', ['3', '8', '12', '14'], 1, 'Find the "swim" row and the "Could" column.', 'Eight students could swim.'),
            M('Which activity could everybody do?', ['ride a bike', 'skate', 'sing a song', 'cook an egg'], 2, 'Look for the row with 20 and 0.', 'All twenty students could sing a song.'),
            TF('Most students could skate at five.', 'F', 'Compare 3 and 17.', 'Only three students could skate.'),
            G('Only one student could ___ an egg.', ['cook'], 'Look at the last row.', 'cook an egg'),
            M('Choose the true sentence.', ["More students could swim than ride a bike.", "Six students couldn't ride a bike.", 'Nobody could skate.', "Half of the class couldn't sing."], 1, 'Check each sentence against the table.', '14 could ride a bike, so 6 couldn\'t.', { lvl: 'B1' })
          ] }
        ] },
        { k: 'practice', blocks: [
          { b: 'grammar', key: 'managed' },
          { b: 'ex', id: 'u2l4e', title: 't.b1', inst: 'i.choose', items: [
            M('When I was a child, I ___ swim very well. (general ability)', ['could', 'managed to', 'must', 'am able to'], 0, 'A general ability in the past, not one special moment.', 'could = general past ability', { lvl: 'B1' }),
            M('The rope was very high, but after three tries she ___ climb it. (one occasion)', ['could to', 'managed to', 'must', 'can'], 1, 'One difficult moment, and she succeeded.', 'managed to = succeeded on one occasion', { lvl: 'B1' }),
            M("I practised for weeks. Yesterday I finally ___ do a backflip!", ['was able to', 'could to', 'must', 'am'], 0, 'One specific success: was able to / managed to.', 'was able to (one occasion)', { lvl: 'B1' }),
            M("It was dark and I ___ see anything.", ["couldn't", "didn't manage", "mustn't", "can't"], 0, 'Negative past ability: couldn\'t is always fine.', "couldn't works for general and specific situations", { lvl: 'B1' })
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u2l4s', prompt: 'Class survey. Ask three classmates: "Could you … when you were five?" Use: ride a bike · swim · climb trees · play the guitar · ride a skateboard · skate · sing · dance · hop · skip · cook. Note their answers.' },
          { b: 'ex', id: 'u2l4w', title: 't.write', inst: 'i.write', items: [
            W('Write up your survey in 40–60 words. Example: "Aisha could swim when she was five, but she couldn\'t ride a bike."', {
              min: 40, must: [['\\bcould\\b(?!n)', 'could'], ["\\bcouldn['’]?t\\b", "couldn't"], ['\\b(but|and|because)\\b', 'A linking word: but, and, because']],
              model: "I asked three classmates about the age of five. Aisha could swim, but she couldn't ride a bike. Wei could ride a bike and climb trees, but he couldn't skate. Nobody could cook. Farid could sing very well because his mother was a music teacher."
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 2.5 ───────────── */
    {
      id: 'u2l5', img: 'handbalance', mins: 60,
      title: L('Practice time', 'وقت التدريب', '练习时间'),
      focus: L('Mission stage 2; unit checkpoint', 'المرحلة ٢ من المهمة؛ مراجعة الوحدة', '任务二；单元检测'),
      stages: [
        { k: 'listen', blocks: [
          { b: 'img', src: 'handbalance', cap: 'Hours of practice for a few seconds on stage. Photo: Petri Heiskanen / Unsplash', pos: 'center 35%' },
          { b: 'audio', id: 'd:u2_practice' },
          { b: 'ex', id: 'u2l5a', title: 't.listen', inst: 'i.listen', items: [
            M('On which weekdays does Ivan practise?', ['Mondays and Wednesdays', 'Tuesdays and Thursdays', 'Tuesdays and Fridays', 'Every day'], 1, 'Listen to his first answer.', '"On Tuesdays and Thursdays at five o\'clock."'),
            M('What does he do first?', ['He jumps.', 'He climbs.', 'He skips.', 'He lifts weights.'], 2, 'Listen for "First".', '"First I skip for ten minutes."'),
            G('On Saturdays he practises at half past ___.', ['eight', '8'], 'It is in the morning.', '"In the morning, at half past eight."'),
            TF('Ivan practises on Sundays.', 'F', 'Listen for "never".', '"I never practise on Sundays."'),
            M('How long is each practice?', ['Ten minutes', 'One hour', 'Two hours', 'Five hours'], 2, 'Maya asks "How long …?"', '"Two hours."')
          ] }
        ] },
        { k: 'mission', blocks: [
          { b: 'text', md: '**Mission stage 2: add a practice time.** Ask your partner when they practise. Add this information to the weekly schedule: the day, the time and two activities.' },
          { b: 'planner', stage: 2 },
          { b: 'speak', id: 'u2l5s', prompt: '"When do you practise?" — "I practise on Tuesdays at five o\'clock. I jump and skip." Ask about three days.' }
        ] },
        { k: 'check', blocks: [
          { b: 'ex', id: 'u2chk', title: 't.check', inst: 'i.mixed', items: [
            M('To jump on one foot is to ___.', ['skip', 'hop', 'climb', 'catch'], 1, 'Think of hopscotch.', 'hop'),
            M('The strong acrobats ___ the others in the air.', ['shout', 'laugh', 'catch', 'dress'], 2, 'They take hold of them.', 'catch'),
            G('Look! Lily ___ (climb) the ladder.', ['is climbing'], '"Look!" tells you it is happening now.', 'is climbing'),
            G('The dancers ___ (dance) on the stage at the moment.', ['are dancing'], 'They + are + -ing.', 'are dancing'),
            M('You ___ run near the net. It is dangerous.', ['must', "mustn't", 'could', 'have to'], 1, 'It is not allowed.', "mustn't"),
            M('Artists ___ warm up before they practise.', ["mustn't", "couldn't", 'must', 'could'], 2, 'It is necessary.', 'must'),
            G("When I was four, I ___ ride a bike, but now I can.", ["couldn't", 'could not'], '"But now I can" shows the contrast.', "couldn't"),
            O('Could you swim when you were six?', 'Could + subject + verb.', 'Could you swim …?'),
            M("Tomorrow is a holiday. We ___ get up early.", ["mustn't", "don't have to", 'must', "couldn't"], 1, 'It is not necessary.', "don't have to", { lvl: 'B1' }),
            M('The door was locked, but we ___ open a window and get in.', ['could to', 'must', 'managed to', "mustn't"], 2, 'One occasion; they succeeded.', 'managed to', { lvl: 'B1' })
          ] }
        ] }
      ]
    }
  ]
});

