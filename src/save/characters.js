/* ================= characters and cloud saves =================
   Up to 3 characters. Each is its own named save, `char.<id>`, that follows the player's Side Quest account to every
   device (the arcade's named saves: docs/cloud-saves.md section 3 in the arcade repo). In this browser each one is
   gf.char.<id> = { data, sq, at, summary } (data and sq in one write), listed in gf.chars. gf.settings holds the sound
   switch, and gf.online which character is playing online on this device (so a reload comes back as it).
   The old single save (gf3, or gf2 before it) becomes character 1 the first time; it is left as it was and never
   written again. Without the arcade's kit (SV null) everything works the same, in this browser only. */
const MAXCH=3,CHK='gf.char.',CHL='gf.chars';
let CH=null; /* the open character's id; null on the title screen */
const lsGet=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const lsDel=k=>{try{localStorage.removeItem(k)}catch(e){}};
const SET=Object.assign({bub:1,mm:1,mms:1,lo:0,chs:0,chh:0,chl:100,chz:1,gopop:1,mute:0,roll:0,vol:1,shake:1,nums:1,xpp:1,kb:{},mus:1,mvol:.6},lsGet('gf.settings')||{});if(!SET.kb||typeof SET.kb!=='object')SET.kb={};if(!SET.lb||typeof SET.lb!=='object'||Array.isArray(SET.lb))SET.lb={};
function saveSettings(){lsSet('gf.settings',{ack:SET.ack?1:0 /* acMoved, account.js */,moved:SET.moved&&typeof SET.moved==='object'&&!Array.isArray(SET.moved)?SET.moved:{} /* doorway.js */,bub:SET.bub?1:0,gopop:SET.gopop?1:0,mute:SET.mute?1:0,roll:SET.roll?1:0,vol:cl(Math.round((+SET.vol||0)*10)/10,0,1),shake:SET.shake?1:0,nums:SET.nums?1:0,xpp:SET.xpp?1:0,kb:SET.kb,mus:SET.mus?1:0,mvol:cl(Math.round((+SET.mvol||0)*10)/10,0,1),lb:SET.lb&&typeof SET.lb==='object'?SET.lb:{},chs:cl(SET.chs|0,0,4),chh:cl(Math.round(+SET.chh||0),0,359),chl:cl(Math.round(SET.chl==null?100:+SET.chl),0,100),chz:cl(SET.chz|0,0,2),dq:cl(SET.dq|0,0,2),tl:SET.tl&&typeof SET.tl==='object'&&!Array.isArray(SET.tl)?SET.tl:{},mm:SET.mm?1:0,mms:cl(Math.round((+SET.mms||1)*10)/10,.6,1.6),mmp:cl(SET.mmp|0,0,3),map:SET.map&&typeof SET.map==='object'&&SET.map.mv?SET.map:undefined,vil:Array.isArray(SET.vil)&&SET.vil.length?SET.vil:undefined,mz:SET.mz&&typeof SET.mz==='object'&&!Array.isArray(SET.mz)?SET.mz:undefined});if(MG)MG.gain.value=.25*SET.vol;musVol()}
function chIds(){const l=lsGet(CHL);return Array.isArray(l)?l.filter(x=>typeof x==='string'&&/^[a-z0-9]{8,12}$/.test(x)):[]}
function chEntry(id){const e=lsGet(CHK+id);return e&&typeof e.data==='string'&&typeof e.at==='number'?e:null}
function chWrite(id,e){return lsSet(CHK+id,e)}
function chList(add,del){let l=chIds();if(add&&!l.includes(add))l.push(add);if(del)l=l.filter(x=>x!==del);lsSet(CHL,l)}
/* a new id: 10 random letters and digits, never one this browser holds */
function chNewId(){for(;;){let s='';while(s.length<10)s+=Math.random().toString(36).slice(2);s=s.slice(0,10);if(!chIds().includes(s)&&!chEntry(s))return s}}
const fmt=n=>String(Math.floor(n)||0).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const totLv=g=>Object.values(g.lv).reduce((a,b)=>a+b,0);
function chSum(g){return (String(g.look.name||'Adventurer').slice(0,20)+' · level '+totLv(g)+' · '+fmt(g.bank)+' coins').slice(0,60)}
/* a character from its saved text, or null if it isn't one */
function chParse(data){try{const o=JSON.parse(data);return o&&typeof o==='object'&&o.v===3&&o.lv&&o.look?fixG(o):null}catch(e){return null}}

/* B: save the open character. Called at every choice, level, cleared wave, death, win, the chest, the house and a
   makeover; never at start-up or from the title. Only a real change is written (and moves its time). */
