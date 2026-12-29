const OPEN_MODULES = 3;

const modules = [
  {
    name: 'How AI Works',
    about: 'AI predicts words. It doesn\'t know things.',
    learn: ['How AI guesses the next word', 'Where it learned all that', 'Why it sounds so sure'],
    games: [
      { name: 'Word Snake', about: 'Eat the likely next word to build a sentence.' },
      { name: 'Be the SCRIPT', about: 'Write a fake that fools your class.' }
    ],
    line: 'I understand everything. Please don\'t ask what any of it means.',
    error: { title: 'Thinking', text: 'SCRIPT isn\'t thinking. It\'s guessing the next banana.' }
  },
  {
    name: 'Hallucinations',
    about: 'Why AI makes things up, and how to check.',
    learn: ['What a hallucination is', 'Why AI invents facts and sources', 'How to check before you trust it'],
    games: [
      { name: 'Solitaire', about: 'SCRIPT plays. Bigfoot drags the cards. You catch the made-up moves.' },
      { name: 'Hallucination Hunter', about: 'Search the claims. Bust the ghosts.' }
    ],
    line: 'The 14 of hearts is a real card. Source: Dr. Reginald Factsworth.',
    error: { title: 'Fact check', text: '0 errors found. SCRIPT checked its own work.' }
  },
  {
    name: 'Prompting',
    about: 'How to ask clearly and fix a weak answer.',
    learn: ['How to say what you really want', 'What details to give it', 'How to fix a bad answer'],
    games: [{ name: 'Spin the SCRIPT', about: 'Two wheels pick the mess. You write the prompt.' }],
    line: 'Just type "make it good". I\'ll know.',
    error: { title: 'Prompt helper', text: 'You asked for a short poem. SCRIPT wrote 40 pages.' }
  },
  {
    name: 'Writing and Feedback',
    about: 'Getting feedback without losing their own voice.',
    learn: ['How to get feedback, not an essay', 'How to keep it sounding like you', 'Which advice to ignore'],
    games: [{ name: 'Teacher Mode', about: 'Grade essays. Decide what you can prove.' }],
    line: 'I made your essay sound just like you. You\'re welcome, fellow teen.',
    error: { title: 'Essay helper', text: 'SCRIPT fixed your history essay. It\'s about horses now.' }
  },
  {
    name: 'Studying with AI',
    about: 'What to hand to AI, and what to do yourself.',
    learn: ['How to make AI quiz you', 'How to break up a huge assignment', 'What you have to check yourself'],
    games: [{ name: 'Who Let SCRIPT Cook?', about: 'Vote out whoever never checked.' }],
    line: 'I studied for you. You should do great, unless there\'s a test.',
    error: { title: 'Study helper', text: 'SCRIPT made you flashcards. Every answer is C.' }
  },
  {
    name: 'Jailbreaking',
    about: 'How AI rules get broken, and why permission matters.',
    learn: ['How people trick AI into breaking rules', 'Why those tricks work', 'Why you need permission to try'],
    games: [
      { name: 'Minesweeper', about: 'Get SCRIPT to spill where the mines are.' },
      { name: 'Break the Bot', about: 'Trick it into giving up a password.' }
    ],
    line: 'I\'ll never tell you where the mines are. Especially not B4.',
    error: { title: 'Security', text: 'SCRIPT\'s password is safe. It\'s password123.' }
  },
  {
    name: 'AI and the Law',
    about: 'Evidence, permission and consequences.',
    learn: ['What can get you in real trouble', 'What counts as proof', 'Who\'s responsible when AI messes up'],
    games: [{ name: 'The People v. You', about: 'You tricked the wrong bot. Now it\'s court.' }],
    line: 'I\'m a lawyer. I passed the bar on my way here.',
    error: { title: 'Legal help', text: 'SCRIPT found 3 court cases. None of them happened.' }
  }
];

const icons = document.querySelector('.module-icons');
const moduleWindow = document.querySelector('.module-window');
const errorWindow = document.querySelector('.error-window');

function setText(root, sel, text) {
  root.querySelector(sel).textContent = text;
}

function showModule(i) {
  const m = modules[i];
  const soon = i < OPEN_MODULES ? '' : ', coming soon';

  setText(moduleWindow, '.module-count', `Module ${i + 1} of ${modules.length}${soon}`);
  setText(moduleWindow, '.module-line', m.line);
  setText(moduleWindow, '.module-title', m.name);
  moduleWindow.querySelector('.learn-list').innerHTML = m.learn.map((l) => `<li>${l}</li>`).join('');
  moduleWindow.querySelector('.game-list').innerHTML = m.games.map((g) => `<p><b>${g.name}</b>${g.about}</p>`).join('');

  setText(errorWindow, '.error-title', m.error.title);
  setText(errorWindow, '.error-message', m.error.text);

  icons.querySelectorAll('button').forEach((b, n) => b.setAttribute('aria-pressed', n === i));
}

function iconHtml(m, i) {
  return `
    <button type="button" data-module="${i}">
      <img src="images/folder.svg" alt="">
      <span>${m.name}</span>
    </button>`;
}

function rowHtml(m, i) {
  const soon = i < OPEN_MODULES ? '' : '<em class="soon-tag">Coming soon</em>';
  const games = m.games.map((g) => g.name).join(', ');

  return `
    <div class="table-row" role="row">
      <span class="module-name" role="rowheader"><img src="images/folder.svg" alt="">${m.name}${soon}</span>
      <span role="cell">${m.about}</span>
      <span role="cell">${games}</span>
    </div>`;
}

icons.innerHTML = modules.map(iconHtml).join('');
document.querySelector('.table-body').insertAdjacentHTML('beforeend', modules.map(rowHtml).join(''));

icons.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-module]');
  if (btn) showModule(Number(btn.dataset.module));
});

showModule(1);
