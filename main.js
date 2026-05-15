/* ===== 다크모드 토글 ===== */
const html       = document.documentElement;
const darkToggle = document.getElementById('darkToggle');
const sunIcon    = document.getElementById('sunIcon');
const moonIcon   = document.getElementById('moonIcon');

function applyTheme(dark) {
  html.classList.toggle('dark', dark);
  sunIcon.classList.toggle('hidden', !dark);
  moonIcon.classList.toggle('hidden', dark);
}

applyTheme(localStorage.getItem('theme') === 'dark');

darkToggle.addEventListener('click', () => {
  const isDark = !html.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  applyTheme(isDark);
});

/* ===== 햄버거 메뉴 ===== */
const menuToggle    = document.getElementById('menuToggle');
const mobileMenu    = document.getElementById('mobileMenu');
const hamburgerIcon = document.getElementById('hamburgerIcon');
const closeIcon     = document.getElementById('closeIcon');

menuToggle.addEventListener('click', () => {
  const isOpen = !mobileMenu.classList.contains('hidden');
  mobileMenu.classList.toggle('hidden', isOpen);
  hamburgerIcon.classList.toggle('hidden', !isOpen);
  closeIcon.classList.toggle('hidden', isOpen);
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    hamburgerIcon.classList.remove('hidden');
    closeIcon.classList.add('hidden');
  });
});

/* ===== 상단으로 버튼 ===== */
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
