/* ===== the Deepforge ===== (it2, 2026-12-15: docs/forgotten-realm-plan.md, part 1). The second dungeon with floors (DGN, SPF in combat/spire.js:
   floors 5-9): the dwarves' own forge, gone bad. The floor is the enemy: it's a grid of iron plates (DFC x DFR). A plate glows for DFWN steps, then
   lava comes up through it for DFLV: it burns you, and the forge's own monsters, so stand where they have to cross a hot one. The bosses wear rune
   armour and take a tenth of your damage (DFAR) until an eruption catches them: then it's cracked for DFBS.ck seconds and they take all of it. A boss
   stands still while it winds up its special, which is the moment. Each floor has its own pattern (dfPat).
   All of it is part of the lockstep fight: whole steps, SR / rnd and + - * / only. DFP = the floor's state (null in every other fight):
   {a: a number per plate (0 cool, above 0 glowing: steps left, below 0 lava: steps left), nt steps to the next pattern, n which pattern,
   gt / gx / gy the bellows' wind: steps left and which way} */
let DFP=null;
const DFN='The Deepforge',DFC=12,DFR=8,DFWN=92,DFLV=30,DFAR=.1,DFGP=96;
const dfOn=()=>spOn()&&dgI()===1,spOnW=o=>(o.mode==='spire'||o.mode==='sboss')&&Math.floor(o.cur/SPFN)===1;
DGN.push({n:DFN,s:'Deepforge',id:'dk',z:40,x:DFDX,y:DFDY,go:'Go in',door:'ENTER THE DEEPFORGE',end:'You have put out the heart of the forge!',hc:'#ffd8a8',
 col:['#ff9a4a','#ffc060','#ffe08a','#ff7a3a','#ff4a2a'],tip:'Glowing plates erupt. Bosses wear rune armour: lure them on to a hot plate to crack it, then hit them with everything.'});
{const d=DGN[DGN.length-1],h=DH[3];d.z=h.z;d.x=h.df[0];d.y=h.df[1]+66} /* its door is down in the Ashen Cliffs camp's hall (world/dwarf-halls.js; it2, 2026-12-18) */
SPF.push(
 {n:'Slag Gate',rec:99,lv:100,pool:[['df1m',1],['df1m',1],['df1r',2],['df1g',3]],boss:'dfb1',bonus:260000,ci:9},
 {n:'The Bellows',rec:99,lv:103,pool:[['df2m',1],['df2m',1],['df2r',2],['df2g',3]],boss:'dfb2',bonus:290000,ci:9},
 {n:'Anvil Hall',rec:99,lv:106,pool:[['df3m',1],['df3m',1],['df3r',2],['df3g',3]],boss:'dfb3',boss2:'dfb3b',bn:'The Twin Smiths, Brokk and Sindri',bonus:320000,ci:9},
 {n:'The Crucible',rec:99,lv:109,pool:[['df4m',1],['df4m',1],['df4r',2],['df4g',3]],boss:'dfb4',bonus:360000,ci:9},
 {n:'Heart of the Forge',rec:99,lv:112,pool:[['df5m',1],['df5m',1],['df5r',2],['df5g',3]],boss:'dfb5',bonus:450000,ci:9});
/* the forge's own: oathbroken dwarves, their slingers and rune priests, stronger floor by floor; df = which floor's boss */
[[300,42],[325,45],[350,48],[380,51],[410,55]].forEach(([hp,d],i)=>{const f=i+1,
 N=[['Slag brute','Slag slinger','Cinder priest'],['Bellows hand','Soot crossbow','Draught caller'],['Anvil guard','Rivet shooter','Rune smith'],['Crucible keeper','Ladle thrower','Molten seer'],["Emberking's guard",'Cannoneer','Forge heart priest']][i],
 c=['#7a5a48','#6a6058','#8a7a50','#8a4a30','#a83a24'][i];
 T['df'+f+'m']={nm:N[0],s:'melee',hp,sp:84,d,r:12,c,a:'goblin'};T['df'+f+'r']={nm:N[1],s:'ranged',hp:Math.round(hp*.8),sp:74,d:d+1,r:11,c,a:'archer'};T['df'+f+'g']={nm:N[2],s:'magic',hp:Math.round(hp*.82),sp:66,d:d+1,r:11,c,a:'wizard'}});
Object.assign(T,{
 dfb1:{nm:'Brunhild Slagfist',s:'melee',hp:9000,sp:92,d:104,r:24,c:'#8a5a3a',boss:1,df:1,a:'giant'},
 dfb2:{nm:'Orrin Bellowsbeard',s:'ranged',hp:10000,sp:80,d:92,r:24,c:'#b08a5a',boss:1,df:2,rof:.9,a:'archer'},
 dfb3:{nm:'Brokk, Twin of the Hammer',s:'melee',hp:7000,sp:96,d:108,r:22,c:'#8a7a5a',boss:1,df:3,a:'giant'},
 dfb3b:{nm:'Sindri, Twin of the Tongs',s:'magic',hp:6400,sp:80,d:94,r:22,c:'#5a5a8a',boss:1,df:3,rof:1.1,a:'wizard'},
 dfb4:{nm:'Hargrim the Crucible',s:'magic',hp:13500,sp:78,d:104,r:26,c:'#8a3a1a',boss:1,df:4,a:'wizard'},
 dfb5:{nm:'Thrain Emberking',s:'melee',hp:17000,sp:100,d:122,r:27,c:'#c83a1a',boss:1,df:5,a:'giant'}});
