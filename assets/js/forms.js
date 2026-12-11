/* Enquiry & quotation forms.
   This is a static website: there is no server to store submissions.
   - If FORM_ENDPOINT is set (e.g. a PHP mail script or form service), the form is POSTed there as FormData.
   - Otherwise the visitor's email app opens with the enquiry pre-filled, addressed to the company.
   No credentials are ever placed in this file. */
(function () {
  'use strict';
  var CONFIG = {
    FORM_ENDPOINT: '',                       // e.g. '/send-enquiry.php' once a backend exists
    TO_EMAIL: 'mmmpharmahealthcare@gmail.com'
  };

  var rules = {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    phone: /^[+()\-\s0-9]{8,18}$/
  };

  function fieldWrap(el) { return el.closest('.field'); }
  function setErr(el, msg) {
    var w = fieldWrap(el); if (!w) return;
    var e = w.querySelector('.err');
    w.classList.toggle('invalid', !!msg);
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (e) e.textContent = msg || '';
  }
  function check(el) {
    var v = (el.value || '').trim();
    var label = el.getAttribute('data-label') || 'This field';
    if (el.required && !v) return el.tagName === 'SELECT' ? 'Choose an option from the list.' : label + ' is required.';
    if (v && el.type === 'email' && !rules.email.test(v)) return 'Enter an email address like name@company.com.';
    if (v && el.type === 'tel' && !rules.phone.test(v)) return 'Enter a phone number with 8 to 15 digits.';
    if (v && el.maxLength > 0 && v.length > el.maxLength) return label + ' is too long.';
    return '';
  }
  function status(form, kind, msg) {
    var s = form.querySelector('.form-status'); if (!s) return;
    s.className = 'form-status show ' + kind;
    s.textContent = msg;               // textContent: never inject HTML
    s.setAttribute('role', kind === 'bad' ? 'alert' : 'status');
  }

  function buildMail(form, intent) {
    var lines = [];
    form.querySelectorAll('input,select,textarea').forEach(function (el) {
      if (!el.name || el.name === 'website' || el.type === 'hidden') return;
      var v = (el.value || '').trim();
      if (v) lines.push((el.getAttribute('data-label') || el.name) + ': ' + v);
    });
    var who = (form.querySelector('[name="name"]') || {}).value || '';
    var subject = intent + (who ? ' from ' + who.trim() : '') + ' | MMM Pharma Health Care website';
    return 'mailto:' + CONFIG.TO_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
  }

  document.querySelectorAll('form[data-enquiry]').forEach(function (form) {
    var fields = Array.prototype.filter.call(form.querySelectorAll('input,select,textarea'), function (el) {
      return el.type !== 'hidden' && !el.closest('.hp');
    });
    fields.forEach(function (el) {
      el.addEventListener('blur', function () { if (el.value) setErr(el, check(el)); });
      el.addEventListener('input', function () { if (fieldWrap(el) && fieldWrap(el).classList.contains('invalid')) setErr(el, check(el)); });
    });

    /* prefill from URL (?item=...&service=...) */
    try {
      var p = new URLSearchParams(window.location.search);
      ['item', 'service'].forEach(function (k) {
        var el = form.querySelector('[name="' + k + '"]');
        if (el && p.get(k)) el.value = p.get(k).slice(0, 120);
      });
    } catch (e) {}

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var intent = (e.submitter && e.submitter.getAttribute('data-intent')) || form.getAttribute('data-enquiry') || 'Enquiry';
      var firstBad = null;
      fields.forEach(function (el) { var m = check(el); setErr(el, m); if (m && !firstBad) firstBad = el; });
      if (firstBad) { status(form, 'bad', 'Please correct the highlighted fields.'); firstBad.focus(); return; }
      var hp = form.querySelector('.hp input');
      if (hp && hp.value) return; // bot trap

      if (CONFIG.FORM_ENDPOINT) {
        var fd = new FormData(form); fd.append('intent', intent);
        status(form, 'ok', 'Sending your ' + intent.toLowerCase() + '...');
        fetch(CONFIG.FORM_ENDPOINT, { method: 'POST', body: fd })
          .then(function (r) { if (!r.ok) throw new Error(r.status); status(form, 'ok', 'Thank you. Your ' + intent.toLowerCase() + ' has been sent. Our team will contact you.'); form.reset(); })
          .catch(function () { status(form, 'bad', 'The enquiry could not be sent. Please email ' + CONFIG.TO_EMAIL + ' or call 7794038230.'); });
        return;
      }
      window.location.href = buildMail(form, intent);
      status(form, 'ok', 'Your email app should now open with this ' + intent.toLowerCase() + ' filled in. Press send in your email app to reach us. If nothing opened, email ' + CONFIG.TO_EMAIL + ' or call 7794038230.');
    });
  });
})();
