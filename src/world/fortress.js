/* ================= the Last Fortress: its door, and how it looks =================
   Its ground plan is world/fortress-grounds.js, the fight inside combat/forgotten-one.js. FOTELL = what each realm boss lets slip the first time it
   falls to you (rbFall); all of them = the gate opens (foKnow). Loaded before world/realm.js */
/* what they know of him: one line each, in the order of RBS. The first seven are about the way in, the rest about him and how he fights */
const FOTELL=['"He never left. The fortress under the burning mountain is still lit."','"Lava runs through his yard. Follow the light, it is the only light here."','"His gate faces south. No Forgotten one dares to follow you inside."',
 '"I had a name once. He took it, and he took his own."','"We all marched for him. None of us remembers why."','"The gate knows who has beaten us. It opens when all of us have spoken."','"He sits alone. He sends nobody out, for nobody comes back."',
 '"Stand still before him and it ends. The floor always warns you first."','"Three weapons, one hand. What hurts him changes when he changes his weapon."','"He swings a few times, then tires of the blade. Watch what he takes up next."','"His sword cuts straight. Step to the side, never back."',
 '"When he drives his sword into the floor he leans on it. Strike him then, it hurts him more."','"His bolts fly down thin lines. Stand between them."','"His magic curls in from both sides and meets in one place. Do not be there."','"Wounded, he calls three spirits out of the ash. They mend him while they burn."',
 '"Put out the spirits first. Then turn to him again."','"Near the end his sword sets the floor on fire. Lead him, so that he burns the edges and not the middle."','"He gets faster as he fails. So must you."','"If you fall in his hall, he forgets you. You begin again from nothing."',
 '"Bring friends if you have them. He grows stronger with each, but he has only two eyes."','"His name is not lost. He threw it away. He is the Forgotten One."'];
const foTold=i=>((G.rbk||[])[i]|0)>0,foLeft=()=>FOTELL.reduce((n,q,i)=>n+(foTold(i)?0:1),0);
/* ---- the door ---- */
const foDoor=()=>!!P&&state==='town'&&P.zn===RLM&&Math.abs(P.x+WX0-FOX-FODR[0])<48&&Math.abs(P.y+WY0-FOY-FODR[1])<38;
function foOut(L){L.forEach((p,i)=>{p.x=FOX+FODR[0]-WX0+(i-(L.length-1)/2)*24;p.y=FOY+FODR[1]+26-WY0;p.zn=RLM})} /* you come out here, won or lost */
let FOSEL=-1;
function shopFort(){const left=foLeft(),n=RBS.length;tx(left?'The gate stays shut until every boss of the Forgotten Realm has told you what it knows: '+(n-left)+' of '+n:'You know all there is to know. The gate stands open.',W/2,92,left?'#e8c8b0':'#ff9a6a',12,'center');
 RBS.forEach((r,i)=>{const x=20+(i%3)*255,y=104+Math.floor(i/3)*34,on=foTold(i),hov=inR(x,y,248,30);card(x,y,248,30,hov||FOSEL===i,!on);drawBossDot(x+15,y+15,on);tx(cuiFit(r[0],176,11),x+30,y+19,on?'#fff':'#998',11);tx(on?'told':'lv '+r[1],x+240,y+19,on?'#ff9a6a':'#a88',10,'right');BT.push({x,y,w:248,h:30,fn:()=>{FOSEL=FOSEL===i?-1:i}})});
 inset(20,348,758,62);const s=FOSEL;if(s<0)tx(left?'Beat each of them once. Click a name to read what it told you.':'Click a name to read what it told you.',W/2,384,'#bba',12,'center');
 else{tx(RBS[s][0]+(foTold(s)?':':', level '+RBS[s][1]+': not beaten yet'),W/2,368,'#ffb080',12,'center');wrap(foTold(s)?FOTELL[s]:'In '+REG[Math.max(0,regAt(...RBXY[s]))][0]+'. Look for the red mark on the map (N).',96).forEach((l,i)=>tx(l,W/2,386+i*15,'#eee',12,'center'))}
 btn(W/2-150,420,300,40,left?'The gate is shut':'Face the Forgotten One',()=>{if(!foLeft())goFight(FOA,'fone')},'#7a1a10',left>0);
 tx('Level '+CL.fone+'. If you fall you are thrown out here and lose nothing.'+(G.fok?'  Beaten '+G.fok+(G.fok===1?' time.':' times.'):''),W/2,476,'#c8b0a0',11,'center')}
