/* ===== the Hollow Throne ===== (it2, 2026-12-15: docs/forgotten-realm-plan.md, part 3). The fourth dungeon with floors (floors 15-19 in SPF): you
   fight your own shadow. An echo of each player walks where they walked and attacks what they attacked, HTL seconds behind. Its blows hurt the
   player it copies (a share of their own strength) and nobody else on the team; they also hurt the monsters, and only they can break a boss's
   Hollow Ward. A boss moves to the glowing mark every 6 s, the same 6 s the first echo is behind: so you attack the MARK, and your echo strikes
   the boss there. HTW blows of an echo break the ward for HTCK seconds; until then a boss takes a tenth of your damage (DFAR).
   Part of the lockstep fight: whole steps, SR / rnd, + - * / sqrt only. HTP = the floor's state (null elsewhere): {k: steps, h: by player slot, their
   last HTMX samples (one every 6 steps) as [x, y, attack 0 none 1 melee 2 ranged 3 magic, aim x, aim y] in one flat list, a: by slot, the attack since
   the last sample, s: the echoes' shots [x, y, vx, vy, style 1 ranged 2 magic, slot, steps left], tm: steps till the boss moves on, nx ny: the mark,
   sl / nt: steps the Choir silences you, and till she does, q: the King's volleys to be repeated [steps left, x, y, aim x, aim y (x1000), which]} */
let HTP=null;
const HTN='The Hollow Throne',HTMX=80,HTLG=[[60],[60,75],[60],[60,75],[60,70,80]] /* never under HTDW: a shorter one would catch the boss before it moves, and the marks wouldn't matter */,HTW=[4,6,5,7,9],HTCK=[6.5,6,6,6,6],HTSH=[.22,.24,.25,.27,.28],HTDW=360,HTRP=90;
const HTS=[[600,200],[900,300],[900,566],[600,666],[300,566],[300,300]]; /* where a boss stands */
const htOn=()=>spOn()&&dgI()===3,htOnW=o=>(o.mode==='spire'||o.mode==='sboss')&&Math.floor(o.cur/SPFN)===3;
const htLags=()=>E.some(e=>T[e.t].ht)?HTLG[cur%SPFN]:HTLG[0]; /* the waves: one echo */
DGN.push({n:HTN,s:'Throne',id:'htk',z:0,x:HTDX,y:HTDY,go:'Go down',door:'ENTER THE THRONE',end:'The Hollow King has fallen, and his hall is quiet!',hc:'#d8c8ff',
 col:['#c8c4d8','#b48aff','#b0d0ff','#8a7ac8','#d890ff'],tip:'Your echo repeats what you did 6 seconds ago. Attack the glowing mark: the boss goes there next, and only your echo can break its ward.'});
SPF.push(
 {n:'The Empty Hall',rec:99,lv:130,pool:[['ht1m',1],['ht1m',1],['ht1r',2],['ht1g',3]],boss:'htb1',bonus:800000,ci:9},
 {n:'Hall of Names',rec:99,lv:134,pool:[['ht2m',1],['ht2m',1],['ht2r',2],['ht2g',3]],boss:'htb2',bonus:860000,ci:9},
 {n:'The Mirror Stair',rec:99,lv:138,pool:[['ht3m',1],['ht3m',1],['ht3r',2],['ht3g',3]],boss:'htb3',bonus:930000,ci:9},
 {n:'The Long Dark',rec:99,lv:142,pool:[['ht4m',1],['ht4m',1],['ht4r',2],['ht4g',3]],boss:'htb4',bonus:1000000,ci:9},
 {n:'The Throne',rec:99,lv:146,pool:[['ht5m',1],['ht5m',1],['ht5r',2],['ht5g',3]],boss:'htb5',bonus:1200000,ci:9});
[[620,69],[660,72],[700,76],[745,80],[800,85]].forEach(([hp,d],i)=>{const f=i+1,
 N=[['Empty knight','Empty archer','Empty mage'],['Nameless guard','Nameless archer','Nameless singer'],['Pale soldier','Pale archer','Pale mage'],['Dusk stalker','Dusk archer','Dusk caller'],['Hollow guard','Hollow archer','Hollow priest']][i],c=['#8a8698','#8a78a8','#a8b4c8','#4a4468','#7a4aa8'][i];
 T['ht'+f+'m']={nm:N[0],s:'melee',hp,sp:96,d,r:12,c,a:'mummy'};T['ht'+f+'r']={nm:N[1],s:'ranged',hp:Math.round(hp*.8),sp:82,d:d+1,r:11,c,a:'archer'};T['ht'+f+'g']={nm:N[2],s:'magic',hp:Math.round(hp*.82),sp:74,d:d+1,r:11,c,a:'wizard'}});
Object.assign(T,{ /* ht: which floor's; mir: the Reflection: no weakness, and it fights in the style you're using */
 htb1:{nm:'Sir Nobody',s:'melee',hp:11500,sp:0,d:122,r:25,c:'#8a8698',boss:1,ht:1,a:'giant'},
 htb2:{nm:'The Nameless Choir',s:'magic',hp:14500,sp:0,d:130,r:24,c:'#8a5ac8',boss:1,ht:2,a:'wizard'},
 htb3:{nm:'Your Reflection',s:'melee',hp:10000,sp:170,d:88,r:16,c:'#a8b4c8',boss:1,ht:3,mir:1,a:'giant'},
 htb4:{nm:'Morrow, Who Waits',s:'ranged',hp:17000,sp:0,d:138,r:24,c:'#3a3458',boss:1,ht:4,a:'archer'},
 htb5:{nm:'The Hollow King',s:'magic',hp:26000,sp:0,d:164,r:28,c:'#7a3ac8',boss:1,ht:5,a:'wizard'}});
