# I.L. Carni SRL - sito (IT/EN/ES)

Server statico, niente build. Tutti i file devono stare nella STESSA cartella.

## Avvio
    npm install
    npm start

Si apre su http://localhost:3000 e si ricarica quando modifichi i file.
Refresh forzato dopo aggiornamenti: Ctrl/Cmd + Shift + R.

## Lingue
- index.html  ->  Italiano  (predefinito)
- en.html     ->  English
- es.html     ->  Español

Il selettore di lingua sta in alto a destra (top-bar). Le pagine sono
collegate tra loro con tag <link rel="alternate" hreflang>, per SEO.

## File (devono restare tutti insieme nella stessa cartella)
    index.html        Italiano
    en.html           English
    es.html           Español
    styles.css
    script.js
    logo.webp
    logo.png
    package.json
