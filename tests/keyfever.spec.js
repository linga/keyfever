// Keyfever – Browsertests (Playwright)
// Starten:  npm install  →  npx playwright install chromium  →  npm test
const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const LANGS = ['de', 'en', 'fr', 'es'];
const LAYOUTS = ['de', 'ch', 'us', 'uk', 'fr', 'es'];

/* ---------- Hilfsfunktionen ---------- */

// Öffnet das Spiel mit Sprache, optional mit fertigem Spieler. Fängt alle Fehler im Browser ein.
async function openGame(page, { lang = 'de', profile = false, advanced = true, extra = {} } = {}) {
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await page.addInitScript(({ lang, profile, advanced, extra }) => {
    // System-Layout-Erkennung abschalten, damit Tests jedes Layout gezielt setzen können
    try { Object.defineProperty(Navigator.prototype, 'keyboard', { get: () => undefined, configurable: true }); } catch (e) { }
    if (!sessionStorage.getItem('kf-test-init')) {
      sessionStorage.setItem('kf-test-init', '1');
      const db = { profiles: [], cur: null, settings: { lang, vol: 0.5, diff: 0, practice: false } };
      if (profile) {
        db.profiles.push(Object.assign({ id: 'test', name: 'Testkind', emoji: '🦊', color: '#ff4fd8', stars: {}, best: {}, tempo: {}, keys: {}, latency: 0, plays: 0, advanced, seenHands: true }, extra));
        db.cur = 'test';
      }
      localStorage.setItem('keyfever-v1', JSON.stringify(db));
    }
  }, { lang, profile, advanced, extra });
  await page.goto('/index.html');
  await page.waitForFunction(() => typeof STAGES !== 'undefined' && typeof renderTitle === 'function');
  if (profile) await page.evaluate(() => selectProfile(DB.profiles[0]));
  return errors;
}

// Wartet auf den nächsten Dialog (alert/confirm). page.once zählt als Empfänger, sonst schließt Playwright ihn sofort.
function nextDialog(page) { return new Promise(res => page.once('dialog', res)); }

// Spielt das laufende Lied im Übungsmodus fehlerfrei durch (Tastendrücke wie von einer echten Tastatur)
async function autoPlay(page, { wrongEvery = 0, typeFold = false } = {}) {
  return page.evaluate(async ({ wrongEvery, typeFold }) => {
    let guard = 0, k = 0;
    while (state === 'play' && guard++ < 4000) {
      const n = S.notes[S.hitIdx]; if (!n) break;
      S.songTime = Math.max(S.songTime, n.t);
      let key = n.ch;
      if (wrongEvery && ++k % wrongEvery === 0) {
        const wrongKey = n.ch === 'x' ? 'y' : 'x';
        dispatchEvent(new KeyboardEvent('keydown', { key: wrongKey, code: codeOf(wrongKey) || '', bubbles: true }));
      }
      if (typeFold) key = key.normalize('NFD').replace(/[\u0300\u0301\u0302\u0308]/g, '').normalize('NFC'); // Akzentstrich vergessen, ñ bleibt ñ
      dispatchEvent(new KeyboardEvent('keydown', { key, code: codeOf(n.ch) || '', bubbles: true }));
      await new Promise(r => setTimeout(r, 0));
    }
    return { counts: { ...S.counts }, notes: S.notes.length };
  }, { wrongEvery, typeFold });
}

/* ---------- Start & Sprachen ---------- */

test.describe('Start und Sprachen', () => {
  for (const lang of LANGS) {
    test(`lädt fehlerfrei auf ${lang}`, async ({ page }) => {
      const errors = await openGame(page, { lang });
      await expect(page.locator('.logo')).toHaveText('KEYFEVER');
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      const tag = await page.locator('.tag').textContent();
      expect(tag.length).toBeGreaterThan(10);
      // keine unübersetzten Schlüssel auf dem Bildschirm
      const texts = await page.$$eval('[data-i18n]', els => els.map(e => [e.dataset.i18n, e.textContent]));
      for (const [key, txt] of texts) expect(txt, `Text für ${key}`).not.toBe(key);
      await expect(page.locator('.langpick').first()).toHaveValue(lang);
      expect(errors).toEqual([]);
    });
  }

  test('Sprachwahl bleibt nach Neuladen erhalten', async ({ page }) => {
    await openGame(page, { lang: 'de' });
    await page.locator('.langpick').first().selectOption('es');
    await expect(page.locator('.tag')).toContainText('Teclea');
    await page.reload();
    await page.waitForFunction(() => typeof STAGES !== 'undefined');
    await expect(page.locator('.tag')).toContainText('Teclea');
  });

  test('alle Sprachen haben dieselben Texte und Level', async ({ page }) => {
    await openGame(page);
    const missing = await page.evaluate(() => {
      const out = [];
      const en = LANGS.en;
      for (const k of LANG_ORDER) {
        const L = LANGS[k];
        for (const key of Object.keys(en.ui)) if (L.ui[key] === undefined) out.push(`${k}.ui.${key}`);
        for (const s of [...STAGES, CUSTOM_STAGE]) if (!L.stages[s.id]) out.push(`${k}.stages.${s.id}`);
        for (const f of ['nouns', 'other', 'proper', 'sentences', 'nums', 'twisters', 'long']) if (!L[f] || !L[f].length) out.push(`${k}.${f}`);
        if (L.fingers.length !== 8) out.push(`${k}.fingers`);
      }
      return out;
    });
    expect(missing).toEqual([]);
  });
});

