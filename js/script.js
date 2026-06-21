const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const yearEl = document.getElementById('year');
yearEl.textContent = new Date().getFullYear();

// Mobile navigation
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
const navItems = navLinks.querySelectorAll('a');

function setMenu(open) {
  navLinks.classList.toggle('is-open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
}

navToggle.addEventListener('click', () => {
  setMenu(!navLinks.classList.contains('is-open'));
});

navItems.forEach(link => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('click', (event) => {
  const clickedInsideNav = event.target.closest('.nav');
  if (!clickedInsideNav) setMenu(false);
});

// Typing effect
const typingEl = document.getElementById('typing');
const phrases = [
  'Cyber Security Enthusiast',
  'Bug Hunter',
  'Vulnerability Researcher',
  'Responsible Disclosure'
];

let phraseIndex = 0;
let letterIndex = 0;
let deleting = false;
let typingTimer = null;

function typeLoop() {
  const phrase = phrases[phraseIndex];
  const visible = deleting
    ? phrase.slice(0, letterIndex--)
    : phrase.slice(0, letterIndex++);

  typingEl.textContent = visible;

  if (!deleting && letterIndex > phrase.length) {
    deleting = true;
    typingTimer = setTimeout(typeLoop, 1200);
    return;
  }

  if (deleting && letterIndex < 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    letterIndex = 0;
  }

  const speed = deleting ? 38 : 64;
  typingTimer = setTimeout(typeLoop, speed);
}

if (!reducedMotion) typeLoop();
else typingEl.textContent = phrases[0];

// Scroll reveal
const revealItems = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = Number(entry.target.dataset.delay || 0);
        entry.target.style.transitionDelay = `${delay}ms`;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// Active nav on scroll
const sections = [...document.querySelectorAll('main section[id]')];

function syncActiveNav() {
  const scrollY = window.scrollY + 120;
  let currentId = sections[0]?.id || 'home';

  for (const section of sections) {
    if (scrollY >= section.offsetTop) currentId = section.id;
  }

  navItems.forEach(link => {
    const active = link.getAttribute('href') === `#${currentId}`;
    link.classList.toggle('is-active', active);
  });
}

window.addEventListener('scroll', syncActiveNav, { passive: true });
syncActiveNav();

// Particles
const particles = document.getElementById('particles');
const particleCount = window.innerWidth < 768 ? 36 : 72;

for (let i = 0; i < particleCount; i++) {
  const dot = document.createElement('span');
  const size = Math.random() * 3 + 1.5;
  const left = Math.random() * 100;
  const top = Math.random() * 100;
  const duration = 6 + Math.random() * 12;
  const delay = -Math.random() * duration;
  const drift = (Math.random() * 160 - 80).toFixed(0);

  dot.style.width = `${size}px`;
  dot.style.height = `${size}px`;
  dot.style.left = `${left}%`;
  dot.style.top = `${top}%`;
  dot.style.opacity = String(0.2 + Math.random() * 0.65);
  dot.style.setProperty('--drift', `${drift}px`);
  dot.style.animation = `floatY ${duration}s linear ${delay}s infinite`;
  particles.appendChild(dot);
}

if (!document.getElementById('particle-anim-style')) {
  const style = document.createElement('style');
  style.id = 'particle-anim-style';
  style.textContent = `
    @keyframes floatY {
      0% { transform: translate3d(0, 0, 0) scale(1); }
      50% { transform: translate3d(var(--drift), -50vh, 0) scale(1.15); }
      100% { transform: translate3d(calc(var(--drift) * -0.3), -110vh, 0) scale(0.9); }
    }
  `;
  document.head.appendChild(style);
}

// Custom cursor
const cursor = document.querySelector('.cursor');
const cursorInner = document.querySelector('.cursor--inner');

function moveCursor(x, y) {
  if (reducedMotion) return;
  cursor.style.left = `${x}px`;
  cursor.style.top = `${y}px`;
  cursorInner.style.left = `${x}px`;
  cursorInner.style.top = `${y}px`;
}

document.addEventListener('mousemove', (event) => {
  moveCursor(event.clientX, event.clientY);
});

document.addEventListener('mousedown', () => {
  cursor.style.transform = 'translate(-50%, -50%) scale(0.85)';
  cursorInner.style.transform = 'translate(-50%, -50%) scale(0.85)';
});

document.addEventListener('mouseup', () => {
  cursor.style.transform = 'translate(-50%, -50%) scale(1)';
  cursorInner.style.transform = 'translate(-50%, -50%) scale(1)';
});

// Simple parallax effect on hero visual
const hero = document.querySelector('.hero');
const visual = document.querySelector('.hero__visual');

if (!reducedMotion && hero && visual) {
  hero.addEventListener('mousemove', (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    visual.style.transform = `translate3d(${x * 12}px, ${y * 8}px, 0)`;
  });

  hero.addEventListener('mouseleave', () => {
    visual.style.transform = 'translate3d(0,0,0)';
  });
}
