/* ---- mining (it2, 2026-12-06): only on this computer, like woodcutting. A rock empties when you mine it and comes back
   after its ore's time. The mine is under the quarry (zn 9): levels 1-4 are zn 10-13, each hole down needs a rope tied once ---- */
const MINEX=58,MINEY=196; /* the mine's mouth in the quarry (it2 moved it into the mountains, 2026-12-07) */
const CAVE={24:{dn:[DPE[0],DPE[1]+10]},[DPZ]:{up:[120,110]},18:{dn:[DKE[0],DKE[1]+10]},[DKM]:{up:[120,110],dn:[680,470]},[DKM+1]:{up:[120,110],dn:[680,470]},[DKM+2]:{up:[120,110]},34:{up:[120,110]},28:{dn:[EMX,EMY+10]},19:{up:[120,110]},9:{dn:[MINEX+20,MINEY+6]},10:{up:[120,110],dn:[680,470]},11:{up:[120,110],dn:[680,470]},12:{up:[120,110],dn:[680,470]},13:{up:[120,110],dn:[680,470]},[MGZ]:{up:[120,110]},[SKZ]:{}}; /* 13's way down: the fiery gap to the Magma Hollow */
const caveAt=(z,up,from)=>z===24?[DPE[0],DPE[1]+70]:z===28?[EMX,EMY+70]:z===18?DKZ(from)?[DKE[0],DKE[1]+70]:[SHAFT.x,SHAFT.y+34]:z===19?[176,150]:z===9?[MINEX+70,MINEY+44]:up?[CAVE[z].dn[0]-64,CAVE[z].dn[1]-10]:[CAVE[z].up[0]+56,CAVE[z].up[1]+40]; /* where you arrive: from below (up) or above */
const ROCKS=[];
(function(){const L={10:['copper','tin','iron','tin','ess','iron','copper','ess','iron'],11:['coal','gold','coal','iron','gold','coal','gold','coal'],
  12:['mithril','gold','coal','mithril','coal','gold','mithril','coal'],13:['mithril','gold','mithril','coal','mithril','gold','mithril'],
  [DKM]:['adamant','coal','adamant','coal','adamant','adamant','coal','adamant','coal'],[DKM+1]:['adamant','rune','coal','adamant','rune','coal','adamant','rune','coal'],[DKM+2]:['rune','adamant','rune','rune','adamant','rune','rune','adamant','rune'],
  19:['coal','gold','mithril','coal','gem','mithril','gold','mithril','gem','coal','mithril','gold','gold','coal','mithril','mithril','gold','gem','coal','gold','mithril','mithril','gem','coal']}; /* the old shaft: big rocks (they last twice as long), and a gem rock */
 const SP=[[260,170],[400,150],[540,180],[300,300],[460,280],[600,320],[220,430],[380,440],[520,430]];
 const SP19=[];for(let j=0;j<4;j++)for(let i=0;i<6;i++)SP19.push([280+i*230+(j%2)*80,180+j*175]); /* the old shaft: 24 spots over its 1600 x 840 */
 for(const z in L)ROCKS[z]=L[z].map((k,i)=>{const q=+z===19?SP19[i]:SP[i];return {z:+z,k,x:q[0],y:q[1],dt:0,big:+z===19?1:0}})})();
ROCKS[MGZ]=[];ROCKS[SKZ]=[];ROCKS[DPZ]=DPRK.map(([k,x,y])=>({z:DPZ,k,x,y,dt:0,big:0}));
ROCKS[34]=[[260,170],[400,150],[540,180],[300,300],[460,280],[600,320],[220,430],[380,440],[520,430],[660,440],[680,200],[160,300]].map(([x,y])=>({z:34,k:'ess',x,y,dt:0,big:0})); /* the essence mine: nothing but rune essence */
ROCKS[25]=[['mithril',500,660],['gold',840,500],['mithril',760,900],['gem',2500,840],['gem',2760,1200],['gold',2360,1560],['mithril',600,1400]].map(([k,x,y])=>({z:25,k,x,y,dt:0,big:0}));
/* part 3: moonstone by Moonshadow Lake, bog iron in The Mire, crystal in the Elven Grove (it2, 2026-12-10) */
ROCKS[26]=[[4780,500],[2900,2580],[4760,2300],[3900,160]].map(([x,y])=>({z:26,k:'moon',x,y,dt:0,big:0}));
ROCKS[27]=[[2100,500],[2500,800],[400,1000],[1400,1700]].map(([x,y])=>({z:27,k:'bog',x,y,dt:0,big:0}));
ROCKS[28]=[[360,1800],[2900,1840],[2600,760],[1200,240]].map(([x,y])=>({z:28,k:'crys',x,y,dt:0,big:0}));
/* part 4: sandstone in the desert, obsidian and fire opal at the volcano (it2, 2026-12-10) */
ROCKS[29]=[[400,300],[1600,400],[2700,600],[300,1200],[2100,1700]].map(([x,y])=>({z:29,k:'sand',x,y,dt:0,big:0}));
ROCKS[32]=[[1900,1400],[660,940],[1800,2660]].map(([x,y])=>({z:32,k:'frost',x,y,dt:0,big:0}));
ROCKS[30]=[['obs',800,800],['obs',300,900],['opal',1200,1200],['obs',2000,2000],['opal',1900,1100]].map(([k,x,y])=>({z:30,k,x,y,dt:0,big:0}));
Object.assign(ROCKS,WRK); /* the wild country's rocks */
INNS=mkInns();ibInns(); /* the inns, once everything they must not stand on exists */
GLD=new Map();for(const h of HUNT)if(h[0]>=43&&WO[h[0]]){const o=WO[h[0]],x=o[0]+h[2],y=o[1]+h[3];for(const dx of [-512,0,512])for(const dy of [-512,0,512]){const k=Math.floor((x+dx)/512)*65536+Math.floor((y+dy)/512);if(!GLD.has(k))GLD.set(k,[]);GLD.get(k).push([x,y])}}FB=new Map(); /* the wild country's glades (any woods made before this are made again) */
for(const z in NRG){const R=NRG[z];if(R.rocks.length)ROCKS[z]=R.rocks.map(([k,x,y])=>({z:+z,k,x,y,dt:0,big:0}));if(R.trees.length)CHOPT[z]=R.trees.map(([k,x,y])=>({x,y,k}));
 if(R.digs.length)GSP[z]=R.digs.map(([x,y])=>({k:'relic',x,y,t:0,n:1,dt:0}))} /* the new regions (2b) */
