/* everything standing in the arena, for the fight's draw list (the keep leaves its doors open) */
/* the keep in 3D (it2): stone door frames, the stairs up (a stair with an arch at the top) and the loot chest */
const kdoor3=()=>arP('kdoor')||[].concat(box3(-40,0,-7,-30,34,7,'#5a5a62'),box3(30,0,-7,40,34,7,'#5a5a62'),box3(-42,32,-8,42,40,8,'#6a6a72'),box3(-30,0,-1,30,30,1,'#0c0806'),box3(-4,36,7.6,4,44,8.4,'#8a7a50'));
const kdown3=()=>{const M=arP('kdown');if(M)return M;const F=[].concat(box3(-30,0,-24,30,1,24,'#0a0806'));for(let q=0;q<4;q++)F.push(...box3(-26,-.5,-20+q*9,26,.8-q*.15,-13+q*9,['#5a5a5e','#4a4a4e','#3a3a3e','#2a2a2e'][q]));F.push(...box3(-32,0,-26,-28,10,26,'#56565e'),...box3(28,0,-26,32,10,26,'#56565e'));return F};
const kstairs3=()=>{const M=arP('kstairs');if(M)return M;const F=[];for(let q=0;q<6;q++)F.push(...box3(-26,0,-q*7+14,26,(q+1)*6,-q*7+21,['#5a5a5e','#646468','#6e6e72','#78787c','#828286','#8c8c90'][q]));
 F.push(...box3(-32,0,-27,-26,44,21,'#4a4a52'),...box3(26,0,-27,32,44,21,'#4a4a52'),...box3(-32,40,-27,32,48,-21,'#55555d'),...box3(-26,36,-27,26,40,-24,'#0c0806'));
 for(const x of [-29,29])F.push(...box3(x-1,30,21,x+1,40,23,'#4a3018'),...sph3(x,42,22,2.2,'#ffb040',{e:1,n:5,m:3}));return F};
const kchest3=()=>arP('kchest')||[].concat(box3(-14,0,-9,14,12,9,'#6a4424'),box3(-14.5,12,-9.5,14.5,16,9.5,'#8a5e34'),box3(-15,4,-9.6,15,6,9.6,'#c8a040'),box3(-2,6,9.2,2,11,9.8,'#e8c860'));
/* the keep's maze in 3D (it2, 2026-12-09): tall stone walls in 44 px pieces, posts where they meet, torches on some walls, a flagstone floor */
const kwall3=()=>arP('kwall')||[].concat(box3(-23,0,-KWT,23,30,KWT,'#4e4e56'),box3(-23.5,30,-KWT-.6,23.5,34,KWT+.6,'#5e5e68'),box3(-23.2,10,KWT,23.2,11,KWT+.3,'#3e3e46'),box3(-23.2,21,KWT,23.2,22,KWT+.3,'#3e3e46'));
const kpost3=()=>arP('kpost')||[].concat(box3(-KWT-3,0,-KWT-3,KWT+3,38,KWT+3,'#56565e'),box3(-KWT-4,38,-KWT-4,KWT+4,42,KWT+4,'#66666e'));
const ktorch3=()=>arP('ktorch')||[].concat(box3(-1.5,16,-1.5,1.5,28,1.5,'#4a3018'),box3(-3,26,-3,3,28,3,'#3a3a40'),sph3(0,31,0,2.8,'#ffb040',{e:1,n:5,m:3}));
let KFLR=null;function kFloor(){if(KFLR)return KFLR;const c=document.createElement('canvas');c.width=c.height=KC;const g=c.getContext('2d');g.fillStyle='#2a2a2e';g.fillRect(0,0,KC,KC);
 for(let y=0;y<KC;y+=22)for(let x=-((y/22)%2)*18;x<KC;x+=36){const v=Math.floor(Math.random()*4);g.fillStyle=['#3a3a40','#36363c','#404046','#34343a'][v];g.fillRect(x+1,y+1,34,20);if(Math.random()<.25){g.fillStyle='rgba(60,80,40,.35)';g.fillRect(x+4+Math.random()*20,y+4,8,4)}}
 return KFLR=c}
const KTW=new WeakMap();function kTorches(){let L=KTW.get(KM);if(L)return L;L=[];const n=KM.n;for(let i=0;i<n*n;i++)if(!(KM.g[i]&1)&&(i*37+KM.f*11)%3===0)L.push([kcx(i),Math.floor(i/n)*KC+KWT+4]);KTW.set(KM,L);return L} /* for show: torches on the north wall of every third cell */
/* the maze's walls near the camera, as standing pieces */
function kWalls(L){const n=KM.n,cx=Math.floor(CAM3.x/KC),cy=Math.floor(CAM3.y/KC),R=4,P_=[];
 for(let y=Math.max(0,cy-R);y<=Math.min(n,cy+R);y++)for(let x=Math.max(0,cx-R);x<=Math.min(n,cx+R);x++){const i=y*n+x,X=x*KC,Y=y*KC;
  if(x<n&&(y===n||!(KM.g[i]&1)))for(let k=0;k<5;k++)L.push({x:X+22+k*44,y:Y,k:'kwall',mk:kwall3,yw:CAMYAW});
  if(y<n&&(x===n||!(KM.g[i]&8)))for(let k=0;k<5;k++)L.push({x:X,y:Y+22+k*44,k:'kwall',mk:kwall3,yw:CAMYAW+Math.PI/2});
  const open=(xx,yy,b)=>xx>=0&&yy>=0&&xx<n&&yy<n&&(KM.g[yy*n+xx]&b); /* a post where any wall meets */
  if(!(open(x-1,y-1,4)&&open(x-1,y-1,2)&&open(x,y,1)&&open(x,y,8)))L.push({x:X,y:Y,k:'kpost',mk:kpost3,yw:CAMYAW})}
 for(const [x,y] of kTorches())if(Math.abs(x-CAM3.x)<R*KC&&Math.abs(y-CAM3.y)<R*KC)L.push({x,y,k:'ktorch',mk:ktorch3,yw:CAMYAW});
 L.push({x:kcx(KM.st),y:kcy(KM.st),k:'kstairs',mk:kstairs3,yw:CAMYAW});
 if(Math.abs(kcx(KM.s0)-CAM3.x)<KC*4&&Math.abs(kcy(KM.s0)-CAM3.y)<KC*4)L.push(KM.f===1?{x:kcx(KM.s0),y:kcy(KM.s0)+KC/2-KWT-1,k:'kdoor',mk:kdoor3,yw:CAMYAW}:{x:kcx(KM.s0),y:kcy(KM.s0)+KOY,k:'kdown',mk:kdown3,yw:CAMYAW})}
