/* ---- the north road (zn 5): out of town through the north gate, a road up to the dungeon keep, with Olwen's
   stall, Captain Garrick at the gate and Sir Aldric by the road. Drawn once into NBG; torches animate in drawNorth ---- */
const NBG=document.createElement('canvas');NBG.width=W;NBG.height=H;
(function(){
 const g=NBG.getContext('2d'),pick=a=>a[Math.floor(Math.random()*a.length)];
 const px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 ART.ground(g,W,H,'bio',0,-560); /* the new grass, lined up with the world */
 /* the road: a dirt edge, then cobbles; a small square in front of the keep */
 const road=(ex,col)=>{g.fillStyle=g.strokeStyle=col;g.lineCap='round';g.beginPath();g.ellipse(400,214,150+ex,44+ex,0,0,7);g.fill();g.lineWidth=40+ex*2;g.beginPath();g.moveTo(400,214);g.lineTo(400,H+20);g.stroke();g.lineWidth=32+ex*2;g.beginPath();g.moveTo(320,236);g.lineTo(250,262);g.lineTo(190,262);g.stroke()};
 road(8,'#7d6444');
 for(let i=0;i<900;i++){const x=Math.random()*W|0,y=Math.random()*H|0;if(g.getImageData(x,y,1,1).data[0]===125)px(x,y,2,2,pick(['#6e5638','#8f7650','#735a3a']))}
 const mc=document.createElement('canvas');mc.width=W;mc.height=H;const mq=mc.getContext('2d');
 mq.fillStyle='#625e55';mq.fillRect(-VX,0,VWD(),H);const STN=['#a8a090','#9c9484','#b2aa98','#948c7c','#aaa292','#a09888'];
 for(let y=0,r=0;y<H;y+=9,r++)for(let x=-(r%2)*7;x<W;){const w=9+Math.floor(Math.random()*6);mq.fillStyle=pick(STN);mq.fillRect(x+1,y+1,w-2,7);mq.fillStyle='rgba(0,0,0,.22)';mq.fillRect(x+1,y+7,w-2,1);x+=w}
 const kc=document.createElement('canvas');kc.width=W;kc.height=H;const kq=kc.getContext('2d');kq.fillStyle=kq.strokeStyle='#000';kq.lineCap='round';kq.beginPath();kq.ellipse(400,214,150,44,0,0,7);kq.fill();kq.lineWidth=40;kq.beginPath();kq.moveTo(400,214);kq.lineTo(400,H+20);kq.stroke();kq.lineWidth=32;kq.beginPath();kq.moveTo(320,236);kq.lineTo(250,262);kq.lineTo(190,262);kq.stroke();
 mq.globalCompositeOperation='destination-in';mq.drawImage(kc,0,0);
 g.drawImage(mc,0,0);
 {const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(NBG,0,0);TGRZ[5]=c} /* 3D: the ground before the keep, stall and fence */
 /* the dungeon keep */
 px(330,166,148,6,'rgba(0,0,0,.3)');px(326,34,148,132,'#4a4a52');
 for(let y=36,r=0;y<164;y+=10,r++)for(let x=326-(r%2)*10;x<474;x+=20){px(Math.max(326,x+1),y,Math.min(18,474-Math.max(326,x+1)),8,pick(['#6a6a74','#62626c','#5c5c66','#70707a']));px(Math.max(326,x+1),y,Math.min(18,474-Math.max(326,x+1)),1,'rgba(255,255,255,.12)')}
 for(let i=0;i<8;i++){px(326+i*20,25,12,11,'#62626c');px(326+i*20,25,12,1,'#8a8a94')}
 g.fillStyle='#7a7a84';g.beginPath();g.moveTo(360,166);g.lineTo(360,96);g.arc(400,96,40,Math.PI,0);g.lineTo(440,166);g.fill();
 g.fillStyle='#0c0a0e';g.beginPath();g.moveTo(368,166);g.lineTo(368,96);g.arc(400,96,32,Math.PI,0);g.lineTo(432,166);g.fill();
 for(let i=0;i<8;i++)px(373+i*8,70,2,40,'#3a3a40');px(368,108,64,3,'#3a3a40');
 px(394,58,12,10,'#8a8a94');px(396,60,8,6,'#e8e4d8');px(397,62,2,2,'#111');px(401,62,2,2,'#111');
 px(352,166,96,5,'#8a8a92');px(346,171,108,5,'#76767e');
 [[336,56],[446,56]].forEach(([x,y])=>{px(x,y,18,44,'#8a1a2a');g.fillStyle='#8a1a2a';g.beginPath();g.moveTo(x,y+44);g.lineTo(x+9,y+52);g.lineTo(x+18,y+44);g.fill();px(x+6,y+12,6,6,'#e8c040');px(x,y,18,3,'#5a1018')});
 px(360,38,80,17,'#2e2e34');px(362,40,76,13,'#4a4a54');g.font='bold 11px "Courier New",monospace';g.textAlign='center';g.fillStyle='#000';g.fillText('DUNGEON',401,51);g.fillStyle='#f8e0a0';g.fillText('DUNGEON',400,50);
 NTORCH.forEach(([x,y])=>{px(x-2,y+2,4,10,'#2a2a2a');px(x-4,y,8,4,'#3a3a3a')});
 /* Olwen's supplies stall, by the dungeon gate: a mirror of Pip's with a green awning, bread, fish and potions */
 px(240,226,96,6,'rgba(0,0,0,.25)');px(246,178,6,50,'#5e3e22');px(328,178,6,50,'#5e3e22');px(240,210,100,18,'#8a6038');px(240,210,100,2,'#a87a4a');px(240,226,100,2,'#5e3e22');
 for(let i=0;i<7;i++){px(232+i*16,166,16,16,i%2?'#ece4cc':'#3a8a4a');g.fillStyle=i%2?'#ece4cc':'#3a8a4a';g.beginPath();g.arc(240+i*16,182,8,0,Math.PI);g.fill()}
 px(232,164,112,3,'#26602e');
 g.fillStyle='#c8964a';g.beginPath();g.ellipse(256,204,8,5,0,0,7);g.fill();px(252,202,1,3,'#8a5a2a');px(256,202,1,3,'#8a5a2a');
 g.fillStyle='#8aa868';g.beginPath();g.ellipse(282,205,9,4,0,0,7);g.fill();px(290,202,4,6,'#8aa868');px(276,204,2,2,'#111');
 px(302,197,7,11,'rgba(120,200,240,.8)');px(303,194,5,3,'#ccd');px(314,197,7,11,'rgba(120,200,240,.8)');px(315,194,5,3,'#ccd');
 /* trees, a fence and a signpost along the road */
 for(let x=24;x<W;x+=24)if(x<370||x>430){px(x,296,4,18,'#6e4c2c');}px(20,300,350,3,'#8a6440');px(432,300,350,3,'#8a6440');px(20,308,350,3,'#8a6440');px(432,308,350,3,'#8a6440');
 const oak=(x,y)=>ART.oak(g,x,y);
 const pine=(x,y)=>ART.pine(g,x,y);
 const NP_=[[60,60],[130,40],[200,70],[600,50],[680,80],[750,40],[40,150],[760,160],[560,120]],NO_=[[80,350],[190,410],[90,480],[250,500],[610,350],[700,420],[570,490],[730,500],[300,360]];
 tcap(g,5,NP_,-4);tcap(g,5,NO_);for(const [x,y] of NP_)pine(x,y);for(const [x,y] of NO_)oak(x,y);
 CHOPT[5]=NP_.filter(([x,y])=>y>=120).map(([x,y])=>({x,y:y-4,k:'tree'})) /* the pines up by the keep wall are out of reach */.concat(NO_.map(([x,y])=>({x,y,k:'oak'})));
 for(let i=0;i<40;i++){const x=Math.random()*W,y=290+Math.random()*250;if(Math.abs(x-400)>40&&Math.abs(x-470)>30){const c=pick(['#e84848','#f0d040','#ffffff','#8ab0ff']);prop(5,'flower',x+1,y+4,{c});px(x,y,3,3,c)}}
 px(342,470,4,24,'#5e3e22');px(318,460,52,15,'#3a2414');px(319,461,50,13,'#7a5634');g.font='bold 9px "Courier New",monospace';g.textAlign='center';g.fillStyle='#000';g.fillText('v TOWN',345,471);g.fillStyle='#f8e0a0';g.fillText('v TOWN',344,470);
})();
/* the dungeon keep's guards: two at the gate, two walking the fence (only for show: they move with the clock) */
const GLOOK={name:'Guard',sex:0,skin:2,hair:0,hc:0,shirt:2,legs:4,body:2}; /* guards are knights: tall heroic */
function guards(t){const pp=(a,b,sp,o)=>{const L=b-a,q=((t*sp+o)%(2*L)+2*L)%(2*L);return q<L?[a+q,1]:[b-(q-L),-1]};
 const [x1,d1]=pp(60,330,38,0),[x2,d2]=pp(470,740,38,140);
 return [{x:346,y:176,mv:0,f:1},{x:454,y:176,mv:0,f:-1},{x:x1,y:326,mv:1,f:d1},{x:x2,y:326,mv:1,f:d2}]}
