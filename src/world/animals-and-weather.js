/* the sheep pen, in the North woods (zn 2; it2, 2026-12-07): four sheep, each with wool to shear every 30 s */
/* you walk in and out through the gate in the middle of the bottom fence (it2, 2026-12-07), never through the fence itself */
const PEN=[370,600,170,110],PGW=40,inPen=(x,y)=>x>PEN[0]-6&&x<PEN[0]+PEN[2]+6&&y>PEN[1]+4&&y<PEN[1]+PEN[3]+6,
 penGate=x=>x>PEN[0]+PEN[2]/2-PGW/2+6&&x<PEN[0]+PEN[2]/2+PGW/2-6,
 penBlock=(ox,oy,x,y)=>inPen(ox,oy)!==inPen(x,y)&&!(penGate(ox)&&penGate(x)&&oy>PEN[1]+PEN[3]-30&&y>PEN[1]+PEN[3]-30),SHEEP=[0,1,2,3].map(i=>({x:PEN[0]+30+i*36,y:PEN[1]+40+(i%2)*40,w:1,rt:0,tx:0,ty:0,f:1}));
const HBG=[];
/* the goblin camp's tents and fire (it2, 2026-12-08) */
const GCAMP=[{x:270,y:300},{x:545,y:285},{x:410,y:505},{x:150,y:420},{x:650,y:520}],GFIRE={x:405,y:385};
const OCAMP=[{x:470,y:380},{x:730,y:390},{x:600,y:580}],OCAMPF={x:600,y:470}; /* the orc lands' camp (it2, 2026-12-08) */
(function(){
 for(const z of [2,3,4,20,21,22]){const W=zW(z),H=zH(z);
  const cv_=document.createElement('canvas');cv_.width=W;cv_.height=H;HBG[z]=cv_;
  const g=cv_.getContext('2d'),pick=a=>a[Math.floor(Math.random()*a.length)],px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
  const GRS={2:['#3f7a2c','#437e30','#3b742a','#46822f'],3:['#7a9a3a','#82a240','#76963a','#8aa848'],4:['#9aa848','#a2ae50','#94a244','#a8b458'],20:['#3f7a2c','#437e30','#3b742a','#46822f'],21:['#7a9a3a','#82a240','#76963a','#8aa848'],22:['#7a7a4a','#828250','#767644','#8a8a58']}[z];
  const PAT={2:['#5a9a40','#2f6a22'],3:['#94b04a','#6a8a32'],4:['#b4bc60','#86963a'],20:['#5a9a40','#2f6a22'],21:['#94b04a','#6a8a32'],22:['#9a9a68','#5a5a38']}[z];
  {const RMP={2:['#2c5e20','#336a24','#3a7428','#41802d','#4a8a33','#559a3c'],3:['#66862e','#708f34','#7a9a3a','#84a442','#90ae4a','#9cba56'],4:['#8a9a40','#94a244','#9eac4c','#a8b458','#b4bc62','#c2c470']}[z],O=WO[z];
   ART.ground(g,W,H,'bio',O[0],O[1])}
  /* the dirt path in from the lakeside */
  const PTS={2:[[206,H+20],[214,700],[260,560],[360,460],[520,400],[800,380],[1100,300],[1380,240],[1410,140],[1420,40],[1420,-20]],3:[[-20,498],[120,492],[240,450],[360,390],[560,350],[900,420],[1200,360],[1450,300]],4:[[630,-20],[626,100],[580,190],[470,270],[380,320],[320,400],[300,470],[300,H+20]],
   20:[[280,-20],[300,120],[420,240],[640,300],[900,330],[1100,320],[1340,300]],21:[[-20,300],[200,330],[400,370],[420,200],[330,60],[300,-20]],22:[[1220,520],[1000,500],[800,470],[600,470],[420,420],[260,330]]}[z];
  const pc=document.createElement('canvas');pc.width=W;pc.height=H;const pq=pc.getContext('2d');
  pq.strokeStyle='#000';pq.lineCap=pq.lineJoin='round';pq.lineWidth=34;if(z!==20&&z!==3){pq.beginPath();PTS.forEach(([x,y],i)=>i?pq.lineTo(x,y):pq.moveTo(x,y));pq.stroke()} /* it2: no paths in the woodlands, nor across the East plains (2026-12-18) */if(z===21){pq.beginPath();pq.ellipse(400,370,150,110,0,0,7);pq.fill()}if(z===22){pq.beginPath();pq.ellipse(OCAMPF.x,OCAMPF.y,170,120,0,0,7);pq.fill()} /* the camp's trampled clearing */
  const pm=pq.getImageData(0,0,W,H).data,onPath=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&pm[((y|0)*W+(x|0))*4+3]>0;
  const DIRT=z===4?['#8a7048','#80683f','#947a50']:['#7d6444','#735a3a','#866c4a'];
  ART.path(g,W,H,onPath,z===4?['#6e5838','#7a6240','#8a7048','#947a50','#a08658']:null,0,0);
  const spots=HUNT.filter(h=>h[0]===z).map(h=>[h[2],h[3]]),used=[];
  for(const q of GSP[z]||[])used.push([q.x,q.y-10,30]);if(z===21)for(const q of GCAMP)used.push([q.x,q.y,60]);if(z===22)for(const q of OCAMP)used.push([q.x,q.y,60]);if(z===2)for(let y=PEN[1]-50;y<=PEN[1]+PEN[3]+60;y+=24)for(let x=PEN[0]-20;x<=PEN[0]+PEN[2]+20;x+=24)used.push([x,y,20]);
  const bad=(x,y,r)=>onPath(x,y)||onPath(x,y+r)||spots.some(([u,v])=>Math.hypot(u-x,v-y)<40+r)||used.some(([u,v,q])=>Math.hypot(u-x,v-y)<q+r)||y<36||y>(z===4?H-80:H-20);
  const place=(r,n,fn,keep)=>{n*=3;let k=0;for(let i=0;i<n*12&&k<n;i++){const x=8+Math.random()*(W-16),y=8+Math.random()*(H-16);if(!bad(x,y,r)){fn(Math.round(x),Math.round(y));if(keep)used.push([x,y,r]);k++}}};
  /* small things on the ground */
  const blades=()=>place(2,240,(x,y)=>{const c=pick(z===4?['#7a9a38','#c8c070','#6a8a30']:['#2e6a22','#5ea040','#4e8a32']);px(x,y,1,4,c);px(x+2,y-1,1,5,c);px(x+4,y+1,1,3,c)});
  if(z!==4)blades();
  {const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(cv_,0,0);TGRZ[z]=c} /* 3D: the ground before the props below (they stand up as models) */
  if(z===4){blades();place(3,22,(x,y)=>prop(z,'grass',x+2,y+2,{s:.6,cs:['#9aae48','#c8c070','#7a9a38']}))} /* the savanna (it2, 2026-12-09: all 3D): its little grass blades stand up as small tufts in 3D */
  place(7,z===2?14:z===3?10:12,(x,y)=>{prop(z,'rock',x+6,y+4);px(x-2,y+6,16,3,'rgba(0,0,0,.25)');px(x,y,12,7,'#8a8a8a');px(x+2,y-2,8,3,'#9a9a9a');px(x+2,y-2,5,1,'#b8b8b8');px(x+8,y+3,3,3,'#6a6a6a')},1);
  if(z===2||z===20){
   place(4,40,(x,y)=>{const c=pick(['#e84848','#f0d040','#ffffff']);prop(z,'flower',x+1,y+5,{c});px(x,y,3,3,c);px(x+1,y+3,1,3,'#2e6a22')});
   place(5,10,(x,y)=>{prop(z,'shroom',x+1,y+7);px(x,y+4,2,4,'#e8e0d0');px(x-3,y,8,4,'#c83030');px(x-1,y+1,2,1,'#fff');px(x+3,y+2,1,1,'#fff')});
   place(9,16,(x,y)=>{prop(z,'fern',x,y);g.fillStyle='#2e7a2a';for(let k=0;k<5;k++){g.beginPath();g.ellipse(x+(k-2)*4,y-4,3,9,(k-2)*.35,0,7);g.fill()}},1);
  }else if(z===3||z===21||z===22){
   if(z===22)place(9,30,(x,y)=>{prop(z,'rock',x+6,y+4,{c:'#7a7468',c2:'#5a564e'});px(x-2,y+6,16,3,'rgba(0,0,0,.25)');px(x,y,12,7,'#7a7468');px(x+2,y-2,8,3,'#8a847a');px(x+8,y+3,3,3,'#5a564e')},1); /* the orc lands: rocky */
   if(z===21||z===22)place(6,30,(x,y)=>{prop(z,'bones',x+4,y+1);px(x,y,8,3,'#e8e0cc');px(x+2,y-2,3,7,'#e8e0cc')}); /* old bones round the camp */
   place(10,22,(x,y)=>{prop(z,'grass',x,y,{cs:['#a8c058','#6a8a32','#c8d878']});for(let k=0;k<9;k++)px(x-8+k*2,y-6-Math.random()*8,1,8+Math.random()*6,pick(['#a8c058','#6a8a32','#c8d878']))},1);
   place(10,8,(x,y)=>{prop(z,'bush',x,y+4);px(x-12,y+7,26,4,'rgba(0,0,0,.25)');g.fillStyle='#4a7a28';g.beginPath();g.arc(x-5,y,9,0,7);g.arc(x+6,y+1,8,0,7);g.fill();g.fillStyle='#5e9a34';g.beginPath();g.arc(x-6,y-3,5,0,7);g.fill()},1);
  }else{
   place(12,8,(x,y)=>{prop(z,'mound',x,y+13);px(x-10,y+12,24,4,'rgba(0,0,0,.25)');g.fillStyle='#a87848';g.beginPath();g.moveTo(x-9,y+14);g.lineTo(x-3,y-14);g.lineTo(x+4,y-10);g.lineTo(x+10,y+14);g.fill();px(x-2,y-8,3,14,'#c89868')},1);
   place(8,26,(x,y)=>{prop(z,'grass',x,y,{cs:['#a8b858','#c8c878','#88a040']});for(let k=0;k<7;k++)px(x-6+k*2,y-5-Math.random()*7,1,7+Math.random()*5,pick(['#a8b858','#c8c878','#88a040']))});
  }
  /* trees */
  const oak=(x,y,c1,c2,c3)=>ART.oak(g,x,y,c1==='#3a6a22'?1:null);
  const pine=(x,y)=>ART.pine(g,x,y);
  const acacia=(x,y)=>{px(x-26,y+22,56,7,'rgba(0,0,0,.22)');g.strokeStyle='#5a3d22';g.lineWidth=5;g.beginPath();g.moveTo(x,y+26);g.lineTo(x,y);g.lineTo(x-12,y-18);g.moveTo(x,y);g.lineTo(x+14,y-16);g.stroke();
   g.fillStyle='#4a6a22';g.beginPath();g.ellipse(x,y-22,40,10,0,0,7);g.fill();g.fillStyle='#5e8a2a';g.beginPath();g.ellipse(x-4,y-25,30,6,0,0,7);g.fill()};
  const T_=[];const tries=z===2?120:z===20?95:z===21?12:z===22?16:z===3?30:27;
  for(let i=0;i<tries*15&&T_.length<tries;i++){const x=10+Math.random()*(W-20),y=40+Math.random()*(H-60);if(!bad(x,y,24)){T_.push([x,y]);used.push([x,y,26])}}
  T_.sort((a,b)=>a[1]-b[1]);CHOPT[z]=T_.map(([x,y],i)=>({x:Math.round(x),y:Math.round(y),k:z===4||((z===2||z===20)&&i%2)?'tree':'oak'}));
  tcap(g,z,T_);T_.forEach(([x,y],i)=>z===4?ART.acacia(g,x,y):(z===2||z===20)&&i%2?pine(x,y):oak(x,y,z===3?'#3a6a22':'#24601e',z===3?'#4a7a28':'#2e7426',z===3?'#5a8a30':'#3c8a30'));
  /* the savanna's south edge: sand, the sea, and the port just in view where the path meets the water */
  if(z===4){ /* a signpost where the road leaves for the port (the shore and its river went, 2026-12-07) */
   px(324,H-86,4,22,'#5e3e22');px(300,H-96,54,15,'#3a2414');px(301,H-95,52,13,'#7a5634');g.font='bold 9px "Courier New",monospace';g.textAlign='center';g.fillStyle='#000';g.fillText('v PORT',328,H-85);g.fillStyle='#f8e0a0';g.fillText('v PORT',327,H-86);
  }
  /* the way back */
  const sg={2:[230,H-60,'v LAKE'],3:[24,524,'< LAKE'],4:[670,40,'^ LAKE'],20:[310,30,'^ FORGE'],21:[30,250,'< TOWN'],22:[1130,460,'DARK OAK >']}[z];
  px(sg[0]+22,sg[1]+10,4,22,'#5e3e22');px(sg[0],sg[1],52,15,'#3a2414');px(sg[0]+1,sg[1]+1,50,13,'#7a5634');
  g.font='bold 9px "Courier New",monospace';g.textAlign='center';g.fillStyle='#000';g.fillText(sg[2],sg[0]+27,sg[1]+11);g.fillStyle='#f8e0a0';g.fillText(sg[2],sg[0]+26,sg[1]+10);
 }
})();
/* an animal: a little four-legged sprite with the bits that make it what it is */
/* the old shaft's monsters: a hunched ghoul, a floating wraith, a big cave troll with a club */
function shaftMon(k,t,fl,c,dk,lt,mv,st){const W_='#fff';
 if(k==='ent'){const sw=Math.sin(t*1.6)*.06,s=1.5;ctx.scale(s,s);ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,14,13,4,0,0,7);ctx.fill();
  ctx.fillStyle=fl?W_:'#3a2a16';ctx.fillRect(-7,6,5,8-(mv&&st?2:0));ctx.fillRect(2,6,5,8-(mv&&!st?2:0));ctx.fillRect(-10,12,6,2);ctx.fillRect(4,12,6,2); /* root feet */
  ctx.fillStyle=fl?W_:c;ctx.fillRect(-7,-14,14,22);ctx.fillStyle=fl?W_:'#5e4a30';ctx.fillRect(-5,-12,3,18);ctx.fillRect(2,-8,2,12); /* bark */
  ctx.save();ctx.rotate(sw);ctx.fillStyle=fl?W_:'#3a2a16';ctx.fillRect(-15,-10,8,3);ctx.fillRect(-17,-16,3,8);ctx.fillRect(7,-12,9,3);ctx.fillRect(14,-20,3,10); /* branch arms */
  ctx.fillStyle=fl?W_:'#1e3a1a';ctx.beginPath();ctx.arc(0,-22,13,0,7);ctx.arc(-9,-17,8,0,7);ctx.arc(9,-18,8,0,7);ctx.fill();ctx.fillStyle=fl?W_:'#2c4e24';ctx.beginPath();ctx.arc(-3,-26,7,0,7);ctx.arc(5,-23,5,0,7);ctx.fill();
  ctx.fillStyle=fl?W_:'#24481e';ctx.beginPath();ctx.arc(-17,-17,3,0,7);ctx.arc(15,-21,3,0,7);ctx.fill();ctx.restore();
  ctx.fillStyle='#1a1008';ctx.fillRect(-4,-8,8,2);if(!fl){ctx.fillStyle='#9aff6a';ctx.fillRect(-4,-6,2,2);ctx.fillRect(2,-6,2,2)}return}
 if(k==='wraith'){const b=Math.sin(t*3)*3;ctx.globalAlpha=.85;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(0,14,11,3,0,0,7);ctx.fill();
  ctx.fillStyle=fl?W_:dk;ctx.beginPath();ctx.moveTo(-11,-16+b);ctx.quadraticCurveTo(0,-30+b,11,-16+b);ctx.lineTo(13,8+b);for(let i=0;i<5;i++)ctx.lineTo(10-i*5,(i%2?4:10)+b);ctx.lineTo(-13,8+b);ctx.fill();
  ctx.fillStyle=fl?W_:c;ctx.beginPath();ctx.moveTo(-8,-14+b);ctx.quadraticCurveTo(0,-26+b,8,-14+b);ctx.lineTo(9,4+b);ctx.lineTo(-9,4+b);ctx.fill();
  ctx.fillStyle='#08040c';ctx.beginPath();ctx.ellipse(0,-14+b,6,7,0,0,7);ctx.fill();if(!fl){ctx.fillStyle='#c080ff';ctx.fillRect(-4,-16+b,2,2);ctx.fillRect(2,-16+b,2,2)}ctx.globalAlpha=1;return}
 const big=k==='troll',s=big?1.7:1.15;ctx.scale(s,s);ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,14,12,4,0,0,7);ctx.fill();
 ctx.fillStyle=dk;ctx.fillRect(-6,5,5,9-(mv&&st?2:0));ctx.fillRect(1,5,5,9-(mv&&!st?2:0));
 ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,-2,big?10:7,big?11:9,0,0,7);ctx.fill();ctx.fillStyle=lt;ctx.fillRect(-4,-8,3,8);
 ctx.fillStyle=c;ctx.beginPath();ctx.arc(big?0:3,big?-15:-12,big?7:6,0,7);ctx.fill(); /* the head (a ghoul's hangs forward) */
 ctx.fillStyle=dk;ctx.fillRect(-10,-6,4,big?12:14);ctx.fillRect(6,-6,4,big?12:14); /* arms */
 if(big){ctx.fillStyle='#4a3420';ctx.save();ctx.translate(9,0);ctx.rotate(-.6+Math.sin(t*3)*.2);ctx.fillRect(-2,-18,4,20);ctx.fillStyle='#5a4430';ctx.fillRect(-4,-24,8,8);ctx.restore()}
 if(!fl){ctx.fillStyle=big?'#ffb030':'#70ff70';ctx.fillRect(big?1:4,big?-17:-14,2,2);ctx.fillRect(big?-4:0,big?-17:-14,2,2)}}
