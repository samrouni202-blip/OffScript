const PHONE = 1000;

const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
const page = document.querySelector('.page');

function find(sel) {
  return page.querySelector(sel);
}

function setText(sel, text) {
  find(sel).textContent = text;
}

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function randomFrom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function sum(list) {
  return list.reduce((a, b) => a + b, 0);
}

function safe(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
}

function iconHtml(name) {
  return name ? `<i class="figure-icon" style="background-image: url('images/icons/${name}.svg')" aria-hidden="true"></i>` : '';
}

function focusOn(sel, n = 0) {
  const el = [...page.querySelectorAll(sel)].filter((x) => x.getClientRects().length)[n];
  if (!el) return;
  el.focus({ preventScroll: true });
  if (window.innerWidth > PHONE) return;

  el.scrollIntoView({ block: 'nearest' });
  const note = find('.play .note');
  if (sel === '.main-action' && note) note.scrollIntoView({ block: 'nearest' });
}

// keeps canvases sharp on phones and big screens
function openCanvas(el) {
  const scale = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.round(el.clientWidth * scale);
  const h = Math.round(el.clientHeight * scale);
  if (el.width !== w || el.height !== h) {
    el.width = w;
    el.height = h;
  }
  const x = el.getContext('2d');
  x.setTransform(scale, 0, 0, scale, 0, 0);
  return x;
}

let soundOn = false;
let speaker = null;

function beep(pitch, ms) {
  if (!soundOn) return;
  speaker = speaker || new AudioContext();
  const tone = speaker.createOscillator();
  const volume = speaker.createGain();
  tone.type = 'square';
  tone.frequency.value = pitch;
  volume.gain.value = 0.04;
  tone.connect(volume);
  volume.connect(speaker.destination);
  tone.start();
  tone.stop(speaker.currentTime + ms / 1000);
}

function showSound() {
  page.querySelectorAll('[data-sound]').forEach((b) => { b.textContent = `Sound: ${soundOn ? 'On' : 'Off'}`; });
}

page.addEventListener('click', (e) => {
  if (!e.target.closest('[data-sound]')) return;
  soundOn = !soundOn;
  beep(520, 80);
  showSound();
});

showSound();
