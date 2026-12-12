/* NPC Builder: prompts for AI image tools (concept art, clothing and accessory references, icons) and for Claude
   (turning a design into a real in-game accessory, writing lines, building a quest). Everything is made from the NPC
   being edited, so the prompts always match it. */

/* ---- colours in words ---- */
const NAMED = [
  ['black', '#101010'], ['charcoal', '#36363c'], ['slate grey', '#5a6070'], ['grey', '#8a8a8a'], ['silver', '#c0c4cc'], ['white', '#f2f2f2'], ['ivory', '#eee2c8'],
  ['cream', '#f0e6c8'], ['beige', '#d8c8a0'], ['tan', '#c8a070'], ['khaki', '#a89868'], ['brown', '#7a4e2a'], ['dark brown', '#3e2614'], ['chestnut', '#8a3a1a'], ['rust', '#a8501e'],
  ['orange', '#e07020'], ['amber', '#e8a020'], ['gold', '#e8c040'], ['mustard', '#c8a030'], ['yellow', '#f0e040'], ['olive', '#6a7030'], ['moss green', '#5a7a3a'],
  ['forest green', '#2e5a2e'], ['green', '#3a9a40'], ['lime', '#90d040'], ['teal', '#2a8a8a'], ['turquoise', '#40c0c0'], ['sky blue', '#80b8e8'], ['blue', '#2c5fa8'],
  ['navy', '#1e2a5a'], ['royal blue', '#3a5ad0'], ['indigo', '#4a3a8a'], ['purple', '#7a4ab0'], ['violet', '#a070e0'], ['plum', '#6a2a5a'], ['magenta', '#c05090'],
  ['pink', '#e070b0'], ['rose', '#d07080'], ['crimson', '#a82030'], ['red', '#c03030'], ['maroon', '#5a1a1a'], ['wine red', '#7a2020'], ['steel', '#9aa0b0'], ['bronze', '#a87838'], ['copper', '#b86a40'],
];
const rgb = h => { const m = /^#?([0-9a-f]{6})$/i.exec(String(h || '')); if (!m) return null; const n = parseInt(m[1], 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
export function colourName(h) {
  const c = rgb(h); if (!c) return String(h || '');
  let best = null, bd = 1e9;
  for (const [n, x] of NAMED) { const d = rgb(x), e = (c[0] - d[0]) ** 2 * 2 + (c[1] - d[1]) ** 2 * 4 + (c[2] - d[2]) ** 2 * 3; if (e < bd) { bd = e; best = n; } }
  return best;
}
const SKINW = ['pale', 'fair', 'light', 'lightly tanned', 'tanned'];
const HAIRW = ['bald head', 'short hair', 'spiky hair', 'long hair', 'a ponytail', 'a mohawk', 'hair in a bun', 'braided hair'];
const HEADW = { hum: 'human', gob: 'goblin', pig: 'orc with a pig-like snout and tusks', jackal: 'jackal-headed', drake: 'dragon-headed (draconic)', skull: 'skeletal', block: 'golem with a blocky head', void: 'shadowy, faceless' };
const WPW = { sword: 'a sword', gsword: 'a greatsword', dagger: 'a dagger', club: 'a spiked club', spear: 'a spear', staff: 'a magic staff with a glowing orb', wand: 'a wand', hammer: "a smith's hammer", axe: 'an axe', pick: 'a pickaxe', rod: 'a fishing rod', cleaver: 'a cleaver', bow: 'a longbow', fist: 'bare fists',
  mace: 'a flanged mace', halberd: 'a halberd', pitchfork: 'a pitchfork', scythe: 'a scythe', hoe: 'a garden hoe', rake: 'a wooden rake', shovel: 'a shovel', sickle: 'a sickle', broom: 'a straw broom',
  crook: "a shepherd's crook", crozier: "a bishop's golden crozier", torch: 'a burning torch', 'walking stick': 'a walking stick', ladle: 'a ladle', 'rolling pin': 'a rolling pin', tongs: "a smith's tongs holding hot metal", saw: 'a hand saw' };
const SHAPEW = ['', 'chibi, big head and short legs', 'tall and heroic', 'bold cartoon proportions', 'small and compact'];

export const STYLES = {
  game: { label: 'Game look (low-poly 3D)', text: 'low-poly 3D game asset, chunky faceted shapes, flat shading with one soft light from the top left, simple blocky proportions, earthy medieval fantasy palette, thin dark outline, three-quarter top-down view, plain neutral grey background, centred, no text' },
  sheet: { label: 'Concept sheet', text: 'fantasy RPG concept art design sheet, clean line art with flat colours, full body, front, side and back views side by side, white background, no text' },
  pixel: { label: 'Pixel art', text: 'pixel art, 64x64 sprite, top-down RPG, limited earthy palette, crisp dark outline, transparent background, no anti-aliasing, no text' },
  painted: { label: 'Painted portrait', text: 'painterly fantasy character portrait, head and shoulders, warm tavern lighting, soft brush strokes, storybook illustration, dark simple background, no text' },
};
export const NEGATIVE = 'text, letters, watermark, signature, logo, photo, photorealistic, extra limbs, extra fingers, cropped, busy background, modern clothing';

/* the NPC in words */
export function describe(d, G) {
  const L = d.look || {}, w = [];
  const hd = L.head || 'hum', fem = !!L.fem;
  const sk = L.sk ? (G.SKIN.indexOf(L.sk) >= 0 && hd === 'hum' ? SKINW[G.SKIN.indexOf(L.sk)] : colourName(L.sk)) : 'light';
  let body = [];
  if (d.shape != null && SHAPEW[d.shape]) body.push(SHAPEW[d.shape]);
  const sz = (k, big, small, t = .12) => { const v = L[k]; if (v > 1 + t) body.push(big); else if (v && v < 1 - t) body.push(small); };
  sz('h', 'tall', 'short'); sz('shw', 'broad-shouldered', 'narrow-shouldered'); sz('hip', 'wide-hipped', 'slim-hipped'); sz('th', 'stocky', 'slender'); sz('lg', 'long-legged', 'short-legged'); sz('ath', 'muscular arms', 'thin arms', .2);
  if (L.belly) body.push('a round belly');
  w.push('a ' + (body.length ? body.join(', ') + ' ' : '') + (fem ? 'female ' : 'male ') + (HEADW[hd] || 'human') + ' ' + (d.role ? d.role.toLowerCase() : 'villager') + (d.name ? ' named ' + d.name : ''));
  w.push(sk + (hd === 'hum' ? ' skin' : ' skin colour'));
  if (L.hair && L.hair.s != null) w.push(L.hair.s === 0 ? 'a bald head' : colourName(L.hair.c) + ' ' + HAIRW[L.hair.s]);
  if (L.beard) w.push('a ' + (L.bl > 1.3 ? 'long ' : L.bl && L.bl < .8 ? 'short ' : '') + colourName(L.beard) + ' ' + (['pointed beard', 'full beard', 'goatee', 'pair of mutton-chop sideburns', 'braided beard', 'stubble'][L.bst || 0]));
  if (L.ears === 'elf') w.push('pointed elf ears'); else if (L.ears === 'big') w.push('big ears');
  const nose = [];
  if (L.nl > 1.8 || L.nsz > 1.4) nose.push('very long'); else if (L.nl > 1.25) nose.push('long'); else if (L.nl && L.nl < .75) nose.push('short');
  if (L.nw > 1.4) nose.push('broad'); else if (L.nw && L.nw < .75) nose.push('thin');
  if (L.nk > .5) nose.push('hooked'); else if (L.nk < -.3) nose.push('upturned'); if (L.nc > .5) nose.push('roman'); else if (L.nc < -.4) nose.push('snub'); if (L.nt > .7) nose.push('bulbous');
  if (nose.length) w.push('a ' + nose.join(', ') + ' nose');
  if (L.ms > .3) w.push('a warm smile'); else if (L.ms < -.3) w.push('a frown'); if (L.bra > .25) w.push('a stern furrowed brow'); else if (L.bra < -.25) w.push('worried eyebrows');
  if (L.chin > .6) w.push('a strong jutting chin'); else if (L.chin < -.5) w.push('a weak chin'); if (L.jw > 1.2) w.push('a square jaw'); if (L.blush) w.push('rosy cheeks'); if (L.er > .25) w.push('narrow cat-like eyes');
  if (L.hun > .15) w.push('a hunched, stooping posture'); else if (L.hun < -.12) w.push('a proud, leaning-back posture'); if (L.hnd > 1.3) w.push('big hands');
  if (L.eye && L.eye !== '#2a1a10') w.push((L.eg ? 'glowing ' : '') + colourName(L.eye) + ' eyes');
  const wear = [];
  if (L.robe) wear.push('a ' + colourName(L.robe) + ' robe' + (L.trim ? ' with ' + colourName(L.trim) + ' trim' : ''));
  if (L.top) wear.push('a ' + colourName(L.top) + ' tunic' + (L.arm && L.arm !== L.top ? ' with ' + colourName(L.arm) + ' sleeves' : ''));
  if (L.bot && !L.robe) wear.push(colourName(L.bot) + ' trousers');
  if (!L.robe) wear.push(colourName(L.boot || '#3a2614') + ' boots');
  if (L.belt) wear.push('a ' + colourName(L.belt) + ' belt');
  if (L.glove) wear.push(colourName(L.glove) + ' gloves');
  if (L.cape) wear.push('a ' + colourName(L.cape) + ' cape with gold clasps');
  if (L.hood) wear.push('a ' + colourName(L.hood) + ' hood');
  if (L.helm) wear.push('a ' + colourName(L.helm.c) + ' helmet' + (L.helm.vis ? ' with a visor' : '') + (L.helm.horn ? ' with horns' : '') + (L.helm.boss ? ' with a crest' : ''));
  if (L.hat) wear.push('a tall ' + colourName(L.hat.c) + ' pointed hat');
  if (L.crown) wear.push('a gold crown with a red jewel');
  for (const a of d.accessories || []) { const p = String(a).trim().split(/\s+/), c = p[p.length - 1][0] === '#' ? colourName(p.pop()) + ' ' : '', n = p.join(' '), many = /[^su]s$/.test(n) || ['flour', 'soot', 'firewood', 'chainmail', 'war paint'].includes(n); wear.push((many ? '' : 'a ') + c + n); }
  if (wear.length) w.push('wearing ' + wear.join(', '));
  if (L.wp) w.push('holding ' + (L.wc && L.wp !== 'bow' ? colourName(L.wc) + ' ' : '') + (WPW[L.wp] || L.wp).replace(/^an? /, m => m));
  return w.join('; ');
}

/* every prompt for one NPC: [{group, title, text}] */
export function npcPrompts(d, G, style = 'game') {
  const S = STYLES[style] || STYLES.game, L = d.look || {}, out = [], who = describe(d, G);
  const mood = d.about && d.about.personality ? ' Personality: ' + d.about.personality.replace(/\s+/g, ' ').trim() + '.' : '';
  const add = (group, title, text) => out.push({ group, title, text: text + '\n\nStyle: ' + S.text + '\nAvoid: ' + NEGATIVE });
  add('Character', 'Full character', 'Full-body character design of ' + who + '.' + mood + ' Standing in a relaxed idle pose.');
  add('Character', 'Turnaround sheet', 'Character turnaround reference of ' + who + '. Front, three-quarter, side and back views in a row, same scale, relaxed standing pose (not a T-pose).');
  add('Character', 'Dialogue portrait', 'Head and shoulders portrait of ' + who + ', looking at the viewer with an expression that fits their role.' + mood);
  add('Character', 'Expression sheet', 'Expression sheet of the face of ' + who + ': neutral, happy, angry, surprised, sad, thinking. Six heads in a grid.');
  const piece = (title, what) => add('Clothing', title, 'A single ' + what + ' for ' + (d.name || 'a villager') + ' (' + (d.role || 'villager') + '), shown on its own, front and back view, as a game clothing asset.');
  if (L.top) piece('Tunic / shirt', colourName(L.top) + ' medieval tunic' + (L.arm && L.arm !== L.top ? ' with ' + colourName(L.arm) + ' sleeves' : ''));
  if (L.robe) piece('Robe', 'long ' + colourName(L.robe) + ' robe' + (L.trim ? ' with ' + colourName(L.trim) + ' trim at the hem' : ''));
  if (L.bot && !L.robe) piece('Trousers', 'pair of ' + colourName(L.bot) + ' medieval trousers');
  if (!L.robe) piece('Boots', 'pair of ' + colourName(L.boot || '#3a2614') + ' leather boots');
  if (L.belt) piece('Belt', colourName(L.belt) + ' leather belt with a simple buckle');
  if (L.glove) piece('Gloves', 'pair of ' + colourName(L.glove) + ' gloves');
  if (L.cape) piece('Cape', colourName(L.cape) + ' cape that reaches the ankles, with two gold clasps');
  if (L.hood) piece('Hood', colourName(L.hood) + ' cloth hood');
  if (L.helm) piece('Helmet', colourName(L.helm.c) + ' metal helmet with a nose guard' + (L.helm.vis ? ' and a visor slit' : '') + (L.helm.horn ? ' and two horns' : '') + (L.helm.boss ? ' and a gold crest' : ''));
  if (L.hat) piece('Hat', 'tall pointed ' + colourName(L.hat.c) + ' hat' + (L.hat.band ? ' with a ' + colourName(L.hat.band) + ' band' : ''));
  if (L.crown) piece('Crown', 'gold crown with six points and a red jewel');
  for (const a of d.accessories || []) {
    const p = String(a).trim().split(/\s+/), c = p[p.length - 1][0] === '#' ? colourName(p.pop()) + ' ' : '';
    add('Accessories', p.join(' '), 'A single ' + c + p.join(' ') + ' accessory for ' + (d.name || 'a villager') + ' (' + (d.role || 'villager') + '), shown on its own from the front and side, as a game asset.');
  }
  if (L.wp) add('Accessories', 'Held: ' + L.wp, 'A single ' + (WPW[L.wp] || L.wp).replace(/^an? /, '') + (L.wc ? ' in ' + colourName(L.wc) : '') + ', the one ' + (d.name || 'this villager') + ' carries, shown on its own, side view, as a game item asset.');
  for (const s of (d.shop && d.shop.sells) || []) {
    const id = String(s).trim().split(/\s+/)[0], it = (G.items || []).find(x => x[0] === id);
    if (it) add('Shop icons', it[1], 'Inventory icon of ' + it[1].toLowerCase() + ', one object, centred, readable at 44 x 44 pixels, chunky shapes, sold by ' + (d.name || 'a merchant') + '.');
  }
  return out;
}

/* ---- the accessory lab ---- */
export const SLOTW = { head: 'worn on the head (a hat, hood, helmet, hair piece)', face: 'worn on the face (glasses, mask, scar, beard piece)', body: 'worn on the body (an apron, scarf, necklace, belt, bag)', hand: 'held in the free hand (a lantern, book, mug, tool)' };
export function accImagePrompt(a, style = 'game') {
  const S = STYLES[style] || STYLES.game;
  return 'A single ' + colourName(a.colour) + ' ' + (a.name || 'accessory') + ', ' + SLOTW[a.slot] + '. ' + (a.about || '') +
    '\nShown on its own, front, side and back views, as a game accessory asset for a medieval fantasy RPG.\n\nStyle: ' + S.text + '\nAvoid: ' + NEGATIVE;
}
/* the prompt to give Claude: turn the design into make: c => ... for accessories/<name>.js */
export function accCodePrompt(a, examples) {
  const hand = a.slot === 'hand';
  return `Write the 3D model code for a new accessory in my game Goblin Fields (the xXBONDXx/goblin-fields repo).

THE ACCESSORY
Name: ${a.name || '(name)'}
Slot: ${a.slot}: ${SLOTW[a.slot]}
Main colour: ${a.colour} (${colourName(a.colour)}); the function gets it as c, and an NPC can swap it
Design: ${a.about || '(describe it here)'}

WHAT TO WRITE
One JavaScript arrow function, the "make" of an accessories/ file:
  ${hand ? 'c => (k, al) => [...faces]' : 'c => (k, L, T0, T1, HY, HR) => [...faces]'}
Reply with only that function, no explanation.

HOW THE FIGURE IS BUILT (units are world pixels; y is up, +z is the front the face looks at, x is left/right)
${hand ? `- The function draws in the hand's own space. The arm hangs down: the hand is at y = -al - 1 (al is about 9).
- Put the object around (0, -al - 1, 0) to (0, -al - 6, 2); +z points away from the body, forwards.` : `- The feet are at y = 0. L (about 12) is the leg height, T0 (about 11) the waist, T1 (about 21) the shoulders.
- The torso is about 11 wide (x -5.6 to 5.6) and 6 deep (z -3 to 3); its front is at z = 3.
- The head is a ball: centre (0, HY, 0) with HY about 27, radius HR about 5.4. Eyes are at about y = HY, z = HR * 0.86.
- Size head things from HY and HR (not fixed numbers) so they fit big-headed and small-headed people.`}
- k is the figure's bulk (usually 1).

THE SHAPE HELPERS (each returns a list of faces; join lists with [].concat(a, b, ...))
- box3(x0, y0, z0, x1, y1, z1, colour, glow): a box between two corners. glow = 1 makes it unlit (it shines).
- sph3(x, y, z, r, colour, {sx, sy, sz, n, m, e}): a ball; sx/sy/sz squash it; n/m = detail (keep 6-10 / 4-7); e: 1 glows.
- lat3(x, y, z, r1, r2, h, n, colour, {sx, sz, a0}): a tube standing up from y to y + h, radius r1 at the bottom and r2 at the top (r2 = 0 is a cone); n sides.
- pri3(x0, y0, z0, x1, z1, h, colour): a roof shape, ridge along x.
- grp3({x, y, z, rx, ry, rz, k}, ...lists): moves, turns (radians) and scales a group of parts around 0, 0, 0.
- shade(colour, amount): a lighter (+) or darker (-) version of a colour, e.g. shade(c, -30) for a trim.

RULES
- Use only those helpers, numbers and Math: nothing else from the game.
- Keep it small: under about 80 faces (a box is 6, a ball with n: 8, m: 5 is 40).
- Use c for the main colour; other colours as '#rrggbb' strings.
- The game draws it low-poly and flat-shaded with a dark outline: chunky shapes read best.

TWO ACCESSORIES ALREADY IN THE GAME, FOR STYLE
${examples || ''}`;
}
export const ACC_TEMPLATE = {
  head: "c=>(k,L,T0,T1,HY,HR)=>[].concat(\n  lat3(0,HY+HR*.45,0,HR*1.5,HR*1.45,.8,12,shade(c,-25)), /* brim */\n  lat3(0,HY+HR*.5,0,HR*.98,HR*.8,5,12,c) /* crown */\n)",
  face: "c=>(k,L,T0,T1,HY,HR)=>[].concat(\n  box3(-HR*.7,HY-1.4,HR*.85,HR*.7,HY+1.6,HR*.85+.6,c) /* a mask over the eyes */\n)",
  body: "c=>(k,L,T0,T1)=>[].concat(\n  box3(-4.6,T0+1,3,4.6,T1-1.5,3.6,c), /* a tabard on the chest */\n  box3(-1,T0+5,3.6,1,T0+7,3.9,'#e8c040') /* a badge */\n)",
  hand: "c=>(k,al)=>grp3({y:-al-1,z:2},\n  box3(-1.6,-4,-1.6,1.6,0,1.6,c), /* the object */\n  box3(-.3,0,-.3,.3,2,.3,'#2a2a2a') /* its handle */\n)",
};

/* ---- lines ---- */
export function linesPrompt(d) {
  const a = d.about || {};
  return `Write speech lines for ${d.name || 'a villager'}, the ${(d.role || 'villager').toLowerCase()} in my game Goblin Fields (a medieval fantasy wave-survival RPG with skills, dungeons, bosses and a town).
${a.personality ? 'Personality: ' + a.personality + '\n' : ''}${a.voice ? 'How they talk: ' + a.voice + '\n' : ''}${a.backstory ? 'Backstory: ' + a.backstory + '\n' : ''}${a.likes ? 'Likes: ' + a.likes + '\n' : ''}${a.dislikes ? 'Dislikes: ' + a.dislikes + '\n' : ''}${d.shop && d.shop.sells && d.shop.sells.length ? 'They run a shop.\n' : ''}
Reply with only JSON in this shape:
{"greet": [2-3 lines when the player walks up], "idle": [6-8 lines they mutter now and then], "night": [1-2 lines at night], "levelUp": [1 line when the player levels up], "lowHp": [1 line when the player is badly hurt], "taskDone": [1 line when the player finishes a slayer task], "chat": [3-5 longer lines, one per click of the Chat button, that tell the player who they are and what they do]}

Rules: bubbles (everything but chat) under 40 letters each; chat lines under 120 letters; plain British English, no emoji, no modern slang; keep it friendly and a bit funny.`;
}

/* ---- quests ---- */
const STEPW = { talk: 'Talk to', kill: 'Defeat', collect: 'Collect', deliver: 'Bring', reach: 'Go to', skill: 'Reach', craft: 'Make', escort: 'Escort', custom: '' };
export const STEP_TYPES = Object.keys(STEPW);
export function stepText(s) {
  return ((STEPW[s.do] || '') + ' ' + (s.count > 1 ? s.count + ' x ' : '') + (s.what || '') + (s.where ? ' (' + s.where + ')' : '')).trim();
}
export function questDoc(q, d) {
  const r = q.rewards || {}, n = q.needs || {};
  const L = ['## ' + (q.name || 'Untitled quest'), '',
    '- **Given by:** ' + (d.name || '?') + ' (' + (d.role || 'villager') + ', NPC id `' + (d.id || '?') + '`)',
    '- **Kind:** ' + (q.kind || 'side') + (q.repeat ? ', repeatable' : ''),
    n.level || n.skills || n.quests ? '- **Needs:** ' + [n.level ? 'combat level ' + n.level : '', n.skills, n.quests ? 'finished: ' + n.quests : ''].filter(Boolean).join('; ') : null,
    '', q.summary || '', '', '### Steps', ...(q.steps || []).map((s, i) => (i + 1) + '. ' + stepText(s) + (s.say ? '  \n   *' + s.say + '*' : '') + (s.hint ? '  \n   Hint: ' + s.hint : '')),
    '', '### What they say',
    q.offer ? '- **Offering it:** "' + q.offer + '"' : null, q.accept ? '- **When you accept:** "' + q.accept + '"' : null,
    q.remind ? '- **While you work on it:** "' + q.remind + '"' : null, q.done ? '- **When you finish:** "' + q.done + '"' : null,
    '', '### Rewards', r.coins ? '- ' + Number(r.coins).toLocaleString('en-GB') + ' coins' : null, r.xp ? '- XP: ' + r.xp : null,
    ...(r.items || []).map(i => '- Item: `' + i + '`'), r.other ? '- ' + r.other : null,
    q.next ? '\n**Leads to:** ' + q.next : null, q.notes ? '\n**Notes:** ' + q.notes : null];
  return L.filter(x => x !== null).join('\n').replace(/\n{3,}/g, '\n\n') + '\n';
}
export function questPrompt(q, d, file) {
  return `Please build this quest into Goblin Fields. It is planned in ${file || 'npcs/<file>.js'} under quests (the quest called "${q.name}"), made with the NPC Builder; the game doesn't run quests from NPC files yet.

Follow CLAUDE.md: ask me up to 5 short multiple-choice questions first if anything changes how the game plays, keep it working solo and online (rewards guarded like the slayer tasks), save progress in G (add any new field to newG()), add a check to tests/smoke.js, and write the changelog entry in player language.

${questDoc(q, d)}`;
}