[[100,180],[103,187],[106,194],[109,201],[112,210]].forEach(([m,b],i)=>{for(const k of['m','r','g'])CL['df'+(i+1)+k]=m;CL['dfb'+(i+1)]=b});CL.dfb3b=CL.dfb3;
Object.assign(ZSP,{dfb1:[8,6,8,4,'Slag slam'],dfb2:[7,7,9,5,'Cinder rain'],dfb3:[8,6,8,4,'Hammerfall'],dfb3b:[7,7,9,6,'Hot rivets'],dfb4:[3,7,9,5,'Molten pour'],dfb5:[8,5,7,4,'Kingsfall']}); /* the red-marker specials (bossSp) */
const DFBS=[{ck:5},{ck:4.5},{ck:5},{ck:4},{ck:4}]; /* how long each floor's boss stays cracked (s) */
/* ---- the floor ---- */
const dfNew=()=>({a:new Array(DFC*DFR).fill(0),nt:150,n:0,gt:0,gx:0,gy:0}),DFPW=(AX1-AX0)/DFC,DFPH=(AY1-AY0)/DFR;
const dfAt=(x,y)=>cl(Math.floor((y-AY0)/DFPH),0,DFR-1)*DFC+cl(Math.floor((x-AX0)/DFPW),0,DFC-1); /* the plate under a spot */
const dfMid=i=>[AX0+(i%DFC+.5)*DFPW,AY0+(Math.floor(i/DFC)+.5)*DFPH];
const dfUp=()=>PL.filter(p=>inF(p)&&!p.ghost&&!p.away);
/* a plate starts to glow (if it's cool): w = how long before it erupts */
function dfHeat(i,w){if(DFP.a[i]===0)DFP.a[i]=w||DFWN}
function dfCell(c,r,w){if(c>=0&&c<DFC&&r>=0&&r<DFR)dfHeat(r*DFC+c,w)}
const dfRage=e=>e.hp<e.max/2||!!SPF[cur]&&!!SPF[cur].boss2&&!E.some(o=>o!==e&&T[o.t].df); /* below half health, or the last twin standing: faster */
function dfStep(){const q=DFP,a=q.a,f=cur%SPFN;let any=0;
 for(let i=0;i<a.length;i++){if(a[i]>0){a[i]--;if(a[i]===0){a[i]=-DFLV;dfErupt(i,false);any++}}else if(a[i]<0){a[i]++;if(a[i]===-15)dfErupt(i,true)}}
 if(any&&!quiet&&state==='play'){sfx('meteor',350);shake=Math.max(shake,Math.min(6,1+any*.4))}
 if(q.gt>0)q.gt--;
 if(OVER||EXT>0||!E.some(e=>!(e.intro>0)))return; /* it rests when there's nobody to fight */
 q.nt--;if(q.nt<=0)dfPat(f)}
/* lava comes up through plate i. Standing on it burns you twice if you stay (late: the second time); a boss on it cracks, other monsters are scalded */
function dfErupt(i,late){const [mx,my]=dfMid(i),on=o=>dfAt(o.x,o.y)===i,f=cur%SPFN,lv=[64,70,76,84,94][f];
 if(!quiet&&!late&&state==='play')burst(mx,my,7,['#ff6a10','#ffb030','#fff0a0'],150,.7,120);
 for(const p of PL)if(inF(p)&&!p.ghost&&!p.away&&on(p))hurtPlayer(p,SR(Math.round(lv*.7),lv),'fire');
 for(const e of E.slice()){if(e.intro>0||e.hp<=0||!on(e)||e.x<AX0||e.x>AX1||e.y<AY0||e.y>AY1)continue;
  if(T[e.t].df){if(!late){if(!(e.ck>0)){splat(e.x,e.y-70,'ARMOUR CRACKED!','#ffb030');FX.push({x:e.x,y:e.y,r:90,t:.4,col:'#ffb030'});if(!quiet)sfx('specm')}e.ck=DFBS[f].ck}continue}
  let p=null,pd=1e9;for(const o of dfUp()){const d=dist(o.x,o.y,e.x,e.y);if(d<pd){pd=d;p=o}}
  if(p)dmgE(e,T[e.t].s,Math.ceil(T[e.t].hp*.22),p,true)}} /* (its own style: never a weak spot) */
