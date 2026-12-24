/* ---- teleport stones (it2, 2026-12-12: "1a 2a, 3 magic level: harder areas require higher level, 4a 5a") ----
   One in the town square, by every region camp, in the elven town and at Dawnwatch Keep. Walk up to one to attune to it
   (G.tps, by id, so the list can grow); then any stone, or the house teleporter, takes you to any stone you know, if your
   Magic level is high enough. Free. Never in a fight: not in a dungeon, and not for 8 s after a monster hits you (TPHIT,
   this computer only). Online it is order 'tp' with s, the stone's id. Not solid: you walk round its glow.
   Add a stone for every new town or camp. {id, n name, z zone, x, y (zone units), lv Magic level} */
const TPTOWN=[340,250],TPKEEP=[420,615],TPOFF=[165,45]; /* where the town's and the keep's stones stand; each camp's is TPOFF from its fire */
var TPHIT=-1e9;
const TPS=(()=>{const L=[{id:'town',n:'The town square',z:0,x:TPTOWN[0],y:TPTOWN[1],lv:1}],c=(z,id,n,lv)=>{const f=RCAMP[z].f,d=z===28?[-95,55]:TPOFF;L.push({id,n,z,x:f[0]+d[0],y:f[1]+d[1],lv})};
 c(23,'ruin','Ancient Ruins camp',15);c(24,'elder','Elder Woods camp',25);c(26,'moon','Moonshadow Lake camp',30);c(25,'ice','Icewind Wilderness camp',35);
 c(27,'mire','The Mire camp',35);c(28,'elft','The elven town',45);c(29,'desert','Blazing Desert camp',50);c(30,'volc','Ember Volcano camp',60);
 c(31,'isle','Seafarer Isle camp',70);c(32,'frost','Frostpeak camp',85);for(const z in NRG)c(+z,...NRG[z].tp); /* the new regions' camps (2b) */{const g=GDL.find(q=>q.k==='mine');L.push({id:'doak',n:'The Dark Oak',z:0,x:g.x-WO[0][0]+520,y:g.y-WO[0][1]+385,lv:20})} /* by the Miners' Guild */L.push({id:'keep',n:'Dawnwatch Keep',z:33,x:TPKEEP[0],y:TPKEEP[1],lv:20});return L})();
for(const S of STL)if(S.padT)TPS.push(S.padT); /* the new towns' teleport pads */
/* ================= the inns (it2, 2026-12-14) =================
   "Each town with inhabitants gets an inn in their style, with an innkeeper you talk to to make it where you respawn, for a large fee."
   One inn in the town (inside the palisade), the elven town and every village, fort, outpost and cove (STL). Each is placed
   at load by the same search on every computer (dsin / dcos, + - * /), is solid for walking (innBlk, in wildBlk) and faces the middle of its
   town. INNS[i] = {n: inn, t: town, s: style, x, y (middle), r (facing, 0 south 1 east 2 north 3 west), w, d (box), kx, ky (innkeeper),
   sx, sy (where you wake up)}. Knocked out out in the world, you wake at yours (the kit's inn, so everyone online agrees); 50,000 each time
   you set it, and back to the town square for free. A dungeon death still takes you out by its door, in its own town */
const INNFEE=50000,INNSZ=[128,88];
const INNNM={humans:['The Gilded Goblet','The Sleeping Fox','The Oak and Ale','The Wayfarer\'s Rest','The Copper Kettle'],elves:['The Silver Leaf','The Moonpetal','The Starbloom Hall','The Willow Lantern','The Dewdrop House','The Fern and Feather'],
 sand:['The Oasis House','The Dune Rose'],mesa:['The Dune Rose'],dwarves:['The Anvil and Tankard','The Deep Hearth'],forgotten:['The Ember Hearth'],ice:['The Snowdrift Lodge']};
