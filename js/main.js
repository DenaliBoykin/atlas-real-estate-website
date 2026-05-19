/* Atlas Real Estate — main.js v1.0 */

/* ── Sticky Header ── */
const header = document.querySelector('.site-header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });
}

/* ── Mobile Menu ── */
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ── Active Nav Link ── */
const currentPath = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === currentPath || (currentPath === '' && href === 'index.html')) {
    a.classList.add('active');
  }
});

/* ── Scroll Reveal ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObserver.observe(el);
});

/* ── Counter Animation ── */
function animateCounter(el) {
  const target = parseFloat(el.dataset.target);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
  const duration = 2200;
  const start = performance.now();

  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = target * eased;
    el.textContent = prefix + current.toFixed(decimals) + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.counted) {
      entry.target.dataset.counted = '1';
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-target]').forEach(el => counterObserver.observe(el));

/* ── Testimonial Carousel ── */
function initTestimonialCarousel(wrapper) {
  const track = wrapper.querySelector('.testimonial-track');
  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  if (!cards.length) return;

  let idx = 0;
  let perView = 1;
  let autoTimer;

  function getPerView() {
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }

  function getCardWidth() {
    perView = getPerView();
    const gap = 24;
    const total = track.parentElement.offsetWidth;
    return (total - gap * (perView - 1)) / perView;
  }

  function goto(n) {
    const max = Math.max(0, cards.length - perView);
    idx = Math.max(0, Math.min(n, max));
    const cardW = getCardWidth();
    const offset = idx * (cardW + 24);
    track.style.transform = `translateX(-${offset}px)`;
    wrapper.querySelectorAll('.testimonial-dot').forEach((d, i) => {
      d.classList.toggle('active', i === idx);
    });
  }

  const dots = wrapper.querySelector('.testimonial-dots');
  if (dots) {
    const count = Math.max(1, cards.length - getPerView() + 1);
    dots.innerHTML = Array.from({ length: count }, (_, i) =>
      `<button class="testimonial-dot${i === 0 ? ' active' : ''}" aria-label="Go to slide ${i + 1}"></button>`
    ).join('');
    dots.querySelectorAll('.testimonial-dot').forEach((d, i) => {
      d.addEventListener('click', () => goto(i));
    });
  }

  wrapper.querySelector('.prev-btn')?.addEventListener('click', () => goto(idx - 1));
  wrapper.querySelector('.next-btn')?.addEventListener('click', () => goto(idx + 1));

  function startAuto() {
    autoTimer = setInterval(() => goto((idx + 1) % Math.max(1, cards.length - perView + 1)), 5000);
  }
  function stopAuto() { clearInterval(autoTimer); }

  startAuto();
  wrapper.addEventListener('mouseenter', stopAuto);
  wrapper.addEventListener('mouseleave', startAuto);

  window.addEventListener('resize', () => goto(0), { passive: true });
}

document.querySelectorAll('.testimonial-carousel').forEach(initTestimonialCarousel);

/* ── Accordion ── */
document.querySelectorAll('.accordion-trigger').forEach(trigger => {
  trigger.addEventListener('click', () => {
    const item = trigger.closest('.accordion-item');
    const wasOpen = item.classList.contains('open');
    item.closest('.accordion')?.querySelectorAll('.accordion-item.open').forEach(i => {
      i.classList.remove('open');
    });
    if (!wasOpen) item.classList.add('open');
  });
});

/* ── Contact Form ── */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const successMsg = document.getElementById('formSuccess');

  function validateField(input) {
    const group = input.closest('.form-group');
    const errEl = group?.querySelector('.form-error');
    let valid = true;
    let msg = '';

    if (input.required && !input.value.trim()) {
      valid = false;
      msg = 'This field is required.';
    } else if (input.type === 'email' && input.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
      valid = false;
      msg = 'Please enter a valid email address.';
    } else if (input.type === 'tel' && input.value && !/^[\d\s\-\+\(\)]{7,}$/.test(input.value)) {
      valid = false;
      msg = 'Please enter a valid phone number.';
    }

    input.classList.toggle('error', !valid);
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.toggle('visible', !valid);
    }
    return valid;
  }

  contactForm.querySelectorAll('input, select, textarea').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) validateField(input);
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let allValid = true;
    contactForm.querySelectorAll('input, select, textarea').forEach(input => {
      if (!validateField(input)) allValid = false;
    });
    if (!allValid) return;

    const submitBtn = contactForm.querySelector('[type="submit"]');
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled = true;

    setTimeout(() => {
      contactForm.style.display = 'none';
      if (successMsg) successMsg.classList.add('visible');
    }, 1400);
  });
}

/* ── Smooth anchor scroll (same page) ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