function drawGuard(g,t){const an={mv:g.mv,wk:t*9};ctx.save();ctx.translate(g.x,g.y+(g.mv?-Math.abs(Math.sin(an.wk))*1.5:0));if(g.f<0)ctx.scale(-1,1);
 drawHero(0,0,GLOOK,false,an,[0,0,0]);
 ctx.fillStyle='#5a3d22';ctx.fillRect(10,-30,2,44);ctx.fillStyle='#c8c8d0';ctx.beginPath();ctx.moveTo(8,-30);ctx.lineTo(11,-38);ctx.lineTo(14,-30);ctx.fill();ctx.restore()}
function drawNorth(){
 ctx.drawImage(bgz(NBG,5),0,0);drawFelled(5);drawGsp(5);;const t=performance.now()/1000;if(V3W)north3(t);else for(const [x,y] of NTORCH)flame(x,y-3,t,1);
 zt(()=>tx('THE NORTH ROAD',W/2,20,'#f8e0a0',13,'center'));
 const nr=near(),all=NPCS.filter(n=>n.z===5).map(n=>({y:n.y,f:()=>drawNpc(n,n===nr)}));
 if(!V3W)for(const g of guards(t))all.push({y:g.y,f:()=>drawGuard(g,t)});
 if(ONLINE){for(const p of PL)if(p&&!p.left&&(WP!=='fight'||p.tw)&&p.zn===5){all.push({y:p.y,f:()=>{drawPlayer(p,true);if(p.busy&&p!==P)tx('...',p.x,p.y-46,'#fff',14,'center')}});if(!p.busy)petFollow(p,all)}}
 else if(P.zn===DZ){all.push({y:P.y,f:()=>drawPlayer(P,true)});petFollow(P,all)}
 all.sort((a,b)=>a.y-b.y).forEach(o=>o.f());if(!nr)drawChop();
 zt(()=>tx(nr?'[E] or click: talk to '+nr.n+' ('+nr.r+')':'The dungeon keep. Town is back south.',W/2,H-16,'#ff0',13,'center'));
}
function flame(x,y,t,s){const f=Math.sin(t*13+x)*.5+Math.sin(t*7.3+y)*.5,r=24*s;
 const gr=ctx.createRadialGradient(x,y,1,x,y,r);gr.addColorStop(0,'rgba(255,200,90,'+(.32+.08*f)+')');gr.addColorStop(1,'rgba(255,160,40,0)');ctx.fillStyle=gr;ctx.fillRect(x-r,y-r,r*2,r*2);
 ctx.fillStyle='#ff9a2a';ctx.beginPath();ctx.moveTo(x-3*s,y+3);ctx.quadraticCurveTo(x+f,y-(9+2*f)*s,x+3*s,y+3);ctx.fill();ctx.fillStyle='#ffe080';ctx.fillRect(x-1,y-1,2,4)}
