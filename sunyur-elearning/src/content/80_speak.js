/* SPEAK STUDIO content: shadowing lines, role-plays, 60-second talks, picture talk, sound lab,
   cue cards (see 85_cues*.js, 86_quick.js) and one solo speaking task for every lesson. English only (it is spoken practice). */

SY.speak = {};

/* Rescue phrases: always one tap away, so a quiet student never gets stuck. */
SY.speak.rescue = [
  'Sorry, could you say that again?',
  'Could you speak more slowly, please?',
  'How do you say this in English?',
  'I need a moment to think.',
  'I do not understand. Can you show me?',
  'Can I try again?',
  'Can I pass this one, please?',
  'What does this word mean?'
];

/* 1. SHADOW IT: listen, copy the rhythm, record, compare. wk = week. tip = one thing to notice. */
SY.speak.shadow = [
  { wk: 1, t: "Hi, I'm Murphy. I study graphic design.", tip: 'Join I\'m and Murphy. Stress GRAPH-ic de-SIGN.' },
  { wk: 1, t: 'What time does the studio open?', tip: 'Your voice goes down at the end of a What question.' },
  { wk: 1, t: "The studio opens at nine o'clock.", tip: 'Stress NINE. The word at is short and weak.' },
  { wk: 1, t: 'I usually start work at ten and finish at half past five.', tip: 'Say the times clearly: TEN and HALF past FIVE.' },
  { wk: 1, t: 'Could you send me the file, please?', tip: 'Could you sounds like "couldja". Your voice goes up at the end.' },
  { wk: 1, t: 'Where is the meeting, and who is coming?', tip: 'Two questions, two short pauses. Stress MEET-ing and COM-ing.' },
  { wk: 1, t: 'I have a deadline on Friday, so I work on Thursday night.', tip: 'Pause after Friday. Stress FRI-day and THURS-day.' },

  { wk: 2, t: 'When I was five, I could draw, but I could not ride a bike.', tip: 'Could not becomes couldn\'t. Stress DRAW and RIDE.' },
  { wk: 2, t: 'Can you use this colour in the logo?', tip: 'In the sounds like "inna". Stress COL-our and LO-go.' },
  { wk: 2, t: 'We were at the studio yesterday, but the printer was broken.', tip: 'Was is weak: "wuz". Stress STU-dio and BRO-ken.' },
  { wk: 2, t: 'She can jump high and she can run fast.', tip: 'Can is weak in a positive sentence: "kn". Stress JUMP and RUN.' },
  { wk: 2, t: 'He could not hear me because the music was too loud.', tip: 'Stress HEAR and LOUD. Join because and the.' },
  { wk: 2, t: 'Practise a little every day, and you will get better.', tip: 'Stress PRAC-tise and BET-ter. Keep the rhythm steady.' },
  { wk: 2, t: 'Could you show me how to make this shape?', tip: 'Could you = "couldja". Stress SHOW and SHAPE.' },

  { wk: 3, t: 'Yesterday I woke up late, so I missed the bus.', tip: 'Said as one rhythm: YES-ter-day I WOKE up LATE.' },
  { wk: 3, t: 'I worked on the poster all night, and then I deleted it.', tip: 'Worked ends in a "t" sound. Deleted has three parts: de-LE-ted.' },
  { wk: 3, t: 'She walked into the room, looked at the screen and laughed.', tip: 'Walked and looked end with "t". Laughed ends with "t" too.' },
  { wk: 3, t: 'We played the video twice, but nobody liked the music.', tip: 'Played ends with a "d" sound. Liked ends with a "t" sound.' },
  { wk: 3, t: 'I did not finish the logo because I lost my pen.', tip: 'Did not becomes didn\'t. Stress FIN-ish and LOST.' },
  { wk: 3, t: 'Then my teacher gave me some great advice.', tip: 'Stress GREAT and ad-VICE. The word then is quick.' },
  { wk: 3, t: 'It was a bad idea, but I learned a lot from it.', tip: 'Stress BAD and LEARNED. Join but and I.' },

  { wk: 4, t: 'In my opinion, good design should be simple and clear.', tip: 'Stress SIM-ple and CLEAR. Pause after opinion.' },
  { wk: 4, t: 'The main message of my poster is easy to see.', tip: 'Stress MAIN MES-sage and EA-sy.' },
  { wk: 4, t: 'I like the colours, but you could make the title bigger.', tip: 'A kind pause after the colours. Stress COL-ours and BIG-ger.' },
  { wk: 4, t: 'The first draft was not perfect, so I tried again.', tip: 'Tried again flows: "tride-agen". Stress PER-fect.' },
  { wk: 4, t: 'You should come on Friday because it will be fun.', tip: 'Stress FRI-day and FUN. Keep you should quick.' },
  { wk: 4, t: 'Practice makes perfect, so I never give up.', tip: 'Stress PRAC-tice, PER-fect and NEV-er. Slow down at the end.' },
  { wk: 4, t: 'In four weeks I learned to speak with more confidence.', tip: 'Stress FOUR, LEARNED and CON-fi-dence.' }
];

