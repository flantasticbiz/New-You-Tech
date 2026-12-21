/* You-Tech Africa — projects page script (depends on js/main.js) */
(function () {
  'use strict';

  /* ── Preloader ────────────────────────────────────────── */
  window.addEventListener('load', function () {
    var preloader = document.getElementById('preloader');
    if (!preloader) return;
    setTimeout(function () {
      preloader.classList.add('fade-out');
      setTimeout(function () {
        preloader.remove();
      }, 500);
    }, 1200);
  });

  /* ── Scroll-triggered fade-up animation ───────────────── */
  document.querySelectorAll('.fade-up').forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
  });
  YT.revealOnScroll({
    selector: '.fade-up',
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
    onReveal: function (el) {
      var siblings = Array.prototype.slice.call(el.parentNode.children);
      el.style.animationDelay = (siblings.indexOf(el) * 0.15) + 's';
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }
  });

  /* ── Sticky navbar ────────────────────────────────────── */
  var navbar = document.getElementById('navbar');
  window.addEventListener('scroll', function () {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  /* ── Mobile menu ──────────────────────────────────────── */
  var menuToggle = document.getElementById('menu-toggle');
  var navLinksEl = document.getElementById('nav-links');
  var menuIcon = document.getElementById('menu-icon');

  if (menuToggle && navLinksEl && menuIcon) {
    menuToggle.addEventListener('click', function () {
      var open = navLinksEl.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuIcon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    });
    document.querySelectorAll('.nav-link, .nav-cta-mobile').forEach(function (item) {
      item.addEventListener('click', function () {
        navLinksEl.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuIcon.className = 'fa-solid fa-bars';
      });
    });
  }

  /* ── FAQ accordion ────────────────────────────────────── */
  YT.initFaq({
    items: '.faq-row',
    trigger: '.faq-trigger',
    panel: '.faq-content',
    openClass: 'active',
    maxHeight: true
  });

  /* ── Impact statistics counters ───────────────────────── */
  var statCounters = document.querySelectorAll('.stat-item h3');
  var impactSection = document.querySelector('.impact-section');
  if (impactSection && 'IntersectionObserver' in window && statCounters.length) {
    var statsObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        statCounters.forEach(function (stat) {
          var target = parseInt(stat.getAttribute('data-val') || stat.textContent.replace(/\D/g, ''), 10);
          YT.animateCount(stat, target, /%/.test(stat.textContent) ? '%+' : '+', 1600);
        });
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.1 });
    statsObserver.observe(impactSection);
  }

  /* ── Carousel helper (projects + testimonials) ────────── */
  function initCarousel(config) {
    var track = document.getElementById(config.track);
    var viewport = document.getElementById(config.viewport);
    var dotsWrap = document.getElementById(config.dots);
    if (!track || !viewport || !dotsWrap) return;

    var slides = Array.prototype.slice.call(track.children);
    var dots = Array.prototype.slice.call(dotsWrap.children);
    var current = 0;
    var timer = null;

    function setSizes() {
      var width = viewport.getBoundingClientRect().width;
      slides.forEach(function (slide) {
        slide.style.minWidth = width + 'px';
        slide.style.width = width + 'px';
      });
      track.style.transition = 'none';
      track.style.transform = 'translateX(-' + current * width + 'px)';
    }

    function update(index) {
      var width = viewport.getBoundingClientRect().width;
      track.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
      track.style.transform = 'translateX(-' + index * width + 'px)';
      dots.forEach(function (dot) { dot.classList.remove('active'); });
      if (dots[index]) dots[index].classList.add('active');
      current = index;
    }

    function next() {
      update((current + 1) % slides.length);
    }

    function start() {
      clearInterval(timer);
      timer = setInterval(next, config.interval || 3000);
    }

    function reset() {
      clearInterval(timer);
      start();
    }

    dots.forEach(function (dot, index) {
      dot.addEventListener('click', function () {
        update(index);
        reset();
      });
    });

    var startX = 0;
    var currentX = 0;
    var dragging = false;

    track.addEventListener('pointerdown', function (event) {
      startX = event.clientX;
      currentX = startX;
      dragging = true;
      if (track.setPointerCapture) track.setPointerCapture(event.pointerId);
      clearInterval(timer);
    });

    track.addEventListener('pointermove', function (event) {
      if (!dragging) return;
      currentX = event.clientX;
      var diff = startX - currentX;
      var width = viewport.getBoundingClientRect().width;
      track.style.transition = 'none';
      track.style.transform = 'translateX(' + (-(current * width) - diff) + 'px)';
    });

    track.addEventListener('pointerup', function (event) {
      if (!dragging) return;
      dragging = false;
      if (track.releasePointerCapture) track.releasePointerCapture(event.pointerId);
      var diff = startX - currentX;
      if (Math.abs(diff) > 50) {
        update((current + (diff > 0 ? 1 : -1) + slides.length) % slides.length);
      } else {
        update(current);
      }
      start();
    });

    track.addEventListener('pointercancel', function () {
      if (!dragging) return;
      dragging = false;
      update(current);
      start();
    });

    setSizes();
    window.addEventListener('resize', setSizes);
    start();
  }

  initCarousel({ track: 'projects-track', viewport: 'projects-viewport', dots: 'projects-carousel-dots', interval: 3000 });
  initCarousel({ track: 'carousel-track', viewport: 'carousel-viewport', dots: 'carousel-dots', interval: 3000 });

  /* ── Application modal ────────────────────────────────── */
  var modal = document.getElementById('applicationModal');
  var applicationForm = document.getElementById('applicationForm');
  var submitBtn = document.getElementById('submitBtn');
  var submitLabel = submitBtn ? submitBtn.textContent : 'Submit Application';

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (applicationForm) applicationForm.reset();
    document.querySelectorAll('.form-error').forEach(function (error) { error.textContent = ''; });
    if (submitBtn) {
      submitBtn.classList.remove('success');
      submitBtn.disabled = false;
      submitBtn.innerHTML = submitLabel;
    }
  }

  if (modal) {
    document.querySelectorAll('.open-application-form').forEach(function (button) {
      button.addEventListener('click', function (event) {
        event.preventDefault();
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    });
    document.querySelectorAll('.close-application-form').forEach(function (button) {
      button.addEventListener('click', closeModal);
    });
    modal.addEventListener('click', function (event) {
      if (event.target === modal) closeModal();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modal.classList.contains('active')) closeModal();
    });
  }

  /* ── Application form: validate, send, show result ────── */
  function setError(fieldId, message) {
    var el = document.getElementById(fieldId + 'Error');
    if (el) el.textContent = message || '';
  }

  if (applicationForm) {
    applicationForm.addEventListener('submit', function (event) {
      event.preventDefault();

      var values = {
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        interest: document.getElementById('interest').value,
        experience: document.getElementById('experience').value,
        message: document.getElementById('message').value.trim()
      };

      ['firstName', 'lastName', 'email', 'phone', 'interest', 'experience'].forEach(function (id) {
        setError(id, '');
      });

      var isValid = true;
      if (!values.firstName) { setError('firstName', 'First name is required'); isValid = false; }
      if (!values.lastName) { setError('lastName', 'Last name is required'); isValid = false; }
      if (!values.email) { setError('email', 'Email is required'); isValid = false; }
      else if (!YT.isEmail(values.email)) { setError('email', 'Please enter a valid email address'); isValid = false; }
      if (!values.phone) { setError('phone', 'Phone number is required'); isValid = false; }
      else if (!YT.isPhone(values.phone)) { setError('phone', 'Please enter a valid phone number'); isValid = false; }
      if (!values.interest) { setError('interest', 'Please select an area of interest'); isValid = false; }
      if (!values.experience) { setError('experience', 'Please select your experience level'); isValid = false; }

      if (!isValid) return;
      if (submitBtn && submitBtn.disabled) return;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.8';
        submitBtn.innerHTML = 'Submitting...';
      }

      var payload = Object.assign({}, values, { timestamp: new Date().toISOString() });

      YT.postForm(payload).then(function () {
        var firstName = values.firstName;
        closeModal();
        YT.showSuccessDialog(firstName);
      }).catch(function (error) {
        YT.notify(error.message || 'There was an issue sending your application. Please check your details and try again.', 'error', 6000);
      }).then(function () {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.style.opacity = '1';
          submitBtn.innerHTML = submitLabel;
        }
      });
    });
  }
})();