for(const z of RZL)for(const L of [ROCKS[z],CHOPT[z],GSP[z]])if(L)for(const t of L){const [dx,dy]=fixSpot(z,[[t.x,t.y],[t.x,t.y+30]],(x,y)=>!rcampNear(z,x,y,200));t.x+=dx;t.y+=dy} /* rocks, trees and dig sites on open ground (the new world) */
/* it2 (2026-12-10, the world 2x): a second of each rock, tree and dig site out in the regions, close to the first */
for(const z of RZL){const o=WO[z],ok=(x,y)=>x>60&&y>60&&x<zW(z)-60&&y<zH(z)-60&&freeAt(o[0]+x,o[1]+y)&&!inElfT(z,x,y)&&!rcampNear(z,x,y,220);
 const dup=(L,mk)=>{if(!L)return;const n0=L.length;for(let i=0;i<n0;i++){const q=L[i];for(const [dx,dy] of [[260,150],[-240,200],[220,-230],[-200,-210],[300,0],[0,280]])if(ok(q.x+dx,q.y+dy)&&ok(q.x+dx,q.y+dy+30)){L.push(mk(q,q.x+dx,q.y+dy));break}}};
 dup(ROCKS[z],(q,x,y)=>({...q,x,y,dt:0}));dup(CHOPT[z],(q,x,y)=>({...q,x,y}));dup(GSP[z],(q,x,y)=>({...q,x,y,dt:0}))}
/* the gem rock (it2): any gem your Mining level allows (GEMS lv), the cheaper ones more often */
const GEMROCK={n:'Gem rock',lv:30,xp:90,t:90,pk:1,c:'#c060e0'};
/* the regions' own rocks (it2, 2026-12-10): id is what you get; nm what it says */
const XROCK={gem:GEMROCK,frost:{n:'Frost ore rock',lv:90,xp:180,t:190,pk:4,c:'#a8d8f8',c2:'#4a8ac8',id:'F:frore',nm:'frost ore'},moon:{n:'Moonstone rock',lv:60,xp:110,t:100,pk:3,c:'#c8d8ff',c2:'#8a98c8',id:'F:mstone',nm:'moonstone'},
 sand:{n:'Sandstone rock',lv:35,xp:60,t:30,pk:1,c:'#e0c080',c2:'#c8a060',id:'F:sstone',nm:'sandstone'},obs:{n:'Obsidian rock',lv:75,xp:140,t:130,pk:4,c:'#2a2030',c2:'#6a4a8a',id:'F:obsid',nm:'obsidian'},opal:{n:'Fire opal rock',lv:80,xp:160,t:160,pk:4,c:'#ff8040',c2:'#ffd060',id:'F:fopal',nm:'fire opals'},
 bog:{n:'Bog iron rock',lv:20,xp:45,t:20,pk:0,c:'#8a5a30',c2:'#5a4a2a',id:'n:iron',nm:'iron ore'},crys:{n:'Crystal rock',lv:70,xp:130,t:120,pk:4,c:'#a8f0ff',c2:'#e0f8ff',id:'F:crysh',nm:'crystal shards'}};
const rockO=r=>XROCK[r.k]||ORES[r.k],rockId=r=>r.k==='gem'?'G:sapphire':rockO(r).id||'n:'+r.k;
function gemRock(){const L=GEMK.filter(g=>GEMS[g].lv<=bl('mine'));let s=0;for(const g of L)s+=1/GEMS[g].lv;let q=Math.random()*s;for(const g of L){q-=1/GEMS[g].lv;if(q<=0)return 'G:'+g}return 'G:'+L[L.length-1]}
let MNP=null;
/* the one you chose (right-click it: G.pkf), or the one that brings up the most ore */
const pkRk=i=>(1+(PICKS[i][4]||0))/PICKS[i][2];
const bestPick=()=>{let b=-1;for(const v of bagT())if(v&&v[0]==='y'&&works(v)){const i=+ip(v)[1];if(bl('mine')<PICKS[i][1])continue;if(v===G.pkf)return i;if(b<0||pkRk(i)>pkRk(b))b=i}return b};
/* a pickaxe with a trick, from the monster that has it (PKDROP). No second copy: Mining XP instead */
function pkDrop(t){const q=PKDROP[t];if(!q||Math.random()>=q[1])return;const id='y:'+q[0];if(owned(id)||G.inv.some(v=>isId(v,nId(id)))){const x=spareXp('mine');G.xp.mine+=x;lvl('mine');sfx('drop');note('You would have found another '+iName(id).toLowerCase()+'. You get '+x.toLocaleString()+' Mining XP instead!',6);save();return}
 delete G.dur[id];if(!invAdd(id))G.claim.push(id);G.log[id]=1;sfx('boss');rarePop(id);note('A rare find: the '+iName(id)+'!',6);save()}
