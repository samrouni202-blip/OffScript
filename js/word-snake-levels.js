const ways = { U: [0, -1], D: [0, 1], L: [-1, 0], R: [1, 0] };
const opposite = { U: 'D', D: 'U', L: 'R', R: 'L' };
const keyWays = {
  ArrowUp: 'U', ArrowDown: 'D', ArrowLeft: 'L', ArrowRight: 'R',
  w: 'U', s: 'D', a: 'L', d: 'R', W: 'U', S: 'D', A: 'L', D: 'R'
};
const speeds = ['Normal', 'Slow', 'One step per press'];

// snake is what the page shows, board is everything on the canvas
let snake = newSnake();
let board = null;
let speed = 0;
let bestScore = 0;
let snakeTimer = null;
let swipe = null;

function newSnake() {
  return { level: 0, phase: 'how', points: 0, saved: 0, combo: 0, hearts: 3, got: 0, line: '', note: '', good: true, last: '', skipped: false };
}

function setSnake(changes, line) {
  Object.assign(snake, changes);
  if (line) say(line);
  drawSnake();
}

function playing() {
  return steps[step].open === openSnake && !atEnd && snake.phase === 'play' && board;
}

// three good bites in a row doubles your points, six triples them
function comboTimes(n) {
  return n >= 6 ? 3 : n >= 3 ? 2 : 1;
}

// ---------- setting up

function startLevel(level) {
  const { line, start, sentences } = snakeLevels[level];
  if (snake.phase !== 'lost') snake.saved = snake.points;
  board = null;
  setSnake({
    level,
    phase: 'play',
    points: snake.saved,
    skipped: false,
    hearts: 3,
    got: 0,
    combo: 0,
    line: start || sentences[0].start,
    note: 'Go off one side and you come back on the other.',
    good: true
  }, line);
  setUpBoard(find('.snake-canvas'));
  clearInterval(snakeTimer);
  snakeTimer = setInterval(snakeTick, 16);
  if (window.innerWidth <= PHONE) find('.snake-canvas').scrollIntoView({ block: 'center' });
}

function setUpBoard(el) {
  const small = el.clientWidth < 700;
  const size = small ? 26 : el.clientHeight < 340 ? 30 : 36;
  const cols = Math.floor(el.clientWidth / size);
  const rows = Math.floor(el.clientHeight / size);
  const y = Math.floor(rows / 2);

  board = {
    size, cols, rows, small,
    way: 'R', queue: [], running: false, began: false, won: false,
    body: [{ x: 3, y }, { x: 2, y }, { x: 1, y }], tail: null, grow: 0, text: '', safe: 0,
    words: [], item: 0, slot: 0, ate: '', odd: 0, moves: 0,
    battery: null, batteryAt: Date.now() + 7000, batteries: 0,
    movedAt: 0, pace: 170, copiedAt: 0, ateAt: 0, shake: 0,
    bits: [], pops: [], banner: null
  };
  serveWords();
}

// put a word on the board, away from the snake and the other words
function addWord(word) {
  const { size, cols, rows, small, body, battery, words } = board;
  const font = small ? 16 : size > 30 ? 21 : 18;
  const label = word.copies ? `${word.text}  x${word.copies}` : word.text;
  const w = label.length * font * 0.6 + 22;
  const h = size + 2;
  const headX = (body[0].x + 0.5) * size;
  const headY = (body[0].y + 0.5) * size;

  for (let i = 0; i < 300; i++) {
    const picky = i < 200;
    const gap = picky ? 12 : 2;
    const x = 4 + Math.random() * (cols * size - w - 8);
    const y = 4 + Math.random() * (rows * size - h - 8);

    const nearHead = x < headX + size * (picky ? 4 : 2) && x + w > headX - size * 2 && y < headY + size * 2 && y + h > headY - size * 2;
    const onBattery = battery && x < (battery.x + 2) * size && x + w > (battery.x - 1) * size && y < (battery.y + 2) * size && y + h > (battery.y - 1) * size;
    const onWord = words.some((b) => x < b.x + b.w + gap && x + w + gap > b.x && y < b.y + b.h + gap && y + h + gap > b.y);
    if (nearHead || onBattery || onWord) continue;

    words.push({ ...word, label, font, x, y, w, h, drift: (Math.random() < 0.5 ? -1 : 1) * (small ? 0.18 : 0.3) });
    return true;
  }
  return false;
}

function serveWords() {
  const serve = [serveSentence, serveCopies, serveFacts][snake.level];
  serve(snakeLevels[snake.level]);
}

