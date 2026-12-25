/* ---- the bank square (zn 7): west of town along the road from the Smithy. A stone bank with columns, Marigold Finch
   in front of its steps, lamps, trees (choppable) and flowers. Drawn once into KBG; lamps animate in drawBankSq ---- */
const KBG=document.createElement('canvas');KBG.width=W;KBG.height=H;
const KLAMP=[[296,250],[504,250]],KTREE=[[60,110],[40,330],[110,470],[300,512],[540,512],[700,470],[584,96],[730,340],[180,300]];
CHOPT[7]=KTREE.map(([x,y])=>({x,y,k:'oak'}));
(function(){
 const g=KBG.getContext('2d'),pick=a=>a[Math.floor(Math.random()*a.length)];
 const px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 ART.ground(g,W,H,'bio',-800,0); /* the new grass, lined up with the world */
 /* the road in from town (east edge) and a cobbled square before the bank */
 const shape=ex=>{g.beginPath();g.ellipse(400,262,196+ex,74+ex,0,0,7);g.fill();g.lineCap='round';g.lineWidth=40+ex*2;g.beginPath();g.moveTo(420,250);g.lineTo(620,214);g.lineTo(830,206);g.stroke()};
 g.fillStyle=g.strokeStyle='#7d6444';shape(9);
 const sc=document.createElement('canvas');sc.width=W;sc.height=H;const sq=sc.getContext('2d');sq.fillStyle='#625e55';sq.fillRect(-VX,0,VWD(),H);
 const STN=['#a8a090','#9c9484','#b2aa98','#948c7c','#aaa292','#a09888'];
 for(let y=0,r=0;y<H;y+=9,r++)for(let x=-(r%2)*7;x<W;){const w=9+Math.floor(Math.random()*6);sq.fillStyle=pick(STN);sq.fillRect(x+1,y+1,w-2,7);
  sq.fillStyle='rgba(255,255,255,.2)';sq.fillRect(x+1,y+1,w-2,1);sq.fillStyle='rgba(0,0,0,.22)';sq.fillRect(x+1,y+7,w-2,1);x+=w}
 const mc=document.createElement('canvas');mc.width=W;mc.height=H;const mq=mc.getContext('2d');mq.fillStyle=mq.strokeStyle='#000';
 mq.beginPath();mq.ellipse(400,262,196,74,0,0,7);mq.fill();mq.lineCap='round';mq.lineWidth=40;mq.beginPath();mq.moveTo(420,250);mq.lineTo(620,214);mq.lineTo(830,206);mq.stroke();
 sq.globalCompositeOperation='destination-in';sq.drawImage(mc,0,0);g.drawImage(sc,0,0);
 /* the road south to the quarry (it2), under the square so they join; in the 3D ground too */
 cityPave(g,W,H,(q,ex)=>q.fillRect(376-ex,300,48+ex*2,H-300)); /* one city: cobbles */
 cityPave(g,W,H,(q,ex)=>{q.lineWidth=44+ex*2;q.lineCap='round';q.beginPath();q.moveTo(-30,250);q.lineTo(120,252);q.lineTo(230,262);q.stroke()}); /* the owner (2026-12-13): the road in from the west gate runs on to the square */
 {const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(KBG,0,0);TGRZ[7]=c} /* 3D: the ground before the bank */
 /* the bank: stone walls, a pediment, four columns, a big door, steps and a gold sign; 70% of its old size (it2, 2026-12-07) */
 g.save();g.translate(400,192);g.scale(.7,.7);g.translate(-400,-192);
 px(244,176,312,14,'rgba(0,0,0,.25)');
 px(250,58,300,124,'#b8b0a0');for(let y=62;y<180;y+=10)for(let x=252+(y%20?0:10);x<546;x+=20)px(x,y,18,8,pick(['#c2baaa','#b0a898','#bcb4a4']));
 g.fillStyle='#8a8070';g.beginPath();g.moveTo(236,62);g.lineTo(400,8);g.lineTo(564,62);g.fill();g.fillStyle='#d0c8b8';g.beginPath();g.moveTo(256,58);g.lineTo(400,16);g.lineTo(544,58);g.fill();
 px(236,58,328,8,'#7a7060');
 g.fillStyle='#e8c020';g.beginPath();g.arc(400,40,11,0,7);g.fill();g.fillStyle='#b8901a';g.beginPath();g.arc(400,40,7,0,7);g.fill();px(398,34,4,12,'#e8c020');
 for(const cx of [272,322,478,528]){px(cx-9,70,18,104,'#d8d0c0');px(cx-9,70,4,104,'#ece4d4');px(cx+5,70,4,104,'#b8b0a0');px(cx-12,66,24,6,'#c8c0b0');px(cx-12,172,24,6,'#c8c0b0')}
 px(370,104,60,74,'#4a3018');px(374,108,52,70,'#6a4424');px(399,108,2,70,'#3a2410');px(392,140,4,4,'#e8c020');px(404,140,4,4,'#e8c020');
 g.fillStyle='#4a3018';g.beginPath();g.arc(400,108,30,Math.PI,0);g.fill();g.fillStyle='#6a4424';g.beginPath();g.arc(400,108,26,Math.PI,0);g.fill();
 px(350,180,100,6,'#a8a090');px(340,186,120,6,'#988f80');
 px(340,74,120,22,'#2e2418');px(343,77,114,16,'#4a3a24');g.font='bold 13px "Courier New",monospace';g.textAlign='center';g.fillStyle='#000';g.fillText('BANK',401,91);g.fillStyle='#ffd860';g.fillText('BANK',400,90);g.restore();
 /* lamp posts, benches, trees and flowers */
 for(const [x,y] of KLAMP){px(x-2,y-34,4,34,'#2e2e34');px(x-6,y-40,12,8,'#3a3a44');px(x-4,y-38,8,4,'#ffd880');px(x-5,y-2,10,3,'#2e2e34')}
 for(const [x,y] of [[226,316],[574,316]]){px(x-22,y,44,6,'#7a5634');px(x-22,y-8,44,3,'#7a5634');px(x-20,y+6,3,6,'#4a3018');px(x+17,y+6,3,6,'#4a3018')}
 tcap(g,7,KTREE);KTREE.forEach(([x,y])=>{px(x-18,y+22,40,8,'rgba(0,0,0,.25)');px(x-5,y,10,28,'#5a3d22');px(x-5,y,3,28,'#6e4c2c');px(x-8,y+24,16,4,'#4a3218');
  g.fillStyle='#24601e';g.beginPath();g.arc(x,y-6,26,0,7);g.fill();g.fillStyle='#2e7426';g.beginPath();g.arc(x-6,y-12,18,0,7);g.arc(x+9,y-4,15,0,7);g.fill();
  g.fillStyle='#3c8a30';g.beginPath();g.arc(x-9,y-17,9,0,7);g.arc(x+4,y-14,7,0,7);g.fill();for(let k=0;k<6;k++)px(x-16+Math.random()*28,y-26+Math.random()*24,2,2,'#58a842')});
 for(let i=0;i<70;i++){const x=10+Math.random()*780,y=200+Math.random()*340;if(Math.hypot((x-400)/210,(y-262)/88)<1||(x>560&&y>180&&y<236)||KTREE.some(([a,b])=>Math.hypot(a-x,b-y)<34))continue;
  const c=pick(['#e84848','#f0d040','#e070c0','#ffffff','#8ab0ff']);prop(7,'flower',x+1,y+5,{c});px(x,y,3,3,c);px(x+1,y+1,1,1,'#ffe060');px(x+1,y+3,1,3,'#2e6a22')}
 /* the road south to the quarry (it2), and its sign */
 px(441,470,4,22,'#5e3e22');px(418,460,56,15,'#3a2414');px(419,461,54,13,'#7a5634');g.font='bold 9px "Courier New",monospace';g.textAlign='center';g.fillStyle='#000';g.fillText('QUARRY v',447,471);g.fillStyle='#f8e0a0';g.fillText('QUARRY v',446,470);
 /* signpost back to town */
 px(767,236,4,22,'#5e3e22');px(744,226,52,15,'#3a2414');px(745,227,50,13,'#7a5634');px(745,227,50,1,'#9a7650');
 g.font='bold 9px "Courier New",monospace';g.textAlign='center';g.fillStyle='#000';g.fillText('TOWN >',771,237);g.fillStyle='#f8e0a0';g.fillText('TOWN >',770,236);
})();
/* ===== MARIGOLD FINCH'S LINES: add, change or remove phrases here =====
   One phrase per line, in quotes, with a comma after each. Keep them short (about 40 letters or fewer) so the bubble
   fits. He says one at random every 8 to 14 seconds (you see it inside the bank), and it stays up for 4 seconds. */