function nearRock(){if(state!=='town'||!P)return null;let b=null,bd=44;for(const r of (ROCKS[P.zn]||[]).concat(guRk())){const d=Math.hypot(r.x-P.x,r.y+16-P.y);if(d<bd){bd=d;b=r}}return b}
function nearCave(){if(state!=='town'||!P||!CAVE[P.zn])return null;const c=CAVE[P.zn];for(const k of ['up','dn'])if(c[k]&&Math.hypot(c[k][0]-P.x,c[k][1]-P.y)<72)return k;return null}
function caveGo(z){MNP=CHP=null;if(ONLINE){order({k:'tp',z});return}const s=caveAt(z,z<P.zn,P.zn);P.zn=z;P.x=s[0];P.y=s[1];CX=CY=0;GOTO=null;save();note(z===9?'Back out in the quarry.':z===24?'Back out in the Elder Woods.':z===28?'Back out in the Elven Grove.':z===18?'Back out in the Dark Oak Forest.':ZONES[z]+'.',2)}
const ropeK=z=>DKZ(z)?z-DKM+5:z-9; /* G.rope: 1-3 the mine's holes, 5-6 the Dark Oak mine's */
const caveOut=z=>z===10||z===19||z===34||z===DKM||z===DPZ; /* caves with a ladder out to the world */
function caveUse(c){const z=P.zn;if(c==='up')return caveGo(z===DPZ?24:z===34?28:z===DKM?18:z===MGZ?13:z-1);if(z===24)return caveGo(DPZ);if(z===28)return caveGo(34);if(z===18)return caveGo(DKM);if(z===13)return caveGo(MGZ); /* (the old shaft, 19, comes up into the forest, 18) */if(z===9)return caveGo(10);const lv=ropeK(z);
 if(!G.rope[lv]){const i=G.inv.findIndex(v=>v&&v[0]==='c');if(i<0)return note('You need a rope to climb down. Pip at the General store sells them.',3);takeN(G.inv,i,1);G.rope[lv]=1;save();note('You tie your rope. It will stay here for you.',2.5)}
 caveGo(z+1)}
/* it2 (2026-12-10): right-click a tree or a rock for a Chop / Mine option that says what it is and what you get */
const rockN=r=>XROCK[r.k]?XROCK[r.k].n:rockO(r).n.replace(/ ore$/,'')+' rock';
const gsc=(x,y)=>{if(!w3z(P.zn))return [x-CX,y-CY];const o=WO[P.zn]||[0,0],s=w2s(x+o[0],y+o[1]);if(WO[P.zn])s[1]-=(elUp(P)?cnH(x,y):rlIn(P)?0:hlAt(x+o[0],y+o[1]))*CP3*ZM;return s}; /* where a spot is on the screen */
const gHit=(L,w,up)=>L.map(q=>{const s=gsc(q.x,q.y);return {q,d:Math.abs(mx-s[0])<w&&my>s[1]-up&&my<s[1]+14?Math.hypot(mx-s[0],my-(s[1]-up/2)):1e9}}).filter(o=>o.d<1e9).sort((a,b)=>a.d-b.d).map(o=>o.q)[0];
/* it2 (2026-12-14): right-click any workstation (the workshop's benches, the obelisks, the forge and anvil, Veylin's cauldron, distiller and
   barrel) to walk up and use it. In the house: the crafting room's benches, the forge and the anvil */
