/* ===== the silverbough spire ===== (it2, 2026-12-14). A dungeon of 5 floors in the Elven Grove, north of the elven town, in its
   own fenced grounds with elven guards (npcs/: Keeper Caelith, id sw, at the door; guards g1-g4 at the gate and along the fence).
   it2's answers: "1a" each floor is 3 waves of the spire's elves, then its boss; beat a floor to open the next, and a beaten floor's
   boss can be fought on its own ("Fight boss"). "2a" floors for combat 45 / 55 / 65 / 80 / 95. "3a" the bosses are a bullet hell:
   they stand in the middle and fire rings (and later spirals) of slow glowing shots in every direction but one gap, a wedge out
   from the boss. "you should almost always be able to hit the boss": it fires for SPBH.ph seconds, then a 3-5 s intermission
   (SPBH.im) where it stops, is shielded (can't be hurt) and the next gap glows on the floor; then it fires again with that gap.
   Later floors: more shots, faster, double rings, spirals, and a gap that drifts. Online it's all in the lockstep fight
   (SR / rnd, dsin / dcos, + - * / only). Modes: 'spire' (the floor's waves, then the boss), 'sboss' (the boss alone); cur = the floor */
const SPN='The Silverbough Spire',SPWV=3,SPBY=AH/2-30,BHMAX=420;
const SPF=[
 {n:'Rootgate Hall',rec:45,pool:[['sp1m',1],['sp1m',1],['sp1r',2],['sp1g',3]],boss:'spb1',bonus:40000,ci:4},
 {n:'Moonwell Gallery',rec:55,pool:[['sp2m',1],['sp2m',1],['sp2r',2],['sp2g',3]],boss:'spb2',bonus:60000,ci:5},
 {n:'Gloamwood Terrace',rec:65,pool:[['sp3m',1],['sp3m',1],['sp3r',2],['sp3g',3]],boss:'spb3',bonus:85000,ci:6},
 {n:'Starlit Observatory',rec:80,pool:[['sp4m',1],['sp4m',1],['sp4r',2],['sp4g',3]],boss:'spb4',bonus:120000,ci:8},
 {n:'Crown of Stars',rec:95,pool:[['sp5m',1],['sp5m',1],['sp5r',2],['sp5g',3]],boss:'spb5',bonus:200000,ci:9}];
/* every dungeon with floors (it2, 2026-12-15: the Deepforge came second) is in DGN, and their floors follow each other in SPF, SPFN each: `cur` 0-4 is the
   spire, 5-9 the Deepforge... (the modes are 'spire' and 'sboss' for all of them). G.spc / G.spk and the kit's sc go by the same number.
   {n name, s short name, id its keeper (npcs/), z x y its door, col a colour per floor, go the button, tip two words of advice}. A new one: push to both */
const SPFN=5,DGN=[{n:SPN,s:'Spire',id:'sw',z:ELZ,x:SPDX,y:SPDY,go:'Climb',door:'ENTER THE SPIRE',end:'You have climbed the whole spire!',hc:'#e8ecff',
 tip:'Bosses fire rings of light with one gap: stand in it. Between volleys they shield themselves and the next gap glows.'}];
const dgI=i=>Math.floor((i==null?cur:i)/SPFN),dgN=i=>DGN[dgI(i)]||DGN[0],spCan=(sc,i)=>i%SPFN===0||!!(sc>>(i-1)&1); /* spCan: is floor i open, with these floors cleared */
const spOn=()=>mode==='spire'||mode==='sboss',curI=()=>spOn()?SPF[cur].ci:mode==='hard'?AREAS.length-1:mode==='week'?wkI():cur,curA=()=>mode==='fone'?FOAR:spOn()?SPF[cur]||SPF[0]:AREAS[cur];
const spName=(m,a)=>m==='fone'?'The Last Fortress':m==='spire'||m==='sboss'?dgN(a).n+', '+(SPF[a]||SPF[0]).n+(m==='sboss'?' (boss fight)':''):null;
{const rc=r=>Math.max(1,Math.floor(r/2+(r+Math.round(r*.45))/4));SPF.forEach(f=>{const b=rc(f.rec)+5;CL[f.boss]=b*2;for(const [t] of f.pool)CL[t]=b})} /* boss levels the dungeons' way: 2x the floor's level + 5 */
/* each floor's pattern: v shot speed, n shots in a ring, rt s between rings, gw the gap's half-width (radians), ph s of firing, im s of
   intermission, arms spiral streams (0: none), dr the gap's drift (radians a second, 0: it stays put), db a second ring just after the first */
const SPBH=[
 {v:130,n:34,rt:1.55,gw:.56,ph:10,im:4.5,arms:0,dr:0,db:0},
 {v:145,n:40,rt:1.4,gw:.52,ph:11,im:4,arms:0,dr:0,db:1},
 {v:155,n:42,rt:1.3,gw:.48,ph:11,im:4,arms:3,dr:0,db:0},
 {v:165,n:46,rt:1.2,gw:.45,ph:12,im:3.5,arms:3,dr:.16,db:1},
 {v:180,n:50,rt:1.1,gw:.42,ph:12,im:3,arms:4,dr:.22,db:1}];