/* back where you logged out (solo): the spot must be in today's world layout and open ground; else Brightward */
function atBack(){const a=G&&G.at;if(!a||G.atv!==WVER||ONLINE||!Array.isArray(a)||!WO[a[0]])return;const [z,x,y]=a;if(typeof x!=='number'||typeof y!=='number'||!(z===RLM?rlFree:z===ELZ?elFree:freeAt)(WO[z][0]+x,WO[z][1]+y,WO[z][0]+x,WO[z][1]+y))return;P.zn=z;P.x=x;P.y=y;CX=CY=0;GOTO=null}
setInterval(()=>{try{if(state==='town'&&!ONLINE&&G&&CH&&P&&WO[P.zn]){const a=G.at;if(!a||a[0]!==P.zn||Math.abs(a[1]-P.x)+Math.abs(a[2]-P.y)>300)save()}}catch(e){}},60000); /* while you walk about, your spot is saved once a minute */
addEventListener('pagehide',()=>{try{if(state==='town'&&!ONLINE&&G&&CH)save()}catch(e){}});
const WVER=5; /* the world's layout: a spot saved in another layout isn't used (5: Castle Draymoor, 2026-12-23; 2: it2's map, 2026-12-13; 3: the new rivers cut off some empty coast, 2026-12-16; 4: the old roads' bridges are gone, cutting off a strip of the river delta, 2026-12-17) */
function save(){if(PRED)return;if(!ONLINE&&P&&G&&state==='town'&&WO[P.zn]){G.at=[P.zn,Math.round(P.x),Math.round(P.y)];G.atv=WVER}
 if(!CH)return Promise.resolve(null);
 G.id=CH;const data=JSON.stringify(G),old=chEntry(CH);if(old&&old.data===data)return Promise.resolve(null);
 const at=Math.max(Date.now(),old?old.at+1:0),summary=chSum(G);
 if(!chWrite(CH,{data,sq:SVQ.h,at,summary}))return Promise.resolve(null);
 return sqSave(MY,'char.'+CH,data,{summary,title:'Character',at});
}