[[130,250],[134,260],[138,270],[142,280],[146,295]].forEach(([m,b],i)=>{for(const k of['m','r','g'])CL['ht'+(i+1)+k]=m;CL['htb'+(i+1)]=b});
Object.assign(ZSP,{htb1:[8,7,9,5,'Empty blow'],htb2:[6,7,9,5,'Choir of names'],htb4:[2,6,8,5,'Grasping dark'],htb5:[7,6,8,4,'Falling crowns']});
/* ---- the echoes ---- */
const htNew=()=>({k:0,h:[],a:[],s:[],tm:HTDW,nx:HTS[0][0],ny:HTS[0][1],sl:0,nt:480,q:[]});
function htRec(p){if(HTP&&inF(p)){const o=p.slot;while(HTP.a.length<=o)HTP.a.push(null);HTP.a[o]=[ST.indexOf(p.style)+1,Math.round(p.tx),Math.round(p.ty)]}} /* fire() tells us of every attack */
/* what player slot o's echo does with lag l now: [x, y, attack, aim x, aim y], or null: not here yet */
function htAt_(o,l){const h=HTP.h[o];if(!h||h.length<l*5)return null;const i=h.length-l*5;return h.slice(i,i+5)}
/* an echo's blow lands on a foe: it wears a ward away, or just hurts */
function htHit(e,p,s){const d=T[e.t];if(d.ht&&!(e.ck>0)){if(e.im>0||e.intro>0||e.hp<=0)return;e.hw=(e.hw|0)-1;FX.push({x:e.x,y:e.y-20,r:44,t:.25,col:'#c890ff'});if(!quiet)sfx('meet',80);
  if(e.hw<=0){e.hw=0;e.ck=HTCK[d.ht-1];FX.push({x:e.x,y:e.y,r:120,t:.35,col:'#c890ff'});splat(e.x,e.y-76,'WARD BROKEN!','#d8b0ff');if(!quiet){sfx('specm');if(state==='play')shake=Math.max(shake,6)}}}
 dmgE(e,s,SR(1,Math.max(1,kMh(p,s))),p,true)}
function htHurt(p,s){const m=kMh(p,s)*HTSH[cur%SPFN]*(wave>SPWV?1:.5);hurtPlayer(p,SR(Math.max(1,Math.round(m*.6)),Math.max(2,Math.round(m))),s)}
function htStep(){const q=HTP,f=cur%SPFN,bs=E.filter(e=>T[e.t].ht);q.k++;if(OVER||EXT>0)return;
 if(q.k%6===0){const LG=htLags();for(const p of PL){const o=p.slot;while(q.h.length<=o)q.h.push([]);while(q.a.length<=o)q.a.push(null);if(!inF(p)||p.ghost||p.away){q.h[o]=[];q.a[o]=null;continue}
   const a=q.a[o];q.h[o].push(Math.round(p.x),Math.round(p.y),a?a[0]:0,a?a[1]:0,a?a[2]:0);q.a[o]=null;if(q.h[o].length>HTMX*5+5)q.h[o].splice(0,5);
   for(const l of LG){const r=htAt_(o,l);if(!r||!r[2])continue;const [x,y]=r,s=ST[r[2]-1],[ux,uy]=unit(r[3]-x,r[4]-y); /* it does what you did */
    if(s==='melee'){FX.push({x:x+ux*34,y:y+uy*34,r:34,t:.2,col:'#b090e0'});for(const e of E.slice()){const dx=e.x-x,dy=e.y-y,d=Math.sqrt(dx*dx+dy*dy);if(d<72+T[e.t].r&&(d<1||(dx*ux+dy*uy)/d>.2))htHit(e,p,s)}
     const dx=p.x-x,dy=p.y-y,d=Math.sqrt(dx*dx+dy*dy);if(d<66&&(d<1||(dx*ux+dy*uy)/d>.35))htHurt(p,s)}
    else if(q.s.length<200){const v=s==='ranged'?460:340;q.s.push([x+ux*8,y+uy*8,ux*v,uy*v,s==='ranged'?1:2,o,90])}}}}
 for(const b of q.s){b[0]+=b[2]*TK;b[1]+=b[3]*TK;b[6]--;const p=PL[b[5]],s=ST[b[4]];if(!p||!inF(p)){b[6]=0;continue}
  if(!p.ghost&&dist(b[0],b[1],p.x,p.y)<13){htHurt(p,s);b[6]=0;continue}
  for(const e of E.slice())if(e.hp>0&&!(e.im>0)&&!(e.intro>0)&&dist(b[0],b[1],e.x,e.y)<T[e.t].r+7){htHit(e,p,s);b[6]=0;break}}
 q.s=q.s.filter(b=>b[6]>0&&b[0]>AX0-10&&b[0]<AX1+10&&b[1]>AY0-30&&b[1]<AY1+10);
 for(const v of q.q){v[0]--;if(v[0]===0)htVolley(v[1],v[2],v[3]/1000,v[4]/1000,v[5],T.htb5,bs.some(e=>e.hp<e.max/2),4,.75)}q.q=q.q.filter(v=>v[0]>0); /* the King's own echo */
 if(f===1&&bs.some(e=>!(e.intro>0))){if(q.sl>0)q.sl--;else if(--q.nt<=0){q.nt=720;q.sl=360;if(!quiet&&state==='play'){say('The Choir takes your name: no specials!',2);sfx('frost')}}}}
/* ---- the bosses ---- */
function htVolley(x,y,ux,uy,k,d,ra,f,m,st){const shot=(a,v)=>{const c=dcos(a),s=dsin(a);B.push({x,y,vx:(ux*c-uy*s)*v,vy:(ux*s+uy*c)*v,d:Math.round(d.d*m),s:st||d.s})};
 if(k===0){const n=ra?14:10;for(let i=0;i<n;i++)shot(i*6.2832/n,190)}else{const n=f===4?(ra?7:5):3;for(let i=0;i<n;i++)shot((i-(n-1)/2)*.2,f===3?340:270)}}
