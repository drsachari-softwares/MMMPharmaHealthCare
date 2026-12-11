/* MMM Pharma Health Care — site behaviour (no dependencies) */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');

  var header = document.querySelector('.site-header');
  var toTop = document.querySelector('.to-top');

  /* ---- sticky header + back-to-top ---- */
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-solid', y > 24);
    if (toTop) toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  /* ---- mega menus (desktop) ---- */
  var megaTriggers = document.querySelectorAll('[data-mega]');
  function closeAllMega(except) {
    megaTriggers.forEach(function (t) {
      if (t === except) return;
      t.setAttribute('aria-expanded', 'false');
      var p = document.getElementById(t.getAttribute('aria-controls'));
      if (p) p.classList.remove('is-open');
    });
  }
  megaTriggers.forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    var li = btn.closest('.has-mega');
    var timer;
    function open() { clearTimeout(timer); closeAllMega(btn); btn.setAttribute('aria-expanded', 'true'); if (panel) panel.classList.add('is-open'); }
    function close() { btn.setAttribute('aria-expanded', 'false'); if (panel) panel.classList.remove('is-open'); }
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (btn.getAttribute('aria-expanded') === 'true') close(); else open();
    });
    if (li && window.matchMedia('(hover:hover)').matches) {
      li.addEventListener('mouseenter', open);
      li.addEventListener('mouseleave', function () { timer = setTimeout(close, 160); });
    }
    if (li) li.addEventListener('focusout', function (e) { if (!li.contains(e.relatedTarget)) close(); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var open = document.querySelector('[data-mega][aria-expanded="true"]');
      closeAllMega(null);
      if (open) open.focus();
      if (header && header.classList.contains('menu-open')) toggleMenu(false);
    }
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.has-mega')) closeAllMega(null); });

  /* ---- mobile menu ---- */
  var navToggle = document.querySelector('.nav-toggle');
  function toggleMenu(force) {
    if (!header || !navToggle) return;
    var openNow = typeof force === 'boolean' ? force : !header.classList.contains('menu-open');
    header.classList.toggle('menu-open', openNow);
    document.body.classList.toggle('no-scroll', openNow);
    navToggle.setAttribute('aria-expanded', String(openNow));
    navToggle.setAttribute('aria-label', openNow ? 'Close menu' : 'Open menu');
    navToggle.querySelector('.i-open').hidden = openNow;
    navToggle.querySelector('.i-close').hidden = !openNow;
  }
  if (navToggle) navToggle.addEventListener('click', function () { toggleMenu(); });
  document.querySelectorAll('.m-acc').forEach(function (b) {
    b.addEventListener('click', function () {
      var sub = document.getElementById(b.getAttribute('aria-controls'));
      var exp = b.getAttribute('aria-expanded') === 'true';
      b.setAttribute('aria-expanded', String(!exp));
      if (sub) sub.hidden = exp;
    });
  });
  window.addEventListener('resize', function () { if (window.innerWidth > 1180 && header && header.classList.contains('menu-open')) toggleMenu(false); });

  /* ---- tabs (WAI-ARIA pattern) ---- */
  document.querySelectorAll('[role="tablist"]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    function select(tab) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var p = document.getElementById(t.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') n = tabs[0];
        if (e.key === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n); n.focus(); }
      });
    });
  });

  /* ---- dialogs: quote modal + lightbox ---- */
  function openDialog(d) {
    if (!d) return;
    if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
  }
  document.querySelectorAll('dialog').forEach(function (d) {
    d.querySelectorAll('[data-close]').forEach(function (b) { b.addEventListener('click', function () { d.close ? d.close() : d.removeAttribute('open'); }); });
    d.addEventListener('click', function (e) { if (e.target === d && d.close) d.close(); });
  });
  var quoteDlg = document.getElementById('quote-dialog');
  document.querySelectorAll('[data-quote]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      if (!quoteDlg || typeof quoteDlg.showModal !== 'function') return; // fall back to quotation page link
      e.preventDefault();
      var item = el.getAttribute('data-quote') || '';
      var field = quoteDlg.querySelector('[name="item"]');
      if (field && item) field.value = item;
      openDialog(quoteDlg);
    });
  });
  var lb = document.getElementById('lightbox');
  document.querySelectorAll('[data-zoom]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!lb || typeof lb.showModal !== 'function') return;
      var img = lb.querySelector('img');
      img.src = btn.getAttribute('data-zoom');
      img.alt = btn.getAttribute('data-alt') || '';
      lb.querySelector('.lb-title').textContent = btn.getAttribute('data-alt') || '';
      openDialog(lb);
    });
  });

  /* ---- reveal on scroll (section heads + journeys only) ---- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (r) { io.observe(r); });
  } else { reveals.forEach(function (r) { r.classList.add('is-in'); }); }

  /* ---- hero calibration wall: one verification sweep ---- */
  var wall = document.querySelector('.cal-wall');
  if (wall) {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { wall.classList.add('is-verified'); }
    else {
      wall.classList.add('animate');
      setTimeout(function () { wall.classList.add('is-verified'); }, 1500);
    }
  }

  /* ---- footer year ---- */
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = String(new Date().getFullYear());
})();
