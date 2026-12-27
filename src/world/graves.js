/* ===== gravestones ===== */
/* Falling costs you a few things for a while (it2, 2026-12-23: "you drop a few items at a gravestone and have 15 minutes to get them; if you don't get to
   them in time they go to the closest town, a new npc gravedigger where he will return them for gold; in dungeons they wait in a chest at the start").
   Out in the world (knockOut, world/hunting.js): up to GRN things from your bag and the half of the pouch you drop lie at a gravestone where you fell,
   GVT seconds of playing time. Then the things go to the gravedigger of the nearest town (npcs/gravedigger-*.js, ids gd0.. with the same numbers as the
   cartographers cg0..) and the coins are gone. In a dungeon (fightEnd, combat/rewards.js) they wait in a chest inside its door, for as long as it takes.
   The Forgotten Realm keeps its own rule (rlLose), and Chaos and Mayhem, which always end in a fall, take nothing.
   All of it is in your own save and on your own screen: nothing here is in the shared world.
   G.grv = [{z, x, y: where, w: [world x, y] for the maps and the nearest town, t: seconds left, c: coins, L: [things]}]
   G.grd = [[gravedigger's number, thing]]      G.dch = {dungeon's key: {c, L}} */
const GVT=900,GRN=5;
/* what never falls out of your bag: tools, sacks and the hobo stick, pets, capes, and the things of a quest */
const grSafe=v=>{const b=sBase(v);return /^([xyotCHkszed]:|F:pan|F:tinder|F:guide|F:rift|F:deed|i:3$)/.test(b)||noTrade(b)};
const grAll=()=>(G.grv||[]).flatMap(q=>q.L).concat((G.grd||[]).map(q=>q[1]),Object.values(G.dch||{}).flatMap(q=>q.L));
const grN=n=>n+' thing'+(n===1?'':'s');
/* takes up to GRN things out of the bag */
function grPick(){const I=G.inv.map((v,i)=>v&&!grSafe(v)?i:-1).filter(i=>i>=0),L=[];while(L.length<GRN&&I.length){const i=I.splice(Math.floor(Math.random()*I.length),1)[0];L.push(G.inv[i]);G.inv[i]=null}return L}
/* the last safe spot you stood on: out of the lava, and for the caves the way in */
let GVSP=null,GRW=null,GRTM=0;
function grSpot(z,x,y){const o=WO[z],s=GVSP&&GVSP.z===z?GVSP:null,hot=o&&z!==RLM&&lavaNear(o[0]+x,o[1]+y);if(hot&&s){x=s.x;y=s.y}return {z,x:Math.round(x),y:Math.round(y),w:o?[Math.round(o[0]+x),Math.round(o[1]+y)]:GRW?GRW.slice():[WO[0][0]+400,WO[0][1]+396]}}
/* you fell at (x, y) of zone z and dropped c coins: the gravestone. Says what lies there */
function grFall(z,x,y,c){const L=grPick();if(!L.length&&!(c>0))return '';G.grv.push(Object.assign(grSpot(z,x,y),{t:GVT,c:c||0,L}));
 return ' '+(L.length?grN(L.length)+(c>0?' and ':''):'')+(c>0?c.toLocaleString()+' coins':'')+' lie at your gravestone: you have 15 minutes to fetch them.'}
/* the nearest town's gravedigger */
const grTown=w=>{let b=null,bd=1e18;for(const c of cgList()){const d=(c.wx-w[0])**2+(c.wy-w[1])**2;if(d<bd){bd=d;b=c}}return b};
const grDig=k=>NPCREG.find(o=>o.id==='gd'+k);
function grStep(dt){if(!G||!P||!G.grv)return;
 GRTM-=dt;if(GRTM<=0&&state==='town'&&WO[P.zn]&&!rlIn(P)){GRTM=.5;const o=WO[P.zn],x=o[0]+P.x,y=o[1]+P.y;if(!lavaNear(x,y))GVSP={z:P.zn,x:P.x,y:P.y};GRW=[Math.round(x),Math.round(y)]}
 for(const q of G.grv){const t0=q.t;q.t-=dt;if(q.L.length&&t0>120&&q.t<=120)note('Two minutes left to reach your gravestone.',4)}
 for(const q of G.grv.filter(q=>q.t<=0)){const c=grTown(q.w),k=c?c.k:0,g=grDig(k);for(const v of q.L)G.grd.push([k,v]);G.grv=G.grv.filter(o=>o!==q);
  note(q.L.length?'Your gravestone has crumbled. '+(g?g.name:'The gravedigger')+', the gravedigger in '+(c?c.town:'the town square')+', has '+grN(q.L.length)+' of yours.':'Your gravestone has crumbled, and the coins with it.',7);save()}
 if(state==='play'&&DCHP)dchStep()}
