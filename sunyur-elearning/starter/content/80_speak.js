/* STARTER: a small sample of every speaking task. A real week has six lines to shadow, one or two role-plays, two to four talks and one or two pictures. */

/* SPEAK STUDIO. wk = week. The help phrases, sound pairs, tongue twisters and -ed endings are in 78_speak_general.js: they fit every student. */

/* Shadow It: listen, copy the rhythm, record, compare. At most 16 words; tip = one thing to notice */
SY.speak.shadow = [
  { wk: 1, t: 'Hi, I\'m Layla. I\'m the reporter on this boat.', tip: 'Stress re-POR-ter and BOAT. Join I\'m and the.' },
  { wk: 1, t: 'What time do you wake up at sea?', tip: 'Your voice goes down at the end of a What question.' },
  { wk: 1, t: 'Pablo bakes bread before breakfast.', tip: 'One P with a puff of air, then three times B without it.' },
  { wk: 1, t: 'There is a lighthouse next to the harbour.', tip: 'Stress LIGHT-house and HAR-bour. The word "to" is short.' },
  { wk: 1, t: 'There are three turtles under the boat!', tip: 'Tongue between your teeth for THREE.' },
  { wk: 1, t: 'Could you say that again, please?', tip: 'Could you sounds like "couldja". Your voice goes up.' }
];

/* Role-play: the app plays one person (a), the student answers. f = how to start, m = a model answer to hear afterwards */
SY.speak.roles = [
  { id: 'r1', wk: 1, title: 'First morning on board', scene: 'It is seven o\'clock. You climb onto the Blue Lantern with your bag. The captain is waiting.', img: 'sunset', turns: [
    { a: 'Good morning! You must be our new reporter. What is your name?', f: ['Good morning. My name is…', 'I\'m…'], m: 'Good morning. My name is Layla. It is nice to meet you.' },
    { a: 'Nice to meet you too. Did you sleep well?', f: ['Yes, thank you. I…', 'Not really. I…'], m: 'Not really. I was too excited.' },
    { a: 'I understand! Breakfast is at half past seven. Do you eat bread?', f: ['Yes, I love…', 'Yes, please. Is there any…?'], m: 'Yes, I love bread. Is there any honey?' },
    { a: 'Of course. Do you have any questions about the boat?', f: ['Yes. Where is…?', 'What time do we…?'], m: 'Yes. Where is my cabin, please?' },
    { a: 'It is next to the kitchen. Welcome aboard!', f: ['Thank you.', 'I can\'t wait to…'], m: 'Thank you. I can\'t wait to start.' }
  ] }
];

/* 60-second Talks. p = the task, f = four ways to begin, w = four useful words, m = a model of 35 to 65 words */
SY.speak.talks = [
  { id: 't1', wk: 1, title: 'Who I am', p: 'Introduce yourself to the crew.', f: ['My name is…', 'I live in…', 'I really like…', 'On this trip I want to…'], w: ['reporter', 'live', 'enjoy', 'learn'], m: 'My name is Layla, and I am sixteen. I live near the sea with my parents and my brother. I really like diving, and I bake a cake every Friday. On this trip I want to take good photos and write about the people on the boat.' },
  { id: 't2', wk: 1, title: 'My perfect morning', p: 'Describe a perfect morning at the sea.', f: ['I wake up at…', 'First, I…', 'There is…', 'I feel…'], w: ['early', 'quiet', 'waves', 'breakfast'], m: 'On a perfect morning I wake up at six. First, I walk to the beach. There is nobody there, and the sea is quiet. I listen to the waves and I take one photo. Then I have breakfast with my family. I feel calm all day.' }
];

/* Picture Talk */
SY.speak.pics = [
  { id: 'p1', img: 'diver2', pos: '45% 40%', w: ['diver', 'camera', 'fins', 'bubbles'], m: 'I can see a diver under the water. There is a big camera in front of the diver\'s face, and there are bubbles above it. On the left there is an orange reef. I think the diver is taking a photo of a fish.' },
  { id: 'p2', img: 'harbour', pos: 'center 70%', w: ['harbour', 'calm', 'sky', 'boats'], m: 'I can see a harbour early in the morning. There are eight or nine boats, and the water is very calm. The sky is pink and blue. It looks quiet. I think everybody on the boats is still asleep.' }
];

/* one solo speaking task for every lesson. It is added to the lesson by itself (90_speakblocks.js) */
SY.speak.lesson = {
  u1l1: { p: 'Tell the crew about your morning. Say four things you do, in order.', f: ['I wake up at…', 'First, I…', 'Then I…', 'I never…'], m: 'I wake up at half past six. First, I drink a glass of water. Then I have breakfast with my brother. I never eat eggs in the morning.' },
  u1l2: { p: 'Look around you. Say five sentences about the room with there is and there are.', f: ['There is a…', 'There are…', 'It is next to…', 'There isn\'t a…'], m: 'There is a big window in my room. There are two chairs next to the table. There is a lamp behind the door. There are ten books on my desk. There isn\'t a television.' },
  u1l3: { p: 'Describe a person you like. Do not say the name. Who is it?', f: ['This person is…', 'Every day this person…', 'I like this person because…'], m: 'This person is tall and very funny. Every day this person walks to work with a red bag. I like this person because we always laugh together.' }
};