const INNK=['Bram','Mirella','Osric','Tilda','Fenwick Jr.','Hollis','Greta','Aldo','Maeve','Corran','Isolde','Dunstan','Perrin','Wren'];
var INNS=null; /* (var: walking asks innBlk before the inns are placed, below with the trees) */
function mkInns(){INNS=[];return (()=>{const L=[],boxOK=(x,y,w,d,ex)=>{for(let i=0;i<=8;i++)for(let j=0;j<=6;j++){const px=x-w/2-24+(w+48)*i/8,py=y-d/2-24+(d+48)*j/6;
   if((ex&&!ex(px,py))||!freeAt(px,py)||gSm(px,py,1)>.25||roadD(px,py)<34)return false}
  for(const t of TPS){const q=WO[t.z];if(q&&Math.abs(q[0]+t.x-x)<w/2+110&&Math.abs(q[1]+t.y+(t.pad?44:0)-y)<d/2+110)return false}
  for(const v of VSTOP)if(Math.abs(v.wx-x)<w/2+90&&Math.abs(v.wy-y)<d/2+90)return false;
  for(const n of NPCS){const q=WO[n.z||0];if(n.id!=='wt'&&q&&Math.abs(q[0]+n.x-x)<w/2+60&&Math.abs(q[1]+n.y-y)<d/2+60)return false}
  for(const I of L)if(Math.abs(I.x-x)<(w+I.w)/2+60&&Math.abs(I.y-y)<(d+I.d)/2+60)return false;return true},
 put=(x,y,f,t,s)=>{const [w,d]=f%2?[INNSZ[1],INNSZ[0]]:INNSZ,[fx,fy]=IBF[f],i=L.length,nm=INNNM[s];L.push({i,n:nm[L.filter(q=>q.s===s).length%nm.length],t,s,x,y,r:f,w,d,kx:x,ky:y,sx:x+fx*(INNSZ[1]/2+56),sy:y+fy*(INNSZ[1]/2+56),k:INNK[i%INNK.length]})}, /* kx, ky: ibInns */
 add=(t,s,cx,cy,r0,r1,ex,S)=>{s=STY[s]&&s!=='none'?s:'humans';for(let r=r0;r<=r1;r+=24)for(let j=0;j<24;j++){const a=j*Math.PI/12+r*.013,x=Math.round(cx+dcos(a)*r),y=Math.round(cy+dsin(a)*r*.85),
   dx=cx-x,dy=cy-y,f=Math.abs(dy)>=Math.abs(dx)&&dy>0?0:dx>0?1:3, /* facing the middle, but never away from the camera */[w,d]=f%2?[INNSZ[1],INNSZ[0]]:INNSZ;
   if(S&&S.P.some(q=>{const m=/^(pad|cart|boat|hearth|light|keep|gate)$/.test(q.k)||q.m==='fount'||q.cm==='well'?130:50;return Math.abs(q.x-x)<w/2+m&&Math.abs(q.y-y)<d/2+m}))continue;if(!boxOK(x,y,w,d,ex))continue;
   const fx=[0,1,0,-1][f],fy=[1,0,-1,0][f];{let ok=true;for(let u=-50;u<=50&&ok;u+=20)for(let v=INNSZ[1]/2+8;v<=INNSZ[1]/2+100;v+=18){const px=x+fx*v-fy*u,py=y+fy*v+fx*u;if(!freeAt(px,py)||gSm(px,py,1)>.25||innBlk(px,py)){ok=false;break}}if(!ok)continue} /* room in front of the door */
   put(x,y,f,t,s);return}};
 put(400,832,0,'the town','humans'); /* on the main street south of the square (it2, 2026-12-15): clear of the gardens and houses, now you can see in */
 {const o=WO[28];put(o[0]+ELD[3][0],o[1]+ELD[3][1]-45,0,'the elven town','elves');L[1].up=1} /* up in the trees, on a deck of its own (it2, 2026-12-15) */
 {const o=WO[33];put(o[0]+720,o[1]+856,3,'Dawnwatch Keep','humans');L[2].gone=1} /* taken down (it2, 2026-12-15): it keeps its number, as saves name inns by number, and its clearing, where the carriage stands now (save.js gives its guests their 50,000 back) */
 for(const S of STL)if(S.tree){const o=WO[28];put(o[0]+S.tree.inn[0],o[1]+S.tree.inn[1],0,S.n,S.c);L[L.length-1].up=1} /* on a deck of its village (it keeps its number) */
  else if(S.rm)put(S.x-290,S.y+335,0,S.n,'mesa'); /* Redmesa's, on its market */
  else if(/^(village|fort|outpost|cove|camp)$/.test(S.k)&&S.c!=='pirate')add(S.n,S.c,S.x,S.y,S.k==='fort'?140:160,620,null,S);
 for(const h of DH)if(h.town){const i=L.length,nm=INNNM.dwarves;L.push({i,n:nm[L.filter(q=>q.s==='dwarves').length%nm.length],t:h.n,s:'dwarves',x:-1e9,y:-1e9,r:0,w:INNSZ[0],d:INNSZ[1],kx:-1e9,ky:-1e9,sx:h.ik[0],sy:h.ik[1]+30,k:INNK[i%INNK.length],dh:h.i})} /* down in the dwarven halls: no building out in the world, you wake up by the innkeeper */
 return L})()}
