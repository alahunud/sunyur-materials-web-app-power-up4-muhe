/* UNIT 10 — THE TOUR IN NUMBERS (Week 10)
   Book links: Oxford Discover 1, Unit 9 (numbers, counting, adding, have / has) and Great Writing 1, Unit 3
   (writing facts and writing about what is happening now; project: an infographic text).
   All texts re-authored for adult A2–B1 learners. */

SY.passages.u10_numbers = {
  title: 'The tour in numbers',
  paras: [
    'The Diversicus tour is a big project, and it is full of numbers. This year the tour visits six cities in twelve weeks.',
    'There are twenty-four artists and ten crew members. The team travels in eight trucks and two buses. Every week they put up the big top in one day, and it takes about forty people to do it.',
    'The big top has 1,200 seats in forty rows, so there are thirty seats in each row. A ticket costs 45 ringgit for an adult and 25 ringgit for a child. Students pay 30 ringgit.',
    'Every show lasts two hours, with a twenty-minute break. There are ten shows every week. If every seat is full, 12,000 people can watch the tour in one week.',
    'Behind the show, the numbers are big too. The cooks make 150 meals a day, and the team uses about 300 litres of water every day.'
  ]
};

SY.passages.u10_market = {
  title: 'A morning at the market',
  paras: [
    'Every morning, Mr Friendly, the tour cook, goes to the market. He has a long list and a small budget: 150 ringgit a day.',
    'Today he needs rice for 150 meals. Each meal needs about 100 grams of rice, so 150 meals need 15 kilos. One bag of rice has ten kilos and costs 40 ringgit, so he buys two bags. That is 80 ringgit.',
    'He also buys vegetables. Tomatoes cost 6 ringgit a kilo, and he buys five kilos for 30 ringgit. Onions cost 5 ringgit a kilo, and he buys two kilos for 10 ringgit.',
    'The total is 80 plus 30 plus 10, which is 120 ringgit. The seller gives him a discount of ten percent. Ten percent of 120 is 12, so Mr Friendly pays 108 ringgit.',
    '"That is a good price," he says. His budget for the day is 150 ringgit, so he has 42 ringgit left. Tomorrow he can buy fruit and eggs.'
  ]
};

SY.passages.u10_infographic = {
  title: 'How to read an infographic',
  paras: [
    'An infographic uses pictures, numbers and a few words to tell a story quickly. You can see infographics in newspapers, on posters and on websites.',
    'A good infographic has one big idea. It shows one large number, a clear picture and only a little text. Designers usually choose two or three colours and use the same style for every number.',
    'To read an infographic, look at the title first. Then find the biggest number and read the small words under it. Finally, ask yourself: what is the main message?',
    'Numbers are easier to understand when we compare them. "Twelve thousand people every week" is a big number, but a picture of a full stadium makes it easy to imagine.'
  ]
};

SY.passages.u10_model = {
  title: 'Model infographic text: Diversicus in numbers',
  paras: [
    'Diversicus in Numbers',
    'The tour visits six cities in twelve weeks.',
    'Thirty-four people travel with the tour: twenty-four artists and ten crew members.',
    'The big top has 1,200 seats, and a student ticket costs thirty ringgit.',
    'There are ten shows every week, so 12,000 people can watch the show.',
    'The cooks make 150 meals every day.',
    'The main message: the tour is a big team, and every number is a person.'
  ]
};

SY.dialogues.u10_tickets = {
  title: 'At the ticket office',
  cast: { R: ['Rose', 'f2'], O: ['Omar', 'm'] },
  lines: [
    ['R', 'Good afternoon. Can I help you?'],
    ['O', 'Yes, please. How much are the tickets for Saturday?'],
    ['R', 'Adults pay forty-five ringgit, and children pay twenty-five.'],
    ['O', 'And what about students?'],
    ['R', 'Students pay thirty ringgit with a student card.'],
    ['O', 'Great. I\'d like three student tickets and two adult tickets, please.'],
    ['R', 'Three student tickets are ninety ringgit, and two adult tickets are ninety ringgit. That\'s one hundred and eighty ringgit in total.'],
    ['O', 'Can I pay by card?'],
    ['R', 'Of course. Here are your tickets. The show starts at eight o\'clock.'],
    ['O', 'How many seats are left for Saturday?'],
    ['R', 'There are only forty seats left, so you are very lucky!'],
    ['O', 'Thank you. See you on Saturday!']
  ]
};

