/* You-Tech Africa — about page script (depends on assets/js/main.js, which runs the shared nav, loader, FAQ and application modal) */
(function () {
  'use strict';

  /* ── Counters and staggered scroll reveals ────────────── */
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

  /* ── Hero parallax ────────────────────────────────────── */
  var heroParallax = document.getElementById('heroParallax');
  if (heroParallax) {
    window.addEventListener('scroll', function () {
      heroParallax.style.transform = 'translateY(' + window.scrollY * 0.35 + 'px)';
    }, { passive: true });
  }

  /* ── Services cursor glow ─────────────────────────────── */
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

  /* ── Testimonial carousel (moves one card at a time) ──── */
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
