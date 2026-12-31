/* STARTER: a small sample level test. A real one asks about 32 questions in 15 minutes. Give every pool two or three times as many as one test takes, and write two texts and two dialogues: then a second test is a new one. */

/* THE LEVEL TEST. Every question has a lvl (now or goal, as in SY.course) and no hint.
   pick: how many questions of each level one test takes from the pool. A pool larger than that gives a new test each time. */
SY.dialogues.t1_call = {
  title: 'A phone call to the diving club',
  cast: { C: ['Caller', 'm'], R: ['Receptionist', 'f'] },
  lines: [
    ['C', 'Hello. I would like to join the beginners\' class. When is it?'],
    ['R', 'Good morning. The beginners\' class is on Saturday at half past nine.'],
    ['C', 'Do I have to bring anything?'],
    ['R', 'Bring a towel and a bottle of water. We have everything else here.'],
    ['C', 'Great. How much is it?'],
    ['R', 'The first class is free. After that, it is twelve dollars a class.']
  ]
};
SY.test = {
  minutes: 15,
  /* min: the per cent a student needs. The two highest bands also need enough goal-level answers right */
  bands: [{ id: 'b0', min: 0, label: 'Pre-A2', cefr: 'A1' }, { id: 'b1', min: 30, label: 'A2', cefr: 'A2' }, { id: 'b2', min: 50, label: 'A2+', cefr: 'A2+' }, { id: 'b3', min: 65, label: 'B1', cefr: 'B1' }, { id: 'b4', min: 82, label: 'B1+', cefr: 'B1+' }],
  sections: [
    { key: 'vocab', pick: { A2: 3, B1: 1 }, pool: [
      M('A small room on a boat is a ___.', ['cabin', 'harbour', 'engine', 'crew'], 0, '', 'cabin', { lvl: 'A2' }),
      M('People who work on a boat are the ___.', ['deck', 'crew', 'wave', 'map'], 1, '', 'crew', { lvl: 'A2' }),
      M('The opposite of "loud" is ___.', ['early', 'deep', 'quiet', 'round'], 2, '', 'quiet', { lvl: 'A2' }),
      M('She works a lot and she wants to finish. She is ___.', ['hard-working', 'careless', 'bored', 'rude'], 0, '', 'hard-working', { lvl: 'B1' })
    ] },
    { key: 'grammar', pick: { A2: 3, B1: 2 }, pool: [
      G('He ___ up at five every day. (get)', ['gets'], '', 'gets', { lvl: 'A2' }),
      M('___ there any boats in the harbour?', ['Is', 'Are', 'Do', 'Has'], 1, '', 'Are', { lvl: 'A2' }),
      M('She ___ like coffee.', ["don't", "doesn't", "isn't", 'no'], 1, '', "doesn't", { lvl: 'A2' }),
      M('We stayed at home ___ the weather was bad.', ['so', 'but', 'because', 'although'], 2, '', 'because', { lvl: 'B1' }),
      O('Have you ever been on a boat?', '', 'Have you ever been on a boat?', { lvl: 'B1' })
    ] },
    { key: 'reading', forms: [
      { title: 'The lighthouse family', paras: [
          'Mina and her parents live in a lighthouse. It stands on a small island, and there are no other houses near it.',
          'Every morning a boat takes Mina to school. The trip takes forty minutes, so she does her homework on the boat. When the sea is too rough, she stays at home and has her lessons online.',
          'Is it a lonely life? "Sometimes," says Mina. "But I know the name of every bird on the island, and my friends think that I live in a castle."'
        ], items: [
          M('Where does Mina live?', ['In a castle', 'In a lighthouse', 'On a boat', 'In a school'], 1, '', 'in a lighthouse', { lvl: 'A2' }),
          TF('There are many houses on the island.', 'F', '', 'There are no other houses near it.', { lvl: 'A2' }),
          S('How long is the trip to school?', [['forty', '40']], 'Forty minutes.', '', 'forty minutes', { lvl: 'A2' }),
          M('Why does Mina sometimes have lessons online?', ['Because she is lonely.', 'Because the boat cannot travel.', 'Because school is closed on Monday.', 'Because she likes birds.'], 1, '', 'The sea is too rough for the boat.', { lvl: 'B1' })
        ] }
    ] },
    { key: 'listening', forms: [
      { clips: [
        { id: 'd:t1_call', items: [
          M('Which clock shows the time of the class?', ['9:30', '8:30', '9:15', '10:30'], 0, '', 'half past nine', { oc: true, lvl: 'A2' }),
          G('Bring a towel and a bottle of ___.', ['water'], '', 'water', { lvl: 'A2' }),
          M('How much does the caller pay for two classes?', ['Nothing', 'Twelve dollars', 'Twenty-four dollars', 'Two dollars'], 1, '', 'The first class is free, so two classes cost twelve dollars.', { lvl: 'B1' })
        ] }
      ] }
    ] },
    { key: 'writing', pick: { A2: 1, B1: 1 }, pool: [
      S('Answer in a full sentence: What time do you usually get up?', [], 'I usually get up at seven o\'clock.', '', 'I (usually) get up at + time', { lvl: 'A2', re: ['^i\\s+(usually\\s+|always\\s+|often\\s+)?(get|wake)\\s+up\\s+at\\s+\\S+'] }),
      S('Complete with your own idea (at least three words): I like the sea because …', [], '… it is quiet in the morning.', '', 'because + a full reason', { lvl: 'B1', re: ['^\\S+(\\s+\\S+){2,}'] })
    ] }
  ]
};
