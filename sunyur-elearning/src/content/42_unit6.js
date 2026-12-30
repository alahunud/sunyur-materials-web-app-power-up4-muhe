/* UNIT 6 — A FAMOUS PLACE (Week 6)
   Book links: Great Writing 1, Unit 1 "Sentence Basics" (subjects and verbs; capitals and end punctuation;
   sentences and fragments; There is / There are + and; writing about a famous place; Words to Know).
   All texts re-authored for adult A2–B1 learners. */

SY.passages.u6_langkawi = {
  title: 'Langkawi: a famous place',
  paras: [
    'Langkawi is a famous place in Malaysia. It is a group of islands in the north-west of the country, near Thailand. Many tourists visit Langkawi because it has beautiful beaches and green mountains. There is a cable car and a sky bridge on a high mountain. There are also boat tours in the mangrove forest. A giant eagle statue stands in Eagle Square, and visitors love to take photos of it. The food is delicious, and the people are friendly. Langkawi is a great place for a holiday.'
  ]
};

SY.passages.u6_skybridge = {
  title: 'The Sky Bridge',
  paras: [
    'Langkawi has a very famous bridge. It is called the Sky Bridge, and it is high in the mountains. The bridge is long and curved, and it hangs from one tall tower. Visitors walk across it and look at the forest and the sea below.',
    'To reach the bridge, visitors take a cable car. It goes up the mountain, and the view is amazing. At the top, there is a viewing platform and a small café. The weather can change quickly, so many people take a jacket.'
  ]
};

SY.passages.u6_kl = {
  title: 'The Petronas Twin Towers',
  paras: [
    'The Petronas Twin Towers are a famous place in Kuala Lumpur. They are two very tall silver towers, and each one has eighty-eight floors. There is a bridge between the towers, and visitors can walk across it. At the bottom, there is a big shopping centre and a park. Every night, people take photos of the beautiful lights. The towers are popular with tourists and with local families.'
  ]
};

SY.dialogues.u6_ask = {
  title: 'What is there to do?',
  cast: { R: ['Rose', 'f2'], M: ['Maya', 'f'], O: ['Omar', 'm'] },
  lines: [
    ['R', 'Our next stop is Langkawi. Do you know it?'],
    ['M', 'A little. It\'s an island, right?'],
    ['R', 'Yes, it\'s a group of islands. There are ninety-nine of them.'],
    ['O', 'Wow! What is there to do there?'],
    ['R', 'There is a cable car and a sky bridge. And there are beautiful beaches.'],
    ['M', 'Is there a market?'],
    ['R', 'Yes, there is a night market, and there is a big square with an eagle statue.'],
    ['O', 'An eagle? Why an eagle?'],
    ['R', 'The eagle is the symbol of Langkawi. Visitors love to take photos of it.'],
    ['M', 'How many shows do we have there?'],
    ['R', 'We have two shows and one free day. Please plan your free day carefully!'],
    ['O', 'I know! I want to ride the cable car, and then I want to swim.']
  ]
};