const STVERB={gem:'Set gems, repair or break down uniques',cauldron:'Brew potions',distill:'Distil potions',barrel:'Ferment potions (casks)',obelisk:'Make air runes',eob:'Make earth runes'};
function stationRC(){const L=[];for(const k in WST){const S=WST[k];if((S.z||15)===P.zn)L.push({x:S.x,y:S.y,k,n:S.n,gx:S.x,gy:S.y+30,go:()=>nearStation()===k&&stationMenu(k)})}
 for(const s of SMLT)if(s.z===P.zn)L.push({x:s.x,y:s.y,n:s.n,v:'Smelt '+Object.values(BARS).filter(o=>o.sm===s.k).map(o=>o.n.toLowerCase()+'s').join(' and '),gx:s.x,gy:s.y+30,go:()=>nearForge()&&forgeMenu()}); /* the regions' smelters (skills/smelters.js; SMLT is made later, at load, but this runs on a click) */
 if(P.zn===14)L.push({x:FORGE.x,y:FORGE.y,n:'Forge',v:'Smelt ore into bars',gx:FORGE.x,gy:FORGE.y+48,go:()=>nearForge()&&forgeMenu()},{x:FORGE2.x,y:FORGE2.y,n:'Hearth',v:'Smelt ore into bars',gx:FORGE2.x,gy:FORGE2.y+40,go:()=>nearForge()&&forgeMenu()},{x:ANVIL.x,y:ANVIL.y,n:'Anvil',v:'Smith bars into gear',gx:ANVIL.x,gy:ANVIL.y+36,go:()=>nearAnvil()&&anvilMenu()});
 const t=gHit(L,40,70);if(!t)return false;
 openMenu(t.n,[[(t.v||STVERB[t.k]||'Use the '+t.n.toLowerCase())+(t.k&&WST[t.k].tool?' (needs a '+(WST[t.k].tool==='c'?'chisel':'needle')+')':''),()=>{if(t.go())return;goWay(t.gx,t.gy,()=>{if(!t.go())note('You could not reach the '+t.n.toLowerCase()+'.',2)})}],['Cancel',()=>{}]]);return true}
function houseStationRC(hx,hy){const L=[];if(HRM===1)for(let j=0;j<CBN.length;j++){const i=12+j,k=CBN[j];if(fIn(i)){const [x,y]=fAt(i);L.push({x,y,n:WST[k].n,k,go:()=>nearStation()===k&&(stationMenu(k),1)})}}
 for(const i of [7,8])if(fIn(i)){const r=fRect(i);L.push({x:r[0]+r[2]/2,y:r[1]+r[3],n:i===7?'Forge':'Anvil',v:i===7?'Smelt ore into bars':'Smith bars into gear',go:()=>i===7?nearForge()&&(forgeMenu(),1):nearAnvil()&&(anvilMenu(),1)})}
 const t=L.map(q=>({q,d:Math.hypot(q.x-hx,q.y-24-hy)})).filter(o=>o.d<56).sort((a,b)=>a.d-b.d).map(o=>o.q)[0];if(!t)return false;
 openMenu(t.n,[[(t.v||STVERB[t.k]||'Use the '+t.n.toLowerCase()),()=>{if(!t.go())note('Walk up to the '+t.n.toLowerCase()+' first.',2)}],['Cancel',()=>{}]]);return true}
function gatherMenu(){ /* hit-tested on the screen, so a click on the tree's crown counts, whichever way the camera looks */
 if(stationRC())return true;
 const f=gHit(FSPOT.filter(s=>s.z===P.zn),34,24); /* it2 (2026-12-10): and a fishing spot */
 if(f){const L=spotFish(f).filter(k=>FISH[k].lv<=bl('fish')),lo=Math.min(...spotFish(f).map(k=>FISH[k].lv)),d=Math.hypot(P.x-f.x,P.y-f.y)||1;
  openMenu('Fishing spot'+(fOut(f)?' (fished out)':''),[[L.length?'Fish here for '+L.map(k=>FISH[k].n.toLowerCase()).join(', ')+' (Fishing '+lo+')':'Fish here (needs Fishing '+lo+')',()=>{const near_=nearSpot();if(near_===f)return startFish(f);goWay(f.x+(P.x-f.x)/d*36,f.y+(P.y-f.y)/d*36,()=>{const s=nearSpot();if(s)startFish(s);else note('You could not reach the water there.',2)})}],['Cancel',()=>{}]]);return true}
 const t=gHit((CHOPT[P.zn]||[]).concat(guTr(),forList(520)),40,150);
 if(t){const k=TREES[t.k];openMenu(k.n+(t.dt>0?' (stump)':''),[['Chop '+k.n.toLowerCase()+' for '+iName('l:'+k.log).toLowerCase()+' (Woodcutting '+k.lv+')',()=>goWay(t.x+(P.x<t.x?-24:24),t.y+26,()=>{const n=nearTree();if(t.f)fProx(t.f);if(nearTree())startChop(t);else note('You could not reach the tree.',2)})],['Cancel',()=>{}]]);return true}
 const r=gHit((ROCKS[P.zn]||[]).concat(guRk()),28,44);
 if(r){const o=rockO(r);openMenu(rockN(r)+(r.dt>0?' (empty)':''),[['Mine '+(r.k==='gem'?'gems':o.nm||o.n.toLowerCase())+' (Mining '+o.lv+')',()=>goWay(r.x+(P.x<r.x?-22:22),r.y+16,()=>{if(nearRock())startMine(r);else note('You could not reach the rock.',2)})],['Cancel',()=>{}]]);return true}
 return false}
const PKBAR={copper:'bronze',iron:'iron',gold:'gold',mithril:'mithril',adamant:'adamant',rune:'rune'}; /* the Emberheart: the bar an ore can come out as */
function startMine(r){const o=rockO(r);CKP=FSH=CHP=null;
 if(r.gu&&!guOK('mine'))return guNo('mine');
 if(r.dt>0)return note('This rock is empty. It will be back soon.');
 if(bl('mine')<o.lv)return note('You need Mining level '+o.lv+' to mine '+o.n.toLowerCase()+'.');
 const a=bestPick();if(a<0)return note(bagT().some(v=>v&&v[0]==='y')?'Your Mining level is too low for that pickaxe.':'You need a pickaxe in your bag. Dorrin in the quarry sells them.');
 if(pTier(a)<o.pk)return note('You need a'+(o.pk===1?'n':'')+' '+PKN[o.pk]+' pickaxe or better for '+o.n.toLowerCase()+'.');
 const id=rockId(r);if(!invFree()&&skRoom(G,'ore')<1)return note('Your inventory is full!');
 MNP={r,a,w:0,one:!(r.n>0),x:0};note('You swing your pickaxe at the rock.',1.5)} /* one: a fresh rock, for the unbroken bonus (UNBR) */
