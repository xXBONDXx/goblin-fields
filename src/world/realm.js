/* ================= the Forgotten Realm =================
   (it2, 2026-12-15; part 4 of docs/forgotten-realm-plan.md) The same map as the overworld, grey and dead, full of the Forgotten, at levels
   past a player's 99. One zone, RLM, as big as the whole map and in the land's own coordinates: WO[RLM] is the map's top-left corner, so
   freeAt, wildBlk and the rest work as they are. Everything tied to a zone (villagers, shops, rocks, trees, normal monsters) is absent by itself.
   WO[RLM] isn't enumerable: a loop over WO (the ground, the map, shots) never sees it, WO[P.zn] does.
   In and out only through the portal: RPT by the Ember Volcano (zone 30's units), RPE in the middle of town (world coordinates) */
Object.defineProperty(WO,RLM,{value:[WX0,WY0],enumerable:false});ZSZ[RLM]=[WX1-WX0,WY1-WY0];HZW.add(RLM);
const rlIn=p=>!!p&&p.zn===RLM,rlSafe=(x,y)=>{const dx=x-RPE[0],dy=y-RPE[1];return dx*dx+dy*dy<330*330||foIn(x,y,0)}; /* round the portal in town they leave you alone */
/* the islands with monsters on them are joined up by old causeways (no boats here): [x0, y0, x1, y1], found with a flood fill over the land */
const RLWAY=[[38496,20960,38496,21536],[48864,-4320,48160,-4320],[47840,-4320,47520,-4384],[-22048,18656,-22624,19232],[-20416,27456,-19776,27616],[25440,13792,25120,14752],[-14176,-9376,-13728,-8416],
 [43040,-26080,44512,-27808],[-30368,-23904,-32096,-27168],[21472,31392,15392,30048],[12896,28192,9760,26208]],RLWW=46;
function rlWay(x,y){for(const [a,b,c,d] of RLWAY){const ux=c-a,uy=d-b,l=ux*ux+uy*uy;let t=((x-a)*ux+(y-b)*uy)/l;t=t<0?0:t>1?1:t;const dx=x-a-ux*t,dy=y-b-uy*t;if(dx*dx+dy*dy<RLWW*RLWW)return true}return false}
const rlFree=(x,y,ox,oy)=>foStepOK(x,y,ox,oy)&&(freeAt(x,y,ox,oy)||rlWay(x,y)); /* (foStepOK: the Last Fortress's walls, world/fortress.js) */
/* ---- the Forgotten: one for every creature of the overworld's land, at its spot, 100 levels higher; pairs along the roads; a few in the city ---- */
const RLK={s:{n:'Forgotten soldier',h:1,d:1,sp:94,r:13},a:{n:'Forgotten archer',h:.65,d:.85,sp:96,r:12,rng:210},m:{n:'Forgotten mage',h:.6,d:.95,sp:88,r:12,rng:210,mag:1},g:{n:'Forgotten hulk',h:1.6,d:1.15,sp:66,r:20,big:1},h:{n:'Forgotten hound',h:.7,d:.8,sp:140,r:13}},
 RLLS=1800,RLSE=280,RLFAR=2500; /* how far they chase, how far they notice you, and how far off they stand still (nobody there to see) */
const RLM3=(()=>{const A_='#8a8892',D='#646078',o={hum:1,sk:A_,bot:'#4c4a58',boot:'#34323c',arm:'#7c7a8a',eye:'#c090ff',eg:1};return {
 s:{...o,h:1.16,th:1.1,top:D,helm:{c:'#75728a',vis:1},belt:'#2a2832',cape:'#4a3c60',wp:'gsword',wc:'#9a98a8'},
 a:{...o,h:1.06,top:'#706c80',hood:'#56526a',belt:'#1a1820',wp:'bow',bowc:'#6a6474'},
 m:{...o,h:1.1,robe:'#5c5270',trim:'#a880f0',top:'#5c5270',arm:'#5c5270',hood:'#463e58',head:'void',wp:'staff',orb:'#b080ff',wc:'#2a2430'},
 g:{...CAVE3.rgolem,h:1.8,th:1.45,sk:'#82808e',top:'#82808e',bot:'#666472',arm:'#8e8c9a',boot:'#565462',eye:'#c090ff',eg:1},
 h:{...ANI3.wolf,c:'#706e7c',lc:'#565462',hd:ahd('#706e7c',{ears:3.2,ew:1.2,ml:6.6,mw:1.3,sn:'#b080ff'})}}})();
