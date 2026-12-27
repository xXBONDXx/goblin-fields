/* the player's character, using their chosen look. It is drawn in parts (body, then head), so each body style
   (Madame Fenwick: classic, chibi, tall heroic, bold cartoon, retro micro) can reshape them; armour goes on each part */
const BODY=['Classic','Chibi','Tall heroic','Bold cartoon','Retro micro'];
let HX=ctx; /* where the parts draw: the screen, or a small canvas for the cartoon and micro styles */
/* leg lift for a walk cycle: [left, right] pixels */
const legs=an=>{if(!an||!an.mv)return[0,0];const w=Math.sin(an.wk);return[Math.max(0,Math.round(w*3)),Math.max(0,Math.round(-w*3))]};
function pOutBody(x,y){const ctx=HX;ctx.fillStyle='rgba(18,10,4,.8)';ctx.fillRect(x-10,y-6,20,14);ctx.fillRect(x-9,y+4,18,11);ctx.fillRect(x-13,y-5,26,10)}
function pOutHead(x,y){const ctx=HX;ctx.fillStyle='rgba(18,10,4,.8)';ctx.beginPath();ctx.arc(x,y-10,9.2,0,7);ctx.fill();}
function pBack(x,y,L){const ctx=HX,hc=HCOL[L.hc],f=L.sex===1;
 if(L.hair===3){ctx.fillStyle=hc;ctx.fillRect(x-9,y-16,18,f?20:16)}}
function pBody(x,y,L,an){const ctx=HX;const sk=SKINA[L.skin],hc=HCOL[L.hc],f=L.sex===1,sh=OCOL[L.shirt],lc=OCOL[L.legs],[l1,l2]=legs(an),aw=an&&an.mv?Math.round(Math.sin(an.wk)*1.5):0;
 ctx.fillStyle=lc;ctx.fillRect(x-8,y+5,7,9-l1);ctx.fillRect(x+1,y+5,7,9-l2);ctx.fillStyle=shade(lc,-30);ctx.fillRect(x-3,y+5,2,9-l1);ctx.fillRect(x+6,y+5,2,9-l2);
 ctx.fillStyle='#3a2614';ctx.fillRect(x-8,y+11-l1,7,3);ctx.fillRect(x+1,y+11-l2,7,3);
 ctx.fillStyle=sh;
 if(f){ctx.beginPath();ctx.moveTo(x-7,y-5);ctx.lineTo(x+7,y-5);ctx.lineTo(x+9,y+7);ctx.lineTo(x-9,y+7);ctx.fill();ctx.fillRect(x-10,y-4-aw,3,9);ctx.fillRect(x+7,y-4+aw,3,9)}
 else{ctx.fillRect(x-9,y-5,18,12);ctx.fillRect(x-12,y-4-aw,3,9);ctx.fillRect(x+9,y-4+aw,3,9)}
 ctx.fillStyle=shade(sh,-35);ctx.fillRect(x+4,y-4,f?4:5,10);ctx.fillStyle=shade(sh,30);ctx.fillRect(x-(f?6:8),y-4,2,9);
 ctx.fillStyle='#3a2614';ctx.fillRect(x-(f?8:9),y+5,f?16:18,2);ctx.fillStyle='#e8c040';ctx.fillRect(x-1,y+5,2,2);
 ctx.fillStyle=sk;if(f){ctx.fillRect(x-10,y+5-aw,3,3);ctx.fillRect(x+7,y+5+aw,3,3)}else{ctx.fillRect(x-12,y+5-aw,3,3);ctx.fillRect(x+9,y+5+aw,3,3)}}
function pHead(x,y,L){const ctx=HX,sk=SKINA[L.skin],hc=HCOL[L.hc],f=L.sex===1;ctx.fillStyle=sk;
 ctx.beginPath();ctx.arc(x,y-10,8,0,7);ctx.fill();ctx.fillStyle=shade(sk,-28);ctx.fillRect(x-5,y-4,10,1);ctx.fillRect(x+5,y-12,2,6);
 ctx.fillStyle='#222';ctx.fillRect(x-4,y-11,2,2);ctx.fillRect(x+2,y-11,2,2);ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(x-4,y-11,1,1);ctx.fillRect(x+2,y-11,1,1);ctx.fillStyle='#222';
 if(f){ctx.fillRect(x-5,y-12,1,1);ctx.fillRect(x+4,y-12,1,1);ctx.fillStyle='#c0505a';ctx.fillRect(x-1,y-6,3,1)}
 ctx.fillStyle=hc;
 switch(L.hair){
  case 1:ctx.fillRect(x-8,y-19,16,5);ctx.fillRect(x-8,y-15,2,4);ctx.fillRect(x+6,y-15,2,4);break;
  case 2:ctx.fillRect(x-8,y-18,16,4);for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(x-8+i*4,y-17);ctx.lineTo(x-6+i*4,y-24);ctx.lineTo(x-4+i*4,y-17);ctx.fill()}break;
  case 3:ctx.fillRect(x-8,y-19,16,5);ctx.fillRect(x-9,y-16,2,10);ctx.fillRect(x+7,y-16,2,10);break;
  case 4:ctx.fillRect(x-8,y-19,16,5);ctx.fillRect(x+7,y-16,4,4);ctx.fillRect(x+9,y-13,3,12);break;
  case 5:ctx.fillRect(x-2,y-25,4,10);break;
  case 6:ctx.fillRect(x-8,y-19,16,5);ctx.beginPath();ctx.arc(x,y-22,4.5,0,7);ctx.fill();break;
  case 7:ctx.fillRect(x-8,y-19,16,5);ctx.fillRect(x-10,y-15,3,15);ctx.fillRect(x+7,y-15,3,15);ctx.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<4;i++){ctx.fillRect(x-10,y-12+i*4,3,1);ctx.fillRect(x+7,y-12+i*4,3,1)}break;
 }}
/* a little flame: s = size; flickers with time and position */
function flick(g,x,y,s){const t=performance.now()/90+x*.7+y*.3,f=1+.25*Math.sin(t)+.15*Math.sin(t*2.3);
 g.fillStyle='rgba(255,90,20,.85)';g.beginPath();g.moveTo(x-s,y);g.quadraticCurveTo(x-s*.6,y-s*1.6*f,x,y-s*2.6*f);g.quadraticCurveTo(x+s*.6,y-s*1.6*f,x+s,y);g.fill();
 g.fillStyle='rgba(255,210,80,.9)';g.beginPath();g.moveTo(x-s*.5,y);g.quadraticCurveTo(x-s*.2,y-s*1.1*f,x,y-s*1.6*f);g.quadraticCurveTo(x+s*.2,y-s*1.1*f,x+s*.5,y);g.fill()}
