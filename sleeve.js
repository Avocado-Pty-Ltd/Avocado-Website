(function () {
  'use strict';

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());

  // Title lines: one open at a time, the active line reverses out of the band.
  var lines = Array.prototype.slice.call(document.querySelectorAll('.line'));
  lines.forEach(function (line) {
    var btn = line.querySelector('.line-btn');
    btn.addEventListener('click', function () {
      var open = line.classList.contains('is-active');
      lines.forEach(function (l) {
        l.classList.remove('is-active');
        l.querySelector('.line-btn').setAttribute('aria-expanded', 'false');
        l.querySelector('.line-detail').inert = true;
      });
      if (!open) {
        line.classList.add('is-active');
        btn.setAttribute('aria-expanded', 'true');
        line.querySelector('.line-detail').inert = false;
      }
    });
  });

  // Pause the reel when it is off screen or the visitor prefers reduced motion.
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.sleeve video').forEach(function (v) {
    if (reduce) { v.removeAttribute('autoplay'); v.pause(); return; }
    if (!('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else v.pause();
      });
    }, { threshold: 0.2 }).observe(v);
  });

  // Project enquiry: submitted to Netlify Forms (email notifications are
  // configured in the Netlify dashboard), with a copy to the studio's
  // existing Google Sheets endpoint.
  var SHEETS_ENDPOINT = 'https://script.google.com/macros/s/AKfycbxH3ufXbJid0j20ZjRH8mbwXt_8VUg36YyNMAHYvnA6_170EzmKKT11e3C9yot_HC9JDw/exec';
  var form = document.getElementById('project-form');
  if (!form) return;
  var status = form.querySelector('.form-status');
  var submit = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.classList.remove('is-error');

    var firstBad = Array.prototype.find.call(form.elements, function (el) {
      return el.willValidate && !el.checkValidity();
    });
    if (firstBad) {
      status.textContent = firstBad.type === 'email' && firstBad.value
        ? 'That email address doesn\u2019t look right. Check it and send again.'
        : 'Please fill in every field so we can reply properly.';
      status.classList.add('is-error');
      firstBad.focus();
      return;
    }

    var fields = new FormData(form);
    submit.disabled = true;
    status.textContent = 'Sending\u2026';

    // Copy to Google Sheets: best effort, never blocks the visitor.
    try {
      fetch(SHEETS_ENDPOINT, { method: 'POST', mode: 'no-cors', body: JSON.stringify({
        form_type: 'project',
        name: fields.get('name'),
        email: fields.get('email'),
        business_size: fields.get('business_size'),
        manual_tasks: fields.get('manual_tasks'),
        tech_stack: '',
        tech_budget: '',
        source: 'homepage'
      }) }).catch(function () {});
    } catch (err) {}

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(fields).toString()
    })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.classList.add('is-sent');
        var done = form.querySelector('.form-done');
        if (done) done.focus();
      })
      .catch(function () {
        submit.disabled = false;
        status.textContent = 'That didn\u2019t send. Email hello@avocadodigital.com.au instead and we\u2019ll pick it up.';
        status.classList.add('is-error');
      });
  });
})();