/* the moving parts of the town: fountain water, lamps, torches, chimney smoke, butterflies */
function drawTownFx(){
 const t=performance.now()/1000;
 ctx.save();ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4+Math.PI/8;ctx.lineTo(400+Math.cos(a)*40,322+Math.sin(a)*40)}ctx.clip();
 ctx.fillStyle='#3672b0';ctx.fillRect(358,280,84,84);ctx.fillStyle='rgba(120,180,230,.35)';ctx.fillRect(358,280,84,30);
 for(let i=0;i<3;i++){const r=(t*12+i*13)%38;ctx.strokeStyle='rgba(210,235,255,'+(.55*(1-r/38))+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(400,322,r,0,7);ctx.stroke()}
 for(let i=0;i<5;i++){const a=t*.6+i*1.3;ctx.fillStyle='rgba(255,255,255,'+(.4+.4*Math.sin(t*3+i))+')';ctx.fillRect(400+Math.cos(a)*(14+i*4),322+Math.sin(a)*(10+i*3),2,1)}
 ctx.restore();if(V3W)return; /* 3D: the fountain, lamps, chimneys stand up as models */
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(402,324,9,4,0,0,7);ctx.fill();
 ctx.fillStyle='#8a8a94';ctx.fillRect(396,298,8,24);ctx.fillStyle='#a8a8b2';ctx.fillRect(396,298,3,24);
 ctx.fillStyle='#9a9aa4';ctx.beginPath();ctx.ellipse(400,298,13,5,0,0,7);ctx.fill();ctx.fillStyle='#4a86c0';ctx.beginPath();ctx.ellipse(400,297,10,3,0,0,7);ctx.fill();
 for(let i=0;i<12;i++){const p=(t*1.3+i/12)%1,a=i/12*Math.PI*2,d=p*24;ctx.fillStyle='rgba(200,230,255,'+(1-p)+')';ctx.fillRect(400+Math.cos(a)*d,294+Math.sin(a)*d*.6-Math.sin(p*Math.PI)*12+p*20,2,2)}
 for(const [x,y] of TLAMP)flame(x,y-35,t,.7);
 for(const [x,y] of TTORCH)flame(x,y-3,t,1);
 for(const [x,y] of TCHIM)for(let i=0;i<4;i++){const p=(t*.3+i/4)%1;ctx.globalAlpha=.35*(1-p);ctx.fillStyle='#e0e0e0';ctx.beginPath();ctx.arc(x+Math.sin(t+i*1.7)*3+p*12,y-p*40,3+p*7,0,7);ctx.fill()}
 ctx.globalAlpha=1;
 [[120,300,'#ffffff'],[690,370,'#f8d040'],[600,530,'#f080c0']].forEach(([x0,y0,c],i)=>{const x=x0+Math.sin(t*.7+i)*40,y=y0+Math.sin(t*1.3+i*2)*18,f=Math.sin(t*20+i)>0;
  ctx.fillStyle=c;ctx.fillRect(x-(f?4:2),y-2,f?3:2,f?3:2);ctx.fillRect(x+1,y-2,f?3:2,f?3:2);ctx.fillStyle='#333';ctx.fillRect(x-.5,y-2,1,3)});
}
/* ---- what the villagers say (.bond567's NPC files plan, 2026-12-10): lines come from each file's says. For show only:
   every player sees their own (Math.random, never the fight's numbers), so nothing goes online. At most 2 bubbles at once. ---- */