const drawBossDot=(x,y,on)=>{ctx.fillStyle=on?'#ff5a24':'#3a302c';ctx.beginPath();ctx.arc(x,y,7,0,7);ctx.fill();ctx.fillStyle=on?'#ffe0a0':'#15100e';ctx.fillRect(x-4,y-2,2.6,2.6);ctx.fillRect(x+1.4,y-2,2.6,2.6)};
SHOPFN.fo=shopFort;NAME.fo='THE LAST FORTRESS';GREET.fo='';
/* ================= how it looks (show only) ================= */
const FOS=['#201d26','#26222c','#1b1820','#2b2630'],FOD='#131117',FOT='#353040',FOH='#ff5a1c',FOI='#0c0a0e';
const foBox=(F,x0,z0,x1,z1,y0,y1,sd,o)=>{const n=F.length;abWal(F,x0,z0,x1,z1,y0,y1,sd,Object.assign({top:FOT},o||{},{c:'#000001'}));let i=0;for(const f of F.slice(n))if(f.c==='#000001')f.c=FOS[Math.floor(ART.hash(i++,sd||0,419)*4)];return F};
const foHot=L=>L.map(f=>(f.e=1,f));
/* a narrow window with fire behind it, facing +z; and a spike standing on (x, y, z), leaning out by rx, rz */
const foWin=(x,y,z,w,h)=>[].concat(ext3([x-w-1.8,y-2,x+w+1.8,y-2,x+w+1.8,y+h,x,y+h+w*2.6,x-w-1.8,y+h],z-.5,z+.8,FOI),foHot(ext3([x-w,y,x+w,y,x+w,y+h,x,y+h+w*2,x-w,y+h],z+.8,z+1.6,FOH)),box3(x-.6,y,z+1.6,x+.6,y+h+w,z+2.2,FOI));
const foSpk=(x,y,z,r,h,rx,rz,c)=>grp3({x,y,z,rx:rx||0,rz:rz||0},lat3(0,0,0,r,r*.62,h*.45,5,c||FOD),lat3(0,h*.45,0,r*.62,0,h*.55,5,c||FOD));
/* a horn: bends inwards as it climbs */
const foHorn=(x,y,z,ry,r,len)=>grp3({x,y,z,ry},grp3({rx:.62},fbHorn(r,len,5,FOD,-.3,0,'#5a1a10')));
const FOM={
 wall:v=>{const F=foBox([],-24,-10,24,10,0,64,v);F.push(...box3(-24,64,-13,24,68,13,FOD));for(const x of[-16,0,16])F.push(...foSpk(x,68,9,3.4,x?17:25,.16));if(v%3===1)F.push(...ext3([-6,0,6,0,3,56,-3,56],10,19,FOS[0]));if(v%3===2)F.push(...foWin(0,24,10,3,15));return F},
 kfront:v=>{const m=v===2,H_=m?186:140,F=foBox([],-50,-52,50,52,0,H_,v+20);F.push(...box3(-50,H_,-55,50,H_+7,55,FOD));for(const x of m?[-42,-21,0,21,42]:[-38,-13,13,38])F.push(...foSpk(x,H_+7,48,5,m&&!x?54:30,.18));
  if(!m){for(const x of[-24,24])F.push(...foWin(x,58,52,5,38));for(const x of[-50,0,50])F.push(...ext3([-7+x,0,7+x,0,3+x,124,-3+x,124],52,63,FOS[2]));return F}
  /* the middle is a face: slanted burning eyes, a brow, and a mouth full of teeth that is the door */
  F.push(...ext3([-34,0,34,0,34,60,22,86,0,96,-22,86,-34,60],52,58,FOI),...foHot(ext3([-27,0,27,0,27,58,17,79,0,87,-17,79,-27,58],58,59,'#5a1208')),...foHot(ext3([-14,0,14,0,14,44,0,66,-14,44],59,60,'#c03a10')));
  for(const [x,l] of[[-23,20],[-14,30],[-5,24],[5,24],[14,30],[23,20]])F.push(...grp3({x,y:90-Math.abs(x)*.55,z:61,rx:Math.PI},lat3(0,0,0,4.4,0,l,5,'#4a4250')));for(const x of[-25,25])F.push(...lat3(x,0,61,4.6,0,30,5,'#4a4250'));
  for(const s of[-1,1])F.push(...ext3(s<0?[-40,136,-10,116,-14,110,-38,122]:[10,116,40,136,38,122,14,110],52,56,FOI),...foHot(ext3(s<0?[-37,132,-13,115.5,-16,112.5,-35,123]:[13,115.5,37,132,35,123,16,112.5],56,57,'#ff3a14')),...ext3(s<0?[-46,146,-4,118,-4,126,-46,156]:[4,118,46,146,46,156,4,126],52,64,FOD),...foHorn(s*46,150,30,s*1.2,9,86));
  return F},
 kback:v=>{const F=foBox([],-50,-53,50,53,0,176,v+30);F.push(...box3(-50,176,-55,50,183,55,FOD));for(const x of[-38,-13,13,38])F.push(...foSpk(x,183,48,5,34,.12),...foSpk(x,183,-48,5,34,-.12));for(const x of[-25,25])F.push(...foWin(x,146,53,4,14));return F},
 tower:(r,h,sp)=>{const F=[],a0=Math.PI/8,n=Math.ceil(h/36);for(let i=0;i<n;i++){const g=k=>r*(1.12-.26*Math.min(1,k*36/h));F.push(...lat3(0,i*36,0,g(i),g(i+1),Math.min(36,h-i*36),8,FOS[i%4],{a0}))}
  F.push(...lat3(0,h,0,r*.86,r*1.25,14,8,FOD,{a0}),...lat3(0,h+14,0,r*1.25,r*1.25,8,8,FOS[1],{a0}),...foHot(lat3(0,h+20,0,r*.9,r*.9,2.6,8,'#d8400e',{a0})));
  for(let i=0;i<8;i++){const a=i*Math.PI/4;F.push(...grp3({ry:a},foHorn(0,h+20,r*1.08,0,r*.16,sp*(i%2?.62:1))))}
  for(let i=0;i<4;i++)for(const y of h>200?[h*.36,h*.6,h*.82]:[h*.5,h*.8])F.push(...grp3({ry:i*Math.PI/2},foWin(0,y,r*(1.12-.26*y/h)*.94,r*.13,r*.42)));return F},
 gate:()=>{const F=foBox([],-60,-11,60,11,86,112,3);F.push(...box3(-60,112,-14,60,118,14,FOD));for(const x of[-48,-24,0,24,48])F.push(...foSpk(x,118,8,4.6,x?26:46,.14));for(const x of[-46,-31,-16,0,16,31,46])F.push(...grp3({x,y:87,rx:Math.PI},lat3(0,0,0,3.4,0,x%2?26:34,5,'#4a4250')));
  F.push(...foHot(ext3([-15,95,0,90,15,95,15,99,0,107,-15,99],11,13,'#ff3a14')),...ext3([-3,92,0,90,3,92,3,104,0,106,-3,104],13,14,FOI));return F}, /* one great eye over the way in */
 arch:()=>{const F=foBox([],-30,-12,30,12,30,64,9);F.push(...box3(-30,64,-13,30,68,13,FOD));for(const x of[-18,0,18])F.push(...box3(x-1.4,4,-1.4,x+1.4,32,1.4,FOI),...foSpk(x,68,9,3.4,20,.16));return F}, /* where a stream runs out under the wall */
 stone:()=>[].concat(box3(-10,0,-10,10,6,10,FOD),lat3(0,6,0,8.6,5.4,64,4,FOS[1],{a0:Math.PI/4}),lat3(0,70,0,5.4,0,17,4,FOD,{a0:Math.PI/4}),[0,1,2,3].flatMap(i=>grp3({ry:i*Math.PI/2},foHot([].concat(box3(-.8,18,5.2,.8,36,6.4,FOH),box3(-3,28,5,3,29.6,6.1,FOH),box3(-2.4,42,4.2,2.4,43.6,5.4,FOH),box3(-.8,42,4.2,.8,54,5.2,FOH)))))),
 fire:()=>[].concat(lat3(0,0,0,6.5,3,8,6,FOD),lat3(0,8,0,2.2,2.2,22,6,FOS[1]),lat3(0,30,0,4,10,9,8,FOD),foHot(lat3(0,38,0,8.6,8.6,1.6,8,'#ff7a20')),[0,1,2,3,4,5].flatMap(i=>{const a=i*Math.PI/3;return foSpk(Math.cos(a)*9.4,38,Math.sin(a)*9.4,1.4,11)})),
 spikes:v=>{const F=[];for(let i=0;i<7;i++){const a=i*2.4+v,d=i?5+i*1.7:0;F.push(...foSpk(Math.cos(a)*d,0,Math.sin(a)*d,i?4.4:7,i?26+(i*17+v*11)%26:66,Math.sin(a)*.3*(i?1:0),-Math.cos(a)*.3*(i?1:0),i%2?FOS[3]:FOS[0]))}return F},
 ban:()=>[].concat(box3(-15,122,0,15,125,2.4,FOD),ext3([-12,122,-12,46,-6,34,0,44,6,34,12,46,12,122],.4,1.6,'#6a0c0c'),foHot(ext3([-7,92,0,100,7,92,3,90,0,94,-3,90],1.6,2.2,'#ff5a24')),foHot(ext3([-1.6,86,1.6,86,1.6,60,0,54,-1.6,60],1.6,2.2,'#ff5a24')),foHot(ext3([-7,78,7,78,7,75,-7,75],1.6,2.2,'#ff5a24')))};
