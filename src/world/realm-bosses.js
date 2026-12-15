/* ================= the Forgotten Realm's bosses =================
   (it2, 2026-12-15; docs/forgotten-realm-plan.md, parts 5-8) One for the town and one for every boss the overworld's map marks, at that boss's spot and
   200 levels above it. Each has an attack of its own. They are creatures like the others (ANI.rb1 .., in HUNT after everything else), so walking, biting
   and being hit work as for any monster; rbStep adds the attack, and RZ holds what it puts on the ground.
   RZ is part of the online world (simHash, saveWorld, the run-ahead): + - * / and Math.sqrt, rnd / SR, dsin / dcos only.
   A thing in RZ: k what it is, x y where, u v its other end / speed / direction, r how wide, w seconds of warning left, l seconds it lasts after that,
   g a clock or a switch, m which players it has hit (bits), h its damage, o the boss (its place in A).
   k 0 a spot that bursts (and then lingers, if l > 0)   1 something that runs along a lane   2 cover   3 a rolling bomb   4 a ring of roots with a gap
   5 a tide: bands r wide round (x, y); every other one floods, u says which   6 the cold on one player (m = their slot): g how cold, v seconds frozen solid, u the next look
   7 a pool that grows, and shrinks under its boss   8 a whirlpool: pulls at speed v for l seconds, then bursts u wide   9 a ring going outwards (r), with a gap towards (u, v), g its edge */
let RZ=[];
const RZMX=160,RBL=900,RBSEE=430; /* how far from its place a boss still fights you, and how near you must come for it to notice */
const rbP=p=>inTown(p)&&!p.ghost&&p.zn===RLM;
/* ---- who they are: [name, level, style, HP, its bite, speed, size, where (the overworld boss's kind, or a spot), what to do] ---- */
const RBS=[
 ['The Hollow Captain',210,'melee',28000,58,104,24,[-320,780],'Ghost guards charge down the marked lanes. Stand between the ranks!'],
 ['The Goblin That Was',220,'ranged',30000,56,84,24,'gobr','Hit its bombs and they roll back at it!'],
 ['The Pale Reaper',228,'magic',32000,56,70,24,'wboss','Its scythe mows whole rows. Get to a strip that is not marked!'],
 ['The King Without a Name',235,'magic',34000,56,56,26,'rking','When it gathers its blast, put a fallen column between you and it!'],
 ['Warlord of Ash',245,'melee',36000,64,108,28,'orcw','Listen to the drums: step out of the marks on one, and stand still on three!'],
 ['The Rootless',245,'magic',36000,54,46,28,'eboss','Roots follow your footsteps: keep moving, and leave the ring by its gap!'],
 ['The Drowned Moon',250,'magic',37000,54,50,26,'mboss','The tide turns with the moon. Cross to the ground that is not marked!'],
 ['The Frozen Scream',255,'ranged',38000,42,62,28,'iboss','Keep moving! Stand still and you freeze solid.'],
 ['Mother Rot',255,'melee',39000,62,112,26,'mhag','Her pools keep growing. Lead her through them and they dry up!'],
 ['The Empty Queen',258,'magic',39000,54,50,26,'sqboss','When the water turns, run from her: it drags you in, and then it bursts!'],
 ['The Withered Warden',265,'ranged',41000,44,0,28,'gboss','It is rooted to the spot. Every ring has one gap, and the gap turns. Turn with it!']];
