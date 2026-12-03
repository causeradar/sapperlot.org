# Sapperlot.org

Version 3.1 — illustriertes Magazin mit modernem Lesemodus. 32 Geschichten (24 unverändert, 8 neu in der Serie Herr Pichler & Frau Huber), 24 Satiremeldungen, Tagesempfehlung, Grant-O-Meter, Ausredenbehörde, Tageshoroskop, PNG-Spruchkarten, Merkliste und optionale lokale Lesemarkierungen. RSS und Sitemap. Alle bisherigen Inhalte und Funktionen bleiben erhalten.

Satiremagazin, Version 2.1.1. Die Website enthält 24 vollständige Geschichten, tagesabhängige redaktionelle Empfehlungen, 24 Satiremeldungen und interaktive Generatoren. Keine externe Frontend-Bibliothek.

## Deployment

Cloudflare Worker `wild-tooth-f53a`, Custom Domains `sapperlot.org` und `www.sapperlot.org`. ES-Modul `worker.js` importiert `index.html` als Textmodul. Beim direkten API-Upload müssen beide Module als Multipart-Teile übergeben werden (`worker.js`: application/javascript+module, `index.html`: text/plain). Der Worker stellt auch `/geschichte/<id>`, `/impressum`, `/datenschutz`, `/robots.txt`, `/sitemap.xml` und `/favicon.svg` bereit.

## Redaktion

Die Geschichten sind vollständig im HTML enthalten. Neue Geschichten benötigen eine eindeutige `data-id`, einen Titel, Teaser, SVG-Illustration und `.article-text`. Der Worker erkennt diese automatisch für Einzelansicht und Sitemap. Bücherlinks werden in `CONFIG.books` nachgetragen. Betreiber- und Datenschutzhinweise stehen im Worker; vollständige Anschrift, rechtlicher Status und genaue Hosting-Protokollierung müssen noch vom Betreiber überprüft werden.

## Hotfix 2.1.1

Frontend initialisation fixed: querySelectorAll for the story collection. Grant calculator is enabled only after event listeners are registered. Tests exercise full initialization, form submit at 0/50/100%, no navigation and reset using a simulated DOM.

## Version 3.0

Moderne, textorientierte Gestaltung ohne Comic-Kachelraster. Die ursprünglichen Illustrationen bleiben in den einzelnen Geschichten erhalten. 42 simulierte HTTP-Tests, vollständige Frontend-Initialisierung mit Mock-DOM, Grant 0/50/100 %, Reset, Ausreden, Horoskop und Ungelesen-Filter geprüft. PNG-Export implementiert, visueller Browser-Livetest noch offen.

## Version 3.1

Hybridgestaltung aus Version 2 und 3: kompakter Serifenschriftzug mit Ausrufezeichen, warme Papierfarben, ursprüngliche Titelillustration, redaktionelle Vorschaubilder, acht neue eigenständige SVG-Illustrationen für Pichler & Huber, Schnellzugriff zu den interaktiven Rubriken. Alle 32 Geschichten bytegenau im Text erhalten, bestehende Routen und Funktionen unverändert. 42 simulierte HTTP-Tests und erneute Frontend-Initialisierungstests erfolgreich; lokale Layoutvorschau anhand des bisherigen HTML, öffentlicher Browser-Livetest aus der Umgebung nicht möglich.

## Version 3.2

Unterhaltung zuerst: 36 Wuchteln, Österreich-Quiz (16 Fragen, 5 pro Runde), Alltags-Bingo (24 Situationen), 8 wechselnde redaktionelle Wochenpost-Ausgaben. 32 Geschichten unverändert. Newsletter-Anfrage und Redaktionskontakt via POST /api/kontakt mit nativem Formular und optionalem Inline-Ergebnis. Serverseitige Bindings MAIL (send_email, restricted destination), MAIL_FROM, MAIL_TO, MAIL_RATE, MAIL_GLOBAL; keine Empfängeradresse im Repository oder Frontend. Keine automatische Aufnahme in Verteiler, persönliche Bestätigung erforderlich. Origin-Prüfung, Honeypot, doppelte Rate Limits, Validierung und Größenbegrenzung. 43 simulierte HTTP-Routen, 14 Mailtests inkl. vier simulierten erfolgreichen Zustellungen, keine echte Mail gesendet. Reale Mailzustellung separat prüfen.

## Version 3.3

Redaktioneller Feinschliff: gemeinsamer, kompakter Einstieg mit Titelgeschichte und Tageswuchtel, bebilderte Mini-Stories, eigener Streifen für redaktionelle Empfehlungen, mobil reduzierte Navigation mit Mehr-Menü, abgestimmte Papierfarben und klare Abstände. Alle 32 Geschichten, Formulare und fünf JavaScript-Blöcke exakt unverändert; Worker nur Versionsnummer. 43 simulierte Routentests bestanden. Repräsentativer Layoutentwurf in Chromium bei sechs Viewport-Breiten (360, 390, 768, 1024, 1280, 1440) ohne horizontalen Überlauf getestet; öffentliches Live-Rendering und reale Mailzustellung separat prüfen.

## Version 3.4

Visuelle Rückkehr zur großzügigen Gestaltung von Version 3.2, ohne neue Verdichtung. Desktop-Layout und Inhalt exakt wie 3.2 (außer Versionsnummer); einziges funktionales Layout-Extra ist das mobile Mehr-Menü aus 3.3. Alle Geschichten, Formulare und Skripte unverändert. Worker-Logik unverändert. 43 simulierte HTTP-Routentests erfolgreich; öffentlicher Browser-Livetest und tatsächliche Mailzustellung nicht erneut verifiziert.
