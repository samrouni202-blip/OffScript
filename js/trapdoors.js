const SHOW_TIME = 6100;
const RUN_TIME = 1100;
const SETTLED = 5200;

const shirts = ['#ff6b5c', '#7ccbff', '#b48cff', '#ffa02e', '#3fcf62', '#ff8fc8'];
const chatter = {
  waiting: ['Trust me.', 'Hmm.', 'That one looks real.', 'I have a feeling.', 'Which one is it?', 'Follow me!'],
  running: ['Go go go!', 'This is it.', 'Please hold.', 'I am not moving.']
};

let show = null;
let showTimer = null;

function startShow() {
  show = {
    crowd: shirts.map((color, i) => ({ i, color, x: 0.28 + i * 0.088 })),
    start: 0, order: [], real: -1, dropped: new Set(), party: false, lights: [null, null], bits: [], pops: []
  };
  clearInterval(showTimer);
  showTimer = setInterval(drawStage, 16);
}

function stopShow() {
  clearInterval(showTimer);
}

function skipShow() {
  show.start = Math.min(show.start, Date.now() - SHOW_TIME);
}

// decides who believes what: your fake first, then half the rest find the real one
function sendCrowd(pick) {
  const { answers, mine } = fake;
  const at = (from) => answers.findIndex((x) => x.from === from);
  const me = at('you');
  const real = at('real');
  const others = answers.map((x, i) => i).filter((i) => answers[i].from === 'script');

  const believed = foolCount(mine);
  const right = Math.ceil((6 - believed) / 2);
  const doors = [...Array(believed).fill(me), ...Array(right).fill(real)];
  while (doors.length < 6) doors.push(others[doors.length % 2]);

  shuffle(doors).forEach((door, i) => {
    const kid = show.crowd[i];
    kid.spot = show.crowd.slice(0, i).filter((x) => x.door === door).length;
    kid.door = door;
  });

  // your door opens last, unless you're on the real one
  show.order = shuffle([...others, me].filter((i) => i !== pick));
  if (pick !== real) show.order.push(pick);
  show.real = real;
  show.start = Date.now();
  return { believed, scriptGot: doors.filter((i) => others.includes(i)).length };
}

function ease(n) {
  const a = Math.max(0, Math.min(1, n));
  return a * a * (3 - 2 * a);
}

function opensAt(door) {
  const i = show.order.indexOf(door);
  return i < 0 ? Infinity : 1700 + i * 1100 + (i === 2 ? 700 : 0);
}

function fallen(door, t) {
  const time = t - opensAt(door) - 120;
  return t && time > 0 ? time * time / 1500 : 0;
}

// ---------- drawing

function drawStage() {
  const el = find('.stage');
  if (!el.clientWidth) return;
  const time = Date.now();
  const w = el.clientWidth;
  const h = el.clientHeight;
  const door = w / fake.answers.length;
  const s = {
    x: openCanvas(el), w, h, door, time,
    floor: Math.round(h * 0.66),
    size: Math.max(28, Math.min(58, h * 0.27, door * 0.3)),
    t: show.start ? time - show.start : 0
  };
  s.settled = s.t > SETTLED;
  s.x.textAlign = 'center';

  drawRoom(s);
  if (s.t > 900) drawLights(s);
  dropDoors(s);
  if (s.settled && !show.party) startParty(s);
  fake.answers.forEach((_, i) => drawDoor(s, i));
  show.crowd.forEach((kid) => drawClassmate(s, kid));
  drawChatter(s);
  drawYou(s);
  drawConfetti(s);
  drawPoints(s);
}

function drawRoom({ x, w, h, floor }) {
  x.fillStyle = '#05103f';
  x.fillRect(0, 0, w, h);
  x.fillStyle = '#16246e';
  for (let i = 0; i < w; i += 46) x.fillRect(i, 0, 23, floor);
  x.fillStyle = '#000';
  x.fillRect(0, floor, w, h - floor);
}