/* ---------- Spieler ---------- */

test.describe('Spieler', () => {
  test('neuer Spieler sieht vor Level 1 die Fingerhaltung', async ({ page }) => {
    const errors = await openGame(page, { lang: 'de' });
    await page.fill('#pname', 'Kim');
    await page.click('#padd');
    await expect(page.locator('#scr-map')).toBeVisible();
    await page.locator('.stage:not(.special)').first().click();
    await expect(page.locator('#scr-hands')).toBeVisible();
    await page.click('#hGo');
    expect(await page.evaluate(() => [state, P.seenHands])).toEqual(['play', true]);
    // beim zweiten Mal kommt der Bildschirm nicht mehr
    await page.evaluate(() => quitSong());
    await page.locator('.stage:not(.special)').first().click();
    expect(await page.evaluate(() => state)).toBe('play');
    expect(errors).toEqual([]);
  });

  test('Kinder-Spieler: Level 2 ist zu, Profi-Spieler: alles offen', async ({ page }) => {
    await openGame(page, { profile: true, advanced: false });
    expect(await page.locator('.stage:not(.special).locked').count()).toBe(17);
    await page.evaluate(() => { P.advanced = true; renderMap(); });
    expect(await page.locator('.stage:not(.special).locked').count()).toBe(0);
    await expect(page.locator('.prohead')).toBeVisible();
  });

  test('Spieler löschen fragt nach', async ({ page }) => {
    await openGame(page, { profile: true });
    await page.evaluate(() => renderTitle());
    page.once('dialog', d => d.dismiss());
    await page.locator('.prof .del').first().click();
    expect(await page.evaluate(() => DB.profiles.length)).toBe(1);
    page.once('dialog', d => d.accept());
    await page.locator('.prof .del').first().click();
    expect(await page.evaluate(() => DB.profiles.length)).toBe(0);
  });
});

/* ---------- Level & Tastaturen ---------- */

