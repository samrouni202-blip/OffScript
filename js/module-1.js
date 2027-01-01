const course = {
  steps: [
    { name: 'Lesson 1', title: lessons[0].title, lesson: 0, open: openLesson, next: nextScreen },
    { name: 'Lesson 2', title: lessons[1].title, lesson: 1, open: openLesson, next: nextScreen },
    { name: 'Game 1', title: 'Word Snake', xp: 15, open: openSnake, next: nextSnake, leave: leaveSnake, reset: resetSnake },
    { name: 'Lesson 3', title: lessons[2].title, lesson: 2, open: openLesson, next: nextScreen },
    { name: 'Game 2', title: 'Be the SCRIPT', xp: 15, open: openFake, next: nextFake, leave: leaveFake, reset: resetFake },
    { name: 'Quiz', title: 'Module quiz', xp: 20, open: openQuiz }
  ],

  stats() {
    const { firstRight, finalRight, fooled } = fakeResult;
    return [
      [`${firstRight} of 4`, 'right on the first guess'],
      [`${finalRight} of 4`, 'right after checking'],
      [`${fooled} of 16`, 'classmates fooled']
    ];
  },

  onFinish() {
    const { you, script, firstRight } = fakeResult;
    const winner = you > script ? 'You beat SCRIPT' : you === script ? 'You tied with SCRIPT' : 'SCRIPT won this time';
    setText('.finish-score', `${winner}, ${you} to ${script}.`);
    setText('.last-line', fakeText.ending);
    find('.perfect-guess').hidden = firstRight < 4;
  }
};
