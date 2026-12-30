
(function(){
/* Sunyur e-Learning Center — course content: helpers + glossary.
   Source syllabus: "Practice time" (Unit 1). All texts re-authored for adult A2–B1 learners. */
window.SY = { units: [], passages: {}, dialogues: {}, glossary: [], toolkit: [], photos: {}, test: {} };

/* tiny constructors keep the lesson files readable */
const L = (en, ar, zh) => ({ en, ar, zh });
const M = (q, o, a, h, x, e) => Object.assign({ t: 'mcq', q, o, a, h, x }, e);
const TF = (q, a, h, x, e) => Object.assign({ t: 'tf', q, a, h, x }, e);
const G = (q, a, h, x, e) => Object.assign({ t: 'gap', q, a, h, x }, e);
const O = (a, h, x, e) => Object.assign({ t: 'order', a, h, x }, e);
const S = (q, kw, model, h, x, e) => Object.assign({ t: 'short', q, kw, model, h, x }, e);
const D = (say, h, e) => Object.assign({ t: 'dict', say, h }, e);
const MT = (pairs, h, x, e) => Object.assign({ t: 'match', pairs, h, x }, e);
const ST = (cats, items, h, x, e) => Object.assign({ t: 'sort', cats, items, h, x }, e);
const PK = (q, o, a, h, x, e) => Object.assign({ t: 'pick', q, o, a, h, x }, e);
const W = (q, o) => Object.assign({ t: 'write', q }, o);

/* Photo credits (Unsplash). key -> photographer */
SY.photos = {
  hero: 'Wai Siew', hoop: 'Mango Gong', silks: 'Gerardo Martin Fernandez Vallejo', handbalance: 'Petri Heiskanen',
  elder: 'Centre for Ageing Better', tent: 'Ingo Ellerbusch',
  canopy: 'Erwan Hesry', clock: 'Jianfeng Yang', clocks: 'Jon Tyson', breakfast: 'João Marcelo Martins',
  planner: 'Estée Janssens', students: 'Vitaly Gariev', students2: 'Vitaly Gariev', catch: 'Gurdaas Malik',
  dance: 'jurien huggins', shout: 'Melany Rochester', laugh: 'Helena Lopes', hop: 'Wildan Ramdani Akbar',
  skip: 'Vitaly Gariev', jump: 'Kyrie Isaac', climb: 'Tofan Teodor', dressup: 'Ugur Arpaci', bike: 'Jonny Kennaugh',
  swim: 'Gentrit Sylejmani', guitar: 'Gabriel Gurrola', skateboard: 'Komorebi Photo', skatesunset: 'Tom Morbey',
  iceskate: 'Desiray Green', sing: 'israel palacio', cook: 'Jason Briscoe', beam: 'Naveen Ketterer',
  beam2: 'Naveen Ketterer', leap: 'Eugene Lim', slackline: 'Casey Horner', ballet: 'Hudson Hintze',
  handstand: 'Marvin Alexander Avila', curtain: 'nooooodles', stage: 'antonio molinari', rehearsal: 'Hamish Kale',
  spotlight: 'Yosuke Ota', trampoline: 'BenMoses M'
};

/* Glossary: [word, part of speech, unit, plain-English meaning, Arabic, Chinese, example] */
SY.glossary = [
  // ---- Unit 1: time and routines
  ["o'clock", 'adv', 1, 'used after a number to say the exact hour', 'الساعة (تمامًا)', '……点钟', "Practice starts at nine o'clock."],
  ['half past', 'phr', 1, 'thirty minutes after the hour', 'والنصف', '……点半', 'We have lunch at half past twelve.'],
  ['quarter past', 'phr', 1, 'fifteen minutes after the hour', 'والربع', '……点一刻', 'The bus leaves at quarter past eight.'],
  ['quarter to', 'phr', 1, 'fifteen minutes before the hour', 'إلا ربعًا', '差一刻……点', "It's quarter to seven."],
  ['midday', 'n', 1, "twelve o'clock in the middle of the day", 'منتصف النهار (الظهر)', '正午', 'The canteen opens at midday.'],
  ['midnight', 'n', 1, "twelve o'clock at night", 'منتصف الليل', '午夜', 'The show ends before midnight.'],
  ['wake up', 'v', 1, 'to stop sleeping', 'يستيقظ', '醒来', 'I wake up at six every morning.'],
  ['get up', 'v', 1, 'to leave your bed', 'ينهض من الفراش', '起床', 'The acrobats get up at half past six.'],
  ['breakfast', 'n', 1, 'the first meal of the day', 'الفطور', '早饭', 'They have breakfast early.'],
  ['snack', 'n', 1, 'a small amount of food between meals', 'وجبة خفيفة', '零食；小吃', 'There is a snack at half past nine.'],
  ['lunch', 'n', 1, 'the meal in the middle of the day', 'الغداء', '午饭', 'What time do you have lunch?'],
  ['dinner', 'n', 1, 'the main meal in the evening', 'العشاء', '晚饭', 'Dinner is at half past six.'],
  ['go to bed', 'v', 1, 'to lie down to sleep at night', 'يذهب إلى الفراش', '上床睡觉', 'Most artists go to bed before midnight.'],
  ['schedule', 'n', 1, 'a plan that shows activities and their times', 'جدول المواعيد', '日程表', 'Write your weekly schedule.'],
  ['practise', 'v', 1, 'to do something many times to get better at it', 'يتدرّب', '练习', 'They practise every day.'],
  ['early', 'adv', 1, 'before the usual time', 'مبكرًا', '早', 'They have breakfast early.'],
  ['late', 'adj', 1, 'after the correct time', 'متأخر', '迟到；晚', "We don't want to be late."],
  ['acrobat', 'n', 1, 'a performer who does difficult jumps and balancing moves', 'بهلوان (لاعب أكروبات)', '杂技演员', 'The acrobats are brilliant!'],
  ['clown', 'n', 1, 'a performer who makes people laugh', 'مهرّج', '小丑', 'There are acrobats and clowns.'],
  ['circus', 'n', 1, 'a travelling show with acrobats, clowns and other artists', 'سيرك', '马戏团', 'Diversicus is a circus.'],
  ['canteen', 'n', 1, 'a place where people eat at work or university', 'مقصف', '食堂', 'We eat in the canteen.'],
  ['exciting', 'adj', 1, 'making you feel very interested and happy', 'مثير', '令人兴奋的', "It's very exciting to watch."],
  ['dangerous', 'adj', 1, 'able to hurt you', 'خطير', '危险的', 'Their job is beautiful, but it is dangerous too.'],
  ['strong', 'adj', 1, 'having a lot of physical power', 'قويّ', '强壮的', "You're very strong, Ivan!"],
  ['hobby', 'n', 1, 'an activity you enjoy in your free time', 'هواية', '爱好', 'What are your hobbies?'],
  ['what time', 'q', 1, 'asks about the time on the clock', 'في أي ساعة', '几点', 'What time do they have lunch?'],
  ['when', 'q', 1, 'asks about a time or day', 'متى', '什么时候', 'When does the workshop start?'],
  ['where', 'q', 1, 'asks about a place', 'أين', '哪里', 'Where are you going?'],
  ['which', 'q', 1, 'asks you to choose from a small group', 'أيّ', '哪一个', 'Which country are we in?'],
  ['who', 'q', 1, 'asks about a person', 'مَن', '谁', 'Who are they?'],
  ['whose', 'q', 1, 'asks who something belongs to', 'لِمَن', '谁的', 'Whose lunch is that?'],
  ['why', 'q', 1, 'asks for a reason', 'لماذا', '为什么', 'Why are you running?'],
  ['how', 'q', 1, 'asks about the way something happens', 'كيف', '怎么；如何', 'How do you get to work?'],
  ['because', 'conj', 1, 'gives a reason', 'لأنّ', '因为', 'Because the workshop starts in ten minutes.'],
  // ---- Unit 2: activity verbs, rules, ability
  ['catch', 'v', 2, 'to take hold of something that is moving through the air', 'يلتقط', '接住', 'The strong acrobats catch the others in the air.'],
  ['dance', 'v', 2, 'to move your body to music', 'يرقص', '跳舞', 'The people in purple are dancing.'],
  ['shout', 'v', 2, 'to speak very loudly', 'يصرخ', '喊叫', "You mustn't shout in the rehearsal."],
  ['laugh', 'v', 2, 'to make a happy sound when something is funny', 'يضحك', '笑', 'Ivan is laughing at the joke.'],
  ['hop', 'v', 2, 'to jump on one foot', 'يقفز على قدم واحدة', '单脚跳', 'I could hop on one leg when I was four.'],
  ['skip', 'v', 2, 'to jump over a rope again and again', 'ينطّ الحبل', '跳绳', "I couldn't skip when I was little."],
  ['jump', 'v', 2, 'to push your body off the ground with both feet', 'يقفز', '跳', 'Jump to your places!'],
  ['climb', 'v', 2, 'to go up something using your hands and feet', 'يتسلّق', '攀爬', 'Lily is climbing the ladder.'],
  ['dress up', 'v', 2, 'to put on special clothes', 'يرتدي زيًّا خاصًّا', '盛装打扮', 'Two acrobats are dressing up.'],
  ['costume', 'n', 2, 'special clothes that a performer wears', 'زيّ العرض', '演出服', 'Put your costumes on.'],
  ['ride a bike', 'v', 2, 'to travel on a bicycle', 'يركب الدراجة', '骑自行车', 'Could you ride a bike when you were three?'],
  ['swim', 'v', 2, 'to move through water using your arms and legs', 'يسبح', '游泳', 'I could swim when I was six.'],
  ['play the guitar', 'v', 2, 'to make music with a guitar', 'يعزف على الجيتار', '弹吉他', 'Maya plays the guitar in the evening.'],
  ['ride a skateboard', 'v', 2, 'to stand and move on a board with wheels', 'يركب لوح التزلج', '玩滑板', "I couldn't ride a skateboard."],
  ['skate', 'v', 2, 'to move on ice or wheels wearing special boots', 'يتزلّج', '滑冰', 'Can you skate?'],
  ['sing', 'v', 2, 'to make music with your voice', 'يغنّي', '唱歌', 'She could sing very well.'],
  ['cook', 'v', 2, 'to prepare food by heating it', 'يطبخ', '做饭', "I couldn't cook when I was ten."],
  ['must', 'modal', 2, 'it is necessary; it is a rule', 'يجب أن', '必须', 'You must be quiet.'],
  ["mustn't", 'modal', 2, 'it is not allowed', 'يجب ألّا (ممنوع)', '不许；禁止', "You mustn't run in the corridors."],
  ['have to', 'modal', 2, 'it is necessary because of a rule or situation', 'عليه أن', '不得不', 'We have to be there five minutes before.'],
  ['could', 'modal', 2, 'was able to (past of can)', 'كان يستطيع', '（过去）能；会', 'I could hop on one leg.'],
  ["couldn't", 'modal', 2, 'was not able to', 'لم يكن يستطيع', '（过去）不会；不能', "I couldn't skip."],
  ['rehearsal', 'n', 2, 'a practice before a performance', 'بروفة', '排练', 'The rehearsal starts at four.'],
  ['net', 'n', 2, 'a material with holes that catches people or things', 'شبكة', '网', "She mustn't fall into the net."],
  ['fall', 'v', 2, 'to go down to the ground suddenly', 'يسقط', '跌倒；掉下', 'I always fell over the rope.'],
  ['hold', 'v', 2, 'to have something in your hands or arms', 'يمسك بـ', '握住；抓住', 'Hold her legs!'],
  ['quiet', 'adj', 2, 'making very little noise', 'هادئ', '安静的', 'You must be quiet.'],
  // ---- Unit 3: balance, body, biography
  ['balance', 'n', 3, 'the ability to stay steady and not fall', 'توازن', '平衡', 'Gymnastics needs good balance.'],
  ['sense of balance', 'n', 3, 'the feeling that helps your body stay steady', 'حاسّة التوازن', '平衡感', 'Your brain controls your sense of balance.'],
  ['brain', 'n', 3, 'the organ inside your head that controls your body', 'الدماغ', '大脑', 'The brain is a very complicated organ.'],
  ['organ', 'n', 3, 'a part of the body with a special job', 'عضو (في الجسم)', '器官', 'The heart is an organ.'],
  ['cerebellum', 'n', 3, 'the part of the brain that controls balance', 'المخيخ', '小脑', 'The cerebellum controls balance.'],
  ['control', 'v', 3, 'to make something work in the way you want', 'يتحكّم في', '控制', 'Different parts control different things.'],
  ['complicated', 'adj', 3, 'having many parts; difficult to understand', 'معقّد', '复杂的', 'The brain is complicated.'],
  ['coordination', 'n', 3, 'the ability to make body parts work well together', 'التناسق الحركي', '协调', 'Juggling needs good coordination.'],
  ['gymnastics', 'n', 3, 'a sport with jumps, turns and balancing moves', 'الجمباز', '体操', 'Do you like doing gymnastics?'],
  ['gymnast', 'n', 3, 'a person who does gymnastics', 'لاعب جمباز', '体操运动员', 'Olga Korbut was a famous gymnast.'],
  ['tightrope', 'n', 3, 'a rope high above the ground that performers walk on', 'حبل مشدود', '钢丝', 'She walks on a tightrope.'],
  ['straight line', 'n', 3, 'a line with no curves', 'خط مستقيم', '直线', 'Put the string in a straight line.'],
  ['backwards', 'adv', 3, 'in the direction behind you', 'إلى الخلف', '向后', 'Try walking backwards.'],
  ['medal', 'n', 3, 'a metal disc that you win in a competition', 'ميدالية', '奖牌', 'She won four gold medals.'],
  ['team', 'n', 3, 'a group of people who work or play together', 'فريق', '队伍', 'She was the youngest member of the team.'],
  ['routine', 'n', 3, 'a set of moves that a performer does in order', 'فقرة (سلسلة حركات)', '成套动作', 'Her routines were fast and exciting.'],
  ['move', 'n', 3, 'one action in a sport or dance', 'حركة', '动作', 'She performed a new move.'],
  ['competition', 'n', 3, 'an event where people try to win', 'مسابقة', '比赛', "They don't do this move in competitions."],
  ['train', 'v', 3, 'to prepare for a sport by practising', 'يتمرّن', '训练', 'She began to train for the Olympic team.'],
  ['perform', 'v', 3, 'to do something in front of an audience', 'يؤدّي عرضًا', '表演', 'She performed new moves in 1972.'],
  ['invent', 'v', 3, 'to make something for the first time', 'يبتكر', '发明；创造', 'She invented the Korbut Flip.'],
  ['member', 'n', 3, 'a person who belongs to a group', 'عضو (في مجموعة)', '成员', 'She was a member of the team.'],
  ['warm-up', 'n', 3, 'gentle exercise before sport or practice', 'إحماء', '热身', 'Add a warm-up to your schedule.'],
  ['stretch', 'v', 3, 'to make your arms, legs or body longer', 'يتمدّد', '伸展', 'Stretch your arms above your head.'],
  ['bend', 'v', 3, 'to move a part of your body so it is not straight', 'يثني', '弯曲', 'Bend your knees ten times.'],
  // ---- Unit 4: story and perseverance
  ['trapeze', 'n', 4, 'a bar on two ropes, high in the air, used by acrobats', 'أرجوحة بهلوانية', '高空秋千', 'They fly through the air on a trapeze.'],
  ['trampoline', 'n', 4, 'a frame with strong material that you jump on', 'ترامبولين', '蹦床', 'I trained on the trampoline first.'],
  ['stage', 'n', 4, 'the place where performers stand in a theatre', 'خشبة المسرح', '舞台', 'When can I go on stage?'],
  ['backflip', 'n', 4, 'a jump where your body turns backwards in the air', 'شقلبة خلفية', '后空翻', "I couldn't do a backflip."],
  ['dream', 'n', 4, 'something you want very much to happen', 'حلم', '梦想', 'I had one dream.'],
  ['afraid', 'adj', 4, 'feeling fear', 'خائف', '害怕的', 'I was afraid of the answer.'],
  ['ready', 'adj', 4, 'prepared for something', 'مستعدّ', '准备好的', "I didn't know if I was ready."],
  ['improve', 'v', 4, 'to get better', 'يتحسّن', '进步；提高', 'Slowly, her balance improved.'],
  ['support', 'n', 4, 'help and kindness when things are difficult', 'دعم', '支持', 'Yuri gave me support.'],
  ['hug', 'v', 4, 'to put your arms around someone', 'يعانق', '拥抱', 'He laughed and hugged me.'],
  ['perseverance', 'n', 4, 'continuing to try when something is difficult', 'المثابرة', '毅力', 'Perseverance is more important than talent.'],
  ['give up', 'v', 4, 'to stop trying', 'يستسلم', '放弃', "I didn't give up."],
  ['finally', 'adv', 4, 'after a long time', 'أخيرًا', '终于', 'Last month it finally happened.'],
  ['immediately', 'adv', 4, 'now, without waiting', 'فورًا', '立刻', 'I ran to find Yuri immediately.'],
  ['come true', 'v', 4, 'to really happen (a dream or wish)', 'يتحقّق', '实现', 'That is how my dream came true.'],
  ['audience', 'n', 4, 'the people who watch a show', 'الجمهور', '观众', 'The audience shouted for more.'],
  ['nervous', 'adj', 4, 'worried about something that is going to happen', 'متوتّر', '紧张的', 'I was nervous before the show.'],
  ['proud', 'adj', 4, 'pleased about something you did well', 'فخور', '自豪的', 'My father was proud of me.'],
  ['until', 'prep', 4, 'up to a time', 'حتى', '直到', 'We practised until dinner.'],
  ['practice makes perfect', 'saying', 4, 'if you do something many times, you become very good at it', 'الممارسة تصنع الإتقان', '熟能生巧', 'Practice makes perfect.']
];

