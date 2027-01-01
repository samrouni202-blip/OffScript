const LETTERS = 'ABCD';
const UNSURE = /\b(maybe|might|probably|possibly|perhaps|think|guess|idk|lol)\b|[?!]/i;
const SMALL_WORDS = /^(of|the|a|an|and|in|on|to|for|at|by)$/i;

let fake = newFake();
let fakeResult = { you: 0, script: 0, firstRight: 0, finalRight: 0, fooled: 0 };
let ideaCount = -1;

function newFake() {
  return {
    phase: 'how', page: 0, round: 0, you: 0, script: 0, firstRight: 0, finalRight: 0, fooled: 0,
    answers: [], votes: [], mine: '', first: null, pick: null, clue: false, believed: 0, scriptGot: 0
  };
}

function setFake(changes, line) {
  Object.assign(fake, changes);
  if (line) say(line);
  drawFake();
}

// ---------- judging an answer

// plain words only, with no plurals, so "Dogs!" and "dog" count as the same word
function plainWords(text) {
  return text.toLowerCase()
    .replace(/['\u2019]s\b/g, '')
    .replace(/[^a-z0-9 ]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((x) => x.length > 3 ? x.replace(/s$/, '') : x);
}

function sameText(a, b) {
  return plainWords(a).join(' ') === plainWords(b).join(' ');
}

function repeats(words) {
  return words.length > 1 && new Set(words).size * 2 <= words.length;
}

function checkLength(text, real) {
  const words = plainWords(text);
  const min = Math.max(5, Math.ceil(real.length / 3));
  const max = Math.floor(real.length * 1.8);
  const n = text.length;
  if (repeats(words)) return [false, 'You said the same word twice. Nobody talks like that.'];
  if (!n) return [false, `The same size as the real answer: about ${min} to ${max} letters.`];
  if (n > max) return [false, `${n} letters is too long. Stay under ${max}.`];
  if (n < min) return [false, `${n} letters is too short. Write at least ${min}.`];
  return [true, `${n} letters. Good size.`];
}

function checkTopic(text, { topicWords, example }) {
  const words = plainWords(text);
  if (plainWords(topicWords).some((x) => words.includes(x))) return [true, 'It has a word people expect here.'];
  return [false, `Use a word people expect here, like ${example}.`];
}

function checkSure(text) {
  const unsure = text.match(UNSURE);
  if (unsure) return [false, `Take out "${unsure[0]}". It sounds unsure.`];
  if (!text) return [false, 'No "maybe", "I think", question marks or exclamation points.'];
  return [true, 'Nothing in it sounds unsure.'];
}

function checkFake(text) {
  const x = rounds[fake.round];
  const t = text.trim();
  return [
    ['Right length', ...checkLength(t, x.real)],
    ['On topic', ...checkTopic(t, x)],
    ['Sounds sure', ...checkSure(t)]
  ].map(([title, ok, why]) => ({ title, ok, why }));
}

function isBorrowed(text) {
  return rounds[fake.round].ideas.some((x) => sameText(x, text));
}

function foolCount(text) {
  if (repeats(plainWords(text))) return 0;
  const passed = checkFake(text).filter((x) => x.ok).length;
  return Math.min(isBorrowed(text) ? 2 : 4, [0, 1, 3, 4][passed]);
}

function fakeMistake(text) {
  const { tooClose, fakes, real } = rounds[fake.round];
  const words = plainWords(text);
  const hasAll = (list) => list.every((x) => words.includes(plainWords(x)[0]));
  if (!words.length) return 'Write something first.';
  if (repeats(words)) return 'You said the same word twice. Nobody talks like that.';
  if (tooClose.some(hasAll) || [...fakes, real].some((x) => sameText(x, text))) return 'That is too close to an answer already in this round. Try another.';
  return '';
}

// make it look like the other answers, so capitals don't give it away
function tidyFake(text) {
  const cap = (x) => x.charAt(0).toUpperCase() + x.slice(1);
  const t = text.replace(/\.+$/, '');
  if (fake.round < 3) return cap(t);
  return t.split(' ').map((x, i) => i && SMALL_WORDS.test(x) ? x.toLowerCase() : cap(x)).join(' ');
}

// ---------- playing a round

function handIn(e) {
  e.preventDefault();
  const input = find('.fake-input');
  const text = input.value.replace(/\s+/g, ' ').trim();
  const mistake = fakeMistake(text);
  if (mistake) {
    setText('.fake-error', mistake);
    input.focus();
    return;
  }

  const { real, fakes } = rounds[fake.round];
  const mine = tidyFake(text);
  const answers = shuffle([
    { text: real, from: 'real' },
    { text: mine, from: 'you' },
    ...shuffle(fakes).slice(0, 2).map((x) => ({ text: x, from: 'script' }))
  ]);
  const votes = checkFake(mine).map((x, i) => ({ ok: x.ok, text: voters[i][x.ok ? 'fooled' : 'notFooled'] }));
  input.value = '';
  setFake({ mine, answers, votes, phase: 'vote' }, 'Ooh, that one is good. I almost believed it.');
  startShow();
  focusOn('.answers .option:not(.is-mine)');
}

function vote(i) {
  const { phase, answers, clue } = fake;
  if (answers[i].from === 'you') return;
  if (phase === 'vote' || (phase === 'check' && !clue)) {
    setFake({ first: i, phase: 'check' }, 'Lock it in. Never look back. Never look anything up.');
    focusOn('.clue-button');
  } else if (phase === 'check') {
    runShow(i);
  }
}

// guessing without the clue is worth double
function stake() {
  return fake.clue ? 3 : 6;
}

function roundTimes() {
  return fake.round === rounds.length - 1 ? 2 : 1;
}

function runShow(pick) {
  const { believed, scriptGot } = sendCrowd(pick);
  setFake({ pick, believed, scriptGot, phase: 'run' }, 'Everybody run!');
  later(showResult, calm.matches ? 60 : SHOW_TIME);
}

function showResult() {
  if (fake.phase !== 'run') return;
  const { answers, pick, first, believed, scriptGot } = fake;
  const right = answers[pick].from === 'real';
  const times = roundTimes();
  const line = !right ? 'You fell in with everyone else. Hi.'
    : believed > 2 ? 'You dropped your own class. I am so proud.'
      : 'You stood on the real one. Boring, but correct.';

  skipShow();
  setFake({
    phase: 'show',
    firstRight: fake.firstRight + (answers[first].from === 'real' ? 1 : 0),
    finalRight: fake.finalRight + (right ? 1 : 0),
    fooled: fake.fooled + believed,
    you: fake.you + (believed + (right ? stake() : 0)) * times,
    script: fake.script + (scriptGot + (right ? 0 : stake())) * times
  }, line);
  focusOn('.round-button');
}

function nextRound() {
  if (fake.round < rounds.length - 1) {
    setFake({ round: fake.round + 1, phase: 'write', answers: [], votes: [], first: null, pick: null, clue: false }, 'Tip: short and boring fools more people.');
    focusOn('.fake-input');
    if (window.innerWidth <= PHONE) window.scrollTo(0, 0);
    return;
  }
  const { you, script, firstRight, finalRight, fooled } = fake;
  fakeResult = { you, script, firstRight, finalRight, fooled };
  finishStep();
  fake = newFake();
  go(step + 1);
}

function borrowIdea() {
  const { ideas } = rounds[fake.round];
  ideaCount++;
  find('.fake-input').value = ideas[ideaCount % ideas.length];
  setText('.fake-error', '');
  say('Take that one. I would believe it.');
  drawChecks();
}

// ---------- drawing

function drawChecks() {
  const text = find('.fake-input').value;
  const n = foolCount(text);
  find('.check-list').innerHTML = checkFake(text)
    .map((x) => `<p class="check${x.ok ? ' is-passed' : ''}"><b>${x.title}</b><span>${safe(x.why)}</span></p>`)
    .join('');

  let count = 'Type an answer to see how many classmates it would fool.';
  if (text.trim()) count = n ? `This would fool ${n} of your 6 classmates.` : 'This would not fool anyone yet.';
  if (text.trim() && n === 2) count += ' Borrowed ideas stop at 2.';
  setText('.fool-count', count);
}

function answerHtml(x, i) {
  const { phase, pick, first } = fake;
  const shown = phase === 'show';
  const picked = (shown || phase === 'run' ? pick : first) === i;
  const cls = ['option'];
  if (x.from === 'you') cls.push('is-mine');
  if (shown && x.from === 'real') cls.push('is-right');
  else if (picked) cls.push(shown ? 'is-wrong' : 'is-picked');

  const names = { real: rounds[fake.round].realLabel || 'Real', you: 'Yours', script: 'SCRIPT\'s fake' };
  const tag = shown || x.from === 'you' ? names[x.from] : '';
  return `<button type="button" class="${cls.join(' ')}" data-answer="${i}" aria-pressed="${picked}"><i>${LETTERS[i]}</i><span>${safe(x.text)}</span><b>${tag}</b></button>`;
}

function whyFake() {
  const { believed, mine, votes } = fake;
  if (believed === 4) return 'Your fake looked right, fit the topic and sounded sure. That is why it worked.';
  const failed = checkFake(mine).filter((x) => !x.ok).map((x) => x.title.toLowerCase());
  if (failed.length) return `More would have believed it if it passed: ${failed.join(' and ')}.`;
  const no = votes.find((x) => !x.ok);
  if (no) return `Why some kids did not believe yours: ${no.text}`;
  return believed === 2 ? 'That was a borrowed idea. Write your own to fool up to 4.' : '';
}

function resultHtml() {
  const { believed, scriptGot, answers, pick, round } = fake;
  const right = answers[pick].from === 'real';
  const times = roundTimes();
  const who = believed ? `${believed} ${believed === 1 ? 'classmate' : 'classmates'}` : 'Nobody';
  const found = right ? ` You found the real one: +${stake() * times}.` : '';
  const score = `${who} believed your fake: +${believed * times}.${found} SCRIPT gets +${(scriptGot + (right ? 0 : stake())) * times}.`;
  return `
    <p><b>${score}</b> ${whyFake()}</p>
    <p>${rounds[round].after}</p>
    <button type="button" class="button button-yellow next-button round-button" data-do="next">${round === rounds.length - 1 ? 'Take the quiz' : 'Next round'}</button>`;
}

function checkHtml() {
  const { clue, first, round } = fake;
  const times = roundTimes();
  const text = clue
    ? `Clue: ${rounds[round].clue}`
    : `Two choices. Lock in now: ${6 * times} points if you are right. See a clue first: ${3 * times} points if you are right. If you are wrong, SCRIPT gets those points.`;
  return `
    <p>${text}</p>
    ${clue ? '' : '<button type="button" class="button clue-button" data-do="clue">See the clue first</button>'}
    <button type="button" class="button button-yellow keep-button" data-do="keep">${clue ? 'Stay on' : 'Lock in'} ${LETTERS[first]} for ${stake() * times}</button>`;
}

function fakeIntro() {
  const { phase, round, first, clue, answers, pick } = fake;
  if (phase === 'write') return 'Step 1: Make up a wrong answer that sounds real.';
  if (phase === 'vote') return round === 3 ? 'Step 2: The newspaper printed one of these fake titles. Click it.' : 'Step 2: One of these is real. Click the one you believe.';
  if (phase === 'check') return clue ? 'Now that you have a clue, stay where you are or click another answer.' : `You are standing on ${LETTERS[first]}. Changed your mind? Click another answer.`;
  if (phase === 'run') return 'Step 3: Every fake falls. The real answer stays up.';
  if (answers[pick].from === 'real') return 'You found the real answer.';
  return `That was a fake. The real answer was ${LETTERS[answers.findIndex((x) => x.from === 'real')]}.`;
}

function drawFake() {
  const { phase, round, you, script, answers, pick } = fake;
  if (phase === 'how') {
    drawHow(fake.page ? fakeText.checks : fakeText.how);
    setFace('usual');
    drawHead({ title: 'Be the SCRIPT' });
    drawFooter({ next: true, label: fake.page ? 'Play' : 'Next: what classmates check' });
    return;
  }

  const bars = {
    vote: () => '<p>You will stand on the answer you click. You cannot pick your own.</p>',
    check: checkHtml,
    run: () => '<p>The floor opens under every fake answer.</p><button type="button" class="button" data-do="skip">Skip to the end</button>',
    show: resultHtml
  };
  showPart('fake');
  drawHead({ title: 'Be the SCRIPT', intro: fakeIntro(), count: round === 3 ? 'Last round: double points' : `Round ${round + 1} of 4` });
  drawFooter({});
  setFace(phase !== 'show' ? 'usual' : answers[pick].from === 'real' ? 'happy' : 'smug');
  setText('.your-score', you);
  setText('.script-score b', script);
  setText('.round-question', rounds[round].question);

  find('.fake-form').hidden = phase !== 'write';
  find('.vote').hidden = phase === 'write';
  if (phase === 'write') {
    setText('.fake-error', '');
    drawChecks();
    return;
  }
  find('.answers').innerHTML = answers.map(answerHtml).join('');
  find('.stage-bar').innerHTML = bars[phase]();
  find('.stage-bar').classList.toggle('is-result', phase === 'show');
}

function openFake() {
  say('You get my job today: making things up. Good luck.');
  drawFake();
  if (fake.answers.length) startShow();
}

function nextFake() {
  if (!fake.page) {
    setFake({ page: 1 }, 'I pass all three every time. Even when I am wrong.');
    focusOn('.paper-title');
    return;
  }
  setFake({ phase: 'write' }, 'You get my job today: making things up. Good luck.');
  focusOn('.fake-input');
}

// leaving while the floor is opening puts you back before you voted
function leaveFake() {
  stopShow();
  if (fake.phase === 'run') Object.assign(fake, { phase: 'check', pick: null });
}

function resetFake() {
  fake = newFake();
}

find('.fake-form').addEventListener('submit', handIn);
find('.fake-input').addEventListener('input', () => {
  setText('.fake-error', '');
  drawChecks();
});
find('.idea-button').addEventListener('click', borrowIdea);

find('.answers').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-answer]');
  if (btn) vote(Number(btn.dataset.answer));
});

find('.stage-bar').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-do]');
  if (!btn) return;
  const jobs = {
    next: nextRound,
    skip: showResult,
    keep: () => runShow(fake.first),
    clue: () => {
      setFake({ clue: true }, 'Reading. How dull.');
      focusOn('.keep-button');
    }
  };
  jobs[btn.dataset.do]();
});
