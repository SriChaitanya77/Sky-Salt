const nav = document.querySelector('.nav');
const toggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

toggle?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('mobile-open');
  toggle.textContent = open ? '×' : '☰';
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('mobile-open');
    toggle.textContent = '☰';
  });
});

// Subtle cursor glow on desktop
const glow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', (e) => {
  if (window.innerWidth > 900) {
    glow.style.transform = `translate(${e.clientX - 100}px, ${e.clientY - 100}px)`;
  }
});
