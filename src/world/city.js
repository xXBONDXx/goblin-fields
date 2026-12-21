/* ---- one city (it2, 2026-12-11): a palisade round the town, bank square, quarry, forge and workshop, with gates where the roads go out; houses and lamps
   on the streets between; a small garrison east of the square. Walls and houses are solid (+ - * / only); the rest is for show ---- */
const CITY=[-860,-60,1260,1740],GAR=[880,40,1220,280],GARG=[1030,1070],GFIR=[1052,212], /* the garrison's campfire: anyone can cook there (it2, 2026-12-21; not solid) */
 inCity=(x,y)=>x>CITY[0]-30&&x<CITY[2]+30&&y>CITY[1]-30&&y<CITY[3]+30;
const CHSE=[[110,650,0],[110,830,1],[110,1010,2],[290,1010,3],[450,1010,0],[720,690,1],[720,860,2],[1010,1100,3],[1010,1280,0],[1010,1460,1],[1160,1100,2],[1160,1280,3],[1160,1460,0],
 [960,480,1],[1150,480,2],[960,650,3],[1150,650,0],[960,830,1],[1150,830,2],[1080,1640,3],[930,1640,0]]; /* houses: x, y, which look */
const CHV=[{wall:'#e4d6b8',beam:'#5a3a22',roof:'#7a4a3a',door:'#8a3226',chim:30},{wall:'#d8cfb8',beam:'#4a3020',roof:'#5a5a6a',door:'#3a5a7a'},{wall:'#e8dcc0',beam:'#6a4426',roof:'#8a3a2a',door:'#4a6a3a',chim:-30},{wall:'#dcd2bc',beam:'#5a3a22',roof:'#6a5a3a',door:'#7a4a2a'}];
const CLAMP=[[610,620],[610,800],[610,960],[760,1030],[910,1150],[910,1330],[910,1490],[860,380],[1060,380],[1230,380],[550,1030]];
const CTREE=[[180,560],[800,560],[520,830],[1240,420],[1240,1640],[560,1075],[30,1060]]; /* a few trees planted in the streets (the owner, 2026-12-13: moved off the new lanes) */
/* ---- a finished medieval town (the owner, 2026-12-13): every house its own, on a stone foundation, some with gardens; streets that join up ---- */
/* each house: w x d, storeys (two: a jettied upper floor), walls (plaster with timber beams, or stone with corner quoins), roof (tile, slate or thatch;
   g: the gable faces the street), chimney side, door colour and spot, shutters, flower boxes, a porch. One per CHSE entry, in the same order */
const HWL=['#e4d6b8','#d8cfb8','#efe6d2','#d8c49a','#e2cfc0','#cfc6b4','#e8dcc0'],HSTN='#9a948a',HRF={tile:'#8a3a2a',brown:'#7a4a3a',slate:'#5a5a6a',dslate:'#4a4a56',thatch:'#b8944a',moss:'#6a5a3a',rust:'#9a5a3a'};
const HDR=['#8a3226','#3a5a7a','#4a6a3a','#7a4a2a','#2a4a3a','#6a2a4a'],HSH=['#3a5a7a','#4a6a3a','#8a3226','#2a4a3a',null];
const HSPEC=[ /* w, d, two, wall (-1 stone), roof, gable, chim, door, shutters, boxes, porch, door offset */
 [100,60,0,0,'brown',0,30,0,0,1,0,0],[96,58,1,1,'slate',0,-28,1,null,0,0,-18],[104,62,0,-1,'thatch',0,26,2,1,1,0,14],[98,58,0,3,'tile',1,null,3,2,1,0,0],
 [102,60,1,2,'dslate',0,-30,4,4,0,1,0],[96,60,0,4,'thatch',0,24,5,0,1,0,-16],[104,62,1,-1,'tile',0,-28,0,null,1,0,0],[100,58,0,5,'moss',1,null,1,3,0,1,0],
 [98,60,0,6,'rust',0,28,2,1,1,0,16],[102,62,1,0,'slate',0,30,3,null,1,0,0],[96,58,0,1,'thatch',1,null,4,2,1,0,0],[104,60,0,-1,'brown',0,-26,5,0,0,1,-14],
 [100,62,1,3,'tile',0,28,0,3,1,0,0],[98,58,0,2,'dslate',1,null,1,1,0,0,0],[102,60,0,4,'thatch',0,-30,2,null,1,1,0],[96,62,1,5,'rust',0,26,3,0,1,0,14],
 [104,58,0,-1,'slate',0,30,4,2,0,0,0],[100,60,1,6,'brown',1,null,5,1,1,0,0],[98,62,0,0,'tile',0,-28,0,3,1,1,-16],[102,58,0,3,'thatch',0,26,1,null,1,0,0],[96,60,1,2,'moss',0,-26,2,0,0,0,0]];
