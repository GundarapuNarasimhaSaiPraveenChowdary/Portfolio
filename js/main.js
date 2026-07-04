(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const hamburger = document.getElementById('hamburger');
  const navPill = document.querySelector('.nav-pill');
  const header = document.querySelector('.header');

  // ── Theme ──────────────────────────────────
  const savedTheme = localStorage.getItem('theme') || 'dark';
  root.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  // ── Mobile nav ─────────────────────────────
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navPill.classList.toggle('nav--open');
  });

  navPill.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navPill.classList.remove('nav--open');
    });
  });

  // ── Scroll: header border ──────────────────
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        header.classList.toggle('scrolled', window.scrollY > 10);
        ticking = false;
      });
      ticking = true;
    }
  });

  // ── Active nav link on scroll ──────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__link');

  function setActiveLink() {
    let currentId = '';
    sections.forEach(s => {
      const top = s.getBoundingClientRect().top;
      if (top <= 200) currentId = s.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('nav__link--active', link.getAttribute('href') === '#' + currentId);
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });

  // ── Scroll Reveal ──────────────────────────
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('reveal--visible'));
  }

  // ── Native Smooth Scroll ───────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const headerH = 56;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - headerH;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    });
  });
})();
