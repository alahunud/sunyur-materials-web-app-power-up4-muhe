/* STARTER: two sample conversations. A real week has two to five. */

/* CUE CARDS: two people talk, nothing is recorded. Each card knows something that the other does not.
   u = the lesson, lvl 1 to 3 = one to three stars, tag = one of SY.course.tags, min = minutes, mrole/trole = who the student and the teacher are,
   mf/tf = their secret facts, steps: at least five. c = the student's cue, f = ways to begin, m = model, s = the teacher says, l = listen for, h = help, x = one more push */
SY.speak.cues = [
  { id: 'c1', wk: 1, u: 'u1l1', lvl: 1, tag: 'boat', min: 5, img: 'sunset', title: 'First day on the boat',
    scene: 'It is your first day on the Blue Lantern. Captain Bea shows you the boat and tells you the rules of the day.',
    goal: 'Introduce yourself and find out three times: breakfast, the first dive and the evening meeting.',
    mrole: 'You are Layla, the new reporter.', trole: 'You are Captain Bea. You are friendly and you speak quickly.',
    lang: ['Nice to meet you.', 'What time is …?', 'Where do we …?', 'Could you say that again, please?'], words: ['crew', 'deck', 'cabin', 'dive'],
    mf: { t: 'About you', rows: [['Your job', 'reporter'], ['You love', 'diving and baking'], ['You are afraid of', 'big waves']] },
    tf: { t: 'Today on the boat', rows: [['Breakfast', 'half past seven, on the deck'], ['First dive', 'nine o\'clock'], ['Evening meeting', 'quarter past six, in the kitchen']] },
    steps: [
      { c: 'Say good morning and introduce yourself.', f: ['Good morning. I\'m…', 'I\'m the new…'], m: 'Good morning. I\'m Layla. I\'m the new reporter.', s: 'Welcome aboard! I\'m Captain Bea. Did you find your cabin?', l: 'I\'m … / I\'m the new …', h: 'Say your own name first, slowly.', x: 'Ask what a reporter does.' },
      { c: 'Ask about breakfast: the time and the place.', f: ['What time is…?', 'Where do we have…?'], m: 'What time is breakfast, and where do we have it?', s: 'Breakfast is at half past seven, on the deck.', l: 'What time …? / Where …?', h: 'Point at your watch.', x: 'Say it quickly, so that Layla has to ask again.' },
      { c: 'Ask about the first dive.', f: ['When is the first…?', 'Who dives…?'], m: 'When is the first dive?', s: 'At nine o\'clock. Dr Park dives every morning. Do you like diving?', l: 'When …?', h: 'Show the word "dive" on the card.', x: 'Ask: Why do you like it?' },
      { c: 'Tell the captain what you are afraid of.', f: ['I\'m a little afraid of…', 'I don\'t like…'], m: 'I love diving, but I\'m a little afraid of big waves.', s: 'That is normal. Even I am careful with big waves.', l: 'I\'m afraid of …', h: 'Offer two choices: big waves or small fish?', x: 'Ask: What do you do when you are afraid?' },
      { c: 'Ask about the evening. Then repeat the three times.', f: ['And what time is…?', 'So breakfast is at…'], m: 'And what time is the evening meeting? So breakfast is at half past seven, the dive is at nine and the meeting is at quarter past six.', s: 'The meeting is at quarter past six, in the kitchen. Perfect. You will be a very good reporter!', l: 'So … is at …', h: 'Count the three times on your fingers.', x: 'Change one time and see if Layla notices.' }
    ],
    ext: 'Change roles. Now Layla is the captain and makes up three new times.', can: 'I can introduce myself and ask about times and places.' },
  { id: 'c2', wk: 1, u: 'u1l2', lvl: 3, tag: 'news', min: 7, img: 'turtle', title: 'Breaking news: three turtles',
    scene: 'The radio station on land calls the boat. A journalist wants to know everything about the turtles for the morning news.',
    goal: 'Report clearly what there is, where it is and why it matters.',
    mrole: 'You are Layla, live from the Blue Lantern.', trole: 'You are Sami, a radio journalist. You ask short, fast questions.',
    lang: ['There are … under …', 'They are swimming …', 'I think it is important because …', 'Let me say that again.'], words: ['turtle', 'engine', 'behind', 'quiet'],
    mf: { t: 'What you see', rows: [['How many', 'three turtles and a lot of fish'], ['Where', 'under the boat'], ['The boat', 'the engine is off']] },
    tf: { t: 'Your questions', rows: [['1', 'How many?'], ['2', 'Is it dangerous?'], ['3', 'Why should people care?']] },
    steps: [
      { c: 'Answer the call and say where you are.', f: ['Good morning. This is…', 'I\'m on…'], m: 'Good morning. This is Layla. I\'m on the Blue Lantern, near the harbour.', s: 'Good morning! You are live on the radio. What can you see right now?', l: 'This is … / I\'m on …', h: 'Remind Layla: name first, then the place.', x: 'Ask what the weather is like.' },
      { c: 'Report what there is and where it is.', f: ['There are…', 'They are under…'], m: 'There are three turtles under our boat, and there are a lot of yellow fish around them.', s: 'Three turtles! What are they doing?', l: 'There are … under …', h: 'Show three fingers and point down.', x: 'Ask: How big are they?' },
      { c: 'Say what they are doing.', f: ['They are swimming…', 'One of them is…'], m: 'They are swimming slowly in a line. One of them is looking at our diver.', s: 'Is it dangerous for the turtles?', l: 'They are …-ing', h: 'Act it out: swim, turn, look.', x: 'Ask: Are you moving too?' },
      { c: 'Explain why the engine is off.', f: ['The engine is off because…', 'We stopped so that…'], m: 'The engine is off because it can hurt them. We are waiting quietly.', s: 'Good decision. Why should our listeners care about three turtles?', l: 'because …', h: 'Start the sentence for Layla: The engine is off because …', x: 'Ask: How long will you wait?' },
      { c: 'Give your opinion with a reason. Then say goodbye.', f: ['I think it is important because…', 'This is Layla for…'], m: 'I think it is important because there are fewer turtles every year. This is Layla for the Blue Lantern. Goodbye.', s: 'Thank you, Layla. That was our reporter, live from the sea.', l: 'I think … because …', h: 'Offer two reasons and let Layla choose.', x: 'Ask for one thing that listeners can do.' }
    ],
    ext: 'Write the headline for this story in six words or fewer.', can: 'I can report what is happening and explain why it matters.' }
];