test.describe('Level und Tastaturlayouts', () => {
  test('jedes Level erzeugt in jeder Sprache und auf jedem Layout nur tippbare Zeichen', async ({ page }) => {
    await openGame(page, { profile: true });
    const problems = await page.evaluate(({ langs, layouts }) => {
      const out = [];
      for (const lang of langs) {
        applyLang(lang);
        for (const lay of layouts) {
          setLayout(lay, null, 'Test'); loadWords();
          for (const s of [...STAGES, CUSTOM_STAGE]) {
            for (const diff of [0, 1, 2]) {
              const ch = buildChart(s, diff, s.bpm);
              if (s.mode !== 'custom' && ch.notes.length < 20) out.push(`${lang}/${lay}/${s.id}/${diff}: nur ${ch.notes.length} Noten`);
              for (const n of ch.notes) if (n.lane === null || n.lane === undefined) { out.push(`${lang}/${lay}/${s.id}: Zeichen „${n.ch}“ nicht tippbar`); break; }
              for (const n of ch.notes) if (n.ch !== ' ' && (n.midi < 40 || n.midi > 100)) { out.push(`${lang}/${lay}/${s.id}: Tonhöhe ${n.midi}`); break; }
            }
          }
        }
      }
      return out;
    }, { langs: LANGS, layouts: LAYOUTS });
    expect(problems).toEqual([]);
  });

  for (const lang of LANGS) {
    test(`alle 18 Level auf ${lang} fehlerfrei durchspielbar`, async ({ page }) => {
      test.setTimeout(300_000);
      const errors = await openGame(page, { lang, profile: true, extra: { } });
      await page.evaluate(() => { DB.settings.practice = true; });
      const ids = await page.evaluate(() => STAGES.map(s => s.id));
      for (const id of ids) {
        await page.evaluate(id => startSong(STAGES.find(s => s.id === id)), id);
        const r = await autoPlay(page);
        expect(r.counts.w, `${id}: falsche Tasten`).toBe(0);
        expect(r.counts.p + r.counts.g + r.counts.o, `${id}: Treffer`).toBe(r.notes);
        await page.evaluate(() => quitSong());
      }
      expect(errors).toEqual([]);
    });
  }

  test('Akzente: á zählt auch ohne tote Taste, é zählt für e', async ({ page }) => {
    await openGame(page, { lang: 'es', profile: true });
    await page.evaluate(() => { setLayout('es', null, 'Test'); loadWords(); DB.settings.practice = true; });
    // Spanische Wörter mit Akzent sind auf spanischer Tastatur dabei …
    const hasAccent = await page.evaluate(() => adaptList(WORDS).some(w => /[áéíóú]/.test(w)));
    expect(hasAccent).toBe(true);
    // … und werden auch ohne Akzent getippt als Treffer gewertet
    await page.evaluate(() => startSong(STAGES.find(s => s.id === 'alle')));
    const r = await autoPlay(page, { typeFold: true });
    expect(r.counts.w).toBe(0);
    // Auf US-Tastatur werden Akzente vereinfacht, wer trotzdem é tippt, trifft
    const ok = await page.evaluate(() => { setLayout('us', null, 'Test'); return [adapt('café'), sameKey('e', 'é')]; });
    expect(ok).toEqual(['cafe', true]);
  });

  test('Spanisch: ¡ und ¿ fallen auf fremden Tastaturen weg', async ({ page }) => {
    await openGame(page, { lang: 'es', profile: true });
    const r = await page.evaluate(() => {
      setLayout('us', null, 'Test'); const us = adapt('¿Dónde está?');
      setLayout('de', null, 'Test'); const de = adapt('¿Dónde está?');   // deutsche Tastatur: ´ ist eine tote Taste
      setLayout('es', null, 'Test'); const es = adapt('¿Dónde está?');
      return [us, de, es];
    });
    expect(r).toEqual(['Donde esta?', 'Dónde está?', '¿Dónde está?']);
  });
});

/* ---------- Spielmechanik & Musik ---------- */