const grNear=()=>P&&state==='town'&&G.grv?G.grv.find(q=>q.z===P.zn&&Math.hypot(q.x-P.x,q.y-P.y)<60)||null:null;
/* puts back what fits; what doesn't stays where it is */
function grGive(q){let n=0;const c=q.c||0;if(c){G.purse=(G.purse||0)+c;q.c=0}q.L=q.L.filter(v=>{if(!invAdd(v))return true;n++;return false});if(n||c)sfx('coin');
 const s=(n?grN(n):'')+(n&&c?' and ':'')+(c?c.toLocaleString()+' coins':'');return q.L.length?(s?'You take back '+s+'. ':'')+'Your bag is full: '+grN(q.L.length)+' still here.':'You take back '+s+'.'}
function grTake(){const q=grNear();if(!q)return;note(grGive(q),4);if(!q.L.length)G.grv=G.grv.filter(o=>o!==q);save()}
/* ---- the chest inside a dungeon's door ---- */
let DCHP=null,DCHT='';
const dchKey=()=>mode==='chaos'||mode==='mayhem'||mode==='week'?'':mode==='keep'?'k':spOn()?'d'+dgI():mode==='fone'?'f':'a'+cur;
function dchFall(c){const k=dchKey();DCHT='';if(!k)return;const L=grPick();if(!L.length&&!c)return;const q=G.dch[k]=G.dch[k]||{c:0,L:[]};q.c+=c;q.L.push(...L);
 DCHT=(L.length?grN(L.length)+(c?' and ':''):'')+(c?c.toLocaleString()+' coins':'')+' wait in a chest just inside the door'}
/* a fight begins: is there a chest of yours here? */
function dchSet(){const k=dchKey(),q=k&&G.dch&&G.dch[k];DCHP=q?{k,x:P.x+62,y:P.y-6}:null}
function dchStep(){const q=G.dch[DCHP.k];if(!q){DCHP=null;return}if(!earn()||P.ghost||P.hp<=0)return;if(mode!=='keep'&&Math.hypot(P.x-DCHP.x,P.y-DCHP.y)>(DCHP.w?90:44)){DCHP.w=0;return}if(DCHP.w)return;
 note((mode==='keep'?'By the gate stands a chest with your things. ':'')+grGive(q),4);if(!q.L.length){delete G.dch[DCHP.k];DCHP=null}else if(mode==='keep')DCHP=null;else DCHP.w=1;save()}
/* ---- the gravedigger's screen ---- */
const grFee=v=>Math.max(50,Math.round((iPrice(sBase(v))||0)*qty(v)/10));
let GRP=0;
function grBuy(q){const c=grFee(q[1]);if(cash()<c){note('That costs '+c.toLocaleString()+' coins.',3);return false}if(!invAdd(q[1])){note('Your inventory is full!',3);return false}spend(c);G.grd.splice(G.grd.indexOf(q),1);sfx('coin');save();return true}
function shopGrave(){const k=+tab.slice(2),L=G.grd.filter(q=>q[0]===k),n=18,pg=Math.max(1,Math.ceil(L.length/n));GRP=Math.min(GRP,pg-1);
 /* what lies elsewhere */
 const M=[];for(const q of G.grv)M.push('A gravestone of yours '+(q.w?'near '+grTown(q.w).town:'')+' stands '+grTime(q.t)+' more.');const by={};for(const q of G.grd)if(q[0]!==k)by[q[0]]=(by[q[0]]||0)+1;for(const j in by){const g=grDig(j),c=cgOf('cg'+j);M.push((g?g.name:'Another gravedigger')+' in '+(c?c.town:'another town')+' has '+grN(by[j])+' of yours.')}
 if(!L.length){card(W/2-260,130,520,120);tx('Nothing of yours has come in here.',W/2,170,'#e8e0d0',15,'center');tx('Things nobody fetches from a gravestone within 15 minutes',W/2,200,'#bbb',11,'center');tx('go to the gravedigger of the nearest town.',W/2,216,'#bbb',11,'center')}
 else{tx('Brought in from your gravestone. Click a thing to pay the fee and take it back.',W/2,112,'#ccc',12,'center');
  L.slice(GRP*n,GRP*n+n).forEach((q,i)=>{const v=q[1],x=34+(i%3)*246,y=124+Math.floor(i/3)*54,hov=inR(x,y,236,48),c=grFee(v);card(x,y,236,48,hov);drawIcon(sBase(v),x+6,y+5,38);tx(iName(v).slice(0,26)+(qty(v)>1&&iName(v).indexOf(' x')<0?' x'+qty(v):''),x+52,y+21,'#fff',11);tx(c.toLocaleString()+' coins',x+52,y+38,cash()>=c?'#9d9':'#f88',11);BT.push({x,y,w:236,h:48,fn:()=>grBuy(q)});if(hov)tip=iTip(v)});
  if(L.length>1){const t=L.reduce((s,q)=>s+grFee(q[1]),0);btn(W/2-125,H-104,250,30,'Take it all back: '+t.toLocaleString(),()=>{for(const q of L)if(!grBuy(q))break},null,cash()<t)}
  if(pg>1){btn(W/2-230,H-104,80,30,'Back',()=>{GRP=Math.max(0,GRP-1)},null,!GRP);btn(W/2+150,H-104,80,30,'More',()=>{GRP=Math.min(pg-1,GRP+1)},null,GRP>=pg-1)}}
 if(!L.length)M.slice(0,6).forEach((s,i)=>tx(s,W/2,284+i*20,'#e8d8a8',12,'center'))}
