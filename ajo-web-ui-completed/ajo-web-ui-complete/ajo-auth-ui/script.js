const cards = document.querySelectorAll('.auth-card');
const openButtons = document.querySelectorAll('[data-open]');
const toast = document.getElementById('toast');
const DASHBOARD_URL = '../ajo-dashboard/index.html';

function showScreen(id){
  cards.forEach(card => card.classList.remove('active'));
  document.getElementById(id)?.classList.add('active');
  window.scrollTo({top:0, behavior:'smooth'});
}

function showToast(message){
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

function goToDashboard(){
  localStorage.setItem('ajoLoggedIn', 'true');
  window.location.href = DASHBOARD_URL;
}

openButtons.forEach(btn => {
  btn.addEventListener('click', () => showScreen(btn.dataset.open));
});

document.querySelectorAll('.toggle-pass').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = btn.previousElementSibling;
    input.type = input.type === 'password' ? 'text' : 'password';
    btn.textContent = input.type === 'password' ? 'Show' : 'Hide';
  });
});

document.getElementById('registerScreen').addEventListener('submit', e => {
  e.preventDefault();

  const pass = document.getElementById('regPassword').value;
  const confirm = document.getElementById('regConfirm').value;

  if(pass !== confirm){
    showToast('Passwords do not match');
    return;
  }

  showToast('OTP sent for verification');
  showScreen('otpScreen');
});

document.getElementById('loginScreen').addEventListener('submit', e => {
  e.preventDefault();
  showToast('Login successful');
  setTimeout(goToDashboard, 1000);
});

document.getElementById('forgotScreen').addEventListener('submit', e => {
  e.preventDefault();
  showToast('Reset code sent');
  showScreen('resetScreen');
});

document.getElementById('resetScreen').addEventListener('submit', e => {
  e.preventDefault();
  showToast('Password reset successful');
  showScreen('loginScreen');
});

document.getElementById('otpScreen').addEventListener('submit', e => {
  e.preventDefault();
  showToast('Account verified successfully');
  setTimeout(goToDashboard, 1000);
});

document.getElementById('resendOtp').addEventListener('click', () => {
  showToast('OTP resent');
});

document.querySelector('.google-btn')?.addEventListener('click', () => {
  showToast('Google sign in clicked');
});


function openScreenFromHash(){
  const params = new URLSearchParams(window.location.search);

  // Landing page buttons should always open the first welcome screen
  // so users can choose either Create Account or Login.
  if(params.get('from') === 'landing'){
    showScreen('welcomeScreen');
    return;
  }

  const hash = window.location.hash.replace('#', '').toLowerCase();

  if(hash === 'register') showScreen('registerScreen');
  else if(hash === 'login') showScreen('loginScreen');
  else showScreen('welcomeScreen');
}

window.addEventListener('hashchange', openScreenFromHash);
openScreenFromHash();

const otpInputs = document.querySelectorAll('.otp-group input');
otpInputs.forEach((input, index) => {
  input.addEventListener('input', () => {
    input.value = input.value.replace(/[^0-9]/g, '');
    if(input.value && otpInputs[index + 1]){
      otpInputs[index + 1].focus();
    }
  });

  input.addEventListener('keydown', e => {
    if(e.key === 'Backspace' && !input.value && otpInputs[index - 1]){
      otpInputs[index - 1].focus();
    }
  });
});