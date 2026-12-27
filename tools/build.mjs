#!/usr/bin/env node
/* Packs the game into one page (the arcade needs a single self-contained index.html):
   src/game.html is the page itself and the list of the game's code files (src/core, src/combat, src/town ...): each
   "@@FILE core/setup.js @@" comment line is replaced by that file, in that order. Then every file in accessories/, npcs/ and bosses/
   goes in at the line that holds MARK.
   npm run build      writes index.html (the arcade's: everything in one page)
   npm run build:server   writes dist/server/ (it2's server, it2 2026-12-21): the same page, with the Godot models in files of their own in models/.
                      A file's name holds a fingerprint of what's in it, so browsers fetch only the ones that changed. Copy models/ first, then the page
   npm run build -- --check   (and npm test) fails if index.html isn't what the build would make */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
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

export function build(models = packModels(ROOT)) {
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
  page = page.replace(MMARK, MMARK + '\n' + models);
  /* the new world's land (made by tools/worldmap/make.mjs from it2's map picture) */
  const WMARK = '/* @@WORLD_TERRAIN@@ */';
  if (page.split(WMARK).length !== 2) throw new Error('the code must hold ' + WMARK + ' exactly once');
  page = page.replace(WMARK, WMARK + '\n' + read('src/world-terrain.js').trimEnd());
  /* the change log you can read in the game (src/ui/news.js): the newest entries of CHANGELOG.md */
  if (page.split(NMARK).length !== 2) throw new Error('src/ui/news.js must hold ' + NMARK + ' exactly once');
  page = page.replace(NMARK, () => 'const NEWS=' + JSON.stringify(news()).replace(/</g, '\\u003c') + ';/* @@NEWS@@ */');
  return page;
}

const NMARK = 'const NEWS=[];/* @@NEWS@@ */', NEWSMAX = 150;
export function news() {
  const days = []; let n = 0;
  for (const l of read('CHANGELOG.md').split('\n')) {
    const d = /^## (\d{4}-\d\d-\d\d)/.exec(l);
    if (d) { if (n >= NEWSMAX) break; days.push([d[1], []]); continue; }
    const e = /^- (.+)/.exec(l); if (!e || !days.length || /^\**behind the scenes/i.test(e[1])) continue;
    days[days.length - 1][1].push(e[1].replace(/\s*\(\[[^\]]*\]\([^)]*\)\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/https?:\/\/\S+/g, '').replace(/`/g, '').trim()); n++;
  }
  return days.filter(d => d[1].length);
}
/* a change log entry written after the build must not fail the check */
const noNews = s => s.replace(/^const NEWS=.*\/\* @@NEWS@@ \*\/$/m, '');

/* the same game with its models beside it: { page, files: { 'models/mon_a.<fingerprint>.js': text } }. They load before the game's own code, so
   nothing else in the game has to know. One that can't be fetched only means the old plain shape (mdl) */
export function buildServer() {
  const G = new Map();
  for (const l of packModels(ROOT).split('\n')) { const n = /^"([^"]+)"/.exec(l)[1], k = /^mon_[a-z]|^[a-z]+/.exec(n)[0]; if (!G.has(k)) G.set(k, []); G.get(k).push(l); }
  const files = {}, tags = [];
  for (const [k, L] of G) { const t = 'Object.assign(globalThis.MDLX=globalThis.MDLX||{},{\n' + L.join('\n') + '\n});\n', f = 'models/' + k + '.' + crypto.createHash('sha1').update(t).digest('hex').slice(0, 10) + '.js'; files[f] = t; tags.push('<script src="' + f + '"></script>'); }
  let page = build('...globalThis.MDLX');
  if (page.split('\n<script>\n').length !== 2) throw new Error('src/game.html must hold one <script> line');
  return { page: page.replace('\n<script>\n', () => '\n' + tags.join('\n') + '\n<script>\n'), files };
}

/* the arcade warns at 25 MB; it2 (2026-12-21) wants to hear of it well before */
const MB = 1048576, LIMIT = 25, WARN = 20;
function room(page) {
  const m = Buffer.byteLength(page) / MB;
  console.log('the one page is ' + m.toFixed(1) + ' MB of the arcade\'s ' + LIMIT);
  if (m >= WARN) console.warn('WARNING: ' + (m >= LIMIT ? 'over' : 'getting close to') + ' the arcade\'s ' + LIMIT + ' MB. Tell it2 before adding more.');
}

export function check() {
  const out = path.join(ROOT, 'index.html');
  return fs.existsSync(out) && noNews(lf(fs.readFileSync(out, 'utf8'))) === noNews(build());
}

/* run as a command (npm run build); the NPC Builder imports build() without running this */
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
const out = path.join(ROOT, 'index.html');
const page = build();
if (process.argv.includes('--server')) {
  const { page: p, files } = buildServer(), d = path.join(ROOT, 'dist', 'server');
  fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(path.join(d, 'models'), { recursive: true });
  for (const f in files) fs.writeFileSync(path.join(d, f), files[f]);
  fs.writeFileSync(path.join(d, 'index.html'), p);
  fs.writeFileSync(path.join(d, 'up.png'), Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64')); /* what the arcade's doorway asks for to see if the server is up (src/save/doorway.js) */
  fs.cpSync(path.join(ROOT, 'site', 'packs'), path.join(d, 'packs'), { recursive: true }); /* the page about the costume packs, /goblin-fields/packs/ (tools/packs-page) */
  console.log('built dist/server: index.html (' + (Buffer.byteLength(p) / MB).toFixed(1) + ' MB) and ' + Object.keys(files).length + ' model files (' + (Object.values(files).reduce((a, t) => a + t.length, 0) / MB).toFixed(1) + ' MB)');
} else if (process.argv.includes('--check')) {
  const now = fs.existsSync(out) ? lf(fs.readFileSync(out, 'utf8')) : '';
  if (noNews(now) !== noNews(page)) { console.error('index.html is out of date: run  npm run build'); process.exit(1); }
  /* the server's version must hold the very same models and code */
  const s = buildServer(), all = Object.values(s.files).flatMap(t => t.split('\n').slice(1, -2)).sort().join('\n');
  if (all !== packModels(ROOT).split('\n').sort().join('\n')) { console.error('the server version\'s model files don\'t match the page\'s'); process.exit(1); }
  console.log('index.html is up to date');
  room(page);
} else {
  fs.writeFileSync(out, page);
  console.log('built index.html (' + Math.round(page.length / 1024) + ' KB)');
  room(page);
}
}