const rlHp=L=>Math.round((1400+(L-100)*22)/10)*10,rlHit=L=>50+(L-100)*.4;
function rlType(k,L){const t='rl'+k+L;if(!ANI[t]){const q=RLK[k];ANI[t]={n:q.n+' (lvl '+L+')',lv:1,xp:0,hp:Math.round(rlHp(L)*q.h),d:Math.round(rlHit(L)*q.d),sp:q.sp,r:q.r,b:'agg',c:'#6a6474',p:0,hide:'claw',mon:1,cl:L,rg:'realm',lk:'rl'+k};
  for(const f of ['rng','mag','big'])if(q[f])ANI[t][f]=q[f];CAVE3[t]=RLM3[k]}return t}
const rlKind=(t,d)=>d.mag?'m':d.rng?'a':d.big||['bear','rhino','ent','troll'].includes(t)?'g':!d.mon||['ewolf','iwolf','mserp','mleech','dscorp','wbull','estalk','cwolf','gwolf','gwalrus','aharpy','gharpy','bat'].includes(t)?'h':'s';
const RLA0=HUNT.length; /* the realm's creatures come after every other one, so the others keep their numbers */
{const add=(t,x,y)=>HUNT.push([RLM,t,Math.round(x-WX0),Math.round(y-WY0)]),near=(x,y,r)=>{const dx=x-RPE[0],dy=y-RPE[1];return dx*dx+dy*dy<r*r},src=[];
 for(let i=0;i<RLA0;i++){const [z,t,x,y]=HUNT[i],o=WO[z],d=ANI[t];if(!o||d.mb||d.nrl)continue;const X=o[0]+x,Y=o[1]+y,L=100+(d.cl||d.lv);src.push([X,Y,L]);if(!near(X,Y,700)&&!foIn(X,Y,90))add(rlType(rlKind(t,d),L),X,Y)}
 const lvAt=(x,y)=>{let b=100,bd=1e18;for(const q of src){const dx=q[0]-x,dy=q[1]-y,e=dx*dx+dy*dy;if(e<bd){bd=e;b=q[2]}}return b},ok=(x,y)=>freeAt(x,y,x,y)&&!ibBoxW(x,y,30)&&!near(x,y,620)&&!foIn(x,y,90);
 let n=0;for(const R_ of WROADS){let run=2600;const L=R_.L;for(let i=1;i<L.length;i++){const ax=L[i-1][0],ay=L[i-1][1],vx=L[i][0]-ax,vy=L[i][1]-ay,len=Math.sqrt(vx*vx+vy*vy);if(!(len>0))continue;
  for(let at=5200-run;at<len;at+=5200){const x=ax+vx*at/len,y=ay+vy*at/len;n++;const K=['sa','hh','sm','sg','ss'][n%5],lv=lvAt(x,y);for(let j=0;j<2;j++){const X=x+(j?70:-50),Y=y+(j?-50:60);if(ok(X,Y))add(rlType(K[j],lv),X,Y)}}
  run=(run+len)%5200}}
 let sd=99,k=0;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let i=0;i<600&&k<14;i++){const x=Math.round(CITY[0]+60+r()*(CITY[2]-CITY[0]-120)),y=Math.round(CITY[1]+60+r()*(CITY[3]-CITY[1]-120));if(!ok(x,y)||HUNT.slice(RLA0).some(h=>Math.abs(h[2]+WX0-x)+Math.abs(h[3]+WY0-y)<260))continue;k++;add(rlType('sahsm'[k%5],100+k%5),x,y)}}
A=mkAnimals();
/* nobody near: a creature goes home, whole again, and stands still (fz). It costs nothing then, and isn't sent in a copy of the world */
/* it2 (2026-12-15): and so does every creature in the world (3,000 of them made online play lag). Near = a player within RLFAR in the
   realm, WDFAR out in the world (whatever area they stand in), the same cave, or a trap within 700 that could draw it in */
const WDFAR=1800;let NRS=[];
function nearSet(){NRS=[];const put=(z,x,y,r)=>{const o=z===RLM?null:WO[z];NRS.push([z,x,y,r,!!o,o?o[0]+x:0,o?o[1]+y:0])};
 for(const p of PL)if(p&&inTown(p))put(p.zn||0,p.x,p.y,p.zn===RLM?RLFAR:WDFAR);for(const q of TR)put(q.z,q.x,q.y,700)}
