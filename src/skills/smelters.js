/* ===== the regions' smelters (it2, 2026-12-17, "each are seperate maby the forge has a bellows") and where their ores are mined =====
   SMLT: one smelter per region, {k: its key (BARS[..].sm), n, z, x, y} in its zone's units, found at load near its town: Icewind's cold forge at
   Snowhollow Camp, the sand people's sun kiln in Redmesa, the elves' moonlit furnace on Veylin's deck (the treetops, ELZ), the dwarves' bellows forge
   at the Ashen Cliffs' camp by the Deepforge, the Forgotten's lava crucible at Emberwatch Fort. Each smelts only its own bars, and Marcus's forge and
   your own only the old ones. Not solid, show only; smelting is your own, like mining */
const SMLT=[];
{const ring=(z,cx,cy,ok,r0)=>{for(let r=r0==null?70:r0;r<360;r+=14)for(let a=0;a<24;a++){const x=cx+dcos(a*.2618+r*.01)*r,y=cy+dsin(a*.2618+r*.01)*r;if(ok(x,y))return [x,y]}return null},
  gOk=(z)=>(x,y)=>{const o=WO[z],wx=o[0]+x,wy=o[1]+y;for(const [a,b] of [[0,0],[40,0],[-40,0],[0,30],[0,-24],[30,44],[-30,44],[0,56]])if(!freeAt(wx+a,wy+b)||((zAt(wx+a,wy+b)>=0?zAt(wx+a,wy+b):0)!==z))return false;
   if(roadD(wx,wy)<70||roadD(wx,wy+40)<70)return false; /* off the roads and through gates */
   return !NPCS.some(n=>n.z===z&&Math.hypot(n.x-x,n.y-y)<100)&&!Object.values(WST).some(s=>(s.z||15)===z&&Math.hypot(s.x-x,s.y-y)<80)&&!(TPS||[]).some(t=>t.z===z&&Math.hypot(t.x-x,t.y-y)<90)},
  put=(k,n,z,c,ok,r0)=>{const q=c&&ring(z,c[0],c[1],ok||gOk(z),r0);if(q)SMLT.push({k,n,z,x:Math.round(q[0]),y:Math.round(q[1])})},
  stl=n=>{const s=STL.find(q=>q.n===n);if(!s)return null;const z=zAt(s.x,s.y)>=0?zAt(s.x,s.y):0;return [z,[s.x-WO[z][0],s.y-WO[z][1]]]},
  at=(k,n,L,r0)=>{if(L)put(k,n,L[0],L[1],null,r0)};
 at('cold','Cold forge',stl('Snowhollow Camp'),110);
 at('sun','Sun kiln',[0,[RM.mx,RM.my]],100);
 put('moon','Moonlit furnace',ELZ,[1290,1350],(x,y)=>Math.abs(x-1390)>80&& /* the deck's left side, out of the way to Veylin's door */[[0,0],[24,0],[-24,0],[0,20],[0,-14],[0,40]].every(([a,b])=>cnFree(x+a,y+b))&&[WST.cauldron,WST.distill,WST.barrel,{x:1284,y:1268}].every(s=>Math.hypot(s.x-x,s.y-y)>62)&&!NPCS.some(n=>n.z===ELZ&&Math.hypot(n.x-x,n.y-y)<60),0);
 {const c=RCAMP[40];if(c)at('bell','Bellows forge',[40,c.f],110)}
 at('crucible','Lava crucible',stl('Emberwatch Fort'),110)}
