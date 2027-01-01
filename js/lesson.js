const quizLike = [
  'pick', 'fast', 'match', 'boss', 'chat', 'wheel', 'guess', 'cutoff', 'build', 'run', 'filter', 'feed', 'train',
  'gut', 'cite', 'lookup', 'write', 'details'
];
const wheelColors = ['#7ccbff', '#ffb347', '#c3a1ff', '#ff8a7a'];

const openingLines = [
  'Go on. I will supervise.',
  'I already know this one.',
  'Take your time. I never do.',
  'Ask me for a hint. Actually, do not.',
  'Easy. Probably.',
  'I would pick all of them.',
  'My fan is on. I am focused.'
];

// where you are in the activity on screen
let now = {};
let clicks = [];
let spinning = false;
let lastSpin = 0;

function screenNow() {
  return lessons[steps[step].lesson].screens[pos];
}

function startScreen() {
  const d = screenNow();
  const activity = activities[d.type];
  now = { done: false, note: '', good: false, wrong: [], i: 0, ...(activity && activity.start ? activity.start(d) : {}) };
  if (isReading(d)) now.done = true;
}

function isReading(d) {
  return ['map', 'read', 'done'].includes(d.type);
}

function set(changes, line) {
  Object.assign(now, changes);
  if (line) say(line);
  drawLesson();
}

function win(changes, note, line) {
  set({ done: true, good: true, note, ...changes }, line || screenNow().line);
  focusOn('.next-button');
}

// ---------- reading screens

function wordHtml(word) {
  return word ? `<div class="word-box"><b>${word.name}:</b> ${word.means}</div>` : '';
}

function captionHtml(text) {
  return text ? `<p class="caption">${text}</p>` : '';
}

function meterHtml({ word, percent, label, color = '', fade }) {
  const style = `width: ${percent}%;${color ? ` background: ${color};` : ''}${fade ? ' opacity: 0.25;' : ''}`;
  return `<div><span>${word}</span><i><u style="${style}"></u></i><b>${label === undefined ? `${percent}%` : label}</b></div>`;
}

function figureHtml({ type, items }) {
  if (type === 'bars') return `<div class="meters">${items.map(meterHtml).join('')}</div>`;

  const cls = `figure is-${type} has-${items.length}${items[0].icon ? ' has-icons' : ''}`;
  const html = items.map((x, i) => `
    <div class="figure-item">
      ${type === 'map' ? `<em>${i + 1}</em>` : ''}
      ${iconHtml(x.icon)}
      <b>${x.title}</b>
      <span>${x.text}</span>
    </div>`);
  return `<div class="${cls}">${html.join('')}</div>`;
}

function readingHtml(d) {
  const figure = d.figure || { type: 'map', items: d.steps };
  return `
    <div>
      <p class="big-text">${d.lead}</p>
      <p class="small-text">${d.text || ''}</p>
      ${wordHtml(d.word)}
      ${captionHtml(d.foot)}
    </div>
    <div>
      <div class="picture">
        ${figure.title ? `<p class="picture-title">${figure.title}</p>` : ''}
        ${figureHtml(figure)}
        ${captionHtml(figure.caption)}
      </div>
    </div>`;
}

function doneHtml(d) {
  return `
    <div>
      <p class="is-big">${lessons[steps[step].lesson].takeaway}</p>
      <p class="lesson-hook">${d.next}</p>
    </div>
    <div>
      <div class="can-list">
        <p class="picture-title">You can now</p>
        ${d.can.map((x) => `<p>${x}</p>`).join('')}
      </div>
    </div>`;
}

// ---------- activities: each one describes what it needs, and these build it

function button(text, cls, go, more = '') {
  clicks.push(go);
  return `<button type="button" class="${cls}" data-click="${clicks.length - 1}" ${more}>${text}</button>`;
}

function sentenceHtml(v) {
  if (!v.sentence) return '';
  const n = v.sentence.length;
  const long = n > 100 ? ' is-longer' : n > 44 ? ' is-long' : '';
  const cls = v.quiz ? `question-box is-big${v.icon ? ' has-picture' : long}` : 'question-box';
  const style = v.icon ? ` style="background-image: url('images/icons/${v.icon}.svg')"` : '';
  return `<p class="${cls}"${style}>${v.sentence}</p>`;
}

function chatHtml(chat) {
  const lines = chat.map((x) => `<p class="${x.from}-line">${x.text}</p>`);
  return `<div class="chat-lines">${lines.join('')}</div>`;
}

function wordsHtml(words) {
  const html = words.map((x) => button(x.text, `word-button ${x.cls || ''}`, x.go));
  return `<div class="words is-sentence">${html.join('')}</div>`;
}