let FOLIS=null;
/* everything that stands, as vhList (world/vampire-castle.js): {m model, v variant, x y, r quarter turns, hw hd hh size, lt light} */
function foList(){if(FOLIS)return FOLIS;const L=FOLIS=[],add=(m,x,y,q)=>L.push(Object.assign({m,v:0,x:FOX+x,y:FOY+y,r:0,hw:12,hd:8,hh:30},q||{})),[x0,y0,x1,y1]=FOWL;
 const run=(a,b,c,d)=>{const V=a===c,len=V?d-b:c-a,n=Math.round(len/48),s=len/n;for(let i=0;i<n;i++){const t=(i+.5)*s;add('wall',V?a:a+t,V?b+t:b,{v:(i+(V?1:0))%6,r:V?1:0,hw:V?10:24,hd:V?24:10,hh:90})}};
 run(x0,y0,x0,y1);run(x1,y0,x1,y1);run(x0,y0,FOKP[0],y0);run(FOKP[2],y0,x1,y0);for(const s of[-1,1]){if(s<0){run(x0,y1,-180,y1)}else run(180,y1,x1,y1);run(s<0?-120:96,y1,s<0?-96:120,y1);add('arch',s*FOCH[0],y1,{hw:30,hd:12,hh:88})}
 for(let i=0;i<5;i++){add('kback',-200+i*100,-277,{v:i,hw:50,hd:53,hh:215});add('kfront',-200+i*100,-173,{v:i,hw:50,hd:53,hh:i===2?230:170})}
 for(const [x,y,r,h,sp] of[[x0,y0,38,150,54],[x1,y0,38,150,54],[x0,y1,38,130,50],[x1,y1,38,130,50],[-84,y1,27,138,44],[84,y1,27,138,44],[-250,-120,36,210,60],[250,-120,36,210,60],[-250,-330,40,250,70],[250,-330,40,250,70],[-120,-240,30,268,56],[120,-240,30,268,56],[0,-262,58,350,120]])add('tower',x,y,{a:[r,h,sp],hw:r,hd:r,hh:h+sp,lt:1});
 add('gate',0,y1,{hw:60,hd:11,hh:150,lab:'THE LAST FORTRESS'});for(const s of[-1,1]){for(const y of[-20,190,290])add('stone',s*96,y,{hw:10,hd:10,hh:86,lt:2});add('fire',s*52,-104,{hw:9,hd:9,hh:50,lt:3});add('ban',s*100,-108,{hw:15,hd:2,hh:125});add('ban',s*200,-108,{hw:15,hd:2,hh:125});
  add('fire',s*60,400,{hw:9,hd:9,hh:50,lt:3});[[260,20],[350,-140],[380,120],[270,240],[395,265]].forEach(([x,y],i)=>add('spikes',s*x,y,{v:i,hw:17,hd:14,hh:66}))}
 return L}