function house3(i){const [w,d,two,wl,rf,gf,chim,dc,shc,bx,po,dx]=HSPEC[i%HSPEC.length],F=[],a=(...q)=>{for(const L of q)F.push(...L)},x0=-w/2,x1=w/2,z0=-d/2,z1=d/2,FH=9;
 const stone=wl<0,wall=stone?HSTN:HWL[wl],bm=['#5a3a22','#4a3020','#6a4426'][i%3],H1=two?40:44,Hh=two?70:H1,J=two?3:0,roof=HRF[rf],th=rf==='thatch';
 /* the foundation: a course of dressed stones, each a little different, standing out from the walls; mortar lines between */
 const SC=['#8a8478','#7a746a','#948e82','#6e6a60','#848074'],st=(ax,az,bx_,bz)=>{const L=Math.hypot(bx_-ax,bz-az),n=Math.max(1,Math.round(L/13));for(let k=0;k<n;k++){const t0=k/n,t1=(k+1)/n-.012,
   p0=[ax+(bx_-ax)*t0,az+(bz-az)*t0],p1=[ax+(bx_-ax)*t1,az+(bz-az)*t1];a(box3(Math.min(p0[0],p1[0])-(az===bz?0:3.5),0,Math.min(p0[1],p1[1])-(az===bz?3.5:0),Math.max(p0[0],p1[0])+(az===bz?0:3.5),FH-(k%2)*.8,Math.max(p0[1],p1[1])+(az===bz?3.5:0),SC[(k*7+i*3+(ax>0?2:0))%SC.length]))}};
 a(box3(x0-3,0,z0-3,x1+3,FH-1.5,z1+3,'#5e5a52'));st(x0,z1+.5,x1,z1+.5);st(x0,z0-.5,x1,z0-.5);st(x0-.5,z0,x0-.5,z1);st(x1+.5,z0,x1+.5,z1);
 /* walls; a jettied upper floor overhangs front and back */
 a(box3(x0,FH,z0,x1,H1,z1,wall));if(two)a(box3(x0-1,H1,z0-J,x1+1,Hh,z1+J,wall),box3(x0-1.5,H1-2,z0-J-.5,x1+1.5,H1+1,z1+J+.5,bm));
 if(stone){for(const qx of [x0,x1])for(let y=FH,k=0;y<Hh-4;y+=7,k++)a(box3(qx-(k%2?2.2:3.2),y,z1-(k%2?3.2:2.2),qx+(k%2?2.2:3.2),y+6,z1+.8,'#b4aea2'),box3(qx-(k%2?2.2:3.2),y,z0-.8,qx+(k%2?2.2:3.2),y+6,z0+(k%2?3.2:2.2),'#b4aea2'));
  for(let k=0;k<7;k++){const sx=x0+8+((k*37+i*11)%(w-16)),sy=FH+4+((k*23+i*7)%(H1-FH-10));a(box3(sx-4,sy,z1,sx+4,sy+4,z1+.5,k%2?'#8a8478':'#aaa49a'))}}
 else{const fl=[[FH,H1]].concat(two?[[H1,Hh]]:[]);for(const [ya,yb] of fl){const zf=ya>=H1?z1+J:z1,zb=ya>=H1?z0-J:z0;
   for(const bxp of [x0+2.5,x0+w*.33,x0+w*.67,x1-2.5])a(box3(bxp-2.2,ya,zf-.2,bxp+2.2,yb,zf+1,bm),box3(bxp-2.2,ya,zb-1,bxp+2.2,yb,zb+.2,bm));
   for(const bz of [zb,zf])a(box3(x0-.5,yb-3,bz-1,x1+.5,yb,bz+1,bm),box3(x0-.5,ya,bz-1,x1+.5,ya+3,bz+1,bm));
   if((i+ya)%2===0)for(const [p,q] of [[x0+2.5,x0+w*.33],[x0+w*.67,x1-2.5]]){if(KHI()){const L=Math.hypot(q-p,yb-ya-6);a(grp3({x:(p+q)/2,y:(ya+yb)/2,z:zf,rz:Math.atan2(yb-ya-6,q-p)},box3(-L/2,-1.6,.05,L/2,1.6,.65,bm)));continue}const n=5;for(let k=0;k<n;k++){const u=k/n,bxx=p+(q-p)*u,byy=ya+3+(yb-ya-6)*u;a(box3(bxx-1.2,byy,zf+.1,bxx+(q-p)/n+1.2,byy+(yb-ya-6)/n+1.4,zf+.9,bm))}}}
  for(const sx of [x0,x1])a(box3(sx-1,FH,z0+2,sx+1,H1,z0+5,bm),box3(sx-1,FH,z1-5,sx+1,H1,z1-2,bm))}
 /* the door (with two stone steps up from the street), maybe a little porch roof over it */
 a(kp('door',{x:dx,y:FH,z:z1,cols:[HDR[dc],bm]},box3(dx-12,FH,z1,dx+12,FH+25,z1+1.2,'#2e1c10'),box3(dx-10,FH,z1+.2,dx+10,FH+23,z1+1.6,HDR[dc]),box3(dx+5,FH+11,z1+1.6,dx+7,FH+13,z1+2.2,'#e8c040'),box3(dx-10,FH+7,z1+1.6,dx+10,FH+8,z1+1.9,shade(HDR[dc],-25)),box3(dx-10,FH+16,z1+1.6,dx+10,FH+17,z1+1.9,shade(HDR[dc],-25))));
 a(box3(dx-14,0,z1+3,dx+14,FH*.62,z1+8,'#8e887c'),box3(dx-16,0,z1+8,dx+16,FH*.3,z1+13,'#7e786e'));
 if(po)a(box3(dx-16,FH+27,z1+1,dx-14,FH+29,z1+9,bm),box3(dx+14,FH+27,z1+1,dx+16,FH+29,z1+9,bm),grp3({x:dx,y:FH+28,z:z1+5.5},pri3(-17,0,-5,17,5,5,shade(roof,-12))));
 /* windows: kept clear of the door; lit glass, a sill, maybe shutters and a box of flowers */
 const WX=[x0+w*.17,x1-w*.17].concat(w>=100&&!dx?[]:[]).filter(q=>Math.abs(q-dx)>22),win=(wx,y0_,zf,small)=>{const hw=small?9:12,hh=small?14:17;
  if(KHI()){zf+=.7;a(kp('win',{x:wx,y:y0_,z:zf,sx:hw/12,sy:hh/17,cols:['#4a3018',stone?'#b4aea2':'#6a4426']}));if(HSH[shc]&&!small)for(const s of [-1,1])a(kp('shut',{x:wx+s*(hw+6.4),y:y0_+1,z:zf,cols:[HSH[shc]]}));if(bx&&!small)a(kp('fbox',{x:wx,y:y0_-6.4,z:zf,b:30,cols:['#6a4426']}));return}
  a(box3(wx-hw-1.5,y0_,zf,wx+hw+1.5,y0_+hh+3,zf+1,'#2e1c10'),box3(wx-hw,y0_+1.5,zf+.3,wx+hw,y0_+hh+1.5,zf+1.3,'#f0c860',1),box3(wx-.6,y0_+1.5,zf+1.3,wx+.6,y0_+hh+1.5,zf+1.6,'#2e1c10'),box3(wx-hw,y0_+hh/2+1,zf+1.3,wx+hw,y0_+hh/2+2,zf+1.6,'#2e1c10'),
   box3(wx-hw-2.5,y0_-2.5,zf,wx+hw+2.5,y0_,zf+3.5,stone?'#b4aea2':'#6a4426'));
  if(HSH[shc]&&!small)a(box3(wx-hw-8,y0_+1,zf+.4,wx-hw-1.5,y0_+hh+2,zf+1.4,HSH[shc]),box3(wx+hw+1.5,y0_+1,zf+.4,wx+hw+8,y0_+hh+2,zf+1.4,HSH[shc]));
  if(bx&&!small){a(box3(wx-hw,y0_-6,zf,wx+hw,y0_-2.5,zf+4.5,'#6a4426'));for(let k=0;k<5;k++)a(sph3(wx-hw+3+k*(2*hw-6)/4,y0_-1.6,zf+2.6,1.7,['#e04848','#f0d040','#e070c0','#7a8af0','#f4f0e6'][(k+i)%5],{n:5,m:3}))}};
 for(const wx of WX)win(wx,FH+11,z1,false);if(two)for(const wx of [x0+w*.2,0,x1-w*.2])win(wx,H1+8,z1+J,true);
 /* the roof: tiles, slate or thatch (thicker, its ridge bound); along the street, or its gable end turned to face it */
 const ov=th?12:9,rh=gf?w*.42:d*.42+(th?4:0);
 if(gf){a(grp3({ry:Math.PI/2},pri3(z0-J-ov,Hh,x0-ov,z1+J+ov,x1+ov,rh,roof)));a(grp3({ry:Math.PI/2},pri3(z0-J-ov-.5,Hh+rh-2.2,-2.5,z1+J+ov+.5,2.5,2.6,shade(roof,-22))).filter(()=>th||!KHI()));if(!th)a(kRidge(z0-J-ov,z1+J+ov,Hh+rh,0,shade(roof,-10),1)||[]);
  a(box3(-w*.12,Hh+rh*.28,z1+J+.2,w*.12,Hh+rh*.5,z1+J+1.2,'#2e1c10'),box3(-w*.1,Hh+rh*.3,z1+J+.5,w*.1,Hh+rh*.48,z1+J+1.5,'#f0c860',1))}
 else{a(pri3(x0-ov,Hh,z0-J-ov,x1+ov,z1+J+ov,rh,roof),pri3(x0-ov-.5,Hh+rh-2.2,-2.5,x1+ov+.5,2.5,2.6,shade(roof,-22)).filter(()=>th||!KHI()));if(!th)a(kRidge(x0-ov,x1+ov,Hh+rh,0,shade(roof,-10))||[]);
  if(!th&&(i%3)===1&&KHI()){const D=d/2+J+ov,y=Hh+rh*.16,zD=D*.84+1,yt=Hh+rh*.62; /* a dormer window, its little roof running back into the big one */
   a(box3(-8,y,4,8,yt,zD,wall),grp3({ry:Math.PI/2},pri3(-zD-2.5,yt,-10.5,-3,10.5,8,roof)),kp('win',{y:y+1.4,z:zD,sx:.46,sy:(yt-y-4)/19,cols:[bm,bm]}))}
  else if(!th&&(i%3)===1)a(box3(-7,Hh+rh*.2,z1+J+ov*.4,7,Hh+rh*.55,z1+J+ov*.4+8,wall),grp3({x:0,y:Hh+rh*.55,z:z1+J+ov*.4+4},pri3(-9,0,-6,9,6,6,roof)),box3(-4,Hh+rh*.27,z1+J+ov*.4+8,4,Hh+rh*.5,z1+J+ov*.4+8.8,'#f0c860',1))} /* a dormer window */
 if(th&&!KHI()){const dk=shade(roof,-18),lt=shade(roof,10);for(let k=1;k<5;k++){const t=k/5,y=Hh+rh*t+.9,c=k%2?dk:lt; /* thatch: courses of straw down each slope */
   if(gf){const x=(w/2+ov)*(1-t);a(box3(x-.9,y-.9,z0-J-ov,x+.9,y+.9,z1+J+ov,c),box3(-x-.9,y-.9,z0-J-ov,-x+.9,y+.9,z1+J+ov,c))}
   else{const z=(d/2+J+ov)*(1-t);a(box3(x0-ov,y-.9,z-.9,x1+ov,y+.9,z+.9,c),box3(x0-ov,y-.9,-z-.9,x1+ov,y+.9,-z+.9,c))}}}
 if(chim!=null)a(box3(chim-7,Hh,-6,chim+7,Hh+rh+14,6,stone?'#8a8479':'#7a4a3a'),kp('chcap',{x:chim,y:Hh+rh+13.6,fr:1,b:0,cols:[stone?'#9a948a':'#8a5444','#b06a48']},box3(chim-8.5,Hh+rh+14,-7.5,chim+8.5,Hh+rh+17,7.5,'#4a2c22')));
 return F}
