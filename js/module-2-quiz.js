const quizBank = [
  {
    lesson: 0,
    question: 'What is a hallucination?',
    options: [
      'An answer that sounds believable but is false or made up',
      'An answer that is too long to read',
      'An answer the chatbot refuses to give'
    ],
    why: 'It sounds fine. That is why it is easy to miss.'
  },
  {
    lesson: 0,
    question: 'A chatbot writes a quote that nobody ever said. Why is that not called a lie?',
    options: [
      'It builds likely text. It is not hiding a truth it knows',
      'The chatbot meant it as a joke',
      'It is only a lie if a person gets hurt'
    ],
    why: 'Lying means knowing the truth and hiding it.'
  },
  {
    lesson: 0,
    question: 'An answer says your town has one high school. It got a second one last year. What kind of wrong is that?',
    options: ['Out of date', 'Made up', 'One-sided'],
    why: 'It used to be true.'
  },
  {
    lesson: 0,
    question: 'What is the best first step with a long AI answer?',
    options: [
      'Pull it apart into single claims',
      'Decide if the whole thing feels right',
      'Ask the chatbot to make it shorter'
    ],
    why: 'You can check one claim. You cannot check a feeling about a paragraph.'
  },
  {
    lesson: 1,
    question: 'Why is it easy for AI to write a fake source?',
    options: [
      'Sources follow a pattern it can copy',
      'It finds a real source and changes the year',
      'It copies fake sources that people send it'
    ],
    why: 'Author, title, journal, year. The shape is easy.'
  },
  {
    lesson: 1,
    question: 'A chatbot gives you an article from a journal you have heard of. What do you know so far?',
    options: [
      'Not much. The article itself still has to be found',
      'It is real, because the journal is real',
      'It is fake, because AI wrote it'
    ],
    why: 'Many made-up articles name real journals.'
  },
  {
    lesson: 1,
    question: 'You find the source and it is real. It says "we are not sure." The chatbot said "scientists proved it." What happened?',
    options: ['Real source, wrong claim', 'Fake source, right claim', 'The source is out of date'],
    why: 'That is why you read it, not just find it.'
  },
  {
    lesson: 1,
    question: 'In a 2023 study, a newer version of ChatGPT made up fewer sources than an older one. What should you take from that?',
    options: [
      'Better is not fixed. Still check',
      'New versions no longer need checking',
      'Older versions are the safer choice'
    ],
    why: 'It went from 55 to 18 of every 100. That is still a lot of fakes.'
  },
  {
    lesson: 2,
    question: 'What is lateral reading?',
    options: [
      'Leaving a page to see what other sources say',
      'Reading the whole page slowly and carefully',
      'Checking if a page looks professional'
    ],
    why: 'Lateral means sideways: open new tabs.'
  },
  {
    lesson: 2,
    question: 'You can only check one of these before class. Which one?',
    options: [
      'A quote you are about to put in your report',
      'A sentence that says music is fun',
      'A fact you already learned in class'
    ],
    why: 'Quotes have someone\'s name on them. Check those first.'
  },
  {
    lesson: 2,
    question: 'Three websites all copied the same post. How many independent sources is that?',
    options: ['One', 'Three', 'Zero, since websites never count'],
    why: 'Independent means they found out separately.'
  },
  {
    lesson: 2,
    question: 'Your friend asks the chatbot, "Are you sure?" and it says yes. What did your friend learn?',
    options: [
      'Nothing new. That is just more text',
      'The answer has now been checked',
      'The chatbot looked it up again'
    ],
    why: 'A real check happens outside the chat.'
  },
  {
    lesson: 2,
    question: 'You looked in three good places and found nothing to back up a claim. What do you do?',
    options: ['Toss it', 'Keep it, since nothing proves it wrong', 'Use it, but say an AI told you'],
    why: 'If you cannot find it, do not use it.'
  },
  {
    lesson: 0,
    question: 'Two claims in an answer are true. What about the third?',
    options: ['It still needs its own check', 'It is true, since the others were', 'It is false, since one always is'],
    why: 'Every claim stands on its own.'
  },
  {
    lesson: 2,
    question: 'You check an AI answer. The museum\'s page and an encyclopedia both back it up. What now?',
    options: [
      'Keep it, and note where you found it',
      'Toss it, because AI wrote it',
      'Ask the chatbot to write it again'
    ],
    why: 'AI is often right. The check is how you know.'
  },
  {
    lesson: 2,
    question: 'An AI answer has the right day for a game but the wrong time. The rest checks out. What do you do?',
    options: ['Fix the time and keep the rest', 'Toss the whole answer', 'Keep it all, since most of it is right'],
    why: 'One bad part does not ruin the good parts.'
  },
  {
    lesson: 2,
    question: 'An answer says your library is open on Sundays. Where is the best place to check?',
    options: ['The library\'s own website', 'A blog post about local libraries', 'A different chatbot'],
    why: 'Go as close to the original as you can.'
  },
  {
    lesson: 0,
    question: 'SCRIPT lists six good things about energy drinks and leaves out the risks. Every line is true. What is wrong with it?',
    options: ['It is one-sided', 'It is made up', 'It is out of date'],
    why: 'Nothing on it is false. It left out half the story.'
  },
  {
    lesson: 1,
    question: 'An airline chatbot told a customer the wrong rule. What would have caught the mistake?',
    options: [
      'Reading the airline\'s own rules page',
      'Asking the chatbot one more time',
      'Trusting it, since it is the airline\'s chatbot'
    ],
    why: 'The right rule was on the same website.'
  },
  {
    lesson: 1,
    question: 'A chatbot gives you a citation: author, title, journal, year. What does it prove by itself?',
    options: ['Nothing yet', 'That the study is real', 'That the fact is true'],
    why: 'It is a claim that a source exists. Go find it.'
  }
];