const RBH=[[150],[165],[170],[130,290],[135,165],[110,190],[95],[105,105],[110],[180,90],[95]]; /* what their attacks do, before armour */
RBS.forEach(([n,L,s,hp,d,sp,r],i)=>{const t='rb'+(i+1);ANI[t]={n:n+' (lvl '+L+')',lv:1,xp:0,hp,d,sp,r,b:'agg',c:'#8a80a0',p:0,hide:'claw',mon:1,cl:L,rg:'realm',lk:t,rb:i+1,mb:1,big:1};if(s!=='melee')ANI[t].rng=s==='magic'?230:250;if(s==='magic')ANI[t].mag=1});
/* their places; the Forgotten that stood too near one of them make room */
const RBXY=RBS.map(q=>{if(typeof q[7]!=='string')return q[7];const h=HUNT.find(h=>h[1]===q[7]);return [WO[h[0]][0]+h[2],WO[h[0]][1]+h[3]]});
{const L=HUNT.splice(RLA0).filter(h=>!RBXY.some(([x,y])=>{const dx=h[2]+WX0-x,dy=h[3]+WY0-y;return dx*dx+dy*dy<460*460}));HUNT.push(...L)}
const RBA=HUNT.length;RBXY.forEach(([x,y],i)=>HUNT.push([RLM,'rb'+(i+1),Math.round(x-WX0),Math.round(y-WY0)]));
A=mkAnimals();
/* ---- what lies on the ground ---- */
const rz=(k,x,y,u,v,r,w,l,h,o,g)=>{if(RZ.length<RZMX)RZ.push({k,x,y,u,v,r,w,l,g:g||0,m:0,h,o})};
const rzHit=(p,h,a)=>biteP(p,SR(Math.round(h*.8),Math.round(h)),a),rzBit=p=>1<<(p.slot||0);
const rzFx=(x,y,r,c)=>{if(atMe(RLM)){if(HV.length<80)HV.push({x,y,tx:x,ty:y,t0:performance.now(),s:'magic',c,ring:r});burst(x,y,10,[c,'#ffffff'],150,.4)}};
function rzStep(dt){if(!RZ.length)return;
 for(const z of RZ){const a=A[z.o];if(!a||a.dead>0||a.fz){z.w=0;z.l=-1;continue}
  if(z.k===6){const p=PL[z.m];if(!p||!rbP(p)||a.tg<0){z.l=-1;continue}
   if(z.v>0&&dist(p.x,p.y,z.x,z.y)>90){z.l=-1;continue} /* you were taken somewhere else: the ice lets go */
   if(z.v>0){z.v-=dt;p.x=z.x;p.y=z.y;if(z.v<=0){z.v=0;z.g=0}continue} /* frozen solid */
   z.u-=dt;if(z.u<=0){z.u=.25;z.g=dist(p.x,p.y,z.x,z.y)<15?z.g+.13:Math.max(0,z.g-.2);z.x=p.x;z.y=p.y;if(z.g>=1){z.g=1;z.v=1;rzFx(p.x,p.y,40,'#a0e8ff');if(p===P&&!quiet)splat(p.x,p.y-48,'Frozen!','#a0e8ff');rzHit(p,z.h,a)}}continue}
  let now=false;if(z.w>0){z.w-=dt;if(z.w>0)continue;z.w=0;now=true}
  if(z.k===0){if(now){z.g=.5;rzFx(z.x,z.y,z.r,'#ff9a6a')}else{z.l-=dt;z.g-=dt}const tick=!now&&z.g<=0;if(tick)z.g=.5;
   if(now||tick)for(const p of PL)if(rbP(p)&&dist(p.x,p.y,z.x,z.y)<z.r+4)rzHit(p,now?z.h:z.h*.3,a)}
  else if(z.k===1){z.l-=dt;const dx=z.u-z.x,dy=z.v-z.y,L=Math.sqrt(dx*dx+dy*dy)||1,ux=dx/L,uy=dy/L,f=(1-Math.max(0,z.l)/z.g)*(L+60); /* g: how long the run takes; f: how far the front has come */
   for(const p of PL){if(!rbP(p)||(z.m&rzBit(p)))continue;const px=p.x-z.x,py=p.y-z.y,t=px*ux+py*uy,s=px*uy-py*ux;if(t>-10&&t<L+10&&t<f&&t>f-110&&s<z.r+4&&s>-z.r-4){z.m|=rzBit(p);rzHit(p,z.h,a)}}}
  else if(z.k===2)z.l-=dt;
  else if(z.k===3){z.l-=dt;
   if(z.g>0){const [ux,uy]=unit(a.x-z.x,a.y-z.y);z.x+=ux*460*dt;z.y+=uy*460*dt;if(dist(z.x,z.y,a.x,a.y)<ANI[a.t].r+12){z.l=-1;rzFx(z.x,z.y,z.r,'#ffd060');a.bs=Math.max(a.bs||0,1.2);const q=PL[z.m];if(q&&!q.left)hitAnimal(a,q,Math.round(ANI[a.t].hp*.028),'melee',true)}else if(z.l<=0)z.l=.1}
   else{z.x+=z.u*dt;z.y+=z.v*dt;let bang=z.l<=0;for(const p of PL)if(rbP(p)&&dist(p.x,p.y,z.x,z.y)<18)bang=true;if(bang){z.l=-1;rzFx(z.x,z.y,z.r,'#ff8a3a');if(atMe(RLM))sfx('kill',80);for(const p of PL)if(rbP(p)&&dist(p.x,p.y,z.x,z.y)<z.r+4)rzHit(p,z.h,a)}}}
  else if(z.k===5){if(now)z.g=0;z.l-=dt;z.g-=dt;if(z.g<=0){z.g=.5;for(const p of PL)if(rbP(p)&&rzWet(z,p.x,p.y))rzHit(p,z.h,a)}}
  else if(z.k===7){z.l-=dt;z.g-=dt;if(dist(a.x,a.y,z.x,z.y)<z.r+8){z.r-=85*dt;if(z.r<20){z.r=20;z.l=-1;rzFx(z.x,z.y,50,'#b0ff60');const q=PL[a.tg];if(q&&!q.left)hitAnimal(a,q,Math.round(ANI[a.t].hp*.012),'magic',true)}}else if(z.r<130)z.r+=11*dt;
   if(z.g<=0){z.g=.5;for(const p of PL)if(rbP(p)&&dist(p.x,p.y,z.x,z.y)<z.r)rzHit(p,z.h,a)}}
  else if(z.k===8){z.l-=dt;for(const p of PL){if(!rbP(p))continue;const d=dist(p.x,p.y,z.x,z.y);if(d>z.r||d<24)continue;const [ux,uy]=unit(z.x-p.x,z.y-p.y),nx=p.x+ux*z.v*dt,ny=p.y+uy*z.v*dt;if(rlFree(nx+WX0,ny+WY0,p.x+WX0,p.y+WY0)){p.x=nx;p.y=ny}}
   if(z.l<=0){rzFx(z.x,z.y,z.u,'#80c0ff');if(atMe(RLM)){sfx('kill',80);shake=Math.max(shake,8)}for(const p of PL)if(rbP(p)&&dist(p.x,p.y,z.x,z.y)<z.u)rzHit(p,z.h,a)}}
  else if(z.k===9){z.l-=dt;const r0=z.r;z.r+=165*dt;for(const p of PL){if(!rbP(p)||(z.m&rzBit(p)))continue;const dx=p.x-z.x,dy=p.y-z.y,d=Math.sqrt(dx*dx+dy*dy);if(d>r0-9&&d<z.r+9){z.m|=rzBit(p);if((dx*z.u+dy*z.v)/(d||1)<z.g)rzHit(p,z.h,a)}}}
  else{if(now)z.g=0;z.l-=dt;z.g-=dt;if(z.g<=0){z.g=.5;for(const p of PL){if(!rbP(p))continue;const dx=p.x-z.x,dy=p.y-z.y,d=Math.sqrt(dx*dx+dy*dy);if(d>z.r-17&&d<z.r+17&&(dx*z.u+dy*z.v)/(d||1)<.9)rzHit(p,z.h,a)}}}}
 RZ=RZ.filter(z=>z.w>0||z.l>0)}
