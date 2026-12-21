/* ===== the Sunspire Vault ===== (it2, 2026-12-15: docs/forgotten-realm-plan.md, part 2). The third dungeon with floors (floors 10-14 in SPF): light
   and mirrors. A sunbeam comes in through a wall; mirrors stand on the floor, and walking into one turns it a quarter. A boss holds its ground on a
   spot of its own (VTS) behind a sand shield that nothing gets through, until the beam is on it: then the shield is down for VTEX seconds, and
   after that it glides to another spot the beam doesn't reach yet (always one the mirrors CAN reach: vtReach tries every way to set them).
   Meanwhile a sandstorm closes in from the edges and hurts anyone in it; every time the beam finds a boss, it is thrown back.
   Part of the lockstep fight, like the Deepforge's plates: whole steps, SR / rnd, + - * / only. VTP = the floor's state (null elsewhere):
   {o: each mirror's way (0 is /, 1 is \), c: someone is touching it, w: the beams, [wall 0 west 1 north 2 east 3 south, where along it], st: the
   storm 0..1, nt: steps to Nefira's next trick or the tide, tx / tg / th: the sand tide (x, the middle of its gap, who it has hit; tx 0: none), k: steps} */
let VTP=null;
const VTN='The Sunspire Vault',VTEX=[6.5,6,6,5.5,5.5],VTST=[30,28,26,17,23],VTSD=[16,18,20,22,25];
const vtOn=()=>spOn()&&dgI()===2,vtOnW=o=>(o.mode==='spire'||o.mode==='sboss')&&Math.floor(o.cur/SPFN)===2;
/* each floor's mirrors, its first beam, the beams it can change to (floor 3), and the spots a boss stands on */
const VTM=[[[600,433],[600,200]],[[600,433],[600,200],[600,666]],[[600,433],[600,200],[600,666],[920,433]],[[600,200],[600,433],[920,433],[280,433]],[[600,666],[600,433],[920,433],[280,433]]],
 VTB=[[0,433],[0,433],[0,433],[0,200],[0,666]],VTBC=[[0,433],[1,600],[2,433],[3,600]],VTB2=[3,920],
 VTS=[[[600,650],[900,200],[300,200]],[[900,200],[300,200],[900,666],[300,666]],[[900,200],[300,200],[900,666],[300,666],[920,560],[920,310]],[[760,433],[440,433],[920,666],[920,270],[280,666],[280,310]],[[760,433],[440,433],[920,580],[920,240],[280,560],[280,230]]];
DGN.push({n:VTN,s:'Vault',id:'svk',z:0,x:VTDX,y:VTDY,go:'Go down',door:'ENTER THE VAULT',end:'You have brought daylight to the bottom of the vault!',hc:'#ffe8a8',
 col:['#ffe08a','#a8f0ff','#ffc86a','#d0b0ff','#ffa02a'],tip:'Walk into a mirror to turn it. Put the sunbeam on a boss to bring its shield down, before the sandstorm closes in.'});
SPF.push(
 {n:'Gate of Dawn',rec:99,lv:115,pool:[['sv1m',1],['sv1m',1],['sv1r',2],['sv1g',3]],boss:'svb1',bonus:480000,ci:9},
 {n:'Hall of Glass',rec:99,lv:118,pool:[['sv2m',1],['sv2m',1],['sv2r',2],['sv2g',3]],boss:'svb2',bonus:520000,ci:9},
 {n:'The Buried Court',rec:99,lv:121,pool:[['sv3m',1],['sv3m',1],['sv3r',2],['sv3g',3]],boss:'svb3',bonus:560000,ci:9},
 {n:'The Hourglass',rec:99,lv:124,pool:[['sv4m',1],['sv4m',1],['sv4r',2],['sv4g',3]],boss:'svb4',bonus:610000,ci:9},
 {n:'The Sun Chamber',rec:99,lv:127,pool:[['sv5m',1],['sv5m',1],['sv5r',2],['sv5g',3]],boss:'svb5',bonus:720000,ci:9});
[[450,57],[480,60],[510,63],[545,67],[585,71]].forEach(([hp,d],i)=>{const f=i+1,
 N=[['Dawn guard','Scarab slinger','Sand acolyte'],['Glass guard','Shard archer','Glass acolyte'],['Court guard','Court archer','Embalmer'],['Hour guard','Hour archer','Sand reader'],['Sun guard','Sun archer','Sun priest']][i],c=['#c8a05a','#8ac0c8','#a8885a','#9a80b0','#e0a030'][i];
 T['sv'+f+'m']={nm:N[0],s:'melee',hp,sp:92,d,r:12,c,a:'mummy'};T['sv'+f+'r']={nm:N[1],s:'ranged',hp:Math.round(hp*.8),sp:80,d:d+1,r:11,c,a:'archer'};T['sv'+f+'g']={nm:N[2],s:'magic',hp:Math.round(hp*.82),sp:72,d:d+1,r:11,c,a:'wizard'}});
