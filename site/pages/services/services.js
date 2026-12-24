/* You-Tech Africa — services page script (depends on assets/js/main.js, which runs the shared nav, loader, FAQ and application modal) */
(function () {
  'use strict';

  /* ── Scroll reveal + counters ─────────────────────────── */
  var countersStarted = false;
  function triggerCounters() {
    if (countersStarted) return;
    countersStarted = true;
    document.querySelectorAll('.stat-num[data-target]').forEach(function (counter) {
      var target = parseInt(counter.getAttribute('data-target'), 10);
      YT.animateCount(counter, target, target === 80 ? '%' : '+', 2000);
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

  /* ── Hero parallax ────────────────────────────────────── */
  var heroSection = document.getElementById('hero-section');
  var parallaxLayer = document.getElementById('hero-parallax');
  if (heroSection && parallaxLayer) {
    window.addEventListener('scroll', function () {
      if (window.scrollY <= heroSection.offsetHeight) {
        parallaxLayer.style.transform = 'translateY(' + window.scrollY * 0.4 + 'px)';
      }
    }, { passive: true });
  }

  /* ── Dark services cursor glow ────────────────────────── */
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