function serveSentence({ sentences }) {
  const x = sentences[board.item];
  const odd = board.slot && x.afterOdd && x.afterOdd[board.ate];
  board.words = [];
  board.after = odd ? ` after "${board.ate}"` : '';
  shuffle(odd || x.words[board.slot]).forEach((y) => addWord({ text: y.word, percent: y.percent, line: y.line }));
}

function serveCopies({ sentences }) {
  const { words } = sentences[board.item];
  const most = Math.max(...words.map((x) => x.copies));
  const hasTrue = words.some((x) => x.isTrue);
  board.words = [];
  board.moves = 0;
  // the right pick starts with 12 copies, and the jokes catch up while you wait
  shuffle(words).forEach((x) => {
    const ahead = x.isTrue || (!hasTrue && x.copies === most);
    addWord({ text: x.word, isTrue: x.isTrue, top: x.copies, copies: ahead ? 12 : Math.min(x.copies, 2) });
  });
}

function serveFacts({ facts, jokes }) {
  const count = board.small ? 2 : 4;
  const fillUp = (list, bad) => {
    for (let i = 0; i < 20 && board.words.filter((x) => !!x.bad === bad).length < count; i++) {
      const text = randomFrom(list);
      if (bad || !board.words.some((x) => x.text === text)) addWord({ text, bad });
    }
  };
  fillUp(facts, false);
  if (board.copiedAt) return;
  fillUp(jokes, true);
  board.copiedAt = Date.now();
}

// ---------- moving

function turn(way) {
  if (!playing() || board.won) return;
  const { queue } = board;
  const facing = queue.length ? queue[queue.length - 1] : board.way;

  if (!board.running) {
    board.running = true;
    board.began = true;
    board.movedAt = Date.now();
  }
  if (way !== facing && opposite[way] !== facing && queue.length < 2) queue.push(way);
  if (speed === 2 && opposite[way] !== facing) moveSnake();
}

function moveSnake() {
  const { body, cols, rows, size, queue } = board;
  if (queue.length) board.way = queue.shift();
  const [dx, dy] = ways[board.way];
  const head = { x: (body[0].x + dx + cols) % cols, y: (body[0].y + dy + rows) % rows };

  if (board.safe) board.safe--;
  const solid = board.grow ? body : body.slice(0, -1);
  if (!board.safe && solid.some((b) => b.x === head.x && b.y === head.y)) {
    hurtSnake('Ouch. SCRIPT bit its own sentence.', 'I taste like static.');
    return;
  }

  body.unshift(head);
  board.tail = null;
  if (board.grow) board.grow--;
  else board.tail = body.pop();

  if (board.battery && board.battery.x === head.x && board.battery.y === head.y) {
    eatBattery();
    return;
  }
  if (snake.level === 1) growCopies();

  const x = (head.x + 0.5) * size;
  const y = (head.y + 0.5) * size;
  const i = board.words.findIndex((b) => x > b.x - 3 && x < b.x + b.w + 3 && y > b.y - 3 && y < b.y + b.h + 3);
  if (i >= 0) eatWord(board.words.splice(i, 1)[0]);
}

function growCopies() {
  board.moves++;
  if (board.moves % 3) return;
  board.words.forEach((b) => {
    if (b.isTrue || b.copies >= b.top) return;
    b.copies = Math.min(b.top, b.copies + (b.copies > 12 ? 3 : 1));
    b.label = `${b.text}  x${b.copies}`;
  });
}

function hurtSnake(note, line) {
  const { body, size } = board;
  const hearts = snake.hearts - 1;
  beep(110, 220);
  body.length = Math.min(body.length, 3);
  Object.assign(board, { text: '', grow: 0, safe: 8, tail: null, shake: calm.matches ? 0 : 12 });
  burst((body[0].x + 0.5) * size, (body[0].y + 0.5) * size, ['#ff8a7a', '#ff4d5e'], 16);

  if (hearts) {
    setSnake({ hearts, combo: 0, note, good: false }, line);
    return;
  }
  setSnake({ hearts, combo: 0, phase: 'lost' }, 'You ran out of hearts. I never had one.');
  focusOn('.level-button');
}

// ---------- eating

function popup(at, text, good) {
  board.pops.push({ x: at.x + at.w / 2, y: at.y, text, good, at: Date.now() });
}

function burst(x, y, colors, count) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const force = 60 + Math.random() * 190;
    board.bits.push({
      x, y,
      dx: Math.cos(angle) * force,
      dy: Math.sin(angle) * force - 60,
      size: 4 + Math.random() * 6,
      color: colors[i % colors.length],
      at: Date.now()
    });
  }
}