const isDB=i=>i>=0&&ARMS[i].boss==='dragon';
const DBR='#a81818',DBD='#5a0a0a',DBT='#26262c'; /* dragon-metal red, its shadow, the dark steel trim */
const isSK=i=>i>=0&&!!ARMS[i].skill;
function skLegs(x,y,s,l1,l2){const ctx=HX;for(const [lx,lf] of [[x-9,l1],[x+1,l2]]){
  if(s==='magma'){ctx.fillStyle='#2e2226';ctx.fillRect(lx,y+5,8,10-lf);ctx.fillStyle='#46343a';ctx.fillRect(lx,y+5,2,10-lf);ctx.fillStyle='#ff7a20';ctx.fillRect(lx+3,y+6,2,4);ctx.fillRect(lx+4,y+10-lf,2,3);ctx.fillStyle='#ffd060';ctx.fillRect(lx+3,y+7,1,2);continue}
  if(s==='fish'){ctx.fillStyle='#2e4a30';ctx.fillRect(lx,y+5,8,10-lf);ctx.fillStyle='#22382a';ctx.fillRect(lx+5,y+5,2,10-lf);ctx.fillStyle='#1a1a1a';ctx.fillRect(lx,y+12-lf,8,3)}
  else if(s==='hunt'){ctx.fillStyle='#5a6a3a';ctx.fillRect(lx,y+5,8,9-lf);ctx.fillStyle='#3a4a24';ctx.fillRect(lx+1,y+7,3,2);ctx.fillRect(lx+4,y+10-lf,3,2);ctx.fillStyle='#7a7a4a';ctx.fillRect(lx+5,y+6,2,2)}
  else{ctx.fillStyle='#e8e8e0';ctx.fillRect(lx,y+5,8,9-lf);ctx.fillStyle='#333';for(let yy=0;yy<8-lf;yy+=2)for(let xx=(yy/2)%2*2;xx<8;xx+=4)ctx.fillRect(lx+xx,y+5+yy,2,2)}}}
function skBody(x,y,s){const ctx=HX;
 if(s==='magma'){ctx.fillStyle='#2e2226';ctx.fillRect(x-9,y-5,18,12);ctx.fillRect(x-13,y-6,5,10);ctx.fillRect(x+8,y-6,5,10);ctx.fillStyle='#46343a';ctx.fillRect(x-9,y-5,18,2);ctx.fillRect(x-13,y-6,5,2);ctx.fillRect(x+8,y-6,5,2);
  ctx.fillStyle='#ff7a20';for(const [a,b,w,h] of [[-1,-3,2,5],[-5,1,4,2],[1,2,5,2],[-6,3,2,3],[4,4,2,2],[-11,-2,2,3],[9,-2,2,3]])ctx.fillRect(x+a,y+b,w,h);ctx.fillStyle='#ffd060';ctx.fillRect(x-1,y-2,1,3);ctx.fillRect(x+2,y+2,2,1);return}
 if(s==='fish'){ctx.fillStyle='#8a6a10';ctx.fillRect(x-10,y-6,20,15);ctx.fillStyle='#e8c020';ctx.fillRect(x-9,y-5,18,14);ctx.fillStyle='#c8a010';ctx.fillRect(x+4,y-5,5,14);ctx.fillStyle='#fff0a0';ctx.fillRect(x-8,y-4,2,10);
  ctx.fillStyle='#e8c020';ctx.fillRect(x-12,y-4,3,9);ctx.fillRect(x+9,y-4,3,9);ctx.fillStyle='#5a3a1e';for(let k=0;k<3;k++)ctx.fillRect(x-1,y-3+k*4,3,2)}
 else if(s==='hunt'){ctx.fillStyle='#5a6a3a';ctx.fillRect(x-9,y-5,18,12);ctx.fillRect(x-12,y-4,3,9);ctx.fillRect(x+9,y-4,3,9);ctx.fillStyle='#3a4a24';ctx.fillRect(x-7,y-2,5,3);ctx.fillRect(x+2,y+2,5,3);ctx.fillRect(x-11,y+1,2,2);
  ctx.fillStyle='#7a7a4a';ctx.fillRect(x+1,y-3,3,2);ctx.fillRect(x-5,y+3,3,2);ctx.fillStyle='#8a6a4a';ctx.fillRect(x-10,y-7,20,3);ctx.fillStyle='#c8a878';for(let k=0;k<5;k++)ctx.fillRect(x-9+k*4,y-7,2,1);ctx.fillStyle='#3a2614';ctx.fillRect(x-9,y+5,18,2)}
 else{ctx.fillStyle='#f4f4ee';ctx.fillRect(x-9,y-5,18,12);ctx.fillRect(x-12,y-4,3,9);ctx.fillRect(x+9,y-4,3,9);ctx.fillStyle='#d8d8d0';ctx.fillRect(x+4,y-5,5,12);
  ctx.fillStyle='#777';for(let k=0;k<3;k++){ctx.fillRect(x-4,y-3+k*3,2,2);ctx.fillRect(x+2,y-3+k*3,2,2)}ctx.fillStyle='#c03030';ctx.fillRect(x-6,y-7,12,2)}}
function pArmBody(x,y,an,wr){const ctx=HX,tc=armCol,[l1,l2]=legs(an);let [h,c,l]=wr;
 if(isSK(l)){skLegs(x,y,ARMS[l].s,l1,l2);l=-1}
 if(isSK(c)){skBody(x,y,ARMS[c].s);c=-1}
 if(isDB(l)||isDB(c)){const full=isDB(h)&&isDB(c)&&isDB(l);
  if(isDB(l)){for(const [lx,lf] of [[x-9,l1],[x+1,l2]]){ctx.fillStyle=DBT;ctx.fillRect(lx,y+5,8,10-lf);ctx.fillStyle=DBR;ctx.fillRect(lx+1,y+5,6,8-lf);ctx.fillStyle=DBD;ctx.fillRect(lx+5,y+5,2,8-lf);
    ctx.fillStyle=DBT;ctx.fillRect(lx,y+9-lf,8,2);ctx.beginPath();ctx.moveTo(lx+2,y+9-lf);ctx.lineTo(lx+4,y+6-lf);ctx.lineTo(lx+6,y+9-lf);ctx.fill()}}
  if(isDB(c)){ctx.fillStyle=DBT;ctx.fillRect(x-10,y-6,20,14);ctx.fillStyle=DBR;ctx.fillRect(x-9,y-5,18,12);
   ctx.fillStyle=DBD;ctx.fillRect(x+3,y-5,6,12);ctx.fillRect(x-1,y-5,2,12);ctx.fillStyle='rgba(255,200,160,.25)';ctx.fillRect(x-8,y-4,3,10);
   ctx.fillStyle=DBT;ctx.fillRect(x-9,y+1,18,1);ctx.fillRect(x-9,y+4,18,1);ctx.fillStyle='#e8a030';ctx.fillRect(x-2,y-3,4,3); /* a small gold emblem */
   for(const s of[-1,1]){const px=x+s*11;ctx.fillStyle=DBT;ctx.fillRect(px-4,y-8,8,7);ctx.fillStyle=DBR;ctx.fillRect(px-3,y-7,6,5);
    ctx.fillStyle=DBT;ctx.beginPath();ctx.moveTo(px-3,y-7);ctx.lineTo(px+s*2,y-14);ctx.lineTo(px+1*s,y-7);ctx.fill();ctx.beginPath();ctx.moveTo(px+s*1,y-7);ctx.lineTo(px+s*6,y-12);ctx.lineTo(px+s*4,y-5);ctx.fill()}}
  if(full)for(const s of[-1,1])flick(ctx,x+s*12,y-9,2.2);
  /* the other pieces still draw as usual below */
  if(isDB(l))l=-1;if(isDB(c))c=-1}
 if(l>=0){const s=ARMS[l].s;ctx.fillStyle=tc(l);
  if(s==='magic'){ctx.beginPath();ctx.moveTo(x-9,y+5);ctx.lineTo(x+9,y+5);ctx.lineTo(x+12,y+17);ctx.lineTo(x-12,y+17);ctx.fill();ctx.fillStyle='#e8c040';ctx.fillRect(x-11,y+15,22,2)}
  else{ctx.fillRect(x-9,y+6,8,8-l1);ctx.fillRect(x+1,y+6,8,8-l2);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(x-8,y+7,2,6-l1);ctx.fillRect(x+2,y+7,2,6-l2)}}
 if(c>=0){const s=ARMS[c].s;ctx.fillStyle=tc(c);ctx.fillRect(x-9,y-5,18,12);
  if(s==='melee'){ctx.fillRect(x-12,y-6,5,5);ctx.fillRect(x+7,y-6,5,5);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(x-5,y-3,4,6)}
  else if(s==='ranged'){ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(x-4,y-5,2,12);ctx.fillRect(x+2,y-5,2,12);ctx.fillStyle='#3a2a18';ctx.fillRect(x-9,y+4,18,2)}
  else{ctx.fillStyle=tc(c);ctx.fillRect(x-12,y-4,4,9);ctx.fillRect(x+8,y-4,4,9);ctx.fillStyle='#e8c040';ctx.fillRect(x-1,y-5,2,10);ctx.fillRect(x-9,y+5,18,2)}
  if(ARMS[c].boss){ctx.fillStyle='#e8c040';ctx.fillRect(x-9,y-5,18,2)}}}
