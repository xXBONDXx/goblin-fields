/* the south trail (zn 16): a path through the woods from the lakeside down to the savanna */
const TRBG=document.createElement('canvas');TRBG.width=W;TRBG.height=280;const TR16=[];
(function(){const g=TRBG.getContext('2d'),pick=a=>a[Math.floor(Math.random()*a.length)],px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 ART.ground(g,W,280,'bio',800,560); /* woods green into savanna, by the biome */
 for(let y=0;y<280;y+=4)for(let x=604;x<656;x+=4){const e=x<612||x>644;if(!(e&&Math.random()<.5))px(x,y,4,4,pick(['#7d6444','#735a3a','#866c4a']))}
 const oak=(x,y)=>ART.oak(g,x,y);
 {const c=document.createElement('canvas');c.width=W;c.height=280;c.getContext('2d').drawImage(TRBG,0,0);TGRZ[16]=c} /* 3D: the ground before the trees and sign */
 const T=TR16;for(let i=0;i<400&&T.length<34;i++){const x=20+Math.random()*760,y=30+Math.random()*230;if(Math.abs(x-630)<70)continue;if(T.some(([a,b])=>Math.hypot(a-x,b-y)<52))continue;T.push([x,y])}CHOPT[16]=T.map(([x,y])=>({x:Math.round(x),y:Math.round(y)-6,k:'oak'}));
 T.sort((a,b)=>a[1]-b[1]).forEach(([x,y])=>oak(Math.round(x),Math.round(y)));
 px(676,120,4,22,'#5e3e22');px(658,104,58,28,'#3a2414');px(659,105,56,26,'#7a5634');g.font='bold 9px "Courier New",monospace';g.textAlign='center';g.fillStyle='#f8e0a0';g.fillText('LAKE ^',687,116);g.fillText('SAVANNA v',687,128)})();
function drawTrail(z){ctx.drawImage(bgz(z===17?CRBG:TRBG,z),0,0);const all=[];
 if(z===16||z===17)drawFelled(z); /* it2 (2026-12-10): every tree can be chopped: the south trail's and the coast road's too (CHOPT) */
 if(ONLINE){for(const p of PL)if(inTown(p)&&p.zn===z){all.push({y:p.y,f:()=>drawPlayer(p,true)});petFollow(p,all)}}else if(P.zn===z){all.push({y:P.y,f:()=>drawPlayer(P,true)});petFollow(P,all)}
 all.sort((a,b)=>a.y-b.y).forEach(o=>o.f());drawChop();zt(()=>tx(ZONES[z].toUpperCase(),W/2,20,'#f8e0a0',14,'center'));zt(()=>tx(z===17?'The port is south, the savanna north.':'The lakeside is north, the savanna south.',W/2,H-16,'#ff0',13,'center'))}