function drawCaveMon(a,d,x,y,f,fl,c,dk,lt){const t=performance.now()/1000+a.id,r=d.r;ctx.save();ctx.translate(x,y);ctx.scale(f,1);
 if(a.t==='bat'){const w=Math.sin(t*18)*.8,yy=-14+Math.sin(t*4)*3;ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(0,r*.8,r,r*.3,0,0,7);ctx.fill();
  ctx.fillStyle=dk;for(const s of [-1,1]){ctx.beginPath();ctx.moveTo(0,yy);ctx.lineTo(s*16,yy-8-w*8);ctx.lineTo(s*13,yy+1);ctx.lineTo(s*8,yy-2);ctx.lineTo(s*4,yy+3);ctx.fill()}
  ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,yy,5,6,0,0,7);ctx.fill();ctx.fillRect(-4,yy-8,2,4);ctx.fillRect(2,yy-8,2,4);if(!fl){ctx.fillStyle='#ff3030';ctx.fillRect(-3,yy-3,2,2);ctx.fillRect(1,yy-3,2,2)}}
 else{const st=Math.floor(t*7)%2,mv=a.wt>0||a.tg>=0,wolf=a.t==='werewolf',sc=wolf?1.25:1;ctx.scale(sc,sc);
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(0,14,12,4,0,0,7);ctx.fill();
  if(a.t==='ghoul'||a.t==='wraith'||a.t==='troll'||a.t==='ent'){ctx.restore();ctx.save();ctx.translate(x,y);ctx.scale(f,1);shaftMon(a.t,t,fl,c,dk,lt,mv,st);ctx.restore();const top=y-(a.t==='troll'||a.t==='ent'?56:38);
   if(a.hp<aMax(a)){ctx.fillStyle='#c00';ctx.fillRect(x-14,top+4,28,3);ctx.fillStyle='#0c0';ctx.fillRect(x-14,top+4,28*Math.max(0,a.hp)/aMax(a),3)}tx(d.n,x,top,'#ff8060',9,'center');return}
  if(!wolf){ctx.fillStyle=fl?'#fff':'#120810';ctx.beginPath();ctx.moveTo(-8,-14);ctx.lineTo(8,-14);ctx.lineTo(12,13);ctx.lineTo(-12,13);ctx.fill();ctx.fillStyle=fl?'#fff':'#8a1020';ctx.beginPath();ctx.moveTo(-6,-12);ctx.lineTo(6,-12);ctx.lineTo(9,11);ctx.lineTo(-9,11);ctx.fill()}
  ctx.fillStyle=dk;ctx.fillRect(-5,6,4,8-(mv&&st?2:0));ctx.fillRect(1,6,4,8-(mv&&!st?2:0));
  ctx.fillStyle=wolf?c:(fl?'#fff':'#1a1a22');ctx.fillRect(-6,-10,12,17);ctx.fillStyle=wolf?dk:(fl?'#fff':'#e8e0e8');if(!wolf)ctx.fillRect(-2,-10,4,8);
  ctx.fillStyle=wolf?c:(fl?'#fff':'#d8d0d8');ctx.beginPath();ctx.arc(0,-15,wolf?7:6,0,7);ctx.fill();
  if(wolf){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-6,-18);ctx.lineTo(-4,-26);ctx.lineTo(-1,-19);ctx.moveTo(2,-19);ctx.lineTo(5,-26);ctx.lineTo(6,-17);ctx.fill();ctx.fillStyle=lt;ctx.fillRect(3,-15,7,4);ctx.fillStyle=dk;ctx.fillRect(-9,-6,3,10);ctx.fillRect(6,-6,3,10);
   if(!fl){ctx.fillStyle='#f0d020';ctx.fillRect(1,-17,2,2);ctx.fillStyle='#fff';ctx.fillRect(6,-11,1,2);ctx.fillRect(8,-11,1,2)}}
  else{ctx.fillStyle=fl?'#fff':'#1a1a22';ctx.beginPath();ctx.arc(0,-17,6,Math.PI,0);ctx.fill();if(!fl){ctx.fillStyle='#ff2030';ctx.fillRect(1,-16,2,2);ctx.fillStyle='#fff';ctx.fillRect(1,-12,1,2);ctx.fillRect(3,-12,1,2)}}}
 ctx.restore();const top=y-34;
 if(a.hp<aMax(a)){ctx.fillStyle='#c00';ctx.fillRect(x-12,top+4,24,3);ctx.fillStyle='#0c0';ctx.fillRect(x-12,top+4,24*Math.max(0,a.hp)/aMax(a),3)}
 tx(d.n,x,top,d.b==='semi'?'#ffb070':'#e8f0e0',9,'center')}