function pArmHead(x,y,wr,look){const ctx=HX,[h,c,l]=wr,tc=armCol;
 if(isSK(h)){const s=ARMS[h].s;
  if(s==='magma'){ctx.fillStyle='#2e2226';ctx.beginPath();ctx.arc(x,y-11,10.5,0,7);ctx.fill();ctx.fillStyle='#46343a';ctx.beginPath();ctx.arc(x,y-13,9,Math.PI,0);ctx.fill();for(const [a,b] of [[-9,-24],[0,-27],[9,-24]]){ctx.fillStyle='#2e2226';ctx.beginPath();ctx.moveTo(x+a-3,y-17);ctx.lineTo(x+a,y+b);ctx.lineTo(x+a+3,y-17);ctx.fill();ctx.fillStyle='#ff7a20';ctx.fillRect(x+a-.5,y+b+3,1.5,4)}
   ctx.fillStyle='#ff7a20';ctx.fillRect(x-7,y-12,14,4);ctx.fillStyle='#ffe080';ctx.fillRect(x-6,y-11,12,1.5);ctx.fillStyle='#ff7a20';ctx.fillRect(x-1,y-20,2,5);return}
  if(s==='fish'){ctx.fillStyle='#e8c020';ctx.beginPath();ctx.arc(x,y-15,9,Math.PI,0);ctx.fill();ctx.beginPath();ctx.moveTo(x-13,y-15);ctx.lineTo(x+13,y-15);ctx.lineTo(x+15,y-12);ctx.lineTo(x-15,y-12);ctx.fill();ctx.fillStyle='#b89010';ctx.fillRect(x-13,y-15,26,1);ctx.fillStyle='#fff0a0';ctx.fillRect(x-5,y-22,3,3)}
  else if(s==='hunt'){ctx.fillStyle='#8a6a4a';ctx.beginPath();ctx.arc(x,y-10,10.5,0,7);ctx.fill();ctx.fillStyle='#c8a878';ctx.beginPath();ctx.arc(x,y-9,7.6,0,7);ctx.fill();
   ctx.fillStyle=SKINA[(look||G.look).skin];ctx.beginPath();ctx.ellipse(x,y-8,5.5,6.5,0,0,7);ctx.fill();ctx.fillStyle='#222';ctx.fillRect(x-3,y-10,2,2);ctx.fillRect(x+1,y-10,2,2);
   ctx.fillStyle='#8a6a4a';ctx.beginPath();ctx.moveTo(x-8,y-17);ctx.lineTo(x-6,y-24);ctx.lineTo(x-2,y-18);ctx.fill();ctx.beginPath();ctx.moveTo(x+8,y-17);ctx.lineTo(x+6,y-24);ctx.lineTo(x+2,y-18);ctx.fill()}
  else if(s==='mine'){ctx.fillStyle='#c89a3a';ctx.beginPath();ctx.arc(x,y-13,10,Math.PI,0);ctx.fill();ctx.fillRect(x-12,y-14,24,3);ctx.fillStyle='#a87a2a';ctx.fillRect(x-10,y-14,20,1);ctx.fillStyle='#fff6b0';ctx.fillRect(x-2,y-22,4,4)}
  else if(s==='craft'){ctx.fillStyle='#7a4a8a';ctx.beginPath();ctx.ellipse(x+2,y-17,11,5,-.15,0,7);ctx.fill();ctx.fillStyle='#5a3a6a';ctx.fillRect(x-9,y-16,18,3);ctx.fillStyle='#e8c040';ctx.fillRect(x+1,y-23,2,3)}
  else if(s==='smith'){ctx.fillStyle='#6a4428';ctx.beginPath();ctx.arc(x,y-12,9.5,Math.PI,0);ctx.fill();ctx.fillStyle='#3a2a1a';ctx.fillRect(x-10,y-14,20,3);ctx.fillStyle='#9ad8e8';ctx.fillRect(x-7,y-15,5,4);ctx.fillRect(x+2,y-15,5,4);ctx.fillStyle='#e8f8ff';ctx.fillRect(x-6,y-15,2,1);ctx.fillRect(x+3,y-15,2,1)}
  else{ctx.fillStyle='#d8d8d0';ctx.fillRect(x-8,y-19,16,5);ctx.fillStyle='#f8f8f4';ctx.fillRect(x-7,y-28,14,10);for(const [cx,cy] of [[-5,-28],[0,-30],[5,-28]]){ctx.beginPath();ctx.arc(x+cx,y+cy,4.5,0,7);ctx.fill()}ctx.fillStyle='#e0e0d8';ctx.fillRect(x+3,y-28,4,10)}
  return}
 if(isDB(h)){ /* the Dragonbane great helm: closed, a dark visor, two horns and a crest of spikes */
  ctx.fillStyle=DBT;ctx.beginPath();ctx.arc(x,y-10,9.6,0,7);ctx.fill();ctx.fillStyle=DBR;ctx.beginPath();ctx.arc(x,y-10,8.6,0,7);ctx.fill();
  ctx.fillStyle=DBD;ctx.fillRect(x+3,y-17,4,14);ctx.fillStyle='rgba(255,200,160,.25)';ctx.fillRect(x-6,y-16,2,6);
  ctx.fillStyle='#110608';ctx.fillRect(x-6,y-11,12,2);ctx.fillRect(x-1,y-11,2,6);ctx.fillStyle='rgba(255,120,40,.8)';ctx.fillRect(x-5,y-11,2,1);ctx.fillRect(x+3,y-11,2,1);
  ctx.fillStyle=DBT;for(let k=0;k<3;k++){ctx.beginPath();ctx.moveTo(x-2,y-17-k*1);ctx.lineTo(x,y-22-k*2+ (k===1?-1:0));ctx.lineTo(x+2,y-17-k*1);ctx.fill()}
  ctx.fillStyle='#e8dcc0';for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(x+s*7,y-14);ctx.quadraticCurveTo(x+s*14,y-16,x+s*13,y-24);ctx.lineTo(x+s*10,y-16);ctx.closePath();ctx.fill()}
  if(isDB(c)&&isDB(l))for(const s of[-1,1])flick(ctx,x+s*13,y-24,1.6);
  return}
 if(h>=0){const s=ARMS[h].s;ctx.fillStyle=tc(h);
  if(s==='melee'){ctx.beginPath();ctx.arc(x,y-11,9,Math.PI,0);ctx.fill();ctx.fillRect(x-9,y-11,18,3);ctx.fillStyle='#111';ctx.fillRect(x-5,y-9,10,2);if(ARMS[h].boss){ctx.fillStyle='#e8c040';ctx.fillRect(x-1,y-22,2,6)}}
  else if(s==='ranged'){ctx.beginPath();ctx.arc(x,y-10,9.5,0,7);ctx.fill();ctx.fillStyle=SKINA[(look||G.look).skin];ctx.beginPath();ctx.ellipse(x,y-8,5.5,6.5,0,0,7);ctx.fill();ctx.fillStyle='#222';ctx.fillRect(x-3,y-10,2,2);ctx.fillRect(x+1,y-10,2,2)}
  else{ctx.beginPath();ctx.ellipse(x,y-15,13,3.5,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(x-9,y-15);ctx.lineTo(x+1,y-34);ctx.lineTo(x+9,y-15);ctx.fill();if(ARMS[h].r0>=10){ctx.fillStyle='#e8c040';ctx.beginPath();ctx.arc(x,y-21,2,0,7);ctx.fill()}}}}
