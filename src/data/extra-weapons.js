/* ===== the crafted extra weapons (it2, 2026-12-22: "2a", "1a") =====
   Four more weapons crafted from monster drops, between the main tiers like the goblin and orc ones: [name, level to use, max-hit bonus, price].
   Added last of all the weapon lists, so no saved weapon's number changes. Every crafted extra weapon (these and the older ones) has
   one gem slot that takes stat gems only (gemCap in player/gems.js). The drops are rolled in caveDrop (skills/mining.js) by xDrop. */
const XWEP=[
 ['ranged','Antler bow',12,4,700,'#c8b090'],
 ['magic','Batwing staff',12,4,700,'#5a4a6a'],
 ['melee','Golemfist mace',30,7,6000,'#8a8478'],
 ['ranged','Bone longbow',30,7,6000,'#e8e0c8']];
const XWI={}; /* name -> its item id */
XWEP.forEach(([s,n,lv,mh,p,c])=>{ITEMS[s].push([n,lv,mh,p]);TIERC[s].push(c);XWI[n]='w:'+s+':'+(ITEMS[s].length-1)});
/* their looks in the hand (WHL, 3d/player-and-monsters.js): the mace looks like a mace */
const XWL={[+XWI['Golemfist mace'].split(':')[2]]:'mace'};
Object.assign(CRM,{antler:{n:'Deer antler',p:60,d:'From a deer: for the Antler bow'},bwing:{n:'Bat wing',p:60,d:'From a bat: for the Batwing staff'},
 gcore:{n:'Golem core',p:300,d:'From a stone golem in the Ancient Ruins: for the Golemfist mace'},obone:{n:'Old bone',p:300,d:'From a skeleton archer in the Ancient Ruins: for the Bone longbow'}});
/* who drops what: [item, what the note calls it, chance] (1 in 10, like the goblins' and orcs') */
const XDROP={deer:['F:antler','a deer antler',.1],bat:['F:bwing','a bat wing',.1],rgolem:['F:gcore','a golem core',.1],rarch:['F:obone','an old bone',.1]};
function xDrop(t){const q=XDROP[t];if(!q||Math.random()>=q[2])return;if(!invAdd(q[0]))G.claim.push(q[0]);G.log[q[0]]=1;sfx('drop');note('It drops '+q[1]+'!',3);save()}
/* every crafted extra weapon: one gem slot */
const CRAFTW=new Set(['w:melee:10','w:ranged:10','w:ranged:11','w:magic:10','w:magic:11','w:magic:12','w:magic:13'].concat(Object.values(XWI)));