/* front windows, for their glow at night */
const houseWin=i=>{const [w,,,,,,,,,,,dx]=HSPEC[i%HSPEC.length];return [-w/2+w*.17,w/2-w*.17].filter(q=>Math.abs(q-dx)>22)};

/* gardens (show only: low fences and hedges you can step over): [x, y, w, d, kind, fence, gate side] round the houses.
   kind: 'fl' flower beds and bushes, 'veg' rows of vegetables, 'herb' a herb garden with a water butt, 'orch' fruit trees and a bench */
const CYARD=[[235,670,100,80,'veg','pk','w'],[245,850,130,80,'fl','hd','w'],[960,935,104,60,'fl','pk','ns'],[1150,935,104,60,'herb','pk','ns',-16],
 [110,1086,100,44,'fl','pk','n',14],[290,1086,100,44,'veg','pk','n'],[450,1086,100,44,'fl','hd','n'],[818,690,64,64,'herb','pk','w'],[818,860,64,64,'veg','pk','w'],
 [1055,480,56,60,'veg','hd','s'],[1055,650,56,60,'fl','hd','s'],[1085,1100,30,60,'fl','hd',''],[1085,1280,30,60,'herb','hd',''],[400,650,150,90,'orch','hd','s'],
 [896,1704,40,26,'fl','none',''],[964,1704,40,26,'herb','none',''],[1046,1704,40,26,'fl','none',''],[1114,1704,40,26,'veg','none',''],
 [976,1520,36,20,'fl','none',''],[1044,1520,36,20,'fl','none',''],[1126,1520,36,20,'herb','none',''],[1194,1520,36,20,'fl','none','']];
