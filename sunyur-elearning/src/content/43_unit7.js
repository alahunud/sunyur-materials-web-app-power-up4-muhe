/* UNIT 7 — ANIMAL HOMES (Week 7)
   Book links: Oxford Discover 1, Unit 5 "Animal Homes" and Unit 6 "My Friend Anak" (animal homes, times of day,
   question words where / what / who, describing animals, animals in reserves; project: an animal booklet).
   All texts re-authored for adult A2–B1 learners. */

SY.passages.u7_homes = {
  title: 'Animal homes',
  paras: [
    'Every animal needs a home. A home is a safe place to sleep, to eat and to look after the babies. But different animals have different homes.',
    'Birds make nests. A nest is usually in a tree, and it is made of small branches, grass and leaves. The mother bird puts her eggs in the nest and keeps them warm.',
    'Bees live in a hive. Thousands of bees live in one hive, and they all have a job. Some bees make honey and some look after the babies.',
    "Foxes and bears sleep in dens, and rabbits live in burrows under the ground. Spiders don't have a home like that. A spider makes a web, and it uses the web as a trap to catch food.",
    'Some animals make their home, and some find one. Fish live in ponds, rivers and the ocean. Orangutans build a new nest in the trees every night.'
  ]
};

SY.passages.u7_anak = {
  title: 'My friend Anak',
  paras: [
    'My name is Adam, and I am a ranger at a wildlife reserve in Borneo. A ranger is a person who looks after a reserve and its animals. My job is to protect the rainforest and the animals that live in it.',
    'My favourite animal here is Anak. In Malay, anak means child, and Anak is a young orangutan. Orangutans are big, orange apes with long arms. They live in trees, and they eat mostly fruit.',
    'When Anak came to the reserve, he was very small and he was afraid of the forest. Every morning I took him outside. He climbed a tree for the first time when he was two years old. It took him a long time, but he never stopped trying.',
    'Now Anak is four. In the morning, he looks for fruit. In the afternoon, he rests in the trees. Before it gets dark, he builds a new nest from branches and leaves, and he sleeps in it all night.',
    'Orangutans need the rainforest. It is their home. But people cut down the trees, and the orangutans lose their homes. That is why reserves are important. They give animals a safe place to live. When visitors come to see Anak, I tell them: protect the forest, and you protect his home.'
  ]
};

SY.passages.u7_model = {
  title: 'Model booklet page: the orangutan',
  paras: [
    'The orangutan is a big orange ape. It lives in the rainforests of Borneo and Sumatra. It eats fruit, leaves and insects. It sleeps in a nest in a tree, and it builds a new nest every night. An orangutan has long arms and strong hands, so it can climb very well. The word orangutan means "person of the forest", and we must protect its home.'
  ]
};

SY.dialogues.u7_night = {
  title: 'A walk at night',
  cast: { S: ['Sam', 'm2'], M: ['Maya', 'f'], O: ['Omar', 'm'] },
  lines: [
    ['S', 'Welcome to the reserve! Tonight we look for animals that wake up when the sun goes down.'],
    ['M', 'Why do they wake up at night?'],
    ['S', 'Because it\'s cooler and quieter. Many animals hunt in the dark.'],
    ['O', 'Who lives in that tree?'],
    ['S', 'An owl. It sleeps during the day and hunts at night.'],
    ['M', 'What does it eat?'],
    ['S', 'Mice and insects. Listen! Can you hear it?'],
    ['O', 'Yes! Where is it?'],
    ['S', 'On the high branch. Look at its big eyes. It sees very well in the dark.'],
    ['M', 'And the bats? Do they sleep at night too?'],
    ['S', 'No, they don\'t. Bats sleep in caves in the daytime and fly out in the evening.'],
    ['O', 'And what about the orangutans?'],
    ['S', 'They are different. They wake up at sunrise, eat fruit in the morning, rest in the afternoon, and build a nest before it gets dark. At night they sleep.']
  ]
};

