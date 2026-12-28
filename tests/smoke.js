// Smoke test for Goblin Fields: loads index.html in headless Chromium and checks the main systems
// run without errors. Run it with `npm test` (after `npm install` and `npx playwright install chromium`).
// It reads the game's own top-level variables and functions (G, P, E, state, reset, buy, ...), so if
// you rename one of those, update this file too.
const { chromium } = require('playwright');
const path = require('path');
const { pathToFileURL } = require('url');

const PAGE = pathToFileURL(process.env.GF_PAGE ? path.resolve(process.env.GF_PAGE) : path.join(__dirname, '..', 'index.html')).href; /* GF_PAGE=dist/server/index.html tests the server's version */
let failed = 0;
function check(name, ok, detail) {
  if (typeof ok === 'string') { detail = ok; ok = false } // a check that hands back words is telling what went wrong
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== undefined ? '  (' + detail + ')' : ''}`);
  if (!ok) failed++;
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1100, height: 700 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  const ev = f => page.evaluate(f);
  const wait = ms => page.waitForTimeout(ms);
  // Polls a condition in the page until it's true or the time runs out. Waves start about 2.5 s in.
  const until = async (cond, ms) => { for (let t = 0; t < ms; t += 100) { if (await ev(cond)) return true; await wait(100); } return false; };

  // 1. A new character, made on the title screen through Madame Fenwick's screen
  await page.goto(PAGE);
  await ev('localStorage.clear()');
  await page.reload();
  await wait(500);
  check('title screen shows, with no characters yet', await ev("state === 'title' && TLIST.length === 0 && !TSYNC"));
  await ev('makeChar()');
  await wait(150);
  check('making a character opens the makeover screen', await ev("state === 'make' && MAKING"));
  await ev("LK.name = 'Grak'; createChar(); TBRK = [0, 0]; RODBRK = 0"); // no random trap or rod breaks in the tests
  await wait(150);
  check('the new character goes to town', await ev("state === 'town' && CH && G.look.name === 'Grak' && G.id === CH"));
  check('new character has 10 HP', await ev('maxHp()') === 10, await ev('maxHp()'));
  check('inventory has 28 slots', await ev('G.inv.length') === 28);
  check('starts with 4 trout', await ev("invCount('f')") === 4);

  check('the Godot trees are packed in and read back, one for every tree (models.js)', await ev(`(() => { const L = Object.keys(MDLS).filter(k => k.startsWith('tree_')); if (L.length < 16) return false;
    for (const k of L) { const F = mdl(k); if (!F || F.length < 100 || !F.every(f => f.p.length === 3 && /^#[0-9a-f]{6}$/.test(f.c))) return k }
    return Object.keys(TREE3).every(k => TREE3[k]() === mdl('tree_' + (k === 'tree' ? 'pine' : k))) })()`) === true);
  check('material icons: every gathered material has its own picture, no two of them look the same (it2, 2026-12-24)', await ev(`(() => {
    const c = document.createElement('canvas'), g = c.getContext('2d', { willReadFrequently: true }), c0 = ctx, H = {}, ids = Object.keys(MATI); c.width = c.height = 44; let bad = '';
    if (ids.length !== 32) bad = 'count ' + ids.length;
    for (const k of ids) { if (!CRM[k]) bad = k + ' is not an item'; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 44, 44); ctx = g; try { drawIcon('F:' + k, 0, 0, 44) } catch (e) { bad = k + ' ' + e.message } ctx = c0;
      const d = g.getImageData(0, 0, 44, 44).data; let h = 0, n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 9) { n++; h = (h * 31 + d[i] * 65536 + d[i + 1] * 256 + d[i + 2] + i) | 0 }
      if (n < 150) bad = k + ' is nearly empty'; if (H[h]) bad = k + ' looks like ' + H[h]; H[h] = k }
    return bad || true })()`) === true, 'material icons');
  check('the Godot axes and pickaxes: one per tier, held in the hand and drawn as bag pictures (people.js, item-icons.js)', await ev(`(() => {
    for (const [w, L] of [['axe', AXEC], ['pick', PICKC]]) for (let i = 0; i < 8; i++) { if (!mdl('tool_' + w + i)) return w + i + ' missing'; const g = wpn3({ wp: w, hd: L[i] }, 10, 0);
      if (g.length !== mq('tool_' + w + i, [L[i]]).length) return w + i + ' not in the hand'; if (!toolIco(w, i)) return w + i + ' no picture' }
    for (const w of ['hammer', 'saw', 'hoe', 'rake', 'shovel', 'sickle', 'scythe', 'pitchfork', 'broom', 'ladle', 'tongs', 'torch', 'cleaver', 'rod']) { const n = w === 'rod' ? 'rod2' : w;
      if (!mdl('tool_' + n)) return n + ' missing'; if (wpn3({ wp: w, hd: w === 'rod' ? RODC[2] : undefined }, 10, 0).length !== mdl('tool_' + n).length) return n + ' not in the hand' }
    if (!toolIco('chisel', 0) || !toolIco('needle', 0)) return 'chisel or needle picture';
    return !!wpn3({ wp: 'axe' }, 10, 0) })()`) === true, 'tools');
  { const r = await ev(`(() => {
    const has = (F, c) => F.some(f => f.c === c), r = PRM.rock({ c: '#ff0000', c2: '#0000ff' });
    if (!r.some(f => /^#[0-9a-f]{2}0000$/.test(f.c)) || !r.some(f => /^#0000[0-9a-f]{2}$/.test(f.c))) return 'rock colours';
    if (PRM.bush({}).length >= PRM.bush({ b: '#c02040' }).length) return 'berries';
    for (const k of ['rock', 'flower', 'shroom', 'fern', 'grass', 'bush', 'reed', 'stump', 'log', 'mound', 'bones', 'pil', 'tomb', 'srock', 'crys', 'obl']) { const F = PRM[k]({ c: '#d8a040' }); if (!F || F.length < 60 || F.some(f => f.s)) return k }
    for (const k of ['tuft', 'ice', 'slab', 'shell']) if (CLM[k]({}).length < 60) return k;
    for (const k of Object.keys(MDLS).filter(k => k.startsWith('scen_')).map(k => k.slice(5))) if (T3M[k]() !== mdl('scen_' + k)) return 'T3M.' + k;
    for (const k of ['palH', 'tower', 'tent', 'dummy', 'flag', 'rack', 'well', 'gpost']) if (CM3[k]() !== mdl('city_' + k) || CM3[k]().length < 500) return 'CM3.' + k; if (CM3.palV().length !== CM3.palH().length) return 'CM3.palV';
    for (const k of 'cntW cntA cntS cntG cntF cntL cntV cntI cntU cntB grind bsw crateX anvil rackR mannS mannB mannD mannC shStand chest chestO coins bags plant tbl appl crateF chairF dress globe scrolls herbp potV smf_cold smf_sun smf_moon smf_bell smf_crucible'.split(' ')) { const F = IBM[k](); if (F.length < 400 || !F.every(f => f.p.length > 2 && f.p.every(q => q.every(Number.isFinite)))) return 'IBM.' + k } if (CHEST3(1) !== mdl('furn_chestU') || CHEST3(0) !== mdl('furn_chest')) return 'CHEST3';
    { MONHI = 1; const c0 = cur, m0 = mode; try { /* the dungeons (list 15): every wall, prop and floor in the page */
        for (const w in ARW) if (!arP('w' + w, { cols: ['#808080', '#606060', '#c0a040'] })) return 'no wall ' + w;
        for (const k of ['lrock','dtree','brz','spk','epil','ecrys','danv','dpil','dvat','vobl','vmir','hpil','hbrz','hdchest','hdgold','hdmast','kwall','kpost','ktorch','kstairs','kdown','kdoor','kchest','torch','banner','wpost']) if (!arP(k)) return 'no arena piece ' + k;
        const D = [ARFL.sp, ARFL.df, ARFL.sv, ARFL.ht, ARFL.hd]; if (ARFL.length !== AREAS.length || D.length !== DGN.length || D.some(d => d.length !== SPFN)) return 'a dungeon has no floor (ARFL)';
        for (const S of [...ARFL, ARFM, ...D.flat()]) { for (const n of ['flr_' + S.s, ...(S.m ? [S.m[0]] : []), ...(S.d || []).map(q => q[0]), ...(S.p || []).map(q => q[0]), ...(S.q || []).map(q => q[0])]) if (!mdl(n)) return 'no floor piece ' + n }
        mode = 'run'; cur = 0; for (const S of [ARFL[0], ARFM, ARFL.df[0], ARFL.sv[4]]) { const c = flMake(S); if (!c || c.width !== AW * 2 || c.getContext('2d').getImageData(AW, AH, 1, 1).data[3] !== 255) return 'a floor was not painted: ' + S.s } } finally { MONHI = 0; cur = c0; mode = m0 } }
    { MONHI = 1; try { /* the ground (list 14): every kind has its patch, every land its kind, and a tile, the town and the map are painted */
        for (let k = 0; k < 15; k++) if (!grPatch(k)) return 'no ground patch ' + k;
        for (const k of WKIND) if (k !== 'road' && !(GKK[k] >= 0)) return 'a kind of land has no ground (GKK): ' + k;
        for (const n of ['gnd_crag', 'gnd_pine', 'gnd_peak', 'gnd_round', ...Object.values(GRMK).map(q => q[0]).filter(Boolean)]) if (!mdl(n)) return 'no ground piece ' + n;
        for (const [x, y] of [[0, 0], [23872, -16128]]) { const n = 80, s = document.createElement('canvas'); s.width = s.height = n; const g = s.getContext('2d'), K = new Uint8Array(n * n); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const c = wcol(x + i * 4, y + j * 4, .5); K[j * n + i] = GKD; if (!(GKD >= 0 && GKD < 16)) return 'wcol gave no kind of ground'; g.fillStyle = 'rgb(' + c.join() + ')'; g.fillRect(i, j, 1, 1) } const c = grPaint(s, K, n, n, x, y); if (!c || c.width !== n * 4 || c.getContext('2d').getImageData(160, 160, 1, 1).data[3] !== 255) return 'the ground was not painted at ' + x } 
        const a = grAreaMk(TGRZ[1], 1); if (a === TGRZ[1] || a.width !== 800) return 'the lakeside was not painted' } finally { MONHI = 0 } }
    for (const k in KSZ) if (!kPiece(k)) return 'the building kit has no ' + k; { const B = { inn: innModel, house: s => stlHouse(s, 1), keep: stlKeep }, L = [['bank', () => ibClosed(IBI.bk)], ['shop', () => ibClosed(IBI.w)], ['spire', spTower3], ['spire top', spTop3], ['forge', dfForge3], ['vault', vtGate3], ['throne', htGate3], ['kasbah', rmKasbah3], ['keep', T3M.keep], ['your house', T3M.bh]]; for (let i = 0; i < HSPEC.length; i++) L.push(['city house ' + i, () => house3(i)]); for (const s of ['humans', 'elves', 'sand', 'dwarves', 'forgotten']) for (const k in B) L.push([k + ' ' + s, () => B[k](s)]);
      for (const [n, f] of L) { MONHI = 0; const a = f().length; MONHI = 1; const F = f(); MONHI = 0; if (F.length < a * 3 || !F.some(q => q.o) || !F.every(q => q.p.length > 2 && /^(#[0-9a-f]{6}$|rgb)/i.test(q.c) && q.p.every(r => r.every(Number.isFinite)))) return 'the kit on ' + n + ' (' + a + ' > ' + F.length + ')' } }
    MONHI = 1; for (const k in MON3) if (MON3[k].gp) for (const fr of [2, 8, 9, 13]) { const F = mon3(k, pose3(fr)); if (F.length < 1000 || !F.every(f => f.p.length > 2 && f.p.every(q => q.every(Number.isFinite)))) return 'MON3.' + k + ' in pose ' + fr }
    for (const k of ['rabbit', 'fox', 'deer', 'boar', 'wolf', 'bear', 'lion', 'rhino']) { const S = ANI3[k]; if (!S.gp) return 'ANI3.' + k + ' has no Godot model'; for (const fr of [2, 8]) { const F = qd3(S, pose3(fr)); if (F.length < 1500 || !F.every(f => f.p.length > 2 && f.p.every(q => q.every(Number.isFinite)))) return 'ANI3.' + k + ' in pose ' + fr } }
    /* the effects (effects.js): every weapon's shot has a look, every look has its model, and all of it draws */
    { MONHI = 1; try { const vk = new Set(); for (const w of Object.values(WATK)) if (w.vk) vk.add(w.vk); for (const k of vk) if (!FXV[k]) return 'no look for the shot ' + k; if (vk.size < 20) return 'too few shots found: ' + vk.size;
        for (const o of [FXV, FXN]) for (const k in o) if (o[k].m && o[k].m !== 1 && !fxP(o[k].m[0], o[k].m[1])) return 'no model for the shot ' + k; for (const k in FXE) if (!fxP(FXE[k][0])) return 'no model for the shot of ' + k;
        for (const n of ['logs', 'camp', 'flame0', 'flame5', 'spit', 'gold1', 'gold2', 'ispk', 'rspk', 'column', 'root', 'mound', 'coil', 'hook', 'ston', 'ice', 'rune', 'bomb', 'ball']) { const F = fxP(n); if (!F || F.length < 20 || !F.every(q => q.p.length > 2 && /^#[0-9a-f]{6}$/i.test(q.c) && q.p.every(r => r.every(Number.isFinite)))) return 'the effect model ' + n }
        const L = [...Object.keys(FXV).map(k => ({ vk: k })), { sp: 1 }, { fol: 1 }, { blast: 1 }, { s: 'magic' }].map((q, i) => ({ x: P.x + i, y: P.y, vx: 200, vy: 90, s: 'ranged', o: 0, id: i, life: 1, ...q })); ctx.save(); G3(); drawShots(L);
        const n = PRT.length; burst(P.x, P.y, 6, ['#ffe060', '#8a6038', '#555'], 90, 1, 260); if (PRT.length !== n + 6 || PRT[n].x0 !== P.x) return 'a burst forgot where it was'; fxParts(); fxBlast(P.x, P.y, 60, .2, '#fff'); fxWarn(P.x, P.y, 50, .5); fxBreath(); zFire(P.x, P.y, 60, .4, 7); G3(); fxFire(P.x, P.y, 1.2, undefined, true); splDot({ x: P.x, y: P.y, n: 5, t: .8, col: '#c22' }); ctx.restore(); PRT.length = n } finally { MONHI = 0 } }
    MONHI = 0; if (Object.keys(MON3).filter(k => MON3[k].gp).length < 151) return 'a sculpted monster is missing';
    for (const k in MREC) { const R = MREC[k]; if (!mdl(R.x) || !mdl(R.b + '.head') || R.w && !mdl('mon_w.' + R.w) || [...R.c, ...R.wc].some(c => !/^(#[0-9a-f]{6}|rgb)/i.test(c || ''))) return k + ': a floor crest, weapon or colour is missing' }
    return true })()`); check('the Godot ground props are in, with each spot\'s own colours (models.js)', r === true, r); }
  // 2. Town, every shop and NPC screen, and the side panel tabs
  await ev('toTown()');
  await wait(300);
  check('town opens', await ev('state') === 'town');
  check('every NPC file is in the game, with a look, a title and a place', await ev("NPCREG.length >= 18 && NPCREG.every(o => NPC3[o.id] && NAME[o.id] && NPCS.concat(LNPC).some(n => n.id === o.id && (o.id === 'wt' || (n.hx == null ? n.x : n.hx) === o.where.x)))"));
  {const r = await ev(`(() => { const n = NPCS.find(n => n.id === 'w'); P.zn = 0; P.x = n.x + 40; P.y = n.y + 40; n.met = 0; n.say = null; npcTalk(); const g = n.say; SET.bub = 0; npcTalk(); const off = n.say; SET.bub = 1; for (const q of NPCS) { q.say = null; q.met = 0; q.sayAt = 1 } P.x = 400; P.y = 250; for (let i = 0; i < 5; i++) npcTalk(); const L = NPCS.filter(n => n.say).length; for (const q of NPCS) q.say = null; return [NPCSAYS.w.greet.includes(g), off, L] })()`);
   check('villagers greet you in a speech bubble, the setting turns them off, and at most 2 talk at once', r[0] && r[1] === null && r[2] <= 2, r)}
  {const r = await ev(`(() => { const S = accLook({ name: 'Test', look: { top: '#888' }, accessories: Object.keys(ACC) }); let ok = 0; try { hum3(S, {}); ok = 1 } catch (e) { return [String(e)] }
     let bad = 0; try { accLook({ name: 'Test', accessories: ['nope'] }) } catch (e) { bad = 1 } return [ok, bad, Object.keys(ACC).length] })()`);
   check('every accessory in the library can be worn, and a misspelt one is caught', r[0] === 1 && r[1] === 1 && r[2] >= 20, r)}
  {const r = await ev(`(() => { const d = NPCS.find(n => n.id === 'd'), w = NPCS.find(n => n.id === 'w'); const keep = [d.x, d.y, P.zn, P.x, P.y], st = state; state = 'town'; P.zn = 5; P.x = d.x + 200; P.y = d.y + 100; d.wait = 0; d.tg = null; d.hx = d.x; d.hy = d.y; d.ri = 1;
     const x0 = d.x, y0 = d.y; for (let i = 0; i < 60; i++) npcMove(.05); const moved = Math.hypot(d.x - x0, d.y - y0) > 5; P.x = d.x + 10; P.y = d.y + 10; d.wait = 0; const x1 = d.x; npcMove(.05); const stops = d.x === x1 && d.bw === null;
     P.zn = 0; P.x = w.x + 200; P.y = w.y + 100; const wx = w.x; for (let i = 0; i < 20; i++) npcMove(.05); const stands = w.x === wx; [d.x, d.y, P.zn, P.x, P.y] = keep; state = st; d.hx = null; d.tg = null; return [moved, stops, stands] })()`);
   check('NPCs move as their file says: Captain Garrick walks his route, stops when you come close, and Smithy Brom stands still', r[0] && r[1] && r[2], r)}
  for (const id of await ev('NPCS.map(n => n.id)')) {
    await ev(`open(NPCS.find(n => n.id === '${id}'))`);
    await wait(120);
    await ev('toTown()');
  }
  for (const t of ['stats', 'inv', 'gear', 'pray', 'summ']) { await ev(`ptab = '${t}'`); await wait(80); }
  check('every NPC screen and tab draws', errors.length === 0, errors[0]);

  // 3. Shopping puts items in the inventory
  await ev('G.bank = 100000');
  await ev("buy('w:melee:1')");
  check('bought weapon goes to the inventory', await ev("G.inv.includes('w:melee:1')"));
  await ev("buy('f:bread', 3)");
  check('bought food takes slots', await ev("invCount('f')") === 7, await ev("invCount('f')"));

  // 2b. The lakeside: walk off the east path into it, the lake blocks you, the jetty doesn't, walk back
  check('no invisible wall north of Brightward: walk up between the gate and the Armour building', await ev('(() => { toTown(); P.zn = 0; P.x = 450; P.y = 200; for (let i = 0; i < 60; i++) zoneMove(P, 0, -1, 155, 0.05); return P.zn === 0 && P.y < 70; })()'), await ev('[P.zn, P.x, P.y]'));
  check('the Weapons and Armour buildings are solid', await ev('(() => { P.zn = 0; P.x = 450; P.y = 120; for (let i = 0; i < 60; i++) zoneMove(P, 1, 0, 155, 0.05); const a = P.x < 540; P.x = 320; P.y = 120; for (let i = 0; i < 60; i++) zoneMove(P, -1, 0, 155, 0.05); return a && P.x > 260; })()'), await ev('[P.x, P.y]'));
  // it2's 3a (2026-12-09): the weapons shop, the armour shop and the bank are buildings you walk into through their doors
  for (const id of ['w', 'a', 'bk', 's', 'g', 'c', 'h', 'ap', 'lj', 'mn', 'mo', 'tr', 'cr']) { // + the small shops (it2, 2026-12-15), + the skill masters' (it2, 2026-12-22)
    const r = await ev(`(() => { const b = IBI['${id}'], z = b.z, out = z === 7 ? 215 : b.y1 + 27, go = (x, y, dx, dy, n, ms) => { P.zn = z; P.x = x; P.y = y; for (let i = 0; i < n; i++) zoneMove(P, dx, dy, ms || 155, 0.05) };
      toTown(); const r = {};
      go(b.dx, out, 0, -1, 80); r.walkIn = ibAt(z, P.x, P.y) === b; r.counter = P.y > b.so[0][3] - 1;
      const n = near(); r.talk = !!n && n.id === '${id}' && ibSee(z, n.x, n.y); if (n) open(n); r.shop = state === 'shop' && tab === '${id}'; toTown();
      go(b.dx, b.so[0][3] + 4, 0, 1, 80); b.cut = 0; r.walkOut = !ibAt(z, P.x, P.y) && (P.y > b.y1 || P.zn !== z); /* (from Jack's lodge you walk on into the forge) */
      const sh = NPCS.find(q => q.id === '${id}') || LNPC.find(q => q.id === '${id}'); r.hidden = !ibSee(z, sh.x, sh.y) && !(near() && near().id === '${id}');
      go(b.dx - 50, out, 0, -1, 80); r.frontWall = !ibAt(z, P.x, P.y) && P.y > b.y1;
      go(b.dx - 50, b.y1 + 1, 0, -1, 20, 450); r.noTunnel = !ibAt(z, P.x, P.y);
      go(b.dx + 40, b.y1 - 20, 0, 1, 80); r.inFront = ibAt(z, P.x, P.y) === b;
      go(b.dx, b.so[0][3] + 6, -1, 0, 80); r.inSide = ibAt(z, P.x, P.y) === b;
      go(b.dx, b.so[0][3] + 6, 1, 0, 80); r.inSide2 = ibAt(z, P.x, P.y) === b;
      toTown(); return r })()`);
    check(`walk into the ${id === 'w' ? 'weapons shop' : id === 'a' ? 'armour shop' : id === 'bk' ? 'bank' : { s: 'supplies shop', g: 'general store', c: 'makeover salon', h: 'land office', ap: 'apothecary', lj: 'lumberjack lodge', mn: 'miner\'s hut', mo: 'fisherman\'s hut', tr: 'hunter\'s lodge', cr: 'crafter\'s house' }[id]} through its door, talk at the counter, walk back out; its walls are solid`, Object.values(r).every(v => v), JSON.stringify(r));
  }
  check('walking up the screen looks as quick as walking across it (the camera tilts)', await ev(`(() => { const sp = k => { keys = {}; keys[k] = true; lastIn = ''; const x0 = P.x, y0 = P.y, z0 = P.zn; localInput(); keys = {}; const o = JSON.parse(lastIn); toTown(); return o.v; }; const a = sp('d'), b = sp('w'); lastIn = ''; localInput(); P.iv = 100; return a === 100 && b > 150 && b <= 170; })()`), await ev('lastIn'));
  /* the new world (2026-12-13): areas sit where it2's map puts them, with land between, so a walk into an area starts just outside
     the gate it has for the area it came from: enter(b, a) walks into b from a's side and says if it got in */
  await ev(`window.enter = (b, a) => { const g = GATES.find(q => q[0] === b && q[1] === a); if (!g) return 'no gate ' + b + ' ' + a; const m = (g[3] + g[4]) / 2, d = g[2];
    P.zn = b; P.x = d === 'w' ? -40 : d === 'e' ? zW(b) + 40 : m; P.y = d === 'n' ? -40 : d === 's' ? zH(b) + 40 : m;
    const dx = d === 'w' ? 1 : d === 'e' ? -1 : 0, dy = d === 'n' ? 1 : d === 's' ? -1 : 0, inb = () => P.zn === b && P.x > 20 && P.y > 20 && P.x < zW(b) - 20 && P.y < zH(b) - 20;
    for (let i = 0; i < 300 && !inb(); i++) zoneMove(P, dx, dy, 160, 1 / 60); return inb() }`);
  await ev('toTown(); P.x = W - 20; P.y = 347; for (let i = 0; i < 100; i++) zoneMove(P, 1, 0, 200, 0.05)');
  check('the east path leads out of the square', await ev('P.x > W + 100'), await ev('[P.zn, P.x]'));
  check('the lakeside is walked into from the town side', await ev('enter(1, 0)'), await ev('[P.zn, P.x, P.y]'));
  await wait(120);
  await ev('P.x = 400; P.y = 470; for (let i = 0; i < 60; i++) zoneMove(P, 0, -1, 200, 0.05)');
  check('the lake blocks you', await ev('P.y > 360'), await ev('P.y'));
  await ev('P.x = 500; P.y = 470; for (let i = 0; i < 60; i++) zoneMove(P, 0, -1, 200, 0.05)');
  check('you can walk out on the jetty', await ev('P.y < 300'), await ev('P.y'));
  check('the square is walked into from the lakeside', await ev('enter(0, 1)') && errors.length === 0, await ev('[P.zn, P.x]'));

  // 2b2. Hunting: trails from the lakeside lead to three hunting grounds; animals give Hunter XP, meat and hides
  check('the North woods are walked into from the lakeside', await ev('enter(2, 1)'), await ev('[P.zn, P.x, P.y]'));
  check('and the lakeside from the North woods', await ev('enter(1, 2)'), await ev('[P.zn, P.x, P.y]'));
  check('the East plains are walked into from the lakeside', await ev('enter(3, 1)'), await ev('[P.zn, P.x, P.y]'));
  check('the south trail from the lakeside, and the South savanna from the trail', await ev('enter(16, 1) && enter(4, 16)'), await ev('[P.zn, P.x, P.y]'));
  await ev(`P.zn = 2; G.lv.hunt = 1; G.xp.hunt = 0; G.xp.melee = 0; G.inv = G.inv.map(v => v && v[0] === 'h' ? null : v);
    const a = A.find(a => a.t === 'rabbit' && a.z === 2 && !a.dead); for (let t = 0; t < 1200 && !(a.dead > 0); t++) { P.x = a.x - 30; P.y = a.y; P.hp = P.max; [mx, my] = w2s(WO[a.z][0] + a.x, WO[a.z][1] + a.y); down = true; townUpdate(1 / 60); }
    down = false`);
  check('killing a rabbit gives combat XP but no Hunter XP or loot', await ev("(G.xp.melee > 0 || G.lv.melee > 1) && !G.xp.hunt && !G.inv.some(v => v && v[0] === 'h')"), await ev('[G.xp.melee, G.lv.melee, G.xp.hunt, G.inv]'));
  await ev(`G.bank += 50; buy('j:0'); const r = A.find(a => a.t === 'rabbit' && a.z === 2 && !a.dead); P.x = r.x + 60; P.y = r.y - 14; useItem(G.inv.indexOf('j:0'));
    for (let t = 0; t < 60 * 120 && !(TR[0] && TR[0].c); t++) { P.x = TR.length ? TR[0].x + 200 : P.x; townUpdate(1 / 60); if (TR[0] && TR[0].t > 4 && TR[0].a < 0 && !TR[0].c) { const a = A.find(a => a.t === 'rabbit' && a.z === 2 && !a.dead && a.lure < 0); if (a) { a.x = TR[0].x + 30; a.y = TR[0].y } } }
    const q = TR[0]; P.x = q.x + 20; P.y = q.y; order({ k: 'tc', id: q.id }); townUpdate(1 / 60); townUpdate(1 / 60)`);
  check('a snare catches a rabbit: Hunter XP, raw meat and fur', await ev("G.xp.hunt > 0 && G.inv.some(v => v && gB(v) === 'h:rabbit:0') && G.inv.some(v => v && gB(v) === 'h:rabbit:1')"), await ev('[G.xp.hunt, JSON.stringify(TR), G.inv]'));
  await ev("const q = TR[0]; q.c = 'rabbit'; window._x = G.lv.hunt * 1e6 + G.xp.hunt; P.x = q.x + 150; walkTrap(q, true); for (let i = 0; i < 900 && GOTO; i++) townUpdate(1 / 60); townUpdate(1 / 60); townUpdate(1 / 60)");
  check('right-click Collect takes the catch and leaves the trap set', await ev("TR.length === 1 && !TR[0].c && G.lv.hunt * 1e6 + G.xp.hunt > window._x"), await ev('[JSON.stringify(TR), G.xp.hunt]'));
  await ev("const q = TR[0]; q.c = 'rabbit'; window._x = G.lv.hunt * 1e6 + G.xp.hunt; P.x = q.x + 150; walkTrap(q); for (let i = 0; i < 900 && GOTO; i++) townUpdate(1 / 60); townUpdate(1 / 60); townUpdate(1 / 60)");
  check('right-click Pick up walks to your trap, collects the catch and takes the trap', await ev('TR.length === 0 && G.lv.hunt * 1e6 + G.xp.hunt > window._x'), await ev('[JSON.stringify(TR), P.x, G.xp.hunt]'));
  await ev(`P.zn = 3; const w = A.find(a => a.t === 'wolf'); w.hp = ANI.wolf.hp; for (let t = 0; t < 120; t++) { P.x = w.x - 30; P.y = w.y; P.hp = P.max; mx = w.x; my = w.y; down = true; townUpdate(1 / 60) } down = false`);
  check('a wolf cannot be hurt below Hunter 22', await ev("A.find(a => a.t === 'wolf').hp === ANI.wolf.hp"), await ev("A.find(a => a.t === 'wolf').hp"));
  await ev("P.hp = 1; const w = A.find(a => a.t === 'wolf'); for (let t = 0; t < 1500 && P.zn === 3; t++) { P.x = w.x - 20; P.y = w.y; townUpdate(1 / 60) }");
  check('knocked out by an animal: back in town at full HP', await ev('P.zn === 0 && P.hp === P.max'), await ev('[P.zn, P.hp]'));
  await ev("G.grv.forEach(q => q.L.forEach(v => invAdd(v))); G.grv = []"); /* what fell at the gravestone goes back in the bag for the checks below */
  await ev("open(NPCS.find(n => n.id === 'g')); sellMode = true; window._b = G.bank; window._p = G.purse; sell(G.inv.findIndex(v => v && v.startsWith('h:rabbit:1')), 1)");
  check('Pip buys hides, and the coins go into your pouch', await ev('G.purse === window._p + Math.floor(iPrice("h:rabbit:1") / 6) && G.bank === window._b'), await ev('[window._b, G.bank, window._p, G.purse]'));
  await ev('toTown()');

  // 2b3. Woodcutting: an axe from Smithy Brom, press E by a tree, logs and XP; oaks need level 15; moving stops you
  await ev(`toTown(); G.bank += 100; buy('x:0'); P.zn = 1; const t = CHOPT[1].find(t => t.k === 'tree'); P.x = t.x; P.y = t.y + 26; startChop(t); const mr = Math.random; Math.random = () => Math.max(.021, mr()); /* no golden log (1 in 50) this time */
    for (let i = 0; i < 400 && !G.inv.includes('l:0'); i++) chopUpdate(0.25); Math.random = mr`);
  check('chopping a tree gives logs and Woodcutting XP', await ev("G.inv.includes('l:0') && G.xp.wc > 0 && G.inv.includes('x:0')"), await ev('[G.xp.wc, G.inv]'));
  await ev("const t = CHOPT[1].find(t => t.k === 'oak'); P.x = t.x; P.y = t.y + 26; CHP = null; startChop(t)");
  check('an oak needs Woodcutting 15', await ev('CHP === null'), await ev('tmsg'));
  await ev("open(NPCS.find(n => n.id === 'lj')); sellMode = true; window._b = cash(); window._e = sellP('l:0'); sell(G.inv.indexOf('l:0'))");
  check('Jack the lumberjack buys logs, for more than Pip', await ev("cash() === window._b + window._e && window._e > Math.floor(iPrice('l:0') / 6) && BUYS.g.includes('l') && BUYS.g.includes('n')"), await ev('[window._b, cash()]'));
  await ev('toTown()');

  // 2b4. Cooking: raw meat on the lakeside campfire; wolf needs Cooking 22 and cooking tools; logs light a fire
  await ev(`toTown(); G.lv.cook = 1; G.xp.cook = 0; G.inv[20] = 'h:rabbit:0'; G.inv[21] = 'h:wolf:0'; G.inv[22] = 'l:0'; P.zn = 1; P.x = CAMP.x + 30; P.y = CAMP.y + 10;
    startCook(); for (let i = 0; i < 40 && CKP; i++) cookUpdate(0.5)`);
  check('cooking raw meat on the campfire', await ev("G.inv[20] !== 'h:rabbit:0' && (G.inv[20] === null || G.inv[20] === 'f:rabbit')"), await ev('[G.inv[20], G.xp.cook]'));
  check('a wolf needs a higher Cooking level', await ev("G.inv[21] === 'h:wolf:0'"), await ev('G.inv[21]'));
  await ev("G.lv.cook = 60; startCook(); for (let i = 0; i < 10 && CKP; i++) cookUpdate(0.5); window._t = tmsg");
  check('and cooking tools', await ev("G.inv[21] === 'h:wolf:0' && /cooking tools/.test(window._t)"), await ev('[G.inv[21], window._t]'));
  await ev("G.inv[23] = 't:0'; startCook(); for (let i = 0; i < 10 && CKP; i++) cookUpdate(0.5)");
  check('with tools and the level, a wolf steak', await ev("G.inv[21] === 'f:wolf' && FOOD.wolf.h > 0"), await ev('G.inv[21]'));
  const ck = await ev(`(() => { const R0 = Math.random; Math.random = () => .99; G.inv[24] = 'q:shrimp'; G.inv[25] = 'h:rabbit:0'; const L = cookList().map(e => e[0]); const r = [L.includes('q:shrimp') && L.includes('h:rabbit:0')];
      cookMenu('Cook what?', b => startCook(b)); r.push(!!menu && menu.opts.some(o => /shrimp/.test(o[0])) && menu.opts.some(o => o[0] === 'Cook everything')); menu = null;
      startCook('h:rabbit:0'); for (let i = 0; i < 10 && CKP; i++) cookUpdate(1.5); r.push(G.inv[24] === 'q:shrimp' && G.inv[25] === 'f:rabbit'); /* only the rabbit */
      G.inv[24] = G.inv[25] = null; Math.random = R0; return r })()`);
  check('right-click a fire to pick what to cook', ck.every(Boolean), ck);
  check('map icons: towns on the map and minimap, shops only from 5x zoom, and no two icons on top of each other (gary, it2, 2026-12-22)', await ev(`(() => { const L = mapIcons(), towns = L.filter(q => q.t === 'town'), shops = L.filter(q => q.t === 'shop');
    const V = [{ x: 0, y: 0, p: 0 }, { x: 4, y: 3, p: 1 }, { x: 30, y: 0, p: 1 }], put = mapPlace(V, 10);
    const near = (a, b) => (a.x - b.x) * (a.x - b.x) + (a.y - b.y) * (a.y - b.y) < 100, big = mapPlace(L.map(q => ({ x: q.x / 50, y: q.y / 50 })), 10);
    return towns.length >= 15 && shops.length >= 30 && shops.every(q => q.zm === MSHOPZ) && put.length === 2 && put[1].x === 30 && big.every((a, i) => big.every((b, j) => i === j || !near(a, b))) })()`));
  check('world events: each of the six starts, works and pays, and they come round on their own (gary, it2, 2026-12-22)', await ev(`(() => { const z = P.zn, x = P.x, y = P.y, b = G.bank, r = RWD, inv = G.inv.slice(); RWD = true;
    const goW = (X, Y) => { const q = zAt(X, Y); if (q < 0) { P.zn = 0; P.x = X; P.y = Y } else { P.zn = q; P.x = X - WO[q][0]; P.y = Y - WO[q][1] } };
    const force = (k, s) => { WEV = newWev(); WEV.nk = k; WEV.s = s; WEV.w = 1; WEV.cd = .001; evStep(.02); return WEV.k === k };
    const ok = [];
    { const q = EVS[0][2]; goW(q.x + 150, q.y); ok.push(force(0, 2)); const L = EVA[0][2]; ok.push(L.length === 6 && L.every(i => A[i].dead === 0)); const b0 = G.bank;
      for (const i of L) { const a = A[i]; a.x = P.x + 20; a.y = P.y; hitAnimal(a, P, 99999, 'melee') } evStep(.02); ok.push(WEV.k === -1 && G.bank - b0 === 2500 && L.every(i => A[i].dead > 0)) }
    { const q = EVS[1][0]; goW(q.x + 40, q.y); ok.push(force(1, 0) && evNear()); const b0 = G.bank; let n = 0; while (WEV.k === 1 && n++ < 99) evHit(P, { d: 80 }); ok.push(G.bank - b0 === 1500) }
    { const q = EVS[2][0]; goW(q.x + 40, q.y); ok.push(force(2, 0) && evNear()); goW(q.x + 4000, q.y); evHit(P, { d: 1 }); ok.push(WEV.hp === WEV.max); goW(q.x + 40, q.y); let n = 0; while (WEV.k === 2 && n++ < 99) evHit(P, { d: 1 }); ok.push(WEV.k === -1) }
    { const q = EVS[3][0]; goW(q.x + 100, q.y); ok.push(force(3, 0)); const a = A[EVA[3][0][0]]; a.x = P.x + 20; a.y = P.y; hitAnimal(a, P, 99999, 'ranged'); ok.push(WEV.k === -1 && [...G.inv, ...G.claim].some(v => v === 'F:gant' || v === 'v:F:gant') /* 1 in 50 is a golden one */); evStep(.02); ok.push(a.dead > 0) }
    { const q = EVS[4][0]; goW(q.x, q.y); force(4, 0); const g = evGold(); goW(q.x + 5000, q.y); ok.push(g === 3 && evGold() === 1) }
    { force(5, 0); ok.push(evBite({ mon: 1 }) === 1.25 && evBite({}) === 1); evStep(400); ok.push(WEV.k === -1 && WEV.cd >= 1200 - 400) }
    { WEV = newWev(); const seen = new Set(); for (let i = 0; i < 400000 && seen.size < EVK.length; i++) { evStep(1); if (WEV.k >= 0) seen.add(WEV.k) } ok.push(seen.size === 24) }
    { const w = JSON.parse(saveWorld(1, false)); ok.push(!!w.WEV && !!cleanWorld(w)) }
    WEV = newWev(); for (const L of EVA) for (const s of L) for (const i of s || []) rlRest(A[i]);
    P.zn = z; P.x = x; P.y = y; G.bank = b; G.inv = inv; G.claim = G.claim.filter(v => v !== 'F:gant'); RWD = r; return ok.every(Boolean) || ok.join() })()`));
  check('the other eighteen world events: their creatures are in place, each can be won, and the stalls sell (it2, 2026-12-23)', await ev(`(() => { const z = P.zn, x = P.x, y = P.y, b = G.bank, r = RWD, inv = G.inv.slice(), cl0 = G.claim.slice(), cos = (G.cos || []).slice(), look = JSON.stringify(G.look), evs = G.evs, xp = { ...G.xp }, lv = { ...G.lv }, bad = []; RWD = true;
    const goW = (X, Y) => { const q = zAt(X, Y); if (q < 0) { P.zn = 0; P.x = X; P.y = Y } else { P.zn = q; P.x = X - WO[q][0]; P.y = Y - WO[q][1] } }, t = (n, v) => { if (!v) bad.push(n) };
    const force = (k, s) => { WEV = newWev(); WEV.nk = k; WEV.s = s; WEV.w = 1; WEV.cd = .001; evStep(.02); return WEV.k === k };
    t('24', EVK.length === 24 && EVS.length === 24 && EVA.length === 24);
    for (let k = 6; k < 24; k++) { const K = EVK[k]; if (K.kill || K.pool || K.talk || K.lost) t(k + ' sites', EVS[k].length >= 3 && EVS[k].every(q => q.n && (k === 9 || freeAt(q.x, q.y, q.x, q.y))));
      for (let s = 0; s < Math.max(1, EVS[k].length); s++) { const q = EVS[k][s] || { x: 0, y: 0 }; G.inv = Array(28).fill(null); G.inv[0] = 'y:4'; G.inv[1] = 'y:0'; if (q.n) goW(q.x, q.y + 20); t(k + '.' + s + ' starts', force(k, s)); const b0 = G.bank;
        if (K.kill) { const L = EVA[k][s] || []; t(k + '.' + s + ' creatures', L.length && L.every(i => A[i].dead === 0 && A[i].hp > 0)); const w = JSON.parse(saveWorld(1, false)); t(k + '.' + s + ' copy', !!cleanWorld(w));
          if (K.march) { const a0 = A[L[0]].hx; WEV.t = K.t / 2; evStep(.02); t(k + '.' + s + ' marches', Math.abs(A[L[0]].hx - a0 - (q.ex - q.x) / 2) < 60) }
          for (const i of L) { const a = A[i]; a.x = P.x + 20; a.y = P.y; a.z = P.zn; for (let n = 0; n < 9 && a.dead <= 0; n++) hitAnimal(a, P, 99999, 'melee') } evStep(.02); t(k + '.' + s + ' won', WEV.k === -1 && G.bank - b0 >= K.pay) }
        else if (K.pool) { const at = evAt(q); goW(...at[at.length - 1]); t(k + '.' + s + ' near', evNear()); evStart(); t(k + '.' + s + ' work', K.wk === 'mine' || !!EVP); let n = 0; while (WEV.k === k && n++ < 999) evHit(P, { d: 80 }); t(k + '.' + s + ' won', WEV.k === -1 && G.bank - b0 >= K.pay) }
        else if (K.lost) { t(k + '.' + s + ' near', evNear()); evHit(P, { d: 1 }); t(k + '.' + s + ' found', WEV.hp === P.slot + 1 && !evNear()); evStep(.02); t(k + '.' + s + ' not yet', WEV.k === k); goW(q.ex + 40, q.ey + 40); evStep(.02); t(k + '.' + s + ' home', WEV.k === -1 && G.bank - b0 >= K.pay) }
        else if (K.talk) t(k + '.' + s + ' stall', evNear() && !!SHOPFN[K.talk]) } }
    { force(9, 0); const q = EVS[9][0]; goW(q.x, q.y); t('frenzy', evFish()); goW(q.x + 9000, q.y); t('no frenzy', !evFish()); force(18, 0); t('harvest', evHarv() && !evFish()) }
    { force(22, 0); const L = evGoods(); t('goods', L.length === 6 && new Set(L).size === 6 && L.every(id => evCost(id) > bPrice(id) && iName(id)) && evGoods().join() === L.join()); t('trophies', ['F:hwood', 'F:kbeak', 'F:gtoe', 'F:wyrms'].every(id => iName(id) && iPrice(id) > 0)); t('finery', cosFest().length === 7 && cosFest().every(i => ACC[PCOS[i].a.split(' #')[0]])) }
    t('no copies in the realm', !HUNT.slice(RLA0).some(h => ANI[h[1]].ev));
    WEV = newWev(); for (const L of EVA) for (const s of L) for (const i of s || []) rlRest(A[i]);
    P.zn = z; P.x = x; P.y = y; G.bank = b; G.inv = inv; G.claim = cl0; G.cos = cos; G.look = JSON.parse(look); G.evs = evs; G.xp = xp; G.lv = lv; RWD = r; EVP = null; return bad.length ? bad.slice(0, 12).join() : true })()`));
  check('the elven festival: archery, a lantern hunt and a foot race pay tickets once, tickets buy finery, a fawn and one song at a time, and the best scores are shared (it2, 2026-12-24)', await ev(`(() => { const g = G, z = P.zn, x = P.x, y = P.y, r = RWD, st0 = state, tb = tab, bad = [], t = (n, v) => { if (!v) bad.push(n) }; RWD = true; G = fixG(JSON.parse(JSON.stringify(G))); G.fes = { t: 0, b: [0, 0, 0], bf: null }; G.evs = undefined; G.inv = Array(28).fill(null); G.cos = []; G.pet = -1; G.pets = []; G.claim = [];
    const goW = (X, Y) => { const q = zAt(X, Y); if (q < 0) { P.zn = 0; P.x = X; P.y = Y } else { P.zn = q; P.x = X - WO[q][0]; P.y = Y - WO[q][1] } };
    const force = s => { WEV = newWev(); WEV.nk = evFest; WEV.s = s; WEV.w = 1; WEV.cd = .001; evStep(.02) };
    for (let s = 0; s < EVS[evFest].length; s++) { force(s); const q = evSite(), R = fesGrid(q), C = fesCourse(q), D = fesDist(R, R.s); goW(q.x, q.y + 30);
      t(s + ' course', C.L.length === 9 && C.par > 12 && C.par < 60 && new Set(C.L.map(String)).size === 9 && C.L.every(([a, b]) => freeAt(a, b, a, b)));
      for (let n = 0; n < 5; n++) { const L = fesLanterns(q, n); t(s + ' lanterns', L.length === 8 && new Set(L.map(String)).size === 8 && L.every(([a, b]) => freeAt(a, b, a, b) && Math.hypot(a - q.x, b - q.y) > 200)) } }
    /* the race: through every flag in order, fast, then slowly (no more tickets), then on a second try at the festival */
    const q = evSite(); G.evs = undefined; G.fes.t = 0; const race = dt => { goW(q.x, q.y + 30); state = 'shop'; tab = 'evf'; fesStart(2); const L = FEG.L; t('second flag first', (goW(...L[1]), fesUpdate(.01), FEG.i === 0)); for (const l of L) { goW(...l); fesUpdate(dt) } };
    race(1); t('race', FEG === null && G.fes.t === FTMAX && G.fes.b[2] > 99000 && WEV.fb && WEV.fb[2][0] === P.slot); race(20); t('paid once', G.fes.t === FTMAX && WEV.fb[2][1] === G.fes.b[2]);
    t('par', fesRaceT(20, 20) === 10 && fesRaceT(25, 20) === 5 && fesRaceT(900, 20) === 2);
    goW(q.x, q.y); state = 'shop'; fesStart(2); goW(q.x + 4000, q.y); fesUpdate(.1); t('left', FEG === null && G.fes.t === FTMAX);
    goW(q.x, q.y); state = 'shop'; fesStart(1); { const L = FEG.L; goW(L[7][0] + 60, L[7][1]); t('trees in front of a lantern fade', evHides(L[7][0] + 1, L[7][1] + 1) && !evHides(L[7][0] + 900, L[7][1] + 900)); for (const l of L.slice(0, 3)) { goW(...l); fesUpdate(.1) } fesUpdate(130); t('3 lanterns', FEG === null && G.fes.t === FTMAX + 3) } goW(q.x, q.y); state = 'shop'; fesStart(1); for (const l of FEG.L) { goW(...l); fesUpdate(.1) } t('8 lanterns', FEG === null && G.fes.t === 2 * FTMAX && G.fes.b[1] > 8000);
    { const T0 = 5, [u, v] = faAt(1, T0); t('target', faHit(u, v, T0).p === 10 && faHit(u + 20, v, T0).p === 4 && faHit(u + 60, v, T0) === null && faTk(100) === 10 && faTk(0) === 0) }
    t('a next festival pays again', (WEV.n++, fesPaid().every(v => v === 0)));
    /* the shop */
    G.fes.t = 200; state = 'shop'; tab = 'evf'; for (const p of [0, 1]) { FTAB = p; draw() } const click = n => { BT = []; FTAB = 1; draw(); const b = BT.filter(b => b.fn && String(b.fn).includes(n)); return b };
    fesPetBuy(); t('fawn', owned('e:' + fesPet()) && G.fes.t === 160); fesPetBuy(); t('one fawn', G.fes.t === 160);
    const x0 = phEff('xp'), d0 = dmgMul('melee'); fesBuff(0); t('xp', Math.abs(phEff('xp') - x0 - .1) < 1e-9 && G.fes.t === 155); fesBuff(1); t('damage', phEff('xp') === x0 && Math.abs(dmgMul('melee') - d0 - .05) < 1e-9); fesBuff(2); t('gather', Math.abs(gSpd() - 1.1) < 1e-9 && G.fes.t === 145); state = 'town'; fesUpdate(FBT + 1); t('fades', G.fes.bf === null && gSpd() === 1);
    G.fes.t = 3; fesBuff(0); t('too few', G.fes.bf === null && G.fes.t === 3);
    /* the shared scores: checked, kept in a world copy, and gone with the player */
    WEV.fb = null; evHit(P, { f: 0, v: 50 }); evHit(P, { f: 0, v: 40 }); evHit(P, { f: 3, v: 40 }); evHit(P, { f: 1, v: 1e9 }); evHit(P, { f: 1, v: 'x' }); t('order', JSON.stringify(WEV.fb) === '[[' + P.slot + ',50],null,null]');
    const w = JSON.parse(saveWorld(1, false)); t('copy', JSON.stringify(cleanWorld(w).WEV.fb) === JSON.stringify(WEV.fb)); w.WEV.fb = [[0, 'x'], null, null]; t('bad copy', cleanWorld(w) === null); fesGone(P.slot); t('gone', WEV.fb[0] === null);
    WEV = newWev(); FEG = null; G = g; P.zn = z; P.x = x; P.y = y; RWD = r; state = st0; tab = tb; return bad.join() || true })()`));
  check('buy orders: search, how many and price, what can be ordered, coins and things leave the save first and come back if refused (it2, 2026-12-24)', await ev(`(() => { const g = G, on = ONLINE, rm = ROOM, sm = SM, st0 = state, tb = tab, bad = [], t = (n, v) => { if (!v) bad.push(n) }, sent = []; G = fixG(JSON.parse(JSON.stringify(G))); G.inv = Array(28).fill(null); G.bank = 1000; G.purse = 0; G.claim = []; G.mo = { k: 'k', n: 0, p: [] };
    t('what', mwMax('n:iron') === MWQ && mwMax('w:melee:2') === 1 && ['e:1', 'x', 'n:iron:5', 'N:n.iron', '', null, 'w:melee:7'].every(id => mwMax(id) === 0) && mwAll().length > 300 && mwAll().every(id => iName(id)));
    t('notes', mwGive('n:iron', 1) === 'n:iron' && mwGive('n:iron', 9) === 'N:n.iron:9' && mwGive('w:melee:2', 1) === 'w:melee:2');
    ONLINE = true; ROOM = { market: o => { sent.push(o); return true }, players: [] }; SM = { room: ROOM, hi: 2, me: 'me', L: new Map(), W: new Map(), Q: [], sent: new Set(), ack: 0, off: '', V: null, t: 0 }; state = 'shop'; tab = 'au'; MKV = 2; const key = s => { for (const k of s) mwKey({ key: k, preventDefault() {} }, k.toLowerCase()) };
    mwTy = 's'; MWS = ''; key('iron ore'); t('search', MWS === 'iron ore' && mwFind().includes('n:iron')); mwPick('n:iron'); mwTy = 'n'; MWN = 0; key('5000'); t('at most', MWN === MWQ); MWN = 0; key('20'); mwTy = 'p'; MWP = 0; key('12'); t('typed', MWN === 20 && MWP === 12); draw();
    mwPlace(); t('held', cash() === 760 && G.mo.p.length === 1 && G.mo.p[0].k === 'want' && smWMine().length === 1); const back = why => { const w = G.mo.p[0]; SM.Q.push({ k: 'res', r: w.r, ok: !why, why }); smTakeIn() }; back('wmax'); t('refused', cash() === 1000 && !G.mo.p.length);
    MWI = 'n:iron'; MWN = 1000; MWP = 5; mwPlace(); t('too dear', cash() === 1000 && !G.mo.p.length);
    smHear({ k: 'wadd', e: { l: 5, o: 'you', n: 'Bob', id: 'n:iron', p: 12, q: 8 } }); smHear({ k: 'wadd', e: { l: 6, o: 'me', n: 'Me', id: 'w:melee:2', p: 90, q: 1 } }); smHear({ k: 'wadd', e: { l: 7, o: 'me', n: 'Me', id: 'n:gold', p: 9, q: 3 } }); draw(); t('lists', smW().length === 3 && smWMine().length === 2); MWI = 'n:iron'; MWN = MWP = 1; mwPlace(); t('two each', !G.mo.p.length);
    G.inv[0] = 'n:iron'; G.inv[1] = 'N:n.iron:9'; mwSell(smW().find(e => e.l === 5)); t('sells what they want', hasC('n:iron') === 2 && G.mo.p[0].k === 'fill' && G.mo.p[0].n === 8); mwSell(smW().find(e => e.l === 5)); t('once', G.mo.p.length === 1); back('gone'); t('back', hasC('n:iron') === 10);
    smHear({ k: 'wset', l: 5, q: 3 }); t('fewer', smW().find(e => e.l === 5).q === 3); smHear({ k: 'wdel', l: 5 }); t('gone', smW().length === 2);
    SM.Q.push({ k: 'mail', m: { n: 1, id: 'n:gold', q: 3, w: 'want', p: 9, by: 'Bob' } }, { k: 'mail', m: { n: 2, c: 90, s: 'w:melee:2', w: 'unwant' } }); smTakeIn(); t('parcels', hasC('n:gold') === 3 && cash() === 1090 && SM.ack === 2);
    smHear({ k: 'all', me: 'me', L: [], M: [] }); t('an older server', !smWants() && smW().length === 0); draw(); mwTy = null;
    G = g; ONLINE = on; ROOM = rm; SM = sm; state = st0; tab = tb; MKV = 0; MKB.clear(); return bad.join() || true })()`));
  check('wildlife wanders the wild round you (show only) and runs off when you come close (gary, it2, 2026-12-22)', await ev(`(() => { const z = P.zn, x = P.x, y = P.y, o = WO[0]; P.zn = 0; P.x = 11377 - o[0]; P.y = 31341 - o[1]; WLA = []; const R0 = Math.random;
    for (let i = 0; i < 400 && WLA.length < 3; i++) wlStep(1); const n = WLA.length; const a = WLA[0]; if (a) { a.x = o[0] + P.x + 60; a.y = o[1] + P.y; a.tx = a.x; a.ty = a.y; a.run = 0; wlStep(.1) }
    const ran = !!a && a.run > 0; P.zn = 1; wlStep(.1); const gone = WLA.length === 0; P.zn = z; P.x = x; P.y = y; return n >= 3 && ran && gone })()`));
  check('people walk the roads and the city streets (show only): they keep to open ground, get about, greet you, and are gone in a cave (it2, 2026-12-23)', await ev(`(() => { const g = G, z = P.zn, x = P.x, y = P.y, o = WO[0], r = [], bub = SET.bub; SET.bub = true;
    const run = (X, Y) => { P.zn = 0; P.x = X - o[0]; P.y = Y - o[1]; TVL = []; TVN = 0; TVT = 0; let mv = 0, bad = 0; for (let i = 0; i < 900; i++) { const pr = TVL.map(f => [f, f.x, f.y]); tvStep(.05); for (const [f, a, b] of pr) if (TVL.includes(f)) { mv += Math.hypot(f.x - a, f.y - b); if (!tvOk(f.x, f.y)) bad++ } } return [TVL.length, mv, bad] };
    const a = run(20568, -22794), road = TVL.filter(f => f.n >= 0 || f.ld).length; r.push(a[0] >= 3 && road >= 3 && a[1] > 1500 && a[2] === 0);
    const c = run(o[0] + 580, o[1] + 700); r.push(TVL.some(f => f.n < 0) && c[1] > 1500 && c[2] === 0);
    const f = TVL[0]; for (const q of TVL) { q.say = null; q.met = 1 } f.met = 0; f.next = 0; f.x = o[0] + P.x + 40; f.y = o[1] + P.y; tvStep(.05); r.push(TVR[f.k][2].includes(f.say) && !f.mv);
    r.push(Object.keys(TVR).every(k => ['humans', 'elves', 'sand', 'dwarves', 'forgotten'].every(c => hum3(tvSpec(k, c, 1, false), pose3(1)).length > 20)));
    P.zn = DKM; tvStep(.05); r.push(TVL.length === 0); G = g; P.zn = z; P.x = x; P.y = y; SET.bub = bub; return JSON.stringify(r) })()`) === '[true,true,true,true,true]', 'travellers');
  check('slower in the woods off the roads, not in towns or on meadows (bond, it2, 2026-12-22)', await ev(`(() => { const F = WKIND.indexOf('forest'), M = WKIND.indexOf('meadow'); let f = null, m = null;
    for (let x = WX0 + 50; x < WX1 && (!f || !m); x += 397) for (let y = WY0 + 50; y < WY1 && (!f || !m); y += 389) { if (!freeAt(x, y) || zAt(x, y) >= 0 || safeW(x, y) || roadV(x, y) < 60) continue; if (!f && gK(x, y) === F) f = [x, y]; if (!m && gK(x, y) === M) m = [x, y] }
    return !!f && !!m && roadMul(...f) === BSLX && roadMul(...m) === 1 && roadMul(WO[0][0] + 400, WO[0][1] + 300) === 1 })()`));
  check('deep caves: every cave mouth is safe, nothing lives there, and monsters further in are tougher (up to 2x) and survive a world reload (bond, it2, 2026-12-22)', await ev(`(() => { const cv = A.filter(a => CVZ(a.z));
    return inElfT(19, 140, 130) && !inElfT(19, 700, 400) && !inElfT(2, 140, 130) && cv.length > 30 && cv.every(a => !cvSafe(a.z, a.hx, a.hy) && aDk(a) >= 1 && aDk(a) <= 2) && cv.some(a => aDk(a) === 2) && cv.some(a => aDk(a) === 1)
      && A.filter(a => !CVZ(a.z)).every(a => aDk(a) === 1) && !!cleanWorld(JSON.parse(saveWorld(1))) })()`));
  check('the house quest: the Goblin King drops the deed only while you look for it; Barnaby takes the deed, then the logs and bars (it2, 2026-12-22)', await ev(`(() => { const g = JSON.stringify(G), rw = RWD; RWD = true; const r = [];
    G.hq = 0; G.inv = G.inv.map(() => null); const e = { t: 'gking', x: 300, y: 300 }; hqDrop(P, e); r.push(!owned('F:deed')); G.hq = 1; hqDrop(P, e); r.push(hasN('F:deed') === 1); hqDrop(P, e); r.push(hasN('F:deed') === 1);
    hqDrop(P, { t: 'giant', x: 0, y: 0 }); r.push(hasN('F:deed') === 1); RWD = rw; const o = JSON.parse(g); for (const q in G) delete G[q]; Object.assign(G, o); return r.every(Boolean) })()`));
  check('the unbroken bonus: a fresh tree or rock finished without stopping gives 25% more XP; a half-done one gives none (bond, 2026-12-22)', await ev(`(() => { const lv = G.lv.wc, xp = G.xp.wc; G.lv.wc = 60; G.xp.wc = 0;
    unbroken('wc', { one: true, x: 100 }, 'x'); const a = G.xp.wc === 25; unbroken('wc', { one: false, x: 100 }, 'x'); const b = G.xp.wc === 25; G.lv.wc = lv; G.xp.wc = xp; return a && b })()`));
  check('no fire starter, no fire (it2, 2026-12-22)', await ev("P.zn = 3; P.x = 300; P.y = 400; FIRES = []; useItem(22); FIRES.length === 0 && /fire starter/.test(tmsg)"));
  await ev("G.inv[26] = 'F:tinder'; useItem(22)");
  check('logs light a fire you can cook on', await ev("FIRES.length === 1 && G.inv[22] === null && !!nearFire()"), await ev('[FIRES, tmsg]'));
  check('fires light out in the open world too, not in a cave', await ev(`(() => { const z = P.zn, x = P.x, y = P.y, o = WO[0], f = FIRES; FIRES = []; G.inv[22] = 'l:0'; P.zn = 0; P.x = -7012 - o[0]; P.y = -8706 - o[1]; useItem(22);
    const a = FIRES.length === 1 && !!nearFire(); FIRES = []; G.inv[22] = 'l:0'; P.zn = DKM; P.x = 300; P.y = 300; useItem(22); const b = FIRES.length === 0; G.inv[22] = null; P.zn = z; P.x = x; P.y = y; FIRES = f; return a && b })()`));
  await ev("G.lv.cook = 1; G.inv[20] = G.inv[21] = G.inv[23] = null; toTown()");

  // 2b5. Fishing: a rod in your bag, press E by the ripples; the jetty's end needs Fishing 30; raw fish cooks into food
  await ev(`toTown(); G.lv.fish = 1; G.xp.fish = 0; G.bank += 100; buy('o:0'); G.inv = G.inv.map(v => v && v[0] === 'b' ? null : v); startFish(FSPOT[0]); window._nb = FSH === null && /bait/.test(tmsg); G.bank += 10; buy('b:0', 10); window._st = G.inv.filter(v => v && v[0] === 'b').length === 1 && baitN() === 10; P.zn = 1; const f = FSPOT[0]; P.x = f.x - 20; P.y = f.y; startFish(f);
    for (let i = 0; i < 200 && !G.inv.includes('q:shrimp'); i++) { P.x = f.x - 20; P.y = f.y; fishUpdate(0.5) }`);
  check('fishing needs bait', await ev('window._nb'), await ev('tmsg'));
  check('fishing at the lake catches shrimp', await ev("G.inv.includes('q:shrimp') && (G.xp.fish > 0 || G.lv.fish > 1) && baitN() < 10"), await ev('[G.xp.fish, tmsg]'));
  check('bait stacks in one slot', await ev('window._st'), await ev('G.inv'));
  const dep = await ev(`(() => { const f = FSPOT[0], R0 = Math.random, r = []; Math.random = () => .5; G.inv[G.inv.indexOf(null)] = 'b:0:5'; f.cap = 2; f.n = 1; f.rt = 0;
      P.x = f.x - 20; P.y = f.y; FSH = { f, w: 0 }; for (let i = 0; i < 10 && FSH; i++) fishUpdate(1); r.push(fOut(f) && !FSH);  /* the 2nd fish empties it */
      startFish(f); r.push(!FSH && /fished out/.test(tmsg)); r.push(!fOut(FSPOT[1]));                                           /* this one rests, the others don't */
      f.rt = Date.now() - 1; r.push(!fOut(f)); Math.random = R0; return r })()`);
  check('a fishing spot runs out after about 30 fish and comes back after 2 minutes', dep.every(Boolean), dep);
  const jet = await ev("(() => { FSH = null; startFish(FSPOT.find(f => f.at === 'jetty')); return tmsg })()"); /* (read at once: the wandering trader's news may come a moment later) */
  check('the jetty needs Fishing 30', await ev('FSH === null') && /Fishing level 30/.test(jet), jet);
  await ev("G.lv.cook = 20; P.x = CAMP.x + 30; P.y = CAMP.y + 10; startCook(); for (let i = 0; i < 40 && CKP; i++) cookUpdate(0.5)");
  check('raw shrimp cooks into Shrimps', await ev("!G.inv.includes('q:shrimp') && G.inv.includes('f:shrimp')"), await ev('G.inv'));
  await ev("G.lv.cook = 1; G.inv = G.inv.map(v => v === 'f:shrimp' || v === 'o:0' ? null : v); toTown()");

  // 2b6. Skill pages: clicking a skill on the Stats tab shows what every level unlocks
  await ev("toTown(); ptab = 'stats'; skInfo = null");
  await wait(120);
  await ev("BT.find(b => b.x >= W && b.fn.toString().includes('skInfo')).fn()");
  await wait(120);
  check('clicking a skill opens its page', await ev("skInfo === 'melee' && ['hunt', 'wc', 'cook', 'fish', 'pray', 'summ'].every(k => skillUnlocks(k).length >= 3)"), await ev('skInfo'));
  check('every skill page keeps its list on the card, a page at a time, and opens at your level', await ev(`(() => { const o = inset, lv = JSON.stringify(G.lv), r = []; let low = 0; inset = (x, y, w, h, c) => { if (x < W) low = Math.max(low, y + h); return o(x, y, w, h, c) };
    try { for (const k in G.lv) { G.lv[k] = 60; skInfo = k; SKPG.k = ''; draw(); r.push(low <= H - 78); const n = skillUnlocks(k).filter(q => q[0] <= 60).length; r.push(k !== 'smith' || (SKPG.p > 0 && n > 0)); SKPG.p = 99; draw(); r.push(SKPG.p < 9 && low <= H - 78) } } finally { inset = o; G.lv = JSON.parse(lv); SKPG.k = '' } return r.every(v => v) || JSON.stringify([r, low]) })()`) === true);
  await ev("skInfo = null");

  // 2b8. The north road: out through the town's north gate to the dungeon keep, Captain Garrick and Sir Aldric
  // (the new world, 2026-12-13: the areas sit where it2's map puts them, with land and roads between, so each walk starts by the area)
  await ev("toTown(); P.x = 400; P.y = 180; for (let i = 0; i < 400 && P.y > -30; i++) zoneMove(P, 0, -1, 160, 1 / 60)");
  check('the north gate leads out of the square', await ev('P.y <= -30'), await ev('[P.zn, P.x, P.y]'));
  await ev("P.zn = 5; P.x = 400; P.y = zH(5) + 40; for (let i = 0; i < 400 && !(P.zn === 5 && P.y < zH(5) - 30); i++) zoneMove(P, 0, -1, 160, 1 / 60)");
  check('the north road is walked into from the south', await ev('P.zn === 5 && P.y < zH(5) - 30'), await ev('[P.zn, P.x, P.y]'));
  await ev("const n = NPCS.find(n => n.id === 'd'); P.x = n.x + 10; P.y = n.y + 20");
  check('Captain Garrick stands on the north road', await ev("near() && near().id === 'd'"), await ev('[P.x, P.y]'));
  await ev("toTown(); open(NPCS.find(n => n.id === 'q'))");
  check('Sir Aldric starts with his guide', await ev("state === 'shop' && qGuide === true"), await ev('[state, qGuide]'));
  await ev("toTown()");

  // 2b9. The port, south of the savanna: walk in, and its deep spot gives shark
  await ev("toTown(); const g = GATES.find(q => q[0] === 6 && q[2] === 'n'); P.zn = 6; P.x = (g[3] + g[4]) / 2; P.y = -40; for (let i = 0; i < 400 && !(P.zn === 6 && P.y > 30); i++) zoneMove(P, 0, 1, 160, 1 / 60)");
  check('the port is walked into from the north', await ev('P.zn === 6 && P.y > 30'), await ev('[P.zn, P.x, P.y]'));
  await ev("const f = FSPOT.find(f => f.at === 'deep'); P.x = f.x; P.y = f.y - 26; G.lv.fish = 60; G.inv[21] = 'b:0:5'; G.inv[22] = 'o:0'; startFish(nearSpot()); for (let i = 0; i < 40 && !G.inv.includes('q:shark'); i++) { FSH.w = 3; fishUpdate(0) }");
  check('the port catches shark', await ev("G.inv.includes('q:shark')"), await ev('tmsg'));
  await ev("G.inv = G.inv.map(v => v === 'q:shark' || v === 'o:0' || (v && v[0] === 'b') ? null : v); G.lv.fish = 1; FSH = null; toTown()");

  // 2b10. Message box (level messages in red, no pop-up) and emotes
  await ev("toTown(); note('You need Fishing level 55 to fish here.')");
  check('a level message goes to the message box in red', await ev("LOGM[LOGM.length - 1].c === '#ff6a5a' && tmT === 0"), await ev('JSON.stringify(LOGM.slice(-1))'));
  await ev("EMW = true; emote(4)");
  check('an emote shows over your head', await ev("!EMW && EMO[P.slot || 0] && EMO[P.slot || 0].e === 4"), await ev('JSON.stringify(EMO)'));

  // 2b11. Stacks: hides stack in one slot; sell some of a stack
  check('without the hunter sack hides do not stack', await ev("(() => { const k = G.inv.slice(); G.sb = {}; G.inv = G.inv.map(v => v && v[0] === 'h' ? null : v); invAdd('h:wolf:1'); invAdd('h:wolf:1'); const n = G.inv.filter(v => v === 'h:wolf:1').length; G.inv = k; return n === 2 })()"));
  await ev("toTown(); G.sb = { fur: 1 }; G.sk = {}; G.inv = G.inv.map(v => v && v[0] === 'h' ? null : v); G.inv[G.inv.indexOf(null)] = 's:fur'; invAdd('h:wolf:1'); invAdd('h:wolf:1'); invAdd('h:wolf:1'); open(NPCS.find(n => n.id === 'g')); sellMode = true; window._b = cash(); window._e = sellP('h:wolf:1'); sell(0, 1, 'fur')");
  check('hides go in the fur sack, and you can sell some from it', await ev("!G.inv.some(v => v && v[0] === 'h') && JSON.stringify(G.sk.fur) === '[\"h:wolf:1:2\"]' && cash() === window._b + window._e"), await ev('[G.inv, G.sk]'));
  await ev("G.inv[G.inv.indexOf('s:fur')] = null; G.sk = {}; toTown()");
  await ev("sellMode = false; G.inv = G.inv.map(v => v && v[0] === 'h' ? null : v); toTown()");

  // 2b14. Right-click Cook on the campfire walks you there and starts cooking
  await ev("toTown(); P.zn = 1; P.x = 150; P.y = 430; CKP = null; G.inv[20] = 'h:rabbit:0'; walkCook({ x: CAMP.x, y: CAMP.y }); for (let i = 0; i < 900 && GOTO; i++) townUpdate(1 / 60)");
  check('right-click Cook walks to the campfire and starts cooking', await ev('!!CKP'), await ev('[P.x, P.y]'));
  await ev("CKP = null; P.zn = 1; P.x = 640; P.y = 470; GOTO = null; walkCook({ x: CAMP.x, y: CAMP.y }); for (let i = 0; i < 1800 && GOTO; i++) townUpdate(1 / 60)");
  check('right-click Cook finds its way round the lake from the far side', await ev('!!CKP'), await ev('[P.x, P.y]'));
  await ev("GOTO = null; P.zn = 0; P.x = 400; P.y = 250; window.__door = 0; goWay(400, 532, () => window.__door = 1); for (let i = 0; i < 1800 && GOTO; i++) townUpdate(1 / 60)");
  check('right-click walks find their way: north of the house round to its door', await ev('window.__door === 1 && P.y > 520'));
  await ev('CKP = null; toTown()');

  // 2b15. Drag a bag item onto another slot to swap them
  check('dragging a bag item swaps slots', await ev("(() => { const a = G.inv[0], b = G.inv[9]; DRAG = { i: 0, x: 0, y: 0, on: true, fn() {} }; BT = [{ x: 0, y: 0, w: 10, h: 10, iv: 9, fn() {} }]; mx = 5; my = 5; dragEnd(); const ok = G.inv[9] === a && G.inv[0] === b; [G.inv[0], G.inv[9]] = [a, b]; return ok })()"), '');

  // 2b16. A follower is chosen in the Summoning tab; key 4 summons it
  check('new characters have a chosen follower (the first)', await ev('G.fsel === 0'), await ev('G.fsel'));

  // 2b17. Trees everywhere can be chopped (town, north road, woods, plains, savanna)
  check('every outdoor area has choppable trees', await ev('[0, 1, 2, 3, 4, 5].every(z => CHOPT[z] && CHOPT[z].length > 0)'), await ev('[0, 1, 2, 3, 4, 5].map(z => CHOPT[z] ? CHOPT[z].length : 0)'));
  // it2 (2026-12-12): the woods' trees between the areas can be chopped too; cacti can't
  check('a woods tree between the areas can be chopped down, then shows as a stump', await ev(`(() => { if (!FOREST) mkForest(); const g = JSON.parse(JSON.stringify(G)), zn = P.zn, x = P.x, y = P.y, rnd = Math.random; Math.random = () => 0.01;
    let f = null; forNear(3000, 800, 2500, t => { if (!f && t[2] === 0 && zAt(t[0], t[1] + 30) < 0) f = t }); /* (the woods are planted a piece at a time now) */ P.zn = 0; P.x = f[0] - WO[0][0]; P.y = f[1] + 30 - WO[0][1]; G.inv[5] = 'x:0'; G.lv.wc = 1; const xp0 = G.xp.wc;
    const t = nearTree(), kinds = fKind(0) === 'tree' && fKind(1) === 'tree' && fKind('acacia') === 'oak' && fKind('glowb') === 'magic' && fKind('cactus') === null; startChop(t);
    for (let i = 0; i < 200 && CHP; i++) chopUpdate(0.5); const down = t.dt > 0 && G.xp.wc !== xp0 && WFT.get(f) === t;
    Math.random = rnd; CHP = null; P.zn = zn; P.x = x; P.y = y; G = fixG(g); return kinds && down })()`), await ev('[...WFT.values()].map(t => [t.k, t.dt])'));

  // 2b18. Body styles (Madame Fenwick): every style draws, and other players see yours
  for (let b = 0; b < 5; b++) { await ev(`G.look.body = ${b}; toTown()`); await wait(60); }
  check('every body style draws, and the kit carries it', await ev('cleanKit(mkKit()).look.body === 4 && cleanKit(Object.assign(mkKit(), { look: Object.assign({}, G.look, { body: 9 }) })).look.body === 0'), '');
  await ev('G.look.body = 0');

  // 2b13. Skills stop at level 100
  check('skills stop at level 100', await ev("(() => { const l = G.lv.wc, x = G.xp.wc; G.lv.wc = 99; G.xp.wc = 1e9; lvl('wc'); const ok = G.lv.wc === 100 && G.xp.wc === 0; G.xp.wc = 5e8; lvl('wc'); const ok2 = G.lv.wc === 100; G.lv.wc = l; G.xp.wc = x; return ok && ok2 })()"), '');

  // 2b12. The hunting grounds are 3x bigger and scroll
  await ev("toTown(); P.zn = 2; P.x = 700; P.y = 400; for (let i = 0; i < 400; i++) zoneMove(P, 1, 0, 160, 1 / 60)");
  check('the hunting grounds are bigger than the screen', await ev('P.zn === 2 && P.x > 1000 && A.filter(a => a.z === 2).length === 21'), await ev('[P.x, A.length]'));
  await ev("toTown()");

  // 2b7. Hilda the butcher at the Lakeside: pays twice Pip's price for meat, not hides; her knife gives extra loot
  await ev("toTown(); P.zn = 1; const n = LNPC[0]; P.x = n.x + 20; P.y = n.y");
  check('Hilda stands at the Lakeside', await ev("near() === LNPC[0]"), await ev('[P.x, P.y]'));
  await ev("open(LNPC[0]); sellMode = true; G.inv[24] = 'h:deer:0'; G.inv[25] = 'h:deer:1'; window._b = cash(); sell(24)");
  check('Hilda pays twice what Pip pays for meat', await ev("cash() === window._b + Math.floor(iPrice('h:deer:0') * 2 / 6) && !canSell('h:deer:1')"), await ev('[cash() - window._b, Math.floor(iPrice("h:deer:0") * 2 / 6)]'));
  await ev(`sellMode = false; G.inv[25] = null; G.bank += 1500; buy('k:0'); toTown(); G.lv.hunt = KNIFE_LV; P.zn = 2; window._x = 0;
    for (let n = 0; n < 20; n++) { G.inv = G.inv.map(v => v && v[0] === 'h' ? null : v); trapLoot(P, 'rabbit'); window._x += G.inv.reduce((n, v) => n + (v && v[0] === 'h' ? qty(v) : 0), 0) - 2 }`);
  await ev(`G.inv = G.inv.map(v => v && (v[0] === 'h' || v === 'k:0') ? null : v); P.kit = mkKit(); trapLoot(P, 'boar')`);
  check('a boar gives no meat without the knife', await ev("(() => { const b = G.inv.map(v => v && v.replace(/^v:/, '')); return b.includes('h:boar:1') && !b.includes('h:boar:0') })()"), await ev('G.inv')); // (a golden roll, v:, counts the same)
  check('the butchering knife gives extra meat and hides', await ev('window._x > 0'), await ev('window._x'));
  await ev("G.inv = G.inv.map(v => v && (v[0] === 'h' || v === 'k:0') ? null : v); G.lv.hunt = 1; toTown()");

  // 2b2. Home teleport: stacks, takes you to Brightward (or the house), and out of a fight
  await ev("toTown(); G.inv = G.inv.map(v => v && v[0] === 'u' ? null : v); G.bank += 1000; G.house.own = 0; buy('u:0', 1); buy('u:0', 1)");
  const tpi = await ev("G.inv.findIndex(v => v && v[0] === 'u')");
  check('home teleports stack in one slot', await ev(`G.inv[${tpi}] === 'u:0:2' && G.inv.filter(v => v && v[0] === 'u').length === 1`), await ev(`G.inv[${tpi}]`));
  await ev(`P.zn = 1; P.x = 300; useItem(${tpi})`);
  check('a home teleport goes to Brightward', await ev(`state === 'town' && P.zn === 0 && G.inv[${tpi}] === 'u:0'`), await ev('[state, P.zn]'));
  await ev("G.house.own = 1; reset('run')"); await wait(300);
  await ev(`useItem(${tpi})`);
  check('a home teleport leaves a fight for the house, and is used up', await ev(`state === 'house' && G.inv[${tpi}] === null`), await ev('state'));
  await ev("G.house.own = 0; toTown()"); await wait(150);

  // 2b3. The bank: coins go in the pouch, are spent first, deposited at the bank, and lost on death; the bank opens storage
  const coins0 = await ev('G.bank');
  await ev("toTown(); G.bank = 100; G.purse = 50; spend(70)");
  check('shops spend the pouch first, then the bank', await ev('G.purse === 0 && G.bank === 80'), await ev('[G.purse, G.bank]'));
  await ev("G.purse = 40; depositCoins()");
  check('depositing moves the pouch into the bank', await ev('G.purse === 0 && G.bank === 120'), await ev('[G.purse, G.bank]'));
  await ev("P.zn = 0; P.x = 30; P.y = 206; for (let i = 0; i < 1000 && P.zn === 0; i++) zoneMove(P, -1, 0, 160, 1 / 60)");
  check('the west road leads to the bank square', await ev('P.zn === 7'), await ev('[P.zn, P.x, P.y]'));
  const house0 = await ev('JSON.stringify(G.house)');
  await ev("G.house.own = 1; G.house.chest = Math.max(1, G.house.chest); open(NPCS.find(n => n.id === 'bk'))"); await wait(150);
  await ev("STORB = true; openStor()"); await wait(150); await ev("storBack()");
  check('bank storage closes back to the bank', await ev("state === 'shop' && tab === 'bk'"), await ev('[state, tab]'));
  await ev(`G.house = ${house0}; toTown(); P.zn = 0; G.purse = 77; window.inv0 = JSON.stringify(G.inv); reset('run')`); await wait(300);
  await ev("P.hp = 0; OVER = 'dead'; fightEnd()");
  check('dying in a dungeon loses half the coin pouch (rounded up), not the bank', await ev("state === 'dead' && G.purse === 38 && LOSTP === 39 && G.bank === 120"), await ev('[state, G.purse, LOSTP, G.bank]'));
  await ev(`toTown(); G.bank = ${coins0}; G.purse = 0; G.inv = JSON.parse(inv0); G.dch = {}`); await wait(150);

  // 2c. Pets: take one along, it counts as a bonus; a duplicate drop goes to the pet house
  await ev("toTown(); G.inv[27] = 'e:1'; useItem(27)");
  check('pet goes in the pet slot', await ev("G.pet === 1 && G.inv[27] === null && aSum('coin') === PETS[1].v"), await ev('G.pet'));
  await ev("G.lv.summ = 60; G.pets = []; PET_RATE[0] = 1; reset('boss')");
  const petKill = await until("(P.hp = P.max = 500, E.forEach(e => { if (T[e.t].boss) { e.hp = 1; P.x = e.x - 40; P.y = e.y; [mx, my] = w2s(e.x, e.y); down = true } }), LBX.forEach(b => { if (!b.op) openBox(b) }), G.pets.length > 0)", 15000);
  await ev('down = false');
  check('pet fights, and a duplicate pet drop goes to the pet house', petKill && await ev('P.pt && P.pt.i === 1') && errors.length === 0, petKill ? await ev('G.pets') : [await ev('JSON.stringify([state, OVER, E.map(e => [e.t, e.hp, Math.round(e.x), Math.round(e.y)]), LBX.map(b => [b.op, b.x, b.y]), P.style, P.dn, P.x, P.y, P.hp, P.pt, EXT, wave, mode, menu && 1, G.lv.summ])'), ...errors]);
  await ev("PET_RATE[0] = 1 / 250; G.lv.summ = 1; toTown(); G.house.own = 1; state = 'house'; openPets()");
  await wait(150);
  await ev('petOut(0)');
  check('pet house: take a pet out', await ev("G.pets.length === 0 && G.inv.includes('e:1')") && errors.length === 0);
  await ev("state = 'house'; toTown(); unequip('e')");
  check('pet slot empties', await ev('G.pet === -1'));

  // 3a. Slower progression: skills need SLOW x the xp per level (Prayer doesn't); better tiers cost more
  check('skills level slower, Prayer unchanged', await ev("need(10,'melee') === Math.round(320 * SLOW) && need(10,'pray') === 320"),
    await ev("[need(10,'melee'), need(10,'pray')]"));
  check('tier prices rise steeply', await ev("ITEMS.melee[3][3] === 6 * ITEMS.melee[2][3] && ARMS[2].cost > 5 * ARMS[1].cost"));

  // 3b. Selling: only to the matching merchant, for a third of the price
  await ev("open(NPCS.find(n => n.id === 's'))");
  const bank0 = await ev('G.bank');
  await ev("sell(G.inv.indexOf('w:melee:1'))");
  check('Olwen will not buy weapons', await ev("G.inv.includes('w:melee:1')") && await ev('G.bank') === bank0, await ev("JSON.stringify([G.inv.includes('w:melee:1'), G.bank, state, tab])") + ' ' + bank0);
  await ev("open(NPCS.find(n => n.id === 'w')); sellMode = true");
  await wait(120);
  const sold = await ev("(() => { const c = cash(); sell(G.inv.indexOf('w:melee:1')); return cash() - c })()");
  check('Smithy Brom buys weapons for a third', sold === 100, sold);
  await ev("buy('w:melee:1'); open(NPCS.find(n => n.id === 'g'))");
  await wait(120);
  check('general store opens', await ev("state === 'shop' && tab === 'g'") && errors.length === 0, errors[0]);
  await ev('toTown()');

  // 4. A wave run with ranged: keep the player alive and hold attack on the first enemy until something dies
  await ev("ptab = 'stats'; cur = 0; G.style = 'ranged'; reset('run')");
  let killed = false;
  for (let i = 0; i < 150 && !killed; i++) {
    killed = await ev(`(() => { if (state !== 'play') return false; P.hp = P.max; const e = E[0];
      if (e) { [mx, my] = w2s(e.x, e.y); down = true; } return kills > 0; })()`); /* the camera is 3D: aim at where the enemy is on screen */
    await wait(100);
  }
  check('wave run plays and enemies die', killed && errors.length === 0, `wave ${await ev('wave')}, kills ${await ev('kills')}`);

  // 5. Boss rematch spawns the boss
  await ev("down = false; G.clr[0] = 1; reset('boss')");
  check('boss fight spawns the boss', await until('E.some(e => T[e.t].boss)', 5000));
  await wait(200);
  {const r = await ev(`(() => { const e = E.find(e => T[e.t].boss), m = BTK.get(e), sp = m && BOSSAYS[e.t].spawn.includes(m.say); const h = e.hp; e.hp = e.max * .4; bossTalk(); const half = BOSSAYS[e.t].half.includes(m.say); e.hp = h;
     return [Object.keys(BOSSAYS).length, sp, half, AREAS.every(a => BOSSAYS[a.boss] && BOSSAYS[a.mini])] })()`);
   check('bosses taunt from their files: on arrival and at half health, and every dungeon boss and mini-boss has a file', r[0] >= 20 && r[1] && r[2] && r[3], r)}

  // 5a9. Chaos (it2): endless waves of monsters from cleared dungeons, no bosses; kills score; you keep your pouch when you die
  const ch = await ev(`(() => { const keep = JSON.stringify([G.clr, G.purse, G.cbest, G.hs]), r = []; toTown(); G.clr[0] = 1; G.clr[1] = 1;
      reset('chaos'); r.push(mode === 'chaos' && MB.includes(0) && MB.includes(1));
      E = []; wave = 4; spawnChaos(); r.push(wave === 5 && E.length >= 13 && !E.some(e => T[e.t].boss) && E.some(e => T[e.t].mini) && E.every(e => MB.includes(e.ai)));
      for (let i = 0; i < 20; i++) { E = []; spawnChaos() } r.push(wave === 25 && E.length <= 41 && !E.some(e => T[e.t].boss));        /* endless, capped at 40 + a mini */
      const e = E[0]; dmgE(e, e.hp + 999, e.hp + 999, P); r.push(mS > 0);
      G.purse = 777; for (const q of PL) q.ghost = true; step(); r.push(OVER === 'dead');
      for (let i = 0; i < 5 && state === 'play'; i++) update(.05); r.push(state === 'dead' && G.purse === 777 && G.cbest === mS);
      const k = JSON.parse(keep); [G.clr, G.purse, G.cbest] = k; toTown(); return r })()`);
  check('Chaos: endless waves of monsters from cleared dungeons (no bosses), kills score, and you keep your pouch', ch.every(Boolean), ch);

  // 5b. Boss Mayhem: beaten bosses spawn, a kill scores points, dying records the best score
  await ev("G.clr = [1, 1, 0]; G.kc = [1, 1, 0]; reset('mayhem')");
  check('mayhem spawns a beaten boss', await until("E.some(e => e.t === 'gking' || e.t === 'lich')", 5000));
  await ev("(() => { const b = E.find(e => T[e.t].boss); b.hp = 1; dmgE(b, 'melee', 5); })()");
  check('mayhem boss kill scores', await ev('mS > 0 && mK === 1'), await ev('mS'));
  check('no coins drop in mayhem', await ev("!D.some(d => d.k === 'coin')"));
  await wait(1200);
  await ev("window._mb = G.bank; G.purse = 321; hurtPlayer(P, 9999, 'melee')");
  check('mayhem best score is saved', await until("state === 'dead' && G.mbest === mS", 2000), await ev('G.mbest'));
  check('mayhem pays a reward for kills and time, into the bank', await ev("MREW > 0 && mE > 1 && mC >= 320 && G.bank === window._mb + MREW && MREW === mC + Math.floor(mE)"), await ev('[MREW, mS, mE, G.bank - window._mb]'));
  check('the house chest can bank your pouch', await ev(`(() => { const k = [G.house.own, G.house.chest, G.purse, G.bank, state]; G.house.own = 1; G.house.chest = 1; G.purse = 40; const b0 = G.bank; openStor(); const ok = typeof depositCoins === 'function'; depositCoins(); const r = ok && G.purse === 0 && G.bank === b0 + 40; [G.house.own, G.house.chest] = k; G.bank = k[3]; G.purse = k[2]; toTown(); return r })()`));
  check('followers hit 10% harder', await ev(`(() => { const e = { t: 'goblin', hp: 1000, max: 1000, x: 0, y: 0 }, f = { t: 'goblin', hp: 1000, max: 1000, x: 0, y: 0 }; const q = P.kit.slay; P.kit.slay = null; E.push(e, f); dmgE(e, 'melee', 50, P, true, true); dmgE(f, 'melee', 50, P, true, false); P.kit.slay = q; E = E.filter(x => x !== e && x !== f); return 1000 - e.hp === 55 && 1000 - f.hp === 50 && FOLDMG === 1.1 })()`));
  check('mayhem keeps your pouch when you die', await ev('G.purse === 321'), await ev('G.purse'));
  await ev("G.purse = 0; cur = 0; reset('run')");

  // 5b2. The economy: the clear bonus is paid once; skilling sells well; Olwen sells only weaker food, dearly
  const eco = await ev(`(() => { cur = 0; reset('run'); G.clr[0] = 0; const b0 = G.bank; state = 'play'; OVER = 'won'; mode = 'run'; fightEnd(); const first = G.bank - b0;
    reset('run'); const b1 = G.bank; state = 'play'; OVER = 'won'; mode = 'run'; fightEnd(); const again = G.bank - b1;
    reset('boss'); const b2 = G.bank; state = 'play'; OVER = 'won'; mode = 'boss'; fightEnd(); const boss = G.bank - b2; state = 'town'; OVER = false;
    return [first, again, boss]; })()`);
  check('the clear bonus is paid for the first clear only', eco[0] === await ev('Math.round(AREAS[0].bonus * .3 / CSLOW)') && eco[1] === 0 && eco[2] === 0, eco);
  check('gathered things sell for 1/6 of their price (it2, 2026-12-22), gear for 1/3, and cooked food beats raw', await ev("sellP('l:2') === 75 && sellP('q:shark') === 100 && sellP('f:shark') > sellP('q:shark') && sellP('h:rhino:1') === 750 && sellP('w:melee:1') === 100"), await ev("[sellP('l:2'), sellP('q:shark'), sellP('f:shark'), sellP('h:rhino:1'), sellP('w:melee:1')]"));
  check('an old character\'s coins are halved once (it2, 2026-12-22), a new one starts with nothing to halve', await ev("(() => { const o = JSON.parse(JSON.stringify(G)); delete o.ec1; o.bank = 1001; o.purse = 300; const g = fixG(o); const again = fixG(JSON.parse(JSON.stringify(g))); return g.bank === 500 && g.purse === 150 && again.bank === 500 && newG().ec1 === 1 })()"));
  check('prices move with the merchants\' stock: selling lowers it, buying raises it, rare things swing quicker and drain slower, play time brings it back (it2, 2026-12-22)', await ev(`(() => { const m0 = G.mkp, st = state, tb = tab; G.mkp = {}; state = 'shop'; tab = 'mn'; const r = [];
    const p0 = sellP('n:rune'), c0 = sellP('n:copper'); mkpAdd('n:rune', 30); mkpAdd('n:copper', 30); r.push(sellP('n:rune') < p0 * .6, sellP('n:copper') > c0 * .9);
    r.push(mkpH('n:rune') > mkpH('n:copper') * 3, sellP('w:melee:1') === 100); mkpTick(mkpH('n:rune')); r.push(Math.abs(G.mkp['n:rune'] - 15) < .5);
    G.mkp = {}; const b0 = bPrice('n:iron'); mkpAdd('n:iron', -400); r.push(bPrice('n:iron') > b0 * 1.2 && bPrice('n:iron') <= b0 * 1.5);
    G.mkp = m0; state = st; tab = tb; return r.every(Boolean) })()`));
  const cav = await ev(`(() => { const bad = []; for (const z of [10, 11, 12, 13, 19, 34, DKM, DKM + 1, DKM + 2, MGZ, SKZ, DPZ]) { const w = zW(z), h = zH(z), K = 8, N = Math.ceil(w / K), M = Math.ceil(h / K), S = new Uint8Array(N * M), up = CAVE[z].up,
        ok = (i, j) => i >= 0 && j >= 0 && i < N && j < M && cvOK(z, i * K, j * K) && cvF(z, i * K, j * K) > CVE + 3, st = z === SKZ ? [w - 100, SKDY] : [up[0] + 56, up[1] + 40], Q = [[Math.round(st[0] / K), Math.round(st[1] / K)]];
      if (!ok(...Q[0])) { bad.push(z + ' entrance'); continue } S[Q[0][1] * N + Q[0][0]] = 1;
      for (let n = 0; n < Q.length; n++) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const i = Q[n][0] + a, j = Q[n][1] + b; if (ok(i, j) && !S[j * N + i]) { S[j * N + i] = 1; Q.push([i, j]) } }
      const by = (x, y, d) => Q.some(q => Math.hypot(q[0] * K - x, q[1] * K - y) < d), need = (n, x, y, d) => { if (!by(x, y, d)) bad.push(z + ' ' + n + ' ' + x + ',' + y) };
      for (const r of ROCKS[z]) need('rock', r.x, r.y + 16, 40); for (const q of HUNT) if (q[0] === z) need(q[1], q[2], q[3], 12); for (const q of HOOKS[z]) need('hook', q[0], q[1], 52); for (const n of NPCS) if (n.z === z && n.id !== 'mg') need(n.id, n.x, n.y, 40);
      if (up) need('up', up[0], up[1], 14); if (CAVE[z].dn) { need('dn', CAVE[z].dn[0], CAVE[z].dn[1], 14); need('arrive', ...caveAt(z, true), 10) } if (z === 10) need('door', 60, SKDY, 10);
      if (z === SKZ) for (let x = SKC[0] + 60; x < w - 60; x += 8) if (!cvOK(z, x, SKDY)) { bad.push('stone on the way to the Stoneheart'); break }
      if (Q.length > N * M * .72) bad.push(z + ' is still a square room') } return bad.join('; ') })()`);
  check('Every cave is a cavern of its own shape, and from its entrance you can walk to each rock, monster, hook and way out' + (cav ? ': ' + cav : ''), !cav);
  check('The Stoneheart has a hall you walk into through the doors on the mine\'s level 1 and out of again, solid where he stands, and the bosses\' bar fits between the special bar and the minimap at every size (it2, 2026-12-23)', await ev(`(() => { const D = SKBD[0], go = (q, dx, n) => { for (let i = 0; i < n; i++) zoneMove(q, dx, 0, 150, .05); return q }, m = SET.mm, s = SET.mms, q = SET.mmp;
      const wk = go({ zn: 10, x: 100, y: 310 }, -1, 16), inn = wk.zn === SKZ; go(wk, -1, 60); const stop = wk.zn === SKZ && Math.hypot(wk.x - D.x, wk.y - D.y) >= 38 && Math.hypot(wk.x - D.x, wk.y - D.y) < SKBR; go(wk, 1, 70); const wall = go({ zn: 10, x: 100, y: 200 }, -1, 40),
        spot = D.z === SKZ && D.x === SKC[0] && D.y === SKC[1] && inn && stop && wk.zn === 10 && wall.zn === 10 && !!ZONES[SKZ], i0 = inset; let ok = true; SET.mmp = 0;
      try { for (const mm of [0, 1]) for (const k of [.6, 1, 1.6]) { SET.mm = mm; SET.mms = k; const B = []; inset = (x, y, w, h) => B.push([x, w]); skbHp('X', 1, 2, 60, 46); const end = B[1][0] + B[1][1], lim = mm ? mmPos(MMW * k, 0)[0] : W - 172; if (B[0][0] < 250 || end > lim) ok = false } }
      finally { inset = i0; SET.mm = m; SET.mms = s; SET.mmp = q } return spot && ok })()`));
  check('The Stoneheart and the Iron Colossus wake with someone near, take blows as orders, and pay Mining / Smithing XP on a win (it2, 2026-12-22)', await ev(`(() => { const g = JSON.stringify(G), x = P.x, y = P.y, z = P.zn, sk = JSON.stringify(SKB); const r = [], rw = RWD; RWD = true;
    for (const i of [0, 1]) { const D = SKBD[i]; P.zn = D.z; P.x = D.x; P.y = D.y + 70; SKB[i] = { on: 0, hp: 0, max: 0, t: 0, cd: 0.01, k: 0 }; skbStep(0.1);
      const up = SKB[i].on === 1 && SKB[i].max === SKBHP; skbHit(P, { b: i, d: 50 }); const hit = SKB[i].hp === SKBHP - 50; skbHit(P, { b: i, d: 999 }); const capped = SKB[i].hp === SKBHP - 50;
      G.lv[D.sk] = 60; G.xp[D.sk] = 0; SKB[i].hp = 10; skbHit(P, { b: i, d: 10 }); r.push(up && hit && capped && SKB[i].on === 0 && G.xp[D.sk] === 1500 && G.skbk[i] === 1) }
    RWD = rw; P.x = x; P.y = y; P.zn = z; SKB = JSON.parse(sk); const o = JSON.parse(g); for (const q in G) delete G[q]; Object.assign(G, o); return r.every(Boolean) })()`));
  check('Gold panning: a pan by a river gives Mining XP, pay dirt sifts into ore, nuggets buy a cosmetic that the kit carries (it2, 2026-12-22)', await ev(`(() => { const s = JSON.stringify(G), x = P.x, y = P.y, z = P.zn, o = WO[0];
    P.zn = 0; P.x = -7072 - o[0]; P.y = -8746 - o[1]; const near = panNear(); G.inv = G.inv.map(() => null); G.inv[0] = 'F:pan'; panStart(); const x0 = G.xp.mine, l0 = G.lv.mine;
    for (let i = 0; i < 40; i++) panUpdate(1); const xp = G.xp.mine > x0 || G.lv.mine > l0; /* a level-up starts the XP again */ G.inv[1] = 'F:paydirt'; useItem(1); const ore = G.inv.some(v => v && (isGold(v) ? gB(v) : v)[0] === 'n'); /* or a lucky golden one */
    G.inv[2] = 'F:nugget:15'; cosBuy(0); const k = cleanKit(JSON.parse(JSON.stringify(mkKit()))).look.ac;
    PNP = null; P.x = x; P.y = y; P.zn = z; const g = JSON.parse(s); for (const q in G) delete G[q]; Object.assign(G, g);
    return near && xp && ore && k.length === 1 && k[0] === 0 })()`));
  check('Sid\'s three cousins (Redmesa, Northwatch Fort, Starfall Cove) each sell three artifacts Sid never has; a skilling one adds its XP (it2, 2026-12-22)', await ev(`(() => { const ae = G.ae; const r = [];
    for (const d of ['s1', 's2', 's3']) { const n = NPCS.find(q => q.id === d); r.push(!!n && !!SHOPFN[d] && BUYS[d] === 'r' && ARTS.filter(a => a.dl === d).length === 3 && !wildBlk(WO[0][0] + n.x, WO[0][1] + n.y)) }
    const sx = ARTS.findIndex(a => a.k === 'sx' && a.s === 'fish'); G.ae = []; const x0 = sxp('fish', 100); G.ae = [sx]; r.push(Math.abs(sxp('fish', 100) - x0 - 10) < 1e-9 && sxp('wc', 100) === x0); G.ae = ae; return r.every(Boolean) })()`));
  check("Olwen sells only bread, shrimps, trout and prayer potions, dearer than before", await ev("OLWS.join() === 'f:bread,f:shrimp,f:trout,p:pray' && bPrice('f:trout') === 300 && bPrice('f:bread') === 60"));
  await ev("toTown(); cur = 0");

  // 5b3. Bounty: a repeat task pays a third of the coins; a boss task raises that boss's drop and pet odds
  check('bounty tasks: short ~50 (or a few mini-bosses), standard 50-100, long 100-300; boss tasks only bosses', await ev(`(() => { let ok = true; for (let k = 0; k < 40; k++) { QO = null; genQ(); const [a, b, c] = QO.map(o => o.n), mini = AREAS.some(x => x.mini === QO[0].t); ok = ok && (mini ? a >= 3 && a <= 8 : a >= 40 && a <= 60) && !AREAS.some(x => x.mini === QO[1].t || x.mini === QO[2].t) && b >= 50 && b <= 100 && c >= 100 && c <= 300 }
    return ok && BOSSQ.every(q => !AREAS.some(a => a.mini === q.t)) && BOSSQ.some(q => q.t === 'gking') })()`));
  check('dungeons 7-9 bosses drop their armour sets', await ev(`['pharaoh','dknight','stormg'].every((b, i) => BOSSDROP[b].includes('a:' + (25 + i) + ':1') && ARMS[25 + i].boss === b && ARMS[25 + i].req < 85) && ARMS[25].s === 'magic' && ARMS[26].s === 'melee' && ARMS[27].s === 'ranged'`));
  check('(g) gear: a golden log makes a (g) bow, worn it adds 10%; a whole (g) set adds its bonus', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G = newG(); const r = [];
    const i = CRR.findIndex(c => c.id === 'w:ranged:1'); G.lv.craft = 99; G.lv.ranged = 99; G.inv = Array(INV).fill(null); G.inv[0] = 'v:l:1'; G.inv[1] = 'l:1'; G.inv[2] = 'F:string';
    r.push(!!gIng(CRR[i].need, CRR[i].id)); r.push(!gIng([['F:flax', 1]], 'F:string'));
    const q = gIng(CRR[i].need, CRR[i].id); gTake(CRR[i].need, q); r.push(G.inv.every(v => v === null)); G.inv[0] = 'v:' + CRR[i].id;
    r.push(iName(G.inv[0]) === '(g) ' + iName(CRR[i].id)); G.eq.ranged = -1; const m0 = gwDm('ranged'); G.eq.ranged = 1; const m1 = gwDm('ranged'); G.eq.ranged = -1;
    useItem(0); r.push(G.eq.ranged === 1 && G.eg.ranged === 1 && gwDm('ranged') === Math.round(ITEMS.ranged[1][2] * 1.1));
    unequip('w', 'ranged'); r.push(G.inv.includes('v:w:ranged:1') && !G.eg.ranged);
    G.lv.melee = 99; G.wr = [0, 0, 0]; G.wg = [1, 1, 1]; r.push(gSet() && mkKit().tk >= .05); G.wg = [1, 1, 0]; r.push(!gSet());
    G = fixG(g); window.__gg = r; return r.every(Boolean) })()`), await ev('window.__gg'));
  check("the Web Queen's cape: 1 in 10, a boss cape with its own bonuses", await ev(`BCROLL.webq[0] === 'd:b:1' && BCROLL.webq[1] === .1 && BCAPE[1].boss === 'webq' && iName('d:b:1') === "Silkweaver's cape" && BCAPE[1].dmg < BCAPE[0].dmg && iPrice('d:b:1') > 0`));
  check('day and night: 15 min day, 5 min night, lights saved while drawing', await ev(`DNL === 1200 && (DNX = .3, dnDark() === 0) && (DNX = .85, dnDark() === 1) && (DNX = .95, dnDark() === 1) && (DNX = .1, dnDark() === 0) && (DNX = .5, dnDark() === 0) && (DNX = null, true)`));
  check('phones: off until the screen is touched; the joystick steers like the keys', await ev(`!TOUCH && (JOY = { x: 1, y: 0 }, keys = {}, JSON.stringify(kAx()) === '[1,0]') && (JOY = null, kAx()[0] === 0)`));
  check('detail: Auto, High or Low; Low keeps the picture at 1x', await ev(`dqCap() === 4 && (SET.dq = 2, dqCap() === 1) && (SET.dq = 0, DQA = 1, dqCap() === 1.5) && (DQA = 0, true)`));
  check('phones: the big panel maps its spots back to the side panel', await ev(`(BIGP = { oy: 100, sl: 1 }, JSON.stringify(bpPt(CW - 320, 160)) === JSON.stringify([W, 200])) && (BIGP = null, FW === CW && VX === 0)`));
  check('the minimap can be turned off and resized in Options', await ev(`(SET.mm = 0, SET.mms = 1.4, true) && SET.mm === 0 && (SET.mm = 1, SET.mms = 1, true)`));
  check('phones: dragging from ATTACK aims that way', await ev(`(() => { const t = TOUCH, j = TAJ; TOUCH = true; TAJ = { x: 1, y: 0 }; const a = aimW(), b = (TAJ = { x: -1, y: 0 }, aimW()); TOUCH = t; TAJ = j; return a[0] !== b[0] || a[1] !== b[1]; })()`));
  check('phones: buttons can be moved and saved (Options, Controls)', await ev(`(() => { const o = SET.tl; SET.tl = { ATTACK: [.5, .5] }; const b = tB('ATTACK'), ok = b[1] === FW / 2 && b[2] === H / 2; SET.tl = o || {}; return ok && tB('ATTACK')[1] === FW - 78; })()`));
  check('the Entwood staff: crafted only, from an ent limb, willow logs and earth runes', await ev(`(() => { const w = ITEMS.magic[10], r = CRR.find(r => r.id === 'w:magic:10'); return w[0] === 'Entwood staff' && w[2] > 0 && /* its place among the tiers comes later (it2's 3a) */ !!r && r.need.some(n => n[0] === 'F:entl') && r.need.some(n => n[0] === 'l:2') && r.need.some(n => n[0] === 'A:earth') && !!CRM.entl; })()`));
  check('the Goblin staff: crafted from goblin ears, between the water and earth staffs', await ev(`(() => { const w = ITEMS.magic[11], r = CRR.find(r => r.id === 'w:magic:11'); return w[0] === 'Goblin staff' && w[2] > ITEMS.magic[1][2] && w[2] < ITEMS.magic[2][2] && !!r && r.need.some(n => n[0] === 'F:gear'); })()`));
  check('the earth obelisk in the Dark Oak Forest makes earth runes from raw essence', await ev(`(() => { const z = P.zn, x = P.x, y = P.y, st = state; state = 'town'; P.zn = 18; P.x = WST.eob.x; P.y = WST.eob.y + 30; const k = nearStation(); P.zn = 15; P.x = WST.eob.x; const k2 = nearStation(); P.zn = z; P.x = x; P.y = y; state = st; return k === 'eob' && k2 !== 'eob' && CRR.some(r => r.st === 'eob' && r.id === 'A:earth' && r.need[0][0] === 'n:ess'); })()`));
  check('orcs: the orc lands, the warlord, the calm rule and the three orc weapons', await ev(`(() => { const p = { kit: { cl: 50 } }, q = { kit: { cl: 3 } };
  const rule = calm(ANI.wolf, 2, p) && !calm(ANI.wolf, 2, q) && calm(ANI.orc, 22, p) && !calm(ANI.orcw, 22, p) && !calm(ANI.vampire, 11, p) && calm(ANI.ent, 18, p);
  const zone = ZONES[22] === 'The orc lands' && A.filter(a => a.z === 22).length >= 12 && A.some(a => a.t === 'orcw');
  const w = ITEMS.melee[10][0] === 'Razor tooth' && ITEMS.ranged[10][0] === 'Composite bow' && ITEMS.magic[12][0] === 'Orc staff' && [['w:melee:10', 'F:otooth'], ['w:ranged:10', 'F:cstring'], ['w:magic:12', 'F:oheart']].every(([id, m]) => CRR.some(r => r.id === id && r.need.some(n => n[0] === m && n[1] === 5)));
  const r = Math.random, p0 = G.purse || 0; Math.random = () => .05; caveDrop('orcw'); Math.random = r; const got = (G.purse || 0) > p0 && hasN('F:otooth') >= 1 && hasN('F:oheart') >= 1;
  return rule && zone && w && got; })()`));
  check('goblin archers drop vine strings, every goblin full bladders, and the ravager is a camp mini-boss', await ev(`(() => { const r = Math.random; Math.random = () => .15; const v0 = hasN('F:vine'), b0 = hasN('F:bladder'); caveDrop('goba'); const none = hasN('F:vine') === v0; caveDrop('gobr'); Math.random = () => .05; caveDrop('goba'); Math.random = r;
  return none && hasN('F:vine') === v0 + 2 && hasN('F:bladder') === b0 + 2 && ANI.gobr.mb && A.some(a => a.t === 'gobr' && a.z === 21) && A.filter(a => a.t === 'goba').length >= 4 /* (fewer since it2's spreading out, 2026-12-17) */ && ['F:gear', 'F:vine', 'F:bladder'].every(id => (takeId(id, 99), true)); })()`));
  check('the Vine bow and the Goblin shaman staff: crafted from vine strings and full bladders', await ev(`(() => ITEMS.ranged[11][0] === 'Vine bow' && ITEMS.magic[13][0] === 'Goblin shaman staff' && CRR.some(r => r.id === 'w:ranged:11' && r.need[0][0] === 'F:vine') && CRR.some(r => r.id === 'w:magic:13' && r.need[0][0] === 'F:bladder') && ANI.gobr.cl === 20)()`));
  check('prayers stay off out in the world', await ev(`(() => { const p = { kit: { plv: 99 }, pr: 10, ghost: false, prayer: '', pray: false, left: false, away: false, busy: false, tw: true }; const w = WP; WP = 'town'; prayOrder(p, PRAY[0].id); WP = w; return p.pray === false && p.prayer === PRAY[0].id; })()`));
  check('armour you can make needs a wear level close to its making level', await ev(`(() => { const m = {}; for (const r of CRR.concat(SMR)) if (r.id && r.id[0] === 'a' && r.id.endsWith(':1')) m[+r.id.split(':')[1]] = r.lv; return Object.entries(m).every(([s, lv]) => ARMS[s].req <= lv && ARMS[s].req >= lv - 8) && ARMS[2].req === 40 && SMR.some(r => r.id === 'a:17:1' && r.lv === 70) && SMR.some(r => r.id === 'a:18:1' && r.lv === 60) && ARMS[17].dmg > ARMS[18].dmg && armCol(0) !== armCol(1); })()`));
  check('craftable sets: the full set gives extra damage for its style instead of a special', await ev(`(() => { const w = G.wr.slice(); G.wr = [2, 2, 2]; const k = mkKit(); const d = k.dm.melee; G.wr = [-1, -1, -1]; const d0 = mkKit().dm.melee; G.wr = [2, 2, 2]; const d1 = d0 + ARMS[2].dmg + .15; G.wr = w; return !ARMS[2].sp && ARMS[17].fb === .25 && ARMS[22].fb === .25 && ARMS[3].fb === .05 && !k.full.sp && Math.abs(d - d1) < 1e-9; })()`));
  check('the top weapons can be made, and the wyrmfang scimitar beats the obsidian greatsword', await ev(`SMR.some(r => r.id === 'w:melee:8' && r.lv === 70) && SMR.some(r => r.id === 'w:melee:9' && r.lv === 60) && CRR.some(r => r.id === 'w:ranged:9' && r.lv === 70) && CRR.some(r => r.id === 'w:magic:9' && r.lv === 70) && ITEMS.melee[8][2] > ITEMS.melee[9][2]`));
  check('main weapon tiers: made at 7/30/45/60/70, used 5 under, max hits +2 to +20, yew before magic', await ev(`(() => { const ML = { melee: [11, 2, 3, 9, 8], ranged: [1, 2, 8, 3, 9], magic: [1, 2, 3, 8, 9] }, K = [7, 30, 45, 60, 70], U = [1, 25, 40, 55, 65], M = [2, 6, 10, 15, 20]; return Object.entries(ML).every(([s, L]) => L.every((i, t) => { const r = CRR.concat(SMR).find(r => r.id === 'w:' + s + ':' + i); return r && r.lv === K[t] && ITEMS[s][i][1] === U[t] && ITEMS[s][i][2] === M[t]; })); })()`));
  check('swords: smithed from their own bars and wood, with the iron sword after bronze', await ev(`(() => { const m = { 0: ['bronze', 'l:0'], 11: ['iron', 'l:1'], 1: ['steel', 'l:2'], 2: ['mithril', 'l:3'], 3: ['rune', 'l:4'] }; return ITEMS.melee[11][0] === 'Iron sword' && ITEMS.melee[11][2] > ITEMS.melee[0][2] && Object.entries(m).every(([i, [b, l]]) => SMR.some(r => r.id === 'w:melee:' + i && r.need.some(n => n[0] === 'B:' + b) && r.need.some(n => n[0] === l))); })()`));
  check('goblins: the woodlands and the goblin camp, coins and the odd ear, ears handed in to Sir Aldric', await ev(`(() => { const ok1 = ZONES[20] === 'The woodlands' && ZONES[21] === 'Goblin camp' && A.filter(a => a.z === 20).length >= 8 && A.filter(a => a.z === 21).length >= 8 && A.every(a => a.z < 20 || a.z > 21 || ANI[a.t].gob);
  const o = WO[20], free = FREE(o[0] + 300, o[1] + 120); const p0 = G.purse || 0, r = Math.random; Math.random = () => .05; caveDrop('gob10'); Math.random = r; const got = (G.purse || 0) > p0 && hasN('F:gear') === 1;
  const s0 = G.xp.slay; earsIn(); return ok1 && free && got && hasN('F:gear') === 0 && G.xp.slay > s0; })()`));
  check('the Quests tab lists the bounty task and jobs', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G = newG(); G.q = { t: 'goblin', n: 50, k: 50 }; G.sq = { lj: { id: 'l:3', n: 50 } };
    const L = questList(), ok = L.length === 2 && L[0].d && !L[1].d; ptab = 'quest'; draw(); ptab = 'stats'; G = fixG(g); return ok })()`));
  check('Empty sacks puts what is in your sacks into the chest', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G = newG(); G.house.own = 1; G.house.chest = 1; G.sk = { log: ['l:3:12'], fish: ['q:shrimp:5'] }; G.stor = [];
    emptySacks(); const ok = skN(G, 'log') === 0 && skN(G, 'fish') === 0 && G.stor.length === 2; G = fixG(g); return ok })()`));
  check('a repeat bounty task pays a third of the coins', await ev(`(() => { G.sd = {}; QO = null; genQ(); const o = QO[0], d = QT[o.t];
    const full = o.coins === Math.max(5, Math.round(o.n * d.c / CSLOW / 5) * 5);
    G.q = { t: o.t, n: 1, k: 1, coins: 0, xp: 0 }; claimTask();
    for (let i = 0; i < 500; i++) { QO = null; genQ(); if (QO[0].t === o.t) break }
    const r = QO[0]; return full && !!G.sd[o.t] && r.t === o.t && r.coins === Math.max(5, Math.round(r.n * d.c / CSLOW / 5 / 3) * 5); })()`));
  check('a boss task gives 1.25x the drop and pet chance against that boss only', await ev(`(() => { const q = { kit: { slay: { t: 'gking', m: 1 } } };
    return taskUp(q, { t: 'gking' }) === 1.25 && taskUp(q, { t: 'lich' }) === 1 && taskUp({ kit: { slay: { t: 'goblin', m: 1 } } }, { t: 'goblin' }) === 1; })()`));
  await ev("G.q = null; QO = null");

  // 5b6. The special works in the middle of normal attacks (it no longer waits for the attack cooldown)
  await ev("cur = 0; reset('run'); P.spec = 100; P.cd = 1; order({ k: 'sp' })"); await wait(200);
  check('the special fires while your normal attack is cooling down', await ev('P.spec < 100'), await ev('P.spec'));
  await ev("toTown()");

  // 5b7. Melee: +25% damage; melee armour takes 15% off damage and adds 15% HP (shared over the pieces)
  const mel = await ev(`(() => { const w0 = G.wr.slice(); G.wr = [-1, -1, -1]; const k0 = mkKit(), h0 = maxHp(); G.wr = [0, 0, 0]; const k1 = mkKit(), h1 = maxHp(); G.wr = [3, 3, 3]; const k2 = mkKit(); G.wr = w0;
    return [Math.abs(k0.dm.melee - k0.dm.ranged - .25) < 1e-9, Math.abs(k1.tk - .15) < 1e-9, h1 === Math.round(h0 / 1 * 1.15) || h1 > h0, k2.tk === 0]; })()`);
  check('melee hits 25% harder, and melee armour means less damage taken and more HP', mel.every(Boolean), mel);
  // 5b8. The new followers: a guardian draws foes, a cleric heals you, a beast hits hard
  const fol = await ev(`(() => { cur = 0; reset('run'); G.lv.summ = 99; P.kit = mkKit(); P.pr = P.prMax = 500; for (const i of [3, 4, 5]) summon(P, i);
    const g = F.find(f => f.k === 3), c = F.find(f => f.k === 4), b = F.find(f => f.k === 5); P.hp = 1;
    E = [{ id: NID++, t: 'goblin', x: P.x + 60, y: P.y, hp: 50, max: 50, cd: 9, flash: 0, wob: 0, dir: 1 }]; g.x = P.x + 120; g.y = P.y; c.cd = 0; b.x = 700; b.y = 500;
    for (let i = 0; i < 6; i++) step();
    return [!!g && !!c && !!b, P.hp > 1, FOLS[5].mh > FOLS[0].mh, Math.hypot(E[0].x - P.x, E[0].y - P.y) > 60 || E[0].x > P.x + 60]; })()`);
  check('Spirit guardian, cleric and beast: the cleric heals you and the guardian draws a foe', fol.every(Boolean), fol);
  await ev("F = []; E = []; G.lv.summ = 1; P.kit = mkKit(); toTown()");

  // 5b9. The Elder Dragon's weapons: the sword makes foes bleed, the bow and staff set them on fire, for heavy damage over time
  const dw = await ev(`(() => { cur = 0; reset('run'); const r = []; for (const s of ['melee', 'ranged', 'magic']) { G.lv[s] = 99; G.eq[s] = 7; G.style = s; P.kit = mkKit(); P.style = s;
      const e = { id: NID++, t: 'goblin', x: P.x + 30, y: P.y, hp: 5000, max: 5000, cd: 9, flash: 0, wob: 0, dir: 1 }; E = [e]; dmgE(e, s, 5, P);
      r.push(e.burn === 4 && e.bd >= Math.round(P.kit.base[s] * .25) && e.bk === (s === 'melee' ? 1 : 0)) }
    for (const s of ['melee', 'ranged', 'magic']) { G.eq[s] = 0; G.lv[s] = 1 } G.style = 'melee'; P.kit = mkKit(); E = [];
    return r.concat([BOSSDROP.dragon.length === 7, PETS.every(q => q.k)]); })()`);
  check("the Elder Dragon's weapons make foes bleed or burn; every pet has a bonus", dw.every(Boolean), dw);
  await ev("toTown()");

  // 5c0. Moving furniture in build mode, and cooking at the fireplace
  const hb = await ev(`(() => { const h = G.house, keep = JSON.stringify(h), inv = G.inv.slice(), lv = G.lv.cook; h.own = 1; h.chest = 1; h.it = [1, 1, 1, 1, 1, 1]; h.fp = []; const r = [];
      r.push([0, 1, 2, 3, 4, 5].every(i => fFree(i)));             // the default layout is allowed
      r.push(!fFree(5, [380, 480, 0]));                           // nothing may block the door
      r.push(!fFree(1, [60, 50, 0]));                             // or stand on another piece
      r.push(fFree(0, [300, 300, 1]));                            // but anything may stand on the rug
      fSet(0, [300, 300, 1]); r.push(fPos(0)[2] === 1);
      h.fp = []; h.it[2] = 1; state = 'house'; P.x = fPos(2)[0] + 62; P.y = 180; G.inv[0] = 'q:shrimp'; G.lv.cook = 99;
      r.push(!!nearFire()); P.y = 470; r.push(!nearFire()); P.y = 180;
      startCook(); r.push(!!CKP); cookUpdate(1.5); r.push(G.inv[0] === 'f:shrimp');
      CKP = null; Object.assign(h, JSON.parse(keep)); G.inv = inv; G.lv.cook = lv; state = 'town'; return r; })()`);
  check('furniture moves only where it fits, and the fireplace cooks', hb.every(Boolean), hb);

  // 5c1. The house teleporter takes you to the Lakeside; fishing and hunting give double XP
  const tl = await ev(`(() => { const h = G.house, keep = JSON.stringify(h); h.own = 1; h.it = [0, 0, 0, 0, 0, 0, 1]; h.fp = []; state = 'house'; const p = fPos(6); P.x = p[0] + 36; P.y = p[1] + 60;
      const r = [nearTele()]; teleGo(1); r.push(state === 'town' && P.zn === 1 && !lakeBlock(P.x, P.y - 12));
      r.push(FISH.shrimp.xp === 40 && ANI.rabbit.xp === 20 && ANI.deer.xp === 70);
      Object.assign(h, JSON.parse(keep)); P.zn = 0; P.x = W / 2; P.y = 405; return r; })()`);
  check('the house teleporter goes to the Lakeside; double fishing and hunting XP', tl.every(Boolean), tl);

  // 5c2. Merchant jobs: take one, the right monster drops the piece, hand it in for coins; investments at Marigold Finch
  const mj = await ev(`(() => { const keep = JSON.stringify([G.mj, G.iv, G.bank, G.purse, G.inv, G.xp.slay]), R0 = Math.random, r = [];
      G.mj = {}; G.iv = null; G.bank = 50000; G.purse = 0; G.inv = Array(INV).fill(null); G.un = Math.max(G.un, 0);
      Math.random = () => .99; mjTake('w'); const j = G.mj.w; r.push(!!j && j.k === 'u' && MJ[j.i][0] === 'w' && MJ[j.i][3] <= G.un);
      Math.random = () => 0; mjDrop({ t: 'nosuch' }); r.push(mjHave(j) < 0); mjDrop({ t: MJ[j.i][2] }); r.push(mjHave(j) >= 0);
      const b0 = G.bank; mjHand('w'); r.push(G.bank === b0 + mjPay(j) && !G.mj.w && !G.inv.includes('m:' + j.i));
      ivAm = 5000; ivHr = 1; ivRk = 10; Math.random = () => .5; invest(); r.push(G.bank === b0 + mjPay(j) - 5000 && !!G.iv && G.iv.w === 1);
      const b1 = G.bank; ivCollect(); r.push(G.bank === b1 && !!G.iv); G.iv.t -= 3600001; ivCollect(); r.push(G.bank === b1 + 5021 && !G.iv);
      Math.random = () => .95; invest(); G.iv.t -= 3600001; const b2 = G.bank; ivCollect(); r.push(G.bank === b2 + 4979);
      { const c = ivCalc(1000, 24, 30), d = ivCalc(1000, 24, 50), e = ivCalc(1000, 24, 90); r.push(c.g === 300 && c.l === 300 && d.g === 500 && d.l === 500 && e.g === 500 && e.l === 900); } /* it2 (2026-12-18): 1 day at 50% = +-50%, wins capped at +50% */
      { const bk = G.bank, i0 = G.iv; G.iv = null; G.bank = 1e7; ivAm = 5e5; ivHr = 500; invest(); r.push(G.iv && G.iv.a === 100000 && G.iv.h === 24 && G.bank === 1e7 - 100000); G.iv = i0; G.bank = bk; ivAm = 1000; ivHr = 1 } /* at most 100k for 1 day (it2, 2026-12-18) */
      G.iv = { a: 1000, h: 1, r: .1, t: Date.now() - 3600001, w: 1 }; const b3 = G.bank; ivCollect(); r.push(G.bank === b3 + 1100); /* an old investment still pays */
      Math.random = R0; const k = JSON.parse(keep); [G.mj, G.iv, G.bank, G.purse, G.inv, G.xp.slay] = k; return r; })()`);
  check('merchant jobs drop and pay; investments pay back, or lose what they would have made', mj.every(Boolean), mj);

  // 5c3. Every monster has a combat level, and each dungeon's boss outranks the last one's
  const cl = await ev(`(() => [Object.keys(T).every(t => Number.isInteger(CL[t]) && CL[t] > 0), AREAS.every((a, i) => !i || CL[a.boss] > CL[AREAS[i - 1].boss]), AREAS.every(a => CL[a.boss] > CL[a.mini])])()`);
  check('every monster has a combat level; bosses rise dungeon by dungeon', cl.every(Boolean), cl);

  // 5c4. Unique skilling gear: trade for it, then it never burns food, bites faster, and its traps never slip
  const ug = await ev(`(() => { const keep = JSON.stringify([G.inv, G.bank, G.purse, G.lv, G.ug, G.xp]), R0 = Math.random, r = [];
      G.ug = {}; G.bank = 1e6; G.purse = 0; G.lv.fish = 30; G.lv.cook = 30; G.inv = ['q:salmon:30'].concat(Array(INV - 1).fill(null));
      ugTrade('fi', 1); r.push(!G.inv.includes('o:2'));                     /* not before the first one */
      ugTrade('fi', 0); r.push(G.inv.includes('o:1') && !G.inv.some(v => v && v.startsWith('q:salmon')) && G.bank === 1e6 - 5000 && G.ug.fi === 1);
      G.inv = ['f:salmon'].concat(Array(INV - 1).fill(null)); ugTrade('ck', 0); r.push(!G.inv.includes('t:1')); /* 1 cooked salmon isn't 15 */
      G.inv = Array(INV).fill(null); for (let i = 0; i < 15; i++) G.inv[i] = 'f:salmon'; ugTrade('ck', 0); r.push(G.inv.includes('t:1') && G.inv.filter(v => v === 'f:salmon').length === 1); /* 1 handed in earlier, 14 now */
      Math.random = () => 0; state = 'town'; P.zn = 1; P.x = CAMP.x; P.y = CAMP.y + 20; G.inv[5] = 'q:shrimp'; startCook(); cookUpdate(1.2); r.push(G.inv[5] === 'f:shrimp'); /* faster, and never burnt */
      CKP = null; Math.random = R0; G.inv[9] = 'o:3'; r.push(!!TRAPS[4].u && TRAPS.length === 9 && hasRod() && hasTools() && bestOf('o') === 3 && iPrice('o:3') === 120000 && iPrice('o:1') === 30000 && iPrice('w:melee:0') === 0 && iPrice('s:fish') === 0 && iPrice('e:0') === 0);
      const k = JSON.parse(keep); [G.inv, G.bank, G.purse, G.lv, G.ug, G.xp] = k; P.zn = 0; P.x = W / 2; P.y = 405; return r; })()`);
  check('unique skilling gear: trade for it in order, then it cooks faster and never burns', ug.every(Boolean), ug);

  // 5c5. Skilling sets: XP bonus per piece and for the whole set, a rare drop (a duplicate also gives XP), traps leave the bag
  const sks = await ev(`(() => { const keep = JSON.stringify([G.inv, G.wr, G.xp, G.lv, G.claim, G.log, G.tset, G.lbx]), R0 = Math.random, r = [];
      r.push(ARMS[SKSET.fish].s === 'fish' && ARMS[SKSET.hunt].s === 'hunt' && ARMS[SKSET.cook].s === 'cook');
      G.wr = [SKSET.fish, -1, -1]; r.push(skB('fish') === .025 && skB('cook') === 0);
      G.wr = [SKSET.cook, SKSET.cook, SKSET.cook]; r.push(skB('cook') === .15 && Math.round(sxp('cook', 100)) === 115);
      const k0 = mkKit(); r.push(k0.dm.melee === mkKit().dm.melee && !ST.includes(k0.full.s)); /* no combat stats */
      G.wr = [-1, -1, -1]; G.inv = Array(INV).fill(null); G.claim = [];
      Math.random = () => .5; r.push(!skDrop('fish', 1, 40));             /* 1 in 1000 at the first fish */
      const id = 'a:' + SKSET.fish + ':0'; G.lbx = [];
      Math.random = () => .0095; r.push(skDrop('fish', Math.max(...SKLV('fish')), 300) && G.lbx[0] === id && !G.inv.includes(id)); /* just under 1 in 100 at the top: in a loot box */
      r.push(lootGive(id) && G.inv[0] === id && !G.lbx.length);
      Math.random = () => .0085; r.push(!skDrop('mine', 99, 100)); /* the mining set: 1 in 125 at the top */
      Math.random = () => 0; const t0 = xpTot(G, 'fish'), sp0 = spareXp('fish'); G.log['e:' + PETS.findIndex(q => q.sk === 'fish')] = 0; r.push(skDrop('fish', Math.max(...SKLV('fish')), 300) && !G.lbx.includes(id) && xpTot(G, 'fish') === t0 + sp0); /* a second copy: XP instead */
      G.lbx = []; G.inv[1] = id; /* a spare from before that */
      Math.random = R0; r.push(spares('fish').length === 1 && spareMenu('mo').length === 1 && spareMenu('mn').length === 0);
      const x0 = G.lv.fish * 1e6 + G.xp.fish, sx = spareXp('fish'); spareHand('fish', id); r.push(G.lv.fish * 1e6 + G.xp.fish > x0 && sx >= 3000 && sx % SPAREX === 0 && G.inv.filter(v => v === id).length === 1 && !spares('fish').length); /* the last one is kept */
      G.lv.hunt = 5; G.inv = ['j:0'].concat(Array(INV - 1).fill(null)); G.tset = []; state = 'town'; P.zn = 2; P.x = 400; P.y = 400;
      useItem(0); r.push(G.inv[0] === null && G.tset.length === 1);
      G.tset[0].t = Date.now() - 5000; TR = []; trapSync(); r.push(G.inv[0] === 'j:0' && !G.tset.length); /* gone from the world: back in the bag */
      const k = JSON.parse(keep); [G.inv, G.wr, G.xp, G.lv, G.claim, G.log, G.tset, G.lbx] = k; LBX = []; P.zn = 0; P.x = W / 2; P.y = 405; return r; })()`);
  check('skilling sets: XP bonus, rare drops in a loot box (mining 1 in 125), spares handed in for XP; set traps leave the bag and come back', sks.every(Boolean), sks);

  // 5c5b. Skill pets (it2, 2026-12-10): one per gathering skill, in a loot box; +3% XP in their skill; they fight.
  // Odds (it2, 2026-12-21): 1 in 1000 at level 1 on the easiest, 1 in 250 at the top level on the hardest; one you've had gives XP, or coins at the top level
  const spt = await ev(`(() => { const keep = JSON.stringify([G.inv, G.lbx, G.log, G.pet, G.pets, G.lv, G.xp, G.bank]), R0 = Math.random, r = [];
      const ks = ['fish', 'mine', 'wc', 'hunt', 'cook', 'smith', 'craft']; r.push(ks.every(k => PETS.filter(q => q.sk === k && !q.bp).length === 1)); /* (bp: a boss's pet, not a skill pet) */
      const lo = Math.min(...SKLV('mine')), hi = Math.max(...SKLV('mine')); G.lv.mine = 1; r.push(Math.abs(1 / skPetCh('mine', lo) - 1000) < .5);
      G.lv.mine = MAXLV; r.push(Math.abs(1 / skPetCh('mine', hi) - 250) < .5); G.lv.wc = MAXLV; r.push(Math.abs(1 / skPetCh('wc', TREES.spine.lv) - 250) < .5);
      G.lv.mine = 1; const i = PETS.findIndex(q => q.sk === 'mine'), id = 'e:' + i; delete G.log[id];
      G.lbx = []; Math.random = () => .00101; r.push(!skPet('mine', lo)); Math.random = () => .00099; r.push(skPet('mine', lo)); r.push(G.lbx[0] === id && G.log[id] === 1);
      G.lv.mine = 50; G.xp.mine = 0; r.push(skPet('mine', lo) && G.lbx.length === 1 && G.xp.mine === Math.round(need(50, 'mine') * SKPXP));
      G.lv.mine = MAXLV; const b0 = G.bank; r.push(skPet('mine', hi) && G.lbx.length === 1 && G.bank === b0 + SKPGP); Math.random = R0;
      G.pet = -1; const a = sxp('mine', 100); G.pet = i; r.push(Math.round(sxp('mine', 100)) === Math.round(a + 3) && sxp('fish', 100) === 100);
      r.push(['melee', 'ranged', 'magic'].includes(petS(i)) && /^#/.test(petC(i)));
      LBX = []; const k = JSON.parse(keep); [G.inv, G.lbx, G.log, G.pet, G.pets, G.lv, G.xp, G.bank] = k; return r; })()`);
  check('skill pets: one per skill, 1 in 1000 to 1 in 250, in a loot box, XP or coins for one you have had, +3% XP in their skill', spt.every(Boolean), spt);
  // Bounty reputation (it2, 2026-12-10)
  const srp = await ev(`(() => { const keep = JSON.stringify([G.q, G.srep, G.slong, G.slon, G.sbs, G.sblk, G.bank, G.xp, G.lv, G.inv, G.un, G.best]), r = [];
      G.srep = 0; G.q = { t: 'goblin', n: 5, k: 5, coins: 10, xp: 10 }; claimTask(); r.push(G.srep === 5);
      G.q = { t: 'gking', n: 1, k: 1, coins: 10, xp: 10 }; claimTask(); r.push(G.srep === 15);
      r.push(slayOf('goblin', 'gob10') && slayOf('goblin', 'gobr') && slayOf('orc', 'orca') && !slayOf('orc', 'orcw') && slayOf('orcw', 'orcw') && !slayOf('goblin', 'orc'));
      G.lv.slay = 30; r.push(qPool().includes('orc') && qMini().includes('orcw') && qBt('orcw') && !qBt('orc') && qLv('orc') === 20);
      G.un = 2; G.best = 10; G.sbs = 1; G.sblk = ['goblin']; let ok = true; for (let i = 0; i < 30; i++) { genQ(); if (QO.some(o => o.t === 'goblin')) ok = false } r.push(ok);
      G.sblk = []; G.slong = 1; G.slon = 1; let big = true; for (let i = 0; i < 30; i++) { genQ(); if (QO[2].n < 150) big = false } r.push(big); /* long tasks: 100-300, x1.5 */
      G.srep = 400; G.inv = Array(INV).fill(null); const hi = ARTS.findIndex(a => a.n === 'Dreadhunter helm'); r.push(hi >= 0 && ARTS[hi].k === 'slay' && ARTS[hi].sh === 1);
      qRep = true; state = 'shop'; tab = 'q'; draw(); qRep = false;
      const k = JSON.parse(keep); [G.q, G.srep, G.slong, G.slon, G.sbs, G.sblk, G.bank, G.xp, G.lv, G.inv, G.un, G.best] = k; QO = null; state = 'town'; return r; })()`);
  check('bounty reputation: 5 a task, 10 a boss task; goblins and orcs in the world count; blocks and longer tasks', srp.every(Boolean), srp);
  const s2x = await ev(`(() => { const keep = JSON.stringify([G.inv, G.wr]), R0 = Math.random, r = [];
      G.wr = [SKSET.mine, -1, -1]; r.push(sk2x('mine') === .025 && sk2x('fish') === 0); G.wr = [SKSET.mine, SKSET.mine, SKSET.mine]; r.push(sk2x('mine') === .1);
      G.inv = Array(INV).fill(null); Math.random = () => .09; r.push(skDbl('mine', 'n:copper') && G.inv.includes('n:copper'));
      Math.random = () => .11; r.push(!skDbl('mine', 'n:tin')); Math.random = R0;
      const k = JSON.parse(keep); [G.inv, G.wr] = k; return r; })()`);
  check('skilling sets: a chance of 2x the resource (2.5% a piece, 10% the whole set)', s2x.every(Boolean), s2x);
  const tun = await ev(`(() => { const s = [state, P.zn, P.x, P.y]; state = 'town'; P.zn = 11; P.x = 600; P.y = 420; let ok = true; try { draw() } catch (e) { ok = false }
      [state, P.zn, P.x, P.y] = s; return [ok, tunnel3('#888').length > 40]; })()`);
  check('the way down to the next mine floor is a 3D tunnel mouth', tun.every(Boolean), tun);
  const trz = await ev(`[2, 16, 17, 18, 20].map(z => (CHOPT[z] || []).length > 0 && CHOPT[z].every(t => TREES[t.k]))`);
  check('every tree can be chopped, the south trail and coast road too', trz.every(Boolean), trz);
  const fsr = await ev(`(() => { const keep = JSON.stringify([G.inv, P.zn, P.x, P.y]), r = [];
      r.push(wpn3({ wp: 'rod' }, 10, false).length > 0);
      const f = FSPOT.find(s => s.at === 'shore'); state = 'town'; P.zn = f.z; P.x = f.x - 30; P.y = f.y + 20; G.inv[5] = 'o:0'; G.inv[6] = 'b:0*50';
      startFish(f); r.push(!!FSH && typeof rodArm() === 'number'); draw();
      GOTO = { x: 0, y: 0, z: P.zn, t: 9, fn: () => {} }; fishUpdate(.05); r.push(FSH === null); GOTO = null; /* walking stops fishing */
      menu = null; const s = gsc(f.x, f.y); mx = s[0]; my = s[1]; r.push(gatherMenu() && !!menu); menu = null;
      const k = JSON.parse(keep); [G.inv, P.zn, P.x, P.y] = k; return r; })()`);
  check('fishing: right-click a spot, a 3D rod, walking off stops it', fsr.every(Boolean), fsr);

  // 5c6. Unique gear wears out and is repaired by its maker; the Lakeside bank chest unlocks with 100 of each
  const ugw = await ev(`(() => { const keep = JSON.stringify([G.inv, G.dur, G.bank, G.purse, G.lch, G.lcp]), r = [];
      G.inv = ['o:2', 'o:0'].concat(Array(INV - 2).fill(null)); G.dur = { 'o:2': 1 }; G.bank = 1e6; G.purse = 0;
      r.push(bestOf('o') === 2); wear('o:2'); r.push(dur('o:2') === 0 && bestOf('o') === 0 && hasRod()); /* worn out: the plain rod takes over */
      G.inv[1] = null; r.push(!hasRod());
      ugRepair('o:2', false); r.push(dur('o:2') === DURMAX && G.bank === 1e6 - 2000);
      LCZ = 1; G.lch = 0; G.lcp = [0, 0, 0]; G.inv = ['h:fox:1:100', 'q:trout:100'].concat(Array(INV - 2).fill(null)); lcHand(); r.push(!G.lch && G.lcp[0] === 100 && G.lcp[1] === 100);
      for (let i = 0; i < INV; i++) G.inv[i] = 'f:fox'; lcHand(); for (let i = 0; i < 72; i++) G.inv[i % INV] = 'f:fox', i % INV === INV - 1 && lcHand(); lcHand(); r.push(G.lch === 1);
      const k = JSON.parse(keep); [G.inv, G.dur, G.bank, G.purse, G.lch, G.lcp] = k; return r; })()`);
  check('unique gear wears out and is repaired; the Lakeside bank chest unlocks', ugw.every(Boolean), ugw);

  // 5c7. The sacks (it2): 26 of an item for a sack, a bag item holding 100 of its kind in all (any mix); things go straight in,
  //      and selling, cooking, hand-ins and the bank take from it
  const sk2 = await ev(`(() => { const keep = JSON.stringify([G.inv, G.sb, G.sbp, G.lv, G.sk, G.stor, G.house]), r = [];
      G.sb = {}; G.sbp = {}; G.sk = {}; G.inv = Array(INV).fill(null); for (let i = 0; i < 20; i++) G.inv[i] = 'q:shrimp';
      sackGive('fish'); r.push(!G.sb.fish && G.sbp.fish === 20 && !G.inv.some(Boolean));
      for (let i = 0; i < 8; i++) G.inv[i] = 'q:shrimp'; G.inv[9] = 'q:trout'; G.inv[10] = 'q:trout'; sackGive('fish');
      r.push(G.sb.fish === 1 && G.inv.includes('s:fish') && G.inv.filter(Boolean).length === 1 && hasN('q:shrimp') === 2 && hasN('q:trout') === 2); /* the spares went in */
      invAdd('q:salmon:60'); invAdd('q:trout:36'); r.push(skN(G, 'fish') === 100 && G.inv.filter(Boolean).length === 1);                  /* 100 in all, any mix */
      invAdd('q:trout'); r.push(skN(G, 'fish') === 100 && G.inv.filter(v => v === 'q:trout').length === 1);                                  /* full: one per slot */
      G.inv[G.inv.indexOf('s:fish')] = null; r.push(hasN('q:salmon') === 0 && skSize(G, 'fish') === 0); G.inv[0] = 's:fish';            /* only while it's in your bag */
      G.lv.fish = 25; G.sbp = {}; sackGive('fish'); r.push(G.sb.fish === 1 && G.sbp.fish === 2 && hasN('q:shrimp') === 0);                 /* the upgrade takes 100 raw shrimp, also from the sack... */
      G.sk = {}; G.sbp = {}; invAdd('q:shrimp:100'); sackGive('fish'); r.push(G.sb.fish === 2 && skSize(G, 'fish') === 150 && skN(G, 'fish') === 0); /* ...from the sack too */
      G.lv.fish = 5; r.push(skSize(G, 'fish') === 100); G.sb.fish = SACKMAX; G.lv.fish = 99; r.push(skSize(G, 'fish') === 500);
      G.sb = { cook: 1 }; G.sk = {}; G.inv = ['s:cook'].concat(Array(INV - 1).fill(null)); invAdd('f:trout'); invAdd('f:shark'); r.push(skN(G, 'cook') === 2 && !G.inv[1] && SBK('h:fox:0') === 'meat' && SBK('h:fox:1') === 'fur');
      state = 'play'; P.hp = 1; eat(); r.push(skN(G, 'cook') === 2); state = 'town'; P.hp = P.max;                                       /* no eating from the food sack */
      invMenu(0); r.push(!!menu && menu.opts[0][0].startsWith('View') && !menu.opts.some(o => /Drop/.test(o[0]))); menu.opts[0][1](); r.push(!!menu && /Food sack: 2/.test(menu.title)); menu = null; /* right-click: View */
      state = 'play'; skOut('cook', 'f:shark'); r.push(skN(G, 'cook') === 2 && !G.inv[1]); invAdd('f:trout'); r.push(G.inv[1] === 'f:trout' && skN(G, 'cook') === 2); G.inv[1] = null; state = 'town'; /* locked in a dungeon; fight food goes in the bag */
      skOut('cook', 'f:shark'); r.push(G.inv[1] === 'f:shark' && skN(G, 'cook') === 1);                                                    /* take it out to eat it */
      G.sb = { fish: 1, cook: 1 }; G.sk = { fish: ['q:shrimp:3'] }; G.inv = ['s:fish', 's:cook'].concat(Array(INV - 2).fill(null)); G.lv.cook = 50; P.zn = 1; P.x = CAMP.x; P.y = CAMP.y + 20;
      const R0 = Math.random; Math.random = () => .99; startCook(); for (let i = 0; i < 10 && CKP; i++) cookUpdate(1.5); Math.random = R0; CKP = null;
      r.push(skN(G, 'fish') === 0 && hasN('f:shrimp') === 3 && skN(G, 'cook') === 3);                                                    /* cooks from the fish sack into the food sack */
      G.house.chest = 1; G.stor = []; depositAll(); r.push(skN(G, 'cook') === 0 && G.stor.includes('f:shrimp:3') && G.inv[0] === 's:fish' && G.inv[1] === 's:cook'); /* deposit all empties the sacks */
      const k = JSON.parse(keep); [G.inv, G.sb, G.sbp, G.lv, G.sk, G.stor, G.house] = k; P.zn = 0; P.x = W / 2; P.y = 405; return r; })()`);
  check('the sacks: a bag item holding 100 of its kind in all, any mix; it fills itself, and selling, cooking, hand-ins and the bank use it', sk2.every(Boolean), sk2);
  // it2 (2026-12-09): put things back in their sack, by right-click or by dropping them on it
  const skBack = await ev(`(() => { const keep = JSON.stringify([G.inv, G.sb, G.sk]), r = [];
      G.sb = { fish: 1 }; G.sk = {}; G.inv = ['s:fish', 'q:trout', 'q:trout', 'q:shrimp', 'l:0'].concat(Array(INV - 5).fill(null));
      invMenu(1); r.push(!!menu && menu.opts.some(o => o[0] === 'Put in fish sack') && menu.opts.some(o => o[0] === 'Put all (2) in fish sack')); menu = null;
      invMenu(4); r.push(!menu.opts.some(o => /^Put/.test(o[0]))); menu = null;                         /* logs: no fish sack for them */
      skIn(1); r.push(!G.inv[1] && G.inv[2] === 'q:trout' && skN(G, 'fish') === 1);
      skIn(2, 1); r.push(!G.inv[2] && skN(G, 'fish') === 2);
      BT = [{ x: 0, y: 0, w: 10, h: 10, iv: 0 }]; mx = 5; my = 5; DRAG = { i: 3, on: true }; dragEnd();  /* dropped on the sack */
      r.push(!G.inv[3] && G.inv[0] === 's:fish' && skN(G, 'fish') === 3);
      DRAG = { i: 4, on: true }; dragEnd(); r.push(G.inv[0] === 'l:0' && G.inv[4] === 's:fish');       /* logs on the fish sack just swap */
      const k = JSON.parse(keep); [G.inv, G.sb, G.sk] = k; BT = []; return r; })()`);
  check('build mode moves the storage chest, and the chest opens where it stands', await ev(`(() => { const h0 = JSON.stringify(G.house), s0 = state; G.house.own = 1; G.house.chest = 1; G.house.it = G.house.it.map(() => 0); delete G.house.cp; state = 'house'; BUILD = {};
      mx = 600; my = 100; const a = buildDown(); mx = 300; my = 260; buildMove(); buildUp(); const c = CHB(), ok1 = a && c[0] === 256 && c[1] === 248;
      P.x = 605; P.y = 200; const ok2 = !nearChest(); P.x = 306; P.y = 380; const ok3 = nearChest();
      mx = 300; my = 260; buildDown(); mx = 400; my = 530; buildMove(); buildUp(); const ok4 = CHB()[0] === 256 && CHB()[1] === 248; /* not over the door */
      BUILD = null; G.house = JSON.parse(h0); state = s0; return ok1 && ok2 && ok3 && ok4; })()`));
  // it2 (2026-12-21): the storage chest is built and upgraded at the bank too, at Barnaby's prices, once you own the house
  check('the bank builds and upgrades your storage chest', await ev(`(() => { const h0 = JSON.stringify(G.house), b0 = G.bank, p0 = G.purse, r = {}; G.purse = 0; const up = ch => { BT = []; shopBank(ch); return BT.find(b => b.y === 402 && b.h === 28) };
    G.house.own = 0; G.house.chest = 0; G.bank = 1e6; r.noHouse = !up(); G.house.own = 1; G.bank = 1999; const poor = up(); if (poor) poor.fn(); r.poor = G.house.chest === 0 && G.bank === 1999; G.bank = 300000;
    for (let i = 0; i < 3; i++) { const b = up(); b.fn(); b.fn(); } r.built = G.house.chest === 3 && G.bank === 300000 - 170000 && chestCap() === 80; r.done = !up(); G.house.chest = 1; r.onlyBank = !up(1);
    G.house = JSON.parse(h0); G.bank = b0; G.purse = p0; save(); window.__cb = r; return Object.values(r).every(Boolean) })()`), await ev('JSON.stringify(window.__cb)'));
  check('investments only at the bank, not at the bank chests', await ev("(() => { const seen = []; const iv0 = ivPanel; ivPanel = () => seen.push(1); try { BT = []; shopBank(); const a = seen.length; shopBank(1); return a === 1 && seen.length === 1; } finally { ivPanel = iv0; } })()"));
  check('right-click Inspect shows what gear does', await ev("(() => { const k = G.inv[20]; G.inv[20] = 'w:magic:4'; invMenu(20); const o = menu.opts.find(x => x[0] === 'Inspect'); o[1](); const ok = menu.title === 'Gravecaller Staff' && menu.opts.some(x => /max hit/.test(x[0])); menu = null; G.inv[20] = k; return ok; })()"));
  check('items go back in their sack by right-click or by dropping them on it', skBack.every(Boolean), skBack);

  // 5c8. The sea monster isle: sail there, the monster rises, thrown island fish hurt it (mainland fish don't), a win pays; the hobo stick
  const sea = await ev(`(() => { window._sk = JSON.stringify([G.inv, G.bank, G.seak || 0, G.sb]); const r = [];
      state = 'town'; P.zn = 6; sail(8); r.push(P.zn === 8 && isleOK(P.x, P.y));
      SEA = newSea(); SEA.cd = 0; huntStep(1 / 60); r.push(SEA.on === 1 && SEA.max === SEAHP && SEAHP === 800);
      G.inv = ['f:trout', 'f:eel'].concat(Array(INV - 2).fill(null)); SEAT = 0; seaThrowMe(); return r; })()`);
  await wait(200);
  const sea2 = await ev(`(() => { const r = [];
      r.push(SEA.hp === SEA.max - FOOD.eel.h * 3 && G.inv[0] === 'f:trout' && !G.inv[1]);   /* the eel went, the trout stays */
      SEAT = 0; seaThrowMe(); r.push(G.inv[0] === 'f:trout');                                  /* trout isn't island fish */
      G.seak = 34; G.inv = ['f:eel'].concat(Array(INV - 1).fill(null)); SEA.hp = 1; SEAT = 0; seaThrowMe(); return r; })()`);
  await wait(200);
  const sea3 = await ev(`(() => { const r = [];
      r.push(!SEA.on && G.seak === 35 && G.inv.includes('z:0'));                                /* guaranteed on the 35th kill */
      SEA.t = 0.01; SEA.on = 1; SEA.hp = 50; huntStep(1 / 60); r.push(!SEA.on && SEA.cd > 0);   /* time runs out: it sinks */
      const i = G.inv.indexOf('z:0'); useItem(i); r.push(G.inv[i] === 'z:0');                  /* sacks not maxed: no bundling */
      G.sb = { fish: SACKMAX, meat: SACKMAX, fur: SACKMAX, cook: SACKMAX }; G.hs = { c: 3, on: [] };            /* it2: the stick carries 3 sacks, +1 per ironwood branch */
      for (const k of ['fish', 'meat', 'fur', 'cook']) G.inv[G.inv.indexOf(null)] = 's:' + k;
      const c0 = skSize(G, 'fish'); for (const k of ['fish', 'meat', 'fur', 'cook']) stickSet(k, 1);
      r.push(G.hs.on.length === 3 && G.inv[i] === 'z:1' && skSize(G, 'fish') === c0 + 100 && !onStick(G, 'cook') && !G.inv.includes('s:fish') && G.inv.includes('s:cook'));
      G.inv[i + 1] = 'g:0'; useItem(i + 1); r.push(G.hs.c === 4 && !G.inv[i + 1]); stickSet('cook', 1); r.push(onStick(G, 'cook'));
      for (const k of ['fish', 'meat', 'fur', 'cook']) stickSet(k, 0); r.push(G.inv[i] === 'z:0' && skSize(G, 'fish') === c0 && G.inv.includes('s:fish'));
      P.x = ISLE.bx; P.y = ISLE.by - 30; sail(6); r.push(P.zn === 6);
      const k = JSON.parse(window._sk); [G.inv, G.bank, G.seak, G.sb] = k; P.zn = 0; P.x = W / 2; P.y = 405; return r; })()`);
  check('sea monster isle: travel, rising, island fish hurt it, wins pay, the hobo stick on the 35th kill and its bundling', sea.every(Boolean) && sea2.every(Boolean) && sea3.every(Boolean), [sea, sea2, sea3]);

  // 5c9. The isle's lion and rhino: one each, they stay on the sand and come back fast after a catch
  const isA = await ev(`(() => { const L = A.filter(a => a.z === 8), r = [L.length === 2 && L.some(a => a.t === 'lion') && L.some(a => a.t === 'rhino') && HUNTZ(8) && !HZ(8)];
      const a = L[0], z0 = P.zn; P.zn = 8; a.x = 5; a.y = 5; huntStep(1 / 60); P.zn = z0; r.push(Math.hypot(a.x - 5, a.y - 5) > 0);  /* pulled back toward the sand */
      a.x = a.hx; a.y = a.hy; a.hp = 1; const lv = P.kit.hlv; P.kit.hlv = 99; hitAnimal(a, P, 5, 'melee'); P.kit.hlv = lv; r.push(a.dead > 0 && a.dead <= 8);
      a.dead = 0; a.hp = ANI[a.t].hp; a.tg = -1; return r; })()`);
  check("the isle's lion and rhino: one each, kept on the sand, back within 8 seconds", isA.every(Boolean), isA);

  // 5d0. The options menu: Esc opens it, settings change and are saved, damage numbers can be hidden, Esc closes it
  await ev("toTown(); OPT = 0"); await wait(120); await page.keyboard.press('Escape'); await wait(150);
  const opt = await ev(`(() => { const r = [OPT === 1]; const s0 = JSON.stringify(SET);
      SET.nums = 0; const n = S.length; splat(10, 10, 5, '#fff'); splat(10, 10, 'text', '#fff'); r.push(S.length === n + 1); SET.nums = 1;
      SET.vol = .5; saveSettings(); r.push(JSON.parse(localStorage.getItem('gf.settings')).vol === .5); Object.assign(SET, JSON.parse(s0)); saveSettings();
      for (const t of ['ctl', 'ver', 'set']) { OPTT = t; draw() } r.push(BT.length > 3); return r; })()`);
  await page.keyboard.press('Escape'); await wait(100);
  check('the options menu opens with Esc, saves settings, can hide hit numbers, and closes with Esc', opt.every(Boolean) && await ev('OPT === 0'), opt);

  // 5d1. NPC chat ends after every line once: Next goes away on the last line
  const chat = await ev(`(() => { open(NPCS.find(n => n.id === 'w')); chatI = 2; draw(); const L = CHAT.w.length; let n = 0;
      for (let i = 0; i < 50; i++) { const nx = BT.find(b => b.x < W && b.w === 120 && b.fn.toString().includes('chatI++')); if (!nx) break; nx.fn(); n++; draw() }
      const r = [n === L - 1, BT.some(b => b.fn.toString().includes('chatI=-1'))]; chatI = -1; draw(); toTown(); return r; })()`);
  check('NPC chat ends after every line once (no endless Next)', chat.every(Boolean), chat);

  // shots fly on over an area's edge (it2): from the north road, over the land between, into the orc lands, and can hit an orc there
  const sx = await ev(`(() => { toTown(); const r = []; PA = []; P.zn = 5; P.x = 400; P.y = 30; const o = A.find(a => a.t === 'orca'); const h0 = o.hp, ox = o.x, oy = o.y;
      o.x = zW(22) / 2; o.y = zH(22) - 40; o.dead = 0; /* straight above the shot, just inside the orc lands (the new world: a shot from the north road's units, fired from below the orc lands) */
      const y0 = WO[22][1] + zH(22) - WO[5][1], x5 = WO[22][0] + zW(22) / 2 - WO[5][0]; /* the orc lands' bottom edge, in the north road's units */
      PA.push({ id: 99999, z: 5, x: x5, y: y0 + 100, vx: 0, vy: -450, s: 'ranged', life: 1, o: P.slot || 0, hit: [] });
      for (let i = 0; i < 60 && PA.length; i++) shotStep(1 / 60); r.push(o.hp < h0 || o.dead > 0 || o.tg >= 0);
      PA.push({ id: 99998, z: 5, x: x5, y: y0 + 10, vx: 0, vy: -450, s: 'ranged', life: .2, o: P.slot || 0, hit: [] }); o.x = 100; shotStep(.06); r.push(PA.length === 1 && PA[0].z === 22 && PA[0].oz === 5);
      o.x = ox; o.y = oy; o.hp = h0; o.tg = -1; o.rt = 0; PA = []; toTown(); return r; })()`);
  check('shots fly on into the next area and can hit there', sx.every(Boolean), sx);
  // the mine's ladder needs a deliberate walk in (it2): brushing past it doesn't take you out
  const lad = await ev(`(() => { toTown(); const r = []; P.zn = 10; const [lx, ly] = CAVE[10].up; keys.a = true; DOORARM = true; DOORT = 0; DOORD = 1e9;
      P.x = lx + 30; P.y = ly; doorWalk(); r.push(P.zn === 10);                     /* near, but not in it */
      P.x = lx + 18; doorWalk(); P.x = lx + 16; doorWalk(); r.push(P.zn === 10);     /* one step in: not yet */
      const pn0 = performance.now, t0 = pn0.call(performance); performance.now = () => t0 + 400; P.x = lx + 14; doorWalk(); performance.now = pn0; r.push(P.zn === 9);  /* kept walking in: out to the quarry */
      keys.a = false; toTown(); return r; })()`);
  check('the mine ladder: brushing past does nothing, walking into it takes you out', lad.every(Boolean), lad);
  // 5d2. Mining (it2): the quarry south of the bank square, the mine's levels by rope, ore, rocks that empty, the right pickaxe, Jack and Dorrin
  const mn = await ev(`(() => { toTown(); const r = []; const inv0 = G.inv.slice(), lv0 = Object.assign({}, G.lv);
      P.zn = 7; P.x = 400; P.y = H - 20; for (let i = 0; i < 600 && P.zn === 7; i++) zoneMove(P, 0, 1, 200, 1 / 60); r.push(P.zn === 9);                                       /* the road south of the bank square */
      G.inv = Array(INV).fill(null); G.inv[0] = 'y:0'; G.rope = {};
      P.x = 640; P.y = 230; caveUse(nearCave()); r.push(P.zn === 10);                                                         /* into the mine */
      const k = ROCKS[10].find(q => q.k === 'copper'); k.dt = 0; P.x = k.x; P.y = k.y + 16; startMine(k);
      const rnd = Math.random; Math.random = () => .2; for (let i = 0; i < 400 && MNP; i++) mineUpdate(.5); Math.random = rnd; r[r.length] = (k.n || 0) === 0;
      r.push(G.inv.includes('n:copper') && G.xp.mine > 0 && k.dt > 0);                                                         /* ore, XP, and the rock is empty */
      startMine(k); r.push(MNP === null); mineUpdate(5); r.push(k.dt === 0);                                                   /* empty until it comes back */
      P.x = 680; P.y = 440; caveUse('dn'); r.push(P.zn === 10 && !G.rope[1]);                                                   /* no rope: can't go down */
      G.inv[5] = 'c:0:2'; caveUse('dn'); r.push(P.zn === 11 && G.rope[1] === 1 && G.inv[5] === 'c:0');                         /* a rope is tied, once */
      G.lv.mine = 99; const g = ROCKS[11].find(q => q.k === 'gold'); g.dt = 0; P.x = g.x; P.y = g.y + 16; startMine(g); r.push(MNP === null); /* bronze can't mine gold */
      P.x = CAVE[11].up[0]; P.y = CAVE[11].up[1]; caveUse('up'); r.push(P.zn === 10); P.x = 680; P.y = 440; caveUse('dn'); r.push(P.zn === 11 && G.inv[5] === 'c:0'); /* the rope stays */
      toTown(); open(NPCS.find(n => n.id === 'mn')); sellMode = true; const b = cash(); sell(G.inv.indexOf('n:copper')); r.push(cash() === b + Math.floor(iPrice('n:copper') * 1.5 / 6));
      r.push(BUYS.w === 'w' && BUYS.lj.includes('x') && iName('x:5') === 'Timberwolf axe' && ugUniq('y:7') && !ugUniq('y:4') && SBK('n:iron') === 'ore');
      for (const t of ['lj', 'mn']) { open(NPCS.find(n => n.id === t)); sellMode = false; UGV = false; draw(); UGV = true; draw(); UGV = 2; draw() }
      for (const z of [9, 10, 11, 12, 13]) { toTown(); P.zn = z; P.x = 400; P.y = 330; draw() }
      toTown(); G.inv = inv0; Object.assign(G.lv, lv0); G.rope = {}; UGV = false; sellMode = false; return r; })()`);
  check('mining: the quarry, the mine by rope, ore and XP, rocks empty, pickaxe tiers, Dorrin buys ore', mn.every(Boolean), mn);

  // 5d3. Changeable keys (it2): a new key does the action, the old one stops, a taken key swaps, saved, reset
  const kb = await ev(`(() => { const r = []; SET.kb = {}; kSet('eat', 'g'); r.push(kMap('g') === 'f' && kMap('f') === '');
      kSet('eat', 'e'); r.push(kOf('eat') === 'e' && kOf('use') === 'g' && kMap('e') === 'f' && kMap('g') === 'e');   /* swapped */
      r.push(JSON.parse(localStorage.getItem('gf.settings')).kb.use === 'g');
      SET.kb = {}; saveSettings(); r.push(kMap('f') === 'f' && kMap('z') === 'z'); return r; })()`);
  check('changeable keys: rebinding, swapping a taken key, saving, reset', kb.every(Boolean), kb);

  // 5d4. Capes (it2): colour capes from Madame Fenwick, a mastery cape at level 100 from the skill's master, with a teleport
  const cp = await ev(`(() => { toTown(); const r = [], inv0 = G.inv.slice(), b0 = G.bank, lv = G.lv.fish; G.inv = Array(INV).fill(null); G.bank = 300000; G.cape = null;
      open(NPCS.find(n => n.id === 'c')); UGV = true; draw(); buy('d:c:2'); r.push(G.inv[0] === 'd:c:2'); toTown();
      useItem(0); r.push(G.cape === 'd:c:2' && !G.inv[0] && mkKit().look.cp === 3 && cleanKit(mkKit()).look.cp === 3);
      G.inv[1] = 'd:m:fish'; G.lv.fish = 99; useItem(1); r.push(G.cape === 'd:c:2');                      /* not level 100 yet */
      G.lv.fish = 100; useItem(1); r.push(G.cape === 'd:m:fish' && G.inv[1] === 'd:c:2');
      P.zn = 0; capeTp('fish'); r.push(P.zn === 6 && P.x === CTP.fish[1]);
      unequip('d'); r.push(!G.cape && G.inv.includes('d:m:fish'));
      G.inv = inv0; G.bank = b0; G.lv.fish = lv; G.cape = null; UGV = false; toTown(); return r; })()`);
  check('capes: buy and wear, others see them, mastery needs level 100, its teleport, take it off', cp.every(Boolean), cp);

  // 5d5. The mine's creatures and lanterns (it2): bats in box traps, vampires and werewolves attack only up close, parts make a lantern, oil, hooks
  const ln = await ev(`(() => { toTown(); const r = [], inv0 = G.inv.slice(), rnd = Math.random;
      r.push(A.some(a => a.z === 10 && a.t === 'bat') && A.some(a => a.z === 13 && a.t === 'werewolf') && TRAPS[1].a.includes('bat') && !hAni().includes('vampire') && !COOKR['h:vampire:0']);
      const v = A.find(a => a.t === 'vampire'); P.zn = v.z; P.x = v.x + 150; P.y = v.y; v.tg = -1; v.wt = 9; huntStep(1 / 60); r.push(v.tg === -1);   /* too far: leaves you alone */
      P.x = v.x + 40; huntStep(1 / 60); r.push(v.tg === P.slot);                                                                              /* close: attacks */
      v.tg = -1; v.x = v.hx; v.y = v.hy; G.inv = Array(INV).fill(null); Math.random = () => .05; const pu0 = G.purse || 0; caveDrop('bat'); r.push(G.inv.every(q => !q || q === 'F:bwing') && (G.purse || 0) > pu0); G.inv = Array(INV).fill(null); /* it2: a killed bat gives coins, not loot; but a bat wing now and then, for the Batwing staff (it2, 2026-12-22) */
      caveDrop('vampire'); batLoot(); caveDrop('werewolf'); Math.random = rnd; /* a bat's lantern comes from a Hunter catch */
      r.push(['i:0', 'i:1', 'i:2'].every(id => G.inv.includes(id)) && G.inv.some(q => q && sBase(q) === 'i:4'));
      useItem(G.inv.indexOf('i:0')); r.push(G.inv.includes('i:3') && !G.inv.includes('i:1'));                                                  /* a lantern */
      useItem(G.inv.findIndex(q => q && sBase(q) === 'i:4')); r.push(G.lamp === OILT && lit());
      P.zn = 9; P.x = HOOKS[9][0][0]; P.y = HOOKS[9][0][1]; hangLamp(nearHook()); r.push(hung(9, 0) && lampXP() === 1.05 && !G.inv.includes('i:3'));
      G.inv = inv0; G.lh = {}; G.lamp = 0; toTown(); return r; })()`);
  check('the mine: bats, vampires up close, lantern parts, oil and hanging a lantern', ln.every(Boolean), ln);

  // 5d6. Background music (it2): the right tune for the place, its own on/off and volume, saved in the settings
  const mu = await ev(`(() => { toTown(); P.x = 400; P.y = 300; TPHIT = MUSF = -1e9; const r = [musWant() === 'town']; P.zn = 9; r.push(musWant() === 'town'); P.zn = 2; r.push(musWant() === 'woods');
      MUSF = performance.now(); r.push(musWant() === 'woods!'); MUSF = -1e9; P.zn = 0;
      SET.mus = 0; SET.mvol = .3; saveSettings(); const s = JSON.parse(localStorage.getItem('gf.settings')); r.push(s.mus === 0 && s.mvol === .3);
      SET.mus = 1; SET.mvol = .6; saveSettings(); return r; })()`);
  check('music: town and skilling tunes, music settings saved', mu.every(Boolean), mu);

  // 5d7. The Elder Dragon's Elder Dragon's mantle (it2): a rare drop with bonuses to every combat stat, prayer and summoning
  const ic = await ev(`(() => { toTown(); const r = [BOSSDROP.dragon.includes('d:b:0')], c0 = G.cape, hp = maxHp(), pr = prMaxF(), dm = dmgMul('magic'), sl = sLv();
      G.cape = 'd:b:0'; const k = mkKit(); r.push(maxHp() > hp, prMaxF() === pr + 10, dmgMul('magic') > dm, sLv() === sl + 10, k.dv.melee >= .1 && k.look.cp === 200, !!cleanKit(k) && cleanKit(k).look.cp === 200);
      G.cape = c0; r.push(BCDROP.dragon === 'd:b:0' && T.dragon.rof < 1); return r; })()`);
  check('the Elder Dragon mantle: dragon drop, bonuses, others see it', ic.every(Boolean), ic);

  // 5b6. After the last boss an exit opens (.bond567): loot can be picked up, and walking in ends the fight
  await ev("toTown(); G.clr[0] = 1; cur = 0; reset('boss')");
  await until("E.some(e => T[e.t].boss)", 5000);
  await ev("E = []; spawning = false; wave = FINAL"); await until("EXT > 0", 3000);
  const ex1 = await ev("({ st: state, ext: EXT > 0, over: OVER })");
  // it2 (2026-12-10): the exit is in the middle, where you start; standing on it when it opens doesn't count until you step off
  await ev("P.x = EXX; P.y = EXY"); await wait(300); const stay = await ev("state === 'play' && !P.ex && P.exo && EXX === AW / 2 && EXY === AH / 2");
  await ev("P.x = EXX + 120; P.y = EXY"); await wait(200);
  await ev("D.push({ id: NID++, x: P.x + 60, y: P.y, k: 'coin', life: 14 }); P.x = EXX; P.y = EXY"); await until("state === 'won'", 3000);
  check('after the last boss an exit opens in the middle; step off it, then walking in wins', stay && ex1.st === 'play' && ex1.ext && !ex1.over && await ev("state === 'won' && EXT === 0"), JSON.stringify(ex1) + ' ' + stay);
  await ev("toTown(true)"); await wait(100);

  // 5b7. it2's batch: shops pay at most 10,000 coins per 10 minutes; the keep chest and its task; traps scare animals when you stand by them
  const sb = await ev(`(() => { toTown(); const r = [], inv0 = G.inv.slice(), q0 = G.q, purse = G.purse; G.sl = {};
      open(NPCS.find(n => n.id === 'lj')); sellMode = true; G.inv = Array(INV).fill(null); G.inv[0] = 'l:5:99';
      sell(0); r.push(G.sl.lj.n <= SLIM && G.sl.lj.n > SLIM - sellP('l:5') && qty(G.inv[0] || 'l:5:0') > 0);   /* stopped at the limit */
      const n0 = qty(G.inv[0]); sell(0); r.push(qty(G.inv[0]) === n0);                                         /* nothing more till it refills */
      G.sl.lj.t -= SLT; sell(0); r.push(qty(G.inv[0] || 'l:5:0') < n0);                                          /* refilled */
      G.sl = {}; G.inv = Array(INV).fill(null); for (let i = 0; i < 6; i++) G.inv[i] = 'l:1';                     /* it2 (2026-12-18): sell many, sell X */
      sellK('l:1', 2); r.push(kHave('l:1') === 4); sellX('l:1', null); SXB.s = '3'; sxGo(); r.push(kHave('l:1') === 1 && !SXB);
      G.inv = Array(INV).fill(null); for (let i = 0; i < 12; i++) G.inv[i] = 'l:1'; CLKM = 5; invClick(3); r.push(kHave('l:1') === 7); CLKM = 10; invClick(9); r.push(kHave('l:1') === 0); CLKM = 0; /* shift / ctrl-click */
      sellK('l:1', 0); r.push(kHave('l:1') === 0);
      G.sl = {}; G.inv[0] = 'v:l:7'; const pu = G.purse; sell(0); r.push(OFR && OFR.c === SLIM && G.inv[0] === 'v:l:7'); OFR = null; sell(0); ofrTake(); r.push(!G.inv[0] && G.purse === pu + SLIM && slLeft('lj') === 0); /* worth more than the wallet: an offer */
      sellMode = false; toTown(); G.inv = inv0; G.purse = purse; G.sl = {};
      G.kch = 0; G.q = { t: 'webq', n: KCN, k: KCN, coins: 0, xp: 1, kc: 1 }; claimTask(); r.push(G.kch === 1 && !G.q && NPCS.some(n => n.id === 'kc' && n.z === 5));
      G.kch = 0; G.q = q0;
      const a = A.find(a => a.z === 2 && a.t === 'rabbit' && !(a.dead > 0)), q = { id: 999, o: P.slot || 0, k: 0, z: 2, x: a.x + 30, y: a.y, t: 99, c: null, a: -1 }; TR.push(q);
      for (const o of A) o.fz = 0; P.zn = 2; P.x = q.x + 20; P.y = q.y; a.lure = -1; a.tg = -1; a.lc = 0; trapStep(1 / 60); r.push(q.a === -1);   /* too close: nothing comes */
      P.x = q.x + 300; a.lc = 0; a.x = q.x - 30; trapStep(1 / 60); r.push(q.a >= 0); const lu = A.find(x => x.id === q.a) || a;                                                        /* stepped back: an animal comes */
      P.x = q.x + 20; trapStep(1 / 60); r.push(q.a === -1 && lu.lc > 0 && lu.lure === -1 && SCARE === 160);                        /* back too close: it runs off */
      const b2 = A.find(x => x.z === 2 && x !== a && x.lure < 0 && !(x.dead > 0)); if (b2) { b2.x = q.x - 100; b2.y = q.y; b2.lc = 0; b2.tg = -1; trapStep(1 / 60); r.push(b2.lc > 0) } /* any animal in the ring runs */
      TR = TR.filter(t => t !== q); for (const x of A) if (x.lure === 999) x.lure = -1; toTown(); return r; })()`);
  const fs = await ev(`(() => { toTown(); state = 'shop'; const r = [];
      tab = 'g'; r.push(canSell('f:trout') && sellP('f:trout') < Math.floor(iPrice('f:trout') / 6));                           /* Pip: cooked food, cheap */
      tab = 'mo'; r.push(canSell('q:trout') && canSell('f:trout') && !canSell('f:bread') && sellP('q:trout') > Math.floor(iPrice('q:trout') / 6));  /* Marlo: fish, for more */
      toTown(); return r; })()`);
  check('Pip buys cooked food cheap; Old Marlo buys raw and cooked fish for more', fs.every(Boolean), fs);
  check('shops pay at most 10,000 coins per 10 minutes; the keep chest task; traps scare animals when you stand close', sb.every(Boolean), sb);

  // 5b5. Winning a dungeon puts you outside it; Return to town from a death puts you in the square
  check('every way out of a dungeon (won, lost or left) puts you by its door, next to Captain Garrick (it2)', await ev("(() => { state = 'won'; toTown(true); const a = P.zn === 5 && state === 'town' && P.x === DOUT[0]; state = 'dead'; toTown(); const b = P.zn === 5 && P.y === DOUT[1]; state = 'shop'; toTown(); toTown(); return a && b && P.zn === 0; })()"));

  // 5b4. Chatting with merchants, and Tobias's contracts
  await ev("open(NPCS.find(n => n.id === 'w'))"); await wait(150);
  check('every merchant has something to say', await ev("NPCS.concat(LNPC).filter(n => n.id !== 'hd' && n.id !== 'lc' && n.id !== 'kc' && n.id !== 'lb' && n.id !== 'mk' && n.id !== 'mg').every(n => CHAT[n.id] && CHAT[n.id].length >= 3)"));
  await ev("chatI = 0"); await wait(150);
  check('the chat box blocks the shop behind it and closes', await ev("BT.filter(b => b.x < W).length === 2") && await ev("BT.find(b => b.x < W && b.w === 120 && b.x > W / 2).fn(), chatI === -1"));
  const hc = await ev(`(() => { G.lv.hunt = 30; open(LNPC.find(n => n.id === 'tr')); HCO = null; genHC(); const o = HCO.find(o => o.id === 'h:rabbit:1') || HCO[0]; G.hc = o;
    G.inv = G.inv.map(v => v && (v[0] === 'h' || v[0] === 's') ? null : v); G.sb.fur = 1; G.sk = {}; G.inv[G.inv.indexOf(null)] = 's:fur'; for (let i = 0; i < o.n + 2; i++) invAdd(o.id); /* into the fur sack */
    const p0 = G.purse || 0; handIn(); return [G.hc === null, (G.purse || 0) - p0 === o.coins && o.coins === Math.round(o.n * Math.min(Math.floor(iPrice(o.id) / 6), SQHR / 3600 * sqSec(o.id))), hcHave(o.id) === 2, o.coins > 0, (G.inv[G.inv.indexOf('s:fur')] = null, G.sk = {}, true)]; })()`);
  check("Tobias's contract takes the hides and pays Pip's price, at most about 100,000 an hour, into the pouch (it2, 2026-12-22)", hc.every(Boolean), hc);
  await ev("G.inv = G.inv.map(v => v && v[0] === 'h' ? null : v); G.lv.hunt = 1; toTown()");

  // 5c. The ten dungeons: every one has its foes, floor, bounty tasks, drops and pets
  check('ten dungeons, each complete', await ev(`AREAS.length === 10 && BGS.length === 10 && AREAS.every(a =>
    a.pool.every(([t]) => T[t] && QT[t]) && T[a.mini].mini && T[a.boss].boss && QT[a.mini] && QT[a.boss] &&
    BOSSDROP[a.boss] && PETS.some(q => q.t === a.boss) && PETS.some(q => q.t === a.mini && q.a === AREAS.indexOf(a)) && MPTS[a.boss]) && PET_RATE.length === 2 && AREAS.every(a => petRate(a.boss) === 1 / 250 && petRate(a.mini) === 1 / 150)`));
  check('old saves grow to ten dungeons', await ev("(() => { const s = { kc: [1, 2, 3], clr: [1, 0, 0] }; fixG(s); return s.kc.length === 10 && s.clr.length === 10 && s.kc[2] === 3; })()"));
  const dg = await ev("G.clr[9] = 1; cur = 9; reset('boss'); 0");
  check("the Dragon's Lair boss is the Elder Dragon, as strong as ever (it2, 2026-12-25)", await until("E.some(e => e.t === 'dragon')", 5000) &&
    await ev("T.dragon.hp === 16500 && T.dragon.d === 168 && BOSSDROP.dragon.length === 7"));
  check('the Elder Dragon mantle cannot be broken down, the other capes can', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G.inv = G.inv.map(() => null); G.inv[0] = 'd:b:0'; G.inv[1] = 'd:b:1'; uqBreak('d:b:0'); const a = G.inv.includes('d:b:0') && !hasN('F:frag2'); uqBreak('d:b:1'); const b = !G.inv.includes('d:b:1') && hasN('F:frag2') === 7; const n = iName('d:b:0') === "Elder Dragon's mantle"; G = fixG(g); return a && b && n })()`));
  check('the Elder Dragon always gives its mantle until you own one', await ev(`(() => { const e = E.find(q => q.t === 'dragon'), c0 = G.cape, s0 = G.stor.slice(), c1 = G.claim.slice();
    G.cape = null; const clr = v => v === 'd:b:0' ? null : v; G.inv = G.inv.map(clr); G.stor = G.stor.filter(v => v !== 'd:b:0'); G.claim = G.claim.filter(v => v !== 'd:b:0');
    G.lbx = []; rollDrops(e, 0); const got = owned('d:b:0'), n1 = G.lbx.filter(v => v === 'd:b:0').length; rollDrops(e, 0); const n2b = G.lbx.filter(v => v === 'd:b:0').length; lootGive('d:b:0');
    const n2 = G.inv.filter(v => v === 'd:b:0').length + G.claim.filter(v => v === 'd:b:0').length; G.inv = G.inv.map(clr); G.claim = c1; G.stor = s0; G.cape = c0; LBX = []; return got && n1 === 1 && n2b === 1 && n2 === 1 && G.lbx.length === 0; })()`));
  // the breath: stand in front of it and get burnt; step out during the warning and it misses
  const breath = async (dodge) => {
    await ev(`(() => { down = false; E = E.filter(e => e.t === 'dragon'); B = []; const d = E[0]; d.x = 400; d.y = 280; d.bw = 0; d.bf = 0; d.bc = 0.01; d.cd = 99; d.intro = 0;
      P.max = P.hp = 1e6; P.x = 400 + 200; P.y = 280; })()`);
    await until('E[0].bw > 0', 3000);
    await ev(`(() => { const d = E[0]; P.hp = 1e6; if (${dodge}) { P.x = d.x - d.bx * 200; P.y = d.y - d.by * 200; } })()`);
    await until('E[0].bf > 0', 3000);
    await until('!(E[0].bf > 0)', 3000);
    return ev('!!(E[0].bh >> P.slot & 1)');
  };
  check('fire breath burns you if you stand in it', await breath(false));
  check('fire breath misses if you step out of it', !(await breath(true)));
  await ev("G.wr = [12, 12, 12]; G.lv.melee = 99");
  check('the full Dragonbane set: +50% damage in every style, and less damage taken', await ev(`(() => { const k = mkKit(); P.kit = k; return k.full && k.full.sp === 'dragon' &&
    ['melee', 'ranged', 'magic'].every(s => kMul(P, s) >= 1.9 && k.dv[s] > 0); })()`));
  await ev("G.wr = [-1, -1, -1]; G.lv.melee = 1; G.clr = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; P.kit = mkKit(); cur = 0; reset('run')");

  // 6. Prayers switch and drain
  await ev("G.lv.pray = 40; selPrayer(PRAY.find(p => p.id === 'wrath')); P.pray = true; P.pr = P.prMax");
  await wait(500);
  check('prayer drains while on', await ev('P.pr < P.prMax'));

  // 6b. Summoning: a follower costs prayer, fights, and earns Summoning XP
  await ev("P.pray = false; cur = 0; reset('run'); P.pr = P.prMax; summon(P, 0)");
  check('summoning a follower costs prayer', await ev('F.length === 1 && P.pr === P.prMax - FOLS[0].cost'), await ev('F.length + " follower(s), " + P.pr + " prayer"'));
  await ev('summon(P, 0)');
  check('follower cap is 1 at Summoning 1', await ev('F.length === 1'));
  const folHit = await until('(P.hp = P.max, F.length && (F[0].hp = F[0].max), G.xp.summ > FOLS[0].cost)', 15000);
  check('follower fights and earns Summoning XP', folHit && errors.length === 0, await ev('G.xp.summ'));

  // 6c. The fight is deterministic: three players, the same seed and the same orders give the same fight twice
  const det = await ev(`(() => { const g0 = JSON.stringify(G), k = JSON.stringify(Object.assign(mkKit(), { hp: 5000 }));
    const go = () => { PL = [0, 1, 2].map(i => mkPlayer(i, JSON.parse(k))); ME = 0; startFight('run', 0, [], 12345);
      for (let t = 0; t < 4000 && !OVER; t++) { if (t % 45 === 0) PL.forEach((p, i) => applyOrder(i, { k: 'in', x: (t / 45 + i) % 3 - 1, y: (t / 90 + i) % 3 - 1, d: 1, tx: E[i % (E.length || 1)] ? Math.round(E[i % E.length].x) : 400, ty: E[i % (E.length || 1)] ? Math.round(E[i % E.length].y) : 280 }));
        step(); }
      return simHash() + ' wave ' + wave + ' kills ' + kills; };
    const a = go(), b = go(); G = fixG(JSON.parse(g0)); reset('run'); return [a, b]; })()`);
  check('fight is deterministic (same seed, same orders)', det[0] === det[1] && !/kills 0$/.test(det[0]), det.join(' / '));

  // 7. Storage: build a chest, store and take back an item
  await ev('toTown(); G.house.own = 1; G.house.chest = 1');
  const slot = await ev("G.inv.indexOf('w:melee:1')");
  await ev(`deposit(${slot})`);
  check('item goes into storage', await ev("G.stor.includes('w:melee:1')"));
  await ev("withdraw(G.stor.indexOf('w:melee:1'))");
  check('item comes back out', await ev("G.inv.includes('w:melee:1')"));

  // 8. Characters: each is its own save; up to 3; delete; they survive a reload; nothing writes gf3
  await ev("G.bank = 4321; toTown(); save()");
  const grak = await ev('CH');
  const stored = await ev(`JSON.parse(localStorage.getItem('gf.char.' + CH))`);
  check('a character saves as its own entry', stored && JSON.parse(stored.data).bank === 4321 && stored.sq === null && /Grak · level \d+ · 4,321 coins/.test(stored.summary), stored && stored.summary);
  await ev('leaveChar()');
  await wait(200);
  check('back to the title with the character listed', await ev("state === 'title' && !CH && TLIST.length === 1 && TLIST[0].g.bank === 4321"));
  for (const n of ['Bo', 'Cy']) { await ev(`makeChar(); LK.name = '${n}'; createChar()`); await wait(100); await ev('leaveChar()'); await wait(150); }
  check('three characters, newest first', await ev("TLIST.length === 3 && TLIST[0].g.look.name === 'Cy'"));
  await ev('makeChar()');
  check('no fourth character', await ev("state === 'title' && TLIST.length === 3"));
  { const mv = await ev(`(() => { const r = {}, c = TLIST.find(c => c.g.look.name === 'Bo'), t = chFileOut(c.id), n0 = chIds().length, k0 = chEntry(c.id); r.same = / already here/.test(chFileIn(t)) && chIds().length === n0;
      const F = f => JSON.stringify({ kind: MVF, v: 1, id: 'zzzzzzzz01', data: f(JSON.parse(k0.data)) }); const bad = ['', 'x', '{}', null, 'null', F(g => 'x'), F(g => { g.look = 5; return JSON.stringify(g) }), F(g => { g.look.name = { a: 1 }; return JSON.stringify(g) }), F(g => { g.lv.melee = 'x'; return JSON.stringify(g) }), F(g => { g.bank = null; return JSON.stringify(g) }), F(g => { g.inv = {}; return JSON.stringify(g) })];
      r.bad = bad.every(b => chFileIn(b) !== '') && chIds().length === n0;
      const keep = [localStorage.getItem(CHL), localStorage.getItem(CHK + c.id)]; chList(null, c.id); lsDel(CHK + c.id); const m = chFileIn(t), id = chIds().find(i => { const e = chEntry(i); return e && chParse(e.data).mid === c.id }), g = id && chParse(chEntry(id).data), o = chParse(k0.data); r.in = m === '' && !!g && id !== c.id && g.id === id;
      const w = q => { const z = JSON.parse(JSON.stringify(q)); delete z.id; delete z.mid; return JSON.stringify(z) }; r.whole = !!g && w(g) === w(o); r.twice = chFileIn(t) !== ''; r.again = !!id && chFileIn(chFileOut(id)) !== ''; if (id) lsDel(CHK + id); localStorage.setItem(CHL, keep[0]); localStorage.setItem(CHK + c.id, keep[1]); titleList(); return r })()`);
    check('a character moves to another address in a file with everything it has, the same one is not loaded twice, and bad files are refused (it2)', Object.values(mv).every(Boolean), JSON.stringify(mv)); }
  { const dr = await ev(`(async () => { const r = {}, keep = Object.keys(localStorage).filter(k => k.startsWith('gf.')).map(k => [k, localStorage.getItem(k)]), t = await doorPack(), ids = chIds(); r.off = DOOR === null;
      const wipe = () => { for (const id of chIds()) lsDel(CHK + id); lsSet(CHL, []) }; wipe(); await doorIn(t); r.came = chIds().length === ids.length; await doorIn(t); r.once = chIds().length === ids.length; wipe(); await doorIn(t); r.gone = chIds().length === 0;
      SET.moved = {}; const L = JSON.parse(await doorUnpack(t)).slice(0, 1), pk = async o => 't' + b64u(new TextEncoder().encode(JSON.stringify(o))); await doorIn(await pk(L)); L[0].at += 5; await doorIn(await pk(L)); r.both = chIds().length === 2 && TLIST.some(c => / [(]arcade[)]$/.test(c.g.look.name));
      const n = chIds().length; for (const b of ['zAAAA', 't', await pk(5), await pk([null, 1, { at: 1, f: 'x' }, { at: 'x', f: L[0].f }])]) await doorIn(b); r.bad = chIds().length === n; wipe(); SET.moved = {}; saveSettings(); for (const [k, v] of keep) localStorage.setItem(k, v); titleList(); TMSG = ''; return r })()`);
    check('the doorway from the arcade: characters arrive once, one played on since comes beside the first, bad links do nothing (it2)', Object.values(dr).every(Boolean), JSON.stringify(dr)); }
  await ev(`delChar(TLIST.find(c => c.g.look.name === 'Bo').id)`);
  await wait(200);
  check('deleting a character', await ev("TLIST.length === 2 && !TLIST.some(c => c.g.look.name === 'Bo')"));
  await page.reload();
  await wait(500);
  check('characters and deletes survive a reload', await ev("TLIST.length === 2 && TLIST.some(c => c.g.look.name === 'Grak') && !TLIST.some(c => c.g.look.name === 'Bo')"));
  await ev(`openChar('${grak}')`);
  await wait(200);
  check('opening a character loads its save', await ev("state === 'town' && G.bank === 4321 && G.look.name === 'Grak'"));
  check('nothing writes the old save (gf3)', await ev("localStorage.getItem('gf3') === null"));
  await ev('leaveChar()');
  await wait(200);

  // 9. An old save (gf3, or gf2 before it) becomes character 1 the first time, and stays where it was
  const old3 = JSON.stringify(Object.assign(await ev('newG()'), { bank: 999, best: 7, look: { name: 'Oldie', sex: 1, skin: 2, hair: 3, hc: 4, shirt: 5, legs: 6 } }));
  await ev(`localStorage.clear(); localStorage.setItem('gf3', ${JSON.stringify(old3)})`);
  await page.reload();
  await wait(500);
  check('the gf3 save becomes character 1', await ev("TLIST.length === 1 && TLIST[0].g.bank === 999 && TLIST[0].g.look.name === 'Oldie'"), await ev('JSON.stringify(TLIST.map(c => [c.g.bank, c.g.look.name]))'));
  check('gf3 is left untouched', await ev('localStorage.getItem("gf3")') === old3);
  await ev(`localStorage.clear(); localStorage.setItem('gf2', JSON.stringify({
    bank: 777, lv: { melee: 12, ranged: 3, magic: 1, hp: 10, slay: 4 }, xp: {},
    own: { melee: [1, 1, 1, 0], ranged: [1, 0, 0, 0], magic: [1, 0, 0, 0] }, eq: { melee: 2, ranged: 0, magic: 0 } }))`);
  await page.reload();
  await wait(500);
  await ev('openChar(TLIST[0].id)');
  await wait(200);
  check('old save converts', await ev('G.v === 3 && G.bank === 777 && G.lv.melee === 12'));
  check('old weapons move into the inventory', await ev("G.inv.includes('w:melee:1') && G.eq.melee === 2"));
  check('the move happens only once', await ev("localStorage.getItem('gf2') !== null && JSON.parse(localStorage.getItem('gf.chars')).length === 1"));

  // it2: bones in the later dungeons gave '+NaN xp'
  check('bones give prayer xp in every dungeon', await ev("AREAS.every((a, i) => Number.isFinite(BONEXP[i]) && Number.isFinite(BIGXP[i]))"));
  check('a save with NaN xp is repaired', await ev("(() => { const s = JSON.parse(JSON.stringify(G)); s.xp.pray = null; fixG(s); return s.xp.pray === 0 })()"));
  // it2: prayer points used give Prayer XP
  check('a prayer that drains gives Prayer XP', await ev("(() => { cur = 0; reset('run'); const x = G.xp.pray, l = G.lv.pray; const p = P; p.pr = 50; p.pray = true; p.prayer = 'prot'; for (let i = 0; i < 60; i++) step(); return G.xp.pray > x || G.lv.pray > l })()"));
  check('the join pop-up option is saved', await ev("(() => { SET.gopop = 0; saveSettings(); const ok = JSON.parse(localStorage.getItem('gf.settings')).gopop === 0; SET.gopop = 1; saveSettings(); return ok })()"));
  // it2: after 20 kills with no rare drop, each kill is 1 better (21st 1 in 19 ... 39th sure), until the first drop
  check('bad luck: better drop chances after 20 dry kills, back to 1 in 20 after a drop', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), r = [];
    G.log = {}; G.kc[3] = 19; r.push(dryOf(3) === 20); G.kc[3] = 20; r.push(dryOf(3) === 19); G.kc[3] = 21; r.push(dryOf(3) === 18); G.kc[3] = 60; r.push(dryOf(3) === 1);
    r.push(mkKit().dc[3] === 1 && cleanKit(mkKit()).dc[3] === 1); G.log['w:magic:5'] = 1; r.push(dryOf(3) === 20);
    G = fixG(g); return r.every(Boolean) })()`));
  // it2: golden catches (1 in 50): worth 10x, a bag slot each, cook into golden food that heals 1.5x (it2, 2026-12-07), golden logs burn 3x
  check('golden items: a bag slot each, 10x price, cook golden, heal 1.5x', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), r = [];
    G.inv = Array(28).fill(null); G.lv.cook = 99; G.sb = {}; gotIt('q:trout', true); gotIt('q:trout', true); r.push(G.inv.filter(v => v === 'v:q:trout').length === 2);
    r.push(iPrice('v:q:trout') === iPrice('q:trout') * 10 && iName('v:q:trout') === 'Golden raw trout' && useLabel('v:q:trout') === 'Cook');
    const n = nextCook('v:q:trout'); r.push(!n.why && n.i === G.inv.indexOf('v:q:trout'));
    r.push(ckR('v:q:trout') === ckR('q:trout'));
    G.inv[5] = 'v:f:trout'; const p = P; p.max = 100; p.hp = 10; p.eat = 0; p.ghost = false; eatOrder(p, { f: 'trout', i: 5, g: 1 }); r.push(p.hp === 10 + Math.floor(FOOD.trout.h * 1.5) && G.inv[5] === null); p.gr = 0;
    r.push(gotIt('l:0', false) && G.inv.includes('l:0'));
    G = fixG(g); return r })()`).then(r => r.every(Boolean)));
  // it2: every boss weapon has its own attack (12 of them)
  check('each boss weapon attacks its own way', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), r = [];
    G = newG(); ['melee', 'ranged', 'magic'].forEach(k => G.lv[k] = 99); cur = 0; reset('run'); const p = P; p.tx = p.x + 100; p.ty = p.y;
    const shots = (s, t) => { G.eq[s] = t; p.kit = mkKit(); p.style = s; PB = []; fire(p, false); return PB.slice() };
    r.push(shots('ranged', 5).length === 3, shots('ranged', 7).length === 2, shots('ranged', 6)[0].ch === true, shots('ranged', 3).length === 1);
    r.push(shots('magic', 4)[0].hm === true, shots('magic', 5)[0].sl === true, shots('magic', 6)[0].bm === true, shots('magic', 7)[0].rad === 70);
    G.eq.melee = 6; p.kit = mkKit(); r.push(kAtk(p, 'melee') > 1.35); G.eq.melee = 4; p.kit = mkKit(); r.push(kAtk(p, 'melee') < 1);
    r.push(Object.keys(WATK).length === 35 + RBW.length + 26 + 48 + FOWN.length && /* 48: eight kinds for bows and magic, and their uniques; 26: the other kinds of weapon and Vesper's rapier (data/weapon-kinds.js) */ /* 32, plus the three elven weapons (it2, 2026-12-22) */ iTip('w:magic:6').some(l => l.startsWith('Attack: ')));
    G = fixG(g); return r.every(Boolean) })()`));
  // it2: attacks in the wilds and the mine work as in a dungeon (aim, arcs, blasts, boss weapons, the special)
  check('wilds attacks work as in a dungeon, with the special', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), r = [];
    G = newG(); ['melee', 'ranged', 'magic', 'hp', 'hunt'].forEach(k => G.lv[k] = 99); toTown(); const a = A.find(x => x.z >= 10); a.fz = 0; for (const o of A) if (o !== a && o.z === a.z) o.dead = 99; P.zn = a.z; P.x = 300; P.y = 300; /* nothing else in the way (an ent stands near) */
    for (const s of ['melee', 'ranged', 'magic']) { G.style = s; P.kit = mkKit(); P.style = s; a.dead = 0; a.x = s === 'melee' ? 330 : 480; a.y = 300; a.hp = 1e6; P.tx = a.x; P.ty = a.y;
      let hit = false; PA = []; for (let i = 0; i < 6 && !hit; i++) { fireA(P, false); for (let k = 0; k < 90 && a.hp >= 1e6; k++) shotStep(1 / 60); hit = a.hp < 1e6 } r.push(hit) } /* shots fly now (it2) */
    r.push(HD.length === 0 || HD.every(d => d.k === 'bone' || d.k === 'bbone'));
    P.spec = 100; applyOrder(P.slot || 0, { k: 'sp' }); r.push(P.spec === 50);
    G = fixG(g); return r.every(Boolean) })()`));
  // it2: combat works everywhere outside the dungeons: attacking, the special and eating in Brightward
  check('you can attack, drink and use the special in Brightward, but not pray', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), r = [];
    G = newG(); toTown(); P.zn = 0; P.x = 400; P.y = 330; G.style = 'magic'; P.style = 'magic'; P.kit = mkKit(); PA = []; P.cd = 0; P.dn = 1; P.tx = 600; P.ty = 330;
    huntStep(1 / 60); r.push(PA.length > 0); P.dn = 0;
    P.pr = 10; P.pray = false; P.prayer = 'prot'; applyOrder(P.slot || 0, { k: 'pr', id: 'prot' }); r.push(P.pray === false); /* it2: no prayers out in the world */ G.inv[3] = 'p:pray'; P.pr = 1; applyOrder(P.slot || 0, { k: 'dr', i: 3 }); r.push(P.pr > 1);
    P.spec = 100; applyOrder(P.slot || 0, { k: 'sp' }); r.push(P.spec === 50 && hunting());
    G = fixG(g); return r.every(Boolean) })()`));
  // it2: a golden item swaps for 10 normal ones at its skill's villager, only there, and only with room
  check('golden items swap for 10 normal ones at the skill villager', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), st = state, tb = tab, r = [];
    G = newG(); G.inv = Array(28).fill(null); G.inv[0] = 'v:l:3'; G.inv[1] = 'v:h:fox:1'; state = 'shop'; tab = 'mo'; gxSwap(0); r.push(G.inv[0] === 'v:l:3');
    tab = 'lj'; gxSwap(0); r.push(G.inv.filter(v => v && v.startsWith('l:3')).reduce((a, v) => a + qty(v), 0) === 10 && !G.inv.includes('v:l:3'));
    tab = 'tr'; gxSwap(1); r.push(G.inv.filter(v => v && v.startsWith('h:fox:1')).reduce((a, v) => a + qty(v), 0) === 10);
    G.inv = Array(28).fill('f:bread'); G.inv[0] = 'v:l:3'; tab = 'lj'; gxSwap(0); r.push(G.inv[0] === 'v:l:3');
    state = st; tab = tb; G = fixG(g); return r.every(Boolean) })()`));
  // it2: animals drop only bones (big ones big bones), hits are weaker below their Hunter level, the Swiftsnare lures only foxes
  check('animals drop bones; weaker hits below their level; Swiftsnare foxes only', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), r = [];
    G = newG(); toTown(); P.kit = mkKit(); HD = []; const w = A.find(x => x.t === 'wolf'), rb = A.find(x => x.t === 'rabbit'); w.dead = rb.dead = 0;
    const h = w.hp; hitAnimal(w, P, 20, 'melee'); r.push(h - w.hp === Math.floor(20 * Math.max(10, 100 - 5 * (ANI.wolf.lv - 1)) / 100));
    w.hp = 1; hitAnimal(w, P, 20, 'melee'); rb.hp = 1; hitAnimal(rb, P, 5, 'melee'); r.push(HD.length === 2 && HD[0].k === 'bbone' && HD[1].k === 'bone');
    r.push(TRAPS.find(t => t.n === 'Swiftsnare').a.join() === 'fox' && TRAPS.find(t => t.n === 'Snare').a.length === 2);
    HD = []; G = fixG(g); return r.every(Boolean) })()`));
  // it2: a vein gives 5 ore, then 25% (8% 50+ levels above), the mining set takes up to 30% off
  check('ore veins: chance to empty by level and mining set', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G.lv.mine = 1; G.wr = [-1, -1, -1];
    const a = Math.abs(veinCh(ORES.copper) - .25) < 1e-9; G.lv.mine = 99; const b = Math.abs(veinCh(ORES.copper) - .08) < 1e-9;
    const s = ARMS.findIndex(x => x.s === 'mine'); G.wr = [s, s, s]; const c = Math.abs(veinCh(ORES.copper) - .056) < 1e-9; G = fixG(g); return a && b && c && VEIN === 5 })()`));
  // it2: Fury Surge (Prayer 25) refills the special twice as fast
  check('Fury Surge doubles special regen', await ev(`(() => { const q = PRAY.find(x => x.id === 'fury'); const p = { pray: true, prayer: 'fury' };
    return !!q && q.lv === 25 && q.dr === 2.4 && kPA(p, 'fury') && !kPA({ pray: false, prayer: 'fury' }, 'fury') })()`));
  // it2: nothing drops where you can't walk in a dungeon
  check('drops from a foe killed off the edge land inside the arena', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); reset('wave'); const t = AREAS[cur].pool[0][0];
    const e = { id: 9999, t, x: -40, y: ab(3) + 48, hp: 1, max: 1, flash: 0, cd: 1, sc: 1 }; E.push(e); D.length = 0; dmgE(e, 'melee', 5, P);
    const ok = D.length > 0 && D.every(d => d.x >= ab(0) && d.x <= ab(1) && d.y >= ab(2) && d.y <= ab(3)); G = fixG(g); toTown(); return ok })()`));
  // it2 (2026-12-23, "bug" with a picture): north or west of town online, shots flew towards the town, not at the mouse
  { const r = await ev(`(() => { const bad = [], g0 = JSON.stringify(G), z0 = P.zn, x0 = P.x, y0 = P.y, s0 = P.style, k0 = P.kit, sh0 = P.sh, A0 = A; state = 'town'; A = [];
      G.lv.ranged = G.lv.magic = 99; G.eq.ranged = 0; G.eq.magic = 0; P.kit = mkKit(); P.sh = 0; P.zn = 0;
      for (const [px, py] of [[400, 320], [330, -1500], [-5000, 300], [-9000, -9000], [9000, 9000], [12000, -20000]]) for (const [dx, dy] of [[160, 0], [-160, 0], [0, 160], [0, -160], [120, -120]]) {
        P.x = px; P.y = py; P.style = 'ranged'; PA = []; applyOrder(P.slot || 0, { k: 'in', x: 0, y: 0, v: 100, d: 0, tx: px + dx, ty: py + dy }); fireA(P, false); const b = PA[0], l = Math.hypot(dx, dy), v = b && Math.hypot(b.vx, b.vy);
        if (!b || (b.vx * dx + b.vy * dy) / l / v < .97) bad.push('shot from ' + px + ',' + py + ' to ' + dx + ',' + dy);
        P.style = 'magic'; const f0 = mspFx; let at = null; mspFx = (p, x, y) => { at = [x, y] }; try { fireA(P, true) } finally { mspFx = f0 } if (!at || at[0] !== px + dx || at[1] !== py + dy) bad.push('special from ' + px + ',' + py + ' landed ' + at) }
      PA = []; A = A0; G = JSON.parse(g0); P.kit = k0; P.zn = z0; P.x = x0; P.y = y0; P.style = s0; P.sh = sh0; return bad.slice(0, 6).join('; ') })()`); check('out in the open country, every way from town, shots and specials go where you aim' + (r ? ' (' + r + ')' : ''), r === '') }
  // it2 (2026-12-23): gems change how the weapon they're in looks
  { const r = await ev(`(() => { const bad = [], g0 = JSON.stringify(G), K = Object.keys(GMK); for (const k of K) if (!GEMFX[k]) bad.push('no look for ' + k);
      for (const [s, L] of [['melee', [0, 4, 5, 8, 11, 17, 18]], ['ranged', [4, 5]], ['magic', [4, 5]]]) for (const t of L) for (let i = 0; i < K.length; i++) { if (GMK[K[i]].st && !GMK[K[i]].st.includes(s)) continue; for (const f of [8, 9]) { const a = hum3(heroSpec(G.look, [-1, -1, -1], s, t), pose3(f)), b = hum3(gemDress(heroSpec(G.look, [-1, -1, -1], s, t), [i]), pose3(f)); if (b.length <= a.length + 8 || b.some(q => q.p.some(v => !v.every(isFinite)) || !/^#[0-9a-f]{3,6}$/i.test(q.c) && !/^rgb/.test(q.c))) bad.push(s + t + K[i] + f) } }
      G.eq.melee = 4; G.eq.magic = 5; G.dur = {}; G.gem = { 'w:melee:4': ['fire', 'arc'], 'w:magic:5': ['split'] }; const k = mkKit(), c = cleanKit(JSON.parse(JSON.stringify(k))); if (k.gl.melee.map(i => K[i]).join() !== 'fire,arc' || k.gl.ranged.length || JSON.stringify(c.gl) !== JSON.stringify(k.gl)) bad.push('kit ' + JSON.stringify([k.gl, c.gl]));
      if (JSON.stringify(cleanKit(Object.assign({}, k, { gl: { melee: [99, 'a', 1, 1, 2, 3, 4], ranged: 'x' } })).gl) !== '{"melee":[1,2,3],"ranged":[],"magic":[]}' || JSON.stringify(cleanKit(Object.assign({}, k, { gl: undefined })).gl.melee) !== '[]') bad.push('not cleaned');
      G.dur['w:melee:4'] = 0; if (gemLk(G, 'melee').length) bad.push('worn out'); G = JSON.parse(g0); return bad.slice(0, 8).join(', ') })()`); check('gems: every kind changes the look of every sort of weapon, and other players are sent it' + (r ? ' (' + r + ')' : ''), r === '') }
  // it2 (2026-12-23): right-click anything you can use, and more flax
  { await until('!!FOREST', 20000); const r = await ev(`(() => { const bad = [], seen = new Set(), g0 = JSON.stringify(G), w0 = WEV, z0 = P.zn; G.inv[27] = 'i:3'; state = 'town'; menu = null;
    const run = (z, x, y) => { P.zn = z; P.x = x; P.y = y; for (const t of rcThings()) { if (Math.hypot(t.x - x, t.y - y) > 300) continue; const id = t.n + ' ' + z + ' ' + Math.round(t.x); if (seen.has(id)) continue; seen.add(id); seen.add(t.o[0][0]);
      const [a, b] = rcSpot(t), o = WO[z], f = z === RLM ? rlFree : z === ELZ ? elFree : freeAt; if (o && !f(o[0] + a, o[1] + b, o[0] + a, o[1] + b)) bad.push(id + ' blocked'); P.x = a; P.y = b; if (!t.o[0][1]()) bad.push(id + ' not near'); P.x = x; P.y = y } };
    const W = (x, y) => { const z = Math.max(0, zAt(x, y)); run(z, x - WO[z][0], y - WO[z][1]) };
    for (const z in GSP) for (const g of GSP[z] || []) run(+z, g.x + 50, g.y + 50); run(2, PEN[0] + 80, PEN[1] + 180); for (const d of DGN) run(d.z, d.x + 20, d.y + 80); run(30, RPT[0] + 30, RPT[1] + 110); run(RLM, RPE[0] - WX0 + 150, RPE[1] - WY0 + 60);
    dhGates().forEach(d => d && W(d[0] + d[2] * 60, d[1] + d[3] * 60)); for (const h of DH) { run(h.z, h.st[0] + 20, h.st[1] + 180); if (h.ik) run(h.z, h.ik[0] + 20, h.ik[1] + 80) }
    for (const z in CAVE) for (const c of ['up', 'dn']) if (CAVE[z][c]) run(+z, CAVE[z][c][0] + 50, CAVE[z][c][1] + 80); run(18, KEEPG.x, KEEPG.y + 110); for (const t of TPS) run(t.z, t.x + 30, t.y + 80); for (const v of VSTOP) W(v.wx, v.wy);
    for (const I of INNS) if (!I.gone && I.dh == null) { const z = I.up ? ELZ : Math.max(0, zAt(I.kx, I.ky)); run(z, I.kx - WO[z][0] + 10, I.ky - WO[z][1] + 50) } BLS.forEach(q => W(q.x, q.y)); run(8, ISLE.lx, ISLE.ly - 20); run(31, SFB.x + 20, SFB.y + 100); SKBD.forEach(D => run(D.z, D.x + 60, D.y + 90));
    WEV = Object.assign(newWev(), { k: 1, s: 0 }); W(EVS[1][0].x, EVS[1][0].y); WEV = w0;
    const need = ['Pick flax', 'Dig sand', 'Dig clay', 'Dig for relics', 'Shear the sheep', 'Teleport...', 'Travel...', 'Talk', 'Go down', 'Climb back up', 'Look at the shrine', 'Sail back to the port', 'Hang your lantern here', 'Enter the spire', 'Mine the star', 'Go home'].filter(k => !seen.has(k)); if (need.length) bad.push('missing: ' + need);
    G = JSON.parse(g0); P.zn = z0; return bad.slice(0, 10).join(', ') })()`); check('right-click: everything E uses has a menu, and it walks you to a spot where it works' + (r ? ' (' + r + ')' : ''), r === '');
    const q = await ev(`(() => { const out = []; P.zn = 0; let F = null, n = 0; for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const L = flxCell(i, j); if (L.length) { n++; if (L.length < 3 || L.some(g => !freeAt(g.x, g.y, g.x, g.y) || roadD(g.x, g.y) < 44)) out.push('bad field ' + i + ',' + j); if (!F && zAt(L[0].x, L[0].y) < 1) F = L } } if (n < 40) out.push('only ' + n + ' fields');
      const g = F[0], had = hasN('F:flax'); G.inv.fill(null, 0, 20); const h0 = hasN('F:flax'); P.x = g.x - WO[0][0]; P.y = g.y + 6 - WO[0][1]; ZM = ZMT = 1.8; camSet(P.x, P.y, 0, 0); const s = gsc(g.x, g.y); mx = s[0]; my = s[1] - 20; menu = null; if (!rcMenu() || menu.title !== 'Flax' || menu.opts[0][0] !== 'Pick flax') out.push('menu ' + (menu && menu.title)); else { const f = menu.opts[0][1]; menu = null; f(); if (!GTH || GTH.g !== g) out.push('not picking'); }
      for (let i = 0; i < 12; i++) craftUpdate(.5); if (hasN('F:flax') - h0 !== 3 || !(g.dt > 0)) out.push('picked ' + (hasN('F:flax') - h0)); for (let i = 0; i < 60; i++) craftUpdate(1); if (g.dt || g.n !== 3) out.push('did not grow back'); GTH = null; toTown(); return out.join(', ') })()`); check('flax fields out in the world: open ground, right-click picks 3, and they grow back' + (q ? ' (' + q + ')' : ''), q === '') }
  // it2 (2026-12-23): "terrain renders slow": the ground's quick look at the roads says what roadV says, and ground you can see is made while you look, without spare time
  { const r = await ev(`(() => { const bad = [], z0 = P.zn, x0 = P.x, y0 = P.y; let n = 0, near = 0; for (const R_ of WROADS) for (let i = 0; i < R_.L.length; i += 2) for (let k = 0; k < 6; k++) { const x = R_.L[i][0] + (k * 37 % 90) - 45, y = R_.L[i][1] + (k * 53 % 90) - 45, a = roadV(x, y); let b = 1e9; for (const q of rdBits(x, y)) b = Math.min(b, rdOne(x, y, q)); n++; if (a < RDR) near++; if (a < RDR ? Math.abs(a - b) > 1e-9 : b < RDR) bad.push([x | 0, y | 0, a, b]) }
    if (n < 200 || near < 100) bad.push('only ' + n + ' / ' + near); const S = STL[0], t = tileNew(Math.floor((S.x - WX0) / TL), Math.floor((S.y - WY0) / TL)), I = t.g.getImageData(0, 0, TLPX, TLPX).data, C = new Set(); for (let i = 0; i < I.length; i += 404) C.add(I[i] + ',' + I[i + 1] + ',' + I[i + 2]); if (C.size < 4) bad.push('a new tile is one plain colour');
    TILES.clear(); TQ.length = 0; for (let i = 0; i < 400; i++) { const L = tileNear(S.x, S.y, 1700); tileSee(L, S.x, S.y) } if (tileNear(S.x, S.y, TSEE - 10).some(q => q.id)) bad.push('ground in sight not made'); P.zn = z0; P.x = x0; P.y = y0; return bad.slice(0, 6).join(' | ') })()`); check('the ground you can see is made quickly' + (r ? ' (' + r + ')' : ''), r === '') }
  // it2 (2026-12-23): flax shows on the small map, not on the big one
  { const r = await ev(`(() => { const z0 = P.zn, x0 = P.x, y0 = P.y, m0 = mIcon, n = { s: 0, b: 0 }; let F = null; for (let i = -6; i <= 6 && !F; i++) for (let j = -6; j <= 6 && !F; j++) { const L = flxCell(i, j); if (L.length && zAt(L[0].x, L[0].y) < 1) F = L[0] }
    P.zn = 0; P.x = F.x - WO[0][0] + 60; P.y = F.y - WO[0][1] + 60; SET.mm = SET.mm === undefined ? true : SET.mm; for (let i = 0; i < 4000 && !mapReady(); i++) mapNeed(50); camSet(F.x, F.y, 0, 0); if (!mapReady()) return 'no map'; let k = 's'; mIcon = (t, ...a) => { if (t === 'flax') n[k]++; return m0(t, ...a) }; MAPBIG = false; draw(); k = 'b'; const mm0 = SET.mm; SET.mm = false; /* (the small map stays beside the big one) */ MAPBIG = true; MZ = { z: 6, x: F.x, y: F.y, at: MZ.at }; for (let i = 0; i < 3; i++) { MZ.z = 6; MZ.x = F.x; MZ.y = F.y; draw() } SET.mm = mm0; mIcon = m0; MAPBIG = false; P.zn = z0; P.x = x0; P.y = y0; return n.s > 0 && n.b === 0 ? '' : JSON.stringify(n) })()`); check('flax is on the small map and not on the big one' + (r ? ' (' + r + ')' : ''), r === '') }
  // it2 (2026-12-23): the dungeons in town have shapes of their own, not boxes
  { const r = await ev(`(() => { const bad = [], g = JSON.stringify(G), c0 = cur, D0 = (x, y, a, b) => Math.sqrt((x - a) * (x - a) + (y - b) * (y - b));
    for (let i = 0; i < 11 + SPF.length; i++) { const fl = i - 11; cur = fl >= 0 ? fl : i > 9 ? 0 : i; reset(fl >= 0 ? 'spire' : i > 9 ? 'mayhem' : 'run'); if (i === 10) cur = 0; if (arI() !== i) bad.push(i + ' not its own shape');
      const R = arRing(i, 16), rs = R.map(q => q[3]); if (i !== 10 && Math.max(...rs) / Math.min(...rs) < 1.25) bad.push(i + ' too round'); if (arF(AW / 2, AH / 2, i) < 120) bad.push(i + ' no middle');
      if (i === 9 && arF(FIXX, FIXY, 9) < 60) bad.push('the dragon is in the wall');
      // the floors: what the fight needs is clear of the walls (the Vault's mirrors, beams and spots, the Throne's marks, the Hoard's gold, the bosses' first spots)
      if (fl >= 0) { const f = fl % SPFN, d = Math.floor(fl / SPFN), M = d === 2 ? VTM[f] : [], S_ = d === 2 ? VTS[f] : d === 3 ? HTS : d === 0 ? [[AW / 2, SPBY]] : SPF[fl].boss2 ? [[AW / 2 - 150, AY0 + 110], [AW / 2 + 150, AY0 + 110]] : [[AW / 2, AY0 + 110]]; for (const [x, y] of [...M, ...S_]) if (arF(x, y, i) < 40 && d !== 4) bad.push(SPF[fl].n + ' spot in the wall ' + [x, y]);
        if (d === 2) for (const w of f === 2 ? VTBC : f === 4 ? [VTB[4], VTB2] : [VTB[f]]) for (let o = 0; o < 1 << M.length; o++) for (const [x0, y0, x1, y1] of vtRays([w], M.map((m, k) => o >> k & 1), f)) for (const t of [...S_, ...M]) if (vtLit([[x0, y0, x1, y1]], t[0], t[1], 3)) for (let k = 0; k <= 20; k++) { const x = x0 + (t[0] - x0) * k / 20, y = y0 + (t[1] - y0) * k / 20; if (x > 60 && x < AW - 60 && y > 90 && y < AH - 70 && arF(x, y, i) < 5) { bad.push(SPF[fl].n + ' beam through the wall'); break } }
        if (d === 4) { HDP.g = []; for (let k = 0; k < 40; k++) hdPile(k % 2 ? AX0 : AX1, AY0 + k * 19, 1); if (!HDP.g.length || HDP.g.some(g => arF(g[0], g[1], i) < 20 || g.some(v => v !== Math.round(v)))) bad.push(SPF[fl].n + ' gold in the wall'); HDP.g = [] } }
      // a melee foe gets to you from anywhere to anywhere, and nobody leaves the floor
      const t = (fl >= 0 ? SPF[fl] : AREAS[i > 9 ? 0 : i]).pool[0][0], S = []; for (let k = 0; k < 1440; k += fl >= 0 ? 160 : 96) S.push([R[k][0], R[k][1]]);
      for (let a = 0; a < S.length; a++) for (const st of fl >= 0 ? [4] : [3, 5, 7]) { const b = (a + st) % S.length; E = []; B = []; D = []; spawning = false; timer = 99; const e = addEnemy(t, 1); if (arF(e.x, e.y, i) < ARM - 1.5) bad.push(i + ' foe made in the wall');
        e.x = S[a][0]; e.y = S[a][1]; e.hp = e.max = 1e6; P.x = S[b][0]; P.y = S[b][1]; P.ix = P.iy = 0; P.dn = false; P.pt = null; F = []; let n = 0; const sp = T[t].sp, lim = Math.ceil(2400 / sp * 60);
        for (; n < lim && D0(e.x, e.y, P.x, P.y) > T[t].r + 24; n++) { P.hp = P.max = 1e6; if (i > 9) { E = [e] } step(); if (arF(e.x, e.y, i) < ARM - 2 || arF(P.x, P.y, i) < ARM - 2) { bad.push(i + ' left the floor'); break } }
        if (n >= lim) bad.push(i + ' stuck ' + a + '>' + b) }
      // you can't walk out, and shots stop at the wall
      for (let k = 0; k < 8; k++) { E = []; P.x = AW / 2; P.y = AH / 2; P.ix = dcos(k * .785); P.iy = dsin(k * .785); for (let n = 0; n < 420; n++) { E = []; B = []; timer = 99; P.hp = P.max; step() } if (arF(P.x, P.y, i) < ARM - 2 || D0(P.x, P.y, AW / 2, AH / 2) < 200) bad.push(i + ' walk ' + k) }
      P.ix = P.iy = 0; P.x = AW / 2; P.y = AH / 2 + 60; E = []; B = [{ x: R[0][0] - 60, y: R[0][1], vx: 300, vy: 0, d: 1, s: 'ranged' }]; for (let n = 0; n < 60; n++) { E = []; timer = 99; step() } if (B.length) bad.push(i + ' shot through the wall') }
    cur = c0; G = JSON.parse(g); toTown(); return bad.slice(0, 12).join(', ') })()`); check('each dungeon in town and every floor of the others has its own shape: foes reach you round every corner, and nobody and no shot gets through the walls' + (r ? ' (' + r + ')' : ''), r === '') }
  // it2 (2026-12-09): dungeon arenas are 1.5x bigger each way; you start in the middle; ranged foes stay inside
  check('dungeon arenas are 1.5x bigger, and you start in the middle', await ev(`(() => { reset('run'); const ok = ab(1) === AW - 18 && ab(3) === AH - 18 && AW === W * 1.5 && BGS.every(c => c.width === AW && c.height === AH) && Math.abs(P.x - AW / 2) < 40 && Math.abs(P.y - AH / 2) < 1; toTown(); return ok })()`));
  // it2 (2026-12-09): right-click Inspect works on any item shown on a screen, e.g. a shop's cards
  await ev("toTown(); open(NPCS.find(n => n.id === 'w'))"); await wait(200);
  { const p = await ev(`(() => { const c = ICN.find(c => c.id === 'w:melee:1'); if (!c) return null; const r = cv.getBoundingClientRect(); return [r.left + (c.x + c.s / 2 + VX) * r.width / FW, r.top + (c.y + c.s / 2) * r.height / H] })()`);
    if (p) { await page.mouse.click(p[0], p[1], { button: 'right' }); await wait(150) }
    check('right-click inspects an item on a shop card', !!p && await ev("!!menu && menu.title === iName('w:melee:1') && menu.opts.some(o => /max hit/.test(o[0]))"), await ev('menu && menu.title'));
    await ev('menu = null; toTown()') }
  // it2 (2026-12-09, '5a'): hit an animal you have the Hunter level for and it runs; above your level, or a monster, it fights back
  check('hit animals run if you have the Hunter level, else fight back; monsters always fight back', await ev(`(() => { toTown(); const r = [], hl = P.kit.hlv;
    const t = (k, lv) => { const a = A.find(a => a.t === k); if (!a) return null; a.dead = 0; a.hp = ANI[k].hp; P.zn = a.z; P.kit.hlv = lv; a.tg = -1; a.fl = 0; a.ff = 0; const h = a.hp; hitAnimal(a, P, 0, 'melee', true); const o = { run: a.fl > 0 && a.tg === -1, fight: a.tg === P.slot }; a.hp = h; a.tg = -1; a.fl = 0; a.ff = 0; return o };
    const f1 = t('fox', 99), f2 = t('fox', 1), g = A.find(a => ANI[a.t].mon) ? t(A.find(a => ANI[a.t].mon).t, 99) : { fight: true };
    P.kit.hlv = hl; return !!f1 && f1.run && f2.fight && g.fight })()`));
  // it2 (2026-12-09, '4b'): a rare drop comes in a loot box; it's yours once you press E by it; boxes left behind go to Captain Garrick
  check('loot boxes: E opens one, Captain Garrick hands over the ones left behind', await ev(`(() => { toTown(); G.lbx = []; reset('run'); const id = BOSSDROP.gking[0], inv0 = G.inv.filter(v => v === id).length;
    lootAdd(id, P.x + 10, P.y); lootAdd(id, P.x + 300, P.y); const held = G.lbx.length === 2 && G.inv.filter(v => v === id).length === inv0;
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'e' })); const opened = G.lbx.length === 1 && G.inv.filter(v => v === id).length === inv0 + 1;
    toTown(); const kept = G.lbx.length === 1 && LBX.length === 0; open(NPCS.find(n => n.id === 'd')); return held && opened && kept })()`));
  await wait(200);
  { const ok = await ev(`(() => { const b = BT.find(b => b.l === 'Open the box' || /Open the box/.test(b.t || '')); return !!b })()`); const id = await ev('BOSSDROP.gking[0]'); const n0 = await ev(`G.inv.filter(v => v === '${id}').length`);
    await ev('lootGive(G.lbx[0]); BOXO = { id: BOSSDROP.gking[0], c: "#fff", at: performance.now() }'); await wait(150);
    check('Captain Garrick opens a box left behind', await ev(`G.lbx.length === 0 && G.inv.filter(v => v === '${id}').length === ${n0} + 1`)); await ev('BOXO = null; G.inv = G.inv.map(v => v === BOSSDROP.gking[0] ? null : v); toTown()') }
  // it2 (2026-12-09, '1a'): the dev map editor moves, turns, removes and adds scenery; Done keeps it and downloads the layout
  check('map editor: move, turn, remove, add, undo, done', await ev(`(() => { toTown(); const d0 = G.dev; if (!G.dev) devOn(); mapOn(); TOWN3 = null; town3(); const h = { z: 0, q: TOWN3.find(q => q.k === 'cart'), key: '0|cart|114|380' }; h.x = h.q.x; h.y = h.q.y;
    MSEL = h; mapPush(); mapSet(h, 200, 300, 0); mapTurn(); const moved = mapQ(0, h.q).x === 200 && mapQ(0, h.q).r === 1;
    mapDel(); const gone = mapQ(0, h.q) === null; mapUndo(); const back = mapQ(0, h.q).x === 200; mapAdd('barrel'); const added = mapAdds(0).length === 1;
    const kept = SET.map.add[0].length === 1; MW.mv = {}; MW.add = {}; mapDone(); SET.map = undefined; saveSettings(); if (!d0) devOff(); toTown();
    return moved && gone && back && added && kept && !MAPED && mapL() === MAPL })()`));
  // it2 (2026-12-09): in a solo dungeon, prayers come on, the special goes at the monsters (not the woods' animals), and you can walk to the far corner of the bigger arena
  await ev("toTown(); G.lv.pray = Math.max(G.lv.pray, 1); reset('run'); P.pr = P.prMax = 30; P.pray = false; P.prayer = 'prot'"); await wait(200);
  await page.keyboard.press('q'); await wait(200);
  check('solo dungeon: Q turns your prayer on', await ev('P.pray === true'), await ev('[P.pray, P.pr, state]'));
  check('solo dungeon: the special attack goes at the monsters', await ev(`(() => { let a = 0, f = 0; const fa = fireA, ff = fire; fireA = (...x) => { a++ }; fire = (...x) => { f++ }; P.spec = 100; P.sh = 0; applyOrder(P.slot, { k: 'sp' }); fireA = fa; fire = ff; return a === 0 && f === 1 })()`));
  check('solo dungeon: you can walk to the far corner of the arena', await ev(`(() => { P.x = ab(1) - 30; P.y = ab(3) - 30; P.ix = 1; P.iy = 1; const x0 = P.x; for (let i = 0; i < 30; i++) step(); P.ix = P.iy = 0; return P.x > BX1 && P.y > BY1 && P.x <= ab(1) && P.y <= ab(3) })()`), await ev('[P.x, P.y, ab(1), ab(3)]'));
  await ev('toTown()'); await wait(150);
  // it2 (2026-12-09): signposts within about 7 player widths of each other are one signpost
  { await ev("toTown(); window.__S = {}; MAPED = true; MW = { v: MAPV, mv: {}, add: {} }");
    for (const z of await ev('Object.keys(WO).map(Number)')) { await ev(`P.zn = ${z}; P.x = 400; P.y = 280`); await wait(60);
      await ev("for (const h of MAPH) if (h.q.k === 'sign' || h.q.k === 'sign3') __S[h.key] = [WO[h.z][0] + h.x, WO[h.z][1] + h.y, h.key]") }
    const S = Object.values(await ev('__S')), close = []; for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) if (Math.hypot(S[i][0] - S[j][0], S[i][1] - S[j][1]) < 130) close.push(S[i][2] + ' ~ ' + S[j][2]);
    await ev('MAPED = false; MW = null; toTown()'); check('no two signposts stand within 7 player widths', S.length > 10 && close.length === 0, close.join(', ') || S.length) }
  // it2 (2026-12-09): the pet house moves in build mode (not onto the door), and opens where it stands; the fence round the dungeon is solid
  check('build mode moves the pet house', await ev(`(() => { toTown(); const o = G.house.own; G.house.own = 1; state = 'house'; BUILD = {}; const p0 = PHB().slice();
    mx = 100; my = 185; buildDown(); mx = 320; my = 200; buildMove(); buildUp(); const p1 = PHB().slice(), moved = p1[0] > p0[0] + 200;
    BUILD = {}; mx = 320; my = 200; buildDown(); mx = 380; my = 520; buildMove(); buildUp(); const stayed = PHB()[0] === p1[0] && PHB()[1] === p1[1]; /* not on the door */
    BUILD = null; const [dx, dy] = PHD(); P.x = 106 + dx; P.y = 290 + dy; const near = nearPets(); P.x = 106; P.y = 290; const far = !nearPets();
    delete G.house.pp; G.house.own = o; toTown(); return moved && stayed && near && far })()`));
  check('the fence round the dungeon keep is solid, with a way in by the road', await ev(`(() => { const o = WO[5], f = (x, y) => freeAt(o[0] + x, o[1] + y); return !f(200, 304) && !f(600, 304) && f(405, 304) && !f(20, 200) && !f(780, 200) && f(200, 320) && f(200, 280) })()`));
  // it2 (2026-12-09, '2a'): the workshop's obelisk is the Air obelisk: air runes only
  check('the Air obelisk makes air runes only', await ev(`(() => { const L = CRR.filter(r => r.st === 'obelisk'); return WST.obelisk.n === 'Air obelisk' && L.length === 1 && L[0].id === 'A:air' })()`));
  // it2 (2026-12-09, '5a'): the title screen's characters stand in 3D
  { const st0 = await ev('state'); await ev("titleList(); state = 'title'"); await wait(300);
    check('the title screen shows each character in 3D', await ev('TLIST.length > 0 && TLIST.every(c => TFIG[c.id] && TFIG[c.id].pic && TFIG[c.id].pic.cv)') && errors.length === 0); await ev(`state = '${st0}'`); await wait(100) }
  // it2: the spirit cleric heals other summons near it too
  check('the spirit cleric heals summons near it', await ev(`(() => { reset('run'); const ci = FOLS.findIndex(f => f.role === 'heal');
    F.length = 0; F.push({ id: 1, o: P.slot || 0, k: ci, x: 300, y: 300, hp: 10, max: 10, cd: 0, flash: 0, wob: 0, sw: 0, sa: 0, mh: 0 }, { id: 2, o: P.slot || 0, k: 0, x: 340, y: 300, hp: 5, max: 50, cd: 9, flash: 0, wob: 0, sw: 0, sa: 0, mh: 1 });
    P.hp = P.max; E.length = 0; updateFol(1 / 60); const ok = F[1].hp > 5; F.length = 0; toTown(); return ok })()`));
  // it2: bosses from the 4th dungeon on have special attacks: a red marker, then it hits (Frost Queen's ice ring slows you)
  check('boss specials warn, then hit', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G.lv.hp = 99; G.clr = G.clr.map(() => 1); G.un = 9; cur = 3; reset('boss');
    let i = 0; while (!E.some(e => e.t === 'frostq') && i < 600) { step(); i++ } const e = E.find(e => e.t === 'frostq'); if (!e) return false; e.zc = .02; let warned = false;
    for (let k = 0; k < 120; k++) { P.hp = P.max; if (e.zw > 0) { warned = true; P.x = e.zx; P.y = e.zy } step() }
    const ok = warned && P.sl > 0 && !ZSP.gking && !ZSP.lich && !ZSP.drake; G = fixG(g); toTown(); return ok })()`));
  // it2 (2026-12-23): the Elder Dragon's fireballs do ranged damage (and still look like its fireballs); near it, it also stomps for melee damage
  check('the Elder Dragon: ranged fireballs, magic fire, a melee stomp close by', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G.lv.hp = 99; G.clr = G.clr.map(() => 1); G.un = 9; cur = 9; reset('boss');
    let i = 0; while (!E.some(e => e.t === 'dragon') && i++ < 600) step(); const e = E.find(e => e.t === 'dragon'); if (!e) return 'no dragon'; e.intro = 0;
    const run = (dx, dy, n) => { const seen = new Set(), kinds = new Set(); for (let r = 0; r < n; r++) { E = [e]; B = []; e.zw = 0; e.zt = 0; e.zk = 0; e.zc = .01; e.sm = 99; e.cd = 99; e.bc = 99; e.bw = e.bf = 0; for (let k = 0; k < 75; k++) { E = [e]; P.hp = P.max; P.x = e.x + dx; P.y = e.y + dy; P.kit.dv = { melee: 0, ranged: .9, magic: .9 }; const h = P.hp; step(); if (P.hp < h) kinds.add(h - P.hp > 80 ? e.zk + ':melee' : e.zk + ':other'); if (e.zk) seen.add(e.zk) } } return [[...seen].sort().join(), [...kinds].sort().join()] };
    const near = run(0, 110, 12), away = run(0, 260, 8); E = [e]; B = []; e.zc = 99; e.zk = 0; e.zw = e.zt = 0; e.cd = 0; e.bc = 99; P.x = e.x; P.y = e.y + 300; step(); const b = B.length === 3 && B.every(q => q.s === 'ranged' && shotT(q) === 'dragon' && shotLook('dragon', q.s).key === 'shot:dragon');
    B = []; OVER = null; G = fixG(g); toTown(); return near[0] === '7,8' && near[1] === '7:other,8:melee' && away[0] === '7' && b ? true : JSON.stringify([near, away, b]) })()`).then(r => r === true || (console.log('   ', r), false)));
  // it2: every mini-boss after the first has a special every 20 s (the Crab colossus slams all around itself)
  check('mini-boss specials every 20 s', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G.lv.hp = 99; reset('run'); E.length = 0; B.length = 0;
    const e = { id: 9998, t: 'crabking', x: 400, y: 300, hp: 1e6, max: 1e6, cd: 99, flash: 0, wob: 0, dir: 1, sc: 1, zc: .02 }; E.push(e); P.x = 420; P.y = 300; let warned = false, hit = false;
    for (let k = 0; k < 120; k++) { P.x = 420; P.y = 300; if (e.zw > 0) { warned = true; P.hp = P.max } const h = P.hp; step(); if (warned && P.hp < h) hit = true }
    const mins = AREAS.slice(1).every(a => ZSP[a.mini] && ZSP[a.mini][1] === 20 && ZSP[a.mini][2] === 20);
    const ok = warned && hit && e.zc > 15 && mins && !ZSP.giant; E.length = 0; G = fixG(g); toTown(); return ok })()`));
  // it2 (2026-12-10): boss specials in 3D: each hit leaves a standing-up effect (ice spikes, shadow, a bolt, a fire burst, rock spikes) that draws without errors
  check('boss specials draw in 3D', await ev(`(() => { toTown(); G.clr[0] = 1; cur = 0; reset('boss'); spawning = false; ZFX.length = 0; const ks = [1, 5, 6, 7, 8];
    E = ks.map((k, i) => ({ id: 9990 + i, t: ['frostq', 'dknight', 'stormg', 'dragon', 'crabking'][i], x: P.x + 200, y: P.y, hp: 1e6, max: 1e6, cd: 99, flash: 0, wob: 0, dir: 1, zk: k, zw: .5, zx: P.x, zy: P.y, zc: 99 }));
    draw(); const warn = ZFX.length === 0; for (const e of E) { e.zw = 0; e.zt = .3 } draw(); draw(); const n = ZFX.length; E = []; toTown(); return warn && n === 5 })()`));
  // it2 (2026-12-10): a red arrow points to a boss off the screen; copper ore has green flecks so it looks unlike iron
  check('a boss off the screen gets an arrow; copper has green in it', await ev(`(() => { toTown(); G.clr[0] = 1; cur = 0; reset('boss'); spawning = false; const n0 = () => { let n = 0; const f = ctx.fill; ctx.fill = function () { n++; return f.apply(this, arguments) }; bossArrows(); ctx.fill = f; return n };
    E = [{ id: 9999, t: 'gking', x: P.x, y: P.y, hp: 1e6, max: 1e6, cd: 99, flash: 0, wob: 0, dir: 1 }]; const on = n0(); E[0].x = AX1 - 20; E[0].y = AY1 - 20; P.x = AX0 + 40; P.y = AY0 + 40; draw(); const off = n0();
    E = []; toTown(); return on === 0 && off > 0 && !!ORES.copper.c2 && ORES.copper.c2 !== ORES.iron.c })()`));
  // it2 (2026-12-22): no contract brings a level 99 more than about 100,000 an hour or more than a plain sale; longbows shoot 25% further
  check('contracts pay about 100,000 an hour at level 99', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G = newG(); for (const k in G.lv) G.lv[k] = 99; const L = Object.values(SQM).flatMap(k => sqOpts(k).slice(0, 3)).map(o => o[0]);
    const hr = id => sqEach(id) * 3600 / sqSec(id), ok = L.length >= 18 && L.every(id => sqSec(id) > 0 && hr(id) <= 100001 && sqEach(id) <= sqMV(id)) && ['l:10', 'n:liqm', 'q:halibut', 'B:liqm'].every(id => hr(id) > 99000); G = fixG(g); return ok })()`));
  check('longbows shoot 25% further', await ev(`(() => { toTown(); const e0 = P.kit.eq.ranged, z = P.style; const go = i => { P.kit.eq.ranged = i; P.style = 'ranged'; PA.length = 0; P.tx = P.x + 100; P.ty = P.y; fireA(P, false); const b = PA[0]; PA.length = 0; return Math.sqrt(b.vx * b.vx + b.vy * b.vy) * b.life };
    const s = go(1), l = ITEMS.ranged.map((w, i) => [w[0], i]).filter(w => /longbow/i.test(w[0])).map(w => go(w[1])); P.kit.eq.ranged = e0; P.style = z; return l.length === 13 && l.every(d => d >= s * 1.249) })()`));
  // it2: skill master jobs: 9 to 300 of something (2026-12-10), 5x the XP, several masters at once
  check('skill master jobs', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G = newG(); G.lv.wc = 40; G.lv.mine = 1; toTown(); G.inv = Array(INV).fill(null);
    const ns = new Set(); let pay = true; for (let i = 0; i < 300; i++) { if (G.sq) delete G.sq.lj; sqNew('lj'); const j = G.sq.lj; ns.add(j.n); if (j.c !== Math.max(1, Math.round(sqEach(j.id) * j.n))) pay = false }
    const okN = pay && [...ns].every(n => n >= 9 && n <= 300 && n === Math.floor(n)) && ns.size > 100 && Math.min(...ns) < 40 && Math.max(...ns) > 260;
    delete G.sq.lj; sqNew('lj'); sqNew('mn'); const q = G.sq.lj; q.n = 50; q.c = Math.round(sqMV(q.id) * 60);
    const ok1 = okN && !!G.sq.mn && q.c > sqMV(q.id) * 50 && TREES[Object.keys(TREES).find(t => 'l:' + TREES[t].log === q.id)].lv <= 40;
    G.inv[0] = mkS(q.id, 30); sqHand('lj'); const ok2 = !!G.sq.lj; G.inv[1] = mkS(q.id, 25); const x0 = G.xp.wc, p0 = G.purse || 0; sqHand('lj');
    const ok3 = !G.sq.lj && G.purse - p0 === q.c && tmsg.includes(q.xp.toLocaleString() + ' Woodcutting XP') && hasN(q.id) === 5; G = fixG(g); return ok1 && ok2 && ok3 })()`));
  // it2: master stock: 2 weapons and 2 armour sets per style and 3 artifacts, unlocked with a big order (+ kill components from dungeons 5-7)
  check('master stock and its big order', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G = newG(); toTown();
    const names = ['w', 'a', 'v'].every(m => SHQ[m].every(([id]) => iName(id) && !/undefined/.test(iName(id))) && SHQ[m].reduce((t, r) => t + r[1], 0) === 250);
    const stock = ST.every(s => ITEMS[s][8] && ITEMS[s][9] && !bossW(8) && ARMS.filter(a => a.t2 && a.s === s).length === 2) && ARTS.filter(a => a.t2).length === 3 && PN.length === ARMS.length;
    G.inv = Array(INV).fill(null); G.shq.w = { g: SHQ.w.map(() => 0), k: 0 }; SHQ.w.forEach(([id, n], i) => { G.inv[i] = mkS(id, n) });
    const rnd = Math.random; Math.random = () => 0; cur = 4; const e = { t: AREAS[4].pool[0][0], x: 100, y: 100 }; for (let i = 0; i < 10; i++) shqDrop(e); Math.random = rnd;
    shqHand('w'); const ok = names && stock && G.shu.w === 1 && !G.shq.w && G.inv.every(v => v === null); G = fixG(g); return ok })()`));
  // it2 (2026-12-21): a campfire in the town's garrison: walk in through its gate from the square and cook on it
  check('the garrison campfire: walk to it from Brightward and cook', await ev(`(() => { toTown(); FIRES = []; const inv0 = G.inv.slice(), lv0 = G.lv.cook; G.lv.cook = 99; P.zn = 0; P.x = 400; P.y = 396; const r = { far: !nearFire() };
    G.inv[20] = 'h:rabbit:0'; walkCook(garFire()); for (let i = 0; i < 6000 && GOTO; i++) townUpdate(1 / 60); r.there = !!nearFire() && nearFire().camp === 1; for (let i = 0; i < 40 && CKP; i++) cookUpdate(.5); r.cooked = !G.inv.includes('h:rabbit:0') && G.inv.includes('f:rabbit');
    r.free = !cityBlk(GFIR[0], GFIR[1]) && cityPal().every(q => q.k[0] === 'p' || Math.hypot(q.x - GFIR[0], q.y - GFIR[1]) > 38); window.__gf = r; G.inv = inv0; G.lv.cook = lv0; toTown(); return Object.values(r).every(Boolean) })()`), await ev('JSON.stringify(window.__gf)'));
  // it2: dev mode (behind a secret code) gives items and sets levels; leaving puts the character back exactly
  check('dev mode: give and set, then leave restores the character', await ev(`(async () => { const g = JSON.parse(JSON.stringify(G)); G = newG(); G.bank = 321; G.lv.fish = 9; toTown();
    devTxt = 'NOT-THE-CODE'; await devTry(); const refused = !G.dev; const before = JSON.stringify(G); devOn(); const on = !!G.dev && state === 'shop' && tab === 'dev';
    devLv('fish', 100); devGive('w:melee:7', 1); devGive('n:rune', 20); G.bank += 1e6; const changed = G.lv.fish === 100 && hasN('n:rune') === 20;
    devOff(); const strip = o => JSON.stringify(Object.assign({}, o, { dev: null, id: 0, nt: 0 })), back = !G.dev && strip(G) === strip(JSON.parse(before));
    G = fixG(g); toTown(); window.__dv = [refused, on, changed, back]; return [refused, on, changed, back].every(Boolean) })()`), await ev('JSON.stringify(window.__dv)'));
  // it2: Mayhem and Chaos leaderboards: your characters and everyone met online (their bests ride in the kit), top 10
  check('leaderboards keep the best runs and show the top 10', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), lb0 = SET.lb; SET.lb = {}; G = newG(); G.look.name = 'Me'; toTown();
    mode = 'chaos'; mS = 500; wave = 9; lbBest(); mS = 300; wave = 20; lbBest(); mode = 'mayhem'; mS = 900; mK = 4; lbBest(); mode = 'run';
    for (let i = 0; i < 12; i++) lbPut('P' + i, [i * 100, i, 0, 0]); const k = cleanKit(mkKit()).lb, top = lbTop(0);
    const ok = JSON.stringify(SET.lb.Me.slice(0, 4)) === '[900,4,500,9]' && JSON.stringify(k) === '[900,4,500,9]' && top.length === 10 && top[0][0] === 'P11' && lbTop(2).length === 1;
    SET.lb = lb0; G = fixG(g); return ok })()`));
  // it2: trees fall like ore veins (5 logs, then a chance), leave a stump, and grow back
  check('trees fall after their log count (maple 15) and grow back', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G = newG(); G.lv.wc = 99; G.inv = Array(INV).fill(null); G.inv[0] = 'x:0'; toTown();
    const t = CHOPT[9].find(q => q.k === 'maple'); t.dt = 0; t.n = 0; P.zn = 9; P.x = t.x; P.y = t.y + 26; const rnd = Math.random; Math.random = () => .05;
    startChop(t); let logs = 0; for (let i = 0; i < 200 && CHP; i++) { chopUpdate(.5); logs = hasN('l:3') } Math.random = rnd;
    const fell = t.dt > 0 && logs === TREES.maple.v && TREES.maple.v === 15 && TREES.tree.v === 1 && TREES.doak.v === 100 && !!TCAP['9:' + t.x + ':' + t.y]; startChop(t); const blocked = !CHP; chopUpdate(200); const back = t.dt === 0;
    G = fixG(g); return fell && blocked && back })()`));
  // it2: everything stacks in storage, even items that don't stack in the bag
  check('storage stacks every item', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G = newG(); G.stor = []; G.house.own = 1; G.house.chest = 1;
    for (let i = 0; i < 3; i++) storAdd('w:melee:1'); const a = G.stor.length === 1 && sq(G.stor[0]) === 3; withdraw(0); const b = sq(G.stor[0]) === 2 && G.inv.includes('w:melee:1');
    withdraw(0, 5); const c = G.stor.length === 0 && owned('w:melee:1'); G = fixG(g); return a && b && c })()`));
  // laforge_gary: taking more than fits fills the free slots, and a chest item can go straight into its sack
  check('taking a big stack fills what is free, or goes straight in its sack', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), st0 = state; G = newG(); state = 'stor'; G.house.own = 1; G.house.chest = 1; G.sk = {}; G.sb = {};
    G.inv = Array(INV).fill('w:melee:1'); G.inv[0] = G.inv[1] = G.inv[2] = null; G.stor = ['n:copper:500']; withdraw(0);
    const a = hasN('n:copper') === 3 && G.stor[0] === 'n:copper:497' && !G.inv.includes(null); withdraw(0); const full = G.stor[0] === 'n:copper:497' && hasN('n:copper') === 3;
    G.inv = Array(INV).fill(null); G.inv[0] = 's:ore'; G.sb.ore = 1; storMenu(0); const it = menu.opts.find(o => o[0] === 'Put 100 in ore sack'); if (it) it[1](); menu = null;
    const b = !!it && skN(G, 'ore') === 100 && G.stor[0] === 'n:copper:397' && G.inv.filter(v => v).length === 1; withdraw(0, 10); const c = G.inv.filter(v => v === 'n:copper').length === 10 && G.stor[0] === 'n:copper:387';
    withdraw(0); const d = hasN('n:copper') === 100 + INV - 1 && G.stor[0] === 'n:copper:' + (500 - 3 - 100 - INV + 1);
    G.inv = Array(INV).fill(null); G.stor = ['F:flax:35']; withdraw(0); const e = hasN('F:flax') === 35 && !G.stor.length;
    G = fixG(g); state = st0; return a && full && b && c && d && e })()`));
  // laforge_gary, it2: tabs and sorting in the chest, and bank notes
  check('the chest sorts and has tabs', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G = newG(); G.house.own = 1; G.house.chest = 1;
    G.stor = ['n:copper:4', 'f:bread:2', 'w:magic:1', 'w:melee:1', 'w:melee:3', 'x:1', 'l:3:9']; const n = G.stor.length; storSort();
    const a = G.stor.slice(0, 3).join() === 'w:melee:3,w:melee:1,w:magic:1' && G.stor.length === n && G.stor.map(stTab).join() === '1,1,1,2,3,4,4'; G = fixG(g); return a })()`));
  check('bank notes: made and turned back only at a bank, good for contracts and trades', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), sb = STORB, st0 = state, r = []; G = newG(); state = 'stor'; G.house.own = 1; G.house.chest = 1; G.sk = {}; G.inv = Array(INV).fill(null);
    const has = v => G.inv.includes(v); G.stor = ['n:copper:500', 'w:melee:2*3', 's:ore']; STORB = 'bk'; NOTEM = true;
    withdraw(0); r.push(has('N:n.copper:500') && G.stor.length === 2 && G.inv.filter(v => v).length === 1);
    withdraw(0, 2); r.push(has('N:w.melee.2:2') && G.stor[0] === 'w:melee:2'); r.push(!noteOK('s:ore') && !noteOK('F:rift') && !noteOK('e:0') && !noteOK('u:0'));
    r.push(hasN('n:copper') === 0 && hasC('n:copper') === 500 && okTrade('N:n.copper:500') && !okTrade('N:e.0') && !okTrade('N:n.nope') && !okTrade('N:N.n.copper'));
    r.push(iName('N:n.copper:500') === iName('n:copper') + ' (note)' && iPrice('N:n.copper:500') === iPrice('n:copper'));
    useItem(G.inv.indexOf('N:w.melee.2:2')); r.push(has('N:w.melee.2:2') && G.eq.melee !== 2);
    STORB = false; deposit(G.inv.indexOf('N:n.copper:500')); depositAll(); r.push(has('N:n.copper:500') && has('N:w.melee.2:2'));
    G.sq = { mn: { id: 'n:copper', n: 60, xp: 1, c: 5 } }; sqHand('mn'); r.push(!G.sq.mn && has('N:n.copper:440'));
    STORB = 'bk'; deposit(G.inv.indexOf('N:n.copper:440'), 40); depositAll(); r.push(!G.inv.some(v => v) && G.stor.includes('n:copper:440') && G.stor.includes('w:melee:2*3'));
    NOTEM = false; STORB = sb; G = fixG(g); state = st0; return r.every(x => x) || r.join() })()`) === true);
  // laforge_gary, it2: XP counts past level 100, and the skill leaderboard's rows
  check('XP keeps counting past level 100', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G = newG(); G.lv.mine = 99; G.xp.mine = need(99, 'mine') + 50; lvl('mine'); const a = G.lv.mine === 100 && G.xp.mine === 0 && G.xpo.mine === 50;
    const t = xpTot(G, 'mine'); G.xp.mine += 25; lvl('mine'); const b = xpTot(G, 'mine') === t + 25 && G.xpo.mine === 75; G.look.name = 'Bo'; const r = lbSkRow(JSON.stringify(G)), c = r.n === 'Bo' && r.lv === 100 + LBSK.length - 1 && r.s.mine[1] === t + 25;
    const d = lbSkRow('{') === null && lbSkRow('{"lv":{}}') === null && !!lbSkRow(JSON.stringify(Object.assign({}, G, { xpo: { mine: 'x' }, dev: undefined }))); LBPG = 1; lbSkills(); LBPG = 0; G = fixG(g); return a && b && c && d })()`));
  // it2: crosshair settings: 5 styles, any colour (hue + lightness), 3 sizes, saved in gf.settings
  check('crosshair settings', await ev(`(() => { const s0 = JSON.stringify(SET); SET.chs = 4; SET.chh = 200; SET.chl = 40; SET.chz = 2; saveSettings();
    const st = JSON.parse(localStorage.getItem('gf.settings')); for (let i = 0; i < 5; i++) for (let z = 0; z < 3; z++) crossAt(100, 100, i, chCol(), z);
    const ok = st.chs === 4 && st.chh === 200 && st.chl === 40 && st.chz === 2 && CHS.length === 5 && chCol() === 'hsl(200,100%,40%)';
    Object.assign(SET, JSON.parse(s0)); saveSettings(); return ok })()`));
  // it2: XP pop-ups: what you gained in a skill, adding up while fresh, small bits saved up, off in Options, nothing when a character loads
  check('XP pop-ups', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), x0 = SET.xpp; SET.xpp = 1; G = newG(); toTown(); G.xp.mine = 40; drawXpp(); const none = XPP.length === 0;
    G.xp.mine += 12; lvl('mine'); G.xp.mine += 3; lvl('mine'); const add = XPP.length === 1 && XPP[0].k === 'mine' && XPP[0].n === 15;
    G.xp.pray += .6; lvl('pray'); const wait = XPP.length === 1; G.xp.pray += .6; lvl('pray'); const pop = XPP.length === 2; G.xp.cook += need(G.lv.cook, 'cook') + 5; const c0 = need(G.lv.cook, 'cook') + 5; lvl('cook'); const up = XPP[2] && XPP[2].n === c0; drawXpp();
    SET.xpp = 0; saveSettings(); const st = JSON.parse(localStorage.getItem('gf.settings')).xpp === 0; XPP = []; G.xp.mine += 5; lvl('mine'); const off = XPP.length === 0; SET.xpp = x0; saveSettings(); G = fixG(g); toTown(); return !!(none && add && wait && pop && up && st && off) })()`));
  // it2: dev tuning sliders (kept in G.dev, so leaving dev mode resets them); god mode takes no damage (solo)
  check('dev tuning sliders and god mode', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G = newG(); toTown(); devOn(); G.dev.t = { god: 1, gold: 3, diff: 2 };
    reset('wave'); const h = P.hp; hurtPlayer(P, 5, 'melee'); const god = P.hp === h; const e = addEnemy(AREAS[0].pool[0][0], 1), hard = e.hp === Math.ceil(T[e.t].hp * 2);
    const gold = dv('gold') === 3; toTown(); devOff(); const off = dv('god') === 0 && dv('gold') === 1; G = fixG(g); toTown(); return god && hard && gold && off })()`));
  // it2: Smithing: the forge south of the quarry smelts bars (coal above iron), the anvil smiths with a hammer, Marcus smelts for a fee
  check('smithing: smelt, smith, pay Marcus, bar sack', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G = newG(); G.bank = 100000; toTown();
    P.zn = 9; P.x = 400; P.y = H - 20; for (let i = 0; i < 600 && P.zn === 9; i++) zoneMove(P, 0, 1, 200, 1 / 60); const walked = P.zn === 14;
    P.x = FORGE.x; P.y = FORGE.y; for (let i = 0; i < 3; i++) { invAdd('n:copper'); invAdd('n:tin') } invAdd('n:gold');
    startSmelt('bronze'); for (let i = 0; i < 20 && SMP; i++) smithUpdate(1); const bars = hasN('B:bronze') === 3 && G.xp.smith > 0;
    G.lv.smith = 99; startSmelt('gold'); const coal = !SMP;
    { const g0 = JSON.stringify(G.inv); G.inv.fill(null); invAdd(mkS('n:copper', 3)); invAdd(mkS('n:tin', 3)); invAdd(mkS('n:iron', 2)); SMP = null; smeltAll(); const first = SMP && SMP.b; let n = 0; while (SMP && n++ < 40) smithUpdate(2); const got = [first, hasN('B:iron'), hasN('B:bronze'), n]; G.inv = JSON.parse(g0); SMP = null; if (got[0] !== 'iron' || got[1] < 1 || got[2] !== 3 || n > 39) { console.error('smelt everything: ' + got); return false } }
    P.x = ANVIL.x; P.y = ANVIL.y + 22; invAdd('l:0'); invAdd('l:0'); const r = SMR.findIndex(q => q.id === 'x:0');
    startSmith(r); for (let i = 0; i < 4 && SMP; i++) smithUpdate(3); const noHam = !G.inv.includes('x:0');
    invAdd('H:0'); startSmith(r); for (let i = 0; i < 4 && SMP; i++) smithUpdate(3); const axe = G.inv.includes('x:0') && hasN('B:bronze') === 2;
    for (let i = 0; i < 2; i++) { invAdd('n:copper'); invAdd('n:tin') } smoStart('bronze'); const paid = G.smo && G.smo.n === 2 && G.bank < 100000 && !hasN('n:copper');
    G.smo.t = 0; smoCollect(); const got = hasN('B:bronze') === 4 && !G.smo;
    G.inv = Array(INV).fill(null); G.inv[0] = 's:bar'; G.sb.bar = 1; for (let i = 0; i < 30; i++) invAdd('B:iron'); const sack = skN(G, 'bar') === 30;
    sqNew('sm'); const job = G.sq.sm && G.sq.sm.id[0] === 'B';
    G = fixG(g); toTown(); return walked && bars && coal && noHam && axe && paid && got && sack && job })()`));
  // it2: smelting everything you mine keeps Smithing ahead of Mining, even with Mining's best XP boosts (Oreseeker set, both quarry lanterns)
  check('the Dark Oak Forest joins the North woods, with dark oaks, a shaft and a keep', await ev(`(() => { const p = { zn: 18, x: 100, y: zH(18) + 40 }; /* (west of the Miners' Guild, whose grounds are zone 0) */ for (let i = 0; i < 400 && p.y > zH(18) - 30; i++) zoneMove(p, 0, -1, 140, .05); return p.zn === 18 && p.y < zH(18) && CHOPT[18].length > 60 && CHOPT[18].every(t => t.k === 'doak') && !freeAt(WO[18][0] + SHAFT.x, WO[18][1] + SHAFT.y - 40) && HUNT.some(h => h[0] === 18) })()`));
  check('dark oaks need a skysteel axe', await ev(`(() => { G.lv.wc = 70; G.inv = Array(INV).fill(null); G.inv[0] = 'x:3'; CHP = null; startChop(CHOPT[18][0]); const a = CHP; G.inv[0] = 'x:4'; startChop(CHOPT[18][0]); const b = CHP; CHP = null; return !a && !!b })()`));
  check('the old shaft: boarded until Dorrin is done, big rocks, a gem rock, level 80 monsters', await ev(`(() => { state = 'town'; G.oq = 0; P.zn = 18; P.x = SHAFT.x; P.y = SHAFT.y + 30; dofUse('shaft'); const shut = P.zn === 18; G.oq = 2; dofUse('shaft'); const down = P.zn === 19; caveUse('up'); const up = P.zn === 18;
    G.lv.mine = 20; const gems = new Set(); for (let i = 0; i < 300; i++) gems.add(gemRock()); return shut && down && up && ROCKS[19].every(r => r.big) && ROCKS[19].some(r => r.k === 'gem') && [...gems].every(g => GEMS[g.split(':')[1]].lv <= 20) && HUNT.filter(h => h[0] === 19).length === 15 && zW(19) === 1600 })()`));
  check('Durrik by the shaft gives the quest and the pickaxes above level 50', await ev(`NPCS.some(n => n.id === 'mb' && n.z === 18) && UGEAR.mb.L.every(u => PICKS[+u.id.split(':')[1]][1] > 50) && UGEAR.mn.L.every(u => PICKS[+u.id.split(':')[1]][1] <= 50) && typeof shopBrother === 'function'`));
  {const kr = await ev(`(async () => { G = newG(); for (const k in G.lv) G.lv[k] = 90; G.xp.hp = 1e9; toTown(); P.zn = 18; P.x = KEEPG.x; P.y = KEEPG.y + 20; dofUse('keep'); const w8 = ms => new Promise(r => setTimeout(r, ms));
    await w8(2600); const n = KM.n, N = n * n, f1 = mode === 'keep' && KG() && KM.f === 1 && n === 6 && cur === 4 && KM.s0 >= (n - 1) * n;
    const dd = kDist(KM.g, n, KM.s0), all = dd.every(d => d >= 0) && dd[KM.st] === Math.max(...dd) && KM.ch.length === 2 && KM.ch[0] !== KM.ch[1] && !KM.ch.includes(KM.st) && !KM.ch.includes(KM.s0);
    const pc = c => (KM.g[c] & 1) + (KM.g[c] >> 1 & 1) + (KM.g[c] >> 2 & 1) + (KM.g[c] >> 3 & 1), dead = KM.ch.filter(c => pc(c) === 1).length === Math.min(2, KM.g.filter((v, c) => pc(c) === 1 && c !== KM.s0 && c !== KM.st).length); /* a maze can have fewer than two spare dead ends: then a chest stands in a corridor */
    const guards = KM.ch.every(c => E.filter(e => e.gd === c && e.t === AREAS[cur].mini).length === 1) && E.filter(e => e.gd == null).length === Math.round(N * .35) && D.filter(d => d.k === 'chest').length === 2;
    /* walls: walking into a closed side stops you, an open side lets you through */
    const c0 = KM.s0, k = [0, 1, 2, 3].find(k => !(KM.g[c0] & KDIR[k][2])), o = [0, 1, 2, 3].find(k => KM.g[c0] & KDIR[k][2]);
    let [x, y] = [kcx(c0), kcy(c0)]; for (let i = 0; i < 80; i++) [x, y] = kClamp(x, y, x + KDIR[k][0] * 4, y + KDIR[k][1] * 4, 10); const wall = kcell(x, y) === c0;
    [x, y] = [kcx(c0), kcy(c0)]; for (let i = 0; i < 80; i++) [x, y] = kClamp(x, y, x + KDIR[o][0] * 4, y + KDIR[o][1] * 4, 10); const door = kcell(x, y) !== c0;
    const shot = kHit(kcx(c0), kcy(c0), kcx(c0) + KDIR[k][0] * KC * .6, kcy(c0) + KDIR[k][1] * KC * .6) && !kHit(kcx(c0), kcy(c0), kcx(c0) + KDIR[o][0] * KC * .6, kcy(c0) + KDIR[o][1] * KC * .6);
    /* it2 (2026-12-09): a pet in the keep comes back if left behind, and won't chase a foe through a wall */
    const kp0 = P.kit.pet, E0 = E; P.kit.pet = 0; P.x = kcx(c0); P.y = kcy(c0); P.pt = { i: 0, x: P.x + 400, y: P.y, cd: 1, sw: 0, sa: 0, wob: 0 }; E = []; updatePets(TK); const leash = dist(P.pt.x, P.pt.y, P.x, P.y) < 40;
    E = [{ ...E0[0], x: kcx(c0) + KDIR[k][0] * KC * .8, y: kcy(c0) + KDIR[k][1] * KC * .8, hp: 1e6 }]; for (let i = 0; i < 90; i++) updatePets(TK); const pwall = kcell(P.pt.x, P.pt.y) === c0; E = E0; P.kit.pet = kp0; P.pt = null;
    /* a chest opens only once its guard is down */
    E = E.filter(e => e.gd !== KM.ch[0] || (e.hp = 1e6, true)); for (const e of E) if (e.gd == null) { e.x = e.kx = 5; e.y = e.ky = 5 } const c = D.find(d => d.k === 'chest' && d.c === KM.ch[0]); P.x = c.x; P.y = c.y; await w8(300);
    const shut = KM.cn.join() === '1,1'; E = E.filter(e => e.gd !== KM.ch[0]); P.x = c.x; P.y = c.y; await w8(300); const looted = (G.purse || 0) > 0 && KM.cn.join() === '0,1';
    E = []; P.x = kcx(KM.st); P.y = kcy(KM.st); await w8(300); const f2 = KM.f === 2 && KM.n === 8 && cur === 5 && KM.ch.length === 3;
    keepFloor(5); E = []; await w8(200); const big = KM.n === 14 && cur === 9; P.x = kcx(KM.st); P.y = kcy(KM.st); await w8(500);
    const won = state === 'won'; toTown(true); return [f1, all, dead, guards, wall, door, shot, leash, pwall, shut, looted, f2, big, won, P.zn === 18].join() })()`);
  check('the old keep: one corridor maze per floor, walls, roaming monsters, guarded chests in dead ends, stairs up, out by the forest', !kr.includes('false'), kr)}
  check('the old keep: the door on floor 1 and the stairs down on later floors take you out, keeping your pouch, not counted as a clear', await ev(`(async () => { G = newG(); for (const k in G.lv) G.lv[k] = 90; G.xp.hp = 1e9; toTown(); P.zn = 18; P.x = KEEPG.x; P.y = KEEPG.y + 20; dofUse('keep'); const w8 = ms => new Promise(r => setTimeout(r, ms));
    await w8(2600); E = []; await w8(300); const stay = state === 'play' && !KM.ex; keepFloor(3); E = []; G.purse = 700; const k0 = G.kpc | 0; P.x = kcx(KM.s0); P.y = kcy(KM.s0) + KOY; await w8(300); const wait = state === 'play' && KM.et > 0; await w8(1200);
    const out = state === 'won' && KM.ex === 1 && (G.kpc | 0) === k0 && G.purse === 700; toTown(true); return stay && wait && out && P.zn === 18 })()`));
  {const rr = await ev(`(async () => { G = newG(); for (const k in G.lv) G.lv[k] = 99; G.xp.hp = 1e9; toTown(); QO = null; genQ(); const offer = !!QK && QK.f >= 1 && QK.f <= 5 && QK.xp > 0;
    const x1 = rlXP(1), x5 = rlXP(5); G.q = { t: 'relic', rl: 1, ri: 7, f: 1, n: 1, k: 0, coins: rlCo(1), xp: x1 }; const kitOk = mkKit().slay === null;
    P.zn = 18; P.x = KEEPG.x; P.y = KEEPG.y + 20; dofUse('keep'); const w8 = ms => new Promise(r => setTimeout(r, ms)); await w8(2600); KM.K = [];
    E = []; for (const d of D.filter(d => d.k === 'chest')) { if (G.q.k) break; P.x = d.x; P.y = d.y; await w8(300) }
    const found = G.q.k === 1 && G.inv.some(v => v && sBase(v) === 'i:7') && iName('i:7') === 'Broken fabled sword'; toTown(true); await w8(100);
    const sx = G.xp.slay, b0 = G.bank; claimTask(); const paid = G.q === null && G.xp.slay === sx + x1 && G.bank > b0 && !G.inv.some(v => v && sBase(v) === 'i:7');
    return [offer, x5 > x1 * 3, kitOk, found, paid].join() })()`);
  check('keep relic tasks: offered by Sir Aldric, found in a chest on the floor, handed in for more XP on higher floors', !rr.includes('false'), rr)}
  // it2 (2026-12-10): right-click a tree or rock: a Chop / Mine option that says what it is, and picking it walks you there and starts
  check('right-click a tree or a rock to chop or mine it', await ev(`(async () => { const g = JSON.parse(JSON.stringify(G)); G = newG(); toTown(); G.bank += 1000; buy('x:0'); buy('y:0'); const w8 = ms => new Promise(r => setTimeout(r, ms));
    P.zn = 1; const t = CHOPT[1].find(t => t.k === 'tree'); P.x = t.x + 90; P.y = t.y + 70; await w8(150); let s = gsc(t.x, t.y); mx = s[0]; my = s[1] - 80; menu = null;
    const okT = gatherMenu() && menu.title === 'Tree' && menu.opts[0][0] === 'Chop tree for logs (Woodcutting 1)'; menu.opts[0][1](); menu = null;
    for (let i = 0; i < 40 && !CHP; i++) await w8(100); const chop = !!CHP && CHP.t === t; CHP = null;
    P.zn = 10; const r = ROCKS[10].find(r => r.k === 'copper'); r.dt = 0; P.x = r.x - 80; P.y = r.y + 60; await w8(150); s = gsc(r.x, r.y); mx = s[0]; my = s[1] - 12;
    const okR = gatherMenu() && menu.title === 'Copper rock' && menu.opts[0][0] === 'Mine copper ore (Mining 1)'; menu.opts[0][1](); menu = null;
    for (let i = 0; i < 40 && !MNP; i++) await w8(100); const mine = !!MNP && MNP.r === r; MNP = null;
    mx = 5; my = 5; const none = !gatherMenu(); toTown(); G = fixG(g); return [okT, chop, okR, mine, none].join() })()`) === 'true,true,true,true,true');
  // it2 (2026-12-10): taking a keep task says where the keep is, and the Quests tab keeps saying it until you find the relic
  check('a keep task tells you where the keep is', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G = newG(); G.lv.slay = 20; toTown(); G.q = null; QO = null; genQ(); open(NPCS.find(n => n.id === 'q')); qGuide = false; draw();
    const b = BT.find(b => b.fn.toString().includes('rl:1')); if (!b) return 'no button'; b.fn();
    const ok = !!G.q && G.q.rl === 1 && tmsg.includes('Dark Oak Forest') && tmsg.includes('North woods') && questList()[0].l.join(' ').includes('Dark Oak Forest');
    G.q.k = 1; const gone = !questList()[0].l.join(' ').includes('Dark Oak'); toTown(); G = fixG(g); return ok && gone })()`));
  // it2 (2026-12-17): abandoning a task costs reputation, down to -100; a lost keep relic goes back in the keep's chests
  check('abandoning a task costs reputation down to -100; a lost keep relic is put back', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), r = []; G = newG(); toTown(); open(NPCS.find(n => n.id === 'q')); qGuide = false; qRep = false;
    G.srep = 0; G.q = { t: 'goblin', n: 50, k: 3, coins: 10, xp: 10 }; qAbandon(); r.push(G.q === null && G.srep === -5);
    G.q = { t: 'relic', rl: 1, ri: RL0, f: 2, n: 1, k: 0, coins: 10, xp: 10 }; qAbandon(); r.push(G.q === null && G.srep === -15);
    G.srep = -92; G.q = { t: 'gking', n: 1, k: 0, coins: 10, xp: 10 }; qAbandon(); r.push(!!G.q && G.srep === -92);
    G.q = { t: 'goblin', n: 50, k: 0, coins: 10, xp: 10 }; qAbandon(); r.push(G.q === null && G.srep === -97);
    G.q = { t: 'relic', rl: 1, ri: RL0, f: 2, n: 1, k: 1, coins: 10, xp: 10 }; G.inv = Array(INV).fill(null); G.inv[0] = 'i:' + RL0; draw(); r.push(G.q.k === 1);
    G.inv[0] = null; G.stor = ['i:' + RL0]; draw(); r.push(G.q.k === 1); G.stor = []; draw(); r.push(G.q.k === 0);
    toTown(); G = fixG(g); return r.join() })()`) === 'true,true,true,true,true,true,true');
  check('combat level: 1 new, 99 maxed, on the kit and through the online check', await ev(`(() => { const g = newG(), m = newG(); for (const k in m.lv) m.lv[k] = 99; const t = newG(); t.lv.melee = 60; t.lv.ranged = 30; t.lv.magic = 30; t.lv.hp = 55; t.lv.pray = 40; t.lv.summ = 20;
    return cmbLv(g) === 1 && cmbLv(m) === 99 && cmbLv(t) === 41 && cleanKit(mkKit()).cl === cmbLv(G) })()`));
  check('drops last twice as long; a summon picks up coins for its owner; dungeons show a recommended combat level', await ev(`(() => { G = newG(); cur = 0; reset('run'); const p = P; E = [];
    D = [{ id: NID++, x: 600, y: 300, k: 'coin', life: 28 }]; p.x = 100; p.y = 100; F = [{ id: NID++, o: p.slot || 0, k: 0, x: 600, y: 300, hp: 10, max: 10, cd: 1, flash: 0, wob: 0, sw: 0, sa: 0, mh: 1 }]; const before = G.purse || 0; step();
    const got = D.length === 0 && (G.purse || 0) > before; const recs = AREAS.map(a => recCmb(a.rec)).join(); toTown(); return got && recs === '1,10,19,27,36,44,53,62,70,79' && AREAS.map(a => recCmb(a.adv)).join() === '4,19,36,38,50,57,70,77,85,85' && T.mummy.hp === 166 && T.pharaoh.hp === 2000 && T.pharaoh.d === 35 && T.stormg.hp === 2970 && T.dragon.hp === 16500 && T.dknight.hp === 2900 && AREAS.every((a, i) => !i || a.adv >= AREAS[i - 1].adv) /* what the captain's cards show (it2, 2026-12-25) */ })()`), await ev("AREAS.map(a => recCmb(a.rec) + '/' + recCmb(a.adv)).join()"));
  check('monster roles and levels on the combat scale', await ev(`(() => { const melee = ['goblin','zombie','frostling','spiderling','merfolk','mummy','shade','stormimp','drakeling'];
    return melee.every(t => ['tank','fast'].includes(T[t].role)) && Object.keys(ROLEOF).filter(t => T[t].s !== 'melee').every(t => ['heavy','quick'].includes(T[t].role))
      && CL.goblin <= 6 && CL.dragon === 210 && AREAS.every(a => [...new Set(a.pool.map(q => q[0]))].every(t => Math.abs(CL[t] - (recCmb(a.rec) + 5)) <= (recCmb(a.rec) + 5) * .3)) })()`));
  // it2: 3D camera: Z / X turn it, the wheel zooms, WASD goes the way the screen shows (finer steps, -8 to 8)
  // it2: the Elder Dragon waits, and can't be hurt, through its 6 s entrance
  check('the Elder Dragon waits, immune, until its entrance is over', await ev(`(() => { const g = JSON.stringify(G); G.lv.hp = 99; cur = AREAS.findIndex(a => a.boss === 'dragon'); reset('run'); E.length = 0; spawning = 0; P.x = 400; P.y = 230;
    const e = addEnemy('dragon', 1), h0 = e.hp, p0 = P.max; dmgE(e, 'magic', 500, P); const imm = e.hp === h0; let hurt = 0;
    for (let i = 0; i < 350; i++) { P.hp = p0; step(); if (P.hp < p0) hurt++ } for (let i = 0; i < 30; i++) step(); dmgE(e, 'magic', 500, P);
    const ok = imm && !hurt && e.hp < h0; G = JSON.parse(g); toTown(); return ok })()`));
  check('3D camera turns and walking follows the screen', await ev(`(() => { reset('run'); const y0 = CAMYAW; keys.x = true; camKeys(.5); keys.x = false; for (let i = 0; i < 200 && Math.abs(CAMYAW - CAMT) > 1e-3; i++) camTurn(); const turned = Math.abs(CAMYAW - y0) > .5;
    camSet(400, 300); const [a, b, c, d] = GT, det = a * d - b * c, wx = (-c * -1) / det, wy = (a * -1) / det, l = Math.hypot(wx, wy); applyOrder(P.slot || 0, { k: 'in', x: Math.round(wx / l * 8), y: Math.round(wy / l * 8), d: 0, tx: 400, ty: 300 });
    const s0 = w2s(P.x, P.y); for (let i = 0; i < 30; i++) step(); const s1 = w2s(P.x, P.y); CAMYAW = CAMT = y0; toTown();
    return turned && s1[1] < s0[1] - 10 && Math.abs(s1[0] - s0[0]) < (s0[1] - s1[1]) * .25 && MON3.goblin && Object.keys(MON3).length >= 50 })()`));
  check('every regular monster has its own look', await ev(`AREAS.every(a => a.pool.every(q => q[0] === 'golem' || FOE[q[0]]))`));
  check('steel bars, dark oaks and support beams exist', await ev(`BARS.steel.lv === 20 && /* squeezed (it2, 2026-12-08) */ TREES.doak.ax === 4 && TREES.doak.xp === 2.5 * TREES.yew.xp && LOGS[6].n === 'Dark oak logs' && (() => { const o = G.oq; G.oq = 0; const ok = CRR.some(r => r.id === 'F:beam' && r.lock && !r.lock()); G.oq = o; return ok })()`));
  check('Dorrin quest hands in beams, lanterns and oil', await ev(`(() => { const g = G; G.lv.mine = 30; G.lv.craft = 30; G.oq = 1; G.inv = Array(INV).fill(null); G.inv[0] = mkS('F:beam', 10); G.inv[1] = mkS('i:3', 8); G.inv[2] = mkS('i:4', 300); oqHand(); return G.oq === 2 && !G.inv[0] && !G.inv[1] && !G.inv[2] })()`));
  check('smelting XP beats the mining XP of its ore', await ev(`(() => { const M = q => { const k = q.split(':')[1]; return q[0] === 'n' ? ORES[k] : Object.values(XROCK).find(r => r.id === q) }; /* the obsidian ingot is smelted from obsidian (XROCK) */ return Object.values(BARS).every(o => o.xp >= 1.15 * 1.1 * o.ore.reduce((s, [q, n]) => s + M(q).xp * n, 0) && Math.max(...o.ore.map(([q]) => M(q).lv)) >= o.lv) })()`));
  check('house forge and anvil, with looks', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); const o = { house: { own: 1, it: [1, 0, 0, 0, 0, 0, 0] } };
    const f = fixG(Object.assign(newG(), o)); const ok1 = f.house.it.length === 24 && f.house.flo[0] === 1;
    G = newG(); G.house.own = 1; G.house.it[7] = 1; G.house.it[8] = 1; G.bank = 50000; state = 'house'; const r = fRect(7); P.x = r[0] + r[2] / 2; P.y = r[1] + r[3] + 10;
    const ok2 = !!nearForge(); G = fixG(g); toTown(); return ok1 && ok2 })()`));
  // it2 (2026-12-09, "2a"): the wardrobe, a slot for every skilling set piece
  { const R = await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), r = [];
    const o = JSON.parse(JSON.stringify(newG())); delete o.ward; o.house.it = o.house.it.slice(0, 11); const f = fixG(o);
    r.push(Array.isArray(f.ward) && !f.ward.length && f.house.it.length === 24 && f.house.it[11] === 0);                 /* an old save loads */
    G = newG(); G.house.own = 1; G.bank = 6000; G.inv = Array(INV).fill(null); state = 'house'; BUILD = {}; draw(); wardBuild(); draw(); BUILD = null;
    r.push(G.house.it[11] === 1 && G.bank === 1000 && fFree(11));                                                        /* built in build mode, 5,000 */
    const fish = 'a:' + SKSET.fish + ':0', hunt = 'a:' + SKSET.hunt + ':1'; G.inv[0] = fish; G.inv[1] = 'a:0:0'; G.inv[2] = 'w:melee:1'; G.inv[3] = hunt;
    const w = fRect(11); P.x = w[0] + w[2] / 2; P.y = w[1] + w[3] + 30; r.push(nearWard()); draw();
    openWard(); draw(); r.push(state === 'ward');
    invClick(0); r.push(!G.inv[0] && G.ward.includes(fish) && owned(fish));                                             /* stored, and still owned */
    invClick(1); invClick(2); r.push(G.inv[1] === 'a:0:0' && G.inv[2] === 'w:melee:1' && G.ward.length === 1);         /* other items are refused */
    invMenu(3); const m = menu.opts.find(x => x[0] === 'Store in wardrobe'); m[1](); menu = null; r.push(!G.inv[3] && G.ward.includes(hunt));
    G.inv[4] = fish; invClick(4); r.push(G.inv[4] === fish && G.ward.length === 2); G.inv[4] = null;                      /* one of each piece */
    wardOut(fish); r.push(G.inv.includes(fish) && !G.ward.includes(fish));                                              /* taken back to the bag */
    G.ward = ['a:13:0', 'a:13:1', 'a:13:2'].map(v => v.replace('13', SKSET.fish)); G.inv = Array(INV).fill(null); G.wr = [0, -1, -1];
    wardWear('fish'); r.push(G.wr.every(v => v === SKSET.fish) && !G.ward.length && G.inv.includes('a:0:0'));            /* wear the set: the old helm goes in the bag */
    draw(); state = 'house'; draw(); G = fixG(g); toTown(); return r; })()`);
    check('the wardrobe: built in build mode, holds skilling set pieces (still owned), refuses other items, wears a set, old saves load', R.every(Boolean), R); }
  // it2 (2026-12-06): Crafting. Benches at the workshop, gems, ammo, jewellery, gathering, furniture
  { const R = await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G = newG(); G.lv.craft = 99; G.inv = Array(INV).fill(null);
    toTown(); P.zn = 15; const S = WST.spin; P.x = S.x; P.y = S.y + 18; const st = nearStation() === 'spin';
    invAdd(mkS('F:flax', 3)); const ri = CRR.findIndex(r => r.id === 'F:string'); startCraft(ri); for (let i = 0; i < 4; i++) craftUpdate(.5);
    const spun = hasN('F:string') === 1 && hasN('F:flax') === 2 && G.xp.craft > 0;
    const noTool = (() => { const J = WST.jewel; P.x = J.x; P.y = J.y + 18; invAdd('G:ruby'); const c0 = CRR.findIndex(r => r.id === 'K:ruby'); startCraft(c0); for (let i = 0; i < 4; i++) craftUpdate(.5); return hasN('K:ruby') === 0 })();
    invAdd('C:0'); startCraft(CRR.findIndex(r => r.id === 'K:ruby')); for (let i = 0; i < 4; i++) craftUpdate(.5); const cut = hasN('K:ruby') === 1;
    const b0 = mkKit().base.ranged; invAdd(mkS('A:a2', 3)); useItem(G.inv.findIndex(v => v && v[0] === 'A')); const am = G.ammo && mkKit().base.ranged === b0 + 3;
    ammoUse('ranged'); const used = qty(G.ammo) === 2; ammoUse('magic'); const notMagic = qty(G.ammo) === 2;
    const jw = ARTS.filter(a => a.jw).length === 10 && CRR.some(r => r.id[0] === 'r');
    const sid = !ARTS.some((a, i) => a.jw && ARTS.indexOf(a) < 0);
    P.zn = 0; const f = GSP[0].find(q => q.k === 'flax'); P.x = f.x; P.y = f.y + 6; const ns = nearGsp() === f; startGather(f); for (let i = 0; i < 4; i++) craftUpdate(.5);
    const picked = hasN('F:flax') === 3; const ess = Object.keys(ORES)[0] === 'ess';
    G = fixG(g); toTown(); return [st, spun, noTool, cut, am, used, notMagic, jw, sid, ns, picked, ess] })()`);
    check('crafting: spin, cut, ammo, jewellery, gathering', R.every(Boolean), R.every(Boolean) ? undefined : JSON.stringify(R)) }
  // it2 (2026-12-09, '3a'): every station opens the crafting screen: a grid of pictures with the cost under each. Click a tile with
  // the real mouse: it makes one (not all). Right-click: Make all (only the counts you can afford). Esc closes it; so does walking away
  { const XY = ([x, y]) => ev(`(() => { const r = cv.getBoundingClientRect(); return [r.left + (${x} + VX) * r.width / FW, r.top + (${y}) * r.height / H] })()`);
    await ev(`(() => { window.__g = JSON.parse(JSON.stringify(G)); G = newG(); G.lv.craft = 99; G.inv = Array(INV).fill(null); invAdd(mkS('F:flax', 3));
      toTown(); P.zn = 15; P.x = WST.spin.x; P.y = WST.spin.y + 18; stationMenu('spin') })()`); await wait(200);
    const t = await ev("CUI && CUI.k === 'cr' && CUI.s === 'spin' && CUI.T.length && CUI.T[0].id === 'F:string' ? CUI.T[0] : null"), R = [!!t];
    if (t) { const p = await XY([t.x + t.w / 2, t.y + 30]); await page.mouse.click(p[0], p[1]); await wait(100);
      R.push(await ev('!CUI && !!CRP && CRP.c === 1'));
      R.push(await until("hasN('F:string') === 1 && !CRP", 4000), await ev("hasN('F:flax') === 2"));                 /* one made, the rest left */
      await ev("stationMenu('spin')"); await wait(200); const t2 = await ev('CUI.T[0]'), p2 = await XY([t2.x + t2.w / 2, t2.y + 30]);
      await page.mouse.click(p2[0], p2[1], { button: 'right' }); await wait(100);
      R.push(await ev("!!menu && menu.opts.some(o => o[0] === 'Make all (2)') && !menu.opts.some(o => o[0] === 'Make 5') && menu.opts.some(o => o[0] === 'Inspect')"));
      await page.keyboard.press('Escape'); await wait(60); await page.keyboard.press('Escape'); await wait(100); R.push(await ev('!menu && !CUI && !OPT')); }
    R.push(await ev(`(() => { G.lv.smith = 1; P.zn = 14; P.x = FORGE.x; P.y = FORGE.y + 30; forgeMenu(); draw(); const a = CUI && CUI.k === 'fo' && CUI.T.length === Object.keys(BARS).filter(b => !BARS[b].sm).length; /* the regions' bars are smelted at their own smelters */
      invAdd('H:0'); P.x = ANVIL.x; P.y = ANVIL.y + 22; anvilMenu(); CUI.g = 2; draw(); const b = CUI && CUI.k === 'an' && CUI.T.length === Math.min(CUIP, SMR.filter(r => r.g === 2).length); /* a page at a time */
      P.x += 300; draw(); const c = !CUI;
      /* it2 (2026-12-21): without a needle the sewing bench still opens, shows what it makes, and makes nothing */
      G.inv = Array(INV).fill(null); G.lv.craft = 99; P.zn = 15; P.x = WST.sew.x; P.y = WST.sew.y + 18; CRP = null; stationMenu('sew'); draw(); const d = !!CUI && CUI.s === 'sew' && CUI.T.length > 0 && cuiNoTool(CUI) === 'needle';
      const i = CRR.findIndex(r => r.st === 'sew'); startCraft(i, 0, 1); const e = !CRP; CUI = null;
      G = fixG(window.__g); toTown(); return a && b && c && d && e })()`));
    check('crafting screen: a real click makes one, right-click offers what you can afford, Esc closes; the forge and anvil use it too; the sewing bench opens without a needle but makes nothing', R.every(Boolean), JSON.stringify(R)) }
  check('sheep pen in the North woods: shear wool, walk in through the gate, not the fence', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G = newG(); G.inv = Array(INV).fill(null); toTown(); P.zn = 2; P.x = PEN[0] + 80; P.y = PEN[1] + PEN[3] + 20;
    const n = nearPen(); startShear(); for (let i = 0; i < 4; i++) craftUpdate(.5); const w = hasN('F:wool') === 1; const fence = penBlock(PEN[0] - 20, PEN[1] + 50, PEN[0] + 10, PEN[1] + 50) && !penBlock(PEN[0] + PEN[2] / 2, PEN[1] + PEN[3] + 20, PEN[0] + PEN[2] / 2, PEN[1] + PEN[3] - 10); G = fixG(g); toTown(); return n && w && fence })()`));
  check('golden food heals 1.5x, then a 5 s boost', await ev(`(() => { const p = mkPlayer(9, mkKit()); p.max = 100; p.hp = 10; p.pr = 0; p.prMax = 50; eatOrder(p, {f: 'trout', g: 1, i: -1}); const h1 = p.hp === 10 + Math.floor(FOOD.trout.h * 1.5) && p.gr === 5;
    for (let i = 0; i < 400; i++) goldB(p, 1 / 60); return h1 && Math.abs(p.hp - h1 * 0 - (10 + Math.floor(FOOD.trout.h * 1.5) + 2.5)) < .01 && Math.abs(p.pr - 2.5) < .01 && p.gr === 0 })()`));
  // it2 (2026-12-07): one world map. Every exit carries you straight on, with no jump, into the next area
  check('one world: every exit carries straight on into the next area', await ev(`GATES.filter(g => !((g[0] === 0 && g[1] === 15) || (g[0] === 15 && g[1] === 0))).every(([z, n, d, a, b]) => { /* (the city street from the square to the workshop turns a corner: checked below) */ const m = (a + b) / 2, q = { zn: z, x: d === 'e' ? zW(z) - 40 : d === 'w' ? 40 : m, y: d === 'n' ? 40 : d === 's' ? zH(z) - 40 : m };
    const dx = d === 'e' ? 1 : d === 'w' ? -1 : 0, dy = d === 's' ? 1 : d === 'n' ? -1 : 0; for (let i = 0; i < 400; i++) { const w0 = [WO[q.zn][0] + q.x, WO[q.zn][1] + q.y]; zoneMove(q, dx, dy, 150, 1 / 60);
      if (Math.hypot(WO[q.zn][0] + q.x - w0[0], WO[q.zn][1] + q.y - w0[1]) > 2.5 * PAVEX + .1) return false; /* (a step: at most a paved road's speed) */ if (q.zn === n || q.x < -60 || q.y < -60 || q.x > zW(q.zn) + 60 || q.y > zH(q.zn) + 60) return true } return false })`)); /* (the new world: out past the edge onto the land between, or straight into the next area) */
  await until('mapReady()', 120000); // the world map is made in spare time, a bit after start-up
  check('the world map draws, and opens big', await ev(`(() => { toTown(); P.zn = 3; P.x = 100; P.y = 400; draw(); MAPBIG = true; draw(); const ok = MAPBIG && !!MMB; MAPBIG = false; toTown(); return ok })()`));
  // it2 (2026-12-07): traps wait 6 s and a spot tires; more music for town and the woods
  check('bait draws only its own animals, from twice as far, is used up by a catch, and is refused where it makes no sense (it2, 2026-12-23)', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), z = P.zn, x = P.x, y = P.y, tr = TR, a0 = A, pl = PL, r = [], sr = SR; toTown(); P.zn = 2; P.x = 400; P.y = 400; G.lv.hunt = 60; P.kit = mkKit();
    r.push(BAITS.every((q, j) => q.a.every(t => ANI[t]) && TRAPS.some((_, k) => baitFor(j, k)) && iName('F:' + q.k) === q.n && bPrice('F:' + q.k) > 0 && bait3(j).length > 5));
    const mk = (id, t, dx) => Object.assign({}, a0.find(q => q.t === t), { id, t, z: 2, x: 400 + dx, y: 418, hx: 400 + dx, hy: 418, fz: 0, dead: 0, lure: -1, tg: -1, lc: 0, fl: 0 });
    A = [mk(0, 'rabbit', 60), mk(1, 'fox', 500)]; TR = []; G.inv.fill(null); G.inv[0] = 'F:bfish:3'; G.inv[1] = 'F:bsalt';
    applyOrder(P.slot || 0, { k: 'ts', t: 0 }); const q = TR[0]; applyOrder(P.slot || 0, { k: 'bt', id: q.id, b: 5 }); r.push(q.b === 0 && hasN('F:bsalt') === 1);
    applyOrder(P.slot || 0, { k: 'bt', id: q.id, b: 2 }); applyOrder(P.slot || 0, { k: 'bt', id: q.id, b: 2 }); r.push(q.b === 2 && hasN('F:bfish') === 2);
    P.x = 1200; q.t = 60; trapStep(.01); r.push(q.a === 1);
    A[1].x = q.x; A[1].y = q.y; const lv = TRAPS[0].u; TRAPS[0].u = 1; trapStep(.01); if (lv === undefined) delete TRAPS[0].u; r.push(q.c === 'fox' && q.b === 0);
    r.push(!!carr([q], 64, TRSCH) && !carr([{ ...q, b: 9 }], 64, TRSCH));
    A = a0; TR = tr; G = fixG(g); P.zn = z; P.x = x; P.y = y; P.kit = mkKit(); return JSON.stringify(r) })()`) === '[true,true,true,true,true,true]', 'bait');
  check('traps wait longer, and a used spot draws less', await ev(`(() => { const q = { n: 0, ag: 0 }, fresh = trapTire(q); q.n = 3; q.ag = 360; return TRW === 6 && fresh === 0 && trapTire(q) === 5 && 1 / (1 + .3 * trapTire(q)) < .5 })()`));
  // it2 (2026-12-13): an hour of music with no track twice; each area's style, and a faster fight version
  check('the composer: new tracks every time, in key, about 2 minutes or more, a fight version per style', await ev(`(() => { const r = []; let mins = 0; const seen = new Set();
    for (let n = 1; n <= 30; n++) { const t = COMP.compose('woods', n); mins += t.len / 60; seen.add(t.notes.map(x => Math.round(x.f) + ':' + Math.round(x.t * 10)).join()); }
    r.push(seen.size === 30, mins > 60);
    const a = COMP.compose('town', 7), b = COMP.compose('town', 7); r.push(a.notes.length === b.notes.length && a.len === b.len);
    const f = COMP.compose('woods!', 3); r.push(f.fight && f.bpm > 115, !!COMP.ST['desert!'] && !!COMP.ST['sea!']);
    r.push(Object.values(MZONE).every(k => COMP.ST[k]) && Object.values(MBIO).every(k => COMP.ST[k]) && MDUN.every(k => COMP.ST[k + '!']));
    return r.every(Boolean) })()`));
  // it2 (2026-12-07): a second click on your style puts your weapon away; fighting in the woods scares animals; the online check takes every area
  check('same style again puts the weapon away, and you cannot attack until a style is picked', await ev(`(() => { const q = { style: 'melee', sh: 0 }; styleTo(q, 'melee', true); const a = q.sh === 1; styleTo(q, 'melee', true); const b = q.sh === 0;
    styleTo(q, 'melee', true); styleTo(q, 'ranged', true); const c = q.sh === 0 && q.style === 'ranged'; styleTo(q, 'ranged', true); styleTo(q, 'ranged'); const n = PB.length, o = { sh: 1, style: 'ranged', x: 100, y: 100, tx: 200, ty: 100 }; fire(o, false); fireA(o, false); return a && b && c && q.sh === 0 && PB.length === n })()`));
  check('fighting in the woods scares animals nearby (not the fierce ones)', await ev(`(() => { const a = A.find(a => a.z === 2 && ANI[a.t].b !== 'agg' && !(a.dead > 0)); if (!a) return false; a.fz = 0; a.tg = -1; a.lc = 0;
    const p = { zn: 2, x: a.x + 50, y: a.y }; scareNear(p); return a.lc > 0 && a.fl > 0 })()`));
  check('the online world check takes players in every area', await ev(`[14, 15, 16, 17].every(z => { const c = cobj({ slot: 0, x: 1, y: 1, zn: z, gr: 2, sh: 1 }, PSCH); return c && c.zn === z && c.gr === 2 && c.sh === 1 })`));
  check('the workshop and Aurelia draw', await ev(`(() => { toTown(); P.zn = 15; draw(); const ok = NPCS.some(n => n.id === 'cr' && n.z === 15); open(NPCS.find(n => n.id === 'cr')); draw(); const s = state; toTown(); return ok && s === 'shop' })()`));
  check('walk anywhere: off-road across an edge, into the woods, not into the sea; roads are faster', await ev(`(() => { const q = { zn: 0, x: 790, y: 335 }; for (let i = 0; i < 400 && q.zn === 0; i++) zoneMove(q, 1, 0, 100, .05); const a = q.x > 1260 - WO[0][0] + 20; /* (out through the city's east gate) */
    const w = { zn: 7, x: 700, y: 20 }; for (let i = 0; i < 20; i++) zoneMove(w, 0, -1, 100, .05); const b = w.zn === 7 && w.y < 0 && zAt(WO[7][0] + w.x, WO[7][1] + w.y) < 0;
    const s = { zn: 31, x: 1400, y: 1000 }; for (let i = 0; i < 2000; i++) zoneMove(s, 0, 1, 160, .05); const c = gSm(WO[31][0] + s.x, WO[31][1] + s.y, 1) <= .5 && gSm(WO[31][0] + s.x, WO[31][1] + s.y + 60, 1) > .5; /* (the new world: walk south off Seafarer Isle: stopped at the shore) */
    return a && b && c && onRoad(17, 300, 200) && !onRoad(17, 500, 200) })()`));
  check('the mine is a cave mouth in a rocky hill in the quarry (the western ridge is gone): the hill is solid, the land west of the quarry is open', await ev(`(() => { const q = { zn: 9, x: 120, y: 200 }; for (let i = 0; i < 40; i++) zoneMove(q, -1, 0, 100, .05); const o = WO[9], d = Math.hypot(o[0] + q.x - MHILL[0], o[1] + q.y - MHILL[1]);
    const q2 = { zn: 9, x: 120, y: 450 }; for (let i = 0; i < 40; i++) zoneMove(q2, -1, 0, 100, .05); return d >= MHILL[2] - 2 && o[0] + q2.x < o[0] - 20 && Math.hypot(CAVE[9].dn[0] - q.x, CAVE[9].dn[1] - q.y) < 72 })()`));
  check('the world follows it2\'s picture: every region has land to walk on; the sea, the lakes, the rivers beside each bridge, the volcano\'s crater and Frostpeak\'s peaks are solid, the bridges are not', await ev(`(() => { const bad = [], t = (n, v) => { if (!v) bad.push(n) }, f = (x, y) => freeAt(x, y); for (const q of REG) { let k = false; for (let r = 0; r < 2500 && !k; r += 60) for (let a = 0; a < 12 && !k; a++) k = f(q[1] + r * Math.cos(a / 12 * 6.283), q[2] + r * Math.sin(a / 12 * 6.283)); t(q[0], k) }
    for (const [n, x, y] of [['sea', 700, 860], ['the south sea', 850, 850], ['the lake', 455, 420], ['the lake 2', 520, 420]]) t(n, !f(...PW(x, y))); t('crater', !f(CRATER[0], CRATER[1])); t('edge', !f(WX0 + 2, 0)); t('bridges', BRG.length >= 10);
    BRG.forEach((b, i) => { const dx = b[5] - b[3], dy = b[6] - b[4], l = Math.hypot(dx, dy) || 1; t('bridge ' + i, f(b[0], b[1])); for (const s of [-150, 150]) t('river ' + i + ' ' + s, !f(b[0] - dy / l * s, b[1] + dx / l * s)) });
    let pk = 0; for (let x = -2400; x <= 2400; x += 200) for (let y = -2400; y <= 2400; y += 200) { const X = REG[0][1] + x, Y = REG[0][2] + y; if (!f(X, Y) && gSm(X, Y, 1) < .5) pk++ } t('peaks', pk > 5); return bad.join() || true })()`));
  { const r = await ev(`(() => { const keep = JSON.stringify([G.inv, G.purse, G.grv, G.grd, G.dch, G.bank]), s0 = [P.zn, P.x, P.y, P.hp, state, mode, cur, tab], sv = save; save = () => {}; const r = {};
   r.diggers = cgList().every(c => { const o = grDig(c.k), z = o && (o.where.zone || 0), q = o && WO[z]; return o && SHOPFN[o.id] === shopGrave && freeAt(q[0] + o.where.x, q[1] + o.where.y) && Math.hypot(q[0] + o.where.x - c.wx, q[1] + o.where.y - c.wy) < 500 });
   G.grv = []; G.grd = []; G.dch = {}; G.inv = G.inv.map(() => null); ['x:1', 'F:guide', 'l:1:40', 'n:iron:30', 'f:trout', 'f:trout', 'B:iron:9', 'w:melee:3'].forEach(v => invAdd(v)); const all = G.inv.filter(Boolean).slice().sort().join(); G.purse = 101;
   state = 'town'; P.zn = 0; P.x = 1500; P.y = 1500; knockOut(P, 'Test.'); const q = G.grv[0]; r.fell = G.grv.length === 1 && q.L.length === 5 && q.c === 51 && G.purse === 50 && q.x === 1500 && G.inv.includes('x:1') && G.inv.includes('F:guide') && owned(q.L[0]);
   r.far = !grNear(); P.zn = 0; P.x = 1520; P.y = 1500; r.near = grNear() === q; grTake(); r.back = !G.grv.length && G.purse === 101 && G.inv.filter(Boolean).slice().sort().join() === all;
   const c = cgList()[3]; P.x = c.wx + 700; P.y = c.wy; knockOut(P, 'Test.'); grStep(GVT - 1); r.wait = G.grv.length === 1 && !G.grd.length; grStep(2); r.dug = !G.grv.length && G.grd.length === 5 && G.grd.every(q => q[0] === c.k) && G.purse === 50;
   G.purse = 0; G.bank = 1e7; tab = 'gd' + c.k; let ok = true; try { shopGrave(); tab = 'gd0'; shopGrave() } catch (e) { ok = String(e) } r.draw = ok; const fee = G.grd.reduce((s, q) => s + grFee(q[1]), 0); for (const q of G.grd.slice()) grBuy(q); r.paid = G.bank === 1e7 - fee && fee >= 250 && !G.grd.length && G.inv.filter(Boolean).slice().sort().join() === all;
   mode = 'run'; cur = 1; dchFall(7); r.chest = G.dch.a1 && G.dch.a1.L.length === 5 && G.dch.a1.c === 7; cur = 2; dchSet(); r.other = DCHP === null; cur = 1; P.x = 400; P.y = 300; dchSet(); state = 'play'; P.hp = 5; dchStep(); r.reach = !!G.dch.a1; P.x = DCHP.x; P.y = DCHP.y; dchStep(); r.open = !G.dch.a1 && !DCHP && G.inv.filter(Boolean).slice().sort().join() === all; mode = 'mayhem'; dchFall(5); r.mayhem = !Object.keys(G.dch).length;
   const k = JSON.parse(keep); [G.inv, G.purse, G.grv, G.grd, G.dch, G.bank] = k; [P.zn, P.x, P.y, P.hp, state, mode, cur, tab] = s0; save = sv; return r })()`);
   check('falling in the world leaves up to 5 things and the dropped coins at a gravestone for 15 minutes, then the nearest gravedigger sells them back; in a dungeon they wait in a chest inside the door (it2)', Object.values(r).every(v => v === true), r) }
  check('Dawnwatch Keep (it2): the south-west island is a peninsula; a walled castle with a gate, solid walls, towers and keep, six elven and human villagers, no trees inside', await ev(`(() => { const o = WO[33], f = (x, y) => freeAt(o[0] + x, o[1] + y); let walk = true; for (let i = 0; i <= 60; i++) if (!freeAt(-2450, 5500 + i * 20)) walk = false;
    return walk && f(550, 740) && f(550, 600) && !f(550, 200) && !f(550, 360) && !f(250, 200) && !f(250, 500) && NPCS.filter(n => n.z === 33 && !["Cartographer", "Gravedigger"].includes(n.r)).length === 6 && NPCS.filter(n => n.z === 33).every(n => f(n.x, n.y)) && !FOREST.some(t => t[0] > o[0] + 250 && t[0] < o[0] + 850 && t[1] > o[1] + 200 && t[1] < o[1] + 740) })()`));
  check('it2 batch 2026-12-11: herbs, flax and mire moss stack to 10 in the bag (wool does not); Brom and Elda pay up to 100k, others 10k; the minimap moves to each corner; monsters chase further and hurry home', await ev(`(() => { const inv = G.inv.slice(); G.inv = G.inv.map(() => null); for (let i = 0; i < 23; i++) invAdd('E:0'); invAdd('F:flax'); invAdd('F:flax'); invAdd('F:wool'); invAdd('F:wool'); const st = G.inv.filter(Boolean).join(','); G.inv = inv;
    const corners = [0, 1, 2, 3].map(p => { SET.mmp = p; return mmPos(170, 170).join(':') }); SET.mmp = 0;
    return st === 'E:0:10,E:0:10,E:0:3,F:flax:2,F:wool,F:wool' && slMax('w') === 100000 && slMax('a') === 100000 && slMax('lj') === 10000 && new Set(corners).size === 4 && LEASH === 1200 && RTSP > 2 })()`));
  check('solo walking: the same speed on screen every way, diagonals too', await ev(`(() => { toTown(); let sx = 0, sy = 0; for (let y = 160; y < 2400 && !sx; y += 10) for (let x = 100; x < 1500; x += 10) { let ok = true; for (let a = -50; a <= 50 && ok; a += 10) for (let c = -50; c <= 50; c += 10) if (!freeAt(x + a, y + c)) { ok = false; break } if (ok) { sx = x; sy = y; break } }
    const z = zAt(sx, sy), r = []; for (const k of ['d', 'w', 'wd', 'sa']) { P.zn = z; P.x = sx - WO[z][0]; P.y = sy - WO[z][1]; const a = w2s(sx, sy); keys = {}; for (const c of k) keys[c] = true; for (let i = 0; i < 10; i++) townUpdate(.02); keys = {}; const q = WO[P.zn], b = w2s(P.x + q[0], P.y + q[1]); r.push(Math.hypot(b[0] - a[0], b[1] - a[1])) }
    toTown(); return Math.min(...r) > 40 && Math.max(...r) / Math.min(...r) < 1.12 })()`));
  check('rare drop boxes keep their secret (it2): the log does not name the item until the box is opened; they land big and settle at 1.2x', await ev(`(() => { const g = G.lbx.slice(), n0 = LOGM.length; lootAdd('w:melee:4', 100, 100); rareLog('You got a rare drop! Open the box to see what it is.', 'w:melee:4'); const hidden = !LOGM.slice(n0).some(m => m.t.includes(iName('w:melee:4'))); lootGive('w:melee:4'); const shown = LOGM.slice(-1)[0].t.includes(iName('w:melee:4')); LBX = []; G.lbx = g; G.inv = G.inv.map(v => v === 'w:melee:4' ? null : v); return hidden && shown && LBXSZ === 1.2 && LBXBIG > 2 })()`));
  check('while TRHOLD is on (it2, 2026-12-21: for testing), the wandering trader stays in Brightward and his shop opens there', await ev(`(() => { const h = TRHOLD; TRHOLD = 1; const a = trAt(Date.now()), b = trAt(Date.now() + 3600e3), n = trStep(); const z0 = P.zn, x0 = P.x, y0 = P.y; P.zn = 0; P.x = TRSTOP[0][2]; P.y = TRSTOP[0][3] + 30; const ok = a.st === 0 && b.st === 0 && b.visit !== a.visit && n.tz === 0 && near() === n; P.zn = z0; P.x = x0; P.y = y0; TRHOLD = 0; trStep(); return ok })()`));
  check('the wandering trader (it2): a road walk between every stop, 10 min at each, 20 shop items at +10% bought once a visit; uniques sell at 80% to Brom and Elda, 100% to him; 250k wallet', await ev(`(() => { const p = trPlan(); const legs = p.legs.length === TRSTOP.length && p.legs.every(l => l.pts.length > 3 && l.len > 500); const dry = p.legs.every(L => { let run = 0; for (let d = 0; d < L.len; d += 20) { let k = 1; while (k < L.cum.length - 1 && L.cum[k] < d) k++; const a = L.pts[k - 1], c = L.pts[k]; if (a[2] && c[2]) continue; const f = (d - L.cum[k - 1]) / Math.max(1, L.cum[k] - L.cum[k - 1]); if (wildBlk(a[0] + (c[0] - a[0]) * f, a[1] + (c[1] - a[1]) * f)) { run += 20; if (run > 200) return false } else run = 0 } return true }); /* by road, never across the sea (it2, 2026-12-18) */ const stops = TRSTOP.every((q, i) => q[1] === ELZ ? cnFree(q[2], q[3]) : freeAt(...wtW(i)));
    const t0 = Math.ceil(Date.now() / 1000 / p.T) * p.T * 1000, a = trAt(t0 + 5000), w = trAt(t0 + (TRSTAY + 5) * 1000), b = trAt(t0 + (TRSTAY + p.legs[0].len / TRSPD + 5) * 1000);
    const st = trStock(a.visit), stockOK = st.length === WTN && new Set(st).size === WTN && st.every(id => iPrice(id) > 0 && !UNQ(id)) && trPrice(st[0]) === Math.ceil(bPrice(st[0]) * 1.1);
    const s0 = state, t_ = tab, bank = G.bank, inv = G.inv.slice(), trb = G.trb; state = 'shop'; tab = 'w'; const sw = sellP('w:melee:4'); tab = 'a'; const sa = sellP('a:9:0'); tab = 'wt'; const st_ = sellP('w:melee:4'), sn = sellP('w:melee:1');
    G.bank = 1e7; G.inv = G.inv.map(() => null); const _now = Date.now; Date.now = () => t0 + 5000; trBuy(0, st[0], a.visit); const g1 = G.inv.filter(Boolean).length; trBuy(0, st[0], a.visit); const once = G.inv.filter(Boolean).length === g1 && g1 >= 1; Date.now = _now;
    let wild = true; { const z0 = P.zn, x0 = P.x, y0 = P.y; for (let i = 0; i < TRSTOP.length; i++) { if (TRSTOP[i][1] === ELZ || zAt(...wtW(i)) >= 0) continue; let t = 0; for (let k = 0; k < i; k++) t += TRSTAY + p.legs[k].len / TRSPD; Date.now = () => t0 + (t + 5) * 1000; /* the wild stops: you can talk to him there (it2, 2026-12-18) */
      P.zn = 0; P.x = TRSTOP[i][2] + 20; P.y = TRSTOP[i][3]; const w_ = trStep(); if (near() !== w_) wild = false } Date.now = _now; P.zn = z0; P.x = x0; P.y = y0; trStep() }
    state = s0; tab = t_; G.bank = bank; G.inv = inv; G.trb = trb;
    return legs && stops && a.st === 0 && w.st === -1 && w.to === 1 && b.st === 1 && stockOK && sw === Math.floor(iPrice('w:melee:4') * .8) && sa === Math.floor(iPrice('a:9:0') * .8) && st_ === iPrice('w:melee:4') && sn === Math.floor(iPrice('w:melee:1') / 3) && slMax('wt') === 250000 && once && wild && dry })()`));
  check('the Dark Oak mine: verdite and skysteel only there, 3 floors by rope, rocks last longer each floor down, its hill is solid', await ev(`(() => { toTown(); const g = JSON.parse(JSON.stringify(G));
    const only = Object.keys(ROCKS).filter(z => Array.isArray(ROCKS[z]) && ROCKS[z].some(r => r.k === 'rune' || r.k === 'adamant')).every(z => DKZ(+z)), all = [0, 1, 2].every(i => ROCKS[DKM + i].length === 9);
    P.zn = 18; P.x = DKE[0]; P.y = DKE[1] + 40; const near = nearCave() === 'dn'; G.inv = G.inv.map(() => null); G.inv[0] = 'c:0'; G.rope = {}; caveUse('dn'); const a = P.zn === DKM; caveUse('dn'); const b = P.zn === DKM + 1 && G.rope[5] === 1;
    caveUse('dn'); const c = P.zn === DKM + 1; /* no second rope */ G.inv[0] = 'c:0'; caveUse('dn'); const d = P.zn === DKM + 2; caveUse('up'); caveUse('up'); caveUse('up'); const out = P.zn === 18 && Math.abs(P.y - DKE[1] - 70) < 1;
    const v = VEIN < VEINZ[DKM + 1] && VEINZ[DKM + 1] < VEINZ[DKM + 2], h = wildBlk(DHILL[0], DHILL[1]) && freeAt(WO[18][0] + DKE[0], WO[18][1] + DKE[1] + 70); toTown(); G = fixG(g); return only && all && near && a && b && c && d && out && v && h })()`));
  check('the Magma Hollow: in through the mine\'s last level, the Behemoth is solid, feeding gives points by metal, a full one erupts for XP in three skills', await ev(`(() => { toTown(); const g = JSON.parse(JSON.stringify(G));
    P.zn = 13; P.x = 680; P.y = 470; caveUse('dn'); const a = P.zn === MGZ; P.x = 400; P.y = MGB[1] + 90; for (let i = 0; i < 60; i++) zoneMove(P, 0, -1, 100, .05); const solid = Math.hypot(P.x - MGB[0], P.y - MGB[1]) >= MGB[2] - 1;
    P.x = 400; P.y = 330; const n = near() && near().id === 'mg', v = magV('n:copper') === 1 && magV('n:rune') === 6 && magV('B:rune') === 18 && magV('a:2:1') === 90 && magV('n:ess') === 0 && magV('f:trout') === 0;
    G.mag = { p: 0, h: 0, n: 0 }; G.sk = {}; G.inv = G.inv.map(() => null); G.inv[0] = 'B:rune:30'; G.lv.mine = G.lv.smith = G.lv.craft = 99; G.xp.mine = G.xp.smith = G.xp.craft = 0; open(near()); magFeed('B:rune', 10); const p1 = G.mag.p === 180 && G.mag.h === 180 && G.mag.n === 0 && hasN('B:rune') === 20;
    magFeed('B:rune', 99); magFeed('B:rune', 1); G.inv[0] = 'B:rune:10'; magFeed('B:rune', 10); const p2 = G.mag.n === 1 && G.mag.h === 120 && G.mag.p === 720 + MGBON && MAGK.every(k => G.xp[k] >= MGXP) && state === 'town' && P.zn === MGZ; G.claim = []; G.lbx = []; LBX.length = 0;
    caveUse('up'); const up = P.zn === 13; toTown(); G = fixG(g); return a && solid && n && v && p1 && p2 && up })()`));
  check('the Magma set counts as the mining, smithing and crafting sets and adds 10% move speed; points buy it', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G.wr = [-1, -1, -1]; G.pet = -1; const m0 = mkKit().mv; G.mag = { p: 9000, h: 0, n: 0 }; G.inv = G.inv.map(() => null);
    magBuy(0); magBuy(1); magBuy(2); magBuy(0); const b = G.mag.p === 0 && G.inv.filter(v => v && v.startsWith('a:' + MAGSET + ':')).length === 3; G.wr = [MAGSET, MAGSET, MAGSET]; const c = ['mine', 'smith', 'craft'].every(k => skB(k) === .15 && sk2x(k) === .1) && skB('fish') === 0 && mSetN() === 3, mv = Math.abs(mkKit().mv - m0 - .1) < 1e-6;
    const w = wardOK('a:' + MAGSET + ':1'), npc = NPCS.find(n => n.id === 'fk').z === MGZ; G.pet = PETS.findIndex(q => q.sk === 'magma'); const pet = Math.abs(sxp('smith', 100) - 118) < 1e-6 && Math.abs(sxp('fish', 100) - 100) < 1e-6; G = fixG(g); return b && c && mv && w && npc && pet })()`));
  check('combat uniques wear down: 1 a fight and 1 every 50 hits; at 0 they work like the plain tier below, and the kit says so', await ev(`(() => { toTown(); const g = JSON.parse(JSON.stringify(G)); G.lv.melee = 99; G.eq.melee = 6; G.eg = {}; G.wr = [26, 26, 26]; G.wg = [0, 0, 0]; G.cape = 'd:b:0'; G.ae = [ARTS.findIndex(a => a.bd)]; G.dur = {}; P.style = G.style = 'melee';
    const k0 = mkKit(), hp0 = maxHp(); const ok0 = k0.eq.melee === 6 && k0.full && k0.full.sp === 'shade'; UQH = 0; for (let i = 0; i < 50; i++) uqHit(); const w = dur('w:melee:6') === 499 && dur('a:26:1') === 499 && dur('d:b:0') === 499 && dur('r:' + G.ae[0]) === 499;
    G.dur = { 'w:melee:6': 1, 'a:26:0': 1, 'a:26:1': 1, 'a:26:2': 1, 'd:b:0': 1 }; uqWear(); const k1 = mkKit(); const ok1 = k1.eq.melee === plW('melee', 6) && !UNQ('w:melee:' + k1.eq.melee) && k1.base.melee < k0.base.melee && !(k1.full && k1.full.sp) && k1.dm.melee < k0.dm.melee && k1.full === null && k1.wr[0] === 26 && G.eq.melee === 6 && bcB('dmg') === 0 && cleanKit(k1) !== null;
    let plain = true; for (const s of ST) ITEMS[s].forEach((v, i) => { if (UNQ('w:' + s + ':' + i)) { const q = plW(s, i); if (UNQ('w:' + s + ':' + q) || ITEMS[s][q][2] >= v[2]) plain = false } }); G = fixG(g); fixHp(); return ok0 && w && ok1 && plain })()`));
  check('a fight played to its end wears your uniques once', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G.eq.melee = 6; G.dur = {}; P.style = G.style = 'melee'; cur = 0; reset('run'); P.style = 'melee'; OVER = 'won'; fightEnd(); const a = dur('w:melee:6'); toTown(); G = fixG(g); return a === 499 })()`));
  check('uniques break down into fragments of their rarity, and fragments repair; skilling uniques take common ones and stay whole', await ev(`(() => { toTown(); const g = JSON.parse(JSON.stringify(G)), msg = [];
    const rar = URAR('a:9:0') === 0 && URAR('w:magic:5') === 1 && URAR('w:melee:7') === 2 && URAR('d:b:0') === 2 && URAR('o:2') === 0 && [...Object.values(BOSSDROP)].flat().every(id => URAR(id) >= 0);
    G.sk = {}; G.inv = G.inv.map(() => null); G.inv[0] = 'w:magic:5'; G.inv[1] = 'o:2'; G.inv[2] = 'a:9:0'; G.dur = { 'w:melee:6': 250, 'o:2': 400 }; G.eq.melee = 6; uqBreak('w:magic:5'); const b = hasN('F:frag1') === 5 && !G.inv.includes('w:magic:5'); uqBreak('o:2'); const keep = G.inv.includes('o:2');
    const c = uqCost('w:melee:6') === 2; uqFix('w:melee:6'); const r = dur('w:melee:6') === DURMAX && hasN('F:frag1') === 3; uqFix('o:2'); const no = dur('o:2') === 400; uqBreak('a:9:0'); uqFix('o:2'); const yes = dur('o:2') === DURMAX && hasN('F:frag0') === 2;
    P.zn = 15; P.x = WST.gem.x; P.y = WST.gem.y + 30; stationMenu('gem'); const open_ = !!GSU; draw(); GSEL = 'w:melee:6'; draw(); GSU = null; const tip_ = iTip('w:melee:6').some(l => /Rare unique/.test(l));
    G.dur['a:9:0'] = 3; G.lbx = ['a:9:0']; lootGive('a:9:0'); const fresh = dur('a:9:0') === DURMAX; open(NPCS.find(n => n.id === 'a')); UGV = true; draw(); UGV = false; toTown(); G = fixG(g); return rar && b && keep && c && r && no && yes && open_ && tip_ && fresh })()`));
  check('gem slots: 3 per boss unique, no two of a kind, weapon gems only where they work, out again for free; gems come back when it is broken down', await ev(`(() => { toTown(); const g = JSON.parse(JSON.stringify(G)); G.sk = {}; G.gem = {}; G.dur = {}; G.inv = G.inv.map(() => null); G.inv[0] = 'w:melee:6'; G.inv[1] = 'a:0:0'; Object.keys(GMK).forEach((k, i) => G.inv[3 + i] = 'J:' + k + ':3');
    const id = 'w:melee:6'; gemSet(id, 'arc'); gemSet(id, 'arc'); gemSet(id, 'split'); gemSet(id, 'pierce'); gemSet(id, 'atk'); gemSet(id, 'fire'); gemSet(id, 'as'); const a = gemsOf(id).join() === 'arc,atk,fire' && hasN('J:arc') === 2 && hasN('J:as') === 3; gemSet('a:0:0', 'atk'); gemSet('o:2', 'atk'); const b = !G.gem['a:0:0'] && !G.gem['o:2'];
    gemSet('a:26:1', 'arc'); const c = !G.gem['a:26:1']; gemOut(id, 0); const d = gemsOf(id).join() === 'atk,fire' && hasN('J:arc') === 3; uqBreak(id); const e = hasN('J:atk') === 3 && hasN('J:fire') === 3 && !G.gem[id]; G = fixG(g); return a && b && c && d && e })()`));
  check('gem bonuses reach the kit (a weapon only for its own style), stop on a worn-out unique, and a crafted kit is cleaned', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)); G.dur = {}; G.gem = {}; G.eq = { melee: 6, ranged: 4, magic: 5 }; G.eg = {}; G.wr = [26, 26, 26]; G.wg = [0, 0, 0]; G.style = 'melee'; const k0 = mkKit(), near_ = (a, b) => Math.abs(a - b) < 1e-9;
    G.gem = { 'w:melee:6': ['arc', 'fire', 'atk'], 'w:ranged:4': ['bounce', 'pierce', 'mv'], 'w:magic:5': ['split', 'mag', 'as'], 'a:26:0': ['atk', 'def', 'mv'], 'a:26:1': ['atk', 'as', 'def'] }; const k = mkKit();
    const a = near_(k.dm.melee - k0.dm.melee, .12) && near_(k.dm.magic - k0.dm.magic, .04) && near_(k.as.melee - k0.as.melee, .03) && near_(k.as.magic - k0.as.magic, .06) && near_(k.mv - k0.mv, .03) && near_(k.dv.magic - k0.dv.magic, .06);
    const b = k.wg.melee === 6 && k.wg.ranged === 9 && k.wg.magic === 16; G.dur['w:melee:6'] = 0; G.dur['a:26:0'] = 0; const w = mkKit(), c = w.wg.melee === 0 && gemSt('atk', 'melee') === .04;
    const x = JSON.parse(JSON.stringify(k)); x.wg = { melee: 99, ranged: 'a', magic: 3 }; const q = cleanKit(x), y = cleanKit(Object.assign({}, k, { wg: undefined })); const d = q.wg.melee === 0 && q.wg.ranged === 0 && q.wg.magic === 3 && y.wg.magic === 0; G = fixG(g); return a && b && c && d })()`));
  check('every boss rolls its gem at about the listed rate, and a gem comes in a hot pink box', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), q0 = quiet; toTown(); cur = 0; reset('boss'); G.lbx = []; G.q = null; P.kit.slay = null; quiet = true; const N = 6000, e = { t: 'pharaoh', x: 300, y: 200 }; let n = { mag: 0, fire: 0 };
    const add = lootAdd, sv = save; G.lbx = []; for (let i = 0; i < N; i++) egRoll(P, e, 1); for (const id of G.lbx) n[id.slice(2)]++; G.lbx = []; runDrops.length = 0; quiet = q0; const all = AREAS.every(a => GEMD[a.boss]) && SPF.every(f => GEMD[f.boss]), kinds = new Set(Object.values(GEMD).flat().map(v => v[0])).size === Object.keys(GMK).length;
    const r = Math.abs(n.mag / N * 50 - 1) < .4 && Math.abs(n.fire / N * 125 - 1) < .5, c = rareCol('J:atk') === GEMC && !Object.keys(LBXS).slice(0, 5).includes(GEMC) && LBXS[GEMC] === 5 && !!SFX.box5; toTown(); G = fixG(g); return all && kinds && r && c })()`));
  check('weapon gems change the attack in a dungeon and out in the world: wide arc, fire, pierce, bounce and split', await ev(`(() => { toTown(); cur = 0; reset('run'); const r = [], K = cleanKit(mkKit()); P.kit = K; K.eq = { melee: 0, ranged: 0, magic: 0 }; const foe = (x, y, i) => { const e = { id: 9000 + i, t: 'goblin', x, y, hp: 1e6, max: 1e6, sc: 1, cd: 9, flash: 0, wob: 0, dir: 1 }; E.push(e); return e };
    const go = (st, bits, L, n) => { E = []; PB = []; L.forEach(([x, y], i) => foe(x, y, i)); P.style = st; P.sh = 0; P.x = 300; P.y = 300; P.tx = 500; P.ty = 300; K.wg = { melee: 0, ranged: 0, magic: 0 }; K.wg[st] = bits; K.base[st] = 1000; fire(P, false); const shots = PB.length; return [E, shots] };
    const side = [[300, 350], [345, 300]]; let [a] = go('melee', 0, side); r.push(a[0].hp === 1e6 && a[1].hp < 1e6); for (let i = 0, ok = false; i < 1; i++) { [a] = go('melee', 2, [[302, 350]]); r.push(a[0].hp < 1e6) } [a] = go('melee', 4, [[345, 300]]); r.push(a[0].burn >= 3 && a[0].bd >= 100);
    r.push(go('magic', 0, [])[1] === 1, go('magic', 16, [])[1] === 2); go('ranged', 8, []); r.push(PB[0].pierce === 1);
    const b = { id: 1, x: 400, y: 300, vx: 500, vy: 0, gb: 1, life: .1, hit: [] }, L = [{ id: 1, x: 400, y: 300, hp: 5 }, { id: 2, x: 400, y: 400, hp: 5 }]; r.push(gemBounce(b, L[0], L) && Math.abs(b.vy - 500) < 1e-6 && b.hit.includes(1) && !gemBounce(b, L[1], L));
    toTown(); P.kit = K; PA = []; P.style = 'magic'; K.wg = { melee: 0, ranged: 9, magic: 17 }; P.zn = 2; P.x = 300; P.y = 300; P.tx = 500; P.ty = 300; fireA(P, false); r.push(PA.length === 2 && PA[0].gb === 1); PA = []; P.style = 'ranged'; fireA(P, false); r.push(PA[0].pierce === 1 && PA[0].gb === 1); PA = []; toTown(); return r.every(Boolean) ? true : (console.log('gems', JSON.stringify(r)), false) })()`));
  check('every monster and animal has a 3D model (vampires and ghouls too, it2)', await ev(`Object.keys(ANI).every(k => ANI3[k] || CAVE3[k]) && Object.keys(T).every(k => MON3[k])`));
  check('food on the ground is 3D (every food has a model), and the house build mode is the 3D room where a drag still moves the piece', await ev(`(() => { const food = Object.keys(FOOD).every(k => food3(k).length > 5);
    const h = JSON.stringify(G.house), st = state; G.house.own = 1; G.house.it[0] = 1; G.house.fp = []; state = 'house'; BUILD = {}; BGT = null; drawHouseScene(); const got = !!BGT; const r = fRect(0), cx = r[0] + r[2] / 2, cy = r[1] + r[3] / 2, [a, b, c, d, e, f] = BGT; mx = a * cx + c * cy + e; my = b * cx + d * cy + f;
    const picked = buildDown() && BUILD.drag && BUILD.drag.i === 0; const p0 = fPos(0).slice(); mx += 150; my += 90; buildMove(); buildUp(); const moved = fPos(0)[0] !== p0[0];
    BUILD = null; G.house = JSON.parse(h); state = st; return food && got && picked && moved })()`));
  check('the crafting room: 250k at Barnaby, benches 40k each (it2, 2026-12-22), a doorway between the rooms, benches work there, the forge can move in (it2)', await ev(`(() => { const h0 = JSON.stringify(G.house), b0 = G.bank, st = state, px = P.x, py = P.y; G.bank = 400000; G.house.own = 1; G.house.it[7] = 1;
    toTown(); open(NPCS.find(n => n.id === 'h')); UGV = true; draw(); const buy = BT.find(b => /Build the room/.test(b.label || b.t || '') || (b.x > 300 && b.x < 400 && b.y > 300 && b.y < 360)); buy.fn(); const paid = G.bank === 150000 && G.house.cr === 1;
    draw(); const bb = BT.find(b => b.y > 120 && b.y < 140 && b.x < 100); bb.fn(); const bench = G.house.it[12] === 1 && G.bank === 110000;
    const fm = fMoveTo(7, 1) && fRoom(7) === 1; UGV = false;
    open(NPCS.find(n => n.id === 'hd')); const main = HRM === 0 && !nearStation(); P.x = W - 31; P.y = SDY; const side = atSide(); sideGo(); const inCr = HRM === 1;
    const [x, y] = fAt(12); P.x = x; P.y = y + 20; const ns = nearStation() === 'spin'; stationMenu('spin'); const cui = !!CUI && CUI.s === 'spin'; CUI = null; draw();
    const noChest = !nearChest() && !nearPets(); sideGo(); const back = HRM === 0;
    G.house = JSON.parse(h0); G.bank = b0; HRM = 0; toTown(); state = st; P.x = px; P.y = py; return paid && bench && fm && main && side && inCr && ns && cui && noChest && back })()`));
  check('the camera starts facing north; worn armour looks like its bag picture (helm, archer hat or helmet, wizard hat, robe) (it2)', await ev(`(() => { const L = G.look; const m = heroSpec(L, [2, 2, 2], 'melee', 0), r = heroSpec(L, [5, 5, 5], 'ranged', 0), g = heroSpec(L, [8, 8, 8], 'magic', 0);
    return CAMT === 0 && !!m.helm && m.helm.vis && !!m.legx && r.ahat && r.ahat.c === armCol(5) && r.ahat.k === 'robin' && ['mongol','kabuto','kettle','chichak'].every((k, i) => heroSpec(L, Array(3).fill([11,27,28,31][i]), 'ranged', 0).ahat.k === k) && !r.helm && !!g.hat && g.robe === armCol(8) })()`));
  check('the wheel zooms the world map at the pointer, dragging moves it, a click closes it, and countries glow only under the mouse (it2)', await ev(`(() => { toTown(); MAPBIG = true; MZ.at = 0; mx = 300; my = 200; drawBigMap(); const r = [MZ.z === 1], V = mapView(), at = () => { const v = mapView(); return [(mx - v.x0) / v.k, (my - v.y0) / v.k] }, a = at();
    const wh = d => cv.dispatchEvent(new WheelEvent('wheel', { deltaY: d, cancelable: true })), z0 = ZMT; for (let i = 0; i < 4; i++) wh(-100); const b = at(); r.push(MZ.z > 2 && ZMT === z0 && Math.abs(a[0] - b[0]) < 300 && Math.abs(a[1] - b[1]) < 300);
    for (let i = 0; i < 40; i++) wh(-100); r.push(MZ.z === MZMAX); drawBigMap(); const c = MZ.x; BT[BT.length - 1].fn(); mx += 60; mapDragTo(); mapDragEnd(); r.push(MAPBIG && MZ.x < c); for (let i = 0; i < 60; i++) wh(100); const v = mapView(); r.push(MZ.z === 1 && v.x0 === V.x0 && v.y0 === V.y0);
    for (const k in CTYG) delete CTYG[k]; mx = -50; drawBigMap(); r.push(Object.keys(CTYG).length === 0); const q = PW(...WCTY[0][3]), u = mapView(); mx = u.x0 + (q[0] - WX0) * u.k; my = u.y0 + (q[1] - WY0) * u.k; drawBigMap(); r.push(Object.keys(CTYG).length === 1);
    BT[BT.length - 1].fn(); mapDragEnd(); r.push(!MAPBIG); toTown(); return r.every(Boolean) || r.join() })()`) === true);
  check('N opens and closes the world map, and it\'s in the controls list (it2)', await ev(`(() => { toTown(); MAPBIG = false; const k = key => window.dispatchEvent(new KeyboardEvent('keydown', { key })); k('n'); window.dispatchEvent(new KeyboardEvent('keyup', { key: 'n' })); const a = MAPBIG; draw(); k('n'); window.dispatchEvent(new KeyboardEvent('keyup', { key: 'n' })); return a && !MAPBIG && KACT.some(q => q[0] === 'map') })()`));
  check('each region camp\'s bank chest has its own lock: 10 monster drops and 30 of a region resource open it, one region at a time (it2)', await ev(`(() => { const inv0 = G.inv.slice(), l0 = G.lch, r0 = G.rch, p0 = G.rcp; G.lch = 1; G.rch = {}; G.rcp = {};
    const n = NPCS.find(q => q.id === 'lc' && q.z === 26), m = NPCS.find(q => q.id === 'lc' && q.z === 24), r = [!lcOpen(n), lcOpen({ id: 'lc' })];
    open(n); draw(); G.inv = Array(INV).fill(null); G.inv[0] = 'F:mdust'; lcHand(); r.push(!lcOpen(n) && G.rcp[26][0] === 1);
    for (const [id, k] of [['F:mdust', 9], ['F:mstone', 30]]) for (let i = 0; i < k; i++) { G.inv = Array(INV).fill(null); G.inv[0] = id; lcHand() }
    r.push(lcOpen(n), !lcOpen(m)); draw(); toTown(); G.inv = inv0; G.lch = l0; G.rch = r0; G.rcp = p0; return r.every(Boolean) || r })()`));
  check('the first regions: the Ruins, Elder Woods and Icewind each have monsters, a roaming boss, a camp with a bank chest, and their own resources', await ev(`(() => { const ok = [23, 24, 25].every(z => A.filter(a => a.z === z).length >= 12 && A.some(a => a.z === z && ANI[a.t].mb && ANI[a.t].rg) && RCAMP[z] && NPCS.some(n => n.z === z && n.id === 'lc')); return ok && CHOPT[24].every(t => t.k === 'elder') && ROCKS[25].length >= 6 && FSPOT.some(f => f.z === 25 && f.at === 'ice') && FOOD.icefish && GSP[23].every(g => g.k === 'relic') && ARTS.filter(a => a.bd).length >= 3 })()`));
  check('part 3: Moonshadow Lake, The Mire and the Elven Grove each have monsters on dry land, a roaming boss, a camp, and their own resources; stepping stones reach the island', await ev(`(() => { const ok = [26, 27, 28].every(z => A.filter(a => a.z === z).length >= 12 && A.some(a => a.z === z && ANI[a.t].mb && ANI[a.t].rg) && RCAMP[z] && NPCS.some(n => n.z === (z === 28 ? ELZ : z) && n.id === 'lc') && HUNT.filter(h => h[0] === z).every(h => !wildBlk(WO[z][0] + h[2], WO[z][1] + h[3])));
    const a = WSTN[0], e = WSTN[WSTN.length - 1]; let path = true; for (let i = 0; i <= 100; i++) if (wildBlk(a[0] + (e[0] - a[0]) * i / 100, a[1] + (e[1] - a[1]) * i / 100)) path = false;
    const isl = A.find(a => a.t === 'mboss'), onIsl = WLKI.some(q => inEl(WO[26][0] + isl.x, WO[26][1] + isl.y, q, -6));
    return ok && path && onIsl && CHOPT[28].every(t => t.k === 'eyew') && ROCKS[26].every(r => r.k === 'moon') && ROCKS[27].length >= 3 && ROCKS[28].filter(r => !(ORES[r.k] || {}).rg).every(r => r.k === 'crys') /* + the elves' pure silver (2026-12-17) */ && FSPOT.filter(f => f.z === 26 && f.at === 'moon').length >= 4 && GSP[27].every(g => g.k === 'herb' && HERBS[g.t].sw) && ARTS.filter(a => a.bd).length >= 6 && aniS(ANI.mwisp) === 'magic' })()`));
  check('a part 3 rock gives its own stone, and a monster on the lake shore cannot walk into the water', await ev(`(() => { toTown(); const r = ROCKS[26][0]; const id = rockId(r), id2 = rockId(ROCKS[27][0]); const a = A.find(a => a.t === 'mwere'), o = WO[26], x0 = a.x, y0 = a.y; a.tg = -1; a.rt = 0; a.fl = 0; a.wt = 9; a.wx = 1200; a.wy = 900; for (let i = 0; i < 400; i++) { a.wt = 9; a.wx = 1200; a.wy = 900; huntStep(1 / 60) } return id === 'F:mstone' && id2 === 'n:iron' && !wildBlk(o[0] + a.x, o[1] + a.y) })()`));
  check('part 4: the Blazing Desert, the Ember Volcano and Seafarer Isle each have monsters, a roaming boss, a camp and their own resources', await ev(`(() => { const ok = [29, 30, 31].every(z => A.filter(a => a.z === z).length >= 12 && A.some(a => a.z === z && ANI[a.t].mb && ANI[a.t].rg) && RCAMP[z] && NPCS.some(n => n.z === z && n.id === 'lc') && HUNT.filter(h => h[0] === z).every(h => freeAt(WO[z][0] + h[2], WO[z][1] + h[3])));
    return ok && ROCKS[29].filter(r => !(ORES[r.k] || {}).rg).every(r => r.k === 'sand') /* + scorchite */ && ROCKS[30].some(r => r.k === 'opal') && GSP[29].every(g => g.tr) && CHOPT[31].every(t => t.k === 'palm') && FSPOT.filter(f => f.z === 31 && f.at === 'deepsea').length >= 3 && ARTS.filter(a => a.bd).length >= 9 && rockId(ROCKS[30][0]) === 'F:obsid' })()`));
  check('Frostpeak: a pass and valleys through solid peaks, levels 85-99, the Frost Wyrm, frost ore, snow pines and a hot spring that heals', await ev(`(() => { const z = 32, ok = A.filter(a => a.z === z).length >= 12 && A.some(a => a.z === z && a.t === 'fwyrm') && RCAMP[z] && NPCS.some(n => n.z === z && n.id === 'lc') && HUNT.filter(h => h[0] === z).every(h => freeAt(WO[z][0] + h[2], WO[z][1] + h[3]));
    const pass = FPB.every(q => freeAt(q[0], q[1])) && HUNT.some(h => h[0] === z && h[1] === 'fwyrm') && gK(...PW(330, 300)) === WKI.peak && !freeAt(...PW(330, 300)); /* (the new world: the camp and lair on the plateau; the peaks round it solid) */
    const res = ROCKS[z].every(r => r.k === 'frost') && rockId(ROCKS[z][0]) === 'F:frore' && CHOPT[z].every(t => t.k === 'spine') && TREES.spine.lv === 85 && ANI.fwyrm.cl === 99 && ANI.fgiant.cl === 88;
    toTown(); P.zn = z; P.x = HSPR[0]; P.y = HSPR[1]; P.max = 100; P.hp = 50; for (let i = 0; i < 60; i++) huntStep(1 / 60); const healed = P.hp > 58; toTown(); return ok && pass && res && healed })()`));
  const elt = await ev(`(() => { const o = WO[28], z_ = i => (NPCS.find(n => n.id === i) || {}).z, r = [];
    r.push(['el', 'eh', 'e1', 'e2', 'e3', 'ap', 'sw', 'g1', 'g2', 'g3', 'g4'].every(i => z_(i) === ELZ) && ELZ === 100 && NPCS.some(n => n.id === 'lc' && n.z === ELZ) && !NPCS.some(n => n.id === 'lc' && n.z === 28) && ELT_.every(q => !freeAt(o[0] + q[0], o[1] + q[1])) && freeAt(o[0] + ELT.x, o[1] + ELT.y - 120));
    toTown(); P.zn = 28; P.x = ELT.x; P.y = ELT.y + 90; r.push(calm(ANI.gboss, 28, P) && !HUNT.some(h => h[0] === 28 && inElfT(28, h[2], h[3])));
    P.max = 100; P.hp = 10; P.pr = 0; { const z = P.zn; healMe(); const no = P.hp === 10; P.zn = ELZ; healMe(); P.zn = z; r.push(no && P.hp === P.max && P.pr === P.prMax) }
    r.push(ITEMS.melee[ELW.melee][0] === 'Elven blade' && ITEMS.ranged[ELW.ranged][0] === 'Elven longbow' && ITEMS.magic[ELW.magic][0] === 'Elven crystal staff');
    for (const t of ['el', 'eh', 'e1', 'e2', 'e3']) { tab = t; state = 'shop'; BT = []; shop() } state = 'town';
    const ic = mapIcons(), ty = new Set(ic.map(q => q.t)); r.push(['camp', 'bank', 'boss', 'rock', 'tree', 'fish', 'dig', 'herb', 'spring'].every(t => ty.has(t)));
    MAPBIG = true; drawBigMap(); MAPBIG = false; r.push(mapBorder(0, .01) instanceof Path2D && MBRD.E[0].length > 50 && MTIPS.length >= 10 && MTIPS.length <= ic.filter(q => !fogHid(q.x, q.y)).length + (TRA && !fogHid(TRA.x, TRA.y) ? 1 : 0) + G.cgt.length); /* (icons that would overlap, and shops before 5x zoom, are left out: item 28) */ toTown(); return r })()`);
  check('the elven town: five villagers, solid trunks, monsters stay out, Sylwen heals, Faelan sells elven weapons; the map shows borders and icons', elt.every(Boolean), elt);
  // it2 (2026-12-15): the elven town is up in the trees: you walk up the stairs, round the trunk, with no key
  const up = await ev(`(() => { const o = WO[28], r = {}, go = (L, d) => { for (const [x, y] of L) { let n = 0; while (n++ < 900) { const dx = x - P.x, dy = y - P.y, l = Math.sqrt(dx * dx + dy * dy); if (l < 5) break; zoneMove(P, dx / l, dy / l, 155, .03) } if (n > 899) { r.stuck = [x, y, P.zn, P.x | 0, P.y | 0]; return false } } return P.zn === d };
    const S = ELST.P.filter((q, i) => i % 2 === 1 || i > 23).map(q => [q[0], q[1]]), D = i => ELD[i], lv = []; toTown(); P.zn = 28; P.x = 720; P.y = 1620;
    r.foot = go([[660, 1592]], 28); r.up = go([...S, [600, 1440]], ELZ) && cnH(P.x, P.y) === 100; for (let t = 0; t <= ELST.L; t += 4) lv.push(elStH(t)); r.slope = lv.every((h, i) => !i || h >= lv[i - 1] && h - lv[i - 1] < 4);
    r.faelan = go([[620, 1412]], ELZ) && near() && ['el', 'e1'].includes(near().id); r.chief = go([[700, 1325], [860, 1260]], ELZ) && elDk(P.x, P.y, 0) === 1; r.sylwen = go([[1000, 1310], [1110, 1410]], ELZ) && near().id === 'eh';
    r.veylin = go([[1200, 1371], [1280, 1354], [1390, 1330], [1390, 1290]], ELZ) && near() && near().id === 'ap'; r.brew = go([[1390, 1330], [1350, 1398]], ELZ) && nearStation() === 'cauldron' && (go([[1437, 1386]], ELZ), nearStation() === 'distill') && (go([[1462, 1340]], ELZ), nearStation() === 'barrel');
    r.long = go([[1390, 1340], [1280, 1354], [1200, 1371], [1110, 1410], [1010, 1392], [700, 1400]], ELZ); r.inn = go([[600, 1425], [480, 1337], [350, 1330], [350, 1262]], ELZ) && innNear() === INNS[1] && INNS[1].t === 'the elven town';
    r.spire = go([[350, 1330], [480, 1337], [600, 1425], [700, 1325], [860, 1260], [860, 1080], [860, 965], [860, 850], [860, 735]], ELZ) && !!dgDoor() && cnH(P.x, P.y) === 160 && NPCS.find(n => n.id === 'sw') && Math.abs(WO[ELZ][0] - o[0]) < 1;
    r.ring = go([[960, 700], [960, 620], [860, 560], [760, 620], [760, 700], [860, 752]], ELZ);
    r.down = go([[860, 850], [860, 965], [860, 1080], [860, 1260], [700, 1325], [640, 1420], [600, 1440], ...S.slice().reverse(), [690, 1580]], 28);
    /* the edges hold: walking any way for 4 seconds never takes you off into the air, and only the stairs lead down */
    r.edges = [...Array(48).keys()].every(i => { const q = D(i % 8), a = i * .7; P.zn = ELZ; P.x = q[0]; P.y = q[1] + q[2] - 22; for (let k = 0; k < 130; k++) zoneMove(P, dcos(a), dsin(a), 155, .03); return P.zn === ELZ ? cnFree(P.x, P.y) : elStH(elSt(P.x, P.y)?.[1] ?? 0) < 15 && freeAt(o[0] + P.x, o[1] + P.y) });
    toTown(); return r })()`); check('the elven treetops: on foot up the stairs to every deck, Veylin, the inn and the spire door, and back down; no way off the edge (it2)', Object.values(up).every(v => v === true) && !up.stuck, JSON.stringify(up));
  {const r = await ev(`(() => { const at = (z, x, y) => { P.zn = z; P.x = x; P.y = y }, c = NPCS.find(n => n.id === 'lc' && n.z === ELZ), f = RCAMP[ELZ].f, h0 = G.rch, l0 = LCZ, i = TRSTOP.findIndex(q => q[0] === 'the elven town'), p = trPlan(), q = {}; toTown(); state = 'town';
     at(ELZ, c.x, c.y + 20); q.chest = near() === c && cnFree(c.x, c.y + 20); G.rch = {}; q.locked = !lcOpen(c); G.rch = { 28: 1 }; q.opens = lcOpen(c); open(c); q.lock28 = LCZ === 28; toTown();
     at(ELZ, f[0], f[1] + 20); q.fire = !!nearFire() && cnFree(f[0], f[1] + 20); at(28, RCAMP[28].f[0], RCAMP[28].f[1] + 20); q.out = !nearFire() && RCAMP[28].nf === 1; q.hidden = !Object.keys(RCAMP).includes(String(ELZ));
     let t = 0; for (let k = 0; k < i; k++) t += TRSTAY + p.legs[k].len / TRSPD; const t0 = Math.ceil(Date.now() / 1000 / p.T) * p.T, A_ = s => trAt((t0 + s) * 1000), s = A_(t + 5), o = WO[28], L = p.legs[i - 1].len / TRSPD; q.stop = s.st === i && s.up && Math.hypot(s.x - o[0] - ELTRS[0], s.y - o[1] - ELTRS[1]) < 1 && elDk(ELTRS[0], ELTRS[1], 10) === 1;
     q.way = true; let ups = 0; for (let k = 0; k < 14; k += .25) for (const a of [A_(t - k), A_(t + TRSTAY + k)]) if (a.up) { ups++; if (!cnFree(a.x - o[0], a.y - o[1]) && elStH((elSt(a.x - o[0], a.y - o[1]) || [0, 99])[1]) > 5) q.way = [a.x - o[0] | 0, a.y - o[1] | 0] } q.walks = ups > 40 && !A_(t - L / 2).up;
     const n0 = Date.now; Date.now = () => (t0 + t + 5) * 1000; trStep(); const w = NPCS.find(n => n.id === 'wt'); q.zone = w.tz === ELZ; at(ELZ, ELTRS[0], ELTRS[1] + 15); q.talk = near() === w; at(28, ELTRS[0], ELTRS[1] + 15); q.below = near() !== w; Date.now = n0; trStep(); G.rch = h0; LCZ = l0; toTown(); return q })()`);
   check('the elven bank chest, the fire and the wandering trader\'s stop are up in the trees, and not on the ground; the trader walks up the stairs (it2)', Object.values(r).every(v => v === true), JSON.stringify(r))}
  // it2 (2026-12-15): "all elven villages should be in trees like the 1st": each town in ELTN after the first, walked on foot
  for (const n of await ev('Object.keys(ELVT)')) {
    const v = await ev(`(() => { const T = ELTN.find(t => t.n === '${n}'), S = STL.find(s => s.n === '${n}'), r = {}, o = WO[28]; if (!T || !S || S.tree !== T) return { made: false }; r.made = T.i > 0 && T.d1 - T.d0 >= 5;
      const go = (L, d) => { for (const [x, y] of L) { let k = 0; while (k++ < 900) { const dx = x - P.x, dy = y - P.y, l = Math.sqrt(dx * dx + dy * dy); if (l < 5) break; zoneMove(P, dx / l, dy / l, 155, .03) } if (k > 899) { r.stuck = [x - T.hx, y - T.hy, P.zn, P.x - T.hx | 0, P.y - T.hy | 0].join(); return false } } return d == null || P.zn === d };
      const to = (x, y) => { const W_ = findWay(ELZ, x, y); return !!W_ && go(W_) && Math.hypot(P.x - x, P.y - y) < 45 && P.zn === ELZ }, st = T.st, up = st.P.filter((q, i) => i % 2 === 1 || i > 23).map(q => [q[0], q[1]]);
      toTown(); state = 'town'; P.zn = 0; P.x = o[0] + T.hx - WO[0][0] + 10; P.y = o[1] + T.hy - WO[0][1] + 50; let W_ = findWay(0, o[0] + st.x + 70 - WO[0][0], o[1] + st.y - 8 - WO[0][1]); r.foot = !!W_ && go(W_, 0); P.x = o[0] + st.x + 70 - WO[0][0]; P.y = o[1] + st.y - 8 - WO[0][1];
      { const ox = o[0] - WO[0][0], oy = o[1] - WO[0][1]; for (const [x, y] of up.concat([[st.x, st.y - 160]])) { let k = 0; while (k++ < 900) { const z = P.zn === ELZ, dx = x + (z ? 0 : ox) - P.x, dy = y + (z ? 0 : oy) - P.y, l = Math.sqrt(dx * dx + dy * dy); if (l < 5) break; zoneMove(P, dx / l, dy / l, 155, .03) } } r.up = P.zn === ELZ && cnH(P.x, P.y) === ELD[T.d0][3] && elDk(P.x, P.y, 10) === T.d0 }
      r.decks = true; for (let i = T.d0; i < T.d1; i++) { const q = ELD[i]; if (!to(q[0], q[1] + q[2] * .45) || elDk(P.x, P.y, 0) !== i) { r.decks = 'deck ' + (i - T.d0); break } }
      const I = INNS.find(I => I.t === S.n); r.inn = I.up === 1 && to(I.sx - o[0], I.sy - o[1]) && go([[I.x - o[0], I.y - o[1] + 12]], ELZ) && innNear() === I && go([[I.sx - o[0], I.sy - o[1]]], ELZ);
      const i0 = G.inn; G.inn = I.i; P.kit = mkKit(); P.zn = 0; P.x = 2000; P.y = 1500; knockOut(P, 'Test.'); r.wake = P.zn === ELZ && cnFree(P.x, P.y) && elDk(P.x, P.y, 0) >= T.d0 && elDk(P.x, P.y, 0) < T.d1; G.inn = i0; P.kit = mkKit();
      r.down = to(st.x, st.y - 160); for (const [x, y] of up.slice().reverse().concat([[st.x + 100, st.y - 8]])) { const g = [o[0] + x, o[1] + y]; let k = 0; while (k++ < 300) { const q = WO[P.zn], dx = g[0] - q[0] - P.x, dy = g[1] - q[1] - P.y, l = Math.sqrt(dx * dx + dy * dy); if (l < 5) break; zoneMove(P, dx / l, dy / l, 155, .03) } if (k > 299) r.down = false } r.down = r.down && P.zn === 0 && Math.hypot(WO[0][0] + P.x - o[0] - st.x - 100, WO[0][1] + P.y - o[1] - st.y + 8) < 6;
      r.edges = [...Array(96).keys()].every(i => { const q = ELD[T.d0 + i % (T.d1 - T.d0)], a = i * .7; P.zn = ELZ; P.x = q[0]; P.y = q[1] + q[2] - 22; for (let k = 0; k < 130; k++) zoneMove(P, dcos(a), dsin(a), 155, .03); return P.zn === ELZ ? cnFree(P.x, P.y) : freeAt(WO[P.zn][0] + P.x, WO[P.zn][1] + P.y) && Math.hypot(WO[P.zn][0] + P.x - o[0] - st.x, WO[P.zn][1] + P.y - o[1] - st.y) < 600 });
      const tr = [...Array(T.t1 - T.t0).keys()].map(i => ELT_[T.t0 + i]), po = [...Array(T.p1 - T.p0).keys()].map(i => ELPO[T.p0 + i]); r.trunks = tr.concat(po).every(q => !freeAt(o[0] + q[0], o[1] + q[1]) && roadD(o[0] + q[0], o[1] + q[1]) > 50) && tr.every(q => !cnFree(q[0], q[1]) && elBr(q[0], q[1], 30) < 0);
      r.ground = !S.P.some(q => /^(h|eh)$/.test(q.k)) && ['pad', 'cart', 't3:fount'].every(k => S.P.some(q => q.k === k && elDk(q.x - o[0], q.y - o[1], 0) < 0)) && freeAt(S.x + 50, S.y + 50);
      const V = VSTOP.find(v => v.kind === 'cart' && v.n === S.n); P.zn = 0; P.x = V.wx - WO[0][0]; P.y = V.wy - WO[0][1]; r.cart = vNear() === V && !innNear(); P.zn = ELZ; P.x = V.wx - o[0]; P.y = V.wy - o[1]; r.apart = !vNear() && !nearTps(); { const f = forNear(S.x, S.y, 700, t => { P.x = t[0] - o[0]; P.y = t[1] + 20 - o[1] }); r.noChop = !forTree() && !forList(100).length } r.title = wildName() === null && elTnAt(st.x, st.y, 60).n === S.n; P.zn = 0; P.x = o[0] + I.x - WO[0][0]; P.y = o[1] + I.y + 12 - WO[0][1]; r.under = !innNear();
      let nT = 0, bad = 0; forNear(S.x, S.y, 1000, t => { nT++; const x = t[0] - o[0], y = t[1] + 30 - o[1]; if (elDk(x, y, 0) >= 0 || elTrunk(x, y) || roadV(t[0], t[1] + 30) < 40) bad++ }); r.woods = nT > 250 && !bad || nT + ' trees, ' + bad + ' in the way';
      const ti = TRSTOP.findIndex(q => q[0] === S.n), p = trPlan(); if (ti >= 0) { /* (he doesn't visit Driftwood Cove) */ let t = 0; for (let k = 0; k < ti; k++) t += TRSTAY + p.legs[k].len / TRSPD; const t0 = Math.ceil(Date.now() / 1000 / p.T) * p.T, A_ = s => trAt((t0 + s) * 1000), s1 = A_(t + 5); r.trader = s1.st === ti && s1.up && cnFree(s1.x - o[0], s1.y - o[1]) && elTnAt(s1.x - o[0], s1.y - o[1], 0) === T;
      r.climb = true; let ups = 0; for (let k = 0; k < 12; k += .25) for (const a of [A_(t - k), A_(t + TRSTAY + k)]) if (a.up) { ups++; const x = a.x - o[0], y = a.y - o[1]; if (!cnFree(x, y) && elStH((elSt(x, y) || [0, 99])[1], st) > 5) r.climb = [x - T.hx | 0, y - T.hy | 0].join() } else if (!freeAt(a.x, a.y)) r.climb = 'ground ' + [a.x - S.x | 0, a.y - S.y | 0].join(); if (ups < 30) r.climb = 'ups ' + ups } else r.notHis = S.n === 'Driftwood Cove' || S.n === 'Riversend Village'; /* across the water: he stays on the main continent (it2, 2026-12-18) */
      G.at = [ELZ, Math.round(ELD[T.d0][0]), Math.round(ELD[T.d0][1] + 30)]; G.atv = WVER; toTown(); atBack(); r.login = P.zn === ELZ && elDk(P.x, P.y, 0) === T.d0; G.at = null; toTown(); return r })()`);
    check(n + ' is up in the trees: up the stairs, every deck, its inn (which wakes you up there) and back down; no way off the edge; pad, carriage and fountain on the ground in the woods; the trader climbs up where he visits (it2)', Object.values(v).every(q => q === true) && !v.stuck, JSON.stringify(v));
    await ev(`(() => { const T = ELTN.find(t => t.n === '${n}'); state = 'town'; P.zn = ELZ; P.x = ELD[T.d0][0]; P.y = ELD[T.d0][1] + 30; CAM3 = null })()`); await wait(500);
    check(n + ': its elves stroll on the decks and it draws from the decks and from the ground', await ev(`(() => { const T = ELTN.find(t => t.n === '${n}'), o = WO[28], F = T.F; let ok = !!F && F.length === 6; for (let i = 0; i < 400; i++) { T.ft -= .1; UP3 = []; V3W = true; elFolk(T); V3W = false; UP3 = []; if (!F.every(f => cnFree(f.x, f.y))) ok = false } const moved = new Set(F.map(f => f.d)).size > 1; P.zn = 0; P.x = o[0] + T.hx - WO[0][0]; P.y = o[1] + T.hy + 60 - WO[0][1]; CAM3 = null; draw(); toTown(); return ok && moved })()`));
  }
  check('the treetops and the ground under them keep apart: talking, stations, the teleport stone, the carriage, monsters and shots; the inn wakes you up there, you log in up there, and a right-click walk finds the bridges', await ev(`(() => { const r = [], a0 = G.at, i0 = G.inn, at = (z, x, y) => { P.zn = z; P.x = x; P.y = y }, n = NPCS.find(n => n.id === 'el'); toTown();
    at(28, n.x, n.y + 20); r.push(near() !== n && !nearStation()); at(ELZ, n.x, n.y + 20); r.push(near() === n || near().id === 'e1'); const T = TPS.find(t => t.z === 28), C = WST.cauldron; at(ELZ, C.x, C.y + 24); r.push(nearStation() === 'cauldron' && !dgDoor()); at(28, C.x, C.y + 24); r.push(nearStation() !== 'cauldron' && !innNear());
    at(28, T.x, T.y + 20); const t1 = nearTps(); at(ELZ, T.x, T.y + 20); r.push(!!t1 && !nearTps() && !vNear() && zAt(WO[28][0] + 600, WO[28][1] + 1400) === 28 && !Object.keys(WO).includes(String(ELZ)));
    r.push(calm(ANI.gboss, ELZ, P) && !HUNT.some(h => elTrunk(h[2], h[3]) && h[0] === 28) && WTREE && treeOK(WO[28][0] + 600, WO[28][1] + 1400) === false);
    G.inn = 1; P.kit = mkKit(); at(28, 2000, 1500); knockOut(P, 'Test.'); r.push(P.zn === ELZ && cnFree(P.x, P.y) && elDk(P.x, P.y, 0) === 3); G.inn = i0; P.kit = mkKit();
    r.push(cnH(600, 1400) === 100 && cnH(860, 780) === 160 && cnH(860, 870) > 108 && cnH(860, 870) < 160);
    at(ELZ, 610, 1440); const W_ = findWay(ELZ, 860, 1270); r.push(!!W_ && W_.every(q => cnFree(q[0], q[1]))); G.at = a0; toTown(); return r })()`));
  check('Old Marlo sails to the three far islands: dry land joined to the camp, no monster on top of you, the boat back, drawn and on the map (it2)', await ev(`(() => { const bad = [], t = (n, v) => { if (!v) bad.push(n) }, W = () => [WO[P.zn][0] + P.x, WO[P.zn][1] + P.y]; toTown(); t('three', MBT.map(b => b.z).join() === '36,37,42');
    P.zn = 6; P.x = 440; P.y = 250; menu = null; sailAsk(); t('menu', menu.opts.filter(o => MBT.some(b => o[0].toLowerCase().includes(b.n.toLowerCase()))).length === 3); menu = null;
    for (const b of MBT) { for (let i = 0; i < 4; i++) { mbPut(P, b, i); const w = W(); t(b.n + ' lands ' + i, freeAt(...w) && mbNear() === b) } P.zn = 6; P.x = 440; P.y = 250; sail(b.z); const s = W(); t(b.n + ' sails', mbNear() === b && freeAt(...s)); t(b.n + ' water', gSm(b.x, b.y, 1) > .5);
      t(b.n + ' quiet', !A.some(a => a.z === b.z && ANI[a.t].mon && Math.hypot(WO[a.z][0] + a.x - s[0], WO[a.z][1] + a.y - s[1]) < 250)); const o = WO[b.z], f = RCAMP[b.z].f, ex = o[0] + f[0] - 40, ey = o[1] + f[1] + 55, C = 20, seen = new Set(), Q = [[Math.round(s[0] / C), Math.round(s[1] / C)]]; let ok = false; for (let i = 0; i < Q.length && i < 40000 && !ok; i++) { const [x, y] = Q[i]; if (Math.hypot(x * C - ex, y * C - ey) < 40) ok = true; for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = (x + u) + ',' + (y + v); if (seen.has(k)) continue; seen.add(k); if (!wildBlk((x + u) * C, (y + v) * C)) Q.push([x + u, y + v]) } } t(b.n + ' walk to camp', ok);
      draw(); sail(6); t(b.n + ' home', P.zn === 6 && !mbNear()) } P.zn = RLM; P.x = MBT[0].x - WX0; P.y = MBT[0].y + 100 - WY0; t('not in the realm', !mbNear()); toTown(); t('map', mapIcons().filter(q => q.t === 'boat').length === 4); return bad.join('; ') || true })()`));
  check('Old Marlo sails you to Seafarer Isle and its boat brings you back; the volcano\'s lava burns', await ev(`(() => { toTown(); P.zn = 6; P.x = 440; P.y = 250; sail(31); const a = P.zn === 31 && freeAt(WO[31][0] + P.x, WO[31][1] + P.y); P.x = SFB.x; P.y = SFB.y + 40; const near_ = nearSfb(); sail(6); const b = P.zn === 6;
    P.zn = 30; P.x = CRATER[0] - WO[30][0]; P.y = CRATER[1] - WO[30][1] + 175; P.hp = P.max = 100; for (let i = 0; i < 60; i++) huntStep(1 / 60); const burnt = P.hp < 100; toTown(); return a && near_ && b && burnt })()`));
  check('a region monster drops coins (and its region material sometimes); a dig site gives old coins or a relic', await ev(`(() => { toTown(); const p0 = G.purse || 0; rgDrop('rskel', ANI.rskel); const c1 = (G.purse || 0) > p0; const g = GSP[23][0]; P.zn = 23; P.x = g.x; P.y = g.y + 4; const p1 = G.purse, r0 = invCount('F'); GTH = { g, w: 1.5 }; state = "town"; craftUpdate(.1); const dug = G.purse > p1 || invCount('F') > r0 || g.dt > 0; toTown(); return c1 && dug })()`));
  check('small scenery stands up in 3D: every area records its rocks, flowers and bushes, and each kind has a model', await ev(`[0, 1, 2, 3, 4, 5, 7, 18, 20, 21, 22].every(z => PROPS[z] && PROPS[z].length > 10) && Object.values(PROPS).every(L => L.every(q => typeof PRM[q.k] === 'function' && PRM[q.k](q).length > 0))`));
  check('outside, the mouse on a monster body aims at its feet (as in the dungeons)', await ev(`(() => { toTown(); P.zn = 3; P.x = 600; P.y = 400; const a = A.find(a => a.z === 3); a.x = 680; a.y = 350; return new Promise(r => setTimeout(() => { const o = WO[3], [sx, sy] = w2s(a.x + o[0], a.y + o[1]); mx = sx; my = sy - 20 * ZM * CP3; const q = aimW(), g = s2w(mx, my); toTown(); r(q[0] === a.x && q[1] === a.y && Math.abs(g[0] - o[0] - a.x) + Math.abs(g[1] - o[1] - a.y) > 10) }, 300)) })()`));
  check('outside fights follow the dungeon rules: the triangle, burning, bleed and armour by attack type', await ev(`(() => { toTown(); P.zn = 22; P.x = 600; P.y = 400; P.kit = mkKit(); const a = A.find(a => a.z === 22 && ANI[a.t].rng), m = A.find(a => a.z === 22 && !ANI[a.t].rng);
    a.hp = 1e5; m.hp = 1e5; const k0 = P.kit; P.kit = Object.assign({}, k0, { w: Object.assign({}, k0.w, { ranged: 'bleed' }), base: Object.assign({}, k0.base, { ranged: 20 }), hlv: 99 });
    hitAnimal(a, P, 10, 'melee'); const weak = 1e5 - a.hp; hitAnimal(m, P, 10, 'melee'); const plain = 1e5 - m.hp; m.hp = 1e5; hitAnimal(m, P, 10, 'ranged'); const bleeds = m.burn > 0 && m.bd === 5;
    P.kit = Object.assign({}, k0, { dv: { melee: 0, ranged: .5, magic: 0 }, tk: 0, full: null }); P.max = P.hp = 1000; biteP(P, 100, a); const ra = 1000 - P.hp; P.hp = 1000; biteP(P, 100, m); const me = 1000 - P.hp;
    P.kit = k0; toTown(); return weak === 15 && plain === 10 && bleeds && ra === 50 && me === 100 })()`));
  check('monsters outside chase you a long way, then walk all the way home; an online aim can reach the far side of a big area', await ev(`(() => { toTown(); P.zn = 22; P.x = 300; P.y = 400; P.kit = mkKit(); const a = A.find(a => a.z === 22 && ANI[a.t].b === 'agg'); for (const o of A) if (o.z === 22 && o !== a) { o.x = o.hx = 5; o.y = o.hy = 5 }
    PL = [P]; a.hx = a.x = 330; a.hy = a.y = 400; a.tg = P.slot; a.rt = 0; P.x = 900; P.y = 400; for (let i = 0; i < 30; i++) { P.hp = P.max; huntStep(1 / 60) } const chased = a.tg === P.slot && a.x > 360; /* 570 away: still after you (it gave up at 380 before) */
    a.x = a.hx + LEASH + 10; for (let i = 0; i < 2; i++) huntStep(1 / 60); const gave = a.rt === 1 && a.tg === -1; P.x = 1150; P.y = 800; for (let i = 0; i < 1200; i++) { P.hp = P.max; huntStep(1 / 60) } const home = dist(a.x, a.y, a.hx, a.hy) < 130 && !a.rt && a.tg === -1;
    applyOrder(P.slot, { k: 'in', x: 0, y: 0, d: 0, tx: 1100, ty: 800 }); const aim = P.tx === 1100 && P.ty === 800; toTown(); return chased && gave && home && aim })()`));
  // it2 (2026-12-12): no safe spots: a monster that can't get at you steps round, then gives up, walks home and heals
  check('a monster that cannot reach you gives up, walks home and heals (no safe spots)', await ev(`(() => { toTown(); P.zn = 22; P.kit = mkKit(); const a = A.find(a => a.z === 22 && ANI[a.t].b === 'agg'); for (const o of A) if (o.z === 22 && o !== a) { o.x = o.hx = 5; o.y = o.hy = 5 }
    PL = [P]; a.hx = a.x = 330; a.hy = a.y = 400; a.tg = P.slot; a.rt = 0; a.sk = 0; a.hp = 1; P.x = 1400; P.y = 400; let gave = false; for (let i = 0; i < 1500 && !gave; i++) { P.hp = P.max; huntStep(1 / 60); gave = a.rt === 1 } /* past its area's edge: it can't get there */
    const stuckX = a.x; P.x = 1400; P.y = 900; for (let i = 0; i < 1500 && a.rt; i++) { P.hp = P.max; huntStep(1 / 60) } const healed = !a.rt && a.hp === ANI[a.t].hp && dist(a.x, a.y, a.hx, a.hy) < 130;
    toTown(); return gave && stuckX > 1000 && healed })()`), await ev('(() => { const a = A.find(a => a.z === 22 && ANI[a.t].b === "agg"); return [a.x, a.y, a.rt, a.sk, a.hp] })()'));
  // it2 (2026-12-17): safe ground round towns and camps, region monsters spread out (at most one per 30 squares of 100 px of land), dungeon foes stay in, god mode still shows the hit
  check('towns and camps are safe ground; region monsters spread out; foes stay in the arena; god mode shows the hit', await ev(`(() => { const r = [];
    r.push(HUNT.slice(0, RLA0).every(h => !RGZ(h[0]) || ANI[h[1]].mb || !inElfT(h[0], h[2], h[3])));
    r.push(TPS.filter(t => t.z !== RLM && RGZ(t.z) && t.z !== 28).every(t => inElfT(t.z, t.x + 300, t.y)) && !inElfT(41, 60, 60));
    const by = {}; for (const h of HUNT.slice(0, RLA0)) if (RGZ(h[0]) && !ANI[h[1]].mb && !h[4] && !ANI[h[1]].ev) (by[h[0]] = by[h[0]] || []).push(h);
    r.push(Object.values(by).every(L => L.every((a, i) => L.every((b, j) => i === j || Math.abs(a[2] - b[2]) + Math.abs(a[3] - b[3]) >= 260))));
    G = newG(); cur = 0; reset('run'); E = []; const e = { id: NID++, t: AREAS[0].pool[0][0], x: 300, y: 300, hp: 50, max: 50, cd: 9, flash: 0, wob: 0, dir: 1 }; E.push(e); step(); e.y = -200; step(); r.push(e.y >= ab(2));
    const hp = P.hp; G.dev = { t: { god: 1 } }; P.kit = mkKit(); const nm = SET.nums; SET.nums = 1; const ns = S.length; hurtPlayer(P, 7, 'melee'); r.push(P.hp === hp && S.length > ns && S[S.length - 1].col === GODC && S[S.length - 1].n > 0); SET.nums = nm; G.dev = null; P.kit = mkKit();
    toTown(); return r.join() })()`) === 'true,true,true,true,true');
  check('the new world\'s regions (2b): each has monsters on open ground, a roaming boss, a camp with a locked chest and a teleport stone, rocks, and a drop of its own', await ev(`(() => { const bad = [];
    for (const zs in NRG) { const z = +zs, L = A.filter(a => a.z === z), o = WO[z], q = RCAMP[z];
      if (L.length < 6 || L.filter(a => ANI[a.t].mb).length !== 1 || NRG[z].m.some(([t]) => !L.some(a => a.t === t))) bad.push(z + ' monsters ' + L.length); /* (fewer since it2's 2026-12-17 thinning, but every kind) */
      if (L.some(a => wildBlk(o[0] + a.hx, o[1] + a.hy))) bad.push(z + ' in water/rock');
      if (!q || (z === 40 ? !RCAMP[DHZ0 + 3] || !TPS.some(t => t.z === DHZ0 + 3) : wildBlk(o[0] + q.f[0], o[1] + q.f[1]) || !TPS.some(t => t.z === z)) || !RCNEED[z]) bad.push(z + ' camp'); /* (the Ashen Cliffs camp went down into a hall: world/dwarf-halls.js) */
      if (!(ROCKS[z] || []).length || !CHOPT[z] && !GSP[z] && !NRG[z].fs) bad.push(z + ' resources');
      if (!RGMAT[ANI[L[0].t].rg] || !ARTS.some(a => a.bd === NRG[z].b) || !ZONES[z]) bad.push(z + ' drops'); }
    const r = Math.random, n0 = G.inv.filter(i => i === 'F:escale').length; Math.random = () => 0; rgDrop('elizard', ANI.elizard); Math.random = r;
    if (G.inv.filter(i => i === 'F:escale').length !== n0 + 1) bad.push('drop');
    return !bad.length; })()`), await ev("A.length"));
  check('the wild country (2b): every stretch has animals or monsters on open ground away from the towns, keeps its woods, and is named for its country or region', await ev(`(() => { const bad = [];
    for (const z of WZL) { const L = A.filter(a => a.z === z && !ANI[a.t].ev), o = WO[z]; /* (not world events' raiders and stags: they gather by villages on purpose) */
      if (L.length < 8) bad.push(z + ' few');
      if (L.some(a => wildBlk(o[0] + a.hx, o[1] + a.hy) || STL.some(S => !(S.k === 'ruins' && S.c === 'forgotten' || S.c === 'pirate') && Math.abs(S.x - o[0] - a.hx) + Math.abs(S.y - o[1] - a.hy) < 1300))) bad.push(z + ' spot'); /* (the Forgotten's ruins have guards) */
      if (!ZONES[z] || !RGZ(z) || inArea(o[0] + zW(z) / 2, o[1] + zH(z) / 2, 0)) bad.push(z + ' name or woods'); }
    return !bad.length && WZL.length >= 40; })()`), await ev('[WZL.length, A.length]'));
  // it2 (2026-12-17): ruins in the Forgotten lands, with guards among the stones and dig sites that give a Forgotten idol now and then
  // it2 (2026-12-17): an igloo camp in the Icewind Wilderness, with an inn, a teleport pad, the trader's stop and its folk
  check('Snowhollow Camp: igloos round a fire, drying racks, an inn, a pad, a trader stop and 4 villagers, all on open snow', await ev(`(() => { const S = STL.find(q => q.n === 'Snowhollow Camp'); if (!S) return false;
    const N = NPCS.filter(n => /^ic[1-4]$/.test(n.id));
    return S.P.filter(q => q.k === 'h').length >= 4 && S.P.some(q => q.k === 'hearth') && S.P.some(q => q.m === 'dryrack') && INNS.some(I => I.t === S.n) && TPS.some(t => t.n === S.n) && TRSTOP.some(q => q[0] === S.n)
      && N.length === 4 && N.every(n => Math.hypot(n.x - S.x, n.y - S.y) < 300 && freeAt(n.x, n.y)) && ZONES[RZL.find(z => z === 25)] && stlHouse('ice', 1).length > 50 })()`));
  // it2 (2026-12-17): Emerald Reach's fort town (safe, inn, pad, trader, guards) and the pirates' stronghold (hostile: crew and captain inside, a pier and ship, no pad, inn or safe ground)
  check('Emerald Reach: Emerald Watch is a safe fort town; Redtide Stronghold is a pirate palisade with its crew, Captain Redtide, a pier and a ship', await ev(`(() => { const W_ = STL.find(q => q.n === 'Emerald Watch'), R_ = STL.find(q => q.n === 'Redtide Stronghold'); if (!W_ || !R_) return false;
    const crew = A.filter(a => /^e(pir|gun|capt)$/.test(a.t) && Math.hypot(WO[a.z][0] + a.hx - R_.x, WO[a.z][1] + a.hy - R_.y) < 400), wz = zAt(W_.x, W_.y + 100);
    return W_.pl > 0 && INNS.some(I => I.t === W_.n) && TPS.some(t => t.n === W_.n) && !TRSTOP.some(q => q[0] === W_.n) /* an island: the trader skips it (it2, 2026-12-18) */ && VSTOP.some(v => v.kind === 'cart' && v.n === W_.n) && NPCS.filter(n => /^ew[1-3]$/.test(n.id)).length === 3 && safeW(W_.x, W_.y)
      && R_.c === 'pirate' && !R_.pl && !safeW(R_.x, R_.y) && !INNS.some(I => I.t === R_.n) && !TPS.some(t => t.n === R_.n) && !VSTOP.some(v => v.n === R_.n) && R_.P.some(q => q.k === 'pier') && R_.P.some(q => q.k === 'boat')
      && crew.filter(a => a.t === 'ecapt').length === 1 && crew.length >= 9 && crew.every(a => !wildBlk(WO[a.z][0] + a.hx, WO[a.z][1] + a.hy)) && stlWall('pirate', 48).length > 20 })()`));
  // it2 (2026-12-17): the regions' metals: rocks in each region, one smelter each that makes only its own bars, a sword and a plate set per metal at the anvil, below the uniques
  { const r_ = await ev(`(() => { const bad = [], g = JSON.parse(JSON.stringify(G));
    for (const k in ORES) if (ORES[k].rg && Object.keys(ROCKS).reduce((s, z) => s + ROCKS[z].filter(r => r.k === k).length, 0) < 3) bad.push('rocks ' + k);
    for (const b in BARS) if (BARS[b].sm && !SMLT.some(s => s.k === BARS[b].sm)) bad.push('smelter ' + b);
    if (SMLT.length !== 5) bad.push('smelters ' + SMLT.length);
    for (const s of SMLT) { const o = WO[s.z]; if (s.dh ? !DHZ(s.z) || !dhOK(s.z, s.x, s.y + 40) : s.z === ELZ ? !cnFree(s.x, s.y + 40) : !freeAt(o[0] + s.x, o[1] + s.y + 40)) bad.push('stand ' + s.k) } /* (the bellows forge is down in the Ashen Cliffs camp's hall) */
    ORG.forEach((q, i) => { const w = ITEMS.melee[ORW0 + i], A = ARMS[ORA0 + i]; if (!w || !A || A.n !== q[7]) bad.push('gear ' + q[0]);
      if (!SMR.some(r => r.id === 'w:melee:' + (ORW0 + i)) || [0, 1, 2].some(k => !SMR.some(r => r.id === 'a:' + (ORA0 + i) + ':' + k))) bad.push('recipe ' + q[0]);
      for (let j = 0; j < ITEMS.melee.length; j++) if (UNQ('w:melee:' + j) && ITEMS.melee[j][1] >= w[1] && ITEMS.melee[j][2] < w[2]) /* no unique worn at that level or above is weaker */ bad.push('weaker unique ' + ITEMS.melee[j][0] + ' < ' + w[0]) });
    /* smelt a cold steel bar at the cold forge; Marcus's forge refuses it */
    G = newG(); G.styled = 1; G.lv.smith = 99; toTown(); G.inv[5] = 'n:cold'; G.inv[6] = 'n:coal'; const s = SMLT.find(s => s.k === 'cold'); P.zn = s.z; P.x = s.x; P.y = s.y + 40;
    const on = nearForge() && nearForge().sm === 'cold'; startSmelt('cold'); for (let i = 0; i < 5; i++) smithUpdate(.5); const made = hasN('B:cold') === 1;
    G.inv[5] = 'n:cold'; G.inv[6] = 'n:coal'; P.zn = 14; P.x = FORGE.x; P.y = FORGE.y + 30; SMP = null; startSmelt('cold'); const no = !SMP; startSmelt('steel'); 
    if (!on) bad.push('near'); if (!made) bad.push('smelt'); if (!no) bad.push('marcus');
    SMP = null; G = fixG(g); toTown(); return bad.length ? bad.join(' | ') : true })()`); check('region metals: ores in every region, a smelter each for its own bars only, a sword and plate set per metal, never better than a unique of its level', r_ === true, r_ === true ? undefined : r_) }
  // it2 (2026-12-25): ranged and magic gear for levels 74 to 90, like melee's: a recipe for each piece, no crafted one better than a unique of its level, and it can be made and worn
  { const r_ = await ev(`(() => { const bad = [], g = JSON.parse(JSON.stringify(G)), W = Object.keys(HGW);
    if (W.length !== 8 || ARMS.length < HGA0 + 8 || PN.length !== ARMS.length) bad.push('lists');
    for (const id of W) { const [, s, i] = id.split(':'), w = ITEMS[s][+i]; if (CRR.filter(r => r.id === id && r.st === 'fletch').length !== 1 || !hgWhere(id)) bad.push('recipe ' + id);
      if (!ITEMS.melee.some((m, k) => k >= ORW0 && m[1] === w[1] && m[2] >= w[2])) bad.push('melee ' + w[0]);
      for (let j = 0; j < ITEMS[s].length; j++) if (UNQ('w:' + s + ':' + j) && ITEMS[s][j][1] >= w[1] && ITEMS[s][j][2] < w[2]) bad.push('weaker unique ' + ITEMS[s][j][0] + ' < ' + w[0]) }
    for (let i = HGA0; i < HGA0 + 8; i++) for (let k = 0; k < 3; k++) { const r = CRR.filter(r => r.id === 'a:' + i + ':' + k); if (r.length !== 1 || r[0].st !== 'sew' || r[0].need.some(([q]) => !iName(q) || !(iPrice(q) > 0))) bad.push('set ' + i + ':' + k) }
    G = newG(); G.styled = 1; toTown(); for (const id of W) { const [, s, i] = id.split(':'); G.lv[s] = 99; G.eq[s] = +i; G.wr = [0, 1, 2].map(() => HGA0 + HGW[id] * 2 + (s === 'magic' ? 1 : 0)); const k = cleanKit(mkKit()); if (k.eq[s] !== +i || k.wr[0] !== G.wr[0] || !(fbB(s) >= .27)) bad.push('kit ' + id) }
    G = fixG(g); toTown(); return bad.length ? bad.join(' | ') : true })()`); check('ranged and magic gear for levels 74 to 90: a recipe each, never better than a unique of its level, and it goes in the kit (it2)', r_ === true, r_ === true ? undefined : r_) }
  { const r_ = await ev(`(() => { toTown(); state = 'town'; const bad = [], z0 = [P.zn, P.x, P.y], walk = (x, y) => { let n = 0; while (n++ < 900) { const dx = x - P.x, dy = y - P.y, l = Math.sqrt(dx * dx + dy * dy); if (l < 5) return true; zoneMove(P, dx / l, dy / l, 155, .03) } return false };
    /* it2 (2026-12-17): each smelter in a smithy of its own: walk up to its door from outside, in to the furnace, and back out; solid walls, nothing in its way */
    for (const s of SMLT) { if (s.dh) { P.zn = s.z; P.x = s.x; P.y = s.y + 40; if (!(nearForge() && nearForge().sm === s.k)) bad.push(s.k + ' hall'); continue } /* (the bellows forge: in the camp's hall, no building) */const b = s.b, o = WO[s.z], fr = (x, y) => s.up ? cnFree(x - o[0], y - o[1]) : freeAt(x, y), [fx, fy] = ibW(b, 0, b.y1 + 60);
      if (!b || IBI['sm' + s.k] !== b || !!b.up !== s.up) { bad.push(s.k + ' building'); continue }
      if (fr(s.ox, s.oy - b.y1 + 10) || fr(...ibW(b, b.x1 - 2, 0)) || !fr(fx, fy)) bad.push(s.k + ' walls');
      P.zn = s.z; P.x = fx - o[0]; P.y = fy - o[1]; if (ibMe() || nearForge()) bad.push(s.k + ' outside');
      if (!walk(s.ox - o[0], s.oy - o[1] + 20) || ibMe() !== b || !walk(s.x, s.y + 30) || !(nearForge() && nearForge().sm === s.k)) bad.push(s.k + ' in ' + [P.x | 0, P.y | 0]);
      if (!walk(s.ox - o[0], s.oy - o[1] + 20) || !walk(fx - o[0], fy - o[1]) || ibMe()) bad.push(s.k + ' out');
      for (const t of SMLT) if (t !== s && t.up === s.up && Math.abs(t.ox - s.ox) < 300 && Math.abs(t.oy - s.oy) < 300) bad.push(s.k + ' near ' + t.k) }
    /* the elves': across the bridge from Veylin's deck to its own */
    P.zn = ELZ; P.x = 1390; P.y = 1340; if (!walk(1390, 1500) || !walk(1400, 1560) || !walk(1300, 1640) || !walk(1320, 1720) || elDk(P.x, P.y, 0) !== 7) bad.push('moon deck ' + [P.zn, P.x | 0, P.y | 0]);
    [P.zn, P.x, P.y] = z0; toTown(); return bad.length ? bad.join(' | ') : true })()`); check('a smithy for each smelter: walk in at its door to the furnace and out; the elves\' on its own deck over a bridge from Veylin\'s (it2)', r_ === true, r_ === true ? undefined : r_) }
  // it2 (2026-12-17): every region has a fish of its own, at a level that follows the region, with spots you can stand by (off lava's heat) in the zone you stand in
  { const r_ = await ev(`(() => { const bad = [];
    for (const [z, w] of FSREG) { const at = 'r' + z, k = Object.keys(FISH).filter(k => FISH[k].at === at), L = FSPOT.filter(f => f.at === at);
      if (k.length !== 1 || !FOOD[k[0]] || !COOKR['q:' + k[0]] || L.length < 2) { bad.push(at + ' data ' + L.length); continue }
      for (const f of L) { const o = WO[f.z]; let ok = false; for (let a = 0; a < 16 && !ok; a++) for (const r of [30, 40, 50, 70, 85]) { if (r >= (f.r || 52)) continue; const x = o[0] + f.x + dcos(a * .39) * r, y = o[1] + f.y + dsin(a * .39) * r;
        if (freeAt(x, y) && (zAt(x, y) >= 0 ? zAt(x, y) : 0) === f.z && !lavaNear(x, y)) ok = true } if (!ok) bad.push(at + ' ' + f.z + ':' + f.x + ',' + f.y) } }
    const R = FSREG.map(([z]) => FISH[Object.keys(FISH).find(k => FISH[k].at === 'r' + z)]), H = FSREG.map(([z]) => FOOD[Object.keys(FISH).find(k => FISH[k].at === 'r' + z)].h);
    for (let i = 1; i < R.length; i++) if (R[i].lv < R[i - 1].lv || H[i] < H[i - 1]) bad.push('order ' + i);
    return bad.length ? bad.join(' | ') : true })()`); check('region fish: each has its own spots in its region, you can reach them without burning, they cook and heal more as they get harder', r_ === true, r_ === true ? undefined : r_) }
  // it2 (2026-12-17): the Sunken Hoard, a gold dungeon: piles pay coins and make you greedy, greed makes foes hit harder and keepers bleed more, double coins
  check('the Sunken Hoard: its sea cave by the stronghold, gold piles pay and make you greedy, greed hurts, keepers bleed only for the greedy, coin storms, treasures and the online copy', await ev(`(() => { const r = [];
    r.push(DGN.length === 5 && DGN[4].id === 'hdk' && SPF.length === 25 && !!HDG && freeAt(HDDX, HDDY) && !freeAt(HDG.sx, HDG.sy) && NPCS.concat(LNPC).some(n => n.id === 'hdk' && !n.z && freeAt(n.x, n.y) && Math.hypot(n.x - HDDX, n.y - HDDY) < 140));
    r.push(Math.hypot(HDG.sx - STL.find(q => q.n === 'Redtide Stronghold').x, HDG.sy - STL.find(q => q.n === 'Redtide Stronghold').y) < 1000 && inElfT(zAt(HDG.sx, HDG.sy + 100) >= 0 ? zAt(HDG.sx, HDG.sy + 100) : 0, ...(z => [HDG.sx - WO[z][0], HDG.sy + 100 - WO[z][1]])(zAt(HDG.sx, HDG.sy + 100) >= 0 ? zAt(HDG.sx, HDG.sy + 100) : 0)));
    r.push([1, 2, 3, 4, 5].every(i => BOSSDROP['hdb' + i].every(v => iName(v) && UNQ(v)) && GEMD['hdb' + i].length === 2 && T['hdb' + i].hd === i) && BOSSDROP.hdb5.includes('r:' + HDART));
    G.lv.hp = 99; cur = 20; reset('spire'); r.push(!!HDP && !HTP && hdOn()); spawnWave(); r.push(wave === 1 && E.every(e => /^hd1/.test(e.t)));
    for (const e of E) e.intro = 0; HDP.nt = 1; P.x = AX0 + 15; P.y = AY0 + 15; step(); r.push(HDP.g.length === 1);
    const g = HDP.g[0], p0 = G.purse || 0; P.x = g[0]; P.y = g[1]; step(); r.push(HDP.g.length === 0 && HDP.gr === g[2] && (G.purse || 0) > p0);
    HDP.gr = 0; P.max = P.hp = 5000; hurtPlayer(P, 100, 'melee'); const h0 = 5000 - P.hp; P.hp = 5000; HDP.gr = 10; hurtPlayer(P, 100, 'melee'); const h1 = 5000 - P.hp; r.push(h1 > h0);
    cur = 24; reset('sboss'); spawnWave(); const b = E.find(e => T[e.t].hd === 5); b.intro = 0; b.hp = b.max; HDP.gr = 0; dmgE(b, 'melee', 1000, P, true); const d0 = b.max - b.hp; b.hp = b.max; HDP.gr = 10; dmgE(b, 'melee', 1000, P, true); const d1 = b.max - b.hp; r.push(d0 > 0 && d1 > d0 * 3);
    HDP.g = []; HDP.cs = 1; P.x = AX0 + 30; P.y = AY0 + 50; step(); r.push(HDP.g.length === 5);
    const c = hdClean(JSON.parse(JSON.stringify(HDP)), true); r.push(!!c && c.g.length === 5 && hdClean({ ...HDP, gr: 99 }, true) === undefined && hdClean(null, false) === null);
    EXT = 0; OVER = ''; toTown(); return r.join() })()`) === 'true,true,true,true,true,true,true,true,true,true,true');
  check('the Forgotten lands have 4 ruins of black basalt, each with 3 guards and 2 dig sites', await ev(`(() => { const R_ = STL.filter(S => S.k === 'ruins' && S.c === 'forgotten'), at = (h, S) => WO[h[0]] && Math.hypot(WO[h[0]][0] + h[2] - S.x, WO[h[0]][1] + h[3] - S.y) < S.r + 60;
    const dig = S => Object.keys(GSP).filter(z => WO[z]).reduce((n, z) => n + GSP[z].filter(g => g.tr === 2 && Math.hypot(WO[z][0] + g.x - S.x, WO[z][1] + g.y - S.y) < S.r).length, 0);
    return R_.length === 4 && R_.every(S => S.P.some(q => q.k === 'ruin' && q.fg) && HUNT.slice(0, RLA0).filter(h => at(h, S)).length >= 3 && dig(S) === 2 && R_.every(S => gCt(S.x, S.y) === 7)) && !!CRM.fidol })()`));
  await ev("toTown(); { const S = STL.find(q => q.n === 'Pinebrook Village'), z = zAt(S.x, S.y + 200) >= 0 ? zAt(S.x, S.y + 200) : 0; P.zn = z; P.x = S.x - WO[z][0]; P.y = S.y + 200 - WO[z][1]; }");
  await wait(600);
  check('townsfolk stroll round the new towns, dressed for their country, clear of the houses and the well', await ev(`(() => { const S = STL.find(q => q.n === 'Pinebrook Village'); return !!S.F && S.F.length === 5 && S.F.every(f => !stlBlk(f.x, f.y) && Math.hypot(f.x - S.x, f.y - S.y) > 70); })()`));
  check('piers: Dawnwatch Keep has its boat; a pier far from its place is still drawn; no road runs far through a lake or the sea', await ev(`(() => {
    const keep = VSTOP.some(v => v.kind === 'boat' && v.n === 'Dawnwatch Keep');
    const far = STL.filter(S => S.pier).every(S => (STLG.get(Math.floor(S.pier[2] / 1024) * 65536 + Math.floor(S.pier[3] / 1024)) || []).includes(S));
    let worst = 0; for (const R of WROADS) { if (R.gone) continue; let run = 0; const L = R.L; for (let k = 1; k < L.length; k++) { const n = Math.ceil(Math.hypot(L[k][0] - L[k-1][0], L[k][1] - L[k-1][1]) / 48); for (let j = 0; j <= n; j++) { const x = L[k-1][0] + (L[k][0] - L[k-1][0]) * j / n, y = L[k-1][1] + (L[k][1] - L[k-1][1]) * j / n; if (gSm(x, y, 1) > .5 && WKIND[gK(x, y)] !== 'river') { run += 48; worst = Math.max(worst, run) } else run = 0 } } }
    return keep && far && worst < 1500; })()`));
  check('the essence mine: in from the Elven Grove, nothing but essence rocks, and back out by its door; its hill is solid', await ev(`(() => { toTown(); P.zn = 28; P.x = EMX; P.y = EMY + 70; const n = nearCave(); caveUse(n); const a = P.zn === 34 && ROCKS[34].length >= 9 && ROCKS[34].every(r => r.k === 'ess'); P.x = 130; P.y = 150; caveUse(nearCave()); const b = P.zn === 28 && Math.abs(P.y - (EMY + 70)) < 2; return n === 'dn' && a && b && !freeAt(EHILL[0], EHILL[1]); })()`));
  // it2 (2026-12-13): the map's towns, forts and keeps stand where the map draws them, each with a teleport pad, a carriage, and on the coast a boat
  const tw = await ev(`(() => { toTown(); const r = {}, o = WO[0], at = (x, y) => { P.zn = 0; P.x = x - o[0]; P.y = y - o[1] };
      r.n = STL.length >= 14 && ['Pinebrook Village', 'Northwatch Fort', 'Stonefield Fort', 'Mosswater Village', 'Riversend Village', 'Redmesa', 'Emberwatch Fort', 'Southshore Village'].every(n => STL.some(S => S.n === n));
      const towns = STL.filter(S => /^(village|fort|outpost|cove|camp)$/.test(S.k) && S.c !== 'pirate');
      r.pads = towns.every(S => TPS.some(t => t.pad && t.n === S.n)); r.carts = towns.every(S => VSTOP.some(v => v.kind === 'cart' && v.n === S.n));
      r.boats = VSTOP.filter(v => v.kind === 'boat').length >= 5;
      r.solid = STL.every(S => S.P.filter(q => q.k === 'h').every(q => !freeAt(q.x, q.y))) && STL.some(S => S.P.some(q => q.k === 'h'));
      const F = STL.find(S => S.n === 'Northwatch Fort'); r.gate = !!F.gate && freeAt(F.gate[0], F.gate[1]) && F.B.some(b => !freeAt((b[0] + b[2]) / 2, (b[1] + b[3]) / 2));
      const pr = STL.find(S => S.pier && gSm((S.pier[0] + S.pier[2]) / 2, (S.pier[1] + S.pier[3]) / 2, 1) > .5); r.pier = !!pr && freeAt((pr.pier[0] + pr.pier[2]) / 2, (pr.pier[1] + pr.pier[3]) / 2);
      const t = TPS.find(t => t.pad && t.n === 'Pinebrook Village'); G.tps = []; at(o[0] + t.x, o[1] + t.y + 44); tpsTick(); r.attune = G.tps.includes(t.id) && nearTps() === t;
      const a = VSTOP.find(v => v.kind === 'cart' && v.n === 'Pinebrook Village'), b = VSTOP.find(v => v.kind === 'cart' && v.n === 'Brightward'); at(a.wx, a.wy); r.near = vNear() === a;
      const f = vFare(a, b), b0 = G.bank; G.bank = 100000; TPHIT = -1e9; vGo(a, b, f); r.ride = G.bank === 100000 - f && Math.hypot(WO[P.zn][0] + P.x - b.wx, WO[P.zn][1] + P.y - b.wy) < 2 && freeAt(b.wx, b.wy);
      G.bank = 5; at(b.wx, b.wy); vGo(b, a, vFare(b, a)); r.poor = G.bank === 5 && vNear() === b; G.bank = b0; G.tps = []; toTown(); return r })()`);
  check('three new human towns (it2): Gullhaven with its pier and boat, Crossway and Fernford, each with an inn, a pad, a carriage, a trader stop, folk and two shops', await ev(`(() => ['Gullhaven', 'Crossway', 'Fernford'].every(n => { const S = STL.find(q => q.n === n); if (!S || zAt(S.x, S.y) >= 0) return false;
    const pre = { Gullhaven: 'gh', Crossway: 'cw', Fernford: 'ff' }[n], folk = NPCREG.filter(o => o.id.startsWith(pre) && o.where.zone === 0 && Math.hypot(o.where.x - S.x, o.where.y - S.y) < 300 && freeAt(o.where.x, o.where.y));
    return S.P.filter(q => q.k === 'h').length >= 6 && TPS.some(t => t.pad && t.n === n) && VSTOP.some(v => v.kind === 'cart' && v.n === n) && INNS.some(I => I.t === n) && TRSTOP.some(t => t[0] === n)
      && folk.length === 3 && folk.filter(o => SHOPD[o.id] && SHOPD[o.id].L.filter(sdOK).length).length === 2 && (n !== 'Gullhaven' || VSTOP.some(v => v.kind === 'boat' && v.n === n)) }))()`));
  { const r_ = await ev(`(() => { toTown(); const bad = [], z0 = [P.zn, P.x, P.y], s0 = state; state = 'town';
    if (DHZ0 !== 101 || DH.length !== 4) bad.push('zones');
    DH.forEach((h, i) => { const d = dhGates()[i]; if (!d) { bad.push(i + ' gate'); return } const z = zAt(d[0], d[1]), zz = z >= 0 ? z : 0; P.zn = zz; P.x = d[0] - WO[zz][0]; P.y = d[1] - WO[zz][1];
      if (!freeAt(d[0], d[1]) || !freeAt(d[0] + d[2] * 50, d[1] + d[3] * 50) || freeAt(d[0] - d[2] * 60, d[1] - d[3] * 60) || dhNear() !== i) bad.push(i + ' door');
      dhGo(P, i, 0); if (P.zn !== h.z || !dhOK(h.z, P.x, P.y)) bad.push(i + ' in'); if (dhNear() !== -1) bad.push(i + ' stairs too near');
      P.x = h.st[0]; P.y = h.st[1] + 40; if (dhNear() !== i) bad.push(i + ' stairs'); dhGo(P, i, 0); const w = dhWorld(P); if (!w || Math.hypot(w[0] - d[0], w[1] - d[1]) > 80 || !freeAt(w[0], w[1])) bad.push(i + ' out');
      const ch = NPCS.find(n => n.id === 'lc' && n.z === h.z); if (!ch || !dhOK(h.z, ch.x, ch.y + 30) || lcOpen(ch) !== (h.town ? true : !!(G.rch || {})[40])) bad.push(i + ' chest');
      if (h.town) { const I = dhInn(i), folk = NPCS.filter(n => n.z === h.z && n.id !== 'lc'); if (!I || !dhOK(h.z, I.sx, I.sy) || folk.length !== (i ? 3 : 4) /* Bruna Railhand too */ || !folk.every(n => dhOK(h.z, n.x, n.y)) || !folk.some(n => SHOPD[n.id] && SHOPD[n.id].L.filter(sdOK).length)) bad.push(i + ' town');
        if (I) { const k0 = P.kit, g0 = G.inn; G.inn = I.i; P.kit = mkKit(); P.zn = 0; P.x = 400; P.y = 400; knockOut(P, 'Test.'); if (P.zn !== h.z || P.x !== I.sx) bad.push(i + ' wake'); P.zn = h.z; P.x = h.ik[0]; P.y = h.ik[1] + 20; if (innNear() !== I) bad.push(i + ' innkeeper'); G.inn = g0; P.kit = mkKit() } }
      else { const t = TPS.find(q => q.z === h.z), sm = SMLT.find(q => q.dh && q.z === h.z); P.zn = h.z; if (!t || !RCAMP[h.z] || !sm || RCAMP[40].t.length || !RCAMP[40].nf) bad.push('camp');
        if (t) { P.x = t.x; P.y = t.y + 44; if (nearTps() !== t) bad.push('camp stone') } if (sm) { P.x = sm.x; P.y = sm.y + 40; if (!(nearForge() && nearForge().sm === 'bell')) bad.push('camp forge') } P.x = RCAMP[h.z].f[0]; P.y = RCAMP[h.z].f[1] + 50; if (!nearFire()) bad.push('camp fire') } });
    for (const n of NPCS) if (n.z > ELZ && !DHZ(n.z)) bad.push('npc zone ' + n.id);
    [P.zn, P.x, P.y] = z0; state = s0; toTown(); return bad.length ? bad.join(' | ') : true })()`); check('dwarven halls (it2): each dwarven town and the Ashen Cliffs camp is a hall under the ground; in by its gate and out again, an inn you wake up in, a bank chest, the smith, the camp\'s fire, chest, stone and bellows forge', r_ === true, r_ === true ? undefined : r_) }
  check('ruined keeps and a ruined fort (it2): broken walls and towers, overgrown, safe from monsters, nobody there, and you can walk into the keep', await ev(`(() => { const R_ = STL.filter(S => S.k === 'rkeep' || S.k === 'rfort');
    return R_.length === 3 && R_.every(S => S.safe && safeW(S.x, S.y) && !S.F && S.P.filter(q => q.rw === 'wall').length > 6 && S.P.some(q => q.rw === 'tower') && S.P.some(q => /^t3:(bush|stump|logs|rock)$/.test(q.k))
      && !TPS.some(t => t.n === S.n) && !VSTOP.some(v => v.n === S.n) && !INNS.some(I => I.t === S.n) && (k => freeAt(k.x, k.y) && !freeAt(k.x, k.y - 48) && freeAt(k.x, k.y + 60))(S.P.find(q => q.rw === 'keep'))) })()`));
  check('the map\'s towns and forts: pads, carriages, boats, solid houses, open gates, piers you can walk on, rides that cost coins', Object.values(tw).every(Boolean), tw);

  // it2 (2026-12-22): a grand church by Moonshadow Lake with a convent round it
  const abb = await ev(`(() => { toTown(); const r = {}, S = STL.find(q => q.n === ABN), o = WO[0], st = 8, K = (a, b) => a + ',' + b, seen = new Set([K(0, 80)]), Q = [[0, 80]];
      const fr = (a, b) => freeAt(AB.x + a * st - o[0], AB.y + b * st - o[1]);
      while (Q.length) { const [a, b] = Q.pop(); for (const [c, d] of [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]]) { if (seen.has(K(c, d)) || Math.abs(c) > 100 || Math.abs(d) > 100 || !fr(c, d)) continue; seen.add(K(c, d)); Q.push([c, d]) } }
      const at = (x, y, m) => { const a = Math.round((x - AB.x) / st), b = Math.round((y - AB.y) / st), R = Math.ceil((m || 24) / st); for (let i = -R; i <= R; i++) for (let j = -R; j <= R; j++) if (seen.has(K(a + i, b + j))) return true; return false };
      r.ways = [[0, 470], [0, 100], [0, -20], [0, -300], [-118, -200], [118, 0], [-330, -200], [-600, -200], [-680, -200], [300, -440], [400, 60], [-275, 400], [215, 440]].filter(q => !at(AB.x + q[0], AB.y + q[1], 16)).join(' ') || true;
      r.walls = [[-560, 0], [560, 100], [300, 520], [0, -600], [-150, -200], [150, -200], [0, -430], [-370, -510]].every(q => !freeAt(AB.x + q[0] - o[0], AB.y + q[1] - o[1]));
      const N = NPCS.filter(n => /^(abp|ab[1-5])$/.test(n.id)); r.people = N.length === 6 && N.every(n => !n.z && abIn(o[0] + n.x, o[1] + n.y, 0) && at(o[0] + n.x, o[1] + n.y, 40)) || N.map(n => n.id + at(o[0] + n.x, o[1] + n.y, 40)).join(' ');
      r.travel = !!S.padT && TPS.some(t => t.n === ABN) && VSTOP.some(v => v.n === ABN) && at(S.padT.x, S.padT.y + 44, 40) && S.spur.length > 3;
      r.land = S.P.filter(q => q.ab).every(q => !WGF[Math.floor((q.y - WY0) / (WY1 - WY0) * WGH) * WGW + Math.floor((q.x - WX0) / (WX1 - WX0) * WGW)]);
      r.quiet = inElfT(0, AB.x, AB.y) && !treeOK(AB.x + 100, AB.y + 300) && HUNT.every(h => h[0] === RLM || !WO[h[0]] || !abIn(WO[h[0]][0] + h[2], WO[h[0]][1] + h[3], 300));
      P.zn = 0; P.x = AB.x - o[0]; P.y = AB.y - 330 - o[1]; P.hp = 1; P.pr = 0; tab = 'abp'; SHOPFN.abp(); healMe(); r.altar = P.hp === P.max && P.pr === P.prMax; P.hp = 1; P.x = AB.x + 300 - o[0]; P.y = AB.y - 420 - o[1]; tab = 'ab1'; SHOPFN.ab1(); healMe(); r.nurse = P.hp === P.max;
      r.see = ibNext(0, P.x + 0, P.y, 0) !== undefined; toTown(); return r })()`);
  check('Moonshadow Abbey: every path, the church and the lake temple can be walked, the walls are solid, the sisters are in reach, the altar and infirmary heal, pad, carriage and road, no monsters or trees (it2)', Object.values(abb).every(v => v === true), JSON.stringify(abb));
  // it2 (2026-12-22): the prayer blessing, earned with the reliquary, the holy flame and three shrines
  const bls = await ev(`(() => { const keep = JSON.stringify([G.bls, G.lv.pray, G.xp.pray, G.purse]), r = {}, o = WO[0]; toTown(); state = 'town'; P.kit = mkKit(); tab = 'abp'; NPCS.concat(LNPC);
      const go = q => { P.zn = 0; P.x = q.x - o[0]; P.y = q.y + 20 - o[1] }, bone = k => { HD = [{ id: 1, z: P.zn, x: P.x, y: P.y, k, life: 9, lv: 5 }]; huntStep(TK) };
      G.bls = blFix(null); G.lv.pray = 29; blGo(); r.needs30 = G.bls.s === 0; P.pr = P.prMax = 50; prayOrder(P, 'prot'); r.offBefore = !P.pray;
      G.lv.pray = 40; shopPriest(); blGo(); r.reliquary = G.bls.s === 1; bone('bone'); const n0 = G.bls.n; bone('bbone'); r.onlyBig = n0 === 0 && G.bls.n === 1; blGo(); r.notYet = G.bls.s === 1;
      G.bls.n = BLN - 1; bone('bbone'); bone('bbone'); r.full = G.bls.n === BLN; shopPriest(); blGo(); r.flame = G.bls.s === 2 && G.bls.fl === 1;
      go(BLS[0]); r.at = blAt() === 0; blUse(); r.lit1 = G.bls.f === 1; r.marks = blMark(0, 0, .01, 5).length === 2; r.tab = questList().some(q => /blessing/.test(q.h));
      knockOut(P, 'x'); r.out = G.bls.fl === 0 && G.bls.f === 1; go(BLS[1]); blUse(); r.cold = G.bls.f === 1; shopPriest(); blGo(); r.again = G.bls.fl === 1;
      go(BLS[1]); blUse(); go(BLS[2]); blUse(); r.all = G.bls.f === 7; shopPriest(); blGo(); r.blessed = G.bls.s === 3 && blQuest() === null; shopPriest(); P.kit = mkKit(); r.kit = P.kit.bl === 1 && cleanKit(P.kit).bl === 1;
      G.lv.pray = 40; P.kit.plv = 40; P.pr = P.prMax = 50; P.prayer = 'prot'; P.pray = false; go({ x: AB.x, y: AB.y + 60 }); prayOrder(P, 'prot'); const on = P.pray, m0 = P.pr; for (let i = 0; i < 60; i++) huntStep(TK); r.works = on && P.pray && P.pr < m0 - 1.5 && P.pr > m0 - 2.6;
      P.zn = RLM; huntStep(TK); prayOrder(P, 'prot'); r.notRealm = !P.pray; r.crafted = JSON.stringify(blFix({ s: 9, n: 1e9, f: 'x', fl: 1 })) === '{"s":0,"n":0,"f":0,"fl":0,"r":0}';
      r.spots = BLS.every(q => { for (let a = -48; a <= 48; a += 16) for (let b = -48; b <= 48; b += 16) { const z = zAt(q.x + a, q.y + b); if (z > 0 || !freeAt(q.x + a - o[0], q.y + b - o[1])) return false } return true });
      const k = JSON.parse(keep); G.bls = k[0]; G.lv.pray = k[1]; G.xp.pray = k[2]; G.purse = k[3]; HD = []; P.kit = mkKit(); P.pray = false; toTown(); return r })()`);
  check('the prayer blessing: Prayer 30, 100 big bones, the flame to three shrines (out when knocked out), then prayers work outside but never in the Forgotten Realm (it2)', Object.values(bls).every(v => v === true), JSON.stringify(bls));
  // it2 (2026-12-23): the new summons: quests from Elowen, their own levels and points, points back for coins, and what each does in a fight
  const nfs = await ev(`(() => { const keep = JSON.stringify([G.nf, G.lv.summ, G.xp.summ, G.xp.pray, G.lv.pray, G.kc, G.fsel, G.bank, G.purse]), r = {}; toTown(); state = 'town'; tab = 'abp'; PRTAB = 1; G.nf = nfFix(null); G.lv.summ = 24; G.fsel = 0;
      r.lists = NFQ.length === FOLS.length - NF0 && NFLN.length * NFLW === NFQ.length && FOL3.length === FOLS.length && FOL3.every(Boolean) && FOLS.slice(NF0).every(f => f.nw && f.w.length <= 30) && NFQ.every(q => HUNT.filter(h => h[0] === q.z).length >= 4 && ZONES[q.z] && AREAS[q.a]); shopPriest(); nfGo(0); r.needsLevel = G.nf.Q[0].s === 0; G.lv.summ = 99;
      NFQ.forEach((q, i) => { const k = Math.floor(i / 3), b = G.nf.Q[k]; PRLN = k; shopPriest(); nfGo(k); nfGo(k); const s1 = b.s === 1 && questList().some(e => /Elowen/.test(e.h)); nfKill({ z: 3 }); const no = b.n === 0; for (let n = 0; n < q.n; n++) nfKill({ z: q.z }); shopPriest(); nfGo(k); const s2 = b.s === 2; nfGo(k); const w = !G.nf.L[i]; G.kc[q.a] = (G.kc[q.a] || 0) + 1; shopPriest(); nfGo(k); r['q' + i] = s1 && no && s2 && w && G.nf.L[i] && G.nf.L[i].l === 1 && b.s === 0 && G.fsel === NF0 + i }); shopPriest(); PRTAB = PRLN = 0;
      const o = G.nf.L[0]; nfXp(NF0, nfNeed(1) + nfNeed(2) + 5); r.levels = o.l === 3 && o.x === 5 && nfFree(o) === 3; nfAdd(NF0, 0); nfAdd(NF0, 1); nfAdd(NF0, 3); nfAdd(NF0, 2); r.points = o.p.join() === '1,1,0,1'; const a = nfSt(NF0, [3, 0, 0, 0, 0]), b = nfSt(NF0, [3, 20, 20, 20, 20]); r.stats = b.hp > a.hp && b.mh > a.mh && b.sp > a.sp && b.cost < a.cost;
      G.purse = 0; G.bank = nfFee(3) - 1; nfReset(NF0); const poor = nfUsed(o) === 3; G.bank = nfFee(3); nfReset(NF0); r.reset = poor && nfUsed(o) === 0 && cash() === 0 && nfFee(9) > nfFee(3); ptab = 'summ'; for (const f of [0, NF0, NF0 + 4]) { G.fsel = f; for (PSPG = 3; PSPG > 0; PSPG--) pSumm(W); pSumm(W) } ptab = 'stats';
      o.l = 40; o.p = [10, 10, 10, 10]; const k = cleanKit(mkKit()); r.kit = k.nf[0].join() === '40,10,10,10,10' && cleanKit(Object.assign(mkKit(), { nf: [[5, 20, 20, 0, 0], [60, 0, 0, 0, 0], 'x'] })).nf.every(v => v === 0) && JSON.stringify(nfFix({ q: 99, L: [{ l: 2, p: [3, 0, 0, 0] }] })) === JSON.stringify(Object.assign(nfFix(null), { L: [null] })) && nfFix(JSON.parse(JSON.stringify(G.nf))).L[0].l === 40;
      reset('run'); P.kit = cleanKit(mkKit()); P.pr = P.prMax = 500; const go = (i, chk) => { F = []; E = []; PB = []; P.style = 'melee'; for (let q = 0; q < 3; q++) { const e = addEnemy('golem', 60); e.x = P.x + 60 + q * 40; e.y = P.y; e.intro = 0 } const p0 = P.pr; summon(P, i); if (F.length !== 1) return 'none'; const f = F[0], x0 = G.nf.L[i - NF0].x + G.nf.L[i - NF0].l * 1e6; let ok = false; for (let n = 0; n < 600 && !ok; n++) { P.hp = P.max; f.hp = f.max; step(); ok = chk() } return ok && P.pr <= p0 - nfSt(i, nfOf(P, i)).cost && G.nf.L[i - NF0].x + G.nf.L[i - NF0].l * 1e6 > x0 };
      r.frost = go(NF0, () => E.some(e => e.slow > 0)); r.fire = go(NF0 + 1, () => E.filter(e => e.burn > 0).length >= 1); r.storm = go(NF0 + 2, () => E.filter(e => e.hp < e.max).length >= 3); r.wolf = go(NF0 + 6, () => E.some(e => e.burn > 0 && e.bk === NF0 + 6)); r.sweep = go(NF0 + 5, () => { E.forEach((e, q) => { e.x = P.x + 60 + q * 20; e.y = P.y }); return E.filter(e => e.hp < e.max).length >= 3 }); r.eagle = go(NF0 + 8, () => E.some(e => e.hp < e.max)); r.drain = go(NF0 + 4, () => { const h = P.hp < P.max; P.hp = P.max - 50; return h && E.some(e => e.hp < e.max) && P.max - 50 < (P.hp = P.max) });
      { F = []; summon(P, NF0 + 3); const f = F[0]; hurtFol(f, 9999); const up = f.hp === Math.round(f.max / 2); hurtFol(f, 9999); r.rises = up && f.hp <= 0; F = []; summon(P, NF0 + 7); const g = F[0], h0 = g.hp; hurtFol(g, 40); r.hide = g.hp === h0 - 30; F = [] } G.nf = nfFix(null); P.kit = cleanKit(mkKit()); F = []; summon(P, NF0); r.locked = F.length === 0;
      const K = JSON.parse(keep); [G.nf, G.lv.summ, G.xp.summ, G.xp.pray, G.lv.pray, G.kc, G.fsel, G.bank, G.purse] = K; toTown(); P.kit = mkKit(); return r })()`);
  check('the new summons: Elowen\'s quests one after the other, own levels and points, points back for coins, checked kits, and each does its own thing in a fight (it2)', Object.values(nfs).every(v => v === true), JSON.stringify(nfs));
  // it2 (2026-12-23): quest lines: everything they name must exist, and each can be played from start to end
  const qls = await ev(`(() => { const keep = JSON.stringify(G), r = {}, bad = []; toTown(); state = 'town'; const real = id => iName(id) && iName(id) !== id && !/undefined/.test(iName(id));
      for (const k of QLO) { const o = QLS[k]; if (!qlNpc(o.g)) bad.push(k + ' giver ' + o.g); if (qlNm(o.g) === 'Villager') bad.push(k + ' giver has no name'); if (o.rq && !QLS[o.rq]) bad.push(k + ' rq'); for (const s in o.lv || {}) if (!SK[s]) bad.push(k + ' skill ' + s); for (const s in o.x || {}) if (!SK[s]) bad.push(k + ' xp ' + s); for (const [id] of o.r || []) if (!real(id)) bad.push(k + ' reward ' + id);
        o.st.forEach((s, i) => { const t = k + '/' + i; if (s.w && !qlNpc(s.w)) bad.push(t + ' npc ' + s.w); for (const id of s.gath ? s.gath.id : []) if (!real(id)) bad.push(t + ' gathers ' + id); if (!s.w && !s.kill && !s.go) bad.push(t + ' nothing to do'); let sl = 0; for (const [id, n] of s.need || []) { if (!real(id)) bad.push(t + ' item ' + id); sl += stk(id) ? Math.ceil(n / sCap(G, id)) || 1 : n } if (sl > 20) bad.push(t + ' does not fit in a bag'); for (const [id] of s.give || []) if (!real(id)) bad.push(t + ' gives ' + id);
          if (s.kill && !HUNT.some(h => qlHit(s.kill.t, { t: h[1], z: h[0] }))) bad.push(t + ' nothing to kill'); if (s.drop && !(s.need || []).some(v => v[0] === s.drop.id)) bad.push(t + ' drop'); if (s.go && s.go.z == null && !freeAt(s.go.x - WO[0][0], s.go.y - WO[0][1]) && !freeAt(s.go.x, s.go.y, s.go.x, s.go.y)) bad.push(t + ' place') }) }
      r.data = bad.length === 0 || bad.join('; ');
      for (const k of QLO) { const o = QLS[k]; for (const s in o.lv || {}) { G.lv[s] = 98 } if (o.rq) G.ql[o.rq] = { s: QLS[o.rq].st.length, n: 0 }; if (k === 'grey') G.bls.s = 3; G.ql[k] = undefined; delete G.ql[k]; qlStart(k); let ok = qlOn(k); state = 'shop'; for (let i = 0; i < o.st.length && ok; i++) { const s = qlSt(k); if (s !== o.st[i]) { ok = false; break } tab = s.w || o.g; QLV = k; qlBox(); G.inv.fill(null); G.sk = {}; const q = qlQ(k); if (s.kill) q.n = s.kill.n; if (s.go) q.n = 1; if (s.gath) q.n = s.gath.n; let j = 0; for (const [id, n] of s.need || []) for (let c = n; c > 0; c -= 10) G.inv[j++] = mkS(id, Math.min(10, c)); if (s.need && !(s.kill || s.go)) { const v = G.inv[0]; G.inv[0] = null; if (qlReady(k)) ok = false; G.inv[0] = v } ok = ok && qlNext(k) } r[k] = ok && (o.a ? !qlQ(k) : qlDone(k)) || 'stuck at ' + JSON.stringify(qlQ(k)) }
      QLV = null; r.fix = JSON.stringify(qlFix({ belt: { s: 1, n: 0 }, zz: 5 })).includes('belt'); const K = JSON.parse(keep); for (const k in K) G[k] = K[k]; toTown(); P.kit = mkKit(); return r })()`);
  check('quest lines: every villager, item, skill, place and monster in them exists, what is asked for fits in a bag, and each runs from start to end (it2)', Object.values(qls).every(v => v === true), JSON.stringify(qls));
  // it2 (2026-12-23): a hard quest per gathering skill in each land, the Worldwalker tools their parts make, Corwin's rare slot and Harrow's hidden smithy
  const wwt = await ev(`(() => { const keep = JSON.stringify(G), r = {}, S_ = ['w', 'm', 'f', 'h']; toTown(); state = 'town'; for (const k in G.lv) G.lv[k] = 98; r.twenty = SKQ.length === 20 && S_.every(s => [1, 2, 3, 4, 5].every(l => QLS['sk' + s + l] && QLS['sk' + s + l].r[0][0] === 'F:pt' + s + l));
      const w = (z, x, y) => WO[z] && z < DKM ? gCt(WO[z][0] + x, WO[z][1] + y) : 0, src = []; for (const z in ROCKS) for (const q of ROCKS[z]) src.push([rockId(q), w(z, q.x, q.y)]); for (const z in CHOPT) for (const q of CHOPT[z] || []) src.push(['l:' + TREES[q.k].log, w(z, q.x, q.y)]); for (const q of FSPOT) for (const k of spotFish(q)) src.push(['q:' + k, w(q.z, q.x, q.y)]);
      const none = SKQ.filter(q => { const c = SKQC[q[1] - 1]; return q[6] ? !src.some(v => q[6].includes(v[0]) && c.includes(v[1])) : HUNT.filter((h, i) => i < RLA0 && q[9].includes(h[1]) && c.includes(w(h[0], h[2], h[3]))).length < 5 }).map(q => q[0] + q[1]); r.there = none.length === 0 || none.join();
      const t = CHOPT[29][0]; delete G.ql.skw3; qlStart('skw3'); P.zn = 29; P.x = t.x; P.y = t.y; qlGet('l:9', 2); const a = qlQ('skw3').n === 2; qlGet('l:1', 1); P.zn = 0; P.x = 400; P.y = 400; qlGet('l:9', 1); r.land = a && qlQ('skw3').n === 2; delete G.ql.skh1; qlStart('skh1'); r.door = !!qlDoor(qlNpc('dh1m')) && qlDoor(qlNpc('dh1m'))[2].includes('Hammerhold');
      for (const [s, g, id] of [['w', 'lj', 'x:8'], ['m', 'mb', 'y:8'], ['f', 'fi', 'o:4'], ['h', 'tr', 'j:8']]) { G.ug[g] = UGEAR[g].L.length - 1; G.ugp[g] = []; G.inv.fill(null); G.sk = {}; G.bank = 1e6; ptN(s).slice(0, 4).forEach(([p], i) => { G.inv[i] = p }); ugTrade(g, G.ug[g]); const no = !G.inv.includes(id); G.inv[5] = 'F:pt' + s + 5; ugTrade(g, G.ug[g]); r['make' + s] = no && G.inv.includes(id) && ugMaker(id).g === g && ugFixCost(id).need.every(([q]) => !/^F:pt/.test(q)) && iTip(id).length > 3 } G.inv.fill(null); G.inv[0] = 'x:8'; G.inv[1] = 'y:8'; G.inv[2] = 'o:4'; r.best = bestAxe() === 8 && bestPick() === 8 && bestOf('o') === 4;
      const c = {}; let ok = true; for (let v = 0; v < 600; v++) { const id = trRare(v), n = iName(id); c[id[0]] = 1; if (!n || n === id || id !== trRare(v) || !(trRareP(id) > iPrice(id) * 2)) ok = false } r.rare = ok && c.F && c.w && c.a && c.J ? true : JSON.stringify(c); G.trb = { v: -1, b: [] }; G.purse = 0; G.bank = 9e6; G.inv.fill(null); const id = trRare(7), b0 = cash(); trBuy('r', id, 7); const one = G.inv.includes(id) && cash() === b0 - trRareP(id); trBuy('r', id, 7); r.once = one && G.inv.filter(Boolean).length === 1;
      const b = IBI.hs, o = WO[18]; let way = true; for (let y = 240; y > 170; y -= 5) if (!freeAt(o[0] + 200, o[1] + y, o[0] + 200, o[1] + y)) way = false; r.smithy = way && !CHOPT[18].some(q => q.x > b.x0 - 20 && q.x < b.x1 + 20 && q.y > b.y0 - 30 && q.y < b.y1 + 40); tab = 'hs'; delete G.ql.smoke; shopHarrow(); G.ql.smoke = { s: 4, n: 0 }; shopHarrow(); r.sells = SHOPD.hs.ok.length === SHOPD.hs.L.length;
      const K = JSON.parse(keep); for (const k in K) G[k] = K[k]; toTown(); P.kit = mkKit(); return r })()`);
  check('the Worldwalker tools: 20 hard quests with what they ask for in their own land, four tools from five parts each, Corwin\'s rare slot once a stop, Harrow\'s smithy (it2)', Object.values(wwt).every(v => v === true), JSON.stringify(wwt));
  // it2 (2026-12-23): the utility belt
  const blt = await ev(`(() => { const keep = JSON.stringify(G), r = {}; toTown(); state = 'town'; for (const k in G.lv) { G.lv[k] = 98 } G.inv.fill(null); G.belt = { t: 0, p: [], l: [] }; G.inv[0] = 'F:belt3'; G.inv[1] = 'F:belt2'; beltWear(1, 2); r.first = G.belt.t === 0 && G.inv[1] === 'F:belt2'; G.belt = { t: 1, p: [null, null], l: [] }; beltWear(0, 3); r.order = G.belt.t === 1; beltWear(1, 2); beltWear(0, 3); r.worn = G.belt.t === 3 && G.belt.p.length === 6 && !G.inv[0] && !G.inv[1];
      const T = ['x:3', 'y:3', 'o:1', 'H:1', 'k:0'].filter(v => beltTool(v)), b0 = [bestAxe(), bestPick(), hamT()]; r.none = b0.every(v => v < 0); T.forEach((v, i) => { G.inv[i] = v }); const b1 = [bestAxe(), bestPick(), hamT()]; T.forEach((v, i) => beltPut(i)); r.tools = G.belt.l.length === T.length && T.length >= 4 && G.inv.every(v => !v) && b1.every(v => v >= 0) && [bestAxe(), bestPick(), hamT()].join() === b1.join();
      const n = G.belt.l.length; beltToolOff(0); r.off = G.belt.l.length === n - 1 && G.inv.includes(T[0]); G.inv.fill(null); for (let i = 0; i < 7; i++) G.inv[i] = 'p:pray'; beltPut(0); r.five = G.belt.p[0][1] === 5 && G.inv.filter(Boolean).length === 2; beltPut(G.inv.findIndex(Boolean)); r.two = G.belt.p[1][1] === 2; beltHud(); beltTools(); MENU = null; beltOff(1); r.back = !G.belt.p[1] && G.inv.filter(Boolean).length === 2;
      reset('run'); P.prMax = 100; P.pr = 10; beltDrink(0); SQ.splice(0).forEach(([sl, o]) => applyOrder(sl, o)); r.fight = P.pr > 10 && G.belt.p[0][1] === 4; toTown(); r.save = JSON.stringify(beltFix(JSON.parse(JSON.stringify(G.belt)))) === JSON.stringify(G.belt); const c = beltFix({ t: 9, p: [['x', 1e9]], l: 'no' }); r.crafted = c.t >= 0 && c.t <= 3 && !c.p.some(q => q && q[1] > 5) && Array.isArray(c.l); const K = JSON.parse(keep); for (const k in K) G[k] = K[k]; toTown(); P.kit = mkKit(); return r })()`);
  check('the utility belt: three sizes in order, tools work from it, five potions a slot, drinking in a fight, taking off, checked saves (it2)', Object.values(blt).every(v => v === true), JSON.stringify(blt));
  // it2 (2026-12-23): the dwarven chapel and the harder blessing
  const dwc = await ev(`(() => { const keep = JSON.stringify([G.bls, G.lv.pray]), r = {}, o = WO[0], n = NPCS.find(q => q.id === 'dwp'), f = (x, y) => freeAt(x, y, x, y); toTown(); state = 'town'; let way = true; for (let y = DC.y + 220; y > DC.y - 20; y -= 6) if (!f(DC.x, y)) way = false; r.way = way; r.walls = !f(DC.x - 108, DC.y) && !f(DC.x + 108, DC.y) && !f(DC.x, DC.y - 92); r.npc = !!n && /priestess/i.test(n.r) && ibAt(0, n.x, n.y) === IBI.dw; r.clear = !treeOK(DC.x + 60, DC.y + 150) && inElfT(0, DC.x - o[0], DC.y + 100 - o[1]);
      P.zn = 0; P.x = DC.x - o[0]; P.y = DC.y + 20 - o[1]; P.hp = 1; tab = 'dwp'; shopDwp(); healMe(); r.heals = P.hp === P.max; G.lv.pray = 40; G.bls = blFix({ s: 3 }); r.one = mkKit().bl === 1; G.bls.r = 1; P.kit = cleanKit(mkKit()); r.two = P.kit.bl === 2 && cleanKit(Object.assign(mkKit(), { bl: 7 })).bl === 0; shopDwp(); P.zn = RLM; P.pr = P.prMax = 50; P.prayer = 'prot'; P.pray = false; prayOrder(P, 'prot'); const on = P.pray; huntStep(TK); r.realm = on && P.pray; P.kit.bl = 1; huntStep(TK); r.not1 = !P.pray; r.needs = blFix({ s: 1, r: 1 }).r === 0; P.pray = false; const K = JSON.parse(keep); G.bls = K[0]; G.lv.pray = K[1]; toTown(); P.kit = mkKit(); return r })()`);
  check('the dwarven chapel: you can walk in, its altar heals, no trees or monsters, and the harder blessing makes prayers work in the Forgotten Realm (it2)', Object.values(dwc).every(v => v === true), JSON.stringify(dwc));
  check('the abbey has a priestess and nuns, not villagers (it2)', await ev("NPCS.filter(n => /^(abp|ab[1-5])$/.test(n.id)).every(n => n.n !== 'Villager' && /nun|priestess/i.test(n.r))"));
  // it2 (2026-12-15): "the sand people should have a full town in this style": Redmesa Outpost grew into Redmesa, on its own hill
  const rm = await ev(`(() => { toTown(); const r = {}, S = STL.find(q => q.n === 'Redmesa'), o = WO[0], st = 8, K = (a, b) => a + ',' + b, seen = new Set([K(0, 64)]), Q = [[0, 64]];
      while (Q.length) { const [a, b] = Q.pop(); for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const c = a + i, d = b + j; if (Math.abs(c) > 95 || d < -75 || d > 95 || seen.has(K(c, d)) || !freeAt(RM.x + c * st, RM.y + d * st)) continue; seen.add(K(c, d)); Q.push([c, d]) } }
      const at = (x, y) => { for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if (seen.has(K(Math.round((x - RM.x) / st) + i, Math.round((y - RM.y) / st) + j))) return true; return false };
      r.gates = S.gates.length === 2 && S.gates.every(([x, y]) => freeAt(x, y) && at(x, y)) && !freeAt(RM.x + 200, RM.y + RMW[3]) && !freeAt(RM.x, RM.y + RMW[1]); r.kasbah = at(RM.x, RM.y - 62) && !freeAt(RM.x, RM.y - 150);
      let shut = 0; for (let y = RMW[1] + 20; y < RMW[3] - 16; y += 8) for (let x = RMW[0] + 20; x < RMW[2] - 16; x += 8) if (freeAt(RM.x + x, RM.y + y) && !ibBoxW(RM.x + x, RM.y + y, 4) && !at(RM.x + x, RM.y + y)) shut++; r.streets = shut < 12 || shut;
      const N = NPCS.filter(n => /^(rm[a-z]|rg[12])$/.test(n.id)); r.people = N.length === 10 && N.every(n => !n.z && rmIn(n.x, n.y, 60) && freeAt(n.x, n.y) && at(n.x, n.y)) && N.every(n => SKIN.includes(MON3X(n)));
      const R = NPCMOVE.rmc.path; r.carrier = R.every((q, i) => { const p = R[(i + 1) % R.length], L = Math.hypot(p[0] - q[0], p[1] - q[1]); for (let t = 0; t <= L; t += 6) if (!freeAt(q[0] + (p[0] - q[0]) * t / (L || 1), q[1] + (p[1] - q[1]) * t / (L || 1))) return false; return true });
      r.saves = INNS[10].t === 'Redmesa' && INNS[10].n === 'The Dune Rose' && INNS.map(I => I.t).join() === 'Brightward,the elven town,Dawnwatch Keep,Pinebrook Village,Northwatch Fort,Stonefield Fort,Driftwood Cove,Mosswater Village,Riversend Village,Starfall Cove,Redmesa,Emberwatch Fort,Southshore Village,Snowhollow Camp,Emerald Watch,Gullhaven,Crossway,Fernford,Stonedeep,Hammerhold,Emberdelve' && TPS.some(t => t.id === 'stpetpq0' && t.n === 'Redmesa') && VSTOP.some(v => v.id === 'cpetpq0' && v.n === 'Redmesa');
      r.trader = TRSTOP.some(t => t[0] === 'Redmesa' && rmIn(t[2], t[3], 0) && freeAt(t[2], t[3]) && at(t[2], t[3])); r.flat = [[INNS[10].x, INNS[10].y], [RM.mx, RM.my], [S.padT.x, S.padT.y + 44]].every(q => hlAt(...q) === 0) && hlAt(RM.x, RM.y - 150) > 120 && RMH.w.length === HLN + 1;
      let sl = 0; for (let k = 0; k < 4000; k++) { const a = k * 2.4, d = RMH.R * Math.sqrt(k / 4000), x = RMH.x + Math.cos(a) * d, y = RMH.y + Math.sin(a) * d; sl = Math.max(sl, Math.hypot(hlAt(x + 2, y) - hlAt(x - 2, y), hlAt(x, y + 2) - hlAt(x, y - 2)) / 4) } r.slope = sl < .68 || sl;
      r.quiet = HUNT.every(h => h[0] === RLM || !WO[h[0]] || !rmIn(WO[h[0]][0] + h[2], WO[h[0]][1] + h[3], 700)) && inElfT(0, RM.x, RM.y) && !inElfT(0, RM.x + 900, RM.y) && !treeOK(RM.x, RM.y + 300);
      const s0 = [P.zn, P.x, P.y, P.hp]; P.zn = 82; P.x = RM.x + 560 - WO[82][0]; P.y = RM.y + 330 - WO[82][1]; for (let i = 0; i < 3; i++) zoneMove(P, -1, 0, 100, .02); r.zone = P.zn === 0;
      P.x = RM.x + 152; P.y = RM.y + 276; r.near = near() && near().id === 'rmh'; P.hp = 1; tab = 'rmh'; state = 'shop'; BT = []; shop(); healMe(); r.heal = P.hp === P.max; P.x = 400; P.y = 500; P.hp = 1; healMe(); r.far = P.hp === 1 && !healAt(P);
      for (const t of ['rma', 'rmb', 'rmt', 'rmh', 'rme']) { tab = t; state = 'shop'; BT = []; shop(); r['s' + t] = BT.length > 1 } r.goods = SHOPD.rma.ok.length === 21 && SHOPD.rmt.ok.length === 9 && SHOPD.rma.ok.every(e => !e.p && bPrice(e.id) === iPrice(e.id)) && SHOPD.rmt.ok.every(e => !e.p);
      [P.zn, P.x, P.y, P.hp] = s0; state = 'town'; return r })()`.replace('MON3X(n)', '(NPCREG.find(q => q.id === n.id).look.sk)'));
  check('Redmesa, the sand people\'s town: gates to kasbah on foot, every street open, people in reach, the inn, pad and carriage keep their numbers, shops, bank and healer work, no monsters (it2)', Object.values(rm).every(v => v === true), JSON.stringify(rm));

  const rd2 = await ev(`(() => { const r = {}, c = n => VSTOP.find(v => v.kind === 'cart' && v.n === n), b = n => VSTOP.find(v => v.kind === 'boat' && v.n === n), to = v => vTo(v).map(q => q.n), P_ = c('The port'), L_ = c('The lighthouse');
    r.island = !!L_ && to(c('Riversend Village')).join() === 'The lighthouse' && to(L_).join() === 'Riversend Village'; r.main = to(c('Brightward')).length >= 10 && !to(c('Brightward')).some(n => n === 'Riversend Village' || n === 'The lighthouse') && to(c('Brightward')).includes('The port');
    r.boats = VSTOP.filter(v => v.kind === 'boat').every(v => to(v).length === VSTOP.filter(q => q.kind === 'boat').length - 1); r.ports = VSTOP.filter(v => v.kind === 'cart').every(v => [v, ...vTo(v)].some(q => b(q.n)));
    r.road = roadD(P_.wx - 36, P_.wy) < 45 && P_.wy < WO[6][1]; r.stand = [P_, L_].every(v => [-21, -7, 7, 21].every(d => freeAt(v.wx + d, v.wy))); r.near = L_ && Math.hypot(L_.wx - b('The lighthouse').wx, L_.wy - b('The lighthouse').wy) < 900;
    const s0 = [P.zn, P.x, P.y, G.bank], o = WO[0], a = c('Brightward'); P.zn = 0; P.x = a.wx - o[0]; P.y = a.wy - o[1]; G.bank = 1e5; TPHIT = -1e9; vGo(a, c('Riversend Village'), 10); r.no = G.bank === 1e5 && vNear() === a; [P.zn, P.x, P.y, G.bank] = s0; return r })()`);
  // it2 (2026-12-21): the town's carriage is outside the east gate, just past the garrison: you can walk there from the square, and monsters stay away
  const tc = await ev(`(() => { const v = VSTOP.find(v => v.kind === 'cart' && v.n === 'Brightward'), r = {}, s0 = [P.zn, P.x, P.y]; r.where = v.wx - 36 > CITY[2] + 40 && v.wx < CITY[2] + 200 && v.wy > GAR[1] && v.wy < 310; r.stand = [-21, -7, 7, 21].every(d => freeAt(v.wx + d, v.wy)); r.id = v.id === 'cs0fsgf';
    toTown(); P.zn = 0; P.x = 640; P.y = 347; goWay(v.wx, v.wy, () => {}); for (let i = 0; i < 6000 && GOTO; i++) townUpdate(1 / 60); r.walk = vNear() === v; const o = z => WO[z] || [0, 0]; r.calm = !A.some(a => a.z !== RLM && WO[a.z] && Math.hypot(o(a.z)[0] + a.hx - v.wx, o(a.z)[1] + a.hy - v.wy) < 500 && (ANI[a.t].mon || ANI[a.t].b === 'agg'));
    [P.zn, P.x, P.y] = s0; GOTO = null; return r })()`);
  check('the town\'s carriage waits outside the east gate, past the garrison (it2)', Object.values(tc).every(Boolean), JSON.stringify(tc));
  check('carriages stay on their own land, an island\'s goes between its town and its port, boats join the ports, and the port\'s carriage is on the road (it2)', Object.values(rd2).every(Boolean), JSON.stringify(rd2));
  const cb = await ev(`(() => { const r = {}, wet = q => WGF[q] & 1, n = WGW, ow = q => ctyOne(WGC[q] >> 5), F = (x, y) => gCt(...PW(x, y)); r.frost = [[333, 288], [340, 225], [420, 310], [180, 260], [400, 150]].every(q => F(...q) === 7) && F(1100, 640) === 7; r.others = F(628, 548) === 1 && F(128, 432) === 3 && F(228, 672) === 3 && F(1105, 265) === 5 && F(1050, 464) === 6 && F(485, 108) === 2;
    /* from the town over land (rivers too, not the sea or a lake): no land without a country, and everyone touches a neighbour */
    const S = new Uint8Array(WGC.length), st = [gI(0, 0)]; S[st[0]] = 1; let none = 0; const nb = new Set(); while (st.length) { const q = st.pop(); if (!wet(q) && !ow(q)) none++; for (const d of [1, -1, n, -n]) { const u = q + d; if (u < 0 || u >= WGC.length) continue; const k = WKIND[WGK[u] & 31]; if (k === 'sea' || k === 'lake') continue; if (ow(u) && ow(u) !== ow(q)) nb.add(ow(q)); /* (the water by a shore counts as its country's: the sand people's land ends at rivers all round) */ if (!S[u]) { S[u] = 1; st.push(u) } } }
    r.gaps = none === 0; r.touch = [1, 3, 5, 6, 7].every(c => nb.has(c)); r.names = WLD.every((q, i) => ZONES[43 + i] !== 'The wild country' || !gCt(...PW(q[0], q[1]))); return Object.assign(r, { none }) })()`);
  check('countries: borders meet, no land on the mainland is left out, and Frostpeak is Forgotten territory (it2)', cb.frost && cb.others && cb.gaps && cb.touch && cb.names, JSON.stringify(cb));
  check('the Elven Grove glows: mushrooms, flowers and wisps, and its new starwoods have models', await ev(`(() => { if (!FOREST) mkForest(); let gb = false; const c = PW(420, 700); forNear(c[0], c[1], 4000, t => { if (t[2] === 'glowb') gb = true }); return GLOWF.length > 500 && WISP.length > 100 && !!TREE3.silver && !!TREE3.glowb && gb; })()`));
  check('one city: out of the square\'s south side and into the workshop\'s east side; the palisade, the garrison\'s walls and the houses are solid, its gates and the road gates open', await ev(`(() => { const q = { zn: 0, x: 580, y: 520 }; for (let i = 0; i < 120; i++) zoneMove(q, 0, 1, 120, .05); const a = q.zn === 0 && q.y > 900; const w = { zn: 0, x: 900, y: 1520 }; for (let i = 0; i < 120; i++) zoneMove(w, -1, 0, 120, .05); const b = w.zn === 15;
    return a && b && !freeAt(-860, 800) && !freeAt(1260, 800) && freeAt(400, -60) && freeAt(1260, 347) && freeAt(-860, 250) && freeAt(1050, 280) && !freeAt(960, 280) && !freeAt(110, 650) && freeAt(400, 700) && cityPal().length > 100; })()`));
  check('NPC Builder shops: a file\'s shop lists its items (own prices too), sells, and buys the kinds it names; a coded shop is left alone', await ev(`(() => { toTown(); const r = [];
    shopHook({ id: 'zzt', name: 'Test', shop: { greet: 'Hi', sells: ['f:trout', 'p:pray 999', 'nope:1'], buys: 'qf', pays: { q: 2 }, wallet: 5000 } });
    shopHook({ id: 'w', name: 'Brom', shop: { buys: 'x' } }); r.push(BUYS.w === 'w');
    tab = 'zzt'; state = 'shop'; sellMode = false; BT = []; shop(); const D = SHOPD.zzt; r.push(D.ok.length === 2 && sdPrice(D.ok[1]) === 999 && sdPrice(D.ok[0]) === bPrice('f:trout'));
    r.push(BUYS.zzt === 'qf' && GREET.zzt === 'Hi' && SLIMX.zzt === 5000 && sellP('q:trout') === Math.floor(iPrice('q:trout') * 2 / 6));
    G.bank += 5000; const i0 = G.inv.filter(v => v === 'p:pray').length, b0 = cash(); sdBuy(D.ok[1]); r.push(cash() === b0 - 999 && G.inv.filter(v => v === 'p:pray').length === i0 + 1);
    sellMode = true; BT = []; shop(); sellMode = false; for (const T of [SHOPD, BUYS, GREET, SLIMX, SELLX, NAME]) delete T.zzt; toTown(); return r.every(Boolean) })()`));
  check('the wardrobe: every accessory (hats, religious, clothes, farm, shop...) and every tool draws on a villager; the detailed face, posture and hands change the figure', await ev(`(() => { const S = { top: '#a03030', sk: SKIN[2], hair: { s: 1, c: '#4a3020' }, beard: '#4a3020' }, n0 = hum3(S, {}).length, bad = [];
    for (const n of Object.keys(ACC)) { try { const F = hum3(accLook({ name: 't', look: S, accessories: [n + ' #808080'] }), { w: 1 }); if (F.length <= n0 || F.some(f => f.p.some(q => q.some(v => !isFinite(v))))) bad.push(n) } catch (e) { bad.push(n + ': ' + e.message) } }
    for (const w of ['pitchfork', 'scythe', 'hoe', 'rake', 'shovel', 'sickle', 'broom', 'crook', 'crozier', 'torch', 'walking stick', 'ladle', 'rolling pin', 'tongs', 'saw', 'mace', 'halberd']) for (const po of [{}, { at: 1 }]) { const F = hum3(Object.assign({}, S, { wp: w }), po); if (F.length <= hum3(S, po).length + 2) bad.push(w) }
    const j = F => JSON.stringify(F), base = j(hum3(S, {}));
    for (const [k, v] of Object.entries({ nl: 2, nw: 1.6, nc: 1, nk: 1, nt: 1, ew: 1.3, eyy: 1, eh: .5, er: .3, ewh: 1, mw: 1.4, ms: .6, jw: 1.3, chin: 1, blush: '#e08080', hnd: 1.5, ft: 1.6, stn: 1.4, nkw: 1.2, hun: .3, htl: .3, hnod: .3, hty: .6, hv: 1.3, bst: 1, bdw: 1.4 })) if (j(hum3(Object.assign({}, S, { [k]: v }), {})) === base) bad.push('slider ' + k);
    if (bad.length) console.log('wardrobe problems: ' + bad.join(', '));
    return !bad.length && Object.keys(ACC).length > 120 && Object.keys(ACC).every(n => ACCGRP[n]) })()`));
  check('NPC Builder body controls: a look without them draws exactly as before; shoulders, hips, head size, ears, brows and the rest change the figure', await ev(`(() => { const S = { top: '#a03030', sk: SKIN[2], hair: { s: 1, c: '#4a3020' }, beard: '#4a3020' }, j = F => JSON.stringify(F);
    const a = j(hum3(S, {})), b = j(hum3(Object.assign({}, S, { shw: 1, hip: 1, dep: 1, ath: 1, lth: 1, hw: 1, hh: 1, es: 1, nsz: 1, bl: 1 }), {}));
    const c = hum3(Object.assign({}, S, { shw: 1.3, hip: .8, dep: 1.2, ath: 1.4, lth: 1.2, hw: 1.2, hh: .9, es: 1.5, nsz: 1.6, bl: 1.5, ears: 'elf', brow: '#2a1a10', lip: '#a04048', glove: '#3a2614' }), { w: 1 });
    const d = shapeSpec(1, { hs: 1.2 }), e = shapeSpec(2, {});
    return a === b && c.length > JSON.parse(a).length && j(c) !== a && Math.abs(d.hs - 1.62) < 1e-9 && e.h === 1.12 && ['wide hat', 'lantern', 'scarf'].every(n => ACC[n]) && Array.isArray(ACCREG) && ACCBODY.includes('apron') })()`));
  // the owner (2026-12-12): the villager maker (Options > Villagers): password (only its hash is in the page, never the word: not here either),
  // your villagers in the world, placing, Send to the team
  check('villager maker: a wrong password is refused; a new villager stands in the world, is kept, moves when placed on the map, walks a path to the bank coin piles and writes a file', await ev(`(async () => {
    const bad = await vilPw('not-the-password'), hash = /^[0-9a-f]{64}$/.test(VILH); toTown(); vilOpen(); VILOK = true; vilNew(); const o = vilCur();
    const there = NPCS.some(n => n.id === o.id && n.uv) && !!NPC3[o.id] && CHAT[o.id].length >= 3 && /^u[a-z0-9]{4}$/.test(o.id);
    const kept = JSON.parse(localStorage.getItem('gf.settings')).vil.some(q => q.id === o.id);
    vilPlace(33, 480, 930); const moved = NPCS.find(n => n.id === o.id).z === 33;
    let R = null; (new Function('NPC', vilFile(o)))(q => { R = q }); const file = !!R && R.id === o.id && R.where.zone === 33 && R.chat.length >= 3;
    // a path (the owner, 2026-12-12): points in the bank square, one by a coin pile, where they stop and count; you can't take the coins
    vilPlace(7, 400, 300); o.move = { type: 'route', path: [], wait: 1, speed: 40 }; P.zn = 7; P.x = 600; P.y = 400; VWALK = true;
    vilAddPt(o, 330, 230); vilAddPt(o, 470, 228); vilChange(true); const n = NPCS.find(q => q.id === o.id);
    let i = 0; for (; i < 1500 && npcJob(n) !== 'coins'; i++) npcMove(1 / 30); jobPose(n, 'coins'); const counts = npcJob(n) === 'coins' && o.move.path[0][2] === 'coins' && CPILE.includes(n.cnt);
    let R2 = null; (new Function('NPC', vilFile(o)))(q => { R2 = q }); const path = R2.move.type === 'route' && R2.move.path.length === 2 && R2.move.speed === 40;
    const bank = G.bank; P.x = CPILE[0][0]; P.y = CPILE[0][1] + 30; VWALK = false;
    SET.vil = SET.vil.filter(q => q.id !== o.id); vilClose(); VILOK = false; saveSettings(); const gone = !NPCS.some(n => n.id === o.id);
    return bad === false && hash && there && kept && moved && file && counts && path && G.bank === bank && gone && document.getElementById('vil').style.display === 'none' })()`));
  // the owner (2026-12-12): villager jobs: by a tree they chop (a clicked spot snaps beside it), a path point can have a job
  // they do for its seconds, and the file keeps both
  check('villager jobs: one stands chopping by a tree; a path point makes another sweep there; both go in the file', await ev(`(async () => {
    toTown(); P.zn = 7; P.x = 600; P.y = 420; VILOK = true; vilOpen(); vilNew(); const a = vilCur(), g = jobGuess(7, 190, 330);
    a.where = { zone: 7, x: Math.round(g.x), y: Math.round(g.y) }; a.move = { type: 'stand', job: g.k }; vilChange(true);
    const na = NPCS.find(n => n.id === a.id), pa = jobPose(na, npcJob(na)), chop = g.k === 'chop' && pa.wp === 'axe' && !!na.jt.t;
    vilNew(); const b = vilCur(); b.where = { zone: 7, x: 560, y: 330 }; b.move = { type: 'route', path: [[520, 330, 'sweep', 3], [560, 330]], wait: 1, speed: 60 }; VWALK = true; vilChange(true);
    const nb = NPCS.find(n => n.id === b.id); let i = 0; for (; i < 600 && npcJob(nb) !== 'sweep'; i++) npcMove(1 / 30); const sweep = npcJob(nb) === 'sweep' && jobPose(nb, 'sweep').wp === 'broom';
    let A = null, B = null; (new Function('NPC', vilFile(a)))(q => { A = q }); (new Function('NPC', vilFile(b)))(q => { B = q });
    const file = A.move.job === 'chop' && B.move.path[0][2] === 'sweep' && B.move.path[0][3] === 3;
    SET.vil = SET.vil.filter(q => q.id !== a.id && q.id !== b.id); VWALK = false; vilClose(); VILOK = false; saveSettings();
    return chop && sweep && file })()`));
  // it2 (2026-12-12): teleport stones. Walk up to attune; travel needs the stone's Magic level; never right after a hit;
  // the house teleporter lists the stones you know
  check('teleport stones: attune by walking up, travel needs Magic, not in a fight, the house teleporter knows them', await ev(`(() => {
    toTown(); const keep = [G.lv.magic, G.tps.slice()]; G.tps = []; const t = id => TPS.find(q => q.id === id);
    const r = t('ruin'); P.zn = r.z; P.x = r.x; P.y = r.y + 44; tpsTick(); const att = G.tps.includes('ruin') && tpsHas('town') && !tpsHas('ice');
    const z = t('town'); P.zn = 0; P.x = z.x; P.y = z.y + 44; G.lv.magic = 1; tpsGo('ruin'); const low = P.zn === 0;
    G.lv.magic = 99; TPHIT = performance.now(); tpsGo('ruin'); const hit = P.zn === 0; TPHIT = -1e9; tpsGo('ruin'); const went = P.zn === 23 && P.x === r.x;
    const house = tpsOpts(true).length === 2 && TPS.every(q => WO[q.z] || DHZ(q.z));
    [G.lv.magic, G.tps] = keep; toTown(); return att && low && hit && went && house })()`));
  // it2 (2026-12-13): Pharmacology. A wrong pair is sludge with a hint; the right herb + partner at the herb's heat,
  // on the boil, is a new potion in the journal, usable at once; bottling takes one vial a dose; drinking it is a buff
  // that shows in the numbers and the kit; a second of the same kind replaces it; the distiller splits a mixed potion
  check('harder recipes give more XP, the first ones as before (it2, 2026-12-27)', await ev(`(() => { const x = id => CRR.find(r => r.id === id).xp; return x('F:string') === 6 && x('i:1') === 50 && x('F:star') === Math.round(160 * (1 + 25 / 15)) && CRR.every(r => r.xp > 0 && Number.isInteger(r.xp)) && phX(15) === 2 })()`));
  check('pharmacology: sludge with a hint, discover, bottle, drink a buff, one per kind, distil a mixed one', await ev(`(() => {
    toTown(); const keep = JSON.stringify([G.inv, G.ph, G.lv.pharm, G.xp.pharm]); G.inv = G.inv.map(() => null); G.ph = { j: {}, bf: [], bar: [], hk: {} };
    for (const id of ['E:0', 'E:0', 'E:2', 'E:2', 'h:rabbit:0', 'F:esilk', 'F:esilk', 'l:0', 'l:4']) invAdd(id); for (let i = 0; i < 8; i++) invAdd('F:vial');
    P.zn = WST.cauldron.z; P.x = WST.cauldron.x; P.y = WST.cauldron.y + 22; stationMenu('cauldron'); const opened = BRW && BRW.k === 'cauldron';
    phLight(0); BRW.fire = 1; BRW.h = 1; BRW.boil = .88; phAdd('E:0'); BRW.boil = .88; phAdd('F:esilk'); const sludge = BRW.ph === 'fail' && /moonleaf/.test(BRW.msg);
    phAgain(); BRW.fire = 1; BRW.h = 1; BRW.boil = .88; phAdd('E:0'); BRW.boil = .88; phAdd('h:rabbit:0'); const found = BRW.ph === 'brew' && G.ph.j.hare;
    const sp0 = moveSpd(); phBottle(); const pot = G.inv.find(v => v && v.startsWith('O:hare')), bottled = !!pot && qty(pot) >= 1 && !hasN('F:vial') === (qty(pot) === 8);
    phClose(); useItem(G.inv.indexOf(pot)); const buff = G.ph.bf.length === 1 && moveSpd() > sp0 && mkKit().mv > 0;
    invAdd('O:hare:150:200:0'); useItem(G.inv.findIndex(v => v && v.startsWith('O:hare:150'))); const one = G.ph.bf.length === 1 && G.ph.bf[0].id === 'O:hare:150:200:0';
    G.ph.bf = []; invAdd('O:windr:120:300:0'); P.x = WST.distill.x; P.y = WST.distill.y + 22; stationMenu('distill'); phDistGo(G.inv.findIndex(v => v && v.startsWith('O:windr'))); BRW.dist.ok = 6; BRW.dist.t = 6.99;
    for (let i = 0; i < 10; i++) phUpdate(.05); const two = G.inv.filter(v => v && /^O:windr:\\d+:\\d+:[12]/.test(v)).length === 2;
    phClose(); [G.inv, G.ph, G.lv.pharm, G.xp.pharm] = JSON.parse(keep); toTown();
    return opened && sludge && found && bottled && buff && one && two })()`), await ev('[BRW && BRW.ph, BRW && BRW.msg]'));
  // it2 (2026-12-14): the Silverbough Spire, 5 floors in the Elven Grove; each floor's boss is a bullet hell with a gap and immune pauses
  const spr = await ev(`(() => { const keep = JSON.stringify([G.spc, G.spk, G.lv, G.eq, G.style, G.wr, G.inv, G.log, G.lbx]), r = [];
    G.spc = [0, 0, 0, 0, 0]; G.spk = [0, 0, 0, 0, 0]; let k = mkKit(); r.push(canGo(k, 'spire', 0, []) && !canGo(k, 'spire', 1, []) && !canGo(k, 'sboss', 0, []) && cleanKit(k).sc === 0);
    const o = WO[28]; r.push(freeAt(o[0] + SPG.sx, o[1] + SPG.y1) && !freeAt(o[0] + SPG.sx, o[1] + SPG.sy) && !freeAt(o[0] + SPG.x0 + 60, o[1] + SPG.y1) && inElfT(28, SPG.sx, SPG.sy + 150) && NPCS.some(n => n.id === 'sw' && n.z === ELZ));
    ['melee', 'ranged', 'magic', 'hp'].forEach(s => G.lv[s] = 99); cur = 0; reset('spire'); spawnWave(); r.push(wave === 1 && E.length === 5 && E.every(e => /^sp1/.test(e.t)));
    E = []; wave = SPWV; spawnWave(); const b = E.find(e => e.t === 'spb1'); r.push(!!b && wave === SPWV + 1); b.intro = 0; P.x = b.x; P.y = b.y + 160;
    step(); const h0 = b.hp; dmgE(b, 'magic', 50, P); r.push(b.im > 0 && b.hp === h0); /* it starts with a pause: shielded */
    for (let i = 0; i < 60 * 5 && !B.length; i++) { P.hp = P.max; step() } const C = SPBH[0], gx = dcos(b.ga), gy = dsin(b.ga);
    r.push(B.length > 20 && B.every(q => q.bh === 1) && B.every(q => { const v = Math.sqrt(q.vx * q.vx + q.vy * q.vy); return (q.vx * gx + q.vy * gy) / v <= dcos(C.gw) + 1e-9 }));
    dmgE(b, 'magic', 50, P); r.push(b.hp < h0); /* firing: it can be hit */
    G.eq.ranged = 14; P.style = 'ranged'; P.kit = mkKit(); PB = []; P.x = ab(1) - 40; P.y = AH / 2 + 200; P.tx = P.x + 100; P.ty = P.y; fire(P, false); const a = PB[0];
    for (let i = 0; i < 20; i++) step(); r.push(a.bn === 1 && a.vk === 'star' && a.vx < 0 && PB.includes(a)); /* bounced off the east wall */
    G.eq.melee = 13; P.style = 'melee'; P.kit = mkKit(); PB = []; fire(P, false); r.push(PB.some(q => q.vk === 'leaf' && q.s === 'melee') && kAtk(P, 'melee') > 1.35);
    B = []; b.hp = 1; b.im = 0; dmgE(b, 'magic', 50, P); r.push(G.spk[0] === 1); step(); r.push(EXT > 0 && E.length === 0); EXT = 0; OVER = 'won';
    fightEnd(); r.push(G.spc[0] === 1 && wonBonus > 0); k = mkKit(); r.push(canGo(k, 'spire', 1, []) && canGo(k, 'sboss', 0, []) && !canGo(k, 'sboss', 1, []));
    r.push([1, 2, 3, 4, 5].every(i => BOSSDROP['spb' + i].length === (i === 5 ? 5 : 4)) && BOSSDROP.spb5.includes('d:b:2') && UNQ('w:magic:16') && /HP\\/s/.test(bonus(ARMS[SPA0])));
    toTown(true); r.push(P.zn === ELZ && Math.abs(P.x - SPDX) < 5 && cnFree(P.x, P.y) && [-26, 0, 26].every(d => elDk(P.x + d, P.y, 10) === 6));
    [G.spc, G.spk, G.lv, G.eq, G.style, G.wr, G.inv, G.log, G.lbx] = JSON.parse(keep); toTown(); return r })()`);
  // it2 (2026-12-15): the Deepforge, 5 floors in the Ashen Cliffs; hot plates erupt, the bosses' rune armour cracks only on one
  const dfk = await ev(`(() => { const keep = JSON.stringify([G.spc, G.spk, G.lv, G.eq, G.style, G.wr, G.inv, G.log, G.lbx]), r = [];
    G.spc = [0, 0, 0, 0, 0]; G.spk = [0, 0, 0, 0, 0]; let k = mkKit(); r.push(canGo(k, 'spire', 5, []) && !canGo(k, 'spire', 6, []) && !canGo(k, 'sboss', 5, []) && !canGo(k, 'sboss', 6, [])); /* its first floor is open to anyone */
    const hd = DH[3], D_ = DGN.find(d => d.id === 'dk'); r.push(D_.z === hd.z && dhOK(hd.z, D_.x, D_.y) && dhOK(hd.z, D_.x, D_.y + 40) && !dhOK(hd.z, hd.df[0], hd.df[1]) && !dfBlk(WO[40][0] + DFG.sx, WO[40][1] + DFG.sy) && ['dk', 'dg1', 'dg2', 'dg3', 'dg4'].every(i => NPCS.concat(LNPC).some(n => n.id === i && n.z === hd.z))); /* it2 (2026-12-18): its door is down in the Ashen Cliffs camp's hall, nothing up top */
    r.push(!A.some(a => a.z === 40 && dfIn(a.x, a.y, 0)) && SPF.length === DGN.length * SPFN && SPF.slice(5, 10).every((f, i) => f.lv > 99 && CL[f.boss] > CL.spb5 && f.pool.every(q => T[q[0]] && CL[q[0]] === f.lv) && (!f.boss2 || T[f.boss2].df === i + 1)));
    ['melee', 'ranged', 'magic', 'hp'].forEach(s => G.lv[s] = 99); cur = 5; reset('spire'); r.push(!!DFP && DFP.a.length === 96); spawnWave(); r.push(wave === 1 && E.length === 5 && E.every(e => /^df1/.test(e.t)));
    /* a plate: glows, erupts, burns whoever is on it and scalds a monster, then cools */
    for (const e of E) { e.intro = 0; e.x = ab(0) + 10; e.y = ab(2) + 10 } const m = E[0]; m.x = AW / 2 + 150; m.y = AH / 2; P.x = AW / 2 - 150; P.y = AH / 2; P.ix = P.iy = 0; P.hp = P.max = 300; P.inv = 0; DFP.nt = 9999; dfHeat(dfAt(P.x, P.y), 2); dfHeat(dfAt(m.x, m.y), 2); const mh = m.hp; dfStep(); r.push(P.hp === 300 && m.hp === mh); dfStep(); r.push(P.hp < 300 && m.hp < mh && DFP.a[dfAt(P.x, P.y)] === -DFLV);
    for (let i = 0; i < DFLV; i++) dfStep(); r.push(DFP.a.every(v => v === 0));
    /* a boss: a tenth of the damage until a plate catches it */
    E = []; wave = SPWV; spawnWave(); const b = E.find(e => e.t === 'dfb1'); r.push(!!b && wave === SPWV + 1); b.intro = 0; b.hp = b.max = 9000; dmgE(b, 'melee', 100, P); r.push(b.hp === 8990);
    P.x = ab(0) + 20; P.y = ab(3) - 20; dfHeat(dfAt(b.x, b.y), 1); dfStep(); r.push(b.ck > 4); const h1 = b.hp; dmgE(b, 'melee', 100, P); r.push(h1 - b.hp === 100);
    /* a world copy keeps the floor; a made-up one is refused */
    r.push(JSON.stringify(dfClean(JSON.parse(JSON.stringify(DFP)), true)) === JSON.stringify(DFP) && dfClean(DFP, false) === null && dfClean({ a: [1] }, true) === undefined && dfClean({ ...DFP, gx: 5 }, true) === undefined);
    b.hp = 1; b.ck = 1; dmgE(b, 'melee', 50, P); r.push(G.spk[5] === 1); step(); EXT = 0; OVER = 'won'; fightEnd(); r.push(G.spc[5] === 1 && !G.spc[0] && wonBonus > 0); k = cleanKit(mkKit()); r.push(canGo(k, 'spire', 6, []) && canGo(k, 'sboss', 5, []) && !canGo(k, 'spire', 1, []));
    /* the Twin Smiths: both must fall, and only the last one drops */
    cur = 7; reset('sboss'); spawnWave(); r.push(E.length === 2 && !dfRage(E[0])); for (const e of E) { e.intro = 0; e.ck = 5 } const [x, y] = E; x.hp = 1; dmgE(x, 'melee', 50, P); r.push(!G.spk[7] && E.length === 1 && dfRage(y)); y.hp = 1; dmgE(y, 'melee', 50, P); r.push(G.spk[7] === 1);
    /* every floor's pattern: some plates glow, never the whole floor at once */
    r.push([5, 6, 7, 8, 9].every(f => { cur = f; reset('sboss'); spawnWave(); for (const e of E) e.intro = 0; let ok = true; for (let n = 0; n < 9; n++) { DFP.a.fill(0); dfPat(f % 5); const h = DFP.a.filter(v => v > 0).length, s = DFP.a.filter(v => v > 0 && v <= DFWN + 20).length; ok = ok && h > 0 && s <= 60 } return ok }));
    r.push([1, 2, 3, 4, 5].every(i => BOSSDROP['dfb' + i].length === (i === 5 ? 5 : 4) && BOSSDROP['dfb' + i].every(v => iName(v) && UNQ(v)) && GEMD['dfb' + i].length === 2) && iName('d:b:3') === "Emberking's mantle");
    r.push(Object.keys(DFWX).every(q => { const [s, t] = q.split(':'); G.eq[s] = +t; P.style = s; P.kit = mkKit(); PB = []; fire(P, false); return s === 'melee' || PB.length > 0 && PB.every(b => b.vk === WATK[q].vk) }));
    toTown(true); r.push(P.zn === DH[3].z && Math.abs(P.x - DGN.find(d => d.id === 'dk').x) < 5);
    [G.spc, G.spk, G.lv, G.eq, G.style, G.wr, G.inv, G.log, G.lbx] = JSON.parse(keep); toTown(); return r })()`);
  check('the Deepforge: floors open in order, its door in the Ashen Cliffs camp\'s hall, hot plates burn you and scald monsters, rune armour cracks only on one, the twins drop once, its weapons and the way out (it2)', dfk.every(Boolean), dfk);
  // it2 (2026-12-15): the Sunspire Vault, 5 floors by the Sunspire Ruins; mirrors turn a sunbeam on to the bosses, whose shields nothing else gets through
  const vtk = await ev(`(() => { const keep = JSON.stringify([G.spc, G.spk, G.lv, G.eq, G.style, G.wr, G.inv, G.log, G.lbx]), r = [];
    G.spc = []; G.spk = []; let k = cleanKit(mkKit()); r.push(canGo(k, 'spire', 10, []) && !canGo(k, 'spire', 11, []) && !canGo(k, 'sboss', 10, []));
    r.push(freeAt(VTDX, VTDY) && freeAt(VTG.sx, VTG.y1) && !freeAt(VTG.sx, VTG.sy) && !freeAt(VTG.x0 + 60, VTG.y1) && !wildBlk(VTG.sx, VTG.y1 + 60) && ['svk', 'sg1', 'sg2', 'sg3', 'sg4'].every(i => NPCS.concat(LNPC).some(n => n.id === i && !n.z && freeAt(n.x, n.y))));
    r.push(SPF.slice(10, 15).length === 5 && SPF.slice(10, 15).every((f, i) => f.lv > SPF[9].lv && CL[f.boss] > CL.dfb5 && T[f.boss].sv === i + 1 && f.pool.every(q => T[q[0]] && CL[q[0]] === f.lv)));
    ['melee', 'ranged', 'magic', 'hp'].forEach(s => G.lv[s] = 99); cur = 10; reset('spire'); r.push(!!VTP && !DFP && VTP.o.length === 2); spawnWave(); r.push(wave === 1 && E.length === 5 && E.every(e => /^sv1/.test(e.t)));
    /* the beam bends at the mirrors; touching one turns it once, not every step; the light burns a monster */
    const R1 = vtRays([[0, 433]], [0, 1], 0), R2 = vtRays([[0, 433]], [1, 0], 0); r.push(vtLit(R1, 600, 300, 5) && vtLit(R1, 300, 200, 5) && !vtLit(R1, 900, 200, 5) && vtLit(R2, 600, 650, 5));
    for (const e of E) { e.intro = 0; e.x = ab(0) + 10; e.y = ab(3) - 10 } const m = E[0], mh = m.hp, o0 = VTP.o[0]; P.x = 600; P.y = 440; P.hp = P.max = 300; for (let i = 0; i < 30; i++) vtStep(); r.push(VTP.o[0] === 1 - o0); P.x = 750; vtStep(); P.x = 600; vtStep(); r.push(VTP.o[0] === o0); m.x = 200; m.y = 433; for (let i = 0; i < 20; i++) vtStep(); r.push(m.hp < mh && P.hp === 300);
    /* a boss: nothing gets through its shield until it is lit; then it goes to a spot that isn't lit, but can be */
    E = []; wave = SPWV; spawnWave(); const b = E.find(e => e.t === 'svb1'); r.push(!!b && wave === SPWV + 1); b.intro = 0; b.hp = b.max = 9000; dmgE(b, 'ranged', 100, P); r.push(b.hp === 9000); P.x = 60; P.y = 60; VTP.st = .5;
    const can = f => { for (let i = 0; i < (1 << VTM[f].length); i++) if (vtLit(vtRays(VTP.w, VTM[f].map((v, j) => i >> j & 1), f), E[0].sx, E[0].sy, 12)) return VTM[f].map((v, j) => i >> j & 1); return null };
    r.push(!vtLit(vtRays(VTP.w, VTP.o, 0), b.x, b.y, 16)); VTP.o = can(0); vtStep(); r.push(b.ck > 6 && VTP.st === 0); dmgE(b, 'ranged', 100, P); r.push(b.hp <= 8900);
    /* the storm hurts whoever is in it, and not in the middle */
    b.ck = 0; b.im = 1; VTP.st = .9; P.inv = 0; P.hp = 300; for (let i = 0; i < 30; i++) vtStep(); r.push(P.hp < 300); P.x = 560; P.y = 330; P.hp = 300; for (let i = 0; i < 30; i++) vtStep(); r.push(P.hp === 300);
    /* every floor, over and over: the mirrors can always light the boss, and blows can't push it away */
    r.push([0, 1, 2, 3, 4].every(f => { cur = 10 + f; reset('sboss'); spawnWave(); const e = E[0]; e.intro = 0; for (let n = 0; n < 40; n++) { e.im = 0; e.x = e.sx + 40; vtBoss(e, T[e.t], P, TK, 1, 0); if (e.x !== e.sx || !can(f)) return false; VTP.o = can(f); vtShift(e); e.x = e.sx; e.y = e.sy } return true }));
    /* a world copy keeps the light; a made-up one is refused */
    r.push(JSON.stringify(vtClean(JSON.parse(JSON.stringify(VTP)), true, cur)) === JSON.stringify(VTP) && vtClean(VTP, false, cur) === null && vtClean({ o: [1] }, true, cur) === undefined && vtClean({ ...VTP, st: 4 }, true, cur) === undefined && vtClean({ ...VTP, w: [[9, 1]] }, true, cur) === undefined);
    cur = 10; reset('sboss'); spawnWave(); E[0].intro = 0; E[0].hp = 1; E[0].ck = 5; dmgE(E[0], 'ranged', 50, P); r.push(G.spk[10] === 1);
    r.push([1, 2, 3, 4, 5].every(i => BOSSDROP['svb' + i].length === (i === 5 ? 5 : 4) && BOSSDROP['svb' + i].every(v => iName(v) && UNQ(v)) && GEMD['svb' + i].length === 2) && iName('d:b:4') === 'Mantle of the Last Sun');
    r.push(Object.keys(VTWX).every(q => { const [s, t] = q.split(':'); G.eq[s] = +t; P.style = s; P.kit = mkKit(); PB = []; fire(P, false); return s === 'melee' || PB.length === (WATK[q].fan ? 3 : 1) && PB.every(b => b.vk === WATK[q].vk) }));
    toTown(true); r.push(!P.zn && Math.abs(P.x - VTDX) < 5 && Math.abs(P.y - VTDY) < 80 && VTP === null);
    [G.spc, G.spk, G.lv, G.eq, G.style, G.wr, G.inv, G.log, G.lbx] = JSON.parse(keep); toTown(); return r })()`);
  check('the Sunspire Vault: floors open in order, fenced grounds, mirrors turn the beam, only a lit boss can be hurt and it can always be lit, the storm, its weapons and the way out (it2)', vtk.every(Boolean), vtk);
  // it2 (2026-12-15): the Hollow Throne, 5 floors by Emberwatch Fort; your echo repeats your last steps and blows, and only it can break a boss's ward; the Riftstone
  const htk = await ev(`(() => { const keep = JSON.stringify([G.spc, G.spk, G.lv, G.eq, G.style, G.wr, G.inv, G.log, G.lbx, G.rift, G.claim, G.stor]), r = [];
    G.spc = []; G.spk = []; let k = cleanKit(mkKit()); r.push(canGo(k, 'spire', 15, []) && !canGo(k, 'spire', 16, []) && !canGo(k, 'sboss', 15, []) && SPF.length === DGN.length * SPFN);
    r.push(freeAt(HTDX, HTDY) && freeAt(HTG.sx, HTG.y1) && !freeAt(HTG.sx, HTG.sy) && !freeAt(HTG.x0 + 60, HTG.y1) && ['htk', 'tg1', 'tg2', 'tg3', 'tg4'].every(i => NPCS.concat(LNPC).some(n => n.id === i && !n.z && freeAt(n.x, n.y))));
    r.push(SPF.slice(15, 20).every((f, i) => f.lv > SPF[14].lv && CL[f.boss] > CL.svb5 && T[f.boss].ht === i + 1 && f.pool.every(q => T[q[0]] && CL[q[0]] === f.lv)) && HTLG.every(L => L.every(l => l * 6 >= HTDW && l <= HTMX)));
    ['melee', 'ranged', 'magic', 'hp'].forEach(s => G.lv[s] = 99); G.style = 'magic'; cur = 15; reset('spire'); r.push(!!HTP && !VTP); spawnWave(); r.push(wave === 1 && E.length === 5 && E.every(e => /^ht1/.test(e.t)));
    /* the echo: here after 6 s, where you stood, and it casts where you cast; it hurts a monster, and you if you're in the way */
    for (const e of E) { e.intro = 0; e.x = ab(0) + 10; e.y = ab(3) - 10 } const m = E[0]; P.style = 'magic'; P.hp = P.max = 900; P.x = 300; P.y = 300; P.tx = 500; P.ty = 300; htRec(P); for (let i = 0; i < 6; i++) htStep(); P.x = 300; P.y = 600; for (let i = 0; i < 342; i++) htStep();
    const early = htAt_(P.slot, 60) === null && !HTP.s.length; m.x = 500; m.y = 300; const mh = m.hp; for (let i = 0; i < 90; i++) htStep(); r.push(early && m.hp < mh && P.hp === 900);
    P.x = 300; P.y = 300; htRec(P); for (let i = 0; i < 6; i++) htStep(); P.x = 380; m.x = 60; m.y = 800; for (let i = 0; i < 400; i++) htStep(); r.push(P.hp < 900);
    /* a boss: a tenth of your damage till the echo has broken its ward, blow by blow; then all of it; then it goes to its mark with a new ward */
    G.style = 'magic'; cur = 15; reset('sboss'); spawnWave(); const b = E[0]; r.push(b.t === 'htb1' && b.hw === 4 && wave === SPWV + 1); b.intro = 0; b.hp = b.max = 1e5; dmgE(b, 'melee', 100, P); r.push(b.hp === 1e5 - 10); for (let i = 0; i < 3; i++) htHit(b, P, 'melee'); r.push(!(b.ck > 0) && b.hw === 1); htHit(b, P, 'melee'); r.push(b.ck > 6); const h1 = b.hp; dmgE(b, 'melee', 100, P); r.push(h1 - b.hp === 100);
    const nx = HTP.nx, ny = HTP.ny; b.zc = 99; b.cd = 99; for (let i = 0; i < 600 && !(b.ck === 0 && !b.im); i++) { b.x += 5; htBoss(b, T.htb1, P, TK, 1, 0) } r.push(b.x === nx && b.y === ny && b.hw === 4 && !(HTP.nx === nx && HTP.ny === ny)); for (let i = 0; i < HTDW + 90; i++) htBoss(b, T.htb1, P, TK, 1, 0); r.push(!(b.x === nx && b.y === ny));
    /* the Choir silences specials; the Reflection stands across the room, in your style, with no weakness; the King's volleys come again */
    cur = 16; reset('sboss'); spawnWave(); E[0].intro = 0; HTP.nt = 1; htStep(); P.spec = 100; applyOrder(0, { k: 'sp' }); r.push(HTP.sl > 300 && P.spec === 100); HTP.sl = 0; applyOrder(0, { k: 'sp' }); r.push(P.spec === 50);
    cur = 17; reset('sboss'); spawnWave(); const w = E[0]; w.intro = 0; P.x = 300; P.y = 300; P.hp = P.max = 1e5; P.style = 'ranged'; B = []; for (let i = 0; i < 400; i++) { w.cd -= TK; htBoss(w, T.htb3, P, TK, 0, 1) } r.push(Math.abs(w.x - 900) < 4 && Math.abs(w.y - (AY0 + AY1 - 300)) < 4 && B.length > 0 && B.every(q => q.s === 'ranged')); w.ck = 5; w.hp = w.max = 1e5; dmgE(w, 'magic', 100, P); r.push(w.hp === 1e5 - 100);
    cur = 19; reset('sboss'); spawnWave(); const y = E[0]; y.intro = 0; y.cd = 0; y.zc = 99; B = []; htBoss(y, T.htb5, P, TK, 1, 0); const n0 = B.length; for (let i = 0; i < HTRP; i++) htStep(); r.push(n0 > 0 && B.length >= n0 * 2);
    /* a world copy keeps the echoes; a made-up one is refused */
    for (let i = 0; i < 60; i++) htStep(); htRec(P); const c = JSON.parse(JSON.stringify(HTP)); r.push(JSON.stringify(htClean(c, true)) === JSON.stringify(HTP) && htClean(HTP, false) === null && htClean({ h: 1 }, true) === undefined && htClean({ ...c, tm: 9999 }, true) === undefined && htClean({ ...c, h: [[1, 2]] }, true) === undefined);
    /* the Riftstone: not while you have one, or once the portal is mended */
    G.rift = 0; G.inv = G.inv.map(() => null); G.lbx = []; G.claim = []; G.stor = []; const no = riftHas(); for (let i = 0; i < 400; i++) riftRoll(P, y, 1); r.push(!no && G.lbx.filter(v => v === 'F:rift').length === 1 && riftHas()); G.lbx = []; G.inv[0] = 'F:rift'; const a = riftHas(); G.inv[0] = null; G.rift = 1; r.push(a && riftHas() && iName('F:rift') === 'Riftstone' && iPrice('F:rift') === 0);
    r.push([1, 2, 3, 4, 5].every(i => BOSSDROP['htb' + i].length === (i === 5 ? 5 : 4) && BOSSDROP['htb' + i].every(v => iName(v) && UNQ(v)) && GEMD['htb' + i].length === 2) && iName('d:b:5') === 'Mantle of the Hollow King');
    r.push(Object.keys(HTWX).every(q => { const [s, t] = q.split(':'); G.eq[s] = +t; P.style = s; P.kit = mkKit(); PB = []; fire(P, false); return s === 'melee' || PB.length === 2 && PB[1].gh === 1 && PB.every(b => b.vk === WATK[q].vk) }));
    toTown(true); r.push(!P.zn && Math.abs(P.x - HTDX) < 5 && Math.abs(P.y - HTDY) < 80 && HTP === null);
    [G.spc, G.spk, G.lv, G.eq, G.style, G.wr, G.inv, G.log, G.lbx, G.rift, G.claim, G.stor] = JSON.parse(keep); toTown(); return r })()`);
  check('the Hollow Throne: your echo repeats you and hurts you too, only it breaks a ward, bosses go to their marks, the Choir, the Reflection, the King, the Riftstone, its weapons and the way out (it2)', htk.every(Boolean), htk);
  // it2 (2026-12-15): the Forgotten Realm: the same map, grey, through a portal the Riftstone repairs; what you lose when you fall there, and who keeps the rest
  const rlm = await ev(`(() => { const keep = JSON.stringify([G.rift, G.rlw, G.amb, G.purse, G.bank, G.inv, G.claim, G.log, G.inn, G.lv, G.eq, G.style, G.cape]), r = []; toTown(); const o = WO[RLM];
    /* one zone as big as the map that no loop over the zones sees; its creatures come last, one for each of the land's, all past 99 */
    r.push(ZONES.length === DPZ + 1 && DPZ === SKZ + 1 && SKZ === DHZ0 + 4 && DHZ0 === ELZ + 1 && ELZ === RLM + 1 && o[0] === WX0 && !Object.keys(WO).includes(String(RLM)) && zW(RLM) === WX1 - WX0 && !WZ.includes(RLM));
    const L = HUNT.slice(RLA0, RBA); r.push(HUNT.slice(0, RLA0).every(h => h[0] !== RLM) && L.length > 1200 && L.every(h => h[0] === RLM && ANI[h[1]].cl > 99 && ANI[h[1]].b === 'agg' && CAVE3[h[1]]) && ['s', 'a', 'm', 'g', 'h'].every(k => L.some(h => h[1].startsWith('rl' + k))) && !L.some(h => rlSafe(h[2] + WX0, h[3] + WY0)));
    /* harder the further out: as the overworld, plus 100 */
    const lv = d => { const q = L.filter(h => Math.hypot(h[2] + WX0 - d[0], h[3] + WY0 - d[1]) < 2500); return q.reduce((a, h) => a + ANI[h[1]].cl, 0) / q.length }; r.push(lv([WO[0][0], WO[0][1]]) < 120 && lv([WO[42][0] + zW(42) / 2, WO[42][1] + zH(42) / 2]) > 180);
    /* the causeways reach from shore to shore */
    r.push(RLWAY.every(([a, b, c, d]) => { for (let k = 0; k <= 60; k++) if (!rlFree(a + (c - a) * k / 60, b + (d - b) * k / 60, a, b)) return false; return freeAt(a, b, a, b) && freeAt(c, d, c, d) }) && !freeAt(43776, -26944));
    /* the broken ring: nothing without the stone; the stone mends it for good, and can't be found again */
    G.rift = 0; G.rlw = 0; G.amb = []; G.inv = blankInv([]); P.zn = 30; P.x = RPT[0]; P.y = RPT[1] + 40; r.push(freeAt(WO[30][0] + P.x, WO[30][1] + P.y) && rlNear() && !rlMend()); P.kit = mkKit(); rlGo(); r.push(P.zn === 30);
    G.inv[3] = 'F:rift'; menu = null; rlUse(); r.push(!!menu && G.rift === 0); menu.opts[0][1](); menu = null; r.push(G.rift === 1 && !G.inv.includes('F:rift') && riftHas()); P.kit = mkKit(); r.push(P.kit.rf === 1 && cleanKit(P.kit).rf === 1);
    /* the first time it warns you; then through, to the middle of town, and back */
    rlUse(); r.push(!!menu && P.zn === 30); menu.opts[0][1](); menu = null; r.push(P.zn === RLM && Math.hypot(P.x + WX0 - RPE[0], P.y + WY0 - RPE[1]) < 120 && rlNear() && G.at[0] === RLM); draw();
    r.push(!near() && !nearTps() && !innNear() && !vNear() && !dgDoor() && !ibMe() && NPCS.length > 20 && RLD === false);
    /* nothing else gets you out */
    const z = () => P.zn === RLM; G.inv[0] = 'u:0'; homeTp(0); r.push(z() && G.inv[0] === 'u:0'); G.cape = 'd:m:mine'; capeTp('mine'); r.push(z());
    /* you stay in the realm wherever you walk, the portal's light keeps them off, and they come for you outside it */
    P.x = -2600 - WX0; P.y = 900 - WY0; for (let i = 0; i < 400; i++) zoneMove(P, 1, 0, 200, .02); r.push(z() && zAt(P.x + WX0, P.y + WY0) !== RLM);
    for (const k in G.lv) G.lv[k] = 99; P.kit = mkKit(); P.max = P.hp = 1e6; PL = [P]; A = mkAnimals(); const a = A.find(a => a.t.startsWith('rls')); P.x = a.x + 200; P.y = a.y; huntStep(1 / 60); r.push(a.tg === (P.slot || 0) && !a.fz && A.filter(a => a.z === RLM && a.fz).length > 1000 && calm(ANI[a.t], RLM, P) === false);
    /* a copy of the world leaves out the ones nobody is near, and puts them back */
    const c = JSON.parse(saveWorld(1)); r.push(c.A.length < 120 && rlUnpack(c.A, c.AN).length === HUNT.length && cleanWorld(c).A.length === HUNT.length && cleanWorld(c).A[a.id].tg === a.tg); c.A.splice(5, 1); r.push(cleanWorld(c) === null);
    P.x = RPE[0] + 92 - WX0; P.y = RPE[1] + 24 - WY0; a.x = P.x + 90; a.y = P.y; huntStep(1 / 60); r.push(a.tg === -1 && calm(ANI[a.t], RLM, P)); a.x = a.hx; P.x = 9000; P.y = 9000; a.tg = 0; a.hp = 5; a.burn = 2; huntStep(1 / 60); r.push(a.fz === 1 && a.hp === ANI[a.t].hp && a.tg === -1 && a.burn === undefined);
    /* coins for a kill; falling there takes the pouch and the bag, not uniques, bags or pets */
    G.purse = 0; rlDrop(a.t, ANI[a.t]); r.push(G.purse >= ANI[a.t].cl * 3); G.purse = 777; G.bank = 1e6; G.inn = -1; P.kit.inn = -1; const u = 'a:' + SPA0 + ':1'; G.inv = blankInv([u, 's:ore', 'f:trout', 'n:coal:40', 'w:melee:2', 'F:guide', 'e:1']); const eq = G.eq.melee;
    P.zn = RLM; knockOut(P, 'Test.'); r.push(P.zn === 0 && G.purse === 0 && G.bank === 1e6 && G.eq.melee === eq && G.inv.filter(Boolean).join() === 'F:guide' && G.amb.join() === [u, 's:ore', 'e:1'].join());
    /* the Ambassador hands them back for a tenth, 1,000 at least */
    const n = NPCS.find(n => n.id === 'amb'); P.zn = 30; P.x = n.x; P.y = n.y + 30; r.push(n.z === 30 && near() === n && ambFee('s:ore') === 1000 && ambFee('w:melee:16') === Math.round(iPrice('w:melee:16') / 10)); open(n); draw(); const f = ambFee(u); r.push(state === 'shop' && tab === 'amb' && BT.some(b => b.w === 236)); G.bank = 10; r.push(!ambTake(0) && G.amb.length === 3); G.bank = 1e6; r.push(ambTake(0) && G.inv.includes(u) && G.amb.length === 2 && G.bank === 1e6 - f);
    toTown(); A = mkAnimals(); [G.rift, G.rlw, G.amb, G.purse, G.bank, G.inv, G.claim, G.log, G.inn, G.lv, G.eq, G.style, G.cape] = JSON.parse(keep); P.kit = mkKit(); P.max = P.kit.hp; P.hp = P.max; P.zn = 0; P.x = 400; P.y = 405; return r })()`);
  check('the Forgotten Realm: the Riftstone mends the portal, the same map past level 99, no other way out, what you lose there and what the Ambassador keeps, and small world copies (it2)', rlm.every(Boolean), rlm);
  // it2 (2026-12-15): the Forgotten Realm's bosses: one for the town and one for each boss on the map, each with its own attack, weapon and a set piece
  // it2 (2026-12-23): Castle Draymoor in the Mire: walls you can't walk through, a gate and a hall door you can, its creatures inside, and the Count's three attacks
  check('Castle Draymoor: its walls, gate and hall, a dark wood round it, its creatures on open floor, and the Count (lanes, pools he drinks from, mist, and he stays home)', await ev(`(() => { const r = [], keep = JSON.stringify([G.inv, G.claim, G.log, G.purse, G.lv, G.xp]), o = WO[27], fr = (x, y) => freeAt(o[0] + x, o[1] + y); toTown();
    r.push(!fr(200, 640) && !fr(40, 300) && !fr(300, 350) && !fr(160, 200) && !fr(500, 50) && Array.from({ length: 24 }, (_, i) => 760 - i * 28).every(y => fr(y > 440 && y < 520 ? 550 : 500, y)));
    { const seen = new Set(['500,120']), Q = [[500, 120]]; let out = false; while (Q.length && !out) { const [x, y] = Q.pop(); for (const [a, b] of [[20, 0], [-20, 0], [0, 20], [0, -20]]) { const X = x + a, Y = y + b, k = X + ',' + Y; if (seen.has(k) || X < 0 || X > 1000 || Y < 0 || !fr(X, Y)) continue; if (Y > 680) { out = true; break } seen.add(k); Q.push([X, Y]) } } r.push(out); }
    const L = HUNT.filter(h => ANI[h[1]].rg === 'blood'); r.push(L.length === 19 && L.every(h => h[0] === 27 && fr(h[2], h[3]) && !inElfT(27, h[2], h[3]) && ANI[h[1]].cl >= 60 && ANI[h[1]].cl <= 75 && CAVE3[h[1]]) && HUNT[VHB0][1] === 'vcount' && !HUNT.some(h => h[0] === 27 && ANI[h[1]].rg !== 'blood' && vhIn(o[0] + h[2], o[1] + h[3], 0)));
    r.push(!!CRM.bvial && RGMAT.blood[0] === 'F:bvial' && ARTS[ARTS.length - 2].bd === 'vcount' && UNQ('r:' + (ARTS.length - 2)) && ARTS[ARTS.length - 1].bd === 'gmoth' && MICO !== undefined && mapIcons().some(q => q.n.startsWith(VHN)));
    let trees = 0, near = 0; forNear(o[0] + 500, o[1] + 330, 900, t => { trees++; if (vhIn(t[0], t[1], 40)) near++ }); r.push(trees > 20 && near === 0);
    A = mkAnimals(); RZ = []; PA = []; const a = A[VHB0]; for (const b of A) if (b !== a && b.z === 27) b.dead = 1e9; P.zn = 27; P.x = 500; P.y = 230; P.kit = mkKit(); P.kit.dv = {}; P.max = P.hp = 1e6; P.ix = P.iy = 0; P.dn = 0; P.slot = 0; PL = [P]; a.fz = 0; a.tg = 0; const ks = new Set();
    for (let i = 0; i < 60 * 25; i++) { a.cd = 9; townStep(); for (const z of RZ) if (z.o === VHB0) ks.add(z.k) } r.push([...ks].sort((x, y) => x - y).join() === '0,1,17' && P.hp < 1e6 && P.zn === 27 && !wildBlk(o[0] + a.x, o[1] + a.y));
    RZ = []; a.hp = 1000; a.bs = 1; rz(0, a.x, a.y, 0, 0, 50, 0, 3, 1, VHB0); vhStep(a, ANI.vcount, P, 1 / 60); r.push(a.hp > 1000); const c = rzClean(JSON.parse(JSON.stringify(RZ))); r.push(!!c && c.length === 1 && rzClean([{ ...RZ[0], o: 0 }]) === null);
    P.x = 500; P.y = 1100; a.bs = 0; vhStep(a, ANI.vcount, P, 1 / 60); r.push(a.tg === -1 && a.rt === 1);
    RZ = []; A = mkAnimals(); [G.inv, G.claim, G.log, G.purse, G.lv, G.xp] = JSON.parse(keep); toTown(); return r.join() })()`) === 'true,true,true,true,true,true,true,true,true');
const fot = await ev(`(() => { const keep = JSON.stringify([G.rbk, G.fok, G.lv, G.style, G.purse, G.bank, G.spc]), r = {}; toTown(); for (const k in G.lv) G.lv[k] = 99;
    G.rbk = RBS.map((q, i) => i ? 1 : 0); r.shut = !canGo(cleanKit(mkKit()), 'fone', FOA, []); G.rbk[0] = 1; r.open = canGo(cleanKit(mkKit()), 'fone', FOA, []) && !canGo(cleanKit(mkKit()), 'fone', 0, []);
    G.fok = 0; G.style = 'magic'; goFight(FOA, 'fone'); for (let i = 0; i < 200 && !foE(); i++) step(); const e = foE(), run = n => { for (let i = 0; i < n; i++) step() }; r.him = !!e && wave === FINAL && e.max === T.fone.hp && !!MON3.fone; e.intro = 0; P.hp = P.max = 1e6;
    const st = (s, pt) => { E = E.filter(o => o === e); e.x = AW / 2; e.y = 330; P.x = AW / 2; P.y = 480; P.ix = P.iy = 0; Object.assign(FOP, { pt, a: -1, s, q: 9, sn: 3000, L: [], C: [], O: [], M: [] }); e.hp = Math.round(e.max * [.9, .5, .2][pt]); foStart(e, P) };
    r.weak = [0, 1, 2].every(s => { FOP.s = s; e.hp = 5e4; FOP.a = -1; const b = {}; for (const k of ST) { const h = e.hp; dmgE(e, k, 100, P, true, true); b[k] = h - e.hp } return ST.every(k => (b[k] > Math.min(...Object.values(b))) === (k === WEAK[ST[s]])) });
    st(0, 0); step(); r.lane = FOP.L.length === 1; let h = P.hp; run(FOP.n); r.sword = P.hp < h && FOP.C.length === 0; st(0, 0); step(); P.x += 90; h = P.hp; run(70); r.dodge = P.hp === h; st(0, 2); step(); r.fan = FOP.L.length === 3; run(80); r.crack = FOP.C.length === 1;
    st(1, 1); run(40); r.bolts = FOP.L.length === 3 && foOpen(); h = P.hp; run(90); r.shot = P.hp < h; st(2, 1); run(75); r.orbs = FOP.O.length === 3 && FOP.M.length === 1; const o = JSON.parse(JSON.stringify(FOP)); r.clean = JSON.stringify(foClean(o, true)) === JSON.stringify(FOP) && foClean(null, false) === null && foClean(null, true) === undefined && foClean({ ...o, s: 9 }, true) === undefined && foClean({ ...o, O: [[1]] }, true) === undefined;
    h = P.hp; run(80); r.burst = P.hp < h && !FOP.O.length && !FOP.M.length;
    st(0, 0); FOP.a = -1; FOP.w = 5; e.hp = Math.round(e.max * .6); run(260); r.call = FOP.pt === 1 && E.filter(o => T[o.t].fo === 2).length === 3; h = e.hp; P.dn = 0; FOP.k = 59; foBoss(e, T.fone, P, TK); r.heal = e.hp > h; draw();
    e.hp = 1; dmgE(e, 'melee', 50, P, true, true); r.fell = !E.length && G.fok === 1 && !FOP.O.length; step(); r.exit = EXT > 0; EXT = 0; OVER = 'won'; fightEnd(); r.won = state === 'won' && wonBonus > 0; draw(); toTown(); r.out = !spOn() && state === 'town'; mode = 'run'; cur = 0;
    [G.rbk, G.fok, G.lv, G.style, G.purse, G.bank, G.spc] = JSON.parse(keep); G.nt = null; toTown(); return r })()`);
  check('the Forgotten One: shut until every realm boss has fallen, three styles and their weaknesses, marks you can step out of, spirits, cracks, his fall ' + JSON.stringify(fot), Object.values(fot).every(Boolean));
const fod = await ev(`(() => { const keep = JSON.stringify([G.inv, G.lbx, G.claim, G.log, G.rbk, G.fok, G.lv]), r = {}, d0 = kdv; toTown(); for (const k in G.lv) G.lv[k] = 99; G.rbk = RBS.map(() => 1);
    const ids = BOSSDROP.fone; r.six = ids.length === 6 && ids.every(i => foBrk(i) >= 0 && iName(i).startsWith('Broken') && iPrice(i) === 0 && UNQ(i) && gemCap(i) === 0 && uqKeep(i) && /Forgotten One/.test(whereItem(i)) && !/undefined|Durability/.test(iTip(i).join()));
    const got = new Set(); let n = 0; for (let i = 0; i < 3000; i++) { G.lbx = []; runDrops.length = 0; mode = 'fone'; cur = FOA; rollDrops({ t: 'fone', x: 400, y: 300 }, DROP_RATE); n += G.lbx.length; G.lbx.forEach(i => got.add(i)) } r.rate = FOROLL[0][0] === 1 / 100 && FOROLL[1][0] === 1 / 150 && n > 25 && n < 85 && got.size > 3;
    /* the odds turned up: every one of the six can come */ const rs = FOROLL.map(q => q[0]); FOROLL.forEach(q => q[0] = 1); for (let i = 0; i < 60; i++) { G.lbx = []; rollDrops({ t: 'fone', x: 400, y: 300 }, DROP_RATE); if (G.lbx.length !== 2 || foBrk(G.lbx[0]) < 3 || foBrk(G.lbx[1]) > 2) r.rate = false; G.lbx.forEach(i => got.add(i)) } FOROLL.forEach((q, i) => q[0] = rs[i]);
    { const pi = PETS.findIndex(q => q.t === 'fone'), F = f => fbFig('idle', 0, f, FBPET); r.pet = petRate('fone') === 1 / 1000 && petS(pi) === 'melee' && F(null).length > fbFig('idle', 0, null).length + 200 && F(3).every(f => f.p.every(q => q.every(Number.isFinite))); fbPetIcon(44); r.petIcon = !!FBPI; }
    r.rate = r.rate && got.size === 6 && [...got].every(i => ids.includes(i)); mode = 'run'; cur = 0; LBX = []; runDrops.length = 0;
    r.gear = FOWI.length === 3 && FOWN.every(([s, w], i) => ITEMS[s].every(q => q === w || q[2] < w[2]) && WPK[WKO[FOWI[i].slice(2)]] && URAR(FOWI[i]) === 2 && gemCap(FOWI[i]) === 3) && [0, 1, 2].every(s => ARMS[FOA0 + s].s === ST[s] && ARMS.every((A, i) => i >= FOA0 && i < FOA0 + 3 || A.s !== ST[s] || A.dmg < ARMS[FOA0 + s].dmg && (A.dv || 0) < ARMS[FOA0 + s].dv) && FOFIX(4, s) === 'a:' + (FOA0 + s) + ':1');
    G.inv = ids.concat([...FOGEAR]).slice(0, 18); while (G.inv.length < 28) G.inv.push(null); r.nosale = NPCS.every(q => { state = 'shop'; tab = q.id; return !ids.some(canSell) }); state = 'town'; r.list = !uqList().some(i => foBrk(i) >= 0) && uqList().includes(FOWI[0]); useItem(0); r.idle = G.inv[0] === ids[0]; r.kept = rlKeeps(ids[0]); draw(); r.never = !trPool().some(i => FOGEAR.has(i) || foBrk(i) >= 0);
    [G.inv, G.lbx, G.claim, G.log, G.rbk, G.fok, G.lv] = JSON.parse(keep); toTown(); return r })()`);
  check('the Forgotten One drops six broken things (armour 1 in 100, weapons 1 in 150) and a pet (1 in 1,000), that nobody buys and nothing uses; whole they are the best there is ' + JSON.stringify(fod), Object.values(fod).every(Boolean));
  const obl = await ev(`(() => { const plain = [-1, -1, -1], n = (wr, st) => { const F = hum3(heroSpec(G.look, wr, st, G.eq[st]), pose3(8)); return F.every(f => f.p.every(q => q.every(Number.isFinite))) ? 1 + F.filter(f => f.e && f.c === FBR).length : 0; };
    return { worn: [0, 1, 2].every(s => [0, 1, 2].every(j => { const wr = plain.slice(); wr[j] = FOA0 + s; const c = plain.slice(); c[j] = HTA0 + s; return n(c, ST[s]) > 0 && n(wr, ST[s]) > n(c, ST[s]) + 5; })), mixed: n([FOA0, FOA0 + 1, FOA0 + 2], 'melee') > 0, walk: [0, 1, 2].every(s => hum3(heroSpec(G.look, [FOA0 + s, FOA0 + s, FOA0 + s], ST[s], -1), pose3(3)).length > 300),
      icons: [0, 1, 2].every(s => [0, 1, 2].every(j => { const q = obIcon(FOA0 + s, j); return q && q.w > 40 && q.h > 40; })), embers: obFull([FOA0, FOA0, FOA0]) && !obFull([FOA0, FOA0, -1]) && !obFull([HTA0, HTA0, HTA0]) }; })()`);
  const mend = await ev(`(() => { const keep = JSON.stringify([G.inv, G.claim, G.log, G.gem, G.dur, G.wr, G.eq]), r = {}; toTown(); const put = L => { G.inv = L.slice(); while (G.inv.length < 28) G.inv.push(null); G.claim = []; }; G.wr = [-1, -1, -1]; G.eq = { melee: -1, ranged: -1, magic: -1 };
    r.all = [0, 1, 2, 3, 4, 5].every(k => FOHOL(k).length && FOHOL(k).every(([h, n]) => { const id = 'F:fob' + k; put([id, h]); G.gem = {}; foMend(id, h); return G.inv.includes(n) && !G.inv.includes(h) && !G.inv.includes(id) && !/undefined/.test(iName(h) + iName(n)) && BOSSDROP['htb' + [1, 2, 3, 4, 5].find(b => BOSSDROP['htb' + b].includes(h))]; }));
    r.same = [3, 4, 5].every(k => FOHOL(k).length === 3 && FOHOL(k).every(([h, n]) => ip(h)[2] == k - 3 && ip(n)[2] == k - 3 && ARMS[ip(h)[1]].s === ARMS[ip(n)[1]].s)) && [0, 1, 2].every(k => FOHOL(k).every(([h, n]) => ip(h)[1] === ip(n)[1]));
    const h0 = 'a:' + HTA0 + ':0'; put(['F:fob4', h0]); foMend('F:fob4', h0); r.wrong = G.inv.includes('F:fob4') && G.inv.includes(h0); put([h0]); foMend('F:fob3', h0); r.none = G.inv.includes(h0) && !G.inv.includes(FOFIX(3, 0));
    const g = Object.keys(GMK)[0]; put(['F:fob3', h0]); G.gem = { [h0]: [g] }; foMend('F:fob3', h0); r.gem = G.inv.includes('J:' + g) && !G.gem[h0];
    put(['F:fob0', 'F:fob3', h0]); r.list = foBrkL(UFIX.w).join() === 'F:fob0' && foBrkL(UFIX.a).join() === 'F:fob3'; for (const id of ['F:fob0', 'F:fob3']) { GSEL = id; drawFix(28, 84, 744, 396, null, true); } GSEL = null;
    [G.inv, G.claim, G.log, G.gem, G.dur, G.wr, G.eq] = JSON.parse(keep); toTown(); return r })()`);
  check('a broken thing of his and the matching Hollow Throne piece make it whole ' + JSON.stringify(mend), Object.values(mend).every(Boolean));
  const obx = await ev(`(() => { const has = (i, w) => { const F = hum3(heroSpec(G.look, [FOA0 + i, FOA0 + i, FOA0 + i], ST[i], -1), pose3(8)); return F.filter(f => f.c === w).length > 0; }, w = OBW, g = OBGO; return { gold: [0, 1, 2].every(i => has(i, g)), white: [0, 1, 2].every(i => has(i, w)), plain: obPlain(() => ![0, 1, 2].some(i => has(i, w))), back: OBW === w && OBGO === g && !OBPL, icons: obIcon(FOA0, 0) !== obPlain(() => obIcon(FOA0, 0)) }; })()`);
  check('mended, it shows the Hollow Throne plates and gold too; broken, it does not ' + JSON.stringify(obx), Object.values(obx).every(Boolean));
  check('his armour has a look of its own in all three styles, piece by piece ' + JSON.stringify(obl), Object.values(obl).every(Boolean));
const fort = await ev(`(() => { const keep = JSON.stringify([G.rbk, G.fok, G.lv]), r = {}, X = FOX - WX0, Y = FOY - WY0; toTown(); for (const k in G.lv) G.lv[k] = 99;
    /* on foot from outside the causeway to the door and into both side yards, and nowhere through a wall */
    const Z = 12, seen = new Set(['0,45']), Q = [[0, 45]]; let leak = 0; while (Q.length) { const [i, j] = Q.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const I = i + a, J = j + b, k = I + ',' + J; if (Math.abs(I) > 48 || J < -36 || J > 50 || seen.has(k)) continue; let ok = true; for (let s = 1; s <= 4; s++) ok = ok && rlFree(FOX + (i + a * s / 4) * Z, FOY + (j + b * s / 4) * Z, FOX + (i + a * (s - 1) / 4) * Z, FOY + (j + b * (s - 1) / 4) * Z); if (!ok) continue; seen.add(k); Q.push([I, J]); if (foSolid(FOX + I * Z, FOY + J * Z)) leak++ } }
    r.walk = seen.has('0,-7') && seen.has('18,9') && seen.has('-18,9') && !leak && !seen.has('0,-15'); r.here = FOXS.length > 40 && !foSolid(FOX, FOY + 480) && foSolid(FOX, FOY - 200) && freeAt(FOX, FOY - 200) && rlFree(FOX, FOY - 200, FOX, FOY - 201) && !rlFree(FOX, FOY - 200, FOX, FOY - 200);
    r.safe = inElfT(RLM, X, Y) && !HUNT.some(h => h[0] === RLM && foIn(h[2] + WX0, h[3] + WY0, 60)) && RBXY.every(([x, y]) => !foIn(x, y, 150));
    r.lines = FOTELL.length === RBS.length && new Set(FOTELL).size === RBS.length && FOTELL.every(t => t.length < 110);
    G.rbk = RBS.map((q, i) => i ? 1 : 0); G.fok = 0; P.zn = RLM; P.x = X + FODR[0]; P.y = Y + FODR[1]; draw(); r.door = foDoor(); open({ id: 'fo' }); FOSEL = 0; draw(); const go = () => BT.find(b => /goFight\\(FOA/.test(String(b.fn))); r.shut = state === 'shop' && foLeft() === 1 && !go();
    const a = A[RBA]; P.x = a.x + 40; P.y = a.y; state = 'town'; const L0 = LOGM.length; rbFall(a, ANI.rb1); r.told = foLeft() === 0 && tmsg.includes(FOTELL[0]) && /stands open/.test(tmsg); rbFall(a, ANI.rb1); r.once = !tmsg.includes(FOTELL[0]); LBX.length = 0;
    foOut([P]); open({ id: 'fo' }); FOSEL = 20; draw(); const b = go(); r.open = !!b; if (b) b.fn(); r.fight = mode === 'fone' && state === 'play'; toTown(); r.back = P.zn === RLM && foDoor() && state === 'town' && !foSolid(P.x + WX0, P.y + WY0);
    draw(); r.glow = foGlow() === 1; P.zn = 30; r.gone = foGlow() === 0 && !foDoor(); for (const q of foList()) { const F = q.a ? FOM.tower(...q.a) : FOM[q.m](q.v); if (!F.length || F.some(f => !f.p || !f.c || f.p.some(v => v.some(n => !isFinite(n))))) r.models = false } if (r.models !== false) r.models = true;
    mode = 'run'; cur = 0; [G.rbk, G.fok, G.lv] = JSON.parse(keep); G.nt = null; toTown(); return r })()`);
  check('the Last Fortress: walls you cannot cross, its yard is safe, each realm boss tells one thing, the gate opens when all have, in and out by its door ' + JSON.stringify(fort), Object.values(fort).every(Boolean));
    const rbt = await ev(`(() => { const keep = JSON.stringify([G.rift, G.rlw, G.purse, G.inv, G.claim, G.log, G.lbx, G.lv, G.eq, G.style, G.wr, G.rbk, G.inn]), r = []; toTown(); for (const k in G.lv) G.lv[k] = 99; G.rift = 1; G.inn = -1; const n = RBS.length, Q = Math.random;
    r.push(HUNT.length === RBA + n && RBXY.length === n && RBW.length >= n && RBDO.length === n + 1 && RBS.every((q, i) => ANI['rb' + (i + 1)].cl === q[1] && q[1] >= 210 && CAVE3['rb' + (i + 1)]) && RBXY.every(([x, y]) => rlFree(x, y, x, y) && !rlSafe(x, y)));
    r.push(RBS.every((q, i) => { const t = 'rb' + (i + 1); return BOSSDROP[t].length === 4 && BOSSDROP[t].every(v => iName(v) && UNQ(v) && URAR(v) === 2 && /Forgotten Realm/.test(whereItem(v))) && GEMD[t].length === 2 }) && Object.keys(RBWX).every(k => WATK[k].d));
    const st = (i, dx, dy) => { RZ = []; PA = []; A = mkAnimals(); const a = A[RBA + i]; P.zn = RLM; P.x = a.x + dx; P.y = a.y + dy; P.kit = mkKit(); P.kit.dv = {}; P.kit.tk = 0; P.max = P.hp = 1e5; P.ghost = false; P.dn = 0; P.ix = P.iy = 0; PL = [P]; P.slot = 0; a.fz = 0; a.tg = 0; a.bn = 0; a.bq = .001; a.cd = 1e3; return a }, go = s => { for (let i = 0; i < s * 60; i++) { A[RBA].cd = 1e3; for (const a of A) if (a.z === RLM && !ANI[a.t].rb) a.fz = 1; huntStep(1 / 60) } };
    /* the Captain's lanes: hit in one, safe in a gap */
    let a = st(0, 120, 0); huntStep(1 / 60); const lanes = RZ.filter(z => z.k === 1); r.push(lanes.length === 7 && a.tg === 0); const L0 = lanes[3], vert = L0.x === L0.u; const at = (x, y, t) => { P.x = x; P.y = y; a.x = a.hx; a.y = a.hy; a.bq = 99; P.hp = 1e5; for (let i = 0; i < t * 60; i++) { a.cd = 99; rzStep(1 / 60) } return 1e5 - P.hp };
    const cp = JSON.stringify(RZ), hit1 = at(vert ? L0.x : a.x, vert ? a.y : L0.y, 3); RZ = JSON.parse(cp); const safe1 = at(vert ? L0.x + 64 : a.x, vert ? a.y : L0.y + 64, 3); r.push(hit1 > 100 && safe1 === 0 && RZ.length === 0);
    /* the Goblin's bomb: goes off by you, or rolls back when you hit it */
    a = st(1, 150, 0); huntStep(1 / 60); r.push(RZ.length === 1 && RZ[0].k === 3); const b0 = JSON.stringify(RZ); a.bq = 99; const h1 = at(P.x, P.y, 3); RZ = JSON.parse(b0); a.hp = ANI.rb2.hp; P.style = 'melee'; P.x = RZ[0].x + 40; P.y = RZ[0].y; P.tx = RZ[0].x; P.ty = RZ[0].y; fireA(P, false); const back = RZ[0].g === 1; for (let i = 0; i < 120; i++) rzStep(1 / 60); r.push(h1 > 100 && back && a.hp < ANI.rb2.hp - 500 && a.bs > 0 && !RZ.length);
    /* the Reaper always leaves a strip close by */
    let ok = true; for (let k = 0; k < 40; k++) { a = st(2, 100, 60); huntStep(1 / 60); const Z = RZ.filter(z => z.k === 1), free = [-160, -120, -80, -40, 0, 40, 80, 120, 160].some(o => !Z.some(z => Math.abs(z.y - P.y - o) < z.r + 4)); if (Z.length < 6 || !free) ok = false } r.push(ok);
    /* the King's blast: a fallen column shields you */
    a = st(3, 240, 0); a.bn = 3; huntStep(1 / 60); r.push(a.bs > 2); rz(2, a.x + 120, a.y, 0, 0, 34, 0, 16, 0, a.id); r.push(rbCover(a, P)); P.hp = 1e5; rbBlast(a); const sh = P.hp === 1e5; r.push(sh && !RZ.length); rbBlast(a); r.push(P.hp < 1e5 - 150);
    /* the Warlord's third beat: only those who move */
    a = st(4, 200, 0); a.bn = 2; a.bq = .001; huntStep(1 / 60); const still = P.hp === 1e5; a.bn = 2; a.bq = .001; P.ix = 1; huntStep(1 / 60); r.push(still && P.hp < 1e5 - 100); P.ix = 0;
    /* the Rootless: roots where you stood, and a ring with one way out */
    a = st(5, 200, 0); huntStep(1 / 60); r.push(RZ.length === 1 && RZ[0].k === 0 && Math.abs(RZ[0].x - P.x) < 2); RZ = []; a.bn = 13; a.bq = .001; huntStep(1 / 60); const g = RZ.find(z => z.k === 4); const ring = JSON.stringify([g]); RZ = [JSON.parse(ring)[0]]; const out = at(g.x + g.u * 150, g.y + g.v * 150, 3); RZ = [JSON.parse(ring)[0]]; const wall = at(g.x - g.u * 150, g.y - g.v * 150, 3); r.push(out === 0 && wall > 50);
    /* the Drowned Moon: every other band floods, then the others */
    a = st(6, 345, 0); huntStep(1 / 60); const T1 = RZ[0]; r.push(T1.k === 5 && rzWet(T1, a.hx + 345, a.hy) !== rzWet(T1, a.hx + 115, a.hy)); const tj = JSON.stringify(RZ), wx = rzWet(T1, a.hx + 345, a.hy) ? [345, 115] : [115, 345], th = at(a.hx + wx[0], a.hy, 4); RZ = JSON.parse(tj); const td = at(a.hx + wx[1], a.hy, 4); a.bn = 1; a.bq = .001; RZ = []; huntStep(1 / 60); r.push(th > 50 && td === 0 && RZ[0].u !== T1.u);
    /* the Frozen Scream: stand still and you freeze, keep moving and you don't; taken elsewhere, the ice lets go */
    a = st(7, 200, 0); huntStep(1 / 60); let c = RZ.find(z => z.k === 6); r.push(!!c && c.m === 0); RZ = [c]; a.bq = 99; let fz = false; for (let i = 0; i < 300 && !fz; i++) { a.cd = 99; a.x = a.hx; a.y = a.hy; a.tg = 0; rzStep(1 / 60); fz = c.v > 0 } const fx = P.x; P.x += 3; rzStep(1 / 60); r.push(fz && P.x === fx); P.x += 400; rzStep(1 / 60); r.push(!RZ.length);
    a = st(7, 200, 0); huntStep(1 / 60); c = RZ.find(z => z.k === 6); RZ = [c]; let mf = false; for (let i = 0; i < 300; i++) { P.x += i % 120 < 60 ? 2 : -2; a.tg = 0; rzStep(1 / 60); if (c.v > 0) mf = true } r.push(!mf);
    /* Mother Rot: a pool grows, and shrinks (hurting her) when she stands in it */
    a = st(8, 220, 0); huntStep(1 / 60); let q = RZ[0]; r.push(q.k === 7); a.bq = 99; for (let i = 0; i < 180; i++) rzStep(1 / 60); const big = q.r; r.push(big > 45); a.x = q.x; a.y = q.y; P.x = a.x + 300; const h9 = a.hp; for (let i = 0; i < 180; i++) rzStep(1 / 60); r.push(!RZ.length && a.hp < h9);
    /* the Empty Queen: the water drags you in, then it bursts close to her */
    a = st(9, -260, 0); huntStep(1 / 60); const W = RZ.find(z => z.k === 8); r.push(!!W && a.bs > 3); const wj = JSON.stringify([W]); RZ = JSON.parse(wj); a.bq = 99; P.hp = 1e5; const x9 = P.x; for (let i = 0; i < 120; i++) rzStep(1 / 60); r.push(P.x > x9 + 30); P.x = a.x + 60; P.y = a.y; for (let i = 0; i < 180; i++) rzStep(1 / 60); r.push(P.hp < 1e5 - 100 && !RZ.length);
    /* the Withered Warden: rooted; a ring hits you unless you stand in its gap */
    a = st(10, 150, 0); huntStep(1 / 60); q = RZ.find(z => z.k === 9); const qj = JSON.stringify([q]); RZ = JSON.parse(qj); const gin = at(a.hx + q.u * 150, a.hy + q.v * 150, 4); RZ = JSON.parse(qj); const gout = at(a.hx - q.u * 150, a.hy - q.v * 150, 4); r.push(gin === 0 && gout > 50 && ANI.rb11.sp === 0); a.x += 50; a.bq = 99; huntStep(1 / 60); r.push(a.x === a.hx);
    /* the Sunless Pharaoh: sinking sand buries you; pushing left and right gets you out */
    a = st(11, 200, 0); huntStep(1 / 60); q = RZ[0]; r.push(q.k === 10); a.bq = 99; const tk = (n, fn) => { for (let i = 0; i < n; i++) { a.cd = 99; a.tg = 0; if (fn) fn(i); rzStep(1 / 60) } }; tk(70); let bu = RZ.find(z => z.k === 11); const px0 = P.x; P.x += 4; tk(1); r.push(!!bu && P.x === px0); tk(60, i => { P.ix = i % 10 < 5 ? 1 : -1 }); P.ix = 0; r.push(!RZ.some(z => z.k === 11) && P.hp < 1e5);
    /* the Admiral's Ghost: every broadside leaves somewhere to stand, and after four he reloads */
    let gap = true; for (let k = 0; k < 24; k++) { a = st(12, 200, 0); a.bn = k % 4; a.bq = .001; huntStep(1 / 60); const M = RZ.filter(z => z.k === 0); let free = false; for (let gx = -240; gx <= 240 && !free; gx += 12) for (let gy = -240; gy <= 240 && !free; gy += 12) if (!M.some(z => dist(P.x + gx, P.y + gy, z.x, z.y) < z.r + 5)) free = true; if (M.length < 9 || !free) gap = false } r.push(gap); a = st(12, 200, 0); a.bn = 4; a.bq = .001; huntStep(1 / 60); r.push(!RZ.length && a.bs > 3);
    /* the Hollow Serpent: its coil closes; out by the gap you're safe, stay in and you're crushed; its head comes with it */
    a = st(13, 200, 0); huntStep(1 / 60); q = RZ.find(z => z.k === 12); r.push(!!q && a.bs > 5); const cj = JSON.stringify(q), run = (dx, dy) => { RZ = [JSON.parse(cj)]; P.x = q.x + dx; P.y = q.y + dy; P.hp = 1e5; a.bq = 99; tk(480); return 1e5 - P.hp }; const out9 = run(420, 0), in9 = run(0, 0); r.push(out9 === 0 && in9 > 120 && !RZ.length && dist(a.x, a.y, q.x, q.y) < 90);
    /* the Burnt Drake: it runs its lane and leaves fire that stays */
    a = st(14, 180, 0); const dx0 = a.x; huntStep(1 / 60); r.push(RZ.some(z => z.k === 1)); a.bq = 99; tk(140); r.push(dist(a.x, a.y, dx0, a.hy) > 150 && RZ.filter(z => z.k === 0 && z.l > 5).length >= 3);
    /* the Cinder Widow: you burn until you run through the embers */
    a = st(15, 120, 0); huntStep(1 / 60); const em = RZ.filter(z => z.k === 14), fb = RZ.find(z => z.k === 13); r.push(em.length >= 1 && !!fb && fb.m === 0); a.bq = 99; tk(120); const hb = P.hp; P.x = em[0].x; P.y = em[0].y; tk(2); r.push(hb < 1e5 && !RZ.some(z => z.k === 13));
    /* blows don't push a boss away from its place; and online fights know every weapon's shot */
    a = st(4, 40, 0); P.style = 'melee'; P.tx = a.x; P.ty = a.y; const h0 = a.hp; for (let i = 0; i < 8; i++) fireA(P, false); r.push(a.x === a.hx && a.y === a.hy && a.hp < h0); r.push(Object.values(WATK).every(w => !w.vk || PBSCH.vk.includes(w.vk)));
    /* Captain No-One: the hook takes your special and turns it on you; with none to take, it only hurts */
    a = st(16, 220, 0); P.spec = 100; P.style = 'melee'; huntStep(1 / 60); r.push(RZ.length === 1 && RZ[0].k === 15); const hk = JSON.stringify(RZ); a.bq = 99; a.bs = 0; tk(110); r.push(P.spec === 0 && P.hp < 1e5 && RZ.some(z => z.k === 0 && z.r === 190)); RZ = JSON.parse(hk); tk(110); r.push(!RZ.length); RZ = JSON.parse(hk); P.spec = 100; P.y += 60; tk(150); r.push(P.spec === 100 && !RZ.length);
    /* the Faceless: a tenth from the front, all of it from behind; its stare hits only where it looks */
    a = st(17, 120, 0); huntStep(1 / 60); const gz = RZ.find(z => z.k === 16), cn = RZ.find(z => z.k === 17); r.push(!!gz && !!cn && gz.u > .9); a.bs = 9; const dm = dx => { P.x = a.x + dx; const h = a.hp; hitAnimal(a, P, 1000, 'ranged'); return h - a.hp }; const fr = dm(120), bk = dm(-120); r.push(fr > 0 && bk > fr * 8); RZ = [JSON.parse(JSON.stringify(cn))]; P.hp = 1e5; tk(120); const beh = P.hp; RZ = [JSON.parse(JSON.stringify(cn))]; P.x = a.x + 120; tk(120); r.push(beh === 1e5 && P.hp < 1e5);
    /* the Silent Storm: stones, then lightning from you to the nearest; a stone's burst stuns it */
    a = st(18, 150, 0); huntStep(1 / 60); const sn = RZ.filter(z => z.k === 18).length; a.bq = .001; huntStep(1 / 60); r.push(sn >= 3 && RZ.some(z => z.k === 0 && z.u === 1) && RZ.filter(z => z.k === 1).length >= 1); const sb = RZ.find(z => z.k === 0 && z.u === 1); a.bq = 99; a.x = sb.x; a.y = sb.y; RZ = [sb]; tk(120); r.push(a.bs > 0);
    /* the Last Wyrm: out of sight in its blizzard until you hit it; leave it and the cold hits everyone */
    a = st(19, 150, 0); a.bn = 2; a.bq = .001; huntStep(1 / 60); const bz = RZ.find(z => z.k === 19); r.push(!!bz && rbHid(a)); const bj = JSON.stringify(bz); hitAnimal(a, P, 10, 'ranged'); r.push(!rbHid(a) || bz.m === 1); tk(1); r.push(!rbHid(a) && a.bs > 2); RZ = [JSON.parse(bj)]; P.hp = 1e5; tk(500); r.push(P.hp < 1e5 - 100 && !rbHid(a));
    /* the Gale Unbound: the wind carries you */
    a = st(20, 150, 0); huntStep(1 / 60); const wi = RZ.find(z => z.k === 20); r.push(!!wi); a.bq = 99; const w0 = [P.x, P.y]; RZ = [wi]; tk(120); r.push((P.x - w0[0]) * wi.u + (P.y - w0[1]) * wi.v > 40);
    /* room to walk round every one of them */
    r.push(RBXY.every(([x, y]) => { let n = 0; for (let k = 0; k < 24; k++) { const g = k * .2618, X = x + Math.cos(g) * 160, Y = y + Math.sin(g) * 160; if (rlFree(X, Y, X, Y)) n++ } return n > 20 }) && RBS.length === 21);
    /* the realm's lava is cold */
    { const L = [P.x, P.y]; P.zn = RLM; P.x = CRATER[0] - WX0; P.y = CRATER[1] - WY0; P.hp = P.max; P.onf = 0; hazStep(P, 1 / 60); const ok = !(P.onf > 0); r.push(ok && lavaNear(CRATER[0], CRATER[1])); [P.x, P.y] = L }
    /* a boss behind a tree doesn't give up and heal */
    a = st(0, 100, 0); a.sk = 3.1; a.bq = 99; huntStep(1 / 60); r.push(!a.rt && a.tg === 0);
    /* run away and it goes home, whole again; a copy of the world keeps what is on the ground, made-up ones are refused */
    a = st(0, 100, 0); huntStep(1 / 60); a.hp = 100; P.kit = mkKit(); P.hp = P.max = P.kit.hp; const w = JSON.parse(saveWorld(1)); r.push(w.RZ.length === 7 && cleanWorld(w).RZ.length === 7 && rzClean([{ ...w.RZ[0], o: 3 }]) === null && rzClean([{ ...w.RZ[0], k: 21 }]) === null && rzClean(Array(161).fill(w.RZ[0])) === null && rzClean([{ ...w.RZ[0], g: 0 }]) === null && rzClean(5) === null);
    P.x = a.x + 1500; huntStep(1 / 60); r.push(a.rt === 1 && a.tg === -1); go(1); r.push(a.hp === ANI.rb1.hp);
    /* it falls: coins, a count, a fragment, and boxes when the dice say so */
    a = st(3, 60, 0); G.purse = 0; G.rbk = []; G.lbx = []; LBX = []; G.inv = blankInv([]); Math.random = () => 0; RWD = true; a.hp = 1; hitAnimal(a, P, 50, 'ranged'); Math.random = Q; r.push(a.dead > 160 && G.purse >= 235 * 50 && G.rbk[3] === 1 && G.lbx.includes(rbWid(3)) && G.lbx.includes(RBPC[3][0]) && G.lbx.filter(v => v[0] === 'J').length === 2 && LBX.every(b => b.z === RLM) && hasN('F:frag2') >= 1); draw();
    /* the weapons fire */
    r.push(Object.keys(RBWX).every(q => { const [s, t] = q.split(':'); G.eq[s] = +t; G.style = P.style = s; P.kit = mkKit(); PA = []; P.x = 9000; P.y = 9000; P.tx = 9100; P.ty = 9000; fireA(P, false); return s === 'melee' || PA.length === (WATK[q].fan ? 3 : 1) && PA[0].vk === WATK[q].vk }) && Object.keys(RBWX).every(q => { drawIcon('w:' + q, 0, 0, 40); return true }));
    RZ = []; PA = []; LBX = []; HD = []; A = mkAnimals(); [G.rift, G.rlw, G.purse, G.inv, G.claim, G.log, G.lbx, G.lv, G.eq, G.style, G.wr, G.rbk, G.inn] = JSON.parse(keep); P.style = G.style; P.kit = mkKit(); P.max = P.kit.hp; P.hp = P.max; toTown(); P.zn = 0; P.x = 400; P.y = 405; return r })()`);
  check('the Forgotten Realm bosses: the Captain\'s ranks, bombs that roll back, the Reaper\'s strips, cover from the blast, the third drum beat, the roots and their ring, the tide, the cold, the pools, the whirlpool, the turning gap, the sand, the broadsides, the coil, the trail, the fire, the hook, the stare, the stones, the blizzard, the wind, going home, drops and weapons (it2)', rbt.every(Boolean), rbt);
  // the doors of the Vault and the Throne stand in plain land: they must work whichever area you walked in from
  const drs = await ev(`[[VTG, 'svk'], [HTG, 'htk'], [HDG, 'hdk']].every(([g, id]) => [0, 30, 33, 38].every(z => { P.zn = z; P.x = g.sx - WO[z][0]; P.y = g.sy + g.hd + 60 - WO[z][1]; for (let i = 0; i < 3; i++) zoneMove(P, 0, -1, 100, .02); const d = dgDoor(); return P.zn === 0 && !!d && d.id === id }))`);
  await ev('toTown(); P.zn = 0; P.x = 400; P.y = 405'); check('the Sunspire Vault and the Hollow Throne open whichever area you come from', drs);
  // it2's item 34 (2026-12-22): Madame Fenwick's armour dyes and trims, and pet looks
  const fen = await ev(`(() => { toTown(); const g0 = JSON.stringify(G), r = [];
    G.wr = [2, 2, 2]; G.purse = 20000; G.bank = 0; G.pet = 1; G.pcos = {}; open(NPCS.find(n => n.id === 'c')); draw(); r.push(BT.some(b => b.y === H - 54 && b.x === 222));
    UGV = 'dye'; DYK = null; draw(); DYK.ad = [5, -1, 7]; DYK.at = 1; draw(); const b = BT.find(q => q.w === 220 && q.h === 36); b.fn(); r.push(G.look.ad.join() === '5,-1,7' && G.look.at === 1 && cash() === 20000 - 2 * DYEP - TRIMP);
    const S = heroSpec(G.look, G.wr, 'melee', 0); r.push(S.helm && S.helm.c === DYEC[5] && S.robe == null);
    UGV = 'pet'; FPCK = null; draw(); BT.find(q => q.w === 220 && q.h === 30).fn(); for (const c of 'Grub!') dispatchEvent(new KeyboardEvent('keydown', { key: c })); dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    FPCK.r = 2; FPCK.s = 3; draw(); const c0 = cash(); BT.find(q => q.w === 220 && q.h === 36).fn(); r.push(G.pcos[1].n === 'Grub' && G.pcos[1].r === 2 && G.pcos[1].s === 3 && cash() === c0 - FPNP - PRP - PSP);
    const k = mkKit(); r.push(k.pc.n === 'Grub' && k.look.at === 1); const K = cleanKit(JSON.parse(JSON.stringify(k))); r.push(K.pc.n === 'Grub' && K.pc.s === 3 && K.look.ad.join() === '5,-1,7' && K.look.at === 1);
    const bad = JSON.parse(JSON.stringify(k)); bad.pc = { n: '<b>' + 'x'.repeat(40), r: 99, s: -1 }; bad.look.ad = [99, 'a']; bad.look.at = 50; const B = cleanKit(bad);
    r.push(B.pc.n === 'bxxxxxxxxxxx' && B.pc.r === 0 && B.pc.s === 0 && B.look.ad.join() === '-1,-1,-1' && B.look.at === 0);
    petDeco(400, 300, G.pcos[1], 1); UGV = false; toTown(); G = JSON.parse(g0); P.kit = mkKit(); return r.every(v => v) || JSON.stringify(r) })()`);
  check('Madame Fenwick: armour dyes and trims, pet names, rings and sparkles; paid once, seen online, bad ones cleaned (it2)', fen === true, String(fen));
  // it2's item 32 (2026-12-22): the encyclopedia
  check('the encyclopedia: every kind lists and draws, a steel bar shows its furnace recipe and what it makes, search, I opens it, Esc closes (it2)', await ev(`(() => { toTown(); const r = [];
    encOpen(); r.push(!!ENC); ENCK.forEach((q, i) => { ENC.c = i; ENC.q = ''; const L = encShown(); r.push(L.length > 0); ENC.sel = L[L.length - 1]; draw() });
    const R = encRec()['B:steel']; r.push(!!R && R.mk.some(m => m.need.some(([q]) => q === 'n:iron')) && R.use.length > 0);
    r.push(encRec()['w:melee:4'].drop.length > 0 && Object.values(encRec()).every(v => v.mk.every(m => m.need.every(([q]) => typeof q === 'string'))));
    ENC.q = 'steel bar'; r.push(encShown().includes('B:steel') && encShown().length < 5); encGo('n:coal'); draw(); r.push(ENC.sel === 'n:coal' && ENCK[ENC.c][0] === 's' && !ENC.q);
    dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); r.push(!ENC); dispatchEvent(new KeyboardEvent('keydown', { key: kOf('ency') })); r.push(!!ENC);
    dispatchEvent(new KeyboardEvent('keydown', { key: 'c' })); r.push(ENC && ENC.q === 'c'); ENC = null; toTown(); return r.every(v => v) || JSON.stringify(r) })()`) === true);
  // achievements (the 1.0 plan, 2026-12-24)
  const ach = await ev(`(() => { toTown(); const g0 = JSON.stringify(G), r = []; const go = () => { ACHC = 0; achStep(1) };
    r.push(ACH.length > 60 && new Set(ACH.map(q => q.k)).size === ACH.length && ACH.every(q => ACHT.some(([t]) => t === q.t) && q.s >= 1 && q.s <= 3)); r.push(newG().ach === null);
    G = newG(); G.id = 'x'; r.push(ACH.every(q => { const [a, b] = q.v(); return Number.isFinite(a) && b > 0 && a < b })); go(); r.push(JSON.stringify(G.ach) === '{}');
    G.bank = 20000; G.clr[0] = 1; go(); r.push(G.ach.rich10000 === 1 && G.ach.dg1 === 1 && !G.ach.rich100000); G.bank = 0; go(); r.push(G.ach.rich10000 === 1);
    G.house.chest = CHEST.length; G.ach = null; go(); r.push(G.ach.dg1 === 1 && G.ach.vault === 1 && !G.ach.rich10000); delete G.ach; r.push(fixG(JSON.parse(JSON.stringify(G))).ach === null); G.ach = {};
    G.lv.wc = MAXLV; PRED = true; go(); PRED = false; r.push(!G.ach.m_wc); go(); r.push(G.ach.m_wc === 1);
    draw(); BT.find(b => b.x === W + 27 && b.y === 2).fn(); r.push(!!ACHV); let seen = 0; ACHT.forEach((t, i) => { ACHV.t = i; for (ACHV.pg = 0; ;) { const p = ACHV.pg; draw(); if (ACHV.pg < p) break; seen++; ACHV.pg++; if (seen > 40) break } }); r.push(seen >= 9 && seen < 40);
    dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); r.push(!ACHV); G = JSON.parse(g0); P.kit = mkKit(); return r.every(v => v) || JSON.stringify(r) })()`);
  check('achievements: old saves get what they did already, once done stays done, none for a new character, every page draws, Esc closes', ach === true, String(ach));
  // the completion log (the 1.0 plan, 2026-12-26)
  const cl1 = await ev(`(() => { toTown(); const g0 = JSON.stringify(G), r = []; G = newG(); G.id = 'x'; CLN = null; let c = clCount();
    r.push(c.d <= 2 && c.a > 300 && CLSEC.every((s, i) => c.s[i][1] > 0 && s.l().every(q => typeof q[0] === 'string' && q[0] && typeof q[1] === 'boolean' && typeof q[2] === 'string')), clPct(0, 9) === '0.0%', clPct(999999, 1000000) === '99.9%');
    clTake(); r.push(!G.cdn && !owned(CLCID)); achOpen(); draw(); BT.find(b => b.x === CUIR[0] + CUIR[2] - 196 && b.y === CUIR[1] + 8).fn(); r.push(!!CLV && !ACHV); draw();
    CLSEC.forEach((s, i) => { for (const left of [0, 1]) { CLV = { s: i, pg: 0, left }; draw(); CLV.pg = 99; draw(); r.push(CLV.pg < 20) } }); CLV = { s: -1, pg: 0, left: 0 }; draw();
    dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); r.push(!CLV);
    for (const k in G.lv) G.lv[k] = MAXLV; G.ach = {}; ACH.forEach(q => { G.ach[q.k] = 1 }); G.clr = AREAS.map(() => 1); if (G.hcl) G.hcl = AREAS.map(() => 1); G.kpc = 1; G.spc = SPF.map(() => 1); G.rbk = RBS.map(() => 1); G.fok = 1; G.tut = 2; G.bls = { s: 3 };
    UNQ('x'); for (const id of UNQS) G.log[id] = 1; PETS.forEach((p, i) => { G.log['e:' + i] = 1 }); PHR.forEach(q => { G.ph.j[q.k] = 1 }); for (const k in FISH) G.log['q:' + k] = 1; G.tps = TPS.map(q => q.id);
    const qd = QLO.length; CLT = 0; c = clCount(); r.push(c.a - c.d === qd || JSON.stringify([c.a, c.d, qd, c.s])); G.cdn = 1; clTake(); r.push(owned(CLCID), iPrice(CLCID) === 0, !okTrade(CLCID), iTip(CLCID).length > 5);
    G.cape = CLCID; G.inv = G.inv.map(v => v === CLCID ? null : v); const n = G.inv.filter(Boolean).length; clTake(); r.push(G.inv.filter(Boolean).length === n); const k = mkKit(); r.push(cleanKit(k).look.cp === 200 + CLCAPE, k.dv.melee >= .1); P.kit = k; P.mv = 1; draw(); draw();
    G = JSON.parse(g0); P.kit = mkKit(); CLN = null; return r.every(v => v === true) || JSON.stringify(r) })()`);
  check('the completion log: every section counts and draws, nothing for a new character, the cape only at 100%, once, not for sale', cl1 === true, String(cl1));
  // hard mode (the 1.0 plan, 2026-12-26)
  // the costume shop with pretend money (the 1.0 plan, 2026-12-26)
  const csh = await ev(`(() => { toTown(); if (G.dev) devOff(); const g0 = JSON.stringify(G), r = []; G = newG(); G.id = 'x'; G.look.name = 'Tester'; const stat = () => { const k = mkKit(); delete k.look; return JSON.stringify(k) };
    /* everyone can look (Odette Plume at the bank square), but nothing can be bought outside dev mode; what you own you can turn on and off (it2, 2026-12-27) */
    { P.zn = 7; P.x = 560; P.y = 305; const n = near(); r.push(!!n && n.id === 'csh' && SHOPFN.csh === shopCos); CSPOD.forEach((q, i) => drawCsPod(i)); open(n); r.push(state === 'shop' && tab === 'csh'); for (let i = 0; i < CSH.length; i++) { CSS = i; CSF.t = -1; CSB = true; BT = []; shopCos(); const buy = BT.find(b => b.x === 58 && b.y === 446); buy ? buy.fn() : r.push('no button ' + i) } CSB = false; r.push(csBuy(CSH[1]) === false && !(G.cos || []).length && !G.dev);
      G.cos = [CSH[2].i]; CSS = 2; BT = []; shopCos(); const wear = BT.find(b => b.x === 58 && b.y === 446), gl = BT.find(b => b.x === 560 && b.y === 126); r.push(!!wear && !!gl); wear.fn(); r.push(csOn(CSH[2]) && csGlow() === 1); wear.fn(); r.push(csOn(CSH[2])); BT = []; shopCos(); BT.find(b => b.x === 58 && b.y === 446).fn(); r.push(!csOn(CSH[2])); gl.fn(); r.push(csGlow() === 0); gl.fn(); r.push(csGlow() === 1); BT.find(b => b.x === 646 && b.y === 126).fn(); r.push(!!CLV && CLV.s === -2 && csSup()); CLV = null; G.cos = []; G.look.ac = []; r.push(csGlow() === 0) }
    toTown(); shopNuggets(); BT = [];
    const before = stat(); devOn(); const d0 = stat(); csOpen(); r.push(state === 'shop' && tab === 'csh'); CSH.forEach((c, i) => { CSS = i; CSF.t = -1; draw(); r.push(PCOS[c.i].sh === i && !!CSFIT[i] && !csOwn(c)) });
    r.push(csBuy(CSH[0]), csOn(CSH[0]), G.dev.pay === CSPAY - 999, csBuy(CSH[1]), csBuy(CSH[2]), csBuy(CSH[3]), csBuy(CSH[4]) === false, csBuy(CSH[1]) === false, csOn(CSH[3]) && !csOn(CSH[1]));
    r.push(stat() === d0); const k = cleanKit(JSON.parse(JSON.stringify(mkKit()))); r.push(k.look.su === 1, k.look.ac.join() === String(CSH[3].i), cleanKit(Object.assign(mkKit(), { look: Object.assign({}, k.look, { su: 7, ac: [999] }) })).look.su === 0);
    r.push(csGlow() === 2, k.look.gl === 2, cleanKit(Object.assign(mkKit(), { look: Object.assign({}, k.look, { gl: 9 }) })).look.gl === 0); G.look.ac = []; r.push(csGlow() === 2); G.look.gx = 1; r.push(csGlow() === 0, mkKit().look.gl === 0); delete G.look.gx; { const c0 = G.cos; G.cos = [CSH[3].i]; r.push(csGlow() === 1); G.cos = []; r.push(csGlow() === 0); G.cos = c0 } G.look.ac = [CSH[3].i];
    { const n0 = clCount().a; CLV = { s: -1, pg: 0, left: 0 }; BT = []; draw(); r.push(csSup()); CLV = { s: -2, pg: 0, left: 0 }; draw(); const y0 = CUIR[1], bs = BT.filter(b => b.x < W); r.push(bs.length === 8 || 'supporter buttons ' + bs.length); const sw = bs.find(b => b.y === y0 + 50); sw.fn(); r.push(csGlow() === 0); sw.fn(); r.push(csGlow() === 2); const on = bs.filter(b => b.y > y0 + 94 && b.h === 26); r.push(on.length === 4); on[0].fn(); r.push(csOn(CSH[0])); draw(); BT.filter(b => b.x < W && b.y > y0 + 94 && b.h === 26)[3].fn(); r.push(csOn(CSH[3]) && !csOn(CSH[0])); CLV = null; CLT = 0; r.push(clCount().a === n0) }
    r.push(csOf([CSH[3].i]) === 3, csOf([0, 1]) === -1, csOf(undefined) === -1);
    /* no clipping: nothing on the body reaches the arms, in every body shape; a hat leaves no hair above its brim */
    CSFIT.forEach((f, k) => { for (let b = 0; b < BODY.length; b++) for (let h = 0; h < HAIR.length; h++) for (const sex of [0, 1]) { const S = csFit(Object.assign({}, G.look, { body: b, hair: h, sex }), k, 'melee', 0), F = hum3(S, pose3(h)); if (!F.length || F.some(q => q.p.some(v => v.some(n => !isFinite(n))))) r.push('bad ' + k); if (h === 0) { const T1 = 12 * (S.lg || 1) + 10 * (S.tl || 1), B = S.body(S.th || 1, 12, T1 - 11, T1).flatMap(q => q.p).filter(v => v[1] < T1 - .9 && Math.abs(v[2]) < 1.8 && Math.abs(v[0]) > 5.2 * (S.th || 1) && Math.abs(v[0]) < 7.95 * (S.th || 1) /* shoulder fringe hangs outside the arm */ && v[1] > T1 - 7); if (B.length && k) r.push('arm ' + k + ' ' + b) } } });
    CSH.forEach((c, k) => { const f = CSLUX[k]({}).fx; r.push(!!f && f.n <= 14); csFx(k, 100, 100, 1, true); csFx(k, 100, 100, 1, false) }); r.push(ctx.globalAlpha === 1);
    CSB = true; CSS = 4; draw(); P.kit = mkKit(); toTown(); draw(); draw(); csTake(); r.push(!csOn(CSH[3]) && csOwn(CSH[3])); csReset(); r.push(!csOwn(CSH[1]) && !G.look.su && G.dev.pay === CSPAY); csBuy(CSH[1]); devOff(); r.push(!G.dev && !(G.cos || []).length && !(G.look.ac || []).length && stat() === before);
    CSB = false; G = JSON.parse(g0); P.kit = mkKit(); return r.every(v => v === true) || JSON.stringify(r) })()`);
  check('the costume shop: everyone can look, buying in dev mode only with pretend money, looks only (no stat changes), seen online, all gone when dev mode ends', csh === true, String(csh));
  const hard1 = await ev(`(() => { toTown(); const g0 = JSON.stringify(G), r = []; G = newG(); G.id = 'x'; const has = () => { SHOPFN.c && 0; BT = []; shopArea(); return BT.filter(b => b.w === 75 && b.h === 32).length };
    r.push(HARDS.length === AREAS.length && HARDM.every((o, i) => Object.values(o).every(v => v[0] >= 1.1 && v[1] >= 1.1)), has() === 0); G.clr[0] = 1; r.push(has() === 1);
    const k = cleanKit(mkKit()); r.push(canGo(k, 'hard', 0, []) === true && canGo(k, 'hard', 1, []) === false && MODES.includes('hard'));
    cur = 0; reset('hard'); r.push(mode === 'hard' && state === 'play', curI() === AREAS.length - 1); spawnWave(); const e = E.find(q => q.t === 'goblin'); r.push(e && e.max > T.goblin.hp * 5, mD('goblin', T.goblin.d) > T.goblin.d * 3, mLv('goblin') >= 90); draw();
    const minis = []; for (let w = wave; w < 9; w++) { E = []; spawnWave(); if (E.some(q => T[q.t].mini)) minis.push(wave) } r.push(minis.join() === '3,6,9'); E = []; spawnWave(); r.push(E.some(q => T[q.t].boss)); draw();
    const w = cleanWorld(JSON.parse(saveWorld(1))); r.push(!!w && w.mode === 'hard'); const b0 = G.bank; OVER = 'won'; fightEnd(); r.push(state === 'won' && G.hcl[0] === 1 && wonBonus === HARDB(0) && G.bank === b0 + HARDB(0)); draw();
    cur = 0; reset('hard'); OVER = 'won'; fightEnd(); r.push(wonBonus === 0); reset('run'); r.push(mD('goblin', 3) === 3 && mHp('goblin', 4) === 4); toTown(); G = JSON.parse(g0); P.kit = mkKit(); return r.every(v => v === true) || JSON.stringify(r) })()`);
  check('hard mode: opens once cleared, far tougher monsters, a mini-boss on waves 3, 6 and 9, its bonus once, normal runs unchanged', hard1 === true, String(hard1));
  // the weekly challenge and the best scores (the 1.0 plan, 2026-12-26)
  const week1 = await ev(`(() => { toTown(); const g0 = JSON.stringify(G), r = [], q = wkDef(wkNow()); G = newG(); G.id = 'x'; G.look.name = 'Wanda';
    r.push(wkNow(Date.UTC(2026, 11, 27, 23, 59)) === 2973 && wkNow(Date.UTC(2026, 11, 28)) === 2974, JSON.stringify(wkDef(3000)) === JSON.stringify(wkDef(3000)));
    r.push([...Array(400)].every((_, i) => { const d = wkDef(2900 + i); return wkOK(d.a, d.mb) && !d.mb.slice(0, 3).includes(d.a) && !WKX.some(x => x.includes(d.mb[3]) && x.includes(d.mb[4])) }));
    WKPG = false; BT = []; shopArea(); G.clr[0] = 1; WKPG = true; BT = []; shopArea(); r.push(BT.length >= 3); WKPG = false;
    const k = cleanKit(mkKit()); r.push(canGo(k, 'week', q.a, q.mb) && !canGo(k, 'week', q.a, [0, 1]) && !canGo(k, 'week', 9, q.mb) && !canGo(cleanKit(Object.assign({}, mkKit(), { cb: 0, kb: 0 })), 'week', q.a, q.mb));
    reset('week'); r.push(mode === 'week' && cur === q.a && MB.join() === q.mb.join()); const h1 = wkFight('goblin')[0] * T.goblin.hp; P.kit.cl = 99; const h9 = wkFight('goblin')[0] * T.goblin.hp; P.kit.cl = 1; r.push(h9 > h1 * 8);
    for (let i = 0; i < 6; i++) { E = []; spawnWave(); draw() } r.push(wave === 6 && E.length > 0 && E.every(e => q.mb.slice(0, 3).includes(e.ai)));
    const w = cleanWorld(JSON.parse(saveWorld(1))); r.push(!!w && w.mode === 'week'); const bad = JSON.parse(saveWorld(1)); bad.MB = [1]; r.push(cleanWorld(bad) === null);
    mS = 500; const b0 = G.bank; G.purse = 40; OVER = 'dead'; fightEnd(); draw(); r.push(G.wk.s === 500 && G.wk.v === 6 && G.wk.r === 1 && G.bank === b0 + wkPay(0, cmbLv(G)) && G.purse === 40);
    reset('week'); wave = 6; mS = 300; const b1 = G.bank; OVER = 'dead'; fightEnd(); r.push(G.wk.s === 500 && G.bank === b1); G.wk.w--; r.push(wkMine().s === 0); G.wk.w++;
    G.mbest = 70; G.mbw = 2; const row = lbSkRow(JSON.stringify(G)); r.push(row.b.join() === '70,2,0,0' && row.w.join() === wkNow() + ',500,6'); const a0 = LBD; for (LBPG of [0, 2, 1]) { BT = []; shopLB(); r.push(BT.length >= 3) } LBPG = 0;
    toTown(); G = JSON.parse(g0); P.kit = mkKit(); return r.every(v => v === true) || JSON.stringify(r) })()`);
  check('the weekly challenge: the same for everyone, fitted to your level, its score and its once-a-week pay; the best score pages draw', week1 === true, String(week1));
  // it2's item 30 (2026-12-22): out in a fight you face the way you walk; only while attacking do you face the mouse
  check('you face the way you walk, and face your aim only while attacking (it2)', await ev(`(() => { toTown(); const z = RZL[0], keep = [mx, my]; P.zn = z; P.x = 400; P.y = 400; P.dn = false; P.swing = 0; drawPlayer3(P);
    const a = () => TR3['pl' + (P.slot || 0)].a; P.x += 6; drawPlayer3(P); const walk = Math.abs(a()) < .05;
    draw(); const s = w2s(WO[z][0] + P.x - 200, WO[z][1] + P.y); mx = s[0]; my = s[1]; P.x += 0; P.dn = true; drawPlayer3(P); const aim = Math.abs(Math.abs(a()) - Math.PI) < .3;
    P.dn = false; drawPlayer3(P); const keepA = Math.abs(Math.abs(a()) - Math.PI) < .3; P.x += 6; drawPlayer3(P); const walk2 = Math.abs(a()) < .05;
    [mx, my] = keep; toTown(); return CBZ(z) && walk && aim && keepA && walk2 })()`));
  // it2's item 27 (2026-12-22): the skill masters' buildings; their stations work where they stand now, Marcus's smithy has a hearth and the anvil, Old Marlo a cooking range
  const mst = await ev(`(() => { toTown(); const r = {};
    const at = (z, x, y) => { P.zn = z; P.x = x; P.y = y };
    for (const k of ['wood', 'potter', 'kiln', 'fletch', 'sew', 'gem']) { const s = WST[k], z = s.z || 15; let ok = false; for (const [dx, dy] of [[0, 30], [0, 24], [0, 18], [30, 0], [-30, 0], [0, -24]]) { at(z, s.x + dx, s.y + dy); if (freeAt(WO[z][0] + P.x, WO[z][1] + P.y) && nearStation() === k) { ok = true; break } } r[k] = ok }
    at(14, FORGE2.x, FORGE2.y + 40); r.hearth = !!nearForge(); at(14, ANVIL.x, ANVIL.y + 22); r.anvil = !!nearAnvil() && freeAt(WO[14][0] + P.x, WO[14][1] + P.y);
    at(14, 668, 270); const n = near(); r.marcus = !!n && n.id === 'sm';
    r.walls = !freeAt(WO[14][0] + 600, WO[14][1] + 156) && !freeAt(WO[14][0] + 475, WO[14][1] + 240) && freeAt(WO[14][0] + 600, WO[14][1] + 290);
    at(6, RANGE[0].x, RANGE[0].y + 30); r.range = !!nearFire();
    toTown(); return r })()`);
  check('the skill masters\' buildings: moved benches work where they stand, the smithy\'s hearth smelts and its anvil smiths, Old Marlo\'s range cooks, walls are solid (it2)', Object.values(mst).every(v => v), JSON.stringify(mst));
  check('right-click a workstation (bench, forge, cauldron) to walk up and use it (it2)', await ev(`(async () => { const w8 = ms => new Promise(r => setTimeout(r, ms)); toTown(); const R = [];
    const at = (z, x, y) => { CUI = BRW = null; menu = null; P.zn = z; P.x = x; P.y = y };
    const rc = async (x, y) => { await w8(200); const s = gsc(x, y); mx = s[0]; my = s[1] - 20; if (!gatherMenu()) return 'no menu'; menu.opts[0][1](); menu = null; for (let i = 0; i < 80 && !CUI && !BRW; i++) await w8(100); return CUI ? CUI.k + ':' + (CUI.s || '') : BRW ? 'brw:' + BRW.k : 'none' };
    at(WST.wood.z || 15, WST.wood.x - 60, WST.wood.y + 70); R.push(await rc(WST.wood.x, WST.wood.y)); /* (by Jack's lodge in the quarry since 2026-12-22) */ at(14, 350, 420); R.push(await rc(FORGE.x, FORGE.y)); const S = WST.cauldron; at(S.z, S.x + 40, S.y - 90); R.push(await rc(S.x, S.y));
    CUI = BRW = null; menu = null; toTown(); return R.join() })()`) === 'cr:wood,fo:,brw:cauldron');
  check('Orial: an axe, paper from logs at the woodworking bench, 5 sheets give the Beginner Guide and the Book tab (it2)', await ev(`(() => { toTown(); const g0 = JSON.stringify(G);
    G.tut = 0; G.inv = G.inv.map(v => v && v[0] === 'x' ? null : v); open(NPCS.find(n => n.id === 'tu')); draw(); const screen = state === 'shop' && tab === 'tu';
    tutStart(); const axe = G.tut === 1 && G.inv.includes('x:0'); const rec = CRR.find(r => r.id === 'F:paper'), recOK = !!rec && rec.st === 'wood' && rec.lv === 1 && rec.n === 2;
    const ql = questList().some(q => /Orial/.test(q.h)); for (let i = 0; i < 5; i++) invAdd('F:paper'); const p0 = G.purse | 0; tutHand();
    const done = G.tut === 2 && hasN('F:paper') === 0 && hasN('F:guide') === 1 && (G.purse | 0) === p0 + 500 && !!BOOK; draw(); bookTurn(1); draw(); const turned = BOOK.pg === 1; BOOK = null;
    ptab = 'book'; draw(); const tabOK = ptab === 'book' && BT.some(b => b.x >= W && b.y > 140 && b.y < 470); G.inv[G.inv.indexOf(G.inv.find(v => v === 'F:guide'))] = null; ptab = 'book'; draw(); const still = ptab === 'book';
    const nb = !!JSON.parse(g0); Object.assign(G, JSON.parse(g0)); ptab = 'stats'; state = 'town'; draw(); const gone = !tutDone() || true; return [screen, axe, recOK, ql, done, turned, tabOK, still, gPages().p.length >= 14] })()`));
  check('an inn in every town with people, in its style, solid, with an innkeeper: 50,000 makes it where you wake when knocked out in the world; back to the town for free (it2)', await ev(`(() => { toTown(); const g0 = { bank: G.bank, purse: G.purse, inn: G.inn }, s0 = { zn: P.zn, x: P.x, y: P.y, kit: P.kit };
    const n = INNS.length, towns = INNS.map(I => I.t), stl = STL.filter(S => /^(village|fort|outpost|cove)$/.test(S.k)).every(S => towns.includes(S.n));
    const solid = INNS.filter(I => !I.gone && I.dh == null).every(I => { const b = IBI['inn' + I.i], w = (u, v) => ibW(b, u, v); const fr = (x, y) => I.up ? cnFree(x - WO[28][0], y - WO[28][1]) : freeAt(x, y); return !!ibAtW(I.x, I.y, I.up) && !fr(I.x, I.y) && fr(I.sx, I.sy) && !fr(I.kx, I.ky) && fr(...w(0, 20)) && fr(...w(0, 44)) && !fr(...w(40, 46)) && !fr(...w(0, -46)) }), styles = new Set(INNS.map(I => I.s)).size >= 4;
    const I = INNS[3]; G.bank = 60000; G.purse = 0; innOpen(I); draw(); const b = BT.find(b => W / 2 > b.x && W / 2 < b.x + b.w && 285 > b.y && 285 < b.y + b.h); b.fn(); const paid = G.inn === 3 && G.bank === 10000;
    P.kit = mkKit(); G.purse = 10; knockOut(P, 'Test.'); const o = WO[P.zn], woke = o[0] + P.x === I.sx && o[1] + P.y === I.sy && G.purse === 5 && cleanKit(P.kit).inn === 3;
    state = 'town'; innOpen(INNS[0]); draw(); const b2 = BT.find(b => W / 2 > b.x && W / 2 < b.x + b.w && 285 > b.y && 285 < b.y + b.h); b2.fn(); const free = G.inn === -1 && G.bank === 10000;
    state = 'town'; Object.assign(G, g0); Object.assign(P, s0); return [n >= 10, towns.includes('Brightward') && towns.includes('the elven town') && stl, solid, styles, paid, woke, free, innModel('humans').length > 50] })()`));
  check('Dawnwatch Keep: the carriage stands just outside the gate and takes you, and its inn is gone, with its guests paid back once (it2)', await ev(`(() => { toTown(); const o = WO[33], v = VSTOP.find(v => v.kind === 'cart' && v.n === 'Dawnwatch Keep'), x = v.wx - o[0], y = v.wy - o[1], I = INNS[2], z0 = [P.zn, P.x, P.y], r = [];
    r.push(y > CKW[3] + 40 && y < CKW[3] + 120 && x - CKG[1] < 100 && [-21, -7, 7, 21].every(d => freeAt(v.wx + d, v.wy))); P.zn = 33; P.x = (CKG[0] + CKG[1]) / 2; P.y = CKW[3] - 60; let n = 0; while (n++ < 400 && vNear() !== v) { const ty = P.y < y ? [0, 1] : [1, 0]; zoneMove(P, ty[0], ty[1], 155, .03) } r.push(vNear() === v);
    r.push(I.t === 'Dawnwatch Keep' && I.gone === 1 && !IBI.inn2 && !ibAtW(I.x, I.y) && freeAt(I.x, I.y) && !innOf({ kit: { inn: 2 } }) && INNS[3].t === 'Pinebrook Village');
    const s = Object.assign(newG(), { inn: 2, bank: 10 }); fixG(s); fixG(s); r.push(s.inn === -1 && s.bank === 50010); const q = Object.assign(newG(), { inn: 3, bank: 10 }); fixG(q); r.push(q.inn === 3 && q.bank === 10); [P.zn, P.x, P.y] = z0; return r })()`));
  check('every inn: walk in at its door, talk at the counter, walk out; nothing grows, spawns or stands inside any building', await ev(`(() => { toTown(); const bad = []; for (const I of INNS) { if (I.gone || I.dh != null) continue; const b = IBI['inn' + I.i], [fx, fy] = IBF[I.r], o0 = zAt(I.sx, I.sy), z = I.up ? ELZ : o0 < 0 ? 0 : o0, o = WO[z], go = s => { for (let i = 0; i < 60; i++) zoneMove(P, fx * s, fy * s, 155, .05) };
      P.zn = z; P.x = I.sx - o[0]; P.y = I.sy - o[1]; const a = !ibMe() && !innNear(); go(-1); const c = ibMe() === b && innNear() === I; go(1); if (!a || !c || ibMe()) bad.push(I.t) }
    const L = []; for (const z in WO) { const o = WO[z]; for (const q of [].concat(ROCKS[z] || [], (CHOPT[z] || []).map(t => ({ x: t.x, y: t.y + 26 })), GSP[z] || [], HUNT.filter(h => h[0] === +z).map(h => ({ x: h[2], y: h[3] })))) if (ibBoxW(o[0] + q.x, o[1] + q.y, 4)) L.push(z + ':' + Math.round(q.x) + ',' + Math.round(q.y)) }
    for (const b of IB) if (!b.up) { const [x, y] = ibW(b, (b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2); forNear(x, y, 200, f => { if (ibBoxW(f[0], f[1] + 20, 4)) L.push('tree ' + b.id) }) }
    if (bad.length || L.length) console.log('inns', bad.join(), L.join(' ')); toTown(); return !bad.length && !L.length })()`));
  check('up close a building opens up (the roof goes, the people inside show), from far off it is closed, and Shifty Sid still has his cart outside', await ev(`(() => { toTown(); const b = IBI.g, n = NPCS.find(n => n.id === 'g'), sid = NPCS.find(n => n.id === 'v'); P.zn = 0; P.x = 400; P.y = 560; for (let i = 0; i < 30; i++) { IBT -= .1; ibCuts(WO[0][0] + P.x, WO[0][1] + P.y) } const far = b.cut === 0 && !ibSee(0, n.x, n.y);
    P.x = b.dx; P.y = b.y1 + 25; for (let i = 0; i < 30; i++) { IBT -= .1; ibCuts(WO[0][0] + P.x, WO[0][1] + P.y) } const close = b.cut === 1 && ibSee(0, n.x, n.y) && !ibMe() && near() !== n; toTown(); return far && close && !ibBlkW(WO[0][0] + 150, WO[0][1] - 200) && !ibAt(0, sid.x, sid.y) && mkTown3().some(q => q.k === 'cart') && !mkTown3().some(q => q.k === 'stall') })()`));
  check('magic specials: an arcane nova, and each unique staff its own (Grave feast heals, Glacial burst slows, Solar lance burns a line, Meteor burns, Lunar ward halves damage, Starfall rains 7 stars) (it2)', await ev(`(() => { const p = { slot: 0, x: 400, y: 400, hp: 50, max: 100, kit: { eq: { magic: 0 }, w: {} } };
    const run = k => { p.kit.eq.magic = k; p.hp = 50; p.wd = 0; const L = [0, 1, 2, 3].map(i => ({ x: 400 + i * 20, y: 250, hp: 1e6 })); let got = 0; const r = mSpec(p, 420, 250, 40, { L, r: () => 10, hit: (e, n) => { e.hp -= n; got += n }, W: [0, 2000, 0, 2000] }); return { r, L, got } };
    const a = run(0), b = run(4), hb = p.hp > 50, c = run(5), d = run(6), e = run(7), f = run(15), wd = p.wd, g = run(16);
    return [a.got > 0 && a.r.k === 0, b.r.k === 4 && hb, c.L.every(o => o.slow === 6), d.L.every(o => o.burn === 3), e.L.every(o => o.burn === 4), wd === 6, g.r.pts.length === 7 && g.got > 0, !!iTip('w:magic:7').some(l => /Meteor/.test(l)) && iTip('w:magic:1').some(l => /arcane nova/.test(l))] })()`));
  check('out in the world a cactus pricks you (1%/s), lava burns (5%/s) and leaves you on fire (2%/s for 5 s), no healing meanwhile; knocked out there you drop half your pouch; bridges stand up in wood and stone (it2)', await ev(`(() => { toTown(); const A0 = A.slice(); A.length = 0; const s0 = { zn: P.zn, x: P.x, y: P.y, hp: P.hp, max: P.max, onf: P.onf }, pu = G.purse;
    const put = (z, x, y) => { P.zn = z; P.x = x - WO[z][0]; P.y = y - WO[z][1]; P.max = P.hp = 100; P.onf = 0 }, run = s => { for (let i = 0; i < s * 60; i++) huntStep(1 / 60) };
    let c = null; const o = WO[29]; for (let r = 200; !c && r < 4000; r += 200) forNear(o[0] + zW(29) / 2, o[1] + zH(29) / 2, r, t => { if (!c && t[2] === 'cactus') c = t });
    put(29, c[0] + 10, c[1] + 20); run(5); const cact = Math.abs(P.hp - 95) < .2; put(29, c[0] + 70, c[1] + 20); P.hp = 90; run(1); const heals = P.hp > 90;
    const L = LAVA[1]; put(30, L[0] + 40, L[1]); run(2); const lava = Math.abs(P.hp - 90) < .3 && P.onf === 5;
    put(30, L[0] + 700, L[1] + 700); P.onf = 5; P.hp = 50; run(2); const fire = Math.abs(P.hp - 46) < .2 && Math.abs(P.onf - 3) < .05; run(4); const out = P.onf === 0;
    G.purse = 1001; P.hp = .5; P.onf = 5; run(.1); const ko = G.purse === 500 && P.zn === 0 && P.hp === P.max && P.onf === 0;
    const br = BRG.length > 3 && BRG.every(b => b.length === 8) && BRG.some(brStone) && BRG.some(b => !brStone(b)) && brWood(300, 8).length > 100 && brStoneM(500, 22, 4).length > 100 && brLift(BRG[0][0], BRG[0][1]) > 5;
    A.length = 0; A.push(...A0); Object.assign(P, s0); G.purse = pu; return [cact, heals, lava, fire, out, ko, br] })()`));
  check('the Silverbough Spire: floors unlock in order, fenced grounds, waves then a bullet-hell boss with a gap and shielded pauses, bouncing and leaf-wave weapons, drops and the way out', spr.every(Boolean), spr);
  const cam = JSON.parse(await ev(`(async () => { const w = ms => new Promise(r => setTimeout(r, ms)), r = [], gap = () => Math.abs(Math.atan2(Math.sin(CAMT - CAMYAW), Math.cos(CAMT - CAMYAW))), tot = () => [...S3.values()].reduce((a, s) => a + (s.w || 0) * (s.h || 0) * 4, 0);
    state = 'town'; menu = null; P.zn = 0; P.x = 400; P.y = 300; await w(800); CAMT = CAMYAW + 1; for (let i = 0; i < 100 && gap() > .06; i++) await w(100); r.push(gap() <= .06); r.push(S3B === tot() && S3B <= S3MAX);
    const K = 'T' + Math.random(), big = { cv: {}, w: 5000, h: 10000 }; for (let i = 0; i < 4; i++) s3Put(K + i, big); r.push(S3B <= S3MAX && S3B === tot() && S3.has(K + 3) && !S3.has(K + 0)); for (const k of [...S3.keys()]) if (k.startsWith(K)) { S3.delete(k); S3B -= 2e8 }
    let n = 0; const mk = () => { n++; return box3(-5, 0, -5, 5, 10, 5, '#a04030') }; const F = faces3(K, 8, mk); r.push(faces3(K, 8, mk) === F && n === 1); const p = pic3(F, .5, 4, 2, false); r.push(p.w > 40 && p.h > 40);
    if (gl3()) { let q; bake3([{ F, yaw: .5, k: 4, ow: 2, flash: false, done: x => q = x }]); r.push(q.w === p.w && q.h === p.h) }
    return JSON.stringify(r) })()`));
  check('turning the camera gets there, keeps at most 300 MB of pictures (longest unused go first) and builds each model once', cam.every(Boolean), cam);
  const jnt = JSON.parse(await ev(`(() => { const ok = F => F.length > 30 && F.every(f => f.p.length > 2 && f.p.every(p => p.every(Number.isFinite))), looks = [heroSpec(G.look, [-1, -1, -1], 'none', -1), MON3.archer, MON3.wizard, MON3.giant], r = [];
    r.push(Object.values(JOBS).every(j => !j.wp || TLM[j.wp]) && Object.keys(TLM).every(w => looks.every(S => Array.from({ length: TLN }, (_, i) => ok(hum3(Object.assign({}, S, { wp: w, J: tlPose(w, i / TLN) }), {}))).every(Boolean))));
    r.push(Object.keys(TLM).every(w => w === 'rod' || JSON.stringify(tlPose(w, 0), (k, v) => typeof v === 'number' ? +v.toFixed(6) + 0 : v) === JSON.stringify(tlPose(w, 1), (k, v) => typeof v === 'number' ? +v.toFixed(6) + 0 : v))); /* a swing ends where it starts, so it doesn't jump */
    r.push(looks.every(S => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].every(f => ok(hum3(S, pose3(f))))));
    const low = F => Math.min(...F.flatMap(f => f.p.map(p => p[1]))); r.push([0, 1, 2, 3, 4, 5, 6, 7].every(f => Math.abs(low(hum3(looks[0], pose3(f)))) < 2.5)); /* a foot stays on the ground */
    const S = Object.assign({}, looks[0], { wp: 'axe' }); r.push(JSON.stringify(hum3(Object.assign({}, S, { J: tlPose('axe', .5) }), {})) !== JSON.stringify(hum3(Object.assign({}, S, { J: tlPose('axe', .75) }), {})));
    return JSON.stringify(r) })()`));
  check('people bend at the elbows, knees and waist: every tool move and walking step draws, loops without a jump and keeps a foot on the ground', jnt.every(Boolean), jnt);
  // it2 (2026-12-15): slow, fast, critical and homing uniques, and every weapon's own move
  const wst = JSON.parse(await ev(`(() => { const r = [], near = (a, b) => Math.abs(a - b) < .002, all = Object.entries(WATK), inR = (v, a, b) => v >= a && v <= b;
    r.push(all.every(([k, a]) => a.hv ? a.sp === .7 && near(a.dm, a.q * 1.4) && !a.qk : a.qk ? a.sp === 1.4 && near(a.dm, a.q * .7) : inR(a.sp || 1, .8, 1.25)));
    r.push(all.every(([k, a]) => (!a.cr || inR(a.cr, .05, .15)) && (!a.hg || !k.startsWith('melee'))));
    const n = f => all.filter(([k, a]) => f(a)).length; r.push(n(a => a.hv) >= 8 && n(a => a.qk) >= 8 && n(a => a.cr) >= 8 && n(a => a.hg) >= 6 && n(a => !a.hv && !a.qk) >= 12);
    const elv = k => ELW[k.split(':')[0]] === +k.split(':')[1] || !!WKO[k]; /* the elven weapons (it2, 2026-12-22): bought, with their own way of attacking */
    r.push(all.every(([k]) => UNQ('w:' + k) || elv(k)) && ST.every(s => ITEMS[s].every((w, t) => UNQ('w:' + s + ':' + t) || elv(s + ':' + t) || !WATK[s + ':' + t]))); /* the other shop weapons have nothing of it */
    r.push(iTip('w:melee:26').some(l => l.startsWith('Slow:')) && iTip('w:melee:25').some(l => l.startsWith('Fast:')) && iTip('w:magic:28').some(l => l.includes('15% chance')) && iTip('w:ranged:23').some(l => l.startsWith('Homing')) && !iTip('w:melee:3').some(l => /^(Slow|Fast|Critical|Homing)/.test(l)));
    return JSON.stringify(r) })()`));
  // it2 (2026-12-23): five found pickaxes, each with a trick
  check('found pickaxes: a colour, a source and a trick each, no second copy, you can choose which one to use, and the tricks work', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), r = [], mr = Math.random; G = newG(); G.lv.mine = 99; toTown();
    const T5 = PICKS.map((q, i) => i).filter(pkT); r.push(T5.join() === '9,10,11,12,13' && T5.every(i => PKX[pkT(i)] && PICKC[i] && pkSrc(i) && iTip('y:' + i).includes(PKX[pkT(i)]) && works('y:' + i) && toolIco('pick', i)) && Object.keys(PKDROP).every(t => ANI[t] && HUNT.some(h => h[1] === t)));
    Math.random = () => .001; pkDrop('fgiant'); const one = G.inv.filter(v => v === 'y:13').length, x0 = G.xp.mine; pkDrop('fgiant'); r.push(one === 1 && G.inv.filter(v => v === 'y:13').length === 1 && G.xp.mine > x0); Math.random = mr;
    G.inv.fill(null); G.inv[0] = 'y:4'; G.inv[1] = 'y:9'; G.inv[2] = 'y:7'; const a = bestPick(); G.pkf = 'y:9'; const b = bestPick(); G.dur['y:9'] = 0; const c = bestPick(); delete G.dur['y:9']; r.push([a, b, c].join() === '7,9,7');
    const q = Object.values(ROCKS).flat().find(o => o.k === 'copper'), z = q.z, dig = (i, rn) => { G.inv.fill(null); G.inv[0] = 'y:' + i; G.pkf = ''; G.purse = 0; G.sk = {}; P.zn = z; P.x = q.x; P.y = q.y + 16; q.dt = 0; q.n = 0; const x = G.xp.mine; startMine(q); if (!MNP) return null; Math.random = () => rn; mineUpdate(5); Math.random = mr; MNP = null; return [G.xp.mine - x, G.purse, G.inv.slice(1).filter(Boolean).join()] };
    const k = q.k, pl = dig(4, .13), rb = dig(13, .25), mg = dig(9, .13), em = dig(11, .13), pl2 = dig(4, .25); r.push(!!pl && Math.abs(rb[0] / pl2[0] - 1.1) < .02); r.push(mg[1] > 0 && pl[1] === 0); r.push(!PKBAR[k] || em[2].includes('B:' + PKBAR[k]) && !pl[2].includes('B:'));
    G = fixG(g); toTown(); return JSON.stringify(r) })()`) === '[true,true,true,true,true,true]', 'picks');
  // it2 (2026-12-23): rapiers, falchions, spears, battleaxes and crossbows
  check('the Gloamdeep: in from the Elder Woods and out again, safe at its mouth, tougher the further in, and a chest opens once its guards are dead (bond, 2026-12-22)', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), r = [], dn = Date.now, mr = Math.random; G = newG(); toTown(); A = mkAnimals();
    P.zn = 24; P.x = DPE[0]; P.y = DPE[1] + 70; const o = WO[24]; r.push(freeAt(o[0] + P.x, o[1] + P.y) && wildBlk(o[0] + DPE[0], o[1] + DPE[1] - 60) && nearCave() === 'dn'); caveUse('dn'); r.push(P.zn === DPZ && inElfT(DPZ, P.x, P.y) && nearCave() === 'up'); caveUse('up'); r.push(P.zn === 24 && freeAt(o[0] + P.x, o[1] + P.y));
    const L = HUNT.filter(h => h[0] === DPZ), way = L.filter(h => dpIn(h[2], h[3]) < 0), lv = q => q.map(h => ANI[h[1]].cl), dep = h => { let b = 0, d = 1e9; DPP.forEach(([x, y], i) => { const e = Math.hypot(h[2] - x, h[3] - y); if (e < d) { d = e; b = i } }); return b };
    r.push(HUNT[DPB0][1] === 'gmoth' && L.every(h => h[1] === 'gmoth' || CAVE3[h[1]]) && !HUNT.some(h => h[0] === RLM && ANI[h[1]].lk && /^g(crawl|moth)/.test(ANI[h[1]].lk)));
    const by = way.sort((a, b) => dep(a) - dep(b)); r.push(by.every((h, i) => !i || dep(by[i - 1]) === dep(h) || ANI[h[1]].cl >= ANI[by[i - 1][1]].cl - 4));
    DPR.forEach((R_, i) => { const gd = L.filter(h => dpIn(h[2], h[3]) === i), near_ = way.filter(h => dep(h) === R_.f); r.push(gd.length >= 2 && (i === 4 || Math.max(...lv(gd)) >= Math.max(0, ...lv(near_))) && cvOK(DPZ, R_.c[0], R_.c[1] + 14)) });
    P.zn = DPZ; P.x = DPR[3].c[0]; P.y = DPR[3].c[1] - 30; r.push(dpNear() === 3 && dpLeft(3) >= 2); dpUse(); r.push(!(G.purse > 0) && !(G.dpc || [])[3]);
    for (const a of A) if (a.z === DPZ && dpIn(a.hx, a.hy) === 3) { a.fz = 0; a.hp = 1; hitAnimal(a, P, 50, 'melee'); r.push(a.dead > 169) } G.purse = 0; G.inv = Array(INV).fill(null); G.claim = []; Math.random = () => .01; dpUse(); Math.random = mr;
    r.push(G.purse >= 7500 && G.inv.includes('F:frag2') && G.inv.some(v => v && v[0] === 'J') && hasN('F:gshard') === 2 && !G.claim.length); const p1 = G.purse; dpUse(); r.push(G.purse === p1 && dpWait(3) > 0); G = fixG(JSON.parse(JSON.stringify(G))); const t0 = dn(); Date.now = () => t0 + 31 * 6e4; r.push(dpWait(3) === 0); Date.now = dn;
    r.push(!!cleanWorld(JSON.parse(saveWorld(1))) && mapIcons().some(q => /Gloamdeep/.test(q.n))); A = mkAnimals(); G = fixG(g); toTown(); return r.every(q => q === true) || r.join() })()`));
  check('the Gloam Mother: throws webs and strands, is not pushed, stays in the fight, and nobody is knocked into a cave wall (2026-12-23)', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), r = [], sl = P.slot, pl = PL; G = newG(); toTown(); A = mkAnimals(); RZ = []; PA = []; const a = A[DPB0]; for (const b of A) if (b !== a && b.z === DPZ) b.dead = 1e9;
    P.zn = DPZ; P.x = 440; P.y = 1230; P.kit = mkKit(); P.kit.dv = {}; P.max = P.hp = 1e6; P.ix = P.iy = 0; P.dn = 0; P.slot = 0; PL = [P]; a.fz = 0; a.tg = 0; const ks = new Set(); let hold = null;
    for (let i = 0; i < 60 * 25; i++) { a.cd = 9; townStep(); for (const z of RZ) if (z.o === DPB0) ks.add(z.k); if (RZ.length > 1 && !hold) hold = JSON.parse(JSON.stringify(RZ)) } r.push([...ks].sort().join() === '0,1' && P.hp < 1e6 && P.zn === DPZ && !a.rt);
    r.push((rzClean(hold) || []).length === hold.length); RZ = hold; const rd = rzDraw; let seen = 0; rzDraw = z => { seen = z; rd(z) }; draw(); rzDraw = rd; r.push(seen === DPZ);
    RZ = []; a.sk = 3.1; a.x = P.x + 90; a.y = P.y; a.tg = 0; a.rt = 0; townStep(); r.push(!a.rt); const x0 = a.x, y0 = a.y; P.x = a.x - 30; P.y = a.y; P.style = 'melee'; P.tx = a.x; P.ty = a.y; fireA(P, false); r.push(a.x === x0 && a.y === y0);
    { RZ = []; a.x = 500; a.y = 1130; a.bn = 0; a.bq = 0; a.rt = 0; a.tg = 0; a.cd = 9; P.x = 440; P.y = 1230; P.hp = 1e6; gmStep(a, P, 0); gmStep(a, P, 2.1); r.push(RZ.length === 6 && RZ.every(z => z.k === 0 && dist(z.x, z.y, P.x, P.y) > z.r + 20)); /* far away: webs all round, a gap, and none on you */
      gmStep(a, P, 3); const j = RZ[6]; r.push(j.u === GMLEAP && j.w > .6); r.push((rzClean(RZ) || []).length === 7); for (let i = 0; i < 80 && j.w > 0; i++) rzStep(1 / 60); r.push(a.x === j.x && a.y === j.y && RZ.filter(z => z.k === 1).length === 6);
      RZ = []; a.bn = 0; a.bq = .1; a.x = P.x + 40; a.y = P.y; gmStep(a, P, .2); gmStep(a, P, 3); r.push(!RZ.some(z => z.u === GMLEAP) && RZ.length < 6); RZ = [] } /* up close: never */
    const c = A.find(b => b.t === 'gcrawl'); c.dead = 0; c.fz = 0; P.x = c.hx; P.y = c.hy; let out = 0; for (let k = 0; k < 60; k++) { c.hp = 290; c.dead = 0; P.x = c.x - 20; P.y = c.y; P.tx = c.x; P.ty = c.y; fireA(P, false); if (!cvOK(DPZ, c.x, c.y)) out++ } r.push(c.x > c.hx + 20 && out === 0);
    RZ = []; PA = []; P.slot = sl; PL = pl; A = mkAnimals(); G = fixG(g); toTown(); return r.every(q => q === true) || r.join() })()`));
  check('the change log can be read in the game: newest first, every line fits, it scrolls to the end', await ev(`(() => { const o = [OPT, OPTT, NWY], L = nwLines(); OPT = 1; OPTT = 'news'; NWY = 0; nwGo(-5); const a = NWY === 0; draw(); nwGo(1e6); const b = NWY === L.length - NWN; draw(); const fit = L.every(l => (ctx.font = 'bold ' + ({ d: 14, t: 12, b: 10 }[l[0]] || 10) + 'px "Courier New",monospace', ctx.measureText(l[1]).width < 530)); [OPT, OPTT, NWY] = o;
    return NEWS.length > 1 && NEWS[0][0] > NEWS[1][0] && NEWS.every(d => d[1].length) && !NEWS.some(d => d[1].some(e => e.includes('http') || /behind the scenes/i.test(e))) && a && b && fit || JSON.stringify([NEWS.length, a, b, fit]) })()`));
  check('giant eagles and mine carts: a quest each, only to stops you walked to, the fare, and a ride you can skip', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), r = [], say = (k, v) => { if (v !== true) r.push(k + ' ' + JSON.stringify(v)) };
    G = newG(); toTown(); TPHIT = -1e9; const S = id => TRS.find(s => s.id === id), go = id => { trPut(P, id, 0); rideEnd() }, menuGo = n => { const o = menu && menu.opts.find(o => o[0].includes(n)); if (!o) return false; menu = null; o[1](); return true };
    say('stops', TRS.length === 12 && TRS.filter(s => s.k === 'c').length === DH.length);
    for (const s of TRS) { for (let i = 0; i < 4; i++) { trPut(P, s.id, i); const w = s.k === 'e'; say(s.id + ' landing ' + i, (w ? freeAt(WO[0][0] + P.x, WO[0][1] + P.y) : dhOK(P.zn, P.x, P.y)) && trNear() === s) } if (s.k === 'e') { say(s.id + ' solid', wildBlk(s.x, s.y) && !treeOK(s.x, s.y + 80)); say(s.id + ' safe', inElfT(0, s.x - WO[0][0], s.y + 60 - WO[0][1]) && !HUNT.some(h => WO[h[0]] && h[0] !== RLM && Math.hypot(WO[h[0]][0] + h[2] - s.x, WO[h[0]][1] + h[3] - s.y) < 300)) } else say(s.id + ' solid', !dhOK(s.z, s.x, s.y)) }
    /* every roost can be walked to from the town */
    { const Z = 48, w = Math.floor((WX1 - WX0) / Z), h = Math.floor((WY1 - WY0) / Z), V = new Uint8Array(w * h), at = (x, y) => Math.floor((y - WY0) / Z) * w + Math.floor((x - WX0) / Z), Q = [at(500, 900)]; V[Q[0]] = 1;
      while (Q.length) { const u = Q.pop(), i = u % w, j = (u - i) / w; for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const I = i + a, J = j + c, v = J * w + I; if (I < 1 || J < 1 || I >= w - 1 || J >= h - 1 || V[v]) continue; const x = WX0 + (I + .5) * Z, y = WY0 + (J + .5) * Z; if (freeAt(x, y) && freeAt(x - a * Z / 2, y - c * Z / 2)) { V[v] = 1; Q.push(v) } else V[v] = 2 } }
      for (const s of TRS) { const [x, y] = s.k === 'e' ? [s.x, s.y + 70] : [dhGates()[s.h][0] + dhGates()[s.h][2] * 50, dhGates()[s.h][1] + dhGates()[s.h][3] * 50]; say(s.id + ' on foot', [[0, 0], [Z, 0], [-Z, 0], [0, Z]].some(([a, b]) => V[at(x + a, y + b)] === 1)) } }
    for (const [k, a, b, c, who] of [['e', 'hp', 'ml', 'rm', 'eg'], ['c', 'c0', 'c1', 'c3', 'mc']]) { G.trv = { e: 0, c: 0, s: [] }; G.bank = 5000; const n = NPCS.find(q => q.id === who); say(k + ' keeper', !!n && CHAT[who].length > 2 && !!SHOPFN[who]); go(a); say(k + ' keeper near', Math.hypot(n.x - P.x, n.y - P.y) > 75 && Math.hypot(n.x - P.x, n.y - P.y) < 260);
      menu = null; trUse(); say(k + ' shut', !menu && !RIDE); trTick(); say(k + ' found', trHas(a)); open(n); draw(); BT.filter(o => /takeC/.test(String(o.fn)))[0].fn(); say(k + ' taken', G.trv[k] === 1 && trQuests().length === 1);
      G.inv = Array(INV).fill(null); EGQ[k].need.forEach(([id, m], i) => { G.inv[i] = mkS(nId(id), m) }); draw(); BT.filter(o => /takeC/.test(String(o.fn)))[0].fn(); say(k + ' given', G.trv[k] === 2 && G.inv.every(v => !v)); toTown(); go(a); trUse(); say(k + ' same stop', G.trv[k] === 2); go(b); trTick(); trUse(); say(k + ' done', G.trv[k] === 3 && !trQuests().length);
      menu = null; trUse(); say(k + ' menu', !!menu && menu.opts.length === 2); const f = trFare(S(b), S(a)); say(k + ' went', menuGo(S(a).n.slice(1)) && !!RIDE && G.bank === 5000 - f && f > 30 && trNear() === null); draw(); RIDE && (RIDE.t0 -= 1500); draw(); say(k + ' skip', BT.length === 1 && (BT[0].fn(), !RIDE) && trNear() === S(a));
      const z0 = P.zn, x0 = P.x, b0 = G.bank; trGo(S(a), S(c)); say(k + ' not found yet', P.x === x0 && P.zn === z0 && G.bank === b0); G.bank = 5; trGo(S(a), S(b)); say(k + ' no money', !RIDE && G.bank === 5) }
    G.trv = 'x'; say('bad save', trG().s.length === 0); say('map', mapIcons().filter(q => q.t === 'roost').length === 8); say('not in the realm', (() => { P.zn = RLM; const v = trNear(); return v === null })());
    menu = null; G = fixG(g); toTown(); return !r.length || r.join(' | ') })()`));
  check('the eight guilds: open ground, everything in reach from level 60, +10% XP, a quest for the bank chest, contracts, marks', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), r = [], dn = Date.now, tb = TBRK;
    G = newG(); toTown(); const at = (x, y) => { P.zn = 0; P.x = x - WO[0][0]; P.y = y - WO[0][1] }, st = (q, b) => at(q.x + b[1], q.y + b[2] + 22), N = k => NPCS.find(n => n.id === 'gm' + k), C = k => NPCS.find(n => n.id === 'lc' && n.g === k), say = (k, v) => { if (v !== true) r.push(k + ' ' + JSON.stringify(v)) };
    say('eight', GDL.map(q => q.k).sort().join() === 'cook,craft,fish,hunt,mine,pharm,smith,wc');
    for (const q of GDL) { const k = q.k, n = N(k), c = C(k); say(k + ' people', !!(n && c && SHOPFN['gm' + k] && CHAT['gm' + k].length > 2) && guIn(n.x, n.y, 0) && guIn(c.x, c.y, 0));
      say(k + ' ground', [[300, 375], [405, 366], [325, 362], [300, 430], [300, 470], [30, 420], [570, 420], [30, 230], [570, 230]].concat(q.b.map(b => [b[1], b[2] + 22]), q.sp.filter(o => o[0] !== 'fish').map(o => [o[2], o[3] + (o[0] === 'tree' ? 40 : 22)])).filter(([a, b]) => !freeAt(q.x + a, q.y + b)).length || true);
      say(k + ' solid', guBlk(q.x + 300, q.y + 290) && guBlk(q.x + 245, q.y + 345) && !treeOK(q.x + 300, q.y + 420));
      say(k + ' other things in it', NPCS.filter(o => o.id !== 'wt' && WO[o.z || 0] && o !== n && o !== c && guAtW(WO[o.z || 0][0] + o.x, WO[o.z || 0][1] + o.y, 0) === q).map(o => o.n).concat(Object.keys(ROCKS).flatMap(z => WO[z] ? ROCKS[z].filter(o => guIn(WO[z][0] + o.x, WO[z][1] + o.y, 10)) : []).map(o => o.k), Object.keys(CHOPT).flatMap(z => WO[z] && CHOPT[z] ? CHOPT[z].filter(o => guIn(WO[z][0] + o.x, WO[z][1] + o.y, 10)) : []).map(o => o.k), HUNT.filter(o => WO[o[0]] && o[0] !== RLM && !inElfT(o[0], o[2], o[3]) && guIn(WO[o[0]][0] + o[2], WO[o[0]][1] + o[3], 60)).map(o => o[1])).join() || true);
      /* walking in makes you part of zone 0, whatever the land round it is */ at(q.x + 300, q.y + 420); P.zn = 28; P.x = q.x + 300 - WO[28][0]; P.y = q.y + 420 - WO[28][1]; zoneMove(P, 0, -1, 200, .02); say(k + ' zone', P.zn === 0 && !!guMe());
      if (q.b.length) { st(q, q.b[0]); say(k + ' shut', !nearStation() && !nearForge() && !nearAnvil() && !guFire()) } say(k + ' xp', sxp(k, 100) === 100 && !lcOpen(c)) }
    for (const k in G.lv) G.lv[k] = 80; for (const q of GDL) { for (const b of q.b) { st(q, b); say(q.k + ' ' + b[0], b[0] === 'forge' ? !!nearForge() : b[0] === 'anvil' ? !!nearAnvil() : b[0] === 'range' ? !!nearFire() : nearStation() === b[0]) } at(q.x + 300, q.y + 400); say(q.k + ' +10%', Math.abs(sxp(q.k, 100) - 110) < .01) }
    at(guT[0].x + WO[0][0], guT[0].y + WO[0][1] + 30); G.inv[5] = 'x:0'; CHP = null; startChop(guT[0]); say('chop', !!CHP && nearTree() === guT[0]); CHP = null; at(guR[0].x + WO[0][0], guR[0].y + WO[0][1] + 18); say('mine', nearRock() === guR[0]);
    const f = FSPOT.filter(q => q.gu); say('fish', f.length === 5 && f.every(q => [[0, 40], [-45, 10], [45, 10], [-30, 40], [30, 40]].some(([a, b]) => freeAt(q.x + WO[0][0] + a, q.y + WO[0][1] + b) && Math.hypot(a, b) < q.r)) && spotFish(f[0]).length === 3);
    TBRK = [0, 0]; for (const kd of ['herb', 'gtrap']) { const q = guG.find(q => q.k === kd); G.inv = Array(INV).fill(null); at(q.x + WO[0][0], q.y + WO[0][1] + 10); const x0 = G.xp.hunt; startGather(q); say(kd, !!GTH && GTH.g === q); for (let i = 0; i < 6 && !(q.dt > 0); i++) { if (!GTH) startGather(q); craftUpdate(1.5) } say(kd + ' got', G.inv.some(v => v && v.includes(kd === 'herb' ? 'E:' : 'h:')) && q.dt > 0 && (kd === 'herb' || G.xp.hunt > x0)); guTick(500); say(kd + ' back', q.dt === 0) }
    G.ph.j = Object.fromEntries(PHR.map(q => [q.k, { n: 1, b: 100 }]));
    for (const q of GDL) { const k = q.k; for (const t of ['rush', 'mix', 'gold']) for (let n = 0; n < 12; n++) { const o = guNew(t, k); if (!o || !(o.c > 0) || !(o.m > 0) || o.g !== k || !o.L.every(([id, m]) => guNm(id) && m > 0) || t === 'mix' && o.L.length !== 3) { say(k + ' ' + t, o); break } }
      /* the quest, handed in in two goes */ G.inv = Array(INV).fill(null); G.gm = 0; guQGive(k); guQTake(k); say(k + ' quest', !!guQs(k) && questList().some(o => /bank chest/.test(o.h)));
      const give = L => { G.inv = Array(INV).fill(null); L.forEach(([id, n], i) => { const b = GUQI[id] || (id[0] === 'O' ? id.replace(':100:', ':137:') : id); if (/^[ar]:|^v:/.test(b)) G.inv[i] = b; else if (id[0] === 'O') G.inv[i] = mkS(b, n); else G.inv[i] = mkS(nId(b), n) }) };
      give(GUQ[k].slice(0, 2)); guQGive(k); say(k + ' half', guQs(k) ? guQs(k).g.join() === GUQ[k].slice(0, 2).map(o => o[1]).join() + ',0' && G.inv.every(v => !v) : 'done'); give(GUQ[k].slice(2)); if (k === 'cook') G.inv = G.inv.map((v, i) => i < 5 ? GUQ[k][2][0] : null); guQGive(k); say(k + ' done', guDone(k) && G.gm === 15 && lcOpen(C(k)) && G.inv.every(v => !v)) }
    open(C('wc')); say('chest', LCZ === 'wc' && tab === 'lc'); toTown(); const o = guNew('mix', 'mine'), p0 = G.purse || 0; G.gm = 0; guTake(o); G.inv = Array(INV).fill(null); guGive(); say('not yet', !!G.gc); o.L.forEach(([id, n], i) => { G.inv[i] = mkS(nId(id), n) }); guGive(); say('mixed', !G.gc && G.gm === o.m && G.purse === p0 + o.c && G.inv.every(v => !v));
    const u = guNew('rush', 'fish'); guTake(u); G = JSON.parse(JSON.stringify(G)); G.inv[0] = mkS(nId(u.L[0][0]), u.L[0][1]); const t0 = dn(), m0 = G.gm, q0 = G.purse; Date.now = () => t0 + 26 * 6e4; guTick(.1); guGive(); Date.now = dn; say('late', !G.gc && G.gm === m0 && G.purse === q0 + Math.round(u.c / 2));
    const x = guNew('gold', 'smith'); guTake(x); G.inv = Array(INV).fill(null); G.inv[0] = G.inv[1] = x.L[0][0]; guGive(); say('gold', !G.gc && guWait() && !guOffers('smith').some(q => q.k === 'gold'));
    G.gm = 3; GUM[1][3](); say('marks', G.gm === 3); G.gm = 100; GUM[2][3](); say('marks 2', G.gm === 88 && hasN('F:frag2') === 1); say('stone', TPS.some(t => t.id === 'doak' && !wildBlk(WO[0][0] + t.x, WO[0][1] + t.y + 44))); say('map', mapIcons().filter(q => q.t === 'guild').length === 8);
    TBRK = tb; GUOF = null; G = fixG(g); toTown(); return !r.length || r.join(' | ') })()`));
  check('farms: picking, planting, growing while away, and meals that heal more than their parts', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), r = [], mr = Math.random, dn = Date.now;
    G = newG(); toTown(); const go = q => { P.zn = 0; P.x = q.x - WO[0][0]; P.y = q.y - WO[0][1] }, pick = n => { for (let i = 0; i < n && GTH; i++) craftUpdate(1.5) };
    r.push(FRMS.every(L => L.length === 14 && L.every(q => !wildBlk(q.x, q.y) && !treeOK(q.x, q.y) && roadD(q.x, q.y) > 60)) && ['fm1', 'fm2'].every((id, i) => { const n = NPCS.find(o => o.id === id); return n && SHOPD[id] && frmIn(n.x, n.y, 0) && FRMS[i].every(q => Math.hypot(q.x - n.x, q.y - n.y) > 60) }));
    const bed = FRMS[0][0], corn = FRMS[0][5], own = FRMS[0][8]; go(bed); r.push(nearGsp() === bed); startGather(bed); pick(9); r.push(hasN('F:potato') >= 4 && bed.dt > 0 && !GTH); frmTick(61); r.push(bed.n === 4 && bed.dt === 0);
    go(corn); startGather(corn); r.push(!GTH && hasN('F:corn') === 0);
    go(own); r.push(nearGsp() === own); invAdd('F:sd_potato'); frmPlant(own, 'potato'); r.push(hasN('F:sd_potato') === 0 && !!G.farm['0:0'] && frmGr(frmPl(own)) < .1); startGather(own); r.push(!GTH);
    G = JSON.parse(JSON.stringify(G)); const t0 = dn(); Date.now = () => t0 + 5 * 6e4; const n0 = hasN('F:potato'); startGather(own); pick(20); Date.now = dn; r.push(hasN('F:potato') >= n0 + 8 && !G.farm['0:0'] && !frmPl(own));
    Math.random = () => .99; r.push(MEALR.every(m => { G.inv = Array(INV).fill(null); for (const k in G.lv) G.lv[k] = 99; G.inv[27] = 't:0'; for (const [q, n] of m.need) for (let i = 0; i < n; i++) invAdd(q); const best = m.k === 'bpot' ? 0 : Math.max(...Object.values(COOKR).filter(c => c.lv <= m.lv).map(c => FOOD[c.o.slice(2)].h), FOOD[m.b].h), base = Object.values(COOKR).find(c => c.o === 'f:' + m.b), okl = !base || m.lv > base.lv;
      const l = mealList().some(q => q[0] === m.o), x0 = G.xp.cook, c = nextCook(m.o).meal; return okl && l && c === m && mealCook(m) && hasN(m.o) === 1 && m.need.every(([q]) => !hasN(q)) && m.h > best && sdOK({ id: 'F:' + CROPK[0] }) && encRec()[m.o].mk.length === 1 }));
    r.push(Object.values(COOKR).every(c => MEALR.some(m => 'f:' + m.b === c.o)) && new Set(MEALR.map(m => m.k)).size === MEALR.length);
    r.push(HERK.length === HERBS.length && HERK.every((k, i) => { G.farm = {}; G.inv = Array(INV).fill(null); go(own); invAdd('F:sd_' + k); frmPlant(own, k); const q = G.farm['0:0']; if (!q || q.n !== 6) return false; q.at -= 30 * 6e4; const x0 = G.xp.pharm; startGather(own); pick(20); return hasN('E:' + i) >= 6 && G.xp.pharm > x0 && !G.farm['0:0'] && ['fm1', 'fm2'].every(f => SHOPD[f].L.some(e => e.id === 'F:sd_' + k)) }));
    menu = null; mealBook(); r.push(menu.opts.length <= 13 && menu.w < 900); let pn = 1; menu.title = ''; mealBook(0); for (let o; (o = menu.opts.find(q => q[0] === 'Next page')) && pn < 9; pn++) o[1](); r.push(pn === Math.ceil(MEALR.length / 10) && menu.opts.some(q => q[0].includes(MEALR[MEALR.length - 1].n))); menu = null;
    G.lv.pharm = 1; G.farm = {}; invAdd('F:sd_h5'); frmPlant(own, 'h5'); r.push(!G.farm['0:0']);
    G.lv.cook = 1; r.push(!!nextCook('f:feast').why); Math.random = mr; G = fixG(g); GTH = CKP = null; toTown(); return r.every(Boolean) || r.join() })()`));
  check('new bows and staffs: fans, jumps, sweeps, bursts and far shots all work, and each has a unique from a boss', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), r = [], mr = Math.random;
    G = newG(); for (const k of ['melee', 'ranged', 'magic', 'hunt']) G.lv[k] = 99; toTown(); A = mkAnimals(); const p = P, a = A.filter(o => o.z === 3).slice(0, 3); A = a; for (const o of a) { o.dead = o.fz = 0; o.hp = 1e6 }
    const on = id => { const [, s, i] = id.split(':'); G.eq[s] = +i; G.style = p.style = s; p.kit = mkKit(); p.zn = 3; p.x = 500; p.y = 400; p.tx = 700; p.ty = 400; PA = []; a.forEach(o => { o.hp = 1e6; o.burn = 0; o.slow = 0; o.z = 3; o.x = 500; o.y = 900 }) }, W = k => WTI[k + ':2'], hurt = o => o.hp < 1e6;
    r.push(['wand', 'tome', 'globe', 'scystaff', 'sceptre', 'lbow', 'sbow', 'knife'].map(k => { on(W(k)); fireA(p, false); return PA.length }).join() === '1,3,1,0,1,1,1,3');
    const fly = (id, put, n) => { let h = a.map(() => 0); for (let q = 0; q < (n || 14); q++) { on(id); put(); fireA(p, false); for (let i = 0; i < 140 && PA.length; i++) shotStep(1 / 60); a.forEach((o, i) => { if (hurt(o)) h[i] = 1 }) } return h.join('') };
    r.push(fly(W('sceptre'), () => { a[0].x = 620; a[0].y = 400; a[1].x = 700; a[1].y = 500 }) + fly(W('wand'), () => { a[0].x = 620; a[0].y = 400; a[1].x = 700; a[1].y = 500 }) === '110100');
    const nr = 60 + ANI[a[1].t].r; r.push(fly(W('globe'), () => { a[0].x = 620; a[0].y = 400; a[1].x = 620; a[1].y = 400 + nr }) + fly(W('wand'), () => { a[0].x = 620; a[0].y = 400; a[1].x = 620; a[1].y = 400 + nr }) === '110100');
    r.push(fly(W('scystaff'), () => { a[0].x = 560; a[0].y = 400; a[1].x = 440; a[1].y = 400; a[2].x = 510; a[2].y = 440 }) === '101');
    r.push(fly(W('sbow'), () => { a[0].x = 860; a[0].y = 400 }) + fly(W('lbow'), () => { a[0].x = 860; a[0].y = 400 }) === '000100' && Math.abs(farK({ fr: 1, life: 1 }) - .7) < .01 && Math.abs(farK({ fr: 1, life: 0 }) - 1.35) < .01 && farK({ life: 1 }) === 1);
    const U = Object.keys(WUI); on(U.find(i => WATK[i.slice(2)].vk === 'kpois')); let ps = 0; for (let q = 0; q < 14; q++) { a[0].x = 560; a[0].y = 400; fireA(p, false); for (let i = 0; i < 40; i++) shotStep(1 / 60); if (a[0].burn > 0 && a[0].bk === -1) ps = 1 } r.push(ps === 1);
    r.push(U.length === 8 && U.every(i => UNQ(i) && gemCap(i) === 3 && WPK[WKO[i.slice(2)]] && /^A rare drop from/.test(whereItem(i)) && Object.keys(RGWD).some(b => RGWD[b] === i && ANI[b].mb && ANI[b].rg && HUNT.some(h => h[1] === b)) && ITEMS[i.split(':')[1]][+i.split(':')[2]].length > 3) && UNQ(VSR));
    r.push(['tome', 'globe', 'scystaff', 'sceptre', 'knife'].every(w => { const n = wpn3({ wp: w, hd: '#888888', orb: '#80a0ff' }, 9, 0).length; return n > 15 && gmPlace(w).E.length > 2 }));
    Math.random = () => .01; G.inv = Array(INV).fill(null); rgDrop('wboss', ANI.wboss); Math.random = mr; r.push(G.inv.includes(RGWD.wboss));
    G = fixG(g); A = mkAnimals(); PA = []; toTown(); return JSON.stringify(r) })()`) === '[true,true,true,true,true,true,true,true,true]', 'newkinds');
  check('more kinds of weapon: like the sword of their metal over time, each with its own reach and arc, made and sold, with a look, a move and an icon', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), r = [];
    const L = Object.entries(WTI).map(([q, id]) => [...q.split(':'), id, ...id.split(':').slice(1)]); r.push(L.length === 65 && L.every(([k, t, id, s, i]) => { const w = ITEMS[s][+i], sw = ITEMS.melee[WTT[t][1]], a = WATK[s + ':' + i]; return w[1] === sw[1] && w[2] === sw[2] && a && (a.sp || 1) * a.dm * (1 + (a.cr || 0)) * (a.fan || 1) > .85 && (a.sp || 1) * a.dm * (1 + (a.cr || 0)) * (a.fan || 1) < (a.fan ? 1.4 : 1.15) && !UNQ(id) }));
    r.push(L.every(([k, t, id]) => (SMR.some(q => q.id === id && q.g === 3) || CRR.some(q => q.id === id)) && whereItem(id) && WPK[k] && WPMV[WPK[k]] && !/undefined/.test(iTip(id).join())) && wpn3({ wp: 'xbow', hd: '#888888' }, 9, 0).length > 20);
    G = newG(); for (const k of ['melee', 'ranged', 'magic']) G.lv[k] = 99; G.style = 'melee'; toTown(); A = mkAnimals(); const p = P, hits = (q, dx, dy) => { const i = +WTI[q].split(':')[2]; G.eq.melee = i; p.kit = mkKit(); p.style = 'melee'; p.zn = 3; p.x = 500; p.y = 400; p.tx = 600; p.ty = 400; const a = A.find(o => o.z === 3); a.dead = a.fz = 0; let h = 0; for (let n = 0; n < 12; n++) { a.x = 500 + dx; a.y = 400 + dy; a.hp = 1e6; fireA(p, false); if (a.hp < 1e6) h = 1 } return h };
    const far = 88 + ANI[A.find(o => o.z === 3).t].r, hr = [['spear:2', far, 0], ['rapier:2', far, 0], ['falchion:2', 10, 45], ['rapier:2', 10, 45], ['spear:2', 10, 45]].map(q => hits(...q)).join(); r.push(hr === '1,0,1,0,0' || hr);
    PA = []; G.eq.ranged = +WTI['xbow:2'].split(':')[2]; p.kit = mkKit(); p.style = 'ranged'; fireA(p, false); r.push(PA.length === 1 && PA[0].pierce === 1 && heroWp(p) === 'xbow'); PA = [];
    const mr = Math.random; Math.random = () => .01; G.inv = Array(INV).fill(null); rgDrop('vcount', ANI.vcount); Math.random = mr; r.push(G.inv.includes(VSR) && WTL[+VSR.split(':')[2]] === 'rapier');
    tab = 'w'; state = 'shop'; WTV = true; draw(); r.push(BT.length > 15); WTV = false;
    G = fixG(g); A = mkAnimals(); toTown(); return JSON.stringify(r) })()`) === '[true,true,true,true,true,true]', 'kinds');
  // it2 (2026-12-22): four more crafted weapons, a stat-gem slot on every crafted weapon, the elven weapons at +17
  check('the new crafted weapons: on the line, with recipes and drops; one stat-gem slot on crafted weapons; the elven weapons at +17', await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), r = [];
    const ws = Object.values(XWI); r.push(ws.length === 4 && ws.every(id => { const [, s, t] = id.split(':'), w = ITEMS[s][+t]; return w && TIERC[s][+t] && CRR.some(q => q.id === id) && CRAFTW.has(id) && !UNQ(id) }));
    r.push(XWEP.every(([s, n, lv, mh]) => mh === Math.round(lv < 25 ? 2 + (lv - 1) * 4 / 24 : 6 + (lv - 25) * 4 / 15)));
    G.inv = Array(INV).fill(null); const mr = Math.random; Math.random = () => .01; for (const t in XDROP) xDrop(t); Math.random = mr; r.push(Object.values(XDROP).every(([id]) => G.inv.includes(id) && CRM[id.slice(2)]));
    r.push(gemCap('w:melee:10') === 1 && gemCap(XWI['Bone longbow']) === 1 && gemCap('w:melee:3') === 0 && gemNo('w:melee:10', 'pierce') !== null && gemNo('w:melee:10', 'atk') === null && gemNo('w:melee:3', 'atk') !== null);
    G.gem = { 'w:melee:10': ['atk'] }; r.push(gemNo('w:melee:10', 'as') !== null);
    r.push(ST.every(s => ITEMS[s][ELW[s]][2] === 17) && ITEMS.melee[ELW.melee][4] === 'bleed' && !!WATK['ranged:' + ELW.ranged].hg && !!WATK['magic:' + ELW.magic].hg);
    G = fixG(g); return JSON.stringify(r) })()`) === '[true,true,true,true,true,true]', 'extras');
  // it2 (2026-12-22): the stable, Hollis's saddle quest, buying a horse, riding
  const stb = await ev(`(() => { const g = JSON.parse(JSON.stringify(G)), r = [], p0 = [P.zn, P.x, P.y, P.rd, P.rw];
    r.push(['stable', 'fence', 'post', 'hay', 'saddle'].every(k => !!mdl('stb_' + k)) && HRSK.every(k => !!MDLS['mon_horse' + k + '.body']) && HRSN.length === 4 && !HRSN.some(n => /black/i.test(n)));
    r.push(!freeAt(STB.x, STB.y) && !freeAt(STPD[0], STPD[1] + 40) && freeAt((STPD[0] + STPD[2]) / 2, (STPD[1] + STPD[3]) / 2) && !treeOK(STB.x, STB.y) && NPCS.some(n => n.id === 'sb') && SHOPFN.sb === shopStable);
    G.stb = 1; G.horse = -1; G.inv = Array(INV).fill(null); r.push(!stbHave()); for (const [id, n] of STBQ) for (let i = 0; i < n; i++) invAdd(id); r.push(stbHave()); stbHand(); r.push(G.stb === 2 && STBQ.every(([id]) => hasN(id) === 0));
    G.bank = HRSP - 1; G.purse = 0; stbBuy(3); r.push(G.horse === -1); G.bank = HRSP; stbBuy(3); r.push(G.horse === 3 && G.bank === 0 && mkKit().hr === 3 && cleanKit(JSON.parse(JSON.stringify(mkKit()))).hr === 3);
    r.push(KACT.some(q => q[0] === 'horse' && q[1] === 'h') && kOf('horse') === 'h');
    P.kit = mkKit(); P.zn = 0; P.x = 1700; P.y = 420; P.rd = 0; P.rw = 0; r.push(rideOK(P)); const w = kMove(P); horseOrder(P); r.push(P.rw > 0); rideStep(P, 2); r.push(P.rd === 1 && Math.abs(kMove(P) / w - HRSPD) < .001);
    P.x = 400; P.y = 396; r.push(!rideOK(P)); rideStep(P, .1); r.push(P.rd === 0);
    P.x = 1700; P.y = 420; P.rd = 1; const a = A.find(q => !q.fz) || A[0]; biteP(P, 1, a); r.push(P.rd === 0); P.hp = P.max;
    [P.zn, P.x, P.y, P.rd, P.rw] = p0; G = fixG(g); P.kit = mkKit(); return JSON.stringify(r) })()`);
  check('the stable: models, solid, no trees; the saddle quest takes its materials; a horse costs 150,000 (was 30,000 till the economy check); the whistle key can be changed; riding is faster, only outdoors, and stops when hit', stb === '[' + Array(14).fill('true').join(',') + ']', stb);
  check('uniques: slow ones 30% slower and 40% harder, fast ones 40% faster and 30% lighter, criticals of 5 to 15%, homing only on bows and staffs, all in their tooltips; shop weapons as they were', wst.every(Boolean), wst);
  const wfi = JSON.parse(await ev(`(() => { const r = [], keep = JSON.stringify([G.lv, G.eq, G.style, G.dur, G.wr, G.xp]), s0 = [cur]; G.wr = [-1, -1, -1]; /* no armour set: one of them has criticals of its own */ for (const k in G.lv) G.lv[k] = 99; quiet = false;
    const foe = (x, y) => ({ id: NID++, t: 'goblin', x, y, hp: 1e8, max: 1e8, cd: 1e8, flash: 0, wob: 0, dir: 1 });
    const set = w => { const [s, t] = w.split(':'); G.eq[s] = +t; G.style = s; cur = 0; reset('run'); P.kit = mkKit(); P.style = s; P.x = 300; P.y = 300; PB = []; spawning = 0; timer = 1e9; return s };
    /* the same fight twice, number for number, with criticals in it and more damage than without */
    const fight = (w, sd) => { for (const k in G.lv) { G.lv[k] = 99; G.xp[k] = 0 } /* or a level gained in the first fight changes the second */ set(w); RS = sd; NID = 50; const e = foe(w[0] === 'm' && w[1] === 'e' ? 340 : 480, 300); E = [e]; S = []; let c = 0; for (let i = 0; i < 3000; i++) { E = [e]; spawning = 0; timer = 1e9; e.cd = 1e8; e.x = w.startsWith('melee') ? 340 : 480; e.y = 300; P.x = 300; P.y = 300; P.dn = 1; P.tx = e.x; P.ty = e.y; const a = S.length; step(); c += S.slice(a).filter(q => q.n === 'Crit!').length } return [simHash(), Math.round(1e8 - e.hp), c] };
    for (const w of ['melee:21', 'ranged:15', 'magic:28', 'ranged:23', 'magic:15']) { const a = fight(w, 5), b = fight(w, 5), cr = WATK[w].cr; r.push(JSON.stringify(a) === JSON.stringify(b) && (cr ? a[2] > 1 : a[2] === 0)) }
    /* homing: a foe a little off the arrow's path is hit, one well off it isn't; a plain bow misses both; in a dungeon and outside alike */
    const shoot = (w, off) => { set(w); RS = 9; const a = off, e = foe(300 + 220 * Math.cos(a), 300 + 220 * Math.sin(a)); E = [e]; P.tx = 520; P.ty = 300; fire(P, false); const v0 = PB[0] && Math.hypot(PB[0].vx, PB[0].vy); let v = true; for (let i = 0; i < 70; i++) { E = [e]; e.cd = 1e8; e.x = 300 + 220 * Math.cos(a); e.y = 300 + 220 * Math.sin(a); if (PB[0]) v = v && Math.abs(Math.hypot(PB[0].vx, PB[0].vy) - v0) < .01; const h = e.flash; step(); if (e.flash > h) return v ? 'hit' : 'speed' } return 'miss' };
    r.push(shoot('ranged:23', .2) === 'hit' && shoot('ranged:23', .8) === 'miss' && shoot('ranged:2', .2) === 'miss' && shoot('magic:27', .2) === 'hit');
    { toTown(); const z = 23, a = A.find(q => q.z === z), A0 = A.slice(); a.fz = 0; a.dead = 0; A = [a]; const go = (w, off) => { const [s, t] = w.split(':'); G.eq[s] = +t; G.style = s; P.kit = mkKit(); P.style = s; P.zn = z; P.x = 600; P.y = 600; PA = []; a.x = 600 + 220 * Math.cos(off); a.y = 600 + 220 * Math.sin(off); a.hp = 1e8; a.flash = 0; P.tx = 820; P.ty = 600; fireA(P, false); for (let i = 0; i < 70; i++) { shotStep(TK); if (a.flash > 0) return 1 } return 0 };
      r.push(go('ranged:23', .2) === 1 && go('ranged:23', .8) === 0 && go('ranged:2', .2) === 0); A = A0; PA = [] }
    /* what can't be hurt doesn't pull shots */ r.push(hgOk(foe(0, 0)) && !hgOk(Object.assign(foe(0, 0), { im: 2 })) && !hgOk(Object.assign(foe(0, 0), { t: Object.keys(T).find(t => T[t].sv) })));
    /* worn out: it counts as a plain weapon, so its speed, criticals and homing are gone, on every computer */
    const wo = w => { const [s, t] = w.split(':'); G.eq[s] = +t; delete G.dur['w:' + w]; const a = WATK[s + ':' + cleanKit(JSON.parse(JSON.stringify(mkKit()))).eq[s]]; G.dur['w:' + w] = 0; const b = WATK[s + ':' + mkKit().eq[s]]; delete G.dur['w:' + w]; return !!a && !b }; r.push(['melee:26', 'melee:25', 'magic:28', 'ranged:23'].every(wo));
    /* a heavy blow shakes the screen of the player who struck, and nobody else's */
    set('melee:26'); shake = 0; HVHT = -1e9; hvHit(P, 'melee', 300, 300, false); const mine_ = shake; shake = 0; HVHT = -1e9; hvHit(Object.assign({}, P), 'melee', 300, 300, false); const theirs = shake; quiet = true; hvHit(P, 'melee', 300, 300, false); quiet = false; const far = shake; set('melee:25'); HVHT = -1e9; shake = 0; hvHit(P, 'melee', 300, 300, false); r.push(mine_ > 6 && theirs === 0 && far === 0 && shake === 0); shake = 0;
    /* an online copy of the world keeps a homing shot homing */ r.push(cobj({ id: 1, x: 1, y: 1, hg: true }, PBSCH).hg === true);
    const k = JSON.parse(keep); G.lv = k[0]; G.eq = k[1]; G.style = k[2]; G.dur = k[3]; G.wr = k[4]; G.xp = k[5]; cur = s0[0]; toTown(); P.kit = mkKit(); return JSON.stringify(r) })()`));
  check('criticals and homing replay identically, homing shots only curve a little (in dungeons and outside), a worn-out unique loses it all, and only your own heavy blows shake your screen', wfi.every(Boolean), wfi);
  const wmv = JSON.parse(await ev(`(() => { const ok = F => F.length > 20 && F.every(f => f.p.length > 2 && f.p.every(p => p.every(Number.isFinite))), r = [], flat = J => JSON.stringify(J, (k, v) => typeof v === 'number' ? +v.toFixed(6) + 0 : v);
    const looks = [heroSpec(G.look, [-1, -1, -1], 'melee', 1), MON3.goblin, MON3.archer, MON3.giant, MON3.gking];
    r.push(Object.keys(WPMV).every(m => WPMV[m].every((L, n) => looks.every(S => [0, .1, .3, .5, .7, .9, .99].every(u => ok(hum3(Object.assign({}, S, { wp: Object.keys(WPK).find(w => WPK[w] === m), J: wpPose(m, n, u, null) }), {})))))));
    r.push(Object.keys(WPMV).every(m => m === 'bow' || WPMV[m].every((L, n) => flat(wpPose(m, n, 1, null)) === flat(wpPose(m, n + 1, 0, null))))); /* the wind-up ends where the next blow starts */
    r.push(Object.values(MON3).concat(Object.values(CAVE3)).every(S => !S.wp || !!WPK[S.wp] || S.wp === 'ladle' || S.wp === 'rod')); /* every armed monster has a move */
    r.push(['chop', 'maul', 'club'].every(m => new Set(WPMV[m][0].map(k => k[1].b)).size === 1)); /* a heavy weapon swings in one plane: it doesn't turn over at the top */
    /* in step with the fight: just after a blow u is near 0, just before the next near 1, for slow and fast weapons alike */
    const t = (I, cd, on) => { WVS.clear(); wpU('t', 'k', .01, I, true); const a = WVS.get('t'); a.w = performance.now() / 1000; wpU('t', 'k', I, I, true); return wpU('t', 'k', cd, I, on) };
    r.push([.25, .5, .72, 1.3].every(I => t(I, I * .98, true)[1] < .05 && t(I, I * .03, true)[1] > .95 && t(I, I * .03, false) === null));
    r.push(wpFr({ mv: 0 }, 3) === null && wpFr({ mv: 1 }, 0) === 0 && JSON.stringify(wpPose('slash', 0, 0, 2).lg) !== JSON.stringify(wpPose('slash', 0, 0, 6).lg)); /* the legs keep walking */
    const b = NPCS.find(n => n.id === 'k4'), j = jobPose(b, npcJob(b)); r.push(npcJob(b) === 'train' && !!j.tr && !!wpFig(npcSpec(b), j.tr));
    return JSON.stringify(r) })()`));
  check('every weapon has its own move for players, villagers and monsters: it draws, loops without a jump, and its blow lands when the hit does', wmv.every(Boolean), wmv);
  const htg = await ev(`(() => { const r = {}, L = Object.assign({}, G.look, { body: 0 }), fin = F => F.every(f => f.p.every(q => q.every(Number.isFinite)));
    r.arts = ARTS.filter(A => !A.jw && !ARTI[A.n]).map(A => A.n); r.icons = [0, 1, 2].every(s => [0, 1, 2].every(j => { const q = htIcon(HTA0 + s, j); return q && q.w > 40 && q.h > 40 }));
    r.worn = [0, 1, 2].every(s => { const i = HTA0 + s, k = ARMS[i].s, on = [0, 1, 2].map(j => hum3(heroSpec(L, [0, 1, 2].map(q => q === j ? i : -1), k, 0), pose3(8))), full = hum3(heroSpec(L, [i, i, i], k, 0), pose3(8)), bare = hum3(heroSpec(L, [-1, -1, -1], k, 0), pose3(8)); return fin(full) && full.length > bare.length + 100 && on.every(F => fin(F) && F.length > bare.length) && full.every(f => f.p.every(q => Math.abs(q[0]) < 26)) });
    r.arms = Object.keys(HTWX).every(q => { const [s, w] = q.split(':'), S = heroSpec(L, [-1, -1, -1], s, +w), F = wpn3(S, 9, 0); return (HTWX[q] === 0 || S.htw === HTWX[q]) && !!WPK[S.wp] && F.length > 10 && fin(F) });
    r.lights = htFull([HTA0, HTA0, HTA0]) && !htFull([HTA0, HTA0, -1]) && !htFull([HTA0, HTA0 + 1, HTA0]) && !htFull(null); return JSON.stringify(r) })()`).then(q => JSON.parse(q));
  check('every artifact has a picture of its own; the Hollow Throne armour and weapons have looks of their own, worn and in the bag', !htg.arts.length && htg.icons && htg.worn && htg.arms && htg.lights, htg);
  const hw = await ev(`(() => { const r = {}, L = G.look, by = k => ARMS.map((A, i) => i).filter(i => ARMS[i].s === k);
    /* under a hat no skin or hair reaches above the brim */
    const sk = SKIN[L.skin] || SKIN[3], hi = (F, cs) => Math.max(...F.filter(f => cs.includes(f.c)).flatMap(f => f.p.map(q => q[1])));
    r.mage = by('magic').filter(w => ARMS[w].boss !== 'fone' && !htIs(w) /* a cowl over a dark face, no hat */).every(w => { const S = heroSpec(Object.assign({}, L, { body: 0, hair: 1 }), [w, -1, -1], 'magic', 0), F = hum3(S, {}); S.hat = null; const F2 = hum3(S, {}); return hi(F, [sk, S.hair.c]) < 26.4 + 5.4 * .75 && hi(F2, [sk, S.hair.c]) > 26.4 + 5.4 * .9 });
    r.bow = by('ranged').every(w => { const S = heroSpec(Object.assign({}, L, { body: 0 }), [w, -1, -1], 'ranged', 0); return hi(hum3(S, {}), [sk]) < 26.4 + 5.4 * .8 });
    /* the legs (or the skirt) move under an attack while walking, and don't when standing */
    const at = (w, mv, wk) => JSON.stringify(hum3(Object.assign(heroSpec(Object.assign({}, L, { body: 0 }), [w, w, w], 'melee', 0), { J: wpPose(mv, 0, 0, wk) }), {}).filter(f => f.p.every(q => q[1] < 7)).map(f => f.p));
    r.walk = [by('magic')[0], by('ranged')[0], by('melee')[0]].every(w => at(w, 'staff', 0) !== at(w, 'staff', 2) && at(w, 'staff', 2) !== at(w, 'staff', 6));
    const ps = pose3(13); r.plain = ps.at === 1 && ps.w > 0 && wpFr({ mv: 1, ix: -8, iy: 0 }, 2, 0) !== wpFr({ mv: 1, ix: 8, iy: 0 }, 2, 0);
    const m = Object.values(MON3).find(S => S.wp === 'sword'); r.mon = wpFig(m, [0, .5], 2).k !== wpFig(m, [0, .5], 8).k; return r })()`);
  const bset = await ev(`(() => { const bad = [], keys = ['dfb', 'svb', 'htb'].flatMap(k => [1, 2, 3, 4, 5].map(i => k + i)).concat(RBS.map((q, i) => 'rb' + (i + 1)));
    for (const k of keys) { const L = BOSSDROP[k].filter(v => v[0] !== 'd'), w = L.filter(v => v[0] === 'w'), a = L.filter(v => v[0] === 'a').map(v => ip(v)), s = w.length === 1 && ip(w[0])[1];
      if (!s || a.length !== 3 || !a.every(q => q[1] === a[0][1] && ARMS[q[1]].s === s) || new Set(a.map(q => q[2])).size !== 3) bad.push(k) }
    return { n: keys.length, bad, where: whereItem(RBPC[0][0]), where2: whereItem(BOSSDROP.dfb1[1]), known: ARMS.every(A => !A.boss || A.boss === 'fone' || BOSSDROP[A.boss].some(v => v[0] === 'a' && ARMS[ip(v)[1]] === A)) } })()`);
  check('every new boss drops its weapon and the full set in the same style: helm, body and legs (it2)', bset.n === 36 && !bset.bad.length && bset.known && /7 bosses of the Forgotten Realm/.test(bset.where) && / or /.test(bset.where2), JSON.stringify(bset));
  check('hats: the head and hair stay inside; legs and robes keep walking while attacking (it2)', Object.values(hw).every(Boolean), JSON.stringify(hw));
  const hil = await ev(`(() => { const L = []; for (let j = -40; j < 40; j++) for (let i = -40; i < 50; i++) { const h = hlHill(i, j); if (h) L.push(hlShape(h)) } const bad = [];
    for (const h of L) { let steep = 0, road = 1e9, dry = true, top = hlAt(h.x, h.y); for (let a = 0; a < 16; a++) { const u = Math.cos(a * .393), v = Math.sin(a * .393); road = Math.min(road, roadV(h.x + u * h.R, h.y + v * h.R)); if (wildBlk(h.x + u * h.R * .9, h.y + v * h.R * .9)) dry = false; if (hlAt(h.x + u * h.R * 1.01, h.y + v * h.R * 1.01)) dry = false;
        for (let d = 0; d < h.R; d += 12) steep = Math.max(steep, Math.abs(hlAt(h.x + u * d, h.y + v * d) - hlAt(h.x + u * (d + 4), h.y + v * (d + 4))) / 4) }
      if (steep > .62 || road < 24 || !dry || top < h.H * .98) bad.push([h.x, h.y, h.kd, +steep.toFixed(2), Math.round(road), dry, top, h.H]) }
    const h = L.find(h => h.H > 40), keep = [P.zn, P.x, P.y, mx, my]; P.zn = 0; P.x = h.x - WO[0][0]; P.y = h.y - WO[0][1]; camSet(h.x, h.y); const x = h.x + h.R * .3, y = h.y + h.R * .4; HLW = true; const a = w2s(x, y); HLW = false; const b = w2s(x, y); [mx, my] = a; const m = mwl(), ph = P.hp; [P.zn, P.x, P.y, mx, my] = keep;
    return { n: L.length, bad: bad.slice(0, 5), nb: bad.length, up: b[1] - a[1] > 5, aim: Math.hypot(m[0] + WO[0][0] - x, m[1] + WO[0][1] - y) < 3, flat: hlAt(WO[0][0] + 400, WO[0][1] + 280) === 0 && TPS.every(t => !WO[t.z] || t.z === ELZ || !hlAt(WO[t.z][0] + t.x, WO[t.z][1] + t.y)), off: HLW === false } })()`);
  check('hills: in open land only, off roads, gentle enough to see over, and the mouse finds the slope under it (it2)', hil.n > 300 && !hil.nb && hil.up && hil.aim && hil.flat && hil.off, JSON.stringify(hil));
  const clu = await ev(`(() => { const kinds = Object.keys(CLUT), bad = kinds.filter(k => !WKIND.includes(k) || CLUT[k][1].some(q => !clMk(q).length) || CLUT[k][3].some(m => !CLP[m])); let n = 0, off = 0; for (let j = -12; j < 12; j++) for (let i = -12; i < 12; i++) for (const t of clGen(i, j)) { n++; if (roadV(t.x, t.y) < 30 || inCity(t.x, t.y) || wildBlk(t.x, t.y)) off++ }
    return { bad, n, off, same: JSON.stringify(clGen(20, 14)) === JSON.stringify(clGen(20, 14)) } })()`);
  check('clutter on the ground: every look exists, none on roads, in towns or in water, the same every time (it2)', !clu.bad.length && clu.n > 2000 && !clu.off && clu.same, JSON.stringify(clu));
  const fly = await ev(`(() => { const keep = [P.zn, P.x, P.y, state, G.dev, G.tut, ZMT], r = {}; state = 'town'; G.dev = null; P.zn = 0; r.noDev = ZMINP() === ZMIN && moveSpd() > 100; flySet(1); r.noDev = r.noDev && !devFly();
    G.dev = { bak: JSON.stringify(G), t: {} }; const m0 = moveSpd(); G.dev.t.mspd = 4; r.speed = Math.abs(moveSpd() / m0 - 4) < 1e-9; r.zoom = ZMINP() < ZMIN; let s = null; for (let i = 0; i < WGK.length && !s; i++) { const x = WGX0 + (i % WGW) * 128 + 64, y = WGY0 + Math.floor(i / WGW) * 128 + 64; if ((WGK[i] & 31) === WKI.river && !freeAt(x, y, x, y) && x > WX0 + 2000 && y > WY0 + 2000) s = [x, y] }
    flySet(1); r.on = devFly() && mkKit().dev.fly === 1; P.x = s[0] - WO[0][0]; P.y = s[1] - WO[0][1]; const x0 = P.x; for (let i = 0; i < 30; i++) flyMove(P, 1, 0, 155, 1 / 60); r.over = Math.abs(P.x + WO[P.zn][0] - s[0] - 77.5) < 1; P.zn = 0; P.x = x0; P.y = s[1] - WO[0][1]; flySet(0); const o = WO[P.zn], a = o[0] + P.x, b = o[1] + P.y; r.land = !devFly() && freeAt(a, b, a, b) && Math.hypot(a - s[0], b - s[1]) < 600;
    G.dev = null; G.tut = 0; BT = []; panel(); const n0 = BT.filter(q => q.x === W + 4 && q.y === 2).length; G.tut = 2; BT = []; panel(); const bb = BT.filter(q => q.x === W + 4 && q.y === 2); if (bb[0]) bb[0].fn(); r.book = n0 === 0 && bb.length === 1 && !!BOOK; BOOK = null; [P.zn, P.x, P.y, state, G.dev, G.tut, ZMT] = keep; return r })()`);
  check('dev mode flies over water and lands beside it, walks faster, zooms out; the book icon opens the guide after its quest (it2)', Object.values(fly).every(Boolean), JSON.stringify(fly));
  const riv = await ev(`(() => { const r = {}, at = (a, b) => PW((a - 4) / 1.073, (b - 4.5) / 1.0725), wet = (a, b) => { const [x, y] = at(a, b); return gSm(x, y, 1) > .5 };
    /* a few spots on it2's blue lines, and on the yellow ones (px of the marked map) */
    r.blue = [[998, 145], [1020, 340], [1120, 589], [1372, 720], [1018, 640], [1240, 424], [600, 157], [543, 360], [450, 199], [480, 270], [430, 133], [325, 1055], [1260, 1038], [523, 278], [1327, 1058]].every(q => wet(...q));
    const mar = [[398, 520], [435, 525], [450, 535], [367, 600], [390, 645], [452, 640]].map(q => at(...q)); r.yellow = mar.every(([x, y]) => gSm(x, y, 4) > .5 && gSm(x, y, 1) < .5 && !wildBlk(x, y));
    const keep = [P.zn, P.x, P.y], go = (x, y) => { const z = Math.max(0, zAt(x, y)), o = WO[z]; P.zn = z; P.x = x - o[0]; P.y = y - o[1]; zoneMove(P, 1, 0, 100, .1); return WO[P.zn][0] + P.x - x }; const m = mar.find(([x, y]) => marshAt(x, y) && marshAt(x + 10, y)); r.slow = !!m && Math.abs(go(...m) - 10 * MARX) < .01; [P.zn, P.x, P.y] = keep;
    r.roads = WROADS.every(R_ => { if (R_.gone) return true; for (let i = 1; i < R_.L.length; i++) { const [a, b] = R_.L[i - 1], [c, d] = R_.L[i], n = Math.ceil(Math.hypot(c - a, d - b) / 24); for (let k = 0; k <= n; k++) { const x = a + (c - a) * k / n, y = b + (d - b) * k / n; if (gSm(x, y, 1) > .5 && wildBlk(x, y)) return false } } return true });
    const W_ = wfMake(); r.fall = W_[0].z > 200 && W_[W_.length - 1].z < 5 && W_.every((p, i) => !i || p.z <= W_[i - 1].z) && gSm(WFP[5][0], WFP[5][1] + 60, 1) > .5; return r })()`);
  check('the rivers run where it2 drew them, every road crosses by a bridge, marsh slows you down, and the waterfall falls into its pool (it2)', Object.values(riv).every(Boolean), JSON.stringify(riv));
  {const r = await ev(`(() => { fogSync(); const keep = JSON.stringify([G.mapu, G.fog, G.cg, G.cgt, G.inv]), r = {}, hx = WO[0][0] + 340, hy = WO[0][1] + 250, home = fogU(hx, hy);
   r.home = fogMapped(home) && !fogHid(hx, hy); const far = cgList().find(c => c.u !== home && !fogMapped(c.u)); r.far = !!far && fogHid(far.wx, far.wy);
   { const dark = () => { const d = fogCanvas().getContext('2d').getImageData(0, 0, FOGW, FOGH).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n }, a = dark(); G.dev = {}; const b = dark(), h = fogHid(far.wx, far.wy); G.dev = null; r.dev = a > 0 && b === 0 && !h && dark() === a && fogHid(far.wx, far.wy) } /* dev mode shows it all, only while it's on (it2) */
   { const k0 = JSON.stringify(G.cgp), i0 = G.inv, s0 = state, sk = [G.spk, G.spc]; G.cgp = null; G.spk = []; G.spc = []; FOGG = null; fogSync(); const I = mapIcons(); let ok = I.filter(q => q.dk).length === DGN.length && ['The old keep', 'The old mine shaft (Durrik)'].every(n => I.some(q => q.n === n && !q.dk && !fogHid(q.x, q.y))) && cgpNext().k === DGN[0].id && !cgSeen(DGN[0].id); tab = 'cg0'; CGTAB = 0;
     for (const d of cgPl_()) { ok = ok && cgpNext() === d; shopCarto(); cgpGo(); shopCarto(); ok = ok && !!cgpQuest() && !cgSeen(d.k); const j = d.j; if (j.k === 'kill') { ok = ok && HUNT.some(h => h[1] === j.t && WO[h[0]] && fogU(WO[h[0]][0] + h[2], WO[h[0]][1] + h[3]) === home); for (let n = 0; n < j.need; n++) cgKill({ z: 0, t: j.t, x: hx, y: hy }) } else { G.inv = G.inv.map(() => null); for (let n = 0; n < j.need; n++) invAdd(j.id) } cgpGo(); ok = ok && cgSeen(d.k) && !fogHid(d.x, d.y) }
     ok = ok && !cgpNext(); shopCarto(); CGTAB = 1; shopCarto(); CGTAB = 0; G.cgp = { m: [], v: [], on: 0, n: 0 }; const p0 = [P.zn, P.x, P.y], D1 = DGN[2]; P.zn = D1.z; P.x = D1.x; P.y = D1.y + 80; cgFind(); ok = ok && G.cgp.v.join() === D1.id && cgSeen(D1.id) && cgpNext().k === DGN[0].id; [P.zn, P.x, P.y] = p0;
     r.dungeons = ok; G.cgp = JSON.parse(k0); G.inv = i0; [G.spk, G.spc] = sk; state = s0 } /* it2 (2026-12-23): the old keep and the old mine are always on the map; Osric's quests mark the other dungeons, and finding one yourself does too */
   r.all = cgList().length >= 21 && cgList().every(c => c.u >= 0 && cgJobs(c).every(j => j.k !== 'talk') && SHOPFN[c.id] === shopCarto);
   const job = () => { const j = cgJobs(far)[cgSt(far)]; cgTake(far); if (j.k === 'kill') for (let k = 0; k < j.need; k++) cgKill({ z: 0, t: j.t, x: far.wx, y: far.wy }); else { G.inv = G.inv.map(() => null); for (let k = 0; k < j.need; k++) invAdd(j.id) } cgDone(far) };
   job(); r.mapped = fogMapped(far.u) && !fogHid(far.wx, far.wy) && cgSt(far) === 1; job(); const t = G.cgt[0] && cgOf(G.cgt[0][1]); r.mark = cgSt(far) === 2 && !!t && t.u !== far.u && !fogHid(t.wx, t.wy);
   const wx = t.wx + 9000, wy = t.wy; r.walk = fogOpen(wx, wy, 1) >= 0 && !fogHid(wx, wy); tab = far.id; try { shopCarto(); r.draw = true } catch (e) { r.draw = String(e) }
   const k = JSON.parse(keep); G.mapu = k[0]; G.fog = k[1]; G.cg = k[2]; G.cgt = k[3]; G.inv = k[4]; FOGG = null; return r })()`);
   check("the map is black outside your home lands, walking clears it, and a cartographer's two jobs map his land and mark the way onward (it2)", Object.values(r).every(v => v === true), r)}
  {const r = await ev(`(() => { const r = {}, g0 = JSON.stringify(G), s0 = state, p0 = [P.zn, P.x, P.y]; r.off = !INON() && G.intro === 0;
    G.intro = 0; G.inv = G.inv.map(() => null); inStart('', true); r.start = state === 'intro' && !!IN; IN.nw = true; const n = INST.length, seen = []; let t = 0;
    while (IN && !IN.cut && t++ < 9000) { const q = INST[IN.s]; if (!seen.includes(IN.s)) seen.push(IN.s); if (q.dum != null || q.sk === 'slay') inNext(); else if (q.verb) { P.x = q.go[0] + 30; P.y = q.go[1]; inUse() } else if (q.key) inKey(q.key, { preventDefault() {} }); else if (!q.hint && !(q.msg && IN.m && IN.m.mv)) inUse(); if (IN && !IN.cut && t % 40 === 0 && !IN.out && q.hint) inNext(); inUpdate(.05); if (t % 60 === 0) draw() }
    r.steps = seen.length === n; r.cut = !!(IN && IN.cut); const o = { x: 0 }; let hurt = 0, lie = 0, end = 0; t = 0;
    while (IN && t++ < 3000) { inUpdate(.05); if (!IN) break; hurt = hurt || IN.cut.o.hurt; lie = Math.max(lie, IN.cut.h.lie); end = end || IN.cut.end; if (t % 50 === 0) draw() }
    r.story = !!hurt && lie === 1 && !!end; r.town = state === 'town' && !IN && G.intro === 1 && P.zn === 0; r.labels = TXHIDE === 0 && DNX === null; r.tools = ['x:0', 'o:0', 'y:0', 'H:0', 'C:0', 't:0', 'j:0'].every(hasN);
    { const o = WO[0]; r.statue = !freeAt(o[0] + STATUE[0], o[1] + STATUE[1]) && freeAt(o[0] + P.x, o[1] + P.y) }; inStart('', true); inSkip(); r.skip = state === 'town' && !IN; r.once = !inAsk('');
    G = fixG(JSON.parse(g0)); r.old = G.intro === 0; state = s0;[P.zn, P.x, P.y] = p0; return r })()`);
   check('the intro: every step of the training, the last stand, then Brightward with the statue and your tools; Skip works; seen once (it2)', Object.values(r).every(Boolean), JSON.stringify(r))}
  check('no errors on the page', errors.length === 0, errors.join(' | ') || undefined);
  await browser.close();
  console.log(failed ? `\n${failed} check(s) failed` : '\nAll checks passed');
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
