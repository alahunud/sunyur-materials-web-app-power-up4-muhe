/* UNIT 5 — LET'S MAKE COLOURS (Week 5)
   Book links: Oxford Discover 1, Unit 4 "Let's Make Colors!" (Big Question: Where can we see colors?);
   Great Writing 1, Unit 1 (capital letters and end punctuation). All texts re-authored for adult A2–B1 learners. */

SY.passages.u5_colours = {
  title: "Let's make colours!",
  paras: [
    'Look around you. Colours are everywhere: in the sky, in the sea, on the street and on your screen. But how do we make colours? Artists know a secret. You can make almost every colour from only three.',
    "These three colours are the primary colours: red, yellow and blue. You can't make a primary colour by mixing other colours. Every other colour starts here.",
    'Now mix two primary colours together. Red and yellow make orange. Yellow and blue make green. Blue and red make purple. These new colours are the secondary colours.',
    'Artists put all the colours in a circle. It is called a colour wheel. The primary colours are far from each other, and the secondary colours sit between them. Colours next to each other on the wheel look calm together. Colours opposite each other, like blue and orange, look strong and exciting.',
    'Try it yourself! Put a little red paint on a plate. Add some yellow, a little at a time. What happens? The red turns orange. Add more yellow and the orange becomes lighter. Add a little blue and it becomes brown. Mix carefully!'
  ]
};

SY.passages.u5_screens = {
  title: 'Design note: light and ink',
  paras: [
    'Designers know that colour works in two different ways. On a screen, colours are made of light. A screen starts with black and adds light. The three primary colours of light are red, green and blue. We call this system RGB.',
    'On paper, colours are made of ink. Paper starts white, and ink takes light away. Printers use four inks: cyan, magenta, yellow and black. We call this system CMYK.',
    'This is why a poster can look different on paper and on a screen. A good designer always checks the colours before printing.'
  ]
};

SY.passages.u5_mural = {
  title: 'The ocean mural',
  paras: [
    'On the last day in Penang, the Diversicus artists painted a mural. A mural is a big picture on a wall. The wall was white and very long, so there was a lot of space to fill.',
    'First, the team mixed the paint. They made yellow for the sand, blue for the ocean and green for the seaweed. Maya mixed red and yellow to make orange. "Not too much yellow!" said Ivan.',
    'Then they painted the picture. The sand is at the bottom, and the ocean is above it. A red fish swims next to the seaweed. A purple starfish sits under a big seashell. An orange jellyfish floats in the blue water.',
    'By the evening, the wall was full of colour. Hundreds of people stopped to look. "It looks like the real ocean!" said a little girl. Maya smiled. "We made every colour ourselves," she said.'
  ]
};

SY.passages.u5_model = {
  title: 'Model chart: our Colour Mix Chart',
  paras: [
    'Red and yellow make orange. Yellow and blue make green. Blue and red make purple.',
    'Red, yellow and blue are the primary colours. Orange, green and purple are the secondary colours.',
    'Warm colours, like red and orange, look hot and busy. Cool colours, like blue and green, look calm. We use warm colours for the day shows and cool colours for the night shows.'
  ]
};

SY.dialogues.u5_mix = {
  title: 'Mixing paint for the mural',
  cast: { I: ['Ivan', 'm3'], M: ['Maya', 'f'] },
  lines: [
    ['I', 'Maya, we need orange paint for the fish. Do we have any?'],
    ['M', 'No, we only have red and yellow. Let\'s mix them.'],
    ['I', 'What happens if I put red and yellow together?'],
    ['M', 'You get orange. Add the yellow slowly.'],
    ['I', 'Hmm, it\'s very dark. Is that orange?'],
    ['M', 'Not yet. It\'s too red. Add more yellow.'],
    ['I', 'Now it\'s perfect! What about green for the seaweed?'],
    ['M', 'Mix blue and yellow. And if you want a dark green, add a little blue.'],
    ['I', 'Can I make purple from red and blue?'],
    ['M', 'Yes, purple is a secondary colour too. But be careful. If you add yellow, you get brown.'],
    ['I', 'Brown? That\'s not good for the mural!'],
    ['M', 'It\'s good for the sand under the water. We can use it there.']
  ]
};