/* the next pattern. B_: the floor's boss is up (its own pattern), or these are still the waves */
function dfPat(f){const q=DFP,up=dfUp(),B_=E.filter(e=>T[e.t].df),ra=B_.some(dfRage),n=q.n++,rnd1=()=>dfHeat(SR(0,DFC*DFR-1)),
  near=(x,y,k)=>{const i=dfAt(x,y),c=i%DFC,r=Math.floor(i/DFC);for(let j=0;j<k;j++)dfCell(c+SR(-1,1),r+SR(-1,1))}; /* k plates round a spot */
 if(!up.length){q.nt=60;return}if(B_.length&&n===0&&!quiet&&state==='play')say('Lure '+(B_.length>1?'them':T[B_[0].t].nm.split(' ')[0])+' on to a hot plate!',2);
 if(!B_.length){const p=up[SR(0,up.length-1)];dfHeat(dfAt(p.x,p.y));for(let j=0;j<3+f;j++)rnd1();q.nt=170-f*8;return}
 if(f===0||f===2){ /* the Slag Gate, Anvil Hall: single plates under you, round the bosses and here and there */
  for(const p of up)dfHeat(dfAt(p.x,p.y));for(const e of B_)near(e.x,e.y,ra?4:3);for(let j=0;j<(f?4:3)+(ra?3:0);j++)rnd1();q.nt=ra?112:136;return}
 if(f===1){ /* the Bellows: a wind every third time, and the plates it blows you towards are the ones that glow */
  if(n%3===2){const k=SR(0,3);q.gx=[1,-1,0,0][k];q.gy=[0,0,1,-1][k];q.gt=110;
   for(const p of up){const i=dfAt(p.x,p.y),c=i%DFC,r=Math.floor(i/DFC);for(let j=1;j<=3;j++)for(let s=-1;s<=1;s++)dfCell(c+q.gx*j+(q.gy?s:0),r+q.gy*j+(q.gx?s:0),DFWN+18)}
   if(!quiet&&state==='play'){say('The bellows blow! Walk against the wind.',1.6);sfx('specm',300)}}
  else for(const p of up)dfHeat(dfAt(p.x,p.y));
  for(const e of B_)near(e.x,e.y,ra?5:4);for(let j=0;j<4+(ra?3:0);j++)rnd1();q.nt=ra?118:138;return}
 if(f===3){ /* the Crucible: a wall of lava goes across the floor, row by row or column by column: step over it once it has cooled */
  const rows=n%2===0,L=rows?DFR:DFC,back=SR(0,1)===1,st=ra?28:34; /* one pattern = one whole sweep (each line glows longer than the one before it) */
  for(let k=0;k<L;k++){const j=back?L-1-k:k;for(let s=0;s<(rows?DFC:DFR);s++)if(rows)dfCell(s,j,DFWN+k*st);else dfCell(j,s,DFWN+k*st)}
  q.nt=DFWN+L*st+(ra?70:110);return}
 /* the Heart of the Forge: chequerboards that flip; every third time he relights the plates round himself and under you instead */
 if(n%3===2){for(const e of B_){const i=dfAt(e.x,e.y),c=i%DFC,r=Math.floor(i/DFC);for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++)dfCell(c+x,r+y,DFWN-14)}
  for(const p of up){const i=dfAt(p.x,p.y),c=i%DFC,r=Math.floor(i/DFC);for(const [x,y] of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])dfCell(c+x,r+y,DFWN+20)}q.nt=ra?130:150}
 else{const k=n%3;for(let i=0;i<DFC*DFR;i++)if((i%DFC+Math.floor(i/DFC))%2===k)dfHeat(i,DFWN+10);q.nt=ra?122:140}}
/* the floor's boss (or both of them) comes in at the far end */
function dfBossIn(A){wave=SPWV+1;const L=A.boss2?[A.boss,A.boss2]:[A.boss];
 L.forEach((t,i)=>{const e=addEnemy(t,1);e.x=AW/2+(L.length>1?(i?150:-150):0);e.y=AY0+110;e.intro=1.8;e.ck=0});
 DFP.n=0;DFP.nt=170;sfx('boss');say((A.bn?'The Twin Smiths':T[A.boss].nm)+'!',2)}
/* a world copy's floor from another computer: rebuilt, or undefined = refused */
function dfClean(v,on){if(!on)return null;if(!v||typeof v!=='object'||!Array.isArray(v.a)||v.a.length!==DFC*DFR||!v.a.every(n=>isI(n,-DFLV,1000)))return undefined;
 if(!isI(v.nt,-10,2000)||!isI(v.n,0,1e6)||!isI(v.gt,0,1000)||!isI(v.gx,-1,1)||!isI(v.gy,-1,1))return undefined;return {a:v.a.slice(),nt:v.nt,n:v.n,gt:v.gt,gx:v.gx,gy:v.gy}}
/* a burst of lava out of the ground (for show: the Slagbreaker) */
function dfBurst(x,y,r){FX.push({x,y,r,t:.3,col:'#ff7a1a'});burst(x,y,22,['#ff6a10','#ffb030','#fff0a0','#4a3a36'],220,.8,100);sfx('meteor',200)}
/* ---- drawing ---- */
/* the floors: riveted iron plates over the fire, each floor in its own metal */
function dfBg(f){const P_=[['#4a4448','#443e42','#1c1618','#6a5a54'],['#4e4a44','#484440','#201a14','#8a7444'],['#46484e','#404248','#181a20','#8a8a98'],['#4a3a36','#443430','#1e1210','#a85a34'],['#3e3036','#382a30','#180c10','#c8883a']][f];
 return mkBg(P_[0],P_[1],P_[2],g=>{g.fillStyle='#1a0e0a';g.fillRect(AX0-4,AY0-4,AX1-AX0+8,AY1-AY0+8);
  for(let i=0;i<DFC*DFR;i++){const [mx,my]=dfMid(i),x=mx-DFPW/2+2,y=my-DFPH/2+2,w=DFPW-4,h=DFPH-4,v=(i*7+Math.floor(i/DFC)*5)%4;
   g.fillStyle=shade(P_[0],v*5-8);g.fillRect(x,y,w,h);g.fillStyle='rgba(255,255,255,.09)';g.fillRect(x,y,w,3);g.fillRect(x,y,3,h);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x,y+h-3,w,3);g.fillRect(x+w-3,y,3,h);
   g.fillStyle='rgba(0,0,0,.2)';for(let s=14;s<w-10;s+=12)g.fillRect(x+s,y+h/2-1,6,2);for(let s=14;s<h-10;s+=12)g.fillRect(x+w/2-1,y+s,2,6); /* the grate's slots */
   for(const [a,b] of[[8,8],[w-8,8],[8,h-8],[w-8,h-8]]){g.fillStyle=P_[3];g.beginPath();g.arc(x+a,y+b,3.2,0,7);g.fill();g.fillStyle='rgba(255,255,255,.3)';g.fillRect(x+a-1.4,y+b-1.6,1.6,1.2)}}
  for(let i=0;i<AKN(60);i++){g.fillStyle=Math.random()<.5?'rgba(0,0,0,.25)':'rgba(255,140,60,.10)';g.fillRect(R(AX0,AX1),R(AY0,AY1),R(3,12),2)}})}
