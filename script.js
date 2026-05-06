/**
 * Ahmed El-Weshahy — Portfolio JavaScript
 * All animations, interactions, and micro-effects
 */

'use strict';

/* =====================================================
   INIT: Wait for DOM
   ===================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initLucideIcons();
  initImageFallbacks();
  initCursor();
  initNavbar();
  initMobileMenu();
  initScrollAnimations();
  initSkillBars();
  initStatCounters();
  initTestimonialsSlider();
  initCertificateModal();
  initContactForm();
  initBackToTop();
  initFooterYear();
  initSmoothScroll();
  initActiveNavHighlight();
});

/* =====================================================
   LUCIDE ICONS
   ===================================================== */
function initLucideIcons() {
  if (window.lucide) {
    lucide.createIcons();
  } else {
    // Re-try after a short delay if library hasn't loaded yet
    setTimeout(() => {
      if (window.lucide) lucide.createIcons();
    }, 500);
  }
}

/* =====================================================
   IMAGE FALLBACKS — Show placeholders if images don't load
   ===================================================== */
function initImageFallbacks() {
  // Handle hero image
  const heroImg = document.querySelector('.hero-img');
  const heroFallback = document.querySelector('.hero-img-fallback');
  if (heroImg && heroFallback) {
    heroImg.addEventListener('error', () => {
      heroImg.style.display = 'none';
      heroFallback.style.display = 'flex';
    });
    heroImg.addEventListener('load', () => {
      heroImg.style.display = 'block';
      heroFallback.style.display = 'none';
    });
  }

  // Handle about image
  const aboutImg = document.querySelector('.about-img');
  const aboutFallback = document.querySelector('.about-img-fallback');
  if (aboutImg && aboutFallback) {
    aboutImg.addEventListener('error', () => {
      aboutImg.style.display = 'none';
      aboutFallback.style.display = 'flex';
    });
    aboutImg.addEventListener('load', () => {
      aboutImg.style.display = 'block';
      aboutFallback.style.display = 'none';
    });
  }

  // Handle project images
  document.querySelectorAll('.project-img-real').forEach(img => {
    const fallback = img.parentElement.querySelector('.project-img-fallback');
    if (fallback) {
      img.addEventListener('error', () => {
        img.style.display = 'none';
        fallback.style.display = 'flex';
      });
      img.addEventListener('load', () => {
        img.style.display = 'block';
        fallback.style.display = 'none';
      });
    }
  });

  // Handle testimonial avatars
  document.querySelectorAll('.test-avatar-img').forEach(img => {
    const fallback = img.nextElementSibling;
    if (fallback && fallback.classList.contains('test-avatar-fallback')) {
      img.addEventListener('error', () => {
        img.style.display = 'none';
        fallback.style.display = 'flex';
      });
      img.addEventListener('load', () => {
        img.style.display = 'block';
        fallback.style.display = 'none';
      });
    }
  });

  // Handle certificate images
  document.querySelectorAll('.cert-img').forEach(img => {
    const fallback = img.parentElement.querySelector('.cert-img-fallback');
    if (fallback) {
      img.addEventListener('error', () => {
        img.style.display = 'none';
        fallback.style.display = 'flex';
      });
      img.addEventListener('load', () => {
        img.style.display = 'block';
        fallback.style.display = 'none';
      });
    }
  });
}

/* =====================================================
   CUSTOM CURSOR
   ===================================================== */
function initCursor() {
  const cursor    = document.getElementById('cursor');
  const cursorDot = document.getElementById('cursorDot');

  if (!cursor || !cursorDot) return;

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let dotX = 0, dotY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth lag for outer ring
  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.12;
    cursorY += (mouseY - cursorY) * 0.12;
    dotX    += (mouseX - dotX)    * 0.6;
    dotY    += (mouseY - dotY)    * 0.6;

    cursor.style.left    = cursorX + 'px';
    cursor.style.top     = cursorY + 'px';
    cursorDot.style.left = dotX + 'px';
    cursorDot.style.top  = dotY + 'px';

    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hide on mouse leave
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    cursorDot.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    cursorDot.style.opacity = '1';
  });
}

