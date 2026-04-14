/* ============================================================
   RITISH SOLANKI PORTFOLIO — MAIN SCRIPT
   Custom Cursor, Canvas Particles, Spotlight, Theme, Modal, Toast
   ============================================================ */

// ============================================================
// 1. CUSTOM CURSOR
// ============================================================
const cursorDot = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');
let mouseX = 0, mouseY = 0;
let ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top = mouseY + 'px';

  // Spotlight
  const spotlight = document.getElementById('spotlight');
  if (spotlight) {
    spotlight.style.left = mouseX + 'px';
    spotlight.style.top = mouseY + 'px';
  }
});

// Smooth cursor ring follow
function animateCursorRing() {
  ringX += (mouseX - ringX) * 0.1;
  ringY += (mouseY - ringY) * 0.1;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top = ringY + 'px';
  requestAnimationFrame(animateCursorRing);
}
animateCursorRing();

// Cursor hover states
document.querySelectorAll('a, button, [data-hover]').forEach(el => {
  el.addEventListener('mouseenter', () => cursorRing.classList.add('hovered'));
  el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovered'));
});

// ============================================================
// 2. CANVAS PARTICLE BACKGROUND
// ============================================================
function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const PARTICLE_COUNT = 80;
  const particles = [];

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.r = Math.random() * 2 + 0.5;
      this.vx = (Math.random() - 0.5) * 0.35;
      this.vy = (Math.random() - 0.5) * 0.35;
      this.alpha = Math.random() * 0.5 + 0.1;
      const palette = ['59,130,246', '139,92,246', '34,211,238'];
      this.color = palette[Math.floor(Math.random() * palette.length)];
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
        this.reset();
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

  // Draw connecting lines between nearby particles
  function drawConnections() {
    const MAX_DIST = 130;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_DIST) {
          const alpha = (1 - dist / MAX_DIST) * 0.12;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(99,130,246,${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  // Animated gradient blobs
  let blobT = 0;
  function drawBlobs() {
    blobT += 0.003;
    const blobs = [
      { bx: canvas.width * 0.2, by: canvas.height * 0.3, cx: 0.2, cy: 0.15, color: '59,130,246', r: 250 },
      { bx: canvas.width * 0.8, by: canvas.height * 0.6, cx: 0.15, cy: 0.2, color: '139,92,246', r: 300 },
      { bx: canvas.width * 0.5, by: canvas.height * 0.9, cx: 0.1, cy: 0.1, color: '34,211,238', r: 200 },
    ];
    blobs.forEach(b => {
      const x = b.bx + Math.sin(blobT * b.cx) * 80;
      const y = b.by + Math.cos(blobT * b.cy) * 60;
      const grad = ctx.createRadialGradient(x, y, 0, x, y, b.r);
      grad.addColorStop(0, `rgba(${b.color},0.07)`);
      grad.addColorStop(1, `rgba(${b.color},0)`);
      ctx.beginPath();
      ctx.arc(x, y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    });
  }

  function loop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBlobs();
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(loop);
  }
  loop();
}

// ============================================================
// 3. SCROLL PROGRESS BAR
// ============================================================
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct = (window.scrollY / total) * 100;
    bar.style.width = pct + '%';
  }, { passive: true });
}

// ============================================================
// 4. NAVBAR SCROLL EFFECT
// ============================================================
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

// ============================================================
// 5. BACK TO TOP
// ============================================================
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ============================================================
// 6. HAMBURGER MENU
// ============================================================
function initHamburger() {
  const btn = document.querySelector('.hamburger');
  const links = document.querySelector('.nav-links');
  if (!btn) return;
  btn.addEventListener('click', () => links.classList.toggle('open'));
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
}

// ============================================================
// 7. THEME TOGGLE
// ============================================================
function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');
  const saved = localStorage.getItem('theme');
  if (saved === 'light') { document.body.classList.add('light-mode'); if (icon) icon.textContent = '☀️'; }

  btn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    if (icon) icon.textContent = isLight ? '☀️' : '🌙';
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    showToast(isLight ? '☀️ Light mode activated' : '🌙 Dark mode activated', 'info');
  });
}

// ============================================================
// 8. TOAST NOTIFICATION
// ============================================================
function showToast(message, type = 'info', duration = 3500) {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'none';
    toast.style.transform = 'translateX(100%)';
    toast.style.opacity = '0';
    toast.style.transition = 'all 0.35s ease';
    setTimeout(() => toast.remove(), 400);
  }, duration);
}
window.showToast = showToast;