/* Marigold Finch used to stroll round the paved square; since it2's 3a (2026-12-09) he stands behind his counter in the
   bank and faces you when you come close. For show only, never part of the world or the fight. */
const BK={};
function bkStep(){const n=NPCS.find(q=>q.id==='bk');if(!n)return n;const now=performance.now();n.bw=null; /* it2 (2026-12-09, 3a): he works behind his counter inside the bank now */
return n} /* what he says comes from his file, npcs/banker.js, like everyone else's */
/* a speech bubble with its tail at (x, y) */
function sayBub(s,x,y){if(!s)return;ctx.font='bold 11px "Courier New",monospace';const LS=wrap(s,30),w=Math.ceil(Math.max(...LS.map(q=>ctx.measureText(q).width)))+12,h=5+13*LS.length,l=Math.round(x-w/2),t=Math.round(y-h-6); /* long lines wrap (it2) */
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(l+2,t+2,w,h);ctx.fillStyle='#fffbe8';ctx.fillRect(l,t,w,h);ctx.strokeStyle='#3a2414';ctx.lineWidth=1.5;ctx.strokeRect(l+.5,t+.5,w-1,h-1);
 ctx.fillStyle='#fffbe8';ctx.beginPath();ctx.moveTo(x-4,t+h-1);ctx.lineTo(x,y);ctx.lineTo(x+4,t+h-1);ctx.fill();ctx.beginPath();ctx.moveTo(x-4,t+h);ctx.lineTo(x,y);ctx.lineTo(x+4,t+h);ctx.stroke();
 ctx.fillStyle='#2a1a10';ctx.textAlign='center';LS.forEach((q,i)=>ctx.fillText(q,l+w/2,t+13+i*13))}
