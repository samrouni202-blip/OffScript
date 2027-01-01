let hunt = newHunt();
let bestHunt = 0;

// looked and calls remember what you did with each claim in this report
function newHunt() {
  return {
    phase: 'how', report: 0, searches: reports[0].searches, picked: null, looked: [], calls: {},
    you: 0, script: 0, streak: 0, busted: 0, right: 0, searched: 0, note: '', good: true
  };
}

function setHunt(changes, line) {
  Object.assign(hunt, changes);
  if (line) say(line);
  drawHunt();
}

function reportDone() {
  return Object.keys(hunt.calls).length === reports[hunt.report].claims.length;
}

// ---------- playing

function pickClaim(i) {
  const canSearch = hunt.calls[i] === undefined && !hunt.looked.includes(i) && hunt.searches;
  setHunt({ picked: i });
  focusOn(canSearch ? '.search-button' : '.true-button');
}

function searchClaim() {
  setHunt({ searches: hunt.searches - 1, looked: [...hunt.looked, hunt.picked] }, 'Do not read that.');
  focusOn('.true-button');
}

function callNote(claim, right, looked, bonus) {
  if (!right) return `${claim.isTrue ? 'That one was true.' : 'A ghost got out.'} SCRIPT gets 10.`;
  const start = claim.isTrue ? 'Clean. No ghost in there.' : 'Ghost busted.';
  const why = looked ? 'You looked it up, so that is 10 points.' : 'Right, but you did not look it up, so that is 5 points.';
  return `${start} ${why}${bonus ? ' Three searched and right in a row: 5 extra.' : ''}`;
}

function callLine(claim, right, looked) {
  if (!right) return claim.isTrue ? 'I told the truth and got blamed for it.' : 'He is free. He says thank you.';
  if (claim.isTrue) return 'I told you that one was real.';
  return ['That was my best ghost.', 'He had a family.', looked ? 'You looked it up? Rude.' : 'Lucky guess. He is still mad.'][hunt.busted % 3];
}

function callClaim(saysTrue, btn) {
  const { picked, looked, calls } = hunt;
  if (picked === null || calls[picked] !== undefined) return;
  const claim = reports[hunt.report].claims[picked];
  const right = saysTrue === claim.isTrue;
  const didLook = looked.includes(picked);
  const streak = !right ? 0 : hunt.streak + (didLook ? 1 : 0);
  const bonus = right && didLook && streak >= 3;
  const points = !right ? 0 : didLook ? 10 : 5;
  const line = callLine(claim, right, didLook);

  if (!claim.isTrue) showGhost(picked, right);
  else if (bonus && streak === 3) celebrate(btn.getBoundingClientRect());
  beep(right ? 720 : 150, 160);

  setHunt({
    calls: { ...calls, [picked]: right },
    you: hunt.you + points + (bonus ? 5 : 0),
    script: hunt.script + (right ? 0 : 10),
    streak,
    busted: hunt.busted + (right && !claim.isTrue ? 1 : 0),
    right: hunt.right + (right ? 1 : 0),
    searched: hunt.searched + (didLook ? 1 : 0),
    note: callNote(claim, right, didLook, bonus),
    good: right
  }, line);
  focusOn(reportDone() ? '.next-report' : '.claim:not(.is-right):not(.is-wrong)');
}

function nextReport() {
  const next = hunt.report + 1;
  if (next < reports.length) {
    setHunt(
      { report: next, searches: reports[next].searches, picked: null, looked: [], calls: {}, note: '' },
      ['This one is about the sea. Very haunted.', 'I named my sources this time. You are welcome.'][next - 1]
    );
    focusOn('.claim');
    return;
  }
  bestHunt = Math.max(bestHunt, hunt.right);
  finishStep();
  go(step + 1);
}

// ---------- the ghost

// caught ghosts shake and shrink, missed ones fly off the page
const ghostMoves = {
  caught: [
    { transform: 'scale(0)' },
    { transform: 'translateY(-50px) scale(1.2)', offset: 0.3 },
    { transform: 'translate(24px, -70px) rotate(12deg)', offset: 0.45 },
    { transform: 'translate(-24px, -76px) rotate(-12deg)', filter: 'invert(1)', offset: 0.6 },
    { transform: 'translateY(-80px) scale(1.3)', filter: 'invert(0)', offset: 0.75 },
    { transform: 'translateY(-90px) scale(0) rotate(180deg)' }
  ],
  missed: [
    { transform: 'scale(0)' },
    { transform: 'translateY(-40px) scale(1.2)', offset: 0.3 },
    { transform: 'translate(120px, -160px) rotate(14deg)', offset: 0.65 },
    { transform: 'translate(320px, -460px) scale(1.6)', opacity: 0 }
  ]
};

