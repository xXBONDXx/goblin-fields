/* The web page that shows off the costume packs (it2, 2026-12-27: "build a page that showcases the packs you can buy and make it accessible from the server page").
     node tools/packs-page/make.mjs      (after npm run build; needs Playwright)
   opens the built game, turns every pack's figure round once and writes site/packs/: index.html (from page.html here) and one picture sheet a pack.
   Names, prices, texts, glows and effects all come from src/ui/costume-shop.js, so run this again whenever that changes. npm run build:server copies site/packs into
   dist/server/packs, so on it2's server it is /goblin-fields/packs/. It only shows: nothing can be bought on it until it2 decides how the shop opens */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(HERE, '..', '..'), OUT = path.join(ROOT, 'site', 'packs');
const N = 30, COLS = 6; // pictures a turn, and how many in a row on the sheet
const b = await chromium.launch(), p = await b.newPage();
p.on('pageerror', e => { console.error(e.message); process.exitCode = 1; });
await p.goto(pathToFileURL(path.join(ROOT, 'index.html')).href); await p.waitForFunction(() => typeof CSH !== 'undefined' && typeof FENL !== 'undefined'); await p.waitForTimeout(1500);
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const n = await p.evaluate(() => CSH.length), packs = []; let kb = 0;
for (let k = 0; k < n; k++) {
  const r = await p.evaluate(({ k, N, COLS }) => {
    const c = CSH[k], u = c.su ? 6 : 5, W = c.su ? 72 : 56, FW = W * u, FH = 68 * u, AX = W / 2 * u, AY = 58 * u; // u = pixels to one of the game's units; the feet stand at (AX, AY)
    const L = [{ sex: 0, skin: 1, hair: 1, hc: 2 }, { sex: 0, skin: 2, hair: 2, hc: 1 }, { sex: 1, skin: 0, hair: 2, hc: 3 }, { sex: 0, skin: 1, hair: 1, hc: 0 }, { sex: 1, skin: 1, hair: 2, hc: 4 }, { sex: 0, skin: 2, hair: 1, hc: 0 }, { sex: 1, skin: 2, hair: 2, hc: 1 }, { sex: 1, skin: 0, hair: 2, hc: 2 }, { sex: 0, skin: 1, hair: 1, hc: 1 }][k % 9];
    const F = csZ(hum3(csSpec(Object.assign({ shirt: 0, legs: 5, body: 0 }, L), k), pose3(8))), cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = FW * COLS; cv.height = FH * Math.ceil(N / COLS);
    const c0 = CP3, s0 = SP3, l0 = LT3.slice(); CP3 = Math.cos(FENP); SP3 = Math.sin(FENP); FENL.forEach((v, i) => LT3[i] = v); let cut = false;
    try { for (let i = 0; i < N; i++) { const q = pic3(F, i * Math.PI * 2 / N, u, 2, false), x = (i % COLS) * FW + AX - q.ax, y = Math.floor(i / COLS) * FH + AY - q.ay; if (AX - q.ax < 0 || AX - q.ax + q.w > FW || AY - q.ay < 0 || AY - q.ay + q.h > FH) cut = [AX - q.ax, AX - q.ax + q.w - FW, AY - q.ay, AY - q.ay + q.h - FH].join(); g.drawImage(q.cv, 0, 0, q.w, q.h, x, y, q.w, q.h); } }
    finally { CP3 = c0; SP3 = s0; l0.forEach((v, i) => LT3[i] = v); }
    return { cut, img: cv.toDataURL('image/webp', .86), d: { n: c.n, p: csM(c.p), d: c.d, su: c.su ? 1 : 0, u, w: W, fx: CSLUX[k]({}).fx } };
  }, { k, N, COLS });
  if (r.cut) { console.error('pack ' + k + ' does not fit its picture: ' + r.cut); process.exitCode = 1; }
  const buf = Buffer.from(r.img.split(',')[1], 'base64'), f = r.d.n.toLowerCase().replace(/[^a-z]+/g, '-') + '.webp'; fs.writeFileSync(path.join(OUT, f), buf); kb += buf.length / 1024; packs.push(Object.assign(r.d, { f }));
}
/* thumb.webp: the Supporter Pack from the front with its glow, for the link on the server's front page */
const th = await p.evaluate(() => { const k = CSH.findIndex(c => c.su), F = csZ(hum3(csSpec({ sex: 0, skin: 1, hair: 1, hc: 2, shirt: 0, legs: 5, body: 0 }, k), pose3(8))), c0 = CP3, s0 = SP3, l0 = LT3.slice(), cv = document.createElement('canvas'); CP3 = Math.cos(FENP); SP3 = Math.sin(FENP); FENL.forEach((v, i) => LT3[i] = v);
  let q; try { q = pic3(F, 0, 4, 2, false); } finally { CP3 = c0; SP3 = s0; l0.forEach((v, i) => LT3[i] = v); }
  cv.width = q.w + 48; cv.height = q.h + 48; const keep = ctx; ctx = cv.getContext("2d"); const R = csRim(q, 2, 4), f = R.f; try { ctx.drawImage(R.cv, 24 - R.m / f, 24 - R.m / f, R.cv.width / f, R.cv.height / f); ctx.drawImage(q.cv, 0, 0, q.w, q.h, 24, 24, q.w, q.h); } finally { ctx = keep; } return cv.toDataURL('image/webp', .88); });
fs.writeFileSync(path.join(OUT, 'thumb.webp'), Buffer.from(th.split(',')[1], 'base64'));
const fx = await p.evaluate(() => csFx.toString()); await b.close();
const page = fs.readFileSync(path.join(HERE, 'page.html'), 'utf8').replace('/*@@PACKS@@*/', () => JSON.stringify(packs)).replace('/*@@FX@@*/', () => fx).replace('/*@@N@@*/', 'N=' + N + ',COLS=' + COLS);
fs.writeFileSync(path.join(OUT, 'index.html'), page); console.log('wrote site/packs: ' + n + ' packs, ' + Math.round(kb) + ' KB of pictures');