/* the ground: black flags, a red-edged way from the causeway to the door, the beds of the streams */
let FOGRC=null;
function foGround(){if(!FOGRC){const [x0,y0,x1,y1]=FOBX,w=x1-x0,h=y1-y0,c=FOGRC=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');let sd=777;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  for(let i=0;i<2600;i++){const e=r(),s=r(),q=i%4,x=q<2?s*w:q===2?20+e*50:w-20-e*50,y=q===0?12+e*40:q===1?h-12-e*34:s*h,v=Math.floor(r()*14);g.fillStyle='rgba('+(30+v)+','+(25+v)+','+(28+v)+',.6)';g.beginPath();g.ellipse(x,y,8+r()*16,6+r()*9,r()*3,0,7);g.fill()} /* scorched earth, ragged at the edge */
  g.translate(-x0,-y0);g.fillStyle='#17141a';g.fillRect(-524,-352,1048,756);
  for(let y=-330;y<340;y+=20)for(let x=-470-((y+330)/20%2)*16;x<470;x+=33){const v=Math.floor(r()*11),a=Math.max(-470,x);g.fillStyle='rgb('+(35+v)+','+(31+v)+','+(38+v)+')';g.fillRect(a+1,y+1,Math.min(31,470-a),18);if(r()<.12){g.fillStyle='rgba(8,6,10,.55)';g.fillRect(a+4+r()*16,y+3,2,13)}}
  for(let y=-120;y<440;y+=28)for(const x of[-42,-14,14]){const v=Math.floor(r()*12);g.fillStyle='rgb('+(56+v)+','+(48+v)+','+(54+v)+')';g.fillRect(x+1,y+1,26,26)} /* the way in */
  g.fillStyle='#7a1e10';for(const x of[-46,43])g.fillRect(x,-120,3,560);
  for(const s of[-1,1]){const X=s*FOCH[0];g.fillStyle='#0a080a';g.fillRect(X-FOCH[1]-7,-120,FOCH[1]*2+14,500);g.fillStyle='#3a3440';g.fillRect(X-FOCH[1]-7,-120,3,500);g.fillRect(X+FOCH[1]+4,-120,3,500)}
  g.save();g.globalCompositeOperation='lighter';for(const s of[-1,1])for(const [q,a] of[[70,.05],[48,.07],[34,.09]]){g.fillStyle='rgba(255,80,20,'+a+')';g.fillRect(s*FOCH[0]-FOCH[1]-q,-120,FOCH[1]*2+q*2,500)}g.restore()}
 ctx.drawImage(FOGRC,FOX+FOBX[0],FOY+FOBX[1])}