/* 2. ROLE-PLAY: the app plays one person (a), you play the other (y). m = a model reply to hear afterwards. */
SY.speak.roles = [
  { id: 'r1', wk: 1, title: 'Coffee at the studio café', scene: 'It is nine in the morning. You are at the café next to your design studio. The barista says hello.', img: 'breakfast', turns: [
    { a: "Good morning! What would you like?" , f: ['I would like…', 'Can I have…?'], m: 'Good morning. Can I have a coffee, please?' },
    { a: 'Of course. Small, medium or large?', f: ['A … one, please.', 'Medium, please.'], m: 'A medium one, please.' },
    { a: 'Would you like milk or sugar?', f: ['Just milk, please.', 'No, thank you.'], m: 'Just milk, please. No sugar.' },
    { a: 'Anything to eat? We have croissants today.', f: ['Yes, please.', 'No, thank you.'], m: 'Yes, please. One croissant.' },
    { a: 'That is four pounds fifty. For here or to take away?', f: ['To take away, please.', 'For here, please.'], m: 'To take away, please. Here you are.' },
    { a: 'Thank you. Have a lovely day!', f: ['Thank you. You too!'], m: 'Thank you. You too!' }
  ] },
  { id: 'r2', wk: 1, title: 'Meet a new client', scene: 'A client visits your studio for the first time. You introduce yourself and ask about the project.', img: 'students', turns: [
    { a: 'Hello! You must be the designer. I am Sam, from the music festival.', f: ['Nice to meet you.', 'Pleased to meet you, Sam.'], m: "Hello, Sam. Nice to meet you. I'm Murphy." },
    { a: 'Nice to meet you too. What do you do at the studio?', f: ['I am a…', 'I study… and I design…'], m: 'I am a graphic design student. I make posters and logos.' },
    { a: 'Great. We need a poster for our festival. When can you start?', f: ['I can start on…', 'I can start at… o\'clock.'], m: 'I can start on Monday morning.' },
    { a: 'Perfect. And what time can we meet to see the first idea?', f: ['How about…?', 'We can meet at…'], m: 'How about Wednesday at three o\'clock?' },
    { a: 'Wednesday at three. That works for me. Thank you!', f: ['See you on Wednesday.', 'Great. See you then!'], m: 'Great. See you on Wednesday!' }
  ] },
  { id: 'r3', wk: 2, title: 'Asking for feedback', scene: 'You show your first poster to a friend who is also a designer. Ask what she thinks and listen carefully.', img: 'laugh', turns: [
    { a: 'Hi! Is that your new poster? Can I see it?', f: ['Yes, here you are.', 'Yes. What do you think?'], m: 'Yes, it is. What do you think?' },
    { a: 'I really like the colours. They are bright and happy.', f: ['Thank you. I chose…', 'Thanks. I used…'], m: 'Thank you. I chose orange and teal.' },
    { a: 'But I can\'t read the small text. Could you make it bigger?', f: ['Good idea. I can…', 'Yes, I could make it…'], m: 'Good idea. I can make it bigger and darker.' },
    { a: 'Yes, that will help. Could you also move the logo to the top?', f: ['Yes, of course.', 'I think the logo looks good here, but I can try.'], m: 'Yes, of course. I can try it at the top.' },
    { a: 'Great. I think it will look amazing. Well done!', f: ['Thanks for your help.', 'Thank you. That was really useful.'], m: 'Thank you. That was really useful.' }
  ] },
  { id: 'r4', wk: 3, title: 'I lost my file', scene: 'It is the deadline day and your file is missing. Your teacher asks what happened. Explain in the past.', img: 'planner', turns: [
    { a: 'Good morning. Where is your poster? The deadline is today.', f: ['I am sorry. I…', 'I lost…'], m: "I'm sorry. I lost the file yesterday." },
    { a: 'Oh no. What happened exactly?', f: ['I saved…', 'I worked on it and then…'], m: 'I worked on it all night, and then my laptop turned off.' },
    { a: 'Did you save the file?', f: ['Yes, I did, but…', 'No, I didn\'t.'], m: 'No, I did not. I forgot to save it.' },
    { a: 'I see. Do you remember the design? Can you make it again?', f: ['Yes, I can. It will take…', 'I remember the colours.'], m: 'Yes, I remember the colours and the title. I can make it again.' },
    { a: 'How long do you need?', f: ['I need… hours.', 'Can I have until…?'], m: 'Can I have until four o\'clock, please?' },
    { a: 'Okay, four o\'clock. Please save your work this time!', f: ['I will. Thank you.'], m: 'I will. Thank you for helping me.' }
  ] },
  { id: 'r5', wk: 3, title: 'Tell me about your weekend', scene: 'On Monday morning your classmate asks about your weekend. Use the past simple.', img: 'dance', turns: [
    { a: 'Hey! Did you have a good weekend?', f: ['Yes, I did.', 'It was…'], m: 'Yes, I did. It was really good.' },
    { a: 'Nice! What did you do on Saturday?', f: ['I went to…', 'I visited… and I…'], m: 'I went to a gallery, and then I met a friend.' },
    { a: 'Cool. What did you see at the gallery?', f: ['I saw…', 'There was… and there were…'], m: 'I saw some beautiful posters from the 1960s.' },
    { a: 'Sounds great. And what about Sunday?', f: ['I stayed at home and…', 'I didn\'t… I just…'], m: 'I stayed at home. I drew a little and watched a film.' },
    { a: 'Lovely. Was the film good?', f: ['It was… because…', 'I loved it because…'], m: 'Yes, it was fantastic because the colours were amazing.' }
  ] },
  { id: 'r6', wk: 4, title: 'The internship interview', scene: 'You are at an interview for a design internship. Speak clearly and give a reason for every answer.', img: 'students2', turns: [
    { a: 'Welcome. Please tell me a little about yourself.', f: ['My name is… I study…', 'I am interested in…'], m: "My name is Murphy. I study graphic design, and I'm interested in posters and brand identity." },
    { a: 'Why do you want to work with us?', f: ['Because…', 'I want to learn…'], m: 'Because I want to learn from real designers, and I like your colourful style.' },
    { a: 'What are you good at?', f: ['I am good at…', 'I can… very well.'], m: 'I am good at choosing colours, and I can work fast when there is a deadline.' },
    { a: 'Tell me about a time when something went wrong.', f: ['Once I…', 'Last year I… but I…'], m: 'Once I lost a file, but I stayed calm and made it again in three hours.' },
    { a: 'That is a good answer. Do you have any questions for us?', f: ['What time…?', 'Could you tell me…?'], m: 'Yes. Could you tell me what time the day starts?' },
    { a: 'We start at nine. Thank you for coming. We will call you on Friday.', f: ['Thank you very much.'], m: 'Thank you very much. Have a nice day.' }
  ] }
];

