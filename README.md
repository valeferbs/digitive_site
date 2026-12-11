# Digitive – sito web (www.digitive.it)

Sito statico (HTML/CSS/JS, nessun build) pubblicato come Static Site su Render dal branch `main`.

## Struttura

```
index.html            Home (offerte di lancio, servizi, metodo, blog)
offerte.html          Offerte e prezzi con perimetro, esclusioni, FAQ
contatti.html         Modulo di contatto (mailto: oppure backend via data-endpoint)
projects.html         Progetti
blog/                 Articoli (+ post-template.html, noindex)
privacy.html          Informativa privacy
cookie-policy.html    Cookie Policy
404.html              Pagina non trovata (servita automaticamente da Render)
css/style.css         Stili (font Roboto self-hosted in /fonts)
js/consent.js         Banner cookie + GA4 caricato SOLO dopo consenso
js/site.js            Menu mobile, anno nel footer
js/contact.js         Modulo contatti
js/home.js            Letture selezionate (data/links.json)
js/lottie-cards.js    Animazioni Lottie (js/vendor/lottie_light.min.js)
js/projects.js        Modale progetti
img/, static/img/     Immagini (WebP) e immagini Open Graph 1200×630
sitemap.xml, robots.txt
```

## Regole

- Nessuno script inline né attributi `onclick`: la Content-Security-Policy impostata su Render lo vieta.
  Nuovo JavaScript → file in `/js`.
- Ogni pagina nuova deve includere `/js/consent.js` e `/js/site.js` (banner cookie ovunque).
- Immagini: WebP, lato lungo max 1600 px, con `width`/`height` e `loading="lazy"` sotto la piega.
  Blog: `/static/img/NOME-480.webp` e `NOME-960.webp` con `srcset`.
- Immagini Open Graph: 1200×630 JPG; per forzare l'aggiornamento sui social cambiare nome al file.
- Aggiornare `sitemap.xml` (`<lastmod>`) quando si aggiunge o modifica una pagina.
- Nessun indirizzo civico sul sito: identità = Valentina Ferrari — Digitive, P.IVA 04318100981, Italia, info@digitive.it.

## Sviluppo locale

```bash
python3 -m http.server 8000
# apri http://localhost:8000
```