function spSpawn(){const A=SPF[cur];revive();
 if(dfOn()&&(mode==='sboss'||wave>=SPWV))return dfBossIn(A); /* the Deepforge's walk in */
 if(vtOn()&&(mode==='sboss'||wave>=SPWV))return vtBossIn(A); /* the Vault's take their spots */
 if(htOn()&&(mode==='sboss'||wave>=SPWV))return htBossIn(A);if(htOn()&&!wave&&!quiet)note('Your echo follows 6 seconds behind and repeats what you did. It hurts monsters, and you too: stay out of its way!',7);
 if(mode==='sboss'||wave>=SPWV){wave=SPWV+1;const e=addEnemy(A.boss,1);e.x=AW/2;e.y=SPBY;e.intro=1.5;sfx('boss');say((mode==='sboss'?'BOSS FIGHT: ':'')+T[A.boss].nm+'!',2.5);return}
 wave++;const n=3+wave*2,sc=1+wave*.08;for(let i=0;i<n;i++)addEnemy(pick(A),sc)}
/* one step of a bullet-hell boss (it never walks or swings; its shots are the B list's, with bh set) */
function bhStep(e,d,dt){const C=SPBH[d.bh-1];e.x=AW/2;e.y=SPBY;
 if(e.ph==null){e.ph=1;e.im=C.im;e.ga=SR(0,628)/100;e.gv=1;e.sa=0;e.rt=0;e.at=0;e.r2=0;e.pt=0;e.n=0} /* it starts with an intermission, so you see the first gap */
 if(e.im>0){e.im-=dt;if(e.im<=0){e.pt=C.ph;e.rt=.35;e.at=.5;if(!quiet)sfx('boss')}return}
 e.pt-=dt;if(C.dr)e.ga+=C.dr*e.gv*dt;
 e.rt-=dt;if(e.rt<=0){e.rt=C.rt*(e.hp<e.max/2?.88:1);bhRing(e,d,C,0);if(C.db)e.r2=.3}
 if(e.r2>0){e.r2-=dt;if(e.r2<=0)bhRing(e,d,C,.5)}
 if(C.arms){e.at-=dt;if(e.at<=0){e.at=.15;e.sa+=.21;for(let k=0;k<C.arms;k++)bhShot(e,d,C,e.sa+k*6.2832/C.arms,C.v*1.15)}}
 if(e.pt<=0){e.n++;e.im=C.im;e.gv=rnd()<.5?1:-1;e.ga+=(SR(0,1)?1:-1)*SR(110,250)/100; /* the next gap: a good way round from this one */
  if(!quiet)say(T[e.t].nm.split(',')[0]+' is shielded: get to the glowing gap!',2)}}
function bhRing(e,d,C,off){const st=6.2832/C.n;for(let i=0;i<C.n;i++)bhShot(e,d,C,(i+off+e.n*.37)*st,C.v)}
function bhShot(e,d,C,a,v){if(B.length>=BHMAX)return;const ux=dcos(a),uy=dsin(a);if(ux*dcos(e.ga)+uy*dsin(e.ga)>dcos(C.gw))return; /* nothing flies into the gap */
 B.push({x:e.x,y:e.y,vx:ux*v,vy:uy*v,d:Math.round(d.d*.5),s:d.s,bh:d.bh})}
/* ---- drawing ---- */
const SPCOL=['#ff5a7a','#b890ff','#40f0b8','#ff7ad0','#ffb030'],SPCOL2=['#ffe0e8','#f4eeff','#e0fff4','#ffe8f6','#fff4d0']; /* each floor's shots: rose, violet, jade, pink, gold */
DGN[0].col=SPCOL;
/* the gap: a wedge of light on the floor from the boss outwards. Bright while it's being shown (the intermission), faint while it fires */
function spWedge(){for(const e of E){const d=T[e.t];if(!d.bh||e.ph==null||e.intro>0)continue;const C=SPBH[d.bh-1],now=performance.now(),im=e.im>0,R0=1400;
 ctx.save();ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.translate(e.x,e.y);ctx.rotate(e.ga);const g=ctx.createRadialGradient(0,0,20,0,0,700),a=im?.32+.14*Math.sin(now/110):.1,c=SPCOL[d.bh-1];
 const rgb=c.match(/\w\w/g).map(h=>parseInt(h,16)).join(',');g.addColorStop(0,'rgba('+rgb+','+(a*1.3)+')');g.addColorStop(1,'rgba('+rgb+','+(a*.5)+')');
 if(im){ctx.fillStyle='rgba(8,6,20,'+(.32+.06*Math.sin(now/110))+')';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R0,C.gw*.92,6.2832-C.gw*.92);ctx.closePath();ctx.fill()} /* everywhere but the gap goes dark */
 ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R0,-C.gw*.92,C.gw*.92);ctx.closePath();ctx.fill();
 ctx.strokeStyle='rgba('+rgb+','+(im?.85:.35)+')';ctx.lineWidth=im?3:1.5;ctx.setLineDash(im?[]:[10,8]);ctx.beginPath();ctx.moveTo(dcos(-C.gw*.92)*40,dsin(-C.gw*.92)*40);ctx.lineTo(dcos(-C.gw*.92)*R0,dsin(-C.gw*.92)*R0);ctx.moveTo(dcos(C.gw*.92)*40,dsin(C.gw*.92)*40);ctx.lineTo(dcos(C.gw*.92)*R0,dsin(C.gw*.92)*R0);ctx.stroke();ctx.setLineDash([]);
 if(im)for(let k=0;k<6;k++){const r=((now/7+k*120)%720)+40;ctx.fillStyle='rgba(255,255,255,'+(.5*(1-r/760))+')';ctx.beginPath();ctx.arc(r,0,4,0,7);ctx.fill()} /* sparks running out along the safe way */
 ctx.restore()}}
