/* NPC Builder: the page. It borrows the game's own code from a hidden copy of the game (/engine), so the 3D preview,
   the accessory library, item names, prices and icons are exactly the game's. */
import { toModel, writeNpc, writeAccessory, readAccessory, fileName } from './npcfile.js';
import { KITS, KIT_KEYS } from './kits.js';
import { npcPrompts, STYLES, accImagePrompt, accCodePrompt, ACC_TEMPLATE, SLOTW, linesPrompt, questDoc, questPrompt, STEP_TYPES, stepText, colourName } from './prompts.js';

/* ---------- small helpers ---------- */
const $ = s => document.querySelector(s);
function h(tag, props, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v; else if (k === 'style') e.style.cssText = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k in e && k !== 'list') e[k] = v; else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of kids.flat(9)) if (c != null && c !== false) e.append(c instanceof Node ? c : document.createTextNode(String(c)));
  return e;
}
const clone = v => JSON.parse(JSON.stringify(v));
const round = (v, d = 2) => Math.round(v * 10 ** d) / 10 ** d;
let toastT = 0;
function toast(msg, bad) { const t = $('#toast'); t.textContent = msg; t.className = 'show' + (bad ? ' bad' : ''); clearTimeout(toastT); toastT = setTimeout(() => t.className = '', bad ? 6000 : 2600); }
async function copy(text, what = 'Copied') { try { await navigator.clipboard.writeText(text); toast(what + ' to the clipboard'); } catch (e) { toast('Could not copy: ' + e.message, true); } }
const api = async (url, body) => { const r = await fetch(url, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}); const j = await r.json(); if (!r.ok || j.error) throw new Error(j.error || r.statusText); return j; };

/* ---------- the game, borrowed ---------- */
let E = null; /* the engine window */
const ev = s => E.eval(s);
const GAME = {};
const KINDS = { w: 'Weapons', a: 'Armour', f: 'Food (cooked)', p: 'Potions', r: 'Artifacts', q: 'Raw fish', h: 'Raw meat, hides and furs', l: 'Logs', n: 'Ore', B: 'Metal bars', G: 'Uncut gems', K: 'Cut gems', E: 'Herbs', F: 'Crafting materials', A: 'Ammo', j: 'Traps', x: 'Axes', y: 'Pickaxes', o: 'Fishing rods', t: 'Tools', H: 'Hammers', C: 'Crafting tools', i: 'Lanterns', c: 'Rope', b: 'Bait', u: 'Home teleports', d: 'Capes', k: 'Knives', s: 'Sacks', e: 'Pets', m: 'Mayhem jewels', z: 'Hobo sticks', g: 'Ironwood' };
const HEADS = [['hum', 'Human'], ['gob', 'Goblin'], ['pig', 'Orc (pig face)'], ['jackal', 'Jackal'], ['drake', 'Drake'], ['skull', 'Skeleton'], ['block', 'Golem (block)'], ['void', 'Shadow (faceless)']];
const WEAPONS = ['sword', 'gsword', 'dagger', 'club', 'spear', 'mace', 'halberd', 'staff', 'wand', 'bow', 'fist'];
const TOOLS = ['hammer', 'axe', 'pick', 'rod', 'cleaver', 'pitchfork', 'scythe', 'hoe', 'rake', 'shovel', 'sickle', 'broom', 'crook', 'crozier', 'torch', 'walking stick', 'ladle', 'rolling pin', 'tongs', 'saw'];
const WNAME = { gsword: 'greatsword', pick: 'pickaxe', rod: 'fishing rod' };
const SPECIAL_IDS = ['lb', 'dev', 'kc', 'lc', 'hd'];

function loadEngine() {
  return new Promise((ok, no) => {
    const old = document.getElementById('engine'); if (old) old.remove();
    const f = h('iframe', { id: 'engine', src: '/engine?' + Date.now(), style: 'position:absolute;width:10px;height:10px;left:-50px;top:-50px;border:0;visibility:hidden' });
    f.onload = () => {
      E = f.contentWindow;
      if (E.ENGINE_ERROR) return no(new Error(E.ENGINE_ERROR));
      try {
        ev(`window.__nb={
          evalNpc(src){let R=null;const NPC=o=>{R=o};eval(src);if(!R)throw new Error('the file does not call NPC({...})');return R},
          spec(o){const S=accLook(o);return shapeSpec(npcBody({id:o.id,n:o.name||'',shape:o.shape}),S)},
          faces(S,po){return hum3(S,po)},
          pic(S,po,yaw,k){return pic3(hum3(S,po),yaw,k,Math.max(1.2,1.1*k/2),false)},
          icon(id,s){const c=document.createElement('canvas');c.width=c.height=s+8;const c0=ctx;ctx=c.getContext('2d');try{ctx.setTransform(1,0,0,1,4,4);drawIcon(id,0,0,s)}catch(e){}finally{ctx=c0;ICN.length=0}return c.toDataURL()},
          item(id){try{const n=iName(id);return n&&n!==id?[id,n,bPrice(id)]:null}catch(e){return null}},
          tryAcc(name,slot,colour,code){const make=eval('('+code+')');if(typeof make!=='function')throw new Error('the code is not a function');const f=make(colour);
            const t=slot==='hand'?f(1,9):f(1,12,11,21,27,5.4);if(!Array.isArray(t))throw new Error('it must return a list of faces ([].concat(...))');
            ACC[name]=c=>make(c||colour);for(const L of [ACCOFF,ACCBODY]){const i=L.indexOf(name);if(i>=0)L.splice(i,1)}if(slot==='hand')ACCOFF.push(name);else if(slot==='body')ACCBODY.push(name);return t.length}
        }`);
        Object.assign(GAME, {
          ZONES: ev('ZONES'), SKIN: ev('SKIN'), HAIR: ev('HAIR'), HCOL: ev('HCOL'), OCOL: ev('OCOL'), BODY: ev('BODY'), LT3: ev('LT3'), JOBS: ev('Object.entries(JOBS).map(([k,j])=>[k,j.n])'),
          ACC: ev('Object.keys(ACC)'), ACCOFF: ev('ACCOFF.slice()'), ACCBODY: ev('ACCBODY.slice()'), ACCGRP: ev('ACCGRP'), SHOPFN: ev('Object.keys(SHOPFN)'),
          items: ev('trPool().concat(Object.keys(FOOD).map(k=>"f:"+k),Object.keys(POT).map(k=>"p:"+k)).filter((v,i,a)=>a.indexOf(v)===i).map(id=>__nb.item(id)).filter(Boolean)'),
          examples: ev('["wizard hat","scarf"].map(n=>"accessories: [\'"+n+"\'] in ACC is  "+ACC[n].toString()).join("\\n")'),
        });
        ok();
      } catch (e) { no(e); }
    };
    document.body.append(f);
  });
}
const ICONS = new Map();
const icon = id => { if (!ICONS.has(id)) { let u = ''; try { u = E.__nb.icon(id, 40); } catch (e) { } ICONS.set(id, u); } return ICONS.get(id); };

/* ---------- files and the one being edited ---------- */
let FILES = [], ACCF = [];
let cur = null; /* {file, isNew, m (the model), saved (its text when last saved)} */
let S3 = null, lastSrc = '', PREVIEW_ACC = null;
const ids = () => FILES.map(f => f.m && f.m.data.id).filter(Boolean);

async function loadFiles() {
  const j = await api('/api/list');
  FILES = j.npcs.map(f => { try { return { file: f.file, src: f.src, m: toModel(f.src, E.__nb.evalNpc(f.src)) }; } catch (e) { return { file: f.file, src: f.src, err: e.message }; } });
  ACCF = j.accessories.map(f => { try { return { file: f.file, src: f.src, a: readAccessory(f.src) }; } catch (e) { return { file: f.file, src: f.src, err: e.message }; } });
}
const fileText = () => writeNpc(cur.m, { SKIN: GAME.SKIN, ZONES: GAME.ZONES });
const isDirty = () => cur && (cur.isNew || fileText() !== cur.saved);

function open(f, isNew) {
  cur = { file: f.file, isNew: !!isNew, m: clone(f.m), saved: isNew ? '' : null };
  if (!isNew) cur.saved = fileText();
  HIST = [snap()]; HI = 0; PREVIEW_ACC = null;
  renderList(); renderTab(); refresh(true);
}
function guard() { return !isDirty() || confirm('You have changes to ' + (cur.m.data.name || 'this villager') + ' that are not saved. Leave them?'); }

/* ---------- undo ---------- */
let HIST = [], HI = 0, histT = 0;
const snap = () => JSON.stringify({ d: cur.m.data, c: cur.m.code, l: cur.m.lookCode, h: cur.m.header });
function pushHist() { const s = snap(); if (s === HIST[HI]) return; HIST = HIST.slice(0, HI + 1); HIST.push(s); if (HIST.length > 200) HIST.shift(); HI = HIST.length - 1; }
function goHist(d) { if (!cur) return; pushHist(); const i = HI + d; if (i < 0 || i >= HIST.length) return; HI = i; const s = JSON.parse(HIST[i]); cur.m.data = s.d; cur.m.code = s.c; cur.m.lookCode = s.l; cur.m.header = s.h; renderTab(); refresh(); }

