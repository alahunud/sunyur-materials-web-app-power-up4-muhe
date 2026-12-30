/* ASSESSMENT PORTAL — item bank. 32 items in 15 minutes; a fresh selection on every attempt.
   Every item carries lvl (A2 / B1). No hints are offered during the test. */

SY.dialogues.t1_call = {
  title: 'A phone call to the circus school',
  cast: { C: ['Caller', 'm'], R: ['Receptionist', 'f'] },
  lines: [
    ['C', "Hello. I'd like to join the beginners' acrobatics class. When are the classes?"],
    ['R', "Good afternoon. Beginners' classes are on Tuesdays and Thursdays."],
    ['C', 'What time do they start?'],
    ['R', 'At quarter past six in the evening. They finish at half past seven.'],
    ['C', 'Do I have to bring anything?'],
    ['R', "You must bring trainers and a bottle of water. And you mustn't wear a watch or jewellery. It's dangerous."],
    ['C', 'I see. How much is it?'],
    ['R', "The first class is free. After that, it's fifteen dollars a class."],
    ['C', 'Great. Could I start this Thursday?'],
    ['R', 'Of course. See you on Thursday.']
  ]
};
SY.passages.t1_show = {
  title: 'An announcement before the show',
  paras: [
    "Good evening, ladies and gentlemen, and welcome to Diversicus. Tonight's show starts at quarter past seven. The doors of the big top open at half past six, so please find your seats early.",
    "There is a twenty-minute break at eight o'clock. You can buy drinks and snacks next to the main entrance. The show finishes at half past nine.",
    "For the safety of our artists, you mustn't use a flash when you take photos, and you must switch off your phones during the trapeze act. Children under five don't have to pay, but they must sit with an adult. Thank you, and enjoy the show."
  ]
};
SY.dialogues.t2_friends = {
  title: 'Planning the weekend',
  cast: { A: ['Sofia', 'f'], B: ['Karim', 'm'] },
  lines: [
    ['A', 'Karim, a group of us are going ice skating on Saturday. Do you want to come?'],
    ['B', "I'd love to, but I can't skate very well. I couldn't even stand on the ice last time!"],
    ['A', "Don't worry. When I was ten, I couldn't skate at all. My cousin taught me. I can teach you."],
    ['B', 'OK. What time are you meeting?'],
    ['A', "At quarter to three, in front of the sports centre. The session starts at three o'clock."],
    ['B', 'Do I have to bring skates?'],
    ['A', "No, you don't have to. You can rent them there. But you must wear gloves. It's the rule."],
    ['B', 'Gloves. OK. How long is the session?'],
    ['A', "Ninety minutes. Then we're having dinner together at half past five."],
    ['B', 'Great. See you on Saturday!']
  ]
};
SY.passages.t2_coach = {
  title: "The coach's morning briefing",
  paras: [
    "Good morning, team. Listen carefully, please. Today's training is a little different. We start with the warm-up at half past eight, not at nine. First, skip for five minutes. Then stretch your arms and legs.",
    "After that, we practise on the low wire until midday. Remember: you mustn't walk on the wire without a partner. Lunch is at half past twelve in the canteen.",
    "In the afternoon there is no practice, because the doctor is coming to check everyone at two o'clock. You have to bring your health card. Any questions?"
  ]
};