/* the boss's shield in an intermission, and IMMUNE over it */
function spShield(e,top){const d=T[e.t],t=performance.now()/1000,c=SPCOL[d.bh-1],cy=(e.y+top)/2+4,ry=(e.y-top)/2+12,rx=ry*.72;
 ctx.save();ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.35+.15*Math.sin(t*6);ctx.drawImage(halo3(c),e.x-rx*1.5,cy-ry*1.5,rx*3,ry*3);
 ctx.globalAlpha=.85;ctx.strokeStyle=c;ctx.lineWidth=2.5;ctx.beginPath();ctx.ellipse(e.x,cy,rx,ry,0,0,7);ctx.stroke();ctx.restore();
 tx('IMMUNE',e.x,top-34,'#e8f4ff',12,'center')}
/* the boss's shots: glowing orbs (a soft halo and a bright core), many at once, so no 3D model each */
function spOrbs(L){if(!L.length)return;const lift=SHOTH*CP3,now=performance.now();G3();ctx.fillStyle='rgba(0,0,0,.2)';for(const b of L){ctx.beginPath();ctx.arc(b.x,b.y,5,0,7);ctx.fill()}
 ctx.save();for(const b of L){const y=b.y-lift,r=15+2*Math.sin(now/120+b.x*.1);U3(b.x,b.y);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.85;ctx.drawImage(halo3(SPCOL[b.bh-1]),b.x-r,y-r,2*r,2*r);
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.fillStyle='rgba(20,10,40,.75)';ctx.beginPath();ctx.arc(b.x,y,6.4,0,7);ctx.fill();ctx.fillStyle=SPCOL[b.bh-1];ctx.beginPath();ctx.arc(b.x,y,5,0,7);ctx.fill();ctx.fillStyle=SPCOL2[b.bh-1];ctx.beginPath();ctx.arc(b.x-1,y-1,2.2,0,7);ctx.fill()}ctx.restore();G3()}
/* the arenas: a pale stone floor with a ring of leaves inlaid round the middle, each floor in its own light; elven pillars and crystals */
const SPBG=[];
function spBg(f){if(SPBG[f])return SPBG[f];if(dgI(f)===1)return SPBG[f]=dfBg(f-SPFN);if(dgI(f)===2)return SPBG[f]=vtBg(f-SPFN*2);if(dgI(f)===3)return SPBG[f]=htBg(f-SPFN*3);if(dgI(f)===4)return SPBG[f]=hdBg(f-SPFN*4);const P_=[['#6a8a5a','#62824f','#2a3a1e','#a8d870'],['#7a84a0','#727c98','#2a2e48','#d8e4ff'],['#5a6a64','#52625c','#1e2a28','#9ae8c8'],['#3e4670','#383f66','#141a34','#b8c8ff'],['#a8a088','#9e967e','#3a3428','#ffe8a0']][f],
 c=mkBg(P_[0],P_[1],P_[2],g=>{const cx=AW/2,cy=SPBY,lc=P_[3];
  for(let y=34;y<AH;y+=48)for(let x=(y/48%2)*24;x<AW;x+=48){g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=1;g.strokeRect(x+.5,y+.5,47,47)} /* big flagstones */
  for(let k=0;k<3;k++){g.strokeStyle=k===1?lc:'rgba(255,255,255,.25)';g.lineWidth=k===1?3:1;g.beginPath();g.arc(cx,cy,150+k*10,0,7);g.stroke()}
  for(let i=0;i<24;i++){const a=i/24*6.283,x=cx+Math.cos(a)*160,y=cy+Math.sin(a)*160;g.save();g.translate(x,y);g.rotate(a+1.57);g.fillStyle=i%2?lc:shade(lc,-40);g.beginPath();g.ellipse(0,0,5,11,0,0,7);g.fill();g.restore()} /* leaves round the ring */
  g.fillStyle=shade(lc,-30);g.beginPath();g.arc(cx,cy,46,0,7);g.fill();g.fillStyle=lc;for(let i=0;i<8;i++){const a=i/8*6.283;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*44,cy+Math.sin(a)*44);g.lineTo(cx+Math.cos(a+.2)*20,cy+Math.sin(a+.2)*20);g.fill()} /* a star in the middle */
  for(let i=0;i<AKN(70);i++){g.fillStyle=Math.random()<.5?'rgba(40,90,30,.35)':'rgba(255,255,255,.12)';g.fillRect(R(0,AW),R(34,AH),R(2,6),2)}});return SPBG[f]=c}
const ARN3S=[{w:'roots',c:'#5a4a2a',p:[['epil',70,120],['epil',730,120],['epil',70,480],['epil',730,480],['ecrys',400,64]]},
 {w:'stone',c:'#b8bcd0',p:[['epil',70,120],['epil',730,120],['epil',70,480],['epil',730,480],['ecrys',60,300],['ecrys',740,300]]},
 {w:'stone',c:'#6a7a74',p:[['epil',70,120],['epil',730,120],['epil',70,480],['epil',730,480],['dtree',400,560]]},
 {w:'stone',c:'#4a5288',p:[['epil',70,120],['epil',730,120],['epil',70,480],['epil',730,480],['ecrys',60,300],['ecrys',740,300]]},
 {w:'stone',c:'#e0d8b8',p:[['epil',70,120],['epil',730,120],['epil',70,480],['epil',730,480],['ecrys',60,300],['ecrys',740,300],['ecrys',400,560]]}];
