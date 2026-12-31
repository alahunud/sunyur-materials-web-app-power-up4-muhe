/* STARTER: sample games. A real course has seven groups of six thinking questions, five topics to argue about, twelve messages with a mistake and about 26 words with a photo. */

/* Think Lab: groups of questions that make the student think. They work like the questions in the lessons */
SY.think = [
  { cat: 'fact', tone: 'amber', title: L('Fact or opinion?', 'حقيقة أم رأي؟', '事实还是观点？'), items: [
    M('Which sentence is a FACT?', ['The sea is beautiful.', 'Sea water has salt in it.', 'Boats are boring.', 'Turtles are the best animals.'], 1, 'You can check a fact. An opinion says what somebody feels.', 'You can check that sea water has salt in it.'),
    M('Fact or opinion? "Diving is more exciting than sailing."', ['Fact', 'Opinion'], 1, 'Is there a test for "exciting"?', '"Exciting" is a feeling, so it is an opinion.')
  ] },
  { cat: 'reason', tone: 'verm', title: L('Strong or weak reason?', 'سبب قوي أم ضعيف؟', '理由有力还是薄弱？'), items: [
    M('Claim: "Never dive alone." Which reason is the strongest?', ['Because diving is fun.', 'Because a friend can help you if something goes wrong.', 'Because my brother says so.', 'Because the sea is blue.'], 1, 'A strong reason explains WHY.', 'A partner keeps you safe.', { lvl: 'B1' })
  ] }
];

/* Argument Builder: agree or disagree, then choose a claim, a reason and an example. The first of each three is the strong one */
SY.args = [
  { id: 't1', q: 'Should every child learn to swim at school?', pic: 'wave',
    agree: { claim: ['I think every child should learn to swim at school.', 'Swimming is a word.', 'Schools have doors.'], reason: ['Swimming can save your life.', 'Because I like blue.', 'Because everyone does it.'], ex: ['For example, a child who falls into a river can swim to the side.', 'For example, it is good.', 'For example, fish can swim.'] },
    disagree: { claim: ['I do not think every child should learn to swim at school.', 'Some schools are old.', 'Water is wet.'], reason: ['Many schools have no pool and not enough money.', 'Because it is boring.', 'Because I am tired.'], ex: ['For example, a small village school cannot pay for a pool and a teacher.', 'For example, it is bad.', 'For example, pools are blue.'] } }
];

/* Message Detective: one word in the text is wrong. text: words and full stops with a space between them; err: the place of the wrong word, counted from 0; fix: the right word first */
SY.detect = [
  { kind: 'notice', theme: 'teal', title: 'ON THE DECK', text: 'Please do not run . The deck are wet .', err: 7, fix: ['is', 'am', 'be'], why: 'The deck is one thing: the deck is wet.', hint: 'Is the deck one thing or two?' },
  { kind: 'message', theme: 'amber', title: 'From: Pablo', text: 'I bake two bread for you every morning .', err: 3, fix: ['loaves of bread', 'breads', 'a bread'], why: 'We cannot count bread, but we can count loaves: two loaves of bread.', hint: 'Can you count bread like apples?' },
  { kind: 'poster', theme: 'verm', title: 'LOST!', text: 'Has you seen my blue cap ? Please tell Captain Bea .', err: 0, fix: ['Have', 'Having', 'Is'], why: 'We say "Have you seen …?"', hint: 'Look at the first word. Who is "you"?', lvl: 'B1' }
];

/* photo and word: for Word Pairs and the Sprint. At least ten */
SY.pics = [['diver', 'diver'], ['reef', 'reef'], ['turtle', 'turtle'], ['lighthouse', 'lighthouse'], ['sail', 'sail'], ['sunset', 'sunset'], ['harbour', 'harbour'], ['map', 'map'], ['wave', 'wave'], ['dolphin3', 'dolphin'], ['journal', 'notebook'], ['diver2', 'camera']];