function innBlk(x,y){return ibBlkW(x,y)} /* (in wildBlk: every building you walk into, the inns and Veylin's shop) */
const innOf=p=>{const i=p&&p.kit?p.kit.inn:-1;return isI(i,0,INNS.length-1)&&!INNS[i].gone?INNS[i]:null};
const innNear=()=>{if(P&&DHZ(P.zn))return state==='town'?dhInnNear():null;if(!P||rlIn(P)||state!=='town'||!WO[P.zn])return null;const x=WO[P.zn][0]+P.x,y=WO[P.zn][1]+P.y;const b=ibAtW(x,y,P.zn===ELZ);return b&&b.inn&&Math.hypot(b.I.kx-x,b.I.ky-y)<68?b.I:null}; /* inside, at the counter */
/* an inn, in its town's style: bigger than the houses, two floors, warm windows, a sign with a tankard on it and lanterns by the door */
function innModel(s){const S=STY[s],F=[],a=(...q)=>{for(const L of q)F.push(...L)},W2=INNSZ[0]/2,D2=INNSZ[1]/2,gl=s==='forgotten'?'#ff6a2a':s==='elves'?'#e8f0a0':'#ffd27a',
  beam=s==='elves'?S.tr:s==='humans'?'#4a3018':S.tr,low=s==='humans'?'#9a948a':S.w,up=s==='humans'?'#e8dcc0':S.w2,roof=s==='humans'?'#8a3a2a':S.rf;
 a(box3(-W2-2,0,-D2-2,W2+2,4,D2+2,shade(low,-18)),box3(-W2+2,4,-D2+2,W2-2,28,D2-2,low),box3(-W2,28,-D2,W2,52,D2,up)); /* base, ground floor, the upper floor jutting out */
 if(s==='humans'||s==='elves'){for(let x=-W2+4;x<=W2-4;x+=20)a(box3(x-1.5,28,D2,x+1.5,52,D2+.8,beam),box3(x-1.5,28,-D2-.8,x+1.5,52,-D2,beam));
  for(const y of[28,51])a(box3(-W2,y,D2,W2,y+1.6,D2+.9,beam),box3(-W2,y,-D2-.9,W2,y+1.6,-D2,beam));for(let z=-D2+4;z<=D2-4;z+=20)for(const x of[-W2-.8,W2])a(box3(x,28,z-1.5,x+.8,52,z+1.5,beam))}
 else for(const x of[-W2,W2])for(const z of[-D2,D2])a(box3(x-5,0,z-5,x+5,56,z+5,S.w2)); /* stone corners */
 if(s==='sand'||s==='mesa'){a(box3(-W2-1,52,-D2-1,W2+1,56,D2+1,S.w2));for(let x=-W2;x<W2-4;x+=12)a(box3(x,56,-D2-1,x+6,61,-D2+5,S.w2),box3(x,56,D2-5,x+6,61,D2+1,S.w2));a(sph3(-W2/3,56,0,30,S.rf,{n:12,m:7}),lat3(-W2/3,86,0,2,0,8,6,S.tr));
  const z1=D2+26;for(const x of[-40,40])a(box3(x-1,0,z1-1,x+1,26,z1+1,'#6a4426'));for(let k=0;k<8;k++)a(box3(-42+k*84/8,24,D2,-42+(k+1)*84/8,26,z1+2,k%2?S.bn:'#f4ead8'))} /* a flat roof, a dome, a striped awning */
 else{const h=s==='dwarves'?20:s==='elves'?40:32;a(pri3(-W2-8,52,-D2-10,W2+8,D2+10,h,roof));
  if(s==='elves')a(box3(-W2-8,51,D2+8,W2+8,53,D2+11,S.tr),box3(-W2-8,51,-D2-11,W2+8,53,-D2-8,S.tr));
  const ch=s==='forgotten'?'#2a2226':s==='elves'?S.w2:'#7a746a';a(box3(W2-26,52,-D2+10,W2-14,52+h+16,-D2+22,ch),box3(-W2+14,52,D2-22,-W2+26,52+h+10,D2-10,ch));
  if(s==='dwarves'||s==='forgotten')a(box3(W2-24,52+h+16,-D2+12,W2-16,52+h+17,-D2+20,'#ff7a2a',1))}
 a(box3(-12,0,D2-2,12,29,D2+2.2,'#4a2c16'),box3(-12,0,D2+2.2,12,4,D2+2.5,'#d89a50',1),box3(-12,4,D2+2.2,12,9,D2+2.4,'#9a6430',1),box3(-12,9,D2+2.2,12,15,D2+2.3,'#6e4422'),box3(-14,0,D2-2,-12,31,D2+3.4,beam),box3(12,0,D2-2,14,31,D2+3.4,beam),box3(-15,29,D2-2,15,32,D2+3.4,beam),
  box3(-25,0,D2+1,-14.4,27,D2+3.4,'#6a4426'),box3(14.4,0,D2+1,25,27,D2+3.4,'#6a4426'),box3(-17,12,D2+3.4,-15.4,15,D2+4.2,'#e8c040'),box3(15.4,12,D2+3.4,17,15,D2+4.2,'#e8c040')); /* the double doors stand open, warm light inside (it2, 2026-12-15) */
 for(const x of[-W2+18,-W2+40,W2-40,W2-18])a(box3(x-6,11,D2-2,x+6,22,D2-1,gl,1),box3(x-7,10,D2-1.6,x+7,11,D2,beam));
 for(const x of[-W2+18,-W2+44,W2-44,W2-18])a(box3(x-6,35,D2,x+6,46,D2+1,gl,1),box3(x-7,34,D2+.6,x+7,35,D2+1.4,beam));
 for(const x of[-W2+24,W2-24])a(box3(x-6,12,-D2-1,x+6,22,-D2+2,gl,1)); /* lit windows */
 if(KHI())a(kp('tank',{x:27,y:41,z:D2,fr:1,b:20,cols:['#6a4426']}));else a(box3(26,40,D2,28,42,D2+18,'#2a1a10'),box3(20,25,D2+14,34,38,D2+16,'#6a4426'),box3(19,24,D2+13.6,35,25,D2+16.4,beam),box3(24,28,D2+16,30,34,D2+16.6,'#e8c040'),box3(24,34,D2+16,30,36,D2+16.6,'#ffffff'),box3(30,29,D2+16,31.5,33,D2+16.6,'#e8c040')); /* the sign: a tankard */
 for(const x of[-20,20])a(kp('lamp',{x:x*1.45,y:27,z:D2,fr:1,b:20},box3(x-.6,26,D2,x+.6,28,D2+4,'#2a1a10'),lat3(x,20,D2+4,2.6,2.6,6,8,'#ffe890',{e:1}),lat3(x,26,D2+4,3,0,3,8,'#2a1a10'))); /* lanterns */
 a(box3(-W2+8,5,D2+10,-W2+34,7,D2+16,'#6a4426'),box3(-W2+9,0,D2+11,-W2+11,5,D2+15,'#4a3018'),box3(-W2+31,0,D2+11,-W2+33,5,D2+15,'#4a3018'),lat3(W2-12,0,D2+14,5,5,12,8,'#7a5230'),lat3(W2-24,0,D2+16,5,5,12,8,'#7a5230')); /* a bench and barrels */
 if(s==='elves')for(let i=0;i<10;i++)a(sph3(-W2+6+i*12,30+(i%3)*6,D2+1.5,3.5,i%2?'#4a9a5a':'#3a8a4a',{n:6,m:4,sz:.5}));
 return F}
