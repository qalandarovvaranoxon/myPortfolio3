/* ===========================
   app.js — Portfolio interactions
=========================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. CURSOR SPOTLIGHT
  const spotlight = document.getElementById('spotlight');
  if (spotlight) {
    document.addEventListener('mousemove', (e) => {
      spotlight.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    });
    if (window.matchMedia('(pointer: coarse)').matches) {
      spotlight.style.display = 'none';
    }
  }

  // 2. STICKY NAV
  const nav = document.getElementById('nav');
  const handleNavScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

  // 3. SMOOTH SCROLL
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // 4. SCROLL REVEAL
  const revealSelectors = [
    '.about-grid', '.skills-grid .skill-card',
    '.projects-grid .project-card',
    '.contact-inner', '.about-stats .stat', '.section-title',
  ];
  revealSelectors.forEach(sel => {
    document.querySelectorAll(sel).forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${i * 80}ms`;
    });
  });
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // 5. ACTIVE NAV LINK
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${id}`) {
            link.style.color = 'var(--accent-light)';
          }
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => activeObserver.observe(s));

  // 6. CARD TILT EFFECT
  document.querySelectorAll('.skill-card, .project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const dy = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      card.style.transform = `perspective(800px) rotateY(${dx * 4}deg) rotateX(${-dy * 4}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // 7. EMAIL COPY ON CLICK
  const emailBtn = document.querySelector('a[href^="mailto"]');
  if (emailBtn) {
    const emailAddress = 'ranoxonqalandarovva7@gmail.com';
    emailBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (navigator.clipboard) {
        navigator.clipboard.writeText(emailAddress).then(() => {
          const original = emailBtn.textContent;
          emailBtn.textContent = '✓ Nusxalandi!';
          emailBtn.style.background = 'var(--accent-light)';
          setTimeout(() => {
            emailBtn.textContent = original;
            emailBtn.style.background = '';
          }, 2000);
        });
      } else {
        window.location.href = `mailto:${emailAddress}`;
      }
    });
  }

  // 8. PROJECT FILTER
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projectsGrid .project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach((card, i) => {
        const cat = card.dataset.category;
        if (filter === 'all' || cat === filter) {
          card.classList.remove('hidden');
          card.style.transitionDelay = `${i * 50}ms`;
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // 9. FLOATING TAGS PARALLAX
  const tags = document.querySelectorAll('.floating-tag');
  window.addEventListener('scroll', () => {
    tags.forEach((tag, i) => {
      tag.style.transform = `translateY(${window.scrollY * 0.04 * (i + 1)}px)`;
    });
  }, { passive: true });

  // 10. REDUCED MOTION
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.reveal').forEach(el => {
      el.style.transition = 'none';
      el.classList.add('visible');
    });
  }

}); // end DOMContentLoaded