/* the coast road (zn 17): sandy dunes and grass between the savanna's shore and the port */
const TR17=[[90,160],[520,110],[700,230],[200,300],[560,360]];CHOPT[17]=TR17.map(([x,y])=>({x,y,k:'tree',m:'acacia'}));const CRBG=document.createElement('canvas');CRBG.width=W;CRBG.height=H; /* a whole chunk tall (it2) */
(function(){const g=CRBG.getContext('2d'),pick=a=>a[Math.floor(Math.random()*a.length)],px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4)px(x,y,4,4,ART.gcol(800+x+2,1680+y+2,ART.fbm((x+800)/110,(y+1680)/110,1)*1.25-.12+(Math.random()-.5)*.22)); /* savanna grass all the way: the beach is a thin strip at the port, like the rest of the coast (it2) */
 for(let y=0;y<H;y+=4)for(let x=268;x<332;x+=4){const e=x<276||x>320;if(!(e&&Math.random()<.5))px(x,y,4,4,pick(['#a8885a','#9a7a50','#b0905e']))}
 {const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(CRBG,0,0);TGRZ[17]=c} /* 3D: the ground before its grass, rocks, acacias and sign (it2, 2026-12-09: they all stand up) */
 for(let i=0;i<110;i++){const x=Math.random()*W,y=20+Math.random()*500;if(Math.abs(x-300)<50)continue;const C=['#7a8a3a','#8a9a40','#6a7a30'];prop(17,'grass',x+4,y,{cs:C});g.strokeStyle=pick(C);g.lineWidth=1;for(let k=0;k<5;k++){g.beginPath();g.moveTo(x+k*2,y);g.lineTo(x+k*2-3+k*1.5,y-8-Math.random()*6);g.stroke()}}
 for(const [x,y] of [[120,90],[560,200],[690,70],[40,220],[470,60],[150,420],[620,470],[720,330]]){prop(17,'rock',x+1,y+9,{s:1.7,c:'#8a8478',c2:'#a8a294'});px(x-14,y+14,30,5,'rgba(0,0,0,.2)');px(x-10,y,22,14,'#8a8478');px(x-8,y-2,18,4,'#a8a294')} /* rocks */
 for(const [x,y] of TR17)ART.acacia(g,x,y); /* acacias (3D: standing up, after the ground snapshot) */
 px(346,260,4,22,'#5e3e22');px(328,244,60,28,'#3a2414');px(329,245,58,26,'#7a5634');g.font='bold 9px "Courier New",monospace';g.textAlign='center';g.fillStyle='#f8e0a0';g.fillText('SAVANNA ^',358,256);g.fillText('PORT v',358,268)})();
/* it2 (2026-12-07): walk anywhere on the world map, across any edge and through the woods between areas (not into the sea);
   only real things stop you: buildings, the house, the pen's fence, the lake, the port's water. Roads and paths are 15% faster.
   Out in the woods you still belong to the last area you were in (your x, y just lie outside it) */
/* the Dark Oak Forest (zn 18, it2 2026-12-07): an overgrown road winds north from the North woods; the first track off it (west)
   goes to the boarded-up old shaft, the second (east) to a ruined keep. Fog thickens the deeper in you go, and the wind sways the dark
   oaks, which are drawn every frame (not into the background) for it */
const DOFR={dmine:[[930,520],[1010,540],[1090,566],[1160,560],[1200,530]],main:[[1020,860],[1000,760],[1040,680],[990,600],[930,520],[900,440],[930,360],[860,280],[800,200],[820,110],[790,-20]],
 mine:[[1000,650],[880,640],[760,612],[640,632],[520,600],[400,566]],keep:[[905,400],[1020,360],[1140,330],[1260,286],[1400,262]]};
const SHAFT={x:385,y:548},KEEPG={x:1430,y:250};
/* the old keep's outer wall, crumbling (it2, 2026-12-07): west from the keep to the road, south to the forest's edge.
   Pieces of 40 px [x, y, w, h, worn down]; the gaps are where it has fallen (you can walk through them) */
const DWALL=(()=>{const L=[];for(let i=0;i<11;i++)if(i!==3&&i!==7)L.push([1256-i*40,126,40,18,i%4===1?1:0]);
 for(let i=0;i<15;i++)if(i!==4&&i!==9&&i!==12)L.push([1532,238+i*40,18,40,i%3===2?1:0]);return L})(),
 DWGAP=[[1256-3*40,126,40,18],[1256-7*40,126,40,18],[1532,238+4*40,18,40],[1532,238+9*40,18,40],[1532,238+12*40,18,40]];