function drawAnimal(a){
 if(V3W){const o=WO[DZ]||[0,0];UP3.push({wx:o[0]+a.x,wy:o[1]+a.y+ANI[a.t].r*.6,f:()=>{OX3=o[0];OY3=o[1];if(ANI3[a.t]||CAVE3[a.t])drawAnimal3(a);else{U3(a.x,a.y);drawAnimal(a)}}});return}
 const d=ANI[a.t],r=d.r,x=a.x,y=a.y,f=a.f||1,fl=a.flash>0,c=fl?'#fff':d.c,dk=fl?'#fff':shade(d.c,-40),lt=fl?'#fff':shade(d.c,40);
 if(a.t==='bat'||d.mon)return drawCaveMon(a,d,x,y,f,fl,c,dk,lt);
 const st=Math.floor(performance.now()/130+a.id)%2,mv=a.wt>0||a.fl>0||a.tg>=0;
 ctx.fillStyle='rgba(0,0,0,.28)';ctx.beginPath();ctx.ellipse(x,y+r*.75,r*1.25,r*.32,0,0,7);ctx.fill();
 ctx.save();ctx.translate(x,y);ctx.scale(f,1);
 const lh=r*(a.t==='deer'?.85:a.t==='rabbit'?.3:.55),lw=Math.max(2,r*.22);
 ctx.fillStyle=dk;[-r*.7,-r*.35,r*.3,r*.65].forEach((lx,i)=>ctx.fillRect(lx-lw/2,r*.2,lw,lh-(mv&&(i+st)%2?2:0)));
 ctx.fillStyle='rgba(18,10,4,.7)';ctx.beginPath();ctx.ellipse(0,0,r*1.1+1.5,r*.6+1.5,0,0,7);ctx.fill();
 ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,0,r*1.1,r*.6,0,0,7);ctx.fill();
 ctx.fillStyle=lt;ctx.beginPath();ctx.ellipse(-r*.1,-r*.25,r*.7,r*.2,0,0,7);ctx.fill();
 const hx=r*1.05,hy=-r*.35,hr=r*(a.t==='rhino'?.5:.45);
 if(a.t==='lion'&&!fl){ctx.fillStyle='#8a5a28';ctx.beginPath();ctx.arc(hx-r*.08,hy,hr*1.55,0,7);ctx.fill()}
 ctx.fillStyle=c;ctx.beginPath();ctx.arc(hx,hy,hr,0,7);ctx.fill();
 if(!fl){
  ctx.fillStyle='#111';ctx.fillRect(hx+hr*.2,hy-hr*.35,2,2);
  const t=a.t;
  if(t==='rabbit'){ctx.fillStyle=c;ctx.fillRect(hx-3,hy-hr-8,2,9);ctx.fillRect(hx,hy-hr-9,2,10);ctx.fillStyle='#f0e8e0';ctx.beginPath();ctx.arc(-r*1.1,-r*.2,3,0,7);ctx.fill()}
  else if(t==='fox'||t==='wolf'){ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(hx-hr*.6,hy-hr*.5);ctx.lineTo(hx-hr*.2,hy-hr*1.7);ctx.lineTo(hx+hr*.3,hy-hr*.6);ctx.fill();
   ctx.fillStyle=t==='fox'?'#f4eee4':lt;ctx.fillRect(hx,hy,hr*1.1,hr*.5);
   ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(-r*1.35,t==='fox'?-r*.25:r*.05,r*.55,r*.2,t==='fox'?-.4:.5,0,7);ctx.fill();if(t==='fox'){ctx.fillStyle='#f4eee4';ctx.beginPath();ctx.arc(-r*1.8,-r*.45,r*.15,0,7);ctx.fill()}}
  else if(t==='deer'){ctx.strokeStyle='#d8c8a0';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(hx-2,hy-hr);ctx.lineTo(hx-5,hy-hr-10);ctx.lineTo(hx-10,hy-hr-13);ctx.moveTo(hx-5,hy-hr-6);ctx.lineTo(hx+1,hy-hr-12);ctx.stroke();
   ctx.fillStyle='#f4eee4';ctx.beginPath();ctx.arc(-r*1.05,-r*.25,3,0,7);ctx.fill();for(let k=0;k<4;k++)ctx.fillRect(-r*.6+k*r*.35,-r*.3+(k%2)*3,2,2)}
  else if(t==='boar'){ctx.fillStyle=dk;for(let k=0;k<5;k++)ctx.fillRect(-r*.6+k*r*.3,-r*.68,2,4);ctx.fillStyle='#c89090';ctx.fillRect(hx+hr*.6,hy,4,5);ctx.fillStyle='#f4f0e0';ctx.fillRect(hx+hr*.4,hy+hr*.3,2,5)}
  else if(t==='bear'){ctx.fillStyle=c;ctx.beginPath();ctx.arc(hx-hr*.5,hy-hr*.8,hr*.35,0,7);ctx.arc(hx+hr*.4,hy-hr*.85,hr*.35,0,7);ctx.fill();ctx.fillStyle=lt;ctx.beginPath();ctx.ellipse(hx+hr*.55,hy+hr*.15,hr*.45,hr*.3,0,0,7);ctx.fill();ctx.fillStyle='#111';ctx.fillRect(hx+hr*.85,hy,3,2)}
  else if(t==='lion'){ctx.fillStyle=lt;ctx.fillRect(hx+hr*.2,hy+hr*.1,hr*.8,hr*.4);ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-r*1.05,-r*.1);ctx.quadraticCurveTo(-r*1.6,-r*.2,-r*1.55,-r*.7);ctx.stroke();ctx.fillStyle='#6a4018';ctx.beginPath();ctx.arc(-r*1.55,-r*.75,3,0,7);ctx.fill()}
  else if(t==='rhino'){ctx.fillStyle='#e8e0c8';ctx.beginPath();ctx.moveTo(hx+hr*.5,hy-hr*.2);ctx.lineTo(hx+hr*1.15,hy-hr*1.3);ctx.lineTo(hx+hr*1.05,hy+hr*.1);ctx.fill();ctx.fillStyle=dk;ctx.fillRect(-r*.4,-r*.58,r*.15,r*.9);ctx.fillRect(r*.25,-r*.58,r*.15,r*.9);ctx.fillStyle=c;ctx.beginPath();ctx.arc(hx-hr*.5,hy-hr*.9,hr*.25,0,7);ctx.fill()}
 }
 ctx.restore();
 const top=y-r*1.6-10;
 if(a.hp<aMax(a)){ctx.fillStyle='#c00';ctx.fillRect(x-r,top+4,r*2,3);ctx.fillStyle='#0c0';ctx.fillRect(x-r,top+4,r*2*Math.max(0,a.hp)/aMax(a),3)}
 tx(d.n,x+1,top+1,'rgba(0,0,0,.8)',9,'center');tx(d.n,x,top,d.b==='agg'?'#ff8a7a':d.b==='semi'?'#ffb070':d.b==='def'?'#ffe080':'#e8f0e0',9,'center');
}
/* a small map of the hunting ground in the top right: you, other players, animals and the way back */
/* it2: traps in 3D: a snare on a stake, a box trap with its lid propped up, a net pegged out, a pit with sharpened stakes.
   Tobias's unique ones have gold fittings */
