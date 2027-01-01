const SNAKE_FONT = 'Tahoma, Verdana, sans-serif';

// ---------- things that move on their own

function snakePace() {
  const pace = speed === 1 ? 260 : [170, 160, 155 - snake.got * 3][snake.level];
  return pace + (board.small ? 40 : 0);
}

function touching(a, b) {
  return a.x < b.x + b.w + 6 && b.x < a.x + a.w + 6 && a.y < b.y + b.h + 4 && b.y < a.y + a.h + 4;
}

function driftWords() {
  const { words, cols, size } = board;
  words.forEach((a, i) => words.slice(i + 1).forEach((b) => {
    if (!touching(a, b)) return;
    const [left, right] = a.x + a.w / 2 < b.x + b.w / 2 ? [a, b] : [b, a];
    left.drift = -Math.abs(left.drift);
    right.drift = Math.abs(right.drift);
  }));
  words.forEach((b) => {
    const max = cols * size - 3 - b.w;
    b.x += b.drift * (speed === 1 ? 0.5 : 1);
    if (b.x >= 3 && b.x <= max) return;
    b.drift *= -1;
    b.x = Math.max(3, Math.min(b.x, max));
  });
}

// in level 3 the jokes keep copying themselves
function copyJoke(time) {
  if (time - board.copiedAt < (speed === 1 ? 8000 : 4500)) return;
  board.copiedAt = time;
  const jokes = board.words.filter((b) => b.bad);
  if (!jokes.length || jokes.length >= (board.small ? 4 : 8)) return;
  const joke = randomFrom(jokes);
  if (addWord({ text: joke.text, bad: true })) popup(joke, 'Copied!', false);
}

function placeBattery(time) {
  const { size, cols, rows, body, words, battery } = board;
  if (battery && time > battery.until) {
    board.battery = null;
    board.batteryAt = time + 9000;
  }
  if (board.battery || board.batteries > 1 || time < board.batteryAt) return;

  for (let i = 0; i < 40; i++) {
    const x = Math.floor(Math.random() * cols);
    const y = Math.floor(Math.random() * rows);
    const px = (x + 0.5) * size;
    const py = (y + 0.5) * size;
    const onSnake = body.some((b) => Math.abs(b.x - x) + Math.abs(b.y - y) < 3);
    const onWord = words.some((b) => px > b.x - size && px < b.x + b.w + size && py > b.y - size && py < b.y + b.h + size);
    if (onSnake || onWord) continue;
    board.battery = { x, y, until: time + (speed === 1 ? 11000 : 7500) };
    board.batteries++;
    return;
  }
}

function snakeTick() {
  const el = find('.snake-canvas');
  if (!board || !el.clientWidth) return;
  const time = Date.now();

  if (playing() && board.running) {
    board.pace = snakePace();
    if (speed !== 2 && time - board.movedAt > board.pace) {
      board.movedAt = time;
      moveSnake();
    }
  }
  if (playing() && board.running) {
    if (snake.level > 0 && speed !== 2) driftWords();
    if (snake.level === 2) copyJoke(time);
    placeBattery(time);
  }
  drawBoard(el, time);
}

// ---------- drawing

function drawBoard(el, time) {
  const x = openCanvas(el);
  const { size, cols, rows } = board;
  x.fillStyle = '#05103f';
  x.fillRect(0, 0, el.clientWidth, el.clientHeight);
  if (board.shake) {
    board.shake--;
    x.translate(board.shake % 2 ? 5 : -5, 0);
  }
  x.translate((el.clientWidth - cols * size) / 2, (el.clientHeight - rows * size) / 2);
  x.textAlign = 'center';
  x.textBaseline = 'middle';

  drawGrid(x);
  board.words.forEach((b) => drawWord(x, b));
  if (board.battery) drawBattery(x, time);
  drawBody(x, time);
  drawBits(x, time);
  drawPops(x, time);
  if (board.banner) drawBanner(x, time);
  if (!board.running && !board.won && snake.phase === 'play') drawPaused(x);
}

function drawGrid(x) {
  const { size, cols, rows } = board;
  x.fillStyle = '#1a2b78';
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) x.fillRect((i + 0.5) * size - 1, (j + 0.5) * size - 1, 2, 2);
  }
}

function drawWord(x, b) {
  x.fillStyle = '#000';
  x.fillRect(b.x + 3, b.y + 4, b.w, b.h);
  x.fillStyle = '#fff';
  x.fillRect(b.x, b.y, b.w, b.h);
  x.strokeStyle = '#000';
  x.lineWidth = 3;
  x.strokeRect(b.x, b.y, b.w, b.h);
  x.fillStyle = '#000';
  x.font = `bold ${b.font}px ${SNAKE_FONT}`;
  x.fillText(b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, b.w - 10);
}

// it blinks for its last two seconds
function drawBattery(x, time) {
  const { battery, size } = board;
  if (battery.until - time < 2000 && Math.floor(time / 140) % 2 === 0) return;
  const left = battery.x * size;
  const top = battery.y * size + Math.sin(time / 160) * 3;
  const part = (color, a, b, w, h) => {
    x.fillStyle = color;
    x.fillRect(left + size * a, top + size * b, size * w, size * h);
  };
  x.globalAlpha = 0.25;
  x.fillStyle = '#ffe600';
  x.fillRect(left - 5, top - 5, size + 10, size + 10);
  x.globalAlpha = 1;
  part('#000', 0.32, 0, 0.36, 0.2);
  part('#000', 0.14, 0.12, 0.72, 0.88);
  part(GREEN, 0.24, 0.22, 0.52, 0.68);
  part('#fff', 0.44, 0.34, 0.12, 0.44);
  part('#fff', 0.32, 0.5, 0.36, 0.12);
}

