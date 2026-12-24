/* ═══════════════════════════════════════════════════════════
   You-Tech Africa — shared helpers
   Loaded on every page before the page script.
   Exposes window.YT with:
     postForm(data)            send JSON to Formspree (one endpoint for all forms)
     notify(msg, type, ms)     toast message (success | error | info)
     showSuccessDialog(name)   "Application Received!" dialog
     initFaq(options)          single-open FAQ accordion
     revealOnScroll(options)   add a class when elements scroll into view
     animateCount(el, to, suffix, ms)
     initRipple(selector)      click ripple on buttons
    openApplicationForm(program) / closeApplicationForm()
   It also runs the shared page chrome (loader, nav, FAQ,
   application modal) found on every page.
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var FORM_ENDPOINT = 'https://formspree.io/f/xrevazbn';
  var WHATSAPP_URL = 'https://chat.whatsapp.com/IFiL8mY2Zr12xbhJTv595r?mode=gi_t';

  function toArray(list) {
    return Array.prototype.slice.call(list);
  }

  function isEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || '').trim());
  }

  function isPhone(value) {
    return /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/.test(String(value || '').trim());
  }

  /* ── Toast notifications ─────────────────────────────── */
  function notify(message, type, duration) {
    type = type || 'info';
    duration = duration || 5000;
    toArray(document.querySelectorAll('.yt-toast')).forEach(function (el) { el.remove(); });

    var toast = document.createElement('div');
    toast.className = 'yt-toast yt-toast--' + type;
    toast.setAttribute('role', type === 'error' ? 'alert' : 'status');

    var text = document.createElement('span');
    text.textContent = message;
    toast.appendChild(text);

    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'yt-toast__close';
    close.setAttribute('aria-label', 'Dismiss message');
    close.textContent = '✕';
    close.addEventListener('click', function () { toast.remove(); });
    toast.appendChild(close);

    document.body.appendChild(toast);
    setTimeout(function () {
      toast.classList.add('is-leaving');
      setTimeout(function () { toast.remove(); }, 350);
    }, duration);
    return toast;
  }

  /* ── Formspree: one JSON POST helper for all forms ───── */
  function postForm(data) {
    return fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data || {})
    }).then(function (response) {
      if (response.ok) {
        return response.json().catch(function () { return {}; });
      }
      return response.json().catch(function () { return {}; }).then(function (body) {
        var detail = body && body.errors && body.errors.length
          ? body.errors.map(function (err) { return err.message; }).join(', ')
          : '';
        throw new Error(detail || 'We could not send your form. Please try again.');
      });
    });
  }

  /* ── Success dialog ──────────────────────────────────── */
  function showSuccessDialog(studentName, options) {
    options = options || {};
    var title = options.title || 'Application Received!';
    var text = options.text || 'thank you for applying to You-Tech Africa.';
    var subtext = options.subtext || "We've received your application and will review it carefully. Our admissions team will contact you within 48 hours.";
    var name = String(studentName || '').trim() || 'there';

    var overlay = document.createElement('div');
    overlay.className = 'success-dialog-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');

    var dialog = document.createElement('div');
    dialog.className = 'success-dialog';
    dialog.innerHTML =
      '<div class="success-icon">' +
        '<svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true">' +
          '<circle cx="28" cy="28" r="27" stroke="#F26522" stroke-width="2"/>' +
          '<path d="M18 28l6 6 14-14" stroke="#F26522" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>' +
      '</div>' +
      '<h3></h3>' +
      '<p>Hi <strong></strong>, </p>' +
      '<p class="success-subtext"></p>' +
      '<button type="button" class="btn-primary success-ok-btn">Got it!</button>';
    dialog.querySelector('h3').textContent = title;
    dialog.querySelector('p strong').textContent = name;
    dialog.querySelectorAll('p')[0].appendChild(document.createTextNode(text));
    dialog.querySelector('.success-subtext').textContent = subtext;
    overlay.appendChild(dialog);

    function close() {
      overlay.classList.remove('is-visible');
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { overlay.remove(); }, 300);
    }
    function onKey(event) {
      if (event.key === 'Escape') close();
    }

    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) close();
    });
    dialog.querySelector('.success-ok-btn').addEventListener('click', close);
    document.addEventListener('keydown', onKey);

    document.body.appendChild(overlay);
    setTimeout(function () { overlay.classList.add('is-visible'); }, 30);
    dialog.querySelector('.success-ok-btn').focus();
  }

  /* ── FAQ accordion (one item open at a time) ─────────── */
  function initFaq(options) {
    var items = toArray(document.querySelectorAll(options.items));
    if (!items.length) return;
    var openClass = options.openClass || 'open';

    function panel(item) { return options.panel ? item.querySelector(options.panel) : null; }
    function trigger(item) { return item.querySelector(options.trigger); }

    function close(item) {
      item.classList.remove(openClass);
      var p = panel(item);
      var b = trigger(item);
      if (options.height && p) p.style.height = '0px';
      if (options.maxHeight && p) p.style.maxHeight = '0px';
      if (options.panelClass && p) p.classList.remove(options.panelClass);
      if (b && b.hasAttribute('aria-expanded')) b.setAttribute('aria-expanded', 'false');
    }
    function open(item) {
      item.classList.add(openClass);
      var p = panel(item);
      var b = trigger(item);
      if (options.height && p) p.style.height = p.scrollHeight + 'px';
      if (options.maxHeight && p) p.style.maxHeight = p.scrollHeight + 'px';
      if (options.panelClass && p) p.classList.add(options.panelClass);
      if (b && b.hasAttribute('aria-expanded')) b.setAttribute('aria-expanded', 'true');
    }

    items.forEach(function (item) {
      var b = trigger(item);
      if (!b) return;
      close(item);
      b.addEventListener('click', function () {
        var wasOpen = item.classList.contains(openClass);
        items.forEach(close);
        if (!wasOpen) open(item);
      });
    });
  }

  /* ── Reveal on scroll ────────────────────────────────── */
  function revealOnScroll(options) {
    var elements = toArray(document.querySelectorAll(options.selector));
    if (!elements.length || !('IntersectionObserver' in window)) {
      elements.forEach(function (el) { options.onReveal(el); });
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        options.onReveal(entry.target);
      });
    }, { threshold: options.threshold || 0.1, rootMargin: options.rootMargin || '0px 0px -50px 0px' });
    elements.forEach(function (el) { observer.observe(el); });
  }

  /* ── Number counter ──────────────────────────────────── */
  function animateCount(el, target, suffix, duration) {
    target = Number(target) || 0;
    suffix = suffix || '';
    duration = duration || 1600;
    var start = performance.now();
    function step(now) {
      var progress = Math.min((now - start) / duration, 1);
      var eased = progress * (2 - progress);
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(step);
  }

  /* ── Button ripple ───────────────────────────────────── */
  function initRipple(selector) {
    document.addEventListener('click', function (event) {
      var button = event.target.closest(selector);
      if (!button || button.disabled) return;
      if (getComputedStyle(button).position === 'static') button.style.position = 'relative';
      var rect = button.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height);
      var ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (event.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (event.clientY - rect.top - size / 2) + 'px';
      button.appendChild(ripple);
      ripple.addEventListener('animationend', function () { ripple.remove(); });
      setTimeout(function () { ripple.remove(); }, 800);
    });
  }

  /* ── Shared page chrome ──────────────────────────────── */
  /* Loader, navigation, application modal, FAQ and button
     ripple. The markup is the same on every page, so this
     runs once here instead of once per page script. */
  var PROGRAM_MAP = {
    'Product Design': 'Product Design',
    'Frontend Development': 'Frontend Development',
    'Data Analysis': 'Data Analysis',
    'Product Management': 'Product Management',
    'Student': 'Not Sure Yet',
    'Mentor': 'Not Sure Yet',
    'Partner': 'Not Sure Yet'
  };

  function openApplicationForm(program) {
    var modal = document.getElementById('applicationModal');
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var select = document.getElementById('apply-program');
    if (select && program) select.value = PROGRAM_MAP[program] || program;
    var first = modal.querySelector('input, select, textarea');
    if (first) first.focus();
  }

  function closeApplicationForm() {
    var modal = document.getElementById('applicationModal');
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initChrome() {
    /* Loader: shown only until the page has loaded (fonts, images and
       scripts), and never for more than 2.5 s on a slow connection */
    var loader = document.querySelector('.yt-loader');
    if (loader) {
      var hideLoader = function () { loader.classList.add('is-hidden'); };
      if (document.readyState === 'complete') hideLoader();
      else window.addEventListener('load', hideLoader);
      setTimeout(hideLoader, 2500);
    }

    /* Navigation: mobile menu and glass effect on scroll */
    var nav = document.querySelector('.yt-nav');
    var links = document.getElementById('navLinks');
    var toggle = document.getElementById('navToggle');
    if (nav && links && toggle) {
      var setMenu = function (open) {
        links.classList.toggle('is-open', open);
        toggle.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      };
      toggle.addEventListener('click', function () {
        setMenu(!links.classList.contains('is-open'));
      });
      links.addEventListener('click', function (event) {
        if (event.target.closest('a, button')) setMenu(false);
      });
      window.addEventListener('scroll', function () {
        nav.classList.toggle('is-scrolled', window.scrollY > 50);
      }, { passive: true });
    }

    /* Application modal: any element with data-apply opens it */
    var modal = document.getElementById('applicationModal');
    if (modal) {
      document.addEventListener('click', function (event) {
        var trigger = event.target.closest('[data-apply]');
        if (trigger) {
          event.preventDefault();
          openApplicationForm(trigger.getAttribute('data-apply'));
          return;
        }
        if (event.target.closest('[data-apply-close]') || event.target === modal) {
          closeApplicationForm();
        }
      });
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && modal.classList.contains('is-open')) closeApplicationForm();
      });

      var form = document.getElementById('applicationForm');
      var submitBtn = form ? form.querySelector('button[type="submit"]') : null;
      var submitLabel = submitBtn ? submitBtn.textContent : 'Submit Application';
      if (form) {
        form.addEventListener('submit', function (event) {
          event.preventDefault();
          if (!form.checkValidity()) {
            form.reportValidity();
            return;
          }
          if (submitBtn && submitBtn.disabled) return;

          var data = {};
          new FormData(form).forEach(function (value, key) {
            data[key] = typeof value === 'string' ? value.trim() : value;
          });

          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Submitting...';
          }

          postForm(data).then(function () {
            closeApplicationForm();
            form.reset();
            showSuccessDialog(data.fullName);
          }).catch(function (error) {
            notify(error.message || 'There was an error sending your application. Please try again.', 'error', 6000);
          }).then(function () {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = submitLabel;
            }
          });
        });
      }
    }

    /* FAQ accordion */
    initFaq({ items: '.yt-faq__item', trigger: '.yt-faq__q', openClass: 'is-open' });

    /* Button ripple */
    initRipple('.yt-btn');
  }

  initChrome();

  window.YT = {
    FORM_ENDPOINT: FORM_ENDPOINT,
    WHATSAPP_URL: WHATSAPP_URL,
    isEmail: isEmail,
    isPhone: isPhone,
    notify: notify,
    postForm: postForm,
    showSuccessDialog: showSuccessDialog,
    initFaq: initFaq,
    revealOnScroll: revealOnScroll,
    animateCount: animateCount,
    initRipple: initRipple,
    openApplicationForm: openApplicationForm,
    closeApplicationForm: closeApplicationForm
  };
  window.openApplicationForm = openApplicationForm;
  window.closeApplicationForm = closeApplicationForm;
})();