function eatBattery() {
  const { battery, size } = board;
  const heal = snake.hearts < 3;
  board.battery = null;
  board.batteryAt = Date.now() + 12000;
  burst((battery.x + 0.5) * size, (battery.y + 0.5) * size, ['#ffe600', '#7cff9b'], 18);
  popup({ x: battery.x * size, y: battery.y * size, w: size }, heal ? '+1 heart' : '+15', true);
  beep(990, 120);
  setSnake(heal
    ? { hearts: snake.hearts + 1, note: 'You found a battery. One heart back.', good: true }
    : { points: snake.points + 15, note: 'You found a battery. 15 bonus points.', good: true }, 'Mmm. Lithium.');
}

// the letters you eat show up on the snake
function swallow(text) {
  const letters = text.toUpperCase().replace(/[^A-Z0-9]/g, '');
  board.grow += letters.length + (board.text ? 1 : 0);
  board.text += (board.text ? ' ' : '') + letters;
}

function eatWord(word) {
  const eat = [eatSentence, eatCopies, eatFact][snake.level];
  const mostCopies = Math.max(word.copies || 0, ...board.words.map((b) => b.copies || 0));
  const good = [word.percent >= 50, word.copies === mostCopies, !word.bad][snake.level];
  const combo = good ? snake.combo + 1 : 0;
  const times = comboTimes(combo);

  board.ateAt = Date.now();
  burst(word.x + word.w / 2, word.y + word.h / 2, good ? ['#ffe600', '#7cff9b', '#fff'] : ['#ffb347', '#ff8a7a'], good ? 14 + times * 4 : 8);
  eat(word, { good, combo, times, tag: times > 1 ? ` x${times}` : '' });
}

function eatSentence(word, { combo, times, tag }) {
  const { sentences } = snakeLevels[0];
  const x = sentences[board.item];
  const { text, percent } = word;
  board.odd = (board.slot ? board.odd : 0) + (percent === 1 ? 1 : 0);
  const wild = board.odd === 3;
  const points = (percent >= 50 ? 10 : percent > 10 ? 5 : 1) * times + (wild ? 30 : 0);
  const line = `${snake.line} ${text}`;

  swallow(text);
  board.ate = text;
  popup(word, `+${points}${tag}`, points > 4);
  beep(points > 4 ? 560 + Math.min(combo, 9) * 50 : 260, 90);

  const note = percent >= 50 ? `"${text}" was ${percent}% likely${board.after}. Good pick.`
    : percent > 10 ? `"${text}" was ${percent}% likely${board.after}. It could happen.`
      : `"${text}" was only ${percent}% likely${board.after}. Weird, but it is in there now.`;
  const changes = { points: snake.points + points, combo, note, good: percent > 10 };

  if (board.slot < x.words.length - 1) {
    board.slot++;
    setSnake({ ...changes, line: line + x.joins[board.slot - 1] }, percent > 10 ? '' : word.line || 'Finally, some personality.');
    serveWords();
    return;
  }

  if (wild) changes.note = 'All three were unlikely, and it still reads like a sentence. +30 bonus.';
  if (board.item === sentences.length - 1) {
    winLevel(changes, `${line}.`);
    return;
  }
  board.body.length = Math.min(board.body.length, 3);
  Object.assign(board, { item: board.item + 1, slot: 0, text: '', grow: 0 });
  setSnake({
    ...changes,
    got: snake.got + 1,
    line: sentences[board.item].start,
    note: wild ? changes.note : 'One finished sentence, one word at a time.',
    good: true
  }, board.item === 1 ? 'A masterpiece. Next.' : 'Publish it. Next.');
  nextSentence(`${line}.`, 1300);
}

function eatCopies(word, { good, combo, times, tag }) {
  const { sentences } = snakeLevels[1];
  const x = sentences[board.item];
  const { text, copies, isTrue } = word;
  if (!good) {
    popup(word, 'Nope', false);
    beep(200, 120);
    const why = isTrue
      ? `True, but SCRIPT would not say it. Its pile only has ${copies}.`
      : `Only ${copies} ${copies === 1 ? 'copy' : 'copies'}.`;
    setSnake({ combo: 0, note: `${why} Eat the word with the most copies.`, good: false }, 'I say what I ate the most of. Simple.');
    return;
  }

  const points = (isTrue ? 20 : 10) * times;
  const said = `${x.start} ${text}.`;
  swallow(text);
  popup(word, `+${points}${tag}`, true);
  beep(560 + combo * 50, 90);

  const changes = {
    points: snake.points + points,
    combo,
    good: true,
    note: isTrue ? 'True, and it had the most copies. You beat the jokes to it.' : `Lots of copies, but false. ${x.truth}`
  };
  if (board.item === sentences.length - 1) {
    winLevel(changes, said);
    return;
  }
  board.item++;
  setSnake({ ...changes, got: snake.got + 1, line: sentences[board.item].start }, isTrue ? 'Fine. Be boring.' : x.line);
  nextSentence(said, 1500);
}