const rlNearP=a=>{const o=a.z===RLM?null:WO[a.z];for(const n of NRS){if(o&&n[4]){if(Math.abs(n[5]-o[0]-a.x)<n[3]&&Math.abs(n[6]-o[1]-a.y)<n[3])return true}else if(n[0]===a.z&&Math.abs(n[1]-a.x)<n[3]&&Math.abs(n[2]-a.y)<n[3])return true}return false};
function rlRest(a){const n=mkAni(HUNT[a.id],a.id);for(const k of Object.keys(a))if(!(k in n))delete a[k];Object.assign(a,n)}
/* a copy of the world leaves the ones standing still out; cleaning it puts them back */
const rlPack=L=>L.filter(a=>!a.fz);
function rlUnpack(L,n){if(!L||L.length!==n)return null;const out=mkAnimals();let last=-1;for(const a of L){if(!a||!isI(a.id,0,HUNT.length-1)||a.id<=last)return null;last=a.id;a.fz=0;out[a.id]=a}return out} /* n: how many were awake, so a copy with some missing is refused */
/* ---- the portal ---- */
const rlAt=(p,r)=>{if(!p)return false;if(p.zn===RLM){const dx=p.x+WX0-RPE[0],dy=p.y+WY0-RPE[1];return dx*dx+dy*dy<(r+44)*(r+44)}if(p.zn!==30)return false;const dx=p.x-RPT[0],dy=p.y-RPT[1]-16;return dx*dx+dy*dy<r*r}; /* (the far end stands in the dry fountain, so you can't get closer to it) */
const p0R=()=>rlIn(P)?76:58,rlNear=()=>!!P&&state==='town'&&rlAt(P,p0R()),rlMay=p=>inTown(p)&&!p.ghost&&rlAt(p,120)&&(p.zn===RLM||p.kit.rf===1);
function rlStep(p){const s=((p.slot||0)%4)*14-21;if(p.zn===RLM){p.zn=30;p.x=RPT[0]+s;p.y=RPT[1]+48}else{p.zn=RLM;p.x=RPE[0]+92+s-WX0;p.y=RPE[1]+24-WY0}} /* the order's part: + - only */
function rlGo(){if(!rlNear()||!rlMay(P))return;const inn=P.zn!==RLM;sfx('summon');burst(P.x,P.y-14,34,['#c8a0ff','#ffffff','#5a3a8a'],180,.9,-60);MNP=CHP=GTH=FSH=null;GOTO=null;
 if(ONLINE){toTown();order({k:'tp',r:1});return}rlStep(P);CX=CY=0;save();note(inn?'The Forgotten Realm. The only way back is this portal.':'Warm air, and colour. You are back.',4)}
const RLNO='Nothing carries you out of here. The portal in the middle of town is the only way back.';
function rlMend(){const j=G.inv.findIndex(v=>v&&sBase(v)==='F:rift');if(j<0||G.rift===1||!rlNear()||rlIn(P))return false;takeOne(j);G.rift=1;sfx('boss');shake=10;const [x,y]=RPT;burst(x,y-50,120,['#c080ff','#ffffff','#6a30c0','#40204a'],300,1.6,-40);FX.push({x,y:y-40,r:190,t:.6,col:'#a060ff'});
 rareLog('You repaired the portal to the Forgotten Realm!','F:rift');note('The stones lift back into place. The portal is open.',5);save();return true}
function rlUse(){if(rlIn(P))return rlGo();
 if(G.rift!==1){if(!G.inv.some(v=>v&&sBase(v)==='F:rift'))return note('A broken ring of old stone. There is an empty socket at the top, cut for a gem. The Hollow King is said to wear one like it.',6);
  return openMenu('The stone in your bag hums. Set it in the ring?',[['Set the Riftstone: the ring stays open for good',rlMend],['Not yet',()=>{}]])}
 if(!G.rlw)return openMenu('If you fall in there, you lose your pouch and your bag',[['I understand. Step through',()=>{G.rlw=1;save();rlGo()}],['Not yet',()=>{}]]);
 rlGo()}
/* ---- falling there ---- it2: "you loose all your coins in your pouch and anything in your inventory, you keep uniques and bags but they get held by
   an npc outside the portal". What you wear and wield stays on. Kept as well: pets, enhanced gems and capes; the guide book and the Riftstone stay with you */