function innDraw(px,py,u){if(RLD||rlIn(P))return;for(const I of INNS){if(I.gone||!!I.up!==!!u)continue;if(Math.abs(I.x-px)>1100*VFR||Math.abs(I.y-py)>900*VFR)continue;
 if(!(IBI['inn'+I.i].cut>.5))continue; /* the inn itself: ibDraw */
 UP3.push({wx:I.kx,wy:I.ky,f:()=>{OX3=OY3=0;U3(I.kx,I.ky);sh3(I.kx,I.ky,8);const sp=innSpec(I);m3('innk:'+I.i,po=>hum3(sp,po),I.kx,I.ky,CAMYAW+I.r*Math.PI/2,8,false,{});
  const nr=innNear()===I;U1(I.kx,I.ky);tx(nr?'[E] TALK':'Innkeeper '+I.k,I.kx,I.ky-44*ZM,nr?'#ffe890':'#f8e0a0',10,'center')}})}}
const innSpec=I=>{const sp=Object.assign({},folkSpec(I.s,I.i*977+5));sp.top='#e8e0d0';sp.belt='#5a3a22';sp.wp='fist';delete sp.helm;sp.eye=sp.eye==='#ff5020'?'#ff5020':'#2a1a10';return sp};
/* the innkeeper's screen */
let INNI=0;
function innOpen(I){INNI=I.i;NAME.inn=I.n.toUpperCase();GREET.inn='Welcome to '+I.n+', in '+I.t+'! A warm bed and a hot meal.';open({id:'inn'})}
function shopInn(){const I=INNS[INNI];if(!I)return;const cur=isI(G.inn,0,INNS.length-1)?INNS[G.inn]:null,here=cur===I,town=I.t==='the town';
 tx('Innkeeper '+I.k+' · '+I.t,W/2,96,'#e8d8b0',12,'center');
 card(W/2-260,118,520,250,false,false);
 tx('Where you wake up',W/2,146,'#ffd84a',14,'center');
 tx('If you are knocked out anywhere out in the world,',W/2,172,'#ddd',11,'center');tx('you wake up at your inn (and drop half your coin pouch).',W/2,188,'#ddd',11,'center');
 tx('Dying in a dungeon still takes you out by its door.',W/2,204,'#aaa',10,'center');
 tx('You wake up in: '+(cur?cur.n+', '+cur.t:'the town square'),W/2,236,'#9df',12,'center');
 if(here||(town&&!cur))tx('This is already your inn. Sleep well!',W/2,286,'#9d9',12,'center');
 else if(town)btn(W/2-130,266,260,38,'Wake up here again (free)',()=>{G.inn=-1;save();sfx('coin');note('You will wake up in the town again.',3)},'#3a6a30');
 else{btn(W/2-150,266,300,38,'Make this my inn ('+INNFEE.toLocaleString()+')',()=>{if(cash()<INNFEE)return note('You need '+INNFEE.toLocaleString()+' coins.',2);spend(INNFEE);G.inn=I.i;save();sfx('coin');note('A room at '+I.n+' is yours. You will wake up here.',3)},'#3a6a30',cash()<INNFEE);
  tx(cash()<INNFEE?'You need '+INNFEE.toLocaleString()+' coins (bank and pouch).':'Paid from your pouch first, then the bank. Each time you set it.',W/2,320,'#aaa',10,'center')}}