// Side Quest named saves: paste once, unchanged (api-contract section 4). SV is null where the kit is off.
const SV = (() => { try { return (window.SideQuest && window.SideQuest.saves) || null; } catch (e) { return null; } })();
const SVQ = { q: new Map(), dead: new Set(), run: null, again: false, open: null, h: null, tok: 0 };   // open save: name, h
function sqOne(name, f) {                    // one kit call of a name at a time (rule 5)
  const p = (SVQ.q.get(name) || Promise.resolve()).then(f, f); SVQ.q.set(name, p);
  p.then(() => { if (SVQ.q.get(name) === p) SVQ.q.delete(name); }); return p;
}
const sqArgs = c => ({ base: c.sq, summary: c.summary, title: c.title, at: c.at });
async function sqDrop(my, name, at) {        // remove your copy only if it is still the one the kit answered about
  const now = await my.read(name, false); if (now && now.at === at) my.remove(name);
}
async function sqSend(my, name, c) {         // hand the kit a stored copy c (read in full); true once the kit has seen it
  const r = await sqOne(name, () => SV.save(name, c.data, sqArgs(c)));
  if (r.ok) { my.setSq(name, c, r.h); return true; }
  if (r.code === 'gone') { await sqDrop(my, name, c.at); return true; }
  if (r.code !== 'moved') return false;      // device_full, busy, off: keep yours, never load over it
  const now = await my.read(name, false); if (!now || now.at !== c.at) return false;   // changed meanwhile: next time
  if (r.yours === 'changed') { const m = await my.keepCopy(name, c, false, 'moved'); if (!m) return false; await sqPut(my, m); }
  await sqTake(my, name, c.at); return true;
}
async function sqPut(my, name) { if (!SV) return false; const c = await my.read(name, true); return c ? sqSend(my, name, c) : false; }
async function sqTake(my, name, at) {        // at: the stamp of the copy you hold (undefined: you hold none)
  const r = await sqOne(name, () => SV.load(name));
  if (SVQ.dead.has(name) || name === SVQ.open) return r;
  if (r.ok) await my.take(name, r, at); else if ((r.code === 'deleted' || r.code === 'gone') && at !== undefined) await sqDrop(my, name, at);
  return r;
}
// A. your title screen: at start-up, every return to it, and on 'changed' while it shows
function sqSync(my) {
  if (!SV) return Promise.resolve();
  if (SVQ.run) { SVQ.again = true; return SVQ.run; }
  SVQ.run = (async () => { do { SVQ.again = false; try { await sqSync1(my); } catch (e) { console.warn('[saves]', e); } } while (SVQ.again); })()
    .finally(() => { SVQ.run = null; });
  return SVQ.run;
}
async function sqSync1(my) {
  const held = new Map(), skip = new Set();
  for (const name of my.names()) {
    const c = await my.read(name, true); if (!c) continue; held.set(name, c.at);
    if (!await sqSend(my, name, c)) skip.add(name);
  }
  const l = await SV.list(); if (!l.ok) return;
  for (const s of l.saves) if (!skip.has(s.name) && !SVQ.dead.has(s.name) && (s.newer || !held.has(s.name))) await sqTake(my, s.name, held.get(s.name));
}
// B. the open save: after writing your own copy (with sq = SVQ.h) as today
function sqSave(my, name, data, meta) {      // meta: { summary, title, at }
  if (!SV || name !== SVQ.open) return Promise.resolve(null);
  const tok = SVQ.tok;
  return sqOne(name, () => SV.save(name, data, Object.assign({}, meta, { base: SVQ.h }))).then(async r => {
    if (tok !== SVQ.tok) return r;            // the player left or reopened meanwhile
    if (r.ok) { SVQ.h = r.h; my.setSq(name, { at: meta.at }, r.h); }
    else if (r.code === 'moved' || r.code === 'gone') {   // another tab or device: play on in a copy
      const m = await my.keepCopy(name, Object.assign({}, meta, { data }), true, r.code);
      if (!m) return r;                        // couldn't store the copy: play on here; the next save tries again
      sqStart(m); const k = await my.read(m, true);   // send the copy as stored (its own id and name inside)
      if (k) await sqSave(my, m, k.data, { summary: k.summary, title: k.title, at: k.at });
      if (r.code === 'moved') await sqTake(my, name, meta.at);   // the old name takes the kit's version back
    }
    return r;
  });
}
function sqStart(name) { SVQ.tok++; SVQ.open = name; SVQ.h = null; if (SV) SV.open(name); }   // a NEW save, now open
// C. the player opens a save: resolves with the data string to open, or null (it was removed: stay on the title)
async function sqOpen(my, name) {
  const tok = ++SVQ.tok; SVQ.open = null;
  if (!SV) { const c = await my.read(name, true); return c ? c.data : null; }
  while (SVQ.run) await SVQ.run;             // a title sync first: it may bring this save in
  let c = await my.read(name, true), data = c ? c.data : null, h = c ? c.sq : null;
  if (!c || await sqSend(my, name, c)) {
    const r = await sqOne(name, () => SV.load(name));
    if (tok !== SVQ.tok) return null;
    if (r.ok) { if (!c || r.data !== c.data) await my.take(name, r, c ? c.at : undefined); data = r.data; h = r.h; }
    else if (r.code === 'deleted' || r.code === 'gone') { if (c) await sqDrop(my, name, c.at); return null; }
    else { c = await my.read(name, true); data = c ? c.data : null; h = c ? c.sq : null; }
  }
  if (tok !== SVQ.tok || data == null) return null;
  SVQ.open = name; SVQ.h = h; SV.open(name); return data;
}
// D. the player lets go of the open save (after its last sqSave): then run A
function sqLeave() { SVQ.tok++; SVQ.open = null; SVQ.h = null; if (SV) SV.open(null); }
// E. the player deletes a save (leave it first if it is open). Does your own delete too, through my.remove
async function sqDelete(my, name) {
  SVQ.dead.add(name); const c = SV ? await my.read(name, true) : null; my.remove(name); if (!SV) return;
  await sqOne(name, async () => { const s = c ? await SV.save(name, c.data, sqArgs(c)) : null;
    return SV.delete(name, { base: s && s.ok ? s.h : c ? c.sq : null }); });
  SVQ.dead.delete(name);
}
/* the adapters the snippet calls (cloud-saves.md 3.3 and 3.4) */
const MY={
 names(){return chIds().map(id=>'char.'+id)},
 async read(name,full){const e=chEntry(name.slice(5));return e?{data:full?e.data:null,sq:e.sq==null?null:e.sq,at:e.at,summary:e.summary,title:'Character'}:null},
 setSq(name,c,h){const id=name.slice(5),e=chEntry(id);if(e&&e.at===c.at){e.sq=h;chWrite(id,e)}},
 async take(name,r,at){
  if(!/^char\.[a-z0-9]{8,12}$/.test(name))return false;const id=name.slice(5),e=chEntry(id);
  if((e?e.at:undefined)!==at)return false;
  /* no cap here: two devices can each make a third while one is offline, so the list can briefly show 4 (the
     account refuses the extra one with game_full; Make stays hidden at 3 or more; nothing is ever pushed out) */
  const g=chParse(r.data);if(!g)return false;
  if(!chWrite(id,{data:r.data,sq:r.h,at:r.at,summary:r.summary||chSum(g)}))return false;
  chList(id);return true},
 remove(name){const id=name.slice(5);lsDel(CHK+id);chList(null,id)},
 async keepCopy(name,c,isOpen,why){
  const g=chParse(c.data);if(!g)return null;const nid=chNewId(),old=g.look.name||'Adventurer';
  g.id=nid;g.look.name=(old+' (copy)').slice(0,24);const data=JSON.stringify(g);
  if(!chWrite(nid,{data,sq:null,at:c.at,summary:chSum(g)}))return null;chList(nid);
  if(isOpen&&CH===name.slice(5)){CH=nid;G.id=nid;G.look.name=g.look.name}
  const m=why==='moved'?old+' was changed in another tab or device, so this tab\'s version was kept as '+g.look.name+'.':why==='gone'?old+' belongs to the other account, so your progress was kept as '+g.look.name+'.':'Your unsaved changes to '+old+' were kept as '+g.look.name+'.';note(m,7);TMSG=m;
  return 'char.'+nid}
};
addEventListener('sidequest:saves',e=>{const d=e.detail||{};
 if(d.type==='changed'&&state==='title')titleSync();
 if(d.type==='load'&&CH&&d.name===SVQ.open)reopenChar()});

