/* ---- cooking, and fires you light from logs: only on this computer too ---- */
for(const k of hAni())COOKR['h:'+k+':0']={o:'f:'+k,lv:ANI[k].lv,xp:30+ANI[k].lv*6};
for(const k in FISH)COOKR['q:'+k]={o:'f:'+k,lv:FISH[k].lv,xp:30+FISH[k].lv*5};
let FIRES=[],CKP=null; /* your fires {z, x, y, t}; cooking in progress */
const FIRET=[60,90,120]; /* seconds a fire burns, by log */
/* the garrison's campfire in the zone you are in (the town's zones share its streets), or null */
function garFire(){const o=P&&P.zn!==ELZ&&P.zn!==RLM&&WO[P.zn];return o?{x:GFIR[0]-o[0],y:GFIR[1]-o[1],camp:1}:null}
function nearFire(){if(state==='house'&&P){const f=homeFire();return f&&Math.hypot(f.x-P.x,f.y-P.y)<64?f:null}if(state!=='town'||!P)return null;{const g=guFire();if(g)return g}if(P.zn===1&&Math.hypot(CAMP.x-P.x,CAMP.y+8-P.y)<52)return {x:CAMP.x,y:CAMP.y,camp:1};for(const r of RANGE)if(P.zn===r.z&&Math.hypot(r.x-P.x,r.y+8-P.y)<52)return {x:r.x,y:r.y,camp:1}; /* Old Marlo's cooking range (town/masters.js) */if(P.zn===8&&Math.hypot(ISLE.fx-P.x,ISLE.fy+8-P.y)<52)return {x:ISLE.fx,y:ISLE.fy,camp:1};if(RCAMP[P.zn]&&!RCAMP[P.zn].nf){const q=RCAMP[P.zn].f;if(Math.hypot(q[0]-P.x,q[1]+8-P.y)<52)return {x:q[0],y:q[1],camp:1}}
 {const g=garFire();if(g&&Math.hypot(g.x-P.x,g.y+8-P.y)<52)return g}
 return FIRES.find(f=>f.z===P.zn&&Math.hypot(f.x-P.x,f.y+8-P.y)<46)||null}
/* lighting your own fire (it2, 2026-12-22, item 15 of the #suggestions list: "fire starter tool you can buy from general store"): a fire starter
   (F:tinder, Pip) and a log, anywhere outdoors you can stand: not in a cave, a building, the treetops or the grey realm. On your own screen only */
CRM.tinder={n:'Fire starter',p:40,d:'Click a log in your bag to light a fire anywhere outdoors'};
function lightFire(i){if(state!=='town'||!P||!WO[P.zn]||P.zn===ELZ||rlIn(P)||CVZ(P.zn)||P.zn===MGZ||P.zn===8)return note('You can\'t light a fire here.');
 if(!bagT().some(v=>v&&sBase(v)==='F:tinder'))return note('You need a fire starter. Pip sells them at the general store.',3);
 if(nearFire())return note('There is already a fire here.');
 const id=G.inv[i],gd=isGold(id),k=+ip(gB(id))[1],x=P.x+(faceX<0?-26:26),y=P.y+4,o=WO[P.zn];
 if(P.zn===1&&lakeBlock(x,y-12))return note('You can\'t light a fire on the water.');
 if(!freeAt(o[0]+x,o[1]+y-4)||ibBoxW(o[0]+x,o[1]+y,6))return note('No room for a fire there. Try a clear patch of ground.',2.5);
 takeN(G.inv,i,1);FIRES=FIRES.filter(f=>f.t>0).slice(-5);FIRES.push({z:P.zn,x,y,t:(FIRET[k]||60)*(gd?3:1)});sfx('cast',60);note(gd?'A golden fire: it burns three times as long. Press E by it to cook.':'You light a fire. Press E by it to cook.',2.5);save()}
const hasTools=()=>bagT().some(v=>v&&v[0]==='t'&&works(v));
/* the next raw item in your bag you can cook here, or why not */
/* ---- fishing: spots where the fish bite (ripples), only on this computer like woodcutting ---- */
const FSPOT=[[Math.PI,'shore'],[Math.PI*.7,'shore'],[Math.PI*.25,'shore'],[-Math.PI*.3,'shore'],[-Math.PI*.75,'shore']].map(([a,at])=>{let r=0;while(r<400&&inLake(LAKE.x+Math.cos(a)*(r+4),LAKE.y+Math.sin(a)*(r+4)))r+=4;r=Math.max(0,r-14); /* just inside the new shore */
 return {z:1,x:Math.round(LAKE.x+Math.cos(a)*r),y:Math.round(LAKE.y+Math.sin(a)*r),at}})
 .concat([{z:1,x:JETTY[0]+JETTY[2]/2,y:JETTY[1]-14,at:'jetty'},{z:6,x:132,y:522,at:'jetty'},{z:6,x:400,y:522,at:'deep'},{z:8,x:128,y:356,at:'isle'},{z:8,x:672,y:356,at:'isle'},{z:8,x:236,y:466,at:'isle'},{z:8,x:566,y:466,at:'isle'}]);
