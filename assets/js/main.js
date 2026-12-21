/* ==========================================================================
   Andy Josué — Portfolio scripts (vanilla JS, no dependencies)

   1. Theme (light / dark, saved in localStorage, system preference fallback)
   2. Header state + mobile navigation
   3. Active section highlighting in the navigation
   4. Reveal-on-scroll animations
   5. Project filters
   6. Project gallery + lightbox (<dialog>)
   7. Contact form (Formspree with mailto: fallback)
   8. Small helpers (current year)
   ========================================================================== */

(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  /* 1. THEME ------------------------------------------------------------ */
  var THEME_KEY = 'theme-andy';
  var themeBtn = document.querySelector('[data-theme-toggle]');

  function setTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0c0d0f' : '#fafaf7');
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(theme === 'dark'));
      themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
    if (persist) {
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (e) {
        /* storage blocked: theme still applies for this visit */
      }
    }
  }

  setTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* 2. HEADER + MOBILE NAV --------------------------------------------- */
  var header = document.querySelector('.site-header');
  var nav = document.getElementById('main-nav');
  var navToggle = document.querySelector('[data-nav-toggle]');

  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
  }

  if (nav && navToggle) {
    navToggle.addEventListener('click', function () {
      var open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  /* 3. ACTIVE SECTION IN NAV ------------------------------------------- */
  var navLinks = document.querySelectorAll('#main-nav a[href^="#"]');
  if ('IntersectionObserver' in window && navLinks.length) {
    var linkFor = {};
    navLinks.forEach(function (a) {
      linkFor[a.getAttribute('href').slice(1)] = a;
    });
    var sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var link = linkFor[entry.target.id];
          if (!link || !entry.isIntersecting) return;
          navLinks.forEach(function (a) {
            a.removeAttribute('aria-current');
          });
          link.setAttribute('aria-current', 'true');
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    Object.keys(linkFor).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });
  }

  /* 4. REVEAL ON SCROLL ------------------------------------------------ */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    reveals.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* 5. PROJECT FILTERS ------------------------------------------------- */
  var filterBtns = document.querySelectorAll('[data-filter]');
  var cards = document.querySelectorAll('[data-categories]');
  var emptyState = document.querySelector('[data-filter-empty]');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      var shown = 0;
      filterBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      cards.forEach(function (card) {
        var cats = card.getAttribute('data-categories').split(' ');
        var match = filter === 'all' || cats.indexOf(filter) !== -1;
        card.hidden = !match;
        if (match) {
          shown++;
          card.classList.add('is-visible');
        }
      });
      if (emptyState) emptyState.hidden = shown !== 0;
    });
  });

  /* 6. GALLERY + LIGHTBOX ---------------------------------------------- */
  var gallery = document.querySelector('[data-gallery]');
  var lightbox = document.getElementById('lightbox');

  if (gallery) {
    var mainImg = gallery.querySelector('.gallery-main img');
    var mainBtn = gallery.querySelector('.gallery-main');
    var thumbs = gallery.querySelectorAll('.thumb-btn');

    thumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        mainImg.src = thumb.getAttribute('data-full');
        mainImg.alt = thumb.getAttribute('data-alt') || '';
        thumbs.forEach(function (t) {
          t.classList.remove('is-active');
          t.setAttribute('aria-pressed', 'false');
        });
        thumb.classList.add('is-active');
        thumb.setAttribute('aria-pressed', 'true');
      });
    });

    if (lightbox && mainBtn && typeof lightbox.showModal === 'function') {
      var lbImg = lightbox.querySelector('img');
      var lbCaption = lightbox.querySelector('[data-lightbox-caption]');
      mainBtn.addEventListener('click', function () {
        lbImg.src = mainImg.src;
        lbImg.alt = mainImg.alt;
        if (lbCaption) lbCaption.textContent = mainImg.alt;
        lightbox.showModal();
      });
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox || e.target.closest('[data-lightbox-close]')) lightbox.close();
      });
    }
  }

  /* 7. CONTACT FORM ---------------------------------------------------- */
  var form = document.getElementById('contact-form');

  if (form) {
    var statusEl = document.getElementById('form-status');
    var submitBtn = form.querySelector('[type="submit"]');
    var fallbackEmail = form.getAttribute('data-fallback-email');
    var fields = {
      name: { el: form.elements.name, test: function (v) { return v.length >= 2; }, msg: 'Please enter your name.' },
      email: {
        el: form.elements.email,
        test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); },
        msg: 'Please enter a valid email address.'
      },
      message: {
        el: form.elements.message,
        test: function (v) { return v.length >= 20; },
        msg: 'Please tell me a little more (20 characters minimum).'
      }
    };

    function setStatus(text, type) {
      statusEl.textContent = text;
      statusEl.className = 'form-status' + (type ? ' is-' + type : '');
    }

    function validate() {
      var firstInvalid = null;
      Object.keys(fields).forEach(function (key) {
        var f = fields[key];
        var ok = f.test(f.el.value.trim());
        var err = document.getElementById('err-' + key);
        f.el.setAttribute('aria-invalid', String(!ok));
        if (err) err.textContent = ok ? '' : f.msg;
        if (!ok && !firstInvalid) firstInvalid = f.el;
      });
      if (firstInvalid) firstInvalid.focus();
      return !firstInvalid;
    }

    function mailtoFallback() {
      var subject = form.elements.subject.value || 'New project inquiry';
      var body =
        'Name: ' + form.elements.name.value.trim() +
        '\nEmail: ' + form.elements.email.value.trim() +
        (form.elements.budget && form.elements.budget.value ? '\nBudget: ' + form.elements.budget.value : '') +
        '\n\n' + form.elements.message.value.trim();
      window.location.href =
        'mailto:' + fallbackEmail +
        '?subject=' + encodeURIComponent('[Portfolio] ' + subject) +
        '&body=' + encodeURIComponent(body);
      setStatus('Opening your email app…', 'success');
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      setStatus('', '');
      if (!validate()) return;

      // Honeypot: bots fill hidden fields, humans don't.
      if (form.elements._gotcha && form.elements._gotcha.value) return;

      var action = form.getAttribute('action') || '';
      // No Formspree ID configured yet: open the visitor's email app instead.
      if (action.indexOf('formspree.io/f/') === -1 || action.indexOf('YOUR_FORM_ID') !== -1) {
        mailtoFallback();
        return;
      }

      submitBtn.disabled = true;
      setStatus('Sending…', '');

      fetch(action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          form.reset();
          setStatus('Thank you! Your message has been sent. I will get back to you soon.', 'success');
        })
        .catch(function () {
          setStatus('The message could not be sent. Please email me directly at ' + fallbackEmail + '.', 'error');
        })
        .then(function () {
          submitBtn.disabled = false;
        });
    });
  }

  /* 8. HELPERS --------------------------------------------------------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