const rlKeeps=v=>{const b=gB(sBase(v));return UNQ(b)||['s','z','e','J','d'].includes(b[0])};
function rlLose(why){const c=G.purse||0;let lost=0,kept=0;G.purse=0;G.inv.forEach((v,i)=>{if(!v||['F:rift','F:guide'].includes(sBase(v)))return;if(rlKeeps(v)){G.amb.push(v);kept++}else lost+=qty(v);G.inv[i]=null});
 note(why+' You lost '+c.toLocaleString()+' coins and '+(lost?lost.toLocaleString()+' thing'+(lost===1?'':'s')+' from your bag.':'nothing from your bag.')+(kept?' The Forgotten Ambassador, by the portal, has '+kept+' of your things.':''),8);save()}
/* the Forgotten Ambassador hands them back for a tenth of their price, 1,000 at least */
const ambFee=v=>Math.max(1000,Math.round((iPrice(sBase(v))||0)*qty(v)/10));
let AMBP=0;
function ambTake(i){const v=G.amb[i];if(!v)return false;const c=ambFee(v);if(cash()<c){note('That costs '+c.toLocaleString()+' coins.',3);return false}if(!invAdd(v)){note('Your inventory is full!',3);return false}spend(c);G.amb.splice(i,1);sfx('coin');save();return true}
function shopAmb(){const L=G.amb,n=18,pg=Math.max(1,Math.ceil(L.length/n));AMBP=Math.min(AMBP,pg-1);if(!L.length){card(W/2-240,150,480,100);tx('I hold nothing of yours.',W/2,194,'#e8d8ff',15,'center');tx('Fall beyond the portal, and I will have whatever is worth keeping.',W/2,220,'#bbb',11,'center');return}
 tx('Found beyond the portal. Click a thing to pay its fee and take it back.',W/2,112,'#ccc',12,'center');
 L.slice(AMBP*n,AMBP*n+n).forEach((v,k)=>{const x=34+(k%3)*246,y=124+Math.floor(k/3)*54,hov=inR(x,y,236,48),c=ambFee(v);card(x,y,236,48,hov);drawIcon(sBase(v),x+6,y+5,38);tx(iName(v).slice(0,26)+(qty(v)>1&&iName(v).indexOf(' x')<0?' x'+qty(v):''),x+52,y+21,'#fff',11);tx(c.toLocaleString()+' coins',x+52,y+38,cash()>=c?'#9d9':'#f88',11);BT.push({x,y,w:236,h:48,fn:()=>ambTake(AMBP*n+k)});if(hov)tip=iTip(v)});
 if(pg>1){btn(W/2-120,456,70,26,'Back',()=>{AMBP=Math.max(0,AMBP-1)},null,!AMBP);tx((AMBP+1)+' / '+pg,W/2,474,'#ddd',12,'center');btn(W/2+50,456,70,26,'More',()=>{AMBP=Math.min(pg-1,AMBP+1)},null,AMBP>=pg-1)}}
