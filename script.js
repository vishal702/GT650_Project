/* ============================================================
   ROYAL ENFIELD CONTINENTAL GT 650 — script.js
   ============================================================ */

/* ── CUSTOM CURSOR ─────────────────────────────────────────── */
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.transform = `translate(${mx - 6}px, ${my - 6}px)`;
});

function animateRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
  requestAnimationFrame(animateRing);
}
animateRing();

// Cursor hover effect on interactive elements
const interactives = document.querySelectorAll(
  'a, button, .spec-card, .feature-item, .gallery-card, .color-option, .timeline-item'
);
interactives.forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.style.width       = '56px';
    ring.style.height      = '56px';
    ring.style.borderColor = 'var(--red)';
  });
  el.addEventListener('mouseleave', () => {
    ring.style.width       = '36px';
    ring.style.height      = '36px';
    ring.style.borderColor = 'var(--gold)';
  });
});

/* ── SCROLL REVEAL ─────────────────────────────────────────── */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ── COLOR SWATCHES ────────────────────────────────────────── */
document.querySelectorAll('.color-option').forEach(opt => {
  opt.addEventListener('click', function () {
    document.querySelectorAll('.color-option').forEach(o => o.classList.remove('active'));
    this.classList.add('active');
  });
});

/* ── NAV SCROLL EFFECT ─────────────────────────────────────── */
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    nav.style.background   = 'rgba(10,8,4,0.97)';
    nav.style.borderBottom = '1px solid rgba(201,168,76,0.1)';
  } else {
    nav.style.background   = 'linear-gradient(to bottom, rgba(10,8,4,0.95), transparent)';
    nav.style.borderBottom = 'none';
  }
});

/* ── HERO BIKE PARALLAX ────────────────────────────────────── */
window.addEventListener('scroll', () => {
  const bike = document.querySelector('.bike-container');
  if (bike) {
    const scrolled = window.scrollY;
    bike.style.transform = `translateY(calc(-50% + ${scrolled * 0.15}px))`;
  }
});