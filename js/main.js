/* EL SÉPTIMO ARTE — interacciones */
(function () {
  'use strict';

  const nav = document.getElementById('nav');
  const progress = document.getElementById('progress');
  const navLinks = document.getElementById('navLinks');
  const navToggle = document.getElementById('navToggle');
  const links = Array.from(document.querySelectorAll('.nav-links a[href^="#bloque"]'));
  const sections = links
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  /* ---- Barra de progreso + nav sólida ---- */
  function onScroll() {
    const h = document.documentElement;
    const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
    progress.style.width = (scrolled * 100) + '%';
    nav.classList.toggle('solid', h.scrollTop > 60);
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Resaltar sección activa en el nav ---- */
  const spy = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = '#' + e.target.id;
        links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === id));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => spy.observe(s));

  /* ---- Reveal al hacer scroll ---- */
  const revealObs = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

  /* ---- Menú móvil ---- */
  navToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.classList.toggle('x', open);
  });
  navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('open');
      navToggle.classList.remove('x');
    }
  });

  /* ---- Cronología interactiva ---- */
  const track = document.getElementById('tlTrack');
  track.querySelectorAll('.tl-item').forEach(item => {
    item.addEventListener('click', () => {
      const target = document.querySelector(item.dataset.go);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
  // Resaltar el hito de la cronología según la sección visible
  const tlItems = Array.from(track.querySelectorAll('.tl-item'));
  const tlSpy = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = '#' + e.target.id;
        tlItems.forEach(it => it.classList.toggle('on', it.dataset.go === id));
        const active = track.querySelector('.tl-item.on');
        if (active) {
          // Centrar el hito SOLO dentro de la barra (scroll horizontal),
          // sin mover nunca el scroll vertical de la página.
          const left = active.offsetLeft - (track.clientWidth - active.offsetWidth) / 2;
          track.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
        }
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => tlSpy.observe(s));

  /* ---- Parallax sutil de la luna ---- */
  const moon = document.querySelector('.moon');
  if (moon && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight) moon.style.transform = `translateY(${y * 0.12}px)`;
    }, { passive: true });
  }
})();