SY.dialogues.u7_guess = {
  title: 'Guess the animal',
  cast: { M: ['Maya', 'f'], I: ['Ivan', 'm3'] },
  lines: [
    ['M', 'I\'m thinking of an animal. Ask me questions!'],
    ['I', 'Is it big or small?'],
    ['M', 'It\'s very small. It has six legs and it can fly.'],
    ['I', 'Where does it live?'],
    ['M', 'It lives in a hive with thousands of friends.'],
    ['I', 'What does it make?'],
    ['M', 'It makes something sweet and golden.'],
    ['I', 'A bee! Now it\'s my turn. It has four legs and a long tail. It lives in a den in the forest.'],
    ['M', 'What does it eat?'],
    ['I', 'It eats mice, fruit and eggs. It\'s orange, and it has a big white tail.'],
    ['M', 'A fox!'],
    ['I', 'Yes! You are very good at this game.']
  ]
};

SY.units.push({
  id: 'u7', n: 7, img: 'nest', pos: 'center 45%', tone: 'leaf',
  title: L('Animal Homes', 'بيوت الحيوانات', '动物的家'),
  tagline: L('Visit a wildlife reserve, meet Anak and design an animal booklet page.', 'زُر محمية للحياة البرية، وتعرّف على «أناك»، وصمّم صفحة من كتيّب الحيوانات.', '参观野生动物保护区，认识“阿纳克”，并设计一页动物小册子。'),
  tour: L('Animal booklet page', 'صفحة كتيّب الحيوانات', '动物小册子页面'),
  goals: [
    L('Name animal homes and say where animals live', 'أن تسمّي بيوت الحيوانات وتقول أين تعيش', '说出动物的家并说明动物住在哪里'),
    L('Ask and answer with where, what and who', 'أن تسأل وتجيب بـ where و what و who', '用 where、what、who 提问和回答'),
    L('Talk about animal routines with the simple present', 'أن تتحدث عن روتين الحيوانات بالمضارع البسيط', '用一般现在时谈论动物的日常习性'),
    L('Tour Book page 3: an animal booklet page', 'صفحة 3 من كتاب الجولة: صفحة كتيّب الحيوانات', '巡演手册第 3 页：动物小册子页面')
  ],
  lessons: [
    /* ───────────── 7.1 ───────────── */
    {
      id: 'u7l1', img: 'nest', mins: 55,
      title: L('Where do animals live?', 'أين تعيش الحيوانات؟', '动物住在哪里？'),
      focus: L('Animal homes; where, what and who questions; reading', 'بيوت الحيوانات؛ أسئلة where و what و who؛ القراءة', '动物的家；where、what、who 疑问句；阅读'),
      stages: [
        { k: 'warm', blocks: [
          { b: 'gallery', items: [['nest', 'a bird\'s home', 'center 50%'], ['hive', 'a bee\'s home', 'center 50%'], ['web', 'a spider\'s home', 'center 40%'], ['den', 'a fox\'s home', 'center 50%']] },
          { b: 'discuss', id: 'u7l1d', qs: ['Which animal home is the most interesting? Why?', 'Where do you think each animal in the pictures lives?', 'What animals live near your home or university?'] }
        ] },
        { k: 'vocab', blocks: [
          { b: 'vocab', items: ['nest', 'hive', 'den', 'web', 'burrow', 'pond', 'branch', 'insect'] },
          { b: 'ex', id: 'u7l1a', title: 't.vocab', inst: 'i.match', items: [
            MT([['bird', 'nest'], ['bee', 'hive'], ['spider', 'web'], ['fox', 'den'], ['rabbit', 'burrow'], ['fish', 'pond']], 'Think: where does each animal sleep or live?', 'These are the homes from the reading text.')
          ] },
          { b: 'ex', id: 'u7l1b', title: 't.vocab', inst: 'i.gap', items: [
            G('A bird puts its eggs in a ___.', ['nest'], 'It is made of small branches and grass.', 'nest'),
            G('Thousands of bees live in one ___.', ['hive'], 'Bees make honey there.', 'hive'),
            G('A spider catches food in its ___.', ['web'], 'A trap made of thin threads.', 'web'),
            G('A rabbit lives in a ___ under the ground.', ['burrow'], 'A hole in the ground.', 'burrow'),
            G('The bird sat on a ___ of the tree.', ['branch'], 'A part of a tree that grows out of the trunk.', 'branch'),
            G('A fly, an ant and a bee are all ___.', ['insects', 'insect'], 'Small animals with six legs.', 'insects')
          ] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u7_homes' },
          { b: 'ex', id: 'u7l1c', title: 't.comp', inst: 'i.choose', items: [
            M('Where do bees live?', ['In a nest', 'In a hive', 'In a burrow', 'In a web'], 1, 'Paragraph 3.', 'Bees live in a hive.'),
            M('What is a nest made of?', ['Stones and sand', 'Small branches, grass and leaves', 'Honey and water', 'Mud only'], 1, 'Paragraph 2.', '"… small branches, grass and leaves."'),
            M('Who lives in a burrow?', ['Foxes', 'Bears', 'Rabbits', 'Spiders'], 2, 'Paragraph 4.', 'Rabbits live in burrows under the ground.'),
            M('What does a spider use its web for?', ['To sleep', 'To catch food', 'To keep babies warm', 'To hide from the sun'], 1, 'Paragraph 4.', 'The web is a trap to catch food.'),
            TF('All animals have the same kind of home.', 'F', 'Paragraph 1.', '"Different animals have different homes."'),
            TF('Orangutans use the same nest every night.', 'F', 'Last sentence.', 'They build a new nest every night.'),
            S('What do some bees do in the hive? Give one job.', [['honey', 'babies', 'look after', 'make']], 'Some bees make honey and some look after the babies.', 'Paragraph 3.', 'make honey / look after the babies')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'qwords' },
          { b: 'ex', id: 'u7l1e', title: 't.grammar', inst: 'i.choose', items: [
            M('___ do birds put their eggs? — In a nest.', ['Who', 'Where', 'What', 'When'], 1, 'The answer is a place.', 'Where'),
            M('___ lives in a hive? — Bees.', ['Where', 'Who', 'What', 'Why'], 1, 'The answer is a person or animal.', 'Who'),
            M('___ does a spider make? — A web.', ['Who', 'Where', 'What', 'How'], 2, 'The answer is a thing.', 'What'),
            M('___ do foxes sleep? — In dens.', ['Where', 'What', 'Who', 'Which'], 0, 'A place.', 'Where'),
            M('___ builds a new nest every night? — The orangutan.', ['What', 'Where', 'Who', 'When'], 2, 'The answer is an animal.', 'Who builds …?'),
            O('Where do rabbits live?', 'Question word + do + subject + verb.', 'Where do rabbits live?')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u7l1w', title: 't.write', inst: 'i.write', items: [
            W('Choose an animal. Write two sentences: say where it lives and what its home is called. Start with a capital letter and end with a full stop.', {
              min: 10, must: [['\\b(live|lives|sleep|sleeps|make|makes|build|builds)\\b', 'lives / sleeps / makes'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['\\.\\s*$', 'Ends with a full stop', 'cs']],
              model: 'A rabbit lives under the ground. Its home is called a burrow.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 7.2 ───────────── */
    {
      id: 'u7l2', img: 'owl', mins: 55,
      title: L('Day and night', 'النهار والليل', '白天与夜晚'),
      focus: L('Times of day; animal routines; simple present', 'أوقات اليوم؛ روتين الحيوانات؛ المضارع البسيط', '一天中的时段；动物的作息；一般现在时'),
      stages: [
        { k: 'warm', blocks: [
          IMG('owl', 'An owl at night. Does it sleep or hunt now?', 'center 40%'),
          { b: 'discuss', id: 'u7l2d', qs: ['Are you active in the morning or at night? Which animal are you like?', 'Which animals are awake at night in your country?', 'Why do some animals sleep in the day?'] },
          { b: 'vocab', items: ['morning', 'afternoon', 'evening', 'night', 'nocturnal', 'hunt'] }
        ] },
        { k: 'listen', blocks: [
          { b: 'text', md: 'Sam is a ranger. He takes Maya and Omar on a night walk in the reserve. Listen: which animals do they talk about, and when are they active?' },
          { b: 'audio', id: 'd:u7_night' },
          { b: 'ex', id: 'u7l2a', title: 't.listen', inst: 'i.listen', items: [
            M('When does the owl hunt?', ['In the morning', 'At night', 'In the afternoon', 'At sunrise'], 1, 'Sam: "It sleeps during the day and hunts at night."', 'At night.'),
            M('What does the owl eat?', ['Fruit', 'Mice and insects', 'Honey', 'Fish'], 1, 'Maya asks what it eats.', 'Mice and insects.'),
            M('Where is the owl?', ['On the ground', 'In a cave', 'On the high branch', 'In a burrow'], 2, 'Omar asks where it is.', 'On the high branch.'),
            M('Where do bats sleep in the daytime?', ['In nests', 'In caves', 'In webs', 'In ponds'], 1, 'Listen to Sam\'s answer about bats.', 'In caves.'),
            TF('Orangutans wake up at sunrise.', 'T', 'Sam describes their day.', '"They wake up at sunrise …"'),
            TF('Orangutans sleep in the daytime.', 'F', 'They are active in the day.', 'They eat in the morning and rest in the afternoon.'),
            M('Why do many animals hunt at night?', ['Because it is cooler and quieter.', 'Because they can\'t see in the day.', 'Because food is cheaper.', 'Because it is the law.'], 0, 'Sam\'s first answer.', '"Because it\'s cooler and quieter."', { lvl: 'B1' })
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'simplepres' },
          { b: 'ex', id: 'u7l2b', title: 't.grammar', inst: 'i.gap', items: [
            G('An owl ___ in the day and hunts at night. (sleep)', ['sleeps'], 'He / she / it + -s.', 'An owl sleeps in the day.', { say: 'An owl sleeps in the day and hunts at night.' }),
            G('A bat ___ in caves in the daytime. (sleep)', ['sleeps'], 'Singular subject: add -s.', 'sleeps'),
            G('Bees ___ honey in the hive. (make)', ['make'], 'Plural subject: no -s.', 'make'),
            G("A bat ___ sleep at night. (negative)", ["doesn't", 'does not'], 'Negative: does not / doesn\'t.', "doesn't"),
            G('___ bats sleep at night? — No, they don\'t.', ['do'], 'Plural: Do …?', 'Do bats sleep at night?'),
            G('What ___ an owl eat? (do / does)', ['does'], 'Singular: does.', 'What does an owl eat?')
          ] },
          { b: 'ex', id: 'u7l2c', title: 't.vocab', inst: 'i.sort', items: [
            ST(['Active in the day', 'Active at night'], [['bee', 0], ['owl', 1], ['bat', 1], ['butterfly', 0], ['hedgehog', 1], ['squirrel', 0], ['orangutan', 0], ['firefly', 1]], 'Nocturnal animals wake up when the sun goes down.', 'Day: bee, butterfly, squirrel, orangutan. Night: owl, bat, hedgehog, firefly.')
          ] }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u7l2e', title: 't.words', inst: 'i.order', items: [
            O('An owl sleeps during the day.', 'Subject, verb (with -s), time.', 'An owl sleeps during the day.'),
            O('Orangutans build a nest before it gets dark.', 'Subject + verb + object + time.', 'Orangutans build a nest before it gets dark.'),
            O('Does a bat sleep at night?', 'Does + subject + base verb.', 'Does a bat sleep at night?')
          ] },
          { b: 'ex', id: 'u7l2f', title: 't.listen', inst: 'i.dict', items: [
            D('An owl sleeps during the day.', 'Six words.'),
            D('Bats fly out in the evening.', 'Six words.'),
            D('Orangutans eat fruit in the morning.', 'Six words.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u7l2s', prompt: 'Tell your partner about the day of one animal: "A bee wakes up early. It flies to flowers in the morning. At night it sleeps in the hive." Your partner guesses the animal if you hide its name.' },
          { b: 'ex', id: 'u7l2w', title: 't.write', inst: 'i.write', items: [
            W('Write three sentences about an animal\'s day: morning, afternoon and night. Use the simple present.', {
              min: 18, must: [['\\b(morning)\\b', 'morning'], ['\\b(afternoon|evening)\\b', 'afternoon / evening'], ['\\b(night)\\b', 'night'], ['\\b\\w+s\\b', 'a verb with -s']],
              model: 'In the morning, an orangutan looks for fruit. In the afternoon, it rests in the trees. At night, it sleeps in its nest.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 7.3 ───────────── */
    {
      id: 'u7l3', img: 'orangutan', mins: 55,
      title: L('My friend Anak', 'صديقي «أناك»', '我的朋友阿纳克'),
      focus: L('Reading about a reserve; explaining words; question words', 'القراءة عن محمية؛ شرح الكلمات؛ كلمات الاستفهام', '阅读保护区故事；解释词义；疑问词'),
      stages: [
        { k: 'warm', blocks: [
          IMG('orangutan', 'An orangutan. The word means "person of the forest".', 'center 40%'),
          { b: 'discuss', id: 'u7l3d', qs: ['What do you know about orangutans?', 'What is a wildlife reserve? Have you visited one?', 'Why do animals need a safe home?'] },
          { b: 'vocab', items: ['reserve', 'ranger', 'rainforest', 'protect', 'ape', 'fruit'] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u7_anak' },
          { b: 'ex', id: 'u7l3a', title: 't.comp', inst: 'i.choose', items: [
            M('Who is Adam?', ['A visitor', 'A ranger', 'A teacher', 'A farmer'], 1, 'Paragraph 1.', 'Adam is a ranger at a wildlife reserve.'),
            M('Where is the reserve?', ['In Africa', 'In Borneo', 'In Australia', 'In Europe'], 1, 'Paragraph 1.', 'A wildlife reserve in Borneo.'),
            M('What does "anak" mean in Malay?', ['Tree', 'Fruit', 'Child', 'Friend'], 2, 'Paragraph 2.', '"In Malay, anak means child."'),
            M('What do orangutans eat?', ['Mostly fruit', 'Mostly fish', 'Mostly insects', 'Mostly honey'], 0, 'Paragraph 2.', 'They eat mostly fruit.'),
            M('How old was Anak when he climbed a tree for the first time?', ['One', 'Two', 'Four', 'Ten'], 1, 'Paragraph 3.', 'He was two years old.'),
            TF('Anak builds a new nest before it gets dark.', 'T', 'Paragraph 4.', '"… he builds a new nest from branches and leaves."'),
            TF('People help orangutans by cutting down trees.', 'F', 'Paragraph 5.', 'Cutting down trees makes orangutans lose their homes.')
          ] },
          { b: 'ex', id: 'u7l3b', title: 't.b1', inst: 'i.choose', items: [
            M('"Protect the forest, and you protect his home." What does Adam want visitors to do?', ['Take photos', 'Help to keep the forest safe', 'Feed the animals', 'Build new houses'], 1, 'Think about the word "protect".', 'To protect = to keep safe.', { lvl: 'B1' }),
            M('Why are reserves important?', ['They are cheap to build.', 'They give animals a safe place to live.', 'They are good for shopping.', 'They have many tourists.'], 1, 'Last paragraph.', '"They give animals a safe place to live."', { lvl: 'B1' })
          ] }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u7l3c', title: 't.vocab', inst: 'i.match', items: [
            MT([['ranger', 'a person who looks after a reserve'], ['reserve', 'a safe area for wild animals'], ['rainforest', 'a thick forest with a lot of rain'], ['protect', 'keep safe from danger'], ['ape', 'a big animal like a monkey, with no tail'], ['nest', 'a bird\'s home, or a place an orangutan sleeps']], 'Explain each word to yourself in your own words.', 'You can now explain these words to a friend.')
          ] },
          { b: 'ex', id: 'u7l3d2', title: 't.grammar', inst: 'i.sort', items: [
            ST(['A person or animal', 'A place', 'A thing'], [['Who', 0], ['Where', 1], ['What', 2]], 'Match the question word to the kind of answer.', 'Who = a person or animal. Where = a place. What = a thing.')
          ] },
          { b: 'ex', id: 'u7l3e', title: 't.grammar', inst: 'i.gap', items: [
            G('___ is a ranger? — A person who looks after a reserve.', ['what'], 'The answer defines a word.', 'What is a ranger?'),
            G('___ does Anak sleep? — In a nest in the trees.', ['where'], 'The answer is a place.', 'Where does Anak sleep?'),
            G('___ looks after Anak? — Adam.', ['who'], 'The answer is a person.', 'Who looks after Anak?'),
            G('___ does Anak eat? — Mostly fruit.', ['what'], 'The answer is a thing.', 'What does Anak eat?')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u7l3s', prompt: 'Interview Adam the ranger. Your partner is Adam. Ask three questions with Who, What and Where about Anak and the reserve.' },
          { b: 'ex', id: 'u7l3w', title: 't.write', inst: 'i.write', items: [
            W('Write three questions about Anak or the reserve. Use Who, What and Where. End each question with a question mark.', {
              min: 12, must: [['\\bwho\\b', 'Who'], ['\\bwhat\\b', 'What'], ['\\bwhere\\b', 'Where'], ['\\?[\\s\\S]*\\?[\\s\\S]*\\?', 'Three question marks']],
              model: 'Who looks after Anak? What does Anak eat? Where does he sleep at night?'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 7.4 ───────────── */
    {
      id: 'u7l4', img: 'reserve', mins: 55,
      title: L('Describe an animal', 'صِف حيوانًا', '描述一种动物'),
      focus: L('It has, it can, it lives, it eats; discussion', 'It has و it can و it lives و it eats؛ نقاش', 'It has、it can、it lives、it eats；讨论'),
      stages: [
        { k: 'listen', blocks: [
          IMG('reserve', 'The canopy of a rainforest reserve.', 'center 45%'),
          { b: 'text', md: 'Maya and Ivan play a guessing game: they describe an animal and the other person asks questions. Listen: which two animals do they describe?' },
          { b: 'audio', id: 'd:u7_guess' },
          { b: 'ex', id: 'u7l4a', title: 't.listen', inst: 'i.listen', items: [
            M('How many legs does Maya\'s animal have?', ['Four', 'Six', 'Eight', 'Two'], 1, 'Maya: "It has … legs."', 'Six legs.'),
            M('Where does Maya\'s animal live?', ['In a den', 'In a nest', 'In a hive', 'In a web'], 2, 'Maya answers Ivan\'s question.', 'In a hive.'),
            M('What does Maya\'s animal make?', ['Silk', 'Something sweet and golden', 'Milk', 'Nothing'], 1, 'Maya answers: "What does it make?"', 'Honey (sweet and golden).'),
            M('Ivan\'s animal lives in ___.', ['a den in the forest', 'a hive', 'the ocean', 'a pond'], 0, 'Ivan: "It lives in a …"', 'A den in the forest.'),
            TF('Ivan\'s animal eats mice, fruit and eggs.', 'T', 'Ivan answers Maya\'s question.', '"It eats mice, fruit and eggs."'),
            M('What is Ivan\'s animal?', ['A fox', 'A bear', 'A rabbit', 'A bat'], 0, 'Maya guesses at the end.', 'A fox.')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'describe' },
          { b: 'ex', id: 'u7l4b', title: 't.grammar', inst: 'i.gap', items: [
            G('It ___ six legs and two wings. (have)', ['has'], 'It + has.', 'It has six legs.'),
            G('A bee ___ fly very fast. (can)', ['can'], 'Ability: can + verb.', 'A bee can fly.'),
            G('It ___ in a hive. (live)', ['lives'], 'It + lives.', 'It lives in a hive.'),
            G('It ___ fruit and leaves. (eat)', ['eats'], 'It + eats.', 'It eats fruit and leaves.'),
            G('An orangutan is very ___. (≠ weak)', ['strong'], 'The opposite of weak.', 'strong'),
            G('A snail is very ___. (≠ fast)', ['slow'], 'The opposite of fast.', 'slow')
          ] },
          { b: 'ex', id: 'u7l4c', title: 't.vocab', inst: 'i.choose', items: [
            M('Which sentence describes a bat?', ['It sleeps in caves and flies at night.', 'It lives in a hive and makes honey.', 'It makes a web.', 'It lives in a pond.'], 0, 'Think about the night walk.', 'A bat sleeps in caves and flies out in the evening.'),
            M('Which animal "builds a new nest every night"?', ['An owl', 'An orangutan', 'A bee', 'A rabbit'], 1, 'Read about Anak.', 'An orangutan.'),
            M('Which sentence is correct?', ['It have long arms.', 'It has long arms.', 'It haves long arms.', 'It is have long arms.'], 1, 'It + has.', 'It has long arms.')
          ] }
        ] },
        { k: 'practice', blocks: [
          { b: 'text', md: '**Talk about it.** Wild animals: reserve or zoo? Think about these questions and share your opinion in two or three sentences.' },
          { b: 'discuss', id: 'u7l4d', qs: ['Is it a good idea to keep wild animals in zoos? Why or why not?', 'What can people do to protect animals\' homes?', 'Which animal would you like to see in the wild? Where does it live?'] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u7l4s', prompt: 'Describe an animal without saying its name. Say where it lives, what it eats and one thing it can do. Your partner guesses. "It is very big. It lives in the sea. It can swim and it eats small fish."' },
          { b: 'ex', id: 'u7l4w', title: 't.write', inst: 'i.write', items: [
            W('Write four sentences about an animal: say what it is like, what it has, where it lives and what it eats.', {
              min: 20, must: [['\\bit (is|has|can|lives|eats)\\b|\\b(is|has|can|lives|eats)\\b', 'is / has / can / lives / eats'], ['\\b(live|lives|home|in a|in the)\\b', 'where it lives'], ['\\b(eat|eats|food)\\b', 'what it eats'], ['^[A-Z]', 'Starts with a capital letter', 'cs']],
              model: 'The fox is a clever animal. It has a big white tail and sharp ears. It lives in a den in the forest. It eats mice, fruit and eggs.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 7.5 ───────────── */
    {
      id: 'u7l5', img: 'hive', mins: 60,
      title: L('Tour Book page 3: Animal booklet', 'صفحة 3 من كتاب الجولة: كتيّب الحيوانات', '巡演手册第 3 页：动物小册子'),
      focus: L('Project: an animal booklet page; review and checkpoint', 'مشروع: صفحة من كتيّب الحيوانات؛ مراجعة واختبار قصير', '项目：一页动物小册子；复习与小测'),
      stages: [
        { k: 'mission', blocks: [
          IMG('hive', 'Bees at work in the hive.', 'center 50%'),
          { b: 'text', md: '**Tour Book page 3: an animal booklet page.** The reserve in Borneo wants a small booklet for visitors. Design one page about an animal: write 5 or 6 sentences. Say what it is, where it lives, what it eats, what it does in the day or at night, and one special fact. Read the model first.' },
          { b: 'read', id: 'u7_model' },
          { b: 'table', id: 'u7plan', title: 'Plan your page', head: ['Question', 'Think about …'], rows: [['What is the animal?', 'a name: orangutan, owl, bee …'], ['Where does it live?', 'a tree? a cave? a pond?'], ['What does it eat?', 'fruit? insects? leaves?'], ['What does it do in the day or at night?', 'sleeps? hunts? builds a nest?'], ['One special fact', 'something surprising']] },
          { b: 'ex', id: 'u7l5w', title: 't.write', inst: 'i.write', items: [
            W('Write your booklet page (5 or 6 sentences) about an animal.', {
              min: 40, tb: 7,
              must: [['\\b(lives|live|home|nest|hive|den|burrow|web)\\b', 'where it lives'], ['\\b(eats|eat|food)\\b', 'what it eats'], ['\\b(day|night|morning|evening|afternoon|every)\\b', 'day or night'], ['(\\.[^.]*){5}', 'At least five sentences'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['[.!]\\s*$', 'Ends with a full stop', 'cs']],
              model: 'The bee is a small insect with six legs and two wings. It lives in a hive with thousands of other bees. It eats a sweet liquid from flowers. In the day, it flies from flower to flower. Some bees make honey and some look after the babies. A bee can visit thousands of flowers in one day.'
            })
          ] },
          { b: 'speak', id: 'u7l5s', prompt: 'Present your booklet page to your partner in one minute. Then your partner asks you two questions with Where, What or Who.' }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u7l5a', title: 't.review', inst: 'i.mixed', items: [
            M('A rabbit lives in a ___.', ['nest', 'hive', 'burrow', 'web'], 2, 'Under the ground.', 'burrow'),
            M('___ do bees live? — In a hive.', ['Who', 'Where', 'What', 'Why'], 1, 'A place.', 'Where'),
            G('A spider ___ a web. (make)', ['makes'], 'It + verb + s.', 'makes'),
            G('An owl ___ sleep at night. (negative)', ["doesn't", 'does not'], 'Negative form.', "doesn't"),
            M('Animals that wake up when the sun goes down are ___.', ['nocturnal', 'common', 'reliable', 'simple'], 0, 'A word from lesson 2.', 'nocturnal'),
            G('___ does an orangutan eat? — Mostly fruit.', ['what'], 'A thing.', 'What'),
            M('Which sentence is correct?', ['It have a long tail.', 'It has a long tail.', 'It haves a long tail.', 'It are a long tail.'], 1, 'It + has.', 'It has a long tail.'),
            M('A person who looks after a reserve is a ___.', ['ranger', 'tourist', 'leader', 'scientist'], 0, 'The text about Anak.', 'ranger'),
            O('Where does Anak sleep at night?', 'Question word + does + subject + verb.', 'Where does Anak sleep at night?'),
            M('"Protect" means ___.', ['to keep safe', 'to cut down', 'to look for', 'to make a noise'], 0, 'Think about the forest.', 'to keep safe'),
            G('Bats ___ in caves in the daytime. (sleep)', ['sleep'], 'Plural subject.', 'sleep'),
            M('Which is a good reason why reserves are important?', ['They give animals a safe home.', 'They are near cities.', 'They have big car parks.', 'They are very old.'], 0, 'Read paragraph 5 again.', 'Safe homes for animals.', { lvl: 'B1' })
          ] },
          { b: 'ex', id: 'u7l5b', title: 't.listen', inst: 'i.dict', items: [
            D('Rabbits live in burrows under the ground.', 'Seven words.'),
            D('A spider makes a web.', 'Five words.'),
            D('Bees live in a hive.', 'Five words.')
          ] }
        ] },
        { k: 'check', blocks: [
          IMG('den', 'Look at the picture and answer.', 'center 45%', { ratio: '4/3' }),
          { b: 'text', md: '**Exam-style task.** Look at the picture. Complete the sentences, answer the questions, then write two sentences of your own.' },
          { b: 'ex', id: 'u7l5c', title: 't.exam', inst: 'i.short', items: [
            S('Complete: There are two small ___ on the grass.', [['fox', 'animal', 'cub', 'kit', 'pup']], 'foxes / animals', 'What can you see?', 'foxes / animals / cubs', { open: true }),
            S('What colour are the animals?', [['grey', 'gray', 'white', 'brown']], 'grey / white', 'Look at their fur.', 'grey / white', { open: true }),
            S('What is the animal on the left doing?', [['look', 'stand', 'sit', 'watch', 'play']], 'It is looking at the camera.', 'Use is + verb-ing.', 'It is looking / standing / sitting …', { open: true }),
            S('Where do you think these animals live?', [['den', 'hole', 'forest', 'ground', 'cold', 'north', 'arctic', 'snow', 'tundra']], 'I think they live in a den.', 'Use lives in …', 'in a den / in a cold place', { open: true })
          ] },
          { b: 'ex', id: 'u7l5x', title: 't.write', inst: 'i.write', items: [
            W('Now write two sentences about the picture. Use a capital letter at the start and a full stop at the end of each sentence.', {
              min: 10, must: [['\\b(is|are|has|have|can|lives|live)\\b', 'A verb: is, are, has, can …'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['\\.\\s*$', 'Ends with a full stop', 'cs']],
              model: 'There are two grey animals on the grass. They look very soft and they live in a den.'
            })
          ] }
        ] }
      ]
    }
  ]
});
