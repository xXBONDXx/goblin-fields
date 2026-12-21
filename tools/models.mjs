/* Pack the Godot models (assets/models/*.glb, made by tools/godot-models) into the page.
   Each becomes a small binary in base64: the corners once each (int16, 1/64 unit), then the triangles
   (3 corner numbers, a colour and a flag: bit 0 = glows, not lit by the sun; bits 1-3 = colour slot, see models.js). src/3d/models.js reads it back into the
   game's own faces, so the game draws them like any other model. */
import fs from 'node:fs';
import path from 'node:path';

const TYPES = { 5120: Int8Array, 5121: Uint8Array, 5122: Int16Array, 5123: Uint16Array, 5125: Uint32Array, 5126: Float32Array };
const SIZE = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };

/* the key colours of tools/godot-models/towers.gd: which of red, green and blue there is says the slot, how bright it is the shade */
const KEYS = { 4: 1, 2: 2, 1: 3, 6: 4, 5: 5, 3: 6 };
const key = c => { const m = Math.max(...c), sl = KEYS[(c[0] > m / 2 ? 4 : 0) | (c[1] > m / 2 ? 2 : 0) | (c[2] > m / 2 ? 1 : 0)]; return Math.min(...c) <= 1 && m > 3 && sl ? [sl, m] : null }; /* a blend of two: the nearer */

function glb(buf, node, keyed) {
  if (buf.readUInt32LE(0) !== 0x46546c67) throw new Error('not a glb');
  let o = 12, json = null, bin = null;
  while (o < buf.length) {
    const len = buf.readUInt32LE(o), type = buf.readUInt32LE(o + 4), d = buf.subarray(o + 8, o + 8 + len);
    if (type === 0x4e4f534a) json = JSON.parse(d.toString('utf8')); else if (type === 0x004e4942) bin = d;
    o += 8 + len;
  }
  const acc = i => {
    const a = json.accessors[i], v = json.bufferViews[a.bufferView], T = TYPES[a.componentType], n = SIZE[a.type];
    const start = bin.byteOffset + (v.byteOffset || 0) + (a.byteOffset || 0), stride = v.byteStride || n * T.BYTES_PER_ELEMENT;
    const out = new Float64Array(a.count * n), dv = new DataView(bin.buffer);
    const get = { 5120: 'getInt8', 5121: 'getUint8', 5122: 'getInt16', 5123: 'getUint16', 5125: 'getUint32', 5126: 'getFloat32' }[a.componentType];
    const norm = a.normalized ? { 5121: 255, 5123: 65535, 5120: 127, 5122: 32767 }[a.componentType] : 1;
    for (let i = 0; i < a.count; i++) for (let k = 0; k < n; k++) out[i * n + k] = dv[get](start + i * stride + k * T.BYTES_PER_ELEMENT, true) / norm;
    return [out, n];
  };
  for (const nd of json.nodes || []) if (nd.matrix || nd.rotation || nd.scale || (nd.translation && nd.translation.some(v => v))) throw new Error('model nodes must not be moved, turned or scaled');
  const V = new Map(), P = [], T = [];
  const vid = (x, y, z) => { const q = [Math.round(x * 64), Math.round(y * 64), Math.round(z * 64)]; if (q.some(v => v < -32768 || v > 32767)) throw new Error('model too big'); const k = q.join(','); let i = V.get(k); if (i == null) { i = P.length / 3; V.set(k, i); P.push(...q) } return i };
  /* glTF colours are linear: Godot was told they're sRGB (vertex_color_is_srgb), and wrote them as given */
  const hex = v => Math.max(0, Math.min(255, Math.round(v * 255)));
  const meshes = node == null ? json.meshes : [json.meshes[node]];
  for (const m of meshes) for (const pr of m.primitives) {
    const mn = pr.material != null ? json.materials[pr.material].name || '' : '', sl = /^slot([1-3])$/.exec(mn);
    const glow = (/glow/.test(mn) ? 1 : 0) | (sl ? +sl[1] << 1 : 0); /* bit 0: glows; bits 1-2: colour slot (the colour is then a shade of grey) */
    const [pos] = acc(pr.attributes.POSITION), [col, cn] = acc(pr.attributes.COLOR_0);
    const idx = pr.indices != null ? acc(pr.indices)[0] : Float64Array.from({ length: pos.length / 3 }, (_, i) => i);
    for (let t = 0; t < idx.length; t += 3) {
      const c = [idx[t], idx[t + 1], idx[t + 2]], ids = c.map(i => vid(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]));
      if (ids[0] === ids[1] || ids[1] === ids[2] || ids[0] === ids[2]) continue;
      const k = c[0] * cn, rgb = [hex(col[k]), hex(col[k + 1]), hex(col[k + 2])], ky = keyed && key(rgb);
      T.push(ids, ky ? [ky[1], ky[1], ky[1], glow | ky[0] << 1] : [...rgb, glow]);
    }
  }
  const nv = P.length / 3, nt = T.length / 2;
  if (nv > 65535) throw new Error('too many corners');
  const b = Buffer.alloc(8 + nv * 6 + nt * 10);
  b.writeUInt32LE(nv, 0); b.writeUInt32LE(nt, 4);
  let o2 = 8;
  for (const v of P) { b.writeInt16LE(v, o2); o2 += 2 }
  for (let i = 0; i < T.length; i += 2) { for (const q of T[i]) { b.writeUInt16LE(q, o2); o2 += 2 } for (const q of T[i + 1]) b[o2++] = q }
  return b;
}

/* the lines that go into the page: "name":"base64", one per model */
export function packModels(root) {
  const d = path.join(root, 'assets', 'models');
  if (!fs.existsSync(d)) return '';
  return fs.readdirSync(d).filter(f => f.endsWith('.glb')).sort().flatMap(f => {
    const buf = fs.readFileSync(path.join(d, f)), name = f.slice(0, -4), row = (k, n) => JSON.stringify(k) + ':' + JSON.stringify(glb(buf, n, /^mon_(w|(sp|df|sv|ht|hd)[mrgx])$/.test(name)).toString('base64')) + ',';
    /* a creature is made of parts, one node each: mon_goblin.head, mon_goblin.arm ... */
    if (!name.startsWith('mon_')) return [row(name)];
    return JSON.parse(buf.subarray(20, 20 + buf.readUInt32LE(12)).toString('utf8')).nodes.filter(n => n.mesh != null).map(n => row(name + '.' + n.name, n.mesh));
  }).join('\n');
}
