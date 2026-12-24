// Online co-op checks without a server: a pretend room feeds scripted turns into the game's own online code
// (netBuild, applyTurn, worldStep, saveWorld / loadWorld) in Chromium and in WebKit. It checks:
//  - a 3-player shared world: one player leads a team, one joins, one stays in town; the two worlds agree;
//  - a snapshot taken mid-fight and loaded again gives exactly the same world afterwards;
//  - crafted data from another player (NaN, a huge coin count, a fake name, a bad kit, a flood of orders, another
//    version) never changes this player's save, never shows as a name, and never stops the game.
// Run: npm run test:online   (needs `npx playwright install chromium webkit` once)
const { chromium, webkit } = require('playwright');
const path = require('path');
const { pathToFileURL } = require('url');
const PAGE = pathToFileURL(path.join(__dirname, '..', 'index.html')).href;

// Runs inside the page. A pretend room, three players (this computer is slot 0), and a scripted evening.
const SETUP = `(() => {
  window.__sent = [];
  window.__room = { players: [{ slot: 0, name: 'Ann', you: true, host: true }, { slot: 1, name: 'Bob' }, { slot: 2, name: 'Cy' }],
    turn: 0, host: true, slot: 0, code: 'ABCDEF', closed: false, on() {}, send(o) { __sent.push(o); return true; }, hash() {}, blob() {},
    caughtUp() { return true; }, sync() { return true; }, leave() {} };
  ROOM = __room; G = newG(); G.look.name = 'Secret Name 555'; G.un = 2; G.clr = [1, 1, 0]; G.kc = [1, 1, 0];
  ['melee', 'ranged', 'magic', 'hp', 'pray', 'summ'].forEach(k => G.lv[k] = 30);
  netBuild({ seed: 4242, s: 1, you: 0, players: __room.players.map(p => ({ slot: p.slot, name: p.name })) });
  window.__kits = [0, 1, 2].map(i => { const g = G; G = newG(); G.un = 2; G.clr = [1, 1, 1]; ['melee', 'ranged', 'magic', 'hp', 'pray', 'summ'].forEach(k => G.lv[k] = 20 + i * 9);
    G.eq = { melee: i, ranged: (i + 1) % 4, magic: 2 }; G.wr = [i * 3, i * 3, i * 3]; G.style = ST[i]; const k = mkKit(); G = g; return k; });
  window.__n = 0;
  window.__turn = orders => { const t = { n: __n++, orders }; ROOM.turn = t.n; applyTurn(t); for (let k = 0; k < TPT; k++) worldStep(); };
  return true;
})()`;

// The scripted evening: kits, a team to Goblin Fields (Ann leads, Bob joins, Cy stays and walks about town)
const EVENING = `((from, to) => {
  let s = 7; const r = () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; };
  const out = [];
  for (let t = 0; t < to; t++) {
    const o = [];
    if (t === 0) for (let i = 0; i < 3; i++) { o.push([i, { k: 'v', v: GF_SIM }]); o.push([i, { k: 'kit', v: JSON.parse(JSON.stringify(__kits[i])) }]); }
    if (t === 3) o.push([0, { k: 'go', a: 0, m: 'run', mb: [] }]);
    if (t === 5) o.push([1, { k: 'gj' }]);
    for (let i = 0; i < 3; i++) if (t % 2 === i % 2) { const e = E.length ? E[Math.floor(r() * E.length)] : null;
      o.push([i, { k: 'in', x: Math.floor(r() * 3) - 1, y: Math.floor(r() * 3) - 1, d: r() < .8 ? 1 : 0, tx: e ? Math.round(e.x) : 400, ty: e ? Math.round(e.y) : 280 }]);
      const q = r(); if (q < .03) o.push([i, { k: 'sp' }]); else if (q < .05) o.push([i, { k: 'sm', i: 0 }]); }
    if (t < from) { r(); continue; }
    __turn(o);
    if (t % 25 === 24) out.push(t + ':' + simHash());
  }
  return out;
})`;

