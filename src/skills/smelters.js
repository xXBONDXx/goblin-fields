/* ===== the regions' smelters (it2, 2026-12-17, "each are seperate maby the forge has a bellows") and where their ores are mined =====
   SMLT: one smelter per region, {k: its key (BARS[..].sm), n, z, x, y: the furnace, in its zone's units; ox, oy: its smithy's middle in the world; b: the smithy}, found at load near its town: Icewind's cold forge at
   Snowhollow Camp, the sand people's sun kiln in Redmesa, the elves' moonlit furnace on its own deck by Veylin's (the treetops, ELZ), the dwarves' bellows forge
   at the Ashen Cliffs' camp by the Deepforge, the Forgotten's lava crucible at Emberwatch Fort. Each smelts only its own bars, and Marcus's forge and
   your own only the old ones. The smithy's walls are solid (the online world, like the inns'); smelting is your own, like mining */
var SMLT=[]; /* (var: treeOK asks it while the trees are first made, before this file) */
/* it2 (2026-12-17, "most of those forges u put right on top of shit try and giv each its own building in each town"): each smelter stands in a
   smithy of its own, a building you walk into (3d/buildings.js, like the inns: its own coordinates from its middle, the door to the south).
   Found at load on clear ground near its town: off the roads, houses, stalls, trees, stones, carts and people, with room in front of the door */