/* one character in a style b, on canvas c: the body scales about the feet, the head about its own centre */
const sT=(c,t,f)=>{c.save();c.translate(t[4],t[5]);c.scale(t[0],t[1]);c.translate(-t[2],-t[3]);f();c.restore()};
const bodyT=(b,x,y)=>b===1?[.85,.65,x,y+14,x,y+14]:b===2?[.95,1.5,x,y+14,x,y+14]:[1,1,x,y+14,x,y+14];
const headT=(b,x,y)=>b===1?[1.6,1.6,x,y-10,x,y-10]:b===2?[.9,.9,x,y-10,x,y-20]:b===3?[1.15,1.15,x,y-10,x,y-11]:[1,1,x,y-10,x,y-10];
/* the Elder Dragon's mantle on the hero: dark ember cloth burning brighter to the hem, folds, sparks, flames on the edges and a ruby clasp */
function fireCape(c,x,y){const ft=performance.now()/1000+x*.013;
 const gw=c.createRadialGradient(x,y+8,2,x,y+8,24);gw.addColorStop(0,'rgba(255,130,30,.35)');gw.addColorStop(1,'rgba(255,130,30,0)');c.fillStyle=gw;c.fillRect(x-24,y-16,48,48);
 c.fillStyle='#2a0602';c.beginPath();c.moveTo(x-13,y-7);c.lineTo(x+13,y-7);c.lineTo(x+17,y+14);c.lineTo(x-17,y+14);c.fill();
 const gr=c.createLinearGradient(0,y-6,0,y+14);gr.addColorStop(0,'#5a0c04');gr.addColorStop(.45,'#a8200a');gr.addColorStop(.8,'#e0501a');gr.addColorStop(1,'#ff9a30');c.fillStyle=gr;
 c.beginPath();c.moveTo(x-12,y-6);c.lineTo(x+12,y-6);c.lineTo(x+16,y+13);c.lineTo(x-16,y+13);c.fill();
 c.fillStyle='rgba(40,4,0,.45)';c.fillRect(x-6,y-4,2,15);c.fillRect(x+4,y-4,2,15);c.fillRect(x-1,y-2,1,14);
 c.fillStyle='rgba(255,170,80,.35)';c.fillRect(x-4,y-4,1,14);c.fillRect(x+6,y-4,1,14);
 for(let k=0;k<5;k++){const ph=(ft*1.3+k*.37)%1;c.fillStyle='rgba(255,'+(160+k*18)+',60,'+(1-ph)+')';c.fillRect(x-10+k*5+Math.sin(ft*3+k)*1.5,y+10-ph*16,1.5,1.5)}
 for(let k=0;k<8;k++){const xx=x-16+k*4.4,h=5+Math.sin(ft*11+k*1.7)*2.5+(k%3);c.fillStyle='#ff5a10';c.beginPath();c.moveTo(xx-.5,y+13);c.lineTo(xx+2,y+12-h);c.lineTo(xx+4.5,y+13);c.fill();
  c.fillStyle='#ffd040';c.beginPath();c.moveTo(xx+.8,y+13);c.lineTo(xx+2,y+12-h*.55);c.lineTo(xx+3.2,y+13);c.fill()}
 for(const s of [-1,1])for(let k=0;k<3;k++){const h=3+Math.sin(ft*9+k*2+s)*1.5,yy=y-2+k*5,xx=x+s*(13+k*1.3);c.fillStyle=k%2?'#ffb030':'#ff6a1a';c.beginPath();c.moveTo(xx,yy-2);c.lineTo(xx+s*h,yy+1);c.lineTo(xx,yy+3);c.fill()}
 c.fillStyle='#c8a028';c.fillRect(x-12,y-7,24,2);c.fillStyle='#e8c040';c.fillRect(x-12,y-7,24,1);c.fillStyle='#e02020';c.fillRect(x-2,y-8,4,4);c.fillStyle='#ff9090';c.fillRect(x-1,y-8,1,1)}
/* the Elder Dragon's mantle's trail: where its wearer walked burns for a moment (for show only) */
const FTRAIL={};
function fireTrail(p,on){const k=p.slot||0,L=FTRAIL[k]||(FTRAIL[k]=[]),now=performance.now()/1000;
 if(on){const q=L[L.length-1];if(!q||Math.hypot(q.x-p.x,q.y-p.y)>7)L.push({x:p.x+(Math.random()-.5)*8,y:p.y+12+(Math.random()-.5)*4,t:now,s:.7+Math.random()*.6})}
 while(L.length&&now-L[0].t>.7)L.shift();
 for(const q of L){const a=(now-q.t)/.7,h=(9-a*7)*q.s,w=4*q.s*(1-a*.5),fx=Math.sin(now*14+q.x)*1.2;
  ctx.globalAlpha=(1-a)*.9;ctx.fillStyle='rgba(255,120,30,.35)';ctx.beginPath();ctx.ellipse(q.x,q.y,w*1.8,w*.7,0,0,7);ctx.fill();
  ctx.fillStyle='#ff4a10';ctx.beginPath();ctx.moveTo(q.x-w,q.y);ctx.quadraticCurveTo(q.x-w*.6,q.y-h*.5,q.x+fx,q.y-h);ctx.quadraticCurveTo(q.x+w*.6,q.y-h*.5,q.x+w,q.y);ctx.fill();
  ctx.fillStyle='#ffd040';ctx.beginPath();ctx.moveTo(q.x-w*.45,q.y);ctx.quadraticCurveTo(q.x,q.y-h*.6,q.x+fx*.5,q.y-h*.55);ctx.quadraticCurveTo(q.x+w*.3,q.y-h*.3,q.x+w*.45,q.y);ctx.fill()}
 ctx.globalAlpha=1}