const rzWet=(z,x,y)=>{const d=dist(x,y,z.x,z.y);return d<760&&Math.floor(d/z.r)%2===z.u}; /* under the tide? */
/* a player's blow or shot at (x, y) knocks a bomb back at whoever threw it */
function rbBat(p,x,y,r){let hit=false;for(const z of RZ)if(z.k===3&&!(z.g>0)&&dist(x,y,z.x,z.y)<r+12){z.g=1;z.m=p.slot||0;z.l=6;hit=true;if(atMe(RLM)){sfx('meet',80);splat(z.x,z.y-26,'Back!','#ffe070')}}return hit}
/* is there a fallen column between the boss and this player? */
function rbCover(a,p){const dx=p.x-a.x,dy=p.y-a.y,L2=dx*dx+dy*dy||1;for(const z of RZ){if(z.k!==2||z.w>0)continue;const t=((z.x-a.x)*dx+(z.y-a.y)*dy)/L2;if(t<.08||t>1)continue;const ex=a.x+dx*t-z.x,ey=a.y+dy*t-z.y;if(ex*ex+ey*ey<(z.r+4)*(z.r+4))return true}return false}
/* ---- their own attacks: bq seconds to the next one, bn how many so far, bs standing still (casting, or stunned) ---- */
const RBDO=[0,
 (a,d,tp,ra,id)=>{a.bq=ra?4.4:5.4; /* the Hollow Captain: ranks of guards, 7 lanes side by side with gaps between them */
  for(let j=0;j<(ra?2:1);j++){const v=(a.bn+j)%2,o=SR(-50,50),f=SR(0,1)?1:-1;for(let i=-3;i<=3;i++){const s=i*128+o;if(v)rz(1,tp.x+s,tp.y-f*460,tp.x+s,tp.y+f*460,33,1.3+j*1.2,.75,RBH[0][0],id,.75);else rz(1,tp.x-f*560,tp.y+s,tp.x+f*560,tp.y+s,33,1.3+j*1.2,.75,RBH[0][0],id,.75)}}},
 (a,d,tp,ra,id)=>{a.bq=ra?2:2.8; /* the Goblin That Was: bombs, two at a time once it's hurt */
  const [ux,uy]=unit(tp.x-a.x,tp.y-a.y);for(const o of ra?[-.28,.28]:[0]){const c=dcos(o),s=dsin(o),v=185;rz(3,a.x+ux*30,a.y+uy*30,(ux*c-uy*s)*v,(ux*s+uy*c)*v,92,0,3.2,RBH[1][0],id)}},
 (a,d,tp,ra,id)=>{a.bq=ra?4.2:4.9; /* the Pale Reaper: nine rows side by side, three of them safe (one always close by); then columns as well */
  for(let j=0;j<(ra?2:1);j++){const o=SR(-30,30),s0=SR(-1,1),s1=SR(2,4)*(SR(0,1)?1:-1),s2=-s1,f=SR(0,1)?1:-1;for(let i=-4;i<=4;i++){if(i===s0||i===s1||i===s2)continue;const s=i*80+o;if(j)rz(1,tp.x+s,tp.y-f*480,tp.x+s,tp.y+f*480,38,3,.6,RBH[2][0],id,.6);else rz(1,tp.x-f*620,tp.y+s,tp.x+f*620,tp.y+s,38,1.6,.6,RBH[2][0],id,.6)}}},
 (a,d,tp,ra,id)=>{const i=(a.bn-1)%4; /* the King Without a Name: three columns come down, then the blast */
  if(i<3){a.bq=i===2?1.9:ra?1.2:1.5;const g=SR(0,62)/10,c=dcos(g),s=dsin(g);rz(1,tp.x-c*200,tp.y-s*200,tp.x+c*200,tp.y+s*200,30,1.2,.18,RBH[3][0],id,.18);rz(2,tp.x+c*130,tp.y+s*130,0,0,34,1.38,16,0,id);return}
  a.bs=ra?2.4:3;a.bq=a.bs+1.4;if(atMe(RLM))sfx('boss')},
 (a,d,tp,ra,id)=>{a.bq=ra?.8:.95;const i=(a.bn-1)%12,n=i%3;if(i>8)return; /* the Warlord of Ash: one, two, three; three bars, then a bar's rest */
  if(atMe(RLM))sfx(n===2?'boss':'hit',60);
  if(n===0){for(const p of PL)if(rbP(p)&&dist(p.x,p.y,a.x,a.y)<RBL)rz(0,p.x,p.y,0,0,74,a.bq,0,RBH[4][0],id);for(let k=0;k<(ra?4:2);k++)rz(0,tp.x+SR(-210,210),tp.y+SR(-170,170),0,0,62,a.bq,0,RBH[4][0],id)}
  if(n===2){rzFx(a.x,a.y,420,'#ffb060');if(atMe(RLM))shake=Math.max(shake,7);for(const p of PL)if(rbP(p)&&dist(p.x,p.y,a.x,a.y)<RBL&&(p.ix||p.iy)){rzHit(p,RBH[4][1],a);if(p===P&&!quiet)splat(p.x,p.y-48,'You fell!','#ffb060')}}},
 (a,d,tp,ra,id)=>{a.bq=ra?.34:.42;const i=(a.bn-1)%20; /* the Rootless: roots come up wherever you've just been; then a ring closes round you, with one way out */
  if(i<13)for(const p of PL){if(rbP(p)&&dist(p.x,p.y,a.x,a.y)<RBL)rz(0,p.x,p.y,0,0,30,.75,2.8,RBH[5][0],id)}
  else if(i===13){const g=SR(0,62)/10;rz(4,tp.x,tp.y,dcos(g),dsin(g),150,.8,2.6,RBH[5][0]*.6,id);rz(0,tp.x,tp.y,0,0,132,3.1,0,RBH[5][1],id)}},
 (a,d,tp,ra,id)=>{a.bq=ra?4:4.8;rz(5,a.hx,a.hy,a.bn%2,0,ra?150:230,ra?1.6:1.9,2,RBH[6][0],id)}, /* the Drowned Moon: the tide takes the bands in turn; narrower once it's hurt */
 (a,d,tp,ra,id)=>{a.bq=ra?2.2:3; /* the Frozen Scream: the cold sits on everyone near, and icicles fall round you */
  for(const p of PL)if(rbP(p)&&dist(p.x,p.y,a.x,a.y)<RBL&&!RZ.some(z=>z.k===6&&z.m===(p.slot||0)))rz(6,p.x,p.y,.25,0,20,0,1,RBH[7][1],id),RZ[RZ.length-1].m=p.slot||0;
  rz(0,tp.x,tp.y,0,0,54,1.1,0,RBH[7][0],id);for(let k=0;k<(ra?6:4);k++)rz(0,tp.x+SR(-190,190),tp.y+SR(-150,150),0,0,54,1.1+k*.12,0,RBH[7][0],id)},
 (a,d,tp,ra,id)=>{a.bq=ra?2.5:3.4;const L=RZ.filter(z=>z.k===7);if(L.length>=(ra?10:8))L[0].l=-1;rz(7,tp.x,tp.y,0,0,30,.9,60,RBH[8][0],id)}, /* Mother Rot: a pool where you stand, every few seconds */
 (a,d,tp,ra,id)=>{a.bq=ra?6.2:7.6;a.bs=4.1;rz(8,a.x,a.y,200,ra?98:82,620,.9,3.2,RBH[9][0],id); /* the Empty Queen: the water turns round her and drags you in; then it bursts */
  for(let k=0;k<(ra?5:3);k++)rz(0,tp.x+SR(-150,150),tp.y+SR(-130,130),0,0,56,1.3+k*.5,0,RBH[9][1],id);if(atMe(RLM))sfx('boss')},
 (a,d,tp,ra,id)=>{a.bq=ra?1.1:1.35;let q=null;for(const z of RZ)if(z.k===9&&z.o===id)q=z; /* the Withered Warden: ring after ring, the gap turning a little each time, now one way and now the other */
  const t=(Math.floor(a.bn/11)%2?-1:1)*(ra?.3:.24),c=dcos(t),s=dsin(t),[u,v]=q?[q.u*c-q.v*s,q.u*s+q.v*c]:unit(tp.x-a.x,tp.y-a.y);rz(9,a.x,a.y,u,v,26,.9,4.2,RBH[10][0],id,ra?.83:.8)}];
