/* You-Tech Africa — home page script (depends on assets/js/main.js, which runs the shared nav, loader, FAQ and application modal) */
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

  /* ── Scroll reveal ────────────────────────────────────── */
  YT.revealOnScroll({
    selector: '.fade-in-up, .slide-in-left, .slide-in-right, .scale-in',
    rootMargin: '0px 0px -100px 0px',
    onReveal: function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
    }
  });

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
})();
