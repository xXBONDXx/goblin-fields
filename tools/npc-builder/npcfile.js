/* NPC Builder: reading and writing npcs/<name>.js and accessories/<name>.js files.
   Used by the builder page (in the browser) and by tests/npc-builder.mjs (in Node).

   An NPC file is JavaScript: NPC({ ... }). The builder evaluates it (with the game's own helpers) to get the values,
   and also scans the text, so code it can't edit as a value (look.extra: (k, L, T0...) => ..., body: apron('#eee'))
   is kept exactly as written. Those are "code parts": model.code[key] = the source text. */

/* ---- scanning the source text ---- */
function skipWs(s, i) {
  for (;;) {
    while (i < s.length && /\s/.test(s[i])) i++;
    if (s.startsWith('/*', i)) { const e = s.indexOf('*/', i + 2); i = e < 0 ? s.length : e + 2; continue; }
    if (s.startsWith('//', i)) { const e = s.indexOf('\n', i); i = e < 0 ? s.length : e + 1; continue; }
    return i;
  }
}
function skipString(s, i) {
  const q = s[i]; i++;
  while (i < s.length && s[i] !== q) {
    if (s[i] === '\\') i++;
    else if (q === '`' && s[i] === '$' && s[i + 1] === '{') { i = skipValue(s, i + 2, '}'); }
    i++;
  }
  return i + 1;
}
/* from i, to the end of one value: stops before a , or the closing bracket at depth 0 (or at `stop`) */
function skipValue(s, i, stop) {
  let d = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === '"' || c === "'" || c === '`') { i = skipString(s, i); continue; }
    if (s.startsWith('/*', i) || s.startsWith('//', i)) { i = skipWs(s, i); continue; }
    if (c === '(' || c === '[' || c === '{') d++;
    else if (c === ')' || c === ']' || c === '}') { if (d === 0) return i; d--; }
    else if (c === ',' && d === 0 && !stop) return i;
    i++;
  }
  return i;
}
/* the properties of the object literal whose { is at i: [{key, raw}] and the index after its } */
export function scanObject(s, i) {
  const props = [];
  i++;
  for (;;) {
    i = skipWs(s, i);
    if (i >= s.length || s[i] === '}') return { props, end: i + 1 };
    let key;
    if (s[i] === '"' || s[i] === "'") { const e = skipString(s, i); key = s.slice(i + 1, e - 1); i = e; }
    else { const m = /^[A-Za-z_$][\w$]*/.exec(s.slice(i)); if (!m) throw new Error('cannot read the file near: ' + s.slice(i, i + 40)); key = m[0]; i += key.length; }
    i = skipWs(s, i);
    if (s[i] !== ':') throw new Error('cannot read the file near: ' + s.slice(i - 20, i + 20));
    i = skipWs(s, i + 1);
    const v0 = i; i = skipValue(s, i);
    props.push({ key, raw: s.slice(v0, i).replace(/\s+$/, '') });
    i = skipWs(s, i);
    if (s[i] === ',') i++;
  }
}
/* the file's parts: the text before the call, the call's name (NPC / ACCESSORY), and the raw text of each property
   (top level, and one level into look) */
export function scanFile(src, call = 'NPC') {
  const at = src.search(new RegExp('\\b' + call + '\\s*\\(\\s*\\{'));
  if (at < 0) throw new Error('no ' + call + '({ ... }) in the file');
  const ob = src.indexOf('{', at);
  const { props } = scanObject(src, ob);
  const top = {}, order = [];
  for (const p of props) { top[p.key] = p.raw; order.push(p.key); }
  const look = {}, lookOrder = [];
  if (top.look && top.look[0] === '{') for (const p of scanObject(top.look, 0).props) { look[p.key] = p.raw; lookOrder.push(p.key); }
  return { header: src.slice(0, at).replace(/\s+$/, ''), top, order, look, lookOrder };
}

/* ---- turning a file into the builder's model ---- */
/* plain data (works for objects made in the game's own window too, whose Object.prototype is a different one) */
const isObj = v => { if (!v || typeof v !== 'object') return false; const p = Object.getPrototypeOf(v); return p === null || Object.getPrototypeOf(p) === null; };
const plain = v => v === null || ['string', 'number', 'boolean'].includes(typeof v) ||
  (Array.isArray(v) ? v.every(plain) : isObj(v) && Object.values(v).every(plain));