function rbBlast(a){rzFx(a.x,a.y,620,'#ffe0a0');if(atMe(RLM)){shake=Math.max(shake,12);sfx('kill')}for(const p of PL)if(rbP(p)&&dist(p.x,p.y,a.x,a.y)<RBL&&!rbCover(a,p))rzHit(p,RBH[3][1],a);RZ=RZ.filter(z=>z.k!==2||A[z.o]!==a)}
/* a boss's turn. true: it stands where it is and does nothing else this step */
function rbStep(a,d,tp,dt){if(!d.sp){a.x=a.hx;a.y=a.hy} /* the Withered Warden is rooted: blows don't push it */
if(!tp||a.rt){if(!tp&&(a.bn||a.bq)){a.bn=0;a.bq=0;a.bs=0}return false}
 if(dist(tp.x,tp.y,a.hx,a.hy)>RBL){let q=null;for(const p of PL)if(!q&&rbP(p)&&dist(p.x,p.y,a.hx,a.hy)<RBL*.8)q=p;if(q)a.tg=q.slot;else{a.tg=-1;a.rt=1;a.hl=1}return true} /* you got away: it goes home and heals */
 if(a.bs>0){a.bs-=dt;if(a.bs<=0){a.bs=0;if(d.rb===4&&(a.bn-1)%4===3)rbBlast(a)}return true}
 if(!(a.bn>0)&&!(a.bq>0)){a.bq=2;if(tp===P&&!quiet)note(d.n.replace(/ \(.*/,'')+'. '+RBS[d.rb-1][8],6)}
 a.bq-=dt;if(a.bq<=0){a.bn=(a.bn|0)+1;RBDO[d.rb](a,d,tp,a.hp<d.hp/2,a.id)}return false}
/* ---- when one falls ---- everyone who is there rolls for themselves, on their own computer */
const RBRATE=20;
function rbFall(a,d){if(!P||PRED||!RWD||ACP.has(a.id)||!rbP(P)||dist(P.x,P.y,a.x,a.y)>1100)return;const i=d.rb-1,nm=d.n.replace(/ \(.*/,''),c=Math.round(d.cl*(50+Math.random()*30)*(1+P.kit.coin)*dv('gold'));
 G.purse=(G.purse||0)+c;splat(P.x,P.y-34,'+'+c.toLocaleString()+' coins','#e8c020');sfx('win');while(G.rbk.length<=i)G.rbk.push(0);G.rbk[i]++;burst(a.x,a.y-20,80,['#c8a0ff','#ffffff','#5a4a7a'],260,1.3,40);
 const fr=mkS('F:frag2',1+Math.floor(Math.random()*2));if(!invAdd(fr))G.claim.push(fr);G.log['F:frag2']=1;
 let n=0;const box=(id,t)=>{lootAdd(id,a.x+(n%2?1:-1)*Math.ceil(n/2)*46,a.y+20);n++;const b=LBX[LBX.length-1];if(b&&b.id===id)b.z=RLM;splat(a.x,a.y-60-n*14,t,rareCol(id));rareLog(nm+' dropped something! Open the box to see what it is.',id)},m=dvs('drop');
 if(Math.random()<m/RBRATE)box(rbWid(i),'RARE DROP!');if(Math.random()<m/RBRATE)box(RBPC[i][Math.floor(Math.random()*3)],'RARE DROP!');for(const [k,q] of GEMD[a.t]||[])if(Math.random()<m/q)box('J:'+k,'GEM DROP!');
 note(nm+' falls! It will be back in about 3 minutes.',4);save()}
/* a world copy's RZ from another computer: rebuilt, or null = refused */
function rzClean(L){if(!Array.isArray(L)||L.length>RZMX)return null;const n=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b,out=[];
 for(const z of L){if(!z||!isI(z.k,0,9)||!n(z.x,-2000,1e5)||!n(z.y,-2000,1e5)||!n(z.u,-2000,1e5)||!n(z.v,-2000,1e5)||!n(z.r,1,900)||!n(z.w,0,6)||!n(z.l,-1,60)||!n(z.g,-1,6)||!isI(z.m,0,65535)||!n(z.h,0,400)||!isI(z.o,RBA,HUNT.length-1)||z.k===1&&!(z.g>0)||z.k===6&&!isI(z.m,0,15)||z.k===5&&z.u!==0&&z.u!==1)return null;
  out.push({k:z.k,x:z.x,y:z.y,u:z.u,v:z.v,r:z.r,w:z.w,l:z.l,g:z.g,m:z.m,h:z.h,o:z.o})}return out}
const rzHash=add=>{add(RZ.length);for(const z of RZ){add(z.k);add(z.x);add(z.y);add(z.w);add(z.l);add(z.g);add(z.m)}};
/* ================= how it looks (show only) ================= */
/* on the ground, over the grey so the warnings keep their colour: red is where it will hurt */
function rzDraw(){if(!RZ.length&&!A.some(a=>a.z===RLM&&a.bs>0))return;const o=WO[RLM],t=performance.now()/1000,pu=.5+.5*Math.sin(t*12);OX3=OY3=0;G3();ctx.save();ctx.translate(o[0],o[1]);
 for(const z of RZ){if(Math.abs(z.x-P.x)>1300||Math.abs(z.y-P.y)>1100)continue;const wr=z.w>0,k=wr?Math.max(0,1-z.w/1.4):1;ctx.globalAlpha=1;
  if(z.k===0){ctx.fillStyle=wr?'rgba(255,70,70,'+(.12+.22*k)+')':'rgba(120,200,70,.22)';ctx.strokeStyle=wr?'rgba(255,120,100,.95)':'rgba(150,220,90,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(z.x,z.y,z.r,0,7);ctx.fill();ctx.stroke();if(wr){ctx.beginPath();ctx.arc(z.x,z.y,z.r*k,0,7);ctx.stroke()}}
  else if(z.k===1){const a=Math.atan2(z.v-z.y,z.u-z.x),L=Math.hypot(z.u-z.x,z.v-z.y);ctx.save();ctx.translate(z.x,z.y);ctx.rotate(a);ctx.fillStyle=wr?'rgba(255,70,70,'+(.1+.2*k)+')':'rgba(255,120,90,.26)';ctx.fillRect(0,-z.r,L,z.r*2);ctx.strokeStyle='rgba(255,130,110,'+(wr?.5+.4*pu:.4)+')';ctx.lineWidth=2;ctx.strokeRect(0,-z.r,L,z.r*2);
   if(wr){ctx.strokeStyle='rgba(255,220,200,.6)';for(let x=((t*160)%80);x<L;x+=80){ctx.beginPath();ctx.moveTo(x-8,-10);ctx.lineTo(x+4,0);ctx.lineTo(x-8,10);ctx.stroke()}}
   else if(A[z.o]&&ANI[A[z.o].t].rb===3){const f=(1-z.l/z.g)*L;ctx.fillStyle='rgba(240,250,230,.8)';ctx.beginPath();ctx.moveTo(f-90,-z.r);ctx.quadraticCurveTo(f+30,0,f-90,z.r);ctx.quadraticCurveTo(f-20,0,f-90,-z.r);ctx.fill()}ctx.restore()}
  else if(z.k===3){ctx.strokeStyle=z.g>0?'rgba(255,230,110,.9)':'rgba(255,130,60,'+(.35+.4*pu)+')';ctx.lineWidth=2;ctx.setLineDash([7,6]);ctx.beginPath();ctx.arc(z.x,z.y,z.g>0?26:z.r,0,7);ctx.stroke();ctx.setLineDash([]);if(!(z.g>0)&&z.l<.8){ctx.fillStyle='rgba(255,80,40,.2)';ctx.fill()}}
  else if(z.k===4){const g=Math.atan2(z.v,z.u);ctx.strokeStyle=wr?'rgba(255,90,80,'+(.4+.5*pu)+')':'rgba(150,210,80,.4)';ctx.lineWidth=wr?14:26;ctx.beginPath();ctx.arc(z.x,z.y,z.r,g+.45,g+Math.PI*2-.45);ctx.stroke();ctx.fillStyle='#fff0a0';const x=z.x+z.u*(z.r+6),y=z.y+z.v*(z.r+6);ctx.beginPath();ctx.arc(x,y,5+3*pu,0,7);ctx.fill()}
  else if(z.k===5){ctx.beginPath();for(let i=z.u;i*z.r<760;i+=2){ctx.moveTo(z.x+Math.min(760,(i+1)*z.r),z.y);ctx.arc(z.x,z.y,Math.min(760,(i+1)*z.r),0,6.2832);if(i){ctx.moveTo(z.x+i*z.r,z.y);ctx.arc(z.x,z.y,i*z.r,0,6.2832,true)}}ctx.fillStyle=wr?'rgba(255,70,70,'+(.1+.18*k)+')':'rgba(60,130,230,.38)';ctx.fill();ctx.strokeStyle=wr?'rgba(255,130,110,.9)':'rgba(170,220,255,.8)';ctx.lineWidth=2.5;ctx.stroke();
   if(!wr){ctx.strokeStyle='rgba(200,235,255,.35)';ctx.lineWidth=3;for(let i=z.u;i*z.r<760;i+=2)for(let j=0;j<3;j++){const q=i*z.r+((j/3+t*.25)%1)*z.r;if(q<4||q>760)continue;ctx.beginPath();ctx.arc(z.x,z.y,q,j+t*.2,j+t*.2+4.6);ctx.stroke()}}}
  else if(z.k===7){ctx.fillStyle=wr?'rgba(255,70,70,.28)':'rgba(130,190,40,.42)';ctx.strokeStyle=wr?'rgba(255,130,110,.9)':'rgba(190,240,90,.8)';ctx.lineWidth=2.5;ctx.beginPath();for(let i=0;i<=24;i++){const g=i/24*6.2832,q=z.r*(1+.06*Math.sin(g*5+t*1.5+z.x));ctx.lineTo(z.x+Math.cos(g)*q,z.y+Math.sin(g)*q)}ctx.fill();ctx.stroke();if(!wr)for(let i=0;i<5;i++){const p=(t*.6+i*.2)%1,g=i*2.4+z.y;ctx.strokeStyle='rgba(220,255,130,'+(1-p)+')';ctx.beginPath();ctx.arc(z.x+Math.cos(g)*z.r*.6,z.y+Math.sin(g)*z.r*.6,2+p*7,0,7);ctx.stroke()}}
  else if(z.k===8){ctx.fillStyle='rgba(255,70,70,'+(wr?.12:.16+.2*(1-z.l/3.2))+')';ctx.strokeStyle='rgba(255,130,110,.95)';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(z.x,z.y,z.u,0,7);ctx.fill();ctx.stroke();ctx.strokeStyle='rgba(140,200,255,'+(wr?.25:.6)+')';ctx.lineWidth=3;for(let j=0;j<6;j++){ctx.beginPath();for(let i=0;i<=60;i++){const q=z.r*(1-i/60)+20,g=j*1.047+t*1.6+i*.067;ctx.lineTo(z.x+Math.cos(g)*q,z.y+Math.sin(g)*q)}ctx.stroke()}}
  else if(z.k===9&&wr){const g=Math.atan2(z.v,z.u),h=Math.acos(z.g);ctx.fillStyle='rgba(150,255,130,'+(.1+.2*k)+')';ctx.beginPath();ctx.moveTo(z.x,z.y);ctx.arc(z.x,z.y,230,g-h,g+h);ctx.fill()} /* where the next gap will be */
  else if(z.k===9){const g=Math.atan2(z.v,z.u),h=Math.acos(z.g),al=Math.min(1,z.l);ctx.strokeStyle='rgba(255,110,90,'+.55*al+')';ctx.lineWidth=5;ctx.beginPath();ctx.arc(z.x,z.y,z.r,g+h,g+6.2832-h);ctx.stroke();const n=Math.max(10,Math.round(z.r*.16));ctx.fillStyle='rgba(255,230,200,'+al+')';for(let i=0;i<=n;i++){const q=g+h+(6.2832-2*h)*i/n;ctx.beginPath();ctx.arc(z.x+Math.cos(q)*z.r,z.y+Math.sin(q)*z.r,4,0,7);ctx.fill()}}
  else if(z.k===6&&PL[z.m]&&z.v<=0&&z.g>.15){const p=PL[z.m];ctx.strokeStyle='rgba(150,225,255,.95)';ctx.lineWidth=4;ctx.beginPath();ctx.arc(p.x,p.y,24,-1.57,-1.57+6.2832*Math.min(1,z.g));ctx.stroke()}}
 for(const a of A){if(a.z!==RLM||!(a.bs>0)||ANI[a.t].rb!==4||(a.bn-1)%4!==3)continue;const f=1-a.bs/3; /* the King's blast: everything is red but the shadows of the columns */
  ctx.fillStyle='rgba(255,200,90,'+(.1+.16*f)+')';ctx.beginPath();ctx.arc(a.x,a.y,RBL,0,7);for(const z of RZ)if(z.k===2&&!(z.w>0)){const g=Math.atan2(z.y-a.y,z.x-a.x),d=Math.hypot(z.x-a.x,z.y-a.y),w=Math.asin(Math.min(1,(z.r+4)/d));ctx.moveTo(a.x+Math.cos(g-w)*d,a.y+Math.sin(g-w)*d);ctx.lineTo(a.x+Math.cos(g+w)*d,a.y+Math.sin(g+w)*d);ctx.lineTo(a.x+Math.cos(g+w)*RBL,a.y+Math.sin(g+w)*RBL);ctx.lineTo(a.x+Math.cos(g-w)*RBL,a.y+Math.sin(g-w)*RBL);ctx.closePath()}ctx.fill('evenodd');
  ctx.strokeStyle='rgba(255,230,150,.9)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(a.x,a.y,40+160*(1-f),0,7);ctx.stroke()}
 ctx.restore()}
/* what stands up: guards running their lane, bombs, fallen columns, roots */
const rbomb3=()=>[].concat(sph3(0,9,0,9,'#3a3640',{n:10,m:8}),lat3(0,17,0,2.4,2.4,3,6,'#8a8690'),lat3(0,20,0,.7,.4,5,5,'#c8a070'),sph3(0,26,0,1.8,'#ffffff',{e:1,n:6,m:4})),
 rcol3=()=>[].concat(lat3(0,0,0,21,19,7,10,'#8a8690'),lat3(0,7,0,16,15,26,10,'#a09ca8'),lat3(0,33,0,15,9,9,10,'#8a8690'),grp3({x:24,z:8,ry:.6,rz:1.4},lat3(0,0,0,11,11,20,8,'#96929e')),box3(-30,0,6,-19,9,17,'#7a7682')),
 rroot3=()=>[].concat(...[[0,0,0,22],[9,5,.5,15],[-9,4,-.45,17],[3,-8,.2,14],[-5,-9,-.3,12]].map(([x,z,q,h])=>grp3({x,z,rz:-q},lat3(0,-2,0,3.4,.3,h,5,'#b0a080'))));
const rice3=()=>[].concat(lat3(0,0,0,13,10,30,6,'#c8ecff'),lat3(0,30,0,10,0,9,6,'#e8f8ff'),grp3({x:11,z:5,rz:-.3},lat3(0,0,0,5,0,18,5,'#b0e0f8')),grp3({x:-11,z:3,rz:.35},lat3(0,0,0,4.6,0,15,5,'#b0e0f8')));
function rzThings(px,py){const o=WO[RLM],t=performance.now();for(const z of RZ){if(Math.abs(o[0]+z.x-px)>1100||Math.abs(o[1]+z.y-py)>1000)continue;const a=A[z.o],rb=a?ANI[a.t].rb:0,put=(x,y,key,mk,yw,fr,op)=>UP3.push({wx:o[0]+x,wy:o[1]+y,f:()=>{OX3=o[0];OY3=o[1];U3(x,y);if(!(op&&op.ns))sh3(x,y,op&&op.sh||8);ctx.globalAlpha=op&&op.al||1;m3(key,mk,x,y,yw||0,fr==null?8:fr,false,op&&op.sc?{sc:op.sc}:undefined);ctx.globalAlpha=1;OX3=OY3=0}});
  if(z.k===1&&rb===1&&z.w<=0){const dx=z.u-z.x,dy=z.v-z.y,f=1-z.l/z.g,S=CAVE3.rls0;for(let j=0;j<2;j++){const q=f-j*.07;if(q>0&&q<1)put(z.x+dx*q,z.y+dy*q,'ani:rls',po=>hum3(S,po),yaw3(dx,dy),Math.floor(t/60+j*3)%8,{al:.6,ns:1})}}
  else if(z.k===1&&rb===4&&z.w>0&&z.w<.35){const q=1-z.w/.35;put((z.x+z.u)/2,(z.y+z.v)/2,'rb:col',rcol3,0,8,{al:.4+.6*q})}
  else if(z.k===2&&z.w<=0)put(z.x,z.y,'rb:col',rcol3,0,8,{sh:20});
  else if(z.k===3)put(z.x,z.y,'rb:bomb',rbomb3,t/200,8,{sh:8});
  else if(z.k===0&&rb===6&&z.w<=0)put(z.x,z.y,'rb:root',rroot3,z.x%6,8,{ns:1});
  else if(z.k===6&&z.v>0)put(z.x,z.y+2,'rb:ice',rice3,0,8,{al:.75,sh:12});
  else if(z.k===4&&z.w<=0){const g=Math.atan2(z.v,z.u);for(let i=1;i<24;i++){const q=g+i*6.2832/24;if(i<2||i>22)continue;put(z.x+Math.cos(q)*z.r,z.y+Math.sin(q)*z.r,'rb:root',rroot3,i,8,{ns:1})}}}}
/* the bar at the top while one of them is after you, and the drummer's count */
function rbHud(){const a=A.find(a=>a.z===RLM&&!(a.dead>0)&&!a.fz&&ANI[a.t].rb&&a.tg>=0&&Math.abs(a.x-P.x)<1100&&Math.abs(a.y-P.y)<1000);if(!a)return false;const d=ANI[a.t],w=270,mxx=462,x=mxx-w/2,y=40,s=aniS(d),weak=Object.keys(WEAK).length?WEAK[s]:'';
 ctx.fillStyle='rgba(10,6,16,.85)';ctx.fillRect(x-3,y-3,w+6,16);ctx.fillStyle='#3a1a4a';ctx.fillRect(x,y,w,10);ctx.fillStyle='#b060ff';ctx.fillRect(x,y,w*Math.max(0,a.hp)/d.hp,10);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(x,y,w*Math.max(0,a.hp)/d.hp,3);ctx.fillStyle='#0a0610';ctx.fillRect(x+w/2,y,1,10);
 tx(d.n+(weak?'  ·  weak to '+(weak==='melee'?'Melee':SK[weak]):''),mxx,y+26,'#f0e0ff',10,'center');
 if(d.rb===5&&a.bn>0){const i=(a.bn-1)%12,n=i%3;for(let k=0;k<3;k++){const on=i<9&&k===n,x0=mxx-60+k*60,y0=92;ctx.fillStyle=on?(k===2?'#ff5a3a':'#ffc060'):'rgba(20,12,24,.8)';ctx.beginPath();ctx.arc(x0,y0,on?19:15,0,7);ctx.fill();ctx.strokeStyle='#e0a060';ctx.lineWidth=2;ctx.stroke();tx(k===2?'STOP':String(k+1),x0,y0+4,on?'#ffffff':'#e0a060',k===2?10:14,'center')}}
 return true}
/* the realm's bosses on the big map */
function rbMap(x0,y0,k){RBXY.forEach(([wx,wy],i)=>{const x=x0+(wx-WX0)*k,y=y0+(wy-WY0)*k,a=A[RBA+i],dead=a&&a.dead>0,n=G.rbk[i]|0;mIcon('boss',x,y,dead);MTIPS.push({x,y,n:ANI['rb'+(i+1)].n+(n?', beaten '+n+(n===1?' time':' times'):'')+(dead?' (back soon)':'')})})}
/* ---- their figures ---- */
CAVE3.rls0=RLM3.s;
Object.assign(CAVE3,{
 rb1:{hum:1,h:2.1,shw:1.2,th:1.2,sk:'#4a4658',top:'#9a9eb8',bot:'#5c5e78',arm:'#9a9eb8',boot:'#3a3848',helm:{c:'#b8bcd8',boss:1,g:'#d0a0ff',vis:1},eye:'#e0c0ff',eg:1,noNose:1,belt:'#3a3048',cape:'#5a3a8a',wp:'halberd',hd:'#e0e4f8',wc:'#4a3a5a'},
 rb2:{hum:1,h:1.95,th:1.35,sk:'#a0aa9c',top:'#6a6258',bot:'#544c44',arm:'#a0aa9c',boot:'#3a342e',head:'gob',hs:1.15,eye:'#d890ff',eg:1,belly:'#8a948a',wp:'fist',extra:(k,L,T0,T1)=>[].concat(box3(-8*k,T0+1,-9*k,8*k,T1-1,-3.4*k,'#5a4a3a'),...[[-5,0],[4,1],[0,5]].map(([x,y])=>sph3(x*k,T1+y,-6*k,3.6*k,'#3a3640',{n:8,m:6})),lat3(0,T1+9,-6*k,.5,.3,3,4,'#e8c080',{e:1}))},
 rb3:{hum:1,h:2.3,shw:.95,robe:'#4c4858',trim:'#c8d0c0',top:'#4c4858',arm:'#4c4858',hood:'#3c3848',head:'void',eye:'#f0ffe0',eg:1,wp:'scythe',wc:'#5a5048',hd:'#f0f4e8',cape:'#34303e'},
 rb4:{hum:1,h:2.2,shw:1.15,robe:'#6a5e48',trim:'#e8d8a0',top:'#6a5e48',arm:'#7a6e56',head:'skull',skc:'#d8d4c4',eye:'#ffe8a0',eg:1,crown:1,wp:'staff',orb:'#ffe0a0',wc:'#4a4030',cape:'#4a3e5a'},
 rb5:{hum:1,h:2.2,th:1.5,sk:'#a89a98',top:'#6a6268',bot:'#4a4246',arm:'#a89a98',boot:'#2e282c',head:'pig',eye:'#ff9a50',eg:1,wp:'maul',wc:'#ff9a50',hd:'#5a545c',belly:'#7e767c',extra:(k,L,T0,T1)=>[].concat(...[-1,1].map(s=>grp3({x:s*9*k,y:T1-2,z:-5*k,rz:s*.35},lat3(0,-5,0,5,5,11,10,'#7a5a48'),lat3(0,6,0,5.3,5.3,1,10,'#d8ccb8'),lat3(0,-6,0,5.3,5.3,1,10,'#d8ccb8'))))},
 rb6:{...CAVE3.ent,h:2.6,sk:'#7a7066',top:'#7a7066',bot:'#645a52',arm:'#867a6e',boot:'#4e4640',eye:'#c8ff90',eg:1},
 rb7:{hum:1,h:2.2,fem:1,robe:'#4a5a7a',trim:'#d8e8ff',top:'#4a5a7a',arm:'#6a7a9a',hood:'#36445e',head:'void',eye:'#e8f4ff',eg:1,wp:'staff',orb:'#f0f8ff',wc:'#8a98b0',cape:'#2a3650',extra:(k,L,T0,T1,HY,HR)=>[0,1,2,3,4,5,6,7,8].map(i=>{const g=.7+i*.6,q=HR*2.1;return box3(Math.cos(g)*q-1.6,HY+Math.sin(g)*q-1.6,-6,Math.cos(g)*q+1.6,HY+Math.sin(g)*q+1.6,-4,'#f0f8ff',1)}).flat()}, /* a drowned moon behind its head */
 rb8:{hum:1,h:2.4,th:1.35,sk:'#b8d8e8',top:'#8ab0c8',bot:'#6a90a8',arm:'#b8d8e8',boot:'#4a6a80',eye:'#f0ffff',eg:1,wp:'fist',cape:'#5a7a90',extra:(k,L,T0,T1,HY,HR)=>[].concat(box3(-2.2*k,HY-HR*.9,HR*.75,2.2*k,HY-HR*.1,HR*1.02,'#1a3040'),...[-1,0,1].map(s=>grp3({x:s*HR*.7,y:HY+HR*.6,rz:-s*.45},lat3(0,0,0,1.8,0,9,5,'#e8faff'))),...[-1,1].flatMap(s=>[0,1].map(j=>grp3({x:s*(7+j*2)*k,y:T1-1-j*3,rz:-s*(.7+j*.3)},lat3(0,0,0,2.2,0,11,5,'#d8f4ff')))))}, /* its mouth never closes */
 rb9:{hum:1,h:2.05,th:1.55,fem:1,sk:'#9aa878',top:'#5e6240',bot:'#4a4e34',arm:'#9aa878',robe:'#5e6240',trim:'#a8c060',hood:'#4a4e34',eye:'#d8ff60',eg:1,belly:'#7a8058',wp:'ladle',hd:'#8a8a70',extra:(k,L,T0,T1)=>[].concat(...[[-6,2,-5,4],[5,4,-6,5],[0,7,-7,4.4],[-3,-3,-7,3.6]].map(([x,y,z,q])=>sph3(x*k,(T0+T1)/2+y,z*k,q,'#a8b860',{n:8,m:6})))},
 rb10:{hum:1,h:2.2,fem:1,robe:'#3a5a7a',trim:'#a0d8e8',top:'#3a5a7a',arm:'#8ab0b8',sk:'#8ab0b8',crown:1,eye:'#e0ffff',eg:1,wp:'spear',wc:'#6a8a98',tip:'#d8f4ff',cape:'#22405a',hair:{s:3,c:'#3a6a6a'}},
 rb11:{hum:1,h:2.5,th:1.15,sk:'#8a8070',top:'#6e6a50',bot:'#545040',arm:'#8a8070',boot:'#3e3a2e',helm:{c:'#8a8464',boss:1,g:'#c8b870',horn:1},eye:'#ffd890',eg:1,wp:'bow',bowc:'#b0a470',cape:'#4e4a36',extra:(k,L,T0,T1)=>[].concat(...[-1,1].flatMap(s=>[0,1,2].map(j=>grp3({x:s*(5+j*2)*k,y:T1-j*3,z:-4*k,rz:-s*(.5+j*.35)},lat3(0,0,0,1.3,.3,15-j*3,5,'#7a6e50')))))}});
/* ---- the weapons' shots and pictures ---- */
function rbShotDraw(b){const v=b.vk;if(!['rbomb','rcrown','rroot','rmoon','rice','rtide','rleaf'].includes(v))return false;const now=performance.now();ctx.save();ctx.translate(b.x,b.y);
 if(v==='rbomb'){ctx.rotate(now/90);ctx.fillStyle='#1a1418';ctx.beginPath();ctx.arc(0,0,8,0,7);ctx.fill();ctx.fillStyle='#4a4250';ctx.beginPath();ctx.arc(-2,-2,3.4,0,7);ctx.fill();ctx.strokeStyle='#c8a070';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(6,-5);ctx.lineTo(10,-9);ctx.stroke();ctx.fillStyle=now%120<60?'#fff0a0':'#ff8a30';ctx.beginPath();ctx.arc(11,-10,3.2,0,7);ctx.fill()}
 else if(v==='rcrown'){ctx.globalCompositeOperation='lighter';ctx.drawImage(halo3('#ffd880'),-24,-24,48,48);ctx.globalCompositeOperation='source-over';ctx.rotate(now/240);for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);ctx.fillStyle='#3a3228';ctx.fillRect(3,-5,10,10);ctx.fillStyle='#d8ccb0';ctx.fillRect(4,-4,8,8)}ctx.fillStyle='#fff4d0';ctx.beginPath();ctx.arc(0,0,4,0,7);ctx.fill()}
 else if(v==='rmoon'||v==='rtide'){const c=v==='rmoon'?['#c8dcff','#f4faff','#8aa0d0']:['#50b0e0','#d8f4ff','#2a6a98'];ctx.globalCompositeOperation='lighter';ctx.drawImage(halo3(c[0]),-24,-24,48,48);ctx.globalCompositeOperation='source-over';ctx.rotate(now/300);ctx.fillStyle=c[2];ctx.beginPath();ctx.arc(0,0,10,0,7);ctx.fill();ctx.fillStyle=c[1];ctx.beginPath();if(v==='rmoon'){ctx.arc(0,0,10,-1.4,1.4);ctx.quadraticCurveTo(-3,0,1.7,-9.8)}else for(let i=0;i<30;i++){const q=i*.42,r=i*.34;ctx.lineTo(Math.cos(q)*r,Math.sin(q)*r)}if(v==='rmoon')ctx.fill();else{ctx.strokeStyle=c[1];ctx.lineWidth=2;ctx.stroke()}}
 else if(v==='rice'||v==='rleaf'){const i_=v==='rice';ctx.rotate(Math.atan2(b.vy,b.vx));ctx.fillStyle=i_?'rgba(150,220,255,.4)':'rgba(210,170,80,.35)';ctx.fillRect(-28,-4,30,8);ctx.fillStyle=i_?'#2a5a78':'#4a3a18';ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-4,-6);ctx.lineTo(-20,0);ctx.lineTo(-4,6);ctx.fill();ctx.fillStyle=i_?'#e8faff':'#d8b860';ctx.beginPath();ctx.moveTo(11,0);ctx.lineTo(-4,-3.6);ctx.lineTo(-16,0);ctx.lineTo(-4,3.6);ctx.fill();if(!i_){ctx.strokeStyle='#4a3a18';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-16,0);ctx.lineTo(10,0);ctx.stroke()}}
 else{ctx.rotate(Math.atan2(b.vy,b.vx));ctx.fillStyle='rgba(120,200,60,.35)';ctx.fillRect(-30,-5,34,10);ctx.fillStyle='#2a2010';ctx.beginPath();ctx.moveTo(14,0);ctx.lineTo(-26,-5.5);ctx.lineTo(-26,5.5);ctx.fill();ctx.fillStyle='#a8d070';ctx.beginPath();ctx.moveTo(12,0);ctx.lineTo(-24,-3);ctx.lineTo(-24,3);ctx.fill();for(const x of[-16,-6]){ctx.beginPath();ctx.moveTo(x,-2);ctx.lineTo(x-6,-9);ctx.lineTo(x+4,-2);ctx.moveTo(x,2);ctx.lineTo(x-6,9);ctx.lineTo(x+4,2);ctx.fill()}}
 ctx.restore();return true}