const trap3=k=>{const b=k%4,u=k>=4,g=u?'#e8c040':'#8a8a90',F=[];
 if(b===0)F.push(...box3(-.8,0,-.8,.8,12,.8,'#6a4424'),...grp3({y:2,rx:Math.PI/2},lat3(0,-.4,0,5,5,.8,10,u?'#e8c040':'#c8a060')),...box3(-.4,10,-.4,6,11,.4,'#c8a060'));
 else if(b===1)F.push(...box3(-10,0,-7,10,10,7,'#7a5230'),...box3(-10.5,9.5,-7.5,10.5,10.5,-6.5,g),...grp3({y:10,z:-7,rx:-.55},box3(-10,0,0,10,1.2,14,'#8a6038')),...box3(-.6,0,5,.6,9,6,'#5a3a1e'));
 else if(b===2){for(let i=-12;i<=12;i+=4)F.push(...box3(i-.3,.2,-13,i+.3,1,13,'#c8b080'),...box3(-13,.2,i-.3,13,1,i+.3,'#c8b080'));for(const [x,z] of [[-14,-14],[14,-14],[-14,14],[14,14]])F.push(...box3(x-.8,0,z-.8,x+.8,6,z+.8,u?'#e8c040':'#6a4424'))}
 else{F.push(...box3(-16,0,-12,16,.5,12,'#2a1a10'),...box3(-12,.5,-8,12,.8,8,'#0c0806'));for(let i=0;i<6;i++)F.push(...lat3(-10+i*4,.5,(i%2)*4-2,.9,0,7,4,u?'#e8c040':'#c8b080'));for(const [x,z,a] of [[-17,0,0],[17,0,0],[0,-13,1],[0,13,1]])F.push(...grp3({x,z,ry:a*Math.PI/2},box3(-14,0,-1.2,14,2,1.2,'#6a4424')))}
 return F};
/* the bait lying in a trap, and its picture in the bag */
const bait3=j=>{const c=BAITS[j].c;return j===0?[].concat(...[-3,-1,1,3].map((x,i)=>[].concat(lat3(x*.6,0,i%2-.5,.3,.3,5+i%2,4,'#4a8a34'),sph3(x,6+i%2,i%2-.5,1.5,c,{n:6,m:4})))):j===1?[].concat(...[[-3,1],[3,-1]].map(([x,z])=>[].concat(sph3(x,2,z,2.4,c,{sz:1.4,n:7,m:5}),sph3(x+1.2,3.2,z+2,.6,'#101418',{n:4,m:3})))):j===2?[].concat(...[[-3,0],[0,2],[3,-1],[1,-3]].map(([x,z],i)=>sph3(x,1.3,z,1.4,c,{sx:1.5,n:6,m:4}))):
 j===3?[].concat(...[[-2.6,0],[2.4,1.6],[.6,-2.4]].map(([x,z],i)=>box3(x-2,0,z-1.6,x+2,2.4+i*.4,z+1.6,i%2?'#e89080':c))):box3(-3.6,0,-3,3.6,5,3,c).concat(box3(-2.6,5,-2,2.6,6,2,'#fff0f0'))};
