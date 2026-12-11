/* Digitive — accordion FAQ (niente handler inline). Rispetta la tastiera nativa del button. */
(function () {
  'use strict';
  var roots = document.querySelectorAll('[data-accordion]');
  if (!roots.length) return;

  function setOpen(item, open) {
    item.classList.toggle('is-open', open);
    var btn = item.querySelector('[data-accordion-trigger]');
    var panel = item.querySelector('[data-accordion-panel]');
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (panel) panel.hidden = !open;
  }

  Array.prototype.forEach.call(roots, function (root) {
    var items = root.querySelectorAll('[data-accordion-item]');
    Array.prototype.forEach.call(items, function (item, index) {
      setOpen(item, index === 0);
      var btn = item.querySelector('[data-accordion-trigger]');
      if (!btn) return;
      btn.addEventListener('click', function () {
        var willOpen = !item.classList.contains('is-open');
        Array.prototype.forEach.call(items, function (other) { setOpen(other, false); });
        if (willOpen) setOpen(item, true);
      });
    });
  });
})();