Object.assign(T,{ /* sv: which floor's; they never walk, so a melee one throws its blows (vtBoss) */
 svb1:{nm:'Khepra the Scarab',s:'melee',hp:11000,sp:0,d:104,r:26,c:'#1e8a7a',boss:1,sv:1,a:'giant'},
 svb2:{nm:'Nefira of the Glass',s:'ranged',hp:12000,sp:0,d:112,r:24,c:'#8ad8e8',boss:1,sv:2,a:'archer'},
 svb3:{nm:'Vizier Amunet',s:'magic',hp:12500,sp:0,d:110,r:24,c:'#c8a05a',boss:1,sv:3,a:'wizard'},
 svb4:{nm:'Sekhar, Keeper of Hours',s:'melee',hp:14000,sp:0,d:118,r:25,c:'#9a80b0',boss:1,sv:4,a:'giant'},
 svb5:{nm:"Ra'Zahir, the Last Sun",s:'magic',hp:16500,sp:0,d:120,r:28,c:'#ffb01a',boss:1,sv:5,a:'wizard'}});
[[115,215],[118,222],[121,229],[124,236],[127,245]].forEach(([m,b],i)=>{for(const k of['m','r','g'])CL['sv'+(i+1)+k]=m;CL['svb'+(i+1)]=b});
Object.assign(ZSP,{svb1:[7,7,9,5,'Scarab rain'],svb2:[2,7,9,5,'Glass prison'],svb3:[1,6,8,5,'Embalming sand'],svb4:[6,6,8,5,'Lost hours'],svb5:[7,5,7,4,'Falling suns']});
/* ---- the light ---- */
const VTD=[[1,0],[0,1],[-1,0],[0,-1]]; /* a beam's way: the wall it comes from */
/* where beams w go with the mirrors set as o: a list of [x0, y0, x1, y1] */
function vtRays(w,o,f){const M=VTM[f],out=[];for(const [w0,at] of w){let d=w0,x=w0===0?AX0:w0===2?AX1:at,y=w0===1?AY0:w0===3?AY1:at;
  for(let n=0;n<12;n++){const [dx,dy]=VTD[d];let hit=-1,hd=1e9;for(let i=0;i<M.length;i++){const ax=(M[i][0]-x)*dx+(M[i][1]-y)*dy,off=dx?M[i][1]-y:M[i][0]-x;if(off===0&&ax>0&&ax<hd){hd=ax;hit=i}}
   if(hit<0){const ex=dx>0?AX1:dx<0?AX0:x,ey=dy>0?AY1:dy<0?AY0:y;out.push([x,y,ex,ey]);break}
   out.push([x,y,M[hit][0],M[hit][1]]);x=M[hit][0];y=M[hit][1];d=o[hit]?d^1:3-d}}return out}
/* is a spot lit by those rays (within m of one) */
const vtLit=(R_,x,y,m)=>R_.some(([x0,y0,x1,y1])=>x>Math.min(x0,x1)-m&&x<Math.max(x0,x1)+m&&y>Math.min(y0,y1)-m&&y<Math.max(y0,y1)+m);
/* the spots the beams can be turned on to, but that aren't lit as things stand */
function vtReach(f){const q=VTP,n=VTM[f].length,now=vtRays(q.w,q.o,f),can=VTS[f].map(()=>false);
 for(let m=0;m<(1<<n);m++){const o=[];for(let i=0;i<n;i++)o.push(m>>i&1);const R_=vtRays(q.w,o,f);VTS[f].forEach(([x,y],i)=>{if(vtLit(R_,x,y,10))can[i]=true})}
 return VTS[f].filter(([x,y],i)=>can[i]&&!vtLit(now,x,y,44))}