/* 3. 60-SECOND TALKS: a topic, sentence frames, key words and a model talk (about 45 words). */
SY.speak.talks = [
  { id: 't1', wk: 1, title: 'Introduce yourself', p: 'Tell a new classmate who you are.', f: ['My name is…', 'I study…', 'I am interested in…', 'At the weekend I…'], w: ['study', 'interested', 'usually', 'weekend'], m: 'My name is Murphy. I study graphic design at university. I am interested in posters, colour and music. I usually draw in the evening. At the weekend I visit galleries with my friends, and sometimes I play video games.' },
  { id: 't2', wk: 1, title: 'A day in your life', p: 'Describe a normal day, from morning to night.', f: ['I wake up at…', 'Then I…', 'At… o\'clock I…', 'In the evening I…'], w: ['wake up', 'have breakfast', 'go to', 'finish'], m: 'I wake up at seven. Then I have breakfast and take the bus to university. At ten o\'clock I start my first class. I have lunch at half past twelve. In the evening I finish my homework, and I go to bed at eleven.' },
  { id: 't3', wk: 1, title: 'Your perfect studio', p: 'Describe the place where you would love to work.', f: ['My ideal studio has…', 'There is… and there are…', 'It is next to…', 'I would work there from… to…'], w: ['window', 'desk', 'quiet', 'next to'], m: 'My ideal studio has big windows and a long wooden desk. There is a sofa and there are many plants. It is next to a small café, so I can have coffee. I would work there from ten to six.' },
  { id: 't4', wk: 1, title: 'Your favourite design tool', p: 'Talk about an app, pen or tool you use a lot.', f: ['I use… because…', 'It helps me to…', 'The best thing is…', 'I use it… times a week.'], w: ['because', 'helps', 'easy', 'every day'], m: 'I use a drawing tablet because it is fast and easy. It helps me to draw clean lines. The best thing is that I can undo my mistakes. I use it every day, and I take it everywhere.' },

  { id: 't5', wk: 2, title: 'When you were a child', p: 'What could you do, and what could you not do?', f: ['When I was… I could…', 'I could not…', 'My… helped me.', 'Now I can…'], w: ['could', 'could not', 'when I was', 'now'], m: 'When I was six, I could draw animals, but I could not write well. I could swim, but I could not ride a bike. My brother helped me to learn. Now I can do all of these things, and I can design a poster too.' },
  { id: 't6', wk: 2, title: 'A poster you like', p: 'Describe a poster, a logo or a cover that you really like.', f: ['In the picture there is…', 'The colours are…', 'It makes me feel…', 'I like it because…'], w: ['bright', 'simple', 'feel', 'because'], m: 'My favourite poster is for a jazz concert. In the picture there is a blue trumpet on an orange background. The colours are bright and warm. It makes me feel happy, and I like it because the idea is very simple.' },
  { id: 't7', wk: 2, title: 'How to do it: a mini tutorial', p: 'Explain how to do something step by step, for example make a poster.', f: ['First,…', 'Then,…', 'After that,…', 'Finally,…'], w: ['first', 'then', 'after that', 'finally'], m: 'It is easy to make a poster. First, choose a big idea. Then, pick two or three colours. After that, add a title and one picture. Finally, check the text and save the file. Do not forget to save!' },
  { id: 't8', wk: 2, title: 'A skill to improve', p: 'What are you good at, and what do you want to get better at?', f: ['I am good at…', 'I am not very good at…', 'I practise…', 'I want to get better at…'], w: ['good at', 'practise', 'better', 'every week'], m: 'I am good at choosing colours. I am not very good at speaking English in front of people. I practise a little every day, and I want to get better at talking about my ideas.' },

  { id: 't9', wk: 3, title: 'Yesterday', p: 'Tell the story of your yesterday.', f: ['Yesterday I…', 'In the morning…', 'Then I…', 'I did not… because…'], w: ['yesterday', 'went', 'did not', 'because'], m: 'Yesterday I woke up late, so I missed the first class. I went to the library and I worked on my poster. Then I met a friend for lunch. I did not draw in the evening because I was tired.' },
  { id: 't10', wk: 3, title: 'A mistake that taught you something', p: 'Describe a mistake and what you learned.', f: ['Once I…', 'It was a bad idea because…', 'Then I…', 'Now I always…'], w: ['mistake', 'learned', 'because', 'now'], m: 'Once I printed a poster with the wrong colours. It was an expensive mistake. I felt terrible, but I learned something important. Then I asked my teacher for help. Now I always check the colours on paper before I print.' },
  { id: 't11', wk: 3, title: 'A creative person you admire', p: 'Talk about an artist, designer or musician you admire.', f: ['…is a… from…', 'He or she made…', 'I admire…because…', 'One thing I learned from…'], w: ['made', 'famous', 'admire', 'idea'], m: 'I admire Paula Scher. She is a famous American designer. She made many logos and posters with big, bold letters. I admire her because she has strong ideas and she is not afraid of colour.' },
  { id: 't12', wk: 3, title: 'A trip or a holiday', p: 'Tell us about a place you visited.', f: ['I went to… with…', 'We stayed…', 'We ate… and saw…', 'The best thing was…'], w: ['went', 'stayed', 'saw', 'the best thing'], m: 'Last summer I went to Istanbul with my cousin. We stayed in a small hotel near the sea. We ate fresh bread and we saw old buildings with beautiful patterns. The best thing was the colourful market.' },

  { id: 't13', wk: 4, title: 'Why design matters', p: 'Give your opinion with two reasons.', f: ['In my opinion…', 'One reason is…', 'For example…', 'That is why…'], w: ['opinion', 'reason', 'for example', 'important'], m: 'In my opinion, design is very important. One reason is that clear design helps people understand. For example, a good road sign can save a life. Another reason is that beautiful things make us happy. That is why I study design.' },
  { id: 't14', wk: 4, title: 'Give kind feedback', p: 'Imagine your classmate shows you a logo. Give feedback.', f: ['I like… because…', 'It is very…', 'You could…', 'What about…?'], w: ['like', 'could', 'what about', 'maybe'], m: 'I like your logo because it is simple and clear. The colours are very strong. You could make the letters a little bigger. What about using a darker blue for the background? Overall, it is a good start.' },
  { id: 't15', wk: 4, title: 'Pitch a poster', p: 'Pitch a poster for a school event to your class.', f: ['My poster is for…', 'The main message is…', 'I used… because…', 'You should come because…'], w: ['event', 'message', 'should', 'join'], m: 'My poster is for the university music night. The main message is: come and have fun. I used bright orange because it is warm and happy. You should come on Friday at seven o\'clock. It will be a great night.' },
  { id: 't16', wk: 4, title: 'Your four-week story', p: 'Look back at the course. What changed?', f: ['In week one I…', 'In week two I learned…', 'The hardest thing was…', 'Next I want to…'], w: ['learned', 'hardest', 'proud', 'next'], m: 'In week one I was shy. In week two I learned to ask questions. The hardest thing was speaking in front of people. I am proud because I can speak for one minute now. Next I want to talk to a real client.' }
];