Object.assign(PROP3,{epil:()=>[].concat(pil3('#e8e6e0',30,'#c8a040'),sph3(0,40,0,3.4,'#bfe8ff',{n:8,m:6,e:1}),...[0,1,2,3].map(i=>grp3({ry:i*1.57},box3(3.6,6+i*6,-.6,4.4,12+i*6,.6,'#4a8a3a')))),
 ecrys:()=>cry3('#c8b8ff',1.4)});
/* the spire's elves and bosses in 3D */
Object.assign(MON3,{
 sp1m:{h:1,sk:SKIN[0],top:'#4a6a2a',bot:'#3a4a22',boot:'#2a2414',ears:'elf',hair:{s:3,c:'#c8e070'},helm:{c:'#8a9a6a'},wp:'spear',wc:'#a8c870',eye:'#c8ff60',eg:1},
 sp1r:{h:.98,sk:SKIN[0],top:'#5a7a30',bot:'#3a4a22',ears:'elf',hood:'#3a5a1e',wp:'bow',bowc:'#6a8a2a',eye:'#c8ff60',eg:1},
 sp1g:{h:.98,sk:SKIN[0],robe:'#5a7a2a',trim:'#c8e070',top:'#5a7a2a',arm:'#5a7a2a',ears:'elf',hair:{s:3,c:'#e0f0a0'},wp:'staff',orb:'#c8ff60',eye:'#c8ff60',eg:1},
 sp2m:{h:1,sk:SKIN[0],top:'#8a94b8',bot:'#4a5070',ears:'elf',hair:{s:3,c:'#e8ecf8'},helm:{c:'#d0d8f0'},wp:'sword',wc:'#e0e8ff',eye:'#c8e0ff',eg:1},
 sp2r:{h:.98,sk:SKIN[0],top:'#7a84b0',bot:'#4a5070',ears:'elf',hood:'#5a6490',wp:'bow',bowc:'#d0d8f0',eye:'#c8e0ff',eg:1},
 sp2g:{h:.98,sk:SKIN[0],robe:'#9aa4d0',trim:'#f0f4ff',top:'#9aa4d0',arm:'#9aa4d0',ears:'elf',hair:{s:3,c:'#f4f8ff'},wp:'staff',orb:'#e0ecff',eye:'#c8e0ff',eg:1},
 sp3m:{h:1.02,sk:SKIN[1],top:'#2a4a3a',bot:'#1e2e28',ears:'elf',hair:{s:1,c:'#2a2a3a'},helm:{c:'#3a5a4a'},wp:'halberd',wc:'#8ae8c0',eye:'#7affd0',eg:1},
 sp3r:{h:.98,sk:SKIN[1],top:'#3a5a4a',bot:'#1e2e28',ears:'elf',hood:'#24382e',wp:'bow',bowc:'#3a6a58',eye:'#7affd0',eg:1},
 sp3g:{h:.98,sk:SKIN[1],robe:'#4a3a6a',trim:'#8ae8c0',top:'#4a3a6a',arm:'#4a3a6a',ears:'elf',hair:{s:3,c:'#5a4a7a'},wp:'staff',orb:'#9a7aff',eye:'#b08aff',eg:1},
 sp4m:{h:1,sk:SKIN[0],top:'#2a3a7a',bot:'#1a2048',ears:'elf',hair:{s:3,c:'#d8e0ff'},helm:{c:'#4a5aa8'},wp:'spear',wc:'#c8d8ff',eye:'#a8c8ff',eg:1},
 sp4r:{h:.98,sk:SKIN[0],top:'#3a4a9a',bot:'#1a2048',ears:'elf',hood:'#24306a',wp:'bow',bowc:'#9ab8ff',eye:'#a8c8ff',eg:1},
 sp4g:{h:.98,sk:SKIN[0],robe:'#4a3a9a',trim:'#c8d8ff',top:'#4a3a9a',arm:'#4a3a9a',ears:'elf',hair:{s:3,c:'#e8ecff'},wp:'staff',orb:'#b8a8ff',eye:'#a8c8ff',eg:1},
 sp5m:{h:1.04,sk:SKIN[0],top:'#d8c890',bot:'#8a7448',ears:'elf',hair:{s:3,c:'#fff0c0'},helm:{c:'#e8c860'},cape:'#2a3a7a',wp:'sword',wc:'#fff0b0',eye:'#ffe890',eg:1},
 sp5r:{h:.98,sk:SKIN[0],top:'#e0d0a0',bot:'#8a7448',ears:'elf',hood:'#c8a860',wp:'bow',bowc:'#ffe080',eye:'#ffe890',eg:1},
 sp5g:{h:.98,sk:SKIN[0],robe:'#ece0b8',trim:'#e8b830',top:'#ece0b8',arm:'#ece0b8',ears:'elf',hair:{s:3,c:'#fff4d0'},wp:'staff',orb:'#ffe080',eye:'#ffe890',eg:1},
 spb1:{h:1.45,th:1.05,sk:SKIN[0],top:'#3a6a24',bot:'#2a3a18',ears:'elf',hair:{s:3,c:'#b8e050'},cape:'#2a4a14',hat:{c:'#3a6a24',b:'#2a4a14',band:'#e8c040'},wp:'bow',bowc:'#8ac840',eye:'#d8ff70',eg:1},
 spb2:{h:1.45,th:1.05,sk:SKIN[0],robe:'#a8b4e8',trim:'#ffffff',top:'#a8b4e8',arm:'#a8b4e8',ears:'elf',hair:{s:3,c:'#f4f8ff'},cape:'#5a64a0',crown:1,wp:'staff',orb:'#e8f0ff',eye:'#d8e8ff',eg:1},
 spb3:{h:1.5,th:1.12,sk:SKIN[1],top:'#24483a',bot:'#16261f',ears:'elf',hair:{s:1,c:'#1a1a24'},helm:{c:'#2e5a4a'},cape:'#16261f',wp:'gsword',wc:'#8af0c8',eye:'#7affd0',eg:1},
 spb4:{h:1.45,th:1.05,sk:SKIN[0],top:'#2a3a8a',bot:'#141a40',ears:'elf',hair:{s:3,c:'#e0e8ff'},cape:'#1a2458',crown:1,wp:'bow',bowc:'#b8ccff',eye:'#b8d0ff',eg:1},
 spb5:{h:1.6,th:1.1,sk:SKIN[0],robe:'#f0e6c4',trim:'#e8b830',top:'#f0e6c4',arm:'#f0e6c4',ears:'elf',hair:{s:3,c:'#fff6d8'},cape:'#24346e',crown:1,wp:'staff',orb:'#ffe890',eye:'#fff0a0',eg:1}});
