/* ============================================
   PRINTORA — main.js
   Homepage animations & interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── 1. Navbar — Scroll shadow + active link ──────────────────────
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  // Hamburger
  const hamburger = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('nav-mobile');
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
  }

  // ── 2. Hero Animations — staggered entrance ──────────────────────
  const heroItems = [
    document.querySelector('.hero-badge'),
    document.querySelector('.hero-heading'),
    document.querySelector('.hero-tagline'),
    document.querySelector('.hero-desc'),
    document.querySelector('.hero-buttons'),
    document.querySelector('.hero-scroll'),
  ];

  heroItems.forEach((el, i) => {
    if (!el) return;
    setTimeout(() => {
      el.style.transition = 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.165, 0.84, 0.44, 1)';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 400 + i * 130);
  });

  // Hero product cards float-in
  const heroCards = document.querySelectorAll('.hero-card');
  heroCards.forEach((card, i) => {
    setTimeout(() => {
      card.classList.add('animate-in');
    }, 800 + i * 180);
  });

  // ── Premium hero-right FX ──────────────────────────────────────
  const heroRight  = document.getElementById('heroRight');
  const spotlight  = document.getElementById('heroSpotlight');
  const particles  = document.getElementById('heroParticles');

  // 1. Spotlight follows mouse
  if (heroRight && spotlight) {
    heroRight.addEventListener('mousemove', (e) => {
      const rect = heroRight.getBoundingClientRect();
      spotlight.style.left = (e.clientX - rect.left) + 'px';
      spotlight.style.top  = (e.clientY - rect.top)  + 'px';
    });
  }

  // 2. Spawn red sparkle particles continuously
  if (particles) {
    function spawnSpark() {
      const s = document.createElement('div');
      s.className = 'spark';
      const size = Math.random() * 4 + 2;
      s.style.cssText = `
        width:${size}px; height:${size}px;
        left:${20 + Math.random() * 60}%;
        bottom:${Math.random() * 30}%;
        animation-duration:${2.5 + Math.random() * 2.5}s;
        animation-delay:0s;
        opacity:0;
      `;
      particles.appendChild(s);
      setTimeout(() => s.remove(), 5500);
    }
    setInterval(spawnSpark, 380);
    // Burst on page load
    for (let i = 0; i < 6; i++) {
      setTimeout(spawnSpark, i * 200);
    }
  }

  // ── 3. Counter animation for Stats ──────────────────────────────
  function animateCounter(el) {
    if (el.dataset.animated) return;
    el.dataset.animated = 'true';

    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1800;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  // ── 4. Scroll Reveal — IntersectionObserver ──────────────────────
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;

      // Stat cards
      if (el.classList.contains('stat-card')) {
        el.style.transition = `opacity 0.6s ${el.dataset.delay || '0s'} ease, transform 0.6s ${el.dataset.delay || '0s'} ease`;
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
        const counter = el.querySelector('.stat-number');
        if (counter) animateCounter(counter);
      }

      // Service cards
      if (el.classList.contains('service-card')) {
        el.style.transition = `opacity 0.7s ${el.dataset.delay || '0s'} ease, transform 0.7s ${el.dataset.delay || '0s'} cubic-bezier(0.165, 0.84, 0.44, 1)`;
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }

      // Project cards
      if (el.classList.contains('project-card')) {
        el.style.transition = `opacity 0.7s ${el.dataset.delay || '0s'} ease, transform 0.7s ${el.dataset.delay || '0s'} cubic-bezier(0.165, 0.84, 0.44, 1)`;
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }

      // Review cards
      if (el.classList.contains('review-card')) {
        el.style.transition = `opacity 0.65s ${el.dataset.delay || '0s'} ease, transform 0.65s ${el.dataset.delay || '0s'} ease`;
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }

      // Generic reveal
      if (el.classList.contains('reveal')) {
        el.classList.add('visible');
      }

      observer.unobserve(el);
    });
  }, { threshold: 0.12 });

  // Observe all animated elements
  document.querySelectorAll('.stat-card, .service-card, .project-card, .review-card, .reveal').forEach(el => {
    observer.observe(el);
  });

  // ── 5. Newsletter Subscription ──────────────────────────────────
  const newsletterBtn = document.querySelector('.footer-email-form button');
  const newsletterInput = document.querySelector('.footer-email-form input[type="email"]');
  
  if (newsletterBtn && newsletterInput) {
    newsletterBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      const email = newsletterInput.value.trim();
      if (!email || !email.includes('@')) {
        alert('Please enter a valid email address.');
        return;
      }
      
      const originalText = newsletterBtn.textContent;
      newsletterBtn.textContent = '...';
      newsletterBtn.disabled = true;
      
      try {
        const res = await fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
        
        if (res.ok) {
          newsletterInput.value = '';
          newsletterInput.placeholder = 'Subscribed successfully!';
          newsletterBtn.textContent = '✓';
        } else {
          newsletterBtn.textContent = originalText;
          alert('Failed to subscribe. Please try again.');
        }
      } catch (err) {
        console.error('Subscription error:', err);
        newsletterBtn.textContent = originalText;
      } finally {
        setTimeout(() => {
          newsletterBtn.disabled = false;
          if(newsletterBtn.textContent === '✓') newsletterBtn.textContent = originalText;
        }, 3000);
      }
    });
  }

});
