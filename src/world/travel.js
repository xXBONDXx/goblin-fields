/* ===== giant eagles and mine carts (it2, 2026-12-23: 18, "more ways to travel that can be blocked by quests/exploration"; c, b, 2a 3a 4a) =====
   Eagles fly between the roosts (EGL), carts run between the dwarven halls (MCT, both in data/travel-data.js). Each kind has a short quest (EGQ) from its keeper (npcs/eagle-keeper.js,
   npcs/cart-keeper.js): 0 not started, 1 bring the things, 2 go to any other stop and press E there, 3 done. A stop can be used once you have walked up to it (G.trv.s, at any time).
   G.trv = {e, c: how far each quest is, s: [stop ids]}. A trip costs coins like the carriages do (trFare), and shows a short ride you can skip (RIDE, show only: you are already there).
   Online it is the order 'tp' with g = the stop's id (trPut) */
const EGQ={e:{who:'eg',n:'The giant eagles',at:'the High Pass roost',need:[['q:trout',15],['l:1',10]],xp:['hunt',2500],say:'They flew for travellers once. Then the winters got long and nobody fed them. Bring trout, and oak to mend the nests.',
  go:'They trust you. Now walk to any other roost and whistle, so they learn you can be found in more than one place.',fin:'The eagle bows its head and lets you up. The eagles will carry you now, between every roost you have walked to.',no:'The eagle looks you over and turns away. Its keeper lives at the High Pass roost.'},
 c:{who:'mc',n:'The mine carts',at:'Stonedeep',need:[['B:iron',15],['l:1',10]],xp:['mine',2500],say:'The deep line joins all four halls, but the rails are rust and the sleepers are mush. Iron and oak, and I can fix this end.',
  go:'This end is mended. Now walk to the cart in any other hall and pull its brake, so I know the line is clear.',fin:'The brake squeals and lets go. The line is clear! The carts will take you to every hall you have walked to.',no:'The brake is rusted solid. The rail warden in Stonedeep may know more.'}};
const trG=()=>{let q=G.trv;if(!q||typeof q!=='object'||!Array.isArray(q.s))q=G.trv={e:0,c:0,s:[]};for(const k of['e','c'])if(![0,1,2,3].includes(q[k]))q[k]=0;return q};
const TRS=EGL.map(([id,n,x,y])=>({id,k:'e',n,x,y,wx:x,wy:y})).concat(MCT.map(([id,h,x,y])=>({id,k:'c',n:DH[h].camp?'the Ashen Cliffs camp':DH[h].n,x,y,z:DH[h].z,h})));
for(const s of TRS)if(s.k==='c'){DH[s.h].C.push([s.x,s.y,20]);Object.defineProperty(s,'wx',{get:()=>dhGates()[s.h][0]});Object.defineProperty(s,'wy',{get:()=>dhGates()[s.h][1]})}
const trHas=id=>trG().s.includes(id);
/* the stop you're standing at */
function trNear(){if(!P||state!=='town'||rlIn(P)||elUp(P)||RIDE)return null;if(DHZ(P.zn))return TRS.find(s=>s.z===P.zn&&Math.hypot(s.x-P.x,s.y-P.y)<80)||null;const o=WO[P.zn];if(!o)return null;const q=eglAt(o[0]+P.x,o[1]+P.y,95);return q?TRS.find(s=>s.id===q[0]):null}
function trTick(){const s=trNear();if(!s||trHas(s.id))return;trG().s.push(s.id);save();sfx('summon');note((s.k==='e'?'You found ':'You found the mine cart in ')+s.n+'.'+(trG()[s.k]===3?' You can travel here now.':''),3.5)}
const trFare=(a,b)=>Math.round(30+Math.hypot(a.wx-b.wx,a.wy-b.wy)/120);
/* the same on every computer (+ - only) */
function trPut(p,id,slot){const s=TRS.find(q=>q.id===id);if(!s)return;const dx=(slot%4)*14-21;p.ix=p.iy=p.dn=0;if(s.k==='c'){p.zn=s.z;p.x=s.x+dx;p.y=s.y+44}else{p.zn=0;p.x=s.x-WO[0][0]+dx;p.y=s.y-WO[0][1]+62}}
function trUse(){const s=trNear();if(!s)return;const g=trG(),q=EGQ[s.k];
 if(g[s.k]===2&&!(s.k==='e'?s.id==='hp':s.id==='c0')){g[s.k]=3;const [k,x]=q.xp;G.xp[k]+=x;lvl(k);sfx('drop');burst(P.x,P.y-30,30,['#ffd84a','#fff2a0'],180,1,60);note(q.fin+' +'+x.toLocaleString()+' '+SK[k]+' XP.',7);save();return}
 if(g[s.k]!==3)return note(g[s.k]===2?q.go:g[s.k]===1?'Not yet: the keeper is waiting for your goods at '+q.at+'.':q.no,4.5);
 const L=TRS.filter(o=>o.k===s.k&&o!==s&&trHas(o.id)).map(o=>[o,trFare(s,o)]).sort((a,b)=>a[1]-b[1]);if(!L.length)return note('You haven\'t walked to any other '+(s.k==='e'?'roost':'cart')+' yet.',3);
 openMenu(s.k==='e'?'Fly to':'Ride to',L.map(([o,f])=>[o.n[0].toUpperCase()+o.n.slice(1)+': '+f.toLocaleString()+' coins',()=>trGo(s,o)]).concat([['Cancel',()=>{}]]))}