const BTI=new Map();function baitIco(j,g){let r=BTI.get(j);if(!r){const c0=CP3,s0=SP3;CP3=Math.cos(.5);SP3=Math.sin(.5);try{r=pic3(bait3(j),.6,5,.9,false)}finally{CP3=c0;SP3=s0}BTI.set(j,r)}const c=r.cv,q=34/Math.max(c.width,c.height);g.drawImage(c,-c.width*q/2,-c.height*q/2,c.width*q,c.height*q)}
function drawTrap(q){const mine=q.o===(P.slot||0);
 if(V3W){const o=WO[DZ]||[0,0],z=DZ;if(mine){ctx.strokeStyle='rgba(255,220,90,.7)';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(q.x,q.y+6,20,20*SP3,0,0,7);ctx.stroke()}
  if(mine&&!q.c&&scared(q)){ctx.strokeStyle='rgba(255,120,100,.5)';ctx.setLineDash([4,4]);ctx.beginPath();ctx.ellipse(q.x,q.y+6,SCARE,SCARE,0,0,7);ctx.stroke();ctx.setLineDash([])}
  UP3.push({wx:o[0]+q.x,wy:o[1]+q.y+6,f:()=>{OX3=o[0];OY3=o[1];U3(q.x,q.y+6);m3('trap'+q.k,()=>trap3(q.k),q.x,q.y+6,CAMYAW,8,false,{st:1});if(q.b&&!q.c)m3('bait'+q.b,()=>bait3(q.b-1),q.x+12,q.y+12,CAMYAW,8,false,{st:1});
   if(q.c){const d=DZ;DZ=z;drawAnimal3({id:-1-q.id,t:q.c,x:q.x,y:q.y-2,f:1,flash:0,hp:ANI[q.c].hp,dead:0,wt:0,fl:0,tg:-1});DZ=d}
   if(mine&&q.c){U1(q.x,q.y);const b=Math.sin(performance.now()/200)*2,h=q.y-ANI[q.c].r*2*ZM-26+b;ctx.fillStyle='#ffd040';ctx.beginPath();ctx.arc(q.x,h,8,0,7);ctx.fill();tx('!',q.x,h+4,'#3a2a10',12,'center')}
   if(mine&&!q.c&&scared(q)){U1(q.x,q.y);tx('Too close: animals stay away',q.x,q.y+24,'#ff9a8a',9,'center')}}});return}
 if(mine){ctx.strokeStyle='rgba(255,220,90,.7)';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(q.x,q.y+6,20,8,0,0,7);ctx.stroke()}
 drawIcon('j:'+q.k,q.x-16,q.y-16,32);
 if(mine&&!q.c&&scared(q)){ctx.strokeStyle='rgba(255,120,100,.5)';ctx.setLineDash([4,4]);ctx.beginPath();ctx.ellipse(q.x,q.y+6,SCARE,SCARE*.45,0,0,7);ctx.stroke();ctx.setLineDash([]);tx('Too close: animals stay away',q.x,q.y+28,'#ff9a8a',9,'center')}
 if(q.c){drawAnimal({id:0,t:q.c,x:q.x,y:q.y-2,f:1,flash:0,hp:ANI[q.c].hp,dead:0,wt:0,fl:0,tg:-1});const b=Math.sin(performance.now()/200)*2;
  if(mine){ctx.fillStyle='#ffd040';ctx.beginPath();ctx.arc(q.x,q.y-ANI[q.c].r*2-16+b,8,0,7);ctx.fill();tx('!',q.x,q.y-ANI[q.c].r*2-12+b,'#3a2a10',12,'center')}}}
function drawMiniMap(z){const mw=150,mh=Math.round(mw*zH(z)/zW(z)),x0=W-mw-10,y0=10,k=mw/zW(z);
 ctx.fillStyle='rgba(16,10,4,.72)';ctx.fillRect(x0-3,y0-3,mw+6,mh+6);ctx.drawImage(HBG[z],x0,y0,mw,mh);ctx.strokeStyle='#a8843c';ctx.lineWidth=1;ctx.strokeRect(x0-.5,y0-.5,mw+1,mh+1);
 ctx.strokeStyle='rgba(255,255,255,.7)';ctx.strokeRect(x0+CX*k+.5,y0+CY*k+.5,W*k,H*k);
 for(const q of TR)if(q.z===z&&q.o===(P.slot||0)){ctx.fillStyle=q.c?'#ffd040':'#c8a060';ctx.fillRect(Math.round(x0+q.x*k)-2,Math.round(y0+q.y*k)-2,3,3)}
 for(const a of A)if(a.z===z&&!(a.dead>0)){ctx.fillStyle=ANI[a.t].lv>(bl('hunt')||1)?'#e05040':'#f0d060';ctx.fillRect(Math.round(x0+a.x*k)-1,Math.round(y0+a.y*k)-1,2,2)}
 if(ONLINE)for(const p of PL)if(p&&p!==P&&inTown(p)&&p.zn===z)mDot(x0+p.x*k,y0+p.y*k,pn(p),8);
 ctx.fillStyle='#fff';ctx.fillRect(Math.round(x0+P.x*k)-2,Math.round(y0+P.y*k)-2,4,4)}
/* shots flying at animals, and hit numbers; then your health bar (animals bite). Out hunting and in the mine */
function huntBones(){
 if(V3W||V3ON){const o=V3W?(WO[DZ]||[0,0]):[0,0]; /* it2: bones outside are 3D too, as in the dungeons */
  for(const d of HD)if(d.z===P.zn&&!(d.life<3&&Math.floor(d.life*6)%2)){const k=d.k==='bbone'?'bbone':'bone',x=d.x,y=d.y,f=()=>{OX3=o[0];OY3=o[1];U3(x,y);sh3(x,y,k==='bbone'?11:8);m3('drop:'+k,DROP3[k],x,y,CAMYAW+.7,8,false,{st:1});OX3=OY3=0;G3()};
   if(V3W)UP3.push({wx:o[0]+x,wy:o[1]+y,f});else f()}return}
 for(const d of HD)if(d.z===P.zn&&!(d.life<3&&Math.floor(d.life*6)%2)){const b=d.k==='bbone'?1.4:1;ctx.fillStyle='#eee';ctx.fillRect(d.x-7*b,d.y-2*b,14*b,4*b);ctx.fillRect(d.x-8*b,d.y-4*b,4*b,8*b);ctx.fillRect(d.x+4*b,d.y-4*b,4*b,8*b)}}
function huntFx(){const now=performance.now();HV=HV.filter(h=>now-h.t0<220);huntBones();if(!V3W)drawHV()
 if(!V3W)drawHits() /* the 3D world draws them itself, on top, at the end */
}
/* the outside fights' effects: blast rings on the ground, shots in the air. In 3D (it2, 2026-12-08) they're drawn over the trees,
   and a shot flies at chest height (SHOTH) instead of the old flat 14 px up */
function drawHV(){HV=HV.filter(h=>performance.now()-h.t0<220); /* it2: in town and the forge nothing else cleared them, so rings grew forever */const now=performance.now(),m=ctx.getTransform(),d3=V3ON,lift=()=>{if(d3){ctx.setTransform(m.a,m.b,m.c,m.d,m.e,m.f-SHOTH*ZM*CP3*SCL)}};
 for(const h0 of HV){let h=d3&&!h0.ring&&!h0.ln?Object.assign({},h0,{y:h0.y+14,ty:h0.ty+14}):h0;if(HLW&&!h.en&&P&&WO[P.zn]){const o=WO[P.zn],[a,b]=hlOff(o[0]+h.x,o[1]+h.y),[c,d]=hlOff(o[0]+h.tx,o[1]+h.ty);if(a||b||c||d)h=Object.assign({},h,{x:h.x+a,y:h.y+b,tx:h.tx+c,ty:h.ty+d})} /* over a hill */ctx.setTransform(m);if(!h.ring)lift();const k=(now-h.t0)/220,x=h.x+(h.tx-h.x)*k,y=h.y+(h.ty-h.y)*k;
  if(d3&&KHI()&&!(h.en&&!h.ring&&!h.ln))fxHV(h,k,x,y,m,lift);else if(h.ring){ctx.globalAlpha=1-k;ctx.strokeStyle=h.c;ctx.lineWidth=3;ctx.beginPath();ctx.arc(h.x,h.y,h.ring*(.4+.6*k),0,7);ctx.stroke();ctx.globalAlpha=1}
  else if(h.ln){ctx.globalAlpha=1-k;ctx.strokeStyle=h.c;ctx.lineWidth=h.w||3;ctx.beginPath();ctx.moveTo(h.x,h.y);ctx.lineTo(h.tx,h.ty);ctx.stroke();ctx.globalAlpha=1}
  else if(d3&&h.en){ctx.setTransform(m); /* it2 (2026-12-12): every enemy shot in 3D, out in the world too: the dungeon's arrows and glowing orbs */
   const c=h.c||(h.s==='ranged'?'#c8a060':'#59f'),l=h.s==='ranged'?{key:'shot:ha:'+c,mk:arrow3('#7a5a32',c),sh:3}:{key:'shot:o:'+c,mk:orb3(c),gl:c,gr:12,sh:4.5},oo=state==='town'&&P&&WO[P.zn]?WO[P.zn]:[0,0],lf=SHOTH*CP3;
   ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.arc(x,y,l.sh,0,7);ctx.fill();const ox=OX3,oy=OY3;OX3=oo[0];OY3=oo[1];
   try{U3(x,y);if(l.gl){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.7;ctx.drawImage(halo3(l.gl),x-l.gr,y-lf-l.gr,2*l.gr,2*l.gr);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
    m3(l.key,l.mk,x,y,yaw3(h.tx-h.x,h.ty-h.y),8,false,{dy:-lf})}finally{OX3=ox;OY3=oy;ctx.setTransform(m)}}
  else if(h.s==='ranged'){ctx.strokeStyle=h.c||'#e8d8a0';ctx.lineWidth=h.w||2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-(h.tx-h.x)*.08,y-(h.ty-h.y)*.08);ctx.stroke()}
  else{const r=h.w||5;ctx.fillStyle=h.c||'#59f';ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.globalAlpha=.6;ctx.beginPath();ctx.arc(x,y,r/2,0,7);ctx.fill();ctx.globalAlpha=1}}
 ctx.setTransform(m)}