SHOPFN.inn=shopInn;
const tpsHas=id=>id==='town'||!!(G&&Array.isArray(G.tps)&&G.tps.includes(id));
const nearTps=()=>{if(P&&DHZ(P.zn)){if(state!=='town')return null;for(const t of TPS)if(t.z===P.zn&&Math.abs(t.x-P.x)<44&&Math.abs(t.y+22-P.y)<40)return t;return null}if(!P||rlIn(P)||elUp(P)||state!=='town'||!WO[P.zn])return null;const o=WO[P.zn],x=o[0]+P.x,y=o[1]+P.y;for(const t of TPS){const q=WO[t.z];if(!q)continue;const tx_=q[0]+t.x,ty_=q[1]+t.y;if(t.pad?Math.abs(tx_-x)<36&&Math.abs(ty_+44-y)<36:Math.abs(tx_-x)<44&&Math.abs(ty_+22-y)<40)return t}return null}; /* by world position: the pads stand out in the wilds */
function tpsTick(){trTick(); /* the eagles and carts (world/travel.js) */const t=nearTps();if(!t||tpsHas(t.id))return;if(!Array.isArray(G.tps))G.tps=[];G.tps.push(t.id);save();sfx('summon');
 burst(t.x,t.y-40,24,['#c89aff','#ffffff','#7a4ad0'],120,.8,-50);note('You attune to the teleport stone. Any stone can bring you back here'+(t.lv>1?' (needs Magic '+t.lv+')':'')+'.',4)}
const tpsOpts=fromHouse=>TPS.filter(t=>tpsHas(t.id)&&!(P&&!fromHouse&&t.z===P.zn&&nearTps()===t)).sort((a,b)=>a.lv-b.lv).map(t=>[t.n+(G.lv.magic<t.lv?' (Magic '+t.lv+')':''),()=>tpsGo(t.id,fromHouse)]);
function tpsMenu(){const L=tpsOpts(false);if(!L.length)return note('Walk up to other teleport stones to attune to them. Then this one can take you there.',4);
 openMenu('Teleport to',L.concat([['Cancel',()=>{}]]))}
function tpsGo(id,fromHouse){const t=TPS.find(q=>q.id===id);if(!t||!tpsHas(id)||!P)return;
 if(G.lv.magic<t.lv)return note('You need Magic level '+t.lv+' to teleport to the '+t.n+' (you have '+G.lv.magic+').',3);
 if(fromHouse?!nearTele():!nearTps())return note(fromHouse?'Step into the teleporter first.':'Stand by a teleport stone first.',2);
 if(state==='play'||state==='dead'||state==='won')return note('Not in the middle of a fight!',2);
 if(performance.now()-TPHIT<8000)return note('You are in a fight! Get away from the monsters first.',2);
 sfx('summon');burst(P.x,P.y-14,30,['#c89aff','#ffffff','#7a4ad0'],160,.8,-60);MNP=CHP=null;
 if(ONLINE){toTown();order({k:'tp',s:id});return}
 state='town';P.zn=t.z;P.x=t.x;P.y=t.y+44;CX=CY=0;GOTO=null;save();note('Whoosh! '+t.n+'.',2)}
