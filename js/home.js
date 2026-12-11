/* Digitive — home: letture selezionate da /data/links.json (DOM sicuro, niente innerHTML con dati esterni) */
(function () {
  'use strict';
  var box = document.getElementById('curated-links');
  if (!box) return;
  fetch('/data/links.json', { cache: 'no-cache' })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (links) {
      box.textContent = '';
      if (!Array.isArray(links) || !links.length) { box.textContent = 'Nessuna lettura disponibile al momento.'; return; }
      var grid = document.createElement('div'); grid.className = 'curated-grid';
      links.forEach(function (l) {
        if (!/^https:\/\//.test(l.url || '')) return;
        var a = document.createElement('a');
        a.className = 'curated-card'; a.href = l.url; a.target = '_blank'; a.rel = 'noopener noreferrer';
        var fig = document.createElement('div'); fig.className = 'curated-card-image';
        var img = document.createElement('img');
        img.src = /^\/[^\/]/.test(l.image || '') ? l.image : '/img/og-digitive.jpg'; img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; img.width = 800; img.height = 480;
        fig.appendChild(img);
        var c = document.createElement('div'); c.className = 'curated-card-content';
        var h = document.createElement('h3'); h.textContent = l.title || '';
        var p = document.createElement('p'); p.textContent = l.description || '';
        c.appendChild(h); c.appendChild(p);
        a.appendChild(fig); a.appendChild(c); grid.appendChild(a);
      });
      box.appendChild(grid);
      if (window.dgReveal) window.dgReveal(grid.children);
    })
    .catch(function () { box.textContent = 'Nessuna lettura disponibile al momento.'; });
})();