/* hit numbers stand upright, facing the camera, like in the dungeons (it2, 2026-12-08): find each one's spot on the ground
   with the current transform, then draw it flat to the screen there */
function drawHits(){const m0=ctx.getTransform();
 for(const s of S){const q=m0.transformPoint({x:s.x,y:s.y});ctx.setTransform(SCL,0,0,SCL,q.x,q.y);ctx.translate(-s.x,-s.y);
  ctx.globalAlpha=Math.min(1,s.t*2);
  if(typeof s.n==='number'){splDot(s)}else tx(s.n,s.x,s.y,s.col,13,'center');
  ctx.globalAlpha=1}
 ctx.setTransform(m0)}
function huntHp(){} /* replaced by the orbs (hudOrbs) */
let SHAFTB=null,SHAFTO=null;
/* the forest's background: dark ground, the overgrown road and its tracks, ferns, moss, mushrooms, roots, the shaft and the keep (drawn once) */
(function(){const W=HW,H=HH,c=document.createElement('canvas');c.width=W;c.height=H;HBG[18]=c;TBG[18]=c;
 const g=c.getContext('2d'),pick=a=>a[Math.floor(Math.random()*a.length)],px=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)};
 ART.ground(g,W,H,'bio',1200,-1680);
 const pc=document.createElement('canvas');pc.width=W;pc.height=H;const pq=pc.getContext('2d');pq.strokeStyle='#000';pq.lineCap=pq.lineJoin='round';
 for(const [k,w] of [['main',32],['mine',22],['keep',24],['dmine',22]]){pq.lineWidth=w;pq.beginPath();DOFR[k].forEach(([x,y],i)=>i?pq.lineTo(x,y):pq.moveTo(x,y));pq.stroke()}
 const pm=pq.getImageData(0,0,W,H).data,onPath=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&pm[((y|0)*W+(x|0))*4+3]>0;
 ART.path(g,W,H,onPath,['#2e2418','#3a2e1e','#463626','#4e3e2a','#58462e'],1200,-1680);
 /* overgrown: grass and moss creeping over the road, roots across it, last year's leaves */
 for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4){if(!onPath(x+2,y+2))continue;const r=Math.random();if(r<.16)px(x,y,4,4,pick(['#223a22','#1e3420','#2a4426']));else if(r<.2)px(x,y,2,2,pick(['#6a4a22','#7a3a1a','#5a5a22']))}
 for(let i=0;i<70;i++){const x=Math.random()*W,y=Math.random()*H;if(!onPath(x,y))continue;g.strokeStyle='#2a1e14';g.lineWidth=2;g.beginPath();g.moveTo(x-14,y-3);g.quadraticCurveTo(x,y+4,x+16,y-1);g.stroke()}
 const used=[[DKE[0],DKE[1]-40,95],[DKE[0],DKE[1]+70,50],[SHAFT.x,SHAFT.y-60,110],[KEEPG.x,140,200],[800,40,90],[WST.eob.x,WST.eob.y-20,70]],bad=(x,y,r)=>onPath(x,y)||onPath(x,y+r)||used.some(([u,v,q])=>Math.hypot(u-x,v-y)<q+r)||HUNT.some(h=>h[0]===18&&Math.hypot(h[2]-x,h[3]-y)<40+r);
 const place=(r,n,fn,keep)=>{let k=0;for(let i=0;i<n*14&&k<n;i++){const x=10+Math.random()*(W-20),y=10+Math.random()*(H-20);if(!bad(x,y,r)){fn(Math.round(x),Math.round(y));if(keep)used.push([x,y,r]);k++}}};
 place(2,700,(x,y)=>{const col=pick(['#1e3a1e','#2a4a26','#183018']);px(x,y,1,4,col);px(x+2,y-1,1,5,col)});
 {const q=document.createElement('canvas');q.width=c.width;q.height=c.height;q.getContext('2d').drawImage(c,0,0);TGRZ[18]=q} /* 3D: the forest floor before the ferns, rocks, mushrooms and logs (they stand up as models) */
 place(9,60,(x,y)=>{prop(18,'fern',x,y,{c:'#1c3c1c'});for(let k=0;k<5;k++){g.fillStyle=k%2?'#244a22':'#1c3c1c';g.beginPath();g.ellipse(x+(k-2)*5,y-5,3,10,(k-2)*.4,0,7);g.fill()}},1); /* ferns */
 place(7,40,(x,y)=>{prop(18,'rock',x+7,y+5,{c:'#4a4e48',c2:'#3a5a2a'});px(x-2,y+6,18,3,'rgba(0,0,0,.3)');px(x,y,14,8,'#4a4e48');px(x+2,y-2,10,3,'#5a5e56');px(x+1,y-2,6,2,'#3a5a2a');px(x+8,y+2,4,2,'#2e4a24')},1); /* mossy rocks */
 place(4,50,(x,y)=>{const glow=Math.random()<.3,mc=glow?'#8ac8a0':pick(['#a83a2a','#c8a060','#8a6a8a']);prop(18,'shroom',x+1,y+7,{c:mc==='#a83a2a'?'#c83030':mc});px(x,y+3,2,4,'#d8d0c0');px(x-3,y,8,4,mc);if(glow){g.fillStyle='rgba(140,220,170,.18)';g.beginPath();g.arc(x+1,y+2,8,0,7);g.fill()}}); /* mushrooms */
 place(30,10,(x,y)=>{prop(18,'log',x,y+3,{s:2.7,v:0});px(x-30,y+6,64,5,'rgba(0,0,0,.3)');px(x-30,y-4,60,11,'#3a2a1c');px(x-30,y-4,60,3,'#4e3a26');px(x-30,y-4,4,11,'#5a4630');for(let k=0;k<6;k++)px(x-26+k*10,y+1,5,2,'#2a4a22')},1); /* fallen logs */
 /* the old shaft: a rocky outcrop with a boarded-up mouth on its south face */
 {const x=SHAFT.x,y=SHAFT.y;g.fillStyle='#3a3834';g.beginPath();g.moveTo(x-70,y-6);g.lineTo(x-60,y-80);g.lineTo(x-20,y-104);g.lineTo(x+30,y-98);g.lineTo(x+66,y-70);g.lineTo(x+70,y-6);g.fill();
  g.fillStyle='#4e4c46';g.beginPath();g.moveTo(x-60,y-80);g.lineTo(x-20,y-104);g.lineTo(x+30,y-98);g.lineTo(x+10,y-70);g.lineTo(x-40,y-60);g.fill();
  for(let k=0;k<10;k++)px(x-60+Math.random()*120,y-90+Math.random()*70,6,3,'#2a4a24');
  px(x-24,y-50,48,44,'#0e0a08');px(x-28,y-54,6,48,'#5a3a1e');px(x+22,y-54,6,48,'#5a3a1e');px(x-30,y-58,60,7,'#6a4626');
  SHAFTO=document.createElement('canvas');SHAFTO.width=70;SHAFTO.height=60;SHAFTO.getContext('2d').drawImage(c,x-35,y-62,70,60,0,0,70,60); /* the mouth without boards, for once it's open */
  for(const [dy,a] of [[-44,.12],[-30,-.08],[-16,.1]]){g.save();g.translate(x,y+dy);g.rotate(a);px(-30,-4,60,8,'#7a5a34');px(-30,-4,60,2,'#9a7444');px(-26,-2,2,2,'#333');px(24,-2,2,2,'#333');g.restore()}
  g.font='bold 9px "Courier New",monospace';g.textAlign='center';px(x+56,y-30,4,24,'#4a3018');px(x+36,y-40,48,14,'#3a2414');px(x+37,y-39,46,12,'#6a4a2c');g.fillStyle='#f8e0a0';g.fillText('KEEP OUT',x+60,y-30)}
 /* the ruined keep: broken walls of grey stone, a fallen tower, its gate facing the track */
 {const x0=1296,y0=30,w=280,h=208;const stone=(x,y,w,h)=>{for(let yy=y;yy<y+h;yy+=8)for(let xx=x-((yy/8)%2)*6;xx<x+w;xx+=12){const sx=Math.max(x,xx),ex=Math.min(x+w,xx+12);if(ex-sx<2)continue;px(sx,yy,ex-sx-1,7,pick(['#5a5a5e','#626266','#525256','#6a6a6e']));px(sx,yy,ex-sx-1,1,'#7a7a7e')}};
  px(x0+6,y0+h,w,8,'rgba(0,0,0,.35)');px(x0,y0,w,h,'#2a2a2e');stone(x0,y0+20,w,h-20);
  for(let k=0;k<14;k++){const bx=x0+k*20;px(bx,y0+8+(k%3)*4,12,14-(k%3)*4,'#5e5e62')} /* broken battlements */
  stone(x0-10,y0-10,54,80);px(x0-10,y0-14,54,6,'#4a4a4e');stone(x0+w-44,y0-10,54,70); /* towers */
  for(let k=0;k<40;k++)px(x0+Math.random()*w,y0+20+Math.random()*(h-30),Math.random()<.5?6:3,3,pick(['#2a4a24','#335a2c','#1e3a1c'])); /* ivy and moss */
  for(let k=0;k<5;k++){const vx=x0+20+Math.random()*(w-40);for(let yy=y0+20;yy<y0+20+40+Math.random()*120;yy+=4)px(vx+Math.sin(yy*.2)*3,yy,3,4,'#24481e')}
  px(KEEPG.x-26,y0+h-70,52,70,'#0c0a0a');g.fillStyle='#0c0a0a';g.beginPath();g.arc(KEEPG.x,y0+h-70,26,Math.PI,0);g.fill(); /* the gate */
  for(let k=-22;k<=22;k+=8)px(KEEPG.x+k,y0+h-88,2,88,'rgba(90,70,50,.55)'); /* a rusted portcullis, half up */
  for(let k=0;k<12;k++)px(x0+w+10+Math.random()*60,y0+h-20+Math.random()*30,10,6,pick(['#5a5a5e','#4a4a4e'])); /* rubble */
  g.font='bold 9px "Courier New",monospace';g.textAlign='center';g.fillStyle='#000';g.fillText('THE OLD KEEP',KEEPG.x+1,y0+h+15);g.fillStyle='#d8c8a0';g.fillText('THE OLD KEEP',KEEPG.x,y0+h+14)}
 /* the road on north is blocked by fallen trees (for now) */
 for(const [x,y,a] of [[790,52,.2],[810,34,-.15]]){g.save();g.translate(x,y);g.rotate(a);px(-60,-6,120,12,'#2e2016');px(-60,-6,120,3,'#4a3626');px(54,-8,8,16,'#3a2a1c');g.restore()}
 /* the keep's outer wall: grey stone, worn down in places, moss, and rubble where it has fallen */
 {const GR=['#5a5a5e','#626266','#525256','#6a6a6e'];
  for(const [x,y,w,h,c] of DWALL){const hz=w>h;px(x+4,y+h,w,5,'rgba(0,0,0,.3)');
   if(hz){const t=c?8:0;px(x,y+t,w,h-t,'#2a2a2e');for(let yy=y+t+3;yy<y+h;yy+=6)for(let xx=x-((yy/6|0)%2)*5;xx<x+w;xx+=10){const sx=Math.max(x,xx),ex=Math.min(x+w,xx+10);if(ex-sx>1)px(sx,yy,ex-sx-1,5,pick(GR))}
    px(x,y+t,w,3,'#808086');if(c)for(let k=0;k<4;k++)px(x+Math.random()*(w-6),y+h+Math.random()*8,6,4,pick(GR))}
   else{px(x,y,w,h,'#2a2a2e');for(let yy=y;yy<y+h;yy+=6)for(let xx=x+((yy/6|0)%2)*4;xx<x+w;xx+=8){const ex=Math.min(x+w,xx+8);if(ex-xx>1)px(xx,yy,ex-xx-1,5,pick(GR))}
    px(x,y,3,h,'#808086');if(c){px(x+w-6,y+6,6,h-12,'#2a2a2e');for(let k=0;k<4;k++)px(x+w+Math.random()*10,y+Math.random()*h,6,4,pick(GR))}}
   for(let k=0;k<3;k++)px(x+Math.random()*(w-4),y+Math.random()*(h-3),hz?5:3,3,pick(['#2a4a24','#335a2c','#24481e']))} /* moss */
  for(const [x,y,w,h] of DWGAP)for(let k=0;k<9;k++){const rx=x+Math.random()*w,ry=y+Math.random()*h+(w>h?4:0);px(rx-3,ry+3,8,3,'rgba(0,0,0,.25)');px(rx-3,ry-2,7+Math.random()*5,5,pick(GR));px(rx-3,ry-2,5,1,'#808086')}}
 /* signposts at the forks */
 const sign=(x,y,a,b)=>{px(x+26,y+10,4,22,'#4a3018');px(x,y,60,28,'#2a1a0e');px(x+1,y+1,58,26,'#5a3e24');g.font='bold 9px "Courier New",monospace';g.textAlign='center';g.fillStyle='#e8d0a0';g.fillText(a,x+30,y+12);g.fillText(b,x+30,y+23)};
 sign(1040,600,'< SHAFT','KEEP ^');sign(1020,470,'MINE >','DARK OAK');sign(820,410,'KEEP >','WOODS v');
 /* the dark oaks: everywhere off the road (not baked in: they sway). Trunk at x, base at y+26 */
 const T=[];for(let i=0;i<3000&&T.length<140;i++){const x=20+Math.random()*(W-40),y=40+Math.random()*(H-70);if(bad(x,y,22)||x>90&&x<310&&y>40&&y<300 /* Harrow's smithy and the clearing before it */||DWALL.concat(DWGAP).some(([a,b,w,h])=>x>a-30&&x<a+w+30&&y>b-60&&y<b+h+24)||T.some(([a,b])=>Math.hypot(a-x,b-y)<46))continue;T.push([Math.round(x),Math.round(y)])}
 T.sort((a,b)=>a[1]-b[1]);CHOPT[18]=T.map(([x,y])=>({x,y,k:'doak'}))})();