// the lights sweep while nobody knows, then settle on the real answer
function drawLights({ x, w, door, floor, time, settled }) {
  show.lights = show.lights.map((light, i) => {
    const from = light === null ? w / 2 : light;
    const to = settled ? (show.real + 0.5) * door : w / 2 + Math.sin(time / 420 + i * 2.4) * w * 0.44;
    const now = from + (to - from) * 0.12;
    x.fillStyle = 'rgba(255, 243, 166, .2)';
    x.beginPath();
    x.moveTo(i ? w * 0.8 : w * 0.2, -10);
    x.lineTo(now - door * 0.3, floor);
    x.lineTo(now + door * 0.3, floor);
    x.fill();
    return now;
  });
}

function dropDoors({ t, door, floor, size, time }) {
  show.order.forEach((i, n) => {
    if (t <= opensAt(i) || show.dropped.has(i)) return;
    show.dropped.add(i);
    const mine = fake.answers[i].from === 'you';
    const kids = show.crowd.filter((x) => x.door === i).length;
    beep(180 - n * 20, 160);
    show.pops.push({
      x: (i + 0.5) * door,
      y: floor - size * 0.5,
      text: kids ? `${mine ? 'You' : 'SCRIPT'} +${kids * roundTimes()}` : 'Empty',
      color: mine ? '#ffe600' : '#7cff9b',
      at: time
    });
  });
}

function startParty({ door, floor, size, time }) {
  show.party = true;
  if (fake.pick !== show.real) return;
  beep(880, 220);
  for (let i = 0; i < 70; i++) {
    show.bits.push({
      x: (show.real + 0.5) * door,
      y: floor - size,
      dx: (Math.random() - 0.5) * 620,
      dy: -Math.random() * 380,
      color: ['#ffe600', '#7cff9b', '#ff8a7a', '#7ccbff', '#fff'][i % 5],
      at: time
    });
  }
}

function drawDoor({ x, t, door, floor, h, time, settled }, i) {
  const left = i * door + 5;
  const w = door - 10;
  const open = t ? ease((t - opensAt(i)) / 220) : 0;
  const real = settled && i === show.real;
  const shaking = t > RUN_TIME && !open && !real;
  const y = floor + (shaking ? Math.sin(time / 40 + i) * 1.5 : 0);

  if (real) {
    x.fillStyle = 'rgba(124, 255, 155, .35)';
    x.fillRect(left, 0, w, floor);
  }
  [left, left + w].forEach((hinge, side) => {
    x.save();
    x.translate(hinge, y);
    x.rotate((side ? -1 : 1) * open * 1.45);
    x.fillStyle = real ? '#5be37d' : '#ffe600';
    x.fillRect(side ? -w / 2 : 0, 0, w / 2, 12);
    x.strokeStyle = '#000';
    x.lineWidth = 2;
    x.strokeRect(side ? -w / 2 : 0, 0, w / 2, 12);
    x.restore();
  });
  if (open) return;
  x.fillStyle = '#fff';
  x.font = 'bold 20px Tahoma, Verdana, sans-serif';
  x.fillText(LETTERS[i], left + w / 2, (h + floor) / 2 + 14);
}

function drawKid({ x, size, t, time }, cx, y, shirt, falling, you) {
  const u = size / 12;
  const step = !falling && t && t < RUN_TIME ? Math.sin(time / 70 + cx) * 0.5 : 0;
  const part = (color, a, b, w, h) => {
    x.fillStyle = color;
    x.fillRect(cx - size / 2 + a * u, y - size + b * u, w * u + 0.5, h * u + 0.5);
  };
  part('#000', 3, 0, 6, 1);
  part('#000', 2, 1, 8, 5);
  part(you ? '#ffe600' : '#6b3f1d', 3, 1, 6, 2);
  part('#f0b27a', 3, 2.5, 6, 3);
  part('#000', 4, 3.2, 1, 1.3);
  part('#000', 7, 3.2, 1, 1.3);
  if (falling) part('#000', 5, 4.6, 2, 1);
  part('#000', 1, 6, 10, 4);
  part(shirt, 2, 6.2, 8, 3.5);
  part('#000', 3, 10, 2, 2 + step);
  part('#000', 7, 10, 2, 2 - step);
}