const copy = v => JSON.parse(JSON.stringify(v));
/* obj: the evaluated NPC({...}) object. Returns {header, data, code, lookCode, order, lookOrder} */
export function toModel(src, obj) {
  const f = scanFile(src);
  const data = {}, code = {}, lookCode = {};
  for (const k of f.order) {
    const v = obj[k];
    if (k === 'look' && v && typeof v === 'object') {
      data.look = {};
      for (const lk of f.lookOrder) {
        const lv = v[lk];
        if (plain(lv) && !/^SKIN\[/.test(f.look[lk]) || /^SKIN\[\d\]$/.test(f.look[lk])) data.look[lk] = copy(lv);
        else lookCode[lk] = f.look[lk];
      }
    } else if (plain(v)) data[k] = copy(v);
    else code[k] = f.top[k];
  }
  return { header: f.header, data, code, lookCode, order: f.order, lookOrder: f.lookOrder };
}

/* ---- writing ---- */
const IDENT = /^[A-Za-z_$][\w$]*$/;
const key = k => IDENT.test(k) ? k : JSON.stringify(k);
const safe = s => s.replace(/<\//g, '<\\/');
export const str = v => safe(JSON.stringify(v));
export const sq = v => safe("'" + String(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'");
/* a value written on one line, JS style (single quotes inside look and move, as the files do) */
function lit(v, q = str) {
  if (Array.isArray(v)) return '[' + v.map(x => lit(x, q)).join(', ') + ']';
  if (v && typeof v === 'object') { const e = Object.entries(v).filter(([, x]) => x !== undefined); return e.length ? '{ ' + e.map(([k, x]) => key(k) + ': ' + lit(x, q)).join(', ') + ' }' : '{}'; }
  if (typeof v === 'string') return q(v);
  return String(v);
}
/* a value on several lines if it's long */
function block(v, ind, q = str) {
  const one = lit(v, q);
  if (one.length + ind.length < 100 || v === null || typeof v !== 'object') return one;
  const i2 = ind + '  ';
  if (Array.isArray(v)) return '[\n' + v.map(x => i2 + block(x, i2, q) + ',\n').join('') + ind + ']';
  return '{\n' + Object.entries(v).filter(([, x]) => x !== undefined).map(([k, x]) => i2 + key(k) + ': ' + block(x, i2, q) + ',\n').join('') + ind + '}';
}
const looklit = (k, v, SKIN) => {
  if (k === 'sk' && SKIN) { const i = SKIN.indexOf(v); if (i >= 0) return 'SKIN[' + i + ']'; }
  if (v && typeof v === 'object' && !Array.isArray(v)) return '{' + Object.entries(v).filter(([, x]) => x !== undefined).map(([a, x]) => key(a) + ':' + lit(x, sq)).join(',') + '}';
  return lit(v, sq);
};

const TOP = ['id', 'name', 'role', 'named', 'colour', 'where', 'shape', 'title', 'look', 'move', 'accessories', 'says', 'chat', 'shop', 'quests', 'about'];
const NOTE = {
  id: 'short code the game uses for them: never change it, saves and shops use it',
  named: '1 = shows this name even with no shop (others are just "Villager")',
  colour: 'their stall / map colour',
  shape: 'body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro',
  title: 'the heading of their screen',
  look: 'how they look in 3D (the same parts as the player; npcs/README.md lists them all)',
  move: 'stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point)',
  accessories: 'extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js, and accessories/); a colour after the name changes it',
  says: 'speech bubbles (only on your own screen)',
  chat: 'what they say when you click Chat, one line at a time',
  shop: 'a shop made in the NPC Builder: item id and an optional price; buys: first letters of the item ids they buy',
  quests: 'quest lines planned in the NPC Builder (the game does not run these yet)',
  about: 'notes for whoever writes for them (the game does not show these)',
};
const SAYNOTE = { greet: 'when you walk up to them', idle: 'a random line every 20-40 s while you are near', night: 'instead of a random line at night', levelUp: 'after you level up', lowHp: 'when you are low on health', taskDone: 'when your bounty task is finished' };
const LOOKFIRST = ['top', 'arm', 'bot', 'boot', 'belt', 'glove', 'sk', 'fem'];

/* model -> file text. opts: {SKIN, ZONES} from the game, for SKIN[n] and the zone's name */
export function writeNpc(m, opts = {}) {
  const d = m.data, out = [];
  const name = d.name || 'Someone';
  out.push((m.header && m.header.trim()) || '/* ' + name + (d.role ? ' (' + d.role + ')' : '') + '. Made with the NPC Builder. */');
  out.push('NPC({');
  const keys = TOP.filter(k => d[k] !== undefined || m.code[k] !== undefined || (k === 'look' && Object.keys(m.lookCode || {}).length));
  for (const k of (m.order || [])) if (!keys.includes(k) && (d[k] !== undefined || m.code[k] !== undefined)) keys.push(k);
  for (const k of Object.keys(d)) if (!keys.includes(k)) keys.push(k);
  for (const k of Object.keys(m.code)) if (!keys.includes(k)) keys.push(k);
  const note = (k, extra) => { const n = extra || NOTE[k]; return n ? '  /* ' + n + ' */' : ''; };
  for (const k of keys) {
    if (m.code[k] !== undefined) { out.push('  ' + key(k) + ': ' + m.code[k] + ','); continue; }
    const v = d[k];
    if (k === 'where') {
      const z = opts.ZONES && opts.ZONES[v.zone];
      out.push('  where: ' + lit(v) + ',' + (z ? '  /* zone ' + v.zone + ' = ' + z + ' */' : ''));
    } else if (k === 'look') {
      out.push('  look: {' + note('look'));
      const lc = m.lookCode || {};
      const has = x => x in (v || {}) || x in lc;  /* the file's own order first, then new parts (clothes first) */
      const lk = (m.lookOrder || []).filter(has);
      for (const x of [...LOOKFIRST.filter(has), ...Object.keys(v || {}), ...Object.keys(lc)]) if (!lk.includes(x)) lk.push(x);
      for (const x of lk) {
        if (lc[x] !== undefined) out.push('    ' + key(x) + ':' + lc[x] + ',');
        else if (v[x] !== undefined && v[x] !== null) out.push('    ' + key(x) + ':' + looklit(x, v[x], opts.SKIN) + ',');
      }
      out.push('  },');
    } else if (k === 'move') {
      out.push('  move: ' + lit(v, sq) + ',' + note('move'));
    } else if (k === 'says') {
      out.push('  says: {' + note('says'));
      for (const [s, L] of Object.entries(v)) {
        if (Array.isArray(L)) {
          out.push('    ' + key(s) + ': [' + (SAYNOTE[s] ? '  /* ' + SAYNOTE[s] + ' */' : ''));
          for (const l of L) out.push('      ' + str(l) + ',');
          out.push('    ],');
        } else out.push('    ' + key(s) + ': ' + lit(L) + ',' + (s === 'every' ? '  /* seconds between random lines */' : ''));
      }
      out.push('  },');
    } else if (k === 'chat' && Array.isArray(v)) {
      out.push('  chat: [' + note('chat'));
      for (const l of v) out.push('    ' + str(l) + ',');
      out.push('  ],');
    } else if (k === 'shape') {
      out.push('  shape: ' + v + ',' + note('shape'));
    } else {
      out.push('  ' + key(k) + ': ' + block(v, '  ') + ',' + note(k));
    }
  }
  out.push('});');
  return out.join('\n') + '\n';
}

/* ---- accessory files: ACCESSORY({ name, slot, colour, about, make: c => (k, L, T0, T1, HY, HR) => [...] }) ---- */
export function writeAccessory(a) {
  const hand = a.slot === 'hand';
  return [
    '/* ' + a.name + ': an accessory made in the NPC Builder.' + (a.about ? '\n   ' + a.about.replace(/\*\//g, '* /') : '') + ' */',
    'ACCESSORY({',
    '  name: ' + str(a.name) + ',',
    '  slot: ' + str(a.slot) + ',  /* head, face, body or hand */',
    '  colour: ' + str(a.colour || '#888888') + ',  /* its colour when an NPC file does not give one */',
    a.about ? '  about: ' + str(a.about) + ',' : null,
    '  /* c: the colour; ' + (hand ? 'k: size, al: arm length (the hand is at y = -al - 1)' : 'k: size, L: leg height, T0 waist, T1 shoulders, HY head centre, HR head radius; the front is +z') + ' */',
    '  make: ' + a.code.trim().replace(/,\s*$/, '') + ',',
    '});',
  ].filter(x => x !== null).join('\n') + '\n';
}
export function readAccessory(src) {
  const f = scanFile(src, 'ACCESSORY');
  const un = r => { try { return JSON.parse(r); } catch (e) { return r && r.replace(/^['"]|['"]$/g, ''); } };
  return { name: un(f.top.name), slot: un(f.top.slot) || 'head', colour: un(f.top.colour) || '#888888', about: f.top.about ? un(f.top.about) : '', code: f.top.make || '' };
}

/* a file name for an NPC or accessory name: "Old Marlo" -> old-marlo.js */
export const fileName = n => (String(n).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'npc') + '.js';