test.describe('Spielmechanik und Musik', () => {
  test('falsche Tasten werden gezählt und unterbrechen die Combo', async ({ page }) => {
    await openGame(page, { profile: true });
    await page.evaluate(() => { DB.settings.practice = true; startSong(STAGES.find(s => s.id === 'alle')); });
    const r = await autoPlay(page, { wrongEvery: 10 });
    expect(r.counts.w).toBeGreaterThan(3);
    expect(r.counts.p).toBe(r.notes);
  });

  test('Musik-Schichten folgen der Combo, Fehler dämpfen die Musik', async ({ page }) => {
    await openGame(page, { profile: true });
    await page.evaluate(() => { DB.settings.practice = false; startSong(STAGES.find(s => s.id === 'alle')); });
    const layers = await page.evaluate(() => {
      const snap = () => ({ pad: S.layerT.pad, arp: S.layerT.arp, counter: S.layerT.counter });
      updateLayers(true);
      const start = snap();
      S.combo = 13; updateLayers(); const mid = snap();
      S.combo = 30; updateLayers(); const top = snap();
      const n = S.notes.find(x => !x.judged); miss(n);
      return { start, mid, top, after: snap() };
    });
    expect(layers.start).toEqual({ pad: 0.3, arp: 0, counter: 0 });
    expect(layers.mid).toEqual({ pad: 1, arp: 1, counter: 0 });
    expect(layers.top).toEqual({ pad: 1, arp: 1, counter: 0.9 });
    expect(layers.after).toEqual({ pad: 0.3, arp: 0, counter: 0 });
    await page.waitForTimeout(120);
    const f = await page.evaluate(() => S.mfilter.frequency.value);
    expect(f).toBeLessThan(5000);
  });

  test('Audio eines Liedes wird beim Wechsel und beim Beenden abgebaut', async ({ page }) => {
    await openGame(page, { profile: true });
    const r = await page.evaluate(async () => {
      startSong(STAGES[1]); const a = S;
      startSong(STAGES[2]); const b = S;
      quitSong();
      return { aReleased: !!a.released, bReleased: !!b.released, aOtherBus: a.bus !== b.bus };
    });
    expect(r).toEqual({ aReleased: true, bReleased: true, aOtherBus: true });
  });

  test('Langzeit: 12 Lieder hintereinander ohne Fehler, Spielstand bleibt klein', async ({ page }) => {
    test.setTimeout(180_000);
    const errors = await openGame(page, { profile: true });
    for (let i = 0; i < 12; i++) {
      await page.evaluate(i => { DB.settings.practice = false; startSong(STAGES[i % STAGES.length]); }, i);
      await page.evaluate(async () => {
        const jumpTo = t => { S.startAudio = AU.ctx.currentTime - outLat() - t; S.songTime = t; };
        for (const n of S.notes) { if (state !== 'play') break; if (!n.judged) { jumpTo(n.t); pressKey(n.ch, codeOf(n.ch)); } }
        jumpTo(S.endT + 0.5); for (let k = 0; k < 200 && state === 'play'; k++) await new Promise(r => setTimeout(r, 20));
      });
      if (i % 2) await page.evaluate(() => renderMap());
    }
    const r = await page.evaluate(() => ({ particles: S.particles.length, saveKB: JSON.stringify(localStorage).length / 1024, sprites: GLOW.size + GEMS.size }));
    expect(r.particles).toBeLessThanOrEqual(240);
    expect(r.saveKB).toBeLessThan(50);
    expect(r.sprites).toBeLessThan(40);
    expect(errors).toEqual([]);
  });

  test('jedes Level hat eine feste Melodie (gleich bei jedem Start)', async ({ page }) => {
    await openGame(page, { profile: true });
    const same = await page.evaluate(() => {
      const melody = s => { const ch = buildChart(s, 1, s.bpm); const m = {}; ch.notes.forEach(n => { if (n.ch !== ' ') m[n.beat] = n.midi; }); return m; };
      return STAGES.every(s => { const a = melody(s), b = melody(s); return Object.keys(a).filter(k => k in b).every(k => a[k] === b[k]); });
    });
    expect(same).toBe(true);
  });

  test('Lied läuft echt durch und zeigt das Ergebnis', async ({ page }) => {
    const errors = await openGame(page, { profile: true });
    await page.evaluate(() => { DB.settings.practice = false; DB.settings.diff = 0; startSong(STAGES[0]); });
    // bis zum Ende vorspulen: Spielzeit vorschieben und treffen
    // bis zum Ende vorspulen: die Audio-Uhr des Liedes zurückstellen und jede Note treffen
    await page.evaluate(async () => {
      const jumpTo = t => { S.startAudio = AU.ctx.currentTime - outLat() - t; S.songTime = t; };
      for (const n of S.notes) {
        if (state !== 'play') break;
        if (n.judged) continue;
        jumpTo(n.t); pressKey(n.ch, codeOf(n.ch));
        await new Promise(r => setTimeout(r, 0));
      }
      jumpTo(S.endT + 0.5);
      for (let i = 0; i < 200 && state === 'play'; i++) await new Promise(r => setTimeout(r, 20));
    });
    await expect(page.locator('#scr-result')).toBeVisible();
    await expect(page.locator('#rStars')).not.toBeEmpty();
    expect(await page.evaluate(() => P.stars[STAGES[0].id])).toBeGreaterThan(0);
    expect(errors).toEqual([]);
  });

  test('Esc pausiert, Fensterwechsel pausiert', async ({ page }) => {
    await openGame(page, { profile: true });
    await page.evaluate(() => startSong(STAGES[1]));
    await page.keyboard.press('Escape');
    await expect(page.locator('#scr-pause')).toBeVisible();
    await page.click('#pResume');
    await page.waitForFunction(() => state === 'play');
    await page.evaluate(() => dispatchEvent(new Event('blur')));
    expect(await page.evaluate(() => state)).toBe('pause');
  });
});

/* ---------- Sichern & Laden ---------- */