SY.dialogues.u5_costume = {
  title: 'At the costume shop',
  cast: { P: ['Priya', 'f2'], M: ['Maya', 'f'], O: ['Omar', 'm'] },
  lines: [
    ['P', 'Hi, Omar! Come in. Today we try on the costumes for the new show.'],
    ['O', 'Great! I like colourful clothes. What have I got?'],
    ['P', 'You have a blue jacket, green pants and yellow sneakers.'],
    ['O', 'Wow, that\'s a lot of colours! Is that OK?'],
    ['P', 'It\'s perfect for a clown. Now, where\'s your hat?'],
    ['M', 'There\'s an orange hat on the table, next to the mirror.'],
    ['O', 'I see it. And there\'s a purple T-shirt under the hat.'],
    ['P', 'That\'s your T-shirt. Put it on, please.'],
    ['O', 'OK. Hmm, these pants are too long.'],
    ['P', 'Stand on the box and let me look. Is that better?'],
    ['O', 'Yes, it\'s fine now.'],
    ['P', 'You look amazing! Maya, what do you think?'],
    ['M', 'I love it. The orange hat is great with the blue jacket. And my white shorts and red T-shirt are ready too!']
  ]
};

SY.units.push({
  id: 'u5', n: 5, img: 'palette', pos: 'center 50%', tone: 'rose',
  title: L("Let's Make Colours", 'لنصنع الألوان', '一起调配色彩'),
  tagline: L('Mix colours, describe a mural and dress the show, then build your Colour Mix Chart.', 'امزج الألوان وصِف جدارية وألبِس العرض، ثم أنجز لوحة مزج الألوان الخاصة بك.', '调配色彩、描述壁画、为演出配好服装，然后完成你的调色图表。'),
  tour: L('Colour Mix Chart', 'لوحة مزج الألوان', '调色图表'),
  goals: [
    L('Name and mix primary and secondary colours', 'أن تسمّي الألوان الأساسية والثانوية وتمزجها', '说出并调配原色与间色'),
    L('Say where things are: in, on, under, next to', 'أن تقول أين توجد الأشياء: in, on, under, next to', '说明物品的位置：in, on, under, next to'),
    L("Describe clothes with I have / There's / It's", "أن تصف الملابس باستخدام I have / There's / It's", "用 I have / There's / It's 描述服装"),
    L('Use capital letters and full stops · Tour Book page 1', 'أن تستخدم الأحرف الكبيرة والنقطة · صفحة 1 من كتاب الجولة', '正确使用大写字母和句号 · 巡演手册第 1 页')
  ],
  lessons: [
    /* ───────────── 5.1 ───────────── */
    {
      id: 'u5l1', img: 'palette', mins: 55,
      title: L('Colours all around us', 'الألوان من حولنا', '身边的色彩'),
      focus: L('Colour and sea vocabulary; predicting from a title; reading', 'مفردات الألوان والبحر؛ التنبؤ من العنوان؛ القراءة', '颜色与海洋词汇；根据标题预测；阅读'),
      stages: [
        { k: 'warm', blocks: [
          IMG('palette', 'A designer\'s palette.', 'center 50%'),
          { b: 'discuss', id: 'u5l1d', qs: ['What is your favourite colour this week? Where do you see it every day?', 'As a designer, which three colours do you use the most?', 'Look at the picture. Which colours are next to each other?'] },
          { b: 'ex', id: 'u5l1p', title: 't.warm', inst: 'i.pick', items: [
            PK('The title of the text is "Let\'s make colours!" Which words do you expect to find in it?', ['paint', 'mix', 'wheel', 'yellow', 'airplane', 'soup'], [0, 1, 2, 3], 'Think about making colours. Which words connect to that idea?', 'paint, mix, wheel and yellow all connect to colours. Predicting helps you read faster.')
          ] }
        ] },
        { k: 'vocab', blocks: [
          { b: 'vocab', items: ['mix', 'mural', 'ocean', 'sand', 'seaweed', 'seashell', 'jellyfish', 'starfish'] },
          { b: 'ex', id: 'u5l1a', title: 't.vocab', inst: 'i.gap', items: [
            G('If you ___ red and blue, you get purple.', ['mix'], 'To put two things together.', 'mix'),
            G('A ___ is a big picture painted on a wall.', ['mural'], 'It is on a wall and it is very big.', 'mural'),
            G('Whales and starfish live in the ___.', ['ocean', 'sea'], 'A very large area of salt water.', 'ocean / sea'),
            G('We built a castle on the yellow ___ at the beach.', ['sand'], 'Tiny pieces of rock on a beach.', 'sand'),
            G('___ is a green plant that grows in the sea.', ['seaweed'], 'Sea + weed.', 'seaweed'),
            G('A ___ is a soft sea animal that floats in the water.', ['jellyfish'], 'It is not a fish, but the name has "fish" in it.', 'jellyfish')
          ] },
          { b: 'ex', id: 'u5l1m', title: 't.vocab', inst: 'i.match', items: [
            MT([['starfish', 'a sea animal with five arms'], ['seashell', 'the hard cover of a small sea animal'], ['sand', 'tiny pieces of rock on a beach'], ['ocean', 'a very large area of salt water'], ['mural', 'a big picture painted on a wall'], ['mix', 'put two or more things together']], 'Read each meaning and think of the picture in your head.', 'These words are all in your glossary.')
          ] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u5_colours' },
          { b: 'ex', id: 'u5l1c', title: 't.comp', inst: 'i.choose', items: [
            M('How many primary colours are there?', ['Two', 'Three', 'Four', 'Six'], 1, 'Read paragraph 2.', 'Red, yellow and blue: three primary colours.'),
            M('Which two colours make green?', ['Red and yellow', 'Blue and red', 'Yellow and blue', 'Red and white'], 2, 'Paragraph 3.', 'Yellow and blue make green.'),
            M('What is a colour wheel?', ['A tool for painting walls', 'A circle that shows how colours are related', 'A kind of bicycle', 'A book about artists'], 1, 'Paragraph 4.', '"Artists put all the colours in a circle."'),
            M('Colours next to each other on the wheel look ___.', ['calm together', 'dangerous', 'exactly the same', 'very strange'], 0, 'Paragraph 4.', 'Next to each other = calm. Opposite = strong and exciting.'),
            TF('You can make red by mixing yellow and blue.', 'F', 'Paragraph 2: can you make a primary colour by mixing?', 'Red is a primary colour. You can\'t make it.'),
            TF('Orange is a secondary colour.', 'T', 'Which two colours make orange?', 'Red + yellow = orange, so it is secondary.'),
            TF('If you add blue to orange paint, you get a brighter orange.', 'F', 'Read the last paragraph.', '"Add a little blue and it becomes brown."')
          ] },
          { b: 'ex', id: 'u5l1e', title: 't.b1', inst: 'i.choose', items: [
            M('"Colours opposite each other look strong and exciting." Which pair is opposite on the wheel?', ['blue and orange', 'red and orange', 'yellow and green', 'blue and green'], 0, 'The text gives one example.', 'The text says: blue and orange.', { lvl: 'B1' }),
            M('Why does the writer say "Mix carefully!" at the end?', ['Because paint is expensive.', 'Because a small change can change the colour.', 'Because paint is dangerous.', 'Because mixing takes a long time.'], 1, 'Think about adding "a little blue".', 'A little more or less of one colour changes the result.', { lvl: 'B1' })
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u5l1w', title: 't.write', inst: 'i.write', items: [
            W('Look around you. Write two sentences about the colours you can see. Use "There is / There are" or "I have".', {
              min: 8, must: [["\\b(there is|there are|there's|i have)\\b", 'There is / There are / I have'], ['\\b(red|blue|yellow|green|orange|purple|pink|white|black|brown|grey|gray)\\b', 'at least one colour word']],
              model: "There is a blue bag on my chair. There are green plants next to the window, and I have a yellow notebook."
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 5.2 ───────────── */
    {
      id: 'u5l2', img: 'mixing', mins: 55,
      title: L('Make it orange', 'اجعله برتقاليًا', '调出橙色'),
      focus: L('Primary and secondary colours; listening; giving instructions', 'الألوان الأساسية والثانوية؛ الاستماع؛ إعطاء التعليمات', '原色与间色；听力；给出指令'),
      stages: [
        { k: 'listen', blocks: [
          IMG('mixing', 'Mixing paint for the mural.', 'center 40%'),
          { b: 'text', md: 'Ivan and Maya need to make orange, green and purple for the ocean mural. Listen: which colours do they mix, and what goes wrong?' },
          { b: 'audio', id: 'd:u5_mix' },
          { b: 'ex', id: 'u5l2a', title: 't.listen', inst: 'i.listen', items: [
            M('What colour does Ivan need for the fish?', ['Green', 'Orange', 'Purple', 'Brown'], 1, 'Listen to the first line.', 'He needs orange paint for the fish.'),
            M('Which two colours do they mix first?', ['Blue and yellow', 'Red and yellow', 'Red and blue', 'Yellow and white'], 1, 'Maya says: "we only have red and yellow".', 'Red + yellow = orange.'),
            M('Why is the first orange not good?', ['It is too yellow.', 'It is too red.', 'It is too light.', 'It is too wet.'], 1, 'Listen to what Maya says after "Not yet".', '"It\'s too red. Add more yellow."'),
            M('Which colour is for the seaweed?', ['Orange', 'Purple', 'Green', 'Brown'], 2, 'Ivan asks about the seaweed.', 'Blue and yellow make green.'),
            TF('Maya says that red and blue make green.', 'F', 'What does Maya say about red and blue?', 'Red and blue make purple.'),
            TF('They can use the brown paint for the sand under the water.', 'T', 'Listen to the end.', '"It\'s good for the sand under the water."'),
            M('What happens if you add yellow to purple?', ['You get brown.', 'You get orange.', 'You get white.', 'You get pink.'], 0, 'Listen to Maya\'s warning.', '"If you add yellow, you get brown."', { lvl: 'B1' })
          ] }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u5l2b', title: 't.vocab', inst: 'i.sort', items: [
            ST(['Primary', 'Secondary'], [['red', 0], ['orange', 1], ['yellow', 0], ['green', 1], ['blue', 0], ['purple', 1]], 'Primary colours can\'t be made by mixing.', 'Primary: red, yellow, blue. Secondary: orange, green, purple.')
          ] },
          { b: 'ex', id: 'u5l2c', title: 't.vocab', inst: 'i.gap', items: [
            G('Red and yellow make ___.', ['orange'], 'The colour of the fruit with the same name.', 'orange'),
            G('Blue and yellow make ___.', ['green'], 'The colour of seaweed.', 'green'),
            G('Red and blue make ___.', ['purple', 'violet'], 'The colour of the starfish in the mural.', 'purple'),
            G('Add a little blue to orange and you get ___.', ['brown'], 'The colour of the sand under the water.', 'brown'),
            G('Red, yellow and blue are the ___ colours.', ['primary'], 'They come first.', 'primary')
          ] },
          { b: 'grammar', key: 'imper' },
          { b: 'ex', id: 'u5l2d', title: 't.grammar', inst: 'i.gap', items: [
            G('___ the yellow paint slowly. (add)', ['add'], 'An instruction starts with the verb.', 'Add the yellow paint slowly.', { say: 'Add the yellow paint slowly.' }),
            G('___ careful! The paint is wet. (be)', ['be'], 'Be + adjective.', 'Be careful!'),
            G("Don't ___ too much blue. (use)", ['use'], 'Negative instruction: Don\'t + verb.', "Don't use too much blue."),
            G('___ the colours on a plate first. (mix)', ['mix'], 'Start with the verb.', 'Mix the colours on a plate first.')
          ] },
          { b: 'ex', id: 'u5l2e', title: 't.listen', inst: 'i.dict', items: [
            D('Red and yellow make orange.', 'Five words. Mixing.'),
            D('Blue and yellow make green.', 'Five words. Another mix.'),
            D('Add the yellow slowly.', 'Four words. An instruction.'),
            D('Mix carefully.', 'Two words.')
          ] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u5_screens' },
          { b: 'ex', id: 'u5l2f', title: 't.b1', inst: 'i.choose', items: [
            M('On a screen, colours are made of ___.', ['light', 'ink', 'paper', 'paint'], 0, 'Paragraph 1.', 'Screens use light: red, green and blue.', { lvl: 'B1' }),
            TF('Printers use red, green and blue ink.', 'F', 'Paragraph 2: which four inks?', 'Printers use cyan, magenta, yellow and black (CMYK).', { lvl: 'B1' }),
            M('Why can a poster look different on paper and on a screen?', ['Screens and printers make colour in different ways.', 'Printers are always old.', 'Paper is very big.', 'Screens are too bright.'], 0, 'Paragraphs 1 to 3.', 'Light (RGB) and ink (CMYK) are different systems.', { lvl: 'B1' })
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u5l2s', prompt: 'Tell your partner how to make three colours. Give instructions: "Mix red and yellow. You get orange." Then swap.' },
          { b: 'ex', id: 'u5l2w', title: 't.write', inst: 'i.write', items: [
            W('Write three sentences for your chart: how to make orange, green and purple. Use "and … make …".', {
              min: 12, must: [['\\band\\b', '"and"'], ['\\bmake\\b', '"make"'], ['\\b(orange)\\b', 'orange'], ['\\b(green)\\b', 'green'], ['\\b(purple|violet)\\b', 'purple']],
              model: 'Red and yellow make orange. Blue and yellow make green. Red and blue make purple.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 5.3 ───────────── */
    {
      id: 'u5l3', img: 'mural', mins: 55,
      title: L('Where is it?', 'أين هو؟', '它在哪里？'),
      focus: L('Reading a mural story; in, on, under, next to', 'قراءة قصة الجدارية؛ in, on, under, next to', '阅读壁画故事；in, on, under, next to'),
      stages: [
        { k: 'warm', blocks: [
          IMG('mural', 'A street mural. Where can you see colours in your city?', 'center 45%'),
          { b: 'discuss', id: 'u5l3d', qs: ['Is there a mural or street art near your home or university?', 'Which colours does it use? Do you like it?', 'Would you like to paint a mural? What would you paint?'] }
        ] },
        { k: 'read', blocks: [
          IMG('starfish', 'A starfish. Which colour would you use to paint it?', 'center 50%'),
          { b: 'read', id: 'u5_mural' },
          { b: 'ex', id: 'u5l3a', title: 't.comp', inst: 'i.choose', items: [
            M('What is a mural?', ['A small drawing on paper', 'A big picture on a wall', 'A type of paint', 'A sea animal'], 1, 'Paragraph 1.', '"A mural is a big picture on a wall."'),
            M('What colour is the sand in the mural?', ['Yellow', 'Blue', 'Green', 'Red'], 0, 'Paragraph 2.', 'They made yellow for the sand.'),
            M('Where is the red fish?', ['Under the seashell', 'Next to the seaweed', 'On the sand', 'In the sun'], 1, 'Paragraph 3.', '"A red fish swims next to the seaweed."'),
            M('What is under the big seashell?', ['A jellyfish', 'A red fish', 'A purple starfish', 'Nothing'], 2, 'Paragraph 3.', '"A purple starfish sits under a big seashell."'),
            TF('The wall was small.', 'F', 'Paragraph 1: how long was it?', '"The wall was white and very long."'),
            TF('Hundreds of people stopped to look.', 'T', 'Paragraph 4.', '"Hundreds of people stopped to look."'),
            S('Who said "Not too much yellow!"?', [['ivan']], 'Ivan said it.', 'Paragraph 2.', 'Ivan'),
            M('"It looks like the real ocean!" What does the girl think about the mural?', ['She likes it.', 'She is afraid of it.', 'She is angry.', 'She is lost.'], 0, 'Think about the words "looks like the real ocean".', 'She thinks the mural is very good.', { lvl: 'B1' })
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'prepplace' },
          { b: 'text', md: '**Murphy\'s desk.** A laptop is **on** the desk. A lamp is **next to** the laptop. A bag is **under** the desk. A pencil case is **in** the bag. A green plant is **on** the shelf.' },
          { b: 'ex', id: 'u5l3b', title: 't.grammar', inst: 'i.choose', items: [
            M('Where is the laptop?', ['on the desk', 'under the desk', 'in the bag', 'next to the bag'], 0, 'Read the first sentence.', 'The laptop is on the desk.'),
            M('Where is the bag?', ['on the shelf', 'under the desk', 'next to the lamp', 'in the pencil case'], 1, 'Read the third sentence.', 'The bag is under the desk.'),
            G('The pencil case is ___ the bag.', ['in', 'inside'], 'It is inside the bag.', 'in the bag'),
            G('The lamp is ___ the laptop.', ['next to', 'beside', 'near'], 'It is at the side of the laptop.', 'next to the laptop'),
            G('The red fish is ___ the seaweed. (at its side)', ['next to', 'beside'], 'At its side.', 'next to the seaweed'),
            G('The starfish is ___ the seashell. (below it)', ['under', 'below'], 'Below it.', 'under the seashell')
          ] },
          { b: 'ex', id: 'u5l3c', title: 't.words', inst: 'i.order', items: [
            O('A red fish is next to the seaweed.', 'Start with the subject: A red fish.', 'A red fish is next to the seaweed.'),
            O('The starfish is under the seashell.', 'Subject, verb, then the place.', 'The starfish is under the seashell.'),
            O('There is a jellyfish in the ocean.', 'There is + a noun + place.', 'There is a jellyfish in the ocean.')
          ] }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u5l3e', title: 't.listen', inst: 'i.dict', items: [
            D('The starfish is under the seashell.', 'Six words. A place.'),
            D('A fish is next to the seaweed.', 'Seven words. Another place.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u5l3s', prompt: 'Look at your desk or bag. Say where three things are. Your partner draws them. "My phone is on the desk. My keys are in my bag."' },
          { b: 'ex', id: 'u5l3w', title: 't.write', inst: 'i.write', items: [
            W('Write three sentences about where things are in your room or on your desk. Use in, on, under or next to.', {
              min: 12, must: [['\\b(in|on|under|next to)\\b', 'in / on / under / next to'], ['[.!?][\\s\\S]*[.!?][\\s\\S]*[.!?]', 'Three sentences']],
              model: 'My laptop is on the desk. My bag is under the chair. There is a plant next to the window.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 5.4 ───────────── */
    {
      id: 'u5l4', img: 'clothes', mins: 55,
      title: L('What are you wearing?', 'ماذا ترتدي؟', '你穿什么？'),
      focus: L('Clothes and costumes; I have / There\'s / It\'s; capitals and full stops', 'الملابس والأزياء؛ I have / There\'s / It\'s؛ الأحرف الكبيرة والنقطة', '服装与演出服；I have / There\'s / It\'s；大写字母和句号'),
      stages: [
        { k: 'warm', blocks: [
          { b: 'gallery', items: [['clothes', 'clothes', 'center 50%'], ['sneakers', 'sneakers', 'center 55%']] },
          { b: 'discuss', id: 'u5l4d', qs: ['What are you wearing today? Describe your clothes and their colours.', 'Do you plan your colours when you choose clothes? Why or why not?', 'What do artists in a circus wear? Why is it important?'] }
        ] },
        { k: 'vocab', blocks: [
          { b: 'vocab', items: ['jacket', 'shorts', 'sneakers', 'T-shirt', 'hat', 'pants'] },
          { b: 'ex', id: 'u5l4a', title: 't.vocab', inst: 'i.gap', items: [
            G('You wear ___ on your feet to run or to play sport.', ['sneakers', 'trainers'], 'Shoes for sport.', 'sneakers'),
            G('A ___ is a warm piece of clothing you wear on top when it is cold.', ['jacket', 'coat'], 'You wear it over a T-shirt.', 'jacket'),
            G('I wear ___ on my head to stay out of the sun.', ['a hat', 'hat'], 'A piece of clothing for your head.', 'a hat'),
            G('He wears short ___ in summer, because the weather is hot.', ['pants', 'shorts'], 'Short trousers (or long ones, in American English!).', 'shorts'),
            G('Her ___ is purple and it has a picture of a star.', ['t-shirt', 'tshirt', 't shirt'], 'A short-sleeved top.', 'T-shirt')
          ] }
        ] },
        { k: 'listen', blocks: [
          IMG('clothes', 'Colourful clothes on a street rack.', 'center 55%'),
          { b: 'text', md: 'Priya is the costume designer. Omar is trying on his clown costume. Listen: what does he wear, and what is the problem?' },
          { b: 'audio', id: 'd:u5_costume' },
          { b: 'ex', id: 'u5l4b', title: 't.listen', inst: 'i.listen', items: [
            M('Whose costume are they talking about?', ['Omar\'s', 'Maya\'s', 'Priya\'s', 'Ivan\'s'], 0, 'Who tries on the clothes?', 'Omar is trying on his clown costume.'),
            M('What colour is Omar\'s jacket?', ['Red', 'Blue', 'Green', 'Yellow'], 1, 'Listen to Priya\'s first list.', 'A blue jacket.'),
            M('Where is the hat?', ['On the table, next to the mirror', 'Under the chair', 'In a box', 'On Omar\'s head'], 0, 'Maya tells him.', '"There\'s an orange hat on the table, next to the mirror."'),
            M('What is the problem with the pants?', ['They are too short.', 'They are too long.', 'They are too small.', 'They are dirty.'], 1, 'Omar says: "these pants are …"', 'They are too long.'),
            TF('Omar has yellow sneakers.', 'T', 'Priya\'s first list.', '"… green pants and yellow sneakers."'),
            TF('Maya doesn\'t like the costume.', 'F', 'Listen to the last two lines.', '"I love it."')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'clothes' },
          { b: 'ex', id: 'u5l4c', title: 't.grammar', inst: 'i.gap', items: [
            G('I ___ a red jacket.', ['have'], 'I + have.', 'I have a red jacket.'),
            G("___ a green hat on the table. (There is)", ["there's", 'there is'], 'Use there is for one thing.', "There's a green hat on the table.", { say: "There's a green hat on the table." }),
            G('Look at Maya! She ___ white shorts.', ['has'], 'She + has.', 'She has white shorts.'),
            G('These pants ___ too long.', ['are'], 'Pants is plural.', 'These pants are too long.'),
            G('___ a blue T-shirt. (It is)', ["it's", 'it is'], 'It + is.', "It's a blue T-shirt.")
          ] },
          { b: 'grammar', key: 'caps' },
          { b: 'ex', id: 'u5l4e', title: 't.rules', inst: 'i.choose', items: [
            M('Which sentence is correct?', ['i have a green hat.', 'I have a green hat.', 'I have a green hat', 'i have a green hat'], 1, 'Capital letter at the start AND a full stop at the end.', 'I have a green hat.'),
            M('Which sentence is correct?', ['omar wears a blue jacket.', 'Omar wears a blue jacket', 'Omar wears a blue jacket.', 'omar wears a blue jacket'], 2, 'Names start with a capital letter. A statement ends with a full stop.', 'Omar wears a blue jacket.'),
            M('Which words need a capital letter? "on monday priya and maya go to penang."', ['monday, priya, maya, penang', 'on, go, to', 'only "on"', 'none of them'], 0, 'Days, names and places start with capitals.', 'On Monday Priya and Maya go to Penang. ("On" starts the sentence.)'),
            TF('We write "I" with a capital letter every time.', 'T', 'Even in the middle of a sentence.', 'Always: "I" is always a capital letter.'),
            M('Which sentence needs a question mark?', ['Where is my hat', 'My hat is orange', 'I like the hat', 'The hat is on the table'], 0, 'A question ends with ?', 'Where is my hat?')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u5l4s', prompt: 'Describe your partner\'s clothes without saying their name. Your class guesses who it is. "He has a blue jacket. His sneakers are white."' },
          { b: 'ex', id: 'u5l4w', title: 't.write', inst: 'i.write', items: [
            W('Write three sentences about your favourite clothes. Start every sentence with a capital letter and end it with a full stop.', {
              min: 12, must: [['\\b(have|has|there is|there\'s|it\'s|they are|they\'re)\\b', 'I have / It\'s / They\'re …'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['\\.\\s*$', 'Ends with a full stop', 'cs'], ['[.!?][\\s\\n]+[A-Z]', 'Each new sentence starts with a capital', 'cs']],
              model: "I have a yellow jacket. It's my favourite because it is warm and bright. My sneakers are white."
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 5.5 ───────────── */
    {
      id: 'u5l5', img: 'wheel', mins: 60,
      title: L('Tour Book page 1: Colour Mix Chart', 'صفحة 1 من كتاب الجولة: لوحة مزج الألوان', '巡演手册第 1 页：调色图表'),
      focus: L('Project: your Colour Mix Chart; review and checkpoint', 'مشروع: لوحة مزج الألوان؛ مراجعة واختبار قصير', '项目：你的调色图表；复习与小测'),
      stages: [
        { k: 'mission', blocks: [
          IMG('wheel', 'A colour fan: every colour has a place.', 'center 50%'),
          { b: 'text', md: '**Tour Book page 1: your Colour Mix Chart.** The poster team needs a clear chart for the Diversicus tour. Show how to make three secondary colours, then add one sentence about warm or cool colours. Use capital letters and full stops. Look at the model first.' },
          { b: 'read', id: 'u5_model' },
          { b: 'table', id: 'u5chart', title: 'Model chart', head: ['Mix', 'Result', 'Group'], rows: [['red + yellow', 'orange', 'secondary'], ['yellow + blue', 'green', 'secondary'], ['blue + red', 'purple', 'secondary'], ['red', '—', 'primary'], ['yellow', '—', 'primary'], ['blue', '—', 'primary']] },
          { b: 'ex', id: 'u5l5w', title: 't.write', inst: 'i.write', items: [
            W('Write your chart text (4 to 6 sentences). Say how to make orange, green and purple, name the primary and secondary colours, and say which colours you use for your poster.', {
              min: 30, tb: 5,
              must: [['\\bmake\\b', '"make"'], ['\\bprimary\\b', '"primary"'], ['\\bsecondary\\b', '"secondary"'], ['\\b(warm|cool|bright|dark|light)\\b', 'a describing word: warm / cool / bright …'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['\\.\\s*$', 'Ends with a full stop', 'cs']],
              model: 'Red and yellow make orange. Yellow and blue make green. Blue and red make purple.\nRed, yellow and blue are the primary colours, and orange, green and purple are the secondary colours.\nFor my poster I use warm colours, because the show is hot and exciting.'
            })
          ] },
          { b: 'speak', id: 'u5l5s', prompt: 'Present your chart to your partner in one minute. Point to each colour: "This is a primary colour. Red and yellow make orange."' }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u5l5a', title: 't.review', inst: 'i.mixed', items: [
            M('Yellow and blue make ___.', ['orange', 'green', 'purple', 'brown'], 1, 'Think of seaweed.', 'green'),
            M('Red, yellow and blue are the ___ colours.', ['secondary', 'primary', 'warm', 'cool'], 1, 'You can\'t make them by mixing.', 'primary'),
            G('The starfish is ___ the seashell. (below)', ['under', 'below'], 'Not on top.', 'under'),
            G('The red fish is ___ the seaweed. (at its side)', ['next to', 'beside'], 'At its side.', 'next to'),
            M('Which sentence is correct?', ['they are my sneakers.', 'They are my sneakers.', 'They are my sneakers', 'they are my sneakers'], 1, 'Capital + full stop.', 'They are my sneakers.'),
            G('I ___ a blue jacket and green pants.', ['have'], 'I + ?', 'have'),
            G("___ an orange hat on the table. (There is)", ["there's", 'there is'], 'One hat.', "There's an orange hat."),
            M('___ the paint slowly, please.', ['Adds', 'Add', 'Adding', 'To add'], 1, 'An instruction.', 'Add the paint slowly.'),
            M('Red and orange are ___ colours.', ['warm', 'cool', 'primary', 'secondary'], 0, 'They look hot and busy.', 'warm'),
            M('A ___ is a big picture on a wall.', ['mural', 'starfish', 'seashell', 'hat'], 0, 'Think of the Penang wall.', 'mural'),
            O('There is a jellyfish in the ocean.', 'There is + a noun + place.', 'There is a jellyfish in the ocean.'),
            M('On a screen, colours are made of ___.', ['ink', 'light', 'wool', 'sand'], 1, 'RGB.', 'light', { lvl: 'B1' })
          ] },
          { b: 'ex', id: 'u5l5b', title: 't.listen', inst: 'i.dict', items: [
            D('Red and blue make purple.', 'Five words.'),
            D('There is a hat under the table.', 'Seven words.'),
            D('She has a green jacket.', 'Five words.')
          ] }
        ] },
        { k: 'check', blocks: [
          IMG('mural', 'Look at the picture. Photo exam task, like Cambridge A2 picture writing.', 'center 45%', { ratio: '4/3' }),
          { b: 'text', md: '**Exam-style task.** Look at the picture. Complete the sentences, answer the questions, then write two sentences of your own.' },
          { b: 'ex', id: 'u5l5c', title: 't.exam', inst: 'i.short', items: [
            S('Complete: The wall has many ___.', [['colour', 'color', 'picture', 'drawing', 'painting']], 'colours', 'What can you see on the wall?', 'colours / pictures', { open: true }),
            S('Complete: There is a bicycle ___ the wall.', [['next to', 'in front of', 'near', 'beside', 'under']], 'next to', 'Where is the bicycle?', 'next to / in front of the wall', { open: true }),
            S('What colour is the big shape in the middle?', [['purple', 'pink', 'violet']], 'purple / pink', 'Look at the centre of the picture.', 'purple / pink', { open: true }),
            S('Where do you think this is?', [['in', 'at', 'on']], 'I think it is in a city.', 'Use in / at / on.', 'in a city / on a street', { open: true })
          ] },
          { b: 'ex', id: 'u5l5x', title: 't.write', inst: 'i.write', items: [
            W('Now write two sentences about the picture. Use a capital letter at the start and a full stop at the end of each sentence.', {
              min: 10, must: [['\\b(is|are|has|have|there is|there are)\\b', 'A verb: is, are, has, have …'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['\\.\\s*$', 'Ends with a full stop', 'cs']],
              model: 'The wall is very colourful. There is a purple shape in the middle, and a bicycle next to the wall.'
            })
          ] }
        ] }
      ]
    }
  ]
});