const vtNew=()=>{const f=cur%SPFN;return {o:VTM[f].map(()=>SR(0,1)),c:VTM[f].map(()=>0),w:[VTB[f].slice()],st:0,nt:420,tx:0,tg:0,th:0,k:0}};
function vtTurn(i,why){VTP.o[i]^=1;const [x,y]=VTM[cur%SPFN][i];FX.push({x,y,r:40,t:.3,col:'#ffe890'});if(!quiet)sfx('meet',60);if(why)splat(x,y-40,why,'#ffe890')}
/* the safe middle: [x0, x1, y0, y1] */
const vtSafe=()=>[AX0+VTP.st*330,AX1-VTP.st*330,AY0+VTP.st*205,AY1-VTP.st*205];
function vtStep(){const q=VTP,f=cur%SPFN,M=VTM[f],bs=E.filter(e=>T[e.t].sv),act=bs.some(e=>!(e.intro>0))&&!OVER&&!(EXT>0);q.k++;
 for(let i=0;i<M.length;i++){let t=false;for(const p of PL)if(inF(p)&&!p.ghost&&!p.away&&dist(p.x,p.y,M[i][0],M[i][1])<(q.c[i]?44:27))t=true;if(t&&!q.c[i])vtTurn(i);q.c[i]=t?1:0} /* walk into it: a quarter turn (walk off before it turns again) */
 const ra=bs.some(e=>e.hp<e.max/2);if(f===4&&ra&&q.w.length<2){q.w.push(VTB2.slice());if(!quiet&&state==='play'){say('A second sunbeam breaks in!',2);sfx('beam')}}
 const R_=vtRays(q.w,q.o,f);
 if(q.k%20===0)for(const e of E.slice())if(!T[e.t].boss&&!(e.intro>0)&&e.hp>0&&vtLit(R_,e.x,e.y,T[e.t].r+4)){let p=null,pd=1e9;for(const o of dfUp()){const d=dist(o.x,o.y,e.x,e.y);if(d<pd){pd=d;p=o}}if(p)dmgE(e,T[e.t].s,Math.ceil(T[e.t].hp*.12),p,true)} /* it burns the vault's own */
 if(f===4&&q.k%14===0&&act)for(const p of dfUp())if(vtLit(R_,p.x,p.y,9))hurtPlayer(p,SR(11,19),'fire'); /* the last floor's light burns you too */
 if(!act)return;
 for(const e of bs)if(!(e.ck>0)&&!(e.im>0)&&!(e.intro>0)&&vtLit(R_,e.x,e.y,16)){e.ck=VTEX[f];q.st=0;FX.push({x:e.x,y:e.y,r:100,t:.3,col:'#ffe060'});splat(e.x,e.y-76,'SHIELD DOWN!','#ffe060');if(!quiet){sfx('specm');if(state==='play')shake=Math.max(shake,5)}}
 if(!bs.some(e=>e.ck>0))q.st=Math.min(1,q.st+TK/VTST[f]); /* the storm waits while a shield is down */
 if(q.st>.04&&q.k%30===0){const [x0,x1,y0,y1]=vtSafe();for(const p of dfUp())if(p.x<x0||p.x>x1||p.y<y0||p.y>y1)hurtPlayer(p,SR(Math.round(VTSD[f]*.7),VTSD[f]),'storm')}
 if(f===1){q.nt--;if(q.nt<=0){q.nt=ra?300:420;if(!bs.some(e=>e.ck>0)){vtTurn(SR(0,M.length-1),'Nefira turns it!')}}} /* she turns one back now and then */
 if(f===3){if(q.tx>0){q.tx+=3;for(const p of dfUp())if(!(q.th>>p.slot&1)&&Math.abs(p.x-q.tx)<24&&Math.abs(p.y-q.tg)>82){q.th|=1<<p.slot;hurtPlayer(p,SR(70,100),'storm');p.x=cl(p.x+50,ab(0),ab(1))}if(q.tx>AX1+40){q.tx=0;q.nt=ra?360:520}} /* the sand tide: one gap */
  else{q.nt--;if(q.nt<=0){q.tx=AX0;q.tg=SR(AY0+130,AY1-130);q.th=0;if(!quiet&&state==='play'){say('A sand tide! Get to the gap.',1.8);sfx('frost')}}}}}
/* the boss: it stands on its spot and throws; when its shield is back, it glides to another */
function vtBoss(e,d,tg,dt,ux,uy){const f=d.sv-1,q=VTP;if(e.sx==null){e.sx=e.x;e.sy=e.y}
 if(e.im>0){const [gx,gy]=unit(e.sx-e.x,e.sy-e.y),r=dist(e.x,e.y,e.sx,e.sy),v=430*dt;if(r<=v){e.x=e.sx;e.y=e.sy;e.im=0;e.cd=.6}else{e.x+=gx*v;e.y+=gy*v;e.im=1}return} /* on its way */
 e.x=e.sx;e.y=e.sy; /* a blow can't push it off its spot, or no mirror could light it */
 if(e.ck>0){e.ck-=dt;if(e.ck<=0){e.ck=0;vtShift(e);return}}
 if(ZSP[e.t]&&tg)bossSp(e,d,tg,dt);if(!tg||e.zw>0)return;
 const ra=e.hp<e.max/2,shot=(a,v,m)=>{const c=dcos(a),s=dsin(a);B.push({x:e.x,y:e.y,vx:(ux*c-uy*s)*v,vy:(ux*s+uy*c)*v,d:Math.round(d.d*m),s:d.s})};
 if(e.cd<=0){e.n=(e.n|0)+1;e.cd=(ra?1.25:1.6);const k=e.n%3;
  if(k===0)for(let i=0;i<(ra?14:10);i++)shot(i*6.2832/(ra?14:10),190,.6); /* a ring */
  else{const n=f===1||f===4?5:3;for(let i=0;i<n;i++)shot((i-(n-1)/2)*.2,f===1?330:260,.85)}}}
/* pick its next spot: one the mirrors can reach and the beam doesn't. On the Buried Court the beam comes from another wall first */
function vtShift(e,now){const f=T[e.t].sv-1,q=VTP;if(f===2&&!now){const i=VTBC.findIndex(b=>b[0]===q.w[0][0]),j=(i+SR(1,3))%4;q.w[0]=VTBC[j].slice();if(!quiet&&state==='play'){say('The light comes from the '+['west','north','east','south'][VTBC[j][0]]+'!',1.8);sfx('beam')}}
 const all=vtReach(f),far=all.filter(([x,y])=>dist(x,y,e.x,e.y)>60),L=far.length?far:all; /* (only one left: it may stay where it is) */
 const s=L.length?L[SR(0,L.length-1)]:[e.x,e.y];e.sx=s[0];e.sy=s[1];if(now){e.x=e.sx;e.y=e.sy;e.im=0}else e.im=1}
