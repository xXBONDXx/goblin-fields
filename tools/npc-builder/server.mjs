#!/usr/bin/env node
/* The NPC Builder: a small local server for the builder page, run with  npm run npc-builder  (or double-click
   "NPC Builder.cmd" in the repo folder). It only listens on this computer (127.0.0.1).
     /            the builder page (this folder)
     /engine      the game, built from the files on disk, without its game loop: the builder borrows its 3D figure
                  code, accessory library, item names and prices, so the preview is exactly what the game draws
     /play        the game as players get it, built from the files on disk (to try a saved NPC straight away)
     /api/...     list, save, build
   --open opens the builder in its own window (Microsoft Edge app mode), and the server stops by itself about a
   minute after that window is closed. --port N picks the port (default 5178). */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { build } from '../build.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const DIRS = { npcs: path.join(ROOT, 'npcs'), accessories: path.join(ROOT, 'accessories') };
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const OPEN = process.argv.includes('--open');
let port = +arg('--port', 5178);

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };
const send = (res, code, body, type = 'application/json; charset=utf-8') => {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
};
const readBody = req => new Promise((ok, no) => { let b = ''; req.on('data', c => { b += c; if (b.length > 2e6) no(new Error('too big')); }); req.on('end', () => { try { ok(JSON.parse(b || '{}')); } catch (e) { no(e); } }); });
const lf = s => s.replace(/\r\n/g, '\n');
const okName = f => /^[a-z0-9][a-z0-9-]*\.js$/.test(f);

function list(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter(f => f.endsWith('.js')).sort().map(file => ({ file, src: lf(fs.readFileSync(path.join(dir, file), 'utf8')) }));
}
/* the game for the builder: its loop never starts, so it just sits there with all its code ready */
function engine() {
  const page = build(), END = 'requestAnimationFrame(loop);\n</script>';
  if (!page.includes(END)) throw new Error('the game page no longer ends with requestAnimationFrame(loop): update tools/npc-builder/server.mjs');
  return page.replace(END, 'window.NPC_BUILDER_ENGINE=1;\n</script>');
}

let lastPing = 0, sawPing = false;
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const p = decodeURIComponent(url.pathname);
  try {
    if (req.method === 'GET' && p === '/api/ping') { lastPing = Date.now(); sawPing = true; return send(res, 200, { ok: true }); }
    if (req.method === 'GET' && p === '/api/list') return send(res, 200, { npcs: list(DIRS.npcs), accessories: list(DIRS.accessories) });
    if (req.method === 'GET' && p === '/engine') { try { return send(res, 200, engine(), TYPES['.html']); } catch (e) { return send(res, 200, '<!doctype html><script>window.ENGINE_ERROR=' + JSON.stringify(e.message) + '</script>', TYPES['.html']); } }
    if (req.method === 'GET' && p === '/play') { try { return send(res, 200, build(), TYPES['.html']); } catch (e) { return send(res, 500, '<pre>The game did not build:\n' + e.message.replace(/</g, '&lt;') + '</pre>', TYPES['.html']); } }
    if (req.method === 'POST' && p === '/api/save') {
      const b = await readBody(req), dir = DIRS[b.dir];
      if (!dir || !okName(b.file)) return send(res, 400, { error: 'bad file name: ' + b.file });
      if (typeof b.src !== 'string' || /<\/script/i.test(b.src)) return send(res, 400, { error: 'a file must not contain </script>' });
      const fp = path.join(dir, b.file);
      if (b.isNew && fs.existsSync(fp)) return send(res, 409, { error: b.dir + '/' + b.file + ' already exists: pick another name' });
      fs.mkdirSync(dir, { recursive: true });
      const before = fs.existsSync(fp) ? lf(fs.readFileSync(fp, 'utf8')) : null;
      fs.writeFileSync(fp, b.src);
      /* check the whole game still builds with it; if not, put the old file back */
      let page;
      try { page = build(); } catch (e) { if (before === null) fs.unlinkSync(fp); else fs.writeFileSync(fp, before); return send(res, 400, { error: 'Not saved: the game would not build with it. ' + e.message }); }
      fs.writeFileSync(path.join(ROOT, 'index.html'), page); /* index.html is rebuilt on every save, so it is never out of date */
      return send(res, 200, { ok: true, file: b.dir + '/' + b.file });
    }
    if (req.method === 'POST' && p === '/api/build') {
      try { const page = build(); fs.writeFileSync(path.join(ROOT, 'index.html'), page); return send(res, 200, { ok: true, kb: Math.round(page.length / 1024) }); }
      catch (e) { return send(res, 400, { error: e.message }); }
    }
    if (req.method === 'GET') {
      const f = path.join(HERE, p === '/' ? 'index.html' : p);
      if (!f.startsWith(HERE + path.sep) || !TYPES[path.extname(f)] || !fs.existsSync(f) || /server\.mjs$/.test(f)) return send(res, 404, 'not found', 'text/plain');
      return send(res, 200, fs.readFileSync(f), TYPES[path.extname(f)]);
    }
    send(res, 404, { error: 'not found' });
  } catch (e) { send(res, 500, { error: e.message }); }
});

function openWindow(u) {
  if (process.platform === 'win32') {
    /* Edge's app mode: its own window with no address bar or tabs */
    const c = spawn('cmd', ['/c', 'start', '""', 'msedge', '--app=' + u, '--window-size=1560,960'], { detached: true, stdio: 'ignore' });
    c.on('error', () => spawn('cmd', ['/c', 'start', '""', u], { detached: true, stdio: 'ignore' }));
    c.unref();
  } else if (process.platform === 'darwin') spawn('open', [u], { detached: true, stdio: 'ignore' }).unref();
  else spawn('xdg-open', [u], { detached: true, stdio: 'ignore' }).unref();
}

server.on('error', e => {
  if (e.code === 'EADDRINUSE') {
    /* already running? then just open another window on it */
    http.get('http://127.0.0.1:' + port + '/api/ping', r => {
      if (r.statusCode === 200) { console.log('The NPC Builder is already running: http://127.0.0.1:' + port + '/'); if (OPEN) openWindow('http://127.0.0.1:' + port + '/'); process.exit(0); }
      else { port++; server.listen(port, '127.0.0.1'); }
    }).on('error', () => { port++; server.listen(port, '127.0.0.1'); });
  } else throw e;
});
server.listen(port, '127.0.0.1', () => {
  const u = 'http://127.0.0.1:' + server.address().port + '/';
  console.log('NPC Builder: ' + u + '  (Ctrl+C stops it)');
  if (OPEN) {
    openWindow(u);
    /* stop when the window has been closed for a minute (the page pings every 10 s) */
    setInterval(() => { if (sawPing && Date.now() - lastPing > 60000) { console.log('The builder window was closed: stopping.'); process.exit(0); } }, 5000);
  }
});