const dwHit=(x,y)=>DWALL.some(([a,b,w,h])=>x>a-6&&x<a+w+6&&y>b-4&&y<b+h+6);
const dofOK=(x,y)=>!dwHit(x,y)&&!(Math.abs(x-WST.eob.x)<20&&y>WST.eob.y-26&&y<WST.eob.y+6)&&!((x>318&&x<452&&y>446&&y<536)||(x>1296&&x<1576&&y>30&&y<238&&!(x>1404&&x<1456&&y>190))||(y<60&&x>730&&x<860));
const ROADS={0:[['e',400,330,172,104],['l',19,[400,330],[300,272],[195,216],[150,196],[70,204],[-30,206]],['l',19,[400,330],[400,0]],['l',19,[400,330],[500,272],[608,216],[650,196]],
  ['l',19,[400,330],[270,362],[190,370],[150,372]],['l',19,[400,330],[540,392],[606,440],[624,504],[712,516]],['l',19,[400,330],[400,436]],['l',19,[560,346],[680,347],[830,347]]],
 7:[['e',400,262,196,74],['l',20,[420,250],[620,214],[830,206]],['l',24,[400,330],[400,580]]],5:[['e',400,214,150,44],['l',20,[400,214],[400,580]],['l',16,[320,236],[250,262],[190,262]]],
 9:[['l',24,[400,-20],[400,580]],['e',430,330,170,70]],14:[['l',24,[400,-20],[400,120]]],
 1:[] /* the Lakeside's dirt paths are gone (it2, 2026-12-18) */,
 2:[['l',17,[206,860],[214,700],[260,560],[360,460],[520,400],[800,380],[1100,300],[1380,240],[1410,140],[1420,40],[1420,-20]]],
 18:[['l',15,...DOFR.main],['l',12,...DOFR.mine],['l',12,...DOFR.keep],['l',12,...DOFR.dmine]],3:[] /* the East plains' dirt path is gone (it2, 2026-12-18) */,
 4:[['l',17,[630,-20],[626,100],[580,190],[470,270],[380,320],[320,400],[300,470],[300,860]]],16:[['l',18,[630,-20],[630,300]]],17:[['l',32,[300,-20],[300,580]]]},ROADX=1.15;
function onRoad(z,x,y){const L=ROADS[z];if(!L)return false;for(const r of L){if(r[0]==='e'){const a=(x-r[1])/r[3],b=(y-r[2])/r[4];if(a*a+b*b<1)return true;continue}
  const w=r[1]*r[1];for(let i=3;i<r.length;i++){const [ax,ay]=r[i-1],[bx,by]=r[i],vx=bx-ax,vy=by-ay,q=vx*vx+vy*vy,t=cl(((x-ax)*vx+(y-ay)*vy)/(q||1),0,1),ex=ax+vx*t-x,ey=ay+vy*t-y;if(ex*ex+ey*ey<w)return true}}return false}
const WZ=Object.keys(WO).map(Number);
function zAt(wx,wy){for(const z of WZ){const o=WO[z];if(wx>=o[0]&&wx<o[0]+zW(z)&&wy>=o[1]&&wy<o[1]+zH(z))return z}return -1}
/* can you stand here (world x, y)? p0: where you were, in area z0's terms (the pen's gate needs it) */
const FREE=(...a)=>freeAt(...a);
function freeAt(wx,wy,ox,oy){if(wx<WX0+14||wx>WX1-14||wy<WY0+30||wy>WY1-10||ridgeBlk(wx,wy))return false;const z=zAt(wx,wy);if(z<0)return !wildBlk(wx,wy);
 const o=WO[z],x=wx-o[0],y=wy-o[1];
 if(!RGZ(z)&&ibBlkW(wx,wy))return false; /* the buildings you walk into (in the regions wildBlk asks) */
 if(z===0)return !(y<46&&(x<380||x>420))&&!inHouse(x,y)&&!stAt(x,y); /* it2 (2026-12-09): the old flat edge at y 168 was an invisible wall: now the wall and towers, and the Weapons and Armour buildings (walk in at their doors) */
 if(z===7)return true;
 if(z===5)return !(x>320&&x<480&&y<184)&&!(Math.abs(y-304)<7&&(x<383||x>427))&&!(y<310&&(Math.abs(x-20)<7||Math.abs(x-780)<7)); /* it2 (2026-12-09): the fence round the dungeon is solid; in by the road */
 if(z===2)return !penBlock(ox-o[0],oy-o[1],x,y);
 if(z===18)return dofOK(x,y);
 if(z===20||z===21)return true;
 if(z===22)return !(Math.abs(x-OCAMPF.x)<26&&Math.abs(y-OCAMPF.y)<20);
 if(RGZ(z))return !wildBlk(wx,wy)&&!(!(RCAMP[z]||{}).nf&&rcampNear(z,x,y,22)); /* (a camp with no fire there has nothing to bump into: the Ashen Cliffs' gate stands on its old spot) */
 if(z===15)return workOK(x,y);if(z===14)return forgeOK(x,y);if(z===9)return quarryOK(x,y)&&!wstBlk(9,x,y);if(z===6)return portOK(x,y)&&!wstBlk(6,x,y);if(z===1)return !lakeBlock(x,y)&&!wstBlk(1,x,y); /* wstBlk: stations moved out to the masters (town/masters.js) */
 return true}
