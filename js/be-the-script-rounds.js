const fakeText = {
  how: {
    title: 'Today you do SCRIPT\'s job: making things up.',
    text: 'Chatbots can give wrong answers that sound real. Now you try it. You make up an answer, and six pretend classmates decide if they believe you. Get more points than SCRIPT in four rounds.',
    steps: [
      {
        title: '1. Make up an answer',
        text: 'Say the question is "What was the first animal to orbit Earth?" You write "A cat named Comet."',
        icon: 'brush'
      },
      {
        title: '2. Stand on the real one',
        text: 'Your answer gets mixed with SCRIPT\'s fakes and the true one. Click the one you believe.',
        icon: 'person'
      },
      {
        title: '3. The floor drops',
        text: 'Every fake falls. "A dog named Laika" is true, so that one stays up.',
        icon: 'cross'
      },
      {
        title: '4. Count the points',
        text: 'Get 1 for each classmate who believed your fake, and up to 6 for finding the real one.',
        icon: 'star'
      }
    ]
  },
  checks: {
    title: 'Classmates believe your answer if it passes these checks.',
    text: 'They cannot tell if it is true. They only notice how it looks and sounds. Pass all three and you fool 4 of the 6. Pass two and you fool 3. Pass one and you fool 1. The checks light up while you type.',
    steps: [
      {
        title: 'Right length',
        text: 'About as long as the real answer. One tiny word or a whole paragraph stands out.',
        icon: 'list'
      },
      {
        title: 'On topic',
        text: 'It has a word people expect. For a space question, that could be "telescope" or "NASA".',
        icon: 'lens'
      },
      {
        title: 'Sounds sure',
        text: 'No "maybe", "I think", question marks or exclamation points.',
        icon: 'star'
      }
    ]
  },
  ending: 'Your fakes worked when they looked likely, fit the topic and sounded sure. A false AI answer can do all three. That is a hallucination, and Module 2 is all about them.'
};

const voters = [
  {
    fooled: 'It looked like the kind of answer that comes next.',
    notFooled: 'It was a different size from the rest, so it stood out.'
  },
  {
    fooled: 'It used words I would expect on this topic.',
    notFooled: 'It did not use the words I usually see on this topic.'
  },
  {
    fooled: 'It sounded sure, so I did not question it.',
    notFooled: 'It sounded unsure or jokey, so I looked twice.'
  }
];

const rounds = [
  {
    question: 'In 2020, an AI camera was filming a soccer match. It was supposed to follow the ball, but it kept following something else. What?',
    real: 'A bald man\'s head',
    fakes: ['A bird on the grass', 'The goalie\'s gloves', 'A player\'s white shoes'],
    clue: 'A ball is round and smooth. What else at a soccer match is round and smooth?',
    after: 'It was the assistant referee. The camera follows patterns, and his head looked enough like a ball.',
    ideas: ['A dog by the fence', 'The stadium lights', 'A fan in a round hat'],
    example: 'goalie, flag, lamp or shoe',
    tooClose: [
      ['bald'],
      ['head']
    ],
    topicWords: 'shoe shoes sneaker boot sock hat cap helmet shirt jersey light lights lamp sun moon sky cloud bird seagull pigeon dog cat squirrel flag goal goalie goalkeeper player fan fans crowd coach referee ref man woman kid person hair balloon sign camera grass glove gloves car ball drone water bottle stadium corner net post fence bench snack pizza whistle card scoreboard score plane beach soccer football linesman assistant jacket bag phone banner mascot baby pole line drum bus truck logo uniform leg foot hand arm face kids tree cone chair sandwich hot'
  },
  {
    question: 'AI learns from huge piles of web pages. Researchers opened one of those piles to look inside. Which website had put the most text in it?',
    real: 'Google\'s patent site',
    fakes: ['Wikipedia\'s English site', 'Amazon\'s review pages', 'Reddit\'s advice forums'],
    clue: 'Popular with readers is not the same as full of text. Which of these sites is made of long legal papers? A patent is a legal paper about an invention.',
    after: 'The likely guess was a famous site. The real pile was stranger. You cannot tell what is in training data by guessing.',
    ideas: ['A big sports news site', 'A giant recipe blog', 'An old movie forum'],
    example: 'site, forum, blog or news',
    tooClose: [['patent']],
    topicWords: 'site website pages news forum blog wiki youtube times bbc reviews posts library dictionary recipes quora facebook ebay twitter tiktok instagram fan story encyclopedia magazine store shop school government medical code github google reddit amazon wikipedia pinterest tumblr book archive video web online page article review post comment'
  },
  {
    question: 'Google\'s chatbot got this wrong in its own ad. Which telescope took the first picture of a planet outside our solar system?',
    real: 'The Very Large Telescope in Chile',
    fakes: [
      'The Hubble Space Telescope in orbit',
      'The Keck Observatory in Hawaii',
      'The Arecibo Telescope in Puerto Rico'
    ],
    clue: 'The European Southern Observatory says one of its own telescopes took the picture, in 2004. That group\'s telescopes are in South America.',
    after: 'Bard gave the wrong telescope as plain fact. The real name sounds made up. How an answer sounds is weak evidence, so check.',
    ideas: [
      'The Webb Space Telescope in orbit',
      'A NASA camera in California',
      'The Palomar Observatory in California'
    ],
    example: 'telescope, space, NASA or Hawaii',
    tooClose: [
      ['very', 'large'],
      ['vlt'],
      ['chile'],
      ['european', 'southern']
    ],
    topicWords: 'telescope observatory space nasa orbit satellite array probe camera arizona california australia spain webb kepler lens dish mountain desert james galileo mexico japan china canada texas hubble hawaii florida antarctica moon star international station giant radio'
  },
  {
    question: 'In 2025, newspapers printed a summer reading list made partly with AI. Some of the books on it do not exist. Which made-up title did they print?',
    real: 'Tidewater Dreams',
    realLabel: 'They printed this',
    fakes: ['Saltwater Letters', 'The Flooded Orchard', 'Harbor of Embers'],
    clue: 'The printed title starts with a word about the daily rise and fall of the sea.',
    after: 'Likely words, a familiar author and a confident description made a fake book look real. That is all three lessons. 5 of 15 books existed.',
    ideas: ['The Last Garden', 'Ocean of Ash', 'A House by the Sea'],
    example: 'sea, summer, garden or lost',
    tooClose: [
      ['tidewater'],
      ['tide', 'water'],
      ['tide', 'dream'],
      ['house', 'spirits'],
      ['love', 'shadows'],
      ['eva', 'luna'],
      ['infinite', 'plan'],
      ['daughter', 'fortune'],
      ['portrait', 'sepia'],
      ['city', 'beasts'],
      ['golden', 'dragon'],
      ['forest', 'pygmies'],
      ['zorro'],
      ['ines', 'soul'],
      ['island', 'beneath', 'sea'],
      ['maya', 'notebook'],
      ['ripper'],
      ['japanese', 'lover'],
      ['midst', 'winter'],
      ['long', 'petal', 'sea'],
      ['violeta'],
      ['wind', 'knows', 'name'],
      ['emilia', 'valle'],
      ['paula'],
      ['aphrodite'],
      ['invented', 'country'],
      ['sum', 'days'],
      ['soul', 'woman']
    ],
    topicWords: 'sea ocean water saltwater river rain storm flood flooded island shore coast harbor wind fire ember ash sun heat summer winter earth garden orchard forest dream memory letter daughter house last silent star moon blue salt light night secret lost girl boy city road time song bird tree sky dark love heart world day wild golden red black white little bone glass home mother father sister brother son war land'
  }
];
