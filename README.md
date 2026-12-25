# Keyfever

Die internationale Version von **Tastenfieber**: ein Tipp-Rhythmusspiel für die ganze Familie, jetzt auf Deutsch, Englisch, Französisch und Spanisch und als installierbare App für den Microsoft Store.

## Starten
- **Zum Ausprobieren:** `index.html` doppelt anklicken. Es läuft im Browser, ohne Installation.
- **Als App:** Wenn das Spiel auf GitHub Pages liegt, in Edge die Adresse öffnen und rechts in der Adressleiste auf *App installieren* klicken. Ab dann läuft es auch offline.

## Was gegenüber Tastenfieber neu ist
- **4 Sprachen.** Die Sprache wird beim ersten Start vom System übernommen und lässt sich unten auf dem Startbildschirm oder auf der Levelkarte (🌐) umstellen. Oberfläche, Stufen, Wortlisten, Sätze und Zahlen gibt es in jeder Sprache.
- **Spanisches Tastaturlayout** (mit Ñ, ¡ und ¿) zusätzlich zu Deutsch, Schweiz, US, UK und Französisch.
- **Akzente über tote Tasten:** Auf Tastaturen mit ´ ` ^ ¨ kommen auch Wörter wie *plátano*, *prêts* oder *Café* dran (erst ´, dann a). Fehlt ein Zeichen auf der Tastatur, wird es automatisch vereinfacht (é → e). Wer trotzdem den Akzent tippt, bekommt den Treffer.
- **Stufe 10 je nach Sprache:** Ä Ö Ü ß (DE), Tricky letters Q X Z J (EN), É È À Ç (FR), La Ñ (ES).
- **Stufe 9 „Große Buchstaben“** nutzt in allen Sprachen zusätzlich Namen, Städte und Länder.
- **Offline-fähig** (Service Worker) und installierbar (Web-App-Manifest, Icons).
- **Fingerhaltung:** Vor dem allerersten Level zeigt ein Bild, wo die Finger liegen (später über ✋ auf der Karte).
- **5 Profi-Level** nach dem Endboss: Sonderzeichen-Sturm, Wortriesen, Zungenbrecher, Tempo-Sprint und Großmeister.
- **Spielstände sichern und laden** (Startbildschirm unten), z. B. für einen neuen PC. Beim Laden bleiben vorhandene Spieler erhalten.
- Kleiner Fehler behoben: Im Übungsmodus konnte ein sehr schneller Doppelanschlag eine Taste doppelt zählen.

Spielstände liegen unter dem Schlüssel `keyfever-v1` und sind getrennt von Tastenfieber.

## Dateien
| Datei | Inhalt |
|---|---|
| `index.html` | das Spiel (Grafik, Musik, Spiellogik) |
| `i18n.js` | alle Texte und Wortlisten der vier Sprachen |
| `manifest.webmanifest` | App-Beschreibung für Browser und Store |
| `sw.js` | Offline-Speicher. **Bei jedem Update `VERSION` hochzählen!** |
| `privacy.html` | Datenschutzerklärung (vor dem Hochladen Name und E-Mail eintragen) |
| `icons/` | App-Icons |
| `screenshots/` | Store-Screenshots, 1366 × 768, je 4 pro Sprache |
| `STORE-TEXTE.md` | Beschreibungen, Funktionen und Suchbegriffe für den Store |
| `store/icon-1024.png` | großes Icon für den Store-Eintrag |
| `docs/VEROEFFENTLICHEN.md` | Schritt-für-Schritt-Anleitung für den Microsoft Store |
| `tests/` | automatische Browsertests (Playwright) |
| `tools/make-icons.py` | erzeugt alle Icons neu (`pip install cairocffi`) |
| `tools/screenshots.mjs` | erzeugt die 16 Store-Screenshots neu (`node tools/screenshots.mjs`) |
| `tools/hoerprobe.mjs` | nimmt eine Hörprobe eines Levels auf |

## Neue Sprache hinzufügen
In `i18n.js` einen Sprachblock (z. B. `en`) kopieren, Kürzel ändern (z. B. `it`), alle Texte und Wortlisten übersetzen und das Kürzel in `LANG_ORDER` eintragen. Fehlende Texte fallen automatisch auf Englisch zurück.

## Veröffentlichen
Schritt für Schritt in `docs/VEROEFFENTLICHEN.md` (GitHub Pages → Microsoft-Konto → PWABuilder → Partner Center).

**Das Repo ist die maßgebliche Quelle.** Änderungen immer hier machen. Der Ordner `projekte\games\keyfever` auf dem PC sollte ein Klon dieses Repos sein (`git clone https://github.com/linga/keyfever`) und per `git pull` aktualisiert werden.

## Musik (ab v1.2.0)
- **Die Musik wächst mit:** Schlagzeug und Bass laufen immer. Ab 4 Treffern in Folge werden die Akkorde voll, ab 12 kommt ein Arpeggio dazu, ab 25 eine Gegenmelodie. Im Turbo spielt alles. Ein Fehler macht die Musik kurz dumpf, die Schichten bauen sich danach neu auf.
- **Liedaufbau:** Strophe und Refrain wechseln alle 8 Takte. Vor dem Refrain gibt es einen Aufbau mit Trommelwirbel und Rauschen, im Refrain sind Bass, Akkorde und Arpeggio heller und schneller.
- **Eigene Melodie pro Level:** Die Töne beim Treffen folgen einem festen Motiv pro Level, mit eigener Antwort im Refrain. Wer gut trifft, spielt die Melodie.
- **Instrumente je Stil:** Chill (E-Piano, Marimba), Pop, Disco (Streicher), Rock (verzerrter Lead, Powerchords), Funk (Clavinet), Boss. Dazu Hall und ein Begrenzer gegen Übersteuern.

## Tests
Automatische Browsertests mit [Playwright](https://playwright.dev) (`tests/keyfever.spec.js`). Sie prüfen alle Sprachen, alle 18 Level auf allen 6 Tastaturlayouts, das Durchspielen jedes Levels, Akzente und tote Tasten, Musik-Schichten, Sichern und Laden, die Darstellung in drei Fenstergrößen, den Offline-Betrieb und die Datenschutzseite.

Auf GitHub laufen sie bei jedem Upload automatisch (Reiter **Actions**). Auf dem eigenen PC (Node.js nötig):

```
npm install
npx playwright install chromium
npm test
```
