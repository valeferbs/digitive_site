/* Digitive — script comuni a tutte le pagine */
(function () {
  'use strict';
  document.querySelectorAll('[data-year]').forEach(function (n) { n.textContent = new Date().getFullYear(); });
  var btn = document.querySelector('[data-menu-toggle]');
  if (btn) {
    btn.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.querySelectorAll('.menu a').forEach(function (a) {
      a.addEventListener('click', function () { document.body.classList.remove('menu-open'); btn.setAttribute('aria-expanded', 'false'); });
    });
  }
  // Animazioni leggere all'ingresso nello schermo (solo elementi sotto la piega, rispetta "riduci movimento")
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io = (!reduce && 'IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('reveal--in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 }) : null;
  window.dgReveal = function (els) {
    if (!io) return;
    Array.prototype.forEach.call(els, function (el, i) {
      if (el.getBoundingClientRect().top < window.innerHeight) return; // già visibile: nessun effetto
      el.classList.add('reveal'); el.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(el);
    });
  };
  window.dgReveal(document.querySelectorAll('.offer-card, .principles-grid li, .blog-preview-card, .blog-card, .timeline-step, .faq details, .post-cta, .cta-section .container'));
})();
