/**
 * main.js – Shardeen IT Solutions
 * Shared interactions across the entire website.
 *
 * Sections:
 *   1.  Page-load progress bar
 *   2.  Navbar scroll effect
 *   3.  Button handlers
 *   4.  Interactive hero mouse tracking
 *   5.  Animated Data Counters
 *   6.  Custom Glowing Cursor
 *   7.  VanillaTilt 3D Cards
 *   8.  Scroll-to-top button
 *   9.  Floating hero particles
 *   10. Magnetic button effect
 *   11. Smooth reveal observer (lazy sections)
 */

// ─────────────────────────────────────────────────────────────────
// 1. Page-load progress bar
//    Fills while the page scrolls; injects a thin gradient bar at top.
// ─────────────────────────────────────────────────────────────────
function initProgressBar() {
  const bar = document.createElement('div');
  bar.id = 'page-progress';
  document.body.prepend(bar);

  const update = () => {
    const total  = document.documentElement.scrollHeight - window.innerHeight;
    const pct    = total > 0 ? (window.scrollY / total) * 100 : 0;
    bar.style.width = pct + '%';
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

// ─────────────────────────────────────────────────────────────────
// 2. Navbar – shadow + compact on scroll
// ─────────────────────────────────────────────────────────────────
function initNavbarScroll() {
  const onScroll = () => {
    const nav = document.querySelector('.glass-nav');
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ─────────────────────────────────────────────────────────────────
// 3. Button handlers
// ─────────────────────────────────────────────────────────────────
function initDemoButton() {
  document.addEventListener('click', (e) => {
    if (e.target.closest('#btn-request-demo')) {
      console.log('Request Product Demo clicked');
    }
  });
}

function initCallbackButton() {
  const btn = document.getElementById('btn-request-callback');
  if (!btn) return;
  btn.addEventListener('click', () => console.log('Request Callback clicked'));
}

function initHeroCtaButton() {
  const btn = document.getElementById('btn-get-started');
  if (!btn) return;
  btn.addEventListener('click', () => {
    document.getElementById('why-shardeen')?.scrollIntoView({ behavior: 'smooth' });
  });
}

function initStrategySessionButton() {
  const btn = document.getElementById('btn-strategy-session');
  if (!btn) return;
  btn.addEventListener('click', () => console.log('Schedule Strategy Session clicked'));
}

// ─────────────────────────────────────────────────────────────────
// Bootstrap tooltips
// ─────────────────────────────────────────────────────────────────
function initTooltips() {
  document.querySelectorAll('[data-bs-toggle="tooltip"]')
    .forEach(el => new bootstrap.Tooltip(el));
}

// ─────────────────────────────────────────────────────────────────
// 4. Interactive hero mouse tracking
//    Powers the radial-gradient cursor-follow on dark hero sections
// ─────────────────────────────────────────────────────────────────
function initInteractiveHeroes() {
  const heroes = document.querySelectorAll('.page-hero, .products-hero, .clients-hero');
  heroes.forEach(hero => {
    hero.addEventListener('mousemove', e => {
      const rect = hero.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width)  * 100;
      const y = ((e.clientY - rect.top)  / rect.height) * 100;
      hero.style.setProperty('--mouse-x', `${x}%`);
      hero.style.setProperty('--mouse-y', `${y}%`);
    });
  });
}

// ─────────────────────────────────────────────────────────────────
// 5. Animated Data Counters
//    [data-count-to] triggers an ease-out numeric count animation.
// ─────────────────────────────────────────────────────────────────
function initCounters() {
  const counters = document.querySelectorAll('[data-count-to]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el        = entry.target;
      const target    = parseFloat(el.dataset.countTo);
      const suffix    = el.dataset.countSuffix  || '';
      const prefix    = el.dataset.countPrefix  || '';
      const duration  = 1800;
      const start     = performance.now();
      const isDecimal = target % 1 !== 0;

      const tick = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 3);   // ease-out cubic
        const value    = target * eased;
        el.textContent = prefix + (isDecimal ? value.toFixed(1) : Math.floor(value)) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.3 });

  counters.forEach(el => observer.observe(el));
}

// ─────────────────────────────────────────────────────────────────
// 6. Custom Glowing Cursor
// ─────────────────────────────────────────────────────────────────
function initCustomCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const dot  = document.createElement('div'); dot.id  = 'cursor-dot';
  const ring = document.createElement('div'); ring.id = 'cursor-ring';
  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  (function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    requestAnimationFrame(animateRing);
  })();

  const hoverTargets = 'a, button, [data-tilt], .card, .hover-elevate, label, input, select, .testimonial-card, .service-card';
  document.querySelectorAll(hoverTargets).forEach(el => {
    el.addEventListener('mouseenter', () => ring.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('cursor-hover'));
  });
  document.addEventListener('mouseenter', e => {
    if (e.target.matches && e.target.matches(hoverTargets)) ring.classList.add('cursor-hover');
  }, true);
  document.addEventListener('mouseleave', e => {
    if (e.target.matches && e.target.matches(hoverTargets)) ring.classList.remove('cursor-hover');
  }, true);
}

