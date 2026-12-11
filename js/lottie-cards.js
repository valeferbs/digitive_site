/* Digitive — animazioni Lottie delle card (index, projects).
   La libreria /js/vendor/lottie_light.min.js (≈165 KB) viene caricata solo quando le card
   si avvicinano allo schermo, per non rallentare il primo caricamento. */
(function () {
  'use strict';
  var boxes = document.querySelectorAll('[data-lottie]');
  var cards = document.querySelectorAll('.card[data-animation], .proj[data-animation]');
  if (!boxes.length || !('IntersectionObserver' in window)) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ready = null;

  function loadLib() {
    if (ready) return ready;
    ready = new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = '/js/vendor/lottie_light.min.js'; s.async = true;
      s.onload = function () {
        boxes.forEach(function (box) {
          box._lottie = window.lottie.loadAnimation({ container: box, renderer: 'svg', loop: false, autoplay: false, path: box.getAttribute('data-lottie') });
        });
        resolve();
      };
      s.onerror = function () { resolve(); };
      document.head.appendChild(s);
    });
    return ready;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, i) {
      if (!entry.isIntersecting) return;
      var card = entry.target;
      io.unobserve(card);
      loadLib().then(function () {
        setTimeout(function () {
          card.classList.add('card-glow', 'card-fade-in');
          var box = card.querySelector('[data-lottie]');
          if (box && box._lottie && !reduce) {
            if (box._lottie.isLoaded) box._lottie.play();
            else box._lottie.addEventListener('DOMLoaded', function () { box._lottie.play(); });
          }
        }, i * 200);
      });
    });
  }, { threshold: 0.3, rootMargin: '0px 0px -50px 0px' });
  cards.forEach(function (c) { io.observe(c); });
})();