/* 4. PICTURE TALK: describe a photo in three steps. m = a model description. */
SY.speak.pics = [
  { id: 'p1', img: 'dressup', pos: '50% 25%', w: ['costume', 'feathers', 'smiling', 'colourful'], m: 'I can see a woman in a big, colourful costume. She is wearing green and pink feathers and flowers on her head. She is smiling. I think she is at a festival, and she looks very happy.' },
  { id: 'p2', img: 'dance', w: ['dancers', 'moving', 'orange', 'fast'], m: 'There are many dancers in the picture. They are moving fast, so the photo is a little blurry. The background is bright orange. It looks full of energy, and it makes me feel excited.' },
  { id: 'p3', img: 'skatesunset', pos: '50% 35%', w: ['skateboarder', 'jumping', 'sunset', 'sky'], m: 'A skateboarder is jumping high in the air. It is sunset, so the sky is orange and pink. I think he is in a skate park near the beach. It looks dangerous, but also very cool.' },
  { id: 'p4', img: 'students', w: ['laptop', 'group', 'together', 'laughing'], m: 'There are six students in a classroom. They are looking at a laptop together. Some of them are smiling. I think they are working on a project, and they look friendly and happy.' },
  { id: 'p5', img: 'planner', w: ['coffee', 'calendar', 'goals', 'plan'], m: 'In the picture there is a cup of coffee next to a calendar. The page says goals for this month. I think someone is planning the week. It looks calm and tidy, and it makes me want to start work.' },
  { id: 'p6', img: 'breakfast', w: ['plates', 'juice', 'croissant', 'table'], m: 'This is a breakfast table. There are plates with bread, fruit and a croissant. There is orange juice and a black coffee. I think it is the morning, and it looks delicious.' },
  { id: 'p7', img: 'curtain', w: ['theatre', 'red curtain', 'lights', 'empty'], m: 'I can see an old theatre with a big red curtain. There is a golden light above it. The theatre is empty, so it looks quiet and a little mysterious. I think a show will start soon.' },
  { id: 'p8', img: 'laugh', w: ['friends', 'sunglasses', 'laughing', 'evening'], m: 'Four friends are laughing together outside. Two of them are wearing sunglasses. The light is soft, so I think it is the evening. They look relaxed, and I think they are having a great time.' },
  { id: 'p9', img: 'cook', w: ['kitchen', 'cooking', 'lemons', 'pot'], m: 'A woman is cooking in a bright, modern kitchen. She is smiling and stirring a big orange pot. There is a bowl of yellow lemons next to her. It looks warm and friendly.' },
  { id: 'p10', img: 'climb', w: ['wall', 'holds', 'climbing', 'colourful'], m: 'A man is climbing a colourful wall. The holds are red, blue and green. He is using his hands and feet carefully. I think he is concentrating, and I think it is hard work.' },
  { id: 'p11', img: 'tent', w: ['tent', 'lights', 'night', 'stripes'], m: 'This is a circus tent at night. It has red and yellow stripes, and there are many small lights. The sky is dark, so the tent looks bright and magical. I would like to go inside.' },
  { id: 'p12', img: 'swim', w: ['swimmer', 'water', 'splash', 'lane'], m: 'A swimmer is moving fast through the water. There is a big splash around his arms. He is in a lane with blue ropes. I think he is training for a race, and he looks strong.' }
];
SY.speak.picSteps = ['I can see…', 'It looks… / There is… / There are…', 'I think… because…'];