SY.test = {
  minutes: 15,
  bands: [
    { id: 'preA2', min: 0, label: 'Pre-A2', cefr: 'A1' },
    { id: 'A2', min: 30, label: 'A2', cefr: 'A2' },
    { id: 'A2plus', min: 50, label: 'A2+', cefr: 'A2+' },
    { id: 'B1', min: 65, label: 'B1', cefr: 'B1' },
    { id: 'B1plus', min: 82, label: 'B1+', cefr: 'B1+' }
  ],
  sections: [
    { key: 'vocab', pick: { A2: 4, B1: 2 }, pool: [
      M('What time is it?', ['half past six', "six o'clock", 'half past seven', 'quarter past six'], 0, '', 'half past six', { clock: '6:30', lvl: 'A2' }),
      M('What time is it?', ['midday', 'midnight', 'half past twelve', "one o'clock"], 2, '', 'half past twelve', { clock: '12:30', lvl: 'A2' }),
      M('Twelve o\'clock at night is ___.', ['midday', 'midnight', 'afternoon', 'evening'], 1, '', 'midnight', { lvl: 'A2' }),
      M('A small amount of food between meals is a ___.', ['dinner', 'canteen', 'snack', 'lunch'], 2, '', 'snack', { lvl: 'A2' }),
      M('To jump on one foot is to ___.', ['skip', 'climb', 'hop', 'catch'], 2, '', 'hop', { lvl: 'A2' }),
      M('The acrobat fell, but her partner ___ her.', ['caught', 'shouted', 'laughed', 'climbed'], 0, '', 'caught (catch)', { lvl: 'A2' }),
      M('Lions are ___ animals. Don\'t go near them.', ['exciting', 'dangerous', 'strong', 'quiet'], 1, '', 'dangerous', { lvl: 'A2' }),
      M('Before a show, the artists put on their ___.', ['costumes', 'medals', 'schedules', 'nets'], 0, '', 'costumes', { lvl: 'A2' }),
      M('What time is it?', ['quarter past nine', 'quarter to nine', 'half past eight', 'quarter to ten'], 1, '', 'quarter to nine', { clock: '8:45', lvl: 'B1' }),
      M('The ability to make your arms, legs and eyes work together is ___.', ['perseverance', 'competition', 'coordination', 'rehearsal'], 2, '', 'coordination', { lvl: 'B1' }),
      M('A practice before a performance is a ___.', ['rehearsal', 'routine', 'medal', 'stage'], 0, '', 'rehearsal', { lvl: 'B1' }),
      M('She failed many times, but she didn\'t ___.', ['give up', 'dress up', 'warm up', 'get up'], 0, '', 'give up', { lvl: 'B1' }),
      M('The people who watch a show are the ___.', ['team', 'audience', 'members', 'acrobats'], 1, '', 'audience', { lvl: 'B1' }),
      M('"Perseverance" means ___.', ['being very talented', 'continuing to try when something is difficult', 'practising only once', 'feeling afraid'], 1, '', 'continuing to try', { lvl: 'B1' })
    ] },
    { key: 'grammar', pick: { A2: 5, B1: 3 }, pool: [
      M('___ are you running? — Because I\'m late.', ['Where', 'Why', 'When', 'Whose'], 1, '', 'Why', { lvl: 'A2' }),
      M('___ bag is this? — It\'s Maya\'s.', ['Who', 'Whose', 'Which', 'What'], 1, '', 'Whose', { lvl: 'A2' }),
      M('What time ___ the workshop start?', ['do', 'is', 'does', 'are'], 2, '', 'does', { lvl: 'A2' }),
      G('We have lunch ___ half past twelve.', ['at'], '', 'at', { lvl: 'A2' }),
      G('There are no classes ___ Saturdays.', ['on'], '', 'on', { lvl: 'A2' }),
      M('Look! The dancers ___ on the stage.', ['dance', 'are dancing', 'danced', 'is dancing'], 1, '', 'are dancing', { lvl: 'A2' }),
      M('You ___ shout in the library.', ['must', "mustn't", 'could', 'have'], 1, '', "mustn't", { lvl: 'A2' }),
      M('When I was four, I ___ ride a bike. I learned at seven.', ['could', "couldn't", "can't", "mustn't"], 1, '', "couldn't", { lvl: 'A2' }),
      M('___ you swim when you were five? — Yes, I could.', ['Did', 'Were', 'Could', 'Can'], 2, '', 'Could', { lvl: 'A2' }),
      G('Olga Korbut ___ (win) four gold medals.', ['won'], '', 'won', { lvl: 'A2' }),
      G('She ___ (study) at a special sports school.', ['studied'], '', 'studied', { lvl: 'A2' }),
      O('What time do you have breakfast?', '', 'What time do you have breakfast?', { lvl: 'A2' }),
      M('Tomorrow is a holiday. We ___ get up early.', ["mustn't", "don't have to", 'must', "couldn't"], 1, '', "don't have to", { lvl: 'B1' }),
      M('Who ___ the Korbut Flip?', ['did invent', 'invented', 'did invented', 'was invent'], 1, '', 'invented (subject question)', { lvl: 'B1' }),
      M('How many medals ___?', ['she won', 'did she won', 'did she win', 'she did win'], 2, '', 'did she win', { lvl: 'B1' }),
      M('The wall was very high, but in the end we ___ climb it.', ['could to', 'managed to', "mustn't", 'must'], 1, '', 'managed to', { lvl: 'B1' }),
      M('___ she was only seventeen, she won three gold medals.', ['Because', 'So', 'Although', 'But'], 2, '', 'Although', { lvl: 'B1' }),
      M('I ___ be afraid of speaking English, but now I enjoy it.', ['use to', 'used to', 'am used', 'was use'], 1, '', 'used to', { lvl: 'B1' }),
      O('Could you ride a bike when you were six?', '', 'Could you ride a bike when you were six?', { lvl: 'B1' })
    ] },
    { key: 'reading', forms: [
      { title: 'Two lives, one timetable', paras: [
          'Lina Haddad is twenty-one. In the daytime she is a physics student. In the evening she walks on a wire eight metres above the ground.',
          'Lina joined a circus school when she was fifteen. "At first I couldn\'t even stand on the low wire," she says. "I fell about a hundred times in the first week." Her teacher gave her one rule: you must look at the end of the wire, not at your feet. Slowly, her balance improved, and after two years she could walk, turn and even dance on the wire.',
          "Now her days follow a strict timetable. She gets up at quarter to six and trains from half past six until eight. Lectures start at nine o'clock. She has lunch at midday, usually in the library, and she goes back to the circus school at five. She has to be in bed by eleven, because tired legs are dangerous.",
          'Does she ever want to stop? "Sometimes," she laughs. "Last winter I hurt my foot and couldn\'t train for six weeks. But I didn\'t give up. On the wire you learn one thing: if you fall, you get up and try again."'
        ], items: [
          M('What does Lina study?', ['Dance', 'Physics', 'Sports science', 'Medicine'], 1, '', 'physics', { lvl: 'A2' }),
          M('What time does her morning training start?', ['At quarter to six', 'At half past six', "At eight o'clock", "At nine o'clock"], 1, '', 'She trains from half past six.', { lvl: 'A2' }),
          M('Why does she have to be in bed by eleven?', ['Because lectures start early', 'Because her teacher checks', 'Because tired legs are dangerous', 'Because the school closes'], 2, '', '"… because tired legs are dangerous."', { lvl: 'A2' }),
          TF('Lina could stand on the wire in her first week.', 'F', '', '"At first I couldn\'t even stand on the low wire."', { lvl: 'A2' }),
          TF('Her teacher told her to look at her feet.', 'F', '', 'She must look at the end of the wire, not at her feet.', { lvl: 'A2' }),
          TF('Lina\'s brother is a circus artist too.', 'NG', '', 'The text does not mention a brother.', { lvl: 'B1' }),
          S('How long couldn\'t she train last winter?', [['six weeks', '6 weeks']], 'For six weeks.', '', 'six weeks', { lvl: 'A2' }),
          S('What can Lina do on the wire now? Name two things.', [], 'She can walk, turn and dance.', '', 'walk, turn, dance', { lvl: 'B1', need2: ['walk', 'turn', 'dance'] })
        ] },
      { title: 'From the kitchen to the ring', paras: [
          'Tomás Rivera cooks for sixty people every day. He is the head chef of a travelling circus, and his kitchen follows the clock. Breakfast is at seven, lunch is at half past twelve, and dinner must be ready at six, before the evening show.',
          'For twenty years Tomás watched the artists from the kitchen door. "I could cook anything," he says, "but I couldn\'t catch a ball." Then, on his fortieth birthday, a juggler gave him three oranges and one piece of advice: practise for ten minutes every day, and never practise when you are angry.',
          'Tomás practised every afternoon between lunch and dinner. In the first month he dropped the oranges thousands of times. After a year he could juggle three balls. After three years he could juggle five.',
          'Last summer, the circus director asked him a question: "Why don\'t you join the show?" Now, twice a week, the chef leaves his kitchen at eight o\'clock, puts on a white costume and juggles five oranges in front of a thousand people. "I was afraid the first time," he says. "But the audience laughed and shouted for more. Practice doesn\'t make you perfect. It makes you brave."'
        ], items: [
          M('What is Tomás\'s main job?', ['Juggler', 'Director', 'Head chef', 'Clown'], 2, '', 'head chef', { lvl: 'A2' }),
          M('What time must dinner be ready?', ['At six', 'At seven', 'At half past twelve', 'At eight'], 0, '', '"… dinner must be ready at six."', { lvl: 'A2' }),
          M('What did the juggler give him?', ['Three balls and a book', 'Three oranges and some advice', 'A white costume', 'A place in the show'], 1, '', 'three oranges and one piece of advice', { lvl: 'A2' }),
          TF('Tomás started juggling when he was twenty.', 'F', '', 'He started on his fortieth birthday.', { lvl: 'A2' }),
          TF('He practised in the afternoons.', 'T', '', '"… every afternoon between lunch and dinner."', { lvl: 'A2' }),
          TF('Tomás earns more money as a juggler than as a chef.', 'NG', '', 'The text says nothing about money.', { lvl: 'B1' }),
          S('How many balls could he juggle after three years?', [['five', '5']], 'Five.', '', 'five', { lvl: 'A2' }),
          S('How often does he perform in the show now?', [['twice a week', 'two times a week', '2 times a week', 'twice']], 'Twice a week.', '', 'twice a week', { lvl: 'B1' })
        ] }
    ] },
    { key: 'listening', forms: [
      { clips: [
        { id: 'd:t1_call', items: [
          M('Which clock shows the time the class starts?', ['6:15', '6:45', '7:30', '5:45'], 0, '', 'quarter past six', { oc: true, lvl: 'B1' }),
          G('You must bring trainers and a bottle of ___.', ['water'], '', 'water', { lvl: 'A2' }),
          M('How much is the first class?', ['Fifteen dollars', 'Fifty dollars', 'It is free', 'Five dollars'], 2, '', 'The first class is free.', { lvl: 'A2' })
        ] },
        { id: 'p:t1_show', items: [
          M('What time do the doors open?', ['At quarter past seven', 'At half past six', "At eight o'clock", 'At half past nine'], 1, '', 'half past six', { lvl: 'A2' }),
          G('The break is ___ minutes long.', ['twenty', '20'], '', 'twenty', { lvl: 'A2' }),
          M('What is the rule about photos?', ['You mustn\'t take any photos.', 'You mustn\'t use a flash.', 'You must pay for photos.', 'You have to take photos outside.'], 1, '', 'Photos are fine, but no flash.', { lvl: 'B1' })
        ] }
      ] },
      { clips: [
        { id: 'd:t2_friends', items: [
          M('Which clock shows the time they are meeting?', ['3:15', '2:45', '3:00', '5:30'], 1, '', 'quarter to three', { oc: true, lvl: 'B1' }),
          M('What does Karim have to bring?', ['Skates', 'Gloves', 'Money for dinner', 'A helmet'], 1, '', 'He must wear gloves. He doesn\'t have to bring skates.', { lvl: 'B1' }),
          M('How long is the skating session?', ['Nineteen minutes', 'Ninety minutes', 'Nine minutes', 'Three hours'], 1, '', 'ninety minutes', { lvl: 'A2' })
        ] },
        { id: 'p:t2_coach', items: [
          M('What time does the warm-up start today?', ["At nine o'clock", 'At half past eight', 'At midday', 'At half past twelve'], 1, '', 'half past eight', { lvl: 'A2' }),
          G('First, the artists ___ for five minutes.', ['skip'], '', 'skip', { lvl: 'A2' }),
          M('Why is there no practice in the afternoon?', ['Because it is Saturday', 'Because the wire is broken', 'Because the doctor is coming', 'Because the coach is ill'], 2, '', 'The doctor is coming at two o\'clock.', { lvl: 'A2' })
        ] }
      ] }
    ] },
    { key: 'writing', pick: { A2: 2, B1: 2 }, pool: [
      S('Write this time in words: 6:30', [['half past six', 'six thirty', 'six-thirty']], 'half past six', '', 'half past six', { lvl: 'A2' }),
      S('Write this time in words: 9:00', [["nine o'clock", 'nine oclock', "nine o clock"]], "nine o'clock", '', "nine o'clock", { lvl: 'A2' }),
      S('Answer in a full sentence: What time do you usually get up?', [], 'I usually get up at seven o\'clock.', '', 'I (usually) get up at + time', { lvl: 'A2', re: ['^i\\s+(usually\\s+|always\\s+|often\\s+|normally\\s+)?(get|wake)\\s+up\\s+at\\s+\\S+'] }),
      S('Write the past simple of these two verbs: win, begin', [['won'], ['began']], 'won, began', '', 'won · began', { lvl: 'A2' }),
      S("Rewrite as a rule with mustn't: Don't run in the corridors. → You …", [], "You mustn't run in the corridors.", '', "You mustn't run in the corridors.", { lvl: 'A2', re: ["^you\\s+(mustn'?t|must not)\\s+run\\s+in\\s+the\\s+corridors?"] }),
      S('Write the question for this answer: "Because the show starts in five minutes."', [], 'Why are you running?', '', 'A question that starts with Why and ends with a question mark.', { lvl: 'B1', re: ['^why\\s+(are|is|do|does|did|must|can|have|has|were|was|am)\\b.+\\?$'], rawQ: true }),
      S('Write the question for this answer: "She was born in 1955."', [], 'When was she born?', '', 'When was she/Olga born?', { lvl: 'B1', re: ['^when\\s+was\\s+(she|olga|olga korbut)\\s+born\\s*\\?$'], rawQ: true }),
      S("Complete with your own idea (at least three words): When I was five, I couldn't …", [], "… ride a bike without help.", '', 'couldn\'t + base verb (no "to", no -ed, no -ing)', { lvl: 'B1', re: ['^(?!to\\b)(?!\\w+(ed|ing)\\b)[a-z]+(\\s+\\S+){2,}'] }),
      S('Write one sentence about a rule in your university. Use "have to".', [], 'We have to carry our student cards.', '', 'subject + have to / has to + base verb', { lvl: 'B1', re: ['\\b(have|has)\\s+to\\s+[a-z]+', '(\\S+\\s+){4,}'] })
    ] }
  ]
};

