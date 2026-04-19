/* =========================================
   PORTFOLIO WEBSITE - EXTERNAL JS
   ========================================= */

'use strict';

// ---- DOM READY ----
document.addEventListener('DOMContentLoaded', function () {
  initScrollAnimations();
  initSkillBars();
  initNavbarScroll();
  initCounters();
  initContactForm();
  setActiveNavLink();
});

/* =====================
   NAVBAR SCROLL EFFECT
   ===================== */
function initNavbarScroll() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 60) {
      navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.4)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  });
}

/* =====================
   ACTIVE NAV LINK
   ===================== */
function setActiveNavLink() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  navLinks.forEach(function (link) {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

/* =====================
   SCROLL ANIMATIONS
   ===================== */
function initScrollAnimations() {
  const elements = document.querySelectorAll('.fade-up');
  if (!elements.length) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, i) {
      if (entry.isIntersecting) {
        setTimeout(function () {
          entry.target.classList.add('visible');
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(function (el) {
    observer.observe(el);
  });
}

/* =====================
   SKILL BARS ANIMATION
   ===================== */
function initSkillBars() {
  const skillFills = document.querySelectorAll('.skill-fill');
  if (!skillFills.length) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const targetWidth = fill.getAttribute('data-width');
        setTimeout(function () {
          fill.style.width = targetWidth + '%';
        }, 200);
        observer.unobserve(fill);
      }
    });
  }, { threshold: 0.3 });

  skillFills.forEach(function (fill) {
    observer.observe(fill);
  });
}

/* =====================
   COUNTER ANIMATION
   ===================== */
function initCounters() {
  const counters = document.querySelectorAll('.count-num');
  if (!counters.length) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(function (counter) {
    observer.observe(counter);
  });
}

function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'), 10);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(function () {
    current += step;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, 16);
}

/* =====================
   CONTACT FORM
   ===================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const subject = document.getElementById('contactSubject').value.trim();
    const message = document.getElementById('contactMessage').value.trim();
    const alertBox = document.getElementById('formAlert');

    // Reset
    clearErrors();

    let valid = true;

    if (!name) { showError('nameError', 'Name is required.'); valid = false; }
    if (!email || !isValidEmail(email)) { showError('emailError', 'Valid email is required.'); valid = false; }
    if (!subject) { showError('subjectError', 'Subject is required.'); valid = false; }
    if (!message || message.length < 20) { showError('messageError', 'Message must be at least 20 characters.'); valid = false; }

    if (!valid) return;

    // Simulate form submission
    const btn = form.querySelector('.btn-submit');
    btn.disabled = true;
    btn.textContent = 'Sending...';

    setTimeout(function () {
      alertBox.className = 'form-alert success';
      alertBox.innerHTML = '✅ Your message has been sent successfully! I will get back to you within 24 hours.';
      alertBox.style.display = 'block';
      form.reset();
      btn.disabled = false;
      btn.textContent = 'Send Message';

      setTimeout(function () {
        alertBox.style.display = 'none';
      }, 5000);
    }, 1500);
  });
}

function showError(id, msg) {
  const el = document.getElementById(id);
  if (el) { el.textContent = msg; el.style.display = 'block'; }
}

function clearErrors() {
  document.querySelectorAll('.field-error').forEach(function (el) {
    el.textContent = '';
    el.style.display = 'none';
  });
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* =====================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ===================== */
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* =====================
   TOOLTIP INIT (Bootstrap)
   ===================== */
var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
tooltipTriggerList.forEach(function (el) {
  new bootstrap.Tooltip(el);
});