for(const o of NPCREG)if(/^gd\d+$/.test(o.id))SHOPFN[o.id]=shopGrave;
const grTime=t=>{t=Math.max(0,Math.ceil(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
/* ---- how it looks ---- */
const grMound3=c=>[].concat(sph3(0,0,12,11,c||'#5a4632',{n:9,m:4,sy:.32}),sph3(0,0,20,9,c||'#5a4632',{n:9,m:4,sy:.28}));
const grStone3=()=>[].concat(tomb3('#a8a8b8'),grMound3(),[-7,-3,2,6].map((x,i)=>sph3(x,3.4,14+(i%2)*5,1.7,['#e86a7a','#f0e0f8','#f0c040','#8a9af0'][i],{n:5,m:3})).flat());
const grSpade3=()=>[].concat(sph3(0,0,0,9,'#5a4632',{n:9,m:4,sy:.5}),grp3({y:2,rz:.18},lat3(0,0,0,.9,.9,24,6,'#7a5a34'),box3(-3.4,24,-1,3.4,26,1,'#6a4a28'),box3(-3.4,-4,-.6,3.4,4,.6,'#8a8a92')));
const grDchest3=()=>[].concat(hdChest3(),box3(-3,5,9,3,9,10,'#ffe070',1));
/* called for every zone drawn, next to the loot boxes */
function graveW(z,o){if(!G.grv||RLD)return;const nr=grNear();for(const q of G.grv)if(q.z===z)UP3.push({wx:o[0]+q.x,wy:o[1]+q.y,f:()=>{OX3=o[0];OY3=o[1];U3(q.x,q.y);const p=.5+.5*Math.sin(performance.now()/500);ctx.globalAlpha=.25+.2*p;ctx.fillStyle='#c8d8ff';ctx.beginPath();ctx.ellipse(q.x,q.y+4,34,34*SP3,0,0,7);ctx.fill();ctx.globalAlpha=1;litW(q.x,q.y,26,90,'190,210,255');sh3(q.x,q.y,14);m3('grv',grStone3,q.x,q.y,CAMYAW,8,false,{st:1,sc:1.5});
  U1(q.x,q.y);tx(nr===q?'[E] TAKE YOUR THINGS':'YOUR GRAVESTONE',q.x,q.y-50*ZM,nr===q?'#ffff80':'#dfe6ff',11,'center');tx(grTime(q.t),q.x,q.y-50*ZM+13,q.t<120?'#ff9080':'#c8d0e8',11,'center')}})}
/* the little plot behind each gravedigger */
let GRPL=null;function gravePlots(px,py){if(RLD)return;if(!GRPL)GRPL=NPCS.filter(n=>/^gd\d+$/.test(n.id)).map(n=>{const o=WO[n.z||0];return [o[0]+n.x,o[1]+n.y]});
 for(const [x,y] of GRPL)if(Math.abs(x-px)<900*VFR&&Math.abs(y-py)<800*VFR)[[-46,-34,0],[-6,-48,1],[36,-36,2],[52,2,3]].forEach(([a,b,i])=>UP3.push({wx:x+a,wy:y+b,f:()=>{OX3=OY3=0;U3(x+a,y+b);sh3(x+a,y+b,9);m3(i===3?'grsp':'grpl'+i,i===3?grSpade3:()=>[].concat(tomb3(['#8a8a98','#9a968a','#7c8488'][i]),grMound3('#54432f')),x+a,y+b,CAMYAW,8,false,{st:1})}}))}
/* the chest, among the arena's things (arena3) */
function dchProp(L){if(DCHP&&mode!=='keep')L.push({x:DCHP.x,y:DCHP.y,k:'dch',mk:grDchest3,yw:CAMYAW,sh:14})}
/* a small stone on the maps for each gravestone; gives the hover tips for the big one */
function gvMark(x0,y0,k,r){const L=[];for(const q of G.grv||[]){if(q.z===RLM)continue;const x=x0+(q.w[0]-WX0)*k,y=y0+(q.w[1]-WY0)*k,p=1+.12*Math.sin(performance.now()/300);for(const [m,c] of [[1.35*p,'#1a1a22'],[p,'#e8ecff']]){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y-r*.3,r*.8*m,Math.PI,0);ctx.lineTo(x+r*.8*m,y+r*m);ctx.lineTo(x-r*.8*m,y+r*m);ctx.fill()}ctx.fillStyle='#4a4a5a';ctx.fillRect(x-r*.12,y-r*.7,r*.24,r*1.1);ctx.fillRect(x-r*.4,y-r*.4,r*.8,r*.24);
  L.push({x,y,n:'Your gravestone ('+grTime(q.t)+' left)'+(WO[q.z]?'':', in the cave here')})}return L}
/* ===== end of gravestones ===== */
