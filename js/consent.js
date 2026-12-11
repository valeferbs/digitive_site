/*
 * Digitive — gestione consenso cookie (GDPR / Linee guida Garante Privacy 10/06/2021)
 * - Nessuna richiesta a Google (gtag.js / GA4) prima del consenso esplicito.
 * - Banner con Accetta / Rifiuta / Preferenze su tutte le pagine.
 * - Consenso salvato in localStorage per 6 mesi, poi richiesto di nuovo.
 * - Revoca: link "Preferenze cookie" nel footer (attributo data-cookie-prefs).
 */
(function () {
  'use strict';
  var GA_ID = 'G-N0YG14CJD7';
  var KEY = 'dg_consent_v1';
  var MAX_AGE_MS = 1000 * 60 * 60 * 24 * 180; // circa 6 mesi
  var gaLoaded = false;

  // Consent Mode v2: tutto negato di default (nessuno script Google viene caricato finché non c'è consenso)
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    analytics_storage: 'denied', functionality_storage: 'granted', security_storage: 'granted'
  });

  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!c || typeof c.analytics !== 'boolean' || !c.ts) return null;
      if (Date.now() - c.ts > MAX_AGE_MS) { localStorage.removeItem(KEY); return null; }
      return c;
    } catch (e) { return null; }
  }
  function save(analytics) {
    try { localStorage.setItem(KEY, JSON.stringify({ analytics: !!analytics, ts: Date.now(), v: 1 })); } catch (e) {}
    // pulizia chiavi del vecchio banner
    try { localStorage.removeItem('cookieConsent'); localStorage.removeItem('analyticsCookies'); } catch (e) {}
  }

  function loadGA() {
    if (gaLoaded) return;
    gaLoaded = true;
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { anonymize_ip: true });
  }

  function deleteGACookies() {
    var host = location.hostname;
    var domains = ['', host, '.' + host, '.' + host.replace(/^www\./, '')];
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (/^_ga/.test(name) || /^_gid/.test(name) || /^_gat/.test(name)) {
        domains.forEach(function (d) {
          document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
        });
      }
    });
  }

  function revoke() {
    window.gtag('consent', 'update', { analytics_storage: 'denied' });
    deleteGACookies();
    if (gaLoaded) { window['ga-disable-' + GA_ID] = true; }
  }

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text) e.textContent = text;
    return e;
  }

  var banner, modal, toggle, lastFocus;

  function buildBanner() {
    banner = el('div', { id: 'cookieBanner', 'class': 'cookie-banner', role: 'region', 'aria-label': 'Consenso cookie' });
    var content = el('div', { 'class': 'cookie-banner__content' });
    var text = el('div', { 'class': 'cookie-banner__text' });
    text.appendChild(el('h2', { 'class': 'cookie-banner__title' }, 'Cookie su questo sito'));
    var p = el('p');
    p.appendChild(document.createTextNode('Usiamo cookie tecnici necessari e, solo con il tuo consenso, cookie di analisi statistica (Google Analytics 4). Puoi accettare, rifiutare o scegliere. Dettagli nella '));
    var a = el('a', { href: '/cookie-policy.html' }, 'Cookie Policy');
    p.appendChild(a); p.appendChild(document.createTextNode('.'));
    text.appendChild(p);
    var actions = el('div', { 'class': 'cookie-banner__actions' });
    var acc = el('button', { type: 'button', 'class': 'cookie-btn cookie-btn--accept', 'data-consent': 'accept' }, 'Accetta');
    var rej = el('button', { type: 'button', 'class': 'cookie-btn cookie-btn--reject', 'data-consent': 'reject' }, 'Rifiuta');
    var pref = el('button', { type: 'button', 'class': 'cookie-btn cookie-btn--preferences', 'data-consent': 'prefs' }, 'Preferenze');
    actions.appendChild(rej); actions.appendChild(pref); actions.appendChild(acc);
    content.appendChild(text); content.appendChild(actions);
    banner.appendChild(content);
    document.body.appendChild(banner);
  }

  function buildModal() {
    modal = el('div', { id: 'cookiePreferencesModal', 'class': 'cookie-preferences-modal', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'cookiePrefsTitle' });
    var overlay = el('div', { 'class': 'cookie-preferences-modal__overlay', 'data-consent': 'close' });
    var dialog = el('div', { 'class': 'cookie-preferences-modal__dialog' });
    var close = el('button', { type: 'button', 'class': 'cookie-preferences-modal__close', 'aria-label': 'Chiudi', 'data-consent': 'close' }, '×');
    var c = el('div', { 'class': 'cookie-preferences-modal__content' });
    c.appendChild(el('h2', { id: 'cookiePrefsTitle' }, 'Preferenze cookie'));
    c.appendChild(el('p', null, 'Scegli quali cookie consentire. Puoi cambiare idea in qualsiasi momento dal link "Preferenze cookie" in fondo a ogni pagina.'));
    var opts = el('div', { 'class': 'cookie-options' });

    var o1 = el('div', { 'class': 'cookie-option' });
    var h1 = el('div', { 'class': 'cookie-option__header' });
    h1.appendChild(el('h3', null, 'Tecnici (sempre attivi)'));
    var l1 = el('label', { 'class': 'cookie-toggle' });
    var i1 = el('input', { type: 'checkbox', checked: 'checked', disabled: 'disabled', 'aria-label': 'Cookie tecnici, sempre attivi' });
    l1.appendChild(i1); l1.appendChild(el('span', { 'class': 'cookie-toggle__slider' }));
    h1.appendChild(l1); o1.appendChild(h1);
    o1.appendChild(el('p', null, 'Necessari al funzionamento del sito e a ricordare la tua scelta sui cookie (memoria locale del browser). Non richiedono consenso.'));

    var o2 = el('div', { 'class': 'cookie-option' });
    var h2 = el('div', { 'class': 'cookie-option__header' });
    h2.appendChild(el('h3', null, 'Analisi statistica (Google Analytics 4)'));
    var l2 = el('label', { 'class': 'cookie-toggle' });
    toggle = el('input', { type: 'checkbox', id: 'analyticsCookies', 'aria-label': 'Consenti cookie di analisi statistica' });
    l2.appendChild(toggle); l2.appendChild(el('span', { 'class': 'cookie-toggle__slider' }));
    h2.appendChild(l2); o2.appendChild(h2);
    o2.appendChild(el('p', null, 'Ci aiutano a capire in forma aggregata come viene usato il sito. Fornitore: Google Ireland Ltd. Attivi solo se li consenti.'));

    opts.appendChild(o1); opts.appendChild(o2); c.appendChild(opts);
    var acts = el('div', { 'class': 'cookie-preferences-modal__actions' });
    acts.appendChild(el('button', { type: 'button', 'class': 'cookie-btn cookie-btn--save', 'data-consent': 'save' }, 'Salva preferenze'));
    acts.appendChild(el('button', { type: 'button', 'class': 'cookie-btn cookie-btn--cancel', 'data-consent': 'close' }, 'Annulla'));
    c.appendChild(acts);
    dialog.appendChild(close); dialog.appendChild(c);
    modal.appendChild(overlay); modal.appendChild(dialog);
    document.body.appendChild(modal);
  }

  function showBanner() { banner.classList.add('cookie-banner--visible'); }
  function hideBanner() { banner.classList.remove('cookie-banner--visible'); }
  function openPrefs() {
    lastFocus = document.activeElement;
    var c = read(); toggle.checked = !!(c && c.analytics);
    modal.classList.add('cookie-preferences-modal--open');
    toggle.focus();
  }
  function closePrefs() {
    modal.classList.remove('cookie-preferences-modal--open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function apply(analytics) {
    save(analytics); hideBanner();
    if (analytics) loadGA(); else revoke();
  }

  function init() {
    buildBanner(); buildModal();
    document.addEventListener('click', function (e) {
      var t = e.target.closest('[data-consent],[data-cookie-prefs]');
      if (!t) return;
      if (t.hasAttribute('data-cookie-prefs')) { e.preventDefault(); openPrefs(); return; }
      switch (t.getAttribute('data-consent')) {
        case 'accept': apply(true); break;
        case 'reject': apply(false); break;
        case 'prefs': openPrefs(); break;
        case 'save': apply(toggle.checked); closePrefs(); break;
        case 'close': closePrefs(); break;
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('cookie-preferences-modal--open')) closePrefs();
    });
    var c = read();
    if (!c) showBanner();
    else if (c.analytics) loadGA();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