/* a long step is taken in pieces of at most 9 px, so you can't step through a thin wall (the shops' and the bank's, it2 2026-12-09).
   Online a step is never that long, so the world moves as before */
function zoneMove(p,dx,dy,ms,dt){if(devFly(p)){if(dx||dy)flyMove(p,dx,dy,ms,dt);return} /* dev mode */const n=WO[p.zn||0]?Math.max(1,Math.ceil(ms*dt/9)):1;for(let i=0;i<n;i++)zoneMove1(p,dx,dy,ms,dt/n)}
function zoneMove1(p,dx,dy,ms,dt){if(!WO[p.zn||0])return zoneMove0(p,dx,dy,ms,dt);
 const z=p.zn||0,o=WO[z],l=Math.sqrt(dx*dx+dy*dy)||1,ox=o[0]+p.x,oy=o[1]+p.y,sp=ms*dt*(onRoad(z,p.x,p.y)?Math.max(ROADX,z===RLM?1:roadMul(ox,oy)):z!==ELZ&&marshAt(ox,oy)?MARX:z===RLM?1:roadMul(ox,oy));
 let wx=ox+dx/l*sp,wy=oy+dy/l*sp;
 const fr=z===RLM?rlFree:z===ELZ?elFree:freeAt;if(!fr(wx,wy,ox,oy)){if(fr(wx,oy,ox,oy))wy=oy;else if(fr(ox,wy,ox,oy))wx=ox;else{wx=ox;wy=oy}}
 if(z===0||z===RLM){const f=WO[0],fx=wx-f[0]-400,fy=wy-f[1]-320,fd=Math.sqrt(fx*fx+fy*fy)||1;if(fd<54){wx=f[0]+400+fx/fd*54;wy=f[1]+320+fy/fd*54}} /* round the fountain */
 const t=zAt(wx,wy);let n=z===RLM?z:guNear0(wx,wy)||eglAt(wx,wy,320)||hdIn(wx,wy,200)||dcIn(wx,wy,200)?0:t<0?vtIn(wx,wy,200)||htIn(wx,wy,200)||rmIn(wx,wy,300)||abIn(wx,wy,300)?0:z:t<43||!abIn(wx,wy,300)?t:0; /* the Vault's and the Throne's grounds and Redmesa belong to zone 0: their doors and keepers must work whichever area you walk in from */if(z!==RLM)n=elMove(z===ELZ?z:n,wx-WO[28][0],wy-WO[28][1]); /* up or down the stairs of the elven town and villages */p.zn=n;p.x=wx-WO[n][0];p.y=wy-WO[n][1]}
