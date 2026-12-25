# Keyfever im Microsoft Store veröffentlichen

Stand: 25.12.2026 · Diese Datei im Repo ist die maßgebliche Fassung.

## Überblick

Keyfever ist fertig gebaut und getestet. Es fehlen nur noch fünf Schritte, die du selbst machen musst, weil sie dein Konto, deinen Ausweis oder deine Zustimmung brauchen. Kosten: **0 €**. Zeitaufwand: etwa 1–2 Stunden plus Wartezeit auf Microsofts Prüfung.

Das Projekt liegt in `projekte\games\keyfever`. Das Original `tastenfieber` bleibt unverändert.

| Was | Stand |
| --- | --- |
| Spiel in 4 Sprachen (DE, EN, FR, ES), Sprache wird automatisch erkannt | fertig |
| Tastaturlayouts DE, CH, US, UK, FR, ES inkl. Akzenten über tote Tasten | fertig |
| Läuft offline, installierbar als App (Manifest, Service Worker, Icons) | fertig |
| Datenschutzseite in 4 Sprachen | fertig |
| 18 Level inkl. 5 Profi-Level, Fingerhaltung, Sichern/Laden, neue Musik (v1.2.0) | fertig |
| 16 Screenshots (1366 × 768) und Store-Texte in 4 Sprachen | fertig |
| 29 automatische Browsertests (laufen bei jedem Upload) | fertig |
| Spiel öffentlich ins Netz stellen (GitHub Pages) | erledigt: https://linga.github.io/keyfever/ |
| Microsoft-Entwicklerkonto (Ausweis + Selfie) | Schritt 3 |
| App-Paket erzeugen und einreichen | Schritte 4–5 |

## Schritt 1: Spiel auf GitHub Pages hochladen

Microsofts Werkzeug braucht eine öffentliche https-Adresse des Spiels. GitHub Pages ist dafür kostenlos. Danach läuft Keyfever auch einfach im Browser auf jedem Gerät.

