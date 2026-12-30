/* UNIT 9 — THE FOUR SEASONS (Week 9)
   Book links: Oxford Discover 1, Unit 7 "The Four Seasons" and Unit 8 "The Seasons of Arnold's Apple Tree"
   (seasons, weather, activities, simple present, describing activities; project: a seasons journal).
   All texts re-authored for adult A2–B1 learners. */

SY.passages.u9_seasons = {
  title: 'The four seasons',
  paras: [
    'Many countries have four seasons: spring, summer, autumn and winter. Each season has its own weather, its own colours and its own activities.',
    'In spring, the weather gets warmer and the days get longer. Flowers open and the trees get new green leaves. It is often rainy, so people carry umbrellas.',
    'Summer is the hottest season. The days are long and sunny, and the sea is warm. People go to the beach, swim and eat ice cream.',
    'In autumn, the weather gets cooler and windy. The leaves on the trees change colour: they turn red, orange and yellow, and then they fall to the ground. It is a good time to pick apples.',
    'Winter is the coldest season. The days are short and the nights are long. In some places it snows, and children build snowmen. People wear warm jackets and drink hot tea.',
    'Some countries, like Malaysia, are hot all year. They do not have four seasons. They have a rainy season instead.'
  ]
};

SY.passages.u9_apple = {
  title: 'The apple tree through the year',
  paras: [
    'There is an old apple tree in our garden, and it changes with every season.',
    'In winter, the tree is bare. It has no leaves, and sometimes there is snow on its branches. It looks asleep, but it is only resting.',
    'In spring, small white and pink flowers open on the branches. Bees visit the flowers, and the tree starts to grow new green leaves.',
    'In summer, the leaves are big and dark green, and the flowers become small, hard apples. The tree gives shade, so we sit under it in the afternoon.',
    'In autumn, the apples are red and ready. We pick them, make apple pie and share the apples with our neighbours. Then the leaves turn yellow and fall, and the year starts again.'
  ]
};

SY.passages.u9_world = {
  title: 'Weather around the world',
  paras: [
    'The weather is very different around the world. In Malaysia, it is hot and humid all year. There are no four seasons, but there is a rainy season, with heavy rain in the afternoon.',
    'In the Gulf countries, summer is extremely hot, often over forty degrees, so people stay inside in the afternoon. Winter is mild, and many families have picnics in the desert.',
    'In northern China, winter is very cold and it often snows. Rivers freeze, and people skate on the ice. In spring the weather is windy, and in autumn the air is fresh and clear.'
  ]
};

SY.passages.u9_model = {
  title: 'Model journal: My seasons',
  paras: [
    'Spring: It is warm and rainy. I always carry an umbrella, and I often sketch the flowers in the park.',
    'Summer: It is hot and sunny. I usually swim in the evening, and I sometimes paint outside.',
    'Autumn: It is cool and windy. The leaves turn red and yellow, so I take photos of them.',
    'Winter: It is cold and dark. I never go out early, but I always drink hot tea and draw at home.'
  ]
};

SY.dialogues.u9_fav = {
  title: 'My favourite season',
  cast: { S: ['Sofia', 'f'], K: ['Karim', 'm'] },
  lines: [
    ['S', 'Karim, what\'s your favourite season?'],
    ['K', 'I love winter. I like the cold weather and a hot cup of tea.'],
    ['S', 'Really? I never feel warm in winter. I prefer summer.'],
    ['K', 'Why? It\'s too hot for me!'],
    ['S', 'In summer, the days are long, and I always go to the beach with my friends.'],
    ['K', 'What do you do in autumn?'],
    ['S', 'In autumn, I usually walk in the park. The leaves are beautiful. And you?'],
    ['K', 'I often visit my uncle\'s farm. We pick apples.'],
    ['S', 'That sounds great. And spring?'],
    ['K', 'In spring, it rains a lot, so I never go out without an umbrella.'],
    ['S', 'Me too! But I sometimes forget it.']
  ]
};

