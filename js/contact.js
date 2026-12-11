/*
 * Digitive — modulo di contatto
 * MODALITÀ ATTUALE: fallback "mailto:" (nessun servizio esterno, nessun dato salvato da terzi).
 *   Il browser apre il programma di posta dell'utente con il messaggio già compilato verso info@digitive.it.
 * PER COLLEGARE UN BACKEND (dopo approvazione): impostare l'attributo data-endpoint del <form>
 *   con l'URL che riceve POST (es. endpoint Formspree/Web3Forms/Worker). Il codice invia allora
 *   i dati in POST (FormData) e mostra l'esito senza lasciare la pagina.
 *   Ricordarsi di aggiornare privacy.html (responsabile del trattamento) e la CSP (connect-src / form-action).
 */
(function () {
  'use strict';
  var form = document.getElementById('contactForm');
  if (!form) return;
  var TO = 'info@digitive.it';
  var status = document.getElementById('formStatus');
  var labels = {
    'checkup-basic': 'Check-up Digitale Basic',
    'checkup-express': 'Check-up Digitale Express',
    'sito-rapido': 'Sito Rapido',
    'cura-base': 'Cura Digitale Base',
    'cura-plus': 'Cura Digitale Plus',
    'richieste-in-ordine': 'Richieste in Ordine (In arrivo — info)',
    'appuntamenti': 'Appuntamenti senza telefonate',
    'altro': 'Altro / non so ancora'
  };

  try {
    var q = new URLSearchParams(location.search);
    var s = q.get('servizio');
    if (s && labels[s]) {
      form.elements.servizio.value = s;
      var preset = document.getElementById('servicePreset');
      if (preset) preset.textContent = 'Servizio preselezionato: ' + labels[s] + '. Puoi cambiarlo dal menu.';
    }
    var o = q.get('oggetto');
    if (o && !form.elements.messaggio.value) form.elements.messaggio.value = 'Vorrei informazioni su: ' + o.slice(0, 80) + '\n\n';
  } catch (e) {}

  function say(msg, ok) {
    status.textContent = msg;
    status.className = 'form-status ' + (ok ? 'form-status--ok' : 'form-status--err');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (form.elements.website && form.elements.website.value) return;
    if (!form.checkValidity()) { form.reportValidity(); say('Controlla i campi evidenziati.', false); return; }
    var f = form.elements;
    var servizio = labels[f.servizio.value] || f.servizio.value;
    var endpoint = (form.getAttribute('data-endpoint') || '').trim();

    if (endpoint) {
      var btn = form.querySelector('button[type=submit]'); btn.disabled = true;
      fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); say('Grazie! Abbiamo ricevuto la tua richiesta e ti risponderemo via email.', true); })
        .catch(function () { say('Invio non riuscito. Scrivici direttamente a ' + TO + '.', false); })
        .then(function () { btn.disabled = false; });
      return;
    }

    var subject = 'Richiesta dal sito: ' + servizio;
    var body = [
      'Nome: ' + f.nome.value.trim(),
      'Email: ' + f.email.value.trim(),
      'Azienda / sito: ' + (f.azienda.value.trim() || '-'),
      'Servizio di interesse: ' + servizio,
      '',
      f.messaggio.value.trim(),
      '',
      '(Ho letto l\'informativa privacy: https://www.digitive.it/privacy.html)'
    ].join('\n');
    window.location.href = 'mailto:' + TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    say('Si sta aprendo il tuo programma di posta con il messaggio pronto: premi "Invia" per completare. Se non si apre, scrivici a ' + TO + '.', true);
  });
})();