function tpsDraw(z){if(!V3W||RLD)return;const L=[];for(const t of TPS)if(t.z===z&&!t.pad){const nr=!!P&&P.zn===z&&nearTps()===t;
 L.push({k:'tps',x:t.x,y:t.y,sh:22,lab:nr?'[E] TELEPORT':'TELEPORT STONE',lab2:nr||tpsHas(t.id)?'':'walk up to attune',lh:-10,ly:t.y,fx:(x,y)=>{litW(x,y,60,110,'190,140,255');
  const ph=(performance.now()/1000*.5)%1;for(let j=0;j<3;j++){const p=(ph+j/3)%1;ctx.fillStyle='rgba('+(j%2?'200,160,255,':'255,255,255,')+(1-p)+')';ctx.fillRect(x-12+j*12,y-20-p*90,3,3)}}})}
 if(L.length)stand3(z,L)}
Object.assign(ANI,{epir:{n:'Redtide pirate (lvl 64)',lv:1,xp:0,hp:820,d:36,sp:105,r:13,b:'agg',c:'#a83a2a',p:0,hide:'claw',mon:1,cl:64,rg:'emer'},
 egun:{n:'Redtide gunner (lvl 66)',lv:1,xp:0,hp:700,d:38,sp:95,r:13,b:'agg',c:'#3a4a6a',p:0,hide:'claw',mon:1,cl:66,rg:'emer',rng:200},
 ecapt:{n:'Captain Redtide (lvl 78)',lv:1,xp:0,hp:5200,d:52,sp:100,r:22,b:'agg',c:'#8a1a1a',p:0,hide:'claw',mon:1,cl:78,rg:'emer',mb:1,big:1}}); /* the stronghold's crew: like Seafarer Isle's, in red */