function vtBossIn(A){wave=SPWV+1;const e=addEnemy(A.boss,1);e.x=AW/2;e.y=AY0+120;e.intro=1.8;e.ck=0;VTP.st=0;vtShift(e,true);VTP.nt=420;sfx('boss');say(T[A.boss].nm+'! Turn the mirrors.',2.4)}
/* a world copy's light from another computer: rebuilt, or undefined = refused */
function vtClean(v,on,c){if(!on)return null;const f=c%SPFN,n=VTM[f].length,b=L=>Array.isArray(L)&&L.length===n&&L.every(i=>i===0||i===1);if(!v||typeof v!=='object'||!b(v.o)||!b(v.c)||!Array.isArray(v.w)||v.w.length<1||v.w.length>2)return undefined;
 if(!v.w.every(w=>Array.isArray(w)&&w.length===2&&isI(w[0],0,3)&&isI(w[1],0,1200)))return undefined;if(typeof v.st!=='number'||!(v.st>=0&&v.st<=1)||!isI(v.nt,-10,2000)||!isI(v.tx,0,1400)||!isI(v.tg,0,1000)||!isI(v.th,0,65535)||!isI(v.k,0,1e9))return undefined;
 return {o:v.o.slice(),c:v.c.slice(),w:v.w.map(w=>w.slice()),st:v.st,nt:v.nt,tx:v.tx,tg:v.tg,th:v.th,k:v.k}}
/* ---- drawing ---- */
/* the floors: sandstone flags with a sun let into the middle */
function vtBg(f){const P_=[['#c8a868','#c0a060','#7a5a34','#e8c878'],['#98b0a8','#90a8a2','#4a6a6a','#c8f0f0'],['#b08a5a','#a88254','#5a3a24','#d8b070'],['#9a8aa0','#928298','#4a3a5a','#c8b0e0'],['#c89440','#c08c3a','#6a3a14','#ffd868']][f];
 return mkBg(P_[0],P_[1],P_[2],g=>{g.fillStyle=P_[2];g.fillRect(AX0-4,AY0-4,AX1-AX0+8,AY1-AY0+8);
  for(let y=AY0;y<AY1;y+=52)for(let x=AX0-((y-AY0)/52%2)*40;x<AX1;x+=80){const x0=Math.max(AX0,x),w=Math.min(AX1,x+78)-x0;if(w<4)continue;const v=(Math.floor(x/80)*7+Math.floor(y/52)*5)%4;g.fillStyle=shade(P_[0],v*5-8);g.fillRect(x0,y,w,50);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x0,y,w,2);g.fillStyle='rgba(0,0,0,.16)';g.fillRect(x0,y+48,w,2)}
  g.save();g.translate(AW/2,AH/2);g.globalAlpha=.5;g.fillStyle=P_[3];for(let i=0;i<16;i++){g.rotate(Math.PI/8);g.beginPath();g.moveTo(74,-11);g.lineTo(i%2?150:122,0);g.lineTo(74,11);g.fill()}g.beginPath();g.arc(0,0,62,0,7);g.fill();g.strokeStyle=P_[2];g.lineWidth=5;g.beginPath();g.arc(0,0,46,0,7);g.stroke();g.restore();
  for(const [x,y] of VTM[f]){g.fillStyle=P_[2];g.beginPath();g.arc(x,y,30,0,7);g.fill();g.fillStyle=P_[3];g.beginPath();g.arc(x,y,26,0,7);g.fill()} /* where the mirrors stand */
  for(const [x,y] of VTS[f]){g.strokeStyle=P_[2];g.globalAlpha=.5;g.lineWidth=3;g.beginPath();g.arc(x,y,34,0,7);g.stroke();g.beginPath();g.arc(x,y,24,0,7);g.stroke();g.globalAlpha=1}
  for(let i=0;i<AKN(70);i++){g.fillStyle=Math.random()<.5?'rgba(90,60,30,.15)':'rgba(255,240,200,.14)';g.fillRect(R(AX0,AX1),R(AY0,AY1),R(4,20),2)}})}
/* the beam on the floor */
function vtFloor(){const q=VTP,now=performance.now(),R_=vtRays(q.w,q.o,cur%SPFN);ctx.save();ctx.lineCap='round';
 for(const [w,c] of[[26,'rgba(255,190,60,.22)'],[13,'rgba(255,220,110,.5)'],[5,'rgba(255,252,225,.95)']]){ctx.strokeStyle=c;ctx.lineWidth=w+(w>5?2*Math.sin(now/140):0);for(const [x0,y0,x1,y1] of R_){ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.stroke()}}
 ctx.fillStyle='#fff8d0';for(const [x0,y0,x1,y1] of R_){const l=Math.abs(x1-x0)+Math.abs(y1-y0);for(let i=0;i<l/60;i++){const t=((now/1600+i*.618)%1);ctx.fillRect(x0+(x1-x0)*t+Math.sin(i*9)*9-1.5,y0+(y1-y0)*t+Math.cos(i*7)*9-1.5,3,3)}}
 for(const [w,at] of q.w){const x=w===0?AX0:w===2?AX1:at,y=w===1?AY0:w===3?AY1:at;ctx.globalCompositeOperation='lighter';ctx.drawImage(halo3('#ffd060'),x-70,y-70,140,140);ctx.globalCompositeOperation='source-over'}
 ctx.restore()}