SY.units.push({
  id: 'u9', n: 9, img: 'spring', pos: 'center 45%', tone: 'lime',
  title: L('The Four Seasons', 'الفصول الأربعة', '四季'),
  tagline: L('Weather, activities and an apple tree: plan the tour calendar and keep a seasons journal.', 'الطقس والأنشطة وشجرة تفاح: خطّط لتقويم الجولة واحتفظ بمفكّرة الفصول.', '天气、活动和一棵苹果树：规划巡演日历，写一本四季日记。'),
  tour: L('Seasons Journal', 'مفكّرة الفصول', '四季日记'),
  goals: [
    L('Name the seasons and describe the weather', 'أن تسمّي الفصول وتصف الطقس', '说出四季并描述天气'),
    L('Talk about seasonal activities with adverbs of frequency', 'أن تتحدث عن أنشطة الفصول بظروف التكرار', '用频率副词谈论各季节的活动'),
    L('Describe a process through the year with because and so', 'أن تصف عملية على مدار السنة باستخدام because و so', '用 because 和 so 描述一年中的变化'),
    L('Tour Book page 5: write a seasons journal', 'صفحة 5 من كتاب الجولة: اكتب مفكّرة الفصول', '巡演手册第 5 页：写一本四季日记')
  ],
  lessons: [
    /* ───────────── 9.1 ───────────── */
    {
      id: 'u9l1', img: 'spring', mins: 55,
      title: L('Four seasons', 'أربعة فصول', '四个季节'),
      focus: L('Seasons and weather vocabulary; a reading text; What\'s the weather like?', 'مفردات الفصول والطقس؛ نص قرائي؛ ما حال الطقس؟', '季节与天气词汇；阅读；What\'s the weather like?'),
      stages: [
        { k: 'warm', blocks: [
          { b: 'gallery', items: [['spring', 'spring', 'center 45%'], ['summer', 'summer', 'center 55%'], ['autumn', 'autumn', 'center 40%'], ['winter', 'winter', 'center 50%']] },
          { b: 'discuss', id: 'u9l1d', qs: ['Which season is each picture? How do you know?', 'Which season do you like best? Why?', 'Does your country have four seasons?'] }
        ] },
        { k: 'vocab', blocks: [
          { b: 'vocab', items: ['spring', 'summer', 'autumn', 'winter', 'weather', 'rainy', 'windy', 'snowy'] },
          { b: 'ex', id: 'u9l1a', title: 't.vocab', inst: 'i.match', items: [
            MT([['spring', 'flowers open and the days get longer'], ['summer', 'the hottest season of the year'], ['autumn', 'the leaves change colour and fall'], ['winter', 'the coldest season, with short days'], ['rainy', 'with a lot of rain'], ['windy', 'with a lot of wind']], 'Think of the picture for each word.', 'All eight words are in your glossary.')
          ] },
          { b: 'ex', id: 'u9l1b', title: 't.vocab', inst: 'i.gap', items: [
            G('Take an umbrella! It is very ___ today.', ['rainy', 'wet'], 'A lot of rain.', 'rainy'),
            G('The ___ is what the sky and the air are like: hot, cold, sunny or wet.', ['weather'], 'Sunny, cloudy, rainy …', 'weather'),
            G('In ___, the leaves turn red and yellow.', ['autumn', 'fall'], 'The season before winter.', 'autumn'),
            G('Children build snowmen when it is ___.', ['snowy', 'snowing'], 'With a lot of snow.', 'snowy'),
            G('It is too ___ to fly a kite. There is no wind.', ['calm'], 'The opposite of windy.', 'calm', { open: true })
          ] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u9_seasons' },
          { b: 'ex', id: 'u9l1c', title: 't.comp', inst: 'i.choose', items: [
            M('Which is the hottest season?', ['Spring', 'Summer', 'Autumn', 'Winter'], 1, 'Paragraph 3.', 'Summer is the hottest season.'),
            M('What happens to the leaves in autumn?', ['They get bigger.', 'They change colour and fall.', 'They turn blue.', 'They stay green.'], 1, 'Paragraph 4.', '"… they turn red, orange and yellow, and then they fall."'),
            M('Why do people carry umbrellas in spring?', ['It is often rainy.', 'It is very hot.', 'There is snow.', 'It is windy.'], 0, 'Paragraph 2.', '"It is often rainy, so people carry umbrellas."'),
            M('What do children build in winter?', ['Sandcastles', 'Snowmen', 'Kites', 'Boats'], 1, 'Paragraph 5.', 'Children build snowmen.'),
            TF('The days are short in winter.', 'T', 'Paragraph 5.', '"The days are short and the nights are long."'),
            TF('Malaysia has four seasons.', 'F', 'Last paragraph.', 'Malaysia is hot all year and has a rainy season.')
          ] },
          { b: 'ex', id: 'u9l1e', title: 't.b1', inst: 'i.choose', items: [
            M('"It is a good time to pick apples." Which season is this about?', ['Spring', 'Summer', 'Autumn', 'Winter'], 2, 'Paragraph 4.', 'Autumn is harvest time for apples.', { lvl: 'B1' }),
            M('What is the main idea of the whole text?', ['Every season has its own weather and activities.', 'Summer is the best season.', 'Rain is bad for flowers.', 'Only cold countries have seasons.'], 0, 'Think about the first paragraph.', 'Each season has its own weather, colours and activities.', { lvl: 'B1' })
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'weather' },
          { b: 'ex', id: 'u9l1f', title: 't.grammar', inst: 'i.choose', items: [
            M('___ the weather like in summer? — It\'s hot and sunny.', ['What\'s', 'Where\'s', 'Who\'s', 'When\'s'], 0, 'We ask about the weather with What …?', 'What\'s the weather like?'),
            M('It ___ today. Take an umbrella.', ['rain', 'is raining', 'rains', 'is rain'], 1, 'Now: is + -ing.', 'It is raining.'),
            M('It is ___ today. You need a jacket.', ['cold and windy', 'hot and sunny', 'warm and dry', 'clear and hot'], 0, 'Think about the jacket.', 'cold and windy'),
            G('It is hot and ___ today. I can see the sun. (sun)', ['sunny'], 'Add -y to the noun.', 'sunny'),
            G('It is ___ in the evening. I can\'t see the stars. (cloud)', ['cloudy'], 'Add -y.', 'cloudy')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u9l1w', title: 't.write', inst: 'i.write', items: [
            W('Write two sentences about the weather today and what you are wearing. Start with a capital letter and end with a full stop.', {
              min: 10, must: [['\\b(sunny|rainy|cloudy|windy|hot|cold|warm|cool|raining|snowing|humid)\\b', 'a weather word'], ['\\b(wear|wearing|have|jacket|shirt|umbrella|hat)\\b', 'what you wear'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['\\.\\s*$', 'Ends with a full stop', 'cs']],
              model: 'It is hot and sunny today. I am wearing a light T-shirt and a hat.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 9.2 ───────────── */
    {
      id: 'u9l2', img: 'summer', mins: 55,
      title: L('What do you do in summer?', 'ماذا تفعل في الصيف؟', '夏天你做什么？'),
      focus: L('Seasonal activities; adverbs of frequency; listening', 'أنشطة الفصول؛ ظروف التكرار؛ الاستماع', '季节活动；频率副词；听力'),
      stages: [
        { k: 'listen', blocks: [
          IMG('summer', 'Summer at the beach.', 'center 55%'),
          { b: 'text', md: 'Sofia and Karim talk about their favourite seasons. Listen: what does each person like, and what do they do?' },
          { b: 'audio', id: 'd:u9_fav' },
          { b: 'ex', id: 'u9l2a', title: 't.listen', inst: 'i.listen', items: [
            M('What is Karim\'s favourite season?', ['Summer', 'Winter', 'Spring', 'Autumn'], 1, 'Listen to his first answer.', 'He loves winter.'),
            M('Why does Sofia prefer summer?', ['The days are long and she goes to the beach.', 'It is very cold.', 'There is snow.', 'She has a holiday.'], 0, 'Listen to Sofia\'s reasons.', 'The days are long, and she always goes to the beach.'),
            M('What does Sofia usually do in autumn?', ['Pick apples', 'Walk in the park', 'Swim', 'Build a snowman'], 1, 'Sofia answers "What do you do in autumn?"', 'She usually walks in the park.'),
            M('Where does Karim often go in autumn?', ['To the beach', 'To his uncle\'s farm', 'To the park', 'To the mountains'], 1, 'Listen to Karim.', 'He often visits his uncle\'s farm.'),
            TF('Karim never goes out without an umbrella in spring.', 'T', 'Spring: it rains a lot.', '"I never go out without an umbrella."'),
            TF('Sofia never forgets her umbrella.', 'F', 'Her last line.', 'She sometimes forgets it.')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'freq' },
          { b: 'ex', id: 'u9l2b', title: 't.seq', inst: 'i.seq', items: [
            { t: 'seq', a: ['always', 'usually', 'often', 'sometimes', 'never'], h: 'From 100% of the time to 0%.', x: 'always (100%) → usually → often → sometimes → never (0%)' }
          ] },
          { b: 'ex', id: 'u9l2c', title: 't.grammar', inst: 'i.gap', items: [
            G('I ___ go to the beach in summer. (100%)', ['always'], 'Every time.', 'I always go to the beach.'),
            G('She ___ walks in the park in autumn. (most of the time)', ['usually'], 'Almost always.', 'She usually walks in the park.'),
            G('We ___ eat ice cream in winter. (0%)', ['never'], 'Not at any time.', 'We never eat ice cream in winter.'),
            G('He is ___ late for class. (not every time)', ['sometimes', 'often'], 'After the verb "be".', 'He is sometimes late.', { open: true }),
            G('I ___ carry an umbrella in spring. (very often)', ['always', 'usually', 'often'], 'Before the main verb.', 'I often carry an umbrella.', { open: true })
          ] },
          { b: 'ex', id: 'u9l2d', title: 't.words', inst: 'i.order', items: [
            O('I always carry an umbrella in spring.', 'Subject + adverb + verb.', 'I always carry an umbrella in spring.'),
            O('She is never late for the show.', 'After the verb "be", the adverb comes next.', 'She is never late for the show.'),
            O('We sometimes pick apples in autumn.', 'Adverb before the main verb.', 'We sometimes pick apples in autumn.')
          ] },
          { b: 'ex', id: 'u9l2e', title: 't.grammar', inst: 'i.choose', items: [
            M('Choose the correct sentence.', ['He goes always to the beach.', 'He always goes to the beach.', 'Always he goes to the beach.', 'He goes to always the beach.'], 1, 'The adverb comes before the main verb.', 'He always goes to the beach.'),
            M('Choose the correct sentence.', ['She never is late.', 'She is never late.', 'She is late never.', 'Never she is late.'], 1, 'After the verb "be".', 'She is never late.')
          ] }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u9l2f', title: 't.vocab', inst: 'i.match', items: [
            MT([['spring', 'plant flowers and carry an umbrella'], ['summer', 'swim in the sea and eat ice cream'], ['autumn', 'pick apples and walk on the leaves'], ['winter', 'wear a warm jacket and drink hot tea']], 'Think about the weather in each season.', 'These are typical activities.')
          ] },
          { b: 'ex', id: 'u9l2g', title: 't.listen', inst: 'i.dict', items: [
            D('I always go to the beach in summer.', 'Eight words.'),
            D('She usually walks in the park.', 'Six words.'),
            D('I never go out without an umbrella.', 'Seven words.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u9l2s', prompt: 'Ask three classmates: "What do you do in summer?" and "What do you do in winter?" Use always, usually, often, sometimes and never in your answers. Tell the class one surprising answer.' },
          { b: 'ex', id: 'u9l2w', title: 't.write', inst: 'i.write', items: [
            W('Write three sentences about what you do in your favourite season. Use a different adverb of frequency in each sentence.', {
              min: 15, must: [['\\b(always|usually|often|sometimes|never)\\b[\\s\\S]*\\b(always|usually|often|sometimes|never)\\b[\\s\\S]*\\b(always|usually|often|sometimes|never)\\b', 'three adverbs of frequency'], ['\\b(spring|summer|autumn|fall|winter|rainy season)\\b', 'a season'], ['[.!][\\s\\S]*[.!][\\s\\S]*[.!]', 'Three sentences']],
              model: 'In summer, I always get up early and swim. I usually draw in the park in the afternoon. I sometimes eat ice cream with my friends.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 9.3 ───────────── */
    {
      id: 'u9l3', img: 'apple', mins: 55,
      title: L('The apple tree through the year', 'شجرة التفاح على مدار السنة', '苹果树的一年'),
      focus: L('A text about change through the seasons; sequence; because and so', 'نص عن التغيّر عبر الفصول؛ التسلسل؛ because و so', '关于季节变化的短文；顺序；because 与 so'),
      stages: [
        { k: 'warm', blocks: [
          IMG('apple', 'Apples ready to pick.', 'center 45%'),
          { b: 'discuss', id: 'u9l3d', qs: ['Is there a special tree near your home? What does it look like in each season?', 'Which fruit do you like? In which season does it grow?', 'How can we show the passing of a year in a design?'] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u9_apple' },
          { b: 'ex', id: 'u9l3a', title: 't.comp', inst: 'i.choose', items: [
            M('What does the tree look like in winter?', ['It has red apples.', 'It is bare.', 'It has white flowers.', 'It is very green.'], 1, 'Paragraph 2.', 'It is bare, with no leaves.'),
            M('What visits the flowers in spring?', ['Birds', 'Bees', 'Children', 'Snow'], 1, 'Paragraph 3.', 'Bees visit the flowers.'),
            M('Why does the family sit under the tree in summer?', ['It gives shade.', 'It has apples.', 'It is cold.', 'It has flowers.'], 0, 'Paragraph 4.', '"The tree gives shade, so we sit under it."'),
            M('What do they make in autumn?', ['Apple juice', 'Apple pie', 'Apple soup', 'Tea'], 1, 'Paragraph 5.', 'They make apple pie.'),
            TF('The apple tree is dead in winter.', 'F', 'Paragraph 2.', 'It "looks asleep, but it is only resting".'),
            TF('The flowers become apples in summer.', 'T', 'Paragraph 4.', 'The flowers become small, hard apples.')
          ] },
          { b: 'ex', id: 'u9l3b', title: 't.seq', inst: 'i.seq', items: [
            { t: 'seq', a: ['The tree is bare and has snow on its branches.', 'Small flowers open and bees visit them.', 'The leaves are big and the flowers become small apples.', 'The apples are red and the family picks them.'], h: 'Follow the year: winter, spring, summer, autumn.', x: 'winter → spring → summer → autumn' }
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'becauseso' },
          { b: 'ex', id: 'u9l3c', title: 't.grammar', inst: 'i.choose', items: [
            M('The tree gives shade, ___ we sit under it in summer.', ['so', 'because', 'but', 'or'], 0, 'The second part is the result.', 'so = result'),
            M('We sit under the tree ___ it gives shade.', ['so', 'because', 'but', 'then'], 1, 'The second part is the reason.', 'because = reason'),
            M('It is raining, ___ I take an umbrella.', ['so', 'because', 'although', 'or'], 0, 'Result.', 'so'),
            M('I take an umbrella ___ it is raining.', ['so', 'because', 'but', 'and'], 1, 'Reason.', 'because'),
            G('The leaves fall in autumn, ___ the tree is bare in winter. (result)', ['so'], 'Result.', 'so'),
            G('The tree is bare ___ the leaves fall in autumn. (reason)', ['because'], 'Reason.', 'because')
          ] },
          { b: 'ex', id: 'u9l3e', title: 't.vocab', inst: 'i.gap', items: [
            G('In spring, the trees ___ new green leaves. (get)', ['get', 'grow'], 'The text says: "start to grow new green leaves".', 'get / grow', { open: true }),
            G('In autumn, the family ___ the apples. (pick)', ['picks'], 'The family = it, so add -s to the verb.', 'The family picks the apples.'),
            G('Bees ___ the flowers in spring. (visit)', ['visit'], 'Plural subject.', 'visit'),
            G('The tree ___ shade in summer. (give)', ['gives'], 'The tree = it.', 'The tree gives shade.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u9l3s', prompt: 'Describe a tree, a park or a street you know through the year. Say what it looks like in spring, summer, autumn and winter. Use because or so once.' },
          { b: 'ex', id: 'u9l3w', title: 't.write', inst: 'i.write', items: [
            W('Write four sentences about a tree, a park or a street in your town: one sentence for each season. Begin each sentence with "In spring", "In summer", "In autumn" or "In winter".', {
              min: 20, must: [['in spring', 'In spring'], ['in summer', 'In summer'], ['in (autumn|fall)', 'In autumn'], ['in winter', 'In winter']],
              model: 'In spring, the park is green and full of flowers. In summer, it is hot, so people sit in the shade. In autumn, the leaves turn orange and yellow. In winter, the trees are bare and the park is quiet.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 9.4 ───────────── */
    {
      id: 'u9l4', img: 'monsoon', mins: 55,
      title: L('Monsoon or snow?', 'موسم الأمطار أم الثلج؟', '雨季还是雪？'),
      focus: L('Weather around the world; comparing places', 'الطقس حول العالم؛ المقارنة بين الأماكن', '世界各地的天气；比较不同的地方'),
      stages: [
        { k: 'warm', blocks: [
          IMG('monsoon', 'Rain in a tropical forest.', 'center 45%'),
          { b: 'discuss', id: 'u9l4d', qs: ['What is the weather like where you live in December? And in July?', 'Which is better for you: very hot or very cold weather? Why?', 'How does the weather change your plans, your clothes or your mood?'] },
          { b: 'vocab', items: ['humid', 'mild', 'degrees', 'freeze'] }
        ] },
        { k: 'read', blocks: [
          IMG('winter', 'A snowy forest.', 'center 50%'),
          { b: 'read', id: 'u9_world' },
          { b: 'ex', id: 'u9l4a', title: 't.comp', inst: 'i.choose', items: [
            M('What is the weather like in Malaysia?', ['Cold and snowy', 'Hot and humid all year', 'Mild with four seasons', 'Windy and dry'], 1, 'Paragraph 1.', 'Hot and humid all year.'),
            M('When do people in the Gulf stay inside?', ['In winter', 'In summer afternoons', 'In spring', 'At night'], 1, 'Paragraph 2.', 'Summer is extremely hot, so people stay inside in the afternoon.'),
            M('What do families in the Gulf do in winter?', ['They have picnics in the desert.', 'They build snowmen.', 'They swim.', 'They stay inside.'], 0, 'Paragraph 2.', 'Winter is mild, and families have picnics in the desert.'),
            M('What happens to the rivers in northern China in winter?', ['They dry up.', 'They freeze.', 'They get warm.', 'They get bigger.'], 1, 'Paragraph 3.', 'Rivers freeze.'),
            TF('There are four seasons in Malaysia.', 'F', 'Paragraph 1.', 'There are no four seasons, but a rainy season.'),
            TF('The air in autumn in northern China is fresh and clear.', 'T', 'Paragraph 3.', '"In autumn the air is fresh and clear."')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'compare' },
          { b: 'ex', id: 'u9l4b', title: 't.grammar', inst: 'i.gap', items: [
            G('Summer is ___ than spring. (hot)', ['hotter'], 'Double the t, add -er.', 'hotter'),
            G('Winter is ___ than autumn. (cold)', ['colder'], 'Add -er.', 'colder'),
            G('Malaysia is ___ than northern China in January. (warm)', ['warmer'], 'Add -er.', 'warmer'),
            G('The Gulf is ___ than Malaysia in summer afternoons. (dry)', ['drier'], 'y → ier.', 'drier'),
            G('Summer is the ___ season of the year. (hot)', ['hottest'], 'The + -est.', 'the hottest')
          ] },
          { b: 'ex', id: 'u9l4c', title: 't.grammar', inst: 'i.choose', items: [
            M('Choose the correct sentence.', ['It is more cold in winter than in autumn.', 'It is colder in winter than in autumn.', 'It is coldder in winter than in autumn.', 'It is cold in winter than in autumn.'], 1, 'One-syllable adjective: add -er.', 'colder than'),
            M('Choose the correct sentence.', ['Winter is the coldest season.', 'Winter is the most cold season.', 'Winter is the colder season.', 'Winter is coldest season.'], 0, 'The + -est.', 'the coldest'),
            M('Which word completes the sentence? "Summer is hotter ___ spring."', ['than', 'that', 'then', 'as'], 0, 'Comparison word.', 'than', { lvl: 'B1' })
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u9l4s', prompt: 'Compare two places you know: "In my hometown it is … than in Malaysia." Say what the weather is like in July and in January. Your partner asks one question: "Which do you prefer?"' },
          { b: 'ex', id: 'u9l4w', title: 't.write', inst: 'i.write', items: [
            W('Write three or four sentences about the weather in your hometown in two different seasons. Use at least one comparison with "than".', {
              min: 18, must: [['\\bthan\\b', '"than"'], ['\\b(hot|cold|warm|cool|rainy|sunny|snowy|windy|humid|mild|dry)\\b', 'weather words'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['[.!]\\s*$', 'Ends with a full stop', 'cs']],
              model: 'In my hometown, summer is very hot and dry. Winter is colder than autumn, and it sometimes snows. Spring is warmer than winter, but it is often windy. I like autumn best because it is cool and clear.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 9.5 ───────────── */
    {
      id: 'u9l5', img: 'autumn', mins: 60,
      title: L('Tour Book page 5: Seasons Journal', 'صفحة 5 من كتاب الجولة: مفكّرة الفصول', '巡演手册第 5 页：四季日记'),
      focus: L('Project: a seasons journal; review and checkpoint', 'مشروع: مفكّرة الفصول؛ مراجعة واختبار قصير', '项目：四季日记；复习与小测'),
      stages: [
        { k: 'mission', blocks: [
          IMG('autumn', 'Autumn leaves: colour for the journal.', 'center 40%'),
          { b: 'text', md: '**Tour Book page 5: your Seasons Journal.** Write four short journal entries, one for each season (if your hometown has a rainy and a dry season, use those). In each entry write two sentences: the weather and what you do. Use adverbs of frequency. Read the model first.' },
          { b: 'read', id: 'u9_model' },
          { b: 'table', id: 'u9plan', title: 'Plan your journal', head: ['Season', 'Think: the weather', 'Think: what I do'], rows: [['Spring', 'warm? rainy?', 'carry an umbrella? sketch flowers?'], ['Summer', 'hot? sunny?', 'swim? paint outside?'], ['Autumn', 'cool? windy?', 'walk? take photos?'], ['Winter', 'cold? dark?', 'stay at home? draw?']] },
          { b: 'ex', id: 'u9l5w', title: 't.write', inst: 'i.write', items: [
            W('Write your Seasons Journal: four entries, two sentences each (eight sentences).', {
              min: 45, tb: 9,
              must: [['\\bspring\\b', 'spring'], ['\\bsummer\\b', 'summer'], ['\\b(autumn|fall)\\b', 'autumn'], ['\\bwinter\\b', 'winter'], ['\\b(always|usually|often|sometimes|never)\\b', 'an adverb of frequency'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['[.!]\\s*$', 'Ends with a full stop', 'cs']],
              model: 'Spring: It is warm and rainy. I always carry an umbrella, and I often sketch flowers in the park.\nSummer: It is hot and sunny. I usually swim in the evening, and I sometimes paint outside.\nAutumn: It is cool and windy. The leaves turn red and yellow, so I take photos of them.\nWinter: It is cold and dark. I never go out early, but I always drink hot tea and draw at home.'
            })
          ] },
          { b: 'speak', id: 'u9l5s', prompt: 'Read your journal to a partner. Your partner draws a small weather symbol for each season (sun, rain, leaf, snowflake) while you read.' }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u9l5a', title: 't.review', inst: 'i.mixed', items: [
            M('Which is the hottest season?', ['Spring', 'Summer', 'Autumn', 'Winter'], 1, 'Think about the beach.', 'Summer'),
            M('In ___, the leaves change colour and fall.', ['spring', 'summer', 'autumn', 'winter'], 2, 'Before winter.', 'autumn'),
            G('___ the weather like today? — It\'s windy.', ["what's", 'what is'], 'Ask about the weather.', "What's the weather like?"),
            G('I ___ carry an umbrella in spring. (100%)', ['always'], 'Every time.', 'always'),
            M('Choose the correct sentence.', ['She is always happy.', 'She always is happy.', 'Always she is happy.', 'She is happy always.'], 0, 'After "be".', 'She is always happy.'),
            G('Winter is ___ than autumn. (cold)', ['colder'], 'Comparative.', 'colder'),
            M('It is raining, ___ I take an umbrella.', ['so', 'because', 'but', 'or'], 0, 'Result.', 'so'),
            M('I take an umbrella ___ it is raining.', ['so', 'because', 'but', 'then'], 1, 'Reason.', 'because'),
            O('In spring, the park is green and full of flowers.', 'Time phrase, comma, then the sentence.', 'In spring, the park is green and full of flowers.'),
            M('A place with a lot of rain is ___.', ['rainy', 'windy', 'snowy', 'sunny'], 0, 'Think of the umbrella.', 'rainy'),
            M('Malaysia has ___.', ['four seasons', 'a rainy season', 'long snowy winters', 'no weather'], 1, 'From the reading text.', 'a rainy season'),
            M('Which sentence has the adverb in the correct place?', ['We sometimes pick apples in autumn.', 'We pick sometimes apples in autumn.', 'Sometimes we pick apples in autumn?', 'We pick apples sometimes in autumn?'], 0, 'Before the main verb.', 'We sometimes pick apples in autumn.', { lvl: 'B1' })
          ] },
          { b: 'ex', id: 'u9l5b', title: 't.listen', inst: 'i.dict', items: [
            D('Summer is the hottest season.', 'Five words.'),
            D('The leaves turn red and yellow.', 'Six words.'),
            D('It is cold and dark in winter.', 'Seven words.')
          ] }
        ] },
        { k: 'check', blocks: [
          IMG('umbrella', 'Look at the picture and answer.', 'center 50%', { ratio: '4/3' }),
          { b: 'text', md: '**Exam-style task.** Look at the picture. Complete the sentences, answer the questions, then write two sentences of your own.' },
          { b: 'ex', id: 'u9l5c', title: 't.exam', inst: 'i.short', items: [
            S('Complete: There are many colourful ___ in the sky.', [['umbrella']], 'umbrellas', 'What are the colourful things?', 'umbrellas', { open: true }),
            S('What colour is the sky behind the umbrellas?', [['blue']], 'blue', 'Look at the background.', 'blue', { open: true }),
            S('What is the weather like in the picture?', [['sunny', 'clear', 'nice', 'good', 'fine', 'dry', 'bright']], 'It is sunny.', 'Is there rain?', 'sunny / clear', { open: true }),
            S('When do people use umbrellas?', [['rain', 'rainy', 'sun', 'sunny', 'raining', 'wet']], 'They use them when it rains.', 'Use when + weather.', 'when it rains / when it is sunny', { open: true })
          ] },
          { b: 'ex', id: 'u9l5x', title: 't.write', inst: 'i.write', items: [
            W('Now write two sentences about the picture. Use a capital letter at the start and a full stop at the end of each sentence.', {
              min: 10, must: [['\\b(is|are|has|have|there is|there are)\\b', 'A verb: is, are, has, have …'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['\\.\\s*$', 'Ends with a full stop', 'cs']],
              model: 'There are many colourful umbrellas in the sky. The weather is sunny and the sky is blue.'
            })
          ] }
        ] }
      ]
    }
  ]
});