/* the hot plates: a glow that grows as the time runs down (the bright square closes in on the middle: when it meets, it erupts), then lava */
function dfPlates(){const q=DFP,now=performance.now();
 for(let i=0;i<q.a.length;i++){const v=q.a[i];if(!v)continue;const [mx,my]=dfMid(i),x=mx-DFPW/2+3,y=my-DFPH/2+3,w=DFPW-6,h=DFPH-6;
  if(v>0){if(v>DFWN+20){ctx.fillStyle='rgba(255,110,30,.10)';ctx.fillRect(x,y,w,h);continue} /* (a sweep's later lines: only a faint warmth yet) */
   const k=1-Math.min(1,v/DFWN),pu=.08*Math.sin(now/70);ctx.fillStyle='rgba(255,'+Math.round(120-50*k)+',20,'+(.16+.42*k+pu*k)+')';ctx.fillRect(x,y,w,h);
   ctx.strokeStyle='rgba(255,'+Math.round(170+60*k)+',90,'+(.55+.4*k)+')';ctx.lineWidth=3;ctx.strokeRect(x+1.5,y+1.5,w-3,h-3);
   const s=1-k;ctx.strokeStyle='rgba(255,240,170,.75)';ctx.lineWidth=2;ctx.strokeRect(mx-w/2*s,my-h/2*s,w*s,h*s)}
  else{const k=-v/DFLV,fl=Math.sin(now/45+i*2)*.08;ctx.fillStyle='rgba(255,90,10,'+(.55+.4*k+fl)+')';ctx.fillRect(x,y,w,h);ctx.fillStyle='rgba(255,190,50,'+(.75*k)+')';ctx.fillRect(x+w*.13,y+h*.13,w*.74,h*.74);ctx.fillStyle='rgba(255,250,200,'+(.9*k)+')';ctx.fillRect(x+w*.3,y+h*.3,w*.4,h*.4);
   ctx.fillStyle='#fff2b0';for(let j=0;j<4;j++){const a=((i*37+j*53+Math.floor(now/60)*29)%97)/97,b=((i*61+j*31+Math.floor(now/60)*17)%89)/89;ctx.fillRect(x+a*w,y+b*h,4,4)}}}
 if(q.gt>0){ctx.strokeStyle='rgba(235,225,205,.4)';ctx.lineWidth=2;for(let j=0;j<46;j++){const s=(j*197%1000)/1000,t=(now/900+(j*71%100)/100)%1,u=q.gx?AX0+(q.gx>0?t:1-t)*(AX1-AX0):AX0+s*(AX1-AX0),r=q.gy?AY0+(q.gy>0?t:1-t)*(AY1-AY0):AY0+s*(AY1-AY0);
  ctx.beginPath();ctx.moveTo(u,r);ctx.lineTo(u-q.gx*46,r-q.gy*46);ctx.stroke()}}} /* the wind */
/* a boss's armour: blue runes round it while it holds, fire in the cracks and a clock while it doesn't */
function dfArm(e,top){if(e.intro>0)return;const t=performance.now()/1000,cy=(e.y+top)/2+6,ry=(e.y-top)/2+8,rx=ry*.6;ctx.save();
 if(e.ck>0){ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.45+.2*Math.sin(t*14);ctx.drawImage(halo3('#ff7a1a'),e.x-rx*1.6,cy-ry*1.3,rx*3.2,ry*2.6);ctx.restore();
  const m=DFBS[T[e.t].df-1].ck,w=56;ctx.fillStyle='#2a1408';ctx.fillRect(e.x-w/2,top-24,w,5);ctx.fillStyle='#ffb030';ctx.fillRect(e.x-w/2,top-24,w*Math.min(1,e.ck/m),5);tx('CRACKED',e.x,top-28,'#ffd860',12,'center');return}
 ctx.globalAlpha=.8;for(let i=0;i<7;i++){const a=t*.9+i/7*6.283,x=e.x+Math.cos(a)*rx*1.25,y=cy+Math.sin(a)*ry*.32,b=Math.sin(a)>0;ctx.fillStyle=b?'#8ac8ff':'#3a6a9a';ctx.fillRect(x-1.5,y-5,3,10);ctx.fillRect(x-(i%2?4:0),y-5+(i%3)*3,4,2)}
 ctx.restore();tx('RUNE ARMOUR',e.x,top-22,'#9ac8e8',9,'center')}
