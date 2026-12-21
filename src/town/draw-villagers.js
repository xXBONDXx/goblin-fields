/* each villager's body style: the knights are tall heroes, everyone else gets one of the five, fixed by their name */
const KNIGHTS=['q','d'];
const npcBody=n=>n.shape!=null?n.shape:KNIGHTS.includes(n.id)?2:[...n.n].reduce((h,ch)=>(h*31+ch.charCodeAt(0))>>>0,7)%BODY.length;
/* a villager's own look, in classic shapes, drawn on HX */
function npcFig(n,x,y){const ctx=HX;
 const c=n.c,sk=n.sk||'#e8c090';
 ctx.fillStyle='rgba(18,10,4,.8)';ctx.fillRect(x-10,y-6,20,21);ctx.fillRect(x-13,y-5,26,12);ctx.beginPath();ctx.arc(x,y-10,9.2,0,7);ctx.fill();
 ctx.fillStyle=shade(c,-50);ctx.fillRect(x-7,y+6,6,8);ctx.fillRect(x+1,y+6,6,8);ctx.fillStyle='#2a1a0e';ctx.fillRect(x-7,y+12,6,2);ctx.fillRect(x+1,y+12,6,2);
 ctx.fillStyle=c;ctx.fillRect(x-9,y-5,18,12);ctx.fillStyle=shade(c,-30);ctx.fillRect(x+4,y-4,5,10);ctx.fillStyle=shade(c,25);ctx.fillRect(x-8,y-4,2,9);
 ctx.fillStyle=shade(c,-15);ctx.fillRect(x-12,y-4,3,9);ctx.fillRect(x+9,y-4,3,9);ctx.fillStyle=sk;ctx.fillRect(x-12,y+5,3,3);ctx.fillRect(x+9,y+5,3,3);
 ctx.fillStyle='#3a2614';ctx.fillRect(x-9,y+5,18,2);
 ctx.fillStyle=sk;ctx.beginPath();ctx.arc(x,y-10,8,0,7);ctx.fill();ctx.fillStyle=shade(sk,-28);ctx.fillRect(x-5,y-4,10,1);ctx.fillRect(x+5,y-12,2,6);
 ctx.fillStyle='#222';ctx.fillRect(x-4,y-11,2,2);ctx.fillRect(x+2,y-11,2,2);
 if(n.id==='w'){ctx.fillStyle='#4a3a2a';ctx.fillRect(x-6,y-3,12,15);ctx.fillStyle='#c03030';ctx.fillRect(x-8,y-18,16,4);ctx.fillStyle='#888';ctx.fillRect(x+10,y-12,9,6);ctx.fillStyle='#8b5a2b';ctx.fillRect(x+13,y-8,3,18)}
 else if(n.id==='mo'){ /* Old Marlo: a yellow sou'wester, a white beard and a pipe */
  ctx.fillStyle='#e8e4dc';ctx.beginPath();ctx.moveTo(x-7,y-9);ctx.lineTo(x+7,y-9);ctx.lineTo(x+4,y+1);ctx.lineTo(x,y+3);ctx.lineTo(x-4,y+1);ctx.fill();ctx.fillStyle='#d8d4cc';ctx.fillRect(x-3,y-7,6,2);
  ctx.fillStyle='#e8c020';ctx.beginPath();ctx.arc(x,y-14,9,Math.PI,0);ctx.fill();ctx.fillRect(x-12,y-15,24,3);ctx.fillStyle='#b89010';ctx.fillRect(x-12,y-13,24,1);
  ctx.fillStyle='#5a3a1e';ctx.fillRect(x+4,y-6,8,2);ctx.fillRect(x+11,y-9,3,4);ctx.fillStyle='rgba(220,220,220,.6)';ctx.fillRect(x+12,y-13-Math.round(Math.sin(performance.now()/300)*2),2,2)}
 else if(n.id==='a'){ctx.fillStyle='#aab';ctx.beginPath();ctx.arc(x,y-11,9,Math.PI,0);ctx.fill();ctx.fillStyle='#4a6ad0';ctx.fillRect(x-17,y-3,8,12);ctx.fillStyle='#e8c040';ctx.fillRect(x-14,y-1,2,8)}
 else if(n.id==='h'){ctx.fillStyle='#222';ctx.fillRect(x-8,y-24,16,10);ctx.fillRect(x-11,y-15,22,3);ctx.fillStyle='#3a3a48';ctx.fillRect(x-9,y-5,18,18);ctx.fillStyle='#e8c040';ctx.fillRect(x-1,y-3,2,10);ctx.fillStyle='#eee';ctx.fillRect(x+10,y,9,12);ctx.fillStyle='#8b5a2b';ctx.fillRect(x+11,y+1,7,2)}
 else if(n.id==='bk'){ /* Banker Ben N: a kippah, short braids, tzitzit, a gold waistcoat and a ledger */
  ctx.fillStyle='#3a2414';ctx.beginPath();ctx.arc(x,y-12,8.4,Math.PI,0);ctx.fill();ctx.fillRect(x-8,y-13,16,3);
  ctx.fillStyle='#1e2a5a';ctx.beginPath();ctx.ellipse(x,y-19,5.5,2.8,0,Math.PI,0);ctx.fill();ctx.fillStyle='#c8a030';ctx.fillRect(x-5,y-19,10,1); /* kippah */
  for(const d of[-1,1])for(let i=0;i<4;i++){ctx.fillStyle=i%2?'#3a2414':'#4a2e1a';ctx.fillRect(x+d*9-2+(i%2?d:0),y-12+i*3,4,3)}
  ctx.fillStyle='#c8a030';ctx.fillRect(x-11,y,4,2);ctx.fillRect(x+7,y,4,2);
  for(const d of[-1,1])for(let j=0;j<3;j++){ctx.fillStyle=j===1?'#3a5ab0':'#f4f2ea';ctx.fillRect(x+d*(6+j*1.5)-.5,y+5,1,7-j)} /* tzitzit */
  ctx.fillStyle=shade(sk,-14);ctx.fillRect(x-1,y-9,2,3);
  ctx.fillStyle='#c8a030';ctx.fillRect(x-5,y-1,10,7);ctx.fillStyle='#fff';ctx.fillRect(x-1,y-1,2,4);ctx.fillStyle='#2a2a2a';ctx.fillRect(x-1,y+2,2,1);
  ctx.fillStyle='#6a2a1a';ctx.fillRect(x+10,y-2,9,12);ctx.fillStyle='#e8d8b0';ctx.fillRect(x+11,y-1,7,10);ctx.fillStyle='#8a7a5a';ctx.fillRect(x+12,y+1,5,1);ctx.fillRect(x+12,y+4,5,1)}
 else if(n.id==='q'){ctx.fillStyle='#aab';ctx.beginPath();ctx.arc(x,y-11,9,Math.PI,0);ctx.fill();ctx.fillRect(x-9,y-11,18,4);ctx.fillStyle='#111';ctx.fillRect(x-5,y-10,10,2);ctx.fillStyle='#3a5ab0';ctx.fillRect(x-1,y-26,3,8);ctx.fillStyle='#eee';ctx.fillRect(x-6,y-3,12,15);ctx.fillStyle='#e8c040';ctx.fillRect(x-1,y-2,2,13);ctx.fillRect(x-5,y+2,10,2);ctx.fillStyle='#ccd';ctx.fillRect(x+12,y-14,3,24);ctx.fillStyle='#8b5a2b';ctx.fillRect(x+10,y+4,7,3)}
 else if(n.id==='v'){ctx.fillStyle='#2a1f3a';ctx.beginPath();ctx.arc(x,y-11,10,Math.PI,0);ctx.fill();ctx.fillRect(x-10,y-11,20,4);ctx.fillStyle='#000';ctx.fillRect(x-7,y-10,14,3);ctx.fillStyle='#e8c040';ctx.fillRect(x-5,y,3,3);ctx.fillStyle='#6f6';ctx.fillRect(x+1,y+3,3,3);ctx.fillStyle='#f66';ctx.fillRect(x-2,y+7,3,3)}
 else if(n.id==='s'){ctx.fillStyle='#2a6a3a';ctx.fillRect(x-10,y-20,20,5);ctx.fillRect(x-6,y-26,12,6);ctx.fillStyle='#eee';ctx.fillRect(x-6,y-3,12,15);ctx.fillStyle='#c8a060';ctx.beginPath();ctx.arc(x+14,y+6,7,0,7);ctx.fill()}
 else if(n.id==='g'){ctx.fillStyle='#eee8d8';ctx.fillRect(x-6,y-2,12,14);ctx.fillStyle='#d0b070';ctx.beginPath();ctx.ellipse(x,y-16,12,3,0,0,7);ctx.fill();ctx.fillRect(x-6,y-21,12,5);ctx.fillStyle='#3a7ab0';ctx.fillRect(x-6,y-18,12,2)}
 else if(n.id==='c'){ctx.fillStyle='#e070b0';ctx.fillRect(x-8,y-19,16,5);ctx.fillRect(x-9,y-15,3,10);ctx.fillRect(x+6,y-15,3,10);ctx.beginPath();ctx.arc(x,y-22,5,0,7);ctx.fill();ctx.fillStyle='#c05050';ctx.fillRect(x-1,y-6,3,1);
  ctx.fillStyle='#b04a8a';ctx.beginPath();ctx.moveTo(x-9,y+4);ctx.lineTo(x+9,y+4);ctx.lineTo(x+12,y+14);ctx.lineTo(x-12,y+14);ctx.fill();
  ctx.strokeStyle='#ddd';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x+11,y-4);ctx.lineTo(x+19,y+4);ctx.moveTo(x+19,y-4);ctx.lineTo(x+11,y+4);ctx.stroke();}
 else{ctx.fillStyle='#aaa';ctx.beginPath();ctx.arc(x,y-11,9,Math.PI,0);ctx.fill();ctx.fillStyle='#d03030';ctx.fillRect(x-1,y-26,3,8);ctx.fillStyle='#8b5a2b';ctx.fillRect(x+13,y-30,3,46);ctx.fillStyle='#ddd';ctx.beginPath();ctx.moveTo(x+11,y-30);ctx.lineTo(x+14.5,y-40);ctx.lineTo(x+18,y-30);ctx.fill()}
}
function drawNpc(n,hl){if(V3W&&!ibSee(DZ,n.x,n.y))return;
 if(V3W){if(n.id==='hd')return;const o=WO[DZ]||[0,0],z=DZ;UP3.push({wx:o[0]+n.x,wy:o[1]+n.y+10,f:()=>{OX3=o[0];OY3=o[1];const d=DZ;DZ=z;npc3(n,hl);DZ=d}});return}
 const x=n.x,y=n.y;if(n.id==='hd')return;
 if(n.id==='lb'||n.id==='mk'){ /* a notice board: two posts, a roof, pinned scores */
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x,y+12,24,5,0,0,7);ctx.fill();
  if(hl){ctx.strokeStyle='#ff0';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y+12,28,7,0,0,7);ctx.stroke()}
  ctx.fillStyle='#4a2e18';ctx.fillRect(x-20,y-30,4,42);ctx.fillRect(x+16,y-30,4,42);ctx.fillStyle='#7a4e2a';ctx.fillRect(x-22,y-30,44,26);ctx.fillStyle='#5a3a20';ctx.fillRect(x-22,y-30,44,2);ctx.fillRect(x-22,y-6,44,2);
  ctx.fillStyle='#6a2a1a';ctx.beginPath();ctx.moveTo(x-26,y-30);ctx.lineTo(x,y-40);ctx.lineTo(x+26,y-30);ctx.fill();
  ctx.fillStyle='#efe6cc';ctx.fillRect(x-18,y-26,16,18);ctx.fillRect(x+2,y-26,16,18);ctx.fillStyle='#f8a';ctx.fillRect(x-16,y-24,12,2);ctx.fillStyle='#f86';ctx.fillRect(x+4,y-24,12,2);
  ctx.fillStyle='#8a7a5a';for(let i=0;i<4;i++){ctx.fillRect(x-16,y-20+i*3,10-(i%2)*3,1);ctx.fillRect(x+4,y-20+i*3,10-(i%2)*3,1)}
  tx(n.n,x,y-46,'#ffd860',11,'center');return}
 if(n.id==='lc'||n.id==='kc'){const op=n.id==='lc'?lcOpen(n):G.kch; /* the Lakeside and keep bank chests: iron-bound, a gold lock (a padlock until it's unlocked) */
  ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x,y+12,20,5,0,0,7);ctx.fill();
  if(hl){ctx.strokeStyle='#ff0';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y+12,24,7,0,0,7);ctx.stroke()}
  ctx.fillStyle='#3a2414';ctx.fillRect(x-19,y-14,38,26);ctx.fillStyle='#7a4e2a';ctx.fillRect(x-17,y-4,34,14);ctx.fillStyle='#8e5e34';ctx.fillRect(x-17,y-12,34,7);
  ctx.fillStyle='#a87a48';ctx.fillRect(x-17,y-12,34,2);ctx.fillStyle='#4a4a52';for(const bx of [-13,9])ctx.fillRect(x+bx,y-14,4,26);ctx.fillRect(x-19,y-5,38,2);
  ctx.fillStyle='#e8c040';ctx.fillRect(x-3,y-6,6,7);ctx.fillStyle='#3a2414';ctx.fillRect(x-1,y-4,2,3);
  if(!op){ctx.strokeStyle='#bbb';ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y+4,4,Math.PI,0);ctx.stroke();ctx.fillStyle='#888';ctx.fillRect(x-5,y+4,10,8)}
  tx(n.n,x,y-30,'#ff0',11,'center');tx(op?n.r:'Locked',x,y-19,op?'#fff':'#f88',9,'center');return}
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x,y+14,13,5,0,0,7);ctx.fill();
 if(hl){ctx.strokeStyle='#ff0';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y+14,17,7,0,0,7);ctx.stroke()}
 ctx.save();ctx.translate(0,n.bw?(n.bw.pk?3:-Math.abs(Math.sin(n.bw.wk))*1.5):Math.round(Math.sin(performance.now()/450+n.x*.07)*1.2)); /* idle breathing; Ben N's walk */
 const b=npcBody(n);styleDraw(x,y,b,(c,x,y,bb)=>{HX=c;sT(c,bodyT(bb,x,y),()=>{c.beginPath();c.rect(x-60,y-3.5,120,80);c.clip();npcFig(n,x,y)});sT(c,headT(bb,x,y),()=>{c.beginPath();c.rect(x-60,y-90,120,86.5);c.clip();npcFig(n,x,y)});HX=ctx});
 if(n.id==='c'&&!G.styled)tx('!',x,y-34-(b===2?10:b===1?6:0)+Math.sin(Date.now()/180)*3,'#ff0',20,'center');
 ctx.restore();
 {const up=(n.id==='c'&&!G.styled?14:0)+(npcBody(n)===2?10:npcBody(n)===1?6:0);tx(n.n,x,y-44-up,'#ff0',11,'center');tx(n.r,x,y-32-up,'#fff',9,'center');if(n.say)sayBub(n.say,x,y-56-up)}
}
function drawTown(){DZ=P.zn;
 if(DHZ(P.zn)){drawHall(P.zn);return}if(inWorld(P.zn)){drawWorld();return}if(CVZ(P.zn)){drawCave(P.zn);return}if(P.zn===8){drawIsle();return}}