/* fog and wind (for show): soft fog banks drifting west to east, thicker deeper in (further north); leaves blowing through */
let FOGC=null;
const dofNear=()=>state!=='town'||!P||P.zn!==18?null:Math.hypot(SHAFT.x-P.x,SHAFT.y+10-P.y)<60?'shaft':Math.hypot(KEEPG.x-P.x,KEEPG.y+10-P.y)<60?'keep':null;
function dofUse(d){if(d==='shaft'){if(G.oq<2)return note(G.oq?'Durrik needs support beams, lanterns and lamp oil to open it safely.':'Boarded up. Durrik, the old miner here, knows about this shaft'+(bl('mine')<30?' (Mining 30).':'.'),4);return caveGo(19)}
 if(d==='keep')goFight(4,'keep')}
function mkFog(){const c=document.createElement('canvas');c.width=400;c.height=300;const g=c.getContext('2d');
 for(let y=0;y<300;y+=4)for(let x=0;x<400;x+=4){const n=(ART.fbm(x/60,y/40,77)+ART.fbm((x-400)/60,y/40,77)*(x/400))/(1+x/400),a=Math.max(0,n-.38)*1.3;g.fillStyle='rgba(200,210,215,'+Math.min(.85,a).toFixed(3)+')';g.fillRect(x,y,4,4)}return c}