function mineUpdate(dt){if(G&&G.lamp>0&&state==='town'&&P&&(CVZ(P.zn)&&P.zn!==34)&&lit())G.lamp=Math.max(0,G.lamp-dt);for(const z in ROCKS)for(const r of ROCKS[z])if(r.dt>0)r.dt=Math.max(0,r.dt-dt);
 if(!MNP)return;const mv=JMV()||keys.w||keys.a||keys.s||keys.d||keys.arrowup||keys.arrowdown||keys.arrowleft||keys.arrowright;
 if(mv||state!=='town'||!P||P.zn!==MNP.r.z||MNP.r.dt>0||Math.hypot(MNP.r.x-P.x,MNP.r.y+16-P.y)>60){MNP=null;return}
 MNP.w+=dt*gSpd();if(MNP.w<PICKS[MNP.a][2])return;MNP.w=0;const o=rockO(MNP.r);sfx('hit',60);burst(MNP.r.x,MNP.r.y,6,['#9a9a9a','#6a6a6a',o.c],80,.4,220);
 if(Math.random()>=Math.min(.9,.5+(bl('mine')-o.lv)*.02))return;
 const gr=MNP.r.k==='gem',tk=pkT(MNP.a),sb=tk==='smelt'&&!gr&&PKBAR[MNP.r.k]&&Math.random()<1/7,id=gr?gemRock():sb?'B:'+PKBAR[MNP.r.k]:rockId(MNP.r);if(!gotIt(id,false)){note('Your inventory is full!');MNP=null;return}if(!gr){gemRoll(o);if(tk==='gem')gemRoll(o)}if(tk==='coin'&&earn()){const c=Math.max(2,Math.round(o.p*.25||2));G.purse=(G.purse||0)+c;splat(P.x,P.y-64,'+'+c+' coins','#e8c020')} /* it2: a gem instead of a golden ore */
 let n=1;const d=PICKS[MNP.a][4];if(d&&Math.random()<d&&invAdd(id))n=2;wear('y:'+MNP.a);
 G.log[id]=1;qlGet(id,n);const x=sxp('mine',o.xp*n)*lampXP()*(tk==='xp'?1.1:1);G.xp.mine+=x;MNP.x+=x;lvl('mine');splat(P.x,P.y-48,'+'+n+' '+(gr||sb?iName(id):o.nm||o.n).toLowerCase(),o.c==='#262626'?'#bbb':o.c);
 skDrop('mine',o.lv,x);skDbl('mine',id);save();
 /* it2: a vein gives 5 ore, then each one may empty it: 25% at the ore's level, down to 8% 50+ levels above, and the mining set
    takes 5% a piece off that (30% for the full set). Until it empties you keep mining */
 const r=MNP.r;r.n=(r.n||0)+1;if(r.n>(VEINZ[r.z]||VEIN)*(r.big?2:1)&&Math.random()<veinCh(o)*(tk==='vein'?.67:1)*(VEINC[r.z]||1)/(r.big?2:1)){unbroken('mine',MNP,'Mined out in one go!');r.dt=o.t*dv('res');r.n=0;MNP=null;note('The vein is empty. It will be back soon.',2)}}
const VEINZ={[DKM+1]:8,[DKM+2]:12},VEINC={[DKM+1]:.8,[DKM+2]:.6}; /* the Dark Oak mine: the deeper, the longer a rock lasts (it2, 2026-12-15) */
const VEIN=5,mSetN=()=>skPc('mine');
const veinCh=o=>(.25-.17*Math.min(50,Math.max(0,bl('mine')-o.lv))/50)*(1-(mSetN()===3?.3:mSetN()*.05));
function drawRock(r){if(r.big){ctx.save();ctx.translate(r.x,r.y+14);ctx.scale(1.5,1.5);ctx.translate(-r.x,-r.y-14);drawRock({...r,big:0});ctx.restore();return}const o=rockO(r),e=r.dt>0,x=r.x,y=r.y;ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+14,27,7,0,0,7);ctx.fill();
 ctx.fillStyle=e?'#3e3a38':'#56524e';ctx.beginPath();ctx.moveTo(x-25,y+14);ctx.lineTo(x-21,y-6);ctx.lineTo(x-6,y-19);ctx.lineTo(x+13,y-14);ctx.lineTo(x+25,y+2);ctx.lineTo(x+21,y+14);ctx.fill();
 ctx.fillStyle=e?'#4c4846':'#6e6a64';ctx.beginPath();ctx.moveTo(x-21,y-6);ctx.lineTo(x-6,y-19);ctx.lineTo(x+13,y-14);ctx.lineTo(x+4,y-4);ctx.lineTo(x-12,y-2);ctx.fill();
 if(e)return;for(const [ox,oy,s] of [[-13,2,6],[4,-11,5],[10,4,6],[-2,8,4],[-9,-9,4]]){ctx.fillStyle=shade(o.c,-40);ctx.fillRect(x+ox-1,y+oy-1,s+2,s+2);ctx.fillStyle=o.c;ctx.fillRect(x+ox,y+oy,s,s);ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(x+ox,y+oy,2,1)}
 if(r.k==='gem'){const a=.3+.25*Math.sin(performance.now()/250+x);for(const [ox,oy,c] of [[-13,2,'#3a6ae8'],[4,-11,'#2ab05a'],[10,4,'#e0283a'],[-2,8,'#e8f4ff'],[-9,-9,'#b040e0']]){ctx.fillStyle=c;ctx.globalAlpha=a;ctx.beginPath();ctx.arc(x+ox+2,y+oy+2,6,0,7);ctx.fill();ctx.globalAlpha=1}}
 if(r.k==='rune'||r.k==='adamant'||r.k==='mithril'){const a=.25+.2*Math.sin(performance.now()/300+x);ctx.fillStyle=o.c;ctx.globalAlpha=a;ctx.beginPath();ctx.arc(x,y-2,22,0,7);ctx.fill();ctx.globalAlpha=1}}