SY.units.push({
  id: 'u6', n: 6, img: 'tourists', pos: 'center 40%', tone: 'sky',
  title: L('A Famous Place', 'مكان مشهور', '著名景点'),
  tagline: L('Plan the next tour stop and write a clear paragraph about it.', 'خطّط للمحطة التالية في الجولة واكتب فقرة واضحة عنها.', '规划巡演的下一站，并写一段清晰的短文介绍它。'),
  tour: L('A famous place', 'مكان مشهور', '著名景点'),
  goals: [
    L('Write complete sentences with a subject and a verb', 'أن تكتب جملًا كاملة فيها فاعل وفعل', '写出含有主语和谓语动词的完整句子'),
    L('Spot and fix sentence fragments', 'أن تكتشف الجمل الناقصة وتصحّحها', '识别并改正不完整的句子（残句）'),
    L('Use There is / There are with and', 'أن تستخدم There is / There are مع and', '连用 There is / There are 与 and'),
    L('Tour Book page 2: write about a famous place', 'صفحة 2 من كتاب الجولة: اكتب عن مكان مشهور', '巡演手册第 2 页：写一个著名景点')
  ],
  lessons: [
    /* ───────────── 6.1 ───────────── */
    {
      id: 'u6l1', img: 'tourists', mins: 55,
      title: L('Who does what?', 'من يفعل ماذا؟', '谁做什么？'),
      focus: L('Words to Know; a model paragraph; subject and verb', 'كلمات يجب معرفتها؛ فقرة نموذجية؛ الفاعل والفعل', '重点词汇；范文段落；主语与动词'),
      stages: [
        { k: 'warm', blocks: [
          IMG('tourists', 'The Diversicus tour map. Which place is next?', 'center 40%'),
          { b: 'discuss', id: 'u6l1d', qs: ['Which famous place would you like the circus to visit? Why?', 'What is the most famous place in your country? What do tourists do there?', 'Look at the map. Which places do you know?'] }
        ] },
        { k: 'vocab', blocks: [
          { b: 'vocab', items: ['tourist', 'location', 'popular', 'variety', 'border', 'main'] },
          { b: 'ex', id: 'u6l1a', title: 't.vocab', inst: 'i.gap', items: [
            G('A ___ is a person who visits a place on holiday.', ['tourist'], 'Not a local person.', 'tourist'),
            G('The ___ of the hotel is perfect: it is next to the beach.', ['location'], 'The place where something is.', 'location'),
            G('Langkawi is very ___. Many people visit it every year.', ['popular'], 'Liked by a lot of people.', 'popular'),
            G('The island has a ___ of food: noodles, rice, seafood and fruit.', ['variety'], 'Many different kinds.', 'a variety of'),
            G('Malaysia has a ___ with Thailand in the north.', ['border'], 'The line between two countries.', 'border'),
            G('The ___ road goes through the middle of the city.', ['main'], 'The most important.', 'main')
          ] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u6_langkawi' },
          { b: 'ex', id: 'u6l1b', title: 't.comp', inst: 'i.choose', items: [
            M('Where is Langkawi?', ['In the south of Malaysia', 'In the north-west of Malaysia', 'In Thailand', 'In Singapore'], 1, 'Sentence 2.', '"… in the north-west of the country, near Thailand."'),
            M('Why do many tourists visit Langkawi?', ['It has beautiful beaches and green mountains.', 'It has a big airport.', 'It has many shopping centres.', 'It is very cold.'], 0, 'Sentence 3.', 'Beautiful beaches and green mountains.'),
            M('What is on the high mountain?', ['A cable car and a sky bridge', 'A hotel', 'A school', 'A market'], 0, 'Sentence 4.', '"There is a cable car and a sky bridge on a high mountain."'),
            M('Where can visitors take photos of a giant eagle?', ['In the mangrove forest', 'In Eagle Square', 'On a boat', 'At the airport'], 1, 'Sentence 6.', 'A giant eagle statue stands in Eagle Square.'),
            TF('There are boat tours in the mangrove forest.', 'T', 'Sentence 5.', '"There are also boat tours in the mangrove forest."'),
            TF('The food in Langkawi is expensive.', 'F', 'Sentence 7.', 'The text says the food is delicious (not expensive).'),
            S('What is the last sentence of the paragraph? Write the first three words.', [['langkawi is a']], 'Langkawi is a great place for a holiday.', 'Look at the end.', 'Langkawi is a …', { open: true })
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'subverb' },
          { b: 'ex', id: 'u6l1c', title: 't.grammar', inst: 'i.choose', items: [
            M('What is the subject? "The cable car goes up the mountain."', ['The cable car', 'goes up', 'the mountain', 'up the mountain'], 0, 'Who or what does the action?', 'The cable car (it goes).'),
            M('What is the verb? "Tourists love the beaches."', ['Tourists', 'love', 'the beaches', 'Tourists love'], 1, 'What do the tourists do?', 'love'),
            M('What is the subject? "Maya and Omar paint the wall."', ['Maya and Omar', 'paint', 'the wall', 'Omar'], 0, 'Who paints?', 'Maya and Omar'),
            M('What is the verb? "The beach is quiet."', ['The beach', 'is', 'quiet', 'is quiet'], 1, 'Be is a verb too.', 'is'),
            M('Which sentence has a subject and a verb?', ['The island has beautiful beaches.', 'Beautiful beaches on the island.', 'On the island.', 'Very beautiful.'], 0, 'Look for the doer AND the action.', 'The island (subject) has (verb) …'),
            G('The island ___ green mountains. (have)', ['has'], 'The island = it.', 'The island has green mountains.'),
            G('Tourists ___ photos of the eagle. (take)', ['take'], 'Plural subject.', 'Tourists take photos.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u6l1w', title: 't.write', inst: 'i.write', items: [
            W('Write three sentences about a famous place. Every sentence must have a subject and a verb.', {
              min: 15, must: [['\\b(is|are|has|have|visit|visits|love|loves|see|sees|take|takes|walk|walks|can)\\b', 'a verb'], ['[.!?][\\s\\S]*[.!?][\\s\\S]*[.!?]', 'Three sentences']],
              model: 'Petra is a famous place in Jordan. Tourists visit it every day. It has beautiful red rocks.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 6.2 ───────────── */
    {
      id: 'u6l2', img: 'skybridge', mins: 55,
      title: L('Sentence or fragment?', 'جملة أم جملة ناقصة؟', '句子还是残句？'),
      focus: L('Fragments: what is missing and how to fix it', 'الجمل الناقصة: ما الناقص وكيف نصحّحه', '残句：缺什么，如何改正'),
      stages: [
        { k: 'read', blocks: [
          IMG('skybridge', 'The Sky Bridge, Langkawi.', 'center 50%'),
          { b: 'read', id: 'u6_skybridge' },
          { b: 'ex', id: 'u6l2a', title: 't.comp', inst: 'i.choose', items: [
            M('How do visitors reach the Sky Bridge?', ['By boat', 'By cable car', 'By bus', 'On foot only'], 1, 'Paragraph 2.', '"… visitors take a cable car."'),
            M('What is the bridge like?', ['Short and flat', 'Long and curved', 'Old and wooden', 'Small and red'], 1, 'Paragraph 1.', '"The bridge is long and curved …"'),
            TF('The bridge hangs from two tall towers.', 'F', 'Paragraph 1: how many towers?', '"… it hangs from one tall tower."'),
            M('Why do many people take a jacket?', ['The weather can change quickly.', 'It is always snowing.', 'The café is cold.', 'It is a rule.'], 0, 'Last sentence.', '"The weather can change quickly …"'),
            S('What is there at the top of the mountain? Name two things.', [['platform', 'view'], ['café', 'cafe']], 'There is a viewing platform and a small café.', 'Paragraph 2.', 'a viewing platform and a café')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'fragment' },
          { b: 'ex', id: 'u6l2b', title: 't.rules', inst: 'i.sort', items: [
            ST(['Sentence', 'Fragment'], [['Langkawi is popular.', 0], ['Beautiful beaches.', 1], ['Tourists love the food.', 0], ['Very big and green.', 1], ['Is next to Thailand.', 1], ['The bridge is high.', 0], ['A cable car and a bridge.', 1], ['We took a boat.', 0]], 'A sentence has a subject AND a verb.', 'Fragments: no verb ("Beautiful beaches"), no subject ("Is next to Thailand").')
          ] },
          { b: 'ex', id: 'u6l2c', title: 't.rules', inst: 'i.choose', items: [
            M('Which one is a complete sentence?', ['The towers are very tall.', 'The two tall towers.', 'Very tall and silver.', 'Near the park.'], 0, 'Find the subject and the verb.', 'The towers (subject) are (verb) very tall.'),
            M('How can you fix the fragment "Very popular with tourists."?', ['The island is very popular with tourists.', 'Very popular with tourists, too.', 'Popular tourists.', 'It very popular with tourists.'], 0, 'Add a subject and a verb.', 'The island is very popular with tourists.'),
            M('What is missing in "Is next to the beach."?', ['a subject', 'a verb', 'a capital letter', 'nothing'], 0, 'Who or what is next to the beach?', 'A subject: The hotel is next to the beach.'),
            M('What is missing in "Many tourists in the evening."?', ['a subject', 'a verb', 'a full stop', 'nothing'], 1, 'What do the tourists do?', 'A verb: Many tourists walk here in the evening.'),
            M('Which sentence is complete?', ['There is a bridge between the towers.', 'A bridge between the towers.', 'Between the two towers.', 'The big bridge.'], 0, 'There + is = a verb.', 'There is a bridge between the towers.')
          ] },
          { b: 'ex', id: 'u6l2d', title: 't.grammar', inst: 'i.gap', items: [
            G('Add the missing word: The beach ___ very quiet in the morning.', ['is'], 'A verb of being.', 'The beach is very quiet.'),
            G('Add the missing word: ___ cable car goes up the mountain. (the)', ['the'], 'Add a determiner.', 'The cable car goes up.'),
            G('Add a verb: Visitors ___ the sky bridge at sunset.', ['love', 'like', 'visit', 'cross', 'see', 'walk across', 'enjoy'], 'Any good verb will do!', 'Visitors love the sky bridge.', { open: true }),
            G('Add a subject: ___ is a very tall tower.', ['it', 'this', 'that'], 'Who or what is tall?', 'It is a very tall tower.')
          ] }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u6l2e', title: 't.words', inst: 'i.order', items: [
            O('The bridge is long and curved.', 'Subject, verb, then describing words.', 'The bridge is long and curved.'),
            O('Visitors take a cable car to the top.', 'Who? What do they do?', 'Visitors take a cable car to the top.'),
            O('Many tourists visit Langkawi every year.', 'Subject + verb + place + time.', 'Many tourists visit Langkawi every year.')
          ] },
          { b: 'ex', id: 'u6l2f', title: 't.listen', inst: 'i.dict', items: [
            D('The Sky Bridge is high in the mountains.', 'Eight words. A complete sentence.'),
            D('Visitors walk across the bridge.', 'Five words.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u6l2s', prompt: 'Play "Fragment or sentence?" with a partner. Say a short group of words. Your partner says "sentence" or "fragment" and then fixes it.' },
          { b: 'ex', id: 'u6l2w', title: 't.write', inst: 'i.write', items: [
            W('Fix these three fragments. Write three complete sentences. 1) Beautiful mountains. 2) Is very popular. 3) Many tourists.', {
              min: 12, must: [['mountain', 'mountains'], ['popular', 'popular'], ['tourist', 'tourists'], ['[.!?][\\s\\S]*[.!?][\\s\\S]*[.!?]', 'Three sentences']],
              model: 'Langkawi has beautiful mountains. The island is very popular. Many tourists come here in December.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 6.3 ───────────── */
    {
      id: 'u6l3', img: 'beach', mins: 55,
      title: L('There is, there are', 'There is, there are', 'There is 与 there are'),
      focus: L('Listening; there is / there are with and', 'الاستماع؛ there is / there are مع and', '听力；there is / there are 与 and 连用'),
      stages: [
        { k: 'warm', blocks: [
          IMG('beach', 'A tropical beach. What is there to do here?', 'center 55%'),
          { b: 'discuss', id: 'u6l3d', qs: ['What is there at your favourite beach or park?', 'Describe the picture with There is / There are.', 'Which is better for a holiday: a beach or a city? Why?'] }
        ] },
        { k: 'listen', blocks: [
          { b: 'text', md: 'Rose tells Maya and Omar about the next stop, Langkawi. Listen: what is there to do on the island?' },
          { b: 'audio', id: 'd:u6_ask' },
          { b: 'ex', id: 'u6l3a', title: 't.listen', inst: 'i.listen', items: [
            M('How many islands are there in Langkawi?', ['Nine', 'Nineteen', 'Ninety-nine', 'One hundred'], 2, 'Rose says a big number.', 'There are ninety-nine of them.'),
            M('What is there on the mountain?', ['A cable car and a sky bridge', 'A market', 'A school', 'A football field'], 0, 'Rose lists two things.', 'A cable car and a sky bridge.'),
            M('Is there a market?', ['No, there isn\'t.', 'Yes, there is a night market.', 'Yes, but it is closed.', 'We don\'t know.'], 1, 'Maya asks about it.', 'Yes, there is a night market.'),
            M('What is the symbol of Langkawi?', ['A cable car', 'A fish', 'An eagle', 'A boat'], 2, 'Omar asks "Why an eagle?"', 'The eagle is the symbol of Langkawi.'),
            TF('The circus has three shows in Langkawi.', 'F', 'Listen to the numbers.', 'Two shows and one free day.'),
            M('What does Omar want to do on his free day?', ['Ride the cable car and swim', 'Sleep all day', 'Visit the market only', 'Paint a mural'], 0, 'Last line.', 'Ride the cable car, and then swim.')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'therebe' },
          { b: 'ex', id: 'u6l3b', title: 't.grammar', inst: 'i.gap', items: [
            G('There ___ a cable car and a sky bridge.', ['is'], 'The noun after the verb is singular: a cable car.', 'There is a cable car and a sky bridge.', { say: 'There is a cable car and a sky bridge.' }),
            G('There ___ two shows and one free day.', ['are'], 'First noun: two shows (plural).', 'There are two shows and one free day.'),
            G('There ___ a night market in Langkawi.', ['is'], 'One market.', 'There is a night market.'),
            G('There ___ beautiful beaches on the island.', ['are'], 'Plural noun.', 'There are beautiful beaches.'),
            G('There ___ a beach and two markets near the hotel.', ['is'], 'The first noun is singular.', 'There is a beach and two markets.'),
            G('There ___ two markets and a beach near the hotel.', ['are'], 'The first noun is plural.', 'There are two markets and a beach.')
          ] },
          { b: 'ex', id: 'u6l3c', title: 't.grammar', inst: 'i.choose', items: [
            M('Choose the correct sentence.', ['There are a cable car and a sky bridge.', 'There is a cable car and a sky bridge.', 'There is two beaches.', 'There are a beach.'], 1, 'The first noun decides: a cable car.', 'There is a cable car and a sky bridge.'),
            M('Choose the correct sentence.', ['There is three boats in the harbour.', 'There are three boats in the harbour.', 'There are a boat in the harbour.', 'There be three boats.'], 1, 'Three boats = plural.', 'There are three boats in the harbour.'),
            M('Join the sentences with and: "There is a park. There is a market."', ['There is a park and a market.', 'There is a park and there market.', 'There are a park and a market, and.', 'There is park market.'], 0, 'Keep There is once, then join the nouns.', 'There is a park and a market.'),
            M('Which question is correct?', ['Is there a market?', 'Are there a market?', 'There is a market?', 'Is there market?'], 0, 'Put is before there.', 'Is there a market? — Yes, there is.'),
            M('Complete: "___ any restaurants near the hotel?"', ['Is there', 'Are there', 'There is', 'There are'], 1, 'Restaurants = plural.', 'Are there any restaurants near the hotel?')
          ] },
          { b: 'ex', id: 'u6l3e', title: 't.words', inst: 'i.order', items: [
            O('There is a night market and a big square.', 'There is + a noun + and + a noun.', 'There is a night market and a big square.'),
            O('There are two beaches and a market near the hotel.', 'There are + two beaches + and + a market.', 'There are two beaches and a market near the hotel.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u6l3s', prompt: 'Ask your partner: "What is there in your hometown?" Answer with There is / There are and and. Say at least four things.' },
          { b: 'ex', id: 'u6l3w', title: 't.write', inst: 'i.write', items: [
            W('Write three sentences about a place you know. Use There is or There are, and use and in at least one sentence.', {
              min: 18, must: [['\\b(there is|there are|there\'s)\\b', 'There is / There are'], ['\\band\\b', '"and"'], ['[.!?][\\s\\S]*[.!?][\\s\\S]*[.!?]', 'Three sentences']],
              model: 'There is a big river and a bridge in my city. There are many cafés near the river. There is also a small market on Fridays.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 6.4 ───────────── */
    {
      id: 'u6l4', img: 'petronas', mins: 55,
      title: L('Plan your paragraph', 'خطّط لفقرتك', '规划你的段落'),
      focus: L('More Words to Know; a second model; planning notes', 'مزيد من الكلمات المهمة؛ نموذج ثانٍ؛ ملاحظات التخطيط', '更多重点词汇；第二篇范文；写作计划'),
      stages: [
        { k: 'vocab', blocks: [
          { b: 'vocab', items: ['attend', 'break', 'common', 'cover', 'follow', 'leader', 'middle', 'object'] },
          { b: 'ex', id: 'u6l4a', title: 't.vocab', inst: 'i.gap', items: [
            G('Thousands of people ___ the festival every year.', ['attend'], 'To go to an event.', 'attend'),
            G('Be careful with the glass. If you drop it, it will ___.', ['break'], 'To come apart.', 'break'),
            G('"Ali" is a very ___ name. Many boys have it.', ['common'], 'Not rare.', 'common'),
            G('Snow can ___ the whole mountain in winter.', ['cover'], 'To be on top of everything.', 'cover'),
            G('Please ___ the guide. She knows the way.', ['follow'], 'To go behind.', 'follow'),
            G('The group ___ shows the way.', ['leader'], 'The person at the front.', 'leader'),
            G('The tower has a bridge in the ___.', ['middle'], 'Not at the top or the bottom.', 'middle'),
            G('Look at that ___ on the table: it is a small red box.', ['object'], 'A thing you can see and touch.', 'object')
          ] }
        ] },
        { k: 'read', blocks: [
          IMG('petronas', 'The Petronas Twin Towers, Kuala Lumpur.', 'center 40%'),
          { b: 'read', id: 'u6_kl' },
          { b: 'ex', id: 'u6l4b', title: 't.comp', inst: 'i.choose', items: [
            M('Where are the Petronas Twin Towers?', ['In Penang', 'In Langkawi', 'In Kuala Lumpur', 'In Singapore'], 2, 'Sentence 1.', 'In Kuala Lumpur.'),
            M('How many floors does each tower have?', ['Forty-eight', 'Eighty-eight', 'One hundred', 'Sixty'], 1, 'Sentence 2.', 'Eighty-eight floors.'),
            M('What is there between the towers?', ['A park', 'A river', 'A bridge', 'A road'], 2, 'Sentence 3.', 'There is a bridge between the towers.'),
            TF('There is a shopping centre at the bottom.', 'T', 'Sentence 4.', '"At the bottom, there is a big shopping centre and a park."'),
            TF('The towers are only popular with tourists.', 'F', 'Last sentence.', 'They are popular with tourists AND local families.')
          ] },
          { b: 'ex', id: 'u6l4c', title: 't.b1', inst: 'i.pick', items: [
            PK('Which sentences give DETAILS about the towers? (Not the first or the last sentence.)', ['They are two very tall silver towers.', 'The Petronas Twin Towers are a famous place in Kuala Lumpur.', 'There is a bridge between the towers.', 'Every night, people take photos of the beautiful lights.', 'The towers are popular with tourists and with local families.'], [0, 2, 3], 'The first sentence introduces the place. The last sentence ends the paragraph.', 'Sentences 2, 3 and 5 are details. Sentence 1 introduces; the last sentence ends.', { lvl: 'B1' })
          ] }
        ] },
        { k: 'practice', blocks: [
          { b: 'text', md: '**Plan before you write.** A good plan has five short notes. Here is a plan for the Petronas Twin Towers.' },
          { b: 'table', id: 'u6plan', title: 'Writing plan', head: ['Question', 'Notes'], rows: [['What is the place?', 'Petronas Twin Towers'], ['Where is it?', 'Kuala Lumpur, Malaysia'], ['What can you see?', '88 floors, silver towers, a bridge, lights'], ['What can you do?', 'walk across the bridge, take photos, shop'], ['Why is it famous?', 'very tall and beautiful at night']] },
          { b: 'ex', id: 'u6l4d', title: 't.vocab', inst: 'i.match', items: [
            MT([['What is the place?', 'Name the place: the Sky Bridge'], ['Where is it?', 'Say the town or country: in Langkawi'], ['What can you see?', 'Describe it: long, curved and high'], ['What can you do?', 'Say the activities: walk, look, take photos'], ['Why is it famous?', 'Give a reason: the view is amazing']], 'Think about the question word first.', 'Each question gives one idea for your plan.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u6l4w', title: 't.write', inst: 'i.write', items: [
            W('Make your own plan. Write five short notes about a famous place you want to write about: the place, where it is, what you can see, what you can do and why it is famous.', {
              min: 20, must: [['\\b(is|are|in|at|near)\\b', 'where it is'], ['\\b(see|visit|walk|swim|take|eat|watch|look)\\b', 'what you can see or do']],
              model: 'Place: Giza Pyramids. Where: near Cairo, Egypt. See: three big pyramids and a sphinx. Do: take photos, ride a camel. Famous: very old and very big.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 6.5 ───────────── */
    {
      id: 'u6l5', img: 'langkawi', mins: 60,
      title: L('Tour Book page 2: A famous place', 'صفحة 2 من كتاب الجولة: مكان مشهور', '巡演手册第 2 页：著名景点'),
      focus: L('Project: write about a famous place; review and checkpoint', 'مشروع: اكتب عن مكان مشهور؛ مراجعة واختبار قصير', '项目：写一个著名景点；复习与小测'),
      stages: [
        { k: 'mission', blocks: [
          IMG('langkawi', 'The Sky Bridge from above.', 'center 50%'),
          { b: 'text', md: '**Tour Book page 2: a famous place.** Write 6 to 8 sentences about a famous place for the Tour Book. Choose a place from the tour map, or a place you know well. Use your plan from lesson 4 and check this list:\n\n**Checklist:** ☐ a first sentence that names the place · ☐ a subject and a verb in every sentence · ☐ no fragments · ☐ There is / There are and *and* · ☐ a capital letter at the start and a full stop at the end of every sentence · ☐ a last sentence that ends the paragraph.' },
          { b: 'vocab', items: ['own', 'practice', 'reliable', 'research', 'scientist', 'simple'] },
          { b: 'ex', id: 'u6l5v', title: 't.vocab', inst: 'i.gap', items: [
            G("I always write my ___ sentences. I don't copy from the internet.", ['own'], 'Belonging to you.', 'own'),
            G('You need to ___ every day to get better at English.', ['practice', 'practise'], 'Do it again and again.', 'practise (verb) / practice (noun)'),
            G('A ___ friend always helps you when you need it.', ['reliable'], 'You can trust them.', 'reliable'),
            G('Before she writes, she does some ___ on the internet.', ['research'], 'Looking for information.', 'research'),
            G('A ___ studies nature, animals or the human body.', ['scientist'], 'Works in a laboratory.', 'scientist'),
            G('The instructions are very ___. Anyone can understand them.', ['simple'], 'Not difficult.', 'simple')
          ] },
          { b: 'ex', id: 'u6l5w', title: 't.write', inst: 'i.write', items: [
            W('Write your paragraph (6 to 8 sentences) about a famous place. Use your plan and the checklist.', {
              min: 50, tb: 6,
              must: [["\\b(there is|there are|there's)\\b", 'There is / There are'], ['\\band\\b', '"and"'], ['(\\.[^.]*){6}', 'At least six sentences'], ['\\b(popular|famous|beautiful|amazing|great|delicious|friendly)\\b', 'a describing word'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['[.!]\\s*$', 'Ends with a full stop', 'cs']],
              model: 'Penang is a famous island in the north of Malaysia. It is popular with tourists because it has delicious street food and colourful murals. There are old temples and a big hill in the middle of the island. Visitors take a small train to the top of the hill. There is also a beautiful beach and a night market. The people are friendly, and the weather is warm all year. Penang is a wonderful place to visit.'
            })
          ] },
          { b: 'speak', id: 'u6l5s', prompt: 'Read your paragraph to a partner. Your partner listens for: a subject and a verb in every sentence, There is / There are, and a clear last sentence. Then swap.' }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u6l5a', title: 't.review', inst: 'i.mixed', items: [
            M('What is the subject? "The tourists take photos."', ['The tourists', 'take', 'photos', 'take photos'], 0, 'Who does the action?', 'The tourists'),
            M('Which one is a fragment?', ['Beautiful beaches.', 'The beach is beautiful.', 'We like the beach.', 'There is a beach.'], 0, 'No verb.', 'Beautiful beaches. (no verb)'),
            G('There ___ two beaches and a market.', ['are'], 'First noun: two beaches.', 'are'),
            G('There ___ a cable car and two bridges.', ['is'], 'First noun: a cable car.', 'is'),
            M('Which sentence has a capital letter and a full stop?', ['langkawi is an island.', 'Langkawi is an island.', 'Langkawi is an island', 'langkawi is an island'], 1, 'Both are needed.', 'Langkawi is an island.'),
            M('A person who visits a place on holiday is a ___.', ['tourist', 'leader', 'scientist', 'neighbour'], 0, 'Think about holidays.', 'tourist'),
            M('The ___ road goes through the city.', ['main', 'common', 'simple', 'own'], 0, 'The most important.', 'main'),
            M('Fix the fragment "Is very popular."', ['The island is very popular.', 'Island very popular.', 'Very popular is.', 'It popular.'], 0, 'Add a subject.', 'The island is very popular.'),
            O('There are many tourists in December.', 'There are + plural noun + time.', 'There are many tourists in December.'),
            M('Which question is correct?', ['Are there any restaurants?', 'Is there any restaurants?', 'There are restaurants?', 'Are there restaurant?'], 0, 'Restaurants = plural.', 'Are there any restaurants?'),
            G('Many people ___ the festival every year. (go to)', ['attend'], 'A Words to Know verb.', 'attend'),
            M('Which sentence is complete?', ['Because the view is amazing.', 'The view is amazing.', 'Very amazing view.', 'Amazing.'], 1, '"Because" makes an unfinished idea.', 'The view is amazing.', { lvl: 'B1' })
          ] },
          { b: 'ex', id: 'u6l5b', title: 't.listen', inst: 'i.dict', items: [
            D('Langkawi is a famous place in Malaysia.', 'Seven words.'),
            D('There is a bridge between the towers.', 'Seven words.'),
            D('Many tourists visit the island.', 'Five words.')
          ] }
        ] },
        { k: 'check', blocks: [
          IMG('beach', 'Look at the picture and answer.', 'center 55%', { ratio: '4/3' }),
          { b: 'text', md: '**Exam-style task.** Look at the picture. Complete the sentences, answer the questions, then write two sentences of your own.' },
          { b: 'ex', id: 'u6l5c', title: 't.exam', inst: 'i.short', items: [
            S('Complete: There are many palm ___ on the beach.', [['tree']], 'trees', 'More than one.', 'trees', { open: true }),
            S('Complete: The sea is ___.', [['blue', 'turquoise', 'green', 'clear', 'calm']], 'blue / turquoise', 'Look at the water.', 'blue / turquoise / clear', { open: true }),
            S('What colour is the sand?', [['white', 'yellow', 'light', 'pale', 'cream']], 'white', 'Look at the beach.', 'white / pale', { open: true }),
            S('Where do you think this is?', [['island', 'beach', 'tropical', 'malaysia', 'maldives', 'thailand', 'sea', 'coast']], 'I think it is a tropical island.', 'Use a place word.', 'a tropical island / a beach in Malaysia', { open: true })
          ] },
          { b: 'ex', id: 'u6l5x', title: 't.write', inst: 'i.write', items: [
            W('Now write two sentences about the picture. Use There is or There are in one of them.', {
              min: 10, must: [["\\b(there is|there are|there's)\\b", 'There is / There are'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['\\.\\s*$', 'Ends with a full stop', 'cs']],
              model: 'There are two palm trees on the beach. The sea is blue and the sand is white.'
            })
          ] }
        ] }
      ]
    }
  ]
});