/* the weapons' shots */
function dfShotDraw(b){const v=b.vk;if(v==='hbolt'){const l=Math.atan2(b.vy,b.vx);ctx.strokeStyle='rgba(255,220,170,.35)';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*.04,b.y-b.vy*.04);ctx.stroke();
  ctx.save();ctx.translate(b.x,b.y);ctx.rotate(l);ctx.fillStyle='#5a3a20';ctx.fillRect(-16,-1.8,18,3.6);ctx.fillStyle='#d8d8e0';ctx.beginPath();ctx.moveTo(9,0);ctx.lineTo(0,-4.5);ctx.lineTo(0,4.5);ctx.fill();ctx.fillStyle='#c8884a';ctx.fillRect(-17,-4,5,8);ctx.restore();return true}
 if(v!=='glob'&&v!=='shell')return false;const big=v==='glob',r=big?8:6,c=big?'#ff7a20':'#ff4a1a';
 ctx.globalCompositeOperation='lighter';ctx.drawImage(halo3(c),b.x-r*3,b.y-r*3,r*6,r*6);ctx.globalCompositeOperation='source-over';
 ctx.strokeStyle=big?'rgba(255,130,40,.45)':'rgba(90,80,76,.55)';ctx.lineWidth=r*1.3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(b.x,b.y);ctx.lineTo(b.x-b.vx*.05,b.y-b.vy*.05);ctx.stroke();ctx.lineCap='butt';
 ctx.fillStyle=big?c:'#2a2426';ctx.beginPath();ctx.arc(b.x,b.y,r,0,7);ctx.fill();ctx.fillStyle=big?'#ffe890':'#ff9a40';ctx.beginPath();ctx.arc(b.x-r*.25,b.y-r*.25,r*.45,0,7);ctx.fill();return true}
/* the weapons' pictures: a rune-lit maul, a heavy crossbow, crossed hammers, a crucible on a staff, a hand cannon */
function dfWIcon(s,w,x,y,sz){const f=dfWF(s,w),k=sz/44,c=TIERC[s][w];ctx.save();ctx.translate(x+sz/2,y+sz/2);ctx.scale(k,k);
 const bx=(x0,y0,w,h,c)=>{ctx.fillStyle=IOL;ctx.fillRect(x0-1.2,y0-1.2,w+2.4,h+2.4);ctx.fillStyle=c;ctx.fillRect(x0,y0,w,h);ctx.fillStyle='rgba(255,255,255,.22)';ctx.fillRect(x0,y0,w,Math.min(2,h/3));ctx.fillStyle='rgba(0,0,0,.28)';ctx.fillRect(x0,y0+h-Math.min(2,h/3),w,Math.min(2,h/3))},
  glow=(gx,gy,col,r)=>{ctx.globalCompositeOperation='lighter';ctx.drawImage(halo3(col),gx-r,gy-r,2*r,2*r);ctx.globalCompositeOperation='source-over'},
  ham=(hc,rc,l)=>{bx(-1.8,-8,3.6,l,'#6a4426');bx(-9,-17,18,10,hc);ctx.fillStyle=rc;ctx.fillRect(-9,-15,2.4,6);ctx.fillRect(6.6,-15,2.4,6);ctx.fillRect(-1.6,-15,3.2,6)};
 if(f===0){ctx.rotate(Math.PI/4);ctx.translate(0,-1);ctx.scale(1.15,1.15);glow(0,-12,'#ff7a1a',15);ham('#4a4650',c,27)}
 else if(f===2){for(const d of[-1,1]){ctx.save();ctx.rotate(d*.72);ctx.translate(0,-1);ctx.scale(.88,.88);ham(d<0?'#6a6468':'#8a7448',d<0?'#ff8a3a':c,27);ctx.restore()}}
 else if(f===1){ctx.rotate(-Math.PI/4);bx(-17,-2.4,31,4.8,'#5a3a20');bx(-17,1,8,6,'#4a2e18');ctx.strokeStyle=IOL;ctx.lineWidth=6.5;ctx.beginPath();ctx.arc(-3,0,17,-1.15,1.15);ctx.stroke();ctx.strokeStyle='#8a8a94';ctx.lineWidth=3.6;ctx.stroke(); /* steel limbs, a bronze stock */
  const ex=-3+17*Math.cos(1.15),ey=17*Math.sin(1.15);ctx.strokeStyle='#f0ead8';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(ex,-ey);ctx.lineTo(-6,0);ctx.lineTo(ex,ey);ctx.stroke();bx(-6,-1.2,24,2.4,'#c8c8d0');ctx.fillStyle='#e8e8f0';ctx.beginPath();ctx.moveTo(22,0);ctx.lineTo(16,-3.6);ctx.lineTo(16,3.6);ctx.fill();bx(-9,-3.4,5,6.8,c)}
 else if(f===3){ctx.rotate(Math.PI/4);bx(-1.7,-9,3.4,29,'#3a3038');bx(-2.6,2,5.2,2.2,'#c8883a');bx(-2.6,13,5.2,2.2,'#c8883a');glow(0,-15,'#ff7a1a',17);
  ctx.fillStyle=IOL;ctx.beginPath();ctx.moveTo(-10,-21);ctx.lineTo(10,-21);ctx.lineTo(6,-8);ctx.lineTo(-6,-8);ctx.fill();ctx.fillStyle='#5a4a50';ctx.beginPath();ctx.moveTo(-8.4,-19.6);ctx.lineTo(8.4,-19.6);ctx.lineTo(5,-9.2);ctx.lineTo(-5,-9.2);ctx.fill();
  ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(0,-20,8.6,3,0,0,7);ctx.fill();ctx.fillStyle='#ffe890';ctx.beginPath();ctx.ellipse(-1,-20.4,4.6,1.5,0,0,7);ctx.fill()} /* a crucible of molten iron */
 else{ctx.rotate(-Math.PI/4);bx(-18,-1,13,7,'#5a3a20');bx(-8,-5.5,25,11,'#3a3438');bx(-8,-6.5,4,13,'#c8883a');bx(4,-6.5,3,13,'#c8883a');bx(15,-7.5,5,15,'#4a4248');glow(21,0,'#ff5a1a',11);ctx.fillStyle='#ffb040';ctx.beginPath();ctx.ellipse(20.5,0,1.8,4.6,0,0,7);ctx.fill();bx(-5,5.5,4,6,'#4a2e18');ctx.fillStyle=c;ctx.fillRect(-3,-2,6,4)}
 ctx.restore()}
