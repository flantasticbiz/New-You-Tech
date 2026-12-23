/* You-Tech Africa — home page script (depends on js/main.js) */
(function () {
  'use strict';

  /* ── Testimonial carousel ─────────────────────────────── */
  var testiTrack = document.getElementById('testiCarouselTrack');
  var currentTestiSlide = 0;
  var totalTestiSlides = testiTrack ? testiTrack.children.length : 0;

  function updateCarouselPosition() {
    if (!testiTrack || !totalTestiSlides) return;
    testiTrack.style.transform = 'translateX(' + (-currentTestiSlide * 100) + '%)';
    document.querySelectorAll('.testi-dot').forEach(function (dot, index) {
      dot.classList.toggle('active', index === currentTestiSlide);
      dot.setAttribute('role', 'button');
      dot.setAttribute('tabindex', '0');
      dot.setAttribute('aria-label', 'Go to testimonial ' + (index + 1));
      if (index === currentTestiSlide) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }
    });
  }

  window.goToSlide = function (index) {
    if (!totalTestiSlides) return;
    currentTestiSlide = index;
    updateCarouselPosition();
  };

  window.moveCarousel = function (step) {
    if (!totalTestiSlides) return;
    currentTestiSlide = (currentTestiSlide + step + totalTestiSlides) % totalTestiSlides;
    updateCarouselPosition();
  };

  document.querySelectorAll('.testi-dot').forEach(function (dot, index) {
    dot.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        window.goToSlide(index);
      }
    });
  });

  if (totalTestiSlides > 1) {
    updateCarouselPosition();
    setInterval(function () {
      currentTestiSlide = (currentTestiSlide + 1) % totalTestiSlides;
      updateCarouselPosition();
    }, 8000);
  }

  /* ── Page loader ──────────────────────────────────────── */
  window.addEventListener('load', function () {
    var loader = document.querySelector('.page-loader');
    if (!loader) return;
    setTimeout(function () {
      loader.style.opacity = '0';
      loader.style.pointerEvents = 'none';
    }, 600);
  });

  /* ── Mobile menu ──────────────────────────────────────── */
  window.toggleMobileMenu = function () {
    var navLinks = document.getElementById('navLinks');
    var hamburgerBtn = document.getElementById('hamburgerBtn');
    navLinks.classList.toggle('active');
    var open = navLinks.classList.contains('active');
    hamburgerBtn.innerHTML = open ? '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>' : '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
    hamburgerBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    hamburgerBtn.setAttribute('aria-expanded', String(open));
  };

  window.closeMobileMenu = function () {
    var navLinks = document.getElementById('navLinks');
    var hamburgerBtn = document.getElementById('hamburgerBtn');
    navLinks.classList.remove('active');
    hamburgerBtn.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
    hamburgerBtn.setAttribute('aria-label', 'Open menu');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  };

  /* ── Scroll reveal ────────────────────────────────────── */
  YT.revealOnScroll({
    selector: '.fade-in-up, .slide-in-left, .slide-in-right, .scale-in',
    rootMargin: '0px 0px -100px 0px',
    onReveal: function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
    }
  });

  /* ── Navbar glass effect on scroll ────────────────────── */
  var nav = document.querySelector('nav');
  window.addEventListener('scroll', function () {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  /* ── Animated number counters ─────────────────────────── */
  var statsSection = document.querySelector('.stats');
  if (statsSection && 'IntersectionObserver' in window) {
    var statsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        statsObserver.unobserve(entry.target);
        document.querySelectorAll('.stat-num[data-target]').forEach(function (counter) {
          var target = parseInt(counter.dataset.target, 10);
          YT.animateCount(counter, target, target === 80 ? '%' : '+', 2000);
        });
      });
    }, { threshold: 0.5 });
    statsObserver.observe(statsSection);
  }

  /* ── Button ripple ────────────────────────────────────── */
  YT.initRipple('.btn-primary, .btn-nav, .btn-outline');

  /* ── Cursor glow on the services section ──────────────── */
  var servicesSection = document.querySelector('.services');
  if (servicesSection) {
    servicesSection.addEventListener('mousemove', function (event) {
      var rect = servicesSection.getBoundingClientRect();
      servicesSection.style.setProperty('--mouse-x', ((event.clientX - rect.left) / rect.width) * 100 + '%');
      servicesSection.style.setProperty('--mouse-y', ((event.clientY - rect.top) / rect.height) * 100 + '%');
      servicesSection.classList.add('glow');
    });
    servicesSection.addEventListener('mouseleave', function () {
      servicesSection.classList.remove('glow');
    });
  }

  /* ── FAQ accordion ────────────────────────────────────── */
  YT.initFaq({ items: '.faq-item', trigger: '.faq-q', openClass: 'open' });

  /* ── WhatsApp community button ────────────────────────── */
  var whatsappBtn = document.getElementById('whatsappBtn');
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', function () {
      window.open(YT.WHATSAPP_URL, '_blank', 'noopener');
    });
  }

  /* ── Application modal ────────────────────────────────── */
  var modal = document.getElementById('applicationModal');
  var applicationForm = document.getElementById('applicationForm');
  var submitBtn = applicationForm ? applicationForm.querySelector('[data-fs-submit-btn]') : null;
  var submitLabel = submitBtn ? submitBtn.textContent : 'Submit Application';

  window.openApplicationForm = function (program) {
    if (!modal) return;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (program) {
      var programSelect = document.getElementById('program');
      var programMap = {
        'Product Design': 'Product Design',
        'Frontend Development': 'Frontend Development',
        'Data Analysis': 'Data Analysis',
        'Product Management': 'Product Management',
        'Student': 'Not Sure Yet',
        'Mentor': 'Not Sure Yet',
        'Partner': 'Not Sure Yet'
      };
      if (programSelect) programSelect.value = programMap[program] || program;
    }
  };

  window.closeApplicationForm = function () {
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target === modal) window.closeApplicationForm();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modal.classList.contains('active')) window.closeApplicationForm();
    });
  }

  /* ── Application form submission (Formspree, one request) ── */
  if (applicationForm) {
    applicationForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!applicationForm.checkValidity()) {
        applicationForm.reportValidity();
        return;
      }
      if (submitBtn && submitBtn.disabled) return;

      var data = {};
      new FormData(applicationForm).forEach(function (value, key) {
        data[key] = typeof value === 'string' ? value.trim() : value;
      });

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
      }

      YT.postForm(data).then(function () {
        window.closeApplicationForm();
        applicationForm.reset();
        YT.showSuccessDialog(data.fullName);
      }).catch(function (error) {
        YT.notify(error.message || 'There was an error sending your application. Please try again.', 'error', 6000);
      }).then(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = submitLabel;
        }
      });
    });
  }
})();