let failed = 0;
function check(name, ok, detail) { if (typeof ok === 'string') { detail = ok; ok = false } /* a check that hands back words is telling what went wrong */ console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== undefined ? '  (' + detail + ')' : ''}`); if (!ok) failed++; }

(async () => {
  const runs = {};
  for (const [name, type] of [['chromium', chromium], ['webkit', webkit]]) {
    const b = await type.launch(), page = await b.newPage(), errs = [];
    page.on('pageerror', e => errs.push(e.message));
    await page.goto(PAGE); await page.waitForTimeout(400);
    const ev = f => page.evaluate(f);
    await ev(SETUP);
    const h1 = await ev(EVENING + '(0, 400)');
    const st = await ev(`({ wp: WP, inF: PL.map(p => inF(p)), cyTown: PL[2].tw, cyMoved: PL[2].x !== 400 + 30 || PL[2].y !== 430, state })`);
    check(name + ': the leader and the player who joined are in the fight, the other stays in town', st.wp === 'fight' && st.inF.join() === 'true,true,false' && st.cyTown && st.cyMoved && st.state === 'play', JSON.stringify(st));
    // a snapshot mid-fight, loaded again: the world goes on exactly the same
    const snap = await ev('saveWorld(__n - 1)');
    const ha = await ev(EVENING + '(400, 700)');
    await ev(`(() => { if (!loadWorld(${JSON.stringify(snap)})) throw new Error('snapshot refused'); __n = 400; })()`);
    const hb = await ev(EVENING + '(400, 700)');
    check(name + ': a snapshot loads back to the very same world', ha.join() === hb.join() && ha.length > 5, ha[ha.length - 1] + ' / ' + hb[hb.length - 1]);
    check(name + ': a fight loaded from a snapshot pays nothing', await ev('LIVE === false'));
    runs[name] = h1.concat(ha);

    // nothing this player typed goes to anyone: no name in any order sent, nor in the world copy
    const sent = await ev('JSON.stringify(__sent) + saveWorld(1)');
    check(name + ': the makeover name never leaves this computer', !sent.includes('Secret Name') && !sent.includes('"name"') && !sent.includes('"n":"'));
    // names come only from the room
    check(name + ': teammates are named by the server', await ev(`pn(PL[1]) === 'Bob' && pn(PL[2]) === 'Cy'`));

    // crafted worlds: NaN, a huge wave, coins at our feet, a fake name, a bad kit
    const bank0 = await ev('G.bank'), save0 = await ev('JSON.stringify(G.lv) + G.best + G.mbest + JSON.stringify(G.clr) + JSON.stringify(G.inv)');
    const nan = await ev(`(() => { const o = JSON.parse(saveWorld(__n)); o.wave = 'x'; return loadWorld(JSON.stringify(o)); })()`);
    const huge = await ev(`(() => { const o = JSON.parse(saveWorld(__n)); o.wave = 1e300; return loadWorld(JSON.stringify(o)); })()`);
    const badKit = await ev(`(() => { const o = JSON.parse(saveWorld(__n)); o.PL[1].kit = { base: { melee: 5 } }; return loadWorld(JSON.stringify(o)); })()`);
    check(name + ': crafted worlds (NaN, a huge wave, a broken kit) are refused', !nan && !huge && !badKit);
    const chs = await ev(`(() => { const keep = saveWorld(__n), o = JSON.parse(keep); o.mode = 'chaos'; o.wave = 37; const ok = loadWorld(JSON.stringify(o)) && mode === 'chaos' && wave === 37;
      const o2 = JSON.parse(keep); o2.mode = 'run'; o2.wave = 37; const bad = loadWorld(JSON.stringify(o2)); loadWorld(keep); return !!ok && !bad })()`);
    check(name + ': a Chaos world past wave 10 loads; a normal run past wave 10 is refused', chs);
    const took = await ev(`(() => { const o = JSON.parse(saveWorld(__n)); o.cur = 2; o.wave = 10; o.PL[1].nm = 'call me 555 0100'; o.PL[1].kit.n = 'call me';
      for (let i = 0; i < 50; i++) o.D.push({ id: 90000 + i, x: PL[0].x, y: PL[0].y, k: i % 2 ? 'coin' : 'bbone', life: 10 });
      const ok = loadWorld(JSON.stringify(o)); for (let k = 0; k < 30; k++) __turn([]); return ok; })()`);
    check(name + ': a plausible crafted world (coins at our feet, a fake name) loads but pays this player nothing', took && await ev('G.bank') === bank0 && await ev('JSON.stringify(G.lv) + G.best + G.mbest + JSON.stringify(G.clr) + JSON.stringify(G.inv)') === save0, took ? 'loaded' : 'refused');
    const big = await ev(`(() => { const o = JSON.parse(saveWorld(__n)); o.mS = 1e15; o.kills = 1e15; o.mK = 1e9; const ok = loadWorld(JSON.stringify(o)); for (let k = 0; k < 30; k++) __turn([]); return ok; })()`);
    check(name + ': huge coin and score counts change nothing of ours', await ev('G.bank') === bank0 && await ev('JSON.stringify(G.lv) + G.best + G.mbest + JSON.stringify(G.clr) + JSON.stringify(G.inv)') === save0, big ? 'loaded' : 'refused');
    check(name + ': a fake name in a world copy is never shown', await ev(`pn(PL[1]) === 'Bob' && !JSON.stringify(PL[1]).includes('call me')`));

    // bad orders: a broken kit, a look out of range, junk, a flood, another version
    await ev(`__turn([[1, { k: 'kit', v: { base: { melee: 5, ranged: 5, magic: 5 } } }], [2, { k: 'kit', v: Object.assign({}, __kits[2], { look: { shirt: 99, skin: -4, name: 'Rude' } }) }],
      [1, null], [1, 'x'], [1, { k: 'in', x: 'NaN', tx: {} }], [1, { k: 'go', a: 9, m: 'run' }], [1, { k: 'eat', f: '__proto__' }], [-1, { k: 'join', slot: 99 }], [-1, null]])`);
    await ev(`__turn(Array.from({ length: 500 }, (_, i) => [-1, { k: i % 2 ? 'left' : 'join', slot: 5 + (i % 3), name: 'x' }]))`);
    await page.waitForTimeout(300);
    const kitOk = await ev(`PL[1].kit.base.melee !== 5 && PL[2].kit.look.shirt === 0 && PL[2].kit.look.skin === 3 && !('name' in PL[2].kit.look)`);
    check(name + ': bad orders are dropped or cleaned, and the game keeps running', kitOk && errs.length === 0, errs[0]);
    await ev(`__turn([[2, { k: 'v', v: GF_SIM + 1 }]])`);
    check(name + ': a player on another version is out of this world', await ev('PL[2].left === true'));
    // a stranger claiming a made-up version first can't lock out honest players on this version
    await ev(`(() => { PL[2].left = false; __turn([[2, { k: 'v', v: 999 }], [1, { k: 'v', v: GF_SIM }]]); })()`);
    check(name + ': a fake version shuts out only its sender', await ev('PL[2].left === true && !PL[1].left && !PL[0].left && pendLeave === null && WV === GF_SIM'));

    // the old keep as a team fight: anyone may lead it, the corridors, the stairs, and the team comes out by the keep's gate
    await ev(`(() => { backToTown(); __turn([[0, { k: 'go', a: 4, m: 'keep', mb: [] }]]); for (let i = 0; i < 160; i++) __turn([]); })()`);
    const kIn = await ev(`WP === 'fight' && mode === 'keep' && !!KM && KM.f === 1 && cur === 4`);
    const kSnap = await ev(`loadWorld(saveWorld(1, false)) && KG() && KM.f === 1 && KM.g.length === 36 && E.some(e => e.gd != null)`);
    await ev(`(() => { E = []; for (let i = 0; i < 30; i++) __turn([]); PL[0].ix = 0; PL[0].iy = 0; PL[0].x = kcx(KM.st); PL[0].y = kcy(KM.st); for (let i = 0; i < 5; i++) __turn([]); })()`);
    const kNext = kSnap && await ev(`KM.f === 2 && KM.n === 8`);
    await ev(`(() => { OVER = 'won'; for (let i = 0; i < 80; i++) __turn([]); })()`);
    check(name + ': the old keep: a team fight through the maze, a world copy, out by the keep', kIn && kNext && await ev(`WP === 'town' && PL[0].zn === 18`), JSON.stringify([kIn, kNext]));
    // everyone in a fight is away: the fight waits, then the team retreats so the server's next fight isn't held up
    await ev(`(() => { backToTown(); __turn([[0, { k: 'go', a: 0, m: 'run', mb: [] }]]); for (let i = 0; i < 105; i++) __turn([]); })()`);
    const inFight = await ev(`WP === 'fight' && inF(PL[0]) && !inF(PL[1])`);
    await ev(`(() => { __turn([[-1, { k: 'away', slot: 0 }]]); for (let i = 0; i < 60; i++) __turn([]); })()`);
    const waits = await ev(`WP === 'fight'`);
    await ev(`(() => { for (let i = 0; i < 70; i++) __turn([]); })()`);
    check(name + ': a fight where everyone is away waits, then retreats to town', inFight && waits && await ev(`WP === 'town' && !OVER`), JSON.stringify([inFight, waits]));
    await ev(`__turn([[-1, { k: 'back', slot: 0 }]])`);

    // it2 (2026-12-16): dev mode's tools work online, but only for who is in dev mode: they travel in the kit, cleaned, and every computer plays them the same
    const dv1 = await ev(`(() => { const was = PL.map(p => p && [p.zn, p.x, p.y, p.left, p.hp, p.max, p.kit]), r = {}, kit = (i, d) => [i, { k: 'kit', v: Object.assign(JSON.parse(JSON.stringify(__kits[i])), d ? { dev: d } : {}) }], at = p => [WO[p.zn][0] + p.x, WO[p.zn][1] + p.y];
      PL[2].left = false; G.dev = null; r.off = !mkKit().dev; G.dev = { bak: '{}', t: { fly: 1, god: 1, gold: 5, mspd: 3 } }; r.kit = JSON.stringify(mkKit().dev) === '{"fly":1,"god":1,"mspd":3}'; G.dev = null;
      __turn([kit(1, { fly: 1, god: 1, mspd: 4 }), kit(2, { fly: 'x', god: 7, mspd: 999, diff: -1, __proto__: 3, bad: 1 })]); r.clean = devFly(PL[1]) && !PL[2].kit.dev && !devFly(PL[2]) && !devFly(PL[0]);
      let s = null; for (let i = 0; i < WGK.length && !s; i++) { const x = WGX0 + (i % WGW) * 128 + 64, y = WGY0 + Math.floor(i / WGW) * 128 + 64; if ((WGK[i] & 31) === WKI.river && !freeAt(x, y, x, y) && x > WX0 + 2000 && y > WY0 + 2000) s = [x, y] }
      for (const i of [1, 2]) { PL[i].zn = 0; PL[i].x = s[0] - WO[0][0]; PL[i].y = s[1] - WO[0][1] } const x0 = at(PL[1])[0], x2 = at(PL[2])[0];
      __turn([[1, { k: 'in', x: 1, y: 0, v: 100 }], [2, { k: 'in', x: 1, y: 0, v: 100 }]]); const step = at(PL[1])[0] - x0; r.over = Math.abs(step - kMove(PL[1]) * TK * TPT) < .01 && step > 55 && at(PL[2])[0] - x2 < step / 2;
      PL[1].hp = 100; PL[1].max = 100; hurtPlayer(PL[1], 30, 'melee'); r.god = PL[1].hp === 100; PL[2].hp = PL[2].max; PL[2].ghost = false; const h2 = PL[2].hp; PL[2].kit.full = null; hurtPlayer(PL[2], 30, 'melee'); r.mortal = PL[2].hp < h2;
      __turn([[1, { k: 'in', x: 0, y: 0, v: 100 }]]); PL[1].x = s[0] - WO[PL[1].zn][0]; PL[1].y = s[1] - WO[PL[1].zn][1]; const c = saveWorld(1), h = simHash(); r.copy = loadWorld(c) && devFly(PL[1]) && simHash() === h;
      __turn([kit(1, null)]); const [a, b] = at(PL[1]); r.land = !devFly(PL[1]) && freeAt(a, b, a, b) && Math.hypot(a - s[0], b - s[1]) < 600; const spot = [PL[1].zn, PL[1].x, PL[1].y].join();
      /* one of the team made the foes twice as tough */
      PL[1].zn = 0; PL[1].x = 420; PL[1].y = 430; __turn([kit(1, { diff: 2 }), [1, { k: 'go', a: 0, m: 'run', mb: [] }]]); for (let i = 0; i < 105; i++) __turn([]); r.fight = WP === 'fight' && inF(PL[1]); const e = addEnemy(AREAS[0].pool[0][0], 1); r.tough = e.hp === Math.ceil(T[e.t].hp * 2);
      const hs = simHash(); backToTown(); __turn([kit(1, null)]); PL.forEach((p, i) => { if (p && was[i]) [p.zn, p.x, p.y, p.left, p.hp, p.max, p.kit] = was[i] }); __turn([]); /* everyone back where they were */ return { r, sig: spot + ' ' + hs } })()`);
    check(name + ': dev mode online: flying, speed, god mode and difficulty for who is in dev mode only, cleaned, kept in a world copy, and landing on firm ground', Object.values(dv1.r).every(Boolean), JSON.stringify(dv1.r));
    runs[name].push('dev ' + dv1.sig);

    // boats: wherever you sail, whichever player you are, you can walk off (half of them used to land in the water beside a narrow pier)
    check('an eagle or a mine cart puts you at its stop, whichever player you are; a made-up stop does nothing', await ev(`(() => { const p = PL[1], was = [p.zn, p.x, p.y], bad = []; for (const t of TRS) { worldOrder(1, { k: 'tp', g: t.id }); if (t.k === 'e' ? p.zn !== 0 || !freeAt(WO[0][0] + p.x, WO[0][1] + p.y) || Math.hypot(WO[0][0] + p.x - t.x, WO[0][1] + p.y - t.y) > 95 : p.zn !== t.z || !dhOK(p.zn, p.x, p.y)) bad.push(t.id) }
      const at = JSON.stringify([p.zn, p.x, p.y]); for (const g of ['nope', 5, {}, '__proto__']) worldOrder(1, { k: 'tp', g }); if (JSON.stringify([p.zn, p.x, p.y]) !== at) bad.push('moved'); [p.zn, p.x, p.y] = was; return !bad.length || bad.join() })()`));
    const sail_ = await ev(`(() => { const p = PL[1], was = [p.zn, p.x, p.y], bad = []; for (const t of VSTOP) if (t.kind === 'boat') for (let s = 0; s < 4; s++) { const q = PL[s], mine_ = q || null; PL[s] = p; p.slot = s; worldOrder(s, { k: 'tp', v: t.id }); PL[s] = mine_; PL[1] = p; p.slot = 1;
      const o = [p.zn, p.x, p.y], at = WO[p.zn], ok = Math.abs(at[0] + p.x - t.wx) < 30 && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([x, y]) => { p.zn = o[0]; p.x = o[1]; p.y = o[2]; for (let i = 0; i < 30; i++) zoneMove(p, x, y, 155, TK); return Math.abs(WO[p.zn][0] + p.x - at[0] - o[1]) + Math.abs(WO[p.zn][1] + p.y - at[1] - o[2]) > 40 });
      if (!ok) bad.push(t.n + ' ' + s) } [p.zn, p.x, p.y] = was; return bad })()`);
    check(name + ': boats put every player on the pier, where they can walk', sail_.length === 0, sail_.join(', '));

    // a world copy can't pull us out of a shop: a countdown drops us, and a copy that has us fighting is refused
    const shop = await ev(`(() => { state = 'shop';
      const o = JSON.parse(saveWorld(__n)); o.GO = { t: 300, a: 0, m: 'run', mb: [], by: 1, in: [0, 1] }; o.PL[0].busy = 0;
      const ok = loadWorld(JSON.stringify(o)); const r1 = !!(ok && state === 'shop' && GO && !GO.in.includes(0) && GO.in.includes(1) && PL[0].busy);
      const f = JSON.parse(saveWorld(__n)); f.GO = null; f.WP = 'fight'; f.PL[0].tw = false;
      const r2 = !loadWorld(JSON.stringify(f)) && state === 'shop' && WP === 'town';
      state = 'town'; return [r1, r2]; })()`);
    check(name + ': a world copy never pulls this player out of a shop', shop[0] && shop[1], JSON.stringify(shop));
    const gone = await ev(`(() => { state = 'shop'; const o = JSON.parse(saveWorld(__n)); o.PL[0].left = true;
      const r = !loadWorld(JSON.stringify(o)) && state === 'shop'; state = 'town'; return r; })()`);
    check(name + ': a copy that has us gone is refused while we are in a shop', gone);

    // a repair copy can't sign us up for a team we didn't ask to join
    const join = await ev(`(() => { MYGO = false; const o = JSON.parse(saveWorld(__n)); o.PL[0].busy = 0; o.GO = { t: 300, a: 0, m: 'run', mb: [], by: 1, in: [0, 1] };
      loadWorld(JSON.stringify(o), true); const a = !!GO && !GO.in.includes(0);
      MYGO = true; loadWorld(JSON.stringify(o), true); const b = !!GO && GO.in.includes(0); MYGO = false; GO = null; return [a, b]; })()`);
    check(name + ': a repair copy keeps us in a countdown only if we asked to go', join[0] && join[1], JSON.stringify(join));

    // hunting: crafted animals are refused; a kill from a repair copy's animal pays nothing; a real kill still pays
    const hunt = await ev(`(() => { const bad = f => { const o = JSON.parse(saveWorld(__n)); f(o); return !loadWorld(JSON.stringify(o)); };
      const r1 = bad(o => { o.A[0].hp = -1; }) && bad(o => { delete o.A[0].x; }) && bad(o => { o.A.push(Object.assign({}, o.A[0], { id: 99 })); })
        && bad(o => { o.A[0].t = 'rhino'; }) && bad(o => { o.A[0].dead = 1e9; });
      const o = JSON.parse(saveWorld(__n)); o.A[0].hp = 1; o.A[0].dead = 0; loadWorld(JSON.stringify(o)); RWD = true; P = PL[ME];
      const xp0 = G.xp.hunt, inv0 = JSON.stringify(G.inv); hitAnimal(A[0], P, 5, 'melee');
      const r2 = G.xp.hunt === xp0 && JSON.stringify(G.inv) === inv0 && A[0].dead > 0;
      ACP.clear(); A[1].hp = 1; A[1].dead = 0; hitAnimal(A[1], P, 5, 'melee'); const r3a = G.xp.hunt === xp0; /* fighting never gives Hunter loot (traps do) */
      const t = JSON.parse(saveWorld(__n)); t.TR = [{ id: 7, o: ME, z: 2, x: 400, y: 300, k: 0, t: 9, c: 'rabbit', a: -1 }]; loadWorld(JSON.stringify(t)); P = PL[ME]; RWD = true;
      PL[ME].zn = TR[0].z; applyOrder(ME, { k: 'tc', id: 7 }); const r3b = G.xp.hunt === xp0; /* a catch that came in a copy pays nothing */
      trapLoot(P, 'rabbit'); const r3 = r3a && r3b && G.xp.hunt > xp0; /* a real catch pays */
      const xp1 = G.xp.hunt; A[2].hp = -5; A[2].dead = 0; hitAnimal(A[2], P, 0, 'melee'); const r4 = G.xp.hunt === xp1;
      return [r1, r2, r3, r4]; })()`);
    // parties: invite, accept, the leader's dungeon request brings the party, leaving ends a party of two
    const pty = await ev(`(() => { const w0 = saveWorld(__n); WP = 'town'; GO = null; for (const q of PL) if (q) { q.pty = -1; q.piv = -1; q.busy = 0; q.away = false; q.left = false; q.tw = false }
      worldOrder(0, { k: 'pi', s: 1 }); const a = PL[1].piv === 0; worldOrder(1, { k: 'pa' }); const b = ptyOf(PL[0]) === 0 && ptyOf(PL[1]) === 0 && ptyOf(PL[2]) === -1;
      worldOrder(0, { k: 'go', a: 0, m: 'run', mb: [] }); const c = !!GO && GO.in.includes(1) && !GO.in.includes(2); GO = null;
      const sc0 = PL[0].kit.sc; PL[0].kit.sc = 0; worldOrder(0, { k: 'go', a: 10, m: 'spire', mb: [] }); const c2 = !!GO && GO.a === 10; GO = null; worldOrder(0, { k: 'go', a: 11, m: 'spire', mb: [] }); const c3 = !GO; GO = null; worldOrder(0, { k: 'go', a: 10, m: 'run', mb: [] }); const c4 = !GO; GO = null; PL[0].kit.sc = sc0; /* the Vault's first floor opens online too, the ones after it don't yet */
      worldOrder(2, { k: 'pi', s: 2 }); const d = PL[2].piv === -1; worldOrder(1, { k: 'pl' }); const e = ptyOf(PL[0]) === -1 && ptyOf(PL[1]) === -1;
      loadWorld(w0); return [a, b, c, d, e, c2, c3, c4]; })()`);
    check(name + ': parties: invite, join, the party goes into the dungeon together, leave', pty.every(Boolean), JSON.stringify(pty));
    // a copy of the world (blob) can't put us in a party; an older page here stops the reload loop; dead animals stay dead
    const blob = await ev(`(() => { for (const a of A) if (a.dead === 0 && a.hp <= 0) a.hp = ANI[a.t].hp; /* the check above left one at -5 HP */ const w0 = saveWorld(__n), o = JSON.parse(w0); MYPTY = -1; o.PL[ME].pty = 1; o.PL[1].pty = 1; const s0 = __sent.length;
      const ok = loadWorld(JSON.stringify(o)); return new Promise(r => setTimeout(() => { const left = __sent.slice(s0).some(x => x.k === 'pl'); loadWorld(w0);
      const pv = PL[1].v; PL[1].v = GF_SIM - 1; const old = oldHere(); PL[1].v = pv; r([ok, left, old, !oldHere()]) }, 10)) })()`);
    check(name + ': a world copy cannot put us in a party; an older page here is spotted', blob.every(Boolean), JSON.stringify(blob));
    // trading: ask, accept, offers (pets and dragon gear refused), Accept and Confirm from both, then the items and coins change hands once
    const trd = await ev(`(() => { const w0 = saveWorld(__n), inv0 = G.inv.slice(), b0 = G.bank, p0 = G.purse; WP = 'town'; GO = null; RWD = true; for (const q of PL) if (q) { q.left = false; q.tw = false; q.busy = 0 }
      TRD = null; TRQ = TRO = -1; G.inv = Array(INV).fill(null); G.inv[3] = 'f:trout'; G.bank = 1000; G.purse = 0; tradeAsk(PL[1]); const a = TRO === 1;
      worldOrder(1, { k: 'xa', s: 0 }); const b = !!TRD && TRD.w === 1;
      worldOrder(0, { k: 'xo', it: [[3, 'f:trout']], c: 300 }); worldOrder(1, { k: 'xo', it: [[0, 'w:melee:3'], [1, 'e:0'], [2, 'a:12:0'], [3, 'w:magic:7']], c: 50 });
      const c = TRD.th.join() === 'w:melee:3' && TRD.tc === 50 && TRD.mc === 300;
      worldOrder(2, { k: 'xx' }); const d = !!TRD; /* a third player can't touch our trade */
      worldOrder(0, { k: 'xk' }); worldOrder(1, { k: 'xc' }); const e = TRD.st === 1; worldOrder(1, { k: 'xk' }); const f = TRD.st === 2;
      worldOrder(0, { k: 'xc' }); worldOrder(1, { k: 'xc' });
      const g = !TRD && !G.inv.includes('f:trout') && G.inv.includes('w:melee:3') && G.bank + G.purse === 1000 - 300 + 50;
      const inv1 = G.inv.join(); worldOrder(0, { k: 'xc' }); const h = G.inv.join() === inv1; /* nothing happens twice */
      G.inv = inv0; G.bank = b0; G.purse = p0; loadWorld(w0); return [a, b, c, d, e, f, g, h] })()`);
    check(name + ': trading: ask, accept, offers, accept and confirm, and the swap happens once', trd.every(Boolean), JSON.stringify(trd));
    check('every way to travel does the same whatever screen is open on this computer (the dwarven halls did not, and players were dropped: 2026-12-24)', await ev(`(() => { const p = PL[1], was = [p.zn, p.x, p.y], st = state, bad = [], O = WO[0], put = (z, x, y) => { p.zn = z; p.x = x; p.y = y }, out = (x, y) => put(0, x - O[0], y - O[1]), J = [];
      dhGates().forEach((d, h) => { if (!d) return; J.push(['into hall ' + h, () => out(d[0] + d[2] * 50, d[1] + d[3] * 50), { k: 'tp', h }], ['out of hall ' + h, () => put(DH[h].z, ...DH[h].st), { k: 'tp', h }]) });
      for (const b of MBT) J.push(['boat ' + b.n, () => put(6, 440, 250), { k: 'tp', z: b.z }], ['back ' + b.n, () => mbPut(p, b, 1), { k: 'tp', z: 6 }]); for (const z of [8, 31]) J.push(['sail ' + z, () => put(6, 440, 250), { k: 'tp', z }]);
      J.push(['stone', () => put(0, 340, 250), { k: 'tp', s: TPS[1].id }], ['carriage', () => put(0, 340, 250), { k: 'tp', v: VSTOP[0].id }], ['eagle', () => put(0, 340, 250), { k: 'tp', g: 'ml' }], ['cart', () => put(DH[0].z, 800, 220), { k: 'tp', g: 'c1' }], ['mine', () => put(9, 400, 300), { k: 'tp', z: 10 }], ['grove', () => put(28, 860, 1440), { k: 'tp', z: 34 }], ['home', () => put(5, 400, 300), { k: 'tp' }]);
      try { for (const [n, set, o] of J) { const r = ['town', 'title', 'lobby', 'shop', 'house', 'play'].map(s => { set(); state = s; worldOrder(1, o); state = st; return [p.zn, p.x, p.y].join() }); if (r.some(q => q !== r[0])) bad.push(n + ' ' + r.join(' | ')); if (/hall|boat|back/.test(n)) { set(); if (r[0] === [p.zn, p.x, p.y].join()) bad.push(n + ' stayed') } } } finally { state = st }
      [p.zn, p.x, p.y] = was; return bad.join('; ') || true })()`));
    check('Marlo\'s boats to the far islands: only from the port, everyone lands dry by the boat, back only from a boat', await ev(`(() => { const p = PL[1], was = [p.zn, p.x, p.y], bad = []; for (const b of MBT) { p.zn = 0; p.x = 340; p.y = 250; worldOrder(1, { k: 'tp', z: b.z }); if (p.x !== 340) bad.push('from town'); worldOrder(1, { k: 'tp', z: 6 }); if (p.zn === 6) bad.push('home from town');
      for (let s = 0; s < 8; s++) { mbPut(p, b, s); if (!freeAt(WO[p.zn][0] + p.x, WO[p.zn][1] + p.y)) bad.push(b.n + s) } p.zn = 6; p.x = 440; p.y = 250; worldOrder(1, { k: 'tp', z: b.z }); if (mbNear(p) !== b) bad.push(b.n); worldOrder(1, { k: 'tp', z: 6 }); if (p.zn !== 6) bad.push('back ' + b.n) } [p.zn, p.x, p.y] = was; return bad.join() || true })()`));
    // the sea monster isle: a team sails out, shares the monster (more health, less time), island fish hurt it, the world copy keeps it
    const sea = await ev(`(() => { const w0 = saveWorld(__n); WP = 'town'; GO = null; for (const q of PL) if (q) { q.left = false; q.tw = false; q.busy = 0; q.away = false; q.zn = 0 }
      worldOrder(1, { k: 'tp', z: 8 }); const a = PL[1].zn === 0;                     /* only from the port */
      PL[0].zn = 6; PL[1].zn = 6; worldOrder(0, { k: 'tp', z: 8 }); worldOrder(1, { k: 'tp', z: 8 }); const b = PL[0].zn === 8 && PL[1].zn === 8;
      SEA = newSea(); SEA.cd = 0; huntStep(TK); const c = SEA.on === 1 && SEA.max === Math.round(SEAHP * 1.75) && SEA.t === 270;
      worldOrder(1, { k: 'th', f: 'eel' }); worldOrder(0, { k: 'th', f: 'trout' }); const d = SEA.hp === SEA.max - FOOD.eel.h * 3;
      const w1 = saveWorld(__n), hp = SEA.hp; SEA = newSea(); const e = loadWorld(w1) && SEA.on === 1 && SEA.hp === hp;
      worldOrder(1, { k: 'tp', z: 6 }); const f = PL[1].zn === 6;
      loadWorld(w0); return [a, b, c, d, e, f] })()`);
    check(name + ': sea monster isle: sail from the port, a shared monster with more health and less time, island fish hurt it, the copy keeps it', sea.every(Boolean), JSON.stringify(sea));
    // home teleport: an order takes a player out of the fight and back to the town square
    const tp = await ev(`(() => { const w0 = saveWorld(__n); WP = 'fight'; OVER = ''; for (const q of PL) if (q) { q.tw = false; q.left = false } const a = PL[1]; a.zn = 0;
      worldOrder(1, { k: 'tp' }); const r = [a.tw === true, a.zn === 0, a.hp === a.max, !inF(a)]; loadWorld(w0); return r })()`);
    check(name + ': a home teleport takes a player out of the fight to town', tp.every(Boolean), JSON.stringify(tp));
    // the Forgotten Realm: in by the portal only, if it is repaired, and out by it only; nobody in there is pulled into a fight; the world copy keeps it
    const rl = await ev(`(() => { const w0 = saveWorld(__n); WP = 'town'; GO = null; for (const q of PL) if (q) { q.left = false; q.tw = false; q.busy = 0; q.away = false; q.ghost = false; q.zn = 0 } const a = PL[1];
      a.kit.rf = 1; worldOrder(1, { k: 'tp', r: 1 }); const r = [a.zn === 0]; a.zn = 30; a.x = RPT[0]; a.y = RPT[1] + 40; a.kit.rf = 0; worldOrder(1, { k: 'tp', r: 1 }); r.push(a.zn === 30); a.kit.rf = 1; worldOrder(1, { k: 'tp', r: 1 }); r.push(a.zn === RLM);
      for (const o of [{}, { z: 1 }, { z: 8 }, { c: 'mine' }, { s: 'town' }, { v: 'x' }]) worldOrder(1, { k: 'tp', ...o }); r.push(a.zn === RLM); worldOrder(1, { k: 'go', a: 0, m: 'run' }); r.push(!GO); worldOrder(0, { k: 'go', a: 0, m: 'run' }); worldOrder(1, { k: 'gj' }); r.push(!!GO && !GO.in.includes(1)); GO = null;
      const h = A.findIndex(q => q.z === RLM); a.x = A[h].x + 150; a.y = A[h].y; applyOrder(1, { k: 'in', x: 0, y: 0, d: 0, tx: Math.round(a.x) + 8, ty: 9 }); r.push(a.tx === Math.round(a.x) + 8); huntStep(TK); r.push(!A[h].fz && A[h].tg === 1); const w1 = saveWorld(__n), sh = simHash(); r.push(w1.length < 700000 && loadWorld(w1) && simHash() === sh && A.length === HUNT.length);
      const bo = A[RBA]; bo.fz = 0; PL[1].x = bo.x + 100; PL[1].y = bo.y; PL[1].hp = PL[1].max = 1e4; for (let i = 0; i < 140; i++) huntStep(TK); const w2 = saveWorld(__n), s2 = simHash(), nz = RZ.length; RZ = []; r.push(nz >= 7 && loadWorld(w2) && RZ.length === nz && simHash() === s2); const w3 = JSON.parse(w2); w3.RZ[0].h = 1e9; r.push(!loadWorld(JSON.stringify(w3)));
      const b = PL[1]; b.x = RPE[0] + 92 - WX0; b.y = RPE[1] + 24 - WY0; worldOrder(1, { k: 'tp', r: 1 }); r.push(b.zn === 30); loadWorld(w0); return r })()`);
    check(name + ': the Forgotten Realm: only through a repaired portal, only out by it, not pulled into fights, and the copy keeps it', rl.every(Boolean), JSON.stringify(rl));
    // the elven treetops: a teammate walks up the stairs in the lockstep world; a copy keeps them up there; the healer only heals up there; nothing on the ground can reach them
    const elv = await ev(`(() => { const w0 = saveWorld(__n), r = []; WP = 'town'; GO = null; for (const q of PL) if (q) { q.left = false; q.tw = false; q.busy = 0; q.away = false; q.ghost = false; q.zn = 0 } const a = PL[1], b = PL[0]; a.zn = 28; a.x = 690; a.y = 1590; a.max = 100; a.hp = 50;
      worldOrder(1, { k: 'eh' }); r.push(a.hp === 50); const walk = L => { for (const [x, y] of L) for (let i = 0; i < 900; i++) { const dx = x - a.x, dy = y - a.y, l = Math.sqrt(dx * dx + dy * dy); if (l < 5) break; a.ix = dx / l; a.iy = dy / l; townStep() } a.ix = a.iy = 0 };
      walk(ELST.P.filter((q, i) => i % 2 === 1 || i > 23)); walk([[600, 1440]]); r.push(a.zn === ELZ && Math.abs(a.x - 600) < 9 && a.hp > 0); const h = simHash(), w = saveWorld(__n); a.zn = 28; r.push(simHash() !== h); r.push(loadWorld(w) && PL[1].zn === ELZ && simHash() === h);
      const c = PL[1]; c.hp = 50; worldOrder(1, { k: 'eh' }); r.push(c.hp === c.max); const bad = JSON.parse(w); bad.PL[1].zn = ZONES.length; r.push(!loadWorld(JSON.stringify(bad)));
      const m = A.find(q => q.z === 28 && ANI[q.t].b === 'agg'); c.x = m.x; c.y = m.y; c.hp = c.max; for (let i = 0; i < 120; i++) huntStep(TK); r.push(m.tg !== 1 && c.hp === c.max); worldOrder(1, { k: 'tp' }); r.push(PL[1].zn === 0); loadWorld(w0); return r })()`);
    check(name + ': the elven treetops: walking up the stairs in the shared world, the copy keeps you up there, Sylwen heals only up there, no monster reaches you', elv.every(Boolean), JSON.stringify(elv));
    // creatures with nobody near stand still everywhere: they aren't stepped or copied; a player or a trap wakes them; a copy with some missing is refused
    const rest = await ev(`(() => { const w0 = saveWorld(__n), r = []; WP = 'town'; GO = null; TR = []; for (const q of PL) if (q) { q.left = false; q.tw = false; q.busy = 0; q.away = false; q.ghost = false; q.zn = 0; q.x = 400; q.y = 405; q.hp = q.max = 1e5 } A = mkAnimals(); huntStep(TK);
      r.push(A.filter(a => !a.fz).length < 400); const i = A.findIndex(a => a.z === 29), b = A[i], far = JSON.stringify(b); r.push(!!b && b.fz === 1); for (let k = 0; k < 60; k++) huntStep(TK); r.push(JSON.stringify(b) === far);
      const z = PL[1]; z.zn = b.z; z.x = b.hx + 900; z.y = b.hy; huntStep(TK); r.push(b.fz === 0); for (let k = 0; k < 300; k++) huntStep(TK); b.hp -= 1; const w = saveWorld(__n), h = simHash(); r.push(w.length < 200000 && loadWorld(w) && simHash() === h && A[i].hp === b.hp);
      const c = JSON.parse(w); c.A.splice(0, 1); r.push(!loadWorld(JSON.stringify(c))); A[i].dead = 5; PL[1].zn = 0; PL[1].x = 400; PL[1].y = 405; huntStep(TK); r.push(A[i].dead < 5 && !A[i].fz); for (let k = 0; k < 320; k++) huntStep(TK); r.push(A[i].dead === 0 && A[i].fz === 1 && A[i].hp === ANI[A[i].t].hp);
      TR = [{ id: 1, o: 0, k: Object.keys(TRAPS)[0], z: 29, x: A[i].hx + 300, y: A[i].hy, t: 0, a: -1, c: '' }]; huntStep(TK); r.push(!A[i].fz); TR = []; loadWorld(w0); return r })()`);
    check(name + ': creatures with nobody near stand still, wake for a player or a trap, respawn, and are left out of the copy', rest.every(Boolean), JSON.stringify(rest));
    // a hidden tab keeps playing the turns that come in
    const hid = await ev(`(() => { const w0 = saveWorld(__n), on = {}, R0 = ROOM; enterRoom(Object.assign({}, __room, { on(k, f) { on[k] = f } })); ROOM = R0; NQ = []; curTicks = 0; const was = { n: __n }; Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
      for (let i = 0; i < 200; i++) on.turn({ n: __n++, orders: [] }); const left = NQ.length; delete document.hidden; for (let i = 0; i < 40; i++) on.turn({ n: __n++, orders: [] }); const r = [left <= 12, NQ.length >= 40]; NQ = []; curTicks = 0; CATCH = null; loadWorld(w0); return r })()`);
    check(name + ': a hidden tab keeps up with the game instead of falling behind', hid.every(Boolean), JSON.stringify(hid));
    // never stuck on the win / lose screen: a fault in this page's rewards still lets the world go back to town, and a
    // screen the world has finished with is closed
    const stuck = await ev(`(() => { const w0 = saveWorld(__n), fe = fightEnd; WP = 'fight'; OVER = 'won'; AFT = 1; for (const q of PL) if (q) { q.tw = false; q.left = false }
      fightEnd = () => { throw new Error('boom') }; let a; try { worldStep(); a = WP === 'town' } finally { fightEnd = fe }
      state = 'won'; P = PL[ME]; __turn([]); const b = state === 'town' && P === PL[ME]; loadWorld(w0); return [a, b] })()`);
    check(name + ': nobody is left stuck on the fight-over screen', stuck.every(Boolean), JSON.stringify(stuck));
    // after a win the team comes out in front of the dungeon keep; after a loss, in the town square
    // a world copy holds every dungeon (deep ones too) and every follower kind
    const deep = await ev(`(() => { const w0 = saveWorld(__n), o = JSON.parse(w0); o.F = [{ id: 1, o: 0, k: FOLS.length - 1, x: 1, y: 1, hp: 5, max: 5, cd: 0, flash: 0, wob: 0, sw: 0, sa: 0, mh: 1 }];
      o.E = [{ id: 2, t: 'dragon', x: 1, y: 1, hp: 5, max: 5, sc: 1, cd: 0, flash: 0, wob: 0, dir: 1, ai: AREAS.length - 1 }]; const ok = loadWorld(JSON.stringify(o)); const r = [ok !== false, F.length === 1, E.length === 1 && E[0].ai === AREAS.length - 1]; loadWorld(w0); return r })()`);
    check(name + ': a world copy keeps deep-dungeon foes and every kind of follower', deep.every(Boolean), JSON.stringify(deep));
    const out = await ev(`(() => { const w0 = saveWorld(__n), r = []; for (const o of ['won', 'lost']) { WP = 'fight'; OVER = o; for (const q of PL) if (q) { q.tw = false; q.left = false; q.zn = 0 } backToTown(); r.push(PL[ME].zn) } loadWorld(w0); return r })()`);
    check(name + ': a team comes out by the dungeon door, won or lost (it2, 2026-12-11)', out[0] === 5 && out[1] === 5, JSON.stringify(out));
    // a long backlog (joining or rejoining) shows the catching-up screen instead of the replay, and it goes once live
    const cu = await ev(`(async () => { const st = state; state = 'town'; CATCH = null; for (let k = 0; k < 40; k++) NQ.push({ n: __n++, orders: [] }); netFrame(.016); const a = !!CATCH;
      for (let k = 0; k < 200 && NQ.length; k++) netFrame(.05); await new Promise(r => setTimeout(r, 700)); netFrame(.016); const b = !CATCH; state = st; return [a, b] })()`);
    check(name + ': joining shows "Catching up" instead of a fast replay', cu.every(Boolean), JSON.stringify(cu));
    // rollback (test): drawing a run-ahead copy never changes the real world, the save or what is sent
    const roll = await ev(`(() => { const h0 = simHash(), g0 = JSON.stringify(G), n0 = __sent.length; SET.roll = 1; ROLLX = ''; PEND = [{ s: JSON.stringify({ k: 'in', x: 1, y: 0, d: 1, tx: 500, ty: 300 }), t: pNow() - .1 }]; LAT = .3; LSTEP = pNow();
      const sn = S.length, qn = QD.length, st = state; state = 'town'; P = PL[ME]; try { rollDraw() } catch (e) { /* drawing needs the arcade's kit here */ } state = st; SET.roll = 0; PEND = []; return [simHash() === h0, JSON.stringify(G) === g0, __sent.length === n0, ROLLX === '', S.length === sn && QD.length === qn] })()`);
    check(name + ': rollback drawing leaves the real world, the save, the network and the hit numbers alone', roll.every(Boolean), JSON.stringify(roll));
    // the run-ahead after the last boss must not open the exit in the real world (it2's "kicked out at once" bug)
    const rx = await ev(`(() => { const snap = saveWorld(__n), st = state; WP = 'fight'; for (const p of PL) if (p) { p.tw = false; p.ex = true } E = []; wave = FINAL; spawning = false; EXT = 0; OVER = '';
      SET.roll = 1; ROLLX = ''; PEND = []; LAT = .3; LSTEP = pNow(); state = 'play'; P = PL[ME]; try { rollDraw() } catch (e) {} const ok = EXT === 0 && OVER === '' && ROLLX === '';
      SET.roll = 0; state = st; loadWorld(snap); return ok })()`);
    check(name + ': the run-ahead never opens the exit or ends the fight in the real world', rx, String(rx));
    // it2's 'Floor 0' bug: the run-ahead building the keep's first floor must not leave that maze in the real world
    const rk = await ev(`(() => { const snap = saveWorld(__n), st = state; WP = 'fight'; for (const p of PL) if (p) { p.tw = false; p.zn = 0 } mode = 'keep'; cur = 4; KM = null; E = []; wave = 0; timer = .05; OVER = '';
      SET.roll = 1; ROLLX = ''; PEND = []; LAT = .3; LSTEP = pNow(); state = 'play'; P = PL[ME]; try { rollDraw() } catch (e) {} const ok = KM === null && wave === 0 && ROLLX === '';
      SET.roll = 0; state = st; loadWorld(snap); return ok })()`);
    check(name + ': the run-ahead never builds a keep floor in the real world', rk, String(rk));
    // it2: after a fight the end screen stays over the town until you close it
    const rs = await ev(`(() => { const snap = saveWorld(__n), st = state; WP = 'fight'; for (const p of PL) if (p) p.tw = false; state = 'won'; P = PL[ME]; RESC = null; backToTown();
      const up = !!RESC && state === 'town'; try { draw() } catch (e) {} const ok = BT.some(b => b.x < W && /OK/.test(b.t || b.l || '') ) || BT.filter(b => b.x < W).length === 1; RESC = null; state = st; loadWorld(snap); return [up, ok] })()`);
    check(name + ': the end screen stays over the town until you click OK', rs.every(Boolean), JSON.stringify(rs));
    // it2: another zone's hunting shows no hit numbers and plays no sounds here
    const zq = await ev(`(() => { const snap = saveWorld(__n), st = state; state = 'town'; P = PL[ME]; const o = PL.find(q => q && q !== P), a = A.find(x => x.z === 2 && !(x.dead > 0));
      P.zn = 0; o.zn = 2; o.ix = o.iy = 0; const n0 = S.length; hitAnimal(a, o, 3, 'melee'); const away = S.length === n0;
      P.zn = 2; hitAnimal(a, o, 3, 'melee'); const here = S.length > n0; state = st; loadWorld(snap); return [away, here] })()`);
    check(name + ": another area's fights show no hit numbers here; your own area's do", zq.every(Boolean), JSON.stringify(zq));
    // it2: another player's special, eating or summoning in a fight you're not in shows no numbers here
    const oq = await ev(`(() => { const snap = saveWorld(__n), st = state, r = []; const o = PL.find(q => q && q !== PL[ME]);
      WP = 'fight'; o.tw = false; o.ghost = false; o.spec = 100; o.hp = 1; o.max = 999; PL[ME].tw = true; PL[ME].zn = 0; quiet = false;
      let n0 = S.length; worldOrder(o.slot, { k: 'eat', f: 'trout', i: 0 }); r.push(S.length === n0 && o.hp > 1);
      PL[ME].tw = false; o.hp = 1; o.eat = 0; n0 = S.length; worldOrder(o.slot, { k: 'eat', f: 'trout', i: 0 }); r.push(S.length > n0);
      state = st; loadWorld(snap); return r })()`);
    check(name + ": a fight you're not in shows no numbers from other players' orders; your own fight still does", oq.every(Boolean), JSON.stringify(oq));
    // it2: on a server, 2 players whose games split apart are put back in step (the arcade only tells 3 or more)
    const fh = await ev(`(() => { const sv = SRV, rs = window.srvResync; let n = 0; window.srvResync = () => n++; SRV = 'official-1'; const l2 = PL[2].left; PL[2].left = false;
      FHN.clear(); FHS = 0; const r = [];
      fhMine(49, 'aa'); fhHear(1, { n: 49, h: 'aa' }); fhJudge(49); r.push(n === 0);
      fhMine(99, 'aa'); fhHear(1, { n: 99, h: 'bb' }); fhJudge(99); r.push(n === 0);
      fhMine(149, 'aa'); fhHear(1, { n: 149, h: 'bb' }); fhJudge(149); r.push(n === 1);
      FHS = 0; n = 0; fhMine(199, 'aa'); fhHear(1, { n: 199, h: 'bb' }); fhHear(2, { n: 199, h: 'aa' }); fhJudge(199); fhJudge(199); r.push(n === 0);
      const h0 = simHash(); worldOrder(1, { k: 'fh', n: 249, h: 'zz' }); r.push(simHash() === h0);
      PL[2].left = l2; SRV = sv; window.srvResync = rs; FHN.clear(); FHS = 0; return r })()`);
    check(name + ': a server game that splits from the other player rejoins (twice running, not in a majority); the check never changes the world', fh.every(Boolean), JSON.stringify(fh));
    check(name + ": hunting can't be farmed from a crafted copy, and real kills still pay", hunt.every(Boolean), JSON.stringify(hunt));

    // hiding and showing the tab can't hold a fight: coming back only winds the away time down
    await ev(`(() => { backToTown(); __turn([[0, { k: 'go', a: 0, m: 'run', mb: [] }]]); for (let i = 0; i < 105; i++) __turn([]);
      __turn([[-1, { k: 'away', slot: 0 }]]); for (let i = 0; i < 109; i++) __turn([]);
      __turn([[-1, { k: 'back', slot: 0 }]]); for (let i = 0; i < 9; i++) __turn([]);
      __turn([[-1, { k: 'away', slot: 0 }]]); for (let i = 0; i < 25; i++) __turn([]); })()`);
    check(name + ': hiding and showing the tab still ends in a retreat', await ev(`WP === 'town'`));
    await ev(`__turn([[-1, { k: 'back', slot: 0 }]])`);

    // an older version heard here: being out of sync is its doing, so this page leaves instead of reloading in a loop
    const old = await ev(`(() => { OLDV = false; __turn([[1, { k: 'v', v: GF_SIM - 1 }]]); sessionStorage.removeItem('gf.rejoin');
      return [OLDV, reloadOk(), reloadOk(), reloadOk()]; })()`);
    check(name + ': an older version is remembered, and rejoins stop after 2', old.join() === 'true,true,true,false', JSON.stringify(old));
    const f0 = await ev('performance.now()'); await page.waitForTimeout(300);
    check(name + ': frames keep coming', await ev(`(() => { let n = 0; return new Promise(r => { const f = () => { if (++n < 5) requestAnimationFrame(f); else r(true); }; requestAnimationFrame(f); }); })()`));
    // Leave runs once: the room's 'closed' after our own leave() must not run it again (that left CH empty, so nothing saved)
    const left = await ev(`(async () => { G = newG(); CH = 'leavetest01'; state = 'town';
      const r = { h: {}, players: [], turn: 0, slot: 0, closed: false, on(e, f) { this.h[e] = f; }, send() { return true; }, hash() {}, blob() {},
        caughtUp() { return true; }, sync() { return true; }, leave() { this.closed = true; this.h.closed({ msg: '' }); } };
      enterRoom(r); ONLINE = true; leaveOnline(''); await new Promise(res => setTimeout(res, 300));
      return { state, online: localStorage.getItem('gf.online') }; })()`);
    check(name + ': leaving an online game goes back to the title once, and saving still works', left.state === 'title' && left.online === null, JSON.stringify(left));
    if (errs.length) { console.log(name, 'page errors:', errs); failed++; }
    // it2 (2026-12-23): picking a dungeon only sends the order. It used to change the shared world on that page, which then reloaded itself twice
    await ev(SETUP);
    const pick = await ev(`(() => { __turn([0, 1, 2].map(i => [i, { k: 'v', v: GF_SIM }])); G.un = AREAS.length - 1; G.clr = AREAS.map(() => 1); G.spc = SPF.map(() => 1);
      const h = simHash(), r = []; for (const [a, m] of [[2, 'run'], [1, 'boss'], [4, 'keep'], [3, 'sboss']]) { __sent.length = 0; state = 'town'; goFight(a, m);
        r.push(simHash() === h && cur === 0 && mode === 'run' && __sent.some(o => o.k === 'go' && o.a === a && o.m === m)); }
      // a page that reloads in the countdown: the server's copy still has it in the team
      const sv = SRV; __turn([[0, { k: 'go', a: 0, m: 'run', mb: [] }]]); const n0 = !!(GO && GO.in.includes(0)), w = saveWorld(__n); MYGO = false; SRV = 'official-1';
      r.push(n0 && loadWorld(w) && !!GO && GO.in.includes(0)); SRV = sv; return r; })()`);
    check(name + ': picking a dungeon never changes the world on your own page, and a reload in the countdown keeps your place (it2)', pick.every(Boolean), JSON.stringify(pick));
    // it2 (2026-12-18): the market. List, buy, take back, limits, a world copy, a seller leaving, and a replayed turn pays nothing
    await ev(SETUP);
    const mk = await ev(`(() => { const r = {};
      __turn([0, 1, 2].map(i => [i, { k: 'v', v: GF_SIM }]));
      G.inv[5] = 'w:melee:2'; const bank0 = G.bank;
      __turn([[0, { k: 'ml', i: 5, id: 'w:melee:2', p: 500 }]]);
      r.listed = MKT.length === 1 && MKT[0].s === 0 && G.inv[5] === null && G.mk.length === 1;
      __turn([[1, { k: 'mb', l: MKT[0].l, id: 'w:melee:2', p: 400 }]]); r.wrongPrice = MKT.length === 1;
      __turn([[1, { k: 'mb', l: MKT[0].l, id: 'w:melee:2', p: 500 }]]);
      r.sold = MKT.length === 0 && G.mk.length === 0 && G.bank === bank0 + 475;
      __turn([1, 2, 3, 4, 5].map(i => [1, { k: 'ml', i, id: 'f:trout', p: 50 + i }])); r.max4 = mkMine(1).length === 4;
      const l1 = MKT[0].l, cash0 = cash(), bag0 = G.inv.filter(Boolean).length;
      __turn([[0, { k: 'mb', l: l1, id: 'f:trout', p: MKT[0].p }]]);
      r.bought = mkMine(1).length === 3 && cash() === cash0 - 51 && G.inv.filter(Boolean).length + (G.inv.some(v => v && String(v).startsWith('f:trout:')) ? 1 : 0) >= bag0;
      const n0 = __n - 1, b1 = G.bank; applyTurn({ n: n0, orders: [[0, { k: 'mb', l: MKT[0].l, id: 'f:trout', p: MKT[0].p }]] });
      r.replayFree = G.bank === b1 && cash() === cash0 - 51;
      const copy = saveWorld(__n); MKT = []; MKN = 0; r.copy = loadWorld(copy) && MKT.length === 2 && MKN === 5;
      __turn([[1, { k: 'ml', i: 0, id: 'x', p: 5 }], [1, { k: 'ml', i: 0, id: 'f:trout', p: -5 }], [2, { k: 'ml', i: 0, id: 'e:1', p: 5 }]]); r.junk = MKT.length === 2;
      G.inv[9] = 'w:ranged:1'; __turn([[0, { k: 'ml', i: 9, id: 'w:ranged:1', p: 900 }]]); const mine = mkMine(0)[0];
      __turn([[1, { k: 'mu', l: mine.l }]]); r.notTheirs = mkMine(0).length === 1;
      __turn([[0, { k: 'mu', l: mine.l }]]); r.back = !mkMine(0).length && G.inv.includes('w:ranged:1') && !G.mk.length;
      __turn([[-1, { k: 'left', slot: 1 }]]); r.leftGone = MKT.length === 0;
      G.inv[9] = null; G.mk = [{ l: 999, id: 'w:ranged:1', w: MSID }]; const st0 = state; state = 'town'; mkSync(); state = st0;
      r.sync = !G.mk.length && G.inv.includes('w:ranged:1');
      return r; })()`);
    check(name + ': the market: list, buy at the listed price only, 4 each, 5% fee, take back, junk refused, kept in a world copy, gone when the seller leaves, a replay pays nothing, unsold things come back (it2)', Object.values(mk).every(Boolean), JSON.stringify(mk));
    await b.close();
  }
  const a = runs.chromium, w = runs.webkit;
  const bad = a.findIndex((x, i) => x !== w[i]);
  check('Chromium and WebKit agree on every fingerprint of the shared world', bad < 0 && a.length === w.length, bad < 0 ? a.length + ' fingerprints' : a[bad] + ' vs ' + w[bad]);
  console.log(failed ? `\n${failed} check(s) failed` : '\nAll online checks passed');
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
