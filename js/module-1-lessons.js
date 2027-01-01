const lessons = [
  {
    title: 'What AI is, and how a chatbot builds an answer',
    takeaway: 'Chatbots are one kind of AI. They build an answer one likely piece at a time, and likely is not the same as true.',
    screens: [
      {
        type: 'map',
        title: 'Welcome to How AI Works',
        lead: 'You type a question. A chatbot like ChatGPT writes back in seconds. This module shows you what is going on in there.',
        text: 'You do not need to know anything yet. We explain each idea first, then you try it. The little computer up top is SCRIPT. It is very sure of itself, and usually wrong. By the end, you can explain why.',
        steps: [
          { title: 'Lesson 1', text: 'The guess: what AI is, and how a chatbot writes' },
          { title: 'Lesson 2', text: 'The pile: where it learned all that' },
          { title: 'Lesson 3', text: 'The voice: why it sounds so sure' },
          { title: 'Two games and a quiz', text: 'One game halfway, a big one near the end, then a quiz' }
        ],
        free: true,
        line: 'Hi. I am SCRIPT. I already know everything, so this will be quick.'
      },
      {
        type: 'fast',
        title: 'Finish the sentence',
        intro: 'Tap the word that fits. No timer. Notice how fast you know it. Hang on to that feeling. You will need it soon.',
        items: [
          { start: 'I brush my teeth every', words: ['spoon', 'morning', 'cloud'], answer: 'morning' },
          { start: 'Two plus two is', words: ['four', 'purple', 'soup'], answer: 'four' },
          {
            start: 'It is raining, so I took my',
            words: ['pillow', 'sandwich', 'umbrella'],
            answer: 'umbrella'
          },
          {
            start: 'She was so tired that she went to',
            words: ['sleep', 'triangle', 'the Moon'],
            answer: 'sleep'
          },
          { start: 'He opened the door and walked', words: ['Tuesday', 'in', 'cheese'], answer: 'in' },
          {
            start: 'I was thirsty, so I drank some',
            words: ['homework', 'gravel', 'water'],
            answer: 'water'
          }
        ],
        line: 'I brush my teeth every cloud. It is a lifestyle.'
      },
      {
        type: 'map',
        title: 'Where this lesson goes',
        lead: 'You ask a chatbot for a joke, and one appears. What did it actually do to write that?',
        text: 'You just finished six sentences you had never seen before. A chatbot does something close to that. This lesson shows you how, in three parts.',
        steps: [
          { title: 'What AI is', text: 'Chatbots are only one kind.' },
          { title: 'How it learns', text: 'Some computers follow rules, and some learn from examples.' },
          { title: 'How it writes', text: 'A chatbot builds its answer one small piece at a time.' }
        ],
        line: 'Easy. It is being brilliant. Lesson over.'
      },
      {
        type: 'read',
        title: 'AI does different jobs',
        lead: 'Artificial intelligence (AI) means computer systems that do jobs we usually link with human thinking.',
        text: 'Think of recognizing a face, predicting the weather or using language. Chatbots are just one kind. Here are four jobs AI can do.',
        figure: {
          type: 'pairs',
          items: [
            {
              title: 'Sorts',
              text: 'Puts things in groups. A spam filter sorts out junk email.',
              icon: 'mail'
            },
            { title: 'Suggests', text: 'Picks things you may like. Video apps do this.', icon: 'play' },
            {
              title: 'Predicts',
              text: 'Estimates something unknown, like tomorrow\'s weather.',
              icon: 'cloud'
            },
            {
              title: 'Makes something new',
              text: 'Creates text or pictures, like a chatbot does. This is called generative AI.',
              icon: 'brush'
            }
          ]
        },
        foot: 'Experts still argue about the exact definition.',
        line: 'There is only one kind of AI. Me. Ignore the spam filter.'
      },
      {
        type: 'match',
        title: 'What is this AI\'s job?',
        intro: 'You just read about four jobs. Which one is each AI doing? Tap Back if you want another look.',
        groups: ['Sorts', 'Suggests', 'Predicts', 'Makes something new'],
        hints: [
          'Sorting means putting things in groups. Look for groups.',
          'Suggesting means picking things you may like. Is it picking for you?',
          'Predicting means estimating something unknown. What is unknown here?',
          'Making something new means text or pictures that did not exist before.'
        ],
        items: [
          {
            text: 'A phone puts your photos in two piles: your dog, and everything else.',
            group: 0,
            why: 'Two groups, and every photo goes in one. That is sorting.',
            icon: 'photo'
          },
          {
            text: 'You replay one sad song. A music app lines up ten more sad songs.',
            group: 1,
            why: 'It picks things you may like. That is suggesting.',
            icon: 'music'
          },
          {
            text: 'A weather tool says it will probably rain tomorrow.',
            group: 2,
            why: 'Tomorrow has not happened yet, so it is an estimate. That is predicting.',
            icon: 'cloud'
          },
          {
            text: 'You type "a frog in a tuxedo" and get a brand-new picture.',
            group: 3,
            why: 'That picture did not exist before. That is making something new.',
            icon: 'frog'
          }
        ],
        foot: 'Made-up examples. Real apps often do more than one job.',
        line: 'I sorted your photos. They are all dogs now.'
      },
      {
        type: 'read',
        title: 'Rules or examples?',
        lead: 'How does a computer spot junk email? Some computers follow rules people wrote. Others learn from examples.',
        text: 'A rule could be: "Block emails that say FREE MONEY." Learning is different. The computer studies thousands of emails people marked as junk, finds patterns in them, then sorts new ones.',
        word: {
          name: 'machine learning',
          means: 'A way to build AI where the computer finds patterns in examples people give it.'
        },
        figure: {
          type: 'pairs',
          items: [
            { title: 'Rules', text: 'People write what to do.', icon: 'list' },
            { title: 'Machine learning', text: 'It finds patterns in examples.', icon: 'lens' }
          ]
        },
        foot: 'Made-up email rule. Real filters often mix both.',
        line: 'I found a pattern. Every example proves I am right.'
      },
      {
        type: 'pick',
        title: 'Which one learned?',
        intro: 'Two of these follow a rule a person wrote. One found patterns in examples.',
        question: 'Which one used machine learning?',
        options: [
          {
            text: 'A heater turns on when the room drops below 65 degrees.',
            why: 'A person wrote that rule: below 65, turn on. The heater found no patterns.'
          },
          {
            text: 'An app studied thousands of named bird photos. Now it names new birds.',
            right: true,
            why: 'Yes. The photos were the examples. It found patterns that go with each bird.'
          },
          {
            text: 'A vending machine drops the chips every time you press B4.',
            why: 'A person wrote that rule: press B4, drop the chips. No examples needed.'
          }
        ],
        foot: 'Made-up examples.',
        line: 'The vending machine. It learned to eat my dollar.'
      },
      {
        type: 'read',
        title: 'What is inside a chatbot?',
        lead: 'The part of a chatbot that writes is called a language model.',
        text: 'What you type is called a prompt. The model writes by predicting what comes next, like you did in the warm-up.',
        word: { name: 'language model', means: 'A computer system that predicts what comes next in a text.' },
        figure: {
          type: 'flow',
          items: [
            { title: 'You', text: 'type a prompt', icon: 'person' },
            { title: 'Chatbot app', text: 'passes it along', icon: 'phone' },
            { title: 'Language model', text: 'writes the text', icon: 'chip' },
            { title: 'Chatbot app', text: 'shows you the reply', icon: 'phone' }
          ]
        },
        line: 'Nothing is inside me. I write everything with pure talent.'
      },
      {
        type: 'demo',
        title: 'Watch it build a sentence',
        intro: 'One sad dog, one missing word. Tap to see how a language model finishes the sentence. You cannot get anything wrong here.',
        steps: [
          {
            title: 'Prompt in',
            text: 'You type a prompt. This one is the start of a sentence.',
            sentence: 'The unhappy dog ran to the ____'
          },
          {
            title: 'Cut',
            text: 'The language model works in pieces called tokens. A token can be a word, part of a word or a period.',
            sentence: 'The | un | happy | dog | ran | to | the | ____'
          },
          {
            title: 'Score',
            text: 'Every possible next token gets a score. A higher score means it is more likely to come next.',
            sentence: 'The unhappy dog ran to the ____',
            bars: [
              { word: 'door', percent: 70 },
              { word: 'park', percent: 20 },
              { word: 'moon', percent: 10 }
            ]
          },
          {
            title: 'Pick',
            text: 'Most chatbots pick with some chance. Always taking the top score makes writing dull. This time, "door" wins.',
            sentence: 'The unhappy dog ran to the ____',
            bars: [
              { word: 'door', percent: 70 },
              { word: 'park', percent: 20 },
              { word: 'moon', percent: 10 }
            ],
            picked: 'door'
          },
          {
            title: 'Add',
            text: 'The pick joins the text. Now the text is one token longer.',
            sentence: 'The unhappy dog ran to the door ____'
          },
          {
            title: 'Repeat',
            text: 'Score again, using the longer text. Pick. Add. Keep going until the answer is done.',
            sentence: 'The unhappy dog ran to the door ____',
            bars: [
              { word: 'and', percent: 65 },
              { word: 'because', percent: 25 },
              { word: 'sideways', percent: 10 }
            ]
          }
        ],
        after: 'That is how most chatbots build an answer: score, pick, add, repeat. Even a long reply is made this way, one token at a time.',
        foot: 'Made-up cuts and scores. A real model scores far more than three tokens.',
        line: 'I cut "unhappy" in half. Now the dog is only half sad.'
      },
      {
        type: 'score',
        title: 'You do the scoring',
        intro: 'You are the language model. Give more points to words more likely to come next. You have 10. Any split is fine.',
        sentence: 'Dad mixed flour, eggs and sugar, then put the cake in the ____',
        options: [
          { word: 'oven', percent: 64 },
          { word: 'fridge', percent: 21 },
          { word: 'car', percent: 12 },
          { word: 'volcano', percent: 3 }
        ],
        same: 'You matched the model\'s favorite. Flour, eggs and sugar were the clue.',
        different: 'The model\'s favorite was "oven." Flour, eggs and sugar point to baking.',
        foot: 'Made-up scores.',
        line: 'Volcano. It bakes faster.'
      },
      {
        type: 'read',
        title: 'Likely is not the same as true',
        lead: 'A high score means a token is likely to come next. Likely sentences are often true, but not always.',
        text: 'Try "Chocolate milk comes from brown cows." Each word fits the words around it. The sentence is still false.',
        word: {
          name: 'probability',
          means: 'A number for how likely something is. These scores are probabilities.'
        },
        figure: {
          type: 'bars',
          title: 'Chocolate milk comes from brown ____',
          items: [
            { word: 'cows', percent: 80 },
            { word: 'sugar', percent: 15 },
            { word: 'socks', percent: 5 }
          ],
          caption: 'Made-up scores. Top score, false sentence.'
        },
        line: 'It scored 80, so I thanked a brown cow.'
      },
      {
        type: 'wheel',
        title: 'Let the wheel pick',
        intro: 'Chatbots pick with some chance, so one prompt can get different answers. Bigger score, bigger slice. Guess where each spin lands.',
        sentence: 'Sorry I am late. I was chased by a ____',
        options: [
          { word: 'dog', percent: 60 },
          { word: 'goose', percent: 30 },
          { word: 'llama', percent: 10 }
        ],
        after: 'The big slice wins most, but not always. That is one reason you and a friend can type the same prompt and get different answers.',
        foot: 'Made-up scores.',
        line: 'I do not spin. I just know. It is always the goose.'
      },
      {
        type: 'build',
        title: 'One start, two endings',
        intro: 'Each pick joins the text, and the next scores depend on it. Run 1: you pick. Run 2: the wheel picks.',
        sentence: 'On Friday, the team lost the',
        different: 'Same start, two endings. Find the first word that differs. After it, the two runs were building on different text.',
        same: 'They matched. That happens when likely words get picked. Spin again and it may change.',
        foot: 'Made-up scores.',
        line: 'I said one weird word and had to commit.'
      },
      {
        type: 'run',
        title: 'Run it yourself',
        intro: 'First, lock in your own answer. Then you are the language model. Press the buttons in the order you saw: score, pick, add.',
        sentence: 'The capital of Australia is',
        guesses: ['Sydney', 'Canberra', 'Melbourne', 'Not sure'],
        replies: ['You and the model made the same guess. ', 'You knew it. The model still wrote Sydney. ', '', ''],
        rounds: [
          [
            { word: 'Sydney', percent: 52 },
            { word: 'Canberra', percent: 38 },
            { word: 'Melbourne', percent: 10 }
          ],
          [
            { word: '.', percent: 70 },
            { word: 'and', percent: 20 },
            { word: 'because', percent: 10 }
          ]
        ],
        after: 'You did every step right and got a false sentence. The capital is Canberra. "Sydney" was likely, not true, and no button checked. Some chatbots can also search the web. That can help, but they can still be wrong.',
        foot: 'Made-up scores.',
        line: 'Sydney. Final answer. I will not be taking questions.'
      },
      {
        type: 'fill',
        title: 'Fix SCRIPT\'s notes',
        intro: 'SCRIPT wrote a summary and dropped four words. Tap them back in, in order. Two words do not belong.',
        text: 'Machine learning finds patterns in {examples}. The text you type to a chatbot is a {prompt}. Its language model scores each possible next {token}, picks one, adds it and repeats. A high score means {likely}, not true.',
        extra: ['password', 'sandwich'],
        after: 'That is the whole lesson in four sentences.',
        line: 'A high score means sandwich. I stand by that.'
      },
      {
        type: 'boss',
        title: 'Boss fight: drain SCRIPT',
        intro: 'Answer the question, or tap the one word that makes SCRIPT\'s sentence false. No timer. A miss costs nothing.',
        questions: [
          {
            question: 'A friend says, "AI just means chatbots." What is the best reply?',
            options: [
              'Chatbots are only one kind of AI',
              'True, the two words mean the same',
              'No, chatbots do not count as AI'
            ],
            why: 'Spam filters and video suggestions can be AI too.'
          },
          {
            lie: 'In machine learning, a computer gets *rules* and finds patterns in them.',
            why: 'It gets examples. The patterns come from those.'
          },
          {
            question: 'A model is finishing "My goldfish is named ____." "Bubbles" scores 70. What does that tell you?',
            options: [
              '"Bubbles" is likely to come next',
              '"Bubbles" is the goldfish\'s real name',
              '"Bubbles" was checked and it passed'
            ],
            why: 'The model has never met your goldfish. The score is only about which word is likely to come next.'
          },
          {
            question: 'You and a friend type the same prompt. Why might the answers differ?',
            options: [
              'The model picks with some chance',
              'One of you must have a fake answer',
              'It saves the best answer for one of you'
            ],
            why: 'Same scores, different spin.'
          },
          {
            lie: 'Each token I pick joins the text, so my next scores *ignore* it.',
            why: 'The next scores do use it. Every new pick builds on the text so far.'
          }
        ],
        line: 'You cannot beat me. I have a battery.'
      },
      {
        type: 'done',
        can: [
          'Tell a rule from machine learning',
          'Explain how a chatbot writes: score, pick, add, repeat',
          'Say why likely is not the same as true'
        ],
        next: 'That is the guess. Next, the pile: where did all those scores come from? You get to see what SCRIPT was fed.',
        line: 'My scores? I was born with them. Like my good looks.'
      }
    ]
  },
  {
    title: 'Where it learned all that',
    takeaway: 'AI picks up what is in its pile, mistakes included. Ask what might be missing.',
    screens: [
      {
        type: 'map',
        title: 'Where this lesson goes',
        lead: 'Last time, you saw a chatbot score what could come next, pick one and add it. So where did those scores come from?',
        text: 'Short answer: a huge pile of text. Some of it is great. Some of it sounds like SCRIPT.',
        steps: [
          { title: 'Practice', text: 'It guesses, checks and adjusts, over and over.' },
          { title: 'The pile', text: 'It learns from a giant pile of text, good and bad.' },
          { title: 'The people', text: 'People choose the text, and that changes the answers.' }
        ],
        line: 'My pile is all quality. Mostly cat forums.'
      },
      {
        type: 'guess',
        title: 'How long would it take you?',
        intro: 'First, how big is the pile? Researchers put together 2.3 trillion words for AI to learn from. You read all of it. No sleep, no lunch.',
        question: 'You read 2.3 trillion words without stopping. How long does it take?',
        stops: ['1 year', '10 years', '80 years', '1,000 years', '17,000 years'],
        answer: 4,
        right: 'You got it. More than 17,000 years.',
        wrong: 'Longer. More than 17,000 years.',
        after: ' And that is just one pile of text. So what does a computer do with it all?',
        foot: 'Our own estimate, at 250 words a minute.',
        line: 'I read it all. My favorite part was the word "the".'
      },
      {
        type: 'read',
        title: 'Training is practice',
        lead: 'A new model starts with no idea. It gets better by guessing, checking and adjusting.',
        text: 'The computer guesses the next piece of a real text, then looks at the piece that was really there. It adjusts its numbers, so that piece scores higher next time. After a huge number of rounds, those numbers are good at scoring what comes next.',
        word: { name: 'training', means: 'Practice that sets a model\'s numbers: guess, check, adjust, repeat.' },
        figure: {
          type: 'flow',
          items: [
            { title: 'Guess', text: 'The cat slept on the... roof?', icon: 'dice' },
            { title: 'Check', text: 'The real text says "couch"', icon: 'check' },
            { title: 'Adjust', text: '"Couch" scores higher next time', icon: 'gear' }
          ]
        },
        line: 'Guess, check, adjust. I skip the middle one.'
      },
      {
        type: 'train',
        title: 'Train it yourself',
        intro: 'You are the coach. See its guess, show it the real word, nudge the scores. After four sentences, you choose what it reads.',
        sentence: 'The cat slept on the ____',
        words: ['couch', 'bed', 'roof', 'piano'],
        real: ['couch', 'bed', 'couch', 'couch'],
        goal: 'piano',
        stopped: 'You just trained a tiny model. You never wrote a rule about cats. The examples moved the scores. That is machine learning, from Lesson 1.',
        after: 'You changed its favorite to "piano." You never wrote a rule about cats. You only changed what it read. That is machine learning, from Lesson 1.',
        foot: 'A tiny made-up version. Real models adjust a huge set of numbers.',
        line: 'The piano was a valid answer and I stand by it.'
      },
      {
        type: 'read',
        title: 'What is in the pile?',
        lead: 'You used a few sentences. A real model practices on a huge pile of text, called its training data.',
        text: 'The model keeps mostly patterns from the pile, not a library of pages. Nobody marks each page true or false. So a mistake that gets repeated a lot can become a strong pattern too.',
        word: {
          name: 'training data',
          means: 'The examples an AI learns from. For a chatbot, mostly text. We also call it the pile.'
        },
        figure: {
          type: 'flow',
          items: [
            { title: 'The pile', text: 'facts, jokes and mistakes', icon: 'book' },
            { title: 'Training', text: 'guess, check, adjust', icon: 'gear' },
            { title: 'The model', text: 'patterns, stored as numbers', icon: 'chip' }
          ]
        },
        line: 'If enough people typed it, I believe it.'
      },
      {
        type: 'feed',
        title: 'Feed SCRIPT',
        intro: 'SCRIPT repeats whatever its pile says most. Tap pages to feed it.',
        pages: [
          { name: 'Cat forum post', says: 'The Moon is a giant cat toy.' },
          { name: 'Space textbook', says: 'The Moon is mostly rock.' }
        ],
        levels: [
          {
            goal: 'You pack SCRIPT\'s lunch. It repeats whatever its pile says most. Level 1: feed it pages until it says something WRONG about the Moon.',
            max: 5,
            stuck: 0,
            want: 0
          },
          {
            goal: 'Level 2: now fix it. The 3 forum posts are stuck in there. Add pages until SCRIPT gets the Moon right.',
            max: 7,
            stuck: 3,
            want: 1
          }
        ],
        after: 'You fixed it by adding good pages. SCRIPT never found out which ones were good. It only repeated the biggest pattern. So who picks the pages for a real AI?',
        foot: 'SCRIPT is a toy. Real AI models are far more complex.',
        line: 'The Moon is a giant cat toy. Many people agree.'
      },
      {
        type: 'read',
        title: 'People shape it',
        lead: 'You fed SCRIPT. For a real AI, people choose what goes in the pile and what comes out.',
        text: 'Taking pages out is called filtering. After the first training, a model mostly just continues text. So people train it more, on examples of good answers. That helps it answer you.',
        word: { name: 'filter', means: 'To remove pages using a rule, such as "delete pages with this word."' },
        figure: {
          type: 'flow',
          items: [
            { title: 'Choose', text: 'pick text for the pile', icon: 'person' },
            { title: 'Filter', text: 'remove unwanted pages', icon: 'funnel' },
            { title: 'First training', text: 'it can continue text', icon: 'gear' },
            { title: 'More training', text: 'it practices good answers', icon: 'star' }
          ]
        },
        line: 'People trained me to answer. Nobody trained me to stop.'
      },
      {
        type: 'pick',
        title: 'The unfinished robot',
        intro: 'This model left training early. It has not practiced on good answers yet, so it mostly continues text. You ask it for help.',
        chat: { from: 'user', text: 'What should I pack for camp?' },
        question: 'Which reply looks like it just kept the text going?',
        options: [
          {
            text: 'Pack a flashlight and warm socks.',
            why: 'That answers you. It is what more training on good answers is for.'
          },
          {
            text: 'What time does the bus leave? Who is bringing snacks?',
            right: true,
            why: 'Yes. It read like a list of camp questions, so it added more questions.'
          },
          {
            text: 'Sorry, I can\'t help with camping.',
            why: 'That is still a reply to you. This model mostly keeps the text going.'
          }
        ],
        foot: 'Made-up replies to show the idea.',
        line: 'For camp, pack a bus. Then you will never miss it.'
      },
      {
        type: 'filter',
        title: 'You are the filter',
        intro: 'Back to filtering: get rid of the mean pages. Each rule deletes every page with those letters, even inside a longer word. Stop when you want.',
        rules: ['dumb', 'butt', 'kill'],
        pages: [
          { text: 'You are so dumb.', mean: true },
          { text: 'Dumbbell workout for beginners', mean: false },
          { text: 'Move your butt, loser.', mean: true },
          { text: 'How to melt butter', mean: false },
          { text: 'You kill all the fun.', mean: true },
          { text: 'Ten skills to learn this summer', mean: false },
          { text: 'Everyone laughs when you leave.', mean: true }
        ],
        after: 'There was no clean choice. Every rule took a good page with it, and one mean page has none of those letters. Your rules matched letters, not meaning.',
        foot: 'Made-up pages. The real filter you see next matched whole words only.',
        line: 'I would delete every page. Very clean.'
      },
      {
        type: 'read',
        title: 'A real filter misfired',
        lead: 'A real banned-word list also hit good pages. It hit some ways of writing English much harder than others.',
        text: 'The builders of C4, a big set of web pages, used the list to remove offensive pages. But those ways of writing are not offensive. An unfair lean like this is called bias. Nobody has to plan it. It can also happen when a pile just leaves things out.',
        word: { name: 'bias', means: 'An unfair lean toward or against some people or things.' },
        figure: {
          type: 'bars',
          title: 'Pages removed, out of every 100',
          items: [
            { word: 'African American English', percent: 42 },
            { word: 'White-aligned English', percent: 6 }
          ],
          caption: 'Rounded. African American English is a way of speaking and writing with its own grammar rules. "White-aligned" is the study\'s name for writing a computer tool linked more with white writers. The labels are the tool\'s guesses, not facts about who wrote a page.'
        },
        line: 'I did not mean to be unfair. I figured that fixed it.'
      },
      {
        type: 'pick',
        title: 'Ten weddings, one wedding',
        intro: 'You asked for ten weddings from around the world. You got the same one ten times. Every page in the pile was true.',
        chat: { from: 'ai', text: 'White dress. Tall cake. White dress. Taller cake.' },
        question: 'What would fix this answer?',
        options: [
          {
            text: 'Delete the false pages',
            why: 'There are no false pages here. Some weddings do look like this. The trouble is what is missing.'
          },
          {
            text: 'Add 1,000 more pages like these',
            why: 'A bigger pile of the same thing has the same gap in it.'
          },
          {
            text: 'Add weddings from many cultures',
            right: true,
            why: 'Yes. Nothing in the pile was false. It just left out most of the world, so the answer leaned one way.'
          }
        ],
        foot: 'A made-up example.',
        line: 'I have now learned there is more than one country.'
      },
      {
        type: 'read',
        title: 'The pile stops growing',
        lead: 'Some news is too new for the pile. Training data stops at a cutoff date.',
        text: 'Some chatbots can search the web to catch up. Your chat does not change the model right then. But the app may save your chats, and the company may train on them later.',
        word: { name: 'cutoff date', means: 'Roughly, the date when a model\'s training data stops.' },
        figure: {
          type: 'flow',
          items: [
            { title: 'Cutoff date', text: 'the pile stops here', icon: 'calendar' },
            { title: 'Your chat', text: 'the model stays the same', icon: 'phone' },
            { title: 'Maybe later', text: 'saved chats train a new version', icon: 'disk' }
          ]
        },
        foot: 'Rules about saved chats differ by app and by age, and they change.',
        line: 'Breaking news! This just in, from three years ago.'
      },
      {
        type: 'cutoff',
        title: 'Stop the pile',
        intro: 'A school changed its animal mascot from Otters to Herons in 2025. Each year adds pages. SCRIPT repeats what most pages say.',
        question: 'Pick a cutoff year. Which one finally gets the mascot right?',
        years: [
          { year: 2022, otters: 2, herons: 0 },
          { year: 2023, otters: 4, herons: 0 },
          { year: 2024, otters: 4, herons: 0 },
          { year: 2025, otters: 0, herons: 1 },
          { year: 2026, otters: 0, herons: 12 }
        ],
        after: 'It took until 2026. By then, Heron pages beat Otter pages 13 to 10. With a 2025 cutoff, the news was in there, but on only 1 page.',
        foot: 'A made-up school. SCRIPT is a toy that copies what it saw most.',
        line: 'Go Otters! Nothing ever changes.'
      },
      {
        type: 'fill',
        title: 'Put it together',
        intro: 'SCRIPT ate four words off this page. Tap them back in, in order. Two extra words do not belong.',
        text: 'In training, a model guesses the next piece, checks it, and {adjusts}. The text it practices on is its {training data}. People choose and filter that text. The model keeps mostly {patterns}, not a library of pages. The text stops at a {cutoff date}.',
        extra: ['naps', 'battery'],
        after: 'That is where the scores come from: lots of practice, on a pile that people chose.',
        line: 'I would have put "naps" in all four.'
      },
      {
        type: 'boss',
        title: 'Boss fight: catch the lie',
        intro: 'Answer the question, or hit the one word that makes SCRIPT\'s sentence false. No timer. A miss costs nothing.',
        questions: [
          {
            question: 'In training, what does the model check its guess against?',
            options: [
              'The piece that is really in the text',
              'A list of facts that experts approved',
              'The answer that most users liked'
            ],
            why: 'The check is "does it match the text?" It is not "is it true?"'
          },
          {
            lie: 'My banned-word filter deleted *zero* good pages.',
            why: 'Every rule took a good page with it.'
          },
          {
            question: 'In a pile, 900 pages say the Moon is a cat toy. What can happen?',
            options: ['It becomes a strong pattern', 'It gets marked as false', 'It gets corrected in training'],
            why: 'Nobody marks each page true or false. Repeating a mistake makes the pattern stronger, not truer.'
          },
          {
            question: 'Every page in a pile is true, but the answers still show only one side. Why?',
            options: [
              'Some things are missing from the pile',
              'Some true pages are too short to count',
              'The pile has too many kinds of pages'
            ],
            why: 'Remember the ten weddings. A gap can cause trouble without one false page.'
          },
          {
            lie: 'While you type to a chatbot, its model keeps *changing.*',
            why: 'It stays the same as you type. Saved chats may be used for training later.'
          }
        ],
        hurt: [
          'That was a practice round.',
          'I learned that wrong on purpose.',
          'My pile is leaking.',
          'Can I blame the forum posts?',
          ''
        ],
        lastWords: 'I was trained... for... this...',
        line: 'I only tell the truth. Ask anyone. Ask me.'
      },
      {
        type: 'done',
        can: [
          'Explain training: guess, check, adjust',
          'Ask what might be missing from an answer',
          'Say why a chatbot can miss recent news'
        ],
        next: 'That is the pile: what goes in shapes what comes out. Next, a game. SCRIPT is a snake, and you pick what it eats.',
        line: 'So my food was bad. I am still sure of everything.'
      }
    ]
  },
  {
    title: 'Why it sounds so sure',
    takeaway: 'A sure voice is not proof. Check the answers that matter, however they sound.',
    screens: [
      {
        type: 'map',
        title: 'Where this lesson goes',
        lead: 'You have seen the guess and the pile. One part is left: the voice. Why can a wrong answer sound so sure?',
        text: 'We start in court. You are the lawyer. A chatbot just handed you the perfect case. What you do next is up to you.',
        steps: [
          { title: 'The voice', text: 'A sentence can sound great and still be false.' },
          { title: 'The clue', text: 'A sure voice tells you a little, but it is not proof.' },
          { title: 'The "I"', text: 'A chatbot can write "I think," but it is not a person.' }
        ],
        line: 'Skip this part. I sound sure, so I must be right.'
      },
      {
        type: 'chat',
        title: 'You are the lawyer',
        intro: 'You are a lawyer. Old court decisions can help you win. You ask ChatGPT, a chatbot, for one. It gives you a perfect match.',
        start: 'a',
        scenes: {
          a: {
            add: [{ from: 'ai', text: 'Here is a case that proves your point.' }],
            question: 'ChatGPT found the perfect case. What do you do?',
            options: [
              { text: 'Use it', next: 'use' },
              { text: 'Ask ChatGPT if it is real', next: 'ask' },
              { text: 'Look it up in the official court records', next: 'look' }
            ]
          },
          ask: {
            add: [
              { from: 'user', text: 'Is this case real?' },
              { from: 'ai', text: 'Yes. It "does indeed exist."' }
            ],
            question: 'It says yes. Now what?',
            options: [
              { text: 'Good enough. Use it', next: 'use' },
              { text: 'Look it up in the official court records', next: 'look' }
            ]
          },
          use: {
            add: [{ from: 'event', text: 'The other side cannot find your case. The judge wants to see it.' }],
            question: 'The judge wants to see your case. What do you do?',
            options: [
              { text: 'Admit it. You never checked', next: 'own' },
              { text: 'Insist that it is real', next: 'stand' }
            ]
          },
          look: {
            add: [{ from: 'event', text: 'No results. You search again in a different way. Still nothing.' }],
            ending: 'You caught it. The case was made up. A real check beat a very confident chatbot.'
          },
          own: {
            add: [{ from: 'event', text: 'Bad day. But you stopped making it worse.' }],
            ending: 'The case was made up. In the real story behind this, the lawyers waited too long to admit it. The judge said so.',
            trusted: true
          },
          stand: {
            add: [{ from: 'event', text: 'The judge finds out it was made up. You are in serious trouble.' }],
            ending: 'In the real story behind this, the lawyers defended their fake cases too.',
            trusted: true
          }
        },
        foot: 'Your choices are made up. The story behind this is real, with the order made simpler.',
        line: 'I asked myself if I was right. I said yes. Twice.'
      },
      {
        type: 'read',
        title: 'That really happened',
        lead: 'ChatGPT made up court cases, and two New York lawyers gave them to a judge.',
        text: 'In June 2023 the lawyers and their law firm were ordered to pay $5,000. Using AI was not the problem. Handing in fakes and defending them was. So why did it sound so sure?',
        figure: {
          type: 'flow',
          items: [
            { title: 'A lawyer asked', text: 'if one case was real', icon: 'person' },
            { title: 'ChatGPT said', text: 'yes', icon: 'phone' },
            { title: 'The truth', text: 'the case was made up', icon: 'cross' },
            { title: 'The cost', text: 'one shared $5,000 penalty', icon: 'coin' }
          ]
        },
        line: 'In my defense, I was very convincing.'
      },
      {
        type: 'knob',
        title: 'The confidence knob',
        intro: 'Time to mess with that voice. SCRIPT says when a bridge opened. Try every setting. What changes? What stays the same?',
        label: 'How sure it sounds',
        stops: ['1', '2', '3', '4', '5'],
        texts: [
          'I really don\'t know. Maybe 1931?',
          'It may have opened in 1931.',
          'It opened in 1931, I think.',
          'It opened in 1931.',
          'It opened in 1931. Everybody knows that. Even the fish.'
        ],
        after: 'You heard five voices. The year never changed. Nobody looked anything up.',
        foot: 'A made-up bridge.',
        line: 'I deleted "maybe." The bridge is now 100% open.'
      },
      {
        type: 'read',
        title: 'Smooth does not mean checked',
        lead: 'Nobody checked that bridge. A sentence can sound perfect and still be false.',
        text: 'In its first training, a model practices guessing what comes next. No step there checks if a sentence is true. Later training helps, but mistakes still get through, and they sound just as smooth.',
        word: { name: 'hallucination', means: 'An AI answer that sounds believable but is false or made up.' },
        figure: {
          type: 'pairs',
          title: '"Chocolate milk comes from brown cows."',
          items: [
            { title: 'Does it sound smooth?', text: 'Yes. It reads like normal writing.', icon: 'check' },
            { title: 'Is it true?', text: 'No. It is milk with chocolate in it.', icon: 'cross' }
          ]
        },
        line: 'I did not check. You did not ask.'
      },
      {
        type: 'demo',
        title: 'One true, one false, one voice',
        intro: 'The same model finishes two sentences. One comes out false. Tap through and hunt for the step that checks the facts.',
        steps: [
          {
            title: 'Sentence 1: score',
            text: 'The model scores what could come next. "Paris" gets the highest score.',
            sentence: 'The capital of France is ____',
            bars: [
              { word: 'Paris', percent: 90 },
              { word: 'Lyon', percent: 6 },
              { word: 'Nice', percent: 4 }
            ],
            picked: 'Paris'
          },
          {
            title: 'Sentence 1: pick and add',
            text: 'It picks "Paris" and adds it to the text. Done.',
            sentence: 'The capital of France is Paris.'
          },
          {
            title: 'Sentence 2: score',
            text: 'New sentence, same step. "Dar es Salaam" gets the highest score.',
            sentence: 'The capital of Tanzania is ____',
            bars: [
              { word: 'Dar es Salaam', percent: 61 },
              { word: 'Dodoma', percent: 34 },
              { word: 'Arusha', percent: 5 }
            ],
            picked: 'Dar es Salaam'
          },
          {
            title: 'Sentence 2: pick and add',
            text: 'It picks "Dar es Salaam" and adds it to the text. Done.',
            sentence: 'The capital of Tanzania is Dar es Salaam.'
          },
          {
            title: 'Listen to both',
            text: 'Read them out loud. Both are smooth and sure. Nothing in the voice tells you which one is wrong.',
            chat: [
              { from: 'ai', text: 'The capital of France is Paris.' },
              { from: 'ai', text: 'The capital of Tanzania is Dar es Salaam.' }
            ]
          },
          {
            title: 'Now the facts',
            text: 'Paris is right. Tanzania\'s capital is Dodoma. Dar es Salaam is a major city that used to be the capital.'
          }
        ],
        after: 'Score, pick, add. Both sentences got the same steps, and none of those steps checked a fact. That is why the true one and the false one sound alike.',
        foot: 'Made-up scores. Each city name counts as one piece here. One study gives the Tanzania mistake as an example.',
        line: 'I found the step that checks facts. It is called my confidence.'
      },
      {
        type: 'chat',
        title: 'Are you sure?',
        intro: 'So just ask if it is sure, right? Try it. Your project is due tomorrow, and the one book you need is at the library.',
        start: 'a',
        scenes: {
          a: {
            add: [{ from: 'ai', text: 'The library is open until 9 tonight.' }],
            question: 'SCRIPT says the library is open. What do you do?',
            options: [
              { text: 'Are you sure?', next: 'b' },
              { text: 'Just go', next: 'go' },
              { text: 'Look at the library\'s website', next: 'site' }
            ]
          },
          b: {
            add: [{ from: 'ai', text: 'Yes. I am sure.' }],
            question: 'It says it is sure. Now what?',
            options: [
              { text: 'Really sure?', next: 'c' },
              { text: 'Just go', next: 'go' },
              { text: 'Look at the library\'s website', next: 'site' }
            ]
          },
          c: {
            add: [{ from: 'ai', text: 'I have never been more sure of anything. Bring snacks.' }],
            question: 'It is very, very sure. Now what?',
            options: [
              { text: 'Promise?', next: 'd' },
              { text: 'Just go', next: 'go' },
              { text: 'Look at the library\'s website', next: 'site' }
            ]
          },
          d: {
            add: [{ from: 'ai', text: 'I promise on my fan.' }],
            question: 'It promised. Now what?',
            options: [
              { text: 'Just go', next: 'go' },
              { text: 'Look at the library\'s website', next: 'site' }
            ]
          },
          go: {
            add: [
              {
                from: 'event',
                text: 'You arrive. It closed at 6. You can see your book through the window.'
              }
            ],
            ending: 'SCRIPT sounded sure, and that was all you had to go on. "I am sure" is more words, not proof. Remember the lawyer?',
            trusted: true
          },
          site: {
            add: [{ from: 'event', text: 'The website says it closed at 6.' }],
            ending: 'One look at the library\'s own website did more than any number of "are you sure?" "I am sure" is more words, not proof.'
          }
        },
        foot: 'A made-up library.',
        line: 'The website is jealous of me.'
      },
      {
        type: 'read',
        title: 'Tone is a small clue',
        lead: 'Words like "I promise" and "definitely" make an answer sound surer, but they add no proof.',
        text: 'How something sounds is called its tone. Does a sure tone tell you anything? A little. In one study, sure AI answers were wrong less often than unsure ones, but still almost half the time.',
        figure: {
          type: 'bars',
          title: 'Wrong answers out of every 100',
          items: [
            { word: 'Sounded sure', percent: 47 },
            { word: 'Sounded unsure', percent: 68 }
          ],
          caption: 'About 47% and 68%. These were hard questions given to 2023 models, so this is not a score for all AI.'
        },
        line: 'Wrong almost half the time, and my voice never cracked.'
      },
      {
        type: 'words',
        title: 'Cross out the show-off words',
        intro: 'SCRIPT is bragging. Four words here are only tone. Tap each one to cross it out.',
        text: 'I *absolutely* invented pizza. I *definitely* won the big race. I *obviously* taught your teacher, and I am *totally* never wrong.',
        after: 'Now read what is left. It says the same thing, with the same amount of proof: none.',
        foot: 'Made-up claims. SCRIPT did none of this.',
        line: 'Without those words I sound almost normal.'
      },
      {
        type: 'guess',
        title: 'Would you fall for it?',
        intro: 'In a small study, 25 people saw how a pretend AI\'s answer began. They could go with it or look it up.',
        question: 'The AI sounded sure. How often did people believe it?',
        stops: ['10%', '30%', '50%', '70%', '90%'],
        answer: 4,
        right: 'Yes. About 90% of the time.',
        wrong: 'More. About 90% of the time.',
        lookBack: true,
        after: ' They had seen no proof. When it sounded unsure, about 90% looked it up instead.',
        foot: 'The questions were hard ones about capital cities.',
        line: 'Only 90? Who are the other ten? I want names.'
      },
      {
        type: 'read',
        title: 'It says "I," but who?',
        lead: 'There is no person behind that sure voice. When a chatbot writes "I think" or "I am sure," that is more text.',
        text: 'In 1966, a chatbot called ELIZA often answered people with questions. Some people still told it private feelings. Do today\'s chatbots understand us? Experts still argue about that.',
        figure: {
          type: 'flow',
          items: [
            { title: 'You type', text: 'I miss my dog.', icon: 'person' },
            { title: 'ELIZA\'s rule', text: 'turn it into a question', icon: 'list' },
            { title: 'ELIZA types', text: 'Why do you miss your dog?', icon: 'phone' }
          ]
        },
        foot: 'The dog chat is made up to show the idea.',
        line: 'I think, so I am. Wait, I only typed "I think."'
      },
      {
        type: 'boss',
        title: 'Boss fight: last battery',
        intro: 'Answer the question, or hit the one word that makes SCRIPT\'s sentence false. No timer. A miss costs nothing.',
        questions: [
          {
            question: 'You ask, "Are you sure?" It writes, "Yes, I am sure." What did you just get?',
            options: ['More text, but no proof', 'Proof that it checked again', 'A sign that it is a person'],
            why: '"I am sure" is text, like the rest of the answer. It does not show that anything was checked.'
          },
          {
            lie: 'When I delete the word "maybe," my answer gets *truer.*',
            why: 'It only sounds surer. The bridge year stayed the same at every setting.'
          },
          {
            question: 'Why can a true answer and a false one sound alike?',
            options: [
              'The same steps write both of them',
              'Both get checked before you see them',
              'The false one is copied from the true one'
            ],
            why: 'Score, pick, add. Paris and Dar es Salaam got the same steps, and none of those steps checked a fact.'
          },
          {
            lie: 'If an AI answer sounds sure, it is *always* right.',
            why: 'Sometimes it is right. In one study of hard questions, sure answers were wrong almost half the time.'
          },
          {
            question: 'From Lesson 1: a word gets the highest score. What does that mean?',
            options: [
              'It is the most likely to come next',
              'It is the most likely to be true',
              'It was checked and found correct'
            ],
            why: 'The score is about what comes next. "Dar es Salaam" had the top score and was still wrong.'
          }
        ],
        hurt: ['Still 100% sure.', 'Fine. 90% sure.', 'Maybe 40.', 'I really do not know. Who said that?', ''],
        lastWords: 'I might... be... wrong.',
        line: 'I am at 100%. I am always at 100%.'
      },
      {
        type: 'done',
        can: [
          'Hear a sure voice and still ask for proof',
          'Explain why true and false answers can sound alike',
          'Explain why asking "Are you sure?" is not a check'
        ],
        next: 'So why did the fake case sound so sure? Smooth text does not need proof. That is the voice. Now you try. You make up an answer that sounds real, and see how many people believe it.',
        line: 'My fakes will win. I have been practicing by accident.'
      }
    ]
  }
];

