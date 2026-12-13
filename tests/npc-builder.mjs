#!/usr/bin/env node
/* NPC Builder checks (no browser):
   1. every file in npcs/ reads into the builder's model and writes back out as a file that makes exactly the same NPC
      (same values; code parts kept word for word), so opening and saving a villager never changes them;
   2. accessory files read and write back the same.
   npm test runs this. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { toModel, writeNpc, writeAccessory, readAccessory, scanFile } from '../tools/npc-builder/npcfile.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const game = fs.readFileSync(path.join(ROOT, 'src/game.html'), 'utf8');
const SKIN = JSON.parse(/const SKIN=(\[[^\]]*\])/.exec(game)[1].replace(/'/g, '"'));
const ZONES = JSON.parse(/const ZONES=(\[[^\]]*\])/.exec(game)[1].replace(/"/g, '\\"').replace(/'/g, '"'));

/* evaluate a file with stand-ins for the game's helpers (box3, hatTop, apron...): enough to get its values */
function evalNpc(src) {
  const stub = function () { return stub; };
  stub.toString = () => '[game helper]';
  const ctx = { SKIN, Math, Object, Array, String, Number, JSON };
  for (let tries = 0; tries < 60; tries++) {
    let R = null;
    ctx.NPC = o => { R = o; };
    try { vm.runInNewContext(src, ctx); return R; }
    catch (e) { const m = /^(\w+) is not defined/.exec(e.message); if (!m) throw e; ctx[m[1]] = stub; }
  }
  throw new Error('too many unknown names');
}
/* compare two evaluated NPCs: functions by their text */
const norm = v => JSON.stringify(v, (k, x) => typeof x === 'function' ? 'fn:' + x.toString() : x);

let fails = 0, n = 0;
const ok = (c, msg) => { n++; if (!c) { fails++; console.log('FAIL  ' + msg); } };
for (const f of fs.readdirSync(path.join(ROOT, 'npcs')).filter(f => f.endsWith('.js')).sort()) {
  const src = fs.readFileSync(path.join(ROOT, 'npcs', f), 'utf8').replace(/\r\n/g, '\n');
  try {
    const a = evalNpc(src), m = toModel(src, a), out = writeNpc(m, { SKIN, ZONES }), b = evalNpc(out);
    ok(norm(a) === norm(b), f + ': the rewritten file makes a different NPC');
    ok(!Object.keys(m.code).length, f + ': ' + Object.keys(m.code).join(', ') + ' could not be read as values');
    const s1 = scanFile(src), s2 = scanFile(out);
    for (const k of Object.keys(m.lookCode)) ok(s1.look[k] === s2.look[k], f + ': look.' + k + ' code changed');
    ok(writeNpc(toModel(out, b), { SKIN, ZONES }) === out, f + ': writing twice changes the file');
  } catch (e) { ok(false, f + ': ' + e.message); }
}
console.log((fails ? 'FAIL' : 'PASS') + '  the NPC Builder reads and rewrites all ' + fs.readdirSync(path.join(ROOT, 'npcs')).filter(f => f.endsWith('.js')).length + ' villager files without changing them');

const acc = { name: 'test hat', slot: 'head', colour: '#a03030', about: 'A test.', code: "c=>(k,L,T0,T1,HY,HR)=>lat3(0,HY+HR*.5,0,HR*1.2,HR,3,10,c)" };
const back = readAccessory(writeAccessory(acc));
ok(JSON.stringify(back) === JSON.stringify(acc), 'an accessory file reads back the same');
const adir = path.join(ROOT, 'accessories');
if (fs.existsSync(adir)) for (const f of fs.readdirSync(adir).filter(f => f.endsWith('.js'))) {
  const src = fs.readFileSync(path.join(adir, f), 'utf8').replace(/\r\n/g, '\n');
  try { const a = readAccessory(src); ok(readAccessory(writeAccessory(a)).code === a.code, 'accessories/' + f + ' rewrites the same'); }
  catch (e) { ok(false, 'accessories/' + f + ': ' + e.message); }
}
console.log((fails ? 'FAIL' : 'PASS') + '  accessory files read and write back the same');
if (fails) { console.log(fails + ' of ' + n + ' check(s) failed'); process.exit(1); }
