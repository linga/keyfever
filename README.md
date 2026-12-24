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

## Neue Sprache hinzufügen
In `i18n.js` einen Sprachblock (z. B. `en`) kopieren, Kürzel ändern (z. B. `it`), alle Texte und Wortlisten übersetzen und das Kürzel in `LANG_ORDER` eintragen. Fehlende Texte fallen automatisch auf Englisch zurück.

## Veröffentlichen
Die Schritt-für-Schritt-Anleitung (GitHub Pages → Microsoft-Konto → PWABuilder → Partner Center) liegt als Dokument „Keyfever im Microsoft Store veröffentlichen“ in Claude.
