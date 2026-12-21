/* ---- moving a character (it2, 2026-12-21) ----
   Characters live in one browser, at one web address, so on another address (the arcade, it2's server) you'd start again. Move saves a character to
   a file, Load brings one in from it. It is a copy: the first one stays where it was. A loaded character gets an id of its own (an account may
   remember the old one as deleted) and keeps the first id it ever had in G.mid, so the same one isn't loaded twice.
   The file could come from anyone, so chFileIn checks it before it is stored: a bad one must never break the title screen. */
const MVMAX=4e6,MVF='goblin-fields-character';
const chMid=(id,g)=>typeof g.mid==='string'&&g.mid?g.mid:id;
function chFileOut(id){const e=chEntry(id);return e?JSON.stringify({kind:MVF,v:1,id,data:e.data}):null}
function moveChar(c){const t=chFileOut(c.id);if(!t)return;const n=String(c.g.look.name||'Adventurer').replace(/[^\w-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,24)||'character';
 try{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.href=u;a.download='goblin-fields-'+n+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000);
  TMSG=(c.g.look.name||'Your character')+' was saved to a file in your downloads. Open Goblin Fields at the other address and press Load a character there. This one stays here too.'}catch(e){TMSG="This browser couldn't save the file."}}
/* the text of a file -> { g, mid }, or { err } */
function chFileRead(t){const bad={err:"That file isn't a Goblin Fields character."};if(typeof t!=='string'||t.length>MVMAX)return bad;
 try{const f=JSON.parse(t);if(!f||f.kind!==MVF||typeof f.data!=='string')return bad;if(!(f.v<=1))return {err:'That file is from a newer version of the game.'};
  const g=chParse(f.data);if(!g)return bad;const num=v=>typeof v==='number'&&isFinite(v)&&v>=0;
  if(!Object.values(g.lv).every(v=>num(v)&&v>=1)||!Object.values(g.xp).every(num)||!num(g.bank)||!Array.isArray(g.inv)||!Array.isArray(g.wr)||!g.eq||typeof g.eq!=='object'||!g.inv.every(v=>v===null||typeof v==='string'))return bad;
  if(!Object.values(g.look).every(v=>v===null||typeof v!=='object'))return bad;g.look.name=String(g.look.name||'Adventurer').replace(/[^\x20-\x7e\u00a0-\u024f]/g,'').trim().slice(0,24)||'Adventurer';
  const st0=ST.includes(g.style)?g.style:'melee';if(!hum3(heroSpec(g.look,g.wr,st0,g.eq[st0]),pose3(8)).length)return bad;chSum(g);JSON.stringify(g); /* it must draw on the list */
  return {g,mid:chMid(typeof f.id==='string'&&/^[a-z0-9]{8,12}$/.test(f.id)?f.id:'',g)}}catch(e){return bad}}
/* the character here that is the same one, if there is one */
const chSame=mid=>mid?chIds().find(id=>{const e=chEntry(id),o=e&&chParse(e.data);return o&&chMid(id,o)===mid}):undefined;
/* puts one that was read on the list; the message to show if it can't. again: a second copy of one that came before (doorway.js). from: 1 = straight from the arcade, not played here yet (account.js); the first save forgets it */
function chFileAdd(r,again,from){const g=r.g;if(chIds().length>=MAXCH)return MAXCH+' characters is the most: delete one first.';
 const id=chNewId();g.id=id;if(again){g.mid=id;g.look.name=g.look.name.slice(0,15)+' (arcade)'}else g.mid=r.mid;if(!chWrite(id,{data:JSON.stringify(g),sq:null,at:Date.now(),summary:chSum(g),arr:from}))return 'This browser has no room left to save another character.';
 chList(id);return ''}
function chFileIn(t){const r=chFileRead(t);if(r.err)return r.err;if(chSame(r.mid))return r.g.look.name+' is already here. To use the one from the file, delete the one here first.';return chFileAdd(r)}
function loadChar(){if(busyT())return;const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.style.display='none';document.body.appendChild(i);
 i.addEventListener('change',async()=>{const f=i.files&&i.files[0];i.remove();if(!f||state!=='title')return;let t=null;try{t=f.size>MVMAX?null:await f.text()}catch(e){}if(state!=='title'||busyT())return;
  const m=chFileIn(t);if(m)TMSG=m;else{titleSync();TMSG='Your character is here. Welcome!'}});i.addEventListener('cancel',()=>i.remove());i.click()}