/* 5. SOUND LAB: minimal pairs for common Arabic and Mandarin speaker difficulties, and tongue twisters. */
SY.speak.sounds = [
  { id: 's1', title: 'P and B', note: 'Arabic has no /p/ sound. Put your lips together and push a small puff of air for P. For B, use your voice and no puff.', pairs: [['park', 'bark'], ['pen', 'Ben'], ['pull', 'bull'], ['pack', 'back'], ['cap', 'cab']] },
  { id: 's2', title: 'V and F', note: 'Touch your top teeth to your bottom lip. For V, your voice buzzes. For F, there is only air.', pairs: [['very', 'ferry'], ['vine', 'fine'], ['veal', 'feel'], ['leave', 'leaf'], ['save', 'safe']] },
  { id: 's3', title: 'TH, S and T', note: 'Put your tongue between your teeth for TH. Do not hide it behind your teeth. For S, the tongue stays inside.', pairs: [['think', 'sink'], ['three', 'tree'], ['thick', 'sick'], ['mouth', 'mouse'], ['bath', 'bass']] },
  { id: 's4', title: 'Short and long vowels', note: 'In ship the sound is short and relaxed. In sheep the sound is long and your lips are wide.', pairs: [['ship', 'sheep'], ['live', 'leave'], ['full', 'fool'], ['bit', 'beat'], ['sit', 'seat']] },
  { id: 's5', title: 'L and R', note: 'For L, the tip of your tongue touches the roof of your mouth. For R, the tongue does not touch anything.', pairs: [['light', 'right'], ['lock', 'rock'], ['glass', 'grass'], ['play', 'pray'], ['collect', 'correct']] },
  { id: 's6', title: 'Final sounds', note: 'Say the last sound out loud. Many learners drop it, but it changes the meaning.', pairs: [['bag', 'back'], ['cold', 'coal'], ['road', 'row'], ['mad', 'map'], ['bed', 'bet']] }
];
SY.speak.twisters = [
  { t: 'Red lorry, yellow lorry.', note: 'R and L' },
  { t: 'She sells seashells by the seashore.', note: 'S and SH' },
  { t: 'Peter Piper picked a peck of pickled peppers.', note: 'P' },
  { t: 'Very few fine fish feel fresh.', note: 'V and F' },
  { t: 'Three thin thieves thought about Thursday.', note: 'TH' },
  { t: 'Big black bugs bleed blue black blood.', note: 'B' },
  { t: 'I scream, you scream, we all scream for ice cream.', note: 'rhythm' },
  { t: 'Fresh fried fish, fish fresh fried, fried fish fresh, fish fried fresh.', note: 'F and R' }
];
/* -ed endings: three different sounds. */
SY.speak.ed = [
  { s: 't', t: ['worked', 'looked', 'walked', 'laughed', 'helped'] },
  { s: 'd', t: ['played', 'loved', 'moved', 'opened', 'listened'] },
  { s: 'id', t: ['wanted', 'needed', 'started', 'decided', 'painted'] }
];