function heroAt(c,x,y,L,flash,an,wr,b){HX=c;
 const T=(t,f)=>sT(c,t,f),bt=bodyT(b,x,y),ht=headT(b,x,y);
 if(flash){T(bt,()=>{c.fillStyle='#fff';c.fillRect(x-9,y-5,18,19)});T(ht,()=>{c.fillStyle='#fff';c.beginPath();c.arc(x,y-10,8.5,0,7);c.fill()});HX=ctx;return}
 {const cc=L.cp?cpCol(L.cp):b===2?'#7a2626':null,wd=L.cp?3:0;if(cc)T(bt,()=>{c.fillStyle=shade(cc,-35);c.beginPath();c.moveTo(x-9-wd,y-6);c.lineTo(x+9+wd,y-6);c.lineTo(x+12+wd*1.4,y+13);c.lineTo(x-12-wd*1.4,y+13);c.fill();c.fillStyle=cc;c.beginPath();c.moveTo(x-8-wd,y-5);c.lineTo(x+8+wd,y-5);c.lineTo(x+11+wd*1.2,y+12);c.lineTo(x-11-wd*1.2,y+12);c.fill();c.fillStyle=shade(cc,25);c.fillRect(x-9-wd,y-6,18+wd*2,2);if(L.cp===200)fireCape(c,x,y);
  else if(L.cp>=100){c.fillStyle='#e8c020';c.fillRect(x-12-wd,y+11,24+wd*2,2)}})} /* a worn cape, or the hero style's own */
 T(bt,()=>pOutBody(x,y));T(ht,()=>pOutHead(x,y));T(ht,()=>pBack(x,y,L));
 T(bt,()=>{pBody(x,y,L,an);if(wr)pArmBody(x,y,an,wr)});
 T(ht,()=>{pHead(x,y,L);if(wr)pArmHead(x,y,wr,L)});
 if(b===1){T(ht,()=>{c.fillStyle='#222';c.fillRect(x-5,y-12,3,4);c.fillRect(x+2,y-12,3,4);c.fillStyle='#fff';c.fillRect(x-5,y-12,1,1);c.fillRect(x+2,y-12,1,1);c.fillStyle='rgba(230,120,120,.45)';c.fillRect(x-7,y-7,3,2);c.fillRect(x+4,y-7,3,2)})} /* big chibi eyes and blush */
 HX=ctx}
const HOC=document.createElement('canvas'),HOX=HOC.getContext('2d'),HOC2=document.createElement('canvas'),HOX2=HOC2.getContext('2d');
/* wr: worn armour to draw on it (none in the makeover preview) */
function drawHero(x,y,L,flash,an,wr){
 const b=L.body|0;
 ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(x,y+14.3,b===1?11:13,5.2,0,0,7);ctx.fill();
 styleDraw(x,y,b,(c,x,y,bb)=>heroAt(c,x,y,L,flash,an,wr,bb))}
/* draw a figure in body style b: at(c,x,y,b2) draws it on canvas c in style b2 (cartoon and micro go through a small canvas) */
function styleDraw(x,y,b,at){
 if(b<3){at(ctx,x,y,b);return}
 /* cartoon: drawn sharp on a small canvas, then a thick dark outline round it; micro: drawn at half size, then blown up */
 const t=ctx.getTransform(),k=b===4?.5:Math.max(1,Math.min(8,Math.round(Math.sqrt(t.a*t.a+t.b*t.b)))),w=Math.ceil(56*k),h=Math.ceil(72*k);
 if(HOC.width!==w||HOC.height!==h){HOC.width=HOC2.width=w;HOC.height=HOC2.height=h}
 HOX.setTransform(1,0,0,1,0,0);HOX.clearRect(0,0,w,h);HOX.setTransform(k,0,0,k,0,0);HOX.imageSmoothingEnabled=false;
 at(HOX,28,50,b===3?3:0);
 ctx.save();ctx.imageSmoothingEnabled=false;
 if(b===3){HOX2.globalCompositeOperation='copy';HOX2.drawImage(HOC,0,0);HOX2.globalCompositeOperation='source-in';HOX2.fillStyle='#120a04';HOX2.fillRect(0,0,w,h);HOX2.globalCompositeOperation='source-over';
  for(const [dx,dy] of [[-1.5,0],[1.5,0],[0,-1.5],[0,1.5],[-1,-1],[1,-1],[-1,1],[1,1]])ctx.drawImage(HOC2,x-28+dx,y-50+dy,56,72)}
 ctx.drawImage(HOC,x-28,y-50,56,72);ctx.restore()}
