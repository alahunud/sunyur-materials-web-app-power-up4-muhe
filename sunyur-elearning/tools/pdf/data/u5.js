/* Homework sheets + lesson-plan fields, Week 5: Let's Make Colours. Answers are embedded (after "|", or as the 2nd element) so the key can be built from the same data. */
module.exports = [
{ id: '5.1', lesson: 'u5l1',
  hw: { title: 'Colours and the sea', sub: 'Colour and sea words · reading again',
    tasks: [
      { k: 'gap', t: 'Complete the sentences with the words in the box.', box: ['mix', 'mural', 'ocean', 'sand', 'seashell', 'starfish'],
        items: ['If you ___ red and yellow, you get orange.|mix', 'A ___ is a big picture painted on a wall.|mural', 'The ___ is a very large area of salt water.|ocean', 'A ___ has five arms and lives in the sea.|starfish', 'The beach is covered in soft yellow ___.|sand', 'I found a pretty ___ on the beach.|seashell'] },
      { k: 'tf', t: 'True or false? Read "Let\'s make colours!" again in the app.', items: [['There are three primary colours.', 'T'], ['You can make red by mixing yellow and blue.', 'F'], ['Red and yellow make orange.', 'T'], ['Colours next to each other on the wheel look strong and exciting.', 'F'], ['Artists put all the colours in a circle called a colour wheel.', 'T']] },
      { k: 'write', t: 'Look around you. Write three sentences about the colours you can see.', frame: 'There is a … · There are … · I have a … It is …', n: 3 },
      { k: 'think', head: 'Think it through.', txt: 'A designer says: "I only need three paints to make almost every colour." Is she right? Which three paints are they?', frame: 'I think she is right because …', n: 3 }
    ] },
  plan: { obj: ['Use eight colour and sea words: mix, mural, ocean, sand, seaweed, seashell, jellyfish, starfish', 'Predict what a text is about from its title', 'Read "Let\'s make colours!" and answer questions about it'],
    key: ['Words: mix, mural, ocean, sand, seaweed, seashell, jellyfish, starfish', 'Predicting: "I think the text is about …"'],
    think: 'Artists make almost every colour from only three paints. What does this tell us about good design: more is better, or less is better?',
    support: 'Look at the photo and the title together first. Use the translator for the sea words and let Murphy sketch each animal as he learns it.',
    exit: 'Say two sentences about a colour you can see now: "There is a … It is …"',
    stretch: 'Explain in two sentences why a mural is more fun to paint with a team than alone.' } },

{ id: '5.2', lesson: 'u5l2',
  hw: { title: 'Make it orange', sub: 'Primary and secondary colours · instructions',
    tasks: [
      { k: 'gap', t: 'Complete the sentences with the words in the box.', box: ['mix', 'primary', 'secondary', 'wheel', 'orange'],
        items: ['Red, yellow and blue are the ___ colours.|primary', 'Orange, green and purple are the ___ colours.|secondary', 'Red and yellow make ___.|orange', 'You can ___ blue and yellow to make green.|mix', 'The colour ___ shows how the colours fit together.|wheel'] },
      { k: 'match', t: 'Match the colours with the result.', pairs: [['Blue + yellow', 'green'], ['Red + blue', 'purple'], ['Red + yellow', 'orange'], ['Red + white', 'pink'], ['Blue + white', 'light blue']] },
      { k: 'order', t: 'Put the words in the right order to make an instruction.', items: [[['yellow', 'Add', 'paint', 'the', 'slowly'], 'Add the yellow paint slowly.'], [['put', 'First,', 'some', 'on', 'red', 'the', 'plate'], 'First, put some red on the plate.'], [['carefully', 'Mix', 'paint', 'the'], 'Mix the paint carefully.']] },
      { k: 'write', t: 'Write instructions: how do you make green paint? Use First, Then and Finally.', frame: 'First, … Then, … Finally, …', n: 3 }
    ] },
  plan: { obj: ['Name the primary and secondary colours and say what mixes make them', 'Follow and give simple instructions with First, Then, Next and Finally', 'Understand a short conversation about mixing paint'],
    key: ['Primary: red, yellow, blue · secondary: orange, green, purple', 'Instructions: Add … · Mix … · Be careful! · First, Then, Finally'],
    think: 'Screens use light and printers use ink. Why can the same poster look different on paper and on a screen? Does a designer need to check both?',
    support: 'Mix real paint or use the colour tool on a phone while Murphy listens. Give the frame: "First, … Then, … Finally, …"',
    exit: 'Tell your teacher how to make purple in three short instructions.',
    stretch: 'Read "Design note: light and ink" and say the difference between RGB and CMYK in your own words.' } },

{ id: '5.3', lesson: 'u5l3',
  hw: { title: 'Where is it?', sub: 'in · on · under · next to · a tidy desk',
    tasks: [
      { k: 'read', t: 'Read about Murphy\'s desk. Then answer the questions.', title: 'Murphy\'s desk', text: 'Murphy\'s desk is small but tidy. His laptop is on the desk, and a lamp is next to the laptop. There is a cup of tea next to the lamp. His sketchbook is in his bag, and the bag is under the desk. A pencil case is on the chair, and a poster of a starfish is on the wall.', qs: [['Where is the laptop?', 'On the desk.'], ['Where is the bag?', 'Under the desk.'], ['What is next to the lamp?', 'A cup of tea.'], ['Where is the sketchbook?', 'In the bag.']] },
      { k: 'choice', t: 'Choose the right word: in, on, under or next to.', opts: ['in', 'on', 'under', 'next to'],
        items: [['A fish swims ___ the ocean.', 'in'], ['A seashell is lying ___ the sand.', 'on'], ['A crab is hiding ___ a big rock.', 'under'], ['Two chairs are standing side by side: one chair is ___ the other.', 'next to']] },
      { k: 'draw', t: 'Draw your desk from above. Label four things with in, on, under or next to.', h: 42, cap: 'My desk' },
      { k: 'write', t: 'Write three sentences about your drawing.', frame: 'My … is on the … · There is a … next to the …', n: 3 }
    ] },
  plan: { obj: ['Say where things are with in, on, under and next to', 'Read a mural story and find where each animal is', 'Write three sentences about the place of things in a room'],
    key: ['Prepositions of place: in, on, under, next to', 'Where is the …? It is … the …'],
    think: 'A mural is painted for many people to see. What should a designer think about before painting something so big on a wall?',
    support: 'Use real objects: put a pen in, on, under and next to a book and say each sentence together. Use the translator for new words.',
    exit: 'Look at the room and say where two things are, with two different place words.',
    stretch: 'Describe the mural in the story from memory in four sentences, without looking at the text.' } },

{ id: '5.4', lesson: 'u5l4',
  hw: { title: 'What are you wearing?', sub: 'Clothes · I have / It\'s · capital letters and full stops',
    tasks: [
      { k: 'gap', t: 'Complete the sentences with the words in the box.', box: ['jacket', 'shorts', 'sneakers', 'T-shirt', 'hat', 'pants'],
        items: ['You wear ___ on your feet to run or play sport.|sneakers', 'It is cold, so put on a warm ___.|jacket', 'The sun is strong. A ___ keeps it off your face.|hat', 'In summer I wear ___ and a light shirt.|shorts', 'A ___ is a light shirt with short sleeves.|T-shirt', 'Jeans are a kind of ___.|pants'] },
      { k: 'fix', t: 'Correct each sentence: add capital letters and full stops.', items: [['omar has a blue jacket', 'Omar has a blue jacket.'], ['there is a hat on the table', 'There is a hat on the table.'], ['i have red sneakers', 'I have red sneakers.'], ['maya is wearing a green t-shirt', 'Maya is wearing a green T-shirt.']] },
      { k: 'write', t: 'What are you wearing today? Write three sentences.', frame: 'I have … · It is … · They are …', n: 3 },
      { k: 'think', head: 'Think it through.', txt: 'You design a costume for a clown who also juggles. Name two things the costume must have, and say why.', frame: 'The costume must … because …', n: 3 }
    ] },
  plan: { obj: ['Name six clothes words and describe what someone is wearing', 'Use I have, There is and It is to describe a costume', 'Start each sentence with a capital letter and end it with a full stop'],
    key: ['Clothes: jacket, shorts, sneakers, T-shirt, hat, pants', 'I have … · There\'s a … · It\'s …', 'Capital letter at the start · full stop at the end'],
    think: 'A costume has to look good and also work: you can move in it, and it is safe. Which is more important, and why?',
    support: 'Point to real clothes in the room and say the word. Let Murphy sketch the costume first and then describe it with the frame "I have … It is …".',
    exit: 'Write one correct sentence on a sticky note about what a friend is wearing.',
    stretch: 'Describe a costume for a night show and a costume for a day show. Explain the colour difference.' } },

{ id: '5.5', lesson: 'u5l5',
  hw: { title: 'My colour mix chart', sub: 'Editing · the Tour Book · a mixing chart',
    tasks: [
      { k: 'table', t: 'Complete the colour mix chart.', head: ['Colour 1', 'Colour 2', 'Makes'], rows: [['red', 'yellow', '___'], ['yellow', 'blue', '___'], ['blue', 'red', '___'], ['red', 'white', '___']], qs: [], key: ['orange', 'green', 'purple', 'pink'] },
      { k: 'fix', t: 'Edit the sentences: find the mistakes and write the correct sentence.', items: [['red and yellow make orange', 'Red and yellow make orange.'], ['The primary colours is red yellow and blue', 'The primary colours are red, yellow and blue.'], ['blue and yellow makes green', 'Blue and yellow make green.']] },
      { k: 'tick', t: 'Check your Tour Book page 1. Tick when it is true.', items: ['I say how to make orange, green and purple.', 'I name the primary colours and the secondary colours.', 'Every sentence starts with a capital letter and ends with a full stop.', 'I read my text aloud once.'] },
      { k: 'write', t: 'Write a label for your poster: which colours do you use, and why?', frame: 'We use … colours for … because …', n: 3 },
      { k: 'draw', t: 'Sketch your Colour Mix Chart: three circles (red, yellow, blue) that overlap. Label the colours where they meet.', h: 36, cap: 'My colour mix sketch' }
    ] },
  plan: { obj: ['Write a clear Colour Mix Chart text of four to six sentences', 'Edit a short text for capital letters, full stops and verb forms', 'Show what he knows in the Week 5 review and checkpoint'],
    key: ['Make: Red and yellow make orange', 'Primary and secondary colours · warm and cool colours', 'Editing: capital letters, full stops, are/make'],
    think: 'Which is a better chart for a reader: a long text or a short text with a picture? Why?',
    support: 'Let Murphy build the chart first (colours as small squares), then add one sentence under each. Give the model text from the app.',
    exit: 'Read your best sentence aloud and say which words you checked.',
    stretch: 'Add one sentence on warm and cool colours and which you use for the day show and the night show.' } }
];
