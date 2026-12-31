// Remember language preference across pages
let currentLang = localStorage.getItem('siteLang') || 'en';

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('siteLang', lang);
  document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
  document.querySelectorAll('[data-en]').forEach(el => {
    const val = lang === 'hi' ? el.getAttribute('data-hi') : el.getAttribute('data-en');
    if (val !== null) {
      el.textContent = val;
    }
  });
  const btn = document.getElementById('langToggle');
  if (btn) btn.textContent = lang === 'hi' ? 'English' : 'हिंदी';
}

document.addEventListener('DOMContentLoaded', () => {
  applyLanguage(currentLang);

  const btn = document.getElementById('langToggle');
  if (btn) {
    btn.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'hi' : 'en');
    });
  }

  // Highlight current page link in navbar
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(link => {
    if (link.getAttribute('href') === path) link.classList.add('active');
  });
});