function showGhost(i, caught) {
  if (calm.matches) return;
  const edge = page.getBoundingClientRect();
  const box = page.querySelectorAll('.claim')[i].getBoundingClientRect();
  const layer = addLayer('sparkles');
  const mouth = caught ? 'M6 8h2v2H6z' : 'M5 8h4v1H5z';
  layer.innerHTML = `
    <svg viewBox="0 0 14 14" width="92" height="92" shape-rendering="crispEdges"
      style="left: ${box.left - edge.left + box.width / 2 - 46}px; top: ${box.top - edge.top + box.height / 2 - 46}px">
      <path fill="#000" d="M4 0h6v1h2v2h1v11h-2v-1h-2v1H7h-1v-1H4v1H1V3h1V1h2z"></path>
      <path fill="#fff" d="M4 1h6v1h1v2h1v8h-1v-1h-2v1h-2h-2v-1H4v1H2V4h1V2h1z"></path>
      <path fill="#0a1f8f" d="M4 4h2v3H4zM8 4h2v3H8z"></path>
      <path fill="#ff5fa8" d="${mouth}"></path>
    </svg>`;
  layer.firstElementChild.animate(ghostMoves[caught ? 'caught' : 'missed'], { duration: caught ? 1200 : 1700, easing: 'ease-in-out', fill: 'both' });
  setTimeout(() => layer.remove(), 1800);
}

// ---------- drawing

function claimHtml(claim, i) {
  const { picked, looked, calls } = hunt;
  const called = calls[i] !== undefined;
  const cls = ['claim'];
  if (called) cls.push(calls[i] ? 'is-right' : 'is-wrong');
  if (i === picked) cls.push('is-picked');
  const tag = called ? (claim.isTrue ? 'True' : 'Ghost') : looked.includes(i) ? 'Searched' : '';
  return `<button type="button" class="${cls.join(' ')}" data-claim="${i}" aria-pressed="${i === picked}"><span>${claim.text}</span><em>${tag}</em></button>`;
}

function searchHtml(claim) {
  const { picked, looked, calls, searches, note, good } = hunt;
  const called = calls[picked] !== undefined;
  const didLook = looked.includes(picked);
  const html = [`<p class="search-claim">${claim.text}</p>`];

  if (didLook || called) html.push(`<div class="search-result"><b>${claim.site}</b><p>${claim.found}</p></div>`);
  if (called) {
    html.push(`<p class="hunt-note${good ? '' : ' is-bad'}">${note}</p>`);
    return html.join('');
  }
  if (!didLook && searches) html.push('<button type="button" class="button button-yellow search-button" data-do="search">Search this</button>');
  if (!didLook && !searches) html.push('<p class="hunt-note is-quiet">No searches left. Use what you know.</p>');
  html.push(`
    <div class="button-pair">
      <button type="button" class="button true-button" data-do="true">It is true</button>
      <button type="button" class="button bust-button" data-do="fake">Fake! Bust it</button>
    </div>`);
  return html.join('');
}

function huntIntro() {
  const { report, you, script, searched } = hunt;
  if (!reportDone()) return reports[report].tip;
  if (report < reports.length - 1) return `Report ${report + 1} is done.`;
  const winner = you > script ? 'You win' : you === script ? 'It is a tie' : 'SCRIPT wins';
  return `${winner}, ${Math.max(you, script)} to ${Math.min(you, script)}. ${searched >= 9 ? huntText.searched : huntText.guessed}`;
}

function drawHunt() {
  const { phase, report, picked, searches, you, script, note, good, calls } = hunt;
  if (phase === 'how') {
    drawHow(huntText.how);
    setFace('usual');
    drawHead({ title: 'Hallucination Hunter' });
    drawFooter({ next: true, label: 'Play' });
    return;
  }

  const { title, claims } = reports[report];
  const called = calls[picked] !== undefined;
  showPart('ghost-hunt');
  drawHead({ title: 'Hallucination Hunter', intro: huntIntro(), count: `You ${you}, SCRIPT ${script}` });
  drawFooter({});
  setFace(!note || !called ? 'usual' : good ? 'happy' : 'smug');

  find('.report').innerHTML = `<p class="report-title">${title}</p>${claims.map(claimHtml).join('')}`;
  setText('.searches-left', `${searches} ${searches === 1 ? 'search' : 'searches'} left`);

  const body = picked === null ? '<p class="search-claim">Tap a claim in the report to look into it.</p>' : searchHtml(claims[picked]);
  const next = `<button type="button" class="button button-yellow next-report" data-do="next">${report < reports.length - 1 ? 'Next report' : 'Take the quiz'}</button>`;
  find('.browser-page').innerHTML = `${body}${reportDone() ? next : ''}<p class="caption">Pretend search pages. The facts are real.</p>`;
}

function openHunt() {
  say(huntText.line);
  drawHunt();
}

function nextHunt() {
  setHunt({ phase: 'hunt' }, 'Report one. I wrote it with my eyes closed.');
  focusOn('.claim');
}

function resetHunt() {
  hunt = newHunt();
}

find('.report').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-claim]');
  if (btn) pickClaim(Number(btn.dataset.claim));
});

find('.browser-page').addEventListener('click', (e) => {
  const btn = e.target.closest('[data-do]');
  if (!btn) return;
  const jobs = {
    search: searchClaim,
    true: () => callClaim(true, btn),
    fake: () => callClaim(false, btn),
    next: nextReport
  };
  jobs[btn.dataset.do]();
});