// slide each piece from where it was, unless it just wrapped around an edge
function slideBody(time) {
  const { body, tail, running, movedAt, pace } = board;
  const part = running && speed !== 2 ? Math.min(1, (time - movedAt) / pace) : 1;
  return body.map((b, i) => {
    const from = body[i + 1] || tail;
    if (!from || part === 1 || Math.abs(from.x - b.x) + Math.abs(from.y - b.y) !== 1) return b;
    return { x: from.x + (b.x - from.x) * part, y: from.y + (b.y - from.y) * part };
  });
}

function drawBody(x, time) {
  const { size, body, text } = board;
  const hurt = board.safe && Math.floor(time / 120) % 2;
  const cell = (b, color) => {
    x.fillStyle = '#000';
    x.fillRect(b.x * size, b.y * size, size, size);
    x.fillStyle = hurt ? '#ff8a7a' : color;
    x.fillRect(b.x * size + 2, b.y * size + 2, size - 4, size - 4);
  };
  const sliding = slideBody(time);

  for (let i = body.length - 1; i > 0; i--) cell(body[i], '#3fcf62');
  for (let i = body.length - 1; i > 0; i--) {
    const letter = (text[text.length - i] || '').trim();
    cell(sliding[i], letter ? '#7cff9b' : '#3fcf62');
    x.fillStyle = '#05103f';
    x.font = `bold ${Math.round(size * 0.66)}px ${SNAKE_FONT}`;
    x.fillText(letter, (sliding[i].x + 0.5) * size, (sliding[i].y + 0.5) * size + 1);
  }
  drawHeadPiece(x, sliding[0], hurt, time);
}

function drawHeadPiece(x, head, hurt, time) {
  const { size, words, ateAt, way } = board;
  const chewing = time - ateAt < 160;
  const full = size + 12 + (chewing ? 8 : 0);
  const cx = (head.x + 0.5) * size;
  const cy = (head.y + 0.5) * size;
  const u = full / 12;
  const part = (color, a, b, w, h) => {
    x.fillStyle = color;
    x.fillRect(cx - full / 2 + a * u, cy - full / 2 + b * u, w * u, h * u);
  };
  const [dx, dy] = ways[way];
  const hungry = words.some((b) => Math.abs(b.x + b.w / 2 - cx) < b.w / 2 + size * 2 && Math.abs(b.y + b.h / 2 - cy) < size * 2.2);

  part('#000', 0, 0, 12, 12);
  part('#e9ecf7', 0.7, 0.7, 10.6, 10.6);
  part(hurt ? '#b0021b' : '#0a1f8f', 1.7, 1.7, 8.6, 8.6);
  part('#7cff9b', 3 + dx, 3.5 + dy, 2, 1.8);
  part('#7cff9b', 7 + dx, 3.5 + dy, 2, 1.8);
  if (hungry || chewing) part('#7cff9b', 4 + dx, 6 + dy * 0.6, 4, 3);
  else part('#7cff9b', 3.5 + dx, 7.2 + dy * 0.6, 5, 1.2);
}

function drawBits(x, time) {
  board.bits = board.bits.filter((b) => time - b.at < 650);
  board.bits.forEach((b) => {
    const t = (time - b.at) / 1000;
    x.globalAlpha = 1 - t / 0.65;
    x.fillStyle = b.color;
    x.fillRect(b.x + b.dx * t, b.y + b.dy * t + 260 * t * t, b.size, b.size);
  });
  x.globalAlpha = 1;
}

function drawPops(x, time) {
  board.pops = board.pops.filter((b) => time - b.at < 900);
  x.font = `bold 26px ${SNAKE_FONT}`;
  board.pops.forEach((b) => {
    x.globalAlpha = 1 - (time - b.at) / 900;
    x.fillStyle = b.good ? '#ffe600' : '#ff8a7a';
    x.fillText(b.text, b.x, b.y - (time - b.at) / 22);
  });
  x.globalAlpha = 1;
}

function wrapText(x, text, max) {
  const lines = [''];
  text.split(' ').forEach((word) => {
    const line = lines[lines.length - 1];
    const longer = line ? `${line} ${word}` : word;
    if (x.measureText(longer).width > max) lines.push(word);
    else lines[lines.length - 1] = longer;
  });
  return lines;
}

function drawBanner(x, time) {
  const { banner, small, cols, rows, size, won } = board;
  if (time - banner.at > (won ? 1600 : 1400)) return;
  const height = small ? 26 : 38;
  x.font = `bold ${small ? 20 : 30}px ${SNAKE_FONT}`;
  x.lineWidth = 8;
  x.lineJoin = 'round';
  x.strokeStyle = '#000';
  x.fillStyle = '#ffe600';

  const lines = wrapText(x, banner.text, cols * size - 40);
  lines.forEach((line, i) => {
    const y = rows * size / 2 + (i - (lines.length - 1) / 2) * height;
    x.strokeText(line, cols * size / 2, y);
    x.fillText(line, cols * size / 2, y);
  });
}

function drawPaused(x) {
  const { small, began, cols, rows, size } = board;
  const text = began
    ? (small ? 'Paused. Swipe to go' : 'Paused. Press an arrow key to go')
    : (small ? 'Tap or swipe to start' : 'Press an arrow key to start');
  x.fillStyle = '#000';
  x.fillRect(0, rows * size - 44, cols * size, 44);
  x.fillStyle = '#ffe600';
  x.font = `bold ${small ? 17 : 22}px ${SNAKE_FONT}`;
  x.fillText(text, cols * size / 2, rows * size - 20);
}