const NPCSAYS=npcTable('says'),NSAY={ev:'',at:-1e9};
const talkEv=k=>{NSAY.ev=k;NSAY.at=performance.now()}; /* something just happened that villagers may mention: 'levelUp' */
const pickL=(n,L)=>{if(!L||!L.length)return null;let i=Math.floor(Math.random()*L.length);if(L.length>1&&L[i]===n.said)i=(i+1)%L.length;return L[i]};
function npcSay(n,s,now){if(!s)return false;n.say=s;n.said=s;n.sayEnd=now+Math.max(4000,s.length*70);return true}
function npcTalk(){const now=performance.now();if(!P||state!=='town')return;
 const L=(P.zn===1?LNPC:NPCS.filter(n=>(n.z||0)===P.zn)).filter(n=>NPCSAYS[n.id]);let on=0;
 for(const n of L){if(n.say&&(now>n.sayEnd||!SET.bub))n.say=null;if(n.say)on++}
 if(!SET.bub)return;
 const lowHp=P.hp>0&&P.hp<maxHp()*.35,night=isNight(),task=G.q&&G.q.n&&G.q.k>=G.q.n,fresh=NSAY.ev&&now-NSAY.at<90000;
 for(const n of L.map(n=>[n,Math.hypot(n.x-P.x,n.y-P.y)]).sort((a,b)=>a[1]-b[1])){const [q,d]=n,S=NPCSAYS[q.id],seen=ibSee(P.zn,q.x,q.y);
  if(d>170||!seen)q.met=0;if(d>240||!seen){q.sayAt=0;continue}
  if(!q.sayAt)q.sayAt=now+4000+Math.random()*6000;
  let s=null;
  if(d<110&&!q.met){q.met=1;s=fresh&&q.heard!==NSAY.at?(q.heard=NSAY.at,pickL(q,S[NSAY.ev])):null;s=s||pickL(q,S.greet)}
  else if(now>=q.sayAt){const sit=[lowHp&&'lowHp',fresh&&q.heard!==NSAY.at&&NSAY.ev,task&&'taskDone',night&&'night'].filter(k=>k&&S[k]&&S[k].length);
   const k=sit.length&&Math.random()<.6?sit[0]:'idle';if(k===NSAY.ev)q.heard=NSAY.at;s=pickL(q,S[k]);const e=S.every||[20,40];q.sayAt=now+(e[0]+Math.random()*(e[1]-e[0]))*1000}
  if(s&&!q.say){if(on>=2){q.sayAt=now+3000;continue}if(npcSay(q,s,now))on++}}}