/* =====================================================
   NAVBAR: scroll style + progress bar
   ===================================================== */
function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const progress = document.getElementById('navProgress');

  if (!navbar) return;

  function onScroll() {
    const scrollY = window.scrollY;
    const maxScroll = document.body.scrollHeight - window.innerHeight;

    // Scrolled class
    navbar.classList.toggle('scrolled', scrollY > 30);

    // Progress bar
    if (progress) {
      const pct = maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0;
      progress.style.width = pct + '%';
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

/* =====================================================
   MOBILE MENU
   ===================================================== */
function initMobileMenu() {
  const hamburger    = document.getElementById('hamburger');
  const navLinks     = document.getElementById('navLinks');
  const overlay      = document.getElementById('mobileOverlay');

  if (!hamburger || !navLinks || !overlay) return;

  function openMenu() {
    hamburger.classList.add('open');
    navLinks.classList.add('open');
    overlay.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    overlay.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    hamburger.classList.contains('open') ? closeMenu() : openMenu();
  });

  // Close on overlay click
  overlay.addEventListener('click', closeMenu);

  // Close on nav link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

/* =====================================================
   INTERSECTION OBSERVER — Scroll animations
   ===================================================== */
function initScrollAnimations() {
  const els = document.querySelectorAll('.fade-up');

  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Keep observing for skill bars (re-trigger handled separately)
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  els.forEach(el => observer.observe(el));
}

/* =====================================================
   SKILL BARS — animate width when visible
   ===================================================== */
function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  if (!fills.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill  = entry.target;
        const width = fill.getAttribute('data-width') || '0';
        // Small delay for staggered feel
        setTimeout(() => {
          fill.style.width = width + '%';
        }, 200);
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  fills.forEach(fill => observer.observe(fill));
}

/* =====================================================
   STAT COUNTERS — Hero section
   ===================================================== */
function initStatCounters() {
  const counters = document.querySelectorAll('.stat-num[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.getAttribute('data-count'), 10);
        animateCount(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function animateCount(el, target) {
  const duration = 1800;
  const start    = performance.now();

  function update(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Ease out cubic
    const eased    = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);

    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }

  requestAnimationFrame(update);
}

/* =====================================================
   TESTIMONIALS SLIDER
   ===================================================== */
function initTestimonialsSlider() {
  const track  = document.getElementById('testimonialsTrack');
  const dotsEl = document.getElementById('sliderDots');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.testimonial-card'));
  let current = 0;
  let autoInterval;

  // Build dots
  if (dotsEl) {
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Slide ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsEl.appendChild(dot);
    });
  }

  function goTo(index) {
    cards[current].classList.remove('active-slide');

    current = (index + cards.length) % cards.length;

    // Slide
    track.style.transform = `translateX(calc(-${current * 100}% - ${current * 24}px))`;

    cards[current].classList.add('active-slide');

    // Update dots
    if (dotsEl) {
      dotsEl.querySelectorAll('.slider-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === current);
      });
    }
  }

  // Init first card
  cards[0]?.classList.add('active-slide');

  if (prevBtn) prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });

  // Touch swipe
  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  track.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) dx < 0 ? goTo(current + 1) : goTo(current - 1);
    resetAuto();
  });

  // Auto-play
  function startAuto() {
    autoInterval = setInterval(() => goTo(current + 1), 5000);
  }
  function resetAuto() {
    clearInterval(autoInterval);
    startAuto();
  }
  startAuto();

  // Pause on hover
  track.addEventListener('mouseenter', () => clearInterval(autoInterval));
  track.addEventListener('mouseleave', startAuto);
}

/* =====================================================
   CERTIFICATE MODAL
   ===================================================== */