/* the storm and the tide, over everyone's feet */
function vtStorm(){const q=VTP,now=performance.now();if(q.st>.04){const [x0,x1,y0,y1]=vtSafe(),X0=AX0-30,X1=AX1+30,Y0=AY0-40,Y1=AY1+30;ctx.fillStyle='rgba(206,160,84,.5)';for(const [a,b,c,d] of[[X0,Y0,X1-X0,y0-Y0],[X0,y1,X1-X0,Y1-y1],[X0,y0,x0-X0,y1-y0],[x1,y0,X1-x1,y1-y0]])ctx.fillRect(a,b,c,d);
  ctx.strokeStyle='rgba(255,232,170,.75)';ctx.lineWidth=3;ctx.setLineDash([14,8]);ctx.lineDashOffset=-now/30;ctx.strokeRect(x0,y0,x1-x0,y1-y0);ctx.setLineDash([]);
  ctx.strokeStyle='rgba(255,236,190,.5)';ctx.lineWidth=2;for(let i=0;i<110;i++){const a=(i*.618+now/1700*(1+i%3*.3))%1,b=(i*.377)%1,x=X0+a*(X1-X0),y=Y0+b*(Y1-Y0)+Math.sin(now/300+i)*8;if(x>x0&&x<x1&&y>y0&&y<y1)continue;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-30-i%4*8,y+3);ctx.stroke()}}
 if(q.tx>0){for(const [a,b] of[[AY0,q.tg-82],[q.tg+82,AY1]]){ctx.fillStyle='rgba(190,138,62,.85)';ctx.fillRect(q.tx-26,a,52,b-a);ctx.fillStyle='rgba(240,208,140,.9)';for(let y=a;y<b-6;y+=16)ctx.fillRect(q.tx+8+Math.sin(now/90+y)*9,y,14,9);ctx.fillStyle='rgba(120,80,36,.5)';for(let y=a+6;y<b-6;y+=22)ctx.fillRect(q.tx-22+Math.sin(now/110+y)*5,y,16,7)}}}
/* a boss's shield of whirling sand, or how long it stays down */
function vtArm(e,top){if(e.intro>0)return;const t=performance.now()/1000,cy=(e.y+top)/2+6,ry=(e.y-top)/2+10,rx=ry*.72;ctx.save();
 if(e.ck>0){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.4+.2*Math.sin(t*12);ctx.drawImage(halo3('#ffe060'),e.x-rx*1.5,cy-ry*1.3,rx*3,ry*2.6);ctx.restore();const w=56;ctx.fillStyle='#2a2008';ctx.fillRect(e.x-w/2,top-24,w,5);ctx.fillStyle='#ffe060';ctx.fillRect(e.x-w/2,top-24,w*Math.min(1,e.ck/VTEX[T[e.t].sv-1]),5);tx('SHIELD DOWN',e.x,top-28,'#fff0a0',12,'center');return}
 ctx.fillStyle='rgba(226,184,104,.26)';ctx.beginPath();ctx.ellipse(e.x,cy,rx*1.15,ry*1.05,0,0,7);ctx.fill();for(let i=0;i<30;i++){const a=t*(2.4+i%3*.5)+i*2.1,h=((i*.618+t*.35)%1)*2-1,k=Math.sqrt(1-h*h);ctx.fillStyle=i%3?'rgba(240,206,130,.85)':'rgba(170,124,56,.85)';ctx.fillRect(e.x+Math.cos(a)*rx*1.2*k-3,cy+h*ry+Math.sin(a)*5,6,2.5)}
 ctx.restore();tx('SAND SHIELD',e.x,top-22,'#f0d890',9,'center')}