// ============================================================
// 9. PROJECT MODAL
// ============================================================
const PROJECTS = [
  {
    id: 'news',
    title: 'Auto News Portal',
    tagline: 'Dynamic news aggregation platform with automated delivery',
    category: 'Web App',
    overview: 'Auto News Portal is a dynamic web application designed to automatically fetch, manage, and display news articles in an organized way. It allows admins to control content while users can easily browse categorized news.',
    features: [
      'Admin panel to add/edit/delete news',
      'Category-based filtering system',
      'RSS feed integration for automatic news updates',
      'PDF generation for saving news articles',
      'Search functionality for quick access',
      'Responsive UI for mobile and desktop'
    ],
    stack: [
      { name: 'HTML', layer: 'Frontend' },
      { name: 'CSS', layer: 'Frontend' },
      { name: 'JavaScript', layer: 'Frontend' },
      { name: 'PHP', layer: 'Backend' },
      { name: 'MySQL', layer: 'Database' },
      { name: 'RSS Feed', layer: 'API' }
    ],
    challenges: [
      { title: 'Handling large amounts of news data', solution: 'Optimized database queries and pagination' },
      { title: 'Auto-fetching news', solution: 'Implemented RSS feed parsing' }
    ],
    impact: 'Improved content management efficiency, reduced manual work using automation, and provided a user-friendly news browsing experience.',
    github: 'https://github.com/solankiRitish',
    demo: null,
  },
  {
    id: 'krishi',
    title: 'KrishiSetu',
    tagline: 'Connecting farmers and service providers for smarter agriculture',
    category: 'AgriTech',
    overview: 'KrishiSetu is a platform designed to connect farmers and service providers (like drivers or buyers). It helps farmers post requirements and find services easily, improving agricultural operations.',
    features: [
      'Farmer and driver role-based login',
      'Post creation system for farmers',
      'Driver service listings',
      'Location-based service matching',
      'Image upload for posts',
      'CRUD operations (Create, Read, Update, Delete)'
    ],
    stack: [
      { name: 'HTML', layer: 'Frontend' },
      { name: 'CSS', layer: 'Frontend' },
      { name: 'JavaScript', layer: 'Frontend' },
      { name: 'ASP.NET Core', layer: 'Backend' },
      { name: 'SQL Server', layer: 'Database' },
      { name: 'Bootstrap', layer: 'UI Framework' }
    ],
    challenges: [
      { title: 'Managing multiple user roles', solution: 'Implemented role-based authentication system' },
      { title: 'Handling dynamic data', solution: 'Used MVC architecture with proper data flow' }
    ],
    impact: 'Simplified farmer-service provider interaction, improved accessibility for rural users, and provided a real-world problem-solving application.',
    github: 'https://github.com/solankiRitish',
    demo: null,
  },
  {
    id: 'health',
    title: 'Health Test Booking System',
    tagline: 'Flutter-powered mobile medicine test booking system',
    category: 'HealthTech',
    overview: 'Health Test Booking System is a mobile application developed using Flutter that allows users to book medical tests seamlessly. The app provides a fast, user-friendly interface and real-time data handling using Firebase, making the booking process efficient and reliable.',
    features: [
      'User-friendly mobile interface built with Flutter',
      'Online health test booking system',
      'Real-time data storage using Firebase',
      'Form validation for accurate booking details',
      'Appointment management system',
      'Responsive design for multiple screen sizes',
      'Fast and smooth navigation'
    ],
    stack: [
      { name: 'Flutter', layer: 'Frontend' },
      { name: 'Dart', layer: 'Language' },
      { name: 'Firebase', layer: 'Backend/Database' },
      { name: 'Firebase Auth', layer: 'Authentication' },
      { name: 'Firestore', layer: 'Storage' }
    ],
    challenges: [
      { title: 'Managing real-time booking updates', solution: 'Used Firebase real-time database to instantly sync data' },
      { title: 'Ensuring smooth UI performance', solution: 'Optimized Flutter widgets and state management' },
      { title: 'Validating user input', solution: 'Implemented form validation using Flutter form controls' }
    ],
    impact: 'Simplified the health test booking process, reduced manual effort in scheduling, provided fast and reliable user experience, and demonstrated real-time app functionality using Firebase.',
    github: 'https://github.com/solankiRitish',
    demo: null,
  },
];