function drawWeapon(x,y,a,sc,p){
 p=p||P;const me=p===P,s=p.style,w=(me?G.eq:p.kit.eq)[s],c=w>=0?TIERC[s][w]:null,sk=SKINA[(me?G.look:p.kit.look).skin];
 ctx.save();ctx.translate(x,y);ctx.rotate(a);if(sc)ctx.scale(sc,sc);
 if(bossW(w)){ctx.shadowColor=c;ctx.shadowBlur=w===7?10:6} /* boss weapons glow */
 if(s==='melee'){if(w<0){ctx.fillStyle=sk;ctx.fillRect(10,-3,6,6)}else if(w===7){ /* Dragonfang: a long serrated red blade, dark spine, winged gold guard */
   ctx.fillStyle='#3a0808';ctx.beginPath();ctx.moveTo(13,-4);ctx.lineTo(40,-3);ctx.lineTo(46,0);ctx.lineTo(40,3);ctx.lineTo(13,4);ctx.fill();
   ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(13,-3);for(let k=0;k<6;k++){ctx.lineTo(16+k*4.5,-5);ctx.lineTo(18+k*4.5,-3)}ctx.lineTo(44,0);ctx.lineTo(13,1);ctx.fill();ctx.fillStyle='#ffd0a0';ctx.fillRect(14,0,26,1);
   ctx.fillStyle='#e8b030';ctx.beginPath();ctx.moveTo(12,-8);ctx.lineTo(14,-2);ctx.lineTo(14,2);ctx.lineTo(12,8);ctx.lineTo(10,2);ctx.lineTo(10,-2);ctx.fill();ctx.fillStyle='#3a1a10';ctx.fillRect(3,-1.5,8,3);ctx.fillStyle='#ff5020';ctx.beginPath();ctx.arc(3,0,2.2,0,7);ctx.fill()}
  else if(bossW(w)){ /* boss blades: broad, with a fuller, a gold guard and a pommel */
   ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(13,-5);ctx.lineTo(34,-5);ctx.lineTo(39,0);ctx.lineTo(34,5);ctx.lineTo(13,5);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';ctx.fillRect(14,-1,20,2);
   ctx.fillStyle='#e8c040';ctx.fillRect(10,-8,3,16);ctx.fillStyle='#5a3a1a';ctx.fillRect(4,-2,7,4);ctx.fillStyle='#e8c040';ctx.beginPath();ctx.arc(4,0,2.5,0,7);ctx.fill()}else{ctx.fillStyle=c;ctx.fillRect(10,-2,22,4);ctx.fillStyle='#8b5a2b';ctx.fillRect(6,-4,5,8)}}
 else if(s==='ranged'){if(w<0){ctx.fillStyle='#888';ctx.beginPath();ctx.arc(13,0,3,0,7);ctx.fill()}
  else if(bossW(w)){const R2=w===7?23:20; /* boss bows: recurved limbs, a string, a gold grip; the dragon's has spikes and a burning string */
   ctx.strokeStyle=w===7?'#3a0808':shade(c,-50);ctx.lineWidth=6;ctx.beginPath();ctx.arc(6,0,R2,-1.25,1.25);ctx.stroke();ctx.strokeStyle=c;ctx.lineWidth=3.5;ctx.stroke();
   const ex=6+R2*Math.cos(1.25),ey=R2*Math.sin(1.25);ctx.strokeStyle=c;ctx.lineWidth=3;for(const s2 of[-1,1]){ctx.beginPath();ctx.moveTo(ex,s2*ey);ctx.lineTo(ex-5,s2*(ey+3));ctx.stroke()}
   ctx.strokeStyle=w===7?'#ffb040':'#eee';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(ex-5,-ey-3);ctx.lineTo(ex-5,ey+3);ctx.stroke();ctx.fillStyle='#e8c040';ctx.fillRect(6+R2-3,-4,5,8);
   if(w===7){ctx.fillStyle='#e8dcc0';for(const a2 of[-.8,-.4,.4,.8]){const px=6+R2*Math.cos(a2),py=R2*Math.sin(a2);ctx.beginPath();ctx.moveTo(px,py-2);ctx.lineTo(px+6,py*1.15);ctx.lineTo(px,py+2);ctx.fill()}}}
  else{ctx.strokeStyle=c;ctx.lineWidth=3;ctx.beginPath();ctx.arc(8,0,16,-1.2,1.2);ctx.stroke()}}
 else{if(w<0){ctx.fillStyle='#8cf';ctx.beginPath();ctx.arc(13,0,3,0,7);ctx.fill()}
  else if(bossW(w)){const L2=w===7?32:28; /* boss staves: a dark shaft with gold bands, claws holding a glowing orb; the dragon's orb is on fire */
   ctx.fillStyle=w===7?'#2a0a0a':'#3a2a3a';ctx.fillRect(4,-2,L2,4);ctx.fillStyle='#e8c040';ctx.fillRect(10,-2.5,2,5);ctx.fillRect(L2-4,-2.5,2,5);
   ctx.strokeStyle=w===7?'#e8dcc0':'#e8c040';ctx.lineWidth=2;for(const s2 of[-1,1]){ctx.beginPath();ctx.moveTo(L2,s2*2);ctx.quadraticCurveTo(L2+4,s2*9,L2+10,s2*6);ctx.stroke()}
   ctx.fillStyle=c;ctx.beginPath();ctx.arc(L2+8,0,w===7?6.5:5.5,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.7)';ctx.fillRect(L2+5,-3,2,2);
   if(w===7){ctx.shadowBlur=0;ctx.save();ctx.rotate(-a);flick(ctx,0,0,0);ctx.restore()}}
  else{ctx.fillStyle='#8b5a2b';ctx.fillRect(6,-1.5,24,3);ctx.fillStyle=c;ctx.beginPath();ctx.arc(32,0,5,0,7);ctx.fill()}}
 ctx.restore();
 if(w===7&&w>=0){const L2=s==='magic'?40:s==='melee'?30:30,ca=Math.cos(a)*(sc||1),sa=Math.sin(a)*(sc||1); /* the dragon weapons' flames, drawn upright */
  if(s==='magic')flick(ctx,x+ca*L2,y+sa*L2-3,2.6);else if(s==='melee'){flick(ctx,x+ca*26,y+sa*26-2,1.8);flick(ctx,x+ca*40,y+sa*40-2,1.5)}else flick(ctx,x+ca*8,y+sa*8-2,1.6)}
}
/* a player: this computer's (P, drawn from the save so it is always up to date) or a teammate's (from their kit) */
const myLook=()=>G.cape?Object.assign({},G.look,{cp:capeCode(G.cape)}):G.look;
/* it2: the way out of a cleared dungeon is a 3D stone arch full of light */
const exit3=()=>[].concat(box3(-42,0,-12,42,3,12,'#5a5048'),box3(-36,3,-8,-22,58,8,'#4a4038'),box3(22,3,-8,36,58,8,'#4a4038'),box3(-40,56,-10,40,68,10,'#6a5e50'),box3(-6,68,-4,6,76,4,'#6a5e50'),
 sph3(-29,62,9,2.5,'#ffd060',{e:1,n:5,m:3}),sph3(29,62,9,2.5,'#ffd060',{e:1,n:5,m:3}));
function drawExit3(){const t=performance.now()/1000,x=EXX,y=EXY+22;U3(x,y);sh3(x,y,40);m3('exit3',exit3,x,y,CAMYAW,8,false,{st:1}); /* in the middle of the arena, facing the camera */
 const g=ctx.createRadialGradient(x,y-30,2,x,y-30,34),a=.8+.15*Math.sin(t*3);g.addColorStop(0,'rgba(255,250,210,'+a+')');g.addColorStop(.5,'rgba(255,220,120,'+(a*.6)+')');g.addColorStop(1,'rgba(255,200,80,0)');
 const o=ctx.globalCompositeOperation;ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(x-24,y-62,48,62);ctx.globalCompositeOperation=o;
 for(let i=0;i<6;i++){const q=(t*.7+i/6)%1;ctx.fillStyle='rgba(255,240,180,'+(1-q)+')';ctx.fillRect(x-18+i*7,y-4-q*54,2,2)}
 U1(x,y);tx('EXIT',x,y-82*ZM,'#ffd860',12,'center');const me=P&&P.ex;tx(me?'Waiting for team ('+Math.ceil(EXT)+'s)':(P&&P.exo?'Step off, then walk in':'Walk in to leave')+' ('+Math.ceil(EXT)+'s)',x,y+18,me?'#8f8':'#fff2a0',10,'center')}
function drawExit(){const t=performance.now()/1000,x=EXX,y=EXY;
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+22,34,9,0,0,7);ctx.fill();
 ctx.fillStyle='#4a4038';ctx.fillRect(x-34,y-34,12,56);ctx.fillRect(x+22,y-34,12,56);ctx.fillRect(x-38,y-42,76,12);ctx.fillStyle='#6a5e50';ctx.fillRect(x-34,y-34,3,56);ctx.fillRect(x+22,y-34,3,56);ctx.fillRect(x-38,y-42,76,3);
 const g=ctx.createRadialGradient(x,y,2,x,y,30);g.addColorStop(0,'rgba(255,250,210,.95)');g.addColorStop(.5,'rgba(255,220,120,.6)');g.addColorStop(1,'rgba(255,200,80,0)');ctx.fillStyle=g;ctx.fillRect(x-22,y-30,44,52);
 for(let i=0;i<5;i++){const q=(t*.7+i/5)%1;ctx.fillStyle='rgba(255,240,180,'+(1-q)+')';ctx.fillRect(x-16+i*8,y+18-q*44,2,2)}
 tx('EXIT',x,y-46,'#ffd860',12,'center');
 const me=P&&P.ex;tx(me?'Waiting for team ('+Math.ceil(EXT)+'s)':'Walk in to leave ('+Math.ceil(EXT)+'s)',x,y+40,me?'#8f8':'#fff2a0',10,'center')}