let FSH=null;
/* it2: a spot runs out after about 30 fish (25-35), then needs 2 minutes to fill up again. Each player's own (not shared online) */
const FDEP=[25,35],FREF=120000,fOut=f=>!!f.rt&&Date.now()<f.rt,fLeft=f=>{const s=Math.max(0,Math.ceil((f.rt-Date.now())/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const hasRod=()=>bagT().some(v=>v&&v[0]==='o'&&works(v));
function nearSpot(){if(state!=='town'||!P)return null;let b=null,bd=1e9;for(const f of FSPOT){if(f.z!==P.zn)continue;const d=Math.hypot(f.x-P.x,f.y-P.y);if(d<(f.r||52)&&d<bd){bd=d;b=f}}return b} /* r: a longer reach (lava: you fish from beyond the heat) */
const spotFish=f=>f.at==='guild'?GUF:Object.keys(FISH).filter(k=>FISH[k].at===f.at);
/* fishing spots on the new land (2026-12-13): picked from the grid, spread through the area */
const gSpots=(z,ok,n,st,m)=>{const o=WO[z],L=[];m=m||0;for(let y=60-m;y<zH(z)-40+m;y+=st)for(let x=60-m;x<zW(z)-40+m;x+=st)if(ok(o[0]+x,o[1]+y))L.push([x,y]);const out=[];for(let i=0;i<n&&L.length;i++)out.push(L[Math.floor((i+.5)*L.length/n)]);return out};
const shoreW=(x,y)=>gSm(x,y,1)>.5&&[[40,0],[-40,0],[0,40],[0,-40]].some(([a,b])=>gSm(x+a,y+b,1)<.5);
for(const [x,y] of gSpots(26,(x,y)=>gK(x,y)===WKI.lake&&shoreW(x,y),7,20))FSPOT.push({z:26,x,y,at:'moon'});
for(const [x,y] of gSpots(31,(x,y)=>gK(x,y)===WKI.sea&&shoreW(x,y),6,40,3200)) /* the isle is bigger than its area now: the sea round its shore */FSPOT.push({z:31,x,y,at:'deepsea'});
for(const z in NRG)if(NRG[z].fs)for(const [x,y] of gSpots(+z,(x,y)=>gK(x,y)===WKI[NRG[z].fs==='ice'?'ice':'sea']&&shoreW(x,y),5,40,2400))FSPOT.push({z:+z,x,y,at:NRG[z].fs==='ice'?'ice':'deepsea'}); /* the new isles (2b) */
for(const [x,y] of gSpots(25,(x,y)=>gK(x,y)===WKI.ice&&gK(x+60,y)===WKI.ice&&gK(x-60,y)===WKI.ice,6,40))FSPOT.push({z:25,x,y,at:'ice'});
/* each region's own fish (it2, 2026-12-17: "each region should have unique fish"): FSREG = [zone, water]; 4 spots in that region's own water, found
   on the map grid (gRg = the region of a cell): just off a shore of its kind (lava and marsh too), wherever it lies, in its area or out in the open
   (zone 0). Frostpeak's char lives in its hot spring, Dawnwatch Keep's bass in the sea round its peninsula */
const FSRN=12; /* spots per region: 4 until it2's list item 22 (2026-12-22, "more fishing spots on bodies of water") */
const FSREG=[[23,'river'],[33,'sea'],[24,'river'],[27,'marsh'],[36,'sea'],[28,'lake'],[29,'lake'],[37,'sea'],[38,'sea'],[30,'lava'],[39,'river'],[40,'sea'],[41,'sea'],[32,'spring'],[42,'sea']];
{const zOf=(x,y)=>{const z=zAt(x,y);return z>=0?z:0},put=(x,y,at,lx,ly,r)=>{const z=zOf(lx==null?x:lx,ly==null?y:ly),o=WO[z]; /* the zone of the land you fish from */FSPOT.push(Object.assign({z,x:Math.round(x-o[0]),y:Math.round(y-o[1]),at},r?{r}:{}))};
 for(const [z,w] of FSREG){const o=WO[z];if(!o)continue;const at='r'+z;
  if(w==='spring'){for(const a of [.4,3.6])put(o[0]+HSPR[0]+dcos(a)*(HSPR[2]-14),o[1]+HSPR[1]+dsin(a)*(HSPR[2]-14),at);continue}
  const cx=o[0]+zW(z)/2,cy=o[1]+zH(z)/2,rg=gRg(cx,cy),L=[],kind=k=>w==='sea'?k==='sea':w==='lake'?k==='lake'||k==='river':w==='river'?k==='river'||k==='lake':k===w,
   wet=(x,y)=>w==='lava'||w==='marsh'?WKIND[gK(x,y)]===w:gSm(x,y,1)>.5;
  for(let j=0;j<WGH;j++)for(let i=0;i<WGW;i++){const x=WGX0+(i+.5)*WCELL,y=WGY0+(j+.5)*WCELL;if(rg?gRg(x,y)!==rg:Math.hypot(x-cx,y-cy)>2600)continue;if(WGF[gI(x,y)]&3)continue;
   for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){if(!kind(WKIND[gK(x+a*WCELL,y+b*WCELL)]))continue;let d=0;while(d<200&&!wet(x+a*d,y+b*d))d+=8;if(d>=200)continue;
    const hot=w==='lava',k=hot?12:26,bk=hot?-56:-20,sx=x+a*(d+k),sy=y+b*(d+k),lx=x+a*(d+bk),ly=y+b*(d+bk); /* lava: stand back past the heat (lavaNear) */
    if(wet(sx,sy)&&!freeAt(sx,sy)===(w!=='marsh')&&freeAt(lx,ly)&&!(hot&&lavaNear(lx,ly))){L.push([sx,sy,lx,ly]);break}}}
  const n=Math.min(FSRN,L.length);for(let i=0;i<n;i++){const [x,y,lx,ly]=L[Math.floor((i+.5)*L.length/n)];put(x,y,at,lx,ly,w==='lava'?95:0)}}}
const FSZ=new Set(FSPOT.map(f=>f.z));
function startFish(f){if(f.gu&&!guOK('fish'))return guNo('fish');const L=spotFish(f),low=Math.min(...L.map(k=>FISH[k].lv));CHP=CKP=null;
 if(bl('fish')<low)return note('You need Fishing level '+low+' to fish here.');
 if(!hasRod())return note('You need a fishing rod in your bag. Pip sells them.');
 if(!baitN())return note('You need fishing bait. Pip sells it.');
 if(!invFree()&&skRoom(G,'fish')<1)return note('Your inventory is full!');
 if(fOut(f))return note('This spot is fished out. Try another one (back in '+fLeft(f)+').',3);
 FSH={f,w:0};note('You cast your line.',1.5)}
/* it2 (2026-12-10): a 3D rod in your hand. Each catch: you raise it over your shoulder and cast (the first quarter of the wait), then hold it
   out with the line in the water; it twitches as a fish bites. The line runs from the rod tip to the float (drawn on top, for show) */
const RODTIP=[38,22];const RODC=['#e04040','#7ad8e8','#c8a8ff','#ffcf40','#f0f4ff'],fishCyc=()=>2.5*(1-((RODB[bestOf('o')]||{}).sp||0));
function rodArm(){const q=FSH?FSH.w/fishCyc():IN&&IN.w?Math.min(1,IN.k):0;const a=q<.12?-.8-q/.12*1.8:q<.24?-2.6+(q-.12)/.12*2.1:q>.88?-.5-Math.sin((q-.88)/.12*Math.PI*3)*.3:-.5;return Math.round(a*10)/10}
function fishLine3(p){const q=FSH.w/fishCyc();if(q<.22)return;const f=FSH.f,dx=f.x-p.x,dy=f.y-p.y,d=Math.hypot(dx,dy)||1,u=dx/d,v=dy/d;
 const RT=RODTIP;U3(p.x+u*RT[0],p.y+v*RT[0]);const a=ctx.getTransform().transformPoint({x:p.x+u*RT[0],y:p.y+v*RT[0]-RT[1]});G3();const bob=q>.88?Math.sin(performance.now()/40)*2:Math.sin(performance.now()/300)*1.2,b=ctx.getTransform().transformPoint({x:f.x,y:f.y+bob});
 ctx.save();ctx.rawST(1,0,0,1,0,0);ctx.strokeStyle='rgba(240,240,240,.85)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.quadraticCurveTo((a.x+b.x)/2,Math.max(a.y,b.y)+6,b.x,b.y);ctx.stroke();
 ctx.fillStyle='#e04040';ctx.beginPath();ctx.arc(b.x,b.y-2,3,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(b.x-1,b.y-7,2,3);ctx.restore()}
function fishUpdate(dt){if(!FSH)return;
 const mv=GOTO||JMV()||keys.w||keys.a||keys.s||keys.d||keys.arrowup||keys.arrowdown||keys.arrowleft||keys.arrowright;
 if(mv||state!=='town'||!P||P.zn!==FSH.f.z||Math.hypot(FSH.f.x-P.x,FSH.f.y-P.y)>70){FSH=null;return}
 const ro=bestOf('o'),rb=RODB[ro];FSH.w+=dt*gSpd();if(FSH.w<2.5*(1-(rb?rb.sp:0)))return;FSH.w=0;
 const ok=spotFish(FSH.f).filter(k=>FISH[k].lv<=bl('fish')),k=ok[ok.length>1&&Math.random()<.4?ok.length-2:ok.length-1],f=FISH[k];
 if(!baitN()){note('You are out of bait. Pip sells more.',3);FSH=null;return}
 if(Math.random()<Math.min(.85,.5+(bl('fish')-f.lv)*.02)){const id='q:'+k;if(!gotIt(id)){note('Your inventory is full!');FSH=null;return}if(!(rb&&Math.random()<rb.nb))takeN(G.inv,G.inv.findIndex(v=>v&&v[0]==='b'),1);
  if(rb&&Math.random()<rb.dbl&&invAdd(id))splat(P.x,P.y-62,'Double catch!','#ffd860');
  if(!rb&&Math.random()<RODBRK){const j=G.inv.indexOf('o:0'),jb=G.belt.l.indexOf('o:0');if(j>=0||jb>=0){if(j>=0)G.inv[j]=null;else G.belt.l.splice(jb,1);note('Your fishing rod snapped! Buy another, or earn an unbreakable one from Old Marlo at the Port.',4);splat(P.x,P.y-74,'Rod broken!','#f88');sfx('hurt',60);FSH=null;save();return}} /* it2: the plain rod can break (1 in 100 catches) */
  if(rb)wear('o:'+ro);if(evFish()&&invAdd(id))splat(P.x,P.y-74,'Frenzy! +1','#80e8ff');G.log[id]=1;qlGet(id,1);G.xp.fish+=sxp('fish',f.xp);lvl('fish');skDrop('fish',f.lv,f.xp);skDbl('fish',id);splat(P.x,P.y-48,'+1 raw '+f.n.toLowerCase(),'#a8e0f0');sfx('coin',60);save();
  {const s=FSH.f;if(!s.cap)s.cap=R(FDEP[0],FDEP[1]);s.n=(s.n||0)+1;if(s.n>=s.cap){s.n=0;s.cap=0;s.rt=Date.now()+FREF*dv('res');note('The fish here have moved on. Try another spot.',3);splat(s.x,s.y-20,'Fished out','#9fd0e8');FSH=null;return}}
  if(!invFree()&&skRoom(G,'fish')<1){note('Your inventory is full!');FSH=null}}}
/* the port's scenery, drawn once into PBG; the sea's sparkle and the boats' bobbing animate in drawPort */
const PBG=document.createElement('canvas');PBG.width=W;PBG.height=H;
(function(){
 const g=PBG.getContext('2d'),pick=a=>a[Math.floor(Math.random()*a.length)],px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4)px(x,y,4,4,ART.sea(800+x+2,2240+y+2,y-96,Math.random()));
 /* the shore: savanna grass, a strip of dune grass, then a beach as narrow as the rest of the coast's (it2) */
 for(let x=0;x<W;x+=4){const sh=96+Math.round(Math.sin(x*.04)*4);for(let y=0;y<sh+12;y+=4){const d=y-sh+(Math.random()-.5)*3;
  px(x,y,4,4,d<-34?ART.gcol(800+x+2,2240+y+2,ART.fbm((x+800)/110,(y+2240)/110,1)*1.25-.12+(Math.random()-.5)*.22):d<-26?pick(['#c8c078','#bcb868','#2f5e22']):d<0?pick(['#d8c488','#e0cc90','#e8d49c']):'#8ac8d4')}}
 for(let i=0;i<14;i++){const x=Math.random()*W,y=10+Math.random()*70;if(Math.abs(x-300)>30)px(x,y,5,3,'#9a9a92')}
 for(let y=0;y<110;y+=6)px(284,y,32,4,'#8a6038');
 const planks=(x,y,w,h)=>{px(x+4,y+h,w,6,'rgba(0,0,0,.3)');px(x,y,w,h,'#8a6038');for(let yy=y;yy<y+h;yy+=8){px(x,yy,w,1,'#5e3e22');for(let xx=x+((yy/8)%2)*20;xx<x+w;xx+=40)px(xx,yy,1,8,'#6e4c2c')}
  px(x,y,w,2,'#a87a4a');px(x-3,y,3,h,'#5e3e22');px(x+w,y,3,h,'#5e3e22');for(let yy=y;yy<y+h;yy+=40){px(x-6,yy,6,10,'#4a3018');px(x+w,yy,6,10,'#4a3018')}};
 planks(PDOCK[0],PDOCK[1],PDOCK[2],PDOCK[3]);for(const r of PIERS)planks(r[0],r[1],r[2],r[3]+12);
 {const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(PBG,0,0);TGRZ[6]=c}
 /* crates, barrels, rope and nets on the dock (3D after the snapshot) */
 const crate=(x,y)=>{px(x+2,y+16,18,3,'rgba(0,0,0,.3)');px(x,y,18,16,'#a87a48');px(x,y,18,2,'#c89a60');px(x,y+7,18,2,'#7a5430');px(x+8,y,2,16,'#7a5430')};
 const barrel=(x,y)=>{px(x-1,y+16,16,3,'rgba(0,0,0,.25)');px(x,y,14,17,'#7a4e2a');px(x+2,y,2,17,'#8e5e34');px(x,y+3,14,2,'#3a3a3a');px(x,y+12,14,2,'#3a3a3a')};
 [[90,130],[110,130],[98,116],[690,140],[620,360],[640,360]].forEach(([x,y])=>crate(x,y));[[700,170],[716,176],[90,360],[106,366]].forEach(([x,y])=>barrel(x,y));
 g.strokeStyle='#d8c8a0';g.lineWidth=2;g.beginPath();g.arc(560,140,9,0,7);g.arc(560,140,5,0,7);g.stroke();
 for(let k=0;k<6;k++){px(200+k*6,370,1,30,'rgba(40,30,20,.5)');px(200,370+k*6,30,1,'rgba(40,30,20,.5)')}
 px(330,120,4,24,'#5e3e22');px(306,110,54,15,'#3a2414');px(307,111,52,13,'#7a5634');g.font='bold 9px "Courier New",monospace';g.textAlign='center';g.fillStyle='#000';g.fillText('^ SAVANNA',334,121);g.fillStyle='#f8e0a0';g.fillText('^ SAVANNA',333,120);
})();
/* boats moored by the piers: [x, y, length, sail colour] */
const BOATS=[[230,470,110,'#ece4cc'],[520,480,130,'#c84a3a'],[740,430,90,'#ece4cc']];
function drawPort(){
 ctx.drawImage(bgz(PBG,6),0,0);drawGsp(6);const t=performance.now()/1000;
 for(let i=0;i<24;i++){const x=(i*97+t*14)%W,y=130+((i*53)%420);if(y>110&&!portOK(x,y)){ctx.fillStyle='rgba(230,245,255,'+(.3+.3*Math.sin(t*2+i))+')';ctx.fillRect(Math.round(x),Math.round(y),6,1)}}
 if(V3W)port3(t);else for(const [bx,by,L,sc] of BOATS){const b=Math.sin(t*1.2+bx)*2,y=by+b;
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(bx,y+14,L/2+4,10,0,0,7);ctx.fill();
  ctx.fillStyle='#6a4226';ctx.beginPath();ctx.moveTo(bx-L/2,y);ctx.lineTo(bx+L/2,y);ctx.lineTo(bx+L/2-14,y+16);ctx.lineTo(bx-L/2+10,y+16);ctx.fill();
  ctx.fillStyle='#8a5a32';ctx.fillRect(bx-L/2,y-2,L,4);ctx.fillStyle='#4a3018';ctx.fillRect(bx-2,y-L*.6,4,L*.6);
  ctx.fillStyle=sc;ctx.beginPath();ctx.moveTo(bx+3,y-L*.58);ctx.lineTo(bx+3,y-8);ctx.lineTo(bx+L*.32,y-8);ctx.fill()}
 drawSpots();
 zt(()=>tx('THE PORT',W/2,20,'#f8e0a0',14,'center'));
 const nr=near(),all=NPCS.filter(n=>n.z===6).map(n=>({y:n.y,f:()=>drawNpc(n,n===nr)}));
 if(ONLINE){for(const p of PL)if(inTown(p)&&p.zn===6){all.push({y:p.y,f:()=>drawPlayer(p,true)});petFollow(p,all)}}
 else if(P.zn===DZ){all.push({y:P.y,f:()=>drawPlayer(P,true)});petFollow(P,all)}
 all.sort((a,b)=>a.y-b.y).forEach(o=>o.f());
 const sp=nearSpot();
 zt(()=>tx(FSH?'Fishing... (move to stop)':sp?'[E] fish here':nr?'[E] or click: talk to '+nr.n+' ('+nr.r+')':'Fish from the ends of the piers. The savanna is back north.',W/2,H-16,'#ff0',13,'center'));
}
/* a fish under the water at a fishing spot (only for show): body, tail and a fin, facing the way it swims */
const FLEN={shrimp:9,trout:14,salmon:16,sword:20,shark:26};
function drawSwim(x,y,a,len,col,al){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.globalAlpha=al;ctx.fillStyle=col;
 ctx.strokeStyle='rgba(10,30,50,.8)';ctx.lineWidth=1.2;
 ctx.beginPath();ctx.moveTo(-len/2+1,0);ctx.lineTo(-len/2-len/4,-len/4);ctx.lineTo(-len/2-len/4,len/4);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.beginPath();ctx.ellipse(0,0,len/2,Math.max(2.2,len/5),0,0,7);ctx.fill();ctx.stroke();
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(Math.round(len/4)-1,-1,2,2);ctx.restore()}
/* it2: the fish round a fishing spot are 3D, swimming just under the surface */
const swim3=(L,c)=>[].concat(sph3(0,1,0,L*.22,c,{sz:2.2,sy:.5,n:8,m:5}),box3(-.25,1-L*.16,-L*.75,.25,1+L*.16,-L*.42,shade(c,-25)),box3(-.2,1+L*.08,-L*.1,.2,1+L*.2,L*.15,shade(c,-15)),sph3(-L*.12,1.4,L*.32,.5,'#111111',{e:1,n:4,m:3}),sph3(L*.12,1.4,L*.32,.5,'#111111',{e:1,n:4,m:3}));
function drawSpots(){const t=performance.now()/1000;
 for(const f of FSPOT){if(f.z!==P.zn)continue;
  if(fOut(f)){ctx.strokeStyle='rgba(200,220,235,.25)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(f.x,f.y,20,9,0,0,7);ctx.stroke();if(Math.hypot(f.x-P.x,f.y-P.y)<90)tx('Fished out ('+fLeft(f)+')',f.x,f.y-18,'#9fd0e8',9,'center');continue} /* resting: no glow, no fish */
  /* a lighter patch of water and a slow glow ring, so the spot stands out */
  const pu=.5+.5*Math.sin(t*2+f.x*.05);ctx.fillStyle='rgba(170,225,255,'+(.16+.08*pu)+')';ctx.beginPath();ctx.ellipse(f.x,f.y,26,13,0,0,7);ctx.fill();
  ctx.strokeStyle='rgba(255,240,150,'+(.35+.3*pu)+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(f.x,f.y,24,12,0,0,7);ctx.stroke();
  /* the fish you can catch here, swimming round the spot */
  ctx.save();ctx.beginPath();if(f.z===1)ctx.ellipse(LAKE.x,LAKE.y,LAKE.rx-6,LAKE.ry-6,0,0,7);else ctx.rect(f.x-60,f.y-4,120,60);ctx.clip(); /* keep the fish in the water */
  spotFish(f).forEach((k,j)=>{for(let n=0;n<2;n++){const sp=(.5+j*.15+n*.2)*(n?-1:1),ph=t*sp+j*2.1+n*3.3+f.y*.02,rx=16+j*5+n*4,ry=rx/2;
   const x=f.x+Math.cos(ph)*rx,y=f.y+Math.sin(ph)*ry,dx=-Math.sin(ph)*rx*sp,dy=Math.cos(ph)*ry*sp;if(V3ON){const O=WO[DZ]||[0,0],c=FISH[k].col,L=FLEN[k]||12;UP3.push({wx:O[0]+x,wy:O[1]+y-40,f:()=>{OX3=O[0];OY3=O[1];U3(x,y);ctx.globalAlpha=.85;m3('sfish'+k,()=>swim3(L,c),x,y,yaw3(dx,dy),8,false);ctx.globalAlpha=1}})}else drawSwim(x,y,Math.atan2(dy,dx),FLEN[k]||12,FISH[k].col,.9)}});ctx.restore();
for(let k=0;k<2;k++){const r=((t*.8+k*.5+f.x*.01)%1+1)%1; /* spots out in the open can lie at minus x */ctx.strokeStyle='rgba(230,245,255,'+(.7*(1-r))+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(f.x,f.y,4+r*18,2+r*8,0,0,7);ctx.stroke()}
  for(let k=0;k<3;k++){const q=((t*1.3+k*.33+f.y*.01)%1+1)%1;ctx.fillStyle='rgba(240,250,255,'+(.8*(1-q))+')';ctx.fillRect(Math.round(f.x-6+k*5),Math.round(f.y-q*6),2,2)}}
 if(FSH&&!V3ON){ctx.strokeStyle='#eee';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(P.x+(FSH.f.x<P.x?-14:14),P.y-34);ctx.quadraticCurveTo((P.x+FSH.f.x)/2,P.y-40,FSH.f.x,FSH.f.y);ctx.stroke();
  ctx.fillStyle='#e04040';ctx.beginPath();ctx.arc(FSH.f.x,FSH.f.y+Math.sin(t*5)*1.5,2.5,0,7);ctx.fill()}}
const ckR=v=>v?COOKR[gB(stk(v)?sBase(v):v)]:null; /* the recipe for a bag slot (a raw fish stack cooks one at a time) */
function nextCook(only){let why=null;if(MEALO[only]){const w=mealWhy(MEALO[only]);return w?{why:w}:{meal:MEALO[only]}} /* a meal (farming.js) */ /* only: cook just this raw item (it2) */const C=[];for(let i=0;i<INV;i++)C.push([G.inv,i,null]);for(const k of ['fish','meat'])if(sackOn(G,k))skL(G,k).forEach((v,j)=>C.push([skL(G,k),j,k]));
 for(const [Lc,i,sk] of C){const r=ckR(Lc[i]);if(!r||(only&&sBase(Lc[i])!==only))continue;
  if(bl('cook')<r.lv){why=why||'You need Cooking level '+r.lv+' to cook that.';continue}
  if(r.lv>=TOOLS_LV&&!hasTools()){why='You need cooking tools in your bag for that. Pip sells them.';continue}
  return {i,r,sk}}
 return {why:why||'You have nothing to cook.'}}
function startCook(only){const n=nextCook(only);if(n.why)return note(n.why,3);CKP={w:0,only:only||null};CHP=FSH=null}
/* what you could cook, from the bag and the fish / meat sacks: [[raw id, how many]] */
function cookList(){const M={};const add=v=>{if(v&&ckR(v)){const b=stk(v)?sBase(v):v;M[b]=(M[b]||0)+qty(v)}};G.inv.forEach(add);for(const k of ['fish','meat'])if(sackOn(G,k))skL(G,k).forEach(add);return Object.entries(M)}
/* it2: pick what to cook. go(id) starts it (id null = everything, best first) */
function cookMenu(title,go){const L=cookList(),ML=mealList(),bk=ML.length||CROPK.some(k=>hasN('F:'+k)>0);if(!L.length&&!bk)return note('You have nothing to cook.',2);
 openMenu(title,ML.slice(0,8).map(([b,n])=>['Make '+iName(b).toLowerCase()+' ('+n+')'+(bl('cook')<MEALO[b].lv?' - Cooking '+MEALO[b].lv:''),()=>go(b)]).concat(L.slice(0,ML.length?9:12).map(([b,n])=>{const r=ckR(b);return ['Cook '+iName(b).replace(/^Raw /,'raw ')+' ('+n+')'+(bl('cook')<r.lv?' - Cooking '+r.lv:''),()=>go(b)]})).concat(L.length>1?[['Cook everything',()=>go(null)]]:[],bk?[['Dish recipes...',()=>mealBook()]]:[],[['Cancel',()=>{}]]))}
function cookUpdate(dt){
 for(const f of FIRES)f.t-=dt;FIRES=FIRES.filter(f=>f.t>0);
 if(!CKP)return;const mv=JMV()||keys.w||keys.a||keys.s||keys.d||keys.arrowup||keys.arrowdown||keys.arrowleft||keys.arrowright;
 if(mv||(state!=='town'&&state!=='house')||BUILD||!nearFire()){CKP=null;return}
 const to=bestOf('t'),tb=TOOLB[to];CKP.w+=dt;if(CKP.w<1.4*(1-(tb?tb.sp:0)))return;CKP.w=0;
 const n=nextCook(CKP.only);if(n.why){note(n.why==='You have nothing to cook.'?'You have cooked everything you can.':n.why,3);CKP=null;return}
 if(n.meal){if(!mealCook(n.meal))CKP=null;save();return}
 const {i,r,sk}=n,gd=!sk&&isGold(G.inv[i]),burn=tb||gd?0:Math.max(0,.5-(bl('cook')-r.lv)*.03),one=!sk&&qty(G.inv[i])===1;
 if(!one&&!invFree()&&skRoom(G,'cook')<1){note('Your inventory is full!');CKP=null;return}
 const take=()=>sk?skTake(G,sk,i,1):takeN(G.inv,i,1); /* from the bag, or from the fish / meat sack */
 if(Math.random()<burn){take();splat(P.x,P.y-48,'Burnt!','#888');sfx('hurt',60)}
 else{take();const o=gd?'v:'+r.o:r.o;if(gd||(one&&skRoom(G,'cook')<1))G.inv[i]=o;else{invAdd(o);skDbl('cook',o)} /* into the food sack if it's in your bag, else where the raw one was (golden: always there) */if(tb)wear('t:'+to);G.log[o]=1;G.xp.cook+=sxp('cook',r.xp);lvl('cook');skDrop('cook',r.lv,r.xp);splat(P.x,P.y-48,(gd?'Golden ':'')+FOOD[ip(r.o)[1]].n,gd?'#ffd84a':'#f0a050');sfx('eat',60)}
 save()}
/* a fire: crossed logs and flickering flames (sz 1 = yours, bigger for the campfire) */
/* it2: the lake's jetty in 3D: planks on a frame, posts into the water, mooring posts and a bait box at the far end */
const jetty3=()=>{const [,,jw,jh]=JETTY,w=jw/2,h=jh/2,F=[];for(let i=0;i<jh/6;i++){const z=-h+i*6;F.push(...box3(-w,2,z+.4,w,4,z+5.6,['#9a7040','#a47a48','#8e6838'][i%3]))}
 F.push(...box3(-w-1,0,-h,-w+1,4.6,h,'#6e4c2c'),...box3(w-1,0,-h,w+1,4.6,h,'#6e4c2c'));for(let z=-h+2;z<=h;z+=32)for(const x of [-w-1.5,w+1.5])F.push(...box3(x-2,-8,z-2,x+2,3,z+2,'#3e2a16'));
 for(const x of [-w-1.5,w+1.5])F.push(...box3(x-2,0,-h-1,x+2,12,-h+3,'#4a3018'));F.push(...box3(-w+3,4,-h+6,-w+11,9,-h+12,'#7a5a30'),...box3(-w+3,9,-h+6,-w+11,9.6,-h+12,'#9a7a48'));return F};
const fire3=big=>{const F=[];if(big)for(let k=0;k<10;k++){const a=k/10*Math.PI*2;F.push(...grp3({x:Math.cos(a)*19,z:Math.sin(a)*19,ry:-a},box3(-4,0,-3,4,5+(k%3),3,k%2?'#7a7a7a':'#8e8e8e')))}
 for(let i=0;i<4;i++)F.push(...grp3({ry:i*Math.PI/4+.3,y:2},grp3({rz:Math.PI/2},lat3(0,-12,0,1.8,1.8,24,6,i%2?'#5a3d22':'#6e4c2c'))));F.push(...sph3(0,1,0,7,'#2a1a10',{sy:.25,n:8,m:4}));return F};
/* it2: the flames are 3D too: three nested cones that flicker through 4 shapes */
const flame3=f=>{const w=[[0,1.5,-.8],[.8,-1,.6],[-.6,.8,1],[.4,0,-1.2]][f],F=[];
 for(const [x,z,r,h,c] of [[0,0,6,38,'#f07a18'],[-5,-1,4.5,24,'#d83a10'],[5,1,4.5,27,'#d83a10'],[0,-5,4.5,21,'#e85a14'],[0,4.5,3.6,18,'#ffd860'],[1.5,4,2.4,12,'#fff0a0']])
  F.push(...grp3({x,z,rz:w[0]*.12-x*.03,rx:w[2]*.12+z*.03},lat3(0,.5,0,r,.15,h+w[1]*h/8,6,c)));return F};
/* it2: the Lakeside campfire's spit: forked posts, a rod and a joint of meat that turns slowly (f = 0..2) */
const spit3=f=>{const W='#8a5a2e',F=[];for(const sx of [-19,19]){F.push(...lat3(sx,0,0,1.8,1.4,34,6,W));for(const r of [-.55,.55])F.push(...grp3({x:sx,y:33,rz:r},lat3(0,0,0,1.1,.8,7,5,W)))}
 F.push(...grp3({rz:Math.PI/2,y:36},lat3(0,-24,0,.9,.9,48,6,'#6a4424')),...grp3({rz:Math.PI/2,rx:f*Math.PI/9,y:36},lat3(0,-8,0,5.8,5.8,16,6,'#b8642e'),lat3(0,-9.4,0,4,5.8,1.4,6,'#7a3a18'),lat3(0,8,0,5.8,4,1.4,6,'#7a3a18')));return F};
function drawFire(x,y,sz,left,spit){const t=performance.now()/1000;
 if(V3ON&&KHI())return fxFire(x,y,sz,left,spit);if(V3ON){litHere(x,y,12,sz>1?150:110,'255,140,50');m3('fire3'+(sz>1?1:0),()=>fire3(sz>1),x,y,CAMYAW,8,false,{st:1,sc:sz>1?1:.8});const fade=left===undefined?1:Math.min(1,left/8),fq=Math.max(.25,Math.ceil(fade*4)/4),f=Math.floor(t*8+x)%4;
  m3('flame'+f,()=>flame3(f),x,y-1,CAMYAW,8,false,{st:1,sc:(spit?.8:sz>1?1.1:.85)*fq,ow:.8});
  if(spit){const g=Math.floor(t*1.5)%3;m3('spit'+g,()=>spit3(g),x,y,CAMYAW,8,false,{st:1,sc:1})}
  const o=ctx.globalCompositeOperation;ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,150,60,'+(.12+.05*Math.sin(t*6))+')';ctx.beginPath();if(V3W)ctx.ellipse(x,y,34*sz,34*sz*SP3,0,0,7);else ctx.arc(x,y-8,30*sz,0,7);ctx.fill();ctx.globalCompositeOperation=o;return}
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(x,y+6,16*sz,5*sz,0,0,7);ctx.fill();
 if(sz>1){for(let k=0;k<10;k++){const a=k/10*Math.PI*2;ctx.fillStyle=k%2?'#7a7a7a':'#8e8e8e';ctx.fillRect(Math.round(x+Math.cos(a)*20-4),Math.round(y+2+Math.sin(a)*8-3),8,6)}}
 ctx.fillStyle='#5a3d22';ctx.save();ctx.translate(x,y+2);ctx.rotate(.35);ctx.fillRect(-12*sz,-2,24*sz,5);ctx.rotate(-.7);ctx.fillRect(-12*sz,-2,24*sz,5);ctx.restore();
 const fade=left===undefined?1:Math.min(1,left/8);
 for(let k=0;k<3;k++){const h=(14+6*Math.sin(t*9+k*2))*sz*fade,w=(6-k)*sz*fade;ctx.fillStyle=['#e84a10','#f8a020','#ffe070'][k];
  ctx.beginPath();ctx.moveTo(x-w,y);ctx.quadraticCurveTo(x-w*.6,y-h*.6,x+Math.sin(t*7+k)*2,y-h);ctx.quadraticCurveTo(x+w*.6,y-h*.6,x+w,y);ctx.fill()}
 ctx.fillStyle='rgba(255,180,80,'+(.08+.04*Math.sin(t*6))+')';ctx.beginPath();ctx.arc(x,y-6,34*sz,0,7);ctx.fill();
 if(Math.random()<.05*sz)burst(x,y-10,1,['#ffb040','#ff7020'],20,.8,-60)}
/* in the 3D world a fire stands up like everything else (it2: drawn flat under the ground's turn, it was upside down when the camera faced the other way) */
function fireW(z,x,y,sz,left,spit){if(RLD)return;if(!V3W)return drawFire(x,y,sz,left,spit);const o=WO[z]||[0,0];UP3.push({wx:o[0]+x,wy:o[1]+y,f:()=>{OX3=o[0];OY3=o[1];U3(x,y);drawFire(x,y,sz,left,spit)}})}
function fireList(z){const L=[];if(z===1)L.push({y:CAMP.y,f:()=>fireW(z,CAMP.x,CAMP.y,1.3,undefined,true)});for(const f of FIRES)if(f.z===z)L.push({y:f.y,f:()=>fireW(z,f.x,f.y,1,f.t)});return L}
/* the chopping hero's axe and progress, or a hint by a tree */
/* Hilda's stall: a counter with meat hanging from a rail */
function drawTent(n){if(V3W){stand3(1,[{k:'tent',x:n.x-28,y:n.y-6,sh:20}]);return}const x=n.x-58,y=n.y-40;ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(x-4,y+40,70,6);
 ctx.fillStyle='#7a6a3a';ctx.beginPath();ctx.moveTo(x,y+42);ctx.lineTo(x+30,y);ctx.lineTo(x+60,y+42);ctx.fill();ctx.fillStyle='#8e7c48';ctx.beginPath();ctx.moveTo(x+30,y);ctx.lineTo(x+60,y+42);ctx.lineTo(x+40,y+42);ctx.fill();
 ctx.fillStyle='#2a1e10';ctx.beginPath();ctx.moveTo(x+24,y+42);ctx.lineTo(x+30,y+20);ctx.lineTo(x+36,y+42);ctx.fill();ctx.fillStyle='#5e3e22';ctx.fillRect(x+29,y-6,2,8);
 ctx.fillStyle='#a87a48';ctx.fillRect(x-14,y+18,12,16);ctx.fillStyle='#c8b080';ctx.fillRect(x-12,y+20,8,12);ctx.fillStyle='#8a8a90';ctx.fillRect(x+64,y+24,10,12)}
function drawStall(n){if(V3W){stand3(1,[{k:'mstand',x:n.x-52,y:n.y+4}]);return}const x=n.x-52,y=n.y-6;
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(x-34,y+20,72,6);ctx.fillStyle='#5a3d22';ctx.fillRect(x-32,y-26,4,44);ctx.fillRect(x+28,y-26,4,44);ctx.fillRect(x-32,y-28,64,4);
 for(let k=0;k<4;k++){const mx_=x-20+k*13;ctx.fillStyle='#ddd';ctx.fillRect(mx_,y-24,1,5);ctx.fillStyle=['#b04a4a','#a03a3a','#c05a50','#983838'][k];ctx.beginPath();ctx.ellipse(mx_,y-13,5,7,0,0,7);ctx.fill();ctx.fillStyle='#f0d8c8';ctx.fillRect(mx_-1,y-20,2,3)}
 ctx.fillStyle='#6e4c2c';ctx.fillRect(x-34,y+4,68,16);ctx.fillStyle='#8a6038';ctx.fillRect(x-34,y+4,68,3);ctx.fillStyle='#e8e0d0';ctx.fillRect(x-8,y+1,16,4)}
/* a hint line near the bottom of the screen, wherever the camera is */
function hint(t){ctx.save();ctx.setTransform(SCL,0,0,SCL,0,0);tx(t,W/2,H-38,'#ffd860',12,'center');ctx.restore()}
const caveSay=c=>P.zn===13&&c==='dn'?'step through the fiery gap':c==='up'&&P.zn===MGZ?'go back up to the mine':c==='up'?(P.zn===DPZ?'climb out of the Gloamdeep':caveOut(P.zn)?'climb out of the mine':'climb up the rope'):P.zn===24?'go down into the Gloamdeep':P.zn===9||P.zn===28||P.zn===18?'go down into the '+(P.zn===28?'essence ':P.zn===18?'Dark Oak ':'')+'mine':G.rope[ropeK(P.zn)]?'climb down your rope':'tie a rope and climb down';
function drawChop(){if(!P||state!=='town'||DZ!==P.zn)return;
 if(V3ON&&barK()){UIQ.push(headBar);return} /* 3D: the progress bar floats over your head; the tool is in your hands */
 {const q=nearTrap();if(q&&!CHP&&!CKP){hint(q.c?'[E] collect your catch':'[E] pick up your '+TRAPS[q.k].n.toLowerCase()+(q.b?' (baited: '+BAITS[q.b-1].n.toLowerCase()+')':''));return}}
 {const n=P.zn===1&&!CHP&&!CKP&&!FSH&&near();if(n){hint('[E] or click: talk to '+n.n+' ('+n.r+')');return}}
 if(FSH){inset(P.x-20,P.y-64,40,6);ctx.fillStyle='#4ab0d0';ctx.fillRect(P.x-19,P.y-63,38*Math.min(1,FSH.w/(2.5*(1-(RODB[bestOf('o')]||{sp:0}).sp))),4);return}
 if(CKP){inset(P.x-20,P.y-64,40,6);ctx.fillStyle='#e07a30';ctx.fillRect(P.x-19,P.y-63,38*Math.min(1,CKP.w/(1.4*(1-(TOOLB[bestOf('t')]||{sp:0}).sp))),4);return}
 if(SMP){smDraw();return}
 if(CRP||GTH){crDraw();return}
 {const s=nearStation(),pn=!s&&nearPen(),g=!s&&!pn&&nearGsp();if(s){hint('[E] use the '+WST[s].n.toLowerCase());return}if(pn){hint('[E] shear the sheep');return}if(g&&g.k==='crop'){hint(frmHint(g));return}if(g&&g.k==='gtrap'){hint(g.dt>0?'Nothing in this trap yet':'[E] empty the trap');return}if(g){hint(g.dt>0?GSPN[g.k]+(g.k==='relic'?': come back soon':': it will grow back soon'):g.k==='relic'?(g.tr?'[E] dig for treasure':'[E] dig for relics'):'[E] '+(g.k==='clay'||g.k==='sand'?'dig ':'pick ')+(g.k==='herb'?HERBS[g.t].n.toLowerCase():g.k));return}}
 {const f=nearForge(),a=!f&&nearAnvil();if(f||a){hint(f?(f.sm?'[E] use the '+SMLT.find(s=>s.k===f.sm).n.toLowerCase()+': smelt '+Object.values(BARS).filter(o=>o.sm===f.sm).map(o=>o.n.replace(/ (bar|ingot)$/,'').toLowerCase()).join(', '):'[E] use the forge: smelt ore into bars'):'[E] use the anvil'+(hamT()<0?' (needs a hammer)':''));return}}
 const fi=nearFire();if(fi&&G.inv.some(v=>ckR(v))){if(P.zn)/* (Brightward says it in its own line, over the night) */hint('[E] cook your raw food'+(fi.camp?' on the campfire':''));return}
 if(CHP){const f=CHP.t.x<P.x?-1:1,k=CHP.w/AXES[CHP.a][2],k2=(k*2)%1,sw_=k2<.75?-1.6+k2*1.2:-.7+(k2-.75)*6; /* it2: like mining: two swings per try, starting again with each try */
  ctx.save();ctx.translate(P.x+f*8,P.y-12);ctx.scale(f,1);ctx.rotate(sw_+1.6);ctx.fillStyle='#6e4c2c';ctx.fillRect(-2,-20,4,22);ctx.fillStyle=AXEC[CHP.a];ctx.fillRect(-2,-22,10,8);ctx.restore();
  inset(P.x-20,P.y-64,40,6);ctx.fillStyle='#7aa83a';ctx.fillRect(P.x-19,P.y-63,38*k,4);return}
 if(MNP){const f=MNP.r.x<P.x?-1:1,k=MNP.w/PICKS[MNP.a][2],k2=(k*2)%1,sw_=k2<.75?-1.6+k2*1.2:-.7+(k2-.75)*6; /* it2: two swings per try (2x as fast); it starts again with each try */
  ctx.save();ctx.translate(P.x+f*8,P.y-12);ctx.scale(f,1);ctx.rotate(sw_+1.6);ctx.fillStyle='#6e4c2c';ctx.fillRect(-2,-20,4,22);ctx.fillStyle=PICKC[MNP.a];ctx.fillRect(-10,-24,20,4);ctx.fillRect(-12,-22,3,4);ctx.fillRect(9,-22,3,4);ctx.restore();
  inset(P.x-20,P.y-64,40,6);ctx.fillStyle='#b09070';ctx.fillRect(P.x-19,P.y-63,38*Math.min(1,k),4);return}
 {const d=dhNear();if(d>=0){hint(DHZ(P.zn)?'[E] climb the stairs back up':'[E] go down into '+(DH[d].camp?'the Ashen Cliffs camp':DH[d].n));return}}
 {const i=dpNear();if(i>=0){const n=dpLeft(i),w=dpWait(i);hint(n?DPR[i].n+': '+n+(n===1?' guard':' guards')+' left':w?'This chest is empty for now':'[E] open the chest');return}}
 {const c=nearCave();if(c){hint('[E] '+caveSay(c));return}}
 {const h=nearHook();if(h>=0&&G.inv.some(v=>v&&sBase(v)==='i:3')){hint('[E] hang your lantern here'+(P.zn===9?' (+5% Mining XP)':''));return}}
 {const r=nearRock();if(r){{const o=rockO(r);hint(r.dt>0?'This rock is empty: it will be back soon':'[E] mine '+(r.k==='gem'?'gems':o.nm||o.n.toLowerCase())+(bl('mine')<o.lv?' (needs Mining '+o.lv+')':''))};return}}
 const fs=nearSpot();if(fs){hint('[E] fish here');return}
 const t=nearTree();if(t)hint(t.dt>0?'A stump: the tree will grow back soon':'[E] chop '+aTree(t.k));
}