test.describe('Spielstände sichern und laden', () => {
  test('Sichern und auf leerem Gerät wieder laden', async ({ page }) => {
    await openGame(page, { profile: true, extra: { stars: { 'erste-schritte': 3, 'grund-links': 2 } } });
    await page.evaluate(() => { DB.settings.customWords = ['Bello', 'Pizza']; renderTitle(); });
    const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#bbackup')]);
    expect(dl.suggestedFilename()).toMatch(/^keyfever-\d{4}-\d{2}-\d{2}\.json$/);
    const file = fs.readFileSync(await dl.path());
    await page.evaluate(() => { DB.profiles = []; DB.settings.customWords = []; save(); renderTitle(); });
    const ask = nextDialog(page);
    // Datei als Inhalt übergeben (Pfade mit Umlauten mag setInputFiles nicht)
    await page.setInputFiles('#restorefile', { name: 'keyfever-save.json', mimeType: 'application/json', buffer: file });
    const confirmDlg = await ask; expect(confirmDlg.type()).toBe('confirm');
    const done = nextDialog(page); await confirmDlg.accept();
    const okDlg = await done; await okDlg.accept();
    await page.waitForFunction(() => DB.profiles.length === 1);
    const r = await page.evaluate(() => ({ stars: totalStars(DB.profiles[0]), words: DB.settings.customWords }));
    expect(r).toEqual({ stars: 5, words: ['Bello', 'Pizza'] });
  });

  test('falsche Datei wird abgelehnt und ändert nichts', async ({ page }) => {
    await openGame(page, { profile: true });
    const bad = { name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('{"hallo": "welt"}') };
    const dlgP = nextDialog(page);
    await page.setInputFiles('#restorefile', bad);
    const dlg = await dlgP; expect(dlg.type()).toBe('alert'); expect(dlg.message().length).toBeGreaterThan(5); await dlg.accept();
    expect(await page.evaluate(() => DB.profiles.length)).toBe(1);
  });
});

/* ---------- Darstellung ---------- */

test.describe('Darstellung', () => {
  for (const [w, h] of [[1024, 600], [1366, 768], [1920, 1080]]) {
    test(`kein Überlappen und kein seitliches Scrollen bei ${w}×${h}`, async ({ page }) => {
      await page.setViewportSize({ width: w, height: h });
      await openGame(page, { lang: 'fr' });
      await page.evaluate(() => {
        const em = ['🦊', '🐼', '🐸', '🦄', '🐯', '🐙', '🦖', '🐧'];
        DB.profiles = em.map((e, i) => ({ id: 'p' + i, name: 'Maximilian' + i, emoji: e, color: '#fff', stars: {}, best: {}, tempo: {}, keys: {}, latency: 0, plays: 0, advanced: true, seenHands: true }));
        renderTitle();
      });
      const overlap = await page.evaluate(() => {
        const a = document.querySelector('.newprof').getBoundingClientRect(), f = document.querySelector('.titlefoot').getBoundingClientRect();
        return a.bottom > f.top + 1;
      });
      expect(overlap).toBe(false);
      await page.evaluate(() => selectProfile(DB.profiles[0]));
      const scrollX = await page.evaluate(() => { const m = document.getElementById('scr-map'); return m.scrollWidth - m.clientWidth; });
      expect(scrollX).toBeLessThanOrEqual(1);
      for (const sel of ['#bhands', '#bwords', '#bkeys', '#bcalib']) {
        await page.click(sel);
        await page.keyboard.press('Escape');
        await expect(page.locator('#scr-map')).toBeVisible();
      }
    });
  }
});

/* ---------- App & offline ---------- */

test.describe('App und offline', () => {
  test('Manifest vollständig, alle Dateien vorhanden', async ({ page, request }) => {
    const man = await (await request.get('/manifest.webmanifest')).json();
    expect(man.name).toBe('Keyfever');
    expect(man.icons.some(i => i.sizes === '512x512')).toBe(true);
    for (const f of [...man.icons.map(i => i.src), ...man.screenshots.map(s => s.src)]) {
      expect((await request.get('/' + f)).status(), f).toBe(200);
    }
    const sw = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');
    const files = [...sw.matchAll(/'([^']+\.(?:html|js|png|webmanifest))'/g)].map(m => m[1]);
    for (const f of files) expect((await request.get('/' + f)).status(), f).toBe(200);
    // Versionsnummer im Spiel und im Offline-Speicher passen zusammen
    const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
    const v1 = html.match(/Humpert Games · v([\d.]+)/)[1], v2 = sw.match(/keyfever-([\d.]+)/)[1];
    expect(v1).toBe(v2);
  });

  test('läuft nach dem ersten Laden auch ohne Internet', async ({ page, context }) => {
    await openGame(page);
    await page.waitForFunction(() => navigator.serviceWorker.controller || navigator.serviceWorker.ready.then(() => true));
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.reload(); // jetzt ist der Service Worker zuständig
    await context.setOffline(true);
    await page.reload();
    await expect(page.locator('.logo')).toHaveText('KEYFEVER');
    expect(await page.evaluate(async () => (await fetch('privacy.html')).ok)).toBe(true);
  });

  test('Datenschutzseite: alle Sprachen, keine Platzhalter', async ({ page }) => {
    await page.goto('/privacy.html');
    for (const id of LANGS) await expect(page.locator('#' + id)).toBeVisible();
    expect(await page.content()).not.toMatch(/\[(VOR-|FULL NAME|EMAIL|E-MAIL|NOM|NOMBRE|CORREO)/);
  });
});
