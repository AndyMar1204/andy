/* ==========================================================================
   Portfolio — Andema Josué (Andy)
   1. Thème clair/sombre (localStorage sécurisé avec try/catch)
   2. Galerie projets (miniatures -> image principale + agrandissement <dialog>)
   3. Validation du formulaire de contact (mailto: prêt à l'emploi)
   ========================================================================== */

(function () {
  'use strict';

  // Année dynamique dans le pied de page
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 1. GESTION DU THÈME
  var themeBtn = document.getElementById('theme-toggle');
  var root = document.documentElement;

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeBtn) {
      var isDark = theme === 'dark';
      themeBtn.setAttribute('aria-pressed', String(isDark));
      var icon = themeBtn.querySelector('.theme-icon');
      var label = themeBtn.querySelector('.theme-label');
      if (icon) icon.textContent = isDark ? '☀' : '☾';
      if (label) label.textContent = isDark ? 'Clair' : 'Sombre';
    }
  }

  applyTheme(root.getAttribute('data-theme') || 'light');

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try {
        localStorage.setItem('theme-andy', next);
      } catch (e) {
        // Ignore si localStorage est bloqué
      }
    });
  }

  // 2. GALERIE DES PROJETS & LIGHTBOX (<dialog>)
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('[data-project]').forEach(function (project) {
    var mainImg = project.querySelector('.project-main-img');
    var mainBtn = project.querySelector('.main-img-btn');
    var thumbs = project.querySelectorAll('.thumb-btn');

    thumbs.forEach(function (thumb) {
      thumb.addEventListener('click', function () {
        var newSrc = thumb.getAttribute('data-full');
        var newAlt = thumb.getAttribute('data-alt') || '';
        if (mainImg && newSrc) {
          mainImg.src = newSrc;
          mainImg.alt = newAlt;
        }
        thumbs.forEach(function (t) {
          t.classList.remove('is-active');
        });
        thumb.classList.add('is-active');
      });
    });

    if (mainBtn && mainImg && lightbox && lightboxImg) {
      mainBtn.addEventListener('click', function () {
        lightboxImg.src = mainImg.src;
        lightboxImg.alt = mainImg.alt;
        if (lightboxCaption) lightboxCaption.textContent = mainImg.alt;
        if (typeof lightbox.showModal === 'function') {
          lightbox.showModal();
        }
      });
    }
  });

  if (lightbox && lightboxClose) {
    lightboxClose.addEventListener('click', function () {
      lightbox.close();
    });
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) {
        lightbox.close();
      }
    });
  }

  // 3. VALIDATION DU FORMULAIRE DE CONTACT (mailto:)
  var form = document.getElementById('contact-form');
  var statusEl = document.getElementById('form-status');
  var CONTACT_EMAIL = 'josueandy5@gmail.com';

  function setError(id, msg) {
    var el = document.getElementById(id);
    if (el) el.textContent = msg;
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var nom = document.getElementById('nom').value.trim();
      var email = document.getElementById('email').value.trim();
      var sujet = document.getElementById('sujet').value.trim();
      var message = document.getElementById('message').value.trim();

      var valid = true;
      setError('err-nom', '');
      setError('err-email', '');
      setError('err-sujet', '');
      setError('err-message', '');
      if (statusEl) statusEl.textContent = '';

      if (nom.length < 2) {
        setError('err-nom', 'Veuillez indiquer votre nom.');
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError('err-email', 'Veuillez saisir une adresse email valide.');
        valid = false;
      }
      if (sujet.length < 3) {
        setError('err-sujet', 'Veuillez préciser un sujet.');
        valid = false;
      }
      if (message.length < 10) {
        setError('err-message', 'Votre message doit contenir au moins 10 caractères.');
        valid = false;
      }

      if (!valid) return;

      var body = 'Nom : ' + nom + '\nEmail : ' + email + '\n\n' + message;
      var mailtoUrl =
        'mailto:' +
        encodeURIComponent(CONTACT_EMAIL) +
        '?subject=' +
        encodeURIComponent('[Portfolio] ' + sujet) +
        '&body=' +
        encodeURIComponent(body);

      if (statusEl) {
        statusEl.textContent = 'Ouverture de votre client email…';
      }
      window.location.href = mailtoUrl;
    });
  }
})();