function smltNear(){if(state!=='town'||!P)return null;for(const s of SMLT)if(s.z===P.zn&&Math.hypot(s.x-P.x,s.y+30-P.y)<72)return s;return null}
/* the furnaces: stone, a glowing mouth, a chimney, and what makes each its own */
const smFurn=(b,d,g,o)=>{const F=[].concat(box3(-24,0,-18,24,6,18,d),lat3(0,6,0,21,15,30,8,b),box3(-9,8,14,9,22,20,d),box3(-6,9,19.6,6,19,20.4,g,1),lat3(0,36,0,7,6,22,8,d),lat3(0,58,0,8.5,8.5,3,8,d));return o?F.concat(o):F};
const SMK=f=>()=>grp3({k:1.5},f()), /* half as big again: they stand among houses */
 SMM0={
 cold:()=>smFurn('#9ab8d0','#5a7890','#60c8ff',[].concat(...[[-14,-8],[12,-10],[16,8],[-16,10],[0,-14]].map(([x,z],i)=>lat3(x,36,z,3.2,0,10+i*2,5,'#e0f4ff')),sph3(0,62,0,6,'#e8f8ff',{n:8,m:5}))),
 sun:()=>[].concat(box3(-24,0,-18,24,6,18,'#9a6a3a'),dome3(6,22,30,'#d8b070',10,5),box3(-7,8,16,7,20,21,'#9a6a3a'),box3(-5,9,20.6,5,18,21.4,'#ffb030',1),
  box3(26,0,-2,29,48,1,'#6a4a2a'),lat3(27.5,48,0,0,0,0,3,'#000'),grp3({x:27.5,y:56,rx:Math.PI/2},lat3(0,-1,0,11,11,2,14,'#ffd040',{e:1})),grp3({x:27.5,y:56,rx:Math.PI/2},lat3(0,-1.4,0,13,13,1,14,'#c89020'))),
 moon:()=>smFurn('#c8d0dc','#7a8498','#a8d8ff',[].concat(grp3({y:70,rz:.5},sph3(0,0,0,6,'#eef4ff',{e:1,n:8,m:6,sx:.45})),sph3(16,8,12,4,'#a8d8ff',{e:1,n:6,m:4}),sph3(-17,8,10,3.4,'#c8b8ff',{e:1,n:6,m:4}))),
 bell:()=>smFurn('#5a5048','#3a3230','#ff6a20',[].concat(grp3({x:-34,y:10,rz:-.25},box3(-12,0,-10,12,10,10,'#7a4a2a')),grp3({x:-34,y:20,rz:-.25},box3(-13,0,-11,13,2,11,'#5a3a1e')),box3(-50,22,-1.5,-38,25,1.5,'#4a3018'),box3(-24,8,-2,-20,11,2,'#3a3230'))),
 crucible:()=>smFurn('#2a2430','#14101a','#ff4a10',[].concat(lat3(0,40,0,10,15,10,10,'#3a2a30'),lat3(0,49.5,0,13.5,13.5,1,10,'#ff6a20',{e:1}),box3(-30,0,-3,-26,20,3,'#14101a'),box3(-30,18,-3,-12,21,3,'#14101a')))},SMM=Object.fromEntries(Object.keys(SMM0).map(k=>[k,SMK(SMM0[k])]));
function smltDraw(px,py,up){if(!V3W)return;const t=performance.now()/1000,me=smltNear();
 for(const s of SMLT){if((s.z===ELZ)!==!!up)continue;const o=WO[s.z];if(!o||Math.abs(o[0]+s.x-px)+Math.abs(o[1]+s.y-py)>1500*VFR)continue;
  stand3(s.z,[{k:'sm_'+s.k,mk:SMM[s.k],x:s.x,y:s.y,sh:22,lab:s.n.toUpperCase(),lh:112,fx:(x,y)=>{const c=s.k==='cold'?'120,200,255':s.k==='moon'?'190,210,255':'255,140,50',g=ctx.createRadialGradient(x,y,4,x,y,70);
   g.addColorStop(0,'rgba('+c+','+(.22+.06*Math.sin(t*7))+')');g.addColorStop(1,'rgba('+c+',0)');ctx.fillStyle=g;ctx.fillRect(x-70,y-70,140,140);
   for(let i=0;i<3;i++){const k=(t*.4+i/3)%1;ctx.fillStyle=s.k==='cold'?'rgba(230,245,255,'+(.4*(1-k))+')':'rgba(90,80,80,'+(.35*(1-k))+')';ctx.beginPath();ctx.arc(x+dsin(i*2+t)*5,y-95*ZM-k*50*ZM,(3+k*9)*ZM,0,7);ctx.fill()}
   if(me===s)phRing(x,y)}}])}}
/* the ores' rocks: in each region's hunting area and the stretches of its country, on open ground away from camps and other rocks */
{const ORK={cold:[[25,4],[86,2]],scorch:[[29,3],[82,1],[84,1],[94,1],[44,1],[61,1],[65,1],[71,1],[73,1],[78,1]],psilver:[[28,3],[90,1],[48,1],[51,1],[55,1],[57,1],[66,1]],
  dense:[[39,3],[92,1],[47,1],[62,1],[64,1],[72,1],[79,1]],rgold:[[40,3]],thund:[[40,3]],liqm:[[68,2],[70,2],[74,2],[77,2]],obs:[[68,1],[70,1],[74,1],[77,1]]};
 for(const k in ORK)for(const [z,n] of ORK[k]){const o=WO[z];if(!o)continue;const R=ROCKS[z]||(ROCKS[z]=[]),c=RCAMP[z],
   ok=(x,y)=>x>80&&y>80&&x<zW(z)-80&&y<zH(z)-80&&[[0,0],[0,30],[24,16],[-24,16]].every(([a,b])=>freeAt(o[0]+x+a,o[1]+y+b))&&!inElfT(z,x,y)&&!(c&&rcampNear(z,x,y,260))&&!R.some(r=>Math.hypot(r.x-x,r.y-y)<200)&&!SMLT.some(s=>s.z===z&&Math.hypot(s.x-x,s.y-y)<200),
   L=[];for(let y=100;y<zH(z)-80;y+=90)for(let x=100+(y/90%2)*45;x<zW(z)-80;x+=90)if(ok(x,y))L.push([x,y]);
  for(let i=0;i<n&&L.length;i++){const [x,y]=L[Math.floor((i+.37)*L.length/n)];if(ok(x,y))R.push({z,k,x,y,dt:0,big:0})}}}
