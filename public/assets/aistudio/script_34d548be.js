// Mobile menu toggle
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link =>
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  })
);

// Smooth scrolling (JS fallback for browsers without CSS support)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Theme toggle (remembers choice)
const themeBtn = document.getElementById('themeBtn');
const root = document.documentElement;
try {
  const saved = localStorage.getItem('theme');
  if (saved) root.dataset.theme = saved;
} catch (e) {}
function syncThemeLabel() {
  themeBtn.textContent = root.dataset.theme === 'dark' ? 'Light mode' : 'Dark mode';
}
syncThemeLabel();
themeBtn.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  syncThemeLabel();
});

// Project filter
const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.project-grid .card');
filters.forEach(btn =>
  btn.addEventListener('click', () => {
    filters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    cards.forEach(card => {
      const show = btn.dataset.filter === 'all' || card.dataset.category === btn.dataset.filter;
      card.classList.toggle('hidden', !show);
    });
  })
);
