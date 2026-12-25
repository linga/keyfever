// Nimmt eine Hörprobe eines Levels auf (WebM + Pegel-Messung als JSON).
// Aufruf: node tools/hoerprobe.mjs <level-id> <sekunden> <patzer-von> <patzer-bis> <ausgabe-ohne-endung>
// Beispiel: node tools/hoerprobe.mjs oben-woerter 58 50 51.5 hoerproben/disco
// MP3 daraus: ffmpeg -i hoerproben/disco.webm -b:a 192k hoerproben/disco.mp3
import { chromium } from '@playwright/test';
import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
const GAME = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
import fs from 'fs';
const [stageId, secs, missFrom, missTo, out] = process.argv.slice(2);
const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required'] });
const p = await (await b.newContext({ locale: 'de', viewport: { width: 1280, height: 720 } })).newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(GAME);
await p.evaluate(() => { const pr = { id: 'x', name: 'Test', emoji: '🦊', color: '#fff', stars: {}, best: {}, tempo: {}, keys: {}, latency: 0, plays: 0, advanced: true, seenHands: true }; DB.profiles = [pr]; DB.settings.practice = false; DB.settings.diff = 1; selectProfile(pr); initAudio(); });
await p.evaluate(() => {
  window.__chunks = []; const dest = AU.ctx.createMediaStreamDestination(); (AU.comp || AU.master).connect(dest);
  const rec = new MediaRecorder(dest.stream, { mimeType: 'audio/webm;codecs=opus', audioBitsPerSecond: 160000 });
  rec.ondataavailable = e => window.__chunks.push(e.data); rec.start(1000); window.__rec = rec;
  // Messung: Pegel und Schichten jede halbe Sekunde
  const an = AU.ctx.createAnalyser(); an.fftSize = 2048; (AU.comp || AU.master).connect(an); const buf = new Float32Array(2048);
  window.__meter = []; window.__mt = setInterval(() => { an.getFloatTimeDomainData(buf); let pk = 0, sq = 0; for (const v of buf) { pk = Math.max(pk, Math.abs(v)); sq += v * v; }
    window.__meter.push({ t: +(AU.ctx.currentTime).toFixed(1), rms: Math.sqrt(sq / buf.length), pk, combo: S ? S.combo : 0, L: S && S.layers ? Object.fromEntries(Object.entries(S.layers).map(([k, g]) => [k, +g.gain.value.toFixed(2)])) : null, f: S && S.mfilter ? Math.round(S.mfilter.frequency.value) : 0 }); }, 500);
});
await p.evaluate(id => startSong(STAGES.find(s => s.id === id)), stageId);
const t0 = Date.now(), ms = +secs * 1000;
while (Date.now() - t0 < ms) {
  await p.evaluate(([mf, mt]) => {
    if (state !== 'play') return;
    const tNow = AU.ctx.currentTime - S.startAudio - outLat();
    const missing = tNow > +mf && tNow < +mt;
    for (let i = S.hitIdx; i < S.notes.length; i++) { const n = S.notes[i]; if (n.t > tNow + 0.01) break; if (!n.judged && !missing && Math.random() < 0.985) pressKey(n.ch, codeOf(n.ch)); }
  }, [missFrom, missTo]);
  await p.waitForTimeout(10);
}
const res = await p.evaluate(async () => { clearInterval(window.__mt); window.__rec.stop(); await new Promise(r => setTimeout(r, 1200));
  const blob = new Blob(window.__chunks, { type: 'audio/webm' }); const ab = await blob.arrayBuffer(); return { b64: btoa(String.fromCharCode(...new Uint8Array(ab)).toString()), meter: window.__meter, counts: S.counts, bpm: S.bpm, bars: S.mainBars }; }).catch(async e => {
  // große Dateien stückweise
  return await p.evaluate(async () => { const blob = new Blob(window.__chunks, { type: 'audio/webm' }); const u8 = new Uint8Array(await blob.arrayBuffer()); let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode(...u8.subarray(i, i + 8192)); return { b64: btoa(s), meter: window.__meter, counts: S.counts, bpm: S.bpm, bars: S.mainBars }; });
});
fs.writeFileSync(out + '.webm', Buffer.from(res.b64, 'base64'));
fs.writeFileSync(out + '.json', JSON.stringify(res.meter));
const m = res.meter.filter(x => x.L);
const maxPk = Math.max(...m.map(x => x.pk)), avgRms = m.reduce((a, x) => a + x.rms, 0) / m.length;
console.log(`${stageId}: bpm ${res.bpm.toFixed(0)}, ${res.bars} Takte, Treffer ${JSON.stringify(res.counts)}, Spitze ${maxPk.toFixed(2)}, Ø RMS ${avgRms.toFixed(3)}, Fehler: ${errs.length ? errs : 'keine'}`);
for (const x of m.filter((_, i) => i % 6 === 0)) console.log(`  t=${x.t}s combo=${x.combo} filter=${x.f} pad=${x.L.pad} arp=${x.L.arp} counter=${x.L.counter} rms=${x.rms.toFixed(3)}`);
await b.close();
