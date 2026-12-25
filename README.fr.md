# Keyfever

[English](README.md) · [Deutsch](README.de.md) · **Français** · [Español](README.es.md)

**Un jeu de rythme coloré pour apprendre à taper au clavier, pour toute la famille.** Lettres, mots, chiffres et signes de ponctuation arrivent en rythme. Tape-les au bon moment : tu joues toi-même la mélodie et tu apprends la frappe à dix doigts sans t’en rendre compte.

Disponible en allemand, anglais, français et espagnol. Fonctionne dans tout navigateur récent et s’installe comme application hors ligne (Microsoft Store via PWA).

▶ **Jouer :** https://linga.github.io/keyfever/

Un jeu de Humpert Games. Keyfever est la version internationale de notre jeu familial *Tastenfieber*.

## Fonctionnalités
- **18 niveaux :** des deux premières touches (F et J) jusqu’au boss final, puis 5 niveaux pro : tempête de symboles, mots géants, virelangues, sprint express et grand maître.
- **Guidage des doigts :** chaque couloir correspond à un doigt. Le clavier à l’écran montre la prochaine touche et le doigt à utiliser. Avant le tout premier niveau, une image montre où placer les doigts (accessible ensuite via ✋ sur la carte).
- **Quatre langues :** interface, niveaux, listes de mots, phrases, virelangues et nombres sont traduits. La langue est détectée automatiquement et se change sur l’écran d’accueil ou sur la carte (🌐).
- **Six dispositions de clavier :** allemand, suisse, US, UK, français (AZERTY) et espagnol. Quand le navigateur le permet, la disposition du système est détectée automatiquement.
- **Accents et touches mortes :** sur les claviers avec ´ ` ^ ¨, des mots comme *plátano*, *prêts* ou *café* gardent leurs accents (tape ´, puis a). Les caractères absents du clavier sont simplifiés automatiquement (é → e), et taper l’accent quand même compte comme une réussite.
- **Adaptatif :** les touches difficiles reviennent plus souvent, et le tempo s’adapte à ton niveau.
- **Pensé pour les familles :** plusieurs joueurs avec leurs propres étoiles et records, un mode facile où l’on ne peut pas perdre, un mode entraînement sans chrono et un niveau pour vos propres mots de famille (prénoms, animaux, plats préférés).
- **Sauvegarder et charger** sa progression dans un fichier (en bas de l’écran d’accueil), par exemple pour changer d’ordinateur. Les joueurs existants sont conservés au chargement.
- **Sans publicité, sans achat, sans compte, sans collecte de données.** Tout reste sur l’appareil.

## Musique
La musique est synthétisée en direct dans le navigateur (Web Audio API), sans aucun fichier audio.
- **Elle grandit avec ta série :** la batterie et la basse jouent toujours. Après 4 réussites d’affilée, les accords se remplissent. À 12, un arpège arrive. À 25, une contre-mélodie. En mode turbo, tout joue. Une erreur étouffe brièvement la musique, puis les couches se reconstruisent.
- **Structure :** couplet et refrain alternent toutes les 8 mesures, avec une montée (roulement de caisse claire et souffle montant) avant chaque refrain.
- **Une mélodie par niveau :** les notes jouées suivent un motif fixe propre à chaque niveau, avec sa réponse dans le refrain. Si tu joues bien, tu joues l’air.
- **Instruments selon le style :** chill (piano électrique, marimba), pop, disco (cordes), rock (lead saturé, power chords), funk (clavinet) et boss. Avec réverbération et limiteur contre la saturation.

## Performances
- Les effets lumineux n’utilisent pas le coûteux `shadowBlur` du canvas, mais des contours translucides doux et des halos dessinés une seule fois.
- Le clavier à l’écran est mis en cache sous forme d’image. Seules les touches actives sont redessinées.
- Les gemmes sont pré-dessinées par couleur, et le nombre de particules est limité.
- **Qualité automatique :** si l’image saccade un moment pendant le jeu, le jeu passe une fois en résolution normale (au lieu de jusqu’à 2× sur les écrans haute définition) et allège certains effets.

## Lancer en local
Double-clique sur `index.html` : le jeu tourne dans le navigateur sans installation. Pour l’application hors ligne (service worker), le jeu doit être servi en `https://` ou depuis `localhost`, par exemple :

```
npm install
npm start          # http://localhost:4173
```

## Tests
Tests automatisés dans le navigateur avec [Playwright](https://playwright.dev) dans `tests/keyfever.spec.js` (31 tests). Ils couvrent :
- les quatre langues et les 18 niveaux sur les six dispositions de clavier
- le jeu complet de chaque niveau
- les accents et les touches mortes
- les couches musicales
- la sauvegarde et le chargement
- l’affichage dans trois tailles de fenêtre
- le mode hors ligne et la page de confidentialité

Ils s’exécutent automatiquement sur GitHub à chaque envoi et à chaque pull request (onglet **Actions**). En local (Node.js requis) :

```
npm install
npx playwright install chromium
npm test
```

## Fichiers
| Chemin | Contenu |
|---|---|
| `index.html` | le jeu (graphismes, musique, logique) |
| `i18n.js` | tous les textes et listes de mots des quatre langues |
| `manifest.webmanifest` | description de l’application pour les navigateurs et le store |
| `sw.js` | cache hors ligne. **Incrémenter `VERSION` à chaque mise à jour.** Elle doit correspondre à la version affichée sur l’écran d’accueil, un test le vérifie |
| `privacy.html` | politique de confidentialité en quatre langues |
| `icons/` | icônes de l’application |
| `screenshots/` | captures pour le store, 1366 × 768, quatre par langue |
| `store/icon-1024.png` | grande icône pour la fiche du store |
| `STORE-TEXTE.md` | descriptions, fonctionnalités et mots-clés du store en quatre langues |
| `docs/VEROEFFENTLICHEN.md` | guide de publication pas à pas pour le Microsoft Store (en allemand) |
| `tests/` | tests navigateur (Playwright) |
| `tools/make-icons.py` | régénère toutes les icônes (`pip install cairocffi`) |
| `tools/screenshots.mjs` | régénère les 16 captures du store (`node tools/screenshots.mjs`) |
| `tools/hoerprobe.mjs` | enregistre un extrait audio d’un niveau |

Les données des joueurs sont stockées dans le navigateur sous la clé `keyfever-v1`.

## Ajouter une langue
1. Dans `i18n.js`, copier un bloc de langue (par ex. `en`) et changer son code (par ex. `it`).
2. Traduire tous les textes et listes de mots.
3. Ajouter le code à `LANG_ORDER`.

Les textes manquants retombent automatiquement sur l’anglais, et un test vérifie que chaque langue possède toutes les clés.

## Publication
Guide pas à pas dans `docs/VEROEFFENTLICHEN.md` : GitHub Pages → compte développeur Microsoft → PWABuilder → Partner Center.

**Ce dépôt est la source de référence.** Toujours faire les modifications ici. Les copies locales doivent être des clones (`git clone https://github.com/linga/keyfever`), tenus à jour avec `git pull`.

## Contact
Humpert Games · humpertgames@proton.me · [Confidentialité](https://linga.github.io/keyfever/privacy.html#fr)
