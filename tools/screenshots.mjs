// Erzeugt die 16 Store-Screenshots (1366×768) neu.  Aufruf aus dem Repo-Ordner:  node tools/screenshots.mjs
import { chromium } from '@playwright/test';
import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const GAME = pathToFileURL(path.join(ROOT, 'index.html')).href;
const OUT = f => path.join(ROOT, 'screenshots', f);
const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
const names = { de: ['Lena', 'Papa', 'Oma'], en: ['Lily', 'Dad', 'Grandma'], fr: ['Léa', 'Papa', 'Mamie'], es: ['Lucía', 'Papá', 'Abuela'] };
for (const lang of ['de', 'en', 'fr', 'es']) {
  const ctx = await b.newContext({ locale: lang, viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(GAME);
  await p.evaluate(([lang, nm]) => {
    const mk = (name, emoji, color, n, adv) => { const st = {}; STAGES.slice(0, n).forEach((s, i) => st[s.id] = [3, 3, 2, 3, 2, 3, 1, 2][i % 8]);
      return { id: name, name, emoji, color, stars: st, best: { 'erste-schritte_0': 4820, 'grund-links_0': 6110, 'grundreihe_0': 9340, 'oben_0': 8770, 'oben-woerter_0': 10230, 'unten_0': 7450 }, tempo: { 'grund-links': 10, 'grundreihe': 5 }, keys: {}, latency: 0, plays: 12, advanced: adv, seenHands: true }; };
    DB.profiles = [mk(nm[0], '🦊', '#ff4fd8', 7, false), mk(nm[1], '🎸', '#19d3ff', 13, true), mk(nm[2], '🐢', '#2bff88', 3, false)];
    DB.settings.customWords = { de: ['Lena', 'Bello', 'Pizza', 'Fußball'], en: ['Lily', 'Buddy', 'Pizza', 'Football'], fr: ['Léa', 'Médor', 'Pizza', 'Foot'], es: ['Lucía', 'Toby', 'Pizza', 'Fútbol'] }[lang];
    DB.settings.lang = lang; applyLang(lang); renderTitle();
  }, [lang, names[lang]]);
  await p.waitForTimeout(400); await p.screenshot({ path: OUT(`${lang}-title.png`) });
  await p.evaluate(() => { selectProfile(DB.profiles[0]); });
  await p.waitForTimeout(300); await p.screenshot({ path: OUT(`${lang}-map.png`) });
  // Spielszene: Lied "Alle Buchstaben", automatisch gut gespielt
  await p.evaluate(() => { DB.settings.practice = false; DB.settings.diff = 1; startSong(STAGES.find(s => s.id === 'alle')); });
  const t0 = Date.now();
  while (Date.now() - t0 < 13000) {
    await p.evaluate(() => {
      if (state !== 'play') return;
      const tNow = AU.ctx.currentTime - S.startAudio - outLat();
      for (let i = S.hitIdx; i < S.notes.length; i++) { const n = S.notes[i]; if (n.t > tNow + 0.01) break; if (!n.judged && Math.random() < 0.97) pressKey(n.ch, codeOf(n.ch)); }
    });
    await p.waitForTimeout(12);
  }
  await p.evaluate(() => { activateTurbo(); });
  await p.waitForTimeout(350);
  await p.screenshot({ path: OUT(`${lang}-play.png`) });
  await p.evaluate(() => { S.maxCombo = Math.max(S.maxCombo, 63); finishSong(); });
  await p.waitForTimeout(1800); await p.screenshot({ path: OUT(`${lang}-result.png`) });
  console.log(lang, errs.length ? errs : 'ok');
  await ctx.close();
}
await b.close();