function kidX({ w, t, door, size }, kid) {
  const from = kid.x * w;
  if (!t) return from;
  const to = (kid.door + 0.5) * door + (kid.spot % 3 - 1) * size * 0.8 + (kid.spot > 2 ? size * 0.4 : 0);
  return from + (to - from) * ease(t / RUN_TIME);
}

function drawClassmate(s, kid) {
  const { t, h, floor, size, time, settled } = s;
  let y = floor;
  if (!t) {
    y -= Math.abs(Math.sin(time / 260 + kid.i)) * 5;
  } else {
    y += fallen(kid.door, t);
    if (settled && kid.door === show.real) y -= Math.abs(Math.sin(time / 130 + kid.i)) * 16;
    else if (t > RUN_TIME && !settled) y -= Math.abs(Math.sin(time / 50 + kid.i)) * 2;
  }
  if (y < h + size) drawKid(s, kidX(s, kid), y, kid.color, y > floor + 4, false);
}

function drawChatter(s) {
  const { x, w, t, floor, size, time } = s;
  const talking = !t || (t > 200 && t < 1700);
  if (!talking || time % 1900 > 1500) return;
  const lines = t ? chatter.running : chatter.waiting;
  const turn = Math.floor(time / 1900);
  const text = lines[turn % lines.length];
  const kid = kidX(s, show.crowd[turn % 6]);

  x.font = 'bold 16px Tahoma, Verdana, sans-serif';
  const wide = x.measureText(text).width + 18;
  const left = Math.max(4, Math.min(w - wide - 4, kid - wide / 2));
  const top = floor - size - 42;
  if (top <= 0) return;
  x.fillStyle = '#000';
  x.fillRect(left - 3, top - 3, wide + 6, 32);
  x.fillRect(kid - 4, top + 26, 8, 11);
  x.fillStyle = '#fff';
  x.fillRect(left, top, wide, 26);
  x.fillStyle = '#000';
  x.fillText(text, left + wide / 2, top + 18);
}

function drawYou(s) {
  const { x, h, t, door, floor, size, time, settled } = s;
  const at = fake.pick === null ? fake.first : fake.pick;
  if (at === null) return;
  const cx = (at + 0.5) * door + (t ? size * 1.55 * (door > 200 ? 1 : 0.8) : 0);
  let y = floor + fallen(at, t);
  if (settled && at === show.real) y -= Math.abs(Math.sin(time / 130)) * 20;
  if (y > h + size) return;
  drawKid(s, cx, y, '#fff', y > floor + 4, true);
  x.fillStyle = '#ffe600';
  x.font = 'bold 16px Tahoma, Verdana, sans-serif';
  x.fillText('YOU', cx, y - size - 6);
}

function drawConfetti({ x, time }) {
  show.bits = show.bits.filter((b) => time - b.at < 1700);
  show.bits.forEach((b) => {
    const a = (time - b.at) / 1000;
    x.fillStyle = b.color;
    x.fillRect(b.x + b.dx * a, b.y + b.dy * a + 330 * a * a, 8, 8);
  });
}

function drawPoints({ x, time }) {
  show.pops = show.pops.filter((b) => time - b.at < 1300);
  x.font = 'bold 24px Tahoma, Verdana, sans-serif';
  x.lineWidth = 6;
  x.strokeStyle = '#000';
  show.pops.forEach((b) => {
    const a = (time - b.at) / 1300;
    x.globalAlpha = 1 - a * a;
    x.fillStyle = b.color;
    x.strokeText(b.text, b.x, b.y - a * 46);
    x.fillText(b.text, b.x, b.y - a * 46);
  });
  x.globalAlpha = 1;
}