function rbWIcon(s,w,x,y,sz){const f=rbWF(s,w),k=sz/44,c=TIERC[s][w];ctx.save();ctx.translate(x+sz/2,y+sz/2);ctx.scale(k,k);ctx.lineCap='round';
 const ol=(p,c,w)=>{ctx.strokeStyle=IOL;ctx.lineWidth=w+2.6;ctx.beginPath();p();ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();p();ctx.stroke()},fl=(p,c)=>{ctx.fillStyle=c;ctx.strokeStyle=IOL;ctx.lineWidth=2.2;ctx.beginPath();p();ctx.closePath();ctx.stroke();ctx.fill()},
  glow=(gx,gy,col,r)=>{ctx.globalCompositeOperation='lighter';ctx.drawImage(halo3(col),gx-r,gy-r,2*r,2*r);ctx.globalCompositeOperation='source-over'};
 if(f===0){ctx.rotate(Math.PI/4);glow(0,-12,'#a080ff',15);ol(()=>{ctx.moveTo(0,20);ctx.lineTo(0,-10)},'#4a3a5a',3.4);fl(()=>{ctx.moveTo(0,-22);ctx.lineTo(3,-11);ctx.lineTo(-3,-11)},c);fl(()=>{ctx.moveTo(1,-11);ctx.quadraticCurveTo(13,-14,12,-2);ctx.quadraticCurveTo(7,-5,1,-4)},c);fl(()=>{ctx.moveTo(-1,-10);ctx.lineTo(-8,-7);ctx.lineTo(-1,-5)},c)}
 else if(f===1){glow(8,-12,'#ff9a30',14);fl(()=>ctx.arc(-2,4,12,0,7),'#3e3844');ctx.fillStyle='#7a7286';ctx.beginPath();ctx.ellipse(-6,-1,4,2.6,-.7,0,7);ctx.fill();fl(()=>{ctx.moveTo(3,-9);ctx.lineTo(9,-5);ctx.lineTo(7,-1);ctx.lineTo(0,-5)},'#8a8290');ol(()=>{ctx.moveTo(7,-7);ctx.quadraticCurveTo(9,-14,14,-13)},'#c8a070',2);ctx.fillStyle='#fff0a0';ctx.beginPath();ctx.arc(15,-14,3,0,7);ctx.fill();ctx.strokeStyle=c;ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(-2,4,16,2.2,4.1);ctx.stroke();ctx.beginPath();ctx.moveTo(-15,-9);ctx.lineTo(-10,-10);ctx.lineTo(-12,-5);ctx.stroke()}
 else if(f===2){ol(()=>{ctx.moveTo(-12,18);ctx.lineTo(8,-15)},'#5a4a3e',3.4);glow(-4,-12,'#e0ffd0',13);fl(()=>{ctx.moveTo(9,-18);ctx.quadraticCurveTo(-8,-23,-18,-5);ctx.quadraticCurveTo(-6,-15,7,-12)},c);ol(()=>{ctx.moveTo(-5,4);ctx.lineTo(1,7)},'#5a4a3e',2.6)}
 else if(f===3){ol(()=>{ctx.moveTo(-14,17);ctx.lineTo(5,-5)},'#5a4e38',3.8);glow(9,-10,'#ffd880',18);fl(()=>{ctx.moveTo(1,-4);ctx.lineTo(0,-16);ctx.lineTo(6,-10);ctx.lineTo(10,-19);ctx.lineTo(13,-10);ctx.lineTo(19,-14);ctx.lineTo(16,-2)},c);ctx.strokeStyle='#4a3e28';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(4,-6);ctx.lineTo(8,-9);ctx.lineTo(9,-4);ctx.stroke()} /* a cracked crown, nothing written on it */
 else if(f===4){ctx.rotate(Math.PI/4);ol(()=>{ctx.moveTo(0,20);ctx.lineTo(0,-8)},'#6a4a34',3.6);glow(0,-13,'#ff7a30',16);fl(()=>{ctx.moveTo(-13,-19);ctx.lineTo(13,-19);ctx.lineTo(13,-7);ctx.lineTo(-13,-7)},'#5a545c');ctx.fillStyle=c;ctx.fillRect(-13,-19,4,12);ctx.fillRect(9,-19,4,12);for(const q of[-4,0,4]){ctx.fillStyle='#ffb070';ctx.fillRect(q-1,-16,2,6)}}
 else if(f===6){ol(()=>{ctx.moveTo(-14,18);ctx.lineTo(4,-4)},'#5a6a88',3.6);glow(8,-9,'#c0dcff',20);ctx.save();ctx.translate(8,-9);ctx.rotate(-.5);fl(()=>{ctx.arc(0,0,11,.7,5.6);ctx.quadraticCurveTo(-5,0,8.4,7)},c);ctx.restore();ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(11,-9,2.6,0,7);ctx.fill()}
 else if(f===7||f===10){const i_=f===7;ctx.rotate(-Math.PI/4);glow(6,0,i_?'#90e0ff':'#e0b850',15);ol(()=>{ctx.moveTo(-2,-19);ctx.quadraticCurveTo(17,-9,11,0);ctx.quadraticCurveTo(17,9,-2,19)},c,3.6);if(i_)for(const [a,b_,r] of[[8,-14,-.6],[14,-5,-.2],[14,5,.2],[8,14,.6]]){ctx.save();ctx.translate(a,b_);ctx.rotate(r);fl(()=>{ctx.moveTo(0,-2.4);ctx.lineTo(8,0);ctx.lineTo(0,2.4)},'#e8faff');ctx.restore()}else for(const [a,b_,r] of[[9,-13,-.9],[13,4,.5],[5,15,1.3]]){ctx.save();ctx.translate(a,b_);ctx.rotate(r);fl(()=>ctx.ellipse(4,0,5,2.4,0,0,7),'#b08a3a');ctx.restore()}ctx.strokeStyle='#f0ead8';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(-2,-19);ctx.lineTo(-8,0);ctx.lineTo(-2,19);ctx.stroke();ctx.strokeStyle=i_?'#c0f0ff':'#8a6a30';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-8,0);ctx.lineTo(18,0);ctx.stroke()}
 else if(f===8){ol(()=>{ctx.moveTo(-14,18);ctx.lineTo(6,-8)},'#5a5238',4);glow(8,-11,'#a0e040',15);fl(()=>{ctx.arc(8,-11,10,0,7)},'#5e6240');ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(8,-12,7.4,6,0,0,7);ctx.fill();ctx.fillStyle='#e8ffa0';for(const [a,b_,r] of[[5,-13,1.8],[10,-10,2.4],[10,-15,1.3]]){ctx.beginPath();ctx.arc(a,b_,r,0,7);ctx.fill()}ol(()=>{ctx.moveTo(8,-1);ctx.lineTo(8,5)},c,2.2)}
 else if(f===9){ol(()=>{ctx.moveTo(-15,18);ctx.lineTo(7,-8)},'#3e6478',3.6);glow(10,-11,'#70d0ff',17);ol(()=>{ctx.moveTo(2,-14);ctx.quadraticCurveTo(0,-4,8,-7);ctx.quadraticCurveTo(15,-4,15,2)},c,2.8);for(const [a,b_,r] of[[2,-14,-.9],[14,-17,.65],[15,2,2.2]]){ctx.save();ctx.translate(a,b_);ctx.rotate(r);fl(()=>{ctx.moveTo(0,-7);ctx.lineTo(3.4,1);ctx.lineTo(-3.4,1)},'#e8fbff');ctx.restore()}ol(()=>{ctx.moveTo(7,-8);ctx.lineTo(13,-15)},c,2.8)}
 else{glow(4,-6,'#90d050',17);ol(()=>{ctx.moveTo(-13,17);ctx.quadraticCurveTo(-2,8,0,-2);ctx.quadraticCurveTo(2,-10,11,-17)},'#6e5a42',4);ol(()=>{ctx.moveTo(-1,2);ctx.lineTo(9,-2);ctx.moveTo(1,-7);ctx.lineTo(-7,-13);ctx.moveTo(-5,10);ctx.lineTo(-12,7)},'#6e5a42',2.4);for(const [a,b,r] of[[12,-18,.6],[10,-3,1.2],[-8,-14,3.4],[-13,6,3]]){ctx.save();ctx.translate(a,b);ctx.rotate(r);fl(()=>ctx.ellipse(3,0,4.6,2.4,0,0,7),c);ctx.restore()}}
 ctx.restore()}