/* the bank's coin piles (the owner, 2026-12-12): in front of the bank, for villagers only. One whose walk stops by a pile
   bends over it and counts the coins (a clink if you're close); you can look but not take. Show only, like their walking */
/* lots of little piles, 1 to 5 coins each (the owner: "more stacks fewer coins"): [x, y, coins] */
const CPZ=7,CPILE=[[296,236,2],[322,256,4],[350,238,1],[344,280,3],[372,262,5],[390,240,2],[414,276,1],[430,248,3],[454,266,4],[476,240,1],[488,282,2],[508,256,3]];
const COFF=[[0,0,0],[3.4,0,2],[-3,0,1.6],[.6,0,-3],[.4,1,.3]]; /* where each coin lies: the 5th sits on the 1st */
const COIN3=k=>()=>{const F=[];for(let i=0;i<k;i++){const [x,y,z]=COFF[i];for(const f of lat3(x,y,z,2.8,2.8,.9,8,i%2?'#d8a828':'#ecc444'))F.push(f)}return F};
function coinGlint(x,y){const t=performance.now()/1000;ctx.fillStyle='#fff6c0';for(let i=0;i<3;i++){const a=t*2+i*2.1,gx=x+Math.cos(a)*6,gy=y-8-((t*20+i*7)%14);ctx.fillRect(gx-1,gy-3,2,6);ctx.fillRect(gx-3,gy-1,6,2)}}
function drawCoins(c){const [x,y]=c,busy=NPCS.some(n=>n.cnt===c&&(n.bw&&n.bw.pk||performance.now()<(n.cntT||0)));
 if(V3W){const o=WO[DZ]||[0,0],z=DZ;UP3.push({wx:o[0]+x,wy:o[1]+y,f:()=>{OX3=o[0];OY3=o[1];const d=DZ;DZ=z;U3(x,y);sh3(x,y,4+c[2]);m3('coins'+c[2],COIN3(c[2]),x,y,CAMYAW,8,false,{st:1});U1(x,y);if(busy)coinGlint(x,y);DZ=d}});return}
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x,y+2,4+c[2],3,0,0,7);ctx.fill();for(const [dx,,dy] of COFF.slice(0,c[2])){ctx.fillStyle='#b8901a';ctx.fillRect(x+dx-2,y+dy-1,4,2);ctx.fillStyle='#e8c040';ctx.fillRect(x+dx-2,y+dy-2,4,1)}if(busy)coinGlint(x,y)}
function coinCount(n,now){if(P.zn!==CPZ)return;const c=CPILE.find(([x,y])=>Math.hypot(x-n.x,y-n.y-10)<18);if(!c)return;const dx=c[0]-n.x,dy=c[1]-n.y-10,d=Math.hypot(dx,dy)||1;
 n.bw={fx:dx/d,fy:dy/d,wk:0,pk:1};n.cnt=c;n.wait=Math.max(n.wait||0,now+3000);if(Math.hypot(P.x-n.x,P.y-n.y)<160)sfx('coin')}