/* ---- the weapons' shots (fire() and the PB loop): bounce off the arena's walls (bn: until their life runs out) ---- */
function spBounce(b){if(!b.bn||KG())return;if(arI()>=0)return arBounce(b);const x0=ab(0),x1=ab(1),y0=ab(2),y1=ab(3);
 if(b.x<x0){b.x=x0+x0-b.x;b.vx=-b.vx;b.hit=[]}else if(b.x>x1){b.x=x1+x1-b.x;b.vx=-b.vx;b.hit=[]}
 if(b.y<y0){b.y=y0+y0-b.y;b.vy=-b.vy;b.hit=[]}else if(b.y>y1){b.y=y1+y1-b.y;b.vy=-b.vy;b.hit=[]}}
function spShotDraw(b){const v=b.vk,a=Math.atan2(b.vy,b.vx),t=performance.now()/1000;
 if(v==='thorn'){ctx.strokeStyle='rgba(140,220,80,.5)';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*.035,b.y-b.vy*.035);ctx.stroke();ctx.save();ctx.translate(b.x,b.y);ctx.rotate(a);
  ctx.fillStyle='#4a7a24';ctx.fillRect(-12,-1,14,2);ctx.fillStyle='#b8f070';ctx.beginPath();ctx.moveTo(6,0);ctx.lineTo(0,-3);ctx.lineTo(0,3);ctx.fill();ctx.fillStyle='#8ac840';for(const q of[-8,-3]){ctx.beginPath();ctx.moveTo(q,-1);ctx.lineTo(q-2,-4);ctx.lineTo(q+1,-1);ctx.fill()}ctx.restore();return true}
 if(v==='star'){ctx.strokeStyle='rgba(150,180,255,.45)';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*.04,b.y-b.vy*.04);ctx.stroke();spStar(b.x,b.y,5,t*8,'#e8f0ff');return true}
 if(v==='moon'||v==='starb'){const c=v==='moon'?'#c8d8ff':'#ffe080';ctx.globalCompositeOperation='lighter';ctx.drawImage(halo3(c),b.x-15,b.y-15,30,30);ctx.globalCompositeOperation='source-over';
  if(v==='moon'){ctx.fillStyle='#f4f8ff';ctx.beginPath();ctx.arc(b.x,b.y,6,0,7);ctx.fill();ctx.fillStyle='#7a8ac0';ctx.beginPath();ctx.arc(b.x+2.5,b.y-1.5,4.6,0,7);ctx.fill()}else spStar(b.x,b.y,6,t*10,'#fff4c0');return true}
 if(v==='leaf'){ctx.save();ctx.translate(b.x,b.y);ctx.rotate(a);ctx.globalAlpha=Math.min(1,b.life*3);ctx.strokeStyle='rgba(140,255,200,.4)';ctx.lineWidth=8;ctx.beginPath();ctx.arc(-14,0,20,-.9,.9);ctx.stroke();
  ctx.strokeStyle='#c8ffe0';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(-14,0,20,-.9,.9);ctx.stroke();ctx.fillStyle='#7ad8a8';ctx.beginPath();ctx.ellipse(4,0,6,2.4,0,0,7);ctx.fill();ctx.restore();return true}
 return false}