function yard3(j,part){const [,,w,d,kind,fn,gate,gx=0]=CYARD[j],F=[],a=(...q)=>{for(const L of q)F.push(...L)},x0=-w/2,x1=w/2,z0=-d/2,z1=d/2;let s=j*97+13;const R_=()=>(s=(s*16807)%2147483647)/2147483647;
 const pk=(ax,az,bx_,bz)=>{const L=Math.hypot(bx_-ax,bz-az),n=Math.max(1,Math.round(L/7));for(let k=0;k<=n;k++){const x=ax+(bx_-ax)*k/n,z=az+(bz-az)*k/n;a(box3(x-.8,0,z-.8,x+.8,7.5,z+.8,'#e8e0cc'),box3(x-.5,7.5,z-.5,x+.5,8.5,z+.5,'#d8d0bc'))}
   a(box3(Math.min(ax,bx_)-.4,2.5,Math.min(az,bz)-.4,Math.max(ax,bx_)+.4,3.4,Math.max(az,bz)+.4,'#d0c8b4'),box3(Math.min(ax,bx_)-.4,5.6,Math.min(az,bz)-.4,Math.max(ax,bx_)+.4,6.5,Math.max(az,bz)+.4,'#d0c8b4'))},
  hd=(ax,az,bx_,bz)=>{a(box3(Math.min(ax,bx_)-3,0,Math.min(az,bz)-3,Math.max(ax,bx_)+3,8,Math.max(az,bz)+3,'#3a6a2a'));const L=Math.hypot(bx_-ax,bz-az),n=Math.max(1,Math.round(L/9));
   for(let k=0;k<=n;k++)a(sph3(ax+(bx_-ax)*k/n,8,az+(bz-az)*k/n,3.6+R_()*.8,k%2?'#4a7a32':'#3e6e2c',{n:6,m:4,sy:.6}))},
  side=(ax,az,bx_,bz,g)=>{const f=fn==='pk'?pk:fn==='hd'?hd:null;if(!f)return;if(!g){f(ax,az,bx_,bz);return}const mx=(ax+bx_)/2+(az===bz?gx:0),mz=(az+bz)/2,h=8,ux=(bx_-ax)/(Math.hypot(bx_-ax,bz-az)||1),uz=(bz-az)/(Math.hypot(bx_-ax,bz-az)||1);
   f(ax,az,mx-ux*h,mz-uz*h);f(mx+ux*h,mz+uz*h,bx_,bz)}; /* a side with a gap for the gate */
 const gt=k=>gate.includes(k);if(part==='f'){side(x0,z1,x1,z1,gt('s'));return F}
 side(x0,z0,x1,z0,gt('n'));side(x0,z0,x0,z1,gt('w'));side(x1,z0,x1,z1,gt('e'));
 const bush=(x,z,r)=>a(sph3(x,r*.7,z,r,R_()<.5?'#3e7a2e':'#4a8a34',{n:7,m:5,sy:.8}),sph3(x+r*.3,r*1.05,z-r*.2,r*.55,'#5a9a3e',{n:6,m:4})),fl=['#e04848','#f0d040','#e070c0','#7a8af0','#f4f0e6','#f08030'];
 if(kind==='fl'){for(const [bz0,bz1] of d<30?[[z0+3,z1-3]]:[[z0+3,z0+11],[z1-11,z1-3]])for(const [ba,bb] of gate.match(/[ns]/)?[[x0+4,gx-10],[gx+10,x1-4]]:[[x0+4,x1-4]]){if(bb-ba<6)continue;a(box3(ba,0,bz0,bb,1.6,bz1,'#5a3a22'));for(let x=ba+3;x<bb-2;x+=4.5)a(box3(x-.4,1.6,(bz0+bz1)/2-.4,x+.4,4.5,(bz0+bz1)/2+.4,'#3a7a2a'),sph3(x,5,(bz0+bz1)/2+(R_()-.5)*3,1.5,fl[Math.floor(R_()*6)],{n:5,m:3}))}
  if(d>=30){bush(x0+9,0,5);bush(x1-9,-2,4.5);if(w>80&&!gate.match(/[ns]/))bush(0,1,4)}}
 else if(kind==='veg'){const n=Math.max(2,Math.floor((d-10)/9));for(let k=0;k<n;k++){const z=z0+7+k*(d-14)/(n-1||1);a(box3(x0+6,0,z-2.6,x1-6,1.8,z+2.6,'#4a2e18'));
   for(let x=x0+9;x<x1-8;x+=5){const c=k%3===0?'#5aa83a':k%3===1?'#3a7a2a':'#7ab84a';a(sph3(x,2.6,z,k%3===2?1.9:1.5,c,{n:5,m:3,sy:k%3===1?1.5:.9}));if(k%3===0&&(x|0)%3===0)a(sph3(x,3.2,z+.8,.9,'#e06030',{n:4,m:3}))}}
  if(w>60)a(lat3(x1-8,0,z0+6,.6,.6,12,4,'#6a4a2a'),box3(x1-13,8,z0+5.4,x1-3,9,z0+6.6,'#6a4a2a'),sph3(x1-8,13,z0+6,2.2,'#d8b878',{n:5,m:4}),box3(x1-10.5,9,z0+5,x1-5.5,11,z0+7,'#8a3a2a'))} /* a scarecrow */
 else if(kind==='herb'){for(let k=0;k<4;k++){const cx=x0+w*(k%2?.7:.3),cz=z0+d*(k<2?.3:.7);a(box3(cx-w*.16,0,cz-d*.14,cx+w*.16,2.2,cz+d*.14,'#6a6258'),box3(cx-w*.16+1.5,2.2,cz-d*.14+1.5,cx+w*.16-1.5,2.6,cz+d*.14-1.5,'#4a2e18'));
   for(let q=0;q<5;q++)a(sph3(cx+(R_()-.5)*w*.24,3.4,cz+(R_()-.5)*d*.2,1.6,['#6aa84a','#8ab85a','#5a8a6a','#a070c0'][(q+k)%4],{n:5,m:3,sy:1.3}))}
  a(lat3(x1-6,0,z1-6,3.4,3.6,9,8,'#6a4a2a'),lat3(x1-6,9,z1-6,3.6,3.6,.6,8,'#3a6a8a'),box3(x1-9.6,3,z1-9.8,x1-2.4,4,z1-2.2,'#3a2414'))} /* a water butt */
 else if(kind==='orch'){for(const [tx,tz] of [[x0+22,z0+22],[0,z0+18],[x1-22,z0+24],[x0+34,z1-20],[x1-36,z1-18]]){a(lat3(tx,0,tz,1.6,1.2,12,6,'#5a3a22'),sph3(tx,17,tz,9,'#3e7a2e',{n:8,m:6,sy:.85}),sph3(tx+3,20,tz-2,5,'#4a8a34',{n:6,m:4}));
   for(let q=0;q<5;q++)a(sph3(tx+(R_()-.5)*13,13+R_()*7,tz+5+R_()*3,1.1,'#d83a2a',{n:4,m:3}))}
  a(box3(-14,4,z1-12,14,5.2,z1-8,'#6a4a2a'),box3(-12,0,z1-11.5,-10,4,z1-8.5,'#4a3020'),box3(10,0,z1-11.5,12,4,z1-8.5,'#4a3020'),box3(-14,5.2,z1-12,14,10,z1-11,'#6a4a2a'))} /* a bench */
 return F}

