const QUIZ_SIZE = 10;
const QUIZ_PASS = 7;

const quizLines = {
  right: ['Fine.', 'I had that. In my head.', 'You studied. Suspicious.', 'Correct. I am told.'],
  wrong: ['That is what I put.', 'Same. High five.', 'I also liked that one.', 'We think alike. Sorry.']
};

let quiz = newQuiz();

function newQuiz() {
  return { phase: 'how', questions: [], i: 0, picked: null, score: 0, missed: [], best: 0 };
}

// questions you haven't seen yet come first
function pickQuestions() {
  const seen = quiz.questions.map((x) => x.question);
  const all = shuffle(quizBank);
  const fresh = all.filter((x) => !seen.includes(x.question));
  const old = all.filter((x) => seen.includes(x.question));
  return shuffle([...fresh, ...old].slice(0, QUIZ_SIZE)).map((x) => ({ ...x, order: shuffle([0, 1, 2]) }));
}

function startQuiz() {
  quiz = { ...newQuiz(), phase: 'questions', questions: pickQuestions(), best: quiz.best };
  say('Question one. I put C.');
  drawQuiz();
  focusOn('.options .option');
}

function answerQuiz(i) {
  if (quiz.picked !== null) return;
  const right = i === 0;
  quiz.picked = i;
  if (right) quiz.score++;
  else quiz.missed.push(quiz.questions[quiz.i].lesson);

  say(quizLines[right ? 'right' : 'wrong'][quiz.i % 4]);
  drawQuiz();
  focusOn('.main-action');
}

function nextQuestion() {
  if (quiz.i === QUIZ_SIZE - 1) {
    endQuiz();
    return;
  }
  quiz.i++;
  quiz.picked = null;
  say('Next. I am on a roll.');
  drawQuiz();
  focusOn('.options .option');
}

function endQuiz() {
  quiz.best = Math.max(quiz.best, quiz.score);
  if (quiz.score < QUIZ_PASS) {
    quiz.phase = 'again';
    say('We could retake it. I will hold the pencil.');
    drawQuiz();
    focusOn('.main-action');
    return;
  }
  finishStep();
  say(quiz.score === QUIZ_SIZE ? 'Ten out of ten. I also got ten. Wrong.' : 'You passed. I taught you everything I know, and you still passed.');
  showFinish();
}

function questionView() {
  const x = quiz.questions[quiz.i];
  const { picked } = quiz;
  const shown = picked !== null;
  const mark = (i) => {
    if (!shown) return '';
    if (i === 0) return picked === 0 ? 'is-right' : 'is-picked';
    return i === picked ? 'is-wrong' : '';
  };

  return {
    sentence: x.question,
    ask: !shown ? 'Pick one.' : picked === 0 ? 'Right.' : 'Not this time.',
    options: x.order.map((i) => ({ text: x.options[i], cls: mark(i), go: () => answerQuiz(i) })),
    note: shown ? x.why : '',
    noteStyle: picked === 0 ? 'is-good' : '',
    main: shown ? { text: quiz.i === QUIZ_SIZE - 1 ? 'See your score' : 'Next question', go: nextQuestion } : null
  };
}

function againView() {
  const missed = [...new Set(quiz.missed)].sort();
  return {
    sentence: `${quiz.score} of ${QUIZ_SIZE}. You need ${QUIZ_PASS}.`,
    ask: 'Look back, then try again. Here is what tripped you up:',
    note: `${missed.map((i) => `Lesson ${i + 1}: ${lessons[i].title}`).join('. ')}.`,
    main: { text: 'Try again with a new mix', go: startQuiz },
    second: { text: `Go back to Lesson ${missed[0] + 1}`, go: () => go(steps.findIndex((x) => x.lesson === missed[0])) }
  };
}

function drawQuiz() {
  const views = {
    how: () => ({
      sentence: '10 questions. Get 7 right to finish the module.',
      ask: 'One try on each. You see the right answer after every question. If you miss, you can take it again with a new mix of questions.',
      main: { text: 'Start the quiz', go: startQuiz }
    }),
    questions: questionView,
    again: againView
  };
  drawPlay({ ...views[quiz.phase](), quiz: true });

  const shown = quiz.phase === 'questions' && quiz.picked !== null;
  setFace(quiz.phase === 'again' || (shown && quiz.picked) ? 'smug' : shown ? 'happy' : 'usual');
  drawHead({ title: 'Module quiz', count: quiz.phase === 'questions' ? `Question ${quiz.i + 1} of ${QUIZ_SIZE}` : '' });
  drawFooter({});
}

function openQuiz() {
  if (quiz.phase !== 'questions') quiz = { ...newQuiz(), questions: quiz.questions, best: quiz.best };
  say('A quiz? I already wrote my name on it. We are halfway done.');
  drawQuiz();
}
