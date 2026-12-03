# Sapperlot.org

Satiremagazin, Version 2.1.1. Die Website enthält 24 vollständige Geschichten, tagesabhängige redaktionelle Empfehlungen, 24 Satiremeldungen und interaktive Generatoren. Keine externe Frontend-Bibliothek.

## Deployment

Cloudflare Worker `wild-tooth-f53a`, Custom Domains `sapperlot.org` und `www.sapperlot.org`. ES-Modul `worker.js` importiert `index.html` als Textmodul. Beim direkten API-Upload müssen beide Module als Multipart-Teile übergeben werden (`worker.js`: application/javascript+module, `index.html`: text/plain). Der Worker stellt auch `/geschichte/<id>`, `/impressum`, `/datenschutz`, `/robots.txt`, `/sitemap.xml` und `/favicon.svg` bereit.

## Redaktion

Die Geschichten sind vollständig im HTML enthalten. Neue Geschichten benötigen eine eindeutige `data-id`, einen Titel, Teaser, SVG-Illustration und `.article-text`. Der Worker erkennt diese automatisch für Einzelansicht und Sitemap. Bücherlinks werden in `CONFIG.books` nachgetragen. Betreiber- und Datenschutzhinweise stehen im Worker; vollständige Anschrift, rechtlicher Status und genaue Hosting-Protokollierung müssen noch vom Betreiber überprüft werden.

## Hotfix 2.1.1

Frontend initialisation fixed: querySelectorAll for the story collection. Grant calculator is enabled only after event listeners are registered. Tests exercise full initialization, form submit at 0/50/100%, no navigation and reset using a simulated DOM.
