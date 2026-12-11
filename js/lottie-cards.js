/* Digitive — animazioni Lottie delle card (index, projects). Richiede /js/vendor/lottie_light.min.js */
(function () {
  'use strict';
  if (typeof window.lottie === 'undefined') return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-lottie]').forEach(function (box) {
    box._lottie = window.lottie.loadAnimation({ container: box, renderer: 'svg', loop: false, autoplay: false, path: box.getAttribute('data-lottie') });
  });
  var cards = document.querySelectorAll('.card[data-animation], .proj[data-animation]');
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, i) {
      if (!entry.isIntersecting) return;
      var card = entry.target;
      setTimeout(function () {
        card.classList.add('card-glow', 'card-fade-in');
        var box = card.querySelector('[data-lottie]');
        if (box && box._lottie && !reduce) box._lottie.play();
      }, i * 200);
      io.unobserve(card);
    });
  }, { threshold: 0.3, rootMargin: '0px 0px -50px 0px' });
  cards.forEach(function (c) { io.observe(c); });
})();
