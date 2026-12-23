/* You-Tech Africa — about page script (depends on js/main.js) */
(function () {
  'use strict';

  /* ── 1. Preloader ─────────────────────────────────────── */
  window.addEventListener('load', function () {
    var preloader = document.getElementById('page-loader');
    if (preloader) setTimeout(function () { preloader.classList.add('fade-out'); }, 1500);
  });

  /* ── 2. Mobile navigation ─────────────────────────────── */
  var hamburger = document.getElementById('hamburgerBtn');
  var mobileMenu = document.getElementById('mobileMenu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', function () {
      var isOpen = hamburger.classList.toggle('is-active');
      mobileMenu.classList.toggle('is-active', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });
    mobileMenu.querySelectorAll('a, button').forEach(function (item) {
      item.addEventListener('click', function () {
        hamburger.classList.remove('is-active');
        mobileMenu.classList.remove('is-active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ── 3. Application modal ─────────────────────────────── */
  var overlay = document.getElementById('appModalOverlay');
  var closeModalBtn = document.getElementById('closeModalBtn');
  var applicationForm = document.getElementById('applicationForm');
  var submitBtn = document.getElementById('submitAppBtn');

  function openModal() {
    if (!overlay) return;
    overlay.classList.add('is-visible');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    if (!overlay) return;
    overlay.classList.remove('is-visible');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.btn-primary').forEach(function (btn) {
    if (btn.textContent.indexOf('Apply Now') !== -1) {
      btn.addEventListener('click', openModal);
    }
  });
  if (overlay) {
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', function (event) { if (event.target === overlay) closeModal(); });
    window.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && overlay.classList.contains('is-visible')) closeModal();
    });
  }

  /* ── 4. Form validation + submission (Formspree) ──────── */
  if (applicationForm) {
    applicationForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var isValid = true;

      applicationForm.querySelectorAll('.form-group').forEach(function (group) {
        var input = group.querySelector('.form-control');
        if (!input) return;
        group.classList.remove('error');
        if (!input.value.trim() || (input.type === 'email' && !YT.isEmail(input.value))) {
          isValid = false;
          group.classList.add('error');
        }
      });

      if (!isValid) {
        YT.notify('Please fill out all fields correctly.', 'error');
        return;
      }

      var originalLabel = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
      }

      var formData = new FormData(applicationForm);
      var fullName = formData.get('fullName');

      YT.postForm({
        fullName: formData.get('fullName'),
        emailAddr: formData.get('emailAddr'),
        phoneNum: formData.get('phoneNum'),
        courseTrack: formData.get('courseTrack'),
        programDelivery: formData.get('programDelivery'),
        appDescription: formData.get('appDescription')
      }).then(function () {
        applicationForm.reset();
        closeModal();
        YT.showSuccessDialog(fullName);
      }).catch(function (error) {
        YT.notify(error.message || 'There was an error submitting your application. Please try again.', 'error', 6000);
      }).then(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      });
    });
  }

  /* ── 5. Navbar glass effect ───────────────────────────── */
  var navbar = document.getElementById('mainNavbar');
  window.addEventListener('scroll', function () {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  /* ── 6. FAQ accordion ─────────────────────────────────── */
  YT.initFaq({
    items: '.faq-item',
    trigger: '.faq-question',
    panel: '.faq-answer',
    openClass: 'open',
    height: true,
    aria: true
  });

  /* ── 7 + 8. Counters and staggered scroll reveals ─────── */
  YT.revealOnScroll({
    selector: '.reveal',
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px',
    onReveal: function (el) {
      el.classList.add('visible');
      var counterEl = el.querySelector('.metric-number');
      if (counterEl && !counterEl.dataset.animated) {
        counterEl.dataset.animated = 'true';
        YT.animateCount(
          counterEl,
          parseInt(counterEl.getAttribute('data-count-target'), 10),
          counterEl.getAttribute('data-suffix') || '',
          1500
        );
      }
    }
  });

  /* ── 9. Hero parallax ─────────────────────────────────── */
  var heroParallax = document.getElementById('heroParallax');
  if (heroParallax) {
    window.addEventListener('scroll', function () {
      heroParallax.style.transform = 'translateY(' + window.scrollY * 0.35 + 'px)';
    }, { passive: true });
  }

  /* ── 10. Services cursor glow ─────────────────────────── */
  var srvBlock = document.getElementById('services');
  var srvGlow = document.getElementById('srvGlow');
  if (srvBlock && srvGlow && window.matchMedia('(min-width: 1024px)').matches) {
    srvBlock.addEventListener('mousemove', function (event) {
      var bounds = srvBlock.getBoundingClientRect();
      srvGlow.style.left = (event.clientX - bounds.left) + 'px';
      srvGlow.style.top = (event.clientY - bounds.top) + 'px';
    });
    srvBlock.addEventListener('mouseenter', function () { srvGlow.style.opacity = '1'; });
    srvBlock.addEventListener('mouseleave', function () { srvGlow.style.opacity = '0'; });
  }

  /* ── 11. Button ripple ────────────────────────────────── */
  YT.initRipple('.btn-primary, .btn-outline');

  /* ── 12. Testimonial carousel (moves one card at a time) ── */
  var track = document.getElementById('testimonialTrack');
  var dotsContainer = document.getElementById('testimonialDots');
  var trackWrap = document.querySelector('.testimonials-track-wrap');
  if (!track || !dotsContainer || !trackWrap) return;

  var cards = track.querySelectorAll('.testimonial-card');
  var CARD_GAP = 24;
  var currentIndex = 0;
  var autoPlayInterval = null;
  var metrics = { cardWidth: 0, visibleCount: 1, maxIndex: cards.length - 1 };

  function updateMetrics() {
    var wrapWidth = trackWrap.clientWidth;
    var cardWidth = cards[0].getBoundingClientRect().width;
    var visibleCount = Math.max(1, Math.round((wrapWidth + CARD_GAP) / (cardWidth + CARD_GAP)));
    metrics = { cardWidth: cardWidth, visibleCount: visibleCount, maxIndex: Math.max(0, cards.length - visibleCount) };
  }

  function buildDots() {
    dotsContainer.innerHTML = '';
    for (var i = 0; i <= metrics.maxIndex; i++) {
      (function (index) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 't-dot' + (index === currentIndex ? ' active' : '');
        dot.setAttribute('aria-label', 'Go to testimonial ' + (index + 1));
        dot.addEventListener('click', function () { goTo(index); resetAutoPlay(); });
        dotsContainer.appendChild(dot);
      })(i);
    }
  }

  function goTo(index) {
    currentIndex = Math.max(0, Math.min(index, metrics.maxIndex));
    track.style.transform = 'translateX(-' + currentIndex * (metrics.cardWidth + CARD_GAP) + 'px)';
    dotsContainer.querySelectorAll('.t-dot').forEach(function (dot, i) {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  function nextSlide() {
    goTo(currentIndex >= metrics.maxIndex ? 0 : currentIndex + 1);
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayInterval = setInterval(nextSlide, 3500);
  }
  function stopAutoPlay() {
    clearInterval(autoPlayInterval);
    autoPlayInterval = null;
  }
  function resetAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
  }

  updateMetrics();
  buildDots();
  goTo(currentIndex);
  startAutoPlay();

  trackWrap.addEventListener('mouseenter', stopAutoPlay);
  trackWrap.addEventListener('mouseleave', startAutoPlay);

  var touchStartX = 0;
  var touchDeltaX = 0;
  trackWrap.addEventListener('touchstart', function (event) {
    stopAutoPlay();
    touchStartX = event.touches[0].clientX;
    touchDeltaX = 0;
  }, { passive: true });
  trackWrap.addEventListener('touchmove', function (event) {
    touchDeltaX = event.touches[0].clientX - touchStartX;
  }, { passive: true });
  trackWrap.addEventListener('touchend', function () {
    if (Math.abs(touchDeltaX) > 40) goTo(currentIndex + (touchDeltaX < 0 ? 1 : -1));
    touchDeltaX = 0;
    setTimeout(startAutoPlay, 1000);
  }, { passive: true });

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      updateMetrics();
      buildDots();
      goTo(currentIndex);
    }, 150);
  });
})();