function htNext(e){const L=HTS.filter(([x,y])=>!(x===e.sx&&y===e.sy)),s=L[SR(0,L.length-1)];HTP.nx=s[0];HTP.ny=s[1]} /* the next mark */
function htGo(e){e.sx=HTP.nx;e.sy=HTP.ny;e.im=1;HTP.tm=HTDW;e.hw=htWard(e);htNext(e)}
const htWard=e=>HTW[T[e.t].ht-1]+2*(NP-1); /* more players, more echoes, more blows to break it */
function htBoss(e,d,tg,dt,ux,uy){const f=d.ht-1,q=HTP;if(!q)return;if(e.sx==null){e.sx=e.x;e.sy=e.y}
 if(e.im>0){const [gx,gy]=unit(e.sx-e.x,e.sy-e.y),r=dist(e.x,e.y,e.sx,e.sy),v=620*dt;if(r<=v){e.x=e.sx;e.y=e.sy;e.im=0;e.cd=.7}else{e.x+=gx*v;e.y+=gy*v}return} /* on its way to the mark */
 if(e.ck>0){e.ck-=dt;if(e.ck<=0){e.ck=0;if(d.mir)e.hw=htWard(e);else{htGo(e);return}}}
 else if(!d.mir&&--q.tm<=0){htGo(e);return}
 if(d.mir){if(tg){const gx=AX0+AX1-tg.x,gy=AY0+AY1-tg.y,r=dist(e.x,e.y,gx,gy),v=d.sp*dt;if(r>v){const [mx_,my_]=unit(gx-e.x,gy-e.y);e.x+=mx_*v;e.y+=my_*v}e.x=cl(e.x,AX0+16,AX1-16);e.y=cl(e.y,AY0+16,AY1-16)}} /* across the middle from you */
 else{e.x=e.sx;e.y=e.sy}
 if(ZSP[e.t]&&tg)bossSp(e,d,tg,dt);if(!tg||e.zw>0||e.cd>0)return;
 const ra=e.hp<e.max/2;e.n=(e.n|0)+1;e.cd=d.mir?(ra?1.2:1.5):f===4?(ra?.95:1.3):ra?1.3:1.65;const k=e.n%3;htVolley(e.x,e.y,ux,uy,d.mir&&k?1:k,d,ra,f,k===0?.6:.8,d.mir&&tg.kit?tg.style:null);
 if(f===4)q.q.push([HTRP,Math.round(e.x),Math.round(e.y),Math.round(ux*1000),Math.round(uy*1000),k])}
function htBossIn(A){wave=SPWV+1;const e=addEnemy(A.boss,1);e.x=AW/2;e.y=AY0+120;e.intro=1.8;e.ck=0;e.hw=htWard(e);e.sx=e.x;e.sy=e.y;HTP.tm=HTDW;HTP.nt=480;htNext(e);sfx('boss');say(T[A.boss].nm+'!',2);
 if(!quiet)note(T[A.boss].mir?'It stands across the room from you. Only your echo can break its ward: make it aim where the Reflection will be.':'Attack the glowing mark! The boss goes there next, and your echo strikes it 6 seconds behind you.',7)}
/* a world copy's echoes from another computer: rebuilt, or undefined = refused */
function htClean(v,on){if(!on)return null;if(!v||typeof v!=='object')return undefined;const ar=(L,n)=>Array.isArray(L)&&L.length<=n,I=(L,n,a)=>ar(L,n)&&L.length===n&&L.every((x,i)=>isI(x,a[i][0],a[i][1])),num=x=>typeof x==='number'&&x>-1e5&&x<1e5;
 const XY=[-200,1500];if(!ar(v.h,16)||!v.h.every(h=>ar(h,HTMX*5+5)&&h.length%5===0&&h.every((x,i)=>i%5===2?isI(x,0,3):isI(x,-3000,4000))))return undefined;
 if(!ar(v.a,16)||!v.a.every(a=>a===null||I(a,3,[[1,3],[-3000,4000],[-3000,4000]])))return undefined;if(!ar(v.s,220)||!v.s.every(b=>ar(b,7)&&b.length===7&&b.slice(0,4).every(num)&&isI(b[4],1,2)&&isI(b[5],0,15)&&isI(b[6],0,90)))return undefined;
 if(!ar(v.q,40)||!v.q.every(b=>I(b,6,[[0,HTRP],XY,XY,[-1001,1001],[-1001,1001],[0,2]])))return undefined;if(!isI(v.k,0,1e9)||!isI(v.tm,-2,HTDW)||!isI(v.nx,...XY)||!isI(v.ny,...XY)||!isI(v.sl,0,360)||!isI(v.nt,-2,800))return undefined;
 return {k:v.k,h:v.h.map(h=>h.slice()),a:v.a.map(a=>a&&a.slice()),s:v.s.map(b=>b.slice()),tm:v.tm,nx:v.nx,ny:v.ny,sl:v.sl,nt:v.nt,q:v.q.map(b=>b.slice())}}
const htHash=add=>{const q=HTP;add(q.k);add(q.tm);add(q.nx);add(q.ny);add(q.sl);add(q.nt);for(const h of q.h){add(h.length);for(let i=Math.max(0,h.length-5);i<h.length;i++)add(h[i])}for(const b of q.s){add(b[0]);add(b[1])}for(const b of q.q){add(b[0]);add(b[1])}};
/* ---- drawing ---- */
/* the floors: cracked slabs, a ring of names round the middle */
function htBg(f){const P_=[['#5a5666','#524e5e','#2a2834','#8a86a0'],['#54486a','#4c4262','#261e36','#a888d8'],['#7a8698','#727e90','#3a4454','#d0e0f4'],['#33304a','#2e2b44','#16142a','#6a60a0'],['#4a3560','#432f58','#1e1230','#b070f0']][f];
 return mkBg(P_[0],P_[1],P_[2],g=>{g.fillStyle=P_[2];g.fillRect(AX0-4,AY0-4,AX1-AX0+8,AY1-AY0+8);
  for(let y=AY0;y<AY1;y+=64)for(let x=AX0;x<AX1;x+=64){const w=Math.min(62,AX1-x),h=Math.min(62,AY1-y),v=((x-AX0)/64*5+(y-AY0)/64*3)%4;g.fillStyle=shade(P_[0],v*4-7);g.fillRect(x,y,w,h);g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x,y,w,2);g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x,y+h-2,w,2);
   if(Math.random()<.3){g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=2;g.beginPath();let a=x+R(8,w-8),b=y+4;g.moveTo(a,b);for(let i=0;i<4;i++){a+=R(-12,12);b+=h/5;g.lineTo(Math.max(x+2,Math.min(x+w-2,a)),b)}g.stroke()}}
  g.save();g.translate(AW/2,AH/2);g.globalAlpha=.5;g.strokeStyle=P_[3];g.lineWidth=4;for(const r of[86,120]){g.beginPath();g.arc(0,0,r,0,7);g.stroke()}g.lineWidth=3;for(let i=0;i<20;i++){g.save();g.rotate(i*Math.PI/10);g.beginPath();g.moveTo(94,-5);g.lineTo(112,-5);g.moveTo(94,4);g.lineTo(i%3?106:112,4);if(i%2){g.moveTo(102,-5);g.lineTo(102,8)}g.stroke();g.restore()}
  g.fillStyle=P_[3];g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?20:58;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.fill();g.restore()})}