/* 6. CONVERSATION CARDS and QUICK QUESTIONS live in 85_cues*.js (two-sided conversations) and 86_quick.js (question cards). */

/* 7. SOLO SPEAKING TASK for every lesson. p = what to say. f = frames. m = model answer.
   Lessons that already have a partner task keep it, and this one is added so Murphy can do it alone. */
SY.speak.lesson = {
  u1l1: { p: 'Introduce yourself in four sentences. Say your name, your subject, one hobby and how often you do it.', f: ['My name is…', 'I study…', 'My hobby is…', 'I do it… times a week.'], m: "Hello, my name is Murphy. I study graphic design. My hobby is drawing. I draw four times a week." },
  u1l2: { p: 'Say what time you do four things on a normal day.', f: ['I wake up at…', 'I have breakfast at…', 'I start work at…', 'I go to bed at…'], m: "I wake up at seven o'clock. I have breakfast at half past seven. I start work at nine. I go to bed at eleven." },
  u1l3: { p: 'Ask three questions about a Saturday: one with what, one with where and one with who.', f: ['What do you…?', 'Where do you…?', 'Who do you…?'], m: 'What do you do on Saturday? Where do you go? Who do you go with?' },
  u1l4: { p: 'Describe your Monday in five sentences with times.', f: ['At… I…', 'Then I…', 'After that…', 'In the evening…'], m: "On Monday I get up at seven. At nine I go to class. After that I eat lunch with my friends. In the afternoon I work in the studio. In the evening I cook dinner." },
  u1l5: { p: 'Say your weekly schedule for one day, then say three numbers: your age, your phone ending and your house number.', f: ['On… I…', 'I am… years old.', 'My number ends with…'], m: 'On Tuesday I have class at ten and the gym at five. I am twenty years old. My phone number ends with forty-seven.' },

  u2l1: { p: 'Name three action words and say what you are doing now, as if you are on a video call.', f: ['I am…ing.', 'Now I am…', 'I can… and I can…'], m: 'I am drawing a logo. I can draw, I can paint and I can use the computer. Now I am talking to you.' },
  u2l2: { p: 'Give four rules for a design studio. Use must, mustn\'t and should.', f: ['You must…', 'You mustn\'t…', 'You should…'], m: 'You must save your work. You mustn\'t eat near the computers. You should ask for help. You should be on time.' },
  u2l3: { p: 'Say three things you could do and one thing you couldn\'t do when you were four.', f: ['When I was four I could…', 'I couldn\'t…'], m: "When I was four I could run and I could draw circles. I could sing a song. I couldn't read." },
  u2l4: { p: 'Ask a partner or an imaginary friend three questions with Could you…? and answer them yourself.', f: ['Could you… when you were…?', 'Yes, I could.', 'No, I couldn\'t.'], m: "Could you ride a bike when you were six? Yes, I could. Could you swim? No, I couldn't. Could you draw? Yes, I could." },
  u2l5: { p: 'Describe a practice plan: what you practise, when, and how long.', f: ['I practise…', 'on… at…', 'for… minutes.'], m: 'I practise drawing on Monday, Wednesday and Friday at five o\'clock. I practise for forty minutes. I practise English every evening.' },

  u3l1: { p: 'Talk about your sense of balance: where you feel steady and where you feel unsteady.', f: ['I feel steady when…', 'I lose my balance when…', 'It is difficult to…'], m: 'I feel steady when I stand on both feet. I lose my balance when I stand on one leg with my eyes closed. It is difficult to stay still.' },
  u3l2: { p: 'Explain a balance test you can do: what you do, how long, and what happens.', f: ['First I…', 'I count to…', 'It was easy/hard because…'], m: 'First I stand on one foot. I count to thirty. It was hard because I started to shake after twenty seconds.' },
  u3l3: { p: 'Tell the story of an amazing person in the past tense, in four sentences.', f: ['She/He was…', 'She/He started…', 'She/He won…', 'I admire…'], m: 'Olga was a gymnast from Belarus. She started at the age of seven. She won many medals. I admire her because she never gave up.' },
  u3l4: { p: 'Say what you did yesterday using five different past simple verbs.', f: ['I went…', 'I had…', 'I saw…', 'I made…', 'I didn\'t…'], m: "Yesterday I went to university. I had a long class. I saw my friends. I made a poster. I didn't cook dinner." },
  u3l5: { p: 'Describe your warm-up routine for a long design day, in order.', f: ['First,…', 'Next,…', 'Then,…', 'Last,…'], m: 'First, I drink some water. Next, I stretch my arms. Then I open my sketchbook and draw for five minutes. Last, I make a plan for the day.' },

  u4l1: { p: 'Tell us where you were born, and what your family does, in four sentences.', f: ['I was born in…', 'My mother/father is…', 'We lived…', 'Now I…'], m: 'I was born in a small town. My mother is a teacher, and my father is a driver. We lived near a big park. Now I study in the city.' },
  u4l2: { p: 'Talk about something you did again and again until you got it right.', f: ['I tried… times.', 'The first time…', 'In the end…'], m: 'I tried to draw a perfect circle ten times. The first time it was terrible. In the end it looked quite good.' },
  u4l3: { p: 'Say what perseverance means to you, and give an example from your life.', f: ['Perseverance means…', 'For example,…', 'I never give up when…'], m: 'Perseverance means that you keep trying. For example, I made my first logo three times. I never give up when I really want to learn something.' },
  u4l4: { p: 'Present your week in one minute: three days, with times and activities.', f: ['On Monday…', 'On Wednesday…', 'On Friday…', 'My favourite day is…'], m: 'On Monday I have class at ten and the studio at three. On Wednesday I practise English at five. On Friday I meet my friends. My favourite day is Friday because I relax.' },
  u4l5: { p: 'Say what you can do now that you could not do four weeks ago.', f: ['Four weeks ago I couldn\'t…', 'Now I can…', 'I am proud of…'], m: "Four weeks ago I couldn't speak for one minute. Now I can talk about my week. I am proud of my progress." }
};