const certData = [
  { title: 'Machine Learning Specialization',  issuer: 'Coursera · Andrew Ng' },
  { title: 'Deep Learning Specialization',     issuer: 'deeplearning.ai' },
  { title: 'TensorFlow Developer Certificate', issuer: 'Google' },
  { title: 'AWS Cloud Practitioner',           issuer: 'Amazon Web Services' },
  { title: 'Computer Vision with PyTorch',     issuer: 'Udacity' },
  { title: 'Full Stack Web Development',       issuer: 'freeCodeCamp' },
  { title: 'Natural Language Processing',      issuer: 'Coursera' },
  { title: 'Data Engineering with Python',     issuer: 'DataCamp' },
];

function initCertificateModal() {
  const modal    = document.getElementById('certModal');
  const backdrop = document.getElementById('certModalBackdrop');
  const closeBtn = document.getElementById('certModalClose');
  const titleEl  = document.getElementById('certModalTitle');
  const issuerEl = document.getElementById('certModalIssuer');

  if (!modal) return;

  // Open modal on card click
  document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('click', () => {
      const idx  = parseInt(card.getAttribute('data-cert'), 10);
      const data = certData[idx] || certData[0];

      if (titleEl)  titleEl.textContent  = data.title;
      if (issuerEl) issuerEl.textContent = data.issuer;

      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (closeBtn)  closeBtn.addEventListener('click', closeModal);
  if (backdrop)  backdrop.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}

/* =====================================================
   CONTACT FORM — simple validation + feedback
   ===================================================== */
function initContactForm() {
  const submitBtn = document.getElementById('formSubmit');
  const nameInput  = document.getElementById('formName');
  const emailInput = document.getElementById('formEmail');
  const msgInput   = document.getElementById('formMsg');

  if (!submitBtn) return;

  submitBtn.addEventListener('click', () => {
    const name  = nameInput?.value.trim();
    const email = emailInput?.value.trim();
    const msg   = msgInput?.value.trim();

    // Simple validation
    if (!name || !email || !msg) {
      shakeBtn(submitBtn);
      return;
    }
    if (!isValidEmail(email)) {
      shakeBtn(submitBtn);
      return;
    }

    // Success state
    submitBtn.textContent = 'Message Sent ✓';
    submitBtn.style.background = 'linear-gradient(135deg, #1a6c4a, #0d4030)';
    submitBtn.style.boxShadow  = '0 4px 24px rgba(30, 150, 100, 0.3)';
    submitBtn.disabled = true;

    // Reset after 3s
    setTimeout(() => {
      submitBtn.innerHTML = 'Send Message <i data-lucide="send" style="width:15px;height:15px;margin-left:6px"></i>';
      submitBtn.style.background = '';
      submitBtn.style.boxShadow  = '';
      submitBtn.disabled = false;
      if (nameInput)  nameInput.value  = '';
      if (emailInput) emailInput.value = '';
      if (msgInput)   msgInput.value   = '';
      if (window.lucide) lucide.createIcons();
    }, 3000);
  });
}

function shakeBtn(btn) {
  btn.style.animation = 'none';
  btn.offsetHeight; // reflow
  btn.style.animation = 'shake 0.4s ease-in-out';
  btn.addEventListener('animationend', () => {
    btn.style.animation = '';
  }, { once: true });
}

// Inject shake keyframe once
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes shake {
    0%,100%{ transform: translateX(0); }
    20%    { transform: translateX(-6px); }
    40%    { transform: translateX(6px); }
    60%    { transform: translateX(-4px); }
    80%    { transform: translateX(4px); }
  }
`;
document.head.appendChild(shakeStyle);

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* =====================================================
   BACK TO TOP
   ===================================================== */
function initBackToTop() {
  const btn = document.getElementById('backTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* =====================================================
   FOOTER YEAR
   ===================================================== */
function initFooterYear() {
  const el = document.getElementById('footerYear');
  if (el) el.textContent = new Date().getFullYear();
}

/* =====================================================
   SMOOTH SCROLL for nav links
   ===================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* =====================================================
   ACTIVE NAV HIGHLIGHT (Intersection Observer)
   ===================================================== */
function initActiveNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('data-section') === id);
        });
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: `-${parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 70}px 0px -30% 0px`
  });

  sections.forEach(s => observer.observe(s));
}

/* =====================================================
   PARALLAX — subtle hero glow movement
   ===================================================== */
(function initParallax() {
  const glows = document.querySelectorAll('.hero-glow');
  if (!glows.length) return;

  let ticking = false;

  window.addEventListener('mousemove', (e) => {
    if (ticking) return;
    ticking = true;

    requestAnimationFrame(() => {
      const cx = (e.clientX / window.innerWidth  - 0.5) * 24;
      const cy = (e.clientY / window.innerHeight - 0.5) * 24;
      glows.forEach((glow, i) => {
        const factor = i === 0 ? 1 : -0.6;
        glow.style.transform = `translate(${cx * factor}px, ${cy * factor}px)`;
      });
      ticking = false;
    });
  });
})();

/* =====================================================
   TILT EFFECT on project cards
   ===================================================== */
(function initTilt() {
  const cards = document.querySelectorAll('.project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const x      = e.clientX - rect.left;
      const y      = e.clientY - rect.top;
      const cx     = rect.width  / 2;
      const cy     = rect.height / 2;
      const tiltX  = ((y - cy) / cy) * 6;
      const tiltY  = ((x - cx) / cx) * -6;
      card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

/* =====================================================
   TEXT SCRAMBLE — hero greeting (subtle)
   ===================================================== */
(function initTextScramble() {
  const el = document.querySelector('.hero-greeting');
  if (!el) return;

  const original = el.textContent;
  const chars    = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz01';
  let frame      = 0;
  let rafId;

  function scramble() {
    const len     = original.length;
    const revealed = Math.floor((frame / 20) * len);
    let output    = '';

    for (let i = 0; i < len; i++) {
      if (original[i] === ' ') { output += ' '; continue; }
      if (i < revealed) {
        output += original[i];
      } else {
        output += chars[Math.floor(Math.random() * chars.length)];
      }
    }
    el.textContent = output;
    frame++;
    if (frame <= 25) rafId = requestAnimationFrame(scramble);
    else el.textContent = original;
  }

  // Start after hero animation delay
  setTimeout(() => requestAnimationFrame(scramble), 300);
})();

/* =====================================================
   RIPPLE EFFECT on buttons
   ===================================================== */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function(e) {
    const rect   = btn.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const ripple = document.createElement('span');
    ripple.style.cssText = `
      position:absolute;
      border-radius:50%;
      background:rgba(255,255,255,0.15);
      transform:scale(0);
      animation:rippleAnim 0.6s linear;
      left:${x}px; top:${y}px;
      width:120px; height:120px;
      margin-left:-60px; margin-top:-60px;
      pointer-events:none;
    `;
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});

// Inject ripple keyframe
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleAnim {
    to { transform: scale(3); opacity: 0; }
  }
`;
document.head.appendChild(rippleStyle);

/* =====================================================
   STAGGER TAGS ANIMATION
   ===================================================== */
(function initTagStagger() {
  const tagGroups = document.querySelectorAll('.about-tags, .project-stack, .exp-stack, .tc-tags');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const tags = entry.target.querySelectorAll('.tag');
        tags.forEach((tag, i) => {
          tag.style.opacity    = '0';
          tag.style.transform  = 'translateY(10px)';
          setTimeout(() => {
            tag.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            tag.style.opacity    = '1';
            tag.style.transform  = 'translateY(0)';
          }, i * 60);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  tagGroups.forEach(g => observer.observe(g));
})();

/* =====================================================
   NAVBAR typing indicator (accessible focus management)
   ===================================================== */
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('focus', () => {
    link.classList.add('active');
  });
  link.addEventListener('blur', () => {
    // Re-evaluate active state from scroll position
  });
});