function trGo(a,b){if(trNear()!==a||trG()[a.k]!==3||!trHas(b.id)||a.k!==b.k||a===b)return;if(performance.now()-TPHIT<8000)return note('You are in a fight! Get away from the monsters first.',2);const f=trFare(a,b);
 if(G.bank<f)return note('The fare is '+f.toLocaleString()+' coins. You have '+G.bank.toLocaleString()+' in the bank.',3);G.bank-=f;sfx('coin');MNP=CHP=null;CX=CY=0;GOTO=null;
 RIDE={k:a.k,a:[a.wx,a.wy],b:[b.wx,b.wy],n:b.n,t0:performance.now(),T:a.k==='c'?5:cl(4+Math.hypot(a.wx-b.wx,a.wy-b.wy)/14000,4,8)};
 if(ONLINE){toTown();order({k:'tp',g:b.id})}else trPut(P,b.id,0);save()}
/* ---- the keepers' screen ---- */
function shopTrv(k){const g=trG(),s=g[k],q=EGQ[k],x=W/2-260,y=96,w=520;card(x,y,w,330);const say=(t,yy,c)=>wrap(t,60).forEach((l,i)=>tx(l,W/2,yy+i*18,c||'#ddd',12,'center'));tx(q.n,W/2,y+30,'#ffd860',16,'center');
 if(s<2){say(q.say,y+60);q.need.forEach(([id,n],i)=>{const h=hasC(id),yy=y+124+i*56;inset(x+60,yy,w-120,48);drawIcon(id,x+66,yy+4,40);tx(n+' x '+iName(id),x+118,yy+20,'#fff',12);tx('You have '+h,x+118,yy+37,h>=n?'#8f8':'#f8a',11);if(inR(x+60,yy,w-120,48))tip=iTip(id)});
  const ok=q.need.every(([id,n])=>hasC(id)>=n);btn(W/2-90,y+258,180,34,s?'Hand them over':'I will do it',()=>{if(!s){g[k]=1;sfx('click');note('It shows in your Quests tab.',3);return save()}if(!ok)return note('You don\'t have everything yet.',2);for(const [id,n] of q.need)takeC(id,n);g[k]=2;sfx('coin');note(q.go,6);save()},'#3a5a30',!!s&&!ok);return}
 if(s===2)return say(q.go,y+80,'#ffe8a0');
 say(k==='e'?'Walk up to a roost and press E to fly to any other you have found.':'Walk up to a cart and press E to ride to any other hall you have found.',y+60);TRS.filter(o=>o.k===k).forEach((o,i)=>{const h=trHas(o.id);tx((h?'':'Not found: ')+o.n[0].toUpperCase()+o.n.slice(1),x+40+(i%2)*240,y+130+Math.floor(i/2)*30,h?'#9d9':'#999',12)})}
