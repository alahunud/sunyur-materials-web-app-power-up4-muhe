/* CUE CARDS: two-sided conversations for Murphy and his teacher. Nothing is recorded.
   Each conversation has a Murphy card and a Teacher card that fit together step by step.
   c = what Murphy has to do · f = language frames · m = a good reply (shown on request)
   s = what the teacher says · l = what to listen for · h = help if Murphy is stuck · x = push further
   mf / tf = a fact card for each side (a '?' is a blank to ask about). English only, because it is spoken practice. */

SY.speak.cues = [];

/* ═══ WEEK 1 · On the Clock ═══ */
SY.speak.cues.push(
  { id: 'c1', wk: 1, u: 'u1l1', lvl: 1, tag: 'circus', min: 5, img: 'tent',
    title: 'First morning at Diversicus',
    scene: 'It is Monday morning, a quarter to nine. You arrive at the big top for the first day of your four-week internship. The director is waiting at the entrance.',
    goal: 'Introduce yourself, talk about your hobbies and ask the director one question.',
    mrole: 'You are Murphy, the new intern.', trole: 'You are Rose, the director of Diversicus. You are friendly and very busy.',
    lang: ['Nice to meet you.', 'I study…', 'My hobby is…', 'I … every day / three times a week.', "I'm here for four weeks.", 'What time does … start?'],
    words: ['intern', 'director', 'hobby', 'practise', 'welcome'],
    mf: { t: 'About you (use true answers)', rows: [['Name', 'Murphy'], ['I study', 'graphic design'], ['My hobbies', '______ and ______ (your own)'], ['How often', '______ (every day? twice a week?)'], ['Staying at Diversicus', 'four weeks']] },
    tf: { t: "Rose's welcome card", rows: [['Diversicus', 'a travelling circus: acrobats, clowns and musicians, but no animals'], ["Tonight's show", 'starts at 7:15 pm; the doors open at 6:30 pm'], ['The internship', 'four weeks, ending with a final presentation'], ['Your aim', 'learn five things about Murphy: name, subject, hobbies, how often, how long']] },
    steps: [
      { c: 'Say good morning and tell Rose your name.', f: ['Good morning, Rose.', "I'm Murphy.", 'Nice to meet you.'], m: "Good morning, Rose. I'm Murphy. Nice to meet you.",
        s: "Good morning! You must be the new intern. Welcome to Diversicus! I'm Rose, the director. What's your name?", l: "A greeting, \"I'm…\" and \"Nice to meet you\".", h: "Say \"I'm Rose\", point to Murphy and ask: \"And you?\"", x: 'Ask: How do you spell your name?' },
      { c: 'Say what you study and why you like it.', f: ['I study…', 'I like it because…'], m: 'I study graphic design. I like it because I love colours and posters.',
        s: 'Lovely. And what do you study, Murphy?', l: "\"I study…\" (not \"I am study\").", h: "Start the sentence for Murphy: \"I study graphic…\" and wait.", x: 'Ask: Why did you choose graphic design?' },
      { c: 'Tell Rose two hobbies. Say how often you do them.', f: ['My hobby is…', 'I … every day.', 'I practise … three times a week.'], m: 'I like drawing and music. I draw every day, and I play the guitar at the weekend.',
        s: 'Good. And what are your hobbies? Do you practise every day? How many hours a week?', l: 'Hobby words and a frequency word: every day, twice a week, at the weekend.', h: "Say your own hobbies first: \"I play tennis twice a week. And you?\"", x: 'Ask: Which hobby would you like to start this year? Why?' },
      { c: 'Answer: how long are you staying?', f: ["I'm here for…", "I'm staying for four weeks."], m: "I'm staying for four weeks.",
        s: 'Here, practice is everything. How long are you staying with us?', l: '"for" with a period of time (for four weeks).', h: 'Hold up four fingers and say: "Weeks?"', x: 'Ask: What do you want to learn in four weeks?' },
      { c: 'Ask Rose a question about the team or the show.', f: ['What time…?', 'Who is…?', 'Where is…?'], m: 'What time does the show start?',
        s: 'Now, do you have any questions for me? (Answer whatever Murphy asks. If he is quiet, wait.)', l: 'A full question: What time does…?', h: 'Prompt: "What time … the show … ?" and let Murphy complete it.', x: 'Ask: Can you ask two more questions about the team?' }
    ],
    ext: 'Swap roles. Murphy is Rose and welcomes the teacher as the new intern. Use the same five steps.', can: 'I can introduce myself, talk about my hobbies and ask a question.' },

  { id: 'c2', wk: 1, u: 'u1l2', lvl: 1, tag: 'circus', min: 6, img: 'breakfast',
    title: 'The meal timetable',
    scene: 'Rose asked you to check the meal times for this week. Mr Friendly, the head chef, has half of the timetable. You have the other half. Ask and answer until both timetables are complete.',
    goal: 'Ask for times, say times in words and check information.',
    mrole: "You are Murphy, Rose's assistant.", trole: 'You are Mr Friendly, the head chef. You are kind and a little funny.',
    lang: ['What time is…?', 'It is at…', 'half past / quarter past / quarter to…', 'So … is at…, right?', 'Can we check…?'],
    words: ['breakfast', 'snack', 'lunch', 'dinner', 'midnight', 'midday'],
    mf: { t: 'Your half of the timetable', rows: [['Wake-up call', '6:30 am'], ['Breakfast', '7:00 am'], ['Snack', '?'], ['Lunch', '12:30 pm'], ['Dinner', '?'], ['Sandwiches after the show', '?']] },
    tf: { t: 'Your half of the timetable', rows: [['Wake-up call', '?'], ['Breakfast', '?'], ['Snack', '9:30 am (fruit and yoghurt)'], ['Lunch', '?'], ['Dinner', '6:30 pm'], ['Sandwiches after the show', 'until 12:00 (midnight)']] },
    steps: [
      { c: 'Greet Mr Friendly and say why you are here.', f: ['Good morning, Mr Friendly.', 'Can we check the meal times?'], m: 'Good morning, Mr Friendly. Can we check the meal times for this week, please?',
        s: "Good morning! Of course. We have half of the timetable each. Let's ask and answer.", l: 'A polite request: Can we…? / Could we…?', h: 'Show the two cards and say: "Half and half."', x: 'Ask Murphy to say it another way: "Could you tell me…?"' },
      { c: 'Ask what time the snack is. Then ask about dinner and the sandwiches.', f: ['What time is the snack?', 'When is dinner?', 'Are there sandwiches after the show?'], m: 'What time is the snack? And what time is dinner?',
        s: 'Answer from your card, one question at a time: "The snack is at half past nine. Fruit and yoghurt." "Dinner is at half past six."', l: 'A correct question (What time is…?) and the time said in words, not digits.', h: 'Say "What … is the snack?" and wait for "time".', x: 'Murphy asks: What is for lunch today? (Chicken and rice.)' },
      { c: 'Now Mr Friendly has questions. Answer from your card.', f: ['The wake-up call is at…', 'Breakfast is at…', 'Lunch is at…'], m: "The wake-up call is at half past six. Breakfast is at seven o'clock, and lunch is at half past twelve.",
        s: 'Now my questions. What time is the wake-up call? What time is breakfast? And lunch?', l: 'Times in words: half past six, seven o\'clock, half past twelve. "6:30" is said "half past six".', h: 'Point to the card and say: "Six-thirty — can you say it another way?"', x: 'Ask: Why is breakfast so early? (Because the acrobats start at nine.)' },
      { c: 'Check the whole timetable. Read it aloud and ask: is that right?', f: ['So the wake-up call is at…', 'Is that right?', 'No, dinner is at…'], m: "So the wake-up call is at half past six, breakfast is at seven, the snack is at half past nine, lunch is at half past twelve and dinner is at half past six. Is that right?",
        s: 'Almost! (Make one mistake on purpose.) "So dinner is at seven o\'clock?"', l: 'Murphy notices the mistake and corrects it politely: "No, dinner is at half past six."', h: 'Look at the card and wait. If needed: "Check dinner again."', x: 'Make a second mistake. Does Murphy ask "Are you sure?"' },
      { c: "Ask Mr Friendly about his own lunch.", f: ['What time do you have lunch?'], m: 'What time do you have lunch, Mr Friendly?',
        s: 'Me? At midday, before everybody arrives! And you, Murphy? What time do you have lunch at university?', l: '"What time do you…?" and a full answer: "I have lunch at…".', h: 'Say: "Midday means twelve o\'clock."', x: 'Compare: "The artists have lunch at half past twelve, but I have lunch at…"' }
    ],
    ext: 'Swap roles. Murphy is the chef and tells the teacher tomorrow\'s menu and times. The teacher asks: What time is…? What is for dinner?', can: 'I can ask for times, say them in words and check information.' },

  { id: 'c3', wk: 1, u: 'u1l3', lvl: 1, tag: 'circus', min: 7, img: 'catch',
    title: 'Meet the new acrobat',
    scene: "You write a short article for the Diversicus newsletter. You interview Lily, a young acrobat. Use a different question word in each question: Who, What, Where, When, Which, Why, Whose.",
    goal: 'Ask six different questions with question words and listen for the answers.',
    mrole: 'You are Murphy, a reporter for the newsletter.', trole: "You are Lily, an acrobat. Answer from your fact file. Give short answers so Murphy has to ask more.",
    lang: ['What do you do?', 'Who catches you?', 'When do you practise?', 'What time do you get up?', 'Where do you practise?', 'Which part do you like best?', 'Why do you…?', 'Whose … is this?'],
    words: ['acrobat', 'trapeze', 'catch', 'practise', 'dangerous'],
    mf: { t: 'Question words: try to use six', rows: ['Who…?', 'What…?', 'Where…?', 'When / What time…?', 'Which…?', 'Why…?', 'Whose…?'] },
    tf: { t: "Lily's fact file", rows: [['Name', 'Lily'], ['Age', '23'], ['Job', 'acrobat: she flies on the trapeze'], ['Brother', 'Marc, who catches her in the air'], ['Gets up at', '6:30 am'], ['Practice', '9:00 am in the big top'], ['Favourite part of the show', 'the catch'], ['Favourite lunch', 'chicken and rice at 12:30'], ['This week', 'the circus is in Russia']] },
    steps: [
      { c: 'Greet Lily. Ask for her name and her job.', f: ['Hello! Are you…?', 'What do you do?'], m: 'Hello! Are you Lily? What do you do?',
        s: "Hi! Yes, I'm Lily. I'm an acrobat. I fly on the trapeze.", l: 'The question "What do you do?" (not "What do you work?").', h: 'Model "What do you do?" and let Murphy repeat it.', x: 'Murphy asks: How old are you? (23)' },
      { c: 'Ask WHO catches her in the show. Then ask about the other person.', f: ['Who catches you?', 'Who is Marc?'], m: 'Who catches you in the show? Who is Marc?',
        s: 'My brother, Marc. He is very strong.', l: 'Who + verb: "Who catches you?" (no "do").', h: 'Say: "Who = a person. Ask about a person."', x: 'Point to an object and ask: "Whose is this?" Lily: "It\'s mine / hers / his."' },
      { c: 'Ask WHAT TIME she gets up and WHEN she practises.', f: ['What time do you get up?', 'When do you practise?'], m: 'What time do you get up? And when do you practise?',
        s: 'I get up at half past six, and I practise at nine o\'clock.', l: 'What time (a clock time) and When (a day or a time of day).', h: 'Write on paper: What time = 6:30. When = Monday.', x: 'Ask: How many hours a day do you practise?' },
      { c: 'Ask WHERE she practises and WHICH part of the show she likes best.', f: ['Where do you practise?', 'Which part do you like best?'], m: 'Where do you practise? Which part of the show do you like best?',
        s: 'In the big top. My favourite part is the catch, when Marc catches me in the air.', l: 'Where + do you…? Which + noun.', h: 'Give two choices: "The catch or the jump?"', x: 'Ask: Why is it your favourite?' },
      { c: 'Ask WHY the artists check the equipment twice.', f: ['Why do you…?', 'Because…'], m: 'Why do you check the equipment twice?',
        s: 'Because the job is dangerous. And we never work alone.', l: '"Why…?" and "Because…".', h: 'Say: "Why = the reason. Answer with because."', x: 'Lily asks Murphy a Why question: "Why do you study graphic design?"' },
      { c: 'Finish the interview: thank Lily and say one thing you learned.', f: ['Thank you, Lily.', 'I learned that…'], m: 'Thank you, Lily. I learned that you practise at nine and that Marc is your brother.',
        s: "You're welcome! Good questions, Murphy.", l: 'Which question words did Murphy use? Count them together.', h: 'Show the card with the seven question words.', x: 'Swap roles and ask Murphy the same questions about his own day.' }
    ],
    ext: 'Murphy writes a three-line newsletter introduction about Lily, using what he learned.', can: 'I can ask questions with who, what, where, when, which and why.' },

  { id: 'c4', wk: 1, u: 'u1l4', lvl: 2, tag: 'mix', min: 8, img: 'planner',
    title: 'Two working days',
    scene: 'You are writing a report: which is the harder job, a graphic designer or a circus acrobat? Each of you has the timetable of one day. Find out about the other day and compare.',
    goal: 'Describe a day with times, ask questions about another day and compare with reasons.',
    mrole: 'You are Murphy. Your card is a design student\'s day.', trole: "You are an acrobat at Diversicus. Your card is an acrobat's day.",
    lang: ['I get up at…', 'From … until…', 'In the morning / afternoon…', 'What time does … start?', 'We both…', '… earlier / later than me.', 'Which … is harder?', 'I think … because…'],
    words: ['timetable', 'dangerous', 'equipment', 'before', 'after', 'earlier'],
    mf: { t: "A graphic design student's day", rows: [['Get up', '7:30 am'], ['Class', '10:00 am to 1:00 pm'], ['Lunch', '1:00 pm'], ['Studio work', '2:00 pm to 6:00 pm'], ['Dinner', '7:30 pm'], ['Bed', 'midnight']] },
    tf: { t: "An acrobat's day at Diversicus", rows: [['Get up', '6:30 am'], ['Breakfast', '7:00 am (early, nobody trains on a full stomach)'], ['Practice', '9:00 am: climb, run and jump'], ['Lunch', '12:30 pm'], ['Afternoon', 'practise in the air; the strong acrobats catch the others'], ['Dinner', '6:30 pm, before the show'], ['Bed', 'before midnight']] },
    steps: [
      { c: "Describe the design student's day. Give at least four times.", f: ['I get up at…', 'I have class from… until…', 'In the afternoon I…', 'I go to bed at…'], m: 'I get up at half past seven. I have class from ten until one. In the afternoon I work in the studio from two until six. I go to bed at midnight.',
        s: 'Listen and write the times. Then ask one question: "What time do you have dinner?"', l: 'Prepositions of time: at, from… until, in the afternoon.', h: 'Point to each line of the card in order and say: "Then?"', x: 'Ask Murphy to add "After that…" and "Before dinner…"' },
      { c: "Ask about the acrobat's day. Ask at least four questions.", f: ['What time does an acrobat get up?', 'When does the practice start?', 'What do they do in the afternoon?', 'When is dinner?'], m: 'What time does an acrobat get up? When does the practice start?',
        s: 'Answer from your card, one question at a time. "The acrobats get up at half past six."', l: 'Does + subject + verb (What time does she…?). Answers with "at".', h: 'Draw a clock and say: "Half past six."', x: 'Ask: Why do they have breakfast so early?' },
      { c: 'Compare the two days. Say one thing that is the same and one thing that is different.', f: ['We both…', 'The acrobats … earlier than me.', 'I … but they…'], m: 'We both have lunch around half past twelve. The acrobats get up earlier than me, but I go to bed later.',
        s: 'Good. I compare too: "The acrobats start at nine, but you start at ten."', l: 'both, earlier, later and the linker but.', h: 'Give the start of the sentence: "We both…"', x: 'Use but and because in one sentence.' },
      { c: 'Ask the teacher: which job is harder, and why?', f: ['Which job is…?', 'Why do you think so?', 'I think … because…'], m: 'Which job is more dangerous, do you think? Why?',
        s: "I think the acrobat's job is more dangerous because the artists work high in the air. But the designer's day is longer. Which job is harder for you?", l: '"Which" for a choice and an opinion with "because".', h: 'Offer two answers: "A or B?"', x: 'Ask for a third reason: "Another reason is…"' },
      { c: 'Answer: which job would you choose, and why?', f: ['I would choose… because…', 'For me, … is better because…'], m: 'I would choose design because I love drawing, but I would like to visit the circus.',
        s: 'Interesting! Is there anything dangerous about design?', l: 'A reason with because and at least one detail.', h: 'Say: "My answer is… because…"', x: 'Ask: Which day would you like to try for one week?' }
    ],
    ext: 'Mission stage 1: swap Mission planners. Ask each other: What time do you … on Tuesdays? Complete each other\'s schedule.', can: 'I can describe a day, ask about times and compare two jobs.' },

  { id: 'c5', wk: 1, u: 'u1l5', lvl: 2, tag: 'circus', min: 6, img: 'rehearsal',
    title: 'Calling the circus school',
    scene: 'You would like to join a beginners\' acrobatics class. You phone the circus school. Take notes: you need the days, the time, the price and the phone number.',
    goal: 'Make a phone call, ask about times and prices and say numbers clearly.',
    mrole: 'You are Murphy, phoning the circus school.', trole: 'You are the receptionist at the circus school. Answer only what Murphy asks. Say numbers clearly.',
    lang: ["I'd like to join…", 'When are the classes?', 'What time do they start and finish?', 'How much is it?', 'Could I start on…?', 'Can you repeat that, please?', 'Is that thirteen or thirty?'],
    words: ['beginners', 'class', 'free', 'price', 'trainers', 'address'],
    mf: { t: 'Your questions (tick them off)', rows: ['When are the classes?', 'What time do they start and finish?', 'How much is it?', 'What do I bring?', "What's your phone number and address?", 'Could I start this week?'] },
    tf: { t: 'Circus school: information card', rows: [["Beginners' classes", 'Mondays and Wednesdays'], ['Time', '6:45 pm to 8:00 pm'], ['Price', 'the first class is free, then $12 a class'], ['Bring', 'trainers and a bottle of water'], ['Phone', '555-0142'], ['Address', '14 Harbour Street'], ['Next Monday', 'full! Offer Wednesday instead']] },
    steps: [
      { c: 'Say hello and say why you are calling.', f: ['Hello.', "I'd like to join…", 'When are the classes?'], m: "Hello. I'd like to join the beginners' acrobatics class. When are the classes?",
        s: "Good afternoon, Diversicus Circus School. How can I help you? (Then answer: \"Beginners' classes are on Mondays and Wednesdays.\")", l: "A polite request: I'd like to… A question with when.", h: 'Say: "How can I help you?" and wait for the purpose.', x: 'Ask Murphy to say who he is and spell his name.' },
      { c: 'Ask what time the class starts and finishes.', f: ['What time does it start?', 'And when does it finish?'], m: 'What time does it start, and what time does it finish?',
        s: 'It starts at quarter to seven in the evening and it finishes at eight o\'clock.', l: 'The times said in words: quarter to seven, eight o\'clock.', h: 'Say "six forty-five" first, then "quarter to seven". Ask Murphy to say it the second way.', x: 'Ask: How long is the class? (An hour and a quarter.)' },
      { c: 'Ask about the price and what to bring.', f: ['How much is it?', 'What do I bring?'], m: 'How much is a class? And what do I have to bring?',
        s: 'The first class is free. After that it is twelve dollars a class. Please bring trainers and a bottle of water.', l: 'Numbers: twelve (not two). A note: Murphy writes 12.', h: 'Write 12 and 20 on paper and ask: "Which one is twelve?"', x: 'Ask: Is there a student price?' },
      { c: 'Ask for the phone number and the address. Repeat the numbers to check.', f: ["What's your phone number?", 'Can you repeat that, please?', 'So that is…, right?'], m: "What's your phone number? ... So that is five, five, five, oh, one, four, two. Is that right?",
        s: 'The number is five-five-five, oh-one-four-two. And we are at fourteen Harbour Street. (Say it quickly the first time. Murphy should ask you to repeat.)', l: 'Digits one by one, "oh" for zero, and the polite request to repeat.', h: 'Slow down and say each digit with a pause.', x: 'Ask Murphy to spell Harbour.' },
      { c: 'Ask if you can start this Monday. Then agree a new day if the answer is no.', f: ['Could I start on…?', 'Wednesday is fine.', 'See you on…'], m: 'Could I start on Monday? ... Wednesday is fine. Quarter to seven. Thank you very much!',
        s: "I'm sorry, next Monday is full. Could you come on Wednesday instead?", l: 'A flexible answer: "Wednesday is fine" and a thank-you.', h: 'Give two options: "Monday is full. Wednesday or Friday?"', x: 'Murphy confirms all details in one sentence: day, time, price.' }
    ],
    ext: 'Swap roles. Murphy is the receptionist, using the information card. The teacher phones and asks four questions.', can: 'I can make a phone call, ask for details and check numbers.' }
);

