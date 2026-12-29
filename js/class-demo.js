const NEEDS_HELP = 50;
const ON_TRACK = 80;

const smile = 'M34 28h14v7H34zM72 28h14v7H72zM36 48h7v6h-7zM43 54h34v6H43zM77 48h7v6h-7z';
const frown = 'M36 26h10v10H36zM74 26h10v10H74zM43 50h34v6H43zM36 56h7v6h-7zM77 56h7v6h-7z';

const students = [
  { name: 'Maya', scores: [90, 80, null], color: '#ffb347' },
  { name: 'Jordan', scores: [75, 45, null], color: '#7ccbff' },
  { name: 'Dev', scores: [95, 90, 85], color: '#a5dd6a' },
  { name: 'Wren', scores: [40, null, null], color: '#ff8a7a' },
  { name: 'Theo', scores: [80, 75, null], color: '#c3a1ff' },
  { name: 'Priya', scores: [85, 90, 70], color: '#e9ecf7' },
  { name: 'Omar', scores: [70, 60, null], color: '#ffb347' },
  { name: 'Skye', scores: [90, 85, 80], color: '#7ccbff' }
];

const taught = modules.slice(0, OPEN_MODULES).map((m) => m.name);
const desks = document.querySelector('.desks');
const panel = document.querySelector('.class-panel');
const assignButton = panel.querySelector('.assign-button');
const assignedNote = panel.querySelector('.assigned-note');
const assigned = new Set();

let picked = null;

function finished(s) {
  return s.scores.filter((n) => n !== null);
}

function lowest(s) {
  return Math.min(...finished(s));
}

function needsHelp(s) {
  return lowest(s) < NEEDS_HELP;
}

function average(i) {
  const list = students.map((s) => s.scores[i]).filter((n) => n !== null);
  return Math.round(list.reduce((a, b) => a + b, 0) / list.length);
}

function nextModule(s) {
  const done = finished(s).length;
  const review = lowest(s) < ON_TRACK || done === taught.length;
  return { review, name: taught[review ? s.scores.indexOf(lowest(s)) : done] };
}

function tipFor(s) {
  const next = nextModule(s);
  if (needsHelp(s)) return `${s.name} needs help with ${next.name}.`;
  return next.review ? `Lowest so far: ${next.name}.` : `On track. Next up: ${next.name}.`;
}

function scoreHtml(name, score) {
  return `
    <li>
      <b>${name}</b>
      <div class="score-bar"><i style="width: ${score || 0}%"></i></div>
      <em>${score === null ? 'Not yet' : `${score}%`}</em>
    </li>`;
}

function deskHtml(s, i) {
  const done = `${finished(s).length} of ${taught.length}`;
  const help = needsHelp(s);

  return `
    <li>
      <button type="button" data-student="${i}" aria-pressed="false" aria-label="${s.name}, ${done} modules done${help ? ', needs help' : ''}">
        ${help ? '<i class="help-flag">!</i>' : ''}
        <svg viewBox="0 0 120 104" aria-hidden="true">
          <path fill="${s.color}" d="M4 4H116V82H4Z" stroke="#000" stroke-width="5"></path>
          <path d="M44 84H76V94H88V102H32V94H44Z" fill="#a9b0bd" stroke="#000" stroke-width="4"></path>
          <path fill="#0a1f8f" d="M15 14H105V72H15Z"></path>
          <path fill="#7cff9b" shape-rendering="crispEdges" d="${help ? frown : smile}"></path>
        </svg>
        <b>${s.name}</b>
        <small>${done}</small>
      </button>
    </li>`;
}

function showPanel() {
  const scores = taught.map((name, i) => scoreHtml(name, picked ? picked.scores[i] : average(i)));
  const helpCount = students.filter(needsHelp).length;

  panel.querySelector('.class-title').textContent = picked ? picked.name : 'Your class';
  panel.querySelector('.class-summary').textContent = `How often ${picked ? picked.name : 'the class'} caught SCRIPT being wrong.`;
  panel.querySelector('.score-list').innerHTML = scores.join('');
  panel.querySelector('.class-tip').textContent = picked ? tipFor(picked) : `${helpCount} students need help. They are marked with a !`;

  assignButton.hidden = !picked || assigned.has(picked);
  assignedNote.hidden = !assigned.has(picked);
  if (!picked) return;
  assignButton.textContent = `Assign ${nextModule(picked).name} to ${picked.name}`;
  assignedNote.textContent = `Assigned to ${picked.name}. Just ${picked.name}.`;
}

function pickStudent(btn) {
  picked = students[btn.dataset.student];
  desks.querySelectorAll('button').forEach((b) => {
    b.classList.toggle('is-active', b === btn);
    b.setAttribute('aria-pressed', b === btn);
  });
  showPanel();
}

desks.innerHTML = students.map(deskHtml).join('');

desks.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-student]');
  if (btn) pickStudent(btn);
});

assignButton.addEventListener('click', () => {
  assigned.add(picked);
  showPanel();
});

showPanel();