/* the lava: two streams from the keep to the moat, and the moat round three sides. One path, stroked a few times with moving dashes */
let FOP2=null;
function foRiver(){const t=performance.now()/1000;if(!FOP2){FOP2=[[-1,1].map(s=>{const p=new Path2D(),X=s*FOCH[0];p.moveTo(X,-118);for(let y=-90;y<=400;y+=30)p.lineTo(X+((y+90)%60?3:-3),y);return p}),[-1,1].map(s=>{const p=new Path2D();p.moveTo(s*74,404);p.lineTo(s*(FOMT[2]-22),404);p.quadraticCurveTo(s*FOMT[2],404,s*FOMT[2],380);p.lineTo(s*FOMT[2],-330);return p})]}
 ctx.save();ctx.translate(FOX,FOY);ctx.lineJoin=ctx.lineCap='round';const go=(p,w,v)=>{ctx.setLineDash([]);ctx.strokeStyle='#0a0606';ctx.lineWidth=w+8;ctx.stroke(p);ctx.strokeStyle='#a82a08';ctx.lineWidth=w;ctx.stroke(p);ctx.strokeStyle='#e2500e';ctx.lineWidth=w*.74;ctx.stroke(p);
   ctx.lineCap='butt';ctx.strokeStyle='#ff8a22';ctx.lineWidth=w*.46;ctx.setLineDash([58,26,24,38]);ctx.lineDashOffset=-t*v;ctx.stroke(p);ctx.strokeStyle='#ffd070';ctx.lineWidth=w*.18;ctx.setLineDash([20,64,38,50]);ctx.lineDashOffset=-t*v*1.35;ctx.stroke(p);
   ctx.strokeStyle='rgba(40,12,8,.75)';ctx.lineWidth=w*.62;ctx.setLineDash([5,83,9,121,4,71]);ctx.lineDashOffset=-t*v*.8;ctx.stroke(p);ctx.lineCap='round'};
 for(const p of FOP2[1])go(p,44,16);for(const p of FOP2[0])go(p,38,30);ctx.setLineDash([]);
 for(const s of[-1,1]){const X=s*FOCH[0],[a,b]=FOBR;ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(X-34,b,68,7);for(let i=0;i<4;i++){ctx.fillStyle=['#3a343e','#332e38','#403944','#363039'][i];ctx.fillRect(X-34+i*17,a,16.4,b-a)}ctx.fillStyle='#4e4652';ctx.fillRect(X-34,a,68,3)} /* the slabs over the streams */
 ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(-48,432,96,6);ctx.restore()}
