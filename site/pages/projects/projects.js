/* You-Tech Africa — projects page script (depends on assets/js/main.js, which runs the shared nav, loader, FAQ and application modal) */
(function () {
  'use strict';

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

  /* ── Impact statistics counters ───────────────────────── */
  var statCounters = document.querySelectorAll('.stat-item h3');
  var impactSection = document.querySelector('.impact-section');
  if (impactSection && 'IntersectionObserver' in window && statCounters.length) {
    var statsObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        statCounters.forEach(function (stat) {
          var target = parseInt(stat.getAttribute('data-val') || stat.textContent.replace(/\D/g, ''), 10);
          YT.animateCount(stat, target, /%/.test(stat.textContent) ? '%' : '+', 1600);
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
})();