function bossHtml({ size, left, cls }) {
  const cells = Array.from({ length: size }, (_, i) => `<span class="battery-cell${i < left ? ' is-full' : ''}"></span>`);
  return `
    <div class="boss-box">
      <div class="boss-face ${cls}" aria-hidden="true">
        <svg viewBox="0 0 160 110">
          <path d="M4 2H156V108H4Z" fill="#e9ecf7" stroke="#000" stroke-width="4"></path>
          <path d="M13 11H147V96H13Z" fill="#0a1f8f"></path>
          <path class="happy-eyes" fill="#7cff9b" shape-rendering="crispEdges" d="${faces.usual}"></path>
          <path class="sad-eyes" fill="#7cff9b" shape-rendering="crispEdges" d="M42 28h7v7h-7zM56 28h7v7h-7zM49 35h7v7h-7zM42 42h7v7h-7zM56 42h7v7h-7zM97 28h7v7h-7zM111 28h7v7h-7zM104 35h7v7h-7zM97 42h7v7h-7zM111 42h7v7h-7zM56 70h48v7H56z"></path>
        </svg>
      </div>
      <div class="battery" role="img" aria-label="SCRIPT has ${left} of ${size} battery bars left">${cells.join('')}</div>
    </div>`;
}

function wheelHtml(items) {
  let from = 0;
  const slices = items.map((x, i) => {
    const slice = `${wheelColors[i]} ${from}% ${from + x.percent}%`;
    from += x.percent;
    return slice;
  });
  const legend = items.map((x, i) => `<span><i class="slice-${i + 1}"></i>${x.word}, ${x.percent}%</span>`);
  return `
    <div><div class="wheel-window" aria-hidden="true">
      <div class="wheel" style="background: conic-gradient(${slices.join(', ')}); transform: rotate(${-lastSpin * 3.6}deg)"></div>
    </div></div>
    <p class="legend">${legend.join('')}</p>`;
}

function cardHtml(x) {
  const inside = `<span>${x.text}</span><small>${x.small || ''}</small>${x.tag ? `<em>${x.tag}</em>` : ''}`;
  return x.go ? button(inside, `choice-card ${x.cls}`, x.go) : `<div class="choice-card ${x.cls}">${inside}</div>`;
}

function knobHtml({ label, stops }) {
  const html = stops.map((x) => button(x.text, `knob-stop ${x.cls}`, x.go, `aria-pressed="${x.cls === 'is-picked'}"`));
  return `<div><p class="side-label">${label}</p><div class="knob">${html.join('')}</div></div>`;
}

function barHtml(x) {
  const step = (sign, label, go) => x.locked ? '<span></span>' : button(sign, 'step-button', go, `aria-label="${label}"`);
  return `
    <div>
      <span>${x.word}</span>
      ${step('-', `Take a point from ${x.word}`, x.less)}
      <i><u style="width: ${x.yours}%"></u><u style="width: ${x.script}%"></u></i>
      ${step('+', `Add a point to ${x.word}`, x.more)}
      <b>${x.label}</b>
    </div>`;
}

function optionsHtml(v) {
  if (!v.options || !v.options.length) return '';
  const html = v.options.map((x) => button(x.text, `option ${x.cls || ''}`, x.go));
  return `<div class="options ${v.quiz ? 'in-row is-lettered' : 'is-bank'}">${html.join('')}</div>`;
}

function leftHtml(v) {
  const html = [
    v.boss ? bossHtml(v.boss) : '',
    v.wheel ? wheelHtml(v.wheel) : '',
    v.meters ? `<div class="meters">${v.meters.map(meterHtml).join('')}</div>` : '',
    v.cards ? `<div class="cards ${v.cardStyle}">${v.cards.map(cardHtml).join('')}</div>` : ''
  ].join('');
  return html && `<div class="left-side">${html}</div>`;
}

function rightHtml(v) {
  const ask = v.ask || (v.quiz && v.options && v.options.length ? (now.done ? 'Answered.' : 'Pick one.') : '');
  return `
    <div class="right-side">
      ${ask ? `<p class="ask">${ask}</p>` : ''}
      ${v.knob ? knobHtml(v.knob) : ''}
      ${v.bars ? `<div class="score-bars">${v.bars.map(barHtml).join('')}</div>` : ''}
      ${v.form || ''}
      ${optionsHtml(v)}
      ${v.main ? button(v.main.text, 'button button-yellow main-action', v.main.go) : ''}
      ${v.note ? `<p class="note ${v.noteStyle || ''}" aria-live="polite">${v.note}</p>` : ''}
      ${v.second ? button(v.second.text, 'button second-action', v.second.go) : ''}
      ${captionHtml(v.foot)}
    </div>`;
}

function drawPlay(v) {
  clicks = [];
  const question = (v.words ? wordsHtml(v.words) : '') + sentenceHtml(v) + (v.chat ? chatHtml(v.chat) : '');
  const left = leftHtml(v);

  const cls = ['play is-single'];
  if (v.quiz) cls.push('is-quiz');
  if (v.style) cls.push(v.style);
  if (v.quiz && left && (v.note || v.main || v.second)) cls.push('has-buttons');
  if (v.wheel) cls.push('has-wheel');

  find('[data-part="play"]').innerHTML = `
    <div class="${[...new Set(cls)].join(' ')}">
      ${question ? `<div class="question">${question}</div>` : ''}
      ${left}
      ${rightHtml(v)}
    </div>`;
  showPart('play');
}