/* how NPCs move (the file's move: stand / wander / route). For show only, like the bubbles: each player sees their own.
   A walker stops while you're close or in their shop, and never walks into a wall or out of their zone. */
const NPCMOVE=npcTable('move');
function npcStep(n,x,y){const z=P.zn,o=WO[z];if(z===ELZ){if(!cnFree(x,y))return false}else if(o){if(!freeAt(o[0]+x,o[1]+y,o[0]+n.x,o[1]+n.y)||zAt(o[0]+x,o[1]+y)!==z)return false;if(z===0&&Math.hypot(x-400,y-320)<62)return false}
 else if(x<20||y<20||x>zW(z)-20||y>zH(z)-20)return false;n.x=x;n.y=y;return true}
function npcMove(dt){if(!P||state!=='town')return;const now=performance.now();
 for(const n of P.zn===1?LNPC:NPCS.filter(n=>(n.z||0)===P.zn)){const M=NPCMOVE[n.id];if(!M||!M.type||M.type==='stand')continue;
  if(n.hx==null){n.hx=n.x;n.hy=n.y;n.ri=0}
  if(Math.hypot(P.x-n.x,P.y-n.y)<70||now<(n.wait||0)){if(!(n.bw&&n.bw.pk&&now<(n.wait||0)))n.bw=null;continue} /* stops for you, or rests (or counts coins) */
  if(!n.tg){if(M.type==='route'&&M.path&&M.path.length){const q=M.path[n.ri%M.path.length];n.tg=[q[0],q[1]]}
   else{const a=Math.random()*Math.PI*2,r=Math.random()*(M.radius||60);n.tg=[n.hx+Math.cos(a)*r,n.hy+Math.sin(a)*r]}}
  const dx=n.tg[0]-n.x,dy=n.tg[1]-n.y,d=Math.hypot(dx,dy),sp=(M.speed||36)*dt;
  if(d<=sp+.5){n.x=n.tg[0];n.y=n.tg[1];n.tg=null;n.bw=null;let jk=null;if(M.type==='route'){const q=M.path[n.ri%M.path.length];jk=q&&JOBS[q[2]]?q[2]:null;n.ri++;
   n.wait=now+(jk?q[3]||8:M.wait==null?2:M.wait)*1000;n.jb=jk?{k:jk,until:n.wait}:null}else n.wait=now+2000+Math.random()*5000;if(!jk)coinCount(n,now);continue} /* a job here: they work till it's time to go on */
  const ux=dx/d,uy=dy/d;
  if(!npcStep(n,n.x+ux*sp,n.y+uy*sp)&&!npcStep(n,n.x+ux*sp,n.y)&&!npcStep(n,n.x,n.y+uy*sp)){n.tg=null;n.bw=null;if(M.type==='route')n.ri++;n.wait=now+800;continue} /* blocked: try the next spot */
  n.bw={fx:ux,fy:uy,wk:((n.bw&&n.bw.wk)||0)+dt*10}}}