/* the mark the boss goes to next: a ring that closes as its time runs out */
function htFloor(){const q=HTP,b=E.find(e=>T[e.t].ht&&!T[e.t].mir);if(!b||b.intro>0)return;const t=performance.now()/1000,k=b.ck>0?1:q.tm/HTDW,x=q.nx,y=q.ny;ctx.save();ctx.globalAlpha=.3+.12*Math.sin(t*5);ctx.fillStyle='#8a40e0';ctx.beginPath();ctx.arc(x,y,40,0,7);ctx.fill();
 ctx.globalAlpha=.95;ctx.strokeStyle='#d8b0ff';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,40,-Math.PI/2,-Math.PI/2+6.2832*k);ctx.stroke();ctx.lineWidth=2;ctx.setLineDash([8,7]);ctx.lineDashOffset=-t*20;ctx.beginPath();ctx.arc(x,y,48,0,7);ctx.stroke();ctx.setLineDash([]);
 ctx.beginPath();ctx.moveTo(x-12,y);ctx.lineTo(x+12,y);ctx.moveTo(x,y-12);ctx.lineTo(x,y+12);ctx.stroke();ctx.restore()}
/* a player's figure as a shadow: every colour pulled towards c */
const htMix=(h,c,k)=>{const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),a=p(h),b=p(c);return '#'+a.map((v,i)=>Math.round(v+(b[i]-v)*k).toString(16).padStart(2,'0')).join('')};
function htFig(p,tint,k,ms,wk){const me=p===P,L=me?myLook():p.kit.look,wr=me?G.wr:p.kit.wr,S=heroSpec(L,wr,p.style,(me?G.eq:p.kit.eq)[p.style]),f=o=>{for(const i in o){const v=o[i];if(typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v))o[i]=htMix(v,tint,k);else if(v&&typeof v==='object')f(o[i]=Object.assign({},v))}return o};delete S.body;delete S.legx;f(S);S.eye='#e8d0ff';S.eg=1;if(ms!=null)S.J=wpPose(wpMv(S.wp)||'slash',0,ms/WMM,wk>7||wk==null?null:wk);
 return [S,'hte:'+tint+JSON.stringify([L.sex,L.skin,L.hair,L.hc,L.shirt,L.legs,L.body|0,L.cp||0,wr,p.style,(me?G.eq:p.kit.eq)[p.style],ms==null?'':ms,ms==null||wk==null?8:wk])]}
function htEchoes(all){if(!HTP)return;for(const p of PL){if(!inF(p)||p.ghost||p.away)continue;for(const l of htLags()){const r=htAt_(p.slot,l);if(!r)continue;const n=l>1?htAt_(p.slot,l-1):null,u=(HTP.k%6)/6,x=n?r[0]+(n[0]-r[0])*u:r[0],y=n?r[1]+(n[1]-r[1])*u:r[1],mv=!!n&&(n[0]!==r[0]||n[1]!==r[1]);
   all.push({x,y,f:()=>{const id='ht'+p.slot+'_'+l;let tr=TR3[id]||(TR3[id]={yw:0,at:0,ax:0,ay:1});const now=performance.now();if(r[2]){tr.at=now;const [a,b]=unit(r[3]-r[0],r[4]-r[1]);tr.yw=yaw3(a,b)}else if(mv&&now-tr.at>350)tr.yw=yaw3(n[0]-r[0],n[1]-r[1]);const me=p===P,sw=now-tr.at<420?Math.floor((now-tr.at)/420*WUP*WMM):null,[S,key]=htFig(p,'#8a58e0',.7,sw,fr3(mv,now/90));
    const pb=HTP.h[p.slot],warn=me&&htWarn(p.slot,l);if(warn){G3();ctx.strokeStyle='rgba(255,70,90,'+(.5+.4*Math.sin(now/60))+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,20,0,7);ctx.stroke()}
    U3(x,y);sh3(x,y,8);ctx.globalAlpha=me?.72:.3;m3(key,po=>hum3(S,po),x,y,tr.yw,sw!=null?8:fr3(mv,now/90),false);ctx.globalAlpha=1;G3()}})}}}