/* the first start with characters: today's save becomes character 1 (gf3 and gf2 stay as they are) */
(function(){
 if(lsGet(CHL)!==null)return;
 let g=null;
 try{const s=JSON.parse(localStorage.getItem('gf3'));if(s&&s.v===3)g=fixG(s);else{const o=JSON.parse(localStorage.getItem('gf2'));if(o&&o.lv)g=migrate(o)}}catch(e){g=null}
 if(g){const id=chNewId();g.id=id;if(g.mute){SET.mute=1;saveSettings()}
  if(chWrite(id,{data:JSON.stringify(g),sq:null,at:Date.now(),summary:chSum(g)}))lsSet(CHL,[id]);return}
 lsSet(CHL,[]);
})();

/* the title screen: the character list */
let TSYNC=false,TLIST=[],TDEL=null,TMSG='',OPENING=false,MAKING=false;
function titleList(){TLIST=chIds().map(id=>{const e=chEntry(id),g=e&&chParse(e.data);return g?{id,at:e.at,g}:null}).filter(Boolean).sort((a,b)=>b.at-a.at)}
/* A: at start-up, every return to the title, and on the kit's `changed` while it shows */
function titleSync(){TSYNC=true;titleList();sqSync(MY).then(()=>{TSYNC=false;titleList()})}
function toTitle(msg){state='title';IN=null;INJ=null;CH=null;menu=null;TDEL=null;MAKING=false;nameEdit=false;tmT=0;if(msg!==undefined)TMSG=msg||'';titleSync()}
const busyT=()=>TSYNC||OPENING;
/* C: open a character, then go to town (or to the online lobby) */
async function openChar(id,then){
 if(OPENING)return false;OPENING=true;TMSG='';
 const data=await sqOpen(MY,'char.'+id),g=data==null?null:chParse(data);OPENING=false;
 if(!g){if(data!=null){sqLeave();TMSG="That character's save couldn't be read."}titleList();return false}
 G=g;G.id=id;CH=id;LK=null;
 if(then!=='quiet'&&inAsk(then))return true; /* the first 10 minutes, once (intro/training.js) */
 if(then==='online')openLobby();else if(then!=='quiet'){toTown();atBack()}
 return true}
/* D: let go of the open character (its last change saved first), then the title */
async function leaveChar(msg){
 if(state==='title')return;state='title';TSYNC=true;menu=null;
 await save();sqLeave();toTitle(msg)}
/* E: delete a character (only from the title, so it isn't open) */
async function delChar(id){TDEL=null;TSYNC=true;await sqDelete(MY,'char.'+id);toTitle()}
/* the kit's LOAD IT (newer progress from another device): save, let go, open the account's version */
async function reopenChar(){const id=CH;if(!id)return;
 if(ROOM){const r=ROOM;ROOM=null;ONLINE=false;SRV=null;try{if(!r.closed)r.leave()}catch(e){}lsDel('gf.online')}
 await save();sqLeave();CH=null;
 if(!await openChar(id))toTitle()}
/* making a character goes through Madame Fenwick's screen: the look and name chosen there */
function makeChar(){if(busyT()||TLIST.length>=MAXCH)return;CH=null;G=newG();LK=Object.assign({},LOOK0);nameEdit=false;MAKING=true;state='make';TMSG=''}
function createChar(){
 const id=chNewId();LK.name=(LK.name||'').trim()||'Adventurer';
 G=newG();G.look=Object.assign({},LK);G.styled=1;G.id=id;MAKING=false;
 const data=JSON.stringify(G),at=Date.now(),summary=chSum(G);
 if(!chWrite(id,{data,sq:null,at,summary})){toTitle('This browser has no room left to save a new character.');return}
 chList(id);sqStart('char.'+id);CH=id;
 sqSave(MY,'char.'+id,data,{summary,title:'Character',at});
 if(inAsk())return;
 toTown();note('Welcome to town, '+G.look.name+'!',4)}

