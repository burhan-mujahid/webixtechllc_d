/* ════════════════════════════════════════════════════
   WEBIX TECH v2 — Script
   ════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── NAV SCROLL ──────────────────────────────────── */
  const nav = document.getElementById('nav');

  const updateNav = () => nav.classList.toggle('scrolled', window.scrollY > 50);
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  /* ── BURGER / MOBILE MENU ────────────────────────── */
  const burger   = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');

  const openMenu  = () => { burger.classList.add('open'); navLinks.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const closeMenu = () => { burger.classList.remove('open'); navLinks.classList.remove('open'); document.body.style.overflow = ''; };

  burger.addEventListener('click', () => navLinks.classList.contains('open') ? closeMenu() : openMenu());
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  // Close on Escape
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* ── REVEAL ON SCROLL ────────────────────────────── */
  const reveals = document.querySelectorAll('.reveal');

  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const delay = parseInt(entry.target.dataset.d || 0);
      setTimeout(() => entry.target.classList.add('visible'), delay);
      revealObs.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => revealObs.observe(el));

  /* ── COUNTER ANIMATION ───────────────────────────── */
  const counters = document.querySelectorAll('.trust-num[data-target]');

  const ease = t => 1 - Math.pow(1 - t, 3);

  const animateNum = el => {
    const target = +el.dataset.target;
    const dur    = 1600;
    const start  = performance.now();
    const tick   = now => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(ease(p) * target);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const counterObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      animateNum(entry.target);
      counterObs.unobserve(entry.target);
    });
  }, { threshold: 0.6 });

  counters.forEach(el => counterObs.observe(el));

  /* ── HERO REVEALS (immediate on load) ───────────── */
  const heroEls = document.querySelectorAll('.hero .reveal');
  setTimeout(() => {
    heroEls.forEach(el => {
      const delay = parseInt(el.dataset.d || 0);
      setTimeout(() => el.classList.add('visible'), delay + 150);
    });
  }, 100);

  /* ── ACTIVE NAV HIGHLIGHT ────────────────────────── */
  const sections   = document.querySelectorAll('section[id], header[id]');
  const navAnchors = document.querySelectorAll('.nav__links a[href^="#"]');

  const activeSec = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navAnchors.forEach(a => {
        const isActive = a.getAttribute('href') === `#${id}`;
        a.style.color = isActive ? 'var(--cream)' : '';
      });
    });
  }, { threshold: 0.45 });

  sections.forEach(s => activeSec.observe(s));

  /* ── CONTACT FORM ────────────────────────────────── */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn  = form.querySelector('button[type="submit"]');
      const orig = btn.innerHTML;

      btn.innerHTML = '✓ Received — We\'ll reach out within 4 hours';
      btn.style.background = '#1E6B4A';
      btn.disabled = true;

      setTimeout(() => {
        btn.innerHTML = orig;
        btn.style.background = '';
        btn.disabled = false;
        form.reset();
      }, 5000);
    });
  }

  /* ── SMOOTH PARALLAX on hero grid ───────────────── */
  const heroBefore = document.querySelector('.hero');
  if (heroBefore && window.matchMedia('(min-width: 1025px)').matches) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      heroBefore.style.setProperty('--scroll-y', `${y * 0.3}px`);
    }, { passive: true });
  }

  /* ── SUBTLE CURSOR GLOW (desktop only) ──────────── */
  if (window.matchMedia('(hover: hover) and (min-width: 769px)').matches) {
    const glow = document.createElement('div');
    Object.assign(glow.style, {
      position: 'fixed',
      width: '400px',
      height: '400px',
      borderRadius: '50%',
      background: 'radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 65%)',
      pointerEvents: 'none',
      zIndex: '9998',
      transform: 'translate(-50%, -50%)',
      transition: 'opacity 0.3s',
      top: '0',
      left: '0',
    });
    document.body.appendChild(glow);

    let mx = 0, my = 0, cx = 0, cy = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    document.addEventListener('mouseleave', () => { glow.style.opacity = '0'; });
    document.addEventListener('mouseenter', () => { glow.style.opacity = '1'; });

    const lerp = (a, b, t) => a + (b - a) * t;
    const moveCursor = () => {
      cx = lerp(cx, mx, 0.08);
      cy = lerp(cy, my, 0.08);
      glow.style.left = cx + 'px';
      glow.style.top  = cy + 'px';
      requestAnimationFrame(moveCursor);
    };
    moveCursor();
  }

  /* ── ENGINE ROWS: keyboard accessibility ─────────── */
  document.querySelectorAll('.engine').forEach(engine => {
    engine.setAttribute('tabindex', '0');
    engine.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        engine.classList.toggle('engine--focus');
      }
    });
  });

  /* ── TICKER: pause on tab inactive ──────────────── */
  document.addEventListener('visibilitychange', () => {
    const ticker = document.querySelector('.ticker__track');
    if (ticker) ticker.style.animationPlayState = document.hidden ? 'paused' : 'running';
  });

})();