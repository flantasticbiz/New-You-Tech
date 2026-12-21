/* You-Tech Africa — services page script (depends on js/main.js) */
(function () {
  'use strict';

  /* ── 1. Page loader ───────────────────────────────────── */
  var loader = document.getElementById('page-loader');
  if (loader) {
    var dismissLoader = function () {
      setTimeout(function () {
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
      }, 1000);
    };
    if (document.readyState === 'complete') dismissLoader();
    else window.addEventListener('load', dismissLoader);
  }

  /* ── 2. Mobile navigation ─────────────────────────────── */
  var hamburgerBtn = document.getElementById('hamburger-btn');
  var mobileMenu = document.getElementById('mobile-menu');
  var mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
  var mobileMenuClose = document.getElementById('mobile-menu-close');

  function closeMobileMenu() {
    if (!hamburgerBtn) return;
    hamburgerBtn.classList.remove('active');
    mobileMenu.classList.remove('open');
    mobileMenuOverlay.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  }
  function toggleMobileMenu() {
    var open = hamburgerBtn.classList.toggle('active');
    mobileMenu.classList.toggle('open', open);
    mobileMenuOverlay.classList.toggle('open', open);
    hamburgerBtn.setAttribute('aria-expanded', String(open));
  }
  if (hamburgerBtn && mobileMenu && mobileMenuOverlay) {
    hamburgerBtn.addEventListener('click', toggleMobileMenu);
    if (mobileMenuClose) mobileMenuClose.addEventListener('click', closeMobileMenu);
    mobileMenuOverlay.addEventListener('click', closeMobileMenu);
    document.querySelectorAll('.mobile-menu-links a').forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  /* ── 3. Application modal ─────────────────────────────── */
  var modal = document.getElementById('application-modal');
  var closeBtn = document.getElementById('close-modal');
  var applyForm = document.getElementById('applyForm');
  var submitBtn = document.getElementById('submitApplication');
  var btnText = submitBtn ? submitBtn.querySelector('.btn-text') : null;
  var spinner = submitBtn ? submitBtn.querySelector('.btn-spinner') : null;
  var formState = document.getElementById('modal-form-state');
  var successState = document.getElementById('modal-success-state');
  var successNameSpan = document.getElementById('success-user-name');
  var successDismissBtn = document.getElementById('success-dismiss-btn');

  function resetFormPanel() {
    if (formState) formState.style.display = 'block';
    if (successState) successState.style.display = 'none';
    if (applyForm) applyForm.reset();
  }
  function openModal() {
    if (!modal) return;
    modal.classList.add('open');
    closeMobileMenu();
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    setTimeout(resetFormPanel, 350);
  }

  if (modal) {
    document.querySelectorAll('.trigger-apply').forEach(function (btn) {
      btn.addEventListener('click', function (event) {
        event.preventDefault();
        openModal();
      });
    });
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (successDismissBtn) successDismissBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (event) { if (event.target === modal) closeModal(); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
  }

  function setSubmitting(isSubmitting) {
    if (!submitBtn) return;
    submitBtn.classList.toggle('loading', isSubmitting);
    if (spinner) spinner.style.display = isSubmitting ? 'block' : 'none';
    if (btnText) btnText.textContent = isSubmitting ? 'Submitting...' : 'Submit Application';
    submitBtn.disabled = isSubmitting;
  }

  if (applyForm) {
    applyForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!applyForm.checkValidity()) {
        applyForm.reportValidity();
        return;
      }
      setSubmitting(true);

      var payload = {
        name: document.getElementById('fullName').value.trim(),
        email: document.getElementById('emailAddress').value.trim(),
        phone: document.getElementById('phoneNumber').value.trim(),
        experience_level: document.getElementById('experienceLevel').value,
        program_track: document.getElementById('trackSelect').value,
        message: document.getElementById('projectDescription').value.trim()
      };

      YT.postForm(payload).then(function () {
        if (successNameSpan) successNameSpan.textContent = payload.name;
        if (formState) formState.style.display = 'none';
        if (successState) successState.style.display = 'block';
        setSubmitting(false);
      }).catch(function (error) {
        YT.notify(error.message || 'There was an error submitting your application. Please try again or contact youtechafricacontact@gmail.com.', 'error', 6000);
        setSubmitting(false);
      });
    });
  }

  /* ── 4. Scroll reveal + counters ──────────────────────── */
  var countersStarted = false;
  function triggerCounters() {
    if (countersStarted) return;
    countersStarted = true;
    document.querySelectorAll('.stat-num[data-target]').forEach(function (counter) {
      var target = parseInt(counter.getAttribute('data-target'), 10);
      YT.animateCount(counter, target, target === 80 ? '%+' : '+', 2000);
    });
  }

  YT.revealOnScroll({
    selector: '.reveal, .stagger-grid',
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px',
    onReveal: function (el) {
      el.classList.add('active');
      if (el.classList.contains('metrics')) triggerCounters();
    }
  });

  /* ── 5. Navbar glass effect ───────────────────────────── */
  var headerEl = document.getElementById('main-header');
  window.addEventListener('scroll', function () {
    if (headerEl) headerEl.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  /* ── 6. Hero parallax ─────────────────────────────────── */
  var heroSection = document.getElementById('hero-section');
  var parallaxLayer = document.getElementById('hero-parallax');
  if (heroSection && parallaxLayer) {
    window.addEventListener('scroll', function () {
      if (window.scrollY <= heroSection.offsetHeight) {
        parallaxLayer.style.transform = 'translateY(' + window.scrollY * 0.4 + 'px)';
      }
    }, { passive: true });
  }

  /* ── 7. FAQ accordion ─────────────────────────────────── */
  YT.initFaq({ items: '.faq-item', trigger: '.faq-question', openClass: 'open' });

  /* ── 8. Button ripple ─────────────────────────────────── */
  YT.initRipple('.btn-orange, .btn-outline, .modal-submit, .success-btn');

  /* ── 9. Dark services cursor glow ─────────────────────── */
  var darkSection = document.querySelector('.services-dark');
  var glow = document.getElementById('cursor-glow');
  if (darkSection && glow) {
    darkSection.addEventListener('mousemove', function (event) {
      if (window.innerWidth < 1025) return;
      var rect = darkSection.getBoundingClientRect();
      glow.style.left = (event.clientX - rect.left) + 'px';
      glow.style.top = (event.clientY - rect.top) + 'px';
    });
  }
})();