/* the arenas' walls and props, in 3D */
const danv3=()=>[].concat(box3(-6,0,-4,6,4,4,'#3a3438'),box3(-3.4,4,-2.6,3.4,9,2.6,'#4a4448'),box3(-9,9,-3.6,9,14,3.6,'#6a646c'),grp3({x:9,y:11.5,rz:-Math.PI/2},lat3(0,0,0,2.6,0,7,6,'#6a646c')),box3(-5,14,-2,3,14.8,2,'#ff8a30',1)),
 dpil3=()=>[].concat(box3(-8,0,-8,8,5,8,'#4a4450'),box3(-5.4,5,-5.4,5.4,34,5.4,'#5e5864'),box3(-7.6,34,-7.6,7.6,39,7.6,'#4a4450'),...[0,1,2,3].map(i=>grp3({ry:i*Math.PI/2},box3(-1.2,12,5.4,1.2,26,5.9,'#ff8a30',1),box3(-3,18,5.4,3,19.6,5.9,'#ff8a30',1))),box3(-8.2,39,-8.2,8.2,40.4,8.2,'#b8863a')),
 dvat3=()=>[].concat(lat3(0,0,0,9,13,16,10,'#4a3e42'),lat3(0,15,0,13.6,13.6,2,10,'#b8863a'),lat3(0,17.2,0,12,12,.4,10,'#ff7a1a',{e:1}),sph3(3,17,2,2.4,'#ffd060',{e:1,n:6,m:4}),sph3(-4,17,-3,1.8,'#ffe890',{e:1,n:6,m:4}));
Object.assign(PROP3,{danv:danv3,dpil:dpil3,dvat:dvat3});
ARN3S.push({w:'stone',c:'#5a5056',p:[['dpil',70,110],['dpil',730,110],['dpil',70,490],['dpil',730,490]]},
 {w:'stone',c:'#6a5e4e',p:[['dpil',70,110],['dpil',730,110],['dvat',60,300],['dvat',740,300],['dpil',70,490],['dpil',730,490]]},
 {w:'stone',c:'#5e6068',p:[['danv',60,200],['danv',740,200],['danv',60,400],['danv',740,400],['dpil',70,90],['dpil',730,90]]},
 {w:'stone',c:'#5a3a32',p:[['dvat',60,110],['dvat',740,110],['dvat',60,490],['dvat',740,490],['dvat',400,56]]},
 {w:'stone',c:'#4a2a30',p:[['dpil',70,110],['dpil',730,110],['dvat',60,300],['dvat',740,300],['dpil',70,490],['dpil',730,490],['dvat',400,56]]});