/* a mirror: a tall bright disc in a gold frame on a turntable; o: / or \ */
const vtMir3=o=>()=>arP('vmir',{ry:o?-Math.PI/4:Math.PI/4})||[].concat(lat3(0,0,0,15,13,4,12,'#7a5a34'),lat3(0,4,0,12,12,2,12,'#d8a83a'),grp3({ry:o?-Math.PI/4:Math.PI/4},box3(-17,6,-2.2,-14,44,2.2,'#d8a83a'),box3(14,6,-2.2,17,44,2.2,'#d8a83a'),box3(-17,42,-2.4,17,46,2.4,'#f0c860'),box3(-17,6,-2.4,17,9,2.4,'#b8862a'),box3(-14,9,-1.2,14,42,1.2,'#e8fbff',1),box3(-9,14,-1.5,-5,37,1.5,'#ffffff',1),lat3(0,46,0,4,0,7,6,'#ffe890',{e:1})));
function vtProps(L){VTM[cur%SPFN].forEach(([x,y],i)=>L.push({x,y,k:'vtmir'+VTP.o[i],mk:vtMir3(VTP.o[i]),yw:CAMYAW,sh:12}))}
/* the weapons' shots and pictures */
function vtShotDraw(b){const v=b.vk;if(v!=='prism'&&v!=='sand'&&v!=='sun')return false;const l=Math.atan2(b.vy,b.vx),now=performance.now();ctx.save();ctx.translate(b.x,b.y);
 if(v==='sand'){for(let i=0;i<12;i++){const a=now/90+i*.9,r=3+i*.9;ctx.fillStyle=i%2?'#f0d898':'#c89a4a';ctx.fillRect(Math.cos(a)*r-2,Math.sin(a)*r*.7-2,4,4)}ctx.restore();return true}
 ctx.rotate(l);const c=v==='sun'?['rgba(255,170,30,.5)','#ffd860','#fffbe0']:['rgba(120,220,255,.4)',['#ff9ad0','#a0f8ff','#c8ff9a'][(b.id||0)%3],'#ffffff'],L=v==='sun'?34:22;
 ctx.fillStyle=c[0];ctx.fillRect(-L,-5,L+6,10);ctx.fillStyle=c[1];ctx.fillRect(-L,-2.5,L+9,5);ctx.fillStyle=c[2];ctx.fillRect(-L*.6,-1,L*.6+9,2);ctx.restore();return true}
function vtWIcon(s,w,x,y,sz){const f=vtWF(s,w),k=sz/44,c=TIERC[s][w];ctx.save();ctx.translate(x+sz/2,y+sz/2);ctx.scale(k,k);ctx.lineCap='round';
 const ol=(p,c,w)=>{ctx.strokeStyle=IOL;ctx.lineWidth=w+2.6;ctx.beginPath();p();ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();p();ctx.stroke()},fl=(p,c)=>{ctx.fillStyle=c;ctx.strokeStyle=IOL;ctx.lineWidth=2.2;ctx.beginPath();p();ctx.closePath();ctx.stroke();ctx.fill()},
  glow=(gx,gy,col,r)=>{ctx.globalCompositeOperation='lighter';ctx.drawImage(halo3(col),gx-r,gy-r,2*r,2*r);ctx.globalCompositeOperation='source-over'};
 if(f===0){glow(4,-8,'#ffc040',16);ol(()=>{ctx.moveTo(-14,15);ctx.lineTo(-7,7)},'#5a3a20',4);fl(()=>{ctx.moveTo(-8,4);ctx.quadraticCurveTo(-4,-18,15,-15);ctx.quadraticCurveTo(19,-5,10,2);ctx.quadraticCurveTo(12,-8,6,-9);ctx.quadraticCurveTo(-1,-7,-4,8)},c);ctx.strokeStyle='#fff4c0';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(-4,1);ctx.quadraticCurveTo(0,-13,13,-12);ctx.stroke()} /* the hooked sword */
 else if(f===1){ctx.rotate(-Math.PI/4);glow(6,0,'#60d8ff',15);ol(()=>{ctx.arc(-4,0,17,-1.25,1.25)},c,3.6);const ex=-4+17*Math.cos(1.25),ey=17*Math.sin(1.25);ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(ex,-ey);ctx.lineTo(-8,0);ctx.lineTo(ex,ey);ctx.stroke();[['#ff9ad0',-.28],['#ffffff',0],['#c8ff9a',.28]].forEach(([q,a])=>{ctx.strokeStyle=q;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-8,0);ctx.lineTo(-8+28*Math.cos(a),28*Math.sin(a));ctx.stroke()})}
 else if(f===3){ol(()=>{ctx.moveTo(-13,17);ctx.lineTo(9,-14)},'#4a3048',3.4);fl(()=>{ctx.moveTo(8,-16);ctx.quadraticCurveTo(-10,-20,-17,-3);ctx.quadraticCurveTo(-8,-12,11,-10)},c);fl(()=>{ctx.moveTo(6,-18);ctx.lineTo(15,-18);ctx.lineTo(10.5,-12.5);ctx.lineTo(15,-7);ctx.lineTo(6,-7);ctx.lineTo(10.5,-12.5)},'#ffe0a0')} /* a scythe with an hourglass at its neck */
 else{const sun=f===4;ol(()=>{ctx.moveTo(-14,17);ctx.lineTo(6,-6)},sun?'#a8741a':'#6a4a2a',3.6);glow(9,-10,sun?'#ffb020':'#e0b050',sun?18:13);if(sun){ctx.save();ctx.translate(9,-10);for(let i=0;i<8;i++){ctx.rotate(Math.PI/4);fl(()=>{ctx.moveTo(6,-2.6);ctx.lineTo(13,0);ctx.lineTo(6,2.6)},'#ffc83a')}ctx.restore();fl(()=>ctx.arc(9,-10,6.5,0,7),c);ctx.fillStyle='#fff6c8';ctx.beginPath();ctx.arc(7.5,-11.5,2.8,0,7);ctx.fill()}
  else{for(let i=0;i<3;i++){ctx.strokeStyle=['#f8e4b0','#e8b860','#a87830'][i];ctx.lineWidth=2.6;ctx.beginPath();ctx.arc(9,-10,4+i*3,i*1.6,i*1.6+4.2);ctx.stroke()}}}
 ctx.restore()}
