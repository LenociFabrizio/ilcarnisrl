# I.L. Carni SRL — Sito istituzionale

Sito web statico, multilingua e ottimizzato per la SEO di **I.L. Carni SRL**, azienda di lavorazione carni attiva dal 1971 a Modugno (Bari), specializzata in involtini pugliesi e carni ovine con distribuzione nazionale B2B.

Il progetto è una landing page single-page (con varianti per lingua) costruita senza framework front-end: solo HTML, JavaScript vanilla e Tailwind CSS compilato staticamente. Nessuna dipendenza a runtime, nessun JavaScript di terze parti, deploy su CDN.

---

## Stack tecnologico

| Ambito        | Tecnologia                                                        |
| ------------- | ----------------------------------------------------------------- |
| Markup        | HTML5 semantico                                                   |
| Stili         | Tailwind CSS 3 (compilato in CSS statico) + CSS custom            |
| Scripting     | JavaScript vanilla (ES5-compatibile, nessun framework)           |
| Dev server    | `live-server` (live reload su `localhost:3000`)                  |
| Build CSS     | Tailwind CLI                                                      |
| Hosting       | Vercel (CDN statica, clean URLs, header di sicurezza)            |

---

## Funzionalità principali

- **Tre lingue** — Italiano (default), Inglese e Spagnolo, ognuna su una pagina dedicata e collegate tra loro tramite `hreflang` per la SEO internazionale.
- **SEO ready** — meta tag completi, dati strutturati JSON-LD, Open Graph, Twitter Card, `sitemap.xml` e `robots.txt`.
- **Navigazione fluida** — smooth scroll verso le ancore con offset dinamico rispetto alla navbar sticky, evidenziazione automatica della sezione attiva.
- **Menu mobile** — pannello laterale accessibile (gestione `aria-expanded`, blocco scroll del body, chiusura con `Esc`).
- **Galleria con lightbox** — apertura immagini a schermo intero, chiusura con click esterno o tasto `Esc`.
- **Animazioni resilienti** — scroll reveal e contatori animati basati su `IntersectionObserver`, con fallback garantito se l'API non è disponibile.
- **Robustezza** — fallback per immagini non caricate, marquee in pausa quando fuori dallo schermo, rispetto di `prefers-reduced-motion`.
- **Performance & sicurezza** — CSS purgato (solo classi realmente usate), asset con cache immutabile, header HTTP di sicurezza configurati lato Vercel.

---

## Installazione e avvio locale

Requisiti: [Node.js](https://nodejs.org/) (incluso `npm`).

```bash
# 1. Installa le dipendenze di sviluppo
npm install

# 2. Avvia il server di sviluppo con live reload
npm start
```

Il sito si apre su **http://localhost:3000** e si ricarica automaticamente a ogni modifica dei file.

> Dopo aver rigenerato il CSS può servire un refresh forzato del browser: `Ctrl/Cmd + Shift + R`.

### Compilare il CSS di Tailwind

Il file `tailwind.css` è generato dal sorgente `src/tailwind-input.css`. Per rigenerarlo:

```bash
# Build una tantum (minificata)
npm run build:css

# Watch continuo durante lo sviluppo
npm run watch:css
```

---

## Configurazione

Il progetto non richiede variabili d'ambiente per funzionare in locale.

- **`tailwind.config.js`** — palette colori del brand, font (`Fraunces`, `Hanken Grotesk`) e file scansionati per il purge delle classi.
- **`vercel.json`** — clean URLs, header di sicurezza (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) e politiche di cache per gli asset statici.
- **`.gitignore`** — esclude `.vercel` e i file `.env*` dal versionamento.

> Tutti i file devono restare nella **stessa cartella**: il sito è pensato come server statico senza step di bundling che riorganizzi i percorsi.

---

## Struttura del progetto

```
.
├── index.html            # Pagina in Italiano (default)
├── en.html               # Pagina in Inglese
├── es.html               # Pagina in Spagnolo
├── styles.css            # Stili custom complementari a Tailwind
├── tailwind.css          # Output Tailwind compilato (generato)
├── script.js             # Interazioni: menu, scroll, lightbox, contatori
├── src/
│   └── tailwind-input.css # Sorgente Tailwind (direttive @tailwind)
├── images/               # Immagini del sito (formato .webp)
├── logo.png / logo.webp  # Logo aziendale
├── tailwind.config.js    # Configurazione Tailwind (tema, purge)
├── vercel.json           # Configurazione hosting Vercel
├── sitemap.xml           # Mappa del sito per i motori di ricerca
├── robots.txt            # Regole per i crawler
└── package.json          # Script npm e dipendenze di sviluppo
```

---

## Possibili sviluppi futuri

- Integrazione di un form di contatto con invio email o backend serverless.
- Estrazione dei contenuti testuali in file di traduzione per centralizzare la gestione multilingua.
- Ottimizzazione ulteriore delle immagini (formati `AVIF`, `srcset` responsive).
- Audit di accessibilità (WCAG) e test automatici di performance (Lighthouse CI).
- Catalogo prodotti dinamico o area riservata per i clienti B2B.

---

## Licenza

Questo progetto è distribuito sotto licenza **[Creative Commons Attribuzione – Non Commerciale 4.0 Internazionale (CC BY-NC 4.0)](https://creativecommons.org/licenses/by-nc/4.0/deed.it)**.

In sintesi, sei libero di:

- ✅ **Consultare, studiare e clonare** il codice.
- ✅ **Modificarlo e adattarlo** per scopi personali, didattici e di ricerca.
- ✅ **Contribuire** al progetto e ridistribuire le tue modifiche, mantenendo la stessa licenza e citando l'autore.

A condizione che:

- ❌ **Nessun uso commerciale diretto** senza autorizzazione scritta — è vietato rivendere il codice, includerlo in prodotti o servizi a pagamento o utilizzarlo a fini di lucro.
- 📝 **Attribuzione** — vanno sempre indicati l'autore originale e la fonte.

Per usi commerciali o licenze dedicate, contattare i titolari del progetto per un accordo esplicito.

> Nota: la clausola *Non Commerciale* rende questa licenza non pienamente conforme alla definizione OSI di "open source", ma garantisce comunque libertà di studio, modifica e contributo, restringendo il solo sfruttamento commerciale.
