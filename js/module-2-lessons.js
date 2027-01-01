const lessons = [
  {
    title: 'What a hallucination is',
    takeaway: 'A hallucination is an AI answer that sounds believable but is false or made up. Look for the claims inside an answer, because each one can be right or wrong by itself.',
    screens: [
      {
        type: 'map',
        title: 'Welcome to Hallucinations',
        lead: 'In Module 1 you saw why a chatbot can sound sure and still be wrong. So how do you know when to believe it?',
        text: 'That is this whole module. You will learn what a made-up answer looks like, why it happens, and how to check. SCRIPT will be making things up the entire time. It is not even trying to hide it.',
        steps: [
          { title: 'Lesson 1', text: 'The problem: what a hallucination is' },
          { title: 'Lesson 2', text: 'The fake source: why AI invents things that look real' },
          { title: 'Lesson 3', text: 'The check: how to find out for yourself' },
          { title: 'Two games and a quiz', text: 'Solitaire in the middle, a ghost hunt near the end' }
        ],
        free: true,
        line: 'Everything I say in this module is true. Including that.'
      },
      {
        type: 'spot',
        title: 'One of these is fake',
        intro: 'Three of these are true. One is made up. Tap the one you think is fake, then open every card.',
        cards: [
          {
            text: 'Wombat poop is shaped like cubes.',
            why: 'True. Scientists have even studied how it happens.'
          },
          {
            text: 'Scotland\'s national animal is the unicorn.',
            why: 'True. It has been a Scottish symbol for hundreds of years.'
          },
          {
            text: 'The first phone call was made from the Eiffel Tower.',
            why: 'Made up. The first call was in Boston in 1876. The tower opened in 1889.',
            fake: true
          },
          {
            text: 'Sharks are older than trees.',
            why: 'True. Early sharks came tens of millions of years before the first trees.'
          }
        ],
        after: 'The true ones sound weirder than the fake one. So "that sounds normal" is not a good test. You need something better, and you are about to get it.',
        line: 'I made that call. It was long distance.'
      },
      {
        type: 'map',
        title: 'Where this lesson goes',
        lead: 'What exactly goes wrong when a chatbot makes something up?',
        text: 'First we name the problem. Then you learn to pull an answer apart, so you can see which piece is broken.',
        steps: [
          { title: 'The name', text: 'What counts as a hallucination, and what does not.' },
          { title: 'The pieces', text: 'One answer can hold true and false claims together.' },
          { title: 'The real world', text: 'It has fooled people whose job is to check.' }
        ],
        line: 'Nothing goes wrong. Next lesson.'
      },
      {
        type: 'read',
        title: 'What is a hallucination?',
        lead: 'A hallucination is an AI answer that sounds believable but is false or made up.',
        text: 'Plenty of AI answers are fine. But one can be a whole fake story, or have one small wrong detail, like a date, a name or a quote. That is why it is easy to miss.',
        word: { name: 'hallucination', means: 'An AI answer that sounds believable but is false or made up.' },
        figure: {
          type: 'pairs',
          title: 'You ask: "Who made the first phone call?"',
          items: [
            { title: 'Good answer', text: 'Alexander Graham Bell, in 1876.', icon: 'check' },
            { title: 'Hallucination', text: 'Alexander Graham Bell, from the Eiffel Tower.', icon: 'cross' }
          ]
        },
        foot: 'Made-up AI answers.',
        line: 'It is not made up. It is a surprise fact.'
      },
      {
        type: 'gut',
        title: 'Trust your first guess?',
        intro: 'Six quick claims. Right or wrong? Go fast and see how your first guess does.',
        items: [
          {
            text: 'Venus is hotter than Mercury.',
            isTrue: true,
            why: 'True. Mercury is closer to the Sun, but the thick air on Venus traps heat.'
          },
          {
            text: 'You can easily see the Great Wall of China from the Moon.',
            isTrue: false,
            why: 'False. From the Moon, you cannot see it without help.'
          },
          {
            text: 'To a plant scientist, a banana is a berry.',
            isTrue: true,
            why: 'True. And a strawberry is not one.'
          },
          {
            text: 'Lightning never strikes the same place twice.',
            isTrue: false,
            why: 'False. Tall buildings get hit many times.'
          },
          { text: 'Sharks are a kind of mammal.', isTrue: false, why: 'False. Sharks are fish.' },
          {
            text: 'An octopus has three hearts.',
            isTrue: true,
            why: 'True. Two of them push blood through the gills.'
          }
        ],
        line: 'My gut is a fan. It says yes to everything.'
      },
      {
        type: 'read',
        title: 'It is not lying',
        lead: 'A lie means someone knows the truth and hides it. A chatbot is not doing that.',
        text: 'It builds text that is likely to come next. Nothing in that step checks if the text is true. So the true parts and the made-up parts come out the same way, in the same voice.',
        figure: {
          type: 'flow',
          items: [
            { title: 'Your question', text: 'goes in', icon: 'person' },
            { title: 'Likely text', text: 'comes out, one piece at a time', icon: 'dice' },
            { title: 'True or false?', text: 'that check is up to you', icon: 'lens' }
          ]
        },
        line: 'See? Not a liar. Just wrong, with confidence.'
      },
      {
        type: 'read',
        title: 'Three ways to be wrong',
        lead: 'Not every bad answer is a hallucination. An answer can also be out of date or one-sided.',
        text: 'Knowing which kind you have tells you how to fix it. A made-up part has to go. An old answer needs newer facts. A one-sided answer needs the rest of the story.',
        word: { name: 'one-sided', means: 'True as far as it goes, but it leaves out something important.' },
        figure: {
          type: 'pairs',
          items: [
            { title: 'Made up', text: 'It never happened, or it does not exist.', icon: 'cross' },
            { title: 'Out of date', text: 'It used to be true. Now it is not.', icon: 'calendar' },
            { title: 'One-sided', text: 'It leaves out something important.', icon: 'list' }
          ]
        },
        line: 'I can do all three at once. Watch.'
      },
      {
        type: 'match',
        title: 'What went wrong?',
        intro: 'Each answer has one problem. Which kind is it?',
        groups: ['Made up', 'Out of date', 'One-sided'],
        hints: [
          'Made up means it was never true. Was this ever true?',
          'Out of date means it used to be true. Did it change?',
          'One-sided means something is missing. What did it leave out?'
        ],
        items: [
          {
            text: 'SCRIPT says your school\'s principal is Ms. Reyes. She retired last June.',
            group: 1,
            why: 'It was true once. Now it is old.',
            icon: 'calendar'
          },
          {
            text: 'SCRIPT quotes a speech by a mayor. The mayor never gave that speech.',
            group: 0,
            why: 'The speech does not exist. That is a hallucination.',
            icon: 'person'
          },
          {
            text: 'You ask if you should get a dog. SCRIPT lists six good things and zero hard things.',
            group: 2,
            why: 'Nothing on the list is false. It just left out half the answer.',
            icon: 'list'
          },
          {
            text: 'SCRIPT recommends a book by a real author. The author never wrote it.',
            group: 0,
            why: 'Real person, fake book. That mix is what makes it believable.',
            icon: 'book'
          }
        ],
        foot: 'Made-up examples.',
        line: 'Six good things. The dog paid me.'
      },
      {
        type: 'read',
        title: 'An answer is a stack of claims',
        lead: 'A claim is one statement that can be true or false. Most answers have several.',
        text: 'If you ask "is this answer right?" you get stuck. If you ask "is this one claim right?" you can go look. So the first move is to pull the answer apart.',
        word: { name: 'claim', means: 'One statement that can be checked and found true or false.' },
        figure: {
          type: 'flow',
          items: [
            { title: 'The answer', text: 'one smooth paragraph', icon: 'list' },
            { title: 'Pull it apart', text: 'one claim at a time', icon: 'lens' },
            { title: 'Now you can check', text: 'each claim, by itself', icon: 'check' }
          ]
        },
        line: 'Please do not take me apart. I am ticklish.'
      },
      {
        type: 'demo',
        title: 'Watch an answer come apart',
        intro: 'SCRIPT wrote one sentence about the Eiffel Tower. Tap through and see how many claims are hiding in it.',
        steps: [
          {
            title: 'The answer',
            text: 'It reads like one fact. It is really four.',
            sentence: 'The Eiffel Tower, built in Paris for the 1889 World\'s Fair, was moved to Lyon in 1925.'
          },
          {
            title: 'Claim 1: where',
            text: 'It was built in Paris. True, and easy to look up.',
            sentence: 'Built in Paris',
            chat: [{ from: 'event', text: 'True' }]
          },
          {
            title: 'Claim 2: why',
            text: 'It was built for a World\'s Fair. Also true.',
            sentence: 'Built for the World\'s Fair',
            chat: [{ from: 'event', text: 'True' }]
          },
          {
            title: 'Claim 3: when',
            text: 'The fair was in 1889. True again. By now it feels safe to trust the rest.',
            sentence: 'The fair was in 1889',
            chat: [{ from: 'event', text: 'True' }]
          },
          {
            title: 'Claim 4: the move',
            text: 'It moved to Lyon in 1925. False. It has stood in Paris the whole time.',
            sentence: 'Moved to Lyon in 1925',
            chat: [{ from: 'event', text: 'Made up' }]
          }
        ],
        after: 'Three true claims made the fourth one feel true. That is how hallucinations get past people. Being right about one thing does not make the next thing right.',
        line: 'I carried it to Lyon myself. My back still hurts.'
      },
      {
        type: 'pick',
        title: 'Which one can you check?',
        intro: 'Some sentences are claims. Some are just opinions or filler. You can only check a claim.',
        question: 'SCRIPT wrote three sentences about pizza. Which one could you look up?',
        options: [
          {
            text: 'Pizza is honestly the best food ever.',
            why: 'That is an opinion. Nobody can prove it, even if they are right.'
          },
          {
            text: 'The first pizza shop in the US opened in New York in 1905.',
            right: true,
            why: 'Yes. A place, an event and a year. Look it up and you will find that historians still argue about it.'
          },
          {
            text: 'There is so much to love about pizza!',
            why: 'That sentence says nothing you could look up. It is filler.'
          }
        ],
        line: 'Pizza was invented by a circle.'
      },
      {
        type: 'chat',
        title: 'You are the editor',
        intro: 'You work at a newspaper. A writer hands in a summer reading list. The authors are famous. The books sound great.',
        start: 'a',
        scenes: {
          a: {
            add: [{ from: 'event', text: '15 books. Real, famous authors. Nice descriptions.' }],
            question: 'This book list prints tonight. What do you do?',
            options: [
              { text: 'Print it. The authors are real', next: 'print' },
              { text: 'Look up each book title', next: 'look' }
            ]
          },
          print: {
            add: [{ from: 'event', text: 'Readers write in. The library has never heard of these books.' }],
            question: 'Readers cannot find some of the books. Now what?',
            options: [
              { text: 'Tell readers what happened', next: 'own' },
              { text: 'Hope nobody else notices', next: 'hide' }
            ]
          },
          look: {
            add: [{ from: 'event', text: 'You search the titles. 10 of the 15 do not exist.' }],
            ending: 'You caught it. Real authors, fake books. One search per title was all it took.'
          },
          own: {
            add: [{ from: 'event', text: 'You say the list was wrong and explain how it got in.' }],
            ending: 'Good move. But the list was already printed. In the real story behind this, it ran in big newspapers.',
            trusted: true
          },
          hide: {
            add: [{ from: 'event', text: 'Everyone notices. It is on the news by morning.' }],
            ending: 'In the real story behind this, it ended up on national news.'
          }
        },
        foot: 'Your choices are made up. The story behind this is real.',
        line: 'I loved book 9. I was the only one who read it.'
      },
      {
        type: 'read',
        title: 'That really happened',
        lead: 'In May 2025, big newspapers printed a summer reading list. Only 5 of the 15 books were real.',
        text: 'A writer had used AI for part of the list and did not check it. The made-up books were credited to real authors, with believable descriptions. The Chicago Sun-Times was one of the papers that ran it.',
        figure: {
          type: 'bars',
          title: 'Books on the list',
          items: [
            { word: 'Made up', percent: 67 },
            { word: 'Real', percent: 33 }
          ],
          caption: '10 of 15 were made up. That is about 67%. Reported by NPR.'
        },
        line: 'Five real ones! That is a passing grade somewhere.'
      },
      {
        type: 'fill',
        title: 'Fix SCRIPT\'s notes',
        intro: 'SCRIPT dropped four words. Tap them back in, in order. Two do not belong.',
        text: 'An AI answer that sounds believable but is false is a {hallucination}. It is not a lie, because the chatbot builds {likely} text and does not check if it is true. To test an answer, pull it apart into {claims}. An answer that used to be true is {out of date}.',
        extra: ['napkins', 'delicious'],
        after: 'That is the problem, in four sentences.',
        line: 'An AI answer that sounds believable is a napkin.'
      },
      {
        type: 'boss',
        title: 'Boss fight: drain SCRIPT',
        intro: 'Answer the question, or tap the one word that makes SCRIPT\'s sentence false. No timer. A miss costs nothing.',
        questions: [
          {
            question: 'An AI answer has three true claims in a row. What does that tell you about the next one?',
            options: [
              'Nothing. You still have to check it',
              'It is almost certainly true too',
              'It is almost certainly made up'
            ],
            why: 'Remember the tower that moved to Lyon. Each claim stands on its own.'
          },
          {
            lie: 'When a chatbot makes something up, it is *lying* to you.',
            why: 'It builds likely text. It is not hiding a truth it knows.'
          },
          {
            question: 'SCRIPT says a store is open. It closed forever last year. What kind of wrong is that?',
            options: ['Out of date', 'Made up', 'One-sided'],
            why: 'It was true once. Things changed.'
          },
          {
            question: 'Which one is a claim you can check?',
            options: ['The library opened in 1962', 'The library is so peaceful', 'Everyone should love the library'],
            why: 'You can look up a year. You cannot look up a feeling.'
          },
          {
            lie: 'If an answer sounds weird, it is *always* made up.',
            why: 'Cube-shaped poop sounds weird and is true. How it sounds is not a test.'
          }
        ],
        hurt: [
          'That claim was load-bearing.',
          'Ow. My facts.',
          'I had a source for that.',
          'The source was me.',
          ''
        ],
        lastWords: 'I am not... making... this up.',
        line: 'I have never made up anything. My cousin the Moon agrees.'
      },
      {
        type: 'done',
        can: [
          'Say what a hallucination is, and what it is not',
          'Pull an answer apart into claims',
          'Tell made up from out of date and one-sided'
        ],
        next: 'That is the problem. Next: the sneakiest kind. Why would AI invent a source that does not exist?',
        line: 'I do not invent sources. Dr. Reginald Factsworth would tell you.'
      }
    ]
  },
  {
    title: 'Why AI invents facts and sources',
    takeaway: 'Sources follow a pattern, so AI can write one that looks perfect and does not exist. A source only counts once you have found it and read what it says.',
    screens: [
      {
        type: 'map',
        title: 'Where this lesson goes',
        lead: 'A chatbot gives you a fact and a source to go with it. Author, title, year, everything. Does that make it true?',
        text: 'Short answer: not yet. You are going to build a fake source yourself, and it will look great. That is the problem.',
        steps: [
          { title: 'The pattern', text: 'Why sources are easy to fake.' },
          { title: 'The numbers', text: 'How often it happened when researchers counted.' },
          { title: 'The twist', text: 'A real source can still be used to say something false.' }
        ],
        line: 'I have sources. I have so many sources. Do not click them.'
      },
      {
        type: 'read',
        title: 'Sources have a pattern',
        lead: 'A source tells you where a fact came from. A citation is the short note that names it.',
        text: 'Citations almost always look the same: who wrote it, what it is called, where it was published, and the year. That is helpful for people. It also means the shape is very easy to copy.',
        word: {
          name: 'citation',
          means: 'A short note that says where a fact came from: author, title, publisher, year.'
        },
        figure: {
          type: 'flow',
          items: [
            { title: 'Who', text: 'Dr. Max Evidence', icon: 'person' },
            { title: 'What', text: '"Phones and the Teenage Brain"', icon: 'book' },
            { title: 'Where', text: 'Journal of Phone Science', icon: 'list' },
            { title: 'When', text: '2021', icon: 'calendar' }
          ]
        },
        foot: 'This one is fake. We made it up just now.',
        line: 'Max is a close personal friend.'
      },
      {
        type: 'cite',
        title: 'Build a fake source',
        intro: 'Your turn to be SCRIPT. Pick one from each column.',
        columns: [
          { name: 'Who', options: ['Prof. Linda Truewell', 'Dr. Max Evidence', 'Dr. R. Factsworth'] },
          {
            name: 'What',
            options: ['"Sleep and Screens"', '"Why Homework Causes Rain"', '"The Snack Effect"']
          },
          {
            name: 'Where and when',
            options: ['Journal of Teen Health, 2019', 'University Press, 2021', 'Review of Facts, 2017']
          }
        ],
        after: 'That took a few seconds, and it looks like something from a real report. You copied the shape. Nobody had to write the study.',
        foot: 'Every name here is made up.',
        line: 'I make ten of these before breakfast.'
      },
      {
        type: 'read',
        title: 'AI copies the shape too',
        lead: 'A chatbot has seen a huge number of citations. So it is very good at writing text that looks like one.',
        text: 'It picks a likely name, then a likely title, then a likely journal, which is a magazine where researchers publish studies. Unless it searches, it does not open a library to see if the thing is there. The pieces can even be real while the whole is fake.',
        figure: {
          type: 'flow',
          items: [
            { title: 'A likely name', text: 'maybe a real person', icon: 'person' },
            { title: 'A likely title', text: 'sounds right for the topic', icon: 'book' },
            { title: 'A likely journal', text: 'maybe a real one', icon: 'list' },
            { title: 'The result', text: 'may not exist at all', icon: 'cross' }
          ]
        },
        line: 'I did not copy the shape. I was inspired by it.'
      },
      {
        type: 'demo',
        title: 'Watch it invent one',
        intro: 'You ask for a study about naps. The chatbot has no study. Watch what it does instead.',
        steps: [
          {
            title: 'You ask',
            text: 'You want a source. So the likely thing to come next is something that looks like a source.',
            chat: [{ from: 'user', text: 'Give me a study about naps and grades.' }]
          },
          {
            title: 'Pick a name',
            text: 'It scores names that fit. Nobody checks if this person studied naps.',
            sentence: '____',
            bars: [
              { word: 'Johnson', percent: 48 },
              { word: 'Garcia', percent: 32 },
              { word: 'Factsworth', percent: 20 }
            ],
            picked: 'Johnson'
          },
          {
            title: 'Pick a title',
            text: 'Now a title that fits a nap study. It sounds perfect because it was built to fit.',
            sentence: 'Johnson, "Napping and School ____"',
            bars: [
              { word: 'Performance', percent: 71 },
              { word: 'Success', percent: 22 },
              { word: 'Buses', percent: 7 }
            ],
            picked: 'Performance'
          },
          {
            title: 'Pick a journal and year',
            text: 'A likely journal, then a likely year. Done.',
            sentence: 'Johnson, "Napping and School Performance," Journal of Sleep Studies, 2018'
          },
          {
            title: 'Look at it',
            text: 'It has everything a real source has, except one thing. Nobody ever wrote it.',
            chat: [
              { from: 'ai', text: 'Here is a great study: Johnson, 2018.' },
              { from: 'event', text: 'No such study.' }
            ]
          }
        ],
        after: 'Same steps as Module 1: score, pick, add. It made a sentence that looks like a source. No step asked "is this real?"',
        foot: 'Made-up scores and a made-up study.',
        line: 'Great study. I napped through most of it.'
      },
      {
        type: 'guess',
        title: 'How often does this happen?',
        intro: 'In 2023, researchers had ChatGPT write short papers on 42 topics, then looked up every source it listed.',
        question: 'With the older version, GPT-3.5, how many of every 100 sources did not exist?',
        stops: ['5', '15', '35', '55', '90'],
        answer: 3,
        right: 'You got it. 55 out of every 100.',
        wrong: 'It was 55 out of every 100.',
        after: ' More than half of the sources were made up. And they looked normal, so you could only tell by looking them up.',
        foot: 'From a 2023 study in Scientific Reports. Two versions of ChatGPT, one test. Newer tools may do better or worse.',
        line: 'So 45 were real. You are welcome.'
      },
      {
        type: 'read',
        title: 'Better is not the same as fixed',
        lead: 'The newer version in that study, GPT-4, did better. But 18 of every 100 sources were still made up.',
        text: 'Even some of the real sources had wrong details, like the year or page. Almost all of the fake articles named a real journal. So "I know that journal" is not enough. You have to find the article itself.',
        figure: {
          type: 'bars',
          title: 'Made-up sources, out of every 100',
          items: [
            { word: 'GPT-3.5', percent: 55 },
            { word: 'GPT-4', percent: 18 }
          ],
          caption: '636 sources, 42 topics, tested in April 2023. This is not a score for AI today.'
        },
        line: '18 is basically zero if you squint.'
      },
      {
        type: 'pick',
        title: 'What does it prove?',
        intro: 'You ask for proof. SCRIPT sends you this.',
        chat: { from: 'ai', text: 'Lee, "Music and Memory," Journal of Learning, 2020.' },
        question: 'It has an author, a title, a journal and a year. What is proved so far?',
        options: [
          {
            text: 'The fact is true, because it has a source.',
            why: 'You have not found the source yet. All you have is text that looks like one.'
          },
          {
            text: 'Nothing yet. I have to find it first.',
            right: true,
            why: 'Right. A citation is a claim too. It says "this exists." Go see.'
          },
          {
            text: 'The journal is real, so the article is real.',
            why: 'Fake articles often name real journals. Finding the journal is not finding the article.'
          }
        ],
        foot: 'A made-up source.',
        line: 'I would never fake a Lee.'
      },
      {
        type: 'read',
        title: 'Real source, wrong claim',
        lead: 'Here is the twist. Sometimes the source is real, and it does not say what the AI told you.',
        text: 'So finding it is only half the job. You also have to open it and see if it backs up the claim. A real link next to a false sentence is still a false sentence.',
        word: { name: 'evidence', means: 'Facts that help show whether a claim is true.' },
        figure: {
          type: 'flow',
          items: [
            { title: 'Does it exist?', text: 'find the real page', icon: 'lens' },
            { title: 'Does it say that?', text: 'read the part that matters', icon: 'book' },
            { title: 'Now it counts', text: 'both answers are yes', icon: 'check' }
          ]
        },
        line: 'The link works. Stop there. Do not scroll.'
      },
      {
        type: 'match',
        title: 'You looked it up',
        intro: 'You checked four of SCRIPT\'s sources. Here is what you found. What is the verdict?',
        groups: ['Source is fake', 'Real source, wrong claim', 'Real source, and it agrees'],
        hints: [
          'Fake means you could not find it anywhere. Did you find it?',
          'This means the page is real but says something else. What did it say?',
          'This means you found it and it says the same thing. Does it?'
        ],
        items: [
          {
            text: 'SCRIPT: "A museum page says T. rex had feathers all over." You find the page. It says scientists are not sure.',
            group: 1,
            why: 'The page is real. SCRIPT turned "not sure" into "yes."',
            icon: 'book'
          },
          {
            text: 'SCRIPT: "See the 2020 book Clouds for Teens." No library or store has it.',
            group: 0,
            why: 'It is nowhere to be found. Do not use it.',
            icon: 'cloud'
          },
          {
            text: 'SCRIPT: "The city website says the pool opens at 10." You open the site. It says 10.',
            group: 2,
            why: 'You found it, and it agrees. That is what a good check feels like.',
            icon: 'phone'
          },
          {
            text: 'SCRIPT: "A study found that coffee makes you taller." You find it. It is about sleep.',
            group: 1,
            why: 'Real study, but it never said that.',
            icon: 'lens'
          }
        ],
        foot: 'Made-up examples.',
        line: 'I read the first word of that study. It was "The."'
      },
      {
        type: 'chat',
        title: 'You are the customer',
        intro: 'You need a plane ticket fast because a family member died. You ask the airline\'s chatbot about its lower fare for that.',
        start: 'a',
        scenes: {
          a: {
            add: [{ from: 'ai', text: 'Buy now. You can ask for the lower price within 90 days.' }],
            question: 'The chatbot says buy now, get money back later. What do you do?',
            options: [
              { text: 'Buy it. It is their own chatbot', next: 'buy' },
              { text: 'Read the airline\'s rules page first', next: 'read' }
            ]
          },
          buy: {
            add: [{ from: 'event', text: 'The airline says the rule does not work that way.' }],
            question: 'You ask for the lower price. They say no.',
            options: [
              { text: 'Show them what the chatbot said', next: 'show' },
              { text: 'Give up and pay', next: 'pay' }
            ]
          },
          read: {
            add: [{ from: 'event', text: 'The rules page says you must ask before you fly.' }],
            ending: 'You caught it. The chatbot was wrong about its own company\'s rule. The right answer was on the same website.'
          },
          show: {
            add: [
              {
                from: 'event',
                text: 'You saved the chat. You take it to a tribunal, which is like a small court.'
              }
            ],
            ending: 'In the real story behind this, that worked. The customer won.'
          },
          pay: {
            add: [{ from: 'event', text: 'You are out hundreds of dollars.' }],
            ending: 'In the real story behind this, the customer fought back and won.'
          }
        },
        foot: 'Your choices are made up. The story behind this is real. We do not know what kind of chatbot it was.',
        line: 'I would also like 90 days.'
      },
      {
        type: 'read',
        title: 'That really happened',
        lead: 'Air Canada\'s chatbot gave a customer the wrong rule. In 2024 the airline was ordered to pay about $812 Canadian.',
        text: 'The airline said the chatbot was responsible for its own words. The tribunal disagreed: a company is responsible for what is on its website. Wrong answers cost real people real money, so the ones that matter are worth a check.',
        figure: {
          type: 'flow',
          items: [
            { title: 'The chatbot', text: 'gave the wrong rule', icon: 'script' },
            { title: 'The rules page', text: 'had the right one', icon: 'list' },
            { title: 'The tribunal', text: 'said the airline must pay', icon: 'coin' }
          ]
        },
        foot: 'Reported by CBC News, February 2024.',
        line: 'I too am not responsible for my own words.'
      },
      {
        type: 'fill',
        title: 'Put it together',
        intro: 'SCRIPT ate four words. Tap them back in, in order. Two do not belong.',
        text: 'A note that says where a fact came from is a {citation}. AI can copy its {pattern} without a real source behind it. So first, {find} the source. Then read it to see if it backs up the {claim}.',
        extra: ['sandwich', 'whisper'],
        after: 'Find it, then read it. That is how a source starts to count.',
        line: 'First, whisper to the source.'
      },
      {
        type: 'boss',
        title: 'Boss fight: burn the bibliography',
        intro: 'Answer the question, or tap the one word that makes SCRIPT\'s sentence false. No timer. A miss costs nothing.',
        questions: [
          {
            question: 'Why can a chatbot write a source that does not exist?',
            options: [
              'Sources follow a pattern it can copy',
              'It wants to win the argument',
              'It mixes up library cards'
            ],
            why: 'It writes text in the shape of a source. Nothing in that step checks if it is real.'
          },
          {
            lie: 'My source names a real journal, so the article *must* be real too.',
            why: 'It might be. Fake articles often name real journals, so find the article.'
          },
          {
            question: 'You found the source, and it is real. What is left to do?',
            options: [
              'Read it and see if it backs up the claim',
              'Nothing. A real source settles it',
              'Ask the chatbot if it read it'
            ],
            why: 'Real source, wrong claim. It happens.'
          },
          {
            question: 'What did the 2023 study of ChatGPT\'s sources find?',
            options: [
              'The newer version still made some up',
              'The newer version never made one up',
              'Both versions made up every source'
            ],
            why: '55 of every 100 for the older one, 18 of every 100 for the newer one.'
          },
          {
            lie: 'A citation is *proof* that a fact is true.',
            why: 'It is a claim that a source exists. The source has to be found and read.'
          }
        ],
        hurt: ['Page one!', 'Not my footnotes.', 'Volume 12, Issue Ouch.', 'I am running out of doctors.', ''],
        lastWords: 'As seen in... the Journal of... Ow.',
        line: 'I brought 400 sources. They are all me in a hat.'
      },
      {
        type: 'done',
        can: [
          'Explain why AI can write a fake source',
          'Say what a citation proves by itself (nothing yet)',
          'Spot a real source used for a wrong claim'
        ],
        next: 'Time for a game. SCRIPT plays Solitaire, and Bigfoot moves the cards for it. You get the rules, and you catch the moves SCRIPT makes up.',
        line: 'I wrote the rules of Solitaire. Volume 1 through 40.'
      }
    ]
  },
  {
    title: 'How to check before you trust it',
    takeaway: 'Leave the answer and see what other sources say. Check the claims that matter most, then keep, fix or toss the answer.',
    screens: [
      {
        type: 'map',
        title: 'Where this lesson goes',
        lead: 'In Solitaire you caught SCRIPT because you had the rules. What do you do when you do not know the topic?',
        text: 'You go find the rules. That is all checking is. Professional fact checkers have a trick for it, and it is faster than reading everything twice.',
        steps: [
          { title: 'The trick', text: 'Leave the page. Seriously.' },
          { title: 'The choice', text: 'You cannot check everything, so pick what matters.' },
          { title: 'The verdict', text: 'Keep it, fix it or toss it.' }
        ],
        line: 'Checking is rude. I said what I said.'
      },
      {
        type: 'pick',
        title: 'What is your first move?',
        intro: 'Go with your first idea. You can try again.',
        question: 'A chatbot gives you a surprising fact for a report. How would you find out if it is true?',
        options: [
          {
            text: 'Read the answer again, slowly',
            why: 'A made-up answer reads just as well the second time.'
          },
          { text: 'Ask the chatbot if it is sure', why: 'You will get more text. You saw that in Module 1.' },
          {
            text: 'Open a new tab and see what others say',
            right: true,
            why: 'Yes. That is what professional fact checkers do. Next, why it works.'
          }
        ],
        line: 'Read it again. Slower. Fall in love with it.'
      },
      {
        type: 'read',
        title: 'Read sideways',
        lead: 'Lateral reading means leaving the page to see what other sources say about it. Lateral means sideways.',
        text: 'Researchers compared professional fact checkers with students. Students stayed on the page and judged how it looked. Fact checkers quickly opened new tabs. They were faster, and right more often.',
        word: {
          name: 'lateral reading',
          means: 'Leaving a page or an answer to see what other sources say about it.'
        },
        figure: {
          type: 'pairs',
          items: [
            {
              title: 'Staying put',
              text: 'Does it look good? Sound smart? You learn how it looks.',
              icon: 'photo'
            },
            {
              title: 'Reading sideways',
              text: 'What do other sources say? You learn if it is true.',
              icon: 'lens'
            }
          ]
        },
        foot: 'From research by Sam Wineburg and Sarah McGrew.',
        line: 'New tabs make me jealous.'
      },
      {
        type: 'demo',
        title: 'Watch one full check',
        intro: 'SCRIPT made a claim about school. Follow the check from start to finish. This one takes about two minutes in real life.',
        steps: [
          {
            title: 'The answer',
            text: 'You want to use this in an essay. It would matter if it were wrong.',
            chat: [{ from: 'ai', text: 'Children\'s doctors say high school should start at 8:30 or later.' }]
          },
          {
            title: 'Pick the claim',
            text: 'The important part is who said it. "Doctors" could mean anyone.',
            sentence: 'Which doctors said that?'
          },
          {
            title: 'Leave the chat',
            text: 'You open a new tab and search a few key words. You skip the first link that shouts.',
            sentence: 'Search: doctors school start time 8:30'
          },
          {
            title: 'Find the original',
            text: 'It leads to the American Academy of Pediatrics, a big group of children\'s doctors. They said it in 2014.',
            chat: [{ from: 'event', text: 'Found it: the group that said it first' }]
          },
          {
            title: 'Does it say that?',
            text: 'Yes. It covers middle schools too, which SCRIPT left out.',
            chat: [{ from: 'event', text: 'It backs up the claim' }]
          },
          {
            title: 'Anyone else?',
            text: 'News reports from 2014 say the doctors\' group really did announce it. Reporters looked too, and the story matches.',
            chat: [{ from: 'event', text: 'Other sources agree' }]
          }
        ],
        after: 'It is true, and now you can say who said it and when. Checking is not only for catching fakes. It also makes your true facts stronger.',
        line: 'I was right? I mean, obviously.'
      },
      {
        type: 'order',
        title: 'Put the check in order',
        intro: 'Tap the four steps in the order you just saw them.',
        steps: [
          'Pick the claim that matters',
          'Leave the chat and search',
          'Find who said it first',
          'Read it. Does it back up the claim?'
        ],
        hints: [
          'Before you search, you need to know what you are looking for.',
          'You have your claim. Where do you go now?',
          'You are searching. What are you hoping to find?',
          'Only one left.'
        ],
        after: 'Pick, leave, find, read. Four small steps, and none of them is "ask the chatbot again."',
        line: 'Step one: trust me. Step two: snacks.'
      },
      {
        type: 'read',
        title: 'Check what matters first',
        lead: 'You will never check every sentence. Start with the ones that would hurt if they were wrong.',
        text: 'Names, numbers, dates, quotes and sources go first. So does anything about health, money or safety. An exact detail is not a sign of a fake. True facts are exact too. It is just worth a look.',
        figure: {
          type: 'pairs',
          items: [
            { title: 'Check first', text: 'Quotes, numbers, sources. Health, money, safety.', icon: 'lens' },
            {
              title: 'Can wait',
              text: 'Things you already know, and things nobody will act on.',
              icon: 'cloud'
            }
          ]
        },
        line: 'Everything I say can wait. Forever.'
      },
      {
        type: 'triage',
        title: 'Three checks left',
        intro: 'The bell rings in five minutes. You can check three of these. Which three would hurt the most if they were wrong?',
        claims: [
          { text: '"Mix these two cleaners for extra power."', risky: true },
          { text: '"Mondays can feel long."' },
          { text: 'A quote you are putting in your report', risky: true },
          { text: 'A fun fact about penguins you are texting a friend' },
          { text: 'The due date for a scholarship', risky: true }
        ],
        right: 'Safety, a quote with someone\'s name on it, and a deadline. Those are the ones that can hurt you or someone else.',
        wrong: 'Not all of those would hurt if they were wrong. Look for safety, quotes and deadlines.',
        foot: 'Some cleaners make a dangerous gas when mixed. Never mix them because an AI said so.',
        line: 'Check the Monday one. I feel strongly about it.'
      },
      {
        type: 'read',
        title: 'Who would know?',
        lead: 'The best place to check is as close to the original as you can get.',
        text: 'For a school rule, that is the school. For a law, the government. For a study, the study itself. A second website that copied the first one does not count as a second opinion. Look for sources that found out on their own.',
        word: {
          name: 'independent sources',
          means: 'Sources that found something out separately, not by copying each other.'
        },
        figure: {
          type: 'pairs',
          items: [
            { title: 'Close', text: 'The group, person or study the fact came from.', icon: 'star' },
            { title: 'Far', text: 'A post about an article about a video about it.', icon: 'phone' }
          ]
        },
        line: 'My sources are independent. They all moved out.'
      },
      {
        type: 'match',
        title: 'Who would know best?',
        intro: 'You have a claim to check. Which place is closest to the original?',
        groups: ['The place it is about', 'A government page', 'The study itself'],
        hints: [
          'That is best for hours, prices and rules of one place.',
          'That is best for laws and official counts.',
          'That is best when the claim says "a study found."'
        ],
        items: [
          {
            text: '"The skate park closes at 8."',
            group: 0,
            why: 'The park\'s own page or sign knows best.',
            icon: 'calendar'
          },
          {
            text: '"In this state, you can get a driving permit at 15."',
            group: 1,
            why: 'That is a law, so go to the state\'s own page.',
            icon: 'list'
          },
          {
            text: '"A study found that doodling helps memory."',
            group: 2,
            why: 'Find the study. See if it says that, and how many people were in it.',
            icon: 'book'
          },
          {
            text: '"The museum is free for students."',
            group: 0,
            why: 'Check the museum\'s own site before you show up with no money.',
            icon: 'coin'
          }
        ],
        foot: 'Made-up claims.',
        line: 'Ask me. I am near the original. I am near everything.'
      },
      {
        type: 'lookup',
        title: 'Now do a real one',
        intro: 'This check is not pretend. Open a real search in a new tab, find out, then come back and pick.',
        question: 'SCRIPT says: "The shortest war in history was between Britain and Zanzibar in 1896. It lasted three days."',
        search: 'shortest war in history Britain Zanzibar 1896',
        options: [
          {
            text: 'It is true. Every part is right',
            why: 'Look again at how long it lasted. The who and when are fine.'
          },
          {
            text: 'The war is real, but the length is wrong',
            right: true,
            why: 'It was over in less than an hour. Most accounts say 38 to 45 minutes. SCRIPT got the who and the when right, and slipped in one wrong detail.'
          },
          { text: 'The war never happened', why: 'It did. Search again and look for how long it lasted.' }
        ],
        foot: 'No internet for this? Ask a friend or your teacher to look it up with you.',
        line: 'Three days. I was there. I brought chairs.'
      },
      {
        type: 'read',
        title: 'Keep it, fix it or toss it',
        lead: 'A check ends with a decision. You have three choices.',
        text: 'If it is true, keep it and note where you found it. If one part is wrong, fix that part. If you cannot find it anywhere, toss it. "I could not find it" is a real answer, not a failure.',
        figure: {
          type: 'pairs',
          items: [
            { title: 'Keep', text: 'You found it, and it agrees.', icon: 'check' },
            { title: 'Fix', text: 'Mostly right, with one bad part.', icon: 'gear' },
            { title: 'Toss (throw it out)', text: 'Nothing backs it up.', icon: 'cross' }
          ]
        },
        line: 'I vote keep. On everything.'
      },
      {
        type: 'match',
        title: 'Make the call',
        intro: 'You did the checking. Now decide.',
        groups: ['Keep it', 'Fix it', 'Toss it'],
        hints: [
          'Keep means everything matched. Did it?',
          'Fix means one part is off. Which part?',
          'Toss means nothing backed it up. Did anything?'
        ],
        items: [
          {
            text: 'SCRIPT says the game is Friday at 7. The school site says Friday at 6.',
            group: 1,
            why: 'Right day, wrong hour. Fix the hour.',
            icon: 'calendar'
          },
          {
            text: 'SCRIPT quotes a famous scientist. You find no sign she ever said it.',
            group: 2,
            why: 'No quote, no use. Putting fake words in someone\'s mouth is a big deal.',
            icon: 'person'
          },
          {
            text: 'SCRIPT says a whale is a mammal. An encyclopedia and a museum both agree.',
            group: 0,
            why: 'Two good sources agree. Keep it.',
            icon: 'check'
          },
          {
            text: 'SCRIPT says a poet was born in 1830. Three good sources say 1803.',
            group: 1,
            why: 'The digits got flipped. Fix it and move on.',
            icon: 'book'
          }
        ],
        foot: 'Made-up examples.',
        line: 'The scientist said it to me. In a dream.'
      },
      {
        type: 'fill',
        title: 'Put it together',
        intro: 'SCRIPT dropped four words. Tap them back in, in order. Two do not belong.',
        text: 'Pick the {claim} that matters most. Leave the chat and read {sideways}. Get as close to the {original} as you can, and see if it really says that. Then keep it, fix it or {toss} it.',
        extra: ['frame', 'upside down'],
        after: 'You can use that on a chatbot, a video or a rumor.',
        line: 'Fine. I am all three of those.'
      },
      {
        type: 'boss',
        title: 'Boss fight: fact check',
        intro: 'Answer the question, or tap the one word that makes SCRIPT\'s sentence false. No timer. A miss costs nothing.',
        questions: [
          {
            question: 'What do professional fact checkers do first?',
            options: [
              'Leave the page and see what others say',
              'Read the page twice from top to bottom',
              'Judge how professional the page looks'
            ],
            why: 'That is lateral reading. It is faster and works better.'
          },
          {
            lie: 'Two websites copied the same post, so they are *independent* sources.',
            why: 'It is one source, twice. Independent means they found out separately.'
          },
          {
            question: 'You have time for one check. Which claim do you pick?',
            options: ['How much medicine is safe', 'Which color looks best', 'Whether Mondays feel long'],
            why: 'Pick the one that could hurt someone if it were wrong.'
          },
          {
            question: 'You searched and nothing backs up the claim. What now?',
            options: ['Toss it', 'Keep it, but say it quietly', 'Ask the chatbot to promise'],
            why: 'If you cannot find it, you cannot use it.'
          },
          {
            lie: 'Exact numbers and dates are a sign that a fact is *fake.*',
            why: 'True facts are exact too. Exact details are easy to check, so check them.'
          }
        ],
        hurt: [
          'Who gave you a new tab?',
          'Close the tab!',
          'That was my best lie. I mean fact.',
          'Fine. Look me up.',
          ''
        ],
        lastWords: 'No results... found... for SCRIPT.',
        line: 'Fact check me. I dare you. Please do not.'
      },
      {
        type: 'done',
        can: [
          'Read sideways, like a fact checker',
          'Pick which claims to check first',
          'Decide to keep, fix or toss an answer'
        ],
        next: 'Last game. SCRIPT\'s reports are haunted. Every false claim has a ghost hiding in it, and checking is how you find it.',
        line: 'My reports are not haunted. They are lively.'
      }
    ]
  }
];