Object.assign(CAVE3,{epir:{...CAVE3.spir,top:'#a83a2a',hood:'#7a1a14',wp:'sword'},egun:{...CAVE3.sgun,top:'#6a3a2a',hood:'#4a2a1a'},ecapt:{...CAVE3.sboss,top:'#8a1a1a',arm:'#8a1a1a'}});
const FGRD=[['agarg','ashade','agarg'],['cwolf','vgolem','cimp']]; /* the Forgotten ruins' guards: west (by Frostpeak), east (by the volcano) */
const rcampNear=(z,x,y,r)=>{const q=RCAMP[z];return !!q&&Math.abs(x-q.f[0])<r&&Math.abs(y-q.f[1])<r};
{const n0=HUNT.length;for(let i=0;i<n0;i++){const [z,t,x,y]=HUNT[i];if(!RGZ(z)||z>=43||ANI[t].mb)continue;const o=WO[z];
 for(const [dx,dy] of [[230,170],[-210,190],[200,-200],[-220,-180],[320,0],[0,300]]){const nx=x+dx,ny=y+dy;if(nx>60&&ny>60&&nx<zW(z)-60&&ny<zH(z)-60&&freeAt(o[0]+nx,o[1]+ny)&&!inElfT(z,nx,ny)&&!rcampNear(z,nx,ny,220)){HUNT.push([z,t,nx,ny]);break}}}
 /* it2 (2026-12-17): too many monsters crowded together (Moonshadow Lake's shore, where spots in the water had moved to the nearest land) and
    round the camps. A region monster now lives at least SPRG px from the one before it, and out of the safe ground round towns and camps;
    one with no such spot within SPMV px is left out. Bosses stay where they are */
 {const SPRG=380,SPMV=1600,SPL=30,keep=[],nz={},iz={},cap={},GR=new Map(),gk=(x,y)=>Math.floor(x/400)+','+Math.floor(y/400); /* SPL: at most one monster per SPL squares of 100 x 100 px of open land in a region; picked evenly through the list, so every kind keeps some */
  /* it2 (2026-12-17, "in general"): everywhere out in the world (not caves, the isle or the realm), no two monsters live within SPRG px of each other, whatever area each is in */
  const SPZ=z=>!!WO[z]&&!CVZ(z)&&z!==8&&z!==RLM&&z!==ELZ&&z!==MGZ,addG=(x,y)=>{const k=gk(x,y);if(!GR.has(k))GR.set(k,[]);GR.get(k).push([x,y])},
   nearG=(x,y,g)=>{const i=Math.floor(x/400),j=Math.floor(y/400);for(let a=i-1;a<=i+1;a++)for(let b=j-1;b<=j+1;b++){const L=GR.get(a+','+b);if(L)for(const q of L)if(Math.abs(q[0]-x)+Math.abs(q[1]-y)<g)return true}return false},SPRO=240; /* SPRO: the small old areas by the town (goblin camp, orc lands...) stay busier */
  for(const h of HUNT)if(RGZ(h[0])&&!ANI[h[1]].mb)nz[h[0]]=(nz[h[0]]||0)+1;
  for(const z in nz){const o=WO[z];let n=0;for(let x=50;x<zW(+z);x+=100)for(let y=50;y<zH(+z);y+=100)if(!wildBlk(o[0]+x,o[1]+y)&&!inElfT(+z,x,y))n++;cap[z]=Math.max(4,Math.floor(n/SPL))}
  for(const h of HUNT)if(SPZ(h[0])&&ANI[h[1]].mb)addG(WO[h[0]][0]+h[2],WO[h[0]][1]+h[3]); /* bosses stay where they are, and the others keep clear of them */
  for(const h of HUNT){const [z,t]=h;if(!SPZ(z)||ANI[t].mb){keep.push(h);continue}
   if(RGZ(z)){const i=iz[z]=(iz[z]||0)+1,n=nz[z],c=Math.min(n,cap[z]);if(Math.floor(i*c/n)===Math.floor((i-1)*c/n))continue}const o=WO[z],rg=RGZ(z),
    ok=(x,y)=>x>40&&y>40&&x<zW(z)-40&&y<zH(z)-40&&(rg?!wildBlk(o[0]+x,o[1]+y):freeAt(o[0]+x,o[1]+y))&&!inElfT(z,x,y)&&!ibBoxW(o[0]+x,o[1]+y,6)&&!nearG(o[0]+x,o[1]+y,z<23?SPRO:SPRG);
   let at=ok(h[2],h[3])?[0,0]:null;for(let r=40;!at&&r<=SPMV;r+=40)for(let k=-r;!at&&k<=r;k+=40)for(const [dx,dy] of [[k,-r],[k,r],[-r,k],[r,k]])if(ok(h[2]+dx,h[3]+dy)){at=[dx,dy];break}
   if(at){h[2]+=at[0];h[3]+=at[1];keep.push(h);addG(o[0]+h[2],o[1]+h[3])}}
  HUNT.length=0;for(const h of keep)HUNT.push(h)}
 /* the Forgotten's ruins (places-bb.js): 3 guards each, standing among the stones, and 2 dig sites (tr 2: a Forgotten idol now and then) */
 {const wz=(x,y)=>{for(const k in WO){const z=+k,o=WO[k];if(z>=43&&z<43+WLD.length&&x>=o[0]+60&&x<o[0]+zW(z)-60&&y>=o[1]+60&&y<o[1]+zH(z)-60)return z}return -1},
   near=(x,y)=>{for(let r=0;r<=200;r+=20)for(let a=0;a<8;a++){const X=x+Math.round(r*dcos(a*.785)),Y=y+Math.round(r*dsin(a*.785));if(!wildBlk(X,Y))return [X,Y]}return null};
  for(const S of STL){if(S.k!=='ruins'||S.c!=='forgotten')continue;const G_=S.x<WX0+(WX1-WX0)/2?FGRD[0]:FGRD[1];
   for(let i=0;i<3;i++){const q=near(Math.round(S.x+dcos(i*2.09+.5)*S.r*.6),Math.round(S.y+dsin(i*2.09+.5)*S.r*.6));if(!q)continue;const z=wz(q[0],q[1]);if(z>=0)HUNT.push([z,G_[i],q[0]-WO[z][0],q[1]-WO[z][1],1])} /* (1: placed on guard, not spread out) */
   for(let i=0;i<2;i++){const q=near(Math.round(S.x+dcos(i*3.14+1.6)*S.r*.3),Math.round(S.y+dsin(i*3.14+1.6)*S.r*.3));if(!q)continue;const z=wz(q[0],q[1]);if(z>=0)(GSP[z]=GSP[z]||[]).push({k:'relic',tr:2,x:q[0]-WO[z][0],y:q[1]-WO[z][1],t:0,n:1,dt:0})}}}
 /* the pirates' stronghold in Emerald Reach (places-bb.js): pirates and gunners inside the palisade, Captain Redtide by his hall (it2 4a, 2026-12-17) */
 {const S=STL.find(q=>q.n==='Redtide Stronghold'),z=S&&zAt(S.x,S.y);if(S&&z>=0){const o=WO[z],kp=S.P.find(q=>q.k==='keep'),put_=(t,x,y)=>{for(let r=0;r<=120;r+=20)for(let a=0;a<8;a++){const X=Math.round(x+r*dcos(a*.785)),Y=Math.round(y+r*dsin(a*.785));if(!wildBlk(X,Y)){HUNT.push([z,t,X-o[0],Y-o[1],1]);return}}};
  for(let i=0;i<9;i++){const a=i*.698+.3,rr=i%2?150:230;put_(i%3===2?'egun':'epir',S.x+dcos(a)*rr*1.2,S.y+dsin(a)*rr*.85)}
  if(kp)put_('ecapt',kp.x,kp.y+90)}}
 A=mkAnimals()}