function spStar(x,y,r,a,c){ctx.fillStyle=c;ctx.beginPath();for(let i=0;i<10;i++){const q=a+i*Math.PI/5,rr=i%2?r*.45:r;ctx.lineTo(x+Math.cos(q)*rr,y+Math.sin(q)*rr)}ctx.closePath();ctx.fill()}
/* the weapons' pictures (bag, shops, the Gear tab): an elven bow of thorns, a moon staff, a leaf blade, a star bow, a star sceptre */
function spWIcon(s,w,x,y,sz){const f=spWF(s,w),k=sz/44,c=TIERC[s][w];ctx.save();ctx.translate(x+sz/2,y+sz/2);ctx.scale(k,k);ctx.lineCap='round';
 const glow=(col,r)=>{ctx.globalCompositeOperation='lighter';ctx.drawImage(halo3(col),-r,-r,2*r,2*r);ctx.globalCompositeOperation='source-over'};
 if(s==='ranged'){ctx.rotate(-Math.PI/4);const dk=f===0?'#2a4a14':'#1a2458',lt=f===0?'#b8f070':'#e8f0ff';
  ctx.strokeStyle=IOL;ctx.lineWidth=7;ctx.beginPath();ctx.arc(-6,0,18,-1.3,1.3);ctx.stroke();ctx.strokeStyle=dk;ctx.lineWidth=5;ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=2.5;ctx.stroke(); /* the limbs */
  const ex=-6+18*Math.cos(1.3),ey=18*Math.sin(1.3);ctx.strokeStyle=lt;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(ex,-ey);ctx.lineTo(ex,ey);ctx.stroke();
  if(f===0){ctx.fillStyle='#8ac840';for(const q of[-1,-.6,-.2,.2,.6,1]){const px=-6+18*Math.cos(q),py=18*Math.sin(q);ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px+5*Math.cos(q),py+5*Math.sin(q)-2);ctx.lineTo(px+1,py+2);ctx.fill()}ctx.fillStyle='#e04a8a';ctx.beginPath();ctx.arc(12,0,2.4,0,7);ctx.fill()} /* thorns and a rose */
  else{glow('#9ab8ff',14);spStar(12.5,0,5,0,'#fff4c0');ctx.fillStyle='#e8c040';ctx.fillRect(9,-15,2,4);ctx.fillRect(9,11,2,4)}
  ctx.fillStyle='#e8c040';ctx.fillRect(10,-3,4,6);ctx.strokeStyle=IOL;ctx.lineWidth=1;ctx.strokeRect(10,-3,4,6)}
 else if(s==='magic'){ctx.rotate(Math.PI/4);ctx.fillStyle=IOL;ctx.fillRect(-3,-16,6,36);ctx.fillStyle=f===1?'#d8dcf0':'#f0e0a0';ctx.fillRect(-1.6,-14,3.2,33);ctx.fillStyle='#e8c040';ctx.fillRect(-2.4,2,4.8,2);ctx.fillRect(-2.4,12,4.8,2);
  if(f===1){glow('#c8d8ff',15);ctx.strokeStyle='#e8ecff';ctx.lineWidth=2.4;ctx.beginPath();ctx.arc(0,-19,8,.7,5.6);ctx.stroke();ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(0,-19,3.4,0,7);ctx.fill()} /* a crescent round a moonstone */
  else{glow('#ffe080',17);spStar(0,-20,9,-Math.PI/2,'#ffe890');spStar(0,-20,4,-Math.PI/2,'#ffffff');ctx.strokeStyle='#e8c040';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(-6,-12);ctx.quadraticCurveTo(-9,-20,-4,-26);ctx.moveTo(6,-12);ctx.quadraticCurveTo(9,-20,4,-26);ctx.stroke()}}
 else{ctx.rotate(Math.PI/4);ctx.fillStyle=IOL;ctx.beginPath();ctx.moveTo(0,-24);ctx.quadraticCurveTo(9,-10,4,6);ctx.lineTo(-4,6);ctx.quadraticCurveTo(-9,-10,0,-24);ctx.fill(); /* a leaf-shaped blade with a vein */
  ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(0,-22);ctx.quadraticCurveTo(7,-10,3,5);ctx.lineTo(-3,5);ctx.quadraticCurveTo(-7,-10,0,-22);ctx.fill();ctx.fillStyle=shade(c,-50);ctx.beginPath();ctx.moveTo(0,-22);ctx.quadraticCurveTo(7,-10,3,5);ctx.lineTo(0,5);ctx.fill();
  ctx.strokeStyle='#eafff4';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,4);ctx.lineTo(0,-18);for(const q of[-12,-6,0]){ctx.moveTo(0,q);ctx.lineTo(-3,q-4);ctx.moveTo(0,q);ctx.lineTo(3,q-4)}ctx.stroke();
  ctx.fillStyle='#e8c040';ctx.beginPath();ctx.moveTo(-9,6);ctx.quadraticCurveTo(0,3,9,6);ctx.lineTo(7,9);ctx.quadraticCurveTo(0,7,-7,9);ctx.fill();ctx.fillStyle='#3a5a3a';ctx.fillRect(-1.8,9,3.6,9);ctx.fillStyle='#7ad8a8';ctx.beginPath();ctx.arc(0,19.5,2.6,0,7);ctx.fill()}
 ctx.restore()}
/* ---- the grounds: north of the elven town (zone 28 units). A white-stone fence round a lawn, the gate on the south side facing the
   town, the spire in the middle with its door to the south; guards in npcs/. Solid for walking: the fence (but its gate) and the spire */
/* the models */
function spFence3(){const F=[],a=L=>{for(const q of L)F.push(q)},c='#ece8dc',g='#c8a040';
 a(box3(-20,0,-1.4,20,2.4,1.4,shade(c,-18)));for(const x of[-20,20])a(box3(x-1.8,0,-1.8,x+1.8,15,1.8,c),lat3(x,15,0,1.8,0,3.4,6,g));
 a(box3(-20,6,-.7,20,7.4,.7,c),box3(-20,11,-.7,20,12.2,.7,c));for(const x of[-10,0,10])a(grp3({x,y:9.2,rz:.785},box3(-2.6,-.4,-.5,2.6,.4,.5,g)));
 for(const [x,y] of[[-14,12.6],[-4,6.6],[7,12.6],[15,7]])a(sph3(x,y,.9,1.5,'#3e8a3a',{n:6,m:4}));return F}