/* every change goes through here */
function changed(rerender) {
  clearTimeout(histT); histT = setTimeout(pushHist, 350);
  if (rerender) renderTab();
  refresh();
}
let refT = 0;
function refresh(now) {
  clearTimeout(refT);
  const go = () => {
    const d = cur.m.data;
    $('#curname').innerHTML = ''; $('#curname').append(d.name || 'New villager', h('small', null, (d.role || '') + (cur.isNew ? ' · new file' : ' · npcs/' + cur.file)));
    const dirty = isDirty(); $('#status').textContent = dirty ? 'Not saved' : 'Saved'; $('#status').className = dirty ? 'dirty' : '';
    $('#undo').disabled = HI <= 0 && HIST[0] === snap(); $('#redo').disabled = HI >= HIST.length - 1;
    updatePreview();
    const pre = TAB === 'Code' && document.querySelector('pre.file'); if (pre) pre.textContent = fileText();
  };
  if (now) go(); else refT = setTimeout(go, 60);
}
function updatePreview() {
  const err = $('#err');
  try {
    let src = fileText();
    if (PREVIEW_ACC) src = src.replace(/accessories: \[/, m => m + JSON.stringify(PREVIEW_ACC) + ', ');
    if (src !== lastSrc) {
      const o = E.__nb.evalNpc(src);
      if (PREVIEW_ACC && !/accessories:/.test(src)) o.accessories = [PREVIEW_ACC];
      S3 = E.__nb.spec(o); lastSrc = src; FACE_CACHE.clear();
    }
    err.style.display = 'none';
  } catch (e) { err.textContent = 'This look has a problem, so the preview shows the last good one:\n' + e.message; err.style.display = 'block'; }
}

/* ---------- the list on the left ---------- */
function renderList() {
  const q = $('#search').value.trim().toLowerCase(), L = $('#list'); L.innerHTML = '';
  const groups = new Map();
  const all = FILES.slice(); if (cur && cur.isNew) all.push({ file: null, m: cur.m, isNew: true });
  for (const f of all) {
    const d = f.m ? f.m.data : { name: f.file };
    if (q && !((d.name || '') + ' ' + (d.role || '') + ' ' + f.file).toLowerCase().includes(q)) continue;
    const z = d.where ? GAME.ZONES[d.where.zone] || 'Zone ' + d.where.zone : 'Problem files';
    if (!groups.has(z)) groups.set(z, []); groups.get(z).push(f);
  }
  for (const [z, fs] of [...groups].sort((a, b) => a[0].localeCompare(b[0]))) {
    L.append(h('div', { class: 'zone' }, z));
    for (const f of fs) {
      const d = f.m ? (f.isNew || (cur && cur.file === f.file) ? cur.m.data : f.m.data) : {};
      const sel = cur && (f.isNew ? cur.isNew : cur.file === f.file && !cur.isNew);
      L.append(h('div', { class: 'npc' + (sel ? ' sel' : ''), title: f.err || f.file || 'new', onclick: () => { if (sel || f.isNew) return; if (f.err) return toast(f.file + ': ' + f.err, true); if (guard()) open(f); } },
        h('span', { class: 'dot', style: 'background:' + (d.colour || '#555') }), h('div', null, h('b', null, d.name || f.file), h('i', null, f.err ? 'cannot read: ' + f.err.slice(0, 40) : (d.role || '') + (f.isNew ? ' (new)' : '')))));
    }
  }
}

/* ---------- controls bound to the model ---------- */
const get = p => p.split('.').reduce((o, k) => o == null ? undefined : o[k], cur.m.data);
function set(p, v, rerender) {
  const ks = p.split('.'); let o = cur.m.data;
  for (const k of ks.slice(0, -1)) { if (o[k] == null || typeof o[k] !== 'object') o[k] = {}; o = o[k]; }
  const k = ks[ks.length - 1];
  if (v === undefined || v === null || v === '') delete o[k]; else o[k] = v;
  if (ks[0] === 'look' && ks.length === 2) delete cur.m.lookCode[k]; /* a value replaces code that set the same part */
  changed(rerender);
}
const F = (label, hint, ...ctl) => h('div', { class: 'f' }, h('label', null, label, hint ? h('small', null, hint) : null), h('div', { class: 'ctl' }, ...ctl));
function text(p, ph, opts = {}) { return h('input', { type: 'text', value: get(p) ?? '', placeholder: ph || '', oninput: e => set(p, opts.upper ? e.target.value.toUpperCase() : e.target.value), onchange: opts.onchange }); }
function area(p, ph, rows = 3) { return h('textarea', { rows, value: get(p) ?? '', placeholder: ph || '', oninput: e => set(p, e.target.value) }); }
function num(p, opts = {}) { return h('input', { type: 'number', value: get(p) ?? '', step: opts.step || 1, min: opts.min, max: opts.max, placeholder: opts.ph || '', oninput: e => set(p, e.target.value === '' ? undefined : +e.target.value) }); }
function slider(p, min, max, step, def = 1) {
  const v = get(p) ?? def, out = h('span', { class: 'val' }, round(v));
  const r = h('input', { type: 'range', min, max, step, value: v, oninput: e => { const x = +e.target.value; out.textContent = round(x); set(p, Math.abs(x - def) < 1e-9 ? undefined : x); } });
  return [r, out, h('button', { class: 'small none', title: 'Back to normal', onclick: () => { r.value = def; out.textContent = def; set(p, undefined); } }, '↺')];
}
function select(p, opts, cfg = {}) {
  const v = get(p);
  return h('select', { onchange: e => { const x = e.target.value; set(p, x === '' ? undefined : cfg.num ? +x : x, cfg.rerender); } },
    cfg.none !== undefined ? h('option', { value: '', selected: v == null }, cfg.none) : null,
    opts.map(([val, lab]) => h('option', { value: val, selected: String(v) === String(val) }, lab)));
}
function check(p, label, rerender) { return h('label', { style: 'display:flex;gap:5px;align-items:center;cursor:pointer' }, h('input', { type: 'checkbox', checked: !!get(p), onchange: e => set(p, e.target.checked ? 1 : undefined, rerender) }), label); }
/* a colour: swatches, a picker, and (if none is allowed) a "none" button */
function colour(p, swatches, opts = {}) {
  const v = get(p), wrap = h('div', { class: 'ctl', style: 'gap:5px' });
  const pick = h('input', { type: 'color', value: /^#[0-9a-f]{6}$/i.test(v || '') ? v : opts.def || '#888888', title: 'Any colour', oninput: e => { set(p, e.target.value); mark(e.target.value); } });
  const sw = h('div', { class: 'sw' }, (swatches || []).map(c => h('i', { style: 'background:' + c, title: colourName(c) + ' ' + c, 'data-c': c, onclick: () => { set(p, c); pick.value = c; mark(c); } })));
  function mark(c) { for (const i of sw.children) i.classList.toggle('on', i.dataset.c === c); none && none.classList.toggle('on', !c); }
  const none = opts.none ? h('button', { class: 'small none', onclick: () => { set(p, undefined, opts.rerender); mark(null); } }, opts.none) : null;
  if (!opts.noPicker) wrap.append(pick); wrap.append(sw); if (none) wrap.append(none);
  setTimeout(() => mark(v), 0);
  return wrap;
}
const CLOTH = () => GAME.OCOL.concat(['#6a4424', '#3a2614', '#eeeeee', '#9aa0b0', '#e8c040', '#5a2020']);
function lines(p, ph, max, rows = 4) {
  const v = get(p) || [], cnt = h('div', { class: 'count' });
  const upd = L => { const long = L.filter(l => l.length > max).length; cnt.textContent = L.length + ' line' + (L.length === 1 ? '' : 's') + (long ? ' · ' + long + ' over ' + max + ' letters (they wrap onto more lines)' : ''); cnt.className = 'count' + (long ? ' long' : ''); };
  const ta = h('textarea', { rows: Math.max(rows, Math.min(10, v.length + 1)), value: v.join('\n'), placeholder: ph,
    oninput: e => { const L = e.target.value.split('\n').map(s => s.trim()).filter(Boolean); upd(L); set(p, L.length ? L : undefined); },
    onkeyup: e => bubbleAt(e.target), onclick: e => bubbleAt(e.target), onblur: () => { BUBBLE = null; } });
  upd(v); return [ta, cnt];
}
let BUBBLE = null;
function bubbleAt(ta) { const pre = ta.value.slice(0, ta.selectionStart), i = pre.split('\n').length - 1; BUBBLE = (ta.value.split('\n')[i] || '').trim() || null; }

/* ---------- the tabs ---------- */
const TABS = ['Basics', 'Body', 'Face & hair', 'Clothes', 'Outfits', 'Held', 'Accessories', 'Speech', 'Shop', 'Quests', 'Story', 'Prompts', 'Accessory lab', 'Code'];
let TAB = 'Basics';
function renderTabs() { const t = $('#tabs'); t.innerHTML = ''; for (const n of TABS) t.append(h('button', { class: n === TAB ? 'on' : '', onclick: () => { TAB = n; renderTabs(); renderTab(); } }, n)); }
function renderTab() {
  const P = $('#panel'), top = P.scrollTop; P.innerHTML = '';
  P.append = (...a) => Element.prototype.append.apply(P, a.flat(9).filter(x => x != null && x !== false)); /* skip the nulls of optional controls */
  if (!cur) return;
  const fn = { Basics: tBasics, Body: tBody, 'Face & hair': tFace, Clothes: tClothes, Outfits: tOutfits, Held: tHeld, Accessories: tAcc, Speech: tSpeech, Shop: tShop, Quests: tQuests, Story: tStory, Prompts: tPrompts, 'Accessory lab': tLab, Code: tCode }[TAB];
  fn(P); P.scrollTop = top;
}

function tBasics(P) {
  const d = cur.m.data, locked = !cur.isNew;
  P.append(h('h3', null, 'Who they are'),
    F('Name', null, text('name', 'e.g. Old Marlo', { onchange: () => { if (cur.isNew && !cur.idTouched) { set('id', newId(get('name'))); if (!cur.titleTouched) set('title', (get('name') || '').toUpperCase()); renderTab(); } renderList(); } })),
    F('Role', 'the line under their name', text('role', 'e.g. Fisherman')),
    F('Screen title', 'heading when you talk to them', h('input', { type: 'text', value: d.title || '', placeholder: 'e.g. OLD MARLO: FISHERMAN', oninput: e => { cur.titleTouched = true; set('title', e.target.value.toUpperCase()); } }), h('button', { class: 'small', onclick: () => { set('title', ((d.name || '') + (d.role ? ': ' + d.role : '')).toUpperCase()); renderTab(); } }, 'Auto')),
    F('Map colour', 'their dot on the world map', colour('colour', CLOTH())),
    F('Code (id)', locked ? 'saves and shops use it: locked' : 'short and unique', h('input', { type: 'text', value: d.id || '', disabled: locked && !cur.unlockId, oninput: e => { cur.idTouched = true; set('id', e.target.value.trim()); } }),
      locked ? h('button', { class: 'small', onclick: () => { if (confirm('Changing the code of an existing villager breaks saves, shops and anything else in the game that finds them by it. Only do this if you know nothing uses it yet. Unlock?')) { cur.unlockId = true; renderTab(); } } }, 'Unlock') : null),
    idProblem() ? h('div', { class: 'warn' }, idProblem()) : null,
    F('Body shape', 'scales the sizes on the Body tab', select('shape', GAME.BODY.map((n, i) => [i, n]), { none: 'From their name', num: true })));
  P.append(h('h3', null, 'Where they stand'),
    F('Area', null, select('where.zone', GAME.ZONES.map((n, i) => [i, i + ': ' + n]), { num: true, rerender: true })),
    F('Spot', 'x and y in the area', num('where.x'), num('where.y')));
  P.append(zoneMap());
  const mv = d.move || { type: 'stand' };
  P.append(h('h3', null, 'How they move'),
    F('Movement', null, select('move.type', [['stand', 'Stand still'], ['wander', 'Wander around their spot'], ['route', 'Walk a route']], { rerender: true })));
  if (mv.type === 'stand') P.append(F('Job', 'what they do at their spot (by a tree, rock, water or the anvil they face it)', select('move.job', GAME.JOBS || [], { none: 'Nothing', rerender: true })));
  if (mv.type === 'wander') P.append(F('Radius', 'how far they stray', num('move.radius', { min: 10, max: 400 })));
  if (mv.type === 'route') {
    P.append(F('Wait', 'seconds at each point', num('move.wait', { min: 0, max: 60 })), h('div', { class: 'hint' }, 'Shift-click the map to add a point. The route loops back to the first point.'));
    (mv.path || []).forEach((pt, i) => P.append(F('Point ' + (i + 1), null, h('input', { type: 'number', value: pt[0], oninput: e => { mv.path[i][0] = +e.target.value; changed(); } }), h('input', { type: 'number', value: pt[1], oninput: e => { mv.path[i][1] = +e.target.value; changed(); } }),
      h('select', { title: 'a job here: they work for its seconds, then walk on', onchange: e => { const v = e.target.value; if (v) { pt[2] = v; pt[3] = pt[3] || 8; } else pt.length = 2; changed(true); } },
        h('option', { value: '', selected: !pt[2] }, 'Walk on'), (GAME.JOBS || []).map(([k, n]) => h('option', { value: k, selected: pt[2] === k }, n))),
      pt[2] ? h('input', { type: 'number', min: 2, max: 60, value: pt[3] || 8, title: 'seconds of work', style: 'width:52px', oninput: e => { pt[3] = Math.max(2, Math.min(60, +e.target.value || 8)); changed(); } }) : null,
      h('button', { class: 'small bad', onclick: () => { mv.path.splice(i, 1); changed(true); } }, '✕'))));
    P.append(h('button', { onclick: () => { mv.path = mv.path || []; mv.path.push([d.where.x, d.where.y]); changed(true); } }, '+ Add a point here'));
  }
  P.append(h('h3', null, 'File note'), h('div', { class: 'hint' }, 'The comment at the top of their file (for the team).'),
    h('textarea', { rows: 2, value: (cur.m.header || '').replace(/^\/\*\s*|\s*\*\/$/g, ''), oninput: e => { cur.m.header = e.target.value.trim() ? '/* ' + e.target.value.trim().replace(/\*\//g, '* /') + ' */' : ''; changed(); } }));
}
function idProblem() {
  const id = get('id');
  if (!id) return 'Every villager needs a code (id).';
  if (!/^[a-z][a-z0-9]{0,5}$/i.test(id)) return 'Use 1 to 6 letters or numbers for the code, starting with a letter.';
  const others = FILES.filter(f => f.m && f.file !== cur.file || (cur.isNew && f.m)).map(f => f.m.data.id);
  if (others.includes(id)) return 'Another villager already uses the code ' + id + '.';
  if (SPECIAL_IDS.includes(id)) return 'The game uses ' + id + ' for something else.';
  return '';
}
function newId(name) {
  const used = new Set([...ids(), ...SPECIAL_IDS, ...GAME.SHOPFN]);
  const base = 'v' + String(name || 'x').toLowerCase().replace(/[^a-z]/g, '').slice(0, 2);
  for (let i = 0; ; i++) { const id = i ? base + i : base; if (!used.has(id)) return id; }
}
/* a little map of the area: everyone who stands there, and a click moves this villager */
function zoneMap() {
  const c = h('canvas', { class: 'mapc', width: 460, height: 220 }), d = cur.m.data;
  const z = d.where ? d.where.zone : 0;
  const pts = FILES.filter(f => f.m && f.m.data.where && f.m.data.where.zone === z && f.file !== cur.file).map(f => ({ x: f.m.data.where.x, y: f.m.data.where.y, n: f.m.data.name, c: f.m.data.colour }));
  const me = d.where || { x: 400, y: 280 }, path = d.move && d.move.type === 'route' ? d.move.path || [] : [];
  let x0 = 0, y0 = 0, x1 = 800, y1 = 560;
  for (const p of [...pts, me, ...path.map(([x, y]) => ({ x, y }))]) { x0 = Math.min(x0, p.x - 40); y0 = Math.min(y0, p.y - 40); x1 = Math.max(x1, p.x + 40); y1 = Math.max(y1, p.y + 40); }
  const k = Math.min(460 / (x1 - x0), 220 / (y1 - y0)), ox = (460 - (x1 - x0) * k) / 2, oy = (220 - (y1 - y0) * k) / 2;
  const tx = x => ox + (x - x0) * k, ty = y => oy + (y - y0) * k;
  const g = c.getContext('2d');
  g.fillStyle = '#2e4a22'; g.fillRect(0, 0, 460, 220); g.strokeStyle = '#ffffff18';
  for (let x = Math.ceil(x0 / 100) * 100; x < x1; x += 100) { g.beginPath(); g.moveTo(tx(x), 0); g.lineTo(tx(x), 220); g.stroke(); }
  for (let y = Math.ceil(y0 / 100) * 100; y < y1; y += 100) { g.beginPath(); g.moveTo(0, ty(y)); g.lineTo(460, ty(y)); g.stroke(); }
  g.font = '11px Segoe UI';
  for (const p of pts) { g.fillStyle = p.c || '#888'; g.beginPath(); g.arc(tx(p.x), ty(p.y), 5, 0, 7); g.fill(); g.fillStyle = '#fff9'; g.fillText(p.n, tx(p.x) + 7, ty(p.y) + 4); }
  if (d.move && d.move.type === 'wander' && d.move.radius) { g.strokeStyle = '#e8c04088'; g.beginPath(); g.arc(tx(me.x), ty(me.y), d.move.radius * k, 0, 7); g.stroke(); }
  if (path.length) { g.strokeStyle = '#e8c040'; g.setLineDash([4, 3]); g.beginPath(); path.forEach(([x, y], i) => i ? g.lineTo(tx(x), ty(y)) : g.moveTo(tx(x), ty(y))); g.closePath(); g.stroke(); g.setLineDash([]); path.forEach(([x, y], i) => { g.fillStyle = '#e8c040'; g.fillText(i + 1, tx(x) - 3, ty(y) - 5); }); }
  g.fillStyle = '#ffe060'; g.strokeStyle = '#000'; g.lineWidth = 2; g.beginPath(); g.arc(tx(me.x), ty(me.y), 7, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.font = 'bold 12px Segoe UI'; g.fillText(d.name || 'new', tx(me.x) + 9, ty(me.y) + 4);
  c.onclick = e => {
    const r = c.getBoundingClientRect(), x = Math.round(((e.clientX - r.left) * 460 / r.width - ox) / k + x0), y = Math.round(((e.clientY - r.top) * 220 / r.height - oy) / k + y0);
    if (e.shiftKey && d.move && d.move.type === 'route') { d.move.path = d.move.path || []; d.move.path.push([x, y]); }
    else { d.where = Object.assign(d.where || { zone: 0 }, { x, y }); }
    changed(true);
  };
  return h('div', null, c, h('div', { class: 'hint' }, 'Click to move them. Dots are the other villagers in this area. Positions are the area\'s own units (most areas are about 800 x 560).'));
}

const BODY_PRESETS = {
  Average: {}, Burly: { shw: 1.25, th: 1.12, ath: 1.3, lth: 1.15, dep: 1.15 }, Slim: { shw: .88, hip: .9, th: .9, ath: .8, lth: .85, dep: .85 },
  Child: { h: .72, hs: 1.15, lg: .85, hnd: .9 }, Elder: { h: .94, tl: .95, neck: -.6, shw: .92, hun: .16, hnod: .12 }, Giant: { h: 1.35, shw: 1.2, th: 1.1, ath: 1.2, lth: 1.2 }, Dwarf: { h: .8, lg: .72, shw: 1.25, th: 1.15, ath: 1.25, dep: 1.2 },
  'Round belly': { belly: '#8a5a34', hip: 1.15, dep: 1.15, bys: 1.3 }, Hero: { h: 1.1, shw: 1.2, hip: .92, lg: 1.08, ath: 1.15 },
  Lanky: { h: 1.15, lg: 1.2, th: .85, al: 1.15, ath: .8, lth: .8, nkw: .9, neck: 1.2 }, Strongman: { shw: 1.45, hip: .9, dep: 1.25, ath: 1.6, hnd: 1.3, lth: 1.25, th: 1.1 },
  Hunched: { hun: .3, hnod: .2, neck: -.6 }, Stout: { h: .88, th: 1.15, hip: 1.25, dep: 1.25, belly: '#8a5a34', bys: 1.5, lg: .85 },
};
const BODY_KEYS = ['h', 'lg', 'tl', 'shw', 'hip', 'dep', 'th', 'al', 'ath', 'lth', 'wide', 'neck', 'belly', 'bys', 'hs', 'hnd', 'ft', 'stn', 'nkw', 'hun', 'htl', 'hnod', 'hty'];
function tBody(P) {
  P.append(h('h3', null, 'Presets'), h('div', { class: 'chips' }, Object.keys(BODY_PRESETS).map(n => h('span', { class: 'chip', onclick: () => { const L = cur.m.data.look = cur.m.data.look || {}; for (const k of BODY_KEYS) delete L[k]; const p = clone(BODY_PRESETS[n]); if (p.belly) p.belly = L.top || p.belly; Object.assign(L, p); changed(true); } }, n))));
  P.append(h('h3', null, 'Frame'),
    F('Frame', null, check('look.fem', 'Female frame (narrower body, lips, longer hair)')),
    F('Height', 'whole figure', ...slider('look.h', .6, 1.6, .02)),
    F('Leg length', null, ...slider('look.lg', .5, 1.6, .02)),
    F('Torso length', null, ...slider('look.tl', .6, 1.5, .02)),
    F('Neck', 'head lower or higher', ...slider('look.neck', -2, 4, .1, 0)),
    F('Bulk', 'thickness of everything', ...slider('look.th', .7, 1.5, .02)));
  P.append(h('h3', null, 'Width'),
    F('Shoulders', null, ...slider('look.shw', .6, 1.7, .02)),
    F('Hips', null, ...slider('look.hip', .6, 1.7, .02)),
    F('Chest depth', 'front to back', ...slider('look.dep', .6, 1.7, .02)),
    F('Belly', null, colour('look.belly', CLOTH(), { none: 'None', def: '#8a5a34', rerender: true })),
    get('look.belly') ? F('Belly size', null, ...slider('look.bys', .5, 2.2, .02)) : null);
  P.append(h('h3', null, 'Arms and legs'),
    F('Arm length', null, ...slider('look.al', .6, 1.5, .02)),
    F('Arm thickness', null, ...slider('look.ath', .5, 2, .02)),
    F('Leg thickness', null, ...slider('look.lth', .5, 2, .02)),
    F('Arms out', 'how far from the body', ...slider('look.wide', 0, .7, .02, 0)),
    F('Left arm pose', 'off = swings as they walk', ...poseSlider('look.lax')),
    F('Right arm pose', null, ...poseSlider('look.rax')),
    F('No legs', null, check('look.noLegs', 'Hide the legs (ghosts, robes to the floor)')));
  P.append(h('h3', null, 'Hands, feet and neck'),
    F('Hand size', null, ...slider('look.hnd', .5, 2, .02)),
    F('Foot size', null, ...slider('look.ft', .5, 2, .02)),
    F('Stance', 'feet closer or wider apart', ...slider('look.stn', .5, 1.8, .02)),
    F('Neck thickness', '0 = no neck showing', ...slider('look.nkw', 0, 2.4, .05, 0)));
  P.append(h('h3', null, 'Posture'),
    F('Hunch', '+ stoops forward, - leans back', ...slider('look.hun', -.3, .6, .01, 0)),
    F('Head nod', '+ looks down, - looks up', ...slider('look.hnod', -.6, .6, .01, 0)),
    F('Head tilt', 'to one side', ...slider('look.htl', -.6, .6, .01, 0)),
    F('Head turn', 'looks left or right', ...slider('look.hty', -1.2, 1.2, .02, 0)));
}
function poseSlider(p) {
  const on = get(p) != null, v = get(p) ?? 0, out = h('span', { class: 'val' }, on ? round(v) : 'off');
  const r = h('input', { type: 'range', min: -3, max: 1.5, step: .05, value: v, disabled: !on, oninput: e => { out.textContent = round(+e.target.value); set(p, +e.target.value); } });
  return [h('input', { type: 'checkbox', checked: on, onchange: e => { set(p, e.target.checked ? 0 : undefined, true); } }), r, out];
}
function tFace(P) {
  const L = cur.m.data.look || {}, hd = L.head || 'hum';
  P.append(h('h3', null, 'Head'),
    F('Kind', null, select('look.head', HEADS, { rerender: true })),
    hd === 'hum' ? F('Skin', 'pale to tan only (the owner\'s rule)', colour('look.sk', GAME.SKIN, { noPicker: true }))
      : F('Skin', 'any colour for creatures', colour('look.sk', GAME.SKIN.concat(['#7ab040', '#5a8a3a', '#c8a070', '#9a8a7a', '#e8dcc0'])), h('div', { class: 'hint' }, 'Only creatures (goblins, orcs...) may have colours outside pale-to-tan.')),
    F('Head size', null, ...slider('look.hs', .6, 1.8, .02)),
    F('Head width', null, ...slider('look.hw', .7, 1.5, .02)),
    F('Head height', null, ...slider('look.hh', .7, 1.5, .02)));
  if (hd === 'gob') P.append(F('Ear length', null, ...slider('look.earl', 3, 14, .5, 8)), F('Ear colour', null, colour('look.earc', [], { none: 'Skin' })), F('Nose colour', null, colour('look.nose', [], { none: 'Auto' })));
  if (hd === 'pig') P.append(F('Snout colour', null, colour('look.snout', [], { none: 'Auto' })));
  if (hd === 'drake') P.append(F('Horn colour', null, colour('look.horn', ['#e8d0a0', '#3a3a3a', '#c03030'], { none: 'Default' })));
  if (hd === 'skull') P.append(F('Bone colour', null, colour('look.skc', ['#e8e4d0', '#c8c0a0', '#8a8a80'], { none: 'Shirt colour' })));
  if (hd === 'void') P.append(F('Face colour', null, colour('look.face', ['#0a0410', '#1a0a2a', '#2a0a0a'], { none: 'Default' })));
  P.append(h('h3', null, 'Face'),
    F('Eye colour', null, colour('look.eye', ['#2a1a10', '#3a6ad0', '#3a9a40', '#8a5a2a', '#808890', '#e83030', '#ffe040', '#a040ff'], { none: 'Default' })),
    F('Glowing eyes', null, check('look.eg', 'They shine in the dark')),
    hd !== 'hum' ? null : h('div', { class: 'hint' }, 'Every slider has ↺ to put it back. Below: eyes, brows, nose, mouth, ears and jaw.'));
  if (hd === 'hum') {
    P.append(h('h3', null, 'Eyes'),
      F('Size', null, ...slider('look.es', .5, 2, .05)),
      F('Spacing', 'closer or further apart', ...slider('look.ew', .6, 1.5, .02)),
      F('Height', 'up or down the face', ...slider('look.eyy', -1.5, 1.5, .05, 0)),
      F('Openness', '- squint, + wide', ...slider('look.eh', .3, 1.8, .05)),
      F('Tilt', '+ up at the outside (cat-like), - droopy', ...slider('look.er', -.6, .6, .02, 0)),
      F('Whites', null, check('look.ewh', 'Show the whites of the eyes', true)));
    P.append(h('h3', null, 'Eyebrows'),
      F('Colour', null, colour('look.brow', GAME.HCOL, { none: 'None', rerender: true })),
      get('look.brow') ? [F('Thickness', null, ...slider('look.brt', .4, 2.5, .05)),
        F('Angle', '+ cross, - worried', ...slider('look.bra', -.7, .7, .02, 0)),
        F('Height', null, ...slider('look.bry', -1, 1.5, .05, 0)),
        F('Length', null, ...slider('look.brl', .5, 1.6, .02))] : null);
    P.append(h('h3', null, 'Nose'),
      h('div', { class: 'chips' }, Object.keys(NOSES).map(n => h('span', { class: 'chip', onclick: () => { const L = cur.m.data.look = cur.m.data.look || {}; for (const k of NOSE_KEYS) delete L[k]; Object.assign(L, NOSES[n]); changed(true); } }, n))),
      F('Size', 'all of it', ...slider('look.nsz', .4, 2.2, .05)),
      F('Length', 'how far it sticks out', ...slider('look.nl', .3, 3, .05)),
      F('Girth', 'how wide', ...slider('look.nw', .4, 2.5, .05)),
      F('Height', 'bridge to tip', ...slider('look.nh', .5, 1.8, .05)),
      F('Position', 'up or down the face', ...slider('look.ny', -1.5, 1.5, .05, 0)),
      F('Curve', '+ bumpy (roman), - scooped', ...slider('look.nc', -1, 1.5, .05, 0)),
      F('Hook', '+ tip hooks down, - turned up', ...slider('look.nk', -1, 1.5, .05, 0)),
      F('Tip', 'a round bulb on the end', ...slider('look.nt', 0, 1.6, .05, 0)),
      F('No nose', null, check('look.noNose', 'Hide the nose')));
    P.append(h('h3', null, 'Mouth'),
      F('Lips', null, colour('look.lip', ['#c0505a', '#a04048', '#8a5a4a', '#d07080'], { none: 'Auto' })),
      F('Width', null, ...slider('look.mw', .4, 1.8, .02)),
      F('Thickness', null, ...slider('look.mt', .5, 3, .05)),
      F('Position', 'up or down', ...slider('look.my', -1, 1.2, .05, 0)),
      F('Smile', '+ smile, - frown', ...slider('look.ms', -1, 1, .02, 0)));
    P.append(h('h3', null, 'Ears, jaw and cheeks'),
      F('Ears', null, select('look.ears', [['round', 'Round'], ['big', 'Big'], ['elf', 'Pointed (elf)']], { none: 'Hidden', rerender: true })),
      get('look.ears') ? [F('Ear size', null, ...slider('look.eas', .5, 2.2, .05)), F('Ear height', null, ...slider('look.eay', -1.5, 1.5, .05, 0)), F('Ear angle', 'stick out or lie back', ...slider('look.eaa', -.6, .8, .02, 0))] : null,
      F('Jaw width', null, ...slider('look.jw', .6, 1.5, .02)),
      F('Chin', '+ juts out, - weak', ...slider('look.chin', -1, 1.5, .05, 0)),
      F('Cheeks', 'rosy cheeks', colour('look.blush', ['#e08080', '#d07070', '#c06060', '#f0a0a0'], { none: 'None' })),
      h('button', { class: 'small', style: 'margin-top:8px', onclick: () => { const L = cur.m.data.look || {}; for (const k of FACE_KEYS) delete L[k]; changed(true); } }, 'Reset the whole face'));
  }
  P.append(h('h3', null, 'Hair'),
    F('Style', null, h('select', { onchange: e => { const s = e.target.value; set('look.hair', s === '' ? undefined : { s: +s, c: (get('look.hair') || {}).c || GAME.HCOL[2] }, true); } }, h('option', { value: '' }, 'None'), GAME.HAIR.map((n, i) => h('option', { value: i, selected: L.hair && L.hair.s === i }, n)))),
    L.hair ? F('Colour', null, colour('look.hair.c', GAME.HCOL)) : null,
    F('Beard', null, colour('look.beard', GAME.HCOL, { none: 'None', rerender: true })),
    L.beard ? [F('Beard style', null, select('look.bst', [[1, 'Full'], [2, 'Goatee'], [3, 'Mutton chops'], [4, 'Braided'], [5, 'Stubble']], { none: 'Pointed', num: true })),
      F('Beard length', null, ...slider('look.bl', .4, 2.2, .05)), F('Beard width', null, ...slider('look.bdw', .5, 1.8, .02))] : null,
    L.hair && L.hair.s ? F('Hair volume', 'thin or big hair', ...slider('look.hv', .7, 1.5, .02)) : null);
}
const NOSE_KEYS = ['nsz', 'nl', 'nw', 'nh', 'ny', 'nc', 'nk', 'nt', 'noNose'];
const FACE_KEYS = NOSE_KEYS.concat(['es', 'ew', 'eyy', 'eh', 'er', 'ewh', 'brt', 'bra', 'bry', 'brl', 'mw', 'mt', 'my', 'ms', 'eas', 'eay', 'eaa', 'jw', 'chin', 'blush', 'lip']);
const NOSES = { Normal: {}, Button: { nl: .6, nsz: .8, nk: -.3, nt: .6 }, Roman: { nl: 1.4, nc: 1, nh: 1.2 }, Hooked: { nl: 1.6, nk: 1, nc: .5, nh: 1.05 }, 'Witch nose': { nl: 2.6, nk: .9, nw: .7, nt: .8, nh: 1.3 },
  Snub: { nl: .7, nc: -.6, nk: -.5 }, Broad: { nw: 1.9, nl: .9, nt: 1 }, Bulb: { nt: 1.4, nw: 1.2 }, Pointy: { nl: 2, nw: .6, nh: .9 }, 'Boxer (flat)': { nl: .5, nw: 1.8, nc: -.3 } };
function tClothes(P) {
  const L = cur.m.data.look || {};
  P.append(h('h3', null, 'Body'),
    F('Shirt', 'the body', colour('look.top', CLOTH())),
    F('Sleeves', 'empty = the shirt', colour('look.arm', CLOTH(), { none: 'Shirt' })),
    F('Trousers', 'empty = the shirt', colour('look.bot', CLOTH(), { none: 'Shirt' })),
    F('Boots', null, colour('look.boot', ['#3a2614', '#1a1a1a', '#5a3a1e', '#7a5a3a', '#4a4a58', '#8a2020'], { none: 'Default' })),
    F('Belt', null, colour('look.belt', ['#3a2614', '#5a3a1e', '#1a1a1a', '#c8a030', '#8a2020'], { none: 'None' })),
    F('Gloves', 'the hands', colour('look.glove', ['#3a2614', '#5a3a1e', '#eeeeee', '#9aa0b0', '#1a1a1a'], { none: 'Bare' })));
  P.append(h('h3', null, 'Robe'), h('div', { class: 'hint' }, 'A robe replaces the trousers with a long skirt to the ground.'),
    F('Robe', null, colour('look.robe', CLOTH(), { none: 'None', rerender: true })),
    L.robe ? F('Hem trim', null, colour('look.trim', ['#e8c040', '#eeeeee', '#1a1a1a', '#c03030'], { none: 'None' })) : null);
  P.append(h('h3', null, 'Over everything'),
    F('Cape', 'shoulders to ankles', colour('look.cape', CLOTH(), { none: 'None' })),
    F('Hood', null, colour('look.hood', CLOTH(), { none: 'None' })));
  P.append(h('h3', null, 'On the head'),
    F('Helmet', null, h('input', { type: 'checkbox', checked: !!L.helm, onchange: e => set('look.helm', e.target.checked ? { c: '#9aa0b0' } : undefined, true) }), L.helm ? colour('look.helm.c', ['#9aa0b0', '#c8ccd8', '#5a5a62', '#e8c040', '#a87838', '#2a2a30']) : null),
    L.helm ? F('Helmet extras', null, check('look.helm.vis', 'Visor'), check('look.helm.horn', 'Horns'), check('look.helm.boss', 'Crest', true)) : null,
    L.helm && L.helm.boss ? F('Crest colour', null, colour('look.helm.g', ['#e8c040', '#c03030', '#3a5ad0'], { none: 'Gold' })) : null,
    F('Pointed hat', 'a wizard-style cone', h('input', { type: 'checkbox', checked: !!L.hat, onchange: e => set('look.hat', e.target.checked ? { c: '#4a3a8a' } : undefined, true) }), L.hat ? colour('look.hat.c', CLOTH()) : null),
    L.hat ? [F('Hat brim', null, colour('look.hat.b', CLOTH(), { none: 'Darker' })), F('Hat band', null, colour('look.hat.band', ['#e8c040', '#c03030', '#eeeeee'], { none: 'None' }))] : null,
    F('Crown', null, check('look.crown', 'A gold crown with a jewel')),
    h('div', { class: 'hint' }, 'More hats (wide hat, top hat, cap, headband...) are on the Accessories tab.'));
}
function tOutfits(P) {
  P.append(h('div', { class: 'hint' }, 'One click dresses them: clothes colours, accessories and what they hold. Their body, face, hair and skin stay as they are. Undo (Ctrl+Z) takes it back.'));
  const keep = h('input', { type: 'checkbox' });
  P.append(h('label', { style: 'display:flex;gap:6px;align-items:center;margin:8px 0;cursor:pointer' }, keep, 'Add to what they already wear (keep their accessories)'));
  const groups = {}, nm = a => String(a).split(' ').filter(x => x[0] !== '#').join(' ');
  for (const k of KITS) (groups[k[0]] = groups[k[0]] || []).push(k);
  for (const [g, L] of Object.entries(groups)) P.append(h('h3', null, g), h('div', { class: 'chips' }, L.map(([, name, look, acc]) => h('span', { class: 'chip', title: acc.join(', ') + (look.wp ? ' · holds: ' + look.wp : ''), onclick: () => {
    const d = cur.m.data, Lk = d.look = d.look || {};
    if (!keep.checked) for (const k of KIT_KEYS) delete Lk[k];
    Object.assign(Lk, JSON.parse(JSON.stringify(look)));
    const bad = acc.filter(a => !GAME.ACC.includes(nm(a)));
    let now = (keep.checked ? (d.accessories || []) : []).concat(acc.filter(a => !bad.includes(a)));
    const held = now.filter(a => GAME.ACCOFF.includes(nm(a))); if (held.length > 1) now = now.filter(a => !held.slice(0, -1).includes(a));
    d.accessories = now.filter((a, i) => now.findIndex(b => nm(b) === nm(a)) === i);
    changed(true); toast('Dressed as ' + name.toLowerCase() + (bad.length ? ' (missing: ' + bad.join(', ') + ')' : ''), !!bad.length);
  } }, name))));
}
function tHeld(P) {
  const L = cur.m.data.look || {}, w = L.wp;
  P.append(h('h3', null, 'In their hand'),
    F('Holding', null, h('select', { onchange: e => set('look.wp', e.target.value || undefined, true) }, h('option', { value: '' }, 'Nothing'),
      [['Weapons', WEAPONS], ['Tools', TOOLS]].map(([g, L]) => h('optgroup', { label: g }, L.map(x => h('option', { value: x, selected: w === x }, (WNAME[x] || x)[0].toUpperCase() + (WNAME[x] || x).slice(1))))))));
  const NEWT = TOOLS.slice(5).concat(['mace', 'halberd']);
  if (NEWT.includes(w)) P.append(F('Handle colour', null, colour('look.wc', ['#7a5230', '#5a3a1a', '#3a2614', '#c8a040', '#d8dce4'], { none: 'Wood' })), F('Head colour', 'the metal part', colour('look.hd', ['#a8acb4', '#8a8a94', '#c8a040', '#e8c040', '#5a5a62', '#c8a860'], { none: 'Default' })));
  else if (w && w !== 'bow' && w !== 'fist') P.append(F(w === 'club' || w === 'spear' || w === 'staff' || w === 'wand' ? 'Shaft colour' : 'Blade colour', null, colour('look.wc', ['#d8dce4', '#c8a040', '#6a4424', '#5a3a1a', '#3a3a40'], { none: 'Default' })));
  if (w === 'sword' || w === 'gsword') P.append(F('Guard colour', null, colour('look.gc', ['#c8a040', '#9aa0b0', '#3a3a40', '#c03030'], { none: 'Gold' })));
  if (w === 'staff' || w === 'wand') P.append(F('Orb colour', null, colour('look.orb', ['#b080ff', '#40c0ff', '#ff6040', '#60ff80', '#ffe060'], { none: 'Purple' })));
  if (w === 'axe' || w === 'pick' || w === 'rod') P.append(F(w === 'rod' ? 'Float colour' : 'Head colour', null, colour('look.hd', ['#c8c8d0', '#8a8a94', '#e04040', '#c8a040'], { none: 'Default' })));
  if (w === 'spear') P.append(F('Tip colour', null, colour('look.tip', ['#c8c8d0', '#c8a040', '#3a3a40'], { none: 'Steel' })));
  if (w === 'bow') P.append(F('Bow colour', null, colour('look.bowc', ['#8a5a2a', '#c8a840', '#3a2a1a', '#eeeeee'], { none: 'Wood' })));
  P.append(h('h3', null, 'The other hand'), h('div', { class: 'hint' }, 'Lanterns, books, mugs and anything else held are accessories: see the Accessories tab (one per villager, for those who have a free hand). A custom off-hand shape is on the Code tab (look.off).'));
}
function tAcc(P) {
  const L = cur.m.data.accessories || [];
  const setL = v => set('accessories', v, true);
  P.append(h('h3', null, 'Wearing'), L.length ? null : h('div', { class: 'hint' }, 'Nothing yet. Click one below to add it.'));
  L.forEach((a, i) => {
    const w = String(a).trim().split(/\s+/), c = w[w.length - 1][0] === '#' ? w.pop() : null, nm = w.join(' ');
    const upd = col => { const n = L.slice(); n[i] = nm + (col ? ' ' + col : ''); set('accessories', n); };
    P.append(h('div', { class: 'acc' }, h('b', null, nm), h('input', { type: 'color', value: c || '#888888', title: 'Its colour', oninput: e => upd(e.target.value) }),
      h('button', { class: 'small', disabled: !c, title: 'Its own colour', onclick: () => { upd(null); renderTab(); } }, 'Default'),
      h('button', { class: 'small', disabled: !i, onclick: () => { const n = L.slice(); [n[i - 1], n[i]] = [n[i], n[i - 1]]; setL(n); } }, '↑'),
      h('button', { class: 'small bad', onclick: () => { const n = L.slice(); n.splice(i, 1); setL(n.length ? n : []); } }, '✕')));
  });
  const ORDER = ['Hats & hoods', 'Religious', 'Clothes', 'On the back', 'Face', 'Farm', 'Shop & trade', 'Made in the lab'], groups = {};
  const mine = new Map(ACCF.filter(f => f.a).map(f => [f.a.name, f.a.slot]));
  for (const n of GAME.ACC) { const g = mine.has(n) ? 'Made in the lab' : (GAME.ACCGRP && GAME.ACCGRP[n]) || (GAME.ACCOFF.includes(n) ? 'Shop & trade' : GAME.ACCBODY.includes(n) ? 'Clothes' : 'Hats & hoods'); (groups[g] = groups[g] || []).push(n); }
  const hand = n => GAME.ACCOFF.includes(n);
  const lib = h('div');
  const find = h('input', { type: 'text', placeholder: 'Find an accessory... (' + GAME.ACC.length + ' in the library)', oninput: () => { const q = find.value.trim().toLowerCase(); for (const c of lib.querySelectorAll('.chip')) c.style.display = !q || c.textContent.toLowerCase().includes(q) ? '' : 'none'; for (const b of lib.querySelectorAll('.grp')) b.style.display = [...b.querySelectorAll('.chip')].some(c => c.style.display !== 'none') ? '' : 'none'; } });
  P.append(h('h3', null, 'The library'), find, lib, h('div', { class: 'hint' }, 'Things marked ✋ are held in the free hand (one at a time). The Outfits tab puts whole sets on in one click.'));
  for (const g of ORDER.concat(Object.keys(groups).filter(g => !ORDER.includes(g)))) if (groups[g]) lib.append(h('div', { class: 'grp' }, h('div', { class: 'hint', style: 'margin-top:10px' }, g), h('div', { class: 'chips' }, groups[g].map(n => h('span', { class: 'chip' + (mine.has(n) ? ' mine' : ''), title: (mine.has(n) ? 'from accessories/ (made in the Accessory lab)' : 'built into the game') + (hand(n) ? ' · held in the free hand' : ''), onclick: () => { if (hand(n) && L.some(a => hand(String(a).split(' ').filter(x => x[0] !== '#').join(' ')))) return toast('They already hold something in their free hand', true); setL(L.concat([n])); } }, (hand(n) ? '✋ ' : '') + n)))));
  P.append(h('div', { class: 'hint', style: 'margin-top:12px' }, 'Green ones were made in the Accessory lab. Need something new? Design it there: it gives you the AI prompts and a live try-on.'));
}
const SAYS = [['greet', 'Greeting', 'when you walk up to them'], ['idle', 'Idle chatter', 'a random line every 20-40 s nearby'], ['night', 'At night', 'instead of a random line'], ['levelUp', 'You levelled up', null], ['lowHp', 'You are hurt', 'low on health'], ['taskDone', 'Task done', 'bounty task finished']];
function tSpeech(P) {
  P.append(h('div', { class: 'hint' }, 'One line per line. Click a line to see its bubble on the preview. Bubbles over about 30 letters wrap onto more lines.'));
  P.append(h('h3', null, 'Speech bubbles'));
  for (const [k, lab, hint] of SAYS) P.append(F(lab, hint, ...lines('says.' + k, '', 30, k === 'idle' ? 5 : 2)));
  const ev_ = get('says.every');
  P.append(F('Time between lines', 'seconds (empty = 20-40)', h('input', { type: 'number', value: ev_ ? ev_[0] : '', placeholder: '20', oninput: e => { const a = +e.target.value, b = (get('says.every') || [0, 40])[1]; set('says.every', a ? [a, Math.max(a, b)] : undefined); } }), 'to',
    h('input', { type: 'number', value: ev_ ? ev_[1] : '', placeholder: '40', oninput: e => { const b = +e.target.value, a = (get('says.every') || [20, 0])[0]; set('says.every', b ? [Math.min(a, b), b] : undefined); } })));
  P.append(h('h3', null, 'Chat'), h('div', { class: 'hint' }, 'What they say when you click Chat: one line per click. These can be longer (about 110 letters fit).'),
    ...lines('chat', 'Hello there, traveller!', 110, 4));
  P.append(h('h3', null, 'Write lines with Claude'), h('div', { class: 'hint' }, 'Copy the prompt (it uses the Story tab), paste it to Claude, then paste Claude\'s JSON answer below and click Use these lines.'),
    h('button', { onclick: () => copy(linesPrompt(cur.m.data), 'Prompt copied') }, 'Copy the prompt'));
  const ta = h('textarea', { rows: 4, placeholder: '{"greet": [...], "idle": [...], "chat": [...]}', class: 'code' });
  P.append(ta, h('button', { class: 'gold', onclick: () => {
    try {
      const j = JSON.parse(ta.value.slice(ta.value.indexOf('{'), ta.value.lastIndexOf('}') + 1)), says = cur.m.data.says = cur.m.data.says || {};
      for (const [k] of SAYS) if (Array.isArray(j[k])) says[k] = j[k].map(String);
      if (Array.isArray(j.chat)) cur.m.data.chat = j.chat.map(String);
      changed(true); toast('Lines added');
    } catch (e) { toast('That is not JSON the builder understands: ' + e.message, true); }
  } }, 'Use these lines'));
}
function tShop(P) {
  const d = cur.m.data;
  if (GAME.SHOPFN.includes(d.id)) {
    P.append(h('div', { class: 'warn' }, d.name + ' has a shop screen coded into the game (' + d.id + ' in SHOPFN in src/ui/shops.js), so a shop made here would not show. Their stock is changed in the game code; ask Claude.'));
    if (!d.shop) return;
  }
  if (!d.shop) {
    P.append(h('h3', null, 'Shop'), h('div', { class: 'hint' }, 'Give them a shop: players can buy what you list, and sell them the kinds of things they deal in. It works in the game as soon as you save.'),
      h('button', { class: 'gold', onclick: () => { d.shop = { sells: [] }; changed(true); } }, '+ Give them a shop'));
    return;
  }
  const s = d.shop;
  P.append(h('h3', null, 'Shop'),
    F('Greeting', 'under the shop title', text('shop.greet', 'Fresh fish, caught this morning!')),
    h('h3', null, 'Sells (' + (s.sells || []).length + ', up to 24 show)'));
  (s.sells || []).forEach((e, i) => {
    const w = String(e).trim().split(/\s+/), id = w[0], price = w[1] ? +w[1] : 0, it = E.__nb.item(id);
    const upd = p => { s.sells[i] = id + (p > 0 ? ' ' + Math.round(p) : ''); changed(); };
    P.append(h('div', { class: 'sell' }, h('img', { src: icon(id) }), h('div', null, h('b', null, it ? it[1] : id), h('div', { class: 'hint', style: 'margin:0' }, it ? id + ' · normally ' + it[2].toLocaleString() : 'the game does not know ' + id)),
      h('input', { type: 'number', min: 0, value: price || '', placeholder: it ? String(it[2]) : 'price', title: 'Price (empty = the normal price)', oninput: e => upd(+e.target.value) }),
      h('button', { class: 'small', disabled: !i, onclick: () => { [s.sells[i - 1], s.sells[i]] = [s.sells[i], s.sells[i - 1]]; changed(true); } }, '↑'),
      h('button', { class: 'small', disabled: i === s.sells.length - 1, onclick: () => { [s.sells[i + 1], s.sells[i]] = [s.sells[i], s.sells[i + 1]]; changed(true); } }, '↓'),
      h('button', { class: 'small bad', onclick: () => { s.sells.splice(i, 1); changed(true); } }, '✕')));
  });
  const q = h('input', { type: 'text', placeholder: 'Find an item to sell: trout, sword, rope…' }), box = h('div', { class: 'items' });
  const fill = () => {
    box.innerHTML = ''; const t = q.value.trim().toLowerCase();
    const L = GAME.items.filter(([id, n]) => !t || n.toLowerCase().includes(t) || id.toLowerCase().startsWith(t)).slice(0, 60);
    for (const [id, n, p] of L) box.append(h('div', { class: 'item', onclick: () => { s.sells = s.sells || []; s.sells.push(id); changed(true); } }, h('img', { src: icon(id), loading: 'lazy' }), h('b', null, n), h('i', null, p.toLocaleString())));
    const one = E.__nb.item(q.value.trim());
    if (!L.length && one) box.append(h('div', { class: 'item', onclick: () => { s.sells.push(one[0]); changed(true); } }, h('img', { src: icon(one[0]) }), h('b', null, one[1]), h('i', null, one[2].toLocaleString())));
    if (!box.children.length) box.append(h('div', { class: 'hint', style: 'padding:6px' }, 'Nothing matches. You can also type an exact item id (like f:trout).'));
  };
  q.oninput = fill; fill();
  P.append(q, box);
  P.append(h('h3', null, 'Buys from players'), h('div', { class: 'hint' }, 'They pay a third of an item\'s price, like the other merchants. Tick what they deal in.'));
  const buys = new Set(String(s.buys || '').split(''));
  P.append(h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:3px 12px' }, Object.entries(KINDS).map(([k, n]) => h('label', { style: 'display:flex;gap:6px;cursor:pointer' }, h('input', { type: 'checkbox', checked: buys.has(k), onchange: e => { e.target.checked ? buys.add(k) : buys.delete(k); s.buys = [...buys].join('') || undefined; if (!s.buys) delete s.buys; changed(true); } }), n))));
  if (s.buys) {
    P.append(F('What they buy', 'shown on the sell screen', text('shop.sellText', 'e.g. raw and cooked fish')));
    P.append(h('h3', null, 'Pays extra for'), h('div', { class: 'hint' }, 'Optional: pay more than a third for some kinds (1.5 = half as much again).'));
    for (const k of s.buys.split('')) P.append(F(KINDS[k] || k, null, h('input', { type: 'number', step: .05, min: .1, max: 3, value: (s.pays || {})[k] ?? '', placeholder: '1', oninput: e => { s.pays = s.pays || {}; const v = +e.target.value; if (v && v !== 1) s.pays[k] = v; else delete s.pays[k]; if (!Object.keys(s.pays).length) delete s.pays; changed(); } })));
    P.append(F('Wallet', 'coins they can pay out every 10 min', num('shop.wallet', { min: 0, step: 1000, ph: '10000' })));
  }
  P.append(h('h3', null, ''), h('button', { class: 'bad', onclick: () => { if (confirm('Remove ' + (d.name || 'their') + '\'s shop?')) { delete d.shop; changed(true); } } }, 'Remove the shop'));
}
function tQuests(P) {
  const d = cur.m.data, Q = d.quests = d.quests || [];
  P.append(h('div', { class: 'hint' }, 'Plan quest lines here: steps, what they say, rewards. They are saved in the villager\'s file for the team. The game does not run them yet: copy the Claude prompt on a quest to have it built.'));
  if (!Q.length) delete d.quests;
  Q.forEach((q, i) => {
    q.steps = q.steps || []; q.rewards = q.rewards || {}; q.needs = q.needs || {};
    const qp = 'quests.' + i + '.';
    const c = h('div', { class: 'card' }, h('div', { class: 'head' }, h('b', null, (i + 1) + '. ' + (q.name || 'Untitled quest')),
      h('button', { class: 'small', title: 'Copy the design as a Markdown document', onclick: () => copy(questDoc(q, d), 'Design copied') }, 'Copy design'),
      h('button', { class: 'small', title: 'A prompt that asks Claude to build this quest into the game', onclick: () => copy(questPrompt(q, d, 'npcs/' + (cur.file || fileName(d.name))), 'Prompt copied') }, 'Claude prompt'),
      h('button', { class: 'small', disabled: !i, onclick: () => { [Q[i - 1], Q[i]] = [Q[i], Q[i - 1]]; changed(true); } }, '↑'),
      h('button', { class: 'small bad', onclick: () => { if (confirm('Delete the quest ' + (q.name || '') + '?')) { Q.splice(i, 1); changed(true); } } }, '✕')),
      F('Name', null, text(qp + 'name', 'e.g. The Lost Net')),
      F('Kind', null, select(qp + 'kind', [['main', 'Main story'], ['side', 'Side quest'], ['daily', 'Daily'], ['tutorial', 'Tutorial']]), check(qp + 'repeat', 'Repeatable')),
      F('Summary', 'what it is about', area(qp + 'summary', 'Marlo lost his best net to the crabs on the sea monster isle...', 2)),
      F('Needs', 'before it is offered', text(qp + 'needs.level', 'combat level'), text(qp + 'needs.skills', 'e.g. Fishing 20')),
      F('After quest', 'must be finished first', text(qp + 'needs.quests', 'quest name')),
      h('h3', null, 'Steps'),
      q.steps.map((s, j) => h('div', null, h('div', { class: 'qstep' },
        h('select', { onchange: e => { s.do = e.target.value; changed(); } }, STEP_TYPES.map(t => h('option', { value: t, selected: s.do === t }, t))),
        h('input', { type: 'text', value: s.what || '', placeholder: 'what: goblins / Old Marlo / 5 trout', oninput: e => { s.what = e.target.value; changed(); } }),
        h('input', { type: 'number', value: s.count || '', min: 1, placeholder: 'x', title: 'how many', oninput: e => { s.count = +e.target.value || undefined; changed(); } }),
        h('button', { class: 'small', disabled: !j, onclick: () => { [q.steps[j - 1], q.steps[j]] = [q.steps[j], q.steps[j - 1]]; changed(true); } }, '↑'),
        h('button', { class: 'small', disabled: j === q.steps.length - 1, onclick: () => { [q.steps[j + 1], q.steps[j]] = [q.steps[j], q.steps[j + 1]]; changed(true); } }, '↓'),
        h('button', { class: 'small bad', onclick: () => { q.steps.splice(j, 1); changed(true); } }, '✕'),
        h('div', { class: 'qsay' }, h('input', { type: 'text', style: 'width:49%', value: s.where || '', placeholder: 'where (optional)', oninput: e => { s.where = e.target.value || undefined; changed(); } }), ' ',
          h('input', { type: 'text', style: 'width:49%', value: s.say || '', placeholder: 'what they say at this step (optional)', oninput: e => { s.say = e.target.value || undefined; changed(); } }))))),
      h('button', { class: 'small', onclick: () => { q.steps.push({ do: 'kill', what: '', count: 1 }); changed(true); } }, '+ Add a step'),
      h('h3', null, 'What they say'),
      F('Offering it', null, area(qp + 'offer', 'Could you help an old man?', 2)),
      F('You accept', null, area(qp + 'accept', 'Bless you!', 1)),
      F('While you work', null, area(qp + 'remind', 'Any luck with those crabs?', 1)),
      F('You finish', null, area(qp + 'done', 'My net! Here, take this.', 2)),
      h('h3', null, 'Rewards'),
      F('Coins', null, num(qp + 'rewards.coins', { min: 0, step: 100 })),
      F('XP', 'e.g. Fishing 2000, Attack 500', text(qp + 'rewards.xp', 'Fishing 2000')),
      F('Items', 'item ids, one per line', h('textarea', { rows: 2, class: 'code', value: (q.rewards.items || []).join('\n'), placeholder: 'o:1', oninput: e => { const L = e.target.value.split('\n').map(x => x.trim()).filter(Boolean); if (L.length) q.rewards.items = L; else delete q.rewards.items; changed(); } })),
      F('Other', 'unlocks, titles...', text(qp + 'rewards.other', 'Unlocks Marlo\'s rod shop')),
      F('Leads to', 'the next quest', text(qp + 'next', 'quest name')),
      F('Notes', 'for the team', area(qp + 'notes', '', 2)));
    P.append(c);
  });
  P.append(h('button', { class: 'gold', onclick: () => { (d.quests = d.quests || []).push({ name: 'New quest', kind: 'side', summary: '', steps: [{ do: 'talk', what: d.name || '' }], rewards: { coins: 500 } }); changed(true); } }, '+ Plan a quest'));
  if (Q.length) P.append(' ', h('button', { onclick: () => copy('# Quests from ' + (d.name || '') + '\n\n' + Q.map(q => questDoc(q, d)).join('\n'), 'All quests copied') }, 'Copy all as one document'));
}
function tStory(P) {
  P.append(h('div', { class: 'hint' }, 'Who they are, for whoever writes their lines and quests. Saved in their file; the game never shows it. The Speech tab\'s Claude prompt and the Prompts tab use it.'));
  P.append(h('h3', null, 'Story'),
    F('Backstory', null, area('about.backstory', 'Where they came from, what happened to them...', 4)),
    F('Personality', null, area('about.personality', 'Grumpy but kind, loves a bargain...', 2)),
    F('How they talk', 'voice, words they use', area('about.voice', 'Short sentences, sea words, calls you "lad"...', 2)),
    F('Likes', null, text('about.likes', 'fish pie, quiet mornings')),
    F('Dislikes', null, text('about.dislikes', 'crabs, loud adventurers')),
    F('Friends and foes', 'other villagers', area('about.relations', 'Brother of Dorrin; owes Shifty Sid money...', 2)),
    F('Daily routine', null, area('about.routine', 'Fishes at dawn, sells at noon...', 2)),
    F('Secret', 'for future quests', area('about.secret', '', 2)),
    F('Notes', null, area('about.notes', '', 2)));
}
let PSTYLE = 'game';
function tPrompts(P) {
  const d = cur.m.data;
  P.append(h('div', { class: 'hint' }, 'Prompts for an AI image tool (Midjourney, DALL-E, Stable Diffusion, Firefly...) made from this villager, for concept art and references. The game draws everything in code, so to make a new piece real use the Accessory lab.'),
    F('Style', null, h('select', { onchange: e => { PSTYLE = e.target.value; renderTab(); } }, Object.entries(STYLES).map(([k, s]) => h('option', { value: k, selected: k === PSTYLE }, s.label)))));
  const L = npcPrompts(d, GAME, PSTYLE);
  P.append(h('button', { class: 'gold', onclick: () => copy(L.map(p => '### ' + p.group + ': ' + p.title + '\n' + p.text).join('\n\n'), 'All ' + L.length + ' prompts copied') }, 'Copy all ' + L.length));
  let g = '';
  for (const p of L) {
    if (p.group !== g) { g = p.group; P.append(h('h3', null, g)); }
    P.append(h('div', { class: 'prompt' }, h('div', { class: 'head' }, h('b', null, p.title), h('button', { class: 'small', onclick: () => copy(p.text, p.title + ' copied') }, 'Copy')), h('pre', null, p.text)));
  }
}
/* ---------- the accessory lab: design a new accessory, try it on, save it to accessories/ ---------- */
let LAB = { name: '', slot: 'head', colour: '#7a4ab0', about: '', code: ACC_TEMPLATE.head, file: null };
function tLab(P) {
  const preI = h('pre'), preC = h('pre'), sync = () => { preI.textContent = accImagePrompt(LAB, PSTYLE); preC.textContent = accCodePrompt(LAB, GAME.examples); };
  const upd = (k, v, re) => { LAB[k] = v; if (re) renderTab(); else sync(); };
  sync();
  P.append(h('div', { class: 'hint' }, 'Design a new accessory. 1: describe it. 2: copy the image prompt for reference art, and the Claude prompt for its 3D code. 3: paste the code below and click Try it on. 4: Save to the library, and every villager can wear it.'));
  P.append(h('h3', null, 'Your library'), ACCF.length ? h('div', { class: 'chips' }, ACCF.map(f => h('span', { class: 'chip mine', title: f.err || 'accessories/' + f.file, onclick: () => { if (f.err) return toast(f.err, true); LAB = Object.assign({}, f.a, { file: f.file }); renderTab(); } }, f.a ? f.a.name : f.file))) : h('div', { class: 'hint' }, 'None yet.'),
    h('button', { class: 'small', style: 'margin-top:6px', onclick: () => { LAB = { name: '', slot: 'head', colour: '#7a4ab0', about: '', code: ACC_TEMPLATE.head, file: null }; PREVIEW_ACC = null; renderTab(); refresh(); } }, '+ Start a new one'));
  P.append(h('h3', null, LAB.file ? 'Editing ' + LAB.name : '1. Describe it'),
    F('Name', 'as villagers list it', h('input', { type: 'text', value: LAB.name, placeholder: 'e.g. feathered cap', disabled: !!LAB.file, oninput: e => upd('name', e.target.value.toLowerCase().replace(/[^a-z' -]/g, '')) })),
    F('Where it goes', null, h('select', { onchange: e => { const old = LAB.slot; LAB.slot = e.target.value; if (LAB.code === ACC_TEMPLATE[old]) LAB.code = ACC_TEMPLATE[LAB.slot]; renderTab(); } }, Object.entries(SLOTW).map(([k, v]) => h('option', { value: k, selected: k === LAB.slot }, k + ': ' + v)))),
    F('Main colour', 'villagers can change it', h('input', { type: 'color', value: LAB.colour, oninput: e => upd('colour', e.target.value) }), h('span', { class: 'hint', style: 'margin:0' }, colourName(LAB.colour))),
    F('Description', 'shape, materials, details', h('textarea', { rows: 3, value: LAB.about, placeholder: 'A soft cap with a long red feather swept back on the left side and a gold band', oninput: e => upd('about', e.target.value) })));
  P.append(h('h3', null, '2. Prompts'),
    h('div', { class: 'prompt' }, h('div', { class: 'head' }, h('b', null, 'Image prompt (reference art)'), h('button', { class: 'small', onclick: () => copy(accImagePrompt(LAB, PSTYLE), 'Image prompt copied') }, 'Copy')), preI),
    h('div', { class: 'prompt' }, h('div', { class: 'head' }, h('b', null, 'Claude prompt (the 3D code)'), h('button', { class: 'small', onclick: () => copy(accCodePrompt(LAB, GAME.examples), 'Claude prompt copied') }, 'Copy')), preC));
  const ta = h('textarea', { class: 'code', rows: 10, value: LAB.code, spellcheck: false, oninput: e => { LAB.code = e.target.value; } });
  P.append(h('h3', null, '3. Its code'), h('div', { class: 'hint' }, 'Paste Claude\'s function here (or edit the starter). Try it on shows it on the villager in the preview without saving anything.'), ta,
    h('div', { style: 'display:flex;gap:6px;margin-top:6px' },
      h('button', { onclick: () => tryOn() }, 'Try it on'),
      h('button', { disabled: !PREVIEW_ACC, onclick: () => { PREVIEW_ACC = null; refresh(); renderTab(); } }, 'Take it off'),
      h('button', { class: 'gold', onclick: () => saveAcc() }, LAB.file ? 'Save changes' : '4. Save to the library')));
}
function labName() { return (LAB.name || '').trim(); }
function tryOn(quiet) {
  const n = labName(); if (!n) { toast('Give it a name first', true); return false; }
  if (!LAB.file && GAME.ACC.includes(n) && !ACCF.some(f => f.a && f.a.name === n)) { toast('The game already has an accessory called ' + n, true); return false; }
  try { const faces = E.__nb.tryAcc(n, LAB.slot, LAB.colour, LAB.code); PREVIEW_ACC = n; lastSrc = ''; refresh(true); if (!quiet) toast('Wearing ' + n + ' (' + faces + ' faces)'); return true; }
  catch (e) { toast('The code has a problem: ' + e.message, true); return false; }
}
async function saveAcc() {
  if (!tryOn(true)) return;
  const n = labName(), file = LAB.file || fileName(n);
  try {
    await api('/api/save', { dir: 'accessories', file, src: writeAccessory(Object.assign({}, LAB, { name: n })), isNew: !LAB.file });
    LAB.file = file; toast('Saved accessories/' + file + '. Every villager can wear "' + n + '" now.');
    await reloadAll();
  } catch (e) { toast(e.message, true); }
}
function tCode(P) {
  const lc = cur.m.lookCode;
  P.append(h('h3', null, 'Custom code parts'), h('div', { class: 'hint' }, 'Look parts written as code: extra shapes on the head (extra), on the body (body), in the free hand (off), on the robe hem (hem). They use the same helpers as the Accessory lab. Errors show on the preview.'));
  for (const k of Object.keys(lc)) P.append(h('div', { class: 'card' }, h('div', { class: 'head' }, h('b', null, 'look.' + k), h('button', { class: 'small bad', onclick: () => { if (confirm('Remove look.' + k + '?')) { delete lc[k]; changed(true); } } }, '✕')),
    h('textarea', { class: 'code', rows: Math.min(8, lc[k].split('\n').length + 1), spellcheck: false, value: lc[k], oninput: e => { lc[k] = e.target.value; changed(); } })));
  const free = ['extra', 'body', 'off', 'hem', 'legx'].filter(k => !(k in lc) && !(cur.m.data.look && k in cur.m.data.look));
  if (free.length) P.append(h('div', { class: 'chips' }, free.map(k => h('span', { class: 'chip', onclick: () => { lc[k] = { extra: '(k,L,T0,T1,HY,HR)=>[]', body: '(k,L,T0,T1)=>[]', off: '(k,al)=>[]', hem: '(k,L)=>[]', legx: '(k,L,d)=>[]' }[k]; changed(true); } }, '+ ' + k))));
  P.append(h('h3', null, 'Every look value'), h('div', { class: 'hint' }, 'All the look settings as text (for anything the other tabs don\'t cover). Edit and click Apply.'));
  const ta = h('textarea', { class: 'code', rows: 8, spellcheck: false, value: JSON.stringify(cur.m.data.look || {}, null, 1) });
  P.append(ta, h('button', { onclick: () => { try { const v = JSON.parse(ta.value); if (!v || typeof v !== 'object' || Array.isArray(v)) throw new Error('it must be an object { ... }'); cur.m.data.look = v; changed(true); toast('Applied'); } catch (e) { toast('Not valid: ' + e.message, true); } } }, 'Apply'));
  const src = fileText();
  P.append(h('h3', null, 'The file'), h('div', { class: 'hint' }, cur.isNew ? 'Will be saved as npcs/' + fileName(cur.m.data.name || 'npc') : 'npcs/' + cur.file),
    h('button', { class: 'small', onclick: () => copy(src, 'File copied') }, 'Copy'), h('pre', { class: 'file' }, src));
}

/* ---------- saving ---------- */
async function save() {
  if (!cur) return;
  const d = cur.m.data, p = idProblem();
  if (!d.name) return toast('Give them a name first (Basics tab)', true);
  if (p) { TAB = 'Basics'; renderTabs(); renderTab(); return toast(p, true); }
  if (!d.where) return toast('Pick where they stand (Basics tab)', true);
  if (cur.m.data.quests && !cur.m.data.quests.length) delete cur.m.data.quests;
  const file = cur.isNew ? fileName(d.name) : cur.file;
  try {
    await api('/api/save', { dir: 'npcs', file, src: fileText(), isNew: cur.isNew });
    cur.file = file; cur.isNew = false; cur.saved = fileText();
    await loadFiles(); renderList(); refresh(true);
    toast('Saved npcs/' + file + ' and rebuilt the game. Play test to see them in it.');
  } catch (e) { toast(e.message, true); }
}
async function reloadAll() {
  const keep = cur && { file: cur.file, isNew: cur.isNew, m: cur.m, saved: cur.saved, H: HIST, I: HI };
  await loadEngine(); ICONS.clear(); await loadFiles();
  if (keep) { cur = { file: keep.file, isNew: keep.isNew, m: keep.m, saved: keep.saved }; HIST = keep.H; HI = keep.I; }
  if (PREVIEW_ACC) try { E.__nb.tryAcc(PREVIEW_ACC, LAB.slot, LAB.colour, LAB.code); } catch (e) { PREVIEW_ACC = null; }
  lastSrc = ''; renderList(); renderTab(); refresh(true);
}
function blank() {
  const m = { header: '', code: {}, lookCode: {}, order: [], lookOrder: [], data: {
    id: '', name: 'New villager', role: 'Villager', colour: '#7a8a5a', where: { zone: 0, x: 400, y: 300 }, shape: 0, title: 'NEW VILLAGER',
    look: { top: '#5a7a3a', bot: '#4a3a2a', sk: GAME.SKIN[2], hair: { s: 1, c: GAME.HCOL[2] } }, move: { type: 'stand' }, accessories: [],
    says: { greet: ['Hello there!'], idle: ['Lovely day for it.'] }, chat: ['Welcome to town, traveller.'] } };
  m.data.id = newId(m.data.name); return m;
}
function randomLook() {
  const r = a => a[Math.floor(Math.random() * a.length)], L = cur.m.data.look = cur.m.data.look || {}, C = GAME.OCOL;
  Object.assign(L, { top: r(C), bot: r(C), sk: r(GAME.SKIN), hair: { s: Math.floor(Math.random() * GAME.HAIR.length), c: r(GAME.HCOL.slice(0, 9)) }, fem: Math.random() < .5 ? 1 : undefined });
  for (const k of ['beard', 'cape', 'belt', 'boot', 'arm']) delete L[k];
  if (!L.fem && Math.random() < .35) L.beard = L.hair.c;
  if (Math.random() < .3) L.belt = r(['#3a2614', '#5a3a1e', '#1a1a1a']);
  if (Math.random() < .2) L.cape = r(C);
  if (L.fem === undefined) delete L.fem;
  for (const k of FACE_KEYS) if (k !== 'lip') delete L[k];
  if ((L.head || 'hum') === 'hum' && Math.random() < .7) { const v = (a, b) => Math.round((a + Math.random() * (b - a)) * 100) / 100; Object.assign(L, { nl: v(.6, 1.8), nw: v(.7, 1.5), nc: v(-.4, .8), nk: v(-.3, .8), ew: v(.85, 1.15), mw: v(.8, 1.2), ms: v(-.2, .4) }); if (Math.random() < .5) L.brow = L.hair.c; }
  changed(true);
}

/* ---------- the 3D preview ---------- */
const view = $('#view'), vg = view.getContext('2d'), mini = $('#mini'), mg = mini.getContext('2d');
const VS = { fit: true, yaw: .5, pitch: 26, zoom: 9, pose: 'idle', spin: false, outline: true, labels: true, bg: 0 };
const BGS = [['#4a6a32', '#3d5a2a'], ['#6a6660', '#5a5650'], ['#2a2030', '#1a1420'], ['#d8d0c0', '#c8c0b0']];
const FACE_CACHE = new Map();
function poseNow(t) { return VS.pose === 'walk' ? { w: (t / 110) % (Math.PI * 2) } : VS.pose === 'attack' ? { at: 1 } : VS.pose === 'pick' ? { pk: 1 } : {}; }
function project(faces, yaw, pitch, k) {
  const c = Math.cos(yaw), s = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), LT = GAME.LT3, out = [];
  for (const f of faces) {
    const v = f.p.map(([x, y, z]) => { const X = x * c + z * s, Z = -x * s + z * c; return [X, y * cp - Z * sp, Z * cp + y * sp]; });
    const a = [v[1][0] - v[0][0], v[1][1] - v[0][1], v[1][2] - v[0][2]], b = [v[2][0] - v[0][0], v[2][1] - v[0][1], v[2][2] - v[0][2]];
    const n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], ml = Math.hypot(...n) || 1;
    if (n[2] / ml <= .001) continue;
    let dz = 0; for (const q of v) dz += q[2];
    out.push({ v: v.map(q => [q[0] * k, -q[1] * k]), d: dz / v.length, l: (n[0] * LT[0] + n[1] * LT[1] + n[2] * LT[2]) / ml, c: f.c, e: f.e });
  }
  return out.sort((a, b) => a.d - b.d);
}
const RGB = {};
const rgb = c => RGB[c] || (RGB[c] = c[0] === '#' ? [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)] : (c.match(/[\d.]+/g) || [128, 128, 128]).slice(0, 3).map(Number));
let off = document.createElement('canvas'), sil = document.createElement('canvas');
function drawFig(g, faces, cx, cy, ow) {
  const W = g.canvas.width, H = g.canvas.height;
  if (off.width !== W || off.height !== H) { off.width = sil.width = W; off.height = sil.height = H; }
  const o = off.getContext('2d'); o.clearRect(0, 0, W, H);
  for (const f of faces) {
    const [r, gg, b] = rgb(f.c), q = f.e ? 1 : .5 + .62 * Math.max(0, f.l), col = 'rgb(' + Math.min(255, r * q | 0) + ',' + Math.min(255, gg * q | 0) + ',' + Math.min(255, b * q | 0) + ')';
    o.fillStyle = o.strokeStyle = col; o.lineWidth = .8; o.lineJoin = 'round'; o.beginPath(); f.v.forEach(([x, y], i) => i ? o.lineTo(x + cx, y + cy) : o.moveTo(x + cx, y + cy)); o.closePath(); o.fill(); o.stroke();
  }
  if (ow > 0) {
    const s = sil.getContext('2d'); s.clearRect(0, 0, W, H); s.globalCompositeOperation = 'source-over'; s.drawImage(off, 0, 0); s.globalCompositeOperation = 'source-in'; s.fillStyle = 'rgba(18,10,4,.92)'; s.fillRect(0, 0, W, H); s.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 8; i++) g.drawImage(sil, Math.cos(i * Math.PI / 4) * ow, Math.sin(i * Math.PI / 4) * ow);
  }
  g.drawImage(off, 0, 0);
}
function bubble(g, text, x, y, k) {
  const words = text.split(/\s+/), L = []; let line = '';
  for (const w of words) { if ((line + ' ' + w).trim().length > 30 && line) { L.push(line); line = w; } else line = (line + ' ' + w).trim(); }
  if (line) L.push(line);
  g.font = Math.round(11 * k) + 'px "Courier New", monospace'; const lh = 13 * k, w = Math.max(...L.map(l => g.measureText(l).width)) + 14 * k, hgt = L.length * lh + 10 * k;
  g.fillStyle = '#fffbe8'; g.strokeStyle = '#2a1a10'; g.lineWidth = 2; g.beginPath(); g.roundRect(x - w / 2, y - hgt, w, hgt, 6 * k); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(x - 6 * k, y - 1); g.lineTo(x, y + 8 * k); g.lineTo(x + 6 * k, y - 1); g.fill(); g.stroke();
  g.fillStyle = '#2a1a10'; g.textAlign = 'center'; L.forEach((l, i) => g.fillText(l, x, y - hgt + 6 * k + (i + .8) * lh)); g.textAlign = 'left';
}
let lastT = 0;
function frame(t) {
  requestAnimationFrame(frame);
  const W = view.clientWidth * devicePixelRatio | 0, H = view.clientHeight * devicePixelRatio | 0;
  if (!W || !H) return;
  if (view.width !== W || view.height !== H) { view.width = W; view.height = H; }
  if (VS.spin) VS.yaw += (t - lastT) / 1600; lastT = t;
  if (VS.fit) VS.zoom = Math.max(4, Math.min(16, view.clientHeight / 100)); /* the whole figure and its name fit, until you scroll (double-click to fit again) */
  const g = vg, [b1, b2] = BGS[VS.bg], dpr = devicePixelRatio;
  const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, b2); grd.addColorStop(1, b1); g.fillStyle = grd; g.fillRect(0, 0, W, H);
  if (!S3) return;
  const k = VS.zoom * dpr, cx = W / 2, cy = H * .5 + 16 * k, pitch = VS.pitch * Math.PI / 180, sp = Math.sin(pitch);
  /* ground tiles, squashed like the game's ground */
  g.save(); g.translate(cx, cy); g.scale(1, sp); g.rotate(-VS.yaw);
  g.strokeStyle = '#00000022'; g.lineWidth = 1 / sp; const step = 8 * k;
  for (let i = -6; i <= 6; i++) { g.beginPath(); g.moveTo(i * step, -6 * step); g.lineTo(i * step, 6 * step); g.stroke(); g.beginPath(); g.moveTo(-6 * step, i * step); g.lineTo(6 * step, i * step); g.stroke(); }
  g.restore();
  g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(cx, cy, 8 * k * 1.1, 8 * k * 1.1 * sp, 0, 0, 7); g.fill();
  const po = poseNow(t), key = VS.pose === 'walk' ? null : VS.pose;
  let faces;
  try { faces = key && FACE_CACHE.get(key) || E.__nb.faces(S3, po); if (key) FACE_CACHE.set(key, faces); } catch (e) { return; }
  drawFig(g, project(faces, VS.yaw, pitch, k), cx, cy, VS.outline ? Math.max(1.2, k * .12) : 0);
  const d = cur && cur.m.data, top = (S3.h || 1) * (S3.hs ? 34 : 30) * k * (Math.cos(pitch) * .9 + .1);
  if (VS.labels && d) {
    g.textAlign = 'center'; g.font = 'bold ' + Math.round(4.5 * k) + 'px "Courier New", monospace'; g.lineWidth = 3; g.strokeStyle = '#000';
    g.strokeText(d.name || '', cx, cy - top - 11 * k); g.fillStyle = '#ff0'; g.fillText(d.name || '', cx, cy - top - 11 * k);
    g.font = Math.round(3.6 * k) + 'px "Courier New", monospace'; g.strokeText(d.role || '', cx, cy - top - 6.5 * k); g.fillStyle = '#fff'; g.fillText(d.role || '', cx, cy - top - 6.5 * k); g.textAlign = 'left';
  }
  if (BUBBLE) bubble(g, BUBBLE, cx, cy - top - (VS.labels ? 17 : 6) * k, Math.max(1, k / 4.5));
  /* the game's own picture of them, at the game's camera angle and size */
  if (!frame.mt || t - frame.mt > 120) {
    frame.mt = t; mg.fillStyle = '#3d5a2a'; mg.fillRect(0, 0, 150, 150);
    try { const p = E.__nb.pic(S3, po, VS.yaw, 2); if (p && p.cv) { mg.fillStyle = 'rgba(0,0,0,.3)'; mg.beginPath(); mg.ellipse(75, 120, 16, 16 * .59, 0, 0, 7); mg.fill(); mg.drawImage(p.cv, 75 - p.ax, 120 - p.ay); } } catch (e) { }
  }
}
/* dragging and zooming */
let drag = null;
view.addEventListener('mousedown', e => { drag = { x: e.clientX, y: e.clientY, yaw: VS.yaw, pitch: VS.pitch }; VS.spin = false; $('#spin').classList.remove('on'); });
addEventListener('mousemove', e => { if (!drag) return; VS.yaw = drag.yaw + (e.clientX - drag.x) / 120; VS.pitch = Math.max(0, Math.min(80, drag.pitch + (e.clientY - drag.y) / 4)); });
addEventListener('mouseup', () => { drag = null; });
view.addEventListener('dblclick', () => { VS.fit = true; });
view.addEventListener('wheel', e => { e.preventDefault(); VS.fit = false; VS.zoom = Math.max(2.5, Math.min(24, VS.zoom * (e.deltaY < 0 ? 1.1 : .9))); }, { passive: false });
for (const b of document.querySelectorAll('[data-pose]')) b.onclick = () => { VS.pose = b.dataset.pose; for (const x of document.querySelectorAll('[data-pose]')) x.classList.toggle('on', x === b); };
for (const b of document.querySelectorAll('[data-yaw]')) b.onclick = () => { VS.yaw = +b.dataset.yaw; VS.spin = false; $('#spin').classList.remove('on'); };
$('#spin').onclick = () => { VS.spin = !VS.spin; $('#spin').classList.toggle('on', VS.spin); };
$('#outline').onclick = () => { VS.outline = !VS.outline; $('#outline').classList.toggle('on', VS.outline); };
$('#labels').onclick = () => { VS.labels = !VS.labels; $('#labels').classList.toggle('on', VS.labels); };
$('#bgbtn').onclick = () => { VS.bg = (VS.bg + 1) % BGS.length; };

/* ---------- buttons and keys ---------- */
$('#save').onclick = save;
$('#push').onclick = async () => {
  if (!cur) return;
  if (cur.isNew || isDirty()) return toast('Save first: Push sends the saved file', true);
  const d = cur.m.data, place = d.where ? GAME.ZONES[d.where.zone] || 'zone ' + d.where.zone : '';
  if (!confirm('Push ' + (d.name || cur.file) + ' (npcs/' + cur.file + ') to main on GitHub?\n\nIt runs the game\'s tests first (about 2 minutes), adds a change-log line, then pushes. The live arcade only changes at the next release.')) return;
  const b = $('#push'); b.disabled = true; b.textContent = 'Pushing…'; toast('Running the game\'s tests, then pushing (about 2 minutes)…');
  try { const r = await api('/api/push', { file: cur.file, name: d.name, role: d.role, place }); toast('Pushed to main: ' + r.line + ' Ask G to post it in #change-log.'); console.log(r.url); }
  catch (e) { toast(e.message, true); }
  finally { b.disabled = false; b.textContent = 'Push'; }
};
$('#play').onclick = () => { if (isDirty() && !confirm('Play test uses the saved files, and your latest changes are not saved yet. Play anyway?')) return; window.open('/play', 'gfplay', 'width=1280,height=760'); };
$('#undo').onclick = () => goHist(-1);
$('#redo').onclick = () => goHist(1);
$('#search').oninput = renderList;
$('#new').onclick = () => { if (!guard()) return; open({ file: null, m: blank() }, true); TAB = 'Basics'; renderTabs(); renderTab(); };
$('#dup').onclick = () => {
  if (!cur || !guard()) return; const m = clone(cur.m); m.header = ''; m.data.name = (m.data.name || 'Villager') + ' (copy)'; m.data.id = newId(m.data.name); m.data.title = (m.data.name).toUpperCase();
  if (m.data.where) m.data.where.x += 40; delete m.data.shop; delete m.data.quests; open({ file: null, m }, true);
};
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); save(); }
  else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !/TEXTAREA|INPUT/.test(document.activeElement.tagName)) { e.preventDefault(); goHist(e.shiftKey ? 1 : -1); }
  else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y' && !/TEXTAREA|INPUT/.test(document.activeElement.tagName)) { e.preventDefault(); goHist(1); }
});
addEventListener('beforeunload', e => { if (isDirty()) { e.preventDefault(); e.returnValue = ''; } });
setInterval(() => fetch('/api/ping').catch(() => { }), 10000); fetch('/api/ping').catch(() => { });

/* ---------- start ---------- */
(async () => {
  renderTabs();
  try { await loadEngine(); await loadFiles(); }
  catch (e) { $('#curname').textContent = 'The game did not load'; $('#err').textContent = e.message; $('#err').style.display = 'block'; return; }
  const extra = h('button', { title: 'Random clothes, skin and hair', onclick: () => cur && randomLook() }, 'Random look');
  $('#viewtools').append(h('div', { class: 'grp' }, h('span', null, 'Try'), extra));
  const first = FILES.find(f => f.m);
  if (first) open(first); else open({ file: null, m: blank() }, true);
  requestAnimationFrame(frame);
})();