const SMB=[124,92],RMSM=[312,128],SMBK={cold:1,sun:1,moon:1,bell:1.1,crucible:1}; /* the box; how big each furnace is drawn inside */
{const W2=SMB[0]/2,D2=SMB[1]/2,
  /* what the towns stand about (houses, walls, keeps, racks, braziers...): none by it, nor in the way out of its door. m: how far each reaches */
  sp=(wx,wy)=>{for(const q of STL){if(Math.abs(q.x-wx)>1200||Math.abs(q.y-wy)>1200)continue;for(const o of q.P){const m=o.hw?Math.max(o.hw,o.hd)+30:o.k==='keep'||o.rw==='keep'?150:/^(tw|gate|h|hearth|pad|cart|rw)$/.test(o.k)?70:36;
    if(o.x>wx-W2-m&&o.x<wx+W2+m&&o.y>wy-D2-m&&o.y<wy+D2+100+m)return true}}return false},
  near=(wx,wy,up)=>{for(const t of TPS){const q=WO[t.z];if(q&&Math.abs(q[0]+t.x-wx)<W2+130&&Math.abs(q[1]+t.y+(t.pad?44:0)-wy)<D2+150)return true}
   for(const v of VSTOP)if(Math.abs(v.wx-wx)<W2+90&&Math.abs(v.wy-wy)<D2+90)return true;
   for(const n of NPCS){const q=WO[n.z||0];if(q&&n.id!=='wt'&&(n.z===ELZ)===!!up&&Math.abs(q[0]+n.x-wx)<W2+70&&q[1]+n.y>wy-D2-70&&q[1]+n.y<wy+D2+150)return true}
   for(const k in WST){const s=WST[k],q=WO[s.z||15];if(q&&(s.z===ELZ)===!!up&&Math.abs(q[0]+s.x-wx)<W2+60&&Math.abs(q[1]+s.y-wy)<D2+60)return true}
   for(const b of IB){if(!!b.up!==!!up)continue;const [x,y]=ibW(b,(b.x0+b.x1)/2,(b.y0+b.y1)/2);if(Math.abs(x-wx)<W2+(b.x1-b.x0)/2+60&&Math.abs(y-wy)<D2+(b.y1-b.y0)/2+60)return true}
   for(const s of SMLT)if(Math.abs(s.ox-wx)<SMB[0]+60&&Math.abs(s.oy-wy)<SMB[1]+60)return true;return false},
  things=(z,wx,wy)=>{const o=WO[z];let t=false;forNear(wx,wy,300,f=>{if(Math.abs(f[0]-wx)<W2+30&&f[1]+20>wy-D2-30&&f[1]+20<wy+D2+130)t=true});if(t)return true; /* no tree in it or before its door */
   for(const [g,q] of [[HTG,[0,0]],[VTG,[0,0]],[DFG,WO[40]]])if(wx+W2+120>q[0]+g.x0&&wx-W2-120<q[0]+g.x1&&wy+D2+150>q[1]+g.y0&&wy-D2-120<q[1]+g.y1)return true; /* nor by a dungeon's grounds */
   return [].concat(ROCKS[z]||[],(CHOPT[z]||[]).map(t=>({x:t.x,y:t.y+26})),GSP[z]||[],HUNT.filter(h=>h[0]===z).map(h=>({x:h[2],y:h[3]}))).some(q=>Math.abs(o[0]+q.x-wx)<W2+40&&Math.abs(o[1]+q.y-wy)<D2+40)},
  gOk=z=>(wx,wy)=>{for(let i=0;i<=10;i++)for(let j=0;j<=8;j++){const x=wx-W2-40+(SMB[0]+80)*i/10,y=wy-D2-40+(SMB[1]+80)*j/8,q=zAt(x,y);
    if(!freeAt(x,y)||(q>=0?q:0)!==z||gSm(x,y,1)>.25||roadD(x,y)<34)return false}
   for(let u=-40;u<=40;u+=20)for(let v=D2+8;v<=D2+90;v+=16){const x=wx+u,y=wy+v;if(!freeAt(x,y)||gSm(x,y,1)>.25||ibBlkW(x,y))return false} /* room before the door */
   return !near(wx,wy)&&!sp(wx,wy)&&!things(z,wx,wy)},
  uOk=(wx,wy)=>{const o=WO[28];for(let i=0;i<=8;i++)for(let j=0;j<=6;j++){const x=wx-W2-14+(SMB[0]+28)*i/8-o[0],y=wy-D2-14+(SMB[1]+28)*j/6-o[1];if(elDk(x,y,6)<0||elSt(x,y)||!cnFree(x,y))return false}
   for(let u=-30;u<=30;u+=15)for(let v=D2+6;v<=D2+50;v+=11)if(!cnFree(wx+u-o[0],wy+v-o[1]))return false;return !near(wx,wy,1)},
  put=(k,n,z,cx,cy,ok,r0,up)=>{for(let r=r0;r<900;r+=16)for(let a=0;a<32;a++){const x=Math.round(cx+dcos(a*.19635+r*.013)*r),y=Math.round(cy+dsin(a*.19635+r*.013)*r*.8);if(!ok(x,y))continue;
    const fx=k==='bell'?12:0,o=WO[z];SMLT.push({k,n,z,ox:x,oy:y,up:!!up,x:x+fx-o[0],y:y-24-o[1]});return}},
  stl=n=>{const s=STL.find(q=>q.n===n);if(!s)return null;const z=zAt(s.x,s.y)>=0?zAt(s.x,s.y):0;return [z,s.x,s.y]};
 {const L=stl('Snowhollow Camp');if(L)put('cold','Cold forge',L[0],L[1],L[2],gOk(L[0]),150)}
 /* the other three on plots picked by hand (the towns are full): Redmesa keeps one clear for it (world/redmesa.js), the fort's is inside its walls west
    of the keep, the dwarves' east of their camp. Trees keep off them and their doorsteps (treeOK), so the trees made so far are made again */
 const hand=(k,n,z,x,y)=>put(k,n,z,x,y,()=>true,0);
 hand('sun','Sun kiln',0,RM.x+RMSM[0],RM.y+RMSM[1]);
 {const S=STL.find(q=>q.n==='Emberwatch Fort');if(S)hand('crucible','Lava crucible',0,S.x-215,S.y-40)}
 {const h=DH[3];SMLT.push({k:'bell',n:'Bellows forge',z:h.z,ox:-1e9,oy:-1e9,x:h.sm[0],y:h.sm[1],dh:1})} /* the dwarves': down in their camp's hall (world/dwarf-halls.js), not a building of its own */
 {const o=WO[28],q=ELD[7];put('moon','Moonlit furnace',ELZ,o[0]+q[0],o[1]+q[1]-12,uOk,0,1)} /* the elves': up in the trees, on a deck of its own south of Veylin's (world/treetops.js) */
 FB.clear();
 /* the buildings: in IB, the list every walk-in building is in (walls, seeing in, floors); the furnace is furniture at the back */
 for(const s of SMLT){if(s.dh)continue;const w=W2,d=D2,fx=s.k==='bell'?12:0,K=SMBK[s.k],b={id:'sm'+s.k,smt:s.k,z:s.z,up:s.up,ox:s.ox,oy:s.oy,r:0,x0:-w,y0:-d,x1:w,y1:d,dx:0,dw:30,h:44,T:4,lab:s.n.toUpperCase(),lh:66,ly:0,ch:fx,chz:-24,
   so:[[fx-31*K-(s.k==='bell'?28:0),-d,fx+31*K,-24+22*K],[w-30,-d,w,-d+30],[-w,-d,-w+28,-d+30]]};b.ly=d;b.blk=[-w-6,-d-6,w+6,d+3];IB.push(b);IBI[b.id]=b;s.b=b}
 IBM_=new Float64Array(IB.flatMap(b=>ibW(b,(b.x0+b.x1)/2,(b.y0+b.y1)/2)));
 for(const z in PROPS)if(WO[z])PROPS[z]=PROPS[z].filter(q=>!SMLT.some(s=>{if(s.up||s.dh)return false;const [x,y]=ibL(s.b,WO[z][0]+q.x,WO[z][1]+q.y);return x>s.b.x0-14&&x<s.b.x1+14&&y>s.b.y0-40&&y<s.b.y1+12}))}
