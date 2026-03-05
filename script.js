/* ═══════════════════════════════════════════════════
   EXPERTISE NIGÉRIENNE — SCRIPT PRINCIPAL v2
   ═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── PAGE LOADER ──────────────────────────────── */
  const loader = document.getElementById('pageLoader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 1500);
    });
    setTimeout(() => loader.classList.add('hidden'), 2500); // fallback
  }

  /* ── NAVBAR SHADOW ON SCROLL ─────────────────── */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const handleNavScroll = () => {
      navbar.classList.toggle('shadow', window.scrollY > 30);
    };
    window.addEventListener('scroll', handleNavScroll, { passive: true });
    handleNavScroll();
  }

  /* ── HAMBURGER MENU ──────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      }
    });
  }

  /* ── ACTIVE NAV LINK ─────────────────────────── */
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href').split('/').pop();
    link.classList.toggle('active', href === currentFile);
  });

  /* ── HERO SLIDER ──────────────────────────────── */
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (slides.length > 1) {
    let current = 0;
    let timer;

    const goTo = (idx) => {
      slides[current].classList.remove('active');
      dots[current]?.classList.remove('active');
      current = (idx + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current]?.classList.add('active');
    };

    const startAuto = () => {
      clearInterval(timer);
      timer = setInterval(() => goTo(current + 1), 5500);
    };

    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        goTo(i); startAuto();
      });
    });

    startAuto();
  }

  /* ── SCROLL REVEAL ────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const ro = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          ro.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => ro.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('visible'));
  }

  /* ── ANIMATED COUNTERS ────────────────────────── */
  const statCells = document.querySelectorAll('.stat-cell[data-count]');
  if (statCells.length) {
    const countUp = (el) => {
      const target = parseInt(el.dataset.count);
      const numEl = el.querySelector('.stat-num');
      if (!numEl) return;
      let n = 0;
      const step = Math.max(1, Math.ceil(target / 60));
      const id = setInterval(() => {
        n = Math.min(n + step, target);
        numEl.textContent = n;
        if (n >= target) clearInterval(id);
      }, 25);
    };
    const co = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { countUp(e.target); co.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    statCells.forEach(el => co.observe(el));
  }

  /* ── FAQ ACCORDION ────────────────────────────── */
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        document.querySelectorAll('.faq-item.open').forEach(o => o.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    }
  });

  /* ── CONTACT FORM ─────────────────────────────── */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('[type=submit]');
      const ok = document.getElementById('formOk');
      btn.textContent = 'Envoi en cours…';
      btn.disabled = true;
      setTimeout(() => {
        form.reset();
        btn.textContent = 'Envoyer le message';
        btn.disabled = false;
        if (ok) { ok.style.display = 'block'; setTimeout(() => ok.style.display = 'none', 4000); }
      }, 1800);
    });
  }

  /* ── PARALLAX PAGE HERO ───────────────────────── */
  const heroBg = document.querySelector('.page-hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      heroBg.style.transform = `translateY(${window.pageYOffset * 0.28}px)`;
    }, { passive: true });
  }

  /* ── SMOOTH ANCHOR SCROLL ─────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth' }); }
    });
  });

  /* ── NAVBAR LOGO IMG FALLBACK ─────────────────── */
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function () {
      this.style.display = 'none';
    });
  });

});