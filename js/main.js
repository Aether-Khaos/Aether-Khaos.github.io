const translations = window.portfolioTranslations;
const btnEs = document.getElementById('btn-es');
const btnEn = document.getElementById('btn-en');
let currentLang = localStorage.getItem('portfolio_lang') || 'es';

function setLanguage(lang) {
  if (!translations[lang]) lang = 'es';
  currentLang = lang;
  localStorage.setItem('portfolio_lang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key] !== undefined) el.textContent = translations[lang][key];
  });

  const active = 'px-2.5 py-1 rounded-md font-mono text-xs font-medium transition-all bg-emerald-500 text-zinc-950';
  const inactive = 'px-2.5 py-1 rounded-md font-mono text-xs font-medium transition-all text-zinc-400 hover:text-zinc-100';
  if (btnEs && btnEn) {
    btnEs.className = lang === 'es' ? active : inactive;
    btnEn.className = lang === 'en' ? active : inactive;
  }
}

if (btnEs) btnEs.addEventListener('click', () => setLanguage('es'));
if (btnEn) btnEn.addEventListener('click', () => setLanguage('en'));
setLanguage(currentLang);

const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    const hidden = mobileMenu.classList.toggle('hidden');
    menuToggle.setAttribute('aria-expanded', String(!hidden));
  });
  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}