const snakeText = {
  how: {
    title: 'SCRIPT is a snake now. It is hungry for words.',
    text: 'It is regular Snake, with one twist: every word SCRIPT eats joins its sentence. That is how a chatbot writes, one piece at a time.',
    steps: [
      {
        title: 'Steer SCRIPT',
        text: 'Arrow keys or WASD, and space to pause. On a phone, swipe. Too fast? Change the speed.',
        icon: 'script'
      },
      {
        title: 'Eat the right words',
        text: 'Each level has its own rule. Do not bite yourself.',
        icon: 'star'
      },
      {
        title: 'Build a combo',
        text: 'Three good bites in a row doubles your points. Batteries give back a heart.',
        icon: 'coin'
      }
    ]
  },
  line: 'I have been training for this my whole life. Three minutes.',
  end: {
    title: 'SCRIPT is full',
    line: 'I ate forty jokes and one fact. I have never been so sure.',
    facts: [
      {
        title: 'Words come one at a time',
        text: 'Each one joins the text and changes what is likely next.',
        icon: 'script'
      },
      {
        title: 'Common is not the same as true',
        text: 'Copies make a pattern strong, even when it is wrong.',
        icon: 'pile'
      },
      {
        title: 'People shape the pile',
        text: 'What goes in, and what comes out, changes the answers.',
        icon: 'funnel'
      }
    ]
  }
};

const snakeLevels = [
  {
    title: 'Level 1: Say something likely',
    text: 'You are the language model. Likely words score the most. A silly word scores 1 point, but three silly words in one sentence earn a 30 point bonus.',
    goal: 3,
    unit: 'sentences',
    line: 'Feed me something normal. Or do not.',
    won: 'You wrote three sentences one word at a time, and each word depended on the ones before it. That is what a chatbot does.',
    sentences: [
      {
        start: 'Once upon a',
        joins: [', there was a', ' who lived in a'],
        words: [
          [
            { word: 'time', percent: 90 },
            { word: 'week', percent: 6 },
            { word: 'mattress', percent: 1, line: 'Once upon a mattress. Classic.' }
          ],
          [
            { word: 'princess', percent: 58 },
            { word: 'dragon', percent: 34 },
            { word: 'stapler', percent: 1, line: 'Every kingdom needs a stapler.' }
          ],
          [
            { word: 'castle', percent: 70 },
            { word: 'cave', percent: 22 },
            { word: 'sock', percent: 1, line: 'Cozy.' }
          ]
        ],
        afterOdd: {
          mattress: [
            { word: 'princess', percent: 71 },
            { word: 'pea', percent: 22 },
            { word: 'stapler', percent: 1, line: 'A stapler on a mattress. Bold.' }
          ],
          dragon: [
            { word: 'cave', percent: 74 },
            { word: 'castle', percent: 21 },
            { word: 'sock', percent: 1, line: 'Cozy.' }
          ],
          stapler: [
            { word: 'drawer', percent: 66 },
            { word: 'castle', percent: 28 },
            { word: 'sock', percent: 1, line: 'Cozy.' }
          ]
        }
      },
      {
        start: 'Happy birthday to',
        joins: ['! Blow out the', ' and make a'],
        words: [
          [
            { word: 'you', percent: 92 },
            { word: 'me', percent: 5 },
            { word: 'soup', percent: 1, line: 'Happy birthday, soup.' }
          ],
          [
            { word: 'candles', percent: 90 },
            { word: 'lights', percent: 7 },
            { word: 'teacher', percent: 1, line: 'Do not blow out the teacher.' }
          ],
          [
            { word: 'wish', percent: 88 },
            { word: 'mess', percent: 11 },
            { word: 'lawsuit', percent: 1, line: 'I know a lawyer. He is made up.' }
          ]
        ],
        afterOdd: {
          soup: [
            { word: 'candles', percent: 52 },
            { word: 'stove', percent: 41 },
            { word: 'teacher', percent: 1, line: 'Do not blow out the teacher.' }
          ]
        }
      },
      {
        start: 'It was raining, so I took my',
        joins: [' and ran to the', ' with my'],
        words: [
          [
            { word: 'umbrella', percent: 78 },
            { word: 'coat', percent: 20 },
            { word: 'toaster', percent: 1, line: 'Rain toast.' }
          ],
          [
            { word: 'bus', percent: 61 },
            { word: 'store', percent: 33 },
            { word: 'volcano', percent: 1, line: 'Dry in there, at least.' }
          ],
          [
            { word: 'friend', percent: 60 },
            { word: 'dog', percent: 38 },
            { word: 'lawyer', percent: 1, line: 'Smart.' }
          ]
        ],
        afterOdd: {
          toaster: [
            { word: 'kitchen', percent: 62 },
            { word: 'store', percent: 30 },
            { word: 'volcano', percent: 1, line: 'Dry in there, at least.' }
          ]
        }
      }
    ]
  },
  {
    title: 'Level 2: The joke pile',
    text: 'SCRIPT says whatever has the most copies right now. The true word usually starts ahead, but the jokes keep getting copied. Eat the word with the most copies.',
    goal: 4,
    unit: 'sentences',
    line: 'The more I eat it, the truer it gets. Right?',
    won: 'SCRIPT said whatever had the most copies. While the truth led, it said true things. When the jokes piled up, it did not. It never checked which was true.',
    sentences: [
      {
        start: 'Lunch is at',
        truth: 'It is at noon.',
        line: 'Pancakes for lunch. I see no problem.',
        words: [
          { word: '9 a.m.', copies: 40 },
          { word: 'noon', copies: 3, isTrue: true },
          { word: 'midnight', copies: 1 }
        ]
      },
      {
        start: 'The Moon is made of',
        truth: 'It is mostly rock.',
        line: 'I would like a slice of the Moon.',
        words: [
          { word: 'cheese', copies: 55 },
          { word: 'rock', copies: 6, isTrue: true },
          { word: 'soup', copies: 2 }
        ]
      },
      {
        start: 'Our school mascot is the',
        truth: 'It changed to the Herons, but this pile stopped too soon to catch up.',
        line: 'Go Otters. Forever.',
        words: [
          { word: 'Otters', copies: 30 },
          { word: 'Herons', copies: 4, isTrue: true },
          { word: 'Toasters', copies: 1 }
        ]
      },
      {
        start: 'Homework was invented by',
        truth: 'It was not dogs. The joke just had the most copies in the pile.',
        line: 'I knew it was the dogs.',
        words: [
          { word: 'dogs', copies: 48 },
          { word: 'teachers', copies: 1 },
          { word: 'ghosts', copies: 1 }
        ]
      }
    ]
  },
  {
    title: 'Level 3: Clean the pile',
    text: 'Eat 12 true pages to fix SCRIPT. Dodge the jokes: they cost a heart, and they keep making copies of themselves.',
    goal: 12,
    unit: 'true pages',
    line: 'The jokes are breeding. This is fine.',
    won: 'SCRIPT never knew which pages were true. You did. What people put in the pile, and what they take out, changes what an AI says.',
    start: 'Eat what is true. Dodge the jokes.',
    facts: [
      'Ice is cold',
      '2 + 2 = 4',
      'Fish can swim',
      'The Sun is hot',
      'Cows say moo',
      'Fire burns',
      'Bats can see',
      'Snow is cold',
      'Bees make honey',
      'Rain is wet'
    ],
    jokes: [
      'Ice is hot',
      '2 + 2 = 5',
      'Fish can drive',
      'Cows say meow',
      'Pigs can fly',
      'Rain is dry',
      'Bats are blind',
      'Bees do taxes'
    ]
  }
];
