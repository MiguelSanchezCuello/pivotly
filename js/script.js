/* ============================================================
   Pivotly — script.js
   Complete vanilla JS for all interactive features
   ============================================================ */

'use strict';

/* ── 1. Sticky Header ────────────────────────────────────── */
(function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 80);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ── 2. Mobile Nav Toggle ────────────────────────────────── */
(function initMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    hamburger.setAttribute('aria-expanded', String(!isOpen));
    hamburger.classList.toggle('open', !isOpen);
  });

  // Close on nav link click
  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.hidden = true;
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.classList.remove('open');
    });
  });
})();

/* ── 3. Smooth Anchor Scroll ─────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;
      const top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
})();

/* ── 4. Hero UI Carousel ─────────────────────────────────── */
(function initHeroCarousel() {
  const mockup = document.querySelector('.ui-mockup');
  if (!mockup) return;

  const views = mockup.querySelectorAll('.ui-view');
  const label = mockup.querySelector('.ui-view-label');
  if (!views.length || !label) return;

  const viewNames = ['Board View', 'Timeline View', 'Reporting View'];
  let current = 0;

  function showView(idx) {
    views.forEach((v, i) => v.classList.toggle('active', i === idx));
    if (label) label.textContent = viewNames[idx] || viewNames[0];
    current = idx;
  }

  showView(0);

  setInterval(() => {
    showView((current + 1) % views.length);
  }, 3500);
})();

/* ── 5. Pricing Toggle ───────────────────────────────────── */
(function initPricingToggle() {
  const toggle = document.getElementById('pricing-toggle');
  if (!toggle) return;

  const amounts   = document.querySelectorAll('.price-amount');
  const saveBadge = document.querySelector('.save-badge');
  const lblMonthly = document.getElementById('label-monthly');
  const lblAnnual  = document.getElementById('label-annual');

  function updatePrices(annual) {
    amounts.forEach(el => {
      const val = annual ? el.dataset.annual : el.dataset.monthly;
      if (val !== undefined) el.textContent = val;
    });
    if (saveBadge) saveBadge.classList.toggle('visible', annual);
    if (lblMonthly) lblMonthly.classList.toggle('active', !annual);
    if (lblAnnual)  lblAnnual.classList.toggle('active', annual);
  }

  toggle.addEventListener('change', () => updatePrices(toggle.checked));
  updatePrices(false); // init monthly
})();

/* ── 6. Case Study Carousel ──────────────────────────────── */
(function initCaseCarousel() {
  const track = document.querySelector('.carousel-track');
  if (!track) return;

  const slides = track.querySelectorAll('.carousel-slide');
  const dotsContainer = document.querySelector('.carousel-dots');
  const btnPrev = document.getElementById('carousel-prev');
  const btnNext = document.getElementById('carousel-next');
  if (!slides.length) return;

  let current = 0;
  let autoTimer;

  // Build dots
  if (dotsContainer) {
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsContainer.appendChild(dot);
    });
  }

  function goTo(idx) {
    current = (idx + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    dotsContainer && dotsContainer.querySelectorAll('.carousel-dot').forEach((d, i) => {
      d.classList.toggle('active', i === current);
    });
    resetAuto();
  }

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 5000);
  }

  if (btnPrev) btnPrev.addEventListener('click', () => goTo(current - 1));
  if (btnNext) btnNext.addEventListener('click', () => goTo(current + 1));

  resetAuto();
})();

/* ── 7. FAQ Accordion ────────────────────────────────────── */
(function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const inner  = item.querySelector('.faq-answer-inner');
    if (!btn || !answer || !inner) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all others
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        if (openItem !== item) {
          openItem.classList.remove('open');
          openItem.querySelector('.faq-answer').style.maxHeight = '0';
          openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current
      item.classList.toggle('open', !isOpen);
      btn.setAttribute('aria-expanded', String(!isOpen));
      answer.style.maxHeight = isOpen ? '0' : inner.scrollHeight + 'px';
    });
  });
})();

/* ── 8. Intersection Observer Fade-in ───────────────────── */
(function initFadeIn() {
  const els = document.querySelectorAll('.fade-in');
  if (!els.length) return;

  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
})();

/* ── 9. Chat Bubble ──────────────────────────────────────── */
(function initChat() {
  const bubble = document.getElementById('chat-bubble');
  const panel  = document.getElementById('chat-panel');
  const closeBtn = document.getElementById('chat-close');
  if (!bubble || !panel) return;

  bubble.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    bubble.setAttribute('aria-expanded', String(!panel.hidden));
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      panel.hidden = true;
      bubble.setAttribute('aria-expanded', 'false');
    });
  }

  // Send button (demo only)
  const chatInput = panel.querySelector('.chat-input input');
  const sendBtn   = panel.querySelector('.chat-input .btn');
  if (chatInput && sendBtn) {
    const send = () => {
      if (!chatInput.value.trim()) return;
      chatInput.value = '';
    };
    sendBtn.addEventListener('click', send);
    chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') send(); });
  }
})();

/* ── 10. Contact Form Validation ─────────────────────────── */
(function initContactForm() {
  const form = document.getElementById('demo-form');
  if (!form) return;

  const successMsg = form.querySelector('.form-success');
  const PERSONAL_DOMAINS = ['gmail.com','yahoo.com','hotmail.com','outlook.com','aol.com','icloud.com','protonmail.com','live.com'];

  function getError(field, value) {
    const id = field.id || field.name;
    value = (value || '').trim();

    if (field.required && !value) return 'This field is required.';

    if (id === 'work-email' || field.type === 'email') {
      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(value)) return 'Please enter a valid email address.';
      const domain = value.split('@')[1]?.toLowerCase();
      if (PERSONAL_DOMAINS.includes(domain)) return 'Please use your work email address.';
    }

    return null;
  }

  function showFieldError(field, msg) {
    field.classList.toggle('error', !!msg);
    const errEl = field.parentElement.querySelector('.form-error');
    if (errEl) {
      errEl.textContent = msg || '';
      errEl.classList.toggle('visible', !!msg);
    }
  }

  // Live validation on blur
  form.querySelectorAll('input, select').forEach(field => {
    field.addEventListener('blur', () => {
      const err = getError(field, field.value);
      showFieldError(field, err);
    });
    field.addEventListener('input', () => {
      if (field.classList.contains('error')) {
        const err = getError(field, field.value);
        showFieldError(field, err);
      }
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    form.querySelectorAll('input[required], select[required]').forEach(field => {
      const err = getError(field, field.value);
      showFieldError(field, err);
      if (err) valid = false;
    });

    if (valid) {
      form.querySelectorAll('.form-group').forEach(g => g.style.display = 'none');
      form.querySelector('.form-submit').style.display = 'none';
      if (successMsg) successMsg.classList.add('visible');
    }
  });
})();

/* ── 11. Active Nav Link Highlight ───────────────────────── */
(function initActiveNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-list a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      link.style.color = 'var(--color-indigo)';
      link.style.fontWeight = '600';
    }
  });
})();
