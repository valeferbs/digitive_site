/* Digitive — pagina Progetti: modale di dettaglio accessibile. Testi statici, niente metriche inventate. */
(function () {
  'use strict';
  var data = {
    business: {
      title: 'Business advising',
      image: '/static/img/projects/adv-1200.webp',
      alt: 'Via commerciale illuminata di notte, immagine editoriale',
      lead: 'Chiarezza su offerta, prezzi e priorità prima di spendere in strumenti.',
      ambito: 'Trasformazione del business di PMI e professionisti: cosa vendere, a chi, e in che ordine.',
      approccio: 'Si parte dal problema operativo e dal perimetro. Pricing, canali e sequenza di lavoro vengono messi per iscritto prima di qualsiasi realizzazione.',
      dimostra: 'Il modo in cui impostiamo un incarico: prima la priorità, poi il pacchetto. Nessun percorso parte da un listino generico.'
    },
    leadership: {
      title: 'Project leadership',
      image: '/static/img/projects/lead-1200.webp',
      alt: 'Tunnel di anelli luminosi, immagine editoriale',
      lead: 'Guida di un progetto digitale quando ci sono più interlocutori e una scadenza vera.',
      ambito: 'Conduzione di iniziative digitali: roadmap, consegne e punti di controllo.',
      approccio: 'Tempi, responsabilità e compromessi detti in anticipo. Le decisioni restano tracciate, non disperse in chat.',
      dimostra: 'Che un progetto può essere condotto con un perimetro esplicito, lo stesso criterio dei pacchetti a prezzo fisso.'
    },
    hostguard: {
      title: 'HostGuard',
      image: '/static/img/projects/hg-1200.webp',
      alt: 'Schermata della homepage di HostGuard',
      lead: 'Prodotto SaaS per la reputazione degli ospiti nell\'hospitality, seguito dall\'idea al lancio.',
      ambito: 'Sviluppo prodotto digitale: dalla definizione del problema a una piattaforma online riservata agli host.',
      approccio: 'Perimetro di prodotto, sviluppo web, automazioni e messa online. La privacy è un requisito di progetto, non un\'aggiunta finale. Il sito pubblico è hostguard.it.',
      dimostra: 'Che Digitive accompagna un prodotto digitale oltre la consulenza: idea, realizzazione e lancio, con lo stesso criterio di perimetro chiaro usato nei pacchetti per le PMI.'
    },
    casaargento: {
      title: 'Hospitality sul Lago di Garda',
      image: '/static/img/projects/lago-800.webp',
      alt: 'Struttura ricettiva con piscina affacciata sul lago al tramonto',
      lead: 'Esperienza diretta su operations, presenza digitale e marketing di strutture ricettive sul Lago di Garda.',
      ambito: 'Hospitality e attività locali: sito, prenotazioni, annunci online e comunicazione con gli ospiti.',
      approccio: 'Lavoro quotidiano sulla presenza online, sui canali di prenotazione e sui messaggi agli ospiti. È il contesto reale da cui nascono i pacchetti per siti, cura e micro-automazioni.',
      dimostra: 'Che i servizi in listino — sito, cura, richieste, appuntamenti — rispondono a problemi operativi dell\'ospitalità, non a un catalogo astratto.'
    }
  };

  var modal = document.getElementById('projectModal');
  if (!modal) return;
  var img = document.getElementById('modalImage');
  var title = document.getElementById('modalTitle');
  var body = document.getElementById('modalContent');
  var cta = document.getElementById('modalCta');
  var lastFocus = null;

  function field(label, text) {
    var wrap = document.createElement('div');
    var dt = document.createElement('h3');
    dt.textContent = label;
    var dd = document.createElement('p');
    dd.textContent = text;
    wrap.appendChild(dt);
    wrap.appendChild(dd);
    return wrap;
  }

  function open(key) {
    var p = data[key];
    if (!p) return;
    lastFocus = document.activeElement;
    img.src = p.image;
    img.alt = p.alt;
    title.textContent = p.title;
    body.textContent = '';
    var lead = document.createElement('p');
    lead.textContent = p.lead;
    body.appendChild(lead);
    body.appendChild(field('Ambito', p.ambito));
    body.appendChild(field('Approccio', p.approccio));
    body.appendChild(field('Cosa dimostra per il tuo progetto', p.dimostra));
    cta.href = '/contatti.html?servizio=altro&oggetto=' + encodeURIComponent(p.title);
    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('modal--open');
    document.body.classList.add('modal-lock');
    modal.querySelector('.modal__close').focus();
  }

  function close() {
    modal.setAttribute('aria-hidden', 'true');
    modal.classList.remove('modal--open');
    document.body.classList.remove('modal-lock');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.querySelectorAll('[data-open-project]').forEach(function (el) {
    el.addEventListener('click', function () { open(el.getAttribute('data-open-project')); });
  });
  modal.querySelectorAll('.modal__close, .modal__close-btn, .modal__overlay').forEach(function (b) {
    b.addEventListener('click', close);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('modal--open')) close();
  });
})();