SHOPFN.eg=()=>shopTrv('e');SHOPFN.mc=()=>shopTrv('c');
function trQuests(){const L=[];for(const k of['e','c']){const s=trG()[k],q=EGQ[k];if(s===1){const l=q.need.map(([id,n])=>[Math.min(hasC(id),n),n,id]),d=l.every(o=>o[0]>=o[1]);L.push({h:q.n,l:l.map(([a,n,id])=>a+'/'+n+' '+iName(id).toLowerCase()),d,s:d?'Done: take them to '+q.at:null})}
  else if(s===2)L.push({h:q.n,l:[k==='e'?'Walk to any other roost and press E':'Walk to the cart in any other dwarven hall and press E'],d:false,s:null})}return L}
/* ---- looks (show only) ---- */
const eagle3=a=>FOL3[NF0+8].mk(a);
const eglPerch3=()=>{const F=[...crag3(0,6,0,34,'#6e6a64',{sy:.5,n:10,m:6}),...crag3(-14,10,-10,20,'#7c776f',{sy:.7,n:8,m:5}),...crag3(15,9,-7,18,'#625e58',{sy:.7,n:8,m:5}),...lat3(0,14,0,20,24,8,12,'#6a4a26'),...lat3(0,21,0,20,20,1.5,12,'#8a6a3a')];
 for(let i=0;i<16;i++){const t=i*.3927;F.push(...grp3({x:Math.cos(t)*21,y:15+(i%3)*3,z:Math.sin(t)*21,ry:-t+.5+(i%2)*.4,rz:(i%3-1)*.2},box3(-9,0,-1,9,2,1,['#7a5a30','#5a4020','#94703c'][i%3])))}return F};
const mct3=()=>{const F=[...box3(-22,8,-13,22,11,13,'#3a3230'),...box3(-24,11,-15,24,28,-12,'#6a4a2a'),...box3(-24,11,12,24,28,15,'#7a5632'),...box3(-24,11,-12,-21,28,12,'#6a4a2a'),...box3(21,11,-12,24,28,12,'#7a5632')];
 for(const z of[-15.5,15])F.push(...box3(-25,26,z,25,29,z+.8,'#8a8c94'),...box3(-15,11,z,-12,28,z+.8,'#5a5c64'),...box3(12,11,z,15,28,z+.8,'#5a5c64'));
 for(const x of[-14,14])for(const z of[-14,11])F.push(...grp3({x,y:6,z:z,rx:Math.PI/2},lat3(0,0,0,6,6,3,10,'#4a4c54')));return F};
/* rails from the cart to a tunnel in the hall's east wall */
const mctRail3=L=>{const F=[];for(let x=-40;x<L;x+=18)F.push(...box3(x,0,-17,x+7,1.5,17,'#5a4024'));for(const z of[-13,11])F.push(...box3(-40,1.5,z,L,4,z+2,'#8a8c94'));F.push(...box3(-46,0,-16,-40,13,16,'#6a4a2a'));return F};
const mctArch3=()=>[].concat(box3(-10,0,-34,10,54,-25,'#6e6a74'),box3(-10,0,25,10,54,34,'#6e6a74'),box3(-12,54,-37,12,66,37,'#827e88'),box3(4,0,-25,9,54,25,'#0a0806'),box3(-13,58,-5,-12,64,5,DHS.tr));
const trLab=(s,x,y,h)=>{const nr=trNear()===s,on=trG()[s.k]===3;U1(x,y);tx(nr?s.k==='e'?'[E] EAGLE':'[E] MINE CART':s.k==='e'?s.n.replace(/^the /,'').toUpperCase():'MINE CART',x,y-h*ZM,on?'#f8e0a0':'#c8b890',10,'center')};
/* the roosts, from drawWorld3 (settlements.js) */
function eglDraw(px,py){if(rlIn(P)||RLD)return;for(const s of TRS)if(s.k==='e'&&Math.abs(s.x-px)<1000*VFR&&Math.abs(s.y-py)<820*VFR){const {x,y}=s;UP3.push({wx:x,wy:y,f:()=>{OX3=OY3=0;U3(x,y);sh3(x,y,36);m3('eglp',eglPerch3,x,y,CAMYAW,8,false,{st:1});
  const a=Math.floor(performance.now()/900+x)%5===0?Math.floor(performance.now()/110)%4:1;m3('egl'+a,()=>grp3({y:4,k:1.7},eagle3(a)),x,y,CAMYAW+.5,8,false,{st:1});trLab(s,x,y,74)}})}}
