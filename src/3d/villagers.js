/* ---- the villagers in 3D (phase 2): each one built like the player, from their old look ---- */
const hatTop=(c,b)=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.55,0,HR*1.6,HR*1.6,.8,12,b||c),lat3(0,HY+HR*.6,0,HR*.95,HR*.95,9,12,c),lat3(0,HY+HR*.6+.8,0,HR*.97,HR*.97,1.2,12,'#8a2020'));
const hatBowl=c=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.5,0,HR*1.45,HR*1.45,.7,12,c),sph3(0,HY+HR*.55,0,HR*1.02,c,{sy:.75,n:10,m:5}));
const hatWide=(c,b,band)=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.45,0,HR*2,HR*1.9,.7,14,b||c),lat3(0,HY+HR*.5,0,HR*1,HR*.85,4.5,12,c),band?lat3(0,HY+HR*.5,0,HR*1.02,HR*1,1.4,12,band):[]);
const souw=(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+1,-.3,HR*1.12,'#e8c020',{m:6}),grp3({y:HY,z:-1,rx:-.3},lat3(0,0,0,HR*1.45,HR*1.35,.8,14,'#d8b018',{sz:1.1})),box3(.8,HY-2.6,HR*.9,4.4,HY-1.9,HR*.9+.8,'#5a3a1e'),box3(3.8,HY-2.6,HR*.9+.2,5,HY-.6,HR*.9+1,'#5a3a1e'));
const band3=c=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+1.6,0,HR*1.04,HR*1,1.8,12,c),box3(-1,HY+.2,-HR-1.5,1,HY+2.2,-HR+.4,c));
const apron=c=>(k,L,T0,T1)=>box3(-4.6,T0-6,3,4.6,T1-1.5,3.5,c);
/* ---- the NPCs, one file each in npcs/: npm run build puts them in at the line below ---- */
const NPCREG=[];
function NPC(o){if(!o||!o.id||!o.name||!o.where)throw new Error('NPC file is missing id, name or where: '+JSON.stringify(o&&o.name));if(NPCREG.some(q=>q.id===o.id))throw new Error('Two NPC files use the id '+o.id);NPCREG.push(o)}
/* accessories made in the NPC Builder, one file each in accessories/: ACCESSORY({name, slot: 'head' | 'face' | 'body' | 'hand',
   colour, make: c => (k, L, T0, T1, HY, HR) => [...faces]}) (a hand one: c => (k, al) => [...]). They join ACC below */
const ACCREG=[];
function ACCESSORY(o){if(!o||!o.name||typeof o.make!=='function')throw new Error('Accessory file is missing name or make: '+JSON.stringify(o&&o.name));if(ACCREG.some(q=>q.name===o.name))throw new Error('Two accessory files called '+o.name);ACCREG.push(o)}
const BOSSREG=[];
function BOSS(o){if(!o||!o.t||!T[o.t])throw new Error('Boss file with an unknown monster code: '+JSON.stringify(o&&o.t));if(BOSSREG.some(q=>q.t===o.t))throw new Error('Two boss files for '+o.t);BOSSREG.push(o)}
/* @@NPC_FILES@@ */
const npcTable=k=>{const T={};for(const o of NPCREG)if(o[k]!=null)T[o.id]=o[k];return T};
/* it2 (2026-12-19): an NPC with no job (no shop or screen of its own) is just called Villager, unless its file says named: 1 (the abbey's nuns, 2026-12-22); NJOB is set once the screens are known (ui/shops.js) */
let NJOB=null;
const npcObj=o=>{const n={id:o.id,x:o.where.x,y:o.where.y,r:o.role||'',c:o.colour||'#555',shape:o.shape};Object.defineProperty(n,'n',{get(){return NJOB&&!o.named&&!NJOB(o)?'Villager':o.name},set(v){o.name=v},enumerable:true,configurable:true});if(o.where.zone&&o.where.zone!==1)n.z=o.where.zone;return n};
const npcList=zone=>NPCREG.filter(o=>(zone===1)===(o.where.zone===1)).map(npcObj);
const LNPC=npcList(1).concat([{id:'lc',x:580,y:432,n:'Bank chest',r:'Your bank',c:'#6a4a2a'}]); /* the Lakeside's people (npcs/ files with zone 1), then the bank chest (it2: a chest linked to the bank, unlocked with LCNEED) */
/* ---- the accessories library (.bond567's NPC files plan, step 5): any NPC file can list these in accessories,
   e.g. accessories: ['glasses', 'scarf #c03030']. A colour after the name changes its colour. Head: HY (centre) and HR
   (radius); body: T0 (waist) to T1 (shoulders); the front is +z. Add a new one here once, and every NPC can wear it. ---- */
