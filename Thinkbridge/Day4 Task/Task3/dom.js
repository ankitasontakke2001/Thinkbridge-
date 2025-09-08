// ---- DOM references ----
const form = document.getElementById('signupForm');
const fullName = document.getElementById('fullName');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPw = document.getElementById('confirm');
const terms = document.getElementById('terms');
const submitBtn = document.getElementById('submitBtn');
const formStatus = document.getElementById('formStatus');
const successBox = document.getElementById('successBox');
const summaryBox = document.getElementById('summary');
const togglePw = document.getElementById('togglePw');
const pwBar = document.getElementById('pwBar');

// Containers for error styling
const F = {
  name: document.getElementById('f-name'),
  user: document.getElementById('f-username'),
  email: document.getElementById('f-email'),
  pass: document.getElementById('f-password'),
  confirm: document.getElementById('f-confirm'),
  terms: document.getElementById('f-terms')
};

// ---- Helpers (Validation logic) ----
const usernamePattern = /^[a-zA-Z0-9_]{3,16}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function setInvalid(container, isInvalid) {
  container.classList.toggle('invalid', !!isInvalid);
}

function scorePassword(pw) {
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

function updatePwMeter(pw) {
  const s = scorePassword(pw);
  pwBar.className = 'bar';
  if (s === 1) pwBar.classList.add('w1');
  else if (s === 2) pwBar.classList.add('w2');
  else if (s === 3) pwBar.classList.add('w3');
  else if (s >= 4) pwBar.classList.add('w4');
}

function isUsernameTaken(name) {
  const taken = ['admin', 'root', 'test', 'user', 'ankita'];
  return taken.includes(name.toLowerCase());
}

// ---- Field validations ----
function validateName() {
  const ok = fullName.value.trim().length >= 3;
  setInvalid(F.name, !ok);
  return ok;
}
function validateUsername() {
  const val = username.value.trim();
  const ok = usernamePattern.test(val) && !isUsernameTaken(val);
  setInvalid(F.user, !ok);
  return ok;
}
function validateEmail() {
  const ok = emailPattern.test(email.value.trim());
  setInvalid(F.email, !ok);
  return ok;
}
function validatePassword() {
  const s = scorePassword(password.value);
  const ok = s >= 3;
  setInvalid(F.pass, !ok);
  return ok;
}
function validateConfirm() {
  const ok = password.value && confirmPw.value && password.value === confirmPw.value;
  setInvalid(F.confirm, !ok);
  return ok;
}
function validateTerms() {
  const ok = terms.checked;
  setInvalid(F.terms, !ok);
  return ok;
}

function validateAll() {
  const results = [
    validateName(),
    validateUsername(),
    validateEmail(),
    validatePassword(),
    validateConfirm(),
    validateTerms()
  ];
  return results.every(Boolean);
}

function updateSubmitState() {
  submitBtn.disabled = !validateAll();
  formStatus.textContent = submitBtn.disabled ? 'Please complete the form.' : 'All good — ready to submit!';
}

// ---- Event listeners ----
fullName.addEventListener('input', () => { validateName(); updateSubmitState(); });
username.addEventListener('input', () => { validateUsername(); updateSubmitState(); });
email.addEventListener('input', () => { validateEmail(); updateSubmitState(); });
password.addEventListener('input', () => { updatePwMeter(password.value); validatePassword(); validateConfirm(); updateSubmitState(); });
confirmPw.addEventListener('input', () => { validateConfirm(); updateSubmitState(); });
terms.addEventListener('change', () => { validateTerms(); updateSubmitState(); });

[fullName, username, email, password, confirmPw].forEach(el => {
  el.addEventListener('blur', () => { validateAll(); updateSubmitState(); });
});

togglePw.addEventListener('click', () => {
  const isPw = password.type === 'password';
  password.type = isPw ? 'text' : 'password';
  togglePw.textContent = isPw ? 'Hide' : 'Show';
  password.focus();
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!validateAll()) {
    updateSubmitState();
    formStatus.textContent = 'Please fix the highlighted fields.';
    return;
  }
  const data = {
    fullName: fullName.value.trim(),
    username: username.value.trim(),
    email: email.value.trim()
  };
  formStatus.textContent = 'Creating your account…';
  setTimeout(() => {
    formStatus.textContent = '';
    successBox.style.display = 'block';
    summaryBox.innerHTML = `
      <strong>Summary</strong><br>
      Name: ${data.fullName}<br>
      Username: ${data.username}<br>
      Email: ${data.email}
    `;
    password.value = '';
    confirmPw.value = '';
    updatePwMeter('');
    updateSubmitState();
  }, 400);
});

form.addEventListener('reset', () => {
  setTimeout(() => {
    Object.values(F).forEach(c => c.classList.remove('invalid'));
    successBox.style.display = 'none';
    formStatus.textContent = '';
    updatePwMeter('');
    submitBtn.disabled = true;
  }, 0);
});

// Init
updateSubmitState();