/* where a stream leaves the keep: it pours out of the wall. Seen only from the front */
function foPour(x,y){const f=GT[3]/(Math.hypot(GT[1],GT[3])||1);if(f<.2)return;const t=performance.now()/1000,w=17*f,h=74;ctx.fillStyle=FOI;ctx.beginPath();ctx.ellipse(x,y-h,w+6,11,0,0,7);ctx.fill();
 const g=ctx.createLinearGradient(0,y-h,0,y);g.addColorStop(0,'#ffb040');g.addColorStop(.5,'#ff6a18');g.addColorStop(1,'#e24a0c');ctx.fillStyle=g;ctx.fillRect(x-w,y-h,w*2,h+3);
 for(let i=0;i<9;i++){const p=(t*(.55+.09*(i%4))+i*.37)%1,X=x-w+((i*7.3)%(w*2-3)),l=10+(i%3)*8;ctx.fillStyle=i%3?'rgba(255,214,120,.85)':'rgba(90,20,6,.6)';ctx.fillRect(X,y-h+p*(h-l),2.4,l)}
 for(let i=0;i<8;i++){const p=(t*.9+i*.125)%1;ctx.fillStyle='rgba(255,200,110,'+(1-p)+')';ctx.fillRect(x+Math.sin(i*2.4)*w*1.3*(.4+p),y-Math.sin(p*3.14)*15,2.4,2.4)}}