function near(){if(HZ(P.zn)&&P.zn!==18&&!RGZ(P.zn))return null;let b=null,bd=75;const ib=ibMe();for(const n of P.zn===1?LNPC:NPCS.filter(n=>(n.id==='wt'?n.tz:(n.z||0))===P.zn&&ibAt(P.zn,n.x,n.y)===ib)){const d=Math.hypot(n.x-P.x,n.y-P.y);if(d<bd){bd=d;b=n}}return b}
function open(n){QLV=null;sellMode=false;AP=-1;WKPG=false;chatI=-1;HCO=null;UGV=false;T2V=false;WTV=false;BTV=false;
 if(n.id==='hd'){if(G.house.own){state='house';HRM=0;if(ONLINE){P=Object.assign({},PL[ME],{x:400,y:480,mv:false,swing:0,pray:false});order({k:'busy',v:1})}else{P.x=400;P.y=480}}else note('The house is for sale. Ask the land agent!',3);return}
 if(n.id==='c'){LK=Object.assign({},G.look);nameEdit=false}
 if(n.id==='q'){qGuide=true;qRep=false}
 if(n.id==='lc')LCZ=n.g?n.g:n.z===ELZ?28:n.z===DHZ0+3?40:n.z||1;tab=n.id;state='shop';menu=null;if(ONLINE)order({k:'busy',v:1});
}
/* out = true after winning a dungeon fight: you come out in the yard in front of the keep (zn 5), not in the town square */
function toTown(out){menu=null;nameEdit=false;sellMode=false;out=out===true||state==='play'||state==='dead'||state==='won';const km=mode==='keep',fox=mode==='fone',spx=spOn()&&dgN(); /* it2 (2026-12-11): every way out of a dungeon (won, lost or left) comes out by its door */
 if(ONLINE){if(state!=='town'){state='town';P=PL[ME]||P;order({k:'busy',v:0})}return}
 if(state==='shop'){state='town';return}reset();state='town';if(out){P.x=DOUT[0];P.y=DOUT[1];P.zn=5}else{P.x=W/2;P.y=405;P.zn=0}bannerT=0;if(out&&km){P.zn=18;P.x=KEEPG.x;P.y=KEEPG.y+40}if(out&&fox)foOut([P]);if(out&&spx){P.zn=spx.z;P.x=spx.x;P.y=spx.y+30}if(!G.styled)note('Madame Fenwick will give you a free makeover!',4)}
function townUpdate(dt){npcTalk();npcMove(dt);
 let [dx,dy]=kAx();
 if((dx||dy)&&P&&w3z(P.zn)){const [a,b,c,d]=GT,det=a*d-b*c,wx=(d*dx-c*dy)/det,wy=(-b*dx+a*dy)/det,l=Math.hypot(wx,wy)||1;dx=wx/l;dy=wy/l} /* it2: W walks up your screen, whichever way the camera faces */{const a=autoWalk(dx,dy,dt);if(a)[dx,dy]=a}const l=Math.hypot(dx,dy)||1;let ms=moveSpd()*(P&&P.rd?HRSPD:1); /* on horseback (world/stable.js) */
 if((dx||dy)&&P&&w3z(P.zn)){const [a,b,c,d]=GT,sx=(a*dx+c*dy)/l,sy=(b*dx+d*dy)/l,sl=Math.sqrt(sx*sx+sy*sy);if(sl>0)ms*=cl(ZM/sl,1,1.7)} /* it2 (2026-12-11): the same speed on screen every way, diagonals too (as in a fight and online) */
 zoneMove(P,dx,dy,ms,dt);walk(dx,dy,dt);
 /* solo hunting: this computer's player is the world's only player */
 const q=SQ;SQ=[];for(const [s,o] of q)applyOrder(s,o);
 if(CBZ(P.zn)){P.kit=mkKit();P.max=P.kit.hp;P.dn=down?1:0;{const [a,b]=aimW();P.tx=Math.round(a);P.ty=Math.round(b)}}else{P.dn=0;P.tx=faceX}
 PL=[P];huntStep(dt);
}