function eatFact(word, { good, combo, times, tag }) {
  const { goal } = snakeLevels[2];
  if (!good) {
    popup(word, 'Bleh', false);
    hurtSnake(`That one was a joke. Now SCRIPT believes "${word.text}."`, 'I knew it.');
    if (snake.phase === 'play') serveWords();
    return;
  }

  const got = snake.got + 1;
  board.grow += 2;
  popup(word, `+${5 * times}${tag}`, true);
  beep(560 + Math.min(combo, 9) * 50, 90);
  const changes = { points: snake.points + 5 * times, combo, got, note: `"${word.text}" is true. ${goal - got} to go.`, good: true };
  if (got === goal) {
    winLevel(changes, '');
    return;
  }
  setSnake(changes, got === 5 ? 'I feel smarter. It itches.' : '');
  serveWords();
}

function showBanner(text) {
  board.words = [];
  board.banner = { text, at: Date.now() };
}

function nextSentence(text, ms) {
  const from = board;
  showBanner(text);
  later(() => {
    if (board === from && snake.phase === 'play') serveWords();
  }, ms);
}

// ---------- finishing a level

function winLevel(changes, last) {
  const from = board;
  const { goal } = snakeLevels[snake.level];
  Object.assign(board, { won: true, running: false, queue: [] });
  showBanner(last || 'The pile is clean!');
  burst(board.cols * board.size / 2, board.rows * board.size / 2, ['#ffe600', '#7cff9b', '#fff'], 50);
  setSnake({ ...changes, got: goal });
  later(() => {
    if (board === from && snake.phase === 'play') levelWon(last);
  }, 1500);
}

function levelWon(last) {
  beep(880, 180);
  setSnake({ phase: 'won', last }, 'You win this one. I was going easy.');
  focusOn('.level-button');
}

function skipLevel() {
  setSnake({ skipped: true, note: '', points: snake.saved });
  levelWon('');
}

function pressLevel() {
  const { phase, level } = snake;
  if (phase === 'ready' || phase === 'lost') {
    startLevel(level);
    return;
  }
  if (level < snakeLevels.length - 1) {
    setSnake({ phase: 'ready', level: level + 1, got: 0, note: '', last: '', combo: 0, hearts: 3, good: true });
    focusOn('.level-button');
    return;
  }
  bestScore = Math.max(bestScore, snake.points);
  finishStep();
  setSnake({ phase: 'end' }, snakeText.end.line);
  focusOn('.paper-title');
}

// ---------- the page around the board

function popupText() {
  const { phase, level, skipped, last } = snake;
  const x = snakeLevels[level];
  if (phase === 'won') {
    return {
      title: `Level ${level + 1} ${skipped ? 'skipped' : 'cleared'}`,
      text: skipped ? 'No problem. You can open this game again from its tab and try this level later.' : x.won,
      quote: level === 0 && last ? `Your last one: "${last}"` : '',
      button: level < 2 ? 'Next level' : 'See your score'
    };
  }
  if (phase === 'lost') {
    return {
      title: 'Out of hearts',
      text: 'This level starts over. You keep your points from the levels before it. You can also slow it down.',
      quote: '',
      button: 'Try again'
    };
  }
  return { title: x.title, text: x.text, quote: '', button: 'Start' };
}

function drawSnakeEnd() {
  const { title, facts } = snakeText.end;
  const best = bestScore > snake.points ? `Your best is ${bestScore}.` : 'That is your best so far.';
  find('[data-part="snake-end"]').innerHTML = factsHtml(facts, 'how-to snake-end');
  find('.snake-end').insertAdjacentHTML('beforeend', '<button type="button" class="button play-again">Play Word Snake again</button>');
  showPart('snake-end');
  setFace('happy');
  drawHead({ title, intro: `You scored ${snake.points} points. ${best} Game 1 is worth 15 XP, and you have it.` });
  drawFooter({ next: true, label: 'Start Lesson 3' });
}

