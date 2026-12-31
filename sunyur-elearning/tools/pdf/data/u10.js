/* Week 10: The Tour in Numbers */
module.exports = [
{ id: '10.1', lesson: 'u10l1',
  hw: { title: 'Big numbers', sub: 'hundreds · thousands · millions · prices',
    tasks: [
      { k: 'match', t: 'Match the words with the numbers.', pairs: [['one thousand two hundred', '1,200'], ['twelve thousand', '12,000'], ['forty-five', '45'], ['one hundred and fifty', '150'], ['three hundred', '300']] },
      { k: 'gap', t: 'Complete the sentences with the words in the box.', box: ['hundred', 'thousand', 'million', 'ticket', 'price', 'seat', 'row', 'total'],
        items: ['The big top has 1,200 ___.|seat', 'The seats are in forty ___.|row', 'A ___ costs 45 ringgit for an adult.|ticket', 'The ___ of this T-shirt is 30 ringgit.|price', '1,000 is one ___.|thousand', '1,000,000 is one ___.|million', '100 is one ___.|hundred', '80 + 30 + 10: the ___ is 120 ringgit.|total'] },
      { k: 'read', t: 'Read the facts. Then answer.', title: 'The tour in numbers', text: 'The tour visits six cities in twelve weeks. There are twenty-four artists and ten crew members. The big top has 1,200 seats in forty rows. A ticket costs 45 ringgit for an adult, 25 ringgit for a child and 30 ringgit for a student.', qs: [['How many artists are there?', 'Twenty-four.'], ['How much is a student ticket?', '30 ringgit (thirty ringgit).'], ['How many seats are in each row? (1,200 ÷ 40)', 'Thirty.']] },
      { k: 'write', t: 'Write the numbers in words.', qs: ['215 =', '1,500 =', '30,000 =', '2,000,000 ='], n: 1, key: ['two hundred and fifteen', 'one thousand five hundred', 'thirty thousand', 'two million'] }
    ] },
  plan: { obj: ['Say and read numbers up to a million', 'Use eight words: hundred, thousand, million, ticket, price, seat, row, total', 'Listen for numbers and prices in a text'],
    key: ['hundred · thousand · million · ticket · price · seat · row · total', '1,200 = one thousand two hundred'],
    think: 'Why are big numbers easier to understand when we compare them with something?',
    support: 'Write numbers on cards and let Murphy say each one. Practise 13 / 30 and 14 / 40 in pairs.',
    exit: 'Say the price of a student ticket and the number of seats in the big top.',
    stretch: 'Say five numbers about your city in a short talk.' } },

{ id: '10.2', lesson: 'u10l2',
  hw: { title: 'How many? How much?', sub: 'Countable and uncountable · at the ticket office',
    tasks: [
      { k: 'choice', t: 'Is the noun countable (C) or uncountable (U)?', opts: ['C', 'U'], items: [['ticket', 'C'], ['rice', 'U'], ['seat', 'C'], ['water', 'U'], ['money', 'U'], ['row', 'C']] },
      { k: 'choice', t: 'Choose How many or How much.', opts: ['How many', 'How much'],
        items: [['___ tickets do you want?', 'How many'], ['___ is a student ticket?', 'How much'], ['___ rice does the cook buy?', 'How much'], ['___ seats are there in a row?', 'How many']] },
      { k: 'num', t: 'Put the dialogue in order (write 1 to 5 in the boxes).', items: ['That is sixty ringgit.', 'Two student tickets, please.', 'Here you are. Enjoy the show!', 'Good morning. How many tickets do you want?', 'How much is that?'], key: [4, 2, 5, 1, 3] },
      { k: 'write', t: 'Write your own ticket-office dialogue. Four short lines.', frame: 'A: Good morning. How many …? B: …', n: 4 }
    ] },
  plan: { obj: ['Ask How many? with countable nouns and How much? with uncountable nouns', 'Buy tickets in a short ticket-office dialogue', 'Say prices clearly'],
    key: ['How many tickets? · How much is it?', 'countable: ticket, seat · uncountable: rice, water, money'],
    think: 'Why do we say "much water" but not "much tickets"? What is the difference?',
    support: 'Use a table with C and U columns and let Murphy put each noun in the right column first.',
    exit: 'Buy two tickets from your teacher in four lines.',
    stretch: 'Add a discount: "Is there a student price?" and say the new total.' } },

{ id: '10.3', lesson: 'u10l3',
  hw: { title: 'Plus, minus and percent', sub: 'Simple sums · half, quarter, percent · have / has',
    tasks: [
      { k: 'gap', t: 'Write the answers in words.', items: ['Twelve plus eight equals ___.|twenty', 'Fifty minus ten equals ___.|forty', 'Half of one hundred is ___.|fifty', 'A quarter of eighty is ___.|twenty', 'Ten percent of two hundred is ___.|twenty', 'Double thirty is ___.|sixty'] },
      { k: 'tf', t: 'True or false? Read "A morning at the market" again in the app.', items: [['The cook has a budget of 150 ringgit.', 'T'], ['A bag of rice costs 80 ringgit.', 'F'], ['He buys five kilos of tomatoes.', 'T'], ['The seller gives a ten percent discount.', 'T'], ['He pays 120 ringgit in the end.', 'F']] },
      { k: 'gap', t: 'Complete with have or has.', box: ['have', 'has'], items: ['Murphy ___ a budget of one hundred ringgit.|has', 'The artists ___ ten shows a week.|have', 'Each meal ___ rice and vegetables.|has', 'We ___ a big tent.|have'] },
      { k: 'write', t: 'Murphy has 100 ringgit. He buys a sketchbook for 35 ringgit and paints for 45 ringgit. Show the sum.', qs: ['Sum (35 + 45 = …):', 'How much money has he got left?'], n: 1, key: ['35 + 45 = 80', '20 ringgit'] }
    ] },
  plan: { obj: ['Say simple sums with plus, minus and equals', 'Use half, quarter, percent and double', 'Use have and has correctly'],
    key: ['plus · minus · equals · half · quarter · percent · each · double', 'He has · they have'],
    think: 'Ten percent off 120 ringgit: is it easier to calculate 10% or 20%? Why?',
    support: 'Use a calculator and let Murphy say each sum aloud: "Eighty plus thirty equals …".',
    exit: 'Say one sum and one percent fact from the market text.',
    stretch: 'Make a budget for a weekend trip and say the total.' } },

{ id: '10.4', lesson: 'u10l4',
  hw: { title: 'Facts and now', sub: 'Reading an infographic · simple present and present continuous',
    tasks: [
      { k: 'match', t: 'Match each part of an infographic with its job.', pairs: [['Title', 'tells the reader the main topic'], ['Big number', 'shows the most important fact'], ['Label', 'explains what a number or picture means'], ['Chart', 'shows numbers in a picture']] },
      { k: 'gap', t: 'Write the verb in the simple present (a fact) or present continuous (now).', items: ['The tour ___ (visit) six cities.|visits', 'Maya ___ (paint) the mural right now.|is painting', 'The cooks ___ (make) 150 meals every day.|make', 'Listen! The band ___ (play).|is playing', 'The big top ___ (have) 1,200 seats.|has'] },
      { k: 'read', t: 'Read the infographic text. Then answer.', title: 'Diversicus in numbers', text: '6 cities · 12 weeks · 24 artists · 10 crew members · 1,200 seats · 10 shows every week. The tour is a big team, and every number is a person.', qs: [['What is the biggest number?', '1,200 (seats).'], ['How many cities does the tour visit?', 'Six.'], ['What is the main message?', 'The tour is a big team, and every number is a person.']] },
      { k: 'write', t: 'Write three facts about your university as infographic labels (a number + 3–5 words).', frame: '1,200 students · 4 floors …', n: 3 }
    ] },
  plan: { obj: ['Read an infographic and find its main message', 'Use the simple present for facts and the present continuous for now', 'Use the words infographic, message, chart and label'],
    key: ['The tour visits six cities. · Maya is painting now.', 'infographic · message · chart · label'],
    think: 'Which is easier to remember: a number in a sentence or a number in a picture? Why?',
    support: 'Use two colour pens: facts in blue (simple present) and "now" in red (present continuous).',
    exit: 'Say one fact and one thing that is happening now in the room.',
    stretch: 'Explain the main message of an infographic in two sentences.' } },

{ id: '10.5', lesson: 'u10l5',
  hw: { title: 'Infographic text', sub: 'Tour Book page 6 · numbers · labels · editing',
    tasks: [
      { k: 'table', t: 'Plan your infographic. Choose three big numbers and write a short label for each.', head: ['Big number', 'Label (three to five words)'], rows: [['___', '___'], ['___', '___'], ['___', '___']], key: ['Answers vary: e.g. 6 · cities in 12 weeks', 'e.g. 1,200 · seats in the big top', 'e.g. 150 · meals every day'] },
      { k: 'fix', t: 'Edit the sentences. Write each one correctly.', items: [['The tour visit six city in twelve weeks.', 'The tour visits six cities in twelve weeks.'], ['A student ticket cost thirty ringgit.', 'A student ticket costs thirty ringgit.'], ['There is ten shows every week.', 'There are ten shows every week.']] },
      { k: 'tick', t: 'Check your Tour Book page 6. Tick when it is true.', items: ['My infographic has one main message.', 'I use two or three big numbers.', 'My labels are short and clear.', 'My numbers and plurals are correct.', 'I use the same style for every number.'] },
      { k: 'draw', t: 'Sketch your infographic: one big number, one picture and two labels.', h: 44, cap: 'Infographic sketch' }
    ] },
  plan: { obj: ['Write the words for an infographic: a title, three big numbers, labels and a main message', 'Check numbers, plurals and verb forms', 'Show what he knows in the Week 10 review and checkpoint'],
    key: ['Title · big numbers · short labels · main message', 'six cities · 1,200 seats · it costs'],
    think: 'Which of your numbers is the most surprising? Should it also be the biggest on the page?',
    support: 'Give the model infographic text and a sketch grid. Murphy writes the numbers first and the words second.',
    exit: 'Say your main message in one sentence.',
    stretch: 'Add a second chart and one label that compares two numbers.' } }
];