/* lanterns (it2, 2026-12-06): the mine's monsters drop a part each (1 in 10): bat the wick, vampire the glass, werewolf the frame;
   all three make a lantern. Fuelled with lamp oil it lights the mine around you. Hung on a hook (3 per level) it lights the level for
   good with no oil; the 2 posts by the mine's mouth give +5% Mining XP each. Only on this computer, like the ropes */
const LANT=[['Lantern wick',['From bats in the mine','Wick, glass and frame make a lantern']],['Lantern glass',['From vampires in the mine','Wick, glass and frame make a lantern']],
 ['Lantern frame',['From werewolves in the mine','Wick, glass and frame make a lantern']],['Lantern',['Fill it with lamp oil: it lights the mine around you','Or hang it on a hook in the mine (press E there)','for light there for good']],
 ['Lamp oil',['Click it to fill your lantern: 5 minutes of light','Dropped by the mine\'s creatures']],
 ['Old signet ring',['A relic from the old keep','Take it to Sir Aldric for your task']],['Tarnished necklace',['A relic from the old keep','Take it to Sir Aldric for your task']],
 ['Broken fabled sword',['A fabled blade, long since broken','Take it to Sir Aldric for your task']],['Cracked crown',['A relic from the old keep','Take it to Sir Aldric for your task']],
 ['Faded war banner',['A relic from the old keep','Take it to Sir Aldric for your task']]],OILT=300;
/* keep relic tasks (it2, 2026-12-07): Sir Aldric asks for one of these relics (i:5-9), found in a chest on a given floor of the old keep.
   Each chest there has a 1 in (chests left) chance, so the floor's last chest always has it. Floors open with Slayer level (RLV);
   the reward grows with the floor: the floor's guardian's task reward, x (1 + floor/2) in XP */
const RL0=5,RLV=[1,15,30,45,60],rlMax=()=>RLV.filter(v=>G.lv.slay>=v).length;
const rlXP=f=>Math.round(QT[AREAS[keepD(f)].mini].x*(1+f/2)/SLOW),rlCo=f=>Math.round(QT[AREAS[keepD(f)].mini].c/CSLOW/5)*5;
const qShort=q=>q.rl?'keep relic, floor '+q.f+(q.k?' (found)':''):q.k+'/'+q.n+' '+QT[q.t].p;
const HOOKS={[DPZ]:[],[MGZ]:[],[SKZ]:[],...Object.fromEntries([0,1,2].map(f=>[DKM+f,[[270,52],[540,52],[756,300]]])),34:[],19:[[400,52],[1000,52],[1560,500]],9:[[160,128],[170,252]],10:[[270,52],[540,52],[756,300]],11:[[270,52],[540,52],[756,300]],12:[[270,52],[540,52],[756,300]],13:[[270,52],[540,52],[756,300]]};
const hung=(z,i)=>!!G.lh[z+':'+i],hungN=z=>(HOOKS[z]||[]).filter((h,i)=>hung(z,i)).length,lampXP=()=>1+.05*hungN(9);
const lit=()=>G.lamp>0&&bagT().some(v=>v&&sBase(v)==='i:3');
function nearHook(){if(state!=='town'||!P||!HOOKS[P.zn])return -1;let b=-1,bd=56;HOOKS[P.zn].forEach(([x,y],i)=>{const d=Math.hypot(x-P.x,y-P.y);if(d<bd&&!hung(P.zn,i)){bd=d;b=i}});return b}
function hangLamp(i){const j=G.inv.findIndex(v=>v&&sBase(v)==='i:3');if(j<0)return note('You need a lantern: a wick, glass and frame from the mine\'s creatures.',3.5);takeN(G.inv,j,1);G.lh[P.zn+':'+i]=1;sfx('drop');burst(HOOKS[P.zn][i][0],HOOKS[P.zn][i][1],20,['#ffd860','#fff2a0'],120,1,60);
 note(P.zn===9?'You hang the lantern by the mine: +5% Mining XP for good.':'You hang the lantern. This level is brighter for good ('+hungN(P.zn)+' / 3).',3.5);save()}
