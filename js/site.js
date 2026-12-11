/* Digitive — script comuni a tutte le pagine */
(function () {
  'use strict';
  document.querySelectorAll('[data-year]').forEach(function (n) { n.textContent = new Date().getFullYear(); });
  var btn = document.querySelector('[data-menu-toggle]');
  if (btn) {
    btn.addEventListener('click', function () {
      var open = document.body.classList.toggle('menu-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Chiudi menu' : 'Apri menu');
    });
    document.querySelectorAll('.menu a').forEach(function (a) {
      a.addEventListener('click', function () {
        document.body.classList.remove('menu-open');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-label', 'Apri menu');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
        document.body.classList.remove('menu-open');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-label', 'Apri menu');
        btn.focus();
      }
    });
  }
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io = (!reduce && 'IntersectionObserver' in window) ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('reveal--in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 }) : null;
  window.dgReveal = function (els) {
    if (!io) return;
    Array.prototype.forEach.call(els, function (el, i) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      el.classList.add('reveal');
      el.classList.add('reveal-d' + (i % 4));
      io.observe(el);
    });
  };
  window.dgReveal(document.querySelectorAll(
    '.problem-card, .solution-card, .solution-group, .offer-detail, .tier, .process-step, .identity-card, .principles-grid li, .blog-preview-card, .blog-card, .timeline-step, .faq-item, .faq details, .post-cta, .project-card, .next-step, .cta-section .container, .compare-wrap, .micro-intro'
  ));
})();