// ---------- the wheel

function landOn(items, roll) {
  let end = 0;
  const i = items.findIndex((x) => {
    end += x.percent;
    return roll < end;
  });
  return i < 0 ? items.length - 1 : i;
}

function spin(items, then) {
  if (spinning) return;
  const roll = Math.floor(Math.random() * 100);
  const wheel = find('.wheel');
  const from = -lastSpin * 3.6;
  lastSpin = roll;
  spinning = true;

  if (!calm.matches) {
    wheel.animate(
      [{ transform: `rotate(${from}deg)` }, { transform: `rotate(${-360 * 3 - roll * 3.6}deg)` }],
      { duration: 850, easing: 'cubic-bezier(.15, .7, .2, 1)', fill: 'forwards' }
    );
  }
  later(() => {
    spinning = false;
    then(landOn(items, roll));
  }, calm.matches ? 60 : 900);
}

// ---------- putting a screen together

function drawDots() {
  const { lesson } = steps[step];
  find('.screen-dots').innerHTML = lessons[lesson].screens.map((x, i) => {
    const open = i <= progress.far[lesson];
    const cls = ['screen-dot', i === pos ? 'is-current' : open ? 'is-done' : '', x.type === 'boss' ? 'is-boss' : ''].join(' ');
    return `<button type="button" class="${cls}" data-screen="${i}" aria-label="Screen ${i + 1}${open ? '' : ', not open yet'}"
      ${i === pos ? 'aria-current="step"' : 'tabindex="-1"'}></button>`;
  }).join('');
}

function drawLessonFooter(d) {
  const { lesson } = steps[step];
  const last = d.type === 'done';
  const unpaid = now.done && !d.free && !progress.paid.has(`${step}-${pos}`);
  const next = steps[step + 1];
  drawFooter({
    back: pos > 0,
    next: now.done || progress.far[lesson] > pos,
    label: !last ? 'Next' : next.lesson === undefined ? `Play ${next.title}` : `Start ${next.name}`,
    note: unpaid ? '+2 XP' : ''
  });
}

function drawLesson() {
  const d = screenNow();
  const { lesson, name } = steps[step];
  const head = {
    title: d.type === 'done' ? `${name} done` : d.title,
    intro: d.intro,
    count: `${pos + 1} of ${lessons[lesson].screens.length}`
  };

  if (d.type === 'done') {
    find('[data-part="done"]').innerHTML = doneHtml(d);
    showPart('done');
  } else if (isReading(d)) {
    find('[data-part="reading"]').innerHTML = readingHtml(d);
    showPart('reading');
  } else {
    const view = activities[d.type].view(d);
    drawPlay({
      note: now.note,
      noteStyle: now.good ? 'is-good' : '',
      foot: d.foot,
      quiz: quizLike.includes(d.type),
      ...view
    });
    if (view.intro !== undefined) head.intro = view.intro;
  }

  setFace(isReading(d) || !now.note ? 'usual' : now.done || now.good ? 'happy' : 'smug');
  drawHead(head);
  drawDots();
  drawLessonFooter(d);
}

function openLesson() {
  const d = screenNow();
  const { lesson } = steps[step];
  progress.far[lesson] = Math.max(progress.far[lesson], pos);
  startScreen();
  say(isReading(d) || d.type === 'boss' ? d.line : openingLines[(pos + step * 3) % 7]);
  if (d.type === 'done') {
    pay();
    finishStep();
  }
  drawLesson();
}

function pay() {
  const key = `${step}-${pos}`;
  if (progress.paid.has(key) || screenNow().free) return;
  progress.paid.add(key);
  addXp(2);
}

function nextScreen() {
  if (screenNow().type === 'done') {
    go(step + 1);
    return;
  }
  pay();
  go(step, pos + 1);
}

function lastScreen() {
  if (now.done) {
    const { lesson } = steps[step];
    pay();
    progress.far[lesson] = Math.max(progress.far[lesson], pos + 1);
  }
  go(step, pos - 1);
}

find('.screen-dots').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-screen]');
  if (!btn) return;
  const i = Number(btn.dataset.screen);
  if (i > progress.far[steps[step].lesson]) say('Not yet. Even I have to go in order.');
  else if (i !== pos) go(step, i);
});

find('.screen-dots').addEventListener('keydown', (e) => {
  const way = { ArrowRight: 'nextElementSibling', ArrowLeft: 'previousElementSibling' }[e.key];
  if (!way) return;
  e.preventDefault();
  const dot = e.target[way];
  if (dot) dot.focus();
});

find('[data-part="play"]').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-click]');
  if (!btn || spinning) return;
  const options = [...page.querySelectorAll('.play .option')];
  const i = options.indexOf(btn);
  const box = btn.getBoundingClientRect();
  const wasRight = btn.classList.contains('is-right');

  const right = clicks[btn.dataset.click]();
  if (i < 0 || wasRight) return;

  const same = page.querySelectorAll('.play .option')[i];
  if (right === true) celebrate(box, same);
  else if (same && same.classList.contains('is-right')) celebrate(same.getBoundingClientRect(), same);
});