function smltNear(){if(state!=='town'||!P)return null;for(const s of SMLT)if(s.z===P.zn&&Math.hypot(s.x-P.x,s.y+30-P.y)<72)return s;return null}
/* the furnaces: stone, a glowing mouth, a chimney, and what makes each its own */
const smFurn=(b,d,g,o)=>{const F=[].concat(box3(-24,0,-18,24,6,18,d),lat3(0,6,0,21,15,30,8,b),box3(-9,8,14,9,22,20,d),box3(-6,9,19.6,6,19,20.4,g,1),lat3(0,36,0,7,6,22,8,d),lat3(0,58,0,8.5,8.5,3,8,d));return o?F.concat(o):F};
const SMM0={
 cold:()=>smFurn('#9ab8d0','#5a7890','#60c8ff',[].concat(...[[-14,-8],[12,-10],[16,8],[-16,10],[0,-14]].map(([x,z],i)=>lat3(x,36,z,3.2,0,10+i*2,5,'#e0f4ff')),sph3(0,62,0,6,'#e8f8ff',{n:8,m:5}))),
 sun:()=>[].concat(box3(-24,0,-18,24,6,18,'#9a6a3a'),dome3(6,22,30,'#d8b070',10,5),box3(-7,8,16,7,20,21,'#9a6a3a'),box3(-5,9,20.6,5,18,21.4,'#ffb030',1),
  box3(26,0,-2,29,48,1,'#6a4a2a'),lat3(27.5,48,0,0,0,0,3,'#000'),grp3({x:27.5,y:56,rx:Math.PI/2},lat3(0,-1,0,11,11,2,14,'#ffd040',{e:1})),grp3({x:27.5,y:56,rx:Math.PI/2},lat3(0,-1.4,0,13,13,1,14,'#c89020'))),
 moon:()=>smFurn('#c8d0dc','#7a8498','#a8d8ff',[].concat(grp3({y:70,rz:.5},sph3(0,0,0,6,'#eef4ff',{e:1,n:8,m:6,sx:.45})),sph3(16,8,12,4,'#a8d8ff',{e:1,n:6,m:4}),sph3(-17,8,10,3.4,'#c8b8ff',{e:1,n:6,m:4}))),
 bell:()=>smFurn('#5a5048','#3a3230','#ff6a20',[].concat(grp3({x:-34,y:10,rz:-.25},box3(-12,0,-10,12,10,10,'#7a4a2a')),grp3({x:-34,y:20,rz:-.25},box3(-13,0,-11,13,2,11,'#5a3a1e')),box3(-50,22,-1.5,-38,25,1.5,'#4a3018'),box3(-24,8,-2,-20,11,2,'#3a3230'))),
 crucible:()=>smFurn('#2a2430','#14101a','#ff4a10',[].concat(lat3(0,40,0,10,15,10,10,'#3a2a30'),lat3(0,49.5,0,13.5,13.5,1,10,'#ff6a20',{e:1}),box3(-30,0,-3,-26,20,3,'#14101a'),box3(-30,18,-3,-12,21,3,'#14101a')))};