SHOPFN.amb=shopAmb;
/* what they drop: more coins than anything in the overworld, and now and then a fragment that repairs uniques */
const RLFRAG=60;
function rlDrop(t,d){if(d.rb)return; /* a boss: rbFall */const c=Math.max(1,Math.round(d.cl*(3+Math.random()*4)*(d.big?1.5:1)*(1+P.kit.coin)*dv('gold')));G.purse=(G.purse||0)+c;splat(P.x,P.y-34,'+'+c+' coins','#e8c020');sfx('coin',60);
 if(Math.random()<dv('drop')/RLFRAG){const id=d.cl>=150?'F:frag2':'F:frag1';if(!invAdd(id))G.claim.push(id);G.log[id]=1;sfx('drop');note('The '+d.n.replace(/ \(.*/,'').toLowerCase()+' drops a '+iName(id).toLowerCase()+'!',3.5)}save()}
/* ================= how it looks (show only) ================= */
let RLD=false; /* drawing the realm's land: no people, animals, carriages, signs to press E at, or fires */
function rlHide(f){const N=NPCS.splice(0),LN=LNPC.splice(0),a=A,h=HD,q=TR,pl=PL;A=[];HD=[];TR=[];PL=[];RLD=true;try{f()}finally{RLD=false;A=a;HD=h;TR=q;PL=pl;NPCS.push(...N);LNPC.push(...LN)}}
function rlName(a,d,x,up){const s=w2s(WO[RLM][0]+x,WO[RLM][1]+a.y+d.r*.6),y=s[1]+up;if(a.hp<d.hp){ctx.fillStyle='#300';ctx.fillRect(s[0]-20,y+4,40,4);ctx.fillStyle='#b070ff';ctx.fillRect(s[0]-20,y+4,40*Math.max(0,a.hp)/d.hp,4)}tx(d.n,s[0],y,'#e0c8ff',9,'center')}
/* a dead tree */
TREE3.rdead=()=>{const c='#5a5450',d='#46413e',b=(y,ry,rz,l,r)=>grp3({y,ry},grp3({rz},lat3(0,0,0,r,r*.35,l,5,d)));return [].concat(lat3(0,0,0,3.4,1.5,30,6,c),b(16,.4,-.95,15,1.5),b(20,2.5,-.8,14,1.3),b(13,4.2,-1.1,12,1.4),b(27,1.5,-.45,14,1.2),b(27,3.9,-.5,12,1.1),b(29,5.4,-.15,12,1.1))};
/* the causeways: broken slabs on the water */
function rlWays(px,py){for(const [a,b,c,d] of RLWAY){const l=Math.hypot(c-a,d-b),ux=(c-a)/l,uy=(d-b)/l,t0=(px-a)*ux+(py-b)*uy;if(Math.abs((px-a)*uy-(py-b)*ux)>900)continue;
  for(let t=Math.max(-40,Math.floor((t0-1000)/34)*34);t<Math.min(l+40,t0+1000);t+=34)for(let s=-1;s<=1;s++){const h=Math.abs(Math.floor(t/34)*73+s*151+Math.round(a))%97;if(s&&h<13)continue;const x=a+ux*t-uy*s*30+(h%7)-3,y=b+uy*t+ux*s*30+(h%5)-2,v=84+h%26;
   ctx.fillStyle='#1c1a20';ctx.fillRect(x-17,y-15,34,34);ctx.fillStyle='rgb('+v+','+(v-3)+','+(v+5)+')';ctx.fillRect(x-16,y-16,31,31);ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(x-16,y-16,31,3)}}}
/* the ring: 18 blocks of old stone. Broken, the top ones lie on the ground round it; whole, it glows and turns */
function ring3(w){const F=[],n=18,R_=44;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,up=Math.sin(a),gone=!w&&up>.55&&i%5!==2;if(gone)continue;const c=['#5e5868','#6a6474','#544e5e'][i%3];
  F.push(...grp3({x:Math.cos(a)*R_,y:46+up*R_,rz:a},box3(-7,-7.4,-7,7,7.4,7,c),box3(-4,-3,7,4,3,7.6,w?'#c890ff':'#3a3444',w?1:0)))}
 F.push(...box3(-40,0,-13,40,5,13,'#4a4452'),...box3(-30,5,-10,30,8,10,'#565060'),...box3(-58,0,-8,-44,26,8,'#4e4858'),...box3(44,0,-8,58,18,8,'#4e4858'));
 if(w)F.push(...grp3({y:98,ry:.78},lat3(0,-6,0,0,6,6,4,'#d8b0ff'),lat3(0,0,0,6,0,8,4,'#f0e0ff')));else for(const [x,z,r] of [[-66,16,.5],[-48,24,1.2],[62,20,.2],[40,28,2],[74,6,.9],[-20,26,.4]])F.push(...grp3({x,z,ry:r,rz:.2},box3(-7,0,-6,7,11,6,'#5e5868')));return F}
const ring3F=()=>ring3(1),ring3B=()=>ring3(0);
function ringFx(x,y){const t=performance.now()/1000,o=ctx.globalCompositeOperation;ctx.save();ctx.translate(x,y-46);
 const g=ctx.createRadialGradient(0,0,2,0,0,40);g.addColorStop(0,'#f4e8ff');g.addColorStop(.25,'#b070ff');g.addColorStop(.7,'#4a1e90');g.addColorStop(1,'#1a0a38');ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,37,0,7);ctx.fill();
 ctx.globalCompositeOperation='lighter';ctx.lineWidth=2.4;for(let k=0;k<5;k++){ctx.strokeStyle='rgba('+(k%2?'230,200,255':'150,90,255')+','+(.5-.06*k)+')';ctx.beginPath();for(let i=0;i<=26;i++){const a=t*(1.1+.1*k)+k*1.26+i*.17,r=4+i*1.28;i?ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r):ctx.moveTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.stroke()}
 for(let i=0;i<12;i++){const p=(t*.4+i*.083)%1,a=i*2.4+t;ctx.fillStyle='rgba(220,180,255,'+(1-p)+')';ctx.fillRect(Math.cos(a)*(38+p*26)-1.5,Math.sin(a)*(38+p*26)-1.5,3,3)}ctx.restore();ctx.globalCompositeOperation=o}