function lantUse(i,k){if(k>=RL0)return note(G.q&&G.q.rl&&G.q.ri===k?'Take it to Sir Aldric in town.':'An old relic from the keep. Sir Aldric may want one some day.',3);if(k<3){const has=[0,1,2].every(j=>G.inv.some(v=>v&&sBase(v)==='i:'+j));if(!has)return note('A lantern needs a wick (bats), glass (vampires) and a frame (werewolves).',3.5);
  for(const j of [0,1,2])takeN(G.inv,G.inv.findIndex(v=>v&&sBase(v)==='i:'+j),1);invAdd('i:3');G.log['i:3']=1;sfx('drop');save();return note('You put together a lantern! Fill it with lamp oil, or hang it on a hook in the mine.',4)}
 if(k===3){const h=nearHook();if(h>=0)return hangLamp(h);return note(G.lamp>0?'Your lantern has '+Math.ceil(G.lamp/60)+' min of oil left. It lights up the mine.':'Your lantern is empty. Click some lamp oil to fill it.',3)}
 if(!G.inv.some(v=>v&&sBase(v)==='i:3'))return note('You need a lantern to fill.',2.5);takeN(G.inv,i,1);G.lamp+=OILT;save();note('You fill your lantern: '+Math.ceil(G.lamp/60)+' min of light.',2.5)}
