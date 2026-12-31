/* STARTER: a sample week of worksheets and lesson plans. */

/* Week 1: Welcome Aboard. One entry for every lesson: hw = the homework sheet (one A4 page), plan = the teacher's lesson plan.
   Tasks (k): match, gap, choice, tf, fix, order, num, tick, write, read, table, draw, think. See lib.js. The first course has eight weeks of examples, u5.js to u12.js in its tools/pdf/data. */
module.exports = [
{ id: '1.1', lesson: 'u1l1',
  hw: { title: 'A day on the boat', sub: 'crew · captain · deck · cabin · dive · bake · reporter',
    tasks: [
      { k: 'match', t: 'Match each word with its meaning.', pairs: [['the captain', 'is in charge of the boat'], ['the crew', 'all the people who work on the boat'], ['the deck', 'the floor outside'], ['a cabin', 'a small room on a boat'], ['a reporter', 'finds and writes the news']] },
      { k: 'gap', t: 'Write the verb in the simple present.', items: ['Captain Bea ___ (wake) up before the sun.|wakes', 'Pablo ___ (bake) bread every morning.|bakes', 'Dr Park ___ (study) sea turtles.|studies', 'They ___ (have) dinner at seven.|have', 'Pablo ___ (not burn) the bread.|doesn\'t burn'] },
      { k: 'write', t: 'Write about your own morning. Use first, then and after that.', frame: 'First, I … · Then I … · After that, …', n: 3 },
      { k: 'think', head: 'Think it through.', txt: 'Everybody on the boat has a job. What happens if one person does not do it? Give one example.', frame: 'If the cook …, then …', n: 3 }
    ] },
  plan: { obj: ['Use eight words about life on a boat', 'Talk about daily routines with the simple present', 'Read "A day on the Blue Lantern" and find reasons in the text'],
    key: ['crew · captain · deck · cabin · dive · bake · reporter · at sea', 'She wakes up at … · He doesn\'t …'],
    think: 'Everybody on the boat has a job. Which job is the most important? Why?',
    support: 'Show a photo for each word first. Let Layla point, then say the word, then use it in a sentence.',
    exit: 'Say one thing you do every day and one thing you never do.',
    stretch: 'Write two more sentences about Pablo\'s day and give a reason with because.' } },

{ id: '1.2', lesson: 'u1l2',
  hw: { title: 'What can you see?', sub: 'there is · there are · next to · behind · under',
    tasks: [
      { k: 'choice', t: 'Choose there is or there are.', opts: ['There is', 'There are'], items: [['___ a lighthouse near the beach.', 'There is'], ['___ two boats behind the ship.', 'There are'], ['___ a lot of fish under the boat.', 'There are'], ['___ an old radio in the kitchen.', 'There is']] },
      { k: 'gap', t: 'Complete the radio call with the words in the box.', box: ['harbour', 'behind', 'under', 'engine', 'turtles'], items: ['Can you see the boats in the ___?|harbour', 'There is a big ship ___ them.|behind', 'Please stop the ___!|engine', 'There are three ___ in the water.|turtles', 'They are swimming ___ our boat.|under'] },
      { k: 'draw', t: 'Draw a small harbour: one lighthouse, two boats, one ship behind the boats and three turtles under the water.', h: 62, cap: 'My harbour' },
      { k: 'write', t: 'Describe your picture with there is and there are.', frame: 'There is … · There are …', n: 3 }
    ] },
  plan: { obj: ['Say what there is in a place and where it is', 'Understand a short radio call', 'Hear and say the difference between P and B'],
    key: ['harbour · lighthouse · turtle · engine · behind · next to', 'There is … · There are … · Is there …?'],
    think: 'Why does the captain stop the engine? What else can people do to protect turtles?',
    support: 'Hold a strip of paper in front of the mouth for P and B. Layla sees the difference before saying it.',
    exit: 'Name three things in this room with there is or there are.',
    stretch: 'Record a ten-second radio message about what you can see from your window.' } },

{ id: '1.3', lesson: 'u1l3',
  hw: { title: 'Logbook page 1', sub: 'Write, check and copy your page about one person',
    tasks: [
      { k: 'read', t: 'Read the model page. Then answer the questions.', title: 'Pablo, the cook', text: 'Pablo is the cook on the Blue Lantern. He gets up at five o\'clock every morning because he bakes the bread. There is an old radio in his kitchen. In the evening he sings on the deck.', qs: [['Why does Pablo get up at five?', 'Because he bakes the bread.'], ['What is there in his kitchen?', 'An old radio.'], ['Where does he sing?', 'On the deck.']] },
      { k: 'fix', t: 'Find the mistake in each sentence. Write the sentence again.', items: [['She wake up early every day.', 'She wakes up early every day.'], ['There is three maps on the table.', 'There are three maps on the table.'], ['He don\'t like big waves.', 'He doesn\'t like big waves.']] },
      { k: 'tick', t: 'Check your Logbook page. Tick each box when it is true.', items: ['I say who the person is.', 'I say what the person does every day.', 'I use there is or there are.', 'I give a reason with because.', 'Every sentence has a capital letter and a full stop.'] },
      { k: 'write', t: 'Write your last sentence again and make it better. Add one detail.', frame: 'I like this person because …', n: 2 }
    ] },
  plan: { obj: ['Write one clear page about a person', 'Check a text with a list of five points', 'Read the page aloud slowly and clearly'],
    key: ['every day · always · never · because', 'He is … · He always … · I like him because …'],
    think: 'What makes a page about a person interesting: big facts or small details?',
    support: 'Let Layla say each sentence before writing it. Fill in the plan table together.',
    exit: 'Read your best sentence aloud. Say why it is the best.',
    stretch: 'Write the same page as if you were the person: I am …' } }
];
