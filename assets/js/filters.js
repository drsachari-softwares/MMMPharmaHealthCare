/* Catalogue search + category filters for equipment and products.
   Works on server-rendered cards (no innerHTML), so content stays crawlable. */
(function () {
  'use strict';
  document.querySelectorAll('[data-catalog]').forEach(function (root) {
    var input = root.querySelector('[data-cat-search]');
    var chips = Array.prototype.slice.call(root.querySelectorAll('[data-filter]'));
    var items = Array.prototype.slice.call(root.querySelectorAll('[data-cat-item]'));
    var count = root.querySelector('[data-cat-count]');
    var empty = root.querySelector('[data-cat-empty]');
    var reset = root.querySelector('[data-cat-reset]');
    var active = 'All';

    function norm(s) { return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim(); }

    function apply() {
      var q = norm(input ? input.value : '');
      var shown = 0;
      items.forEach(function (it) {
        var tags = (it.getAttribute('data-tags') || '').split('|');
        var text = norm(it.getAttribute('data-search') + ' ' + it.textContent);
        var okCat = active === 'All' || tags.indexOf(active) !== -1;
        var okQ = !q || q.split(' ').every(function (w) { return text.indexOf(w) !== -1; });
        var vis = okCat && okQ;
        it.hidden = !vis;
        if (vis) shown++;
      });
      if (count) count.textContent = shown + (shown === 1 ? ' item' : ' items');
      if (empty) empty.classList.toggle('is-visible', shown === 0);
      if (reset) reset.hidden = (active === 'All' && !q);
    }
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        active = c.getAttribute('data-filter');
        chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x === c)); });
        apply();
      });
    });
    if (input) input.addEventListener('input', apply);
    if (reset) reset.addEventListener('click', function () {
      if (input) input.value = '';
      active = 'All';
      chips.forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-filter') === 'All')); });
      apply();
      if (input) input.focus();
    });
    /* allow deep links: equipment.html?q=oven or ?cat=Temperature */
    try {
      var params = new URLSearchParams(window.location.search);
      if (params.get('q') && input) input.value = params.get('q');
      var cat = params.get('cat');
      if (cat) chips.forEach(function (x) { if (x.getAttribute('data-filter') === cat) { active = cat; } x.setAttribute('aria-pressed', String(x.getAttribute('data-filter') === active)); });
    } catch (e) { /* older browsers: ignore */ }
    apply();
  });
})();