/* the dark: you see near each player (more with a lit lantern), by the torches and the stairs */
function kDark(){const k=ZM*.75;DKX.globalCompositeOperation='source-over';DKX.clearRect(0,0,W,H);DKX.fillStyle='rgba(0,0,0,.88)';DKX.fillRect(-VX,0,VWD(),H);DKX.globalCompositeOperation='destination-out';
 const hole=(wx,wy,r0,r1)=>{const [x,y]=w2s(wx,wy);r0*=k;r1*=k;const g=DKX.createRadialGradient(x,y,r0,x,y,r1);g.addColorStop(0,'rgba(0,0,0,1)');g.addColorStop(1,'rgba(0,0,0,0)');DKX.fillStyle=g;DKX.fillRect(x-r1,y-r1,r1*2,r1*2)};
 for(const p of PL)if(inF(p)&&!p.away)hole(p.x,p.y,p===P?70:40,p===P?(G.lamp>0&&bagT().some(v=>v&&sBase(v)==='i:3')?340:250):150);
 for(const [x,y] of kTorches())if(Math.abs(x-CAM3.x)<900&&Math.abs(y-CAM3.y)<900)hole(x,y+20,10,150);hole(kcx(KM.st),kcy(KM.st),20,160);hole(kcx(KM.s0),kcy(KM.s0)+KOY,16,130);
 DKX.globalCompositeOperation='source-over';ctx.save();ctx.setTransform(SCL,0,0,SCL,0,0);ctx.drawImage(DKC,0,0);ctx.restore()}
function arena3(){const A=mode==='mayhem'?ARN3M:mode==='keep'?ARN3K:mode==='fone'?ARN3F:(spOn()?ARN3S[cur]:ARN3[cur])||ARN3[0],L=[];if(KG()){kWalls(L);return L}
 const kp=mode==='keep',aw=kp?W:AW,WK=arWall(A),x0=ab(0),x1=ab(1),y0=ab(2),y1=ab(3),pk=kp?1:AK;
 const ai=arI();if(ai>=0)arWalls(A,L,WK,ai); /* the dungeon's own shape */else{
 for(let x=20;x<aw;x+=40){for(const y of[y0-16,y1+14]){if(kp&&Math.abs(x-W/2)<44)continue;L.push({x,y,k:'wall:'+WK+A.c,mk:()=>wall3(WK,A.c),yw:CAMYAW})}}
 for(let y=y0+4;y<y1+10;y+=40)for(const x of[x0-14,x1+14]){if(kp&&Math.abs(y-H/2)<44)continue;L.push({x,y,k:'wall:'+WK+A.c,mk:()=>wall3(WK,A.c),yw:CAMYAW+Math.PI/2})}}
 if(!kp)arDress(A,L,x0,x1,y0,y1); /* torches, banners, corner posts */
 dchProp(L); /* what you left behind here last time (world/graves.js) */
 if(VTP)vtProps(L); /* the Vault's mirrors */
 for(const [k,x0,y0] of A.p){const [x,y]=ai>=0?arBy(x0*pk,y0*pk,k==='tree'||k==='dtree'?-30:40,ai):[x0*pk,y0*pk];L.push({x,y,k:'prop:'+k,mk:PROP3[k],yw:CAMYAW,sh:k==='tree'?12:k==='dtree'?5:0})}
 return L}
/* every monster's 3D look */
const mon3=(t,po)=>{const S=MON3[t];return S.spider?spd3(S,po):S.scorp?scp3(S,po):S.quad?qd3(S,po):S.drg?drg3(S,po):S.crab?crb3(S,po):S.serp?srp3(S,po):S.drider?drd3(S,po):hum3(S,po)};

/* where the mouse points in the world during a fight (shortened along the line from you so it stays near the arena) */
const w3z=z=>inWorld(z)||CVZ(z)||z===8||DHZ(z); /* areas drawn with the 3D camera: the world and the mines */
function mwl(){if(state==='house'&&!BUILD)return s2w(mx,my);if(state==='town'&&P&&w3z(P.zn)){const o=WO[P.zn]||[0,0];let [x,y]=s2w(mx,my+(elUp(P)?cnH(P.x,P.y)*CP3*ZM:0));if(WO[P.zn]&&!elUp(P))for(let n=0;n<6;n++){const h=hlAt(x,y);if(!h&&!n)break;[x,y]=s2w(mx,my+h*CP3*ZM)} /* the ground under the mouse may be a hillside */return [x-o[0],y-o[1]]}return [mx+CX,my+CY]}