function drawTown0(){
 ctx.drawImage(V3W&&TGR0?gFade(grArea(TGR0,0),0):townBg,0,0);drawTownFx();if(V3W){town3();trees3(0)}else drawFelled(0);drawGsp(0);if(P.zn===0&&FSZ.has(0))drawSpots(); /* the regions' fishing spots out in the open */
 zt(()=>tx('TOWN SQUARE',230,20,'#f8e0a0',14,'center'));
 const nr=near(),all=NPCS.filter(n=>!n.z&&ibSee(0,n.x,n.y)).map(n=>({y:n.y,f:()=>drawNpc(n,n===nr)}));
 if(ONLINE){for(const p of PL)if(p&&!p.left&&(WP!=='fight'||p.tw)&&!p.zn&&ibSee(0,p.x,p.y)){all.push({y:p.y,f:()=>{drawPlayer(p,true);if(p.busy&&p!==P)tx('...',p.x,p.y-46,'#fff',14,'center')}});if(!p.busy)petFollow(p,all)}}
 else if(P.zn===DZ){all.push({y:P.y,f:()=>drawPlayer(P,true)});petFollow(P,all)}
 all.sort((a,b)=>a.y-b.y).forEach(o=>o.f());if(!nr)drawChop();
 zt(()=>{tx(nr?'[E] or click: talk to '+nr.n+' ('+nr.r+')':nearFire()&&!CKP&&G.inv.some(v=>ckR(v))?'[E] cook your raw food on the campfire':'WASD to walk. Press E or click a villager to talk.',W/2,H-16,'#ff0',13,'center');}); /* it2: the Characters button is now Leave game in the options, as online */
 if(!V3W)tx(G.house.own?'YOUR HOUSE':'FOR SALE',400,482,G.house.own?'#8f8':'#f88',13,'center');
}