/* your echo is about to attack (within a third of a second): a red ring under it */
function htWarn(o,l){for(let i=1;i<4&&l-i>0;i++){const r=htAt_(o,l-i);if(r&&r[2])return true}return false}
function htShots(){if(!HTP)return;ctx.save();for(const b of HTP.s){const mine_=PL[b[5]]===P,[sx,sy]=[b[0],b[1]-16];ctx.globalAlpha=mine_?.95:.35;ctx.save();ctx.translate(sx,sy);if(b[4]===1){ctx.rotate(Math.atan2(b[3],b[2]));ctx.fillStyle='rgba(140,70,230,.5)';ctx.fillRect(-24,-4,28,8);ctx.fillStyle='#e0c0ff';ctx.fillRect(-18,-1.5,24,3)}
  else{ctx.globalCompositeOperation='lighter';ctx.drawImage(halo3('#9040ff'),-20,-20,40,40);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#2a1048';ctx.beginPath();ctx.arc(0,0,6,0,7);ctx.fill();ctx.strokeStyle='#e0c0ff';ctx.lineWidth=2;ctx.stroke()}ctx.restore()}ctx.restore()}
/* the Reflection: you, in pale glass */
function htMir(e){let p=null,bd=1e9;for(const o of PL)if(inF(o)&&!o.ghost){const d=dist(o.x,o.y,AX0+AX1-e.x,AY0+AY1-e.y);if(d<bd){bd=d;p=o}}p=p||P;const tr=TR3['mir']||(TR3['mir']={x:e.x,y:e.y,wk:0}),m=Math.hypot(e.x-tr.x,e.y-tr.y);tr.wk+=Math.min(6,m)*.22;tr.x=e.x;tr.y=e.y;
 const [S,key]=htFig(p,e.flash>0?'#ffffff':'#c8dcf8',.72,null);sh3(e.x,e.y,11);m3(key,po=>hum3(S,po),e.x,e.y,yaw3(p.x-e.x,p.y-e.y),fr3(m>.05,tr.wk),false,{sc:1.2})}
/* a boss's ward: a ring of shards, one for every blow it still takes, or how long it stays broken */
function htArm(e,top){if(e.intro>0)return;const t=performance.now()/1000,cy=(e.y+top)/2+6,ry=(e.y-top)/2+8,rx=ry*.75;ctx.save();
 if(e.ck>0){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.35+.2*Math.sin(t*12);ctx.drawImage(halo3('#b060ff'),e.x-rx*1.5,cy-ry*1.3,rx*3,ry*2.6);ctx.restore();const w=56;ctx.fillStyle='#180a28';ctx.fillRect(e.x-w/2,top-24,w,5);ctx.fillStyle='#d8a0ff';ctx.fillRect(e.x-w/2,top-24,w*Math.min(1,e.ck/HTCK[T[e.t].ht-1]),5);tx('WARD BROKEN',e.x,top-28,'#e8c8ff',12,'center');return}
 ctx.fillStyle='rgba(60,30,100,.24)';ctx.beginPath();ctx.ellipse(e.x,cy,rx*1.15,ry*1.05,0,0,7);ctx.fill();const n=Math.max(0,e.hw|0);for(let i=0;i<n;i++){const a=t*1.3+i*6.2832/n,x=e.x+Math.cos(a)*rx*1.35,y=cy+Math.sin(a)*ry*.5;ctx.fillStyle='#1a0a2a';ctx.beginPath();ctx.moveTo(x,y-11);ctx.lineTo(x+6,y);ctx.lineTo(x,y+11);ctx.lineTo(x-6,y);ctx.fill();ctx.fillStyle='#c890ff';ctx.beginPath();ctx.moveTo(x,y-8);ctx.lineTo(x+4,y);ctx.lineTo(x,y+8);ctx.lineTo(x-4,y);ctx.fill()}
 ctx.restore();tx('WARD '+n,e.x,top-22,'#d8b8ff',10,'center')}
/* the Long Dark: you see only round yourself, your echoes, and a boss whose ward is broken. The mark still glows */
function htDark(){if(cur%SPFN!==3||!E.some(e=>T[e.t].ht))return;const k=ZM*.75;DKX.globalCompositeOperation='source-over';DKX.clearRect(0,0,W,H);DKX.fillStyle='rgba(4,2,12,.9)';DKX.fillRect(-VX,0,VWD(),H);DKX.globalCompositeOperation='destination-out';
 const hole=(wx,wy,r0,r1)=>{const [x,y]=w2s(wx,wy);r0*=k;r1*=k;const g=DKX.createRadialGradient(x,y,r0,x,y,r1);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');DKX.fillStyle=g;DKX.fillRect(x-r1,y-r1,r1*2,r1*2)};
 for(const p of PL)if(inF(p)&&!p.away){hole(p.x,p.y,70,230);if(p===P&&!p.ghost)for(const l of htLags()){const r=htAt_(p.slot,l);if(r)hole(r[0],r[1],40,170)}}
 for(const e of E)if(e.ck>0||e.intro>0)hole(e.x,e.y,60,230);for(const b of HTP.s)hole(b[0],b[1],6,60);hole(HTP.nx,HTP.ny,20,90);for(const b of B)hole(b.x,b.y,4,46); /* shots light their own way */
 for(const e of E)if(e.zk>0)for(const [x,y,r] of zSpots(e))hole(x,y,r*.6,r*1.5);
 DKX.globalCompositeOperation='source-over';ctx.save();ctx.setTransform(SCL,0,0,SCL,0,0);ctx.drawImage(DKC,0,0);ctx.restore()}
/* the weapons' shots and pictures */
function htShotDraw(b){const v=b.vk;if(v!=='hymn'&&v!=='shade'&&v!=='hollow')return false;const now=performance.now(),gh=b.gh?.5:1;ctx.save();ctx.globalAlpha*=gh;ctx.translate(b.x,b.y);
 if(v==='hymn'){ctx.globalCompositeOperation='lighter';ctx.drawImage(halo3('#ffc840'),-22,-22,44,44);ctx.globalCompositeOperation='source-over';ctx.strokeStyle='#fff3c4';ctx.lineWidth=2;for(const r of[5,10]){ctx.beginPath();ctx.arc(0,0,r+2*Math.sin(now/80+r),now/200+r,now/200+r+4.4);ctx.stroke()}ctx.restore();return true}
 ctx.rotate(Math.atan2(b.vy,b.vx));const L=v==='hollow'?34:24;ctx.fillStyle='rgba(255,200,70,.5)';ctx.fillRect(-L,-6,L+8,12);ctx.fillStyle='#fffaf0';ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(-L*.4,-4.5);ctx.lineTo(-L,0);ctx.lineTo(-L*.4,4.5);ctx.fill();ctx.strokeStyle=v==='hollow'?'#d9a020':'#c08a18';ctx.lineWidth=1.5;ctx.stroke();ctx.restore();return true}
/* the three dungeon kings' mantles in the bag: 3 the Emberking's (coals and a forge rune), 4 the Last Sun's (a sun), 5 the Hollow King's (a crown and drifting echoes) */
function mantIcon(i){if(BCAPE[i].done)return doneIcon();const c=BCAPE[i].col,ft=performance.now()/1000,tr=(w,h,f)=>{ctx.fillStyle=f;ctx.beginPath();ctx.moveTo(-w,-18);ctx.lineTo(w,-18);ctx.lineTo(w+6,h);ctx.lineTo(-w-6,h);ctx.fill()};
 const g=ctx.createRadialGradient(0,4,2,0,4,25);g.addColorStop(0,c+'70');g.addColorStop(1,c+'00');ctx.fillStyle=g;ctx.fillRect(-25,-21,50,46);
 tr(12,19,i===5?'#8a6420':shade(c,-110));const gr=ctx.createLinearGradient(0,-16,0,18);gr.addColorStop(0,shade(c,i===5?-26:-80));gr.addColorStop(1,i===4?c:shade(c,10));tr(10,17,gr);
 ctx.fillStyle='rgba(0,0,0,.22)';ctx.fillRect(-7,-13,2,29);ctx.fillRect(5,-13,2,29);const tm=i===3?'#5a5a66':i===4?'#fff0b0':'#d9a93a';ctx.fillStyle=tm;ctx.fillRect(-15,14,30,3);ctx.fillRect(-11,-18,22,3);
 if(i===3){ctx.strokeStyle='#ffb040';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,-9);ctx.lineTo(6,-1);ctx.lineTo(0,7);ctx.lineTo(-6,-1);ctx.closePath();ctx.moveTo(0,-9);ctx.lineTo(0,11);ctx.stroke();for(let k=0;k<4;k++){ctx.fillStyle='rgba(255,180,70,'+(.5+.5*Math.sin(ft*3+k*1.9))+')';ctx.fillRect(-12+k*7.5,10-(k%2)*3,3,2)}}
 else if(i===4){ctx.strokeStyle='#fff6d0';ctx.lineWidth=2;for(let k=0;k<8;k++){const a=k*Math.PI/4+ft*.3;ctx.beginPath();ctx.moveTo(Math.cos(a)*6.5,Math.sin(a)*6.5);ctx.lineTo(Math.cos(a)*10,Math.sin(a)*10);ctx.stroke()}ctx.fillStyle='#fffbe8';ctx.beginPath();ctx.arc(0,0,4.5,0,7);ctx.fill()}
 else{ctx.fillStyle='#d9a020';ctx.beginPath();ctx.moveTo(-7,5);ctx.lineTo(-8,-5);ctx.lineTo(-3.5,0);ctx.lineTo(0,-8);ctx.lineTo(3.5,0);ctx.lineTo(8,-5);ctx.lineTo(7,5);ctx.fill();for(let k=0;k<3;k++){const p=(ft*.5+k/3)%1;ctx.fillStyle='rgba(255,212,90,'+(1-p)*.8+')';ctx.fillRect(-11+k*10,13-p*24,2,4)}}}
function htWIcon(s,w,x,y,sz){const f=htWF(s,w),k=sz/44,c=TIERC[s][w];ctx.save();ctx.translate(x+sz/2,y+sz/2);ctx.scale(k,k);ctx.lineCap='round';
 const ol=(p,c,w)=>{ctx.strokeStyle=IOL;ctx.lineWidth=w+2.6;ctx.beginPath();p();ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();p();ctx.stroke()},fl=(p,c)=>{ctx.fillStyle=c;ctx.strokeStyle=IOL;ctx.lineWidth=2.2;ctx.beginPath();p();ctx.closePath();ctx.stroke();ctx.fill()},
  glow=(gx,gy,col,r)=>{ctx.globalCompositeOperation='lighter';ctx.drawImage(halo3(col),gx-r,gy-r,2*r,2*r);ctx.globalCompositeOperation='source-over'};
 if(f===0||f===2){ctx.rotate(Math.PI/4);if(f===2){glow(0,-6,'#ffd45a',16);ctx.globalAlpha=.45;fl(()=>{ctx.moveTo(4,-19);ctx.lineTo(9,-13);ctx.lineTo(9,7);ctx.lineTo(4,7)},'#ffe08a');ctx.globalAlpha=1}
  const h=f?3.2:5;fl(()=>{ctx.moveTo(0,f?-21:-20);ctx.lineTo(h,-14);ctx.lineTo(h,8);ctx.lineTo(-h,8);ctx.lineTo(-h,-14)},c);ctx.fillStyle=f?'#ffffff':'#d9a93a';ctx.fillRect(-1,-15,2,22);if(!f){ctx.fillStyle='#a87820';ctx.fillRect(1,-9,4,3)}fl(()=>{ctx.moveTo(-9,8);ctx.lineTo(9,8);ctx.lineTo(9,11);ctx.lineTo(-9,11)},'#d9a93a');ol(()=>{ctx.moveTo(0,12);ctx.lineTo(0,18)},'#6a4a18',3.4)}
 else if(f===1){glow(0,-2,'#ffd45a',18);fl(()=>{ctx.moveTo(-16,-10);ctx.quadraticCurveTo(-8,-15,0,-9);ctx.quadraticCurveTo(8,-15,16,-10);ctx.lineTo(16,11);ctx.quadraticCurveTo(8,6,0,12);ctx.quadraticCurveTo(-8,6,-16,11)},'#d9a93a');fl(()=>{ctx.moveTo(-13,-9);ctx.quadraticCurveTo(-7,-12,0,-7);ctx.quadraticCurveTo(7,-12,13,-9);ctx.lineTo(13,8);ctx.quadraticCurveTo(7,4,0,9);ctx.quadraticCurveTo(-7,4,-13,8)},'#fffaf0');ctx.strokeStyle='#b8860b';ctx.lineWidth=1.4;for(const q of[-4,0,4]){ctx.beginPath();ctx.moveTo(-10,q-2);ctx.lineTo(-3,q);ctx.moveTo(3,q);ctx.lineTo(10,q-2);ctx.stroke()}ctx.strokeStyle='#a87820';ctx.beginPath();ctx.moveTo(0,-7);ctx.lineTo(0,9);ctx.stroke()} /* an open book */
 else if(f===3){ctx.rotate(-Math.PI/4);glow(4,0,'#ffd45a',15);ol(()=>{ctx.moveTo(-17,0);ctx.lineTo(10,0)},'#f1ead8',4.5);ol(()=>{ctx.moveTo(3,-15);ctx.quadraticCurveTo(15,-7,11,0);ctx.quadraticCurveTo(15,7,3,15)},c,3.2);ctx.strokeStyle='#fff6d8';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(3,-15);ctx.lineTo(-6,0);ctx.lineTo(3,15);ctx.stroke();ctx.strokeStyle='#ffd45a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-6,0);ctx.lineTo(18,0);ctx.stroke()}
 else{ol(()=>{ctx.moveTo(-14,17);ctx.lineTo(5,-5)},'#f1ead8',3.8);glow(9,-10,'#ffd45a',19);fl(()=>{ctx.moveTo(1,-6);ctx.lineTo(-1,-18);ctx.lineTo(5,-13);ctx.lineTo(9,-21);ctx.lineTo(13,-13);ctx.lineTo(19,-16);ctx.lineTo(16,-4);ctx.lineTo(9,-1)},'#d9a93a');fl(()=>ctx.arc(9,-9,4.6,0,7),c);ctx.fillStyle='#2a1c06';ctx.beginPath();ctx.arc(9,-9,2.2,0,7);ctx.fill()} /* a crown on a staff, with nothing in it */
 ctx.restore()}
/* the arenas: basalt walls, broken pillars, violet flames */
const hpil3=()=>[].concat(box3(-9,0,-9,9,5,9,'#2a2634'),lat3(0,5,0,7,6,34,8,'#4a4658'),lat3(0,39,0,7,3,6,5,'#3a3648')),hbrz3=()=>[].concat(lat3(0,0,0,3,3,16,6,'#2a2634'),lat3(0,16,0,4,8,5,8,'#3a3648'),lat3(0,20,0,5.5,0,13,6,'#a050ff',{e:1}),lat3(0,20,0,3,0,8,5,'#f0d8ff',{e:1}));
Object.assign(PROP3,{hpil:hpil3,hbrz:hbrz3});
ARN3S.push(...['#4a4658','#4a3c62','#5a6678','#26233c','#3c2a54'].map((c,i)=>({w:'stone',c,p:[['hbrz',66,96],['hbrz',734,96],['hbrz',66,500],['hbrz',734,500],...(i===4?[['hpil',270,50],['hpil',530,50]]:[['hpil',60,290],['hpil',740,290]])]})));
/* the Forgotten: empty armour with lights for eyes */
{const a1=['#6a6678','#5c4c7c','#8a96a8','#322e4c','#52347c'],a2=['#8a8698','#7a68a0','#b8c4d6','#4a4470','#8a50c8'],eyes=['#c8c0ff','#d090ff','#e0f0ff','#9a80ff','#e880ff'];
 for(let i=0;i<5;i++){const f=i+1,o={sk:'#1a1624',eye:eyes[i],eg:1,noNose:1,bot:shade(a1[i],-22),boot:'#1a1620'};
  MON3['ht'+f+'m']={...o,h:1.04,top:a1[i],arm:a1[i],helm:{c:a2[i],vis:1},belt:'#1a1420',cape:shade(a1[i],-28),wp:'sword',wc:a2[i]};
  MON3['ht'+f+'r']={...o,h:.98,top:a1[i],arm:a1[i],hood:shade(a1[i],-16),belt:'#1a1420',wp:'bow',bowc:a2[i]};
  MON3['ht'+f+'g']={...o,h:1,robe:a1[i],trim:a2[i],top:a1[i],arm:a1[i],hood:shade(a1[i],-20),wp:'staff',orb:eyes[i],wc:'#2a2430'}}
 const N={sk:'#14101e',noNose:1,eg:1};
 Object.assign(MON3,{
  htb1:{...N,h:1.6,shw:1.25,th:1.2,top:'#7a7688',bot:'#4a4658',arm:'#7a7688',helm:{c:'#9a96a8',vis:1},eye:'#e0d8ff',belt:'#2a2634',wp:'gsword',wc:'#c8c4d8',cape:'#2e2a3c',boot:'#2a2634'},
  htb2:{...N,h:1.5,fem:1,robe:'#4a3072',trim:'#c8a0ff',top:'#4a3072',arm:'#4a3072',hood:'#341e56',eye:'#e0a0ff',wp:'staff',orb:'#d080ff',wc:'#2a1840',cape:'#2a1448',extra:(k,L,T0,T1,HY,HR)=>[].concat(...[-1,1].flatMap(s=>[0,1].map(j=>{const x=s*(11+j*7),y=HY-4-j*8;return [].concat(sph3(x,y,-3,HR*.7,'#e8dcf4',{n:7,m:5}),box3(x-2.4,y-.2,-3+HR*.6,x-.8,y+1.4,-3+HR*.75,'#2a1048'),box3(x+.8,y-.2,-3+HR*.6,x+2.4,y+1.4,-3+HR*.75,'#2a1048'),box3(x-1,y-3,-3+HR*.6,x+1,y-1.4,-3+HR*.75,'#2a1048'))})))}, /* four more faces round her, singing */
  htb3:{h:1.2,sk:'#c8dcf8',top:'#a8b4c8',bot:'#8894a8',wp:'sword',wc:'#e0f0ff',eye:'#ffffff',eg:1},
  htb4:{...N,h:1.62,shw:.9,robe:'#1e1a34',trim:'#5a4c9a',top:'#1e1a34',arm:'#1e1a34',hood:'#120f22',eye:'#a890ff',wp:'bow',bowc:'#8a7ac8',cape:'#0e0c1c'},
  htb5:{...N,h:1.85,shw:1.25,robe:'#3a1a5e',trim:'#d890ff',top:'#3a1a5e',arm:'#52288a',crown:1,eye:'#f0b0ff',wp:'staff',orb:'#c050ff',wc:'#1e0e30',cape:'#1c0a30',belt:'#d890ff',
   extra:(k,L,T0,T1,HY,HR)=>[].concat(box3(-7*k,T1-2,-4*k,-3*k,T1+4,4*k,'#1e0e30'),box3(3*k,T1-2,-4*k,7*k,T1+4,4*k,'#1e0e30'),...[0,1,2,3,4,5,6].map(i=>{const a=Math.PI*(.12+i*.127),x=Math.cos(a)*17,y=Math.sin(a)*17;return lat3(x,HY+y-4,-6*k,1.6,0,8,4,'#a040ff',{e:1})}))}})}
/* ---- the grounds south of Emberwatch Fort ---- */
function htWall3(){return [].concat(box3(-20,0,-5,20,14,5,'#3a3642'),box3(-20,14,-6,20,17,6,'#524c5c'),...[-14,0,14].map(x=>lat3(x,17,0,2.6,0,12,4,'#2a2632')))}
function htPost3(){return [].concat(box3(-10,0,-10,10,6,10,'#2a2632'),lat3(0,6,0,8,5.5,48,6,'#443e50'),lat3(0,54,0,6,9,5,6,'#2a2632'),lat3(0,58,0,6.5,0,16,6,'#a050ff',{e:1}),lat3(0,58,0,3.4,0,10,5,'#f0d8ff',{e:1}))}
function htGate3(){const F=[],a=(...A)=>{for(const L of A)for(const q of L)F.push(q)},s='#46404f',d='#2e2936',l='#5c5466';
 a(box3(-92,0,-36,92,8,34,d),box3(-84,8,-32,-26,74,28,s),box3(26,8,-32,84,58,28,s),box3(-26,52,-32,26,78,28,s),box3(-88,74,-34,-30,80,32,l),box3(-30,78,-34,30,84,32,l),box3(30,58,-34,60,66,32,l)); /* one side higher than the other: it's a ruin */
 for(const [x,h] of[[-72,52],[-44,66],[44,30],[70,14]])a(lat3(x,x<0?80:60,-4,9,7,h*.6,6,s),lat3(x,(x<0?80:60)+h*.6,-4,9,0,h*.55,6,d)); /* spires, two of them broken */
 a(box3(-26,0,16,-20,52,38,l),box3(20,0,16,26,52,38,l),box3(-20,8,28,20,52,30,'#0c0812'),box3(-14,8,36,14,44,36.6,'#6a2ac0',1),box3(-7,8,38,7,36,38.6,'#e0b8ff',1));
 for(const x of[-66,-46,46,66])a(box3(x-3,16,28,x+3,44,29,'#8a3ae0',1));
 a(lat3(0,84,26,11,11,3,8,l),box3(-9,87,24,9,92,28,'#8a7ab0'),box3(-9,92,24,-6,99,28,'#8a7ab0'),box3(-1.5,92,24,1.5,101,28,'#8a7ab0'),box3(6,92,24,9,96,28,'#8a7ab0')); /* a stone crown with a broken point */
 return F}
function htWorld(px,py){const g=HTG;if(!V3W||Math.abs(g.sx-px)>1100*VFR||Math.abs(g.sy+120-py)>1000*VFR)return;OX3=OY3=0;G3();htGround();const L=[{k:'htgate',x:g.sx,y:g.sy+24,mk:htGate3,lab:HTN.toUpperCase(),lh:150,sh:0}];
 for(let x=g.x0+20;x<=g.x1-20;x+=40){if(Math.abs(x-g.sx)>g.hw+16)L.push({k:'htwn',x,y:g.y0,mk:htWall3,sh:0});if(Math.abs(x-g.sx)>g.gw+10)L.push({k:'htws',x,y:g.y1,mk:htWall3,sh:0})}
 for(let y=g.y0+20;y<=g.y1-20;y+=40)for(const x of[g.x0,g.x1])L.push({k:'htww',x,y,mk:htWall3,sh:0,r:1});
 for(const [x,y] of[[g.sx-60,g.y1],[g.sx+60,g.y1],[g.x0+60,g.y0+250],[g.x1-60,g.y0+250]])L.push({k:'htpost',x,y,mk:htPost3,sh:10});
 for(const [x,y] of[[g.sx-74,g.y1-110],[g.sx+74,g.y1-110]])L.push({k:'hthbrz',x,y,mk:hbrz3,sh:8});
 stand3(0,L);dgDoorSign(0)}
let HTGR=null;
function htGround(){if(!HTGR){const D_=HTG,w=D_.x1-D_.x0+40,h=D_.y1-D_.y0+100,c=HTGR=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');let sd=137;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let y=20;y<D_.y1-D_.y0+20;y+=28)for(let x=20;x<w-22;x+=30){if(r()<.1)continue;const v=Math.floor(r()*16);g.fillStyle='rgb('+(62+v)+','+(57+v)+','+(70+v)+')';g.fillRect(x,y,Math.min(28,w-20-x),26)}
  const px=D_.sx-D_.x0+20,y0=HTDY-D_.y0;for(let y=y0;y<h-8;y+=18){g.fillStyle=y/18%2<1?'#6a6276':'#5c5468';g.fillRect(px-34,y,68,16);g.fillStyle='#7a3ac8';g.fillRect(px-34,y,4,16);g.fillRect(px+30,y,4,16)}
  g.save();g.translate(px,y0+110);g.strokeStyle='#a060f0';g.lineWidth=4;g.beginPath();g.arc(0,0,34,0,7);g.stroke();g.fillStyle='#a060f0';g.beginPath();for(const [x,y] of[[-18,12],[-20,-12],[-9,-2],[0,-16],[9,-2],[20,-12],[18,12]])g.lineTo(x,y);g.fill();g.restore()}
 ctx.drawImage(grArea(HTGR,'ht',grDoor),HTG.x0-20,HTG.y0-20)}