/* the town's lanes (the owner: every road joins another; one cobble, a little different stone by stone): drawn over the ground with the town
   square's own cobbles. CSTR: lanes added 2026-12-13; with them the in-town parts of CSTREET and the roads in through the gates */
const CSTR=[[[880,347],[880,1000]],[[880,1520],[880,1552],[1234,1552]],[[30,748],[880,748]],[[30,920],[880,920]],[[30,748],[30,920]],
 [[880,565],[1234,565]],[[880,740],[1234,740]],[[880,1000],[1234,1000]],[[880,1190],[1234,1190]],[[880,1370],[1234,1370]],[[1234,565],[1234,1552]]];
const cstrD=(x,y)=>{if(!inCity(x,y))return 1e9;let b=1e9;for(const L of CSTR){const d=polyD(x,y,L);if(d<b)b=d}return b};
/* the houses' garden paths: stepping stones from each door out to the lane in front [x, y0, y1] */
function cPaths(){const L=[];CHSE.forEach(([hx,hy],i)=>{const x=hx+HSPEC[i%HSPEC.length][11],y0=hy+HSPEC[i%HSPEC.length][1]/2+14;for(let y=y0;y<y0+140;y+=2)if(cstrD(x,y)<20){if(y>y0+4)L.push([x,y0,y]);break}});return L}
let CGND=null;const CG0=[CITY[0]-40,CITY[1]-40];
/* the town's streets in one picture at full detail, so they're the same stones as the square's (made once, the first time you're near) */
function cityGround(){if(CGND!==null)return CGND;const w=CITY[2]-CITY[0]+80,h=CITY[3]-CITY[1]+80,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 const L=CSTR.concat(WROADS.filter(r=>!r.gone&&r.L.some(p=>inCity(p[0],p[1]))||r.L===CSTREET).map(r=>r.L));
 cityPave(g,w,h,(q,ex)=>{q.save();q.translate(-CG0[0],-CG0[1]);q.beginPath();q.rect(CITY[0]+6,CITY[1]+6,CITY[2]-CITY[0]-12,CITY[3]-CITY[1]-12);q.clip();q.lineWidth=42+ex*2;q.lineCap=q.lineJoin='round';
  for(const P_ of L){q.beginPath();P_.forEach((p,k)=>k?q.lineTo(p[0],p[1]):q.moveTo(p[0],p[1]));q.stroke()}q.restore()});
 /* a little different stone by stone: worn patches where people walk, darker mended patches, moss in the cracks, puddles, and drain grates at the corners */
 const on=(x,y)=>{const d=g.getImageData(x|0,y|0,1,1).data;return d[3]>200};g.save();
 for(let n=0;n<900;n++){const x=Math.random()*w,y=Math.random()*h;if(!on(x,y))continue;const r=Math.random();
  if(r<.45)wearG(g,x,y,10+Math.random()*16,6+Math.random()*8,.1);else if(r<.6)blotG(g,x,y,10+Math.random()*10,6+Math.random()*5,'70,64,56',.28);
  else if(r<.85){g.fillStyle='rgba(74,110,48,'+(.35+Math.random()*.3)+')';for(let k=0;k<4;k++)g.fillRect((x+(Math.random()-.5)*12)|0,(y+(Math.random()-.5)*8)|0,2,1)}
  else if(r<.93)blotG(g,x,y,8+Math.random()*8,4+Math.random()*3,'70,90,110',.22);
  else{g.fillStyle='#3a3630';g.fillRect(x|0,y|0,8,5);g.fillStyle='#1e1c18';for(let k=0;k<4;k++)g.fillRect((x|0)+1+k*2,(y|0)+1,1,3)}}
 /* stepping stones up each garden path */
 for(const [x,y0,y1] of cPaths())for(let y=y0,k=0;y<y1;y+=9,k++){const ox=(k%2?3:-3),sx=x+ox-x0c(),sy=y-CG0[1];g.fillStyle='#5e5a52';g.fillRect(sx-7,sy-3,14,8);g.fillStyle=k%2?'#a8a298':'#b4aea4';g.fillRect(sx-6,sy-3,12,6);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(sx-6,sy-3,12,1)}
 g.restore();return CGND=c}
