/* ============================================================
   SL EXTERIOR SOLUTIONS — script.js
   ============================================================ */

(function () {
  'use strict';

  /* -- NAV SCROLL -- */
  const nav = document.getElementById('nav');
  function updateNav() {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  /* -- HAMBURGER -- */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      const open = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open);
      mobileMenu.setAttribute('aria-hidden', !open);
    });
    // Close on mobile link click
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
      });
    });
  }

  /* -- SMOOTH SCROLL for anchor buttons -- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = nav ? nav.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - navH - 16;
        window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      }
    });
  });

  /* -- SCROLL TO TOP -- */
  const scrollTopBtn = document.getElementById('scrollTop');
  if (scrollTopBtn) {
    window.addEventListener('scroll', function () {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* -- INTERSECTION OBSERVER (fade-up) -- */
  const fadeEls = document.querySelectorAll('.fade-up');
  if (fadeEls.length) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    fadeEls.forEach(function (el) { observer.observe(el); });
  }

  /* -- COUNTER ANIMATION -- */
  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1600;
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(ease * target).toLocaleString() + (el.dataset.suffix || '');
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const counters = document.querySelectorAll('[data-target]');
  if (counters.length) {
    const counterObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { counterObs.observe(el); });
  }

  /* -- BEFORE/AFTER SLIDERS -- */
  document.querySelectorAll('.ba-slider').forEach(function (slider) {
    const divider = slider.querySelector('.ba-divider');
    const afterEl  = slider.querySelector('.ba-after');
    if (!divider || !afterEl) return;

    let dragging = false;

    function setPosition(x) {
      const rect = slider.getBoundingClientRect();
      let pct = (x - rect.left) / rect.width;
      pct = Math.max(0.06, Math.min(0.94, pct));
      divider.style.left = (pct * 100) + '%';
      afterEl.style.width = ((1 - pct) * 100) + '%';
    }

    divider.addEventListener('mousedown', function (e) {
      e.preventDefault();
      dragging = true;
    });
    window.addEventListener('mouseup', function () { dragging = false; });
    window.addEventListener('mousemove', function (e) {
      if (dragging) setPosition(e.clientX);
    });

    divider.addEventListener('touchstart', function (e) {
      dragging = true;
    }, { passive: true });
    window.addEventListener('touchend', function () { dragging = false; });
    window.addEventListener('touchmove', function (e) {
      if (dragging && e.touches[0]) setPosition(e.touches[0].clientX);
    }, { passive: true });
  });

  /* -- FORM VALIDATION -- */
  const form = document.getElementById('quoteForm');
  if (form) {
    const success = document.getElementById('formSuccess');
    const formWrap = document.getElementById('formWrap');

    function validateField(input) {
      const group = input.closest('.form-group');
      const errEl = group ? group.querySelector('.err-msg') : null;
      let msg = '';

      if (input.required && !input.value.trim()) {
        msg = 'This field is required.';
      } else if (input.type === 'email' && input.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
        msg = 'Please enter a valid email address.';
      } else if (input.type === 'tel' && input.value && !/^[\d\s\-\(\)\.+]{7,}$/.test(input.value)) {
        msg = 'Please enter a valid phone number.';
      }

      if (errEl) {
        errEl.textContent = msg;
        errEl.classList.toggle('visible', !!msg);
      }
      input.classList.toggle('error', !!msg);
      return !msg;
    }

    form.querySelectorAll('input, select, textarea').forEach(function (el) {
      el.addEventListener('blur', function () { validateField(this); });
      el.addEventListener('input', function () {
        if (this.classList.contains('error')) validateField(this);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('input[required], select[required], textarea[required]').forEach(function (el) {
        if (!validateField(el)) valid = false;
      });
      if (!valid) return;

      const btn = form.querySelector('.form-submit');
      btn.textContent = 'Sending…';
      btn.disabled = true;

      // Simulate async submit (replace with real endpoint)
      setTimeout(function () {
        if (formWrap) formWrap.style.display = 'none';
        if (success) success.classList.add('show');
      }, 900);
    });
  }

  /* -- PHONE INPUT FORMAT -- */
  const phoneInput = document.getElementById('formPhone');
  if (phoneInput) {
    phoneInput.addEventListener('input', function () {
      let v = this.value.replace(/\D/g, '').substring(0, 10);
      if (v.length >= 7) {
        v = '(' + v.substring(0,3) + ') ' + v.substring(3,6) + '-' + v.substring(6);
      } else if (v.length >= 4) {
        v = '(' + v.substring(0,3) + ') ' + v.substring(3);
      }
      this.value = v;
    });
  }

})();