function drawPlayer(p,name){if(V3W&&p!==P&&WO[p.zn]&&!ibSee(p.zn,p.x,p.y))return; /* inside a building you can't see into */
 if(V3W){const o=WO[DZ]||[0,0],q=p||P;UP3.push({wx:o[0]+q.x,wy:o[1]+q.y,f:()=>{OX3=o[0];OY3=o[1];drawPlayer3(q,name);if(q.busy&&q!==P&&ONLINE){U1(q.x,q.y);tx('...',q.x,q.y-70,'#fff',14,'center')}}});return}
 if(p&&(p.sl>0||p.rt>0)&&state==='play'){ctx.strokeStyle=p.rt>0?'rgba(240,235,250,.85)':'rgba(140,210,255,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(p.x,p.y+12,18,6,0,0,7);ctx.stroke(); /* slowed (ice) or rooted (web) */
  if(p.rt>0)for(let i=0;i<4;i++){ctx.beginPath();ctx.moveTo(p.x-18+i*12,p.y+12);ctx.lineTo(p.x-14+i*9,p.y-6);ctx.stroke()}}
 p=p||P;const me=p===P,look=me?myLook():p.kit.look,wr=me?G.wr:p.kit.wr;
 const fl=p.flash>0,an={mv:p.mv,wk:p.wk||0},bob=p.mv?-Math.abs(Math.sin(an.wk))*1.5:Math.sin(performance.now()/450)*.6;
 if(look.cp===200&&!p.ghost)fireTrail(p,!!p.mv);if(look.cp===200+CLCAPE&&!p.ghost)starTrail(p,!!p.mv);
 if(p.ghost)ctx.globalAlpha=.4;
 ctx.save();ctx.translate(0,Math.round(bob));drawHero(p.x,p.y,look,fl,an,fl?null:wr);ctx.restore();
 drawEmo(p);
 if(p.pray){ctx.strokeStyle='rgba(120,220,255,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(p.x,p.y,22,0,7);ctx.stroke()}
 /* melee: the blade sweeps across the swing arc (a full spin for the special) and leaves a trail */
 const mel=p.swing>0&&p.style==='melee',sw=p.swT||.18,pr=mel?1-Math.max(0,p.swing)/sw:0,arc=p.arc||Math.PI/3;
 let wa=p.swing>0?p.sa:me?Math.atan2(my+CY-p.y,mx+CX-p.x):(state==='play'||CBZ(p.zn))?Math.atan2(p.ty-p.y,p.tx-p.x):p.tx<0?Math.PI:0;
 if(mel)wa=p.spec_?p.sa+pr*Math.PI*2:p.sa-arc+pr*arc*2;
 if(mel){const a0=p.spec_?p.sa:p.sa-arc,r=p.spec_?46:27,al=Math.min(1,p.swing/sw*2);
  ctx.save();ctx.translate(p.x,p.y);ctx.lineCap='round';
  const bl_=!p.spec_&&p.kit&&p.kit.w.melee==='bleed';
  ctx.strokeStyle=p.spec_?'rgba(255,215,80,'+.45*al+')':bl_?'rgba(200,20,20,'+.55*al+')':'rgba(255,255,255,'+.4*al+')';ctx.lineWidth=p.spec_?18:bl_?14:11;ctx.beginPath();ctx.arc(0,0,r,a0,wa);ctx.stroke();
  ctx.strokeStyle=p.spec_?'rgba(255,248,210,'+.9*al+')':bl_?'rgba(255,120,90,'+.9*al+')':'rgba(255,255,255,'+.7*al+')';ctx.lineWidth=p.spec_?3:2;ctx.beginPath();ctx.arc(0,0,r+(p.spec_?9:6),Math.max(a0,wa-1.1),wa);ctx.stroke();
  ctx.restore()}
 if(!(p===P&&(FSH||CHP||MNP||CKP))&&!p.sh)drawWeapon(p.x,p.y,wa,mel&&p.spec_?1.6:1,p); /* it2: no weapon while you fish, chop, mine or cook */
 if(name)tx((me?look.name:pn(p))+' (lvl '+(me&&G?cmbLv(G):p.kit&&p.kit.cl||1)+')',p.x,p.y-34,me?'#fff':'#9fe8ff',10,'center'); /* name and combat level */
 ctx.globalAlpha=1;
}
/* a pet: a little version of its boss */
function drawPet(x,y,i,w,sw,sa,c){ /* c: its looks from Madame Fenwick (petClean), or none */
 if(V3W){const o=WO[DZ]||[0,0];UP3.push({wx:o[0]+x,wy:o[1]+y,f:()=>{OX3=o[0];OY3=o[1];U3(x,y);ctx.translate(0,-8);drawPet(x,y,i,w,sw,sa,c);petDeco(x,y,c)}});return}
 const rc=c&&c.r?PRING[c.r]:'rgba(159,232,255,.8)';
 const t=PETS[i].t;
 if(PETS[i].sk){if(!SPET3.otter)spetInit();const S=SPET3[PETS[i].m];if(V3ON){let tr=TR3['p'+i+'_'+Math.round(x/400)];if(!tr)tr=TR3['p'+i+'_'+Math.round(x/400)]={x,y,wk:0,yw:0};const dx=x-tr.x,dy=y-tr.y,m=Math.hypot(dx,dy);tr.wk+=m*.3;if(m>.05)tr.yw=yaw3(dx,dy);tr.x=x;tr.y=y;
   ctx.translate(0,8);ctx.strokeStyle=rc;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,y,9,9*SP3,0,0,7);ctx.stroke();m3('spet:'+PETS[i].m,po=>qd3(S,po),x,y,tr.yw,fr3(m>.05,tr.wk),false,{sc:1.5});
   if(sw>0){ctx.fillStyle='rgba(255,240,200,.35)';ctx.beginPath();ctx.arc(x,y-8,12,0,7);ctx.fill()}return}
  ctx.strokeStyle=rc;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y+10,12,5,0,0,7);ctx.stroke();ctx.save();ctx.translate(x,y+4);petIcon(i,.8);ctx.restore();return}
 if(V3ON&&MON3[t]){let tr=TR3['p'+i+'_'+Math.round(x/400)];const S=MON3[t];if(!tr)tr=TR3['p'+i+'_'+Math.round(x/400)]={x,y,wk:0,yw:0};const dx=x-tr.x,dy=y-tr.y,m=Math.hypot(dx,dy);tr.wk+=m*.3;if(m>.05)tr.yw=yaw3(dx,dy);tr.x=x;tr.y=y;
  ctx.translate(0,8);ctx.strokeStyle=rc;ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,y,9,9*SP3,0,0,7);ctx.stroke();if(t==='fone')fbPetDraw(x,y,tr.yw,m>.05,tr.wk);else m3('mon:'+t,po=>mon3(t,po),x,y,tr.yw,fr3(m>.05,tr.wk),false,{sc:.62/(S.h||1)});
  if(sw>0){ctx.fillStyle='rgba(255,240,200,.35)';ctx.beginPath();ctx.arc(x,y-8,12,0,7);ctx.fill()}return}
 ctx.strokeStyle=rc;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y+10,12,5,0,0,7);ctx.stroke(); /* friendly ring */
 drawChar(x,y,9,T[t].c,false,t,w||0);
 if(sw>0){ctx.save();ctx.translate(x,y);ctx.rotate(sa);ctx.fillStyle='rgba(255,240,200,.35)';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,20,-.9,.9);ctx.fill();ctx.restore()}
}
/* out of a fight a pet just trots after its owner (only for show, so it isn't part of the online world) */
const PETV={};
function petFollow(p,list){if(p!==P&&V3W&&WO[p.zn]&&!ibSee(p.zn,p.x,p.y))return;
 const i=p===P?G.pet:p.kit&&p.kit.pet;if(!(i>=0&&i<PETS.length))return;
 const ib=WO[p.zn]?ibAt(p.zn,p.x,p.y):null;let gx=p.x-24,gy=p.y+10;if(ib){gx=cl(gx,ib.x0+12,ib.x1-12);gy=cl(gy,ib.y0+16,ib.y1-8)} /* in a building it stays inside with you */
 let v=PETV[p.slot];
 if(!v||Math.abs(v.x-gx)+Math.abs(v.y-gy)>260||(WO[p.zn]&&ibAt(p.zn,v.x,v.y)!==ib))v=PETV[p.slot]={x:gx,y:gy,w:0}; /* and comes in or out through the door with you */
 const dx=gx-v.x,dy=gy-v.y,d=Math.hypot(dx,dy);if(d>8){const s=Math.min(d-8,d>60?5:2.6);v.x+=dx/d*s;v.y+=dy/d*s;v.w+=.3}
 const c=pcOf(p);list.push({y:v.y,f:()=>drawPet(v.x,v.y,i,v.w,0,0,c)});
}
/* a follower: a glowing spirit dressed for its combat style */
function drawFol(f){
 const d=FOLS[f.k],x=f.x,y=f.y,b=Math.sin(f.wob)*1.5,fl=f.flash>0;
 ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(x,y+12,d.role==='beast'?16:10,4,0,0,7);ctx.fill();
 ctx.globalAlpha=.18+.06*Math.sin(f.wob*.7);ctx.fillStyle=d.col;ctx.beginPath();ctx.arc(x,y,d.role==='tank'?21:17,0,7);ctx.fill();ctx.globalAlpha=1;
 if(d.role==='beast'){const c=fl?'#fff':d.col,dk=fl?'#fff':'#7a3a18',bb=Math.sin(f.wob*1.4)*1.5; /* a spirit wolf-beast on all fours */
  ctx.fillStyle=dk;ctx.fillRect(x-12,y+2+bb,4,10);ctx.fillRect(x+8,y+2-bb,4,10);ctx.fillRect(x-6,y+3-bb,4,9);ctx.fillRect(x+3,y+3+bb,4,9);
  ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,15,9,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(x-14,y-2);ctx.lineTo(x-24,y-8+b);ctx.lineTo(x-14,y+3);ctx.fill();
  ctx.beginPath();ctx.ellipse(x+15,y-5+b,8,7,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(x+11,y-10+b);ctx.lineTo(x+13,y-18+b);ctx.lineTo(x+16,y-10+b);ctx.fill();ctx.beginPath();ctx.moveTo(x+17,y-10+b);ctx.lineTo(x+20,y-17+b);ctx.lineTo(x+21,y-9+b);ctx.fill();
  if(!fl){ctx.fillStyle='#fff6a0';ctx.fillRect(x+16,y-7+b,3,2);ctx.fillStyle='#fff';ctx.fillRect(x+20,y-2+b,2,3);ctx.fillRect(x+17,y-1+b,2,3)}
  if(f.sw>0){ctx.save();ctx.translate(x,y);ctx.rotate(f.sa);ctx.strokeStyle='rgba(255,230,200,.8)';ctx.lineWidth=2;for(let k=-1;k<=1;k++){ctx.beginPath();ctx.moveTo(18,k*6-5);ctx.lineTo(30,k*6+3);ctx.stroke()}ctx.restore()}
  return}
 ctx.fillStyle=fl?'#fff':d.col;ctx.fillRect(x-7,y-3+b,14,13);ctx.beginPath();ctx.arc(x,y-8+b,6,0,7);ctx.fill();
 if(!fl){
  ctx.fillStyle='#fff';ctx.fillRect(x-3,y-9+b,2,2);ctx.fillRect(x+1,y-9+b,2,2);
  if(d.s==='melee'){ctx.fillStyle='#8a92a8';ctx.beginPath();ctx.arc(x,y-9+b,6.5,Math.PI,0);ctx.fill();ctx.fillRect(x-1,y-17+b,2,4);
   ctx.save();ctx.translate(x,y+b);ctx.rotate(f.sw>0?f.sa:-0.9);ctx.fillStyle='#e8f0ff';ctx.fillRect(8,-1.5,15,3);ctx.fillStyle='#e8c040';ctx.fillRect(6,-3.5,3,7);ctx.restore()}
  else if(d.s==='ranged'){ctx.fillStyle='#3a7a3a';ctx.beginPath();ctx.moveTo(x-7,y-7+b);ctx.lineTo(x,y-18+b);ctx.lineTo(x+7,y-7+b);ctx.fill();
   ctx.save();ctx.translate(x,y+b);ctx.rotate(f.sa);ctx.strokeStyle='#e8d8a0';ctx.lineWidth=2;ctx.beginPath();ctx.arc(6,0,11,-1.2,1.2);ctx.stroke();ctx.restore()}
  else if(d.role==='heal'){ctx.fillStyle='#e8e0b0';ctx.beginPath();ctx.moveTo(x-8,y-2+b);ctx.lineTo(x+8,y-2+b);ctx.lineTo(x+10,y+12+b);ctx.lineTo(x-10,y+12+b);ctx.fill();ctx.fillStyle='#e8c040';ctx.fillRect(x-1,y+b,2,9);ctx.fillRect(x-4,y+3+b,8,2)}
  else{ctx.fillStyle='#3a4ab8';ctx.beginPath();ctx.moveTo(x-8,y-9+b);ctx.lineTo(x+1,y-24+b);ctx.lineTo(x+8,y-9+b);ctx.fill();
   ctx.fillStyle='#8b5a2b';ctx.fillRect(x+9,y-12+b,2,22);ctx.fillStyle='#cfe0ff';ctx.beginPath();ctx.arc(x+10,y-14+b,3.5,0,7);ctx.fill()}
 }
 if(!fl&&d.role==='tank'){ctx.fillStyle='#b08a30';ctx.fillRect(x-15,y-6+b,9,14);ctx.fillStyle='#f0d060';ctx.fillRect(x-14,y-5+b,7,12);ctx.fillStyle='#b08a30';ctx.fillRect(x-11,y-5+b,1,12);ctx.fillRect(x-14,y+0+b,7,1)}
 if(!fl&&d.role==='heal'){ctx.strokeStyle='rgba(255,240,140,.9)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y-17+b,6,2,0,0,7);ctx.stroke();
  if(f.sw>0){ctx.strokeStyle='rgba(160,255,150,'+(f.sw*2)+')';ctx.beginPath();ctx.arc(x,y,22-f.sw*20,0,7);ctx.stroke()}}
 if(f.sw>0&&d.s==='melee'){ctx.save();ctx.translate(x,y);ctx.rotate(f.sa);ctx.fillStyle='rgba(220,235,255,.35)';ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,26,-.9,.9);ctx.fill();ctx.restore()}
 if(f.hp<f.max){ctx.fillStyle='#c00';ctx.fillRect(x-12,y-30,24,3);ctx.fillStyle='#40d0a0';ctx.fillRect(x-12,y-30,24*f.hp/f.max,3)}
}
