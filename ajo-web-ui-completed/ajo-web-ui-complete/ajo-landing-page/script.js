const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn?.addEventListener('click', () => {
  navLinks?.classList.toggle('show');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks?.classList.remove('show');
  });
});

// When users come from the landing page, always show the first auth welcome screen
// where they can choose either Create Account or Login.
function goToAuthWelcome(){
  window.location.href = '../ajo-auth-ui/index.html?from=landing';
}

function goToLogin(){
  window.location.href = '../ajo-auth-ui/index.html#login';
}

['registerBtn', 'heroRegister', 'bottomRegister'].forEach(id => {
  document.getElementById(id)?.addEventListener('click', goToAuthWelcome);
});

['loginBtn', 'heroLogin'].forEach(id => {
  document.getElementById(id)?.addEventListener('click', goToLogin);
});