/* it2 (2026-12-09): the fog is drawn on its own layer, then its edges fade out, so it blends in instead of ending in a hard square */
let FOGL=null;
function drawFog(cx,cy){const o=WO[18],t=performance.now()/1000;if(!FOGC)FOGC=mkFog();
 const x0=o[0]-180-cx,y0=o[1]-140-cy,x1=o[0]+HW+180-cx,y1=o[1]+HH+60-cy,sx=Math.max(0,x0),sy=Math.max(0,y0),ex=Math.min(W,x1),ey=Math.min(H,y1);if(ex<=sx||ey<=sy)return;
 const fl=FOGL||(FOGL=document.createElement('canvas'));if(fl.width!==W||fl.height!==H){fl.width=W;fl.height=H}
 const c0=ctx;ctx=fl.getContext('2d');ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.clearRect(0,0,W,H);
 try{
 for(let y=sy;y<ey;y+=20)for(const [sp,sc,k] of [[14,2,0],[26,1.5,.35]]){const ly=y+cy-o[1],deep=Math.max(0,Math.min(1,1-ly/HH)),edgeY=Math.min(1,(ly+140)/200,(HH+60-ly)/160);
  const a=(.4+.55*deep)*Math.max(0,edgeY)*(k?.7:1); /* thicker (it2, 2026-12-07) */if(a<.02)continue;ctx.globalAlpha=a;
  const fw=400*sc,off=((t*sp+k*170+(y+cy)*.15)%fw+fw)%fw,ry=((((y+cy)/sc)%300)+300)%300;
  for(let x=sx-off-(((cx)%fw)+fw)%fw;x<ex;x+=fw){const dx=Math.max(x,sx),w=Math.min(x+fw,ex)-dx;if(w<=0)continue;ctx.drawImage(FOGC,(dx-x)/sc,ry,w/sc,Math.min(20/sc,300-ry),dx,y,w,20)}}
 ctx.globalAlpha=1;ctx.fillStyle='rgba(190,200,205,.14)';ctx.fillRect(sx,sy,ex-sx,ey-sy); /* a haze over everything */
 ctx.globalCompositeOperation='destination-in';
 for(const [a,b,f,hz] of [[x0,x1,220,1],[y0,y1,150,0]]){const g=hz?ctx.createLinearGradient(a,0,b,0):ctx.createLinearGradient(0,a,0,b),q=Math.min(.45,f/Math.max(1,b-a));
  g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(q,'#000');g.addColorStop(1-q,'#000');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
 }finally{ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx=c0}
 ctx.drawImage(fl,0,0,W,H);
 for(let i=0;i<26;i++){const lx=((i*197+t*(70+i%5*12))%(W+120))-60,ly=((i*131+Math.sin(t*.9+i)*30)%H+H)%H,wx=lx+cx-o[0],wy=ly+cy-o[1];if(wx<-100||wx>HW+100||wy<-60||wy>HH)continue;
  ctx.save();ctx.translate(lx,ly);ctx.rotate(t*3+i);ctx.fillStyle=['#3a2a14','#5a3a1a','#2a3a1a'][i%3];ctx.fillRect(-3,-1,6,3);ctx.restore()}}
/* a dark oak, swaying (or its stump once felled) */
function drawDoak(t,ts){if(V3W){const o=WO[18],x=t.x,y=t.y+26;UP3.push({wx:o[0]+x,wy:o[1]+y,f:()=>{OX3=o[0];OY3=o[1];U3(x,y);if(t.dt>0){m3('tr3:stump',T3M.stump,x,y,CAMYAW,8,false,{st:1,sc:1.6});return}
  const v=tvOf(t.x,t.y);sh3(x,y,14*TSC*TVAR[v].s);tfade(o[0]+x,o[1]+y,44);const s=(Math.sin(ts*1.3+t.x*.013)+.5*Math.sin(ts*2.9+t.y*.02))*.05;ctx.translate(x,y);ctx.transform(1,0,-s,1,0,0);ctx.translate(-x,-y);mTree('tr3:doak',TREE3.doak,x,y,TSC,v);ctx.globalAlpha=1}});return}
 if(t.dt>0){ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(t.x,t.y+28,14,4,0,0,7);ctx.fill();ctx.fillStyle='#2a2018';ctx.fillRect(t.x-7,t.y+16,14,12);ctx.fillStyle='#6a5034';ctx.beginPath();ctx.ellipse(t.x,t.y+16,7,3,0,0,7);ctx.fill();return}
 const s=(Math.sin(ts*1.3+t.x*.013)+.5*Math.sin(ts*2.9+t.y*.02))*.035;ctx.save();ctx.translate(t.x,t.y+26);ctx.transform(1,0,-s,1,0,0);ctx.translate(-t.x,-(t.y+26));ART.tree(ctx,t.x,t.y,'doak');ctx.restore()}
/* the region areas (23-25): no ground of their own (the wide world's shows through), a camp with tents, a fire and a bank chest
   (the same chest as at the Lakeside: one unlock works everywhere), and scenery that stands up in 3D */
const RCAMP0={'23':{'f':[520,1520],'t':[[410,1440],[640,1450],[500,1640]],'c':[590,1580]},'24':{'f':[1600,1640],'t':[[1480,1580],[1720,1580],[1500,1740]],'c':[1670,1710]},'25':{'f':[1400,1640],'t':[[1280,1580],[1520,1570],[1300,1740]],'c':[1470,1710]},'26':{'f':[1120,2360],'t':[[1000,2290],[1240,2290],[1030,2450]],'c':[1200,2430]},'27':{'f':[1800,1400],'t':[[1680,1340],[1920,1340],[1700,1500]],'c':[1870,1470]},'28':{'f':[780,1540],'t':[],'c':[885,1535]},'29':{'f':[1400,1400],'t':[[1280,1340],[1520,1340],[1300,1500]],'c':[1470,1470]},'30':{'f':[500,1860],'t':[[380,1800],[620,1800],[400,1960]],'c':[570,1930]},'31':{'f':[2000,500],'t':[[1880,440],[2120,440],[1900,600]],'c':[2070,570]},'32':{'f':[1580,1640],'t':[[1460,1580],[1700,1580],[1490,1720]],'c':[1650,1710]}}; /* 28: the elven town's square (it2) */
const RCAMP=Object.assign(RCAMP0,Object.fromEntries(Object.keys(NRG).map(z=>[z,NRG[z].camp]))); /* + the new regions' camps (2b) */
for(const z in RCAMP){const q=RCAMP[z],pts=[q.f,q.c].concat(q.t,[[q.f[0]-120,q.f[1]-120],[q.f[0]+120,q.f[1]+120],[q.f[0]-120,q.f[1]+120],[q.f[0]+120,q.f[1]-120]]),[dx,dy]=fixSpot(+z,pts);if(dx||dy){for(const p_ of [q.f,q.c].concat(q.t)){p_[0]+=dx;p_[1]+=dy}}} /* a camp on open ground (the new world) */
for(const z in RCAMP){const q=RCAMP[z];NPCS.push({id:'lc',z:+z,x:q.c[0],y:q.c[1],n:'Bank chest',r:'Your bank',c:'#6a4a2a'})}
/* the bank chest, the cooking fire and the wandering trader's stop are on the elder's deck too (it2, 2026-12-15). The grove's camp (RCAMP[28]) keeps
   its spot on the ground for the teleport stone and the monsters, but its fire is out (nf): RCAMP[ELZ] has the one up here (not enumerable) */
RCAMP[28].nf=1;Object.defineProperty(RCAMP,ELZ,{value:{f:[955,1240],c:[945,1150],t:[]},enumerable:false});
{const n=NPCS.find(n=>n.id==='lc'&&n.z===28);n.z=ELZ;[n.x,n.y]=RCAMP[ELZ].c}
/* it2 (2026-12-10, the world 2x, 3a): about twice as many monsters out in the regions: a second of each (not the bosses) close to the first */