- [ ] Auf [github.com](https://github.com) ein kostenloses Konto anlegen. Dein Benutzername steht später in der Adresse, also am besten etwas wie `humpert-games`.
- [ ] Oben rechts **+ → New repository**. Name: `keyfever`, Sichtbarkeit: **Public**, dann **Create repository**.
- [ ] Auf der leeren Seite **uploading an existing file** anklicken und den **Inhalt** von `projekte\games\keyfever` ins Fenster ziehen (alle Dateien und die Ordner `icons` und `screenshots`, nicht den Ordner selbst). Unten **Commit changes**.
- [ ] **Settings → Pages**: bei *Source* **Deploy from a branch**, Branch **main**, Ordner **/ (root)**, **Save**.
- [ ] Nach ein bis zwei Minuten läuft das Spiel unter `https://linga.github.io/keyfever/`. In Edge öffnen und einmal kurz spielen.

Prüfen: In Edge erscheint rechts in der Adressleiste ein Symbol **App installieren**. Ist es da, ist alles richtig eingerichtet.

## Schritt 2: Datenschutzseite ausfüllen

Die Datenschutzseite ist fertig, es fehlen nur dein Name und eine Kontakt-E-Mail. Am besten machst du das vor dem Hochladen in Schritt 1. Wenn es danach passiert, lädst du die Datei einfach noch einmal hoch.

- [ ] `privacy.html` mit einem Texteditor öffnen und alle Platzhalter in eckigen Klammern ersetzen: `[VOR- UND NACHNAME]`, `[E-MAIL-ADRESSE]` und die entsprechenden Platzhalter im englischen, französischen und spanischen Teil.
- [ ] Tipp: eine eigene E-Mail-Adresse nur für die Spiele anlegen, z. B. `humpert.games@…`. Sie steht öffentlich auf der Seite.
- [ ] Die Adresse der Seite merken: `https://linga.github.io/keyfever/privacy.html`. Die brauchst du in Schritt 5.

Hinweis: Das ist ein sorgfältiger Entwurf, aber keine Rechtsberatung.

## Schritt 3: Microsoft-Entwicklerkonto anlegen und Namen reservieren

Das Einzelkonto für den Microsoft Store ist kostenlos. Dafür prüft Microsoft deine Identität mit Ausweis und Selfie.

- [ ] [storedeveloper.microsoft.com](https://storedeveloper.microsoft.com) öffnen → **Get started for free** → **Individual developer**.
- [ ] Mit einem persönlichen Microsoft-Konto anmelden (Outlook/Hotmail o. ä.).
- [ ] Ausweis fotografieren und Selfie machen, wenn danach gefragt wird.
- [ ] Als Anzeigename (Publisher display name) z. B. **Humpert Games** wählen. Er steht im Store unter dem Spiel.
- [ ] Im [Partner Center](https://partner.microsoft.com/dashboard/apps-and-games/overview): **Apps and games → + New product → Game**, Name **Keyfever** reservieren. Klappt das nicht, ist der Name im Store schon vergeben. Dann eine Variante wie *Keyfever – Typing Rhythm* nehmen.
- [ ] Unter **Product management → Product Identity** drei Werte kopieren und aufheben: **Package ID**, **Publisher ID**, **Publisher display name**.

Wichtig: Als Einzelperson mit einer **kostenlosen** App ohne Werbung und Käufe bist du kein „Händler“. Deine Adresse wird also nicht öffentlich angezeigt. Bei einer Frage nach dem *Trader status* wählst du entsprechend „nicht Händler“.

## Schritt 4: App-Paket mit PWABuilder erzeugen

PWABuilder ist Microsofts kostenloses Werkzeug. Es macht aus der Spiel-Adresse ein Store-Paket (MSIX). Am Spiel selbst ändert sich dabei nichts.

- [ ] [pwabuilder.com](https://www.pwabuilder.com) öffnen, die Adresse `https://linga.github.io/keyfever/` eintragen und **Start** drücken. Der Bericht sollte Manifest, Service Worker und Icons grün zeigen.
- [ ] **Package For Stores → Windows → Generate Package**.
- [ ] In den Optionen die drei Werte aus Schritt 3 eintragen: Package ID, Publisher ID, Publisher display name. App-Version: `1.0.0`.
- [ ] Die ZIP-Datei herunterladen und entpacken. Darin liegen das Store-Paket (`.msixbundle`) und ein Testpaket (`.sideload`) mit Installationsanleitung.
- [ ] Optional, aber empfohlen: das Testpaket nach der beiliegenden Anleitung installieren und Keyfever einmal als App starten.

Nicht verwechseln: In den Store kommt nur das `.msixbundle`. Das `.sideload`-Paket lehnt das Partner Center ab.

## Schritt 5: Einreichung im Partner Center

Im Partner Center bei Keyfever auf **Start your submission** klicken und die Bereiche der Reihe nach ausfüllen.

| Bereich | Was du einträgst |
| --- | --- |
| Pricing and availability | Preis **Free**, Märkte: alle, Sichtbarkeit: öffentlich |
| Properties | Kategorie **Games**, passende Unterkategorie (z. B. Educational oder Family & kids, je nach Angebot). Frage nach personenbezogenen Daten: **Nein**. Datenschutz-URL aus Schritt 2 trotzdem eintragen. Website: https://linga.github.io/keyfever/, Support-Kontakt: humpertgames@proton.me |
| Age ratings | IARC-Fragebogen: keine Gewalt, keine Online-Interaktion zwischen Nutzern, kein Teilen von Standort oder Daten, keine Käufe, keine Werbung. Ergebnis sollte etwa USK 0 / PEGI 3 sein |
| Packages | Das `.msixbundle` aus Schritt 4 hochladen. Fragt Microsoft nach dem Grund für *runFullTrust*: `Needed for PWA Hosted App model, created by pwabuilder.com` |
| Store listings | Für jede Sprache (Deutsch, Englisch, Französisch, Spanisch) Beschreibung, Funktionen und Suchbegriffe aus dem nächsten Abschnitt einfügen. Screenshots aus `keyfever\screenshots` hochladen, jeweils die vier Bilder der Sprache (`de-…`, `en-…`, `fr-…`, `es-…`) |
| Submission options | Alles auf Standard lassen. Bei *Notes for certification*: „Typing game for kids and families. No account, no ads, no data collection. Works offline. Keyboard required.“ |

- [ ] Alle Bereiche ausgefüllt
- [ ] **Submit to the Store** gedrückt
- [ ] Prüfung abwarten (meist wenige Tage). Bei Ablehnung steht im Partner Center der Grund. Den einfach hier einfügen und mich fragen.

## Store-Texte zum Kopieren

Jede Sprache hat einen eigenen Store-Eintrag. Die Texte gibt es auch als Datei `STORE-TEXTE.md` im Projektordner.

### Deutsch

**Beschreibung**

Keyfever ist ein buntes Tipp-Rhythmusspiel für die ganze Familie. Buchstaben, Wörter, Zahlen und Satzzeichen fliegen im Takt der Musik heran. Wer sie im richtigen Moment tippt, spielt die Melodie selbst und lernt ganz nebenbei das 10-Finger-Schreiben.

Jede Bahn gehört zu einem Finger, die Tastatur unten zeigt, welcher Finger dran ist. 13 Stufen führen von den ersten Tasten F und J bis zum Endboss, danach warten 5 Profi-Level mit Sonderzeichen, Wortriesen und Zungenbrechern. Die Musik entsteht live und passt sich deinem Tippen an. Schwache Tasten kommen automatisch öfter dran.

Für mehrere Spieler mit eigenen Sternen und Rekorden. Eigene Familienwörter wie Namen und Haustiere bekommen ein eigenes Level. Keine Werbung, keine Käufe, kein Konto, keine Datensammlung. Funktioniert offline. Eine Tastatur wird benötigt.

**Funktionen**

- 18 Stufen: von F und J bis zum Endboss, dazu 5 Profi-Level
- Musik im Takt, die Melodie entsteht aus deinen Treffern
- Fingerfarben und Tastatur-Hilfe für das 10-Finger-System
- Drei Schwierigkeitsgrade und ein Übungsmodus ohne Zeitdruck
- Mehrere Spieler, Sterne, Rekorde und eine Tasten-Auswertung
- Deutsch, Englisch, Französisch und Spanisch, passt sich dem Tastaturlayout an

**Suchbegriffe:** Tippen lernen, 10-Finger-Schreiben, Tastatur, Rhythmusspiel, Lernspiel, Kinder, Familie

### English

**Description**

Keyfever is a colourful typing rhythm game for the whole family. Letters, words, numbers and punctuation fly towards you to the beat of the music. Hit them at the right moment and you play the melody yourself, learning touch typing along the way.

Every lane belongs to a finger, and the keyboard at the bottom shows which finger to use. 13 levels take you from your first keys, F and J, all the way to the final boss, followed by 5 pro levels with symbols, word giants and tongue twisters. The music is made live and follows your typing. Keys you find tricky come up more often.

Play with several players, each with their own stars and high scores. Add your own family words, like names and pets, for a personal level. No ads, no purchases, no account, no data collection. Works offline. A keyboard is required.

**Features**

- 18 levels: from F and J to the final boss, plus 5 pro levels
- Music to the beat, with a melody made from your hits
- Finger colours and an on-screen keyboard guide for touch typing
- Three difficulty levels and a practice mode with no time pressure
- Multiple players, stars, high scores and a key heat map
- English, German, French and Spanish, adapts to your keyboard layout

**Search terms:** typing, touch typing, keyboard, rhythm game, learning game, kids, family

### Français

**Description**

Keyfever est un jeu de rythme coloré pour apprendre à taper au clavier, pour toute la famille. Lettres, mots, chiffres et signes de ponctuation arrivent au rythme de la musique. Tape-les au bon moment : tu joues toi-même la mélodie et tu apprends la frappe à dix doigts sans t’en rendre compte.

Chaque couloir correspond à un doigt, et le clavier en bas montre quel doigt utiliser. 13 niveaux mènent des premières touches F et J jusqu’au boss final, puis 5 niveaux pro avec symboles, mots géants et virelangues. La musique est créée en direct et suit ta frappe. Les touches difficiles reviennent plus souvent.

Plusieurs joueurs, chacun avec ses étoiles et ses records. Ajoutez vos propres mots de famille, comme les prénoms et les animaux, pour un niveau perso. Sans publicité, sans achat, sans compte, sans collecte de données. Fonctionne hors ligne. Un clavier est nécessaire.

**Fonctionnalités**

- 18 niveaux : de F et J jusqu’au boss final, plus 5 niveaux pro
- Musique en rythme, la mélodie naît de tes frappes
- Couleurs des doigts et clavier d’aide pour taper à dix doigts
- Trois niveaux de difficulté et un mode entraînement sans chrono
- Plusieurs joueurs, étoiles, records et carte de tes touches
- Français, anglais, allemand et espagnol, s’adapte à ton clavier (AZERTY compris)

**Mots-clés :** dactylographie, taper au clavier, dix doigts, jeu de rythme, jeu éducatif, enfants, famille

### Español

**Descripción**

Keyfever es un colorido juego de ritmo para aprender mecanografía en familia. Letras, palabras, números y signos de puntuación llegan al ritmo de la música. Si los tecleas en el momento justo, tú mismo tocas la melodía y aprendes a escribir con diez dedos casi sin darte cuenta.

Cada carril corresponde a un dedo y el teclado de abajo muestra qué dedo usar. 13 niveles te llevan desde las primeras teclas, F y J, hasta el jefe final, y después llegan 5 niveles pro con símbolos, palabras gigantes y trabalenguas. La música se crea en directo y sigue tu ritmo. Las teclas que más cuestan salen más a menudo.

Varios jugadores, cada uno con sus estrellas y récords. Añadid vuestras propias palabras de familia, como nombres y mascotas, para un nivel personal. Sin anuncios, sin compras, sin cuenta y sin recogida de datos. Funciona sin conexión. Se necesita un teclado.

**Características**

- 18 niveles: de F y J hasta el jefe final, más 5 niveles pro
- Música al ritmo, la melodía nace de tus aciertos
- Colores por dedo y teclado guía para escribir con diez dedos
- Tres niveles de dificultad y un modo práctica sin prisas
- Varios jugadores, estrellas, récords y mapa de tus teclas
- Español, inglés, alemán y francés, se adapta a tu teclado (con Ñ)

**Términos de búsqueda:** mecanografía, teclear, diez dedos, juego de ritmo, juego educativo, niños, familia

## Updates später veröffentlichen

Änderungen am Spiel kommen ohne neue Einreichung bei allen an, weil die Store-App das Spiel von deiner GitHub-Pages-Adresse lädt.

1. Spiel in `projekte\games\keyfever` ändern und im Browser testen.
2. In `sw.js` die Zeile `VERSION = 'keyfever-1.0.0'` hochzählen, z. B. auf `1.0.1`. Sonst behalten installierte Apps die alte Version im Speicher.
3. Die geänderten Dateien auf GitHub hochladen (**Add file → Upload files**, gleiche Namen überschreiben).
4. Die App holt sich das Update beim nächsten Start im Hintergrund und zeigt es beim übernächsten Start.

Nur wenn sich Name, Icon oder Store-Texte ändern, ist eine neue Einreichung im Partner Center nötig.