function zoneMove0(p,dx,dy,ms,dt){
 const l=Math.sqrt(dx*dx+dy*dy)||1,z=p.zn||0,G_=GATES.filter(g=>g[0]===z);let nx=p.x+dx/l*ms*dt,ny=p.y+dy/l*ms*dt;
 const top=z===0?168:z===1?LY0:z===5?184:z===6?BY0:z===7?196:ZTOP-10,on=(g,x,y)=>g[2]==='e'||g[2]==='w'?y>=g[3]-GM&&y<=g[4]+GM:x>=g[3]-GM&&x<=g[4]+GM; /* it2: a bit of give either side of a path */
 /* inside a long gate (the lakeside's north path through the trees) you stay on the path */
 const deep=(z===1&&p.y<LY0)||(z===0&&p.y<168)||(z===6&&p.y<BY0),deepS=(z===5&&p.y>BY1);
 let x0=BX0,x1=zW(z)-18,y0=top,y1=zH(z)-18;
 for(const g of G_){if(!on(g,nx,ny)&&!(deep&&g[2]==='n')&&!(deepS&&g[2]==='s'))continue;if(g[2]==='e')x1=zW(z)+2;else if(g[2]==='w')x0=-2;else if(g[2]==='n')y0=-2;else y1=zH(z)+2}
 if((z===10||z===SKZ)&&Math.abs(ny-SKDY)<=SKDW){if(z===10)x0=-2;else x1=zW(z)+2} /* the Stoneheart's doors */
 let x=cl(nx,x0,x1),y=cl(ny,y0,y1);if(z===10&&p.x<BX0||z===SKZ&&p.x>zW(z)-18)y=cl(y,SKDY-SKDW,SKDY+SKDW);if(z===1&&(deep||y<LY0))x=cl(x,190,230);if(z===0&&y<168)x=cl(x,380,420);if(z===5&&y>BY1)x=cl(x,380,420);if(z===6&&y<BY0)x=cl(x,284,316);if(z===16)x=cl(x,612,648);if(z===17)x=cl(x,286,314);
 if(z===0){const fx=x-400,fy=y-320,fd=Math.sqrt(fx*fx+fy*fy)||1;if(fd<54){x=400+fx/fd*54;y=320+fy/fd*54}
  /* your house is solid: walk round it to the door at the front */
  if(inHouse(x,y)){if(!inHouse(x,p.y))y=p.y;else if(!inHouse(p.x,y))x=p.x;else{x=p.x;y=p.y}}}
 else if(DHZ(z)&&!dhOK(z,x,y)){if(dhOK(z,x,p.y))y=p.y;else if(dhOK(z,p.x,y))x=p.x;else{x=p.x;y=p.y}} /* the dwarven halls */
 else if(z===MGZ){const fx=x-MGB[0],fy=y-MGB[1],fd=Math.sqrt(fx*fx+fy*fy)||1;if(fd<MGB[2]){x=MGB[0]+fx/fd*MGB[2];y=MGB[1]+fy/fd*MGB[2]}} /* round the Behemoth */
 else if(z===2&&penBlock(p.x,p.y,x,y)){if(!penBlock(p.x,p.y,x,p.y))y=p.y;else if(!penBlock(p.x,p.y,p.x,y))x=p.x;else{x=p.x;y=p.y}}
 else if(z===15&&!workOK(x,y)){if(workOK(x,p.y))y=p.y;else if(workOK(p.x,y))x=p.x;else{x=p.x;y=p.y}}
 else if(z===14&&!forgeOK(x,y)){if(forgeOK(x,p.y))y=p.y;else if(forgeOK(p.x,y))x=p.x;else{x=p.x;y=p.y}}
 else if(z===9&&!quarryOK(x,y)){if(quarryOK(x,p.y))y=p.y;else if(quarryOK(p.x,y))x=p.x;else{x=p.x;y=p.y}}
 else if(z===8&&!isleOK(x,y)){if(isleOK(x,p.y))y=p.y;else if(isleOK(p.x,y))x=p.x;else{x=p.x;y=p.y}}
 else if(z===6&&!portOK(x,y)){if(portOK(x,p.y))y=p.y;else if(portOK(p.x,y))x=p.x;else{x=p.x;y=p.y}}
 else if(z===1&&lakeBlock(x,y)){if(!lakeBlock(x,p.y))y=p.y;else if(!lakeBlock(p.x,y))x=p.x;else{x=p.x;y=p.y}}
 if(CVZ(z)){const q=cvStep(z,p.x,p.y,x,y);x=q[0];y=q[1]} /* the caverns' stone */
 p.x=x;p.y=y;if(z===10||z===SKZ)skCross(p);
 for(const g of G_){const d=g[2];
  if((d==='e'&&p.x>zW(z))||(d==='w'&&p.x<0)||(d==='n'&&p.y<0)||(d==='s'&&p.y>zH(z))){const a=WO[z],b=WO[g[1]];p.zn=g[1];p.x+=a[0]-b[0];p.y+=a[1]-b[1];return}}
}
