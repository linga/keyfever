# Keyfever

[English](README.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · **Español**

**Un colorido juego de ritmo para aprender mecanografía en familia.** Letras, palabras, números y signos de puntuación llegan al ritmo de la música. Si los tecleas en el momento justo, tú mismo tocas la melodía y aprendes a escribir con diez dedos casi sin darte cuenta.

Disponible en alemán, inglés, francés y español. Funciona en cualquier navegador actual y se instala como aplicación sin conexión (Microsoft Store mediante PWA).

▶ **Jugar:** https://linga.github.io/keyfever/

Un juego de Humpert Games. Keyfever es la versión internacional de nuestro juego familiar *Tastenfieber*.

## Funciones
- **18 niveles:** desde las dos primeras teclas (F y J) hasta el jefe final, y después 5 niveles pro: tormenta de símbolos, palabras gigantes, trabalenguas, sprint veloz y gran maestro.
- **Guía de dedos:** cada carril corresponde a un dedo. El teclado en pantalla muestra la siguiente tecla y qué dedo usar. Antes del primer nivel, una imagen muestra dónde colocar los dedos (después, con ✋ en el mapa).
- **Cuatro idiomas:** interfaz, niveles, listas de palabras, frases, trabalenguas y números están traducidos. El idioma se detecta automáticamente y se cambia en la pantalla de inicio o en el mapa (🌐).
- **Seis distribuciones de teclado:** alemán, suizo, EE. UU., Reino Unido, francés (AZERTY) y español. Cuando el navegador lo permite, la distribución del sistema se detecta automáticamente.
- **Acentos y teclas muertas:** en teclados con ´ ` ^ ¨, palabras como *plátano*, *prêts* o *café* aparecen con su acento (pulsa ´ y luego a). Los caracteres que no tiene el teclado se simplifican automáticamente (é → e), y teclear el acento igualmente cuenta como acierto.
- **Se adapta:** las teclas que más cuestan salen más a menudo, y el tempo se ajusta a cómo juegas.
- **Pensado para familias:** varios jugadores con sus propias estrellas y récords, un modo fácil en el que no se puede perder, un modo práctica sin prisas y un nivel para vuestras propias palabras de familia (nombres, mascotas, comida favorita).
- **Guardar y cargar partidas** en un archivo (abajo en la pantalla de inicio), por ejemplo al cambiar de ordenador. Al cargar, los jugadores existentes se mantienen.
- **Sin anuncios, sin compras, sin cuenta y sin recogida de datos.** Todo se queda en el dispositivo.

## Música
La música se sintetiza en directo en el navegador (Web Audio API), sin archivos de audio.
- **Crece con tu racha:** la batería y el bajo suenan siempre. Tras 4 aciertos seguidos se llenan los acordes. A los 12 entra un arpegio. A los 25, una contramelodía. En modo turbo suena todo. Un fallo apaga la música un momento, y después las capas vuelven a crecer.
- **Estructura:** estrofa y estribillo se alternan cada 8 compases, con una subida (redoble de caja y ruido ascendente) antes de cada estribillo.
- **Una melodía por nivel:** las notas que tocas siguen un motivo fijo propio de cada nivel, con su respuesta en el estribillo. Si juegas bien, tocas la canción.
- **Instrumentos según el estilo:** chill (piano eléctrico, marimba), pop, disco (cuerdas), rock (lead distorsionado, power chords), funk (clavinet) y jefe final. Con reverberación y un limitador contra la saturación.

## Rendimiento
- Los efectos de brillo no usan el costoso `shadowBlur` del canvas, sino contornos translúcidos suaves y halos que se dibujan una sola vez.
- El teclado en pantalla se guarda como imagen. Solo se redibujan las teclas activas.
- Las gemas se predibujan por color, y el número de partículas está limitado.
- **Calidad automática:** si la imagen va a tirones un rato durante el juego, el juego pasa una vez a resolución normal (en lugar de hasta 2× en pantallas de alta resolución) y reduce algunos efectos.

## Ejecutar en local
Haz doble clic en `index.html` y el juego funciona en el navegador sin instalación. Para la aplicación sin conexión (service worker), el juego debe servirse por `https://` o desde `localhost`, por ejemplo:

```
npm install
npm start          # http://localhost:4173
```

## Pruebas
Pruebas automáticas en el navegador con [Playwright](https://playwright.dev) en `tests/keyfever.spec.js` (29 pruebas). Comprueban:
- los cuatro idiomas y los 18 niveles en las seis distribuciones de teclado
- jugar cada nivel de principio a fin
- acentos y teclas muertas
- las capas de la música
- guardar y cargar partidas
- la visualización en tres tamaños de ventana
- el modo sin conexión y la página de privacidad

Se ejecutan automáticamente en GitHub con cada subida y cada pull request (pestaña **Actions**). En local (se necesita Node.js):

```
npm install
npx playwright install chromium
npm test
```

## Archivos
| Ruta | Contenido |
|---|---|
| `index.html` | el juego (gráficos, música, lógica) |
| `i18n.js` | todos los textos y listas de palabras de los cuatro idiomas |
| `manifest.webmanifest` | descripción de la aplicación para navegadores y la tienda |
| `sw.js` | caché sin conexión. **Subir `VERSION` en cada actualización.** Debe coincidir con la versión de la pantalla de inicio, y una prueba lo comprueba |
| `privacy.html` | política de privacidad en cuatro idiomas |
| `icons/` | iconos de la aplicación |
| `screenshots/` | capturas para la tienda, 1366 × 768, cuatro por idioma |
| `store/icon-1024.png` | icono grande para la ficha de la tienda |
| `STORE-TEXTE.md` | descripciones, características y términos de búsqueda de la tienda en cuatro idiomas |
| `docs/VEROEFFENTLICHEN.md` | guía paso a paso para publicar en la Microsoft Store (en alemán) |
| `tests/` | pruebas de navegador (Playwright) |
| `tools/make-icons.py` | regenera todos los iconos (`pip install cairocffi`) |
| `tools/screenshots.mjs` | regenera las 16 capturas de la tienda (`node tools/screenshots.mjs`) |
| `tools/hoerprobe.mjs` | graba una muestra de audio de un nivel |

Los datos de los jugadores se guardan en el navegador con la clave `keyfever-v1`.

## Añadir un idioma
1. En `i18n.js`, copia un bloque de idioma (p. ej. `en`) y cambia su código (p. ej. `it`).
2. Traduce todos los textos y listas de palabras.
3. Añade el código a `LANG_ORDER`.

Los textos que falten se muestran en inglés, y una prueba comprueba que cada idioma tiene todas las claves.

## Publicar
Guía paso a paso en `docs/VEROEFFENTLICHEN.md`: GitHub Pages → cuenta de desarrollador de Microsoft → PWABuilder → Partner Center.

**Este repositorio es la fuente de referencia.** Haz siempre los cambios aquí. Las copias locales deben ser clones (`git clone https://github.com/linga/keyfever`) actualizados con `git pull`.

## Contacto
Humpert Games · humpertgames@proton.me · [Privacidad](https://linga.github.io/keyfever/privacy.html#es)