Object.assign(PRM,{pil:()=>PROP3.pil(),tomb:()=>PROP3.tomb(),srock:()=>PROP3.srock(),crys:()=>PROP3.crys(),obl:()=>PROP3.obl()});
(function(){let sd=23,k3=0;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
 for(const z of WZL){const c=document.createElement('canvas');c.width=c.height=4;HBG[z]=TGRZ[z]=c}
 for(const z of RZL){const c=document.createElement('canvas');c.width=c.height=4;HBG[z]=TGRZ[z]=c;
  let place=(n,fn)=>{n*=3;if(z===40){const g=fn;fn=(x,y)=>{if(!dfIn(x,y,60))g(x,y)}}if(z===30){const g=fn;fn=(x,y)=>{if(Math.abs(x-RPT[0]-40)>150||Math.abs(y-RPT[1])>120)g(x,y)}} /* not on the portal */for(let i=0,k=0;i<n*20&&k<n;i++){ /* (x3: the regions are 4x the ground now) */const x=40+r()*(zW(z)-80),y=60+r()*(zH(z)-100);if(rcampNear(z,x,y,190)||HUNT.some(h=>h[0]===z&&Math.abs(h[2]-x)<40&&Math.abs(h[3]-y)<40))continue;
   const o=WO[z];if(!freeAt(o[0]+x,o[1]+y))continue;fn(x,y);k++}};
  if(z===23){place(34,(x,y)=>prop(z,'pil',x,y));place(18,(x,y)=>prop(z,'tomb',x,y));place(26,(x,y)=>prop(z,'rock',x,y,{c:'#9a9488',c2:'#7a7468'}));place(6,(x,y)=>prop(z,'obl',x,y));place(14,(x,y)=>prop(z,'bones',x,y))}
  if(z===24){place(30,(x,y)=>prop(z,'shroom',x,y));place(26,(x,y)=>prop(z,'fern',x,y));place(16,(x,y)=>prop(z,'rock',x,y,{c:'#4a4458',c2:'#3a3448'}));place(10,(x,y)=>prop(z,'log',x,y))}
  if(z===25){place(30,(x,y)=>prop(z,'srock',x,y));place(16,(x,y)=>prop(z,'crys',x,y));place(10,(x,y)=>prop(z,'bones',x,y))}
  if(z===26){place(30,(x,y)=>prop(z,'reed',x,y));place(20,(x,y)=>prop(z,'shroom',x,y,{c:'#7a9ae0'}));place(16,(x,y)=>prop(z,'rock',x,y,{c:'#7a8098',c2:'#5a6078'}))}
  if(z===27){place(36,(x,y)=>prop(z,'reed',x,y));place(18,(x,y)=>prop(z,'shroom',x,y,{c:'#8a9a3a'}));place(12,(x,y)=>prop(z,'log',x,y));place(8,(x,y)=>prop(z,'bones',x,y))}
  if(z===29){place(30,(x,y)=>prop(z,'rock',x,y,{c:'#d8b070',c2:'#b89050'}));place(14,(x,y)=>prop(z,'bones',x,y));place(16,(x,y)=>prop(z,'pil',x,y));place(4,(x,y)=>prop(z,'obl',x,y))}
  if(z===30){place(34,(x,y)=>prop(z,'rock',x,y,{c:'#3a302c',c2:'#2a2220'}));place(12,(x,y)=>prop(z,'bones',x,y))}
  if(z===32){place(10,(x,y)=>prop(z,'bones',x,y));place(10,(x,y)=>prop(z,'rock',x,y,{c:'#c8d0d8',c2:'#98a0a8'}))}
  if(z===31){place(24,(x,y)=>prop(z,'fern',x,y,{c:'#3a9a4a'}));place(14,(x,y)=>prop(z,'bush',x,y,{b:'#e86a4a'}));place(10,(x,y)=>prop(z,'rock',x,y,{c:'#a8a090',c2:'#888070'}))}
  if(NRG[z])for(const [n,k,op] of NRG[z].pr)place(n,(x,y)=>prop(z,k,x,y,op)); /* the new regions (2b) */
  if(z===28){const sv=place;place=(n,fn)=>sv(n,(x,y)=>{if(!inElfT(28,x,y)&&!elfBlk(WO[28][0]+x,WO[28][1]+y))fn(x,y)});place(34,(x,y)=>prop(z,'flower',x,y,{c:['#f0e070','#e8a0e0','#a0e0f0'][k3++%3]}));place(20,(x,y)=>prop(z,'fern',x,y,{c:'#3a9a4a'}));place(14,(x,y)=>prop(z,'bush',x,y,{b:'#f0d060'}));place(8,(x,y)=>prop(z,'crys',x,y))}}})();
