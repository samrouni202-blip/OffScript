const sparkColors = ['#ffe600', '#ff5fa8', '#5be37d', '#4fc3ff', '#ff9a1f'];

// moves: right and left cross the screen, up peeks over the bottom edge
const surprises = [
  { draw: drawCat, w: 58, h: 30, move: 'right', lift: 46 },
  { draw: drawMonaLisa, w: 48, h: 60, move: 'up' },
  { draw: drawScream, w: 48, h: 60, move: 'up' },
  { draw: drawPearlGirl, w: 48, h: 60, move: 'up' },
  { draw: drawWave, w: 92, h: 44, move: 'left' },
  { draw: drawMoai, w: 44, h: 56, move: 'up' },
  { draw: drawUfo, w: 64, h: 60, move: 'right' },
  { draw: drawBigfoot, w: 44, h: 56, move: 'right' },
  { draw: drawSkeleton, w: 46, h: 58, move: 'up' },
  { draw: drawDino, w: 68, h: 50, move: 'left' }
];

let bag = [];
let lastSurprise = null;
let surpriseOn = false;

// every surprise shows up once before any of them repeats
function nextSurprise() {
  if (!bag.length) {
    bag = shuffle(surprises);
    if (bag[bag.length - 1] === lastSurprise) bag.reverse();
  }
  lastSurprise = bag.pop();
  return lastSurprise;
}

function addLayer(cls) {
  const el = document.createElement('div');
  el.className = cls;
  el.setAttribute('aria-hidden', 'true');
  page.append(el);
  return el;
}

function addSpark(layer, x, y, dx, dy, i) {
  const size = i % 3 ? 26 : 42;
  const far = 30 + Math.random() * 38;
  layer.insertAdjacentHTML('beforeend', `
    <svg viewBox="0 0 12 12" width="${size}" height="${size}" style="left: ${x - size / 2}px; top: ${y - size / 2}px">
      <path d="M6 0L7.3 4.7L12 6L7.3 7.3L6 12L4.7 7.3L0 6L4.7 4.7Z" fill="${sparkColors[i % 5]}" stroke="#000" stroke-width=".8" stroke-linejoin="round"></path>
    </svg>`);
  layer.lastElementChild.animate([
    { transform: 'scale(0)' },
    { transform: `translate(${dx * far * 0.7}px, ${dy * far * 0.7}px) scale(1.1) rotate(12deg)`, offset: 0.45 },
    { transform: `translate(${dx * far}px, ${dy * far}px) scale(0) rotate(90deg)` }
  ], { duration: 750 + Math.random() * 250, delay: Math.random() * 90, easing: 'ease-out', fill: 'both' });
}

// sparkles start on the edge of the button, not the middle, so you can still read it
function addSparkles(box) {
  const old = find('.sparkles:not(.is-surprise)');
  if (old) old.remove();

  const layer = addLayer('sparkles');
  const edge = page.getBoundingClientRect();
  const x = box.left - edge.left + box.width / 2;
  const y = box.top - edge.top + box.height / 2;

  for (let i = 0; i < 16; i++) {
    const angle = (i + Math.random() * 0.6) / 16 * Math.PI * 2;
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    const reach = Math.min(box.width / 2 / Math.max(Math.abs(dx), 0.01), box.height / 2 / Math.max(Math.abs(dy), 0.01));
    addSpark(layer, x + dx * reach, y + dy * reach, dx, dy, i);
  }
  setTimeout(() => layer.remove(), 1200);
}

function twirl(btn) {
  const turn = [{ transform: 'none' }, { transform: 'rotate(360deg)' }];
  if (btn) btn.animate(turn, { duration: 550, easing: 'ease-out', pseudoElement: '::before' });
  find('.script-screen').animate([
    { transform: 'perspective(500px) rotateY(0)' },
    { transform: 'perspective(500px) rotateY(360deg)' }
  ], { duration: 700, easing: 'ease-in-out' });
}

function surpriseSteps(move, w) {
  const across = [{ transform: `translateX(${-w}px)` }, { transform: `translateX(${page.offsetWidth}px)` }];
  if (move === 'right') return across;
  if (move === 'left') return across.reverse();
  return [
    { transform: 'translateY(105%)' },
    { transform: 'translateY(0)', offset: 0.14 },
    { transform: 'translateY(0)', offset: 0.86 },
    { transform: 'translateY(105%)' }
  ];
}

function surprise() {
  if (surpriseOn) return;
  surpriseOn = true;

  const { draw, w, h, move, lift = 0 } = nextSurprise();
  const size = page.offsetWidth < 700 ? 2 : window.innerHeight < 800 ? 3 : 3.5;
  const layer = addLayer('sparkles is-surprise');
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  canvas.style.cssText = `position: absolute; image-rendering: pixelated; width: ${w * size}px; height: ${h * size}px`;
  canvas.style.left = move === 'up' ? `${(page.offsetWidth - w * size) / 2}px` : 0;
  layer.append(canvas);

  const x = canvas.getContext('2d');
  const start = Date.now();
  const paint = () => {
    const edge = page.getBoundingClientRect();
    x.clearRect(0, 0, w, h);
    draw(x, (Date.now() - start) / 1000);
    canvas.style.top = `${Math.min(edge.bottom, window.innerHeight) - edge.top - h * size - lift}px`;
  };
  paint();

  const timer = setInterval(paint, 60);
  const ms = move === 'up' ? 2900 : 3200;
  canvas.animate(surpriseSteps(move, w * size), { duration: ms, easing: move === 'up' ? 'ease-out' : 'linear', fill: 'both' });
  setTimeout(() => {
    clearInterval(timer);
    layer.remove();
    surpriseOn = false;
  }, ms + 60);
}

function celebrate(box, btn) {
  if (calm.matches) return;
  addSparkles(box);
  twirl(btn);
  surprise();
}
