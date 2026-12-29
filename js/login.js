const overlay = document.querySelector('.login-overlay');
const form = overlay.querySelector('.login-form');
const welcome = overlay.querySelector('.welcome');
const behind = document.querySelectorAll('.page > header, .page > main');

const loginText = {
  returning: {
    user: 'Username',
    pass: 'Password',
    submit: 'Log in',
    noUser: 'Type your username.',
    noPass: 'Type your password.',
    hint: 'Forgot it? If you\'re in a class, your teacher can reset it.',
    line: 'I can remember your password for you. It\'s password123, right?'
  },
  new: {
    user: 'Pick a username',
    pass: 'Pick a password',
    submit: 'Join',
    noUser: 'Pick a username.',
    noPass: 'Pick a password.',
    hint: 'No class code? Leave it empty. You still get everything.',
    line: 'Fresh human! I already know everything about you. Is it Steve?'
  }
};

let mode = 'returning';
let judging = false;
let opener = null;

function setLoginText(sel, text) {
  overlay.querySelector(sel).textContent = text;
}

function setError(text) {
  const el = form.querySelector('.form-error');
  el.textContent = text;
  el.hidden = !text;
}

function setMode(next) {
  const t = loginText[next];
  if (judging) form.reset();
  judging = false;
  mode = next;

  setLoginText('.user-label', t.user);
  setLoginText('.pass-label', t.pass);
  setLoginText('.login-form .submit-button', t.submit);
  setLoginText('.hint', t.hint);
  setLoginText('.login-line', t.line);
  setLoginText('.judge-hint', 'It fills this in for you.');
  form.querySelector('.code-field').hidden = mode !== 'new';
  form.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === mode));
  setError('');
}

function setFace(name) {
  overlay.querySelector('.login-face').src = `images/script-${name}.svg`;
}

function openLogin(e) {
  opener = e.currentTarget;
  form.reset();
  form.hidden = false;
  welcome.hidden = true;
  setFace('smile');
  setMode('returning');
  overlay.hidden = false;
  behind.forEach((el) => { el.inert = true; });
  form.user.focus();
}

function closeLogin() {
  form.reset();
  judging = false;
  overlay.hidden = true;
  behind.forEach((el) => { el.inert = false; });
  if (opener) opener.focus({ preventScroll: true });
}

function fillForJudge() {
  form.user.value = 'judge';
  form.pass.value = 'letmelook';
  form.code.value = mode === 'new' ? 'OWL24' : '';
  judging = true;

  setError('');
  setLoginText('.judge-hint', `Filled in. Now press ${loginText[mode].submit}.`);
  setLoginText('.login-line', 'A judge? I have already won. I checked with myself.');
  form.querySelector('.submit-button').focus();
}

function findMistake() {
  const t = loginText[mode];
  if (!form.user.value.trim()) return { field: form.user, text: t.noUser };
  if (!form.pass.value) return { field: form.pass, text: t.noPass };
  return null;
}

function logIn(e) {
  e.preventDefault();

  const mistake = findMistake();
  if (mistake) {
    setError(mistake.text);
    setLoginText('.login-line', 'Leave it blank. Works for me.');
    mistake.field.focus();
    return;
  }

  const joined = mode === 'new' && form.code.value.trim();
  setLoginText('.welcome-title', `Hey, ${form.user.value.trim()}!`);
  setLoginText('.welcome-text', `${joined ? 'You joined your class.' : 'You\'re in.'} Your home screen is ready.`);
  setLoginText('.login-line', 'You got in? I guessed your password 4,000 times.');
  setFace('shocked');
  form.reset();
  form.hidden = true;
  welcome.hidden = false;
  welcome.querySelector('.welcome-title').focus();
}

document.querySelectorAll('[data-login]').forEach((b) => b.addEventListener('click', openLogin));
overlay.querySelectorAll('[data-logout]').forEach((b) => b.addEventListener('click', closeLogin));
form.querySelector('.judge-button').addEventListener('click', fillForJudge);
form.addEventListener('submit', logIn);

form.querySelectorAll('[data-mode]').forEach((b) => {
  b.addEventListener('click', () => {
    setMode(b.dataset.mode);
    form.user.focus();
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !overlay.hidden) closeLogin();
});