function rpDraw(px,py){if(!V3W||RLD)return;const o=WO[30];if(Math.abs(o[0]+RPT[0]-px)>900*VFR||Math.abs(o[1]+RPT[1]-py)>800*VFR)return;const w=G.rift===1,nr=rlNear();
 stand3(30,[{k:w?'rring1':'rring0',x:RPT[0],y:RPT[1],mk:w?ring3F:ring3B,sh:0,lab:nr?(w?'[E] STEP THROUGH':'[E] THE BROKEN RING'):w?'THE FORGOTTEN REALM':'A BROKEN RING',lh:-14,fx:w?(x,y)=>{litW(x,y,50,150,'170,100,255');ringFx(x,y)}:null}])}
/* the realm itself, after its land: the way home, its creatures, its players, what they dropped */
function rlDraw(px,py){const o=WO[RLM],nr=rlNear();DZ=RLM;LIT=[];
 if(Math.abs(RPE[0]-px)<900*VFR&&Math.abs(RPE[1]-py)<800*VFR)stand3(0,[{k:'rring1',x:RPE[0],y:RPE[1],mk:ring3F,sh:0,lab:nr?'[E] GO HOME':'THE WAY HOME',lh:-14,fx:(x,y)=>{litW(x,y,50,190,'180,110,255');ringFx(x,y)}}]);
 foWorld(px,py);OX3=OY3=0;G3();ctx.translate(o[0],o[1]);const all=[];for(const a of A)if(a.z===RLM&&!(a.dead>0)&&Math.abs(o[0]+a.x-px)<1000*VFR&&Math.abs(o[1]+a.y-py)<900*VFR)all.push({y:a.y,f:()=>drawAnimal(a)});
 for(const p of ONLINE?PL:[P])if(p&&p.zn===RLM&&(p===P||inTown(p))){all.push({y:p.y,f:()=>drawPlayer(p,true)});petFollow(p,all)}rzThings(px,py);all.sort((a,b)=>a.y-b.y).forEach(q=>q.f());lootW(RLM,o);huntFx();drawChop();
 zt(()=>{rbHud();const i=regAt(px,py);tx('THE FORGOTTEN REALM'+(i>=0?': '+REG[i][0].toUpperCase():''),W/2,20,'#d8c0ff',14,'center');tx(nr?'[E] step back through to the Ember Volcano':foDoor()?'[E] the gate of the Last Fortress':foIn(px,py,0)?'Nothing follows you in here.':rlSafe(px,py)?'They keep away from the portal\'s light. Fall out there and you lose your pouch and your bag.':'Fall here and you lose your pouch and your bag. The only way out is the portal in town.  ·  F eat',W/2,H-16,nr?'#ffe890':'#c8b8e0',12,'center')})}
/* the grey: the colour drains out of everything on the screen, and ash drifts across */
function rlTint(){const o=ctx.globalCompositeOperation,fg=foGlow();ctx.globalCompositeOperation='saturation';ctx.fillStyle='rgba(128,128,128,'+(.8-.72*fg)+')';ctx.fillRect(-VX,0,VWD(),H);ctx.globalCompositeOperation=o;ctx.fillStyle='rgba('+Math.round(96-10*fg)+','+Math.round(88-60*fg)+','+Math.round(120-90*fg)+',.16)';ctx.fillRect(-VX,0,VWD(),H);
 const t=performance.now()/1000,w=VWD();for(let i=0;i<40;i++){const s=1+i%3,x=((i*137.5+t*(14+i%5*6))%(w+20))-VX-10,y=(i*83.1+t*(9+i%7*4))%(H+10);ctx.fillStyle='rgba(205,200,215,'+(.14+.1*(i%3))+')';ctx.fillRect(x+Math.sin(t+i)*6,y,s,s)}}
/* the maps there: the same land without its colour, the portal, and who is there with you */
function rlMap(x,y,w,h){const o=ctx.globalCompositeOperation;ctx.globalCompositeOperation='saturation';ctx.fillStyle='rgba(128,128,128,.92)';ctx.fillRect(x,y,w,h);ctx.globalCompositeOperation=o;ctx.fillStyle='rgba(60,50,80,.28)';ctx.fillRect(x,y,w,h)}
const rlSame=p=>rlIn(p)===rlIn(P);
function rlDot(x,y,r){ctx.fillStyle='#000';ctx.beginPath();ctx.arc(x,y,r+1.4,0,7);ctx.fill();ctx.fillStyle='#b070ff';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.fillStyle='#f0e0ff';ctx.beginPath();ctx.arc(x,y,r*.4,0,7);ctx.fill()}