function spGate3(){const F=[],a=L=>{for(const q of L)F.push(q)},c='#f0ece0',g='#d8b040';
 for(const x of[-48,48])a(box3(x-5,0,-5,x+5,4,5,shade(c,-20)),lat3(x,4,0,4,3.4,34,8,c),lat3(x,38,0,4.6,0,9,8,g),sph3(x,43,4.8,2.4,'#bfe8ff',{n:8,m:6,e:1}));
 for(let i=0;i<=12;i++){const q=i/12*Math.PI,x=-48*Math.cos(q),y=38+16*Math.sin(q);a(grp3({x,y,rz:q-Math.PI/2},box3(-4.2,-1.4,-2,4.2,1.4,2,c)));if(i%2)a(sph3(x,y+2.4,2.6,2.2,i%4===1?'#4a9a3a':'#6ac850',{n:6,m:4}))} /* the arch with leaves */
 a(sph3(0,56,2.2,3.4,'#e8c040',{n:8,m:6}),sph3(0,56,2.8,1.8,'#fff6c0',{n:6,m:4,e:1}));return F}
/* the spire in two halves, below and above the treetops' ring (its floor is SPCUT up): the lower one stands on the ground, the upper one (spTop3) is drawn up there */
const SPCUT=160;
function spTower3(){const F=[],a=L=>{for(const q of L)F.push(q)},c='#ece8e0',d='#d8d2c6',g='#d8b040';
 a(lat3(0,0,0,60,56,10,12,shade(c,-22)),lat3(0,10,0,50,46,26,12,d),lat3(0,36,0,44,40,4,12,g));
 a(lat3(0,40,0,40,33,SPCUT-40,12,c),lat3(0,100,0,42,41,4,12,g));
 for(let i=0;i<6;i++){const q=i/6*6.283+.26;for(const h of[70,130])a(grp3({ry:q},box3(-4,h,0,4,h+14,(h<100?37:33)+.4,'#7ac8ff',1)))} /* windows lit from inside */
 for(let i=0;i<8;i++){const q=i/8*6.283;a(grp3({ry:q},box3(-1.4,40,41,1.4,SPCUT,43,'#4a8a3a')),grp3({ry:q},sph3(0,50+i*13,43.5,3,'#5aa848',{n:6,m:4})))} /* vines up the walls */
 return F}
function spTop3(){const F=[],a=L=>{for(const q of L)F.push(q)},c='#ece8e0',g='#d8b040';
 a(lat3(0,0,0,38,37,5,12,g));a(lat3(0,5,0,33,30,45,12,c));a(lat3(0,46,0,34,30,10,12,g));for(let i=1;i<6;i++)a(grp3({ry:i/6*6.283},box3(-4,22,0,4,36,31.6,'#7ac8ff',1)));
 a(lat3(0,56,0,30,0,62,12,'#9a8ad8'));a(sph3(0,128,0,10,'#d8e8ff',{n:10,m:8,e:1})); /* a crystal roof and a star on top */
 for(let i=0;i<5;i++){const q=i/5*6.283;a(grp3({ry:q},grp3({x:31,y:66,rz:-.55},lat3(0,0,0,4,0,26,5,'#c8b8ff'))))}
 a(box3(-15,0,26,15,36,36,c));a(box3(-12,1,36,12,32,37.4,'#2a3a5a'));a(box3(-9.6,1,37.4,9.6,30,38.6,'#bfe0ff',1)); /* the door: a pale glow in an arch, on the ring */
 for(let i=0;i<=8;i++){const q=i/8*Math.PI;a(grp3({x:-13*Math.cos(q),y:32+7*Math.sin(q),z:37.6,rz:q-Math.PI/2},box3(-2.4,-1.2,-1.4,2.4,1.2,1.4,g)))}
 return F}
function spWorld(){if(!V3W)return;const L=[{k:'sptower',x:SPG.sx,y:SPG.sy,sh:70,mk:spTower3},{k:'spgate',x:SPG.sx,y:SPG.y1+2,mk:spGate3,sh:6},{k:'sign',x:930,y:850,lab:'DOOR: UP IN',lab2:'THE TREETOPS',sh:4}];
 for(let x=SPG.x0+20;x<=SPG.x1-20;x+=40){L.push({k:'spfn',x,y:SPG.y0,mk:spFence3,sh:0});if(Math.abs(x-SPG.sx)>SPG.gw+14)L.push({k:'spfs',x,y:SPG.y1,mk:spFence3,sh:0})}
 for(let y=SPG.y0+20;y<=SPG.y1-20;y+=40)for(const x of[SPG.x0,SPG.x1])L.push({k:'spfw',x,y,mk:spFence3,sh:0,r:1});
 for(const [x,y] of[[680,590],[1040,590],[680,860],[1040,860],[800,950],[920,950]])L.push({k:'elfl',x,y,sh:6}); /* elven lanterns */
 stand3(28,L)}
/* the ring and the words at a dungeon's door, when you're at it */
function dgDoorSign(z){const d=dgDoor();if(!d||d.z!==z)return;const o=WO[z]||[0,0] /* (a dwarf hall has no place in the world) */,t=performance.now()/1000;UP3.push({wx:o[0]+d.x,wy:o[1]+d.y,f:()=>{OX3=o[0];OY3=o[1];U3(d.x,d.y);ctx.strokeStyle='rgba(255,236,140,'+(.6+.3*Math.sin(t*5))+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(d.x,d.y,30,30*SP3,0,0,7);ctx.stroke();
  U1(d.x,d.y);tx('[E] '+d.door,d.x,d.y+28,'#ffe890',11,'center')}})}
