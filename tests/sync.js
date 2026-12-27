// Online co-op only works if every browser computes exactly the same game. This plays the same scripted
// 4-player match (town, then fights in all three dungeons and Boss Mayhem) in Chromium and in WebKit (Safari's
// engine) and checks that their state fingerprints agree every 100 steps.
// Run: npm run test:sync   (needs `npx playwright install chromium webkit` once)
const { chromium, webkit } = require('playwright');
const path = require('path');
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');

// The match, run inside the page: kits from a few made-up characters, orders from a fixed generator
const MATCH = `(() => {
  let s = 99; const r = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  const g0 = JSON.stringify(G), kits = [];
  for (let i = 0; i < 4; i++) { G = newG(); G.look.name = 'P' + i; ['melee', 'ranged', 'magic', 'hp', 'pray', 'summ'].forEach((k, j) => G.lv[k] = 10 + i * 7 + j * 3);
    G.eq = { melee: i % 4, ranged: (i + 1) % 4, magic: (i + 2) % 4 }; G.wr = [i * 2 % 9, i * 2 % 9, i * 2 % 9]; G.ae = [i % 6, (i + 2) % 6]; G.style = ST[i % 3]; G.pet = i < 3 ? [1, 3, 5][i] : -1; { const k = mkKit(); k.nf = FOLS.slice(NF0).map((f, j) => [20 + i * 5 + j, 5, 5, 5, 5]); /* the new summons */ k.wg = [{ melee: 6, ranged: 13, magic: 21 }, { melee: 2, ranged: 9, magic: 16 }, { melee: 4, ranged: 5, magic: 5 }][i % 3]; kits.push(k); } } // wg: the weapon gems (bounce, wide arc, fire, pierce, split)
  G = fixG(JSON.parse(g0));
  const out = [];
  // the town and the lakeside: everyone wanders, drifting east (into the lakeside) and then west (back)
  PL = kits.map((k, i) => mkPlayer(i, JSON.parse(JSON.stringify(k)))); ME = 0; townSpots(PL);
  RS = 1; NID = 1; wave = 0; kills = 0; mS = 0; E = []; D = []; B = []; PB = []; F = []; /* as netBuild does */
  for (let t = 0; t < 6000; t++) {
    if (t % 6 === 0) PL.forEach(p => { p.ix = r() < .5 ? (t < 3000 ? 1 : -1) : Math.floor(r() * 3) - 1; p.iy = Math.floor(r() * 3) - 1; });
    townStep();
    if (t % 100 === 99) out.push(simHash());
    if (t === 2999) out.push('town: lakeside ' + PL.map(p => p.zn).join(''));
  }
  out.push('town: end ' + PL.map(p => p.zn).join('') + ' ' + simHash());
  // the hunting grounds: everyone hunts the nearest animal in their own zone, and the animals flee, fight back or attack
  PL = kits.map((k, i) => Object.assign(mkPlayer(i, JSON.parse(JSON.stringify(k))), { zn: 2 + i % 3 })); A = mkAnimals();
  PL.forEach((p, i) => { p.kit.hlv = 1 + i * 16; if (i % 2) { p.kit.bl = 1; p.kit.plv = 99; p.pr = p.prMax = 60; prayOrder(p, ['prot', 'wrath', 'focus', 'heal'][i % 4]) } /* the blessed pray out here */ const a = A.find(a => a.z === p.zn); p.x = a.x - 60; p.y = a.y; });
  for (let t = 0; t < 3000; t++) {
    if (t % 6 === 0) PL.forEach(p => { let b = null, bd = 1e9; for (const a of A) if (a.z === p.zn && !a.dead) { const d = Math.abs(a.x - p.x) + Math.abs(a.y - p.y); if (d < bd) { bd = d; b = a } }
      if (b) { p.ix = Math.sign(Math.round(b.x - p.x) / 40 | 0); p.iy = Math.sign(Math.round(b.y - p.y) / 40 | 0); p.dn = 1; p.tx = Math.round(b.x / 4) * 4; p.ty = Math.round(b.y / 4) * 4 } });
    townStep();
    if (t % 100 === 99) out.push(simHash());
  }
  out.push('hunt: end ' + A.filter(a => a.dead > 0).length + ' down ' + PL.map(p => p.zn).join('') + ' ' + simHash());
  // the Forgotten Realm: four players far apart in it, in strong gear, fight whatever comes
  PL = kits.map((k, i) => { const q = JSON.parse(JSON.stringify(k)), h = HUNT[RLA0 + 40 + i * 380], p = Object.assign(mkPlayer(i, q), { zn: RLM, x: h[2] + 150, y: h[3] + 40 }); q.hp = 30000; q.rf = 1; for (const s of ST) q.base[s] = 60; p.hp = p.max = 30000; return p }); A = mkAnimals();
  for (let t = 0; t < 4000; t++) {
    if (t % 6 === 0) PL.forEach(p => { let b = null, bd = 1e9; for (const a of A) if (a.z === p.zn && !a.dead) { const d = Math.abs(a.x - p.x) + Math.abs(a.y - p.y); if (d < bd) { bd = d; b = a } }
      if (b) { p.ix = Math.sign(Math.round(b.x - p.x) / 40 | 0); p.iy = Math.sign(Math.round(b.y - p.y) / 40 | 0); p.dn = 1; p.tx = Math.round(b.x / 4) * 4; p.ty = Math.round(b.y / 4) * 4 } });
    townStep();
    if (t % 100 === 99) out.push(simHash());
  }
  out.push('realm: end ' + A.filter(a => a.z === RLM && a.dead > 0).length + ' down ' + A.filter(a => a.z === RLM && !a.fz).length + ' awake ' + PL.map(p => p.zn).join('.') + ' ' + simHash()); A = mkAnimals();
  // its bosses: four players at one after the other, each for 40 s, walking every which way and hitting back
  for (let b = 0; b < RBS.length; b++) { A = mkAnimals(); RZ = []; PL = kits.map((k, i) => { const q = JSON.parse(JSON.stringify(k)), h = HUNT[RBA + b], p = Object.assign(mkPlayer(i, q), { zn: RLM, x: h[2] + (i - 2) * 70, y: h[3] + 120 }); q.hp = 60000; for (const s of ST) q.base[s] = b % 2 ? 60 : 160; p.hp = p.max = 60000; return p }); let mx = 0;
    for (let t = 0; t < 2400; t++) { if (t % 12 === 0) PL.forEach(p => { const a = A[RBA + b], z = RZ.find(z => z.k === 3 && !(z.g > 0)) || a, f = Math.abs(a.x - p.x) + Math.abs(a.y - p.y) > 260; p.ix = f ? Math.sign(a.x - p.x) : Math.floor(r() * 3) - 1; p.iy = f ? Math.sign(a.y - p.y) : Math.floor(r() * 3) - 1; p.dn = 1; p.tx = Math.round(z.x); p.ty = Math.round(z.y) }); townStep(); mx = Math.max(mx, RZ.length); if (t % 100 === 99) out.push(simHash()) }
    out.push('realm boss ' + (b + 1) + ': ' + Math.round(100 * A[RBA + b].hp / ANI['rb' + (b + 1)].hp) + '% left, up to ' + mx + ' things on the ground ' + simHash()) } A = mkAnimals(); RZ = [];
  // Count Vesper Draymoor in his castle (it2, 2026-12-23): the same four at him, with his creatures round them
  { A = mkAnimals(); RZ = []; const h = HUNT[VHB0]; PL = kits.map((k, i) => { const q = JSON.parse(JSON.stringify(k)), p = Object.assign(mkPlayer(i, q), { zn: 27, x: h[2] + (i - 2) * 50, y: h[3] + 110 }); q.hp = 60000; for (const s of ST) q.base[s] = 40; p.hp = p.max = 60000; return p }); let mx = 0;
    for (let t = 0; t < 2400; t++) { if (t % 12 === 0) PL.forEach(p => { const a = A[VHB0], f = Math.abs(a.x - p.x) + Math.abs(a.y - p.y) > 260; p.ix = f ? Math.sign(a.x - p.x) : Math.floor(r() * 3) - 1; p.iy = f ? Math.sign(a.y - p.y) : Math.floor(r() * 3) - 1; p.dn = 1; p.tx = Math.round(a.x); p.ty = Math.round(a.y) }); townStep(); mx = Math.max(mx, RZ.length); if (t % 100 === 99) out.push(simHash()) }
    out.push('the Count: ' + Math.round(100 * A[VHB0].hp / ANI.vcount.hp) + '% left, up to ' + mx + ' things on the ground ' + simHash()); A = mkAnimals(); RZ = []; }
  { A = mkAnimals(); RZ = []; const h = HUNT[DPB0]; PL = kits.map((k, i) => { const q = JSON.parse(JSON.stringify(k)), p = Object.assign(mkPlayer(i, q), { zn: DPZ, x: h[2] + (i - 2) * 50, y: h[3] + 60 }); q.hp = 60000; for (const s of ST) q.base[s] = 40; p.hp = p.max = 60000; return p }); let mx = 0;
    for (let t = 0; t < 2400; t++) { if (t % 12 === 0) PL.forEach(p => { const a = A[DPB0], f = Math.abs(a.x - p.x) + Math.abs(a.y - p.y) > 260; p.ix = f ? Math.sign(a.x - p.x) : Math.floor(r() * 3) - 1; p.iy = f ? Math.sign(a.y - p.y) : Math.floor(r() * 3) - 1; p.dn = 1; p.tx = Math.round(a.x); p.ty = Math.round(a.y) }); townStep(); mx = Math.max(mx, RZ.length); if (t % 100 === 99) out.push(simHash()) }
    out.push('the Gloam Mother: ' + Math.round(100 * A[DPB0].hp / ANI.gmoth.hp) + '% left, up to ' + mx + ' things on the ground ' + simHash()); A = mkAnimals(); RZ = []; }
  // every unique weapon: four at a time (slow, fast, critical, homing...), in the wilds and then in a dungeon
  { const W = Object.keys(WATK); let crits = 0; for (let w = 0; w < W.length; w += 4) { const four = [0, 1, 2, 3].map(i => W[(w + i) % W.length].split(':')), gear = i => { const q = JSON.parse(JSON.stringify(kits[i])); for (const s of ST) q.base[s] = 60; q.eq[four[i][0]] = +four[i][1]; q.hp = 30000; return q };
      A = mkAnimals(); PA = []; PL = kits.map((k, i) => { const p = Object.assign(mkPlayer(i, gear(i)), { zn: 23 + i % 3, style: four[i][0] }), a = A.find(a => a.z === p.zn); p.x = a.x - 120; p.y = a.y + 40; p.hp = p.max = 30000; return p });
      const aim = L => PL.forEach(p => { let b = null, bd = 1e9; for (const e of L) if (!(e.dead > 0) && (e.z == null || e.z === p.zn)) { const d = Math.abs(e.x - p.x) + Math.abs(e.y - p.y); if (d < bd) { bd = d; b = e } } if (b) { const f = p.style === 'melee' ? 40 : 200; p.ix = bd > f ? Math.sign(Math.round((b.x - p.x) / 40)) : 0; p.iy = bd > f ? Math.sign(Math.round((b.y - p.y) / 40)) : 0; p.dn = 1; p.tx = Math.round(b.x + (r() - .5) * 60); p.ty = Math.round(b.y + (r() - .5) * 60) } });
      for (let t = 0; t < 900; t++) { if (t % 6 === 0) aim(A); townStep(); if (t % 100 === 99) out.push(simHash()) }
      PL = kits.map((k, i) => mkPlayer(i, gear(i))); ME = 0; startFight('run', 1, [], 900 + w); PL.forEach((p, i) => { p.style = four[i][0]; p.hp = p.max = 30000 });
      for (let t = 0; t < 1200 && !OVER; t++) { if (t % 6 === 0) aim(E); step(); crits += S.filter(q => q.n === 'Crit!' && q.t > .89).length; if (t % 100 === 99) out.push(simHash()) } }
    out.push('weapons: ' + W.length + ' uniques, kills ' + kills + ' ' + simHash()); out.push('weapons crit: ' + (crits > 5)); A = mkAnimals(); PA = [] }
  for (const [m, a, mb] of [['run', 0, []], ['run', 1, []], ['boss', 2, []], ['hard', 0, []], ['hard', 9, []], ['week', 2, [0, 5, 8, 0, 9]], ['week', 7, [1, 3, 6, 4, 5]], ['mayhem', 2, [0, 1, 2]], ['keep', 4, []], ['spire', 1, []], ['sboss', 4, []], ['spire', 5, []], ['sboss', 6, []], ['sboss', 7, []], ['sboss', 8, []], ['sboss', 9, []], ['spire', 10, []], ['sboss', 11, []], ['sboss', 12, []], ['sboss', 13, []], ['sboss', 14, []], ['spire', 15, []], ['sboss', 16, []], ['sboss', 17, []], ['sboss', 18, []], ['sboss', 19, []], ['spire', 20, []], ['sboss', 21, []], ['sboss', 22, []], ['sboss', 23, []], ['sboss', 24, []], ['fone', 9, []]]) { // spire, sboss: the Silverbough Spire's floors and its bullet-hell bosses
    PL = kits.map((k, i) => mkPlayer(i, JSON.parse(JSON.stringify(k)))); ME = 0; startFight(m, a, mb, 777 + a);
    for (let t = 0; t < 7200 && !OVER; t++) {
      if (t % 6 === 0) PL.forEach((p, i) => {
        const e = E.length ? E[Math.floor(r() * E.length)] : null;
        applyOrder(i, { k: 'in', x: Math.floor(r() * 3) - 1, y: Math.floor(r() * 3) - 1, d: r() < .8 ? 1 : 0, tx: e ? Math.round(e.x) : 400, ty: e ? Math.round(e.y) : 280 });
        const q = r();
        if (q < .02) applyOrder(i, { k: 'sp' }); else if (q < .03) applyOrder(i, { k: 'st', s: ST[Math.floor(r() * 3)] });
        else if (q < .04) applyOrder(i, { k: 'sm', i: r() < .4 ? Math.floor(r() * 3) : NF0 + Math.floor(r() * (FOLS.length - NF0)) }); else if (q < .05) applyOrder(i, { k: 'pr', id: PRAY[Math.floor(r() * 6)].id });
        else if (q < .06) applyOrder(i, { k: 'eat', f: 'sword' }); else if (q < .065) applyOrder(i, { k: 'dr' });
      });
      if (m === 'fone' && t > 600 && t % 1200 === 0) { const e = foE(); if (e) e.hp = Math.ceil(e.hp * .55); for (const p of PL) { p.ghost = false; p.hp = p.max } } // the Forgotten One: through all his parts
      step();
      if (t % 100 === 99) out.push(simHash());
    }
    out.push(m + ' ' + a + ': ' + OVER + ' wave ' + wave + ' kills ' + kills + ' ' + simHash());
  }
  G = fixG(JSON.parse(g0)); reset('run');
  return out;
})()`;

(async () => {
  const res = {};
  for (const [name, type] of [['chromium', chromium], ['webkit', webkit]]) {
    const b = await type.launch(), p = await b.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.goto(URL); await p.waitForTimeout(500);
    res[name] = await p.evaluate(MATCH);
    if (errs.length) { console.log(name, 'page errors:', errs); process.exitCode = 1; }
    await b.close();
  }
  const a = res.chromium, w = res.webkit;
  let bad = -1;
  for (let i = 0; i < Math.max(a.length, w.length); i++) if (a[i] !== w[i]) { bad = i; break; }
  a.filter(l => l.includes(':')).forEach(l => console.log('  ' + l));
  if (bad < 0) console.log(`PASS  Chromium and WebKit agree on all ${a.length} fingerprints`);
  else { console.log(`FAIL  first difference at fingerprint ${bad}: chromium ${a[bad]} vs webkit ${w[bad]}`); process.exitCode = 1; }
})();