SY.dialogues.u10_count = {
  title: 'Counting the chairs',
  cast: { P: ['Priya', 'f2'], S: ['Sam', 'm2'] },
  lines: [
    ['P', 'Sam, how many chairs do we have for tomorrow\'s show?'],
    ['S', 'We have one thousand one hundred and fifty. The tent has twelve hundred seats.'],
    ['P', 'So we need fifty more chairs.'],
    ['S', 'Fifty is a lot. The hotel can lend us thirty, and we can buy twenty.'],
    ['P', 'How much does one chair cost?'],
    ['S', 'Eighty ringgit.'],
    ['P', 'So twenty chairs cost one thousand six hundred ringgit.'],
    ['S', 'That\'s too expensive! Let\'s ask the hotel for all fifty chairs.'],
    ['P', 'Good idea. I\'ll call them now.']
  ]
};

SY.units.push({
  id: 'u10', n: 10, img: 'numbers', pos: 'center 55%', tone: 'berry',
  title: L('The Tour in Numbers', 'الجولة بالأرقام', '数字里的巡演'),
  tagline: L('Big numbers, prices, sums and percent: turn the facts of the tour into an infographic.', 'أرقام كبيرة وأسعار ومجاميع ونسب مئوية: حوّل حقائق الجولة إلى إنفوجرافيك.', '大数字、价格、算术和百分比：把巡演的事实做成一张信息图。'),
  tour: L('Infographic Page', 'صفحة الإنفوجرافيك', '信息图页面'),
  goals: [
    L('Read, say and write big numbers and prices', 'أن تقرأ الأرقام الكبيرة والأسعار وتنطقها وتكتبها', '读、说、写大数字和价格'),
    L('Ask and answer with How many and How much', 'أن تسأل وتجيب بـ How many و How much', '用 How many 和 How much 提问和回答'),
    L('Use have / has, plus, minus and percent', 'أن تستخدم have / has و plus و minus والنسبة المئوية', '使用 have / has、plus、minus 和百分比'),
    L('Tour Book page 6: write the text for an infographic', 'صفحة 6 من كتاب الجولة: اكتب نص إنفوجرافيك', '巡演手册第 6 页：写一段信息图文字')
  ],
  lessons: [
    /* ───────────── 10.1 ───────────── */
    {
      id: 'u10l1', img: 'numbers', mins: 55,
      title: L('Big numbers', 'أرقام كبيرة', '大数字'),
      focus: L('Hundreds, thousands and millions; reading prices; listening for numbers', 'المئات والآلاف والملايين؛ قراءة الأسعار؛ الاستماع للأرقام', '百、千、百万；读价格；听数字'),
      stages: [
        { k: 'warm', blocks: [
          IMG('numbers', 'A calculator, a pen and a page of sums.', 'center 55%'),
          { b: 'discuss', id: 'u10l1d', qs: ['Which numbers do you use every day? (a phone number, a price, a date …)', 'How do you say your phone number in English?', 'When do designers need numbers? (sizes, prices, charts, posters …)'] }
        ] },
        { k: 'vocab', blocks: [
          { b: 'vocab', items: ['hundred', 'thousand', 'million', 'ticket', 'price', 'seat', 'row', 'total'] },
          { b: 'ex', id: 'u10l1a', title: 't.vocab', inst: 'i.match', items: [
            MT([['100', 'one hundred'], ['1,000', 'one thousand'], ['1,000,000', 'one million'], ['250', 'two hundred and fifty'], ['1,200', 'one thousand two hundred'], ['12,000', 'twelve thousand']], 'Look at the commas: they come every three digits.', 'Say each number aloud after you match it.')
          ] },
          { b: 'ex', id: 'u10l1b', title: 't.words', inst: 'i.gap', items: [
            G('125 = one ___ and twenty-five', ['hundred'], 'Three digits: 1-2-5.', 'one hundred and twenty-five'),
            G('3,000 = three ___', ['thousand'], 'Four digits with a comma.', 'three thousand'),
            G('1,000,000 = one ___', ['million'], 'Two commas.', 'one million'),
            G('24,000 = twenty-four ___', ['thousand'], 'Five digits.', 'twenty-four thousand'),
            G('1,200 = twelve ___ (a common way to say it)', ['hundred'], 'People often say "twelve hundred".', 'twelve hundred = one thousand two hundred', { lvl: 'B1' })
          ] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u10_numbers' },
          { b: 'ex', id: 'u10l1c', title: 't.comp', inst: 'i.choose', items: [
            M('How many cities does the tour visit?', ['Four', 'Six', 'Eight', 'Twelve'], 1, 'Paragraph 1.', 'The tour visits six cities in twelve weeks.'),
            M('How many seats are there in each row?', ['Twelve', 'Thirty', 'Forty', 'Fifty'], 1, 'Paragraph 3: seats and rows.', '1,200 seats in forty rows = thirty seats in each row.'),
            M('How much is a student ticket?', ['25 ringgit', '30 ringgit', '45 ringgit', '12 ringgit'], 1, 'Paragraph 3.', 'Students pay 30 ringgit.'),
            M('How long does each show last?', ['One hour', 'Two hours', 'Three hours', 'Twenty minutes'], 1, 'Paragraph 4.', 'Every show lasts two hours.'),
            TF('There are ten shows every week.', 'T', 'Paragraph 4.', 'There are ten shows every week.'),
            TF('The big top has 12,000 seats.', 'F', 'Check the commas.', 'It has 1,200 seats. 12,000 people can watch in one week.'),
            M('If every seat is full for all the shows, how many people watch in one week?', ['1,200', '10,000', '12,000', '120,000'], 2, 'Ten shows, and 1,200 seats in each show.', '10 × 1,200 = 12,000.', { lvl: 'B1' })
          ] }
        ] },
        { k: 'sounds', blocks: [
          { b: 'ex', id: 'u10l1e', title: 't.sounds', inst: 'i.hear', items: [
            M('Which number do you hear?', ['1,200', '12,000', '120', '1,020'], 0, 'Listen for "twelve hundred".', 'Twelve hundred = 1,200.', { say: 'The big top has twelve hundred seats.' }),
            M('Which number do you hear?', ['13', '30', '31', '300'], 1, 'Is the stress at the beginning (THIR-ty) or at the end (thir-TEEN)?', 'THIR-ty: stress on the first part.', { say: 'A student ticket costs thirty ringgit.' }),
            M('Which number do you hear?', ['14', '40', '4', '400'], 1, 'Listen to the ending: -ty is short.', 'FOR-ty = 40.', { say: 'There are forty rows of seats.' }),
            M('Which number do you hear?', ['2,000', '12,000', '1,200', '120,000'], 1, 'Listen for "-teen" in twelve? No: "twelve thousand".', 'Twelve thousand = 12,000.', { say: 'About twelve thousand people can watch every week.' }),
            M('Which number do you hear?', ['205', '250', '2,500', '25'], 1, 'Two hundred and fifty.', 'Two hundred and fifty = 250.', { say: 'The team travels two hundred and fifty kilometres.' })
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'bignum' },
          { b: 'ex', id: 'u10l1f', title: 't.grammar', inst: 'i.choose', items: [
            M('Choose the correct sentence.', ['There are two hundreds seats.', 'There are two hundred seats.', 'There are two hundred of seats.', 'There are two of hundred seats.'], 1, 'After a number, hundred / thousand / million has no -s.', 'two hundred seats'),
            M('How do you say 1,200?', ['one thousand two hundred', 'one hundred two', 'twelve thousand', 'one million two'], 0, 'Say the thousands first.', 'one thousand two hundred'),
            M('How do you say 45,000?', ['four hundred and fifty', 'forty-five thousand', 'four thousand five hundred', 'forty-five hundred'], 1, 'Forty-five + thousand.', 'forty-five thousand'),
            M('How do you say 2,500,000?', ['two million five hundred thousand', 'two thousand five hundred', 'twenty-five million', 'two hundred and fifty thousand'], 0, 'Million first, then the thousands.', 'two million five hundred thousand', { lvl: 'B1' })
          ] },
          { b: 'ex', id: 'u10l1g', title: 't.words', inst: 'i.sort', items: [
            ST(['under 100', 'hundreds', 'thousands'], [['seventy-five', 0], ['two hundred and fifty', 1], ['nine hundred', 1], ['one thousand', 2], ['twelve thousand', 2], ['sixty', 0]], 'Is it a tens number, a hundreds number or a thousands number?', 'Look for the key word: hundred or thousand.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u10l1s', prompt: 'Say these numbers in English to your partner, who writes them down: your phone number, your student number, the price of your lunch today, and the year you were born. Then swap and check.' },
          { b: 'ex', id: 'u10l1w', title: 't.write', inst: 'i.write', items: [
            W('Write three sentences about the tour. Use a different number in each sentence and write each number in words.', {
              min: 18, must: [['\\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million)\\b', 'a number in words'], ['[.!][\\s\\S]*[.!][\\s\\S]*[.!]', 'Three sentences']],
              model: 'The tour visits six cities in twelve weeks. The big top has one thousand two hundred seats. A student ticket costs thirty ringgit.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 10.2 ───────────── */
    {
      id: 'u10l2', img: 'tickets', mins: 55,
      title: L('How many? How much?', 'كم عدد؟ كم ثمن؟', '多少？多少钱？'),
      focus: L('Prices and quantities; countable and uncountable; a dialogue at the ticket office', 'الأسعار والكميات؛ المعدود وغير المعدود؛ حوار في مكتب التذاكر', '价格和数量；可数与不可数；售票处对话'),
      stages: [
        { k: 'listen', blocks: [
          IMG('tickets', 'The ticket office of a circus.', 'center 40%'),
          { b: 'text', md: 'Omar wants tickets for the show on Saturday. Listen to the conversation at the ticket office, then answer.' },
          { b: 'audio', id: 'd:u10_tickets' },
          { b: 'ex', id: 'u10l2a', title: 't.listen', inst: 'i.listen', items: [
            M('How much is an adult ticket?', ['25 ringgit', '30 ringgit', '45 ringgit', '90 ringgit'], 2, 'Listen to the first price.', 'Adults pay forty-five ringgit.'),
            M('How many student tickets does Omar want?', ['Two', 'Three', 'Four', 'Five'], 1, 'Listen to his order.', 'Three student tickets and two adult tickets.'),
            M('How much are the three student tickets?', ['30 ringgit', '60 ringgit', '90 ringgit', '180 ringgit'], 2, 'Three × thirty.', '3 × 30 = 90 ringgit.'),
            M('What is the total price?', ['90 ringgit', '135 ringgit', '180 ringgit', '225 ringgit'], 2, 'Add the student and adult tickets.', '90 + 90 = 180 ringgit.'),
            TF('Omar pays in cash.', 'F', 'Listen to his question about paying.', 'He asks: "Can I pay by card?"'),
            M('How many seats are left for Saturday?', ['Four', 'Fourteen', 'Forty', 'Four hundred'], 2, 'Listen to the end of the number.', 'There are only forty seats left.')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'quantity' },
          { b: 'ex', id: 'u10l2b', title: 't.grammar', inst: 'i.choose', items: [
            M('___ tickets do you want?', ['How many', 'How much', 'How long', 'How old'], 0, 'Tickets: you can count them.', 'How many + plural noun.'),
            M('___ is a student ticket?', ['How many', 'How much', 'How often', 'How far'], 1, 'Asking about the price.', 'How much is …?'),
            M('___ water does the team use every day?', ['How many', 'How much', 'How long', 'How tall'], 1, 'Water: you cannot count it.', 'How much + uncountable noun.'),
            M('There aren\'t ___ seats left.', ['some', 'any', 'a', 'many of'], 1, 'Negative sentence.', 'not … any'),
            M('We have ___ cold drinks at the shop.', ['some', 'any', 'much', 'a'], 0, 'Positive sentence.', 'some in positive sentences.')
          ] },
          { b: 'ex', id: 'u10l2c', title: 't.grammar', inst: 'i.gap', items: [
            G('How ___ rows are there in the big top?', ['many'], 'Rows: you can count them.', 'How many rows'),
            G('How ___ rice do the cooks need?', ['much'], 'Rice: you cannot count it.', 'How much rice'),
            G('How ___ is the ticket? — It is 45 ringgit.', ['much'], 'A question about price.', 'How much is the ticket?'),
            G('I don\'t have ___ money. (zero)', ['any'], 'After a negative.', 'any money'),
            G('There are ___ people in the queue. (a large number)', ['a lot of', 'lots of', 'many'], 'Positive sentence, big number.', 'a lot of people', { open: true })
          ] },
          { b: 'ex', id: 'u10l2d', title: 't.words', inst: 'i.sort', items: [
            ST(['countable (how many?)', 'uncountable (how much?)'], [['ticket', 0], ['money', 1], ['seat', 0], ['water', 1], ['artist', 0], ['rice', 1], ['row', 0], ['time', 1]], 'Can you say "one …, two …"?', 'ticket, seat, artist and row are countable. money, water, rice and time are not.')
          ] }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u10l2e', title: 't.words', inst: 'i.order', items: [
            O('How much does a student ticket cost?', 'A question about the price.', 'How much does a student ticket cost?'),
            O('How many seats are there in the tent?', 'Use there are in the question.', 'How many seats are there in the tent?'),
            O('I would like three adult tickets, please.', 'I would like + quantity.', 'I would like three adult tickets, please.')
          ] },
          { b: 'ex', id: 'u10l2f', title: 't.listen', inst: 'i.dict', items: [
            D('It costs forty-five ringgit.', 'Four words.'),
            D('How many seats are there?', 'Five words.'),
            D('Students pay thirty ringgit.', 'Four words.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u10l2s', prompt: 'Role-play at the ticket office. Student A is the box-office worker; student B wants tickets. Ask about the prices, say how many tickets you want, and ask for the total. Then swap roles.' },
          { b: 'ex', id: 'u10l2w', title: 't.write', inst: 'i.write', items: [
            W('Write a short dialogue (four lines) at the ticket office. Use "How much" in one question and "How many" in another.', {
              min: 20, must: [['how much', '"How much"'], ['how many', '"How many"'], ['\\?[\\s\\S]*\\?', 'At least two questions']],
              model: 'A: Hello. How much is a ticket for Friday?\nB: Adults pay 45 ringgit.\nA: How many seats are left?\nB: There are twenty seats left.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 10.3 ───────────── */
    {
      id: 'u10l3', img: 'market', mins: 55,
      title: L('Plus, minus and percent', 'زائد وناقص ونسبة مئوية', '加、减和百分比'),
      focus: L('Simple sums; half, quarter and percent; have / has', 'عمليات حسابية بسيطة؛ النصف والربع والنسبة المئوية؛ have / has', '简单算术；一半、四分之一和百分比；have / has'),
      stages: [
        { k: 'vocab', blocks: [
          IMG('market', 'Prices at a market stall.', 'center 40%', { ratio: '4/3' }),
          { b: 'vocab', items: ['plus', 'minus', 'equals', 'half', 'quarter', 'percent', 'each', 'double'] },
          { b: 'ex', id: 'u10l3a', title: 't.vocab', inst: 'i.match', items: [
            MT([['+', 'plus'], ['−', 'minus'], ['×', 'times'], ['÷', 'divided by'], ['=', 'equals'], ['%', 'percent']], 'These are the symbols on a calculator.', 'Say a sum aloud: "ten plus five equals fifteen".')
          ] },
          { b: 'grammar', key: 'sums' },
          { b: 'ex', id: 'u10l3b', title: 't.sounds', inst: 'i.hear', items: [
            M('Listen to the question. What is the answer?', ['15', '25', '35', '45'], 1, 'Add the two numbers.', '10 + 15 = 25.', { say: 'What is ten plus fifteen?' }),
            M('Listen to the question. What is the answer?', ['28', '32', '38', '48'], 1, 'Subtract.', '40 − 8 = 32.', { say: 'What is forty minus eight?' }),
            M('Listen to the question. What is the answer?', ['11', '25', '30', '35'], 2, 'Multiply.', '6 × 5 = 30.', { say: 'What is six times five?' }),
            M('Listen to the question. What is the answer?', ['10', '25', '50', '200'], 2, 'Half means divided by two.', 'Half of 100 = 50.', { say: 'What is half of one hundred?' }),
            M('Listen to the question. What is the answer?', ['2', '10', '20', '200'], 2, 'Ten percent = one tenth.', '10% of 200 = 20.', { say: 'What is ten percent of two hundred?', lvl: 'B1' })
          ] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u10_market' },
          { b: 'ex', id: 'u10l3c', title: 't.comp', inst: 'i.choose', items: [
            M('For how many meals does Mr Friendly need rice?', ['50', '100', '150', '1,500'], 2, 'Paragraph 2.', 'He needs rice for 150 meals.'),
            M('How much does one bag of rice cost?', ['10 ringgit', '20 ringgit', '40 ringgit', '80 ringgit'], 2, 'Paragraph 2.', 'One bag costs 40 ringgit; he buys two bags = 80 ringgit.'),
            M('How much does he pay for the tomatoes?', ['6 ringgit', '12 ringgit', '30 ringgit', '36 ringgit'], 2, 'Five kilos at 6 ringgit a kilo.', '5 × 6 = 30 ringgit.'),
            M('What is the total before the discount?', ['108 ringgit', '120 ringgit', '130 ringgit', '150 ringgit'], 1, 'Paragraph 4: 80 plus 30 plus 10.', '80 + 30 + 10 = 120 ringgit.'),
            M('How much does he pay after the discount?', ['12 ringgit', '108 ringgit', '110 ringgit', '120 ringgit'], 1, 'Take away ten percent.', '120 − 12 = 108 ringgit.'),
            TF('Mr Friendly spends all his money for the day.', 'F', 'Last paragraph.', 'He has 42 ringgit left.')
          ] }
        ] },
        { k: 'listen', blocks: [
          { b: 'text', md: 'Priya and Sam count the chairs for tomorrow\'s show. Listen and answer.' },
          { b: 'audio', id: 'd:u10_count' },
          { b: 'ex', id: 'u10l3d', title: 't.listen', inst: 'i.listen', items: [
            M('How many chairs do they have?', ['1,050', '1,150', '1,200', '1,250'], 1, 'Listen to Sam\'s first answer.', 'They have one thousand one hundred and fifty.'),
            M('How many more chairs do they need?', ['20', '30', '50', '80'], 2, 'The tent has 1,200 seats.', '1,200 − 1,150 = 50.'),
            M('How much does one chair cost?', ['18 ringgit', '80 ringgit', '800 ringgit', '1,600 ringgit'], 1, 'Listen to the price.', 'Eighty ringgit.'),
            M('How much do twenty chairs cost?', ['160 ringgit', '800 ringgit', '1,600 ringgit', '16,000 ringgit'], 2, '20 × 80.', '20 × 80 = 1,600 ringgit.'),
            TF('They decide to buy all fifty chairs.', 'F', 'Listen to the end.', 'They ask the hotel to lend all fifty chairs.'),
            M('Who is going to call the hotel?', ['Sam', 'Priya', 'The cook', 'Nobody'], 1, 'Listen to the last line.', '"I\'ll call them now," says Priya.')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'havehas' },
          { b: 'ex', id: 'u10l3e', title: 't.grammar', inst: 'i.choose', items: [
            M('Each artist ___ two costumes.', ['have', 'has', 'are', 'having'], 1, 'Each + singular: one artist.', 'Each artist has two costumes.'),
            M('The tour ___ eight trucks.', ['have', 'has', 'are having', 'is have'], 1, 'The tour = it.', 'The tour has eight trucks.'),
            M('We ___ a budget of 150 ringgit a day.', ['has', 'have', 'having', 'are have'], 1, 'We + have.', 'We have a budget.'),
            M('Half of 40 is ___.', ['10', '20', '30', '80'], 1, 'Divide by two.', '40 ÷ 2 = 20.', { lvl: 'B1' }),
            M('Ten percent of 300 is ___.', ['3', '10', '30', '60'], 2, 'One tenth of 300.', '300 ÷ 10 = 30.', { lvl: 'B1' })
          ] },
          { b: 'ex', id: 'u10l3f', title: 't.grammar', inst: 'i.gap', items: [
            G('Mr Friendly ___ a long shopping list. (have)', ['has'], 'He = third person singular.', 'has'),
            G('The seller and Mr Friendly ___ a short talk about the price. (have)', ['have'], 'Two people = they.', 'have'),
            G('Every seat ___ a number. (have)', ['has'], 'Every + singular.', 'has'),
            G('I ___ two sisters. (have)', ['have'], 'I + have.', 'have')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u10l3t', title: 't.readtable', inst: 'i.readtable', items: [
            M('A student buys 2 tickets at 30 ringgit each. How much is the total?', ['30 ringgit', '60 ringgit', '90 ringgit', '120 ringgit'], 1, '2 × 30.', '2 × 30 = 60 ringgit.'),
            M('An adult ticket is 45 ringgit. A child ticket is 25 ringgit. How much is one adult ticket plus one child ticket?', ['60 ringgit', '65 ringgit', '70 ringgit', '75 ringgit'], 2, '45 + 25.', '45 + 25 = 70 ringgit.'),
            M('There is a discount of half price on a 40-ringgit ticket. How much is it now?', ['10 ringgit', '20 ringgit', '30 ringgit', '35 ringgit'], 1, 'Half of 40.', '40 ÷ 2 = 20 ringgit.', { lvl: 'B1' })
          ] },
          { b: 'speak', id: 'u10l3s', prompt: 'Make a quick maths quiz for your partner. Ask five questions: "What is … plus / minus / times …?", "What is half of …?", "What is ten percent of …?" Score your partner out of five.' }
        ] }
      ]
    },
    /* ───────────── 10.4 ───────────── */
    {
      id: 'u10l4', img: 'infographic', mins: 55,
      title: L('Facts and now', 'حقائق وما يحدث الآن', '事实与此刻'),
      focus: L('Reading an infographic; simple present for facts, present continuous for now', 'قراءة الإنفوجرافيك؛ المضارع البسيط للحقائق والمضارع المستمر لما يحدث الآن', '读信息图；一般现在时表示事实，现在进行时表示此刻'),
      stages: [
        { k: 'warm', blocks: [
          IMG('infographic', 'Charts and numbers on a screen.', 'center 55%'),
          { b: 'discuss', id: 'u10l4d', qs: ['What do you see on the screen? Is it easy or difficult to read? Why?', 'Which infographics do you remember? What did they show?', 'How do designers make numbers easy to understand?'] },
          { b: 'vocab', items: ['infographic', 'message', 'chart', 'label'] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u10_infographic' },
          { b: 'ex', id: 'u10l4a', title: 't.comp', inst: 'i.choose', items: [
            M('What does an infographic use?', ['Only long text', 'Pictures, numbers and a few words', 'Only photos', 'Only music'], 1, 'Paragraph 1.', 'Pictures, numbers and a few words.'),
            M('Where can you see infographics?', ['Only on television', 'In newspapers, on posters and on websites', 'Only in museums', 'Only in books'], 1, 'Paragraph 1.', 'In newspapers, on posters and on websites.'),
            M('What do you do first when you read an infographic?', ['Look at the title', 'Count the colours', 'Read the small words', 'Look at the picture'], 0, 'Paragraph 3.', 'Look at the title first.'),
            TF('A good infographic has a lot of text.', 'F', 'Paragraph 2.', 'It has only a little text.'),
            M('Why is a picture of a full stadium useful?', ['It makes a big number easy to imagine.', 'It makes the text longer.', 'It changes the number.', 'It is cheaper to print.'], 0, 'Last paragraph.', 'It helps us imagine the number.', { lvl: 'B1' })
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'factsnow' },
          { b: 'ex', id: 'u10l4b', title: 't.grammar', inst: 'i.choose', items: [
            M('The tour ___ six cities every year. (a fact)', ['visits', 'is visiting', 'visit', 'visiting'], 0, 'A fact or a routine: simple present.', 'The tour visits six cities.'),
            M('Today the crew ___ the big top. (happening now)', ['puts up', 'is putting up', 'put up', 'are put up'], 1, 'Today / now: present continuous.', 'The crew is putting up the big top today.'),
            M('Mr Friendly ___ to the market every morning.', ['go', 'goes', 'is going', 'going'], 1, 'Every morning = routine.', 'He goes to the market every morning.'),
            M('Look! The artists ___ on the stage.', ['practise', 'practises', 'are practising', 'practising'], 2, '"Look!" = it is happening now.', 'The artists are practising.'),
            M('Choose the correct sentence.', ['The big top is having 1,200 seats.', 'The big top has 1,200 seats.', 'The big top have 1,200 seats.', 'The big top having 1,200 seats.'], 1, '"Have" for possession is not used in the continuous.', 'The big top has 1,200 seats.', { lvl: 'B1' })
          ] },
          { b: 'ex', id: 'u10l4c', title: 't.grammar', inst: 'i.gap', items: [
            G('The cooks ___ 150 meals every day. (make)', ['make'], 'Plural subject, a fact.', 'make'),
            G('Listen! Maya ___ to the box office. (talk)', ['is talking'], 'Now: is + -ing.', 'is talking'),
            G('The show ___ two hours. (last)', ['lasts'], 'A fact: add -s.', 'lasts'),
            G('We ___ the chairs right now. (count)', ['are counting'], 'Now: are + -ing.', 'are counting')
          ] },
          { b: 'ex', id: 'u10l4d2', title: 't.words', inst: 'i.sort', items: [
            ST(['fact or routine (simple present)', 'happening now (present continuous)'], [['The cooks make 150 meals a day.', 0], ['The cook is making lunch now.', 1], ['The tour visits six cities.', 0], ['The crew is putting up the tent today.', 1], ['Shows last two hours.', 0], ['We are counting the chairs.', 1]], 'Look for every day / always, or for now / today / look!', 'Facts and routines use the simple present. Things that are happening now use the present continuous.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u10l4s', prompt: 'Look at a photo on your phone. Say one fact about the place ("It has …", "People usually …") and two things that are happening in the picture ("A man is … ", "Two girls are …").' },
          { b: 'ex', id: 'u10l4w', title: 't.write', inst: 'i.write', items: [
            W('Write two sentences: one fact about the tour (simple present) and one about what is happening now (present continuous).', {
              min: 12, must: [['\\b(is|are)\\s+\\w+ing\\b', 'present continuous: is / are + -ing'], ['\\b(visits|has|have|costs|lasts|makes|travels|travel|works|work)\\b', 'a simple present fact'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['[.!]\\s*$', 'Ends with a full stop', 'cs']],
              model: 'The tour visits six cities in twelve weeks. Right now, the crew is putting up the big top.'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 10.5 ───────────── */
    {
      id: 'u10l5', img: 'crowd', mins: 60,
      title: L('Tour Book page 6: Infographic text', 'صفحة 6 من كتاب الجولة: نص الإنفوجرافيك', '巡演手册第 6 页：信息图文字'),
      focus: L('Project: the words for an infographic; review and checkpoint', 'مشروع: كلمات الإنفوجرافيك؛ مراجعة واختبار قصير', '项目：信息图文字；复习与小测'),
      stages: [
        { k: 'mission', blocks: [
          IMG('crowd', 'A big crowd: every number is a person.', 'center 55%'),
          { b: 'text', md: '**Tour Book page 6: your infographic text.** You are the designer, so you decide the numbers. Write a **title** and **five short number facts** about the tour (or about your own life as a student), then one **main message**. Use number words for the small numbers. Read the model first.' },
          { b: 'read', id: 'u10_model' },
          { b: 'table', id: 'u10plan', title: 'Plan your infographic', head: ['Fact', 'Think about …'], rows: [['The big number', 'people? seats? meals? kilometres?'], ['A price', 'a ticket? a meal? a poster?'], ['A time', 'minutes? hours? weeks?'], ['A comparison', 'more than? half of? twice as many?'], ['The main message', 'one sentence for the title or the end']] },
          { b: 'ex', id: 'u10l5w', title: 't.write', inst: 'i.write', items: [
            W('Write your infographic text: a title, five number facts and a main message.', {
              min: 40, tb: 10,
              must: [['\\d|\\b(one|two|three|four|five|six|seven|eight|nine|ten|twelve|twenty|thirty|forty|fifty|hundred|thousand|million)\\b', 'numbers'], ['\\b(has|have|costs|cost|visits|visit|lasts|last|makes|make|travel|travels|are|is)\\b', 'present tense verbs'], ['\\b(message|because|so|every)\\b', 'a message word: message, so, because, every'], ['^[A-Z]', 'Starts with a capital letter', 'cs']],
              model: 'Diversicus in Numbers\nThe tour visits six cities in twelve weeks.\nThirty-four people travel with the tour.\nThe big top has 1,200 seats.\nA student ticket costs thirty ringgit.\nThe cooks make 150 meals every day.\nThe main message: every number is a person.'
            })
          ] },
          { b: 'speak', id: 'u10l5s', prompt: 'Present your infographic text to a partner in 30 seconds. Say the biggest number first. Your partner draws a quick icon for each number you say.' }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u10l5a', title: 't.review', inst: 'i.mixed', items: [
            M('How do you say 12,000?', ['twelve hundred', 'twelve thousand', 'one hundred twenty', 'twelve million'], 1, 'Thousand.', 'twelve thousand'),
            M('Choose the correct sentence.', ['There are three hundreds chairs.', 'There are three hundred chairs.', 'There are three hundred of chairs.', 'There are hundred three chairs.'], 1, 'No -s after a number.', 'three hundred chairs'),
            G('___ tickets do you want? (count)', ['how many'], 'Countable plural.', 'How many tickets?'),
            G('___ is the ticket? (price)', ['how much'], 'Price.', 'How much is the ticket?'),
            M('There aren\'t ___ seats left.', ['some', 'any', 'a', 'much'], 1, 'Negative.', 'any'),
            M('Each artist ___ two costumes.', ['have', 'has', 'are', 'is have'], 1, 'Each + singular.', 'has'),
            M('What is 15 + 25?', ['30', '35', '40', '45'], 2, 'Add.', '15 + 25 = 40.'),
            M('What is half of 50?', ['5', '15', '25', '100'], 2, 'Divide by two.', '25'),
            M('The tour ___ six cities in twelve weeks. (fact)', ['visits', 'is visiting', 'visit', 'visiting'], 0, 'A fact.', 'visits'),
            M('Look! The cook ___ the rice.', ['cooks', 'is cooking', 'cook', 'cooking'], 1, 'Look! = now.', 'is cooking'),
            M('An infographic uses pictures, numbers and ___.', ['a few words', 'long stories', 'songs', 'no words'], 0, 'From the reading.', 'a few words'),
            M('Ten percent of 200 is ___.', ['2', '10', '20', '100'], 2, 'One tenth.', '20', { lvl: 'B1' })
          ] },
          { b: 'ex', id: 'u10l5b', title: 't.listen', inst: 'i.dict', items: [
            D('Every show lasts two hours.', 'Five words.'),
            D('The big top has twelve hundred seats.', 'Seven words.'),
            D('Students pay thirty ringgit.', 'Four words.')
          ] }
        ] },
        { k: 'check', blocks: [
          IMG('tentnight', 'Look at the picture and answer.', 'center 45%', { ratio: '4/3' }),
          { b: 'text', md: '**Exam-style task.** Look at the picture. Complete the sentences, answer the questions, then write two sentences of your own.' },
          { b: 'ex', id: 'u10l5c', title: 't.exam', inst: 'i.short', items: [
            S('Complete: There are many ___ on the tent.', [['light', 'bulb']], 'lights', 'What shines on the roof?', 'lights', { open: true }),
            S('What time of day is it?', [['night', 'evening', 'dark']], 'It is night.', 'Is the sky bright or dark?', 'night / evening', { open: true }),
            S('What colours can you see on the tent?', [['red', 'white', 'yellow', 'orange']], 'It is red and yellow.', 'Look at the stripes.', 'red / white / yellow', { open: true }),
            S('Is the tent big or small? Say how you know.', [['big', 'large', 'tall', 'huge']], 'It is big.', 'Think about the lights and the poles.', 'big / large', { open: true })
          ] },
          { b: 'ex', id: 'u10l5x', title: 't.write', inst: 'i.write', items: [
            W('Now write two sentences about the picture. Use a capital letter at the start and a full stop at the end of each sentence.', {
              min: 10, must: [['\\b(is|are|has|have|there is|there are)\\b', 'A verb: is, are, has, have …'], ['^[A-Z]', 'Starts with a capital letter', 'cs'], ['\\.\\s*$', 'Ends with a full stop', 'cs']],
              model: 'It is night, and the big top has a lot of yellow lights. The tent is red and white, and it is very big.'
            })
          ] }
        ] }
      ]
    }
  ]
});
