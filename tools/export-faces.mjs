/* Write the game's own models (built in code) as JSON for tools/godot-models/refine.gd, which refines them in Godot
   (finer faces, wood and stone grain, ambient occlusion baked with Godot's physics).
   node tools/export-faces.mjs <table> <key,key,...>   (table: T3M, CM3, IBM ...); needs index.html built from the old models */
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { chromium } = createRequire(import.meta.url)(path.join(ROOT, 'node_modules', 'playwright'));
const [table, keys] = process.argv.slice(2);
const br = await chromium.launch(); const p = await br.newPage();
await p.goto('file:///' + path.join(ROOT, 'index.html').replace(/\\/g, '/')); await p.waitForTimeout(1200);
const out = await p.evaluate(([t, ks]) => { const T = eval(t), r = {}; for (const k of ks) { const f = T.__old && T.__old[k] || T[k]; r[k] = f().map(q => ({ p: q.p.map(v => v.map(n => Math.round(n * 1000) / 1000)), c: q.c, e: q.e ? 1 : 0 })) } return r }, [table, keys.split(',')]);
const dir = path.join(ROOT, 'tools', 'godot-models', 'src'); fs.mkdirSync(dir, { recursive: true });
for (const k in out) fs.writeFileSync(path.join(dir, table + '_' + k + '.json'), JSON.stringify(out[k]));
console.log('wrote', Object.keys(out).length); await br.close();
