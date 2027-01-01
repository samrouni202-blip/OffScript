const solitaire = new Solitaire();

const course = {
  steps: [
    { name: 'Lesson 1', title: lessons[0].title, lesson: 0, open: openLesson, next: nextScreen },
    { name: 'Lesson 2', title: lessons[1].title, lesson: 1, open: openLesson, next: nextScreen },
    {
      name: 'Game 1',
      title: 'Solitaire',
      xp: 15,
      open: () => solitaire.open(),
      next: () => solitaire.next(),
      leave: () => solitaire.leave(),
      reset: () => solitaire.reset()
    },
    { name: 'Lesson 3', title: lessons[2].title, lesson: 2, open: openLesson, next: nextScreen },
    { name: 'Game 2', title: 'Hallucination Hunter', xp: 15, open: openHunt, next: nextHunt, reset: resetHunt },
    { name: 'Quiz', title: 'Module quiz', xp: 20, open: openQuiz }
  ],

  stats() {
    const { right, moves } = solitaire.best;
    return [
      [`${right} of ${moves}`, 'Solitaire moves judged right'],
      [`${bestHunt} of 18`, 'ghost hunt calls right']
    ];
  }
};
