/* You-Tech Africa — contact page script (depends on assets/js/main.js, which runs the shared nav, loader, FAQ and application modal) */
(function () {
  'use strict';

  /* ── Contact form (Formspree) ─────────────────────────── */
  var form = document.getElementById('contact-form');
  if (!form) return;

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
      form.reset();
      YT.showSuccessDialog(firstName);
    }).catch(function (error) {
      YT.notify(error.message || 'Message could not be sent. Please check your connection and try again.', 'error', 6000);
    }).then(function () {
      if (btn) {
        btn.innerHTML = originalHTML;
        btn.disabled = false;
      }
    });
  });
})();
