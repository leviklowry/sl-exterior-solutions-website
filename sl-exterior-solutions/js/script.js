/**
 * SL Exterior Solutions — Main JavaScript
 * Production-ready JS for DFW exterior cleaning company website
 * Phone: 682-377-3610
 */

// ============================================================
// GOOGLE TAG MANAGER PLACEHOLDER
// PASTE YOUR GOOGLE TAG MANAGER CODE HERE
// Replace GTM-XXXXXXX with your container ID
// ------------------------------------------------------------
// (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
// new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
// j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
// 'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
// })(window,document,'script','dataLayer','GTM-XXXXXXX');
// ============================================================

// ============================================================
// GOOGLE ANALYTICS (GA4) PLACEHOLDER
// PASTE YOUR GOOGLE ANALYTICS (GA4) CODE HERE
// ------------------------------------------------------------
// window.dataLayer = window.dataLayer || [];
// function gtag(){dataLayer.push(arguments);}
// gtag('js', new Date());
// gtag('config', 'G-XXXXXXXXXX');
// ============================================================

// ============================================================
// DOM READY WRAPPER
// ============================================================
document.addEventListener('DOMContentLoaded', function () {

  // ============================================================
  // 1. STICKY NAV — Add .scrolled class after 80px
  // ============================================================
  const siteHeader = document.querySelector('.site-header');

  function handleNavScroll() {
    if (!siteHeader) return;
    if (window.scrollY > 80) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // Run on load in case page is refreshed mid-scroll

  // ============================================================
  // 2. MOBILE MENU — Hamburger toggle
  // ============================================================
  const hamburger   = document.querySelector('.hamburger');
  const mobileMenu  = document.querySelector('.mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-menu-link');

  function openMobileMenu() {
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileMenu() {
    if (!hamburger || !mobileMenu) return;
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      if (hamburger.classList.contains('open')) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    // Close when a link is clicked
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });

    // Close on backdrop click (click outside menu content)
    mobileMenu.addEventListener('click', function (e) {
      if (e.target === mobileMenu) {
        closeMobileMenu();
      }
    });
  }

  // Close on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMobileMenu();
      closeLightbox();
      closeChatbot();
    }
  });

  // ============================================================
  // 3. SMOOTH SCROLL — All anchor links
  // ============================================================
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const headerHeight = siteHeader ? siteHeader.offsetHeight : 80;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
        closeMobileMenu();
      }
    });
  });

  // ============================================================
  // 4. FAQ ACCORDION
  // ============================================================
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function (item) {
    const question = item.querySelector('.faq-question');
    const answer   = item.querySelector('.faq-answer');

    if (!question || !answer) return;

    question.addEventListener('click', function () {
      const isOpen = item.classList.contains('open');

      // Close all other items (single-open accordion)
      faqItems.forEach(function (other) {
        if (other !== item) {
          other.classList.remove('open');
          const otherQ = other.querySelector('.faq-question');
          if (otherQ) otherQ.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current
      item.classList.toggle('open', !isOpen);
      question.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  // FAQ category tabs
  const faqTabs = document.querySelectorAll('.faq-tab');
  if (faqTabs.length) {
    faqTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const category = tab.dataset.category;

        faqTabs.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');

        faqItems.forEach(function (item) {
          if (category === 'all' || item.dataset.category === category) {
            item.style.display = '';
          } else {
            item.style.display = 'none';
            item.classList.remove('open');
          }
        });
      });
    });
  }

  // ============================================================
  // 5. GALLERY FILTER
  // ============================================================
  const filterBtns  = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filter = btn.dataset.filter;

      // Update active button
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');

      // Filter items with smooth transition
      galleryItems.forEach(function (item) {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.opacity = '0';
          item.classList.remove('hidden-filter');
          // Fade in
          requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              item.style.transition = 'opacity 0.3s ease';
              item.style.opacity = '1';
            });
          });
        } else {
          item.style.opacity = '0';
          item.style.transition = 'opacity 0.3s ease';
          setTimeout(function () {
            item.classList.add('hidden-filter');
          }, 300);
        }
      });
    });
  });

  // ============================================================
  // 6. BEFORE / AFTER SLIDER
  // ============================================================
  function initBeforeAfterSlider(container) {
    const handle  = container.querySelector('.ba-handle');
    const afterEl = container.querySelector('.ba-after');
    if (!handle || !afterEl) return;

    let isDragging = false;

    function setPosition(clientX) {
      const rect = container.getBoundingClientRect();
      let pct = (clientX - rect.left) / rect.width;
      pct = Math.min(1, Math.max(0, pct));
      const pctStr = (pct * 100).toFixed(2);
      handle.style.left = pctStr + '%';
      afterEl.style.clipPath = `inset(0 ${(100 - pct * 100).toFixed(2)}% 0 0)`;
    }

    // Mouse events
    container.addEventListener('mousedown', function (e) {
      isDragging = true;
      setPosition(e.clientX);
      e.preventDefault();
    });

    document.addEventListener('mousemove', function (e) {
      if (!isDragging) return;
      setPosition(e.clientX);
    });

    document.addEventListener('mouseup', function () {
      isDragging = false;
    });

    // Touch events
    container.addEventListener('touchstart', function (e) {
      isDragging = true;
      setPosition(e.touches[0].clientX);
    }, { passive: true });

    document.addEventListener('touchmove', function (e) {
      if (!isDragging) return;
      setPosition(e.touches[0].clientX);
    }, { passive: true });

    document.addEventListener('touchend', function () {
      isDragging = false;
    });
  }

  // Initialize all sliders on the page
  document.querySelectorAll('.ba-container').forEach(initBeforeAfterSlider);

  // ============================================================
  // 7. LIGHTBOX
  // ============================================================
  const lightbox     = document.querySelector('.lightbox');
  const lightboxImg  = document.querySelector('.lightbox-img');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxPrev  = document.querySelector('.lightbox-prev');
  const lightboxNext  = document.querySelector('.lightbox-next');
  const lightboxCaption = document.querySelector('.lightbox-caption');
  let lightboxImages  = [];
  let lightboxIndex   = 0;

  function openLightbox(images, index) {
    lightboxImages = images;
    lightboxIndex  = index;
    showLightboxImage(lightboxIndex);
    if (lightbox) {
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeLightbox() {
    if (lightbox) {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  function showLightboxImage(i) {
    if (!lightboxImages.length || !lightboxImg) return;
    const imgData = lightboxImages[i];
    lightboxImg.src = imgData.src;
    lightboxImg.alt = imgData.alt || '';
    if (lightboxCaption) {
      lightboxCaption.textContent = imgData.caption || imgData.alt || '';
    }
  }

  function lightboxNav(dir) {
    lightboxIndex = (lightboxIndex + dir + lightboxImages.length) % lightboxImages.length;
    showLightboxImage(lightboxIndex);
  }

  // Bind gallery images
  const galleryTriggers = document.querySelectorAll('.gallery-item');
  if (galleryTriggers.length) {
    const imageSet = Array.from(galleryTriggers).map(function (item) {
      const img = item.querySelector('img');
      return {
        src:     img ? img.src : '',
        alt:     img ? img.alt : '',
        caption: item.dataset.caption || ''
      };
    });

    galleryTriggers.forEach(function (item, i) {
      item.addEventListener('click', function () {
        openLightbox(imageSet, i);
      });
    });
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev)  lightboxPrev.addEventListener('click', function () { lightboxNav(-1); });
  if (lightboxNext)  lightboxNext.addEventListener('click', function () { lightboxNav(1); });

  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // Keyboard navigation for lightbox
  document.addEventListener('keydown', function (e) {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'ArrowLeft')  lightboxNav(-1);
    if (e.key === 'ArrowRight') lightboxNav(1);
  });

  // ============================================================
  // 8. COUNTER ANIMATION
  // ============================================================
  function animateCounter(el) {
    const target   = parseInt(el.dataset.target || el.textContent.replace(/\D/g, ''), 10);
    const suffix   = el.dataset.suffix || '';
    const prefix   = el.dataset.prefix || '';
    const duration = 2000;
    const start    = performance.now();

    function easeOut(t) {
      return 1 - Math.pow(1 - t, 3);
    }

    function tick(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const value    = Math.round(easeOut(progress) * target);
      el.textContent = prefix + value.toLocaleString() + suffix;
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }

    requestAnimationFrame(tick);
  }

  const counterEls = document.querySelectorAll('[data-counter]');
  if (counterEls.length) {
    const counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
          entry.target.dataset.animated = 'true';
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counterEls.forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  // ============================================================
  // 9. SCROLL ANIMATIONS — IntersectionObserver
  // ============================================================
  const animateEls = document.querySelectorAll('[data-animate]');

  if (animateEls.length) {
    const animObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Respect delay if specified
          const delay = entry.target.dataset.delay || 0;
          setTimeout(function () {
            entry.target.classList.add('animate-in');
          }, parseInt(delay, 10));
          animObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    animateEls.forEach(function (el) {
      animObserver.observe(el);
    });
  }

  // ============================================================
  // 10. FORM VALIDATION
  // ============================================================
  const contactForms = document.querySelectorAll('form[data-validate]');

  function validateEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  function validatePhone(val) {
    const digits = val.replace(/\D/g, '');
    return digits.length === 10 || digits.length === 11;
  }

  function showFieldError(field, message) {
    field.classList.add('error');
    field.classList.remove('valid');
    const errEl = field.closest('.form-group')?.querySelector('.field-error');
    if (errEl) {
      errEl.textContent = message;
      errEl.classList.add('visible');
    }
  }

  function clearFieldError(field) {
    field.classList.remove('error');
    field.classList.add('valid');
    const errEl = field.closest('.form-group')?.querySelector('.field-error');
    if (errEl) {
      errEl.textContent = '';
      errEl.classList.remove('visible');
    }
  }

  function validateField(field) {
    const type     = field.type || field.tagName.toLowerCase();
    const val      = field.value.trim();
    const required = field.hasAttribute('required');

    if (required && !val) {
      showFieldError(field, 'This field is required.');
      return false;
    }

    if (val && type === 'email' && !validateEmail(val)) {
      showFieldError(field, 'Please enter a valid email address.');
      return false;
    }

    if (val && (type === 'tel' || field.dataset.type === 'phone') && !validatePhone(val)) {
      showFieldError(field, 'Please enter a valid 10-digit phone number.');
      return false;
    }

    if (val || !required) {
      clearFieldError(field);
    }

    return true;
  }

  contactForms.forEach(function (form) {
    const fields     = form.querySelectorAll('input, select, textarea');
    const submitBtn  = form.querySelector('[type="submit"]');
    const successMsg = form.querySelector('.form-success');
    const errorMsg   = form.querySelector('.form-error-msg');

    // Real-time validation on blur
    fields.forEach(function (field) {
      field.addEventListener('blur', function () {
        validateField(field);
      });
      field.addEventListener('input', function () {
        if (field.classList.contains('error')) {
          validateField(field);
        }
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Validate all fields
      let valid = true;
      fields.forEach(function (field) {
        if (!validateField(field)) valid = false;
      });

      if (!valid) {
        const firstError = form.querySelector('.error');
        if (firstError) firstError.focus();
        return;
      }

      // Prevent double submit
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';
      }

      // Simulate form submission (replace with actual fetch/API call)
      setTimeout(function () {
        form.style.display = 'none';
        if (successMsg) {
          successMsg.classList.add('visible');
          successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 1000);

      /*
       * TO INTEGRATE WITH A REAL FORM BACKEND:
       * Replace the setTimeout above with a fetch() call, e.g.:
       *
       * const data = new FormData(form);
       * fetch('/api/contact', { method: 'POST', body: data })
       *   .then(res => res.json())
       *   .then(json => {
       *     form.style.display = 'none';
       *     if (successMsg) successMsg.classList.add('visible');
       *   })
       *   .catch(() => {
       *     if (errorMsg) errorMsg.classList.add('visible');
       *     if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Submit'; }
       *   });
       */
    });
  });

  // ============================================================
  // 11. PHONE NUMBER AUTO-FORMATTING
  // ============================================================
  document.querySelectorAll('input[type="tel"]').forEach(function (input) {
    input.addEventListener('input', function () {
      let digits = input.value.replace(/\D/g, '').substring(0, 10);
      let formatted = digits;
      if (digits.length >= 7) {
        formatted = '(' + digits.substring(0, 3) + ') ' + digits.substring(3, 6) + '-' + digits.substring(6, 10);
      } else if (digits.length >= 4) {
        formatted = '(' + digits.substring(0, 3) + ') ' + digits.substring(3);
      } else if (digits.length > 0) {
        formatted = digits;
      }
      input.value = formatted;
    });
  });

  // ============================================================
  // 12. SCROLL TO TOP BUTTON
  // ============================================================
  const scrollTopBtn = document.querySelector('.scroll-top');

  if (scrollTopBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
    }, { passive: true });

    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================================
  // 13. ACTIVE NAV LINK HIGHLIGHTING
  // ============================================================
  function setActiveNavLink() {
    const currentPath = window.location.pathname;
    const navLinks    = document.querySelectorAll('.nav-link, .mobile-menu-link');

    navLinks.forEach(function (link) {
      const href = link.getAttribute('href');
      if (!href) return;

      // Remove trailing slash for comparison
      const linkPath    = href.replace(/\/$/, '');
      const comparePath = currentPath.replace(/\/$/, '');

      if (
        comparePath === linkPath ||
        (comparePath === '' && linkPath === '/') ||
        (comparePath.endsWith(linkPath) && linkPath !== '')
      ) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  setActiveNavLink();

  // ============================================================
  // 14. ANNOUNCEMENT BAR — Dismissible
  // ============================================================
  const announcementBar   = document.querySelector('.announcement-bar');
  const announcementClose = document.querySelector('.announcement-close');

  if (announcementClose && announcementBar) {
    announcementClose.addEventListener('click', function () {
      announcementBar.style.maxHeight = announcementBar.offsetHeight + 'px';
      requestAnimationFrame(function () {
        announcementBar.style.transition = 'max-height 0.3s ease, opacity 0.3s ease';
        announcementBar.style.maxHeight  = '0';
        announcementBar.style.opacity    = '0';
        announcementBar.style.overflow   = 'hidden';
      });
      setTimeout(function () {
        announcementBar.style.display = 'none';
      }, 320);

      // Remember dismissal in session
      sessionStorage.setItem('announcement-dismissed', 'true');
    });

    // Respect session-level dismissal
    if (sessionStorage.getItem('announcement-dismissed') === 'true') {
      announcementBar.style.display = 'none';
    }
  }

  // ============================================================
  // 16. LAZY LOADING — IntersectionObserver polyfill
  // ============================================================
  if ('loading' in HTMLImageElement.prototype) {
    // Native lazy loading supported — set attribute on all images
    document.querySelectorAll('img[data-src]').forEach(function (img) {
      img.src     = img.dataset.src;
      img.loading = 'lazy';
    });
  } else {
    // Fallback: IntersectionObserver polyfill
    const lazyObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          lazyObserver.unobserve(img);
        }
      });
    }, { rootMargin: '200px' });

    document.querySelectorAll('img[data-src]').forEach(function (img) {
      lazyObserver.observe(img);
    });
  }

  // ============================================================
  // 17. FLOATING CALL / TEXT BUTTONS (mobile)
  // ============================================================
  const floatingCall = document.querySelector('.floating-call');
  const floatingText = document.querySelector('.floating-text-btn');

  if (floatingCall) {
    floatingCall.addEventListener('click', function () {
      window.location.href = 'tel:6823773610';
    });
  }

  if (floatingText) {
    floatingText.addEventListener('click', function () {
      window.location.href = 'sms:6823773610';
    });
  }

  // ============================================================
  // 18. FILE UPLOAD DRAG AND DROP
  // ============================================================
  const fileUploadZones = document.querySelectorAll('.file-upload');

  fileUploadZones.forEach(function (zone) {
    const input = zone.querySelector('input[type="file"]');

    zone.addEventListener('dragover', function (e) {
      e.preventDefault();
      zone.classList.add('drag-over');
    });

    zone.addEventListener('dragleave', function () {
      zone.classList.remove('drag-over');
    });

    zone.addEventListener('drop', function (e) {
      e.preventDefault();
      zone.classList.remove('drag-over');
      if (input && e.dataTransfer.files.length) {
        input.files = e.dataTransfer.files;
        const textEl = zone.querySelector('.file-upload-text');
        if (textEl) {
          textEl.innerHTML = '<strong>' + e.dataTransfer.files[0].name + '</strong> selected.';
        }
      }
    });

    zone.addEventListener('click', function () {
      if (input) input.click();
    });

    if (input) {
      input.addEventListener('change', function () {
        const textEl = zone.querySelector('.file-upload-text');
        if (textEl && input.files.length) {
          textEl.innerHTML = '<strong>' + input.files[0].name + '</strong> selected.';
        }
      });
    }
  });

  // ============================================================
  // 19. SCROLL INDICATOR (hero arrow)
  // ============================================================
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function () {
      const nextSection = document.querySelector('.hero + section, .hero ~ section');
      if (nextSection) {
        const headerH = siteHeader ? siteHeader.offsetHeight : 80;
        const top = nextSection.getBoundingClientRect().top + window.scrollY - headerH;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  }

  // ============================================================
  // 20. GALLERY — Populate from faqs.js data (optional hook)
  // ============================================================
  // If you import faqData and want to dynamically render FAQs:
  // import { faqData } from '../data/faqs.js';
  // See renderFAQs() function below.

  /**
   * renderFAQs — dynamically render FAQ items from faqs.js data
   * @param {Array} data - array of FAQ objects
   * @param {string} containerId - ID of the .faq-list container
   * @param {string} [filterCategory] - optional category filter
   */
  window.renderFAQs = function (data, containerId, filterCategory) {
    const container = document.getElementById(containerId);
    if (!container || !data) return;

    const filtered = filterCategory
      ? data.filter(function (faq) { return faq.category === filterCategory; })
      : data;

    container.innerHTML = filtered.map(function (faq) {
      return `
        <div class="faq-item" data-category="${faq.category}" data-id="${faq.id}">
          <button class="faq-question" aria-expanded="false">
            <span class="faq-question-text">${faq.question}</span>
            <span class="faq-chevron" aria-hidden="true">&#8964;</span>
          </button>
          <div class="faq-answer" role="region">
            <div class="faq-answer-inner">
              <p>${faq.answer}</p>
            </div>
          </div>
        </div>
      `;
    }).join('');

    // Re-bind accordion listeners for dynamically rendered items
    container.querySelectorAll('.faq-item').forEach(function (item) {
      const q = item.querySelector('.faq-question');
      if (q) {
        q.addEventListener('click', function () {
          const isOpen = item.classList.contains('open');
          container.querySelectorAll('.faq-item').forEach(function (o) {
            o.classList.remove('open');
          });
          item.classList.toggle('open', !isOpen);
          q.setAttribute('aria-expanded', String(!isOpen));
        });
      }
    });
  };

  // ============================================================
  // END DOM READY
  // ============================================================

}); // end DOMContentLoaded