const x0c=()=>CG0[0];
function cityGroundDraw(px,py){if(px<CITY[0]-900||px>CITY[2]+900||py<CITY[1]-760||py>CITY[3]+760)return;ctx.drawImage(grArea(cityGround(),'city',grCity),CG0[0],CG0[1])}

var CITYD=null; /* set below once the roads exist (walking asks before then) */
const cGap=(x,y)=>roadD(x,y)<40; /* (a road it2 took away keeps its gate open: roadD) */ /* where a road goes out through the palisade */
function cityBlk(x,y){if(!CITYD||x<CITY[0]-12||x>CITY[2]+12||y<CITY[1]-12||y>CITY[3]+12)return false;
 const [X0,Y0,X1,Y1]=CITY;if((Math.abs(y-Y0)<9||Math.abs(y-Y1)<9)||(Math.abs(x-X0)<9||Math.abs(x-X1)<9)){if(!cGap(x,y))return true}
 if(x>GAR[0]-9&&x<GAR[2]+9&&y>GAR[1]-9&&y<GAR[3]+9){const nx=Math.abs(x-GAR[0])<9||Math.abs(x-GAR[2])<9,ny=Math.abs(y-GAR[1])<9||(Math.abs(y-GAR[3])<9&&(x<GARG[0]||x>GARG[1]));if(nx||ny)return true}
 for(const [hx,hy] of CHSE)if(Math.abs(x-hx)<54&&y>hy-34&&y<hy+38)return true;return false}
CITYD=true;
