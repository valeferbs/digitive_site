/* Digitive — pagina Progetti: modale di dettaglio accessibile */
(function () {
  'use strict';
  var data = {
    business: { title: 'Business Advising', image: '/static/img/projects/adv-1200.webp', content: 'Dalla validazione dell\'idea al go-to-market. Lavoriamo su posizionamento, proposta di valore, pricing e priorità operative, con deliverable concreti e metriche concordate. Ideale per PMI e professionisti che vogliono accelerare senza dispersioni.' },
    leadership: { title: 'Project Leadership', image: '/static/img/projects/lead-1200.webp', content: 'Guidiamo roadmap e sprint, coordiniamo team e stakeholder, riduciamo i rischi e teniamo sotto controllo tempi e budget. Trasparenti su tempi, costi e compromessi necessari.' },
    hostguard: { title: 'HostGuard', image: '/static/img/projects/hg-1200.webp', content: 'Soluzione focalizzata sulla reputazione degli ospiti nel mondo hospitality. Processo di verifica snello, interfaccia essenziale e privacy al centro.' },
    casaargento: { title: 'Property Management', image: '/static/img/projects/lago-800.webp', content: 'Gestione e marketing di strutture ricettive sul Lago di Garda: ottimizzazione degli annunci, prezzi, comunicazione e operations.' }
  };
  var modal = document.getElementById('projectModal');
  if (!modal) return;
  var img = document.getElementById('modalImage'), title = document.getElementById('modalTitle'), body = document.getElementById('modalContent'), cta = document.getElementById('modalCta');
  var lastFocus, scrollY = 0;
  function open(key) {
    var p = data[key]; if (!p) return;
    lastFocus = document.activeElement; scrollY = window.pageYOffset;
    img.src = p.image; img.alt = p.title; title.textContent = p.title; body.textContent = p.content;
    cta.href = '/contatti.html?servizio=altro&oggetto=' + encodeURIComponent(p.title);
    modal.setAttribute('aria-hidden', 'false'); modal.classList.add('modal--open');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal__close').focus();
  }
  function close() {
    modal.setAttribute('aria-hidden', 'true'); modal.classList.remove('modal--open');
    document.body.style.overflow = ''; window.scrollTo(0, scrollY);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.querySelectorAll('.proj[data-project]').forEach(function (card) {
    card.setAttribute('tabindex', '0'); card.setAttribute('role', 'button');
    card.setAttribute('aria-label', 'Apri dettagli: ' + card.querySelector('.proj-title').textContent);
    card.addEventListener('click', function (e) { if (e.target.closest('a')) return; open(card.dataset.project); });
    card.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(card.dataset.project); } });
    card.addEventListener('mouseenter', function () { var b = card.querySelector('[data-lottie]'); if (b && b._lottie) b._lottie.goToAndPlay(0); });
  });
  modal.querySelectorAll('.modal__close, .modal__close-btn, .modal__overlay').forEach(function (b) { b.addEventListener('click', close); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('modal--open')) close(); });
})();
