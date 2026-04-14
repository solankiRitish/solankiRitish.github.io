/* ============================================================
   GSAP ANIMATIONS — animations.js
   GSAP + ScrollTrigger + TextPlugin
   ============================================================ */

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, TextPlugin);

// ============================================================
// 1. PAGE LOAD INTRO ANIMATION
// ============================================================
function initPageLoadAnimation() {
  const tl = gsap.timeline();

  // Animate greeting, name, typing wrapper, bio, stats, buttons
  tl.to('.hero-greeting', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
    .to('.hero-name',     { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.3')
    .to('.hero-typing-wrap', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
    .to('.hero-bio',     { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
    .to('.hero-stats',   { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
    .to('.hero-btns',    { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
    .to('.hero-image-wrap', { opacity: 1, scale: 1, duration: 0.9, ease: 'back.out(1.2)' }, '-=0.6');

  return tl;
}

// ============================================================
// 2. TYPING ANIMATION
// ============================================================
function initTypingAnimation() {
  const roles = ['ASP.NET Developer', 'Web Developer', 'Problem Solver', 'SQL Specialist'];
  let idx = 0;
  const el = document.getElementById('typing-text');
  if (!el) return;

  function type(str, cb) {
    let i = 0;
    el.textContent = '';
    const timer = setInterval(() => {
      el.textContent += str[i++];
      if (i >= str.length) { clearInterval(timer); setTimeout(cb, 1800); }
    }, 75);
  }

  function erase(cb) {
    const timer = setInterval(() => {
      el.textContent = el.textContent.slice(0, -1);
      if (!el.textContent.length) { clearInterval(timer); cb(); }
    }, 40);
  }

  function loop() {
    type(roles[idx % roles.length], () => {
      erase(() => { idx++; loop(); });
    });
  }
  loop();
}

// ============================================================
// 3. COUNTER ANIMATION
// ============================================================
function initCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        const target = parseInt(el.dataset.count);
        gsap.to({ val: 0 }, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: function() {
            el.textContent = Math.round(this.targets()[0].val) + (el.dataset.suffix || '');
          }
        });
      }
    });
  });
}

// ============================================================
// 4. SCROLL REVEAL — SECTIONS
// ============================================================
function initScrollReveal() {
  // Generic reveal for all .reveal elements
  gsap.utils.toArray('.reveal').forEach(el => {
    gsap.fromTo(el,
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true
        }
      }
    );
  });

  // Stagger for skill cards
  gsap.utils.toArray('#skills .skill-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 40, scale: 0.95 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.6,
        delay: i * 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          once: true
        }
      }
    );
  });

  // Skill progress bars
  document.querySelectorAll('.skill-bar-fill').forEach(bar => {
    ScrollTrigger.create({
      trigger: bar,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.to(bar, { width: bar.dataset.width || '80%', duration: 1.2, ease: 'power2.out' });
      }
    });
  });

  // Stagger projects
  gsap.utils.toArray('.project-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, y: 60 },
      {
        opacity: 1, y: 0,
        duration: 0.7,
        delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          once: true
        }
      }
    );
  });

  // Timeline items
  gsap.utils.toArray('.timeline-item').forEach((item, i) => {
    gsap.fromTo(item,
      { opacity: 0, x: -40 },
      {
        opacity: 1, x: 0,
        duration: 0.7,
        delay: i * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 85%',
          once: true
        }
      }
    );
  });

  // Timeline dots
  gsap.utils.toArray('.timeline-dot').forEach((dot, i) => {
    gsap.fromTo(dot,
      { scale: 0 },
      {
        scale: 1,
        duration: 0.4,
        delay: i * 0.15,
        ease: 'back.out(3)',
        scrollTrigger: {
          trigger: dot,
          start: 'top 85%',
          once: true
        }
      }
    );
  });

  // Soft skill tags stagger
  gsap.utils.toArray('.soft-tag').forEach((tag, i) => {
    gsap.fromTo(tag,
      { opacity: 0, y: 20 },
      {
        opacity: 1, y: 0,
        duration: 0.4,
        delay: i * 0.07,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#skills',
          start: 'top 60%',
          once: true
        }
      }
    );
  });

  // Cert cards
  gsap.utils.toArray('.cert-card').forEach((card, i) => {
    gsap.fromTo(card,
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1, scale: 1,
        duration: 0.5,
        delay: i * 0.1,
        ease: 'back.out(1.5)',
        scrollTrigger: {
          trigger: card,
          start: 'top 90%',
          once: true
        }
      }
    );
  });
}

// ============================================================
// 5. SECTION HEADER ANIMATIONS
// ============================================================
function initSectionHeaders() {
  gsap.utils.toArray('.section-tag').forEach(tag => {
    gsap.fromTo(tag,
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1, scale: 1,
        duration: 0.5,
        ease: 'back.out(2)',
        scrollTrigger: { trigger: tag, start: 'top 88%', once: true }
      }
    );
  });

  gsap.utils.toArray('.section-title').forEach(title => {
    gsap.fromTo(title,
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: title, start: 'top 87%', once: true }
      }
    );
  });
}

// ============================================================
// 6. NAVBAR ACTIVE HIGHLIGHT
// ============================================================
function initNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  function onScroll() {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) { current = sec.id; }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
}

// ============================================================
// 7. 3D TILT ON PROJECT CARDS
// ============================================================
function initCardTilt() {
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const rotX = ((y - cy) / cy) * -5;
      const rotY = ((x - cx) / cx) *  5;
      gsap.to(card, { rotateX: rotX, rotateY: rotY, duration: 0.4, ease: 'power2.out', transformPerspective: 800 });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    });
  });
}

// ============================================================
// 8. INIT ALL
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initPageLoadAnimation();
  initTypingAnimation();
  initCounters();
  initScrollReveal();
  initSectionHeaders();
  initNavHighlight();
  initCardTilt();
});