/* the ground: a lawn inside the fence, a white flagstone path from the town up to the door, a ring round the spire's foot */
let SPGR=null;
function spGround(){if(!SPGR){const w=SPG.x1-SPG.x0+40,h=SPG.y1-SPG.y0+200,c=SPGR=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');let sd=91;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  g.fillStyle='#3e7a3a';g.fillRect(20,20,w-40,SPG.y1-SPG.y0);for(let i=0;i<900;i++){g.fillStyle=r()<.5?'#468a40':'#36702f';g.fillRect(20+r()*(w-40),20+r()*(SPG.y1-SPG.y0),2,4)}
  const px=SPG.sx-SPG.x0+20;for(let y=SPG.y1-SPG.y0-70;y<h;y+=12)for(let k=-1;k<=1;k++){const v=Math.floor(200+r()*30);g.fillStyle='rgb('+v+','+(v-4)+','+(v-14)+')';g.fillRect(px+k*16-7+(y/12%2)*4,y,14,10)}
  g.strokeStyle='#e8e2d4';g.lineWidth=14;g.beginPath();g.arc(px,SPG.sy-SPG.y0+20,SPG.sr+16,0,7);g.stroke();
  for(let i=0;i<60;i++){const a=r()*6.283,q=SPG.sr+40+r()*40;g.fillStyle=['#f0e070','#e8a0e0','#a0e0f0','#ffffff'][i%4];g.fillRect(px+Math.cos(a)*q,SPG.sy-SPG.y0+20+Math.sin(a)*q,3,3)}}
 ctx.drawImage(grArea(SPGR,'sp',grDoor),SPG.x0-20,SPG.y0-20)}
/* ---- going in: the keeper's screen (and E at the door). Floors you've opened can be climbed; cleared ones' bosses fought alone. k: which dungeon (DGN) ---- */
const spC=i=>!!(G.spc&&G.spc[i]),spU=i=>i%SPFN===0||spC(i-1);
function spGo(i,m){if(m==='spire'?!spU(i):!spC(i))return;goFight(i,m)}
const dgDoor=()=>P&&state==='town'?DGN.find(d=>P.zn===d.z&&Math.abs(P.x-d.x)<46&&Math.abs(P.y-d.y)<34):null; /* the dungeon whose door you're at */
function shopDgn(k){const D_=DGN[k];tx(D_.n.toUpperCase()+'   ·   your combat level '+cmbLv(G),W/2,86,D_.hc,12,'center');tx(D_.tip,W/2,100,'#c8d8ff',9,'center');
 SPF.slice(k*SPFN,k*SPFN+SPFN).forEach((f,n)=>{const i=k*SPFN+n,x=14+n*155,y=108,lock=!spU(i),b=T[f.boss],rc=recCmb(f.rec);card(x,y,148,346,false,lock);
  tx('FLOOR '+(n+1),x+74,y+20,lock?'#888':D_.col[n],13,'center');tx(cuiFit(f.n,140,11),x+74,y+36,lock?'#888':'#fff',11,'center');
  if(f.lv)tx('Monsters level '+f.lv,x+74,y+52,'#f88',10,'center');else tx('Combat '+rc+'+',x+74,y+52,cmbLv(G)>=rc?'#9d9':'#f88',10,'center');
  tx('3 waves, then:',x+8,y+72,'#ccc',9);wrap(f.bn||b.nm,22).forEach((l,j)=>tx(l,x+8,y+86+j*12,'#ff9a8a',10));tx((b.mir?'Your own style':SK[b.s])+', lv '+CL[f.boss],x+8,y+112,'#c8b890',9);
  tx(G.spk&&G.spk[i]?'Boss kills: '+G.spk[i]:'Not beaten yet',x+8,y+128,'#ddd',9);
  tx(spC(i)?'Clear bonus: paid':'First clear: '+Math.round(f.bonus*.3/CSLOW).toLocaleString(),x+8,y+142,spC(i)?'#aaa':'#e8c020',9);
  tx('Drops (1 in 20):',x+8,y+160,'#ffd84a',9);gemDrops(f.boss,x+142,y+146);
  BOSSDROP[f.boss].forEach((id,j)=>{const sx=x+8+(j%3)*46,sy=y+166+Math.floor(j/3)*46,got=G.log[id];inset(sx,sy,42,42);ctx.strokeStyle=got?'#ffd84a':'#3e2e1c';ctx.lineWidth=1;ctx.strokeRect(sx+.5,sy+.5,41,41);
   ctx.globalAlpha=got?1:.2;drawIcon(id,sx+3,sy+3,36);ctx.globalAlpha=1;if(!got)tx('?',sx+21,sy+27,'#888',14,'center');if(inR(sx,sy,42,42))tip=got?iTip(id):['???','Not found yet. '+b.nm.split(',')[0]+' has a 1 in 20 chance','to drop one of these each kill.']});
  btn(x+8,y+272,132,30,lock?'Locked':D_.go,()=>spGo(i,'spire'),'#2a4a6a',lock);
  btn(x+8,y+308,132,30,'Fight boss',()=>spGo(i,'sboss'),'#6a2a2a',!spC(i));
  if(lock)tx('Clear floor '+n+' first',x+74,y+266,'#f88',9,'center')})}