/* the carts, from drawHall (dwarf-halls.js): `up` puts a model there */
function trHall(z,up){const s=TRS.find(q=>q.z===z);if(!s)return;const e=zW(z)-14,L=e-s.x;up(s.x,s.y-18,'mctr'+L,()=>grp3({z:18},mctRail3(L)));up(s.x,s.y,'mct',mct3);up(e,s.y,'mcta',mctArch3);UP3.push({wx:s.x,wy:s.y+1,f:()=>trLab(s,s.x,s.y,56)})}
/* ---- the ride: a short picture over the play area. Any key or click ends it ---- */
var RIDE=null;const RDP={};
/* a model as a picture seen from pitch p, kept until the look changes */
function rdPic(key,F,yaw,k,pit){const K=key+'|'+SCL;if(RDP[K])return RDP[K];const c0=CP3,s0=SP3,l0=LT3.slice();CP3=Math.cos(pit);SP3=Math.sin(pit);FENL.forEach((v,i)=>LT3[i]=v);try{return RDP[K]=pic3(F(),yaw,k*SCL,1.6*SCL,false)||{}}finally{CP3=c0;SP3=s0;l0.forEach((v,i)=>LT3[i]=v)}}
const rdPut=(p,x,y)=>{if(p&&p.cv)ctx.drawImage(p.cv,x-p.ax/SCL,y-p.ay/SCL,p.w/SCL,p.h/SCL)};
const rdMe=()=>{const st=ST.includes(G.style)?G.style:'melee';return hum3(Object.assign({},heroSpec(myLook(),G.wr,st,G.eq[st]),{wp:'fist'}),pose3(8))};
function rideEnd(){if(!RIDE)return false;RIDE=null;for(const k in RDP)delete RDP[k];return true}
function drawRide(){if(!RIDE)return;if(state!=='town'||!P){rideEnd();return}const r=RIDE,t=(performance.now()-r.t0)/1000,u=t/r.T;if(u>=1){rideEnd();return}
 BT=[];tip=null;const L=-VX,w=VX?VWD():W;ctx.save();ctx.setTransform(SCL,0,0,SCL,0,0);ctx.beginPath();ctx.rect(L,0,w,H);ctx.clip();if(r.k==='e')rideSky(r,t,u,L,w);else rideCart(r,t,u,L,w);
 const f=Math.max(0,1-t/.4,1-(r.T-t)/.4);if(f>0){ctx.fillStyle='rgba(0,0,0,'+Math.min(1,f)+')';ctx.fillRect(L,0,w,H)}
 tx((r.k==='e'?'Flying to ':'Riding to ')+r.n,W/2,40,'#ffe8a0',16,'center');tx('Click or press any key to skip',W/2,H-18,'#ddd',11,'center');ctx.restore();BT.push({x:L,y:0,w:CW-L,h:H,fn:rideEnd})}
/* over the land, seen from above: the world map far below, clouds, and the eagle with you on its back */
function rideSky(r,t,u,L,w){const e=u*u*(3-2*u),x=r.a[0]+(r.b[0]-r.a[0])*e,y=r.a[1]+(r.b[1]-r.a[1])*e,Z=6;ctx.fillStyle='#3a6a4a';ctx.fillRect(L,0,w,H);
 if(mapReady()){ctx.imageSmoothingEnabled=true;ctx.drawImage(MMC,W/2-(x-WX0)*MAPK*Z,H/2-(y-WY0)*MAPK*Z,MMC.width*Z,MMC.height*Z);ctx.imageSmoothingEnabled=false}else mapNeed(6);
 const dx=r.b[0]-r.a[0],dy=r.b[1]-r.a[1],d=Math.hypot(dx,dy)||1,ux=dx/d,uy=dy/d,mod=(a,n)=>((a%n)+n)%n;
 const cloud=(k,sp,al,s)=>{const cx=L-160+mod(ART.hash(k,1,71)*1300-ux*sp*t,w+320),cy=-110+mod(ART.hash(k,2,71)*900-uy*sp*t,H+220);ctx.fillStyle='rgba(255,255,255,'+al+')';for(let j=0;j<5;j++){ctx.beginPath();ctx.ellipse(cx+(j-2)*30*s,cy+(j%2)*9*s,(26+(j===2?14:0))*s,(13+(j===2?7:0))*s,0,0,7);ctx.fill()}};
 for(let k=0;k<6;k++)cloud(k,260,.3,1);const a=Math.floor(t*8)%4,bob=Math.sin(t*2.4)*6;ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(W/2+50,H/2+110,44,20,0,0,7);ctx.fill();
 rdPut(rdPic('e'+a,()=>[].concat(grp3({k:1.8},eagle3(a)),grp3({y:33,z:-3,k:.62},rdMe())),Math.atan2(ux,uy),2.6,.8),W/2,H/2+60+bob);for(let k=6;k<9;k++)cloud(k,520,.38,1.7)}