/* the arenas: sandstone walls, obelisks and braziers */
const vobl3=()=>[].concat(box3(-8,0,-8,8,4,8,'#8a6a3e'),lat3(0,4,0,7.5,5,40,4,'#d0a860'),lat3(0,44,0,5.4,0,8,4,'#ffd860',{e:1}),box3(-2,14,4.6,2,30,5.8,'#3a6a8a'));
Object.assign(PROP3,{vobl:vobl3});
ARN3S.push({w:'stone',c:'#b8945a',p:[['vobl',66,100],['vobl',734,100],['vobl',66,500],['vobl',734,500]]},{w:'stone',c:'#7a9a98',p:[['vobl',66,100],['vobl',734,100],['vobl',66,500],['vobl',734,500]]},{w:'stone',c:'#8a6a44',p:[['vobl',66,90],['vobl',734,90],['dpil',66,500],['dpil',734,500]]},{w:'stone',c:'#7a6a88',p:[['vobl',66,100],['vobl',734,100],['vobl',66,500],['vobl',734,500]]},{w:'stone',c:'#c08a34',p:[['vobl',66,90],['vobl',734,90],['vobl',66,500],['vobl',734,500],['vobl',270,50],['vobl',530,50]]});
/* the Sand People's lost court */
{const cl1=['#d8b878','#8ab8b8','#a87850','#7a689a','#e0a030'],mt=['#c8962a','#c8f0f8','#8a5a30','#b0a0c8','#ffd24a'],eyes=['#40e0c0','#c8ffff','#ffb060','#d8a0ff','#fff0a0'];
 for(let i=0;i<5;i++){const f=i+1,o={sk:SKIN[2+i%2],eye:eyes[i],eg:1,bot:shade(cl1[i],-24),boot:'#5a3a20'};
  MON3['sv'+f+'m']={...o,h:1,top:mt[i],arm:SKIN[2+i%2],helm:{c:mt[i]},belt:'#3a6a8a',wp:'spear',wc:mt[i]};
  MON3['sv'+f+'r']={...o,h:.96,top:cl1[i],hood:shade(cl1[i],-12),belt:'#3a6a8a',wp:'bow',bowc:mt[i]};
  MON3['sv'+f+'g']={...o,h:.98,robe:cl1[i],trim:mt[i],top:cl1[i],arm:cl1[i],hood:shade(cl1[i],-16),wp:'staff',orb:eyes[i],wc:'#6a4a2a'}}
 const disc=(c,r)=>(k,L,T0,T1,HY,HR)=>[].concat(box3(-5*k,T1-3,3.4*k,5*k,T1-.5,4.4*k,'#ffd24a'),...Array.from({length:12},(_,i)=>{const a=i*Math.PI/6,x=Math.cos(a)*r,y=Math.sin(a)*r;return box3(x-2,HY+y-2,-6.5*k,x+2,HY+y+2,-5.2*k,c,1)})); /* a gold collar, a disc of light behind the head */
 Object.assign(MON3,{
  svb1:{h:1.55,shw:1.3,th:1.3,sk:SKIN[2],top:'#1e8a7a',bot:'#14584e',arm:'#1e8a7a',helm:{c:'#147064'},eye:'#ffd24a',eg:1,belt:'#ffd24a',wp:'gsword',wc:'#ffd24a',cape:'#0e4a42',boot:'#3a2a14',extra:disc('#2ac8a8',15)},
  svb2:{h:1.5,fem:1,sk:SKIN[1],robe:'#a8e0ea',trim:'#ffffff',top:'#a8e0ea',arm:SKIN[1],hair:{s:7,c:'#2a2a3a'},eye:'#c8ffff',eg:1,wp:'bow',bowc:'#d8ffff',belt:'#ffd24a',extra:disc('#c8ffff',14)},
  svb3:{h:1.5,sk:SKIN[3],robe:'#8a4a2a',trim:'#ffd24a',top:'#8a4a2a',arm:'#8a4a2a',hood:'#e0c890',eye:'#ffb040',eg:1,wp:'staff',orb:'#ffb040',wc:'#5a3a1a',cape:'#4a2414',extra:disc('#ffb040',14)},
  svb4:{h:1.6,sk:SKIN[2],robe:'#4a3a6a',trim:'#e0c0ff',top:'#4a3a6a',arm:'#4a3a6a',beard:'#e8e0f0',hood:'#2e2444',eye:'#e0b0ff',eg:1,wp:'spear',wc:'#e0c0ff',belt:'#ffd24a',extra:disc('#d0a0ff',15)},
  svb5:{h:1.8,shw:1.2,sk:SKIN[2],robe:'#f0b030',trim:'#fff4c0',top:'#f0b030',arm:'#ffd24a',crown:1,eye:'#ffffff',eg:1,wp:'staff',orb:'#fff0a0',wc:'#c8861a',cape:'#c8501a',belt:'#fff4c0',extra:disc('#ffe060',18)}})}