/* the wide world's regions: coins, the region's material 1 in 8 (the boss 1 in 2), and the boss's artifact 1 in 25 */
const RGMAT={gloam:['F:gshard','a gloamshard'],farm:['F:btoken','a brigand token'],saph:['F:spearl','a sapphire pearl'],tide:['F:coral','some living coral'],emer:['F:escale','an emerald scale'],cinder:['F:charw','a charwood heart'],ashen:['F:ashf','an ashen feather'],storm:['F:sglass','some storm glass'],gale:['F:galec','a gale crystal'],frost:['F:ffang','a frozen fang'],sand:['F:scarab','a golden scarab'],volc:['F:ecore','an ember core'],isle:['F:pmap','a torn treasure map'],ruin:['F:relic','an ancient relic'],elder:['F:ebark','some elder bark'],ice:['F:fcrys','a frost crystal'],moon:['F:mdust','some moon dust'],mire:['F:mmoss','some mire moss'],blood:['F:bvial','a vial of old blood'],grove:['F:esilk','some elven silk']};
function rgDrop(t,d){const c=Math.max(1,Math.round(d.cl*(d.mb?10+Math.random()*10:2+Math.random()*2)*(1+P.kit.coin)*dv('gold')));G.purse=(G.purse||0)+c;splat(P.x,P.y-34,'+'+c+' coins','#e8c020');sfx('coin',60);
 const m=[],[id,nm]=RGMAT[d.rg];if(Math.random()<(d.mb?.5:1/8)){if(!invAdd(id))G.claim.push(id);G.log[id]=1;m.push(nm)}
 if(RGWD[t]&&Math.random()<1/25){const r=RGWD[t];if(!invAdd(r))G.claim.push(r);G.log[r]=1;m.push(iName(r)+'!');sfx('boss')} /* the Count's rapier (data/weapon-kinds.js) */
 const ai=ARTS.findIndex(a=>a.bd===t);if(ai>=0&&Math.random()<1/25){const r='r:'+ai;if(!owned(r))delete G.dur[r];if(!invAdd(r))G.claim.push(r);G.log[r]=1;m.push('the '+ARTS[ai].n+'!');sfx('boss')}
 if(m.length){sfx('drop');note('The '+d.n.replace(/ \(.*/,'').replace(/^The /,'').toLowerCase()+' drops '+m.join(' and ')+(m[m.length-1].endsWith('!')?'':'!'),3.5)}
 if(d.mb)note(d.n.replace(/ \(.*/,'')+' falls! It will be back in about '+(d.rg==='gloam'?3:2)+' minutes.',3.5);save()}
function caveDrop(t){xDrop(t);pkDrop(t);const d=ANI[t];if(d.rg==='realm')return rlDrop(t,d);if(d.rg)return rgDrop(t,d);if(d.orc){const c=Math.max(1,Math.round(d.cl*(d.mb?10+Math.random()*10:2+Math.random()*2)*(1+P.kit.coin)*dv('gold')));G.purse=(G.purse||0)+c;splat(P.x,P.y-34,'+'+c+' coins','#e8c020');sfx('coin',60);
  const ch=d.mb?.2:.1,L=[[t==='orca'?'F:cstring':'F:otooth',t==='orca'?'a composite bowstring':'an orc tooth'],['F:oheart','an orc heart']];if(d.mb)L.push(['F:otooth','an orc tooth']);let m=[];
  for(const [id,nm] of d.mb?[L[0],L[1]]:L)if(Math.random()<ch){if(!invAdd(id))G.claim.push(id);G.log[id]=1;m.push(nm)}
  if(m.length){sfx('drop');note('The '+d.n.replace(/ \(.*/,'').toLowerCase()+' drops '+m.join(' and ')+'!',3)}if(d.mb)note('The orc warlord falls! He will be back in about 2 minutes.',3.5);save();return} /* it2: 1 in 10 (the warlord 1 in 5) */
 if(d.gob){const c=Math.max(1,Math.round(d.cl*(d.mb?10+Math.random()*10:2+Math.random()*2)*(1+P.kit.coin)*dv('gold')));G.purse=(G.purse||0)+c;splat(P.x,P.y-34,'+'+c+' coins','#e8c020');sfx('coin',60);
  if(G.q&&!G.q.rl&&G.q.t==='goblin'&&G.q.k<G.q.n){G.q.k++;if(G.q.k>=G.q.n)note('Slayer task complete! Report to Sir Aldric',3.5)} /* wild goblins count for a goblin task */
  const ch=d.mb?.2:.1,L=[['F:gear','a goblin ear'],['F:bladder','a full bladder']];if(t==='goba'||d.mb)L.push(['F:vine','a vine string']);const m=[];
  for(const [id,nm] of L)if(Math.random()<ch){if(!invAdd(id))G.claim.push(id);G.log[id]=1;m.push(nm)}
  if(m.length){sfx('drop');note('The '+d.n.replace(/ \(.*/,'').toLowerCase()+' drops '+m.join(' and ')+'!',3)}if(d.mb)note('The goblin ravager falls! He will be back in about 2 minutes.',3.5);save();return} /* it2: 1 in 10 each (the ravager 1 in 5) */
 if(t==='ent'){if(Math.random()<.25&&invAdd('l:6')){G.log['l:6']=1;sfx('drop');note('The ent drops a dark oak log!',3);save()}
  if(Math.random()<1/15){if(!invAdd('F:entl'))G.claim.push('F:entl');G.log['F:entl']=1;sfx('drop');note('The ent drops an ent limb! (for the Entwood staff)',3.5);save()}return} /* it2: 1 in 15 */
 if(t==='ghoul'||t==='wraith'||t==='troll'){let m=null; /* the old shaft's monsters: lamp oil often, a gem now and then */
  if(Math.random()<.4&&invAdd(mkS('i:4',2))){G.log['i:4']=1;m='Some lamp oil.'}
  if(Math.random()<(t==='troll'?.15:.08)){const id=gemRock();if(!invAdd(id))G.claim.push(id);G.log[id]=1;m=(m?m+' And ':'')+'A '+iName(id).toLowerCase()+'!'}
  if(m){sfx('drop');note(m,3)}save();return}
 if(t==='bat'){const c=Math.max(1,Math.round(d.lv/3*(2+Math.random()*2)*(1+P.kit.coin)*dv('gold')));G.purse=(G.purse||0)+c;splat(P.x,P.y-34,'+'+c+' coins','#e8c020');sfx('coin',60);save();return} /* it2 (2026-12-12): a bat you kill gives coins (and bones); its loot only comes from a Hunter catch (batLoot) */
 mineLoot(t)}
function batLoot(){mineLoot('bat')} /* a bat caught in a trap: the bat's lantern and lamp oil */
function mineLoot(t){const k={bat:0,vampire:1,werewolf:2}[t];if(k==null)return;let m=null;
 if(Math.random()<.1){const id='i:'+k;if(!invAdd(id))G.claim.push(id);G.log[id]=1;m='The '+ANI[t].n.toLowerCase()+' dropped a '+LANT[k][0].toLowerCase()+'!'}
 if(Math.random()<.25){if(invAdd('i:4')){G.log['i:4']=1;m=(m?m+' And ':'')+'Some lamp oil.'}}
 if(m){sfx('drop');note(m,3)}save()}
function lantIcon(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle='#4a4a52';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,-16,4,0,7);ctx.stroke();ctx.fillStyle='#3a3a42';ctx.fillRect(-9,-12,18,4);ctx.fillRect(-9,10,18,4);
 ctx.fillStyle='rgba(255,210,120,.85)';ctx.fillRect(-7,-8,14,18);ctx.fillStyle='#fff4c0';ctx.beginPath();ctx.ellipse(0,2,3,5,0,0,7);ctx.fill();ctx.fillStyle='#3a3a42';ctx.fillRect(-9,-8,2,18);ctx.fillRect(7,-8,2,18);ctx.restore()}
function drawHooks(z,only){const t=performance.now()/1000;(HOOKS[z]||[]).forEach(([x,y],i)=>{if(only!=null&&i!==only)return;const on=hung(z,i);
 if(z===9){ctx.fillStyle='#4a3018';ctx.fillRect(x-3,y-40,6,44);ctx.fillRect(x-3,y-40,14,4)}else{ctx.fillStyle='#3a3a42';ctx.fillRect(x-1,y-14,3,8);ctx.fillRect(x-1,y-14,8,3)}
 if(on){const gx=z===9?x+10:x+6,gy=z===9?y-18:y+6;const g=ctx.createRadialGradient(gx,gy,2,gx,gy,40+Math.sin(t*6+i)*2);g.addColorStop(0,'rgba(255,220,140,.45)');g.addColorStop(1,'rgba(255,220,140,0)');ctx.fillStyle=g;ctx.fillRect(gx-44,gy-44,88,88);lantIcon(gx,gy,.75)}})}
const DKC=document.createElement('canvas');DKC.width=W;DKC.height=H;const DKX=DKC.getContext('2d');
