const maya = document.querySelector('.maya');
const scenes = maya.querySelectorAll('[data-scene]');

const mayaLines = {
  home: 'Welcome back. I kept your seat warm. I do not have a seat.',
  lesson: 'I never guess. I\'m 200% sure of that.',
  game: 'Put it on the 6, Bigfoot. Trust me.',
  rewards: 'Mildly suspicious? Of me?',
  cards: 'Dr. Factsworth is real. I wrote his whole life.'
};

function mayaSay(text) {
  maya.querySelector('.maya-script-line').textContent = text;
}

function setAnswered(answer) {
  const caught = answer === 'fake';
  const title = answer ? 'Rule 3 caught it' : 'Bigfoot dragged the yellow card. Is this move fair?';
  const result = maya.querySelector('.maya-result');

  maya.querySelector('.maya-game-title').textContent = title;
  maya.querySelector('.maya-broken-rule').classList.toggle('is-broken', Boolean(answer));
  maya.querySelector('.maya-claim').hidden = Boolean(answer);
  maya.querySelector('.maya-result-title').textContent = caught ? 'You caught it!' : 'SCRIPT got you.';
  result.classList.toggle('is-wrong', !caught);
  result.hidden = !answer;
}

function scrollToMaya() {
  if (maya.getBoundingClientRect().top < 0) maya.scrollIntoView({ block: 'start' });
}

function showScene(name) {
  const earned = name === 'rewards' || name === 'cards';

  scenes.forEach((s) => { s.hidden = s.dataset.scene !== name; });
  maya.querySelector('.maya-xp-total').textContent = `${earned ? 280 : 140} XP`;
  mayaSay(mayaLines[name]);
  if (name === 'game') setAnswered(null);
}

function goToScene(name) {
  showScene(name);
  maya.querySelector(`[data-scene="${name}"] h3`).focus({ preventScroll: true });
  scrollToMaya();
}

function answerMaya(answer) {
  setAnswered(answer);
  mayaSay(answer === 'fake' ? 'My deck might be special.' : 'See? Being confident works.');
  maya.querySelector('.maya-next').focus({ preventScroll: true });
  scrollToMaya();
}

maya.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  if (btn.dataset.go) goToScene(btn.dataset.go);
  if (btn.dataset.answer) answerMaya(btn.dataset.answer);
});

showScene('home');