function openModal(projectId) {
  const project = PROJECTS.find(p => p.id === projectId);
  if (!project) return;

  const modal = document.getElementById('project-modal');
  const content = document.getElementById('project-modal-content');

  // Build modal HTML
  const stackHtml = project.stack.map(s =>
    `<div class="stack-item"><span style="font-size:.65rem;color:var(--muted);">${s.layer}</span>&nbsp;·&nbsp;<strong>${s.name}</strong></div>`
  ).join('');

  const featuresHtml = project.features.map(f => `<li>${f}</li>`).join('');

  const challengesHtml = project.challenges.map(c =>
    `<div class="challenge-item"><div class="challenge-title">⚡ Challenge: ${c.title}</div><div class="challenge-sol">✅ Solution: ${c.solution}</div></div>`
  ).join('');

  const badgesHtml = project.stack.map(s =>
    `<span class="tech-badge">${s.name}</span>`
  ).join('');

  content.innerHTML = `
    <button class="modal-close-btn" onclick="closeModal()" title="Close">✕</button>

    <div class="modal-header">
      <div class="tech-badges">${badgesHtml}</div>
      <h2 class="modal-title">${project.title}</h2>
      <p class="modal-tagline">${project.tagline}</p>
    </div>

    <div class="modal-section">
      <div class="modal-section-title">📋 Overview</div>
      <p class="modal-text">${project.overview}</p>
    </div>

    <div class="modal-section">
      <div class="modal-section-title">⚙️ Key Features</div>
      <ul class="modal-features">${featuresHtml}</ul>
    </div>

    <div class="modal-section">
      <div class="modal-section-title">🛠️ Tech Stack</div>
      <div class="modal-stack">${stackHtml}</div>
    </div>


    <div class="modal-section">
      <div class="modal-section-title">🧩 Challenges & Solutions</div>
      <div class="challenge-grid">${challengesHtml}</div>
    </div>

    <div class="modal-section">
      <div class="modal-section-title">🏆 Result & Impact</div>
      <p class="modal-text">${project.impact}</p>
    </div>

    <div class="modal-footer">
      ${project.demo ? `<a href="${project.demo}" target="_blank" class="btn-primary">🚀 Live Demo</a>` : ''}
      <a href="${project.github}" target="_blank" class="btn-outline">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
        GitHub
      </a>
      <button class="btn-outline" onclick="closeModal()">✕ Close</button>
    </div>
  `;

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const modal = document.getElementById('project-modal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('project-modal-backdrop').addEventListener('click', closeModal);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
window.openModal = openModal;
window.closeModal = closeModal;

// ============================================================
// 10. LIGHTBOX FOR GALLERY IMAGES
// ============================================================
function openLightbox(src) {
  const lb = document.getElementById('lightbox');
  const img = lb.querySelector('img');
  img.src = src;
  lb.classList.add('open');
}
function closeLightbox() { document.getElementById('lightbox').classList.remove('open'); }
document.getElementById('lightbox').addEventListener('click', closeLightbox);
window.openLightbox = openLightbox;

// ============================================================
// 11. CONTACT FORM (AJAX)
// ============================================================
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<span class="spinner"></span> Sending…';
    btn.disabled = true;

    try {
      const formData = new FormData(form);
      // Replace with your actual Formspree endpoint (e.g. 'https://formspree.io/f/xabcdefg')
      const formspreeEndpoint = 'https://formspree.io/f/mkopazge';

      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        showToast('✅ Thanks! Your message has been sent.', 'success', 5000);
        form.reset();
      } else {
        const data = await response.json();
        if (data && data.errors) {
          const errorMsg = data.errors.map(error => error.message).join(", ");
          showToast('❌ ' + errorMsg, 'error', 5000);
        } else {
          showToast('❌ Oops! There was a problem sending your message.', 'error', 5000);
        }
      }
    } catch (err) {
      showToast('⚠️ Network error. Please try again.', 'error');
    }

    btn.innerHTML = originalText;
    btn.disabled = false;
  });
}

// ============================================================
// 12. CERTIFICATE POPUP
// ============================================================
function openCertPopup(src, title) {
  openLightbox(src);
}
window.openCertPopup = openCertPopup;

// ============================================================
// 13. EASTER EGG — Konami Code
// ============================================================
let konamiSeq = [];
const KONAMI = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
document.addEventListener('keydown', e => {
  konamiSeq.push(e.keyCode);
  if (konamiSeq.length > KONAMI.length) konamiSeq.shift();
  if (JSON.stringify(konamiSeq) === JSON.stringify(KONAMI)) {
    showToast('🎉 You found the Easter Egg! You\'ve got skills! 🚀', 'success', 6000);
    document.body.style.animation = 'none';
    // Trigger a quick color flash
    const colors = ['#3B82F6', '#8B5CF6', '#22D3EE', '#F59E0B', '#10B981'];
    let ci = 0;
    const flash = setInterval(() => {
      document.documentElement.style.setProperty('--blue', colors[ci % colors.length]);
      ci++;
      if (ci > 12) { clearInterval(flash); document.documentElement.style.removeProperty('--blue'); }
    }, 180);
  }
});

// ============================================================
// 14. DOWNLOAD RESUME BUTTON
// ============================================================
document.getElementById('download-resume')?.addEventListener('click', () => {
  showToast('📄 Resume download started!', 'success');
});

// ============================================================
// INIT ALL
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  initCanvas();
  initScrollProgress();
  initNavbarScroll();
  initBackToTop();
  initHamburger();
  initThemeToggle();
  initContactForm();
});
