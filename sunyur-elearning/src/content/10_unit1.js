/* UNIT 1 — ON THE CLOCK: greetings, telling the time, daily routines, question words */

SY.dialogues.u1_welcome = {
  title: 'First morning at Diversicus',
  cast: { R: ['Rose', 'f2'], M: ['Maya', 'f'], O: ['Omar', 'm'] },
  lines: [
    ['R', "Good morning! You must be the new interns. Welcome to Diversicus. I'm Rose, the director."],
    ['M', "Good morning, Rose. Nice to meet you. I'm Maya, and this is Omar."],
    ['O', 'Hello. Pleased to meet you.'],
    ['R', 'What do you study?'],
    ['O', 'I study sports science, and Maya studies dance.'],
    ['R', 'Wonderful. And what are your hobbies?'],
    ['M', 'I love dancing, of course, and I play the guitar.'],
    ['R', 'Do you practise every day?'],
    ['M', 'Almost every day. About an hour in the evening.'],
    ['O', 'My hobby is climbing. I practise three times a week.'],
    ['R', 'Good. Here, practice is everything. How long are you staying with us?'],
    ['O', 'For four weeks.'],
    ['R', "Then let's not waste time. Come and meet the team!"]
  ]
};

SY.dialogues.u1_meals = {
  title: 'The meal timetable',
  cast: { R: ['Rose', 'f2'], F: ['Mr Friendly', 'm2'] },
  lines: [
    ['R', 'Good morning, Mr Friendly. Can we check the meal times for this week?'],
    ['F', "Of course. The acrobats get up early, so breakfast is at seven o'clock."],
    ['R', "Seven o'clock. Good. Is there a snack in the morning?"],
    ['F', 'Yes. There is a snack at half past nine. Fruit and yoghurt.'],
    ['R', 'Perfect. What time is lunch?'],
    ['F', 'Lunch is at half past twelve. Today it is chicken and rice.'],
    ['R', 'And dinner?'],
    ['F', 'Dinner is at half past six, before the evening show.'],
    ['R', 'The show finishes late. Can the artists eat something after it?'],
    ['F', 'Yes. I leave sandwiches in the canteen until midnight.'],
    ['R', 'You think of everything. One more question. What time do you have lunch?'],
    ['F', 'Me? At midday, before everybody arrives.']
  ]
};

SY.dialogues.u1_saturday = {
  title: "It's Saturday!",
  cast: { M: ['Maya', 'f'], O: ['Omar', 'm'], R: ['Rose', 'f2'], I: ['Ivan', 'm3'] },
  lines: [
    ['M', 'When does the morning workshop start?'],
    ['O', "At nine o'clock, but we have to be there five minutes before."],
    ['M', "Look at the time! It's ten to nine!"],
    ['R', 'Hello, you two. Where are you going?'],
    ['O', "We're going to the training hall."],
    ['R', "You mustn't run in the corridors. Why are you running?"],
    ['M', "Because the workshop starts in ten minutes. We don't want to be late."],
    ['R', "It's Saturday today. There are no workshops at the weekend."],
    ['O', "Oh, she's right! What can we do now?"],
    ['R', "Let's look round the circus. You can see the new rehearsal room first. But tell me: which country are we in this week?"],
    ['M', 'Russia! We arrived on Thursday.'],
    ['M', 'The acrobats are brilliant! Who are they?'],
    ['R', "They're Lily and Marc. Marc is Lily's brother."],
    ['O', "I'm hungry. When's lunch?"],
    ['R', 'We have lunch at half past twelve. What time is it now?'],
    ['M', "It's twenty-five past twelve. Nearly lunchtime. Let's go."],
    ['O', 'Wow. Whose lunch is that?'],
    ['I', "It's mine! I do a lot of exercise, so I have to eat a lot."],
    ['M', "And you're very strong, Ivan!"]
  ]
};