const ACC={
 /* hats */
 'wide hat':c=>hatWide(c||'#7a5a3a'),'top hat':c=>hatTop(c||'#1e1e22'),'cap':c=>hatBowl(c||'#3a5ab0'),"sou'wester":()=>souw,'headband':c=>band3(c||'#c03030'),
 'wizard hat':(c='#4a3a8a')=>(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.55,0,HR*1.7,HR*1.7,.7,14,c),lat3(0,HY+HR*.6,0,HR*1,0,HR*2.6,12,c),lat3(0,HY+HR*.6,0,HR*1.02,HR*1.02,1,12,'#e8c040')),
 'crown':(c='#e8c040')=>(k,L,T0,T1,HY,HR)=>{const F=[lat3(0,HY+HR*.55,0,HR*.98,HR*.98,1.8,12,c)];for(let i=0;i<6;i++){const a=i*Math.PI/3;F.push(box3(Math.sin(a)*HR*.92-.5,HY+HR*.55+1.8,Math.cos(a)*HR*.92-.5,Math.sin(a)*HR*.92+.5,HY+HR*.55+3.6,Math.cos(a)*HR*.92+.5,c))}return [].concat(...F)},
 'bandana':(c='#c03030')=>(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY+.6,0,HR*1.04,c,{sy:.75,n:10,m:5}),box3(-1,HY-.4,-HR-1.6,1,HY+1.4,-HR+.2,c)),
 'flower':(c='#ff80c0')=>(k,L,T0,T1,HY,HR)=>[].concat(sph3(HR*.8,HY+HR*.5,HR*.4,1.3,c,{n:6,m:4}),sph3(HR*.8,HY+HR*.5,HR*.4+.9,.6,'#ffe060',{n:5,m:3})),
 /* face */
 'glasses':(c='#2a1a10')=>(k,L,T0,T1,HY,HR)=>[].concat(...[-1,1].map(d=>[box3(d*HR*.4-1.3,HY-.7,HR*.92,d*HR*.4+1.3,HY+1.1,HR*.92+.3,'#cfe8f4'),box3(d*HR*.4-1.5,HY+1.1,HR*.92,d*HR*.4+1.5,HY+1.5,HR*.92+.5,c),box3(d*HR*.4-1.5,HY-1.1,HR*.92,d*HR*.4+1.5,HY-.7,HR*.92+.5,c)]).flat(),box3(-.8,HY+.6,HR*.95,.8,HY+1,HR*.95+.4,c)), /* light lenses, dark rims */
 'eyepatch':(c='#0a0a0a')=>(k,L,T0,T1,HY,HR)=>[].concat(box3(-HR*.38-1.4,HY-1,HR*.9,-HR*.38+1.4,HY+1.4,HR*.9+.6,c),lat3(0,HY+.8,0,HR*1.02,HR*1.02,.5,12,c)),
 'moustache':(c='#4a3020')=>(k,L,T0,T1,HY,HR)=>[].concat(box3(-2.6,HY-2.2,HR*.88,2.6,HY-1.3,HR*.88+.9,c),box3(-3.2,HY-3,HR*.8,-2.2,HY-2,HR*.8+.8,c),box3(2.2,HY-3,HR*.8,3.2,HY-2,HR*.8+.8,c)),
 'soot':(c='#2a2a2a')=>(k,L,T0,T1,HY,HR)=>[].concat(box3(-HR*.6,HY-1.6,HR*.86,-HR*.3,HY-1,HR*.86+.3,c),box3(HR*.2,HY-2.2,HR*.88,HR*.5,HY-1.7,HR*.88+.3,c),box3(-1,T0+4,3.4,1,T0+5,3.7,c)),
 'flour':(c='#f4f0e4')=>(k,L,T0,T1,HY,HR)=>[].concat(box3(HR*.25,HY-1.2,HR*.88,HR*.6,HY-.6,HR*.88+.3,c),box3(-2.6,T0+2,3.6,-1,T0+3.2,3.9,c),box3(1.2,T0-3,3.6,2.6,T0-1.8,3.9,c)),
 /* body */
 'apron':c=>apron(c||'#eeeeee'),
 'scarf':(c='#c03030')=>(k,L,T0,T1)=>[].concat(lat3(0,T1-1.6,0,4.6,4.4,2.2,12,c),box3(1.2,T1-7,3.4,3,T1-1.4,4.2,c)),
 'necklace':(c='#e8c040')=>(k,L,T0,T1)=>[].concat(lat3(0,T1-.8,0,4.3,4.1,.6,12,c),sph3(0,T1-3,3.4,.9,'#40a0e0',{n:6,m:4})),
 'tool belt':(c='#5a3a1e')=>(k,L,T0,T1)=>[].concat(lat3(0,T0+.2,0,5.4,5.4,1.6,12,c),box3(-4.4,T0-2.6,2.8,-2,T0+1,4.2,c),box3(2,T0-2.2,2.8,3.8,T0+1,4,'#7a7a82')),
 'satchel':(c='#7a5a3a')=>(k,L,T0,T1)=>[].concat(box3(5.2,T0-4,-2,7.2,T0+1.5,2.6,c),box3(-4.6,T1-1.4,2.9,4.6,T1-.6,3.3,c)),
 /* in the other hand (for NPCs who don't already hold something there) */
 'lantern':(c='#e8c040')=>(k,al)=>grp3({y:-al-3},box3(-.3,0,-.3,.3,2.5,.3,'#2a2a2a'),box3(-1.6,-4,-1.6,1.6,0,1.6,'#2a2a2a'),box3(-1.2,-3.6,-1.2,1.2,-.4,1.2,c,1)),
 'book':(c='#7a2a2a')=>(k,al)=>grp3({y:-al-1,z:2},box3(-2.4,-3.2,0,2.4,3.2,1.4,c),box3(-2.2,-3,1.4,2.2,3,1.6,'#f4ecd8')),
 'mug':(c='#8a6a3a')=>(k,al)=>grp3({y:-al-1.5,z:1.5},lat3(0,-2,0,1.6,1.6,4,8,c),lat3(0,2,0,1.5,1.5,.4,8,'#f4ecd8')),
};
const ACCOFF=['lantern','book','mug']; /* these go in the hand (look.off), the rest are worn */
const ACCBODY=['apron','scarf','necklace','tool belt','satchel']; /* these are drawn with the body (look.body) */
