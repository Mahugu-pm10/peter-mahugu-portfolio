import './style.css';

const $ = (selector, scope = document) => scope.querySelector(selector);
const menuToggle = $('#menu-toggle');
const navLinks = $('#nav-links');
const themeToggle = $('#theme-toggle');

const savedTheme = localStorage.getItem('pm-theme');
if (savedTheme === 'light') {
  document.documentElement.dataset.theme = 'light';
  $('.theme-icon', themeToggle).textContent = '☾';
  themeToggle?.setAttribute('aria-label', 'Switch to dark theme');
}
themeToggle?.addEventListener('click', () => {
  const isLight = document.documentElement.dataset.theme !== 'light';
  document.documentElement.dataset.theme = isLight ? 'light' : 'dark';
  localStorage.setItem('pm-theme', isLight ? 'light' : 'dark');
  themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  $('.theme-icon', themeToggle).textContent = isLight ? '☾' : '☼';
});

menuToggle?.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  navLinks.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);
});
navLinks?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation');
  document.body.classList.remove('menu-open');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

$('#year').textContent = new Date().getFullYear();

const form = $('#contact-form');
const status = $('#form-status');
form?.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const values = new FormData(form);
  const name = String(values.get('name') || '').trim();
  const email = String(values.get('email') || '').trim();
  const subject = String(values.get('subject') || '').trim();
  const message = String(values.get('message') || '').trim();
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    '',
    message
  ].join('\n');
  const mailto = `mailto:pyttahmahugu@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  status.textContent = 'Opening your email app. Review the message there and press Send to deliver it.';
  status.classList.remove('form-error', 'form-success');
  window.location.href = mailto;
});
