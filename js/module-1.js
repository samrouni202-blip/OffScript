const { steps } = course;

const faces = {
  usual: 'M42 28h24v7H42zM94 28h24v7H94zM42 49h7v7h-7zM49 56h7v7h-7zM56 63h48v7H56zM104 56h7v7h-7zM111 49h7v7h-7z',
  happy: 'M46 24h14v18H46zM100 24h14v18h-14zM66 54h28v7H66zM66 61h7v10h-7zM87 61h7v10h-7zM66 71h28v7H66z',
  smug: 'M42 35h7v7h-7zM49 28h14v7H49zM63 35h7v7h-7zM90 35h7v7h-7zM97 28h14v7H97zM111 35h7v7h-7zM46 52h68v7H46zM53 59h54v7H53zM60 66h40v7H60z'
};

const tabIcons = {
  done: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1.5 6.5L4.7 9.7L10.7 2.5" fill="none" stroke="#000" stroke-width="2.6"></path></svg>',
  locked: '<svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true"><path d="M3 1h6v4h1v6H2V5h1zM5 3v2h2V3z"></path></svg>'
};

let progress = newProgress();
let step = 0;
let pos = 0;
let visit = 0;
let atEnd = false;
let sure = false;

function newProgress() {
  return { xp: 0, done: new Set(), paid: new Set(), far: [0, 0, 0] };
}

// timers stop mattering once you leave the screen that started them
function later(run, ms) {
  const from = visit;
  setTimeout(() => {
    if (visit === from) run();
  }, ms);
}

function say(text) {
  setText('.script-line', text);
}

function setFace(mood) {
  const el = find('.script-screen');
  el.classList.toggle('is-happy', mood === 'happy');
  el.classList.toggle('is-smug', mood === 'smug');
  find('.script-face').setAttribute('d', faces[mood]);
}

function addXp(n) {
  progress.xp += n;
  setText('.xp-total', `${progress.xp} XP`);
}

function finishStep() {
  if (progress.done.has(step)) return;
  progress.done.add(step);
  if (steps[step].xp) addXp(steps[step].xp);
  drawTabs();
}

// ---------- drawing what every screen shares

function drawTabs() {
  find('.tabs').innerHTML = steps.map((x, i) => {
    const done = progress.done.has(i);
    const locked = i > 0 && !progress.done.has(i - 1);
    const cls = i === step && !atEnd ? 'is-current' : done ? 'is-done' : locked ? 'is-locked' : '';
    return `
      <button type="button" class="tab ${cls}" data-step="${i}" aria-label="${x.name}, ${x.title}${locked ? ', locked' : ''}">
        <span>${x.name}</span>
        ${done ? tabIcons.done : locked ? tabIcons.locked : ''}
      </button>`;
  }).join('');
  find('.results-button').hidden = !progress.done.has(steps.length - 1) || atEnd;
}

function drawHead({ title, intro = '', count = '' }) {
  setText('.paper-title', title);
  setText('.intro', intro);
  setText('.screen-count', count);
  find('.intro').hidden = !intro;
  find('.screen-dots').hidden = steps[step].lesson === undefined;
}

// a footer with nothing in it goes away
function drawFooter({ back = false, next = false, label = 'Next', note = '' }) {
  find('.footer').hidden = !back && !next && steps[step].lesson === undefined;
  find('.back-button').hidden = !back;
  find('.next-button').hidden = !next;
  setText('.next-button', label);
  setText('.xp-note', note);
}

function drawHow({ title, text, steps: items }) {
  find('[data-part="how"]').innerHTML = `
    <div>
      <p class="big-text">${title}</p>
      <p class="small-text">${text}</p>
    </div>
    <div class="picture">${factsHtml(items, 'how-to')}</div>`;
  showPart('how');
}

function factsHtml(items, cls) {
  const html = items.map((x) => `<div class="figure-item">${iconHtml(x.icon)}<b>${x.title}</b><span>${x.text}</span></div>`);
  return `<div class="figure is-flow has-icons ${cls}">${html.join('')}</div>`;
}

function showPart(name) {
  page.querySelectorAll('[data-part]').forEach((el) => { el.hidden = el.dataset.part !== name; });
  find('.activity').classList.toggle('is-tight', find(`[data-part="${name}"]`).hasAttribute('data-tight'));
}

// ---------- moving around

function go(to, at = 0) {
  if (steps[step].leave) steps[step].leave();
  visit++;
  spinning = false;
  step = to;
  pos = at;
  setEnd(false);
  steps[step].open();
  drawTabs();
  focusOn('.paper-title');
  if (window.innerWidth <= PHONE) window.scrollTo(0, 0);
}

function setEnd(end) {
  atEnd = end;
  sure = false;
  page.querySelectorAll('.live').forEach((el) => { el.hidden = end; });
  find('.finish').hidden = !end;
}

function showFinish() {
  if (steps[step].leave) steps[step].leave();
  visit++;
  setEnd(true);
  find('.footer').hidden = true;

  const stats = [...course.stats(), [`${quiz.best} of ${QUIZ_SIZE}`, 'on the quiz']];
  find('.finish-stats').innerHTML = stats.map(([n, text]) => `<p><b>${n}</b>${text}</p>`).join('');
  if (course.onFinish) course.onFinish();
  setText('.restart-button', 'Start this module over');
  setFace('usual');
  drawTabs();
  focusOn('.finish h2');
}

function startOver() {
  if (!sure) {
    sure = true;
    setText('.restart-button', 'Erase my XP and start over');
    say('Start over? Your XP and scores in this module go back to 0.');
    return;
  }
  progress = newProgress();
  trusted = {};
  quiz = newQuiz();
  steps.forEach((x) => { if (x.reset) x.reset(); });
  addXp(0);
  go(0);
}

function openTab(i) {
  if (i > 0 && !progress.done.has(i - 1)) {
    say('That one is locked. Finish the one before it.');
    return;
  }
  if (i === step && !atEnd) return;
  if (progress.done.has(i) && steps[i].reset) steps[i].reset();
  go(i);
}

find('.tabs').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-step]');
  if (btn) openTab(Number(btn.dataset.step));
});

find('.next-button').addEventListener('click', () => steps[step].next());
find('.back-button').addEventListener('click', lastScreen);
find('.results-button').addEventListener('click', showFinish);
find('.restart-button').addEventListener('click', startOver);

find('.finish').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-replay]');
  if (!btn) return;
  const i = Number(btn.dataset.replay);
  steps[i].reset();
  go(i);
});

// a double-click on Next should not skip a screen
window.addEventListener('click', (e) => {
  if (e.detail < 2 || !e.target.closest('.next-button, .back-button, .main-action, .second-action')) return;
  e.preventDefault();
  e.stopPropagation();
}, true);

// 1 to 4 or A to D picks an answer
window.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.key.length > 1 || e.target.closest('input, textarea')) return;
  const options = [...page.querySelectorAll('.option')].filter((x) => x.getClientRects().length);
  if (!options.length) return;
  const key = e.key.toLowerCase();
  const i = Math.max('1234'.indexOf(key), options[0].closest('.is-lettered, .is-doors') ? 'abcd'.indexOf(key) : -1);
  if (!options[i]) return;
  e.preventDefault();
  options[i].click();
});

openLesson();
drawTabs();
