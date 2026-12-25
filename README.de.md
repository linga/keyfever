# Keyfever

[English](README.md) · **Deutsch** · [Français](README.fr.md) · [Español](README.es.md)

**Ein buntes Tipp-Rhythmusspiel für die ganze Familie.** Buchstaben, Wörter, Zahlen und Satzzeichen fliegen im Takt heran. Wer sie im richtigen Moment trifft, spielt die Melodie selbst und lernt ganz nebenbei das 10-Finger-Schreiben.

Keyfever gibt es auf Deutsch, Englisch, Französisch und Spanisch. Es läuft in jedem aktuellen Browser und lässt sich als Offline-App installieren (Microsoft Store über PWA).

▶ **Spielen:** https://linga.github.io/keyfever/

Ein Spiel von Humpert Games, die internationale Version unseres Familienspiels *Tastenfieber*.

## Funktionen
- **18 Level:** Von den ersten zwei Tasten (F und J) bis zum Endboss. Danach kommen 5 Profi-Level: Sonderzeichen-Sturm, Wortriesen, Zungenbrecher, Tempo-Sprint und Großmeister.
- **Fingerführung:** Jede Bahn gehört zu einem Finger. Die Tastatur auf dem Bildschirm zeigt die nächste Taste und den passenden Finger. Vor dem allerersten Level zeigt ein Bild, wo die Finger liegen. Später findest du es über ✋ auf der Karte.
- **Vier Sprachen:** Oberfläche, Level, Wortlisten, Sätze, Zungenbrecher und Zahlen gibt es in jeder Sprache. Die Sprache wird automatisch erkannt und lässt sich auf dem Startbildschirm oder auf der Karte umstellen (🌐).
- **Sechs Tastaturlayouts:** Deutsch, Schweiz, US, UK, Französisch (AZERTY) und Spanisch. Wo der Browser es erlaubt, wird das Layout des Systems automatisch erkannt.
- **Akzente und tote Tasten:** Auf Tastaturen mit ´ ` ^ ¨ kommen auch Wörter wie *plátano*, *prêts* oder *Café* mit Akzent dran (erst ´, dann a). Zeichen, die es auf der Tastatur nicht gibt, werden automatisch vereinfacht (é → e). Wer den Akzent trotzdem tippt, bekommt den Treffer.
- **Passt sich an:** Schwierige Tasten kommen öfter dran, und das Tempo richtet sich danach, wie gut man spielt.
- **Familienfreundlich:**
  - mehrere Spieler mit eigenen Sternen und Rekorden
  - ein leichter Modus, in dem man nicht verlieren kann
  - ein Übungsmodus ohne Zeitdruck
  - ein Level für eure eigenen Familienwörter (Namen, Haustiere, Lieblingsessen)
- **Spielstände sichern und laden** als Datei (Startbildschirm unten), z. B. für einen neuen PC. Beim Laden bleiben vorhandene Spieler erhalten.
- **Keine Werbung, keine Käufe, kein Konto, keine Datensammlung.** Alles bleibt auf dem Gerät.

## Musik
Die Musik entsteht live im Browser (Web Audio API). Es gibt keine Audiodateien.
- **Sie wächst mit der Trefferserie:** Schlagzeug und Bass laufen immer. Ab 4 Treffern in Folge werden die Akkorde voll, ab 12 kommt ein Arpeggio dazu, ab 25 eine Gegenmelodie. Im Turbo spielt alles. Ein Fehler macht die Musik kurz dumpf, danach bauen sich die Schichten neu auf.
- **Liedaufbau:** Strophe und Refrain wechseln alle 8 Takte. Vor jedem Refrain gibt es einen Aufbau mit Trommelwirbel und ansteigendem Rauschen.
- **Eine Melodie pro Level:** Die Töne beim Treffen folgen einem festen Motiv pro Level, mit eigener Antwort im Refrain. Wer gut spielt, spielt die Melodie.
- **Instrumente je Stil:** Chill (E-Piano, Marimba), Pop, Disco (Streicher), Rock (verzerrter Lead, Powerchords), Funk (Clavinet) und Boss. Dazu kommen Hall und ein Begrenzer gegen Übersteuern.

## Leistung
- Leuchteffekte verzichten auf das teure Canvas-`shadowBlur`. Stattdessen gibt es weiche, halbtransparente Konturen und Leuchtbilder, die nur einmal vorgezeichnet werden.
- Die Bildschirm-Tastatur wird als Bild zwischengespeichert. Neu gezeichnet werden nur die gerade aktiven Tasten.
- Die Edelsteine werden pro Farbe vorgezeichnet, und die Zahl der Partikel ist begrenzt.
- **Automatische Qualität:** Ruckelt es beim Spielen eine Weile, schaltet das Spiel einmalig auf normale Auflösung (statt bis zu 2× auf hochauflösenden Bildschirmen) und spart einige Effekte ein.

## Lokal starten
`index.html` doppelt anklicken, dann läuft das Spiel ohne Installation im Browser. Für die Offline-App (Service Worker) muss das Spiel über `https://` oder von `localhost` kommen, zum Beispiel so:

```
npm install
npm start          # http://localhost:4173
```

## Tests
Automatische Browsertests mit [Playwright](https://playwright.dev) in `tests/keyfever.spec.js` (29 Tests). Sie prüfen:
- alle vier Sprachen und alle 18 Level auf allen sechs Tastaturlayouts
- das Durchspielen jedes Levels
- Akzente und tote Tasten
- die Musik-Schichten
- Sichern und Laden der Spielstände
- die Darstellung in drei Fenstergrößen
- den Offline-Betrieb und die Datenschutzseite

Auf GitHub laufen sie bei jedem Upload und jedem Pull Request automatisch (Reiter **Actions**). Auf dem eigenen PC (Node.js nötig):

```
npm install
npx playwright install chromium
npm test
```

## Dateien
| Pfad | Inhalt |
|---|---|
| `index.html` | das Spiel (Grafik, Musik, Spiellogik) |
| `i18n.js` | alle Texte und Wortlisten der vier Sprachen |
| `manifest.webmanifest` | App-Beschreibung für Browser und Store |
| `sw.js` | Offline-Speicher. **Bei jedem Update `VERSION` hochzählen.** Sie muss zur Version auf dem Startbildschirm passen, ein Test prüft das |
| `privacy.html` | Datenschutzerklärung in vier Sprachen |
| `icons/` | App-Icons |
| `screenshots/` | Store-Screenshots, 1366 × 768, je vier pro Sprache |
| `store/icon-1024.png` | großes Icon für den Store-Eintrag |
| `STORE-TEXTE.md` | Store-Beschreibungen, Funktionen und Suchbegriffe in vier Sprachen |
| `docs/VEROEFFENTLICHEN.md` | Schritt-für-Schritt-Anleitung für den Microsoft Store |
| `tests/` | Browsertests (Playwright) |
| `tools/make-icons.py` | erzeugt alle Icons neu (`pip install cairocffi`) |
| `tools/screenshots.mjs` | erzeugt die 16 Store-Screenshots neu (`node tools/screenshots.mjs`) |
| `tools/hoerprobe.mjs` | nimmt eine Hörprobe eines Levels auf |

Die Spielstände liegen im Browser unter dem Schlüssel `keyfever-v1`.

## Neue Sprache hinzufügen
1. In `i18n.js` einen Sprachblock kopieren (z. B. `en`) und das Kürzel ändern (z. B. `it`).
2. Alle Texte und Wortlisten übersetzen.
3. Das Kürzel in `LANG_ORDER` eintragen.

Fehlende Texte fallen automatisch auf Englisch zurück. Ein Test prüft, dass jede Sprache alle Texte hat.

## Veröffentlichen
Die Schritt-für-Schritt-Anleitung steht in `docs/VEROEFFENTLICHEN.md`: GitHub Pages → Microsoft-Entwicklerkonto → PWABuilder → Partner Center.

**Dieses Repo ist die maßgebliche Quelle.** Änderungen immer hier machen. Lokale Kopien sollten Klone sein (`git clone https://github.com/linga/keyfever`), die per `git pull` aktuell gehalten werden.

## Kontakt
Humpert Games · humpertgames@proton.me · [Datenschutz](https://linga.github.io/keyfever/privacy.html)