/* how near you are to it: 1 inside, 0 from 620 px away. The grey lets the colour of its fire through (rlTint) */
function foGlow(){if(!rlIn(P))return 0;const x=Math.abs(P.x+WX0-FOX)-FOBX[2],y=Math.abs(P.y+WY0-FOY-30)-410,d=Math.hypot(Math.max(0,x),Math.max(0,y));return cl(1-d/620,0,1)}
let FOSEEN=0;
function foWorld(px,py){if(Math.abs(px-FOX)>1500*VFR||Math.abs(py-FOY)>1400*VFR)return;OX3=OY3=0;G3();foGround();foRiver();const R=1000*VFR;
 for(const q of foList()){if(Math.abs(q.x-px)>R||Math.abs(q.y-py)>R)continue;const u=GT[1],v=GT[3],l=Math.sqrt(u*u+v*v)||1,b=(q.hd*Math.abs(v)+q.hw*Math.abs(u))/l*.6;
  UP3.push({wx:q.x-u/l*b,wy:q.y-v/l*b,f:()=>{OX3=OY3=0;U3(q.x,q.y);const {x,y,m}=q;if(m==='stone'||m==='fire'||m==='spikes')sh3(x,y,q.hw*.9);if(q.hh>45&&m!=='ban')rmFade(q);
   m3('fg:'+m+(q.a?q.a.join('_'):q.v),q.a?()=>FOM.tower(...q.a):()=>FOM[m](q.v),x,y,CAMYAW+q.r*Math.PI/2,8,false,m==='wall'?{st:1,ow:.6}:{st:1});ctx.globalAlpha=1;
   if(q.lt===3){litW(x,y,46,130,FOLC);const t=performance.now()/1000;U3(x,y);for(let i=0;i<7;i++){const p=(t*1.1+i*.143+x*.01)%1;ctx.fillStyle=p<.35?'#ffe08a':p<.65?'#ff8a24':'rgba(200,50,16,.8)';const s=6.5*(1-p)+1;ctx.fillRect(x+Math.sin(i*2.1+t*3)*4*(1-p*.4)-s/2,y-40-p*24,s,s)}}
   else if(q.lt===2)litW(x,y,34,70,FOLC);else if(q.lt===1)litW(x,y+q.hd,70,80,FOLC);if(m==='kfront'&&q.v===2){litW(x-25,y+56,124,60,'255,60,20');litW(x+25,y+56,124,60,'255,60,20');litW(x,y+60,30,130,FOLC)}
   if(q.lab&&P.y+WY0>q.y+30){U1(x,y);tx(q.lab,x,y-168*ZM,'#ff9a6a',13,'center')}}})}
 for(const s of[-1,1]){const x=FOX+s*FOCH[0],y=FOY-116;UP3.push({wx:x,wy:y+2,f:()=>{OX3=OY3=0;U3(x,y);foPour(x,y)}});for(let v=-100;v<=400;v+=100)litW(FOX+s*FOCH[0],FOY+v,4,150,FOLC);for(let v=-300;v<=400;v+=140)litW(FOX+s*FOMT[2],FOY+v,4,150,FOLC);for(const u of[230,360,480])litW(FOX+s*u,FOY+404,4,140,FOLC)}
 const n=foDoor();if(n)UP3.push({wx:FOX+FODR[0],wy:FOY+FODR[1]-4,f:()=>{const x=FOX+FODR[0],y=FOY+FODR[1],t=performance.now()/1000;OX3=OY3=0;U3(x,y);ctx.strokeStyle='rgba(255,140,80,'+(.6+.3*Math.sin(t*5))+')';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(x,y,30,30*SP3,0,0,7);ctx.stroke();U1(x,y);tx('[E] THE GATE',x,y+28,'#ffc890',11,'center')}});
 if(foIn(px,py,-20)){if(!FOSEEN){FOSEEN=1;note('The Last Fortress. The fire here still has its colour.',4)}}else if(!foIn(px,py,500))FOSEEN=0}
