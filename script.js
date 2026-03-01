/* ============================================================
   SUBHANG ARYA — Portfolio JavaScript
   Features:
   - Smooth lagging cursor
   - Code rain animation (dynamic)
   - Typing effect in hero
   - Scroll reveal with IntersectionObserver
   - Active nav link on scroll
   - Navbar shrink on scroll
   - Mobile nav toggle
   ============================================================ */

'use strict';

/* ──────────────────────────────────────────
   1. CUSTOM CURSOR
────────────────────────────────────────── */
(function initCursor() {
  const cursor    = document.getElementById('cursor');
  const cursorDot = document.getElementById('cursorDot');

  if (!cursor || !cursorDot) return;

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  // Track mouse position
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Dot follows instantly
    cursorDot.style.left = mouseX + 'px';
    cursorDot.style.top  = mouseY + 'px';
  });

  // Ring follows with smooth lag
  function animateRing() {
    ringX += (mouseX - ringX) * 0.1;
    ringY += (mouseY - ringY) * 0.1;
    cursor.style.left = ringX + 'px';
    cursor.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effect on interactive elements
  const hoverables = document.querySelectorAll(
    'a, button, .skill-chip, .project-card, .btn, .nav-toggle'
  );

  hoverables.forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
  });

  // Hide cursor when it leaves the window
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity    = '0';
    cursorDot.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity    = '1';
    cursorDot.style.opacity = '1';
  });
})();


/* ──────────────────────────────────────────
   2. CODE RAIN (Matrix Effect)
────────────────────────────────────────── */
(function initCodeRain() {
  const container = document.getElementById('codeRain');
  if (!container) return;

  const chars  = '01アイウエオカキクケコ{}[]();=>+-*/&#@!%$abcdefghijklmnopqrstuvwxyz';
  const cols   = 12;

  for (let i = 0; i < cols; i++) {
    const col = document.createElement('span');
    col.classList.add('cr-col');

    // Generate 15–30 random characters
    const len  = Math.floor(Math.random() * 15) + 15;
    let text   = '';
    for (let j = 0; j < len; j++) {
      text += chars[Math.floor(Math.random() * chars.length)] + '\n';
    }
    col.textContent = text;

    // Randomise position, speed, delay
    const leftPct   = (i / cols) * 96 + Math.random() * (96 / cols);
    const duration  = (Math.random() * 8 + 8).toFixed(1) + 's';
    const delay     = (Math.random() * 12).toFixed(1) + 's';

    col.style.left             = leftPct + '%';
    col.style.animationDuration = duration;
    col.style.animationDelay   = delay;
    col.style.opacity          = '0';

    container.appendChild(col);
  }
})();


/* ──────────────────────────────────────────
   3. TYPING EFFECT (Hero name)
────────────────────────────────────────── */
(function initTyping() {
  // The typing class in the HTML is on the <h1> span
  // We type the "Hi, I'm Subhang Arya" text dynamically
  const el = document.querySelector('.typing');
  if (!el) return;

  const fullText  = "Hi, I'm Subhang";
  let index       = 0;
  let isDeleting  = false;
  let pauseTimer  = null;

  function type() {
    if (!isDeleting) {
      el.textContent = fullText.slice(0, index + 1);
      index++;
      if (index === fullText.length) {
        // Pause before deleting
        pauseTimer = setTimeout(() => { isDeleting = true; type(); }, 2800);
        return;
      }
    } else {
      el.textContent = fullText.slice(0, index - 1);
      index--;
      if (index === 0) {
        isDeleting = false;
        setTimeout(type, 600);
        return;
      }
    }
    setTimeout(type, isDeleting ? 55 : 90);
  }

  // Small initial delay so page loads first
  setTimeout(type, 800);
})();


/* ──────────────────────────────────────────
   4. SCROLL REVEAL
────────────────────────────────────────── */
(function initReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
})();


/* ──────────────────────────────────────────
   5. ACTIVE NAV + SHRINK ON SCROLL
────────────────────────────────────────── */
(function initNavScroll() {
  const navbar    = document.getElementById('navbar');
  const navLinks  = document.querySelectorAll('.nav-links a');
  const sections  = document.querySelectorAll('section[id]');

  if (!navbar) return;

  function onScroll() {
    // Shrink nav
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Highlight active nav link
    let current = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 200;
      if (window.scrollY >= sectionTop) {
        current = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();


/* ──────────────────────────────────────────
   6. MOBILE NAV TOGGLE
────────────────────────────────────────── */
(function initMobileNav() {
  const toggle   = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close nav when a link is clicked
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
})();


/* ──────────────────────────────────────────
   7. SMOOTH SCROLL for anchor links
────────────────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = document.getElementById('navbar')?.offsetHeight || 70;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
})();


/* ──────────────────────────────────────────
   8. PROJECT CARD TILT ON MOUSE MOVE
────────────────────────────────────────── */
(function initCardTilt() {
  const cards = document.querySelectorAll('.project-card');

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const tiltX  = (-dy * 6).toFixed(2);
      const tiltY  = ( dx * 6).toFixed(2);
      card.style.transform = `perspective(600px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s ease';
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s linear, border-color 0.3s, box-shadow 0.3s';
    });
  });
})();


/* ──────────────────────────────────────────
   9. GLITCH EFFECT on hero name (random)
────────────────────────────────────────── */
(function initGlitch() {
  const nameEl = document.querySelector('.hero-name');
  if (!nameEl) return;

  function triggerGlitch() {
    nameEl.style.textShadow = `
      2px 0 var(--cyan),
      -2px 0 var(--green),
      0 2px rgba(108,58,255,0.5)
    `;
    nameEl.style.transform = 'skewX(-1deg)';
    setTimeout(() => {
      nameEl.style.textShadow = '';
      nameEl.style.transform  = '';
    }, 100);
  }

  // Random glitch every 4–9 seconds
  function scheduleGlitch() {
    const delay = Math.random() * 5000 + 4000;
    setTimeout(() => {
      triggerGlitch();
      scheduleGlitch();
    }, delay);
  }

  scheduleGlitch();
})();


/* ──────────────────────────────────────────
   10. SKILL CHIP — Random highlight pulse
────────────────────────────────────────── */
(function initSkillPulse() {
  const chips = document.querySelectorAll('.skill-chip');
  if (!chips.length) return;

  function pulseRandom() {
    const chip = chips[Math.floor(Math.random() * chips.length)];
    chip.style.borderColor = 'rgba(0,212,255,0.5)';
    chip.style.color       = 'var(--cyan)';
    setTimeout(() => {
      chip.style.borderColor = '';
      chip.style.color       = '';
    }, 600);
    setTimeout(pulseRandom, Math.random() * 1500 + 800);
  }

  // Only start after a delay so it doesn't fight load animations
  setTimeout(pulseRandom, 3000);
})();