/* the smithies' looks (3d/buildings.js reads these by the building's id): walls, roof and floor in each town's style, tools on the back wall,
   the furnace at the back (half again as big as before was too big for a room: SMBK), a barrel and a crate of tools in the corners, lights */
{const st=(wall,beam,roof,door,base,pl,rug)=>({wall,beam,door,frame:'#2e1c10',base,trim:beam,roof,pl,rug}),SP=['#8a8478','#7e786c','#948e82','#84806f'];
 Object.assign(IBS,{smcold:st('#d4dce4','#4a5a6a','#eef4fa','#5a6a7a','#8a949e',SP,['#3a5a7a','#d8ecf8']),smsun:st('#dcb47e','#8a5a2a','#b8502a','#8a4a24','#b08a5a',['#c89a68','#bc8e5c','#d0a474','#c29462'],['#b8502a','#f0d89a']),
  smmoon:st('#e4e8f0','#5a6a8a','#4a5a9a','#5a3a7a','#9aa2b4',SP,['#3a4a8a','#c8d8ff']),smbell:st('#8a8078','#3a2a1e','#5a4a3a','#4a3020','#5a524a',SP,['#5a3a8a','#c89a4a']),
  smcrucible:st('#4a4046','#1e1618','#2a2226','#4a2a20','#2a2428',['#4a3a34','#42342e','#52403a','#463832'],['#6a1a1a','#8a6a3a'])});
 for(const s of SMLT){const id='sm'+s.k,fx=s.k==='bell'?12:0,K=SMBK[s.k];IBM['smf_'+s.k]=()=>grp3({k:K},SMM0[s.k]());
  IBDEC[id]=q=>{const z=q.zi;for(const x of [-44,-34,-24]){q.i('n',x-.8,18,z+.6,x+.8,34,z+1.6,'#4a2e1a');q.i('n',x-3,30,z+.6,x+3,35,z+2.6,'#6a6a72')} /* hammers on the back wall, tongs, a shelf of moulds */
   for(const x of [26,34]){q.i('n',x-.6,16,z+.6,x+.6,34,z+1.4,'#3a3a40');q.i('n',x-2,14,z+.6,x+2,16,z+1.6,'#3a3a40')}q.i('n',38,24,z,56,25.4,z+6,q.st.trim);for(let k=0;k<3;k++)q.i('n',40+k*6,25.4,z+1,44+k*6,28,z+5,'#8a8478')};
  IBP[id]=[['smf_'+s.k,fx,-24],['crateX',46,-30]].concat(s.k==='bell'?[]:[['bsw',-47,-31]]);IBL[id]=[[fx,-10,24],[0,16,36]]}}
function smltDraw(px,py,up){if(!V3W)return;const t=performance.now()/1000,me=smltNear();
 for(const s of SMLT){if(s.dh||s.up!==!!up)continue;if(Math.abs(s.ox-px)+Math.abs(s.oy-py)>1500*VFR)continue;const b=s.b,open=(b.cut||0)>.5,hot=s.k==='cold'?'120,200,255':s.k==='moon'?'190,210,255':'255,140,50';
  stand3(s.z,[{k:'none',mk:()=>[],x:s.x,y:s.y,sh:0,fx:(x,y)=>{if(open){const g=ctx.createRadialGradient(x,y,4,x,y,60*ZM);g.addColorStop(0,'rgba('+hot+','+(.22+.06*Math.sin(t*7))+')');g.addColorStop(1,'rgba('+hot+',0)');ctx.fillStyle=g;ctx.fillRect(x-60*ZM,y-60*ZM,120*ZM,120*ZM);if(me===s)phRing(x,y+30*ZM)}
   for(let i=0;i<3;i++){const k=(t*.4+i/3)%1;ctx.fillStyle=s.k==='cold'?'rgba(230,245,255,'+(.4*(1-k))+')':'rgba(90,80,80,'+(.35*(1-k))+')';ctx.beginPath();ctx.arc(x+dsin(i*2+t)*5,y-96*ZM-k*50*ZM,(3+k*9)*ZM,0,7);ctx.fill()}}}])}} /* smoke from the chimney, over the furnace */
/* the ores' rocks: in each region's hunting area and the stretches of its country, on open ground away from camps and other rocks */
{const ORK={cold:[[25,4],[86,2]],scorch:[[29,3],[82,1],[84,1],[94,1],[44,1],[61,1],[65,1],[71,1],[73,1],[78,1]],psilver:[[28,3],[90,1],[48,1],[51,1],[55,1],[57,1],[66,1]],
  dense:[[39,3],[92,1],[47,1],[62,1],[64,1],[72,1],[79,1]],rgold:[[40,3]],thund:[[40,3]],liqm:[[68,2],[70,2],[74,2],[77,2]],obs:[[68,1],[70,1],[74,1],[77,1]]};
 for(const k in ORK)for(const [z,n] of ORK[k]){const o=WO[z];if(!o)continue;const R=ROCKS[z]||(ROCKS[z]=[]),c=RCAMP[z],
   ok=(x,y)=>x>80&&y>80&&x<zW(z)-80&&y<zH(z)-80&&[[0,0],[0,30],[24,16],[-24,16]].every(([a,b])=>freeAt(o[0]+x+a,o[1]+y+b))&&!inElfT(z,x,y)&&!(c&&rcampNear(z,x,y,260))&&!R.some(r=>Math.hypot(r.x-x,r.y-y)<200)&&!SMLT.some(s=>s.z===z&&Math.hypot(s.x-x,s.y-y)<200),
   L=[];for(let y=100;y<zH(z)-80;y+=90)for(let x=100+(y/90%2)*45;x<zW(z)-80;x+=90)if(ok(x,y))L.push([x,y]);
  for(let i=0;i<n&&L.length;i++){const [x,y]=L[Math.floor((i+.37)*L.length/n)];if(ok(x,y))R.push({z,k,x,y,dt:0,big:0})}}}
