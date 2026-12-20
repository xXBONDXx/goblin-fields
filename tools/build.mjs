#!/usr/bin/env node
/* Packs the game into one page (the arcade needs a single self-contained index.html):
   src/game.html is the page itself and the list of the game's code files (src/core, src/combat, src/town ...): each
   "@@FILE core/setup.js @@" comment line is replaced by that file, in that order. Then every file in accessories/, npcs/ and bosses/
   goes in at the line that holds MARK.
   npm run build      writes index.html
   npm run build -- --check   (and npm test) fails if index.html isn't what the build would make */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
import { packModels } from './models.mjs';
const MARK = '/* @@NPC_FILES@@ */';
const lf = s => s.replace(/\r\n/g, '\n');
const read = p => lf(fs.readFileSync(path.join(ROOT, p), 'utf8'));

/* the page with every code file put in (the NPC Builder's test reads the source this way too) */
export function source() {
  const used = new Set();
  const page = read('src/game.html').replace(/^\/\* @@FILE (\S+) @@ \*\/$/gm, (_, f) => {
    if (used.has(f)) throw new Error('src/game.html lists ' + f + ' twice');
    used.add(f);
    if (!fs.existsSync(path.join(ROOT, 'src', f))) throw new Error('src/game.html lists src/' + f + ', but there is no such file');
    return read('src/' + f).replace(/\n$/, '');
  });
  for (const d of fs.readdirSync(path.join(ROOT, 'src'), { withFileTypes: true }).filter(d => d.isDirectory()))
    for (const f of fs.readdirSync(path.join(ROOT, 'src', d.name)).filter(f => f.endsWith('.js')))
      if (!used.has(d.name + '/' + f)) throw new Error('src/' + d.name + '/' + f + ' is not in the list in src/game.html, so it would be left out of the game');
  return page;
}

export function build() {
  let page = source();
  const parts = [];
  for (const dir of ['accessories', 'npcs', 'bosses']) {
    const d = path.join(ROOT, dir);
    if (!fs.existsSync(d)) continue;
    for (const f of fs.readdirSync(d).filter(f => f.endsWith('.js')).sort()) {
      const s = read(dir + '/' + f).trimEnd();
      if (/<\/script/i.test(s)) throw new Error(dir + '/' + f + ': a file must not contain </script>');
      parts.push('/* ---- ' + dir + '/' + f + ' ---- */\n' + s);
    }
  }
  /* the outfits (tools/npc-builder/kits.js) are shared with the game's villager maker */
  const kits = read('tools/npc-builder/kits.js').replace(/^export /gm, '').trimEnd();
  parts.unshift('/* ---- tools/npc-builder/kits.js (outfits, shared with the NPC Builder) ---- */\nconst { KIT_KEYS, KITS } = (() => {\n' + kits + '\nreturn { KIT_KEYS, KITS };\n})();');
  if (parts.length) {
    if (page.split(MARK).length !== 2) throw new Error('the code must hold ' + MARK + ' exactly once');
    page = page.replace(MARK, MARK + '\n' + parts.join('\n'));
  }
  /* the Godot models (assets/models, tools/models.mjs) */
  const MMARK = '/* @@MODELS@@ */';
  if (page.split(MMARK).length !== 2) throw new Error('the code must hold ' + MMARK + ' exactly once');
  page = page.replace(MMARK, MMARK + '\n' + packModels(ROOT));
  /* the new world's land (made by tools/worldmap/make.mjs from it2's map picture) */
  const WMARK = '/* @@WORLD_TERRAIN@@ */';
  if (page.split(WMARK).length !== 2) throw new Error('the code must hold ' + WMARK + ' exactly once');
  page = page.replace(WMARK, WMARK + '\n' + read('src/world-terrain.js').trimEnd());
  return page;
}

export function check() {
  const out = path.join(ROOT, 'index.html');
  return fs.existsSync(out) && lf(fs.readFileSync(out, 'utf8')) === build();
}

/* run as a command (npm run build); the NPC Builder imports build() without running this */
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
const out = path.join(ROOT, 'index.html');
const page = build();
if (process.argv.includes('--check')) {
  const now = fs.existsSync(out) ? lf(fs.readFileSync(out, 'utf8')) : '';
  if (now !== page) { console.error('index.html is out of date: run  npm run build'); process.exit(1); }
  console.log('index.html is up to date');
} else {
  fs.writeFileSync(out, page);
  console.log('built index.html (' + Math.round(page.length / 1024) + ' KB)');
}
}
