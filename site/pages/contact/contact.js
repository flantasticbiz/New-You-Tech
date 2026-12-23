/* You-Tech Africa — contact page script (depends on js/main.js) */
(function () {
  'use strict';

  /* ── Page loader ──────────────────────────────────────── */
  window.addEventListener('load', function () {
    var pageLoader = document.getElementById('pageLoader');
    if (!pageLoader) return;
    setTimeout(function () {
      pageLoader.classList.add('loader-overlay--hidden');
      document.body.classList.remove('loading');
    }, 800);
  });

  /* ── Mobile menu ──────────────────────────────────────── */
  var menuToggle = document.querySelector('.header__menu-toggle');
  var mobileNav = document.querySelector('.header__mobile-nav');

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', function () {
      var isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      mobileNav.classList.toggle('header__mobile-nav--open');
      document.body.style.overflow = isExpanded ? '' : 'hidden';
    });
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('header__mobile-nav--open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ── FAQ accordion ────────────────────────────────────── */
  YT.initFaq({
    items: '.accordion__item',
    trigger: '.accordion__trigger',
    panel: '.accordion__content',
    openClass: 'is-open',
    panelClass: 'accordion__content--open',
    aria: true
  });

  /* ── Contact form + success modal ─────────────────────── */
  var form = document.querySelector('form');
  var successModal = document.getElementById('successModal');
  var modalName = document.getElementById('modalName');
  var modalCloseBtn = document.getElementById('modalCloseBtn');

  function closeSuccessModal() {
    if (!successModal) return;
    successModal.classList.remove('modal-overlay--open');
    document.body.style.overflow = '';
  }

  if (successModal) {
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeSuccessModal);
    successModal.addEventListener('click', function (event) {
      if (event.target === successModal) closeSuccessModal();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeSuccessModal();
    });
  }

  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var btn = form.querySelector('button[type="submit"]');
      var originalHTML = btn ? btn.innerHTML : '';
      var fullNameInput = document.getElementById('fullName');
      var firstName = (fullNameInput ? fullNameInput.value.trim() : '').split(' ')[0] || 'there';

      var data = {};
      new FormData(form).forEach(function (value, key) {
        data[key] = typeof value === 'string' ? value.trim() : value;
      });

      if (btn) {
        btn.innerHTML = 'Sending...';
        btn.disabled = true;
      }

      YT.postForm(data).then(function () {
        if (modalName) modalName.textContent = firstName;
        form.reset();
        if (successModal) {
          successModal.classList.add('modal-overlay--open');
          document.body.style.overflow = 'hidden';
          if (modalCloseBtn) modalCloseBtn.focus();
        } else {
          YT.notify('Message sent. We will get back to you soon.', 'success');
        }
      }).catch(function (error) {
        YT.notify(error.message || 'Message could not be sent. Please check your connection and try again.', 'error', 6000);
      }).then(function () {
        if (btn) {
          btn.innerHTML = originalHTML;
          btn.disabled = false;
        }
      });
    });
  }
})();
