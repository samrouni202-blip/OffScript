const quizBank = [
  {
    lesson: 0,
    question: 'Which sentence about AI is right?',
    options: ['Chatbots are one kind of AI', 'AI and chatbots mean the same thing', 'Spam filters cannot be AI'],
    why: 'AI does lots of jobs. Writing text is only one of them.'
  },
  {
    lesson: 0,
    question: 'What makes machine learning different from regular rules?',
    options: [
      'The computer finds patterns in examples',
      'A person writes out every single step',
      'The computer never makes a mistake'
    ],
    why: 'Nobody writes the rule. The examples shape it.'
  },
  {
    lesson: 0,
    question: 'What does the language model inside a chatbot do?',
    options: [
      'Predicts what comes next in a text',
      'Looks up every answer in a book',
      'Sends your question to an expert'
    ],
    why: 'It writes by scoring what is likely to come next.'
  },
  {
    lesson: 0,
    question: 'What is the order a chatbot follows to write?',
    options: ['Score, pick, add, repeat', 'Pick, check, print, stop', 'Read, copy, paste, repeat'],
    why: 'One small piece at a time.'
  },
  {
    lesson: 0,
    question: 'A word gets a score of 80. What does that mean?',
    options: ['It is likely to come next', 'It is 80 percent true', 'It was in the pile 80 times'],
    why: 'The score is about what comes next, not what is true.'
  },
  {
    lesson: 1,
    question: 'What happens in training?',
    options: [
      'The model guesses, checks and adjusts',
      'The model memorizes one good book',
      'People type in every answer'
    ],
    why: 'Over and over, a huge number of times.'
  },
  {
    lesson: 1,
    question: 'What does a trained model mostly keep?',
    options: [
      'Patterns from its training data',
      'A library of every page it read',
      'A list of facts experts approved'
    ],
    why: 'It is patterns, not a pile of pages.'
  },
  {
    lesson: 1,
    question: 'A lot of pages in the pile repeat the same mistake. What can happen?',
    options: ['The mistake becomes a strong pattern', 'The model marks it as false', 'The mistake cancels itself out'],
    why: 'Nobody marks each page true or false.'
  },
  {
    lesson: 1,
    question: 'Every page in the pile is true, but the answers still show only one side. Why?',
    options: [
      'Something is missing from the pile',
      'The model picked a side on purpose',
      'The pile has too many kinds of pages'
    ],
    why: 'Remember the ten weddings.'
  },
  {
    lesson: 1,
    question: 'Why might a chatbot miss last week\'s news?',
    options: [
      'Its training data stopped at a cutoff date',
      'It only learns from books',
      'It checks news for mistakes first'
    ],
    why: 'Some can search the web, but the training itself stops.'
  },
  {
    lesson: 2,
    question: 'A chatbot sounds completely sure. What does that prove?',
    options: ['Nothing by itself', 'The answer was checked', 'The answer is probably false'],
    why: 'A sure voice is not proof, either way.'
  },
  {
    lesson: 2,
    question: 'Why can a true answer and a false one sound the same?',
    options: ['The same steps write both', 'Both were copied from one page', 'Both were checked for facts first'],
    why: 'None of those steps checks a fact.'
  },
  {
    lesson: 2,
    question: 'You ask, "Are you sure?" It says, "Yes." What did you get?',
    options: ['More text', 'Proof', 'A check by someone else'],
    why: 'Look somewhere else if it matters.'
  },
  {
    lesson: 2,
    question: 'A chatbot writes "I think." What should you remember?',
    options: [
      'It is text, and there is no person behind it',
      'It has feelings about the topic',
      'It is quoting someone it knows'
    ],
    why: 'Experts still argue about what these systems understand, but it is not a person.'
  },
  {
    lesson: 0,
    question: 'A model writes "The capital of Australia is Sydney." How could that happen?',
    options: [
      '"Sydney" scored as likely, and no step checked it',
      'The model skipped the scoring step',
      'The model was trying to trick you'
    ],
    why: 'The capital is Canberra. Likely is not the same as true.'
  },
  {
    lesson: 1,
    question: 'A filter deletes pages with "kill." It also deletes "Ten skills to learn." Why?',
    options: [
      'It matched letters, not meaning',
      'It decided the page was mean',
      'It read the page and found a mistake'
    ],
    why: '"Skills" has "kill" inside it.'
  },
  {
    lesson: 1,
    question: 'An AI\'s answers lean unfairly against some people. What is that called?',
    options: ['Bias', 'Training', 'A prompt'],
    why: 'Nobody has to plan it. A gap in the pile can cause it.'
  },
  {
    lesson: 2,
    question: 'What is a hallucination?',
    options: [
      'An AI answer that sounds believable but is false',
      'An AI answer that sounds unsure',
      'An AI answer that came from a web search'
    ],
    why: 'It can sound just as smooth as a true one.'
  },
  {
    lesson: 2,
    question: 'SCRIPT changes "It may have opened in 1931" to "It opened in 1931." What changed?',
    options: ['Only how sure it sounds', 'How likely it is to be true', 'How much proof there is'],
    why: 'Nobody looked anything up.'
  },
  {
    lesson: 2,
    question: 'A chatbot says the library is open until 9. What is the best check?',
    options: ['Look at the library\'s own website', 'Ask it, "Are you sure?"', 'See if it sounds sure'],
    why: '"I am sure" is more words, not proof.'
  }
];