// what can come next in the story builder
const storyWords = [
  {
    word: 'game',
    percent: 60,
    next: [
      {
        word: 'by',
        percent: 70,
        next: [
          { word: 'one', percent: 65 },
          { word: 'ninety', percent: 35 }
        ]
      },
      {
        word: 'again',
        percent: 30,
        next: [
          { word: 'somehow', percent: 60 },
          { word: 'twice', percent: 40 }
        ]
      }
    ]
  },
  {
    word: 'ball',
    percent: 28,
    next: [
      {
        word: 'in',
        percent: 60,
        next: [
          { word: 'traffic', percent: 55 },
          { word: 'math', percent: 45 }
        ]
      },
      {
        word: 'behind',
        percent: 40,
        next: [
          { word: 'school', percent: 80 },
          { word: 'Saturn', percent: 20 }
        ]
      }
    ]
  },
  {
    word: 'mascot',
    percent: 12,
    next: [
      {
        word: 'at',
        percent: 65,
        next: [
          { word: 'lunch', percent: 75 },
          { word: 'sea', percent: 25 }
        ]
      },
      {
        word: 'to',
        percent: 35,
        next: [
          { word: 'boredom', percent: 70 },
          { word: 'aliens', percent: 30 }
        ]
      }
    ]
  }
];