// ─────────────────────────────────────────────────────────────────
// 7. VanillaTilt 3D Card Init
// ─────────────────────────────────────────────────────────────────
function initTilt() {
  if (typeof VanillaTilt === 'undefined') return;
  const els = document.querySelectorAll('[data-tilt]');
  if (els.length) {
    VanillaTilt.init(els, {
      max: 8, speed: 400, glare: true, 'max-glare': 0.15, scale: 1.03,
    });
  }
}

// ─────────────────────────────────────────────────────────────────
// 8. Scroll-to-top button
//    Appears after scrolling 400px, smooth-scrolls back to top.
// ─────────────────────────────────────────────────────────────────
function initScrollToTop() {
  const btn = document.createElement('button');
  btn.id = 'scroll-to-top';
  btn.setAttribute('aria-label', 'Scroll to top');
  btn.innerHTML = '<span class="material-symbols-outlined">arrow_upward</span>';
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ─────────────────────────────────────────────────────────────────
// 9. Floating hero particles
//    Creates small animated dots in any .hero-particles-host element.
// ─────────────────────────────────────────────────────────────────
function initHeroParticles() {
  const hosts = document.querySelectorAll('.hero-particles-host');
  hosts.forEach(host => {
    const count = 18;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      p.classList.add('hero-particle');
      const size  = Math.random() * 5 + 2;
      const left  = Math.random() * 100;
      const delay = Math.random() * 12;
      const dur   = 8 + Math.random() * 10;
      Object.assign(p.style, {
        width:  size + 'px',
        height: size + 'px',
        left:   left + '%',
        bottom: '-10px',
        animationDuration:  dur + 's',
        animationDelay:     delay + 's',
        opacity: 0,
      });
      host.appendChild(p);
    }
  });
}

// ─────────────────────────────────────────────────────────────────
// 10. Magnetic button effect
//     Pull buttons slightly toward the cursor on hover.
// ─────────────────────────────────────────────────────────────────
function initMagneticButtons() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  document.querySelectorAll('.btn-magnetic').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect   = btn.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) * 0.35;
      const dy     = (e.clientY - cy) * 0.35;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// ─────────────────────────────────────────────────────────────────
// 11. Smooth section reveal (stagger children on scroll)
// ─────────────────────────────────────────────────────────────────
function initSectionReveal() {
  const opts = { threshold: 0.12 };
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    });
  }, opts);
  document.querySelectorAll('.reveal-section').forEach(el => observer.observe(el));
}

// ─────────────────────────────────────────────────────────────────
// Entry point
// ─────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initProgressBar();
  initNavbarScroll();
  initDemoButton();
  initCallbackButton();
  initHeroCtaButton();
  initStrategySessionButton();
  initTooltips();
  initInteractiveHeroes();
  initCounters();
  initCustomCursor();
  initScrollToTop();
  initHeroParticles();
  initMagneticButtons();
  initSectionReveal();

  // Tilt needs cards rendered first (products.js is async)
  setTimeout(initTilt, 300);

  // AOS
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 750, easing: 'ease-out-cubic', once: true, offset: 60 });
  }
});