SY.passages.u1_day = {
  title: 'A day at Diversicus',
  paras: [
    "Diversicus is a travelling circus. It has acrobats, clowns and musicians, but it doesn't have any animals. Life in the company follows the clock.",
    "The acrobats get up at half past six. They have breakfast early because they start practising at nine o'clock, and nobody wants to train on a full stomach. In the morning they climb, run and jump. In the afternoon they practise in the air. The strong acrobats catch the others as they fly. It is the most exciting moment of the show.",
    'Lunch is at half past twelve and dinner is at half past six, before the evening performance. After the show, most artists go to bed before midnight.',
    'The job is beautiful, but it is dangerous too. That is why the artists practise every day, check their equipment twice and never work alone.'
  ]
};

SY.units.push({
  id: 'u1', n: 1, img: 'clock', pos: 'center 55%', tone: 'amber',
  title: L('On the Clock', 'على مدار الساعة', '分秒必争'),
  tagline: L('Greetings, telling the time, daily routines and question words.', 'التحيات، قراءة الساعة، الروتين اليومي وأدوات الاستفهام.', '问候、时间表达、日常作息与疑问词。'),
  goals: [
    L('Introduce yourself and talk about your hobbies', 'أن تعرّف بنفسك وتتحدث عن هواياتك', '自我介绍并谈论爱好'),
    L('Tell the time and describe a daily routine', 'أن تقرأ الساعة وتصف روتينك اليومي', '表达时间并描述日常作息'),
    L('Ask and answer with question words', 'أن تسأل وتجيب باستخدام أدوات الاستفهام', '用疑问词提问和回答'),
    L('Mission stage 1: prepare a weekly schedule', 'المهمة ١: إعداد جدول أسبوعي', '任务一：制定一周日程')
  ],
  lessons: [
    /* ───────────── 1.1 ───────────── */
    {
      id: 'u1l1', img: 'students', mins: 50,
      title: L('Welcome to Diversicus', 'مرحبًا بكم في دايفرسيكوس', '欢迎来到 Diversicus'),
      focus: L('Greetings, introductions and hobbies', 'التحيات والتعارف والهوايات', '问候、介绍与爱好'),
      stages: [
        { k: 'warm', blocks: [
          { b: 'text', md: 'For the next four weeks you are an intern at **Diversicus**, a travelling circus company. Your mission is to plan a week in the life of a circus artist and present it to your class. Before you meet the team, think about your own free time.' },
          { b: 'discuss', id: 'u1l1d', qs: ['What are your hobbies?', 'Do you practise your hobbies every day?', 'How many hours a week do you practise?', 'Which hobby would you like to start this year? Why?'] }
        ] },
        { k: 'listen', blocks: [
          { b: 'img', src: 'tent', cap: 'The big top at night. Photo: Ingo Ellerbusch / Unsplash', pos: 'center 60%' },
          { b: 'audio', id: 'd:u1_welcome' },
          { b: 'ex', id: 'u1l1a', title: 't.listen', inst: 'i.listen', items: [
            M('What is Rose\'s job?', ['She is the chef.', 'She is the director.', 'She is an acrobat.', 'She is a student.'], 1, 'Listen to her first sentence again. She says "I\'m Rose, the …".', 'Rose says: "I\'m Rose, the director."'),
            M('What does Omar study?', ['Dance', 'Music', 'Sports science', 'Cooking'], 2, 'Omar answers the question "What do you study?" for both interns.', '"I study sports science, and Maya studies dance."'),
            M('Which two hobbies does Maya have?', ['Dancing and climbing', 'Dancing and playing the guitar', 'Climbing and swimming', 'Singing and playing the guitar'], 1, 'One of Maya\'s hobbies is also her subject at university.', '"I love dancing, of course, and I play the guitar."'),
            M('How often does Omar practise climbing?', ['Every day', 'Once a week', 'Three times a week', 'Every evening'], 2, 'Listen for a number + "times a week".', '"I practise three times a week."'),
            G('The interns are staying at the circus for ___ weeks.', ['four', '4'], 'Rose asks "How long are you staying with us?"', '"For four weeks."')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'bedo' },
          { b: 'ex', id: 'u1l1b', title: 't.grammar', inst: 'i.choose', items: [
            M('___ you the new interns?', ['Do', 'Are', 'Is', 'Does'], 1, 'There is no other verb in this question, so you need a form of "be".', 'Are you …? We use "be" with nouns and adjectives.'),
            M('What ___ you study?', ['are', 'is', 'do', 'does'], 2, '"Study" is the main verb. Which helper verb goes with "you"?', 'With a main verb we need do/does: What do you study?'),
            M('Where ___ Maya from?', ['is', 'are', 'do', 'does'], 0, 'No main verb here. Maya = she.', 'Where is Maya from? (be)'),
            M('___ Omar practise every day?', ['Do', 'Is', 'Does', 'Are'], 2, 'Omar = he. The main verb is "practise".', 'Does + he/she/it + verb: Does Omar practise every day?'),
            G('What ___ your hobbies?', ['are'], '"Hobbies" is plural, and there is no other verb.', 'What are your hobbies?'),
            G('How long ___ they staying with the circus?', ['are'], 'Look at "staying". Present continuous = be + -ing.', 'How long are they staying?')
          ] }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u1l1c', title: 't.vocab', inst: 'i.match', items: [
            MT([['How are you?', "I'm fine, thanks. And you?"], ['Nice to meet you.', 'Nice to meet you, too.'], ['What do you do?', "I'm a student."], ['Where are you from?', "I'm from Jakarta."], ['How long are you staying?', 'For four weeks.']], 'Read each question word carefully: How … / Where … / What …', 'These pairs are fixed expressions. Learn them as whole phrases.')
          ] },
          { b: 'ex', id: 'u1l1e', title: 't.vocab', inst: 'i.sort', items: [
            ST(['Formal', 'Informal'], [['Good morning.', 0], ['Hi there!', 1], ['Pleased to meet you.', 0], ["What's up?", 1], ['How do you do?', 0], ['See you later!', 1]], 'Formal language is for people you do not know well: a director, a lecturer, an interviewer.', 'Use formal greetings with your director or lecturer, informal ones with friends.')
          ] },
          { b: 'ex', id: 'u1l1f', title: 't.words', inst: 'i.order', items: [
            O('What are your hobbies?', 'Start with the question word.', 'Question word + be + subject.'),
            O('Do you practise every day?', 'Yes/no questions start with the helper verb.', 'Do + subject + verb …?'),
            O('How long are you staying with us?', '"How long" stays together at the start.', 'How long + be + subject + -ing …?')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u1l1w', title: 't.write', inst: 'i.write', items: [
            W('Introduce yourself to the Diversicus team. Write 30–50 words: your name, what you study, your hobbies and how often you practise.', {
              min: 30, must: [['\\b(my name is|i am|i\'m)\\b', 'Say who you are'], ['\\bstudy|student\\b', 'Say what you study'], ['\\b(hobby|hobbies|like|love|enjoy|play|practi[sc]e)\\b', 'Mention a hobby'], ['\\b(every|once|twice|times|always|usually|often|sometimes)\\b', 'Say how often']],
              model: "Good morning. My name is Sara and I'm a first-year student. I study business. In my free time I love swimming and I play the piano. I go swimming twice a week, and I practise the piano every evening for about thirty minutes. Nice to meet you!"
            })
          ] },
          { b: 'speak', id: 'u1l1s', prompt: 'Work with a partner. Introduce yourselves, then ask three questions about hobbies. Change partners and introduce your first partner to someone new: "This is … . He/She studies … ."' }
        ] }
      ]
    },
    /* ───────────── 1.2 ───────────── */
    {
      id: 'u1l2', img: 'clocks', mins: 55,
      title: L('What time is it?', 'كم الساعة؟', '现在几点？'),
      focus: L('Telling the time; meals and routines', 'قراءة الساعة؛ الوجبات والروتين', '时间表达；三餐与作息'),
      stages: [
        { k: 'vocab', blocks: [
          { b: 'text', md: 'A circus runs on time. Study the eight clocks, listen, and repeat each time aloud.' },
          { b: 'clocks', items: ['12:30', '7:00', '0:00', '6:30', '8:30', '8:00', '9:30', '12:00'] },
          { b: 'grammar', key: 'time' },
          { b: 'vocab', items: ['wake up', 'get up', 'breakfast', 'snack', 'lunch', 'dinner', 'go to bed'] }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u1l2a', title: 't.time', inst: 'i.clock', items: [
            M('What time is it?', ['half past seven', "seven o'clock", 'half past six', 'midday'], 1, 'The long hand is on 12. That means an exact hour.', "Long hand on 12 = o'clock.", { clock: '7:00' }),
            M('What time is it?', ['half past eight', "eight o'clock", 'half past nine', "nine o'clock"], 0, 'The long hand is on 6, so thirty minutes have passed. Which hour did the short hand just leave?', 'Long hand on 6 = half past. The short hand is between 8 and 9.', { clock: '8:30' }),
            M('What time is it?', ["twelve o'clock at night", 'half past twelve', "one o'clock", 'half past one'], 1, 'Half past … which hour has already started?', 'The short hand is just after 12: half past twelve.', { clock: '12:30' }),
            G("It's ___ past six.", ['half'], 'Thirty minutes is … of an hour.', "It's half past six.", { clock: '6:30' }),
            G("It's quarter ___ nine.", ['to'], 'The long hand is on 9. Fifteen minutes are left before the next hour.', 'Quarter to nine = 8:45.', { clock: '8:45', lvl: 'B1' }),
            G("It's ___ past ten.", ['quarter', 'a quarter'], 'Fifteen minutes = one … of an hour.', 'Quarter past ten = 10:15.', { clock: '10:15', lvl: 'B1' })
          ] },
          { b: 'ex', id: 'u1l2b', title: 't.listen', inst: 'i.hearclock', items: [
            M('Listen. Which clock shows the time?', ['8:30', '8:00', '9:30', '6:30'], 0, 'You hear "half past …". Check the hour.', "It's half past eight.", { say: "It's half past eight.", oc: true }),
            M('Listen. Which clock shows the time?', ['12:30', '0:00', '12:00', '6:00'], 2, 'Midday is in the middle of the day. Both hands point up.', 'We have lunch at midday. Midday = 12:00.', { say: 'We have lunch at midday.', oc: true }),
            M('Listen. Which clock shows the time?', ['9:00', '9:30', '10:30', '8:30'], 1, 'Listen for the number after "half past".', 'The snack is at half past nine.', { say: 'The snack is at half past nine.', oc: true }),
            M('Listen. Which clock shows the time?', ['7:15', '6:45', '7:45', '8:15'], 2, '"Quarter to eight" is fifteen minutes before eight.', 'The bus leaves at quarter to eight = 7:45.', { say: 'The bus leaves at quarter to eight.', oc: true, lvl: 'B1' })
          ] }
        ] },
        { k: 'listen', blocks: [
          { b: 'text', md: 'Diversicus is in Russia this week. Mr Friendly, the head chef, and Rose are planning the meals. Listen and match each meal to its time.' },
          { b: 'img', src: 'breakfast', cap: 'Breakfast before a long day of practice. Photo: João Marcelo Martins / Unsplash', pos: 'center 40%' },
          { b: 'audio', id: 'd:u1_meals' },
          { b: 'ex', id: 'u1l2c', title: 't.listen', inst: 'i.match', items: [
            MT([['breakfast', "seven o'clock"], ['morning snack', 'half past nine'], ['lunch', 'half past twelve'], ['dinner', 'half past six'], ["the chef's own lunch", 'midday'], ['sandwiches in the canteen', 'until midnight']], 'Listen again and write the times on paper first. Then match.', 'Breakfast 7:00 · snack 9:30 · lunch 12:30 · dinner 6:30 · chef at midday · sandwiches until midnight.')
          ] },
          { b: 'ex', id: 'u1l2d', title: 't.comp', inst: 'i.tf', items: [
            TF('Breakfast is early because the acrobats get up early.', 'T', 'Mr Friendly gives a reason with "so".', '"The acrobats get up early, so breakfast is at seven o\'clock."'),
            TF('The morning snack is cake and coffee.', 'F', 'What two foods does Mr Friendly name?', 'The snack is fruit and yoghurt.'),
            TF('Dinner is after the evening show.', 'F', 'Listen for the word "before" or "after".', 'Dinner is at half past six, before the evening show.'),
            TF('Mr Friendly eats his lunch before the artists arrive.', 'T', 'He eats at midday. When do the others have lunch?', 'He eats at midday, "before everybody arrives" at half past twelve.')
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u1l2e', title: 't.write', inst: 'i.short', items: [
            S('What time do you have breakfast? (Write a full sentence.)', [['i have breakfast at', 'i eat breakfast at', 'i usually have breakfast at', 'i usually eat breakfast at', "i don't have breakfast", 'i do not have breakfast', 'i never have breakfast']], 'I have breakfast at half past seven.', 'Start with: I have breakfast at …', 'Use "at" before a clock time.', { open: true }),
            S('What time do you go to bed on Mondays? (Write a full sentence.)', [['i go to bed at', 'i usually go to bed at', 'on mondays i go to bed at', 'on mondays i usually go to bed at']], 'I go to bed at eleven o\'clock on Mondays.', 'Start with: I go to bed at …', 'at + time, on + day: at eleven o\'clock on Mondays.', { open: true })
          ] },
          { b: 'speak', id: 'u1l2s', prompt: 'Ask and answer with a partner. Use: breakfast · a snack · lunch · dinner · wake up · go to bed. "What time do you have breakfast?" — "I have breakfast at half past seven."' }
        ] }
      ]
    },
    /* ───────────── 1.3 ───────────── */
    {
      id: 'u1l3', img: 'canopy', mins: 55,
      title: L("It's Saturday!", 'إنه يوم السبت!', '今天是星期六！'),
      focus: L('Question words in a real conversation', 'أدوات الاستفهام في حوار واقعي', '真实对话中的疑问词'),
      stages: [
        { k: 'warm', blocks: [
          { b: 'text', md: 'It is ten to nine. Maya and Omar are running to their morning workshop. Listen to the conversation and notice every **question word**.' },
          { b: 'img', src: 'canopy', cap: 'Inside the big top. Photo: Erwan Hesry / Unsplash' }
        ] },
        { k: 'listen', blocks: [
          { b: 'audio', id: 'd:u1_saturday' },
          { b: 'ex', id: 'u1l3a', title: 't.listen', inst: 'i.tf', items: [
            TF('The morning workshop usually starts at nine o\'clock.', 'T', 'Omar answers Maya\'s first question.', '"At nine o\'clock, but we have to be there five minutes before."'),
            TF('Maya and Omar are walking slowly to the training hall.', 'F', 'What does Rose tell them they mustn\'t do?', 'They are running. Rose says: "You mustn\'t run in the corridors."'),
            TF('There are workshops every day of the week.', 'F', 'What day is it? What does Rose say about the weekend?', '"There are no workshops at the weekend."'),
            TF('The circus is in Russia this week.', 'T', 'Maya answers the question "Which country are we in this week?"', '"Russia! We arrived on Thursday."'),
            TF('Marc is Lily\'s brother.', 'T', 'Rose explains who the acrobats are.', '"They\'re Lily and Marc. Marc is Lily\'s brother."'),
            TF('The big lunch belongs to Omar.', 'F', 'Who says "It\'s mine"?', 'It is Ivan\'s lunch. He has to eat a lot.')
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'qwords' },
          { b: 'ex', id: 'u1l3b', title: 't.vocab', inst: 'i.match', items: [
            MT([['When …?', 'a time or a day'], ['Where …?', 'a place'], ['Why …?', 'a reason'], ['Who …?', 'a person'], ['Whose …?', 'the owner of something'], ['Which …?', 'a choice from a group'], ['What time …?', 'a time on the clock']], 'Think about the answer. "Because …" answers which question word?', 'Each question word asks for one kind of information.')
          ] },
          { b: 'ex', id: 'u1l3c', title: 't.grammar', inst: 'i.choose', items: [
            M('___ are you running? — Because we are late.', ['When', 'Why', 'Where', 'Who'], 1, 'The answer starts with "Because".', 'Why …? — Because …'),
            M('___ lunch is that? — It\'s Ivan\'s.', ['Who', 'Which', 'Whose', 'What'], 2, 'The answer tells you the owner (Ivan\'s).', 'Whose asks about the owner.'),
            M('___ are you going? — To the training hall.', ['Where', 'When', 'Why', 'Whose'], 0, 'The answer is a place.', 'Where asks about a place.'),
            M('___ country are we in this week? — Russia.', ['Who', 'Which', 'When', 'Why'], 1, 'There are many countries. You choose one.', 'Which + noun asks you to choose.'),
            M('___ are they? — They\'re Lily and Marc.', ['Whose', 'Where', 'Who', 'When'], 2, 'The answer gives names of people.', 'Who asks about people.'),
            M('___ do we have lunch? — At half past twelve.', ['What time', 'Which', 'Whose', 'Why'], 0, 'The answer is a time on the clock.', 'What time asks for a clock time.')
          ] }
        ] },
        { k: 'practice', blocks: [
          { b: 'ex', id: 'u1l3d', title: 't.words', inst: 'i.order', items: [
            O('When does the morning workshop start?', 'Question word + does + subject + verb.', 'When does … start?'),
            O('Why are you running in the corridors?', 'Question word + are + you + -ing.', 'Why are you running …?'),
            O('Which country are we in this week?', '"Which country" stays together.', 'Which country are we in …?'),
            O('Whose lunch is that?', 'Whose + noun + is + that.', 'Whose lunch is that?')
          ] },
          { b: 'ex', id: 'u1l3e', title: 't.b1', inst: 'i.choose', items: [
            M('You ___ run in the corridors. It is dangerous.', ["mustn't", "don't have to", 'have to', 'must'], 0, 'Running is not allowed.', "mustn't = it is not allowed.", { lvl: 'B1' }),
            M('We ___ be there five minutes before the workshop. It is the rule.', ["mustn't", 'have to', "don't have to", "couldn't"], 1, 'It is necessary because of a rule.', 'have to = it is necessary.', { lvl: 'B1' }),
            M('Ivan does a lot of exercise, so he ___ eat a lot.', ["mustn't", "doesn't have to", 'has to', 'have to'], 2, 'Ivan = he. Which form goes with he/she/it?', 'He has to eat a lot.', { lvl: 'B1' })
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'speak', id: 'u1l3s', prompt: 'Act out the conversation in groups of four (Maya, Omar, Rose, Ivan). Then change two details: the day, the country, the time or the food.' }
        ] }
      ]
    },
    /* ───────────── 1.4 ───────────── */
    {
      id: 'u1l4', img: 'hero', mins: 60,
      title: L('A day at Diversicus', 'يوم في دايفرسيكوس', 'Diversicus 的一天'),
      focus: L('Reading for detail; Which / Why / What time', 'القراءة التفصيلية؛ Which / Why / What time', '细节阅读；Which / Why / What time'),
      stages: [
        { k: 'warm', blocks: [
          { b: 'img', src: 'hero', cap: 'Flying trapeze artists. Photo: Wai Siew / Unsplash', pos: 'center 35%' },
          { b: 'discuss', id: 'u1l4d', qs: ['Describe the picture. What are the people doing?', 'How many hours a day do you think they practise?', 'Is this job more beautiful or more dangerous? Why?'] }
        ] },
        { k: 'read', blocks: [
          { b: 'read', id: 'u1_day' },
          { b: 'ex', id: 'u1l4a', title: 't.comp', inst: 'i.short', items: [
            S('What is Diversicus?', [['circus']], 'It is a travelling circus.', 'Look at the first sentence.', '"Diversicus is a travelling circus."'),
            S('What time do the acrobats get up?', [['half past six', '6:30', '6.30', 'six thirty']], 'They get up at half past six.', 'Find "get up" in paragraph 2.', '"The acrobats get up at half past six."'),
            S('Why do they have breakfast early?', [['practis', 'practic', 'train'], ['nine', '9', 'full stomach', 'stomach']], "Because they start practising at nine o'clock.", 'Find the word "because" in paragraph 2.', '"… because they start practising at nine o\'clock."'),
            S('What time do they start practising?', [["nine o'clock", 'nine', '9:00', '9.00', '9']], "They start practising at nine o'clock.", 'It is in the same sentence as "breakfast".', '"… they start practising at nine o\'clock."'),
            S('Which acrobats catch the others in the air?', [['strong']], 'The strong acrobats.', 'Find the verb "catch" in paragraph 2.', '"The strong acrobats catch the others as they fly."')
          ] },
          { b: 'ex', id: 'u1l4b', title: 't.comp', inst: 'i.tfng', ng: true, items: [
            TF('Diversicus has lions and elephants.', 'F', 'Read sentence 2 again.', '"… it doesn\'t have any animals."'),
            TF('The acrobats practise in the air in the afternoon.', 'T', 'Find "In the afternoon".', '"In the afternoon they practise in the air."'),
            TF('Dinner is after the evening performance.', 'F', 'Find "before" in paragraph 3.', 'Dinner is at half past six, before the performance.'),
            TF('The artists earn a lot of money.', 'NG', 'Does the text say anything about money?', 'The text does not mention money.', { lvl: 'B1' }),
            TF('The artists check their equipment more than once.', 'T', 'Find the word "twice".', '"… check their equipment twice …"', { lvl: 'B1' }),
            TF('Some artists practise alone at night.', 'F', 'Read the last sentence.', '"… and never work alone."', { lvl: 'B1' })
          ] }
        ] },
        { k: 'grammar', blocks: [
          { b: 'grammar', key: 'spot1' },
          { b: 'grammar', key: 'prep' },
          { b: 'ex', id: 'u1l4c', title: 't.grammar', inst: 'i.gap', items: [
            G('The acrobats get up ___ half past six.', ['at'], 'Use this preposition with clock times.', 'at + clock time'),
            G('They climb, run and jump ___ the morning.', ['in'], 'Parts of the day: ___ the morning, ___ the afternoon.', 'in + part of the day'),
            G('There are no workshops ___ Saturday.', ['on'], 'Use this preposition with days.', 'on + day'),
            G('Most artists go to bed before midnight. They never practise ___ night.', ['at'], 'This one is an exception: ___ night.', 'at night (fixed phrase)'),
            G('___ do they have breakfast early? — Because they start at nine.', ['why'], 'The answer begins with "Because".', 'Why …? — Because …'),
            G('___ time is dinner? — At half past six.', ['what'], 'Two words ask for a clock time: ___ time.', 'What time …?')
          ] },
          { b: 'ex', id: 'u1l4e', title: 't.b1', inst: 'i.choose', items: [
            M('___ the others in the air? — The strong acrobats.', ['Who do catch', 'Who catches', 'Who does catch', 'Who catching'], 1, 'The question word is the subject here, so there is no do/does.', 'Subject question: Who catches …? (no "do")', { lvl: 'B1' }),
            M('Who ___ in the air? — The other acrobats.', ['the strong acrobats catch', 'catches the strong acrobats', 'do the strong acrobats catch', 'does the strong acrobats catch'], 2, 'Here "the strong acrobats" is the subject, so you need do.', 'Object question: Who do the strong acrobats catch?', { lvl: 'B1' }),
            M('What ___ at nine o\'clock? — Practice.', ['does start', 'starts', 'do start', 'start'], 1, '"What" is the subject. Use the verb with -s.', 'Subject question: What starts at nine?', { lvl: 'B1' })
          ] }
        ] },
        { k: 'produce', blocks: [
          { b: 'ex', id: 'u1l4w', title: 't.write', inst: 'i.write', items: [
            W('Imagine you meet an acrobat from Diversicus. What do you want to know about him or her? Write three questions. Use three different question words.', {
              min: 12, must: [['\\?[^?]*\\?[^?]*\\?', 'Three questions with question marks'], ['\\b(what|when|where|which|who|whose|why|how)\\b[\\s\\S]*\\b(what|when|where|which|who|whose|why|how)\\b', 'Question words (What, When, Why, Who …)'], ['\\b(do|does|are|is|did|can|could)\\b', 'A helper verb (do, does, are, is …)']],
              model: 'What time do you get up on show days?\nWhy did you choose the trapeze?\nWho catches you in the air?'
            })
          ] }
        ] }
      ]
    },
    /* ───────────── 1.5 ───────────── */
    {
      id: 'u1l5', img: 'planner', mins: 60,
      title: L('Numbers, sounds and your schedule', 'الأرقام والأصوات وجدولك', '数字、发音与你的日程'),
      focus: L('Number stress; Mission stage 1; unit checkpoint', 'نبر الأرقام؛ المرحلة ١ من المهمة؛ مراجعة الوحدة', '数字重音；任务一；单元检测'),
      stages: [
        { k: 'sounds', blocks: [
          { b: 'grammar', key: 'numbers' },
          { b: 'ex', id: 'u1l5a', title: 't.sounds', inst: 'i.hear', items: [
            M('Which number do you hear?', ['13', '30'], 1, 'Is the stress at the beginning (THIR-ty) or at the end (thir-TEEN)?', 'THIR-ty: stress on the first part.', { say: 'The show is thirty minutes long.' }),
            M('Which number do you hear?', ['14', '40'], 0, 'Listen for a long "-teen" at the end.', 'four-TEEN: stress on the end.', { say: 'There are fourteen acrobats in the team.' }),
            M('Which number do you hear?', ['15', '50'], 1, 'Listen to the end of the number. Is it long or short?', 'FIF-ty: the ending is short.', { say: 'Mr Friendly cooks for fifty people.' }),
            M('Which number do you hear?', ['16', '60'], 0, 'The "-teen" sound is long and strong.', 'six-TEEN.', { say: 'Lily started training at sixteen.' }),
            M('Which number do you hear?', ['17', '70'], 0, 'Listen for "-teen".', 'seven-TEEN.', { say: 'Olga was seventeen years old.' }),
            M('Which number do you hear?', ['19', '90'], 1, 'Listen for a short "-ty".', 'NINE-ty.', { say: 'The big top has ninety lights.' })
          ] },
          { b: 'ex', id: 'u1l5b', title: 't.listen', inst: 'i.dict', items: [
            D('What time do you have lunch?', 'Seven words. It starts with "What time".'),
            D('We have dinner at half past six.', 'Seven words. Listen for the time at the end.'),
            D('Why are you running?', 'Four words. It is a question.'),
            D("The workshop starts at nine o'clock.", 'Six words. The last word has an apostrophe.')
          ] }
        ] },
        { k: 'mission', blocks: [
          { b: 'text', md: '**Mission stage 1: prepare your schedule.** Choose the circus artist you would like to be. Then fill in the times for your week. Work with a partner: ask and answer to complete each other\'s schedule.' },
          { b: 'img', src: 'planner', cap: 'Plan the week. Photo: Estée Janssens / Unsplash', pos: 'center 45%' },
          { b: 'planner', stage: 1 },
          { b: 'speak', id: 'u1l5s', prompt: '"What time do you have breakfast?" — "I have breakfast at eight o\'clock." · "What time do you go to bed on Mondays?" — "At nine o\'clock." Ask about four different days.' }
        ] },
        { k: 'check', blocks: [
          { b: 'ex', id: 'u1chk', title: 't.check', inst: 'i.mixed', items: [
            M('It\'s 12:00 in the day. It\'s ___.', ['midnight', 'midday', 'half past twelve', 'afternoon'], 1, 'The middle of the day.', 'midday = 12:00 in the day'),
            M('What time is it?', ['half past nine', 'half past ten', "nine o'clock", 'quarter past nine'], 0, 'The long hand is on 6.', 'half past nine', { clock: '9:30' }),
            M('___ do you practise? — In the training hall.', ['When', 'Why', 'Where', 'Whose'], 2, 'The answer is a place.', 'Where = place'),
            M('___ are you late? — Because I missed the bus.', ['Why', 'Which', 'What time', 'Who'], 0, 'Because …', 'Why …? Because …'),
            G('We have a snack ___ half past nine.', ['at'], 'Preposition for clock times.', 'at + time'),
            G('The interns don\'t work ___ Saturdays.', ['on'], 'Preposition for days.', 'on + day'),
            G('What ___ Maya study? — Dance.', ['does'], 'Maya = she.', 'What does she study?'),
            O('What time do the acrobats get up?', 'What time + do + subject + verb.', 'What time do … get up?'),
            TF('"Quarter to seven" is the same as 7:15.', 'F', '"To" means before the hour.', 'Quarter to seven = 6:45. Quarter past seven = 7:15.', { lvl: 'B1' }),
            M('Who ___ breakfast for the artists? — Mr Friendly.', ['does make', 'do make', 'makes', 'make'], 2, 'Who is the subject. No do/does.', 'Subject question: Who makes …?', { lvl: 'B1' })
          ] }
        ] }
      ]
    }
  ]
});