/* the dwarves: short, broad and bearded (bld: the build they share) */
{const bld={lg:.72,shw:1.25,th:1.15,ath:1.25,dep:1.2},mets=['#6a5a5a','#8a7a5a','#7a7e88','#8a5038','#b8863a'],cl1=['#4a3a34','#5a4a34','#4a4e5a','#5a2a20','#5a1a1a'],brd=['#8a4a22','#5a4030','#b08a50','#3a2a24','#c8501a'],eyes=['#ff9a40','#ffc060','#ffe080','#ff7a3a','#ff4a2a'];
 for(let i=0;i<5;i++){const f=i+1,o={...bld,sk:SKIN[2+i%2],beard:brd[i],bst:i%2?1:4,eye:eyes[i],eg:1,bot:shade(cl1[i],-20),boot:'#1e1614'};
  MON3['df'+f+'m']={...o,h:.92,top:mets[i],arm:mets[i],helm:{c:mets[i]},belt:'#2a1a10',wp:i%2?'axe':'maul',hd:mets[i],wc:eyes[i]};
  MON3['df'+f+'r']={...o,h:.88,top:cl1[i],hood:shade(cl1[i],-18),belt:'#2a1a10',wp:'bow',bowc:mets[i]};
  MON3['df'+f+'g']={...o,h:.9,robe:cl1[i],trim:mets[i],top:cl1[i],arm:cl1[i],hair:{s:3,c:brd[i]},wp:'staff',orb:eyes[i],wc:'#3a3034'}}
 const B=o=>({...bld,bst:4,bl:1.3,eg:1,boot:'#1a1210',belt:'#b8863a',...o}),rn=c=>(k,L,T0,T1)=>[].concat(box3(-1,T0+2,3.7*k,1,T1-1.5,4.2*k,c,1),box3(-3.4,T0+5,3.7*k,3.4,T0+6.4,4.2*k,c,1),...[-1,1].map(d=>box3(d*7.4*k-2.6,T1-2.4,-3.6*k,d*7.4*k+2.6,T1+1.8,3.6*k,'#4a4450'))); /* runes on the breast, big shoulders */
 Object.assign(MON3,{
  dfb1:B({h:1.5,fem:1,sk:SKIN[2],top:'#6a5a5a',bot:'#4a3a34',arm:SKIN[2],hair:{s:7,c:'#d0602a'},helm:{c:'#7a6a64'},eye:'#ff9a40',wp:'maul',hd:'#4a4048',wc:'#ff8a2a',glove:'#ff7a2a',cape:'#5a2a1a',extra:rn('#ff9a40')}),
  dfb2:B({h:1.45,sk:SKIN[3],top:'#8a6a3a',bot:'#4a3a24',arm:'#8a6a3a',beard:'#e8dcc0',bl:1.9,hair:{s:1,c:'#e8dcc0'},eye:'#ffc060',wp:'bow',bowc:'#b8863a',belly:'#a8844a',cape:'#4a3a20',extra:rn('#ffc060')}),
  dfb3:B({h:1.4,sk:SKIN[2],top:'#7a6a4a',bot:'#3a342c',arm:SKIN[2],beard:'#c89a40',hair:{s:5,c:'#c89a40'},eye:'#ffe080',wp:'maul',hd:'#8a7448',wc:'#ffd060',extra:rn('#ffd060')}),
  dfb3b:B({h:1.4,sk:SKIN[2],robe:'#4a4a7a',trim:'#b8863a',top:'#4a4a7a',arm:'#4a4a7a',beard:'#c89a40',hair:{s:3,c:'#c89a40'},eye:'#9ac0ff',wp:'staff',orb:'#ffb040',wc:'#3a3038',extra:rn('#9ac0ff')}),
  dfb4:B({h:1.6,th:1.3,sk:'#b87a5a',robe:'#4a1e14',trim:'#ff7a1a',top:'#5a2a1c',arm:'#5a2a1c',beard:'#ff6a1a',hood:'#2e1410',eye:'#ffe060',wp:'staff',orb:'#ff7a1a',wc:'#2a1a1c',extra:rn('#ff7a1a')}),
  dfb5:B({h:1.75,th:1.3,sk:SKIN[3],top:'#8a2a1a',bot:'#3a1a16',arm:'#b8863a',beard:'#ff8a2a',bl:1.6,hair:{s:3,c:'#e86a1a'},crown:1,eye:'#fff0a0',wp:'maul',hd:'#b8863a',wc:'#ff4a1a',cape:'#7a1410',extra:rn('#ffd040')})})}
/* ---- the grounds in the Ashen Cliffs: an iron fence with braziers, a stone gate, and the forge's great door in a wall of rock ---- */
function dfFence3(){const F=[],a=(...A)=>{for(const L of A)for(const q of L)F.push(q)};a(box3(-20,0,-3,20,4,3,'#4a4450'));for(const x of[-20,20])a(box3(x-3,0,-3.4,x+3,19,3.4,'#5e5864'),box3(x-3.6,19,-4,x+3.6,21.4,4,'#b8863a'));
 for(let x=-13;x<=13;x+=6.5)a(box3(x-.7,4,-.7,x+.7,15,.7,'#2e2a30'),lat3(x,15,0,1.3,0,3,4,'#2e2a30'));a(box3(-20,11,-.6,20,12.4,.6,'#2e2a30'));return F}
function dfGate3(){const F=[],a=(...A)=>{for(const L of A)for(const q of L)F.push(q)};
 for(const x of[-50,50])a(box3(x-9,0,-9,x+9,7,9,'#4a4450'),box3(x-6.6,7,-6.6,x+6.6,44,6.6,'#5e5864'),box3(x-9,44,-9,x+9,49,9,'#b8863a'),box3(x-1.2,16,6.6,x+1.2,36,7.1,'#ff8a30',1),box3(x-4,25,6.6,x+4,27,7.1,'#ff8a30',1),lat3(x,49,0,4,6,4,8,'#3a3438'),lat3(x,53,0,4,0,9,5,'#ff9a30',{e:1}));
 a(box3(-44,40,-4,44,50,4,'#5e5864'),box3(-46,50,-5,46,53,5,'#b8863a'),box3(-14,36,-4.6,14,56,4.6,'#4a4450'),box3(-5,40,4.6,5,46,5.2,'#ff8a30',1),box3(-1.4,40,4.6,1.4,53,5.2,'#ff8a30',1));return F} /* a hammer in fire over the gate */