/* through the rock, seen from the side: lamps, props and crystals rush past, the cart and you in it rattle along */
function rideCart(r,t,u,L,w){const v=t*620,mod=(a,n)=>((a%n)+n)%n,fl=400;ctx.fillStyle='#1a1614';ctx.fillRect(L,0,w,H);
 for(let k=-1;k<w/90+2;k++){const i=k+Math.floor(v*.45/90),x=L+k*90-mod(v*.45,90),h=ART.hash(i,3,72);ctx.fillStyle=h>.5?'#2c2622':'#26211d';ctx.fillRect(x,90+h*40,86,fl-110-h*40);ctx.fillStyle='rgba(255,230,190,.05)';ctx.fillRect(x,90+h*40,86,5);if(h>.72){ctx.fillStyle=h>.86?'#58b8e8':'#c88aff';for(let j=0;j<3;j++){ctx.beginPath();ctx.moveTo(x+30+j*10,290);ctx.lineTo(x+35+j*10,262-j%2*12);ctx.lineTo(x+40+j*10,290);ctx.fill()}}}
 ctx.fillStyle='#12100e';ctx.beginPath();ctx.moveTo(L,0);for(let x=0;x<=w+40;x+=40){const i=Math.floor((x+v)/40);ctx.lineTo(L+x-mod(v,40),84+ART.hash(i,5,72)*34)}ctx.lineTo(L+w,0);ctx.fill();
 ctx.fillStyle='#2a2420';ctx.fillRect(L,fl,w,H-fl);for(let k=-1;k<w/44+2;k++){const x=L+k*44-mod(v,44);ctx.fillStyle='#5a4024';ctx.fillRect(x,fl+2,20,8)}ctx.fillStyle='#9a9ca4';ctx.fillRect(L,fl-3,w,5);
 for(let k=-1;k<w/320+2;k++){const x=L+k*320-mod(v,320);ctx.fillStyle='#4a3420';ctx.fillRect(x,100,18,fl-100);ctx.fillRect(x-26,92,70,16);const g=ctx.createRadialGradient(x+60,158,3,x+60,158,120);g.addColorStop(0,'rgba(255,190,90,.55)');g.addColorStop(1,'rgba(255,190,90,0)');ctx.fillStyle=g;ctx.fillRect(x-60,38,240,240);ctx.fillStyle='#3a3230';ctx.fillRect(x+58,100,4,46);ctx.fillStyle='#ffd070';ctx.fillRect(x+53,146,14,20)}
 const j=Math.sin(t*31)*1.6+(mod(v,320)<24?-4:0);rdPut(rdPic('c',()=>[].concat(mct3(),grp3({y:10,ry:Math.PI/2,k:.95},rdMe())),0,3.2,.16),W/2,fl+j);
 for(let k=0;k<5;k++){const q=mod(t*3+k*.2,1);ctx.fillStyle='rgba(255,'+(180+k*12)+',80,'+(1-q)+')';ctx.fillRect(W/2-50-q*90,fl-4-Math.sin(q*3)*16-k*2,3,3)}
 for(let k=-1;k<3;k++){const x=L+k*760-mod(v*1.7,760);ctx.fillStyle='rgba(8,6,5,.92)';ctx.beginPath();ctx.moveTo(x,H);ctx.lineTo(x+50,H-90);ctx.lineTo(x+120,H-60);ctx.lineTo(x+190,H);ctx.fill()}}