/* ---- the grounds south of the Ruins ---- */
function vtWall3(){return [].concat(box3(-20,0,-5,20,15,5,'#c8a468'),box3(-20,15,-6,20,18,6,'#e0c088'),box3(-12,5,5,-4,11,5.5,'#3a7a8a'),box3(4,5,5,12,11,5.5,'#b8542a'))}
function vtObl3(){return [].concat(box3(-12,0,-12,12,7,12,'#a8824a'),lat3(0,7,0,11,7,62,4,'#dcb870'),lat3(0,69,0,7.4,0,12,4,'#ffe080',{e:1}),box3(-2.4,22,7.4,2.4,50,9,'#3a7a8a'))}
function vtGate3(){const F=[],a=(...A)=>{for(const L of A)for(const q of L)F.push(q)},s='#d4ae6c',d='#b08a50',g='#ffd24a';
 a(box3(-92,0,-36,92,10,34,d),box3(-84,10,-32,-26,60,30,s),box3(26,10,-32,84,60,30,s),box3(-26,50,-32,26,60,30,s),box3(-88,60,-34,88,67,34,g),box3(-66,67,-28,66,92,24,s),box3(-70,92,-30,70,98,28,g),box3(-46,98,-24,46,118,18,s),box3(-50,118,-26,50,123,22,g)); /* steps up like a ziggurat */
 a(box3(-26,0,18,-21,50,40,d),box3(21,0,18,26,50,40,d),box3(-21,10,30,21,50,32,'#3a2818'),box3(-14,10,38,14,42,38.6,'#ffb840',1),box3(-7,10,40,7,33,40.6,'#fff0b0',1)); /* daylight from below */
 for(const x of[-66,-44,44,66])a(box3(x-5,10,30,x+5,60,37,d),box3(x-1.6,20,37,x+1.6,50,37.8,'#3a7a8a'));
 for(let i=0;i<12;i++){const t=i*Math.PI/6;a(box3(Math.cos(t)*13-2.4,80+Math.sin(t)*9-2,24,Math.cos(t)*13+2.4,80+Math.sin(t)*9+2,26,g,1))}a(box3(-7,74,24,7,86,27,'#fff0a0',1)); /* the sun over the door */
 return F}
function vtWorld(px,py){const g=VTG;if(!V3W||Math.abs(g.sx-px)>1100*VFR||Math.abs(g.sy+120-py)>1000*VFR)return;OX3=OY3=0;G3();vtGround();const L=[{k:'vtgate',x:g.sx,y:g.sy+24,mk:vtGate3,lab:VTN.toUpperCase(),lh:150,sh:0}];
 for(let x=g.x0+20;x<=g.x1-20;x+=40){if(Math.abs(x-g.sx)>g.hw+16)L.push({k:'vtwn',x,y:g.y0,mk:vtWall3,sh:0});if(Math.abs(x-g.sx)>g.gw+10)L.push({k:'vtws',x,y:g.y1,mk:vtWall3,sh:0})}
 for(let y=g.y0+20;y<=g.y1-20;y+=40)for(const x of[g.x0,g.x1])L.push({k:'vtww',x,y,mk:vtWall3,sh:0,r:1});
 for(const [x,y] of[[g.sx-60,g.y1],[g.sx+60,g.y1],[g.x0+60,g.y0+250],[g.x1-60,g.y0+250]])L.push({k:'vtobl',x,y,mk:vtObl3,sh:10});
 for(const [x,y] of[[g.sx-74,g.y1-110],[g.sx+74,g.y1-110],[g.sx-74,g.y1-40],[g.sx+74,g.y1-40]])L.push({k:'vtbrz',x,y,mk:PROP3.brz,sh:8});
 stand3(0,L);dgDoorSign(0)}
let VTGR=null;
function vtGround(){if(!VTGR){const D_=VTG,w=D_.x1-D_.x0+40,h=D_.y1-D_.y0+100,c=VTGR=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');let sd=83;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let y=20;y<D_.y1-D_.y0+20;y+=24)for(let x=20+(y/24%2<1?0:16);x<w-22;x+=34){if(r()<.07)continue;const v=Math.floor(r()*18);g.fillStyle='rgb('+(196+v)+','+(160+v)+','+(104+v)+')';g.fillRect(x,y,Math.min(32,w-20-x),22)}
  const px=D_.sx-D_.x0+20,y0=VTDY-D_.y0;for(let y=y0;y<h-8;y+=18){g.fillStyle=y/18%2<1?'#e8cc90':'#dcbc7c';g.fillRect(px-34,y,68,16);g.fillStyle='#3a7a8a';g.fillRect(px-34,y,5,16);g.fillRect(px+29,y,5,16)}
  g.save();g.translate(px,y0+110);g.fillStyle='#ffd24a';for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.beginPath();g.moveTo(26,-7);g.lineTo(46,0);g.lineTo(26,7);g.fill()}g.beginPath();g.arc(0,0,22,0,7);g.fill();g.fillStyle='#fff0b0';g.beginPath();g.arc(0,0,13,0,7);g.fill();g.restore()}
 ctx.drawImage(grArea(VTGR,'vt',grDoor),VTG.x0-20,VTG.y0-20)}