function dfForge3(){const F=[],a=(...A)=>{for(const L of A)for(const q of L)F.push(q)},s='#5e5864',d='#4a4450',b='#b8863a',h=(x,z,r,c,t)=>[].concat(lat3(x,0,z,r,r*.86,t*.45,8,c),lat3(x,t*.45,z,r*.86,r*.55,t*.35,8,shade(c,6)),lat3(x,t*.8,z,r*.55,r*.12,t*.2,8,shade(c,12)));
 a(h(-40,-112,78,'#322c2e',150),h(52,-110,74,'#383032',136),h(-100,-66,50,'#423a3c',92),h(102,-68,50,'#443c3e',98)); /* the rock it's cut into */
 a(box3(-92,0,-30,92,10,44,d),box3(-84,10,-30,-27,78,34,s),box3(27,10,-30,84,78,34,s),box3(-27,62,-30,27,78,34,s),box3(-90,78,-34,90,86,40,b),box3(-70,86,-30,70,104,30,d),box3(-74,104,-32,74,109,34,b)); /* a stepped front */
 for(const x of[-70,-40,40,70])a(box3(x-7,10,34,x+7,74,43,d),box3(x-8.4,10,33,x+8.4,16,44.6,b),box3(x-8.4,70,33,x+8.4,77,44.6,b),box3(x-1,26,43,x+1,62,43.8,'#ff8a30',1),box3(x-3.4,42,43,x+3.4,44,43.8,'#ff8a30',1)); /* pillars with runes */
 a(box3(-27,0,30,-23,62,43,'#2a2022'),box3(23,0,30,27,62,43,'#2a2022'),box3(-23,10,33,23,62,36,'#ff6a1a',1),box3(-16,10,36,16,54,36.6,'#ffa030',1),box3(-9,10,36.6,9,44,37.2,'#ffe080',1),box3(-30,62,33,30,69,45,b)); /* the door: straight into the glow */
 a(box3(-12,88,30,12,102,31.6,'#ff8a30',1));
 for(const x of[-58,58])a(lat3(x,90,-34,13,10,62,10,'#3e3638'),lat3(x,150,-34,12,12,5,10,b),lat3(x,154,-34,9,9,1,10,'#ff7a1a',{e:1})); /* chimneys */
 return F}
function dfWorld(){if(!V3W)return;const g=DFG,L=[{k:'dfforge',x:g.sx,y:g.sy+22,mk:dfForge3,lab:DFN.toUpperCase(),lh:170,sh:0},{k:'dfgate',x:g.sx,y:g.y1+2,mk:dfGate3,sh:6}];
 for(let x=g.x0+20;x<=g.x1-20;x+=40){if(Math.abs(x-g.sx)>g.hw+30)L.push({k:'dffn',x,y:g.y0,mk:dfFence3,sh:0});if(Math.abs(x-g.sx)>g.gw+18)L.push({k:'dffs',x,y:g.y1,mk:dfFence3,sh:0})}
 for(let y=g.y0+20;y<=g.y1-20;y+=40)for(const x of[g.x0,g.x1])L.push({k:'dffw',x,y,mk:dfFence3,sh:0,r:1});
 for(const [x,y,k] of[[1370,250,'brz'],[1510,250,'brz'],[1370,350,'brz'],[1510,350,'brz'],[1250,250,'danv'],[1630,240,'danv'],[1260,330,'dvat'],[1622,330,'dvat']])L.push({k:'df'+k,x,y,mk:PROP3[k],sh:8});
 stand3(40,L);dgDoorSign(40);
 const o=WO[40],t=performance.now()/1000;UP3.push({wx:o[0]+g.sx,wy:o[1]+g.sy-12,f:()=>{OX3=o[0];OY3=o[1];for(const s of[-58,58])for(let i=0;i<6;i++){const k=(t*.22+i/6+(s>0?.4:0))%1;U1(g.sx+s,g.sy-12);ctx.fillStyle='rgba(60,54,56,'+(.4*(1-k))+')';ctx.beginPath();ctx.arc(g.sx+s+Math.sin(i*2+t)*8*k+k*26,g.sy-12-(150+k*90)*ZM*CP3,(6+k*16)*ZM,0,7);ctx.fill()}}})} /* smoke */
/* the ground: scorched flagstones inside the fence, an iron causeway from the gate to the door with fire under it */
let DFGR=null;
function dfGround(){if(!DFGR){const D_=DFG,w=D_.x1-D_.x0+40,h=D_.y1-D_.y0+120,c=DFGR=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');let sd=47;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
  g.fillStyle='#3a3436';g.fillRect(20,20,w-40,D_.y1-D_.y0);
  for(let y=20;y<D_.y1-D_.y0+20;y+=20)for(let x=20+(y/20%2)*14;x<w-24;x+=28){const v=Math.floor(62+r()*22);g.fillStyle='rgb('+(v+6)+','+v+','+(v+3)+')';g.fillRect(x+1,y+1,Math.min(26,w-22-x),18)}
  const px=D_.sx-D_.x0+20,y0=DFDY-D_.y0;g.fillStyle='#ff6a1a';g.fillRect(px-30,y0,60,h-y0-10);g.fillStyle='#ffb040';g.fillRect(px-27,y0,54,h-y0-12);
  for(let y=y0;y<h-14;y+=22)for(const s of[-26,1]){g.fillStyle='#4a464c';g.fillRect(px+s,y+1,25,20);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(px+s,y+1,25,2);g.fillStyle='#8a7a64';g.fillRect(px+s+2,y+4,2,2);g.fillRect(px+s+21,y+4,2,2);g.fillRect(px+s+2,y+16,2,2);g.fillRect(px+s+21,y+16,2,2)}
  for(let i=0;i<70;i++){g.fillStyle=r()<.6?'rgba(20,14,14,.35)':'rgba(255,120,40,.25)';g.fillRect(24+r()*(w-52),24+r()*(D_.y1-D_.y0-12),3+r()*7,2)}}
 ctx.drawImage(DFGR,DFG.x0-20,DFG.y0-20)}