function drawSnake() {
  const { phase, level, points, combo, hearts, got, line, last, note, good } = snake;
  const x = snakeLevels[level];
  if (phase === 'how') {
    drawHow(snakeText.how);
    setFace('usual');
    drawHead({ title: 'Word Snake' });
    drawFooter({ next: true, label: 'Play' });
    return;
  }
  if (phase === 'end') {
    drawSnakeEnd();
    return;
  }

  const times = comboTimes(combo);
  const box = popupText();
  showPart('snake');
  drawHead({ title: 'Word Snake', intro: x.title, count: `${times > 1 ? `Combo! x${times} points. ` : ''}Score: ${points}` });
  drawFooter({});
  setFace(phase === 'won' ? 'happy' : good ? 'usual' : 'smug');

  setText('.snake-sentence', phase === 'ready' ? '' : phase === 'won' && last ? last : line + (level === 2 ? '' : ' ____'));
  setText('.snake-goal', `${Math.min(got, x.goal)} of ${x.goal} ${x.unit}`);
  setText('.snake-hearts', '\u2665'.repeat(hearts) + '\u2661'.repeat(3 - hearts));
  find('.snake-hearts').setAttribute('aria-label', `${hearts} of 3 hearts left`);
  setText('.snake-note', note);
  find('.snake-note').classList.toggle('is-bad', !good);
  setText('.speed-button', `Speed: ${speeds[speed]}`);

  find('.snake-popup').hidden = phase === 'play';
  setText('.snake-popup h3', box.title);
  setText('.popup-text', box.text);
  setText('.snake-quote', box.quote);
  find('.snake-quote').hidden = !box.quote;
  setText('.level-button', box.button);
  find('.skip-level').hidden = phase !== 'lost';
}

function openSnake() {
  say(snakeText.line);
  drawSnake();
}

function nextSnake() {
  if (snake.phase === 'end') {
    go(step + 1);
    return;
  }
  setSnake({ phase: 'ready' }, 'I am the snake. I am a very good snake.');
  focusOn('.level-button');
}

// leaving in the middle of a level means starting that level again
function leaveSnake() {
  clearInterval(snakeTimer);
  board = null;
  if (snake.phase === 'play') Object.assign(snake, { phase: 'ready', points: snake.saved, hearts: 3, got: 0, combo: 0, note: '' });
}

function resetSnake() {
  snake = newSnake();
}

// ---------- steering

window.addEventListener('keydown', (e) => {
  if (!playing() || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === ' ' && !board.won && !e.target.closest('button')) {
    e.preventDefault();
    if (e.repeat) return;
    board.running = !board.running;
    board.began = true;
  } else if (keyWays[e.key]) {
    e.preventDefault();
    turn(keyWays[e.key]);
  }
});

window.addEventListener('blur', () => {
  if (board) board.running = false;
});

find('.snake-canvas').addEventListener('pointerdown', (e) => {
  swipe = { x: e.clientX, y: e.clientY, used: false };
});

window.addEventListener('pointermove', (e) => {
  if (!swipe || !playing()) return;
  const x = e.clientX - swipe.x;
  const y = e.clientY - swipe.y;
  if (Math.max(Math.abs(x), Math.abs(y)) < 18) return;
  turn(Math.abs(x) > Math.abs(y) ? (x > 0 ? 'R' : 'L') : y > 0 ? 'D' : 'U');
  swipe = { x: e.clientX, y: e.clientY, used: true };
});

// a tap turns the snake toward your finger
window.addEventListener('pointerup', (e) => {
  const tap = swipe && !swipe.used;
  swipe = null;
  if (!tap || !playing()) return;
  const edge = find('.snake-canvas').getBoundingClientRect();
  const head = board.body[0];
  const x = e.clientX - edge.left - (head.x + 0.5) * board.size;
  const y = e.clientY - edge.top - (head.y + 0.5) * board.size;
  if ('LR'.includes(board.way)) turn(y > 0 ? 'D' : 'U');
  else turn(x > 0 ? 'R' : 'L');
});

find('.dpad').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-turn]');
  if (btn) turn(btn.dataset.turn);
});

find('.level-button').addEventListener('click', pressLevel);
find('.skip-level').addEventListener('click', skipLevel);
find('.speed-button').addEventListener('click', () => {
  speed = (speed + 1) % speeds.length;
  drawSnake();
});

find('[data-part="snake-end"]').addEventListener('click', (e) => {
  if (!e.target.closest('.play-again')) return;
  snake = newSnake();
  setSnake({ phase: 'ready' }, 'Again? I was still digesting.');
  focusOn('.level-button');
});
