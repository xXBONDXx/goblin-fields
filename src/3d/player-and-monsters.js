/* ---- the player: built from your Madame Fenwick look, your worn armour, cape and weapon ---- */
function heroSpec(L,wr,s,w){const sk=SKINA[L.skin]||SKIN[3],b=L.body|0,ac=(i,j)=>i>=0&&ARMS[i]?dyeOf(L,j)||armCol(i):null,hc=ac(wr&&wr[0],0),bc=ac(wr&&wr[1],1),lc=ac(wr&&wr[2],2),tg=trimOf(L); /* Madame Fenwick's dyes and trim (ui/fenwick-extras.js) */
 const S={sk,fem:L.sex===1,top:bc||OCOL[L.shirt],arm:bc||OCOL[L.shirt],bot:lc||OCOL[L.legs],belt:'#3a2614',hair:{s:L.hair|0,c:HCOL[L.hc]},eye:'#2a1a10'};
 /* worn armour looks like its picture in the bag (it2, 2026-12-11): a helm with a visor, a hood or a wizard hat; plate, leather or a robe; plate legs, leather legs or a robe skirt */
 const stO=i=>{const A=ARMS[i];return A.skill?'':A.s},hs=hc!=null?stO(wr[0]):'',bs=bc!=null?stO(wr[1]):'',ls=lc!=null?stO(wr[2]):'';
 if(hc!=null){if(hs==='ranged')S.ahat={c:hc,k:archK(wr[0])};else if(hs==='magic')S.hat={c:hc,b:hc,band:shade(hc,-50)};else S.helm={c:hc,boss:ARMS[wr[0]].boss,vis:hs==='melee',horn:ARMS[wr[0]].boss==='dragon'||ARMS[wr[0]].boss==='fone'};if(hs!=='magic')S.hair=null}
 if(bc!=null){const d=shade(bc,-50),l=shade(bc,40),bo=ARMS[wr[1]].boss;if(bs==='ranged'){S.arm=shade(bc,15);S.belt='#2a1a0e'}else if(bs==='magic')S.belt=shade(bc,-30);else if(bs==='melee')S.belt='#2a1a0e';
  S.body=(k,Lg,T0,T1)=>{const z=3*k,F=[],a=q=>{for(const f of q)F.push(f)};
   if(bs!=='magic')a([].concat(box3(-6.6,T1-2.2,-3.4,-3,T1+.6,3.4,shade(bc,20)),box3(3,T1-2.2,-3.4,6.6,T1+.6,3.4,shade(bc,20))));
   if(bs==='melee'){a(box3(-.4,T0+2.6,z,.4,T1-.4,z+.4,d));for(const y of[T0+4.6,T0+6.8])a(box3(-5,y,z,5,y+.5,z+.35,d));a(box3(-1,T0+.6,z+.1,1,T0+2.4,z+.5,tg))}
   else if(bs==='ranged'){for(let y=T0+3.2;y<T1-1.5;y+=1.6)a(box3(-1.4,y,z,1.4,y+.35,z+.3,'#e8d8b0'));for(const x of[-4.2,4.2])a(box3(x-.2,T0+2.6,z,x+.2,T1-.6,z+.3,l));a(box3(2,T0-1.4,z,4.4,T0+1.8,z+.9,shade(bc,-25)))}
   else if(bs==='magic'){a(box3(-1.8,T1-2.6,z,1.8,T1,z+.3,d));a(box3(-.4,T0+2.6,z,.4,T1-2.6,z+.35,tg));a(box3(-5.9*k,T0+2.4,-3.3*k,5.9*k,T0+2.9,3.3*k,tg))}
   if(bo)a(box3(-1.2,T0+3,z,1.2,T0+3.6,z+.6,tg));return F}}
 if(lc!=null){if(ls==='magic'){S.robe=lc;S.trim=tg}else if(ls){const l=shade(lc,40);S.legx=ls==='melee'?(k,L)=>box3(-1.5*k,-L*.58,1.8*k,1.5*k,-L*.36,2.5*k,l):(k,L)=>box3(-.2,-L+3.4,1.85*k,.2,-1,2.1*k,l)}}
 if(bc!=null&&ARMS[wr[1]].s==='magma'){S.top=S.arm='#33262a';S.belt='#ff7a20';S.body=(k,Lg,T0,T1)=>{const z=3*k,F=[],a=(x0,y0,x1,y1)=>F.push(...box3(x0,y0,z,x1,y1,z+.45,'#ff8a28',{e:1}));a(-.5,T1-5,.5,T1-1);a(-3,T1-5.6,.5,T1-4.8);a(-3.2,T0+2,-2.4,T1-5);a(.4,T0+4,3.4,T0+4.8);a(2.8,T0+1.6,3.6,T0+4.4);F.push(...box3(-7,T1-2.4,-3.6,-3,T1+1,3.6,'#46343a'),...box3(3,T1-2.4,-3.6,7,T1+1,3.6,'#46343a'));return F}} /* the Magma set: dark rock, glowing cracks */
 if(hc!=null&&ARMS[wr[0]].s==='magma')S.helm={c:'#3a2a2e',vis:1};
 if(lc!=null&&ARMS[wr[2]].s==='magma'){S.bot='#2e2226';S.legx=(k,L)=>box3(-.4,-L*.8,1.85*k,.4,-L*.3,2.3*k,'#ff8a28',{e:1})}
 if(bc!=null&&ARMS[wr[1]].boss==='fone')foWear(S,bs); /* the Forgotten One's: burning cracks and his heart */
 if(L.cp)S.cape=cpCol(L.cp);else if(b===2)S.cape='#7a2626';
 if(b===1){S.hs=1.35;S.lg=.75;S.tl=.8}else if(b===2){S.h=1.12;S.lg=1.12}else if(b===4)S.h=.82;
 const t=w;if(s==='melee'){S.wp=t<0?'fist':'sword';S.wc=t>=0?TIERC.melee[t]:null;if(bossW(t))S.wp='gsword';if(dfW(s,t))S.wp='maul';if(rbW(s,t)){S.wp=RBW[rbWF(s,t)][4];S.hd=S.tip=S.wp==='maul'?'#5a545c':TIERC.melee[t];if(S.wp!=='maul')S.wc='#5a4a3e'}const hl=WHL[t];if(hl){S.wp=hl;if(hl!=='gsword'){S.hd=S.tip=S.wc;S.wc='#5a4a3e'}}}
 else if(s==='ranged'){const k=WKO['ranged:'+t];if(k==='xbow'||k==='knife'||k==='fxbow'){S.wp=k;S.hd=TIERC.ranged[t]}else{S.wp='bow';if(k)S.bz=k==='lbow'?1.28:.76;S.bowc=t>=0?TIERC.ranged[t]:'#8a5a2a'}}
 else{S.wp=WKO['magic:'+t]||'staff';S.orb=t>=0?TIERC.magic[t]:'#8ab0ff'}
 if(S.wp==='fsword')S.fz=.74;else if(S.wp==='fxbow')S.fz=.7; /* his own are made for a giant */
 return S}
/* the Forgotten One's armour on a player: cracks with fire behind them, his heart, and on the plate two red-seamed shoulders with spikes */
function foWear(S,bs){const B=S.body;S.belt='#121014';S.body=(k,L,T0,T1)=>{const F=B(k,L,T0,T1),z=3*k,add=a=>{for(const f of a)F.push(f)};
 for(const [x,y,l,r] of[[0,T0+5.4,2.2,0],[-1.6,T0+7,1.4,.9],[1.5,T0+6.6,1.4,-.8],[1,T0+3.8,1.2,.6]])add(grp3({x:x*k,y,z:z+.35,rz:r},box3(-.22,-l,-.2,.22,l,.25,FBR,1)));add(sph3(0,T0+6,z+.4,1.1,FBR2,{e:1,n:7,m:5}));
 if(bs==='melee')for(const d of[-1,1]){add(box3(Math.min(d*3,d*6.9),T1-2.7,-3.6,Math.max(d*3,d*6.9),T1-2.1,3.6,FBR,1));for(const [x,h] of[[4,3],[5.8,4.4]])add(grp3({x:d*x,y:T1+.4,rz:-d*(x-3)*.14},lat3(0,0,0,.8,0,h,5,'#4a4654')))}return F}}
const WHL=Object.assign({5:'spear',17:'scythe',18:'gsword'},ORWL,XWL,WTL); /* the Tidebreaker Trident, the Scythe of Hours and Nobody's greatsword look like what they are */
const wpFr=(p,wk,f)=>{if(!p.mv)return null;const n=fr3(1,wk);return f!=null&&(p.ix||0)*Math.cos(f)+(p.iy||0)*Math.sin(f)<-.1?(8-n)%8:n}; /* f: the way they face: walking away from it, the legs step backwards */
const hero3=(p,fr,yw,fl,tl,wm,fa)=>{const me=p===P,L=me?myLook():p.kit.look,wr=me?G.wr:p.kit.wr,s=p.style,cs=csOf(L.ac),w=(me?G.eq:p.kit.eq)[s],S0=cs<0?heroSpec(L,wr,p.sh?'none':s,w):csFit(L,cs,p.sh?'none':s,w),S=cs<0&&L.ac&&L.ac.length?accLook({name:'hero',look:S0,accessories:L.ac.map(i=>PCOS[i]&&PCOS[i].a).filter(Boolean)}):S0;const gl=p.sh||tl?[]:me?gemLk(G,s):p.kit.gl&&p.kit.gl[s]||[];if(p.sh)S.wp=null;else gemDress(S,gl); /* gl: the gems in it (gem-looks.js); cosmetics from gold nuggets (skills/panning.js) */ /* it2: armour stays on with your weapon away */
 if(tl){S.wp=tl.wp;S.hd=tl.hd;S.rax=tl.ra;S.lax=-.5;S.tr=1.9;if(tl.jq!=null)S.J=tlPose(tl.wp,tl.jq/TLN)} /* a tool with its own move: every joint posed (joints.js) */
 const wf=wm?wpFr(p,p.wk,fa):null;if(fr===9&&p.mv)fr=11+wpFr(p,p.wk,fa);if(wm){S.J=wpPose(wm[0],wm[1],(wm[2]+.5*(wm[2]>0))/WMQ,wf)} /* a weapon's own move (weapon-moves.js), over walking legs */
 const key='hero:'+JSON.stringify([L.sex,L.skin,L.hair,L.hc,L.shirt,L.legs,L.body|0,L.cp||0,L.ac||0,L.ad||0,L.at||0,wr,s,w,gl,p.sh?1:0,tl?[tl.wp,tl.hd,tl.ra,tl.jq]:0,wm?[wm,wf]:'']);m3(key,cs<0?po=>hum3(S,po):po=>csZ(hum3(S,po)),p.x,p.y,yw,fr,fl,{gl:p.ghost?0:me?csGlow():p.kit.look.gl,ow:(L.body|0)===3?2:null,dy:state==='play'?0:-(brLift(p.x+OX3,p.y+OY3)+flyH(p)+rideH(p))*CP3})}; /* standing on a bridge's arch (show only) */

/* ---- the monsters (it2: Goblin Fields first). Each is a look for hum3, or its own builder; h is its size ---- */
const BONE='#e8e4d0';
const MON3={
 goblin:{h:.78,sk:'#5aa83a',top:'#6a4a2a',bot:'#5aa83a',boot:'#3a2814',belt:'#3a2614',head:'gob',eye:'#ffd030',eg:1,wp:'dagger',hs:1.05,lg:.75,
  body:(k,L,T0)=>sph3(0,T0+3,1.6,3.4,'#6a4a2a',{sz:.6,n:8,m:5}),extra:(k,L,T0,T1,HY,HR)=>sph3(0,HY+HR*.72,-.6,HR*.8,'#3a2a1a',{sy:.45,n:8,m:5})},
 archer:{h:.95,bone:1,top:BONE,bot:BONE,boot:BONE,arm:BONE,head:'skull',eye:'#60ff90',eg:1,wp:'bow',hood:'#3e5a24',
  extra:(k,L,T0,T1)=>[].concat(box3(-5,T0-1,-3.4,5,T1,-2.4,'#3e5a24'),grp3({x:2.5,y:T1-4,z:-3.6,rz:-.4},box3(-1.4,-8,-1.4,1.4,2,1.4,'#7a4a20'),box3(-.3,2,-.3,.3,5,.3,'#c8b070'),box3(-1,4.2,-.2,-.2,5.6,.2,'#e84030'),box3(.2,4.6,-.2,1,6,.2,'#e84030')))},
 wizard:{h:1,robe:'#3a1a60',trim:'#c8a040',top:'#4a2580',arm:'#4a2580',sk:'#d8c0a8',beard:'#b8b8c0',eye:'#ff3030',eg:1,noNose:1,wp:'staff',orb:'#c090ff',hat:{c:'#4a2580',b:'#2a1050',band:'#c8a040'},
  hem:(k,L)=>box3(-.9,1.4,5.7*k,.9,L+4,6.6*k,'#c8a040')},
 giant:{h:1.9,th:1.25,sk:'#c8986a',top:'#c8986a',arm:'#c8986a',bot:'#c8986a',boot:'#5a3a1a',belly:'#c8986a',wp:'club',lg:.9,hs:.85,eye:'#1a1008',
  body:(k,L,T0)=>[].concat(lat3(0,T0-2,0,7.6,8,4.4,12,'#6b4a28'),box3(-2.6,T0-7,3.6,2.6,T0+1,4.6,'#6b4a28')),extra:(k,L,T0,T1,HY,HR)=>box3(-HR*.85,HY+1.2,HR*.62,HR*.85,HY+2.6,HR*.95,'#8a5a30')},
 gking:{h:1.55,th:1.15,robe:'#9a1a1a',trim:'#e8c040',top:'#b02020',arm:'#9a1a1a',sk:'#4a9a32',head:'gob',eye:'#ffd030',eg:1,crown:1,cape:'#6a0e0e',wp:'gsword',wc:'#d8dce4',hs:1.15,
  body:(k,L,T0,T1)=>lat3(0,T1-1.5,0,5.6*k,5.4*k,2.4,12,'#f0ece0'),hem:(k,L)=>box3(-1,4,6.6*k,1,L+4,7.4*k,'#e8c040')}};
/* shapes for the extras: wings, a tail, horns, a flat shape pushed out to a thickness */
function ext3(pts,z0,z1,c,e){const n=pts.length/2,F=[],P=(i,z)=>[pts[i*2],pts[i*2+1],z];F.push(Array.from({length:n},(_,i)=>P(i,z1)),Array.from({length:n},(_,i)=>P(n-1-i,z0)));
 for(let i=0;i<n;i++){const j=(i+1)%n;F.push([P(i,z0),P(j,z0),P(j,z1),P(i,z1)])}let cx=0,cy=0;for(let i=0;i<n;i++){cx+=pts[i*2]/n;cy+=pts[i*2+1]/n}return out3(F,[cx,cy,(z0+z1)/2],c,e)}
const wing3=(c,T1,span,fl)=>{const R=[];for(const d of[-1,1])R.push(grp3({x:d*2,y:T1-2,z:-3.4,ry:d*.5,rz:d*(fl||0)},ext3([0,0,d*span,4,d*span*.9,-3,d*span*.6,-6,d*span*.3,-4,0,-5],-.3,.3,c)));return [].concat(...R)};
const tail3=(c,L,len)=>grp3({y:L*.85,z:-2.6,rx:-2.2},lat3(0,0,0,1.6,0,len||10,6,c));
const horn3=(c,HY,HR,sz)=>[].concat(...[-1,1].map(d=>grp3({x:d*HR*.55,y:HY+HR*.6,rz:-d*.35},lat3(0,0,0,1.2*(sz||1),0,4.2*(sz||1),5,c))));
/* an eight-legged spider (abdomen behind, legs that step as it walks) */
function spd3(S,po){const F=[],add=a=>{for(const f of a)F.push(f)},w=po.w==null?0:po.w,c=S.c,lc=S.lc||shade(c,-20);
 if(S.gp&&mpt(S.gp,'leg2')){const lg=mpt(S.gp,'leg'),sh=mpt(S.gp,'leg2'); /* sculpted in Godot: the knees stand high, a stepping foot lifts */
  add(mpt(S.gp,'body'));for(const d of[-1,1])for(let i=0;i<4;i++){const a=(i-1.5)*.42,ph=w+i*Math.PI/2+(d>0?Math.PI:0),st=Math.sin(ph)*.25,up=po.w==null?0:Math.max(0,Math.cos(ph))*.22,e=.55+up;
   add(grp3({x:d*3.2,y:6.2,z:3.4-i*1.6,ry:d*(Math.PI/2)-d*a+st},grp3({rx:-e,k:1.2},lg,grp3({z:7,rx:1.08+e,k:1.24},sh))))}
  return grp3({k:S.h||1},F)}
 add(sph3(0,7,-6,7.4,c,{sx:.95,sy:.8,n:10,m:7}));if(S.mark)add(sph3(0,9.6,-4.4,2.4,S.mark,{sy:.6,n:7,m:4}));
 add(sph3(0,6,3.2,4.6,shade(c,10),{n:9,m:6}));
 for(const [x,z] of [[-1.4,7.4],[1.4,7.4],[-.6,7.8],[.6,7.8]])add(sph3(x,7.4,z,.8,S.eye||'#ff3030',{e:1,n:5,m:4}));
 for(const d of[-1,1])add(grp3({x:d*1.1,y:3.6,z:7.2,rx:.4},lat3(0,-2.4,0,.6,0,2.6,4,'#e8e0c8')));
 for(const d of[-1,1])for(let i=0;i<4;i++){const a=(i-1.5)*.42,st=Math.sin(w+i*Math.PI/2+(d>0?Math.PI:0))*.25;
  add(grp3({x:d*3.2,y:6.6,z:2.2-i*1.6,ry:d*(Math.PI/2)-d*a+st},grp3({rz:0,rx:0},box3(-.6,-.6,0,.6,.6,7,lc)),grp3({z:7,y:0,rx:1.15},box3(-.5,-.5,0,.5,.5,7.4,lc))))}
 if(S.spin)add(sph3(0,4,-13,1.6,'#f0f0f0',{n:6,m:4}));
 return grp3({k:S.h||1},F)}
/* a scorpion: flat body, six legs, two claws and a tail that curls over */
/* a crab's or a scorpion's sculpted parts: claws that open and reach, six stepping legs, a scorpion's tail that whips over */
function clw3(S,po,LX,LY,DZ,CX,CY,CZ){const F=[],add=a=>{for(const f of a)F.push(f)},w=po.w||0,mv=po.w!=null,at=po.at?1:0,G=q=>mpt(S.gp,q);add(G('body'));
 for(const d of[-1,1]){for(let i=0;i<3;i++){const ph=w+i*2+(d>0?Math.PI:0);add(grp3({x:d*LX,y:LY,z:2-i*DZ,ry:d*(Math.PI/2-(1-i)*.45)+(mv?Math.sin(ph)*.3:0),rx:mv?-Math.max(0,Math.cos(ph))*.2:0},G('leg')))}
  add(grp3({x:d*CX,y:CY,z:CZ,ry:d*(.62-at*.3+(mv?Math.sin(w+d)*.1:0)),rx:-.12-at*.25},grp3({ry:-d*.2},d<0?mptL(S.gp,'claw'):G('claw'))))}
 if(G('tail'))add(grp3({y:4.6,z:-9,rx:at*.45+(mv?Math.sin(w)*.08:0)},G('tail')));
 return grp3({k:S.h||1},F)}
function scp3(S,po){if(S.gp&&mpt(S.gp,'claw'))return clw3(S,po,3.4,3.7,3,3.2,4.2,5);const F=[],add=a=>{for(const f of a)F.push(f)},w=po.w==null?0:po.w,c=S.c,dk=shade(c,-30);
 for(let i=0;i<4;i++)add(sph3(0,4,4-i*3.4,4.2-i*.4,i%2?c:shade(c,8),{sy:.55,n:9,m:5}));
 for(const d of[-1,1])for(let i=0;i<3;i++){const st=Math.sin(w+i*2+(d>0?Math.PI:0))*.3;add(grp3({x:d*3,y:3.6,z:2-i*3,ry:d*Math.PI/2+st},box3(-.5,-.5,0,.5,.5,5,dk),grp3({z:5,rx:.9},box3(-.4,-.4,0,.4,.4,4.6,dk))))}
 for(const d of[-1,1])add(grp3({x:d*3.4,y:4,z:5,ry:d*.5},box3(-.7,-.7,0,.7,.7,6,c),grp3({z:6,ry:-d*.9},box3(-.8,-.8,0,.8,.8,4,c),sph3(0,0,5,2.2,c,{sx:.8,sy:.6,n:7,m:5}),grp3({x:d*1.2,z:5},lat3(0,0,0,1,0,3.4,4,dk,{sz:.5})))));
 let y=5,z=-9,a=0;for(let i=0;i<6;i++){a+=.5;add(sph3(0,y,z,2.1-i*.15,i%2?c:shade(c,8),{n:7,m:5}));y+=Math.sin(a)*3.4;z+=-Math.cos(a)*3.4+1.2}
 add(grp3({y,z,rx:2.4},lat3(0,0,0,1.6,0,4.4,5,S.sting||'#5a3a10')));add(sph3(-1.2,5.6,6.2,.7,'#101010',{n:5,m:4}));add(sph3(1.2,5.6,6.2,.7,'#101010',{n:5,m:4}));
 return grp3({k:S.h||1},F)}
const WR3=(c,y0,y1,n)=>{const R=[];for(let i=0;i<n;i++){const y=y0+(y1-y0)*i/n;R.push(box3(-6,y,-3.4,6,y+.7,3.4,c))}return [].concat(...R)};
Object.assign(MON3,{
 zombie:{h:.86,th:1.1,sk:'#7a9a6a',top:'#4a6a8a',bot:'#3a4a6a',boot:'#2a2a2a',lax:-1.45,rax:-1.4,eye:'#f0f0a0',eg:1,hair:{s:1,c:'#4a5a3a'},wp:'fist',extra:(k,L,T0,T1)=>box3(-2,T0+4,3.1*k,2.6,T0+7,3.4*k,'#7a9a6a')},
 bonearcher:{h:.95,bone:1,top:BONE,bot:BONE,boot:BONE,arm:BONE,head:'skull',skc:'#d8d4c0',eye:'#60ff90',eg:1,wp:'bow',bowc:'#6a4a2a',helm:{c:'#5a5a62'},extra:(k,L,T0,T1,HY,HR)=>horn3('#e8e0c8',HY+1,HR,1.3)},
 necro:{h:1,robe:'#1a1420',trim:'#4a3a6a',top:'#1a1420',arm:'#1a1420',sk:'#e0dccc',head:'skull',skc:'#e0dccc',eye:'#60ff60',eg:1,hood:'#1a1420',wp:'staff',orb:'#60ff60',wc:'#4a3a2a',
  off:(k,al)=>sph3(0,-al-1.5,1.6,1.6,'#60ff60',{e:1,n:7,m:5})},
 golem:{h:1.45,th:1.5,head:'block',sk:'#4a3a32',top:'#4a3a32',bot:'#3a2a24',arm:'#4a3a32',boot:'#3a2a24',eye:'#ffb030',eg:1,wp:'fist',hs:.9,
  body:(k,L,T0,T1)=>[box3(-4,T0+3,3*k,-2,T0+8,3*k+.4,'#ff7a20',1),box3(-1,T0+6,3*k,4,T0+7,3*k+.4,'#ff7a20',1),box3(2,T0+2,3*k,3,T0+6,3*k+.4,'#ff7a20',1),box3(-5.4,T1-1,-2,-3.6,T1+.8,2,'#ff7a20',1)].flat()},
 imp:{h:.72,sk:'#e8602a',top:'#e8602a',bot:'#c84a1a',boot:'#8a2a1a',arm:'#e8602a',eye:'#ffe040',eg:1,wp:'wand',orb:'#ffd040',wc:'#3a1a10',lg:.8,hs:1.1,
  extra:(k,L,T0,T1,HY,HR)=>[].concat(wing3('#8a2a1a',T1,9,.2),tail3('#c84a1a',L,9),horn3('#3a1a10',HY,HR))},
 ember:{h:.96,sk:'#c89070',top:'#4a3a34',bot:'#3a3030',boot:'#2a2020',hood:'#7a3a1a',eye:'#ff9a30',eg:1,wp:'bow',bowc:'#e8b060',cape:'#5a2a14'},
 frostling:{h:.82,sk:'#8ac8e8',top:'#5a8ab0',bot:'#3a5a80',boot:'#2a4060',eye:'#1a3a8a',wp:'dagger',wc:'#c8ecff',belt:'#c8ecff',
  extra:(k,L,T0,T1,HY,HR)=>[].concat(...[-2,-1,0,1,2].map(i=>grp3({x:i*1.8,y:HY+HR*.7,rz:-i*.25},lat3(0,0,0,1.2,0,3+(2-Math.abs(i))*1.6,4,'#e0f4ff'))))},
 icearcher:{h:.98,sk:'#e8d0b8',top:'#e8f0f4',bot:'#8a9aa8',boot:'#5a6a78',belt:'#8ab8d8',hood:'#f4f8fa',wp:'bow',bowc:'#8ad0ff',cape:'#d8e4ec'},
 frostmage:{h:1,robe:'#6aa8d8',trim:'#e8f4ff',top:'#6aa8d8',arm:'#6aa8d8',sk:'#e8d4c0',beard:'#f4f8ff',eye:'#2a5aa8',wp:'staff',orb:'#e0f8ff',wc:'#a8c8e0',hat:{c:'#4a88c8',band:'#e8f4ff'}},
 spiderling:{spider:1,h:.62,c:'#3a2424',lc:'#2a1a1a',mark:'#b02020'},
 webshooter:{spider:1,h:.72,c:'#6a5a3a',lc:'#4a3a2a',eye:'#ffd040',spin:1},
 broodwitch:{h:1,robe:'#2a3a1a',trim:'#5a6a3a',top:'#2a3a1a',arm:'#2a3a1a',sk:'#c8d0b0',fem:1,hair:{s:3,c:'#1a1a12'},eye:'#a0ff40',eg:1,wp:'staff',orb:'#e8e0c8',wc:'#4a3a2a',
  extra:(k,L,T0,T1)=>[].concat(...[-1,1].map(d=>[0,1].map(i=>grp3({x:d*3,y:T1-2-i*3,z:-3,ry:d*1.9,rz:d*(.5-i*.3)},box3(-.4,-.4,0,.4,.4,9,'#1a1a12')))).flat())},
 merfolk:{h:.92,th:1.15,sk:'#2a8a7a',top:'#1a6a5a',bot:'#1a5a4a',boot:'#1a4a3a',head:'gob',earc:'#4ac8a8',earl:5,eye:'#f0f0d0',nose:'#2a7a6a',wp:'club',wc:'#8a6a3a',hs:1.1,
  extra:(k,L,T0,T1,HY,HR)=>grp3({y:HY+HR*.8,z:-1},ext3([0,0,0,4,-4,2,-6,-1],-.4,.4,'#4ac8a8'))},
 harpooner:{h:.98,sk:'#5a8aa0',top:'#3a4a5a',bot:'#2a3a4a',boot:'#1a2a3a',belt:'#8a6a3a',helm:{c:'#4a5a6a'},wp:'spear',wc:'#7a5a3a',tip:'#c8c8d0',eye:'#f0f0a0',eg:1},
 seawitch:{h:1,robe:'#2a6a6a',trim:'#4aa8a0',top:'#2a6a6a',arm:'#2a6a6a',sk:'#b8e0d0',fem:1,hair:{s:3,c:'#3ab890'},wp:'staff',orb:'#e87a7a',wc:'#e87a7a'},
 mummy:{h:.95,th:1.12,sk:'#d8c8a0',top:'#d8c8a0',bot:'#d8c8a0',boot:'#c8b890',arm:'#d8c8a0',lax:-1.45,rax:-1.45,eye:'#40ff80',eg:1,noNose:1,wp:'fist',
  body:(k,L,T0,T1)=>WR3('#a89878',T0+1,T1,4),extra:(k,L,T0,T1,HY,HR)=>[box3(-HR,HY+1.6,-HR,HR,HY+2.3,HR,'#a89878'),box3(-HR,HY-2.4,-HR,HR,HY-1.7,HR,'#a89878')].flat()},
 scorpio:{scorp:1,h:.9,c:'#c8a040'},
 sandpriest:{h:1,robe:'#e8e0c8',trim:'#c8a040',top:'#e8e0c8',arm:'#e8e0c8',sk:'#1a1a1a',head:'jackal',eye:'#ffd040',eg:1,wp:'staff',orb:'#e8c040',wc:'#c8a040',
  hem:(k,L)=>box3(-1,1.4,5.7*k,1,L+4,6.7*k,'#c8a040'),body:(k,L,T0,T1)=>lat3(0,T1-1.5,0,5.2,5,2,12,'#c8a040')},
 shade:{h:.95,robe:'#2a2a3a',top:'#2a2a3a',arm:'#2a2a3a',head:'void',face:'#1a1a28',eye:'#e8e8ff',hood:'#22222e',wp:'fist',
  hem:(k,L)=>[].concat(...[0,1,2,3,4,5,6,7].map(i=>grp3({x:Math.cos(i*.785)*6.2,z:Math.sin(i*.785)*6.2,y:-1.5},lat3(0,0,0,1.6,0,3,4,'#2a2a3a',{a0:.4})))).flat()},
 nightbow:{h:.98,sk:'#8a8aa0',top:'#2a2a3a',bot:'#1a1a24',boot:'#101018',belt:'#4a4a5a',hood:'#3a2a5a',eye:'#b070ff',eg:1,wp:'bow',bowc:'#2a2a30',cape:'#1a1a28'},
 voidcaller:{h:1,robe:'#2a1a3a',top:'#2a1a3a',arm:'#2a1a3a',head:'void',eye:'#d080ff',hood:'#2a1a3a',wp:'wand',orb:'#e0a0ff',wc:'#3a2a4a',
  hem:(k,L)=>[].concat(...[0,1,2,3,4,5].map(i=>grp3({x:Math.cos(i*1.05)*5,z:Math.sin(i*1.05)*5,y:.5,rx:Math.sin(i*1.05)*.6,rz:-Math.cos(i*1.05)*.6},lat3(0,0,0,1.4,0,-5,5,'#4a2a6a')))).flat()},
 stormimp:{h:.72,sk:'#6a8ad8',top:'#6a8ad8',bot:'#4a6ab0',boot:'#2a3a7a',arm:'#6a8ad8',eye:'#ffffff',eg:1,wp:'wand',orb:'#ffe840',wc:'#2a3a7a',lg:.8,hs:1.1,
  extra:(k,L,T0,T1,HY,HR)=>[].concat(wing3('#4a6ab0',T1,9,.2),tail3('#4a6ab0',L,8),horn3('#e8f040',HY,HR))},
 skyarcher:{h:.98,sk:'#e8d0b8',top:'#a8b8d8',bot:'#6a7a9a',boot:'#4a5a7a',belt:'#e8c040',hair:{s:1,c:'#e8c040'},eye:'#2a3a6a',wp:'bow',bowc:'#e8e8f0',
  extra:(k,L,T0,T1)=>wing3('#f0f0f8',T1+1,12,.35)},
 thunderer:{h:1,robe:'#2a3a6a',trim:'#ffe840',top:'#2a3a6a',arm:'#2a3a6a',sk:'#e0c8b0',beard:'#e8e8e8',hair:{s:3,c:'#e8e8e8'},eye:'#4a8aff',eg:1,wp:'staff',orb:'#ffe840',wc:'#6a5a4a'},
 drakeling:{h:.95,th:1.15,head:'drake',sk:'#a83a20',top:'#8a2a1a',bot:'#6a1a10',boot:'#3a1008',arm:'#a83a20',eye:'#ffd030',eg:1,wp:'sword',wc:'#c8ccd4',
  off:(k,al)=>grp3({x:-2.2,y:-al+3,rz:Math.PI/2},lat3(0,0,0,5.2,5.2,1.2,10,'#5a5a62'),lat3(0,1.2,0,2.2,1.6,.8,8,'#8a8a92')),body:(k,L,T0,T1)=>box3(-3.4,T0+2,3*k,3.4,T1-2,3*k+.4,'#e8a050'),extra:(k,L)=>tail3('#a83a20',L,11)},
 firebow:{h:.92,head:'drake',sk:'#c85a20',top:'#6a3a1a',bot:'#4a2a10',boot:'#2a1408',horn:'#3a2010',eye:'#ffe040',eg:1,wp:'bow',bowc:'#e8b060',extra:(k,L)=>tail3('#c85a20',L,10)},
 flamecaller:{h:1,robe:'#3a1010',trim:'#c83a1a',top:'#3a1010',arm:'#3a1010',head:'void',face:'#1a0808',eye:'#ffb030',hood:'#5a1a10',wp:'wand',orb:'#ff6a1a',wc:'#2a0808',
  off:(k,al)=>[sph3(0,-al-2.6,0,2.2,'#ff6a1a',{e:1,n:7,m:5}),sph3(0,-al-2.2,0,1.1,'#ffd060',{e:1,n:6,m:4})].flat()}});
/* four legs: a body, legs that walk, a tail, and a head made by S.hd(add) at the front */
function qd3(S,po){const F=[],add=a=>{for(const f of a)F.push(f)},w=po.w==null?0:po.w,c=S.c,L=S.leg||9,lc=S.lc||c;
 if(S.gp&&mpt(S.gp,'head')){const G=q=>mpt(S.gp,q),mv=po.w!=null,at=po.at?1:0,[hy,hz]=S.gh||[6,8.6];add(G('body')); /* sculpted in Godot: knees bend, the head bobs, the tail sways */
  const [lx,z1,z2,tz]=S.gl||[3.2,5.6,-5.6,-8.6],gs=S.gs||.5;for(const [x,z,ph] of [[-lx,z1,0],[lx,z1,Math.PI],[-lx,z2,Math.PI],[lx,z2,0]]){const lg=z===z2&&G('hind')?'hind':'leg',j=mjt(S.gp,lg,-(L+1)/2);add(grp3({x,y:L+1,z,rx:mv?Math.sin(w+ph)*gs:0},bend3(x<0?mptL(S.gp,lg):G(lg),-(L+1)/2,mv?gs*(.24+1.1*Math.max(0,Math.cos(w+ph))):0,j[0],j[1])))}
  add(grp3({y:L+hy,z:hz,rx:(mv?Math.sin(w*2)*.06:0)+at*.2},G('head')));if(G('tail'))add(grp3({y:L+(S.gty||3.6),z:tz,ry:mv?Math.sin(w)*.25:.1},G('tail')));
  if(G('wing'))for(const d of[-1,1])add(grp3({x:d*3.2,y:L+6.4,z:1.6,ry:d*1.05,rz:d*(-.1+(mv?Math.sin(w)*.12:0)+at*.35)},d<0?mptL(S.gp,'wing'):G('wing')));
  return grp3({k:S.h||1},F)}
 add(sph3(0,L+3,0,6,c,{sx:.8,sy:.75,sz:1.45,n:10,m:7}));
 for(const [x,z,ph] of [[-3,6,0],[3,6,Math.PI],[-3,-6,Math.PI],[3,-6,0]])add(grp3({x,y:L+1,z,rx:Math.sin(w+ph)*.5},box3(-1.4,-L-1,-1.4,1.4,0,1.4,lc),box3(-1.7,-L-1,-1.2,1.7,-L+.6,2.6,S.paw||shade(lc,-25))));
 add(grp3({y:L+3.5,z:-8,rx:-2.1+Math.sin(w)*.1},lat3(0,0,0,1.5,.5,S.tail||10,6,c)));
 if(S.hd)add(S.hd(L));if(S.ex)add(S.ex(L));return grp3({k:S.h||1},F)}
/* a dragon: four legs, a long neck, horns, wings and a tail (the wyvern has two legs) */
function drg3(S,po){const F=[],add=a=>{for(const f of a)F.push(f)},w=po.w==null?0:po.w,c=S.c,bl=S.belly||'#e8d090',L=S.leg||9,fl=Math.sin((po.w||0)*.5)*.15;
 if(S.gp&&mpt(S.gp,'wing')){const G=q=>mpt(S.gp,q),b=Math.sin(w)*.12,at=po.at?1:0; /* sculpted in Godot: the wings beat once a stride, the head nods as it walks */
  add(G('body'));for(const [x,z,ph] of S.two?[[-4.2,-1,0],[4.2,-1,Math.PI]]:[[-4.2,5.6,0],[4.2,5.6,Math.PI],[-4.3,-5.6,Math.PI],[4.3,-5.6,0]]){const a=po.w==null?0:Math.sin(w+ph)*.45,n=po.w==null?0:.15+.5*Math.max(0,Math.cos(w+ph)),j=mjt(S.gp,'leg',-(L+2)/2);
   add(grp3({x,y:L+2,z,rx:a},bend3(x<0?mptL(S.gp,'leg'):G('leg'),-(L+2)/2,n,j[0],j[1])))}
  add(grp3({y:L+17.6,z:11.6,rx:.28+b*.6+at*.25},G('head')));
  for(const d of[-1,1])add(grp3({x:d*3,y:L+8,z:2,ry:d*.3,rz:d*(.12+(po.w==null?0:Math.sin(w)*.3)+at*.3)},d<0?mptL(S.gp,'wing'):G('wing')));
  return grp3({k:S.h||1},F)}
 add(sph3(0,L+4,0,7,c,{sx:.85,sy:.8,sz:1.4,n:10,m:7}));add(sph3(0,L+2.6,2,5,bl,{sx:.7,sy:.7,sz:1.1,n:9,m:6}));
 const legs=S.two?[[-3.4,-1,0],[3.4,-1,Math.PI]]:[[-3.2,6,0],[3.2,6,Math.PI],[-3.4,-6,Math.PI],[3.4,-6,0]];
 for(const [x,z,ph] of legs)add(grp3({x,y:L+2,z,rx:Math.sin(w+ph)*.45},box3(-1.6,-L-2,-1.6,1.6,0,1.6,c),box3(-2,-L-2,-1.4,2,-L-.6,3,shade(c,-25))));
 let y=L+7,z=7,a=-.9;for(let i=0;i<4;i++){add(sph3(0,y,z,2.6-i*.15,c,{n:8,m:5}));y+=Math.cos(a)*3;z+=Math.sin(-a)*-2.4+1.6;a+=.25}
 add(sph3(0,y+1,z+1,3.2,c,{sz:1.3,n:9,m:6}));add(box3(-2,y-1.6,z+2.6,2,y+.8,z+7,c));add(box3(-1.8,y-2.6,z+3,1.8,y-1.6,z+6.6,shade(c,-30)));
 for(const d of[-1,1]){add(grp3({x:d*1.8,y:y+3,z:z-.6,rx:-.9,rz:-d*.25},lat3(0,0,0,1,0,6,5,S.horn||'#e8d8b0')));add(sph3(d*1.6,y+1.4,z+3.4,.7,S.eye||'#ffd030',{e:1,n:5,m:4}))}
 for(const d of[-1,1])add(grp3({x:d*3,y:L+8,z:1,ry:d*.25,rz:d*(.35+fl)},ext3([0,0,d*S.ws,8,d*S.ws*1.05,-2,d*S.ws*.7,-7,d*S.ws*.4,-4,d*S.ws*.15,-8,0,-6],-.4,.4,S.wc||shade(c,-20))));
 let ty=L+4,tz=-8;for(let i=0;i<5;i++){add(sph3(0,ty,tz,2.4-i*.4,c,{n:7,m:5}));ty-=1.4;tz-=3}add(grp3({y:ty,z:tz-1,rx:-1.6},ext3([0,0,2.6,3,0,5,-2.6,3],-.3,.3,S.horn||'#e8d8b0')));
 if(S.spikes)for(let i=0;i<5;i++)add(lat3(0,L+9.6-i*.4,4-i*3,1.1,0,3,4,S.spikes,{e:S.sg}));
 return grp3({k:S.h||1},F)}
/* a crab: a wide shell, eyes on stalks, two great claws and six legs */
function crb3(S,po){if(S.gp&&mpt(S.gp,'claw'))return clw3(S,po,7,5.9,3.4,7.2,7.2,4);const F=[],add=a=>{for(const f of a)F.push(f)},w=po.w==null?0:po.w,c=S.c,dk=shade(c,-30);
 add(sph3(0,7,0,9,c,{sy:.5,sz:.8,n:12,m:7}));for(let i=0;i<5;i++)add(sph3(-5+i*2.5,10.4,-1+(i%2)*2,.9,'#f0e0d0',{n:5,m:3}));
 for(const d of[-1,1]){add(box3(d*2.6-.4,8,5,d*2.6+.4,12,5.8,dk));add(sph3(d*2.6,12.6,5.4,1.2,'#101010',{n:6,m:4}));
  for(let i=0;i<3;i++){const st=Math.sin(w+i*2+(d>0?Math.PI:0))*.3;add(grp3({x:d*7,y:6,z:2-i*3.4,ry:d*Math.PI/2+st},box3(-.7,-.7,0,.7,.7,6,c),grp3({z:6,rx:.9},box3(-.6,-.6,0,.6,.6,6.6,dk))))}
  add(grp3({x:d*7.6,y:7,z:4,ry:d*.6},box3(-1.2,-1.2,0,1.2,1.2,6,c),grp3({z:6,ry:-d*.9},sph3(0,0,4,3.6,c,{sx:.8,sy:.7,sz:1.2,n:9,m:6}),grp3({x:d*1.8,z:7,ry:d*.3},lat3(0,0,0,1.6,0,4,5,dk,{sz:.5})),grp3({x:-d*1.4,z:7,ry:-d*.5},lat3(0,0,0,1.3,0,3.4,5,dk,{sz:.5})))))}
 return grp3({k:S.h||1},F)}
/* a sea serpent: coils on the ground, a long neck up, a finned head */
/* a scaly tube along Q [x, y, z, radius]: scales in rows, the belly in the colour bl on its front and underside */
function tub3(Q,n,c,bl){const F=[],R=[];for(let i=0;i<Q.length;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(Q.length-1,i+1)],m=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])||1,t=[(b[0]-a[0])/m,(b[1]-a[1])/m,(b[2]-a[2])/m];
  const g=[0,-(1-Math.abs(t[1])),Math.max(.001,t[1])],k=v3d(g,t);let u=[g[0]-t[0]*k,g[1]-t[1]*k,g[2]-t[2]*k];const l=Math.hypot(...u)||1;u=u.map(q=>q/l);const v=v3x(t,u),r=Q[i][3]; /* u: the belly's side */
  R.push(Array.from({length:n},(_,j)=>{const h=j/n*Math.PI*2,x=Math.cos(h)*r,y=Math.sin(h)*r;return [Q[i][0]+u[0]*x+v[0]*y,Q[i][1]+u[1]*x+v[1]*y,Q[i][2]+u[2]*x+v[2]*y]}))}
 for(let i=0;i<Q.length-1;i++)for(let j=0;j<n;j++){const k=(j+1)%n,b=j<2||j>n-3,sc=(i+j)%2?0:-16;F.push({p:[R[i][j],R[i][k],R[i+1][k],R[i+1][j]],c:b?shade(bl,i%2?-14:0):shade(c,sc+(i%3?0:12))})}
 F.push({p:R[0].slice().reverse(),c},{p:R[R.length-1],c});return F}
function srp3(S,po){const F=[],add=a=>{for(const f of a)F.push(f)},w=(po.w||0)*.4,c=S.c,bl=S.belly||'#a8e0c8';
 if(S.gp&&mpt(S.gp,'head')){const Q=[],w2=po.w||0,at=po.at?1:0;for(let i=0;i<=26;i++){const t=i/26,a=.4+t*8.6+Math.sin(w2+t*6)*.05,r=1.2+Math.min(1,t*3)*5.6*(1-.25*t);Q.push([Math.cos(a)*r,1.6+Math.min(1,t*2)*.8+t*t*4.6,Math.sin(a)*r-2,.6+Math.min(1,t*2.4)*2.6])}
  const e=Q[26];for(let i=1;i<=14;i++){const t=i/14,u=t*t*(3-2*t);Q.push([e[0]*(1-u)+Math.sin(w2+t*3)*.7*t,e[1]+t*22,e[2]*(1-u)+(2.4+Math.sin(t*3.1)*-2.6+t*3.4+at*t*4)*u,3.2-t*.7])} /* its coils, then the neck rising out of them */
  add(tub3(Q,12,c,bl));const n=Q[Q.length-1];add(grp3({x:n[0],y:n[1]+.8,z:n[2]+.8,rx:.22+at*.2},mpt(S.gp,'head')));
  for(let i=16;i<39;i+=2){const p=Q[i],q=Q[i+1],up=Math.min(1,Math.max(0,(i-25)/5));add(grp3({x:p[0]*(1),y:p[1]+p[3]*(1-up)*.8,z:p[2]-p[3]*up*.85,ry:Math.atan2(q[0]-p[0],q[2]-p[2])*(1-up),rx:-up*1.35,k:.9},mpt(S.gp,'body')))}
  return grp3({k:S.h||1},F)}
 for(let i=0;i<9;i++){const a=i*.7+w,r=7-i*.2;add(sph3(Math.cos(a)*r,2.6+i*.15,Math.sin(a)*r-2,3.2,i%2?c:shade(c,10),{n:8,m:5}))}
 let y=4,z=2,x=0;for(let i=0;i<7;i++){add(sph3(x,y,z,3-i*.12,c,{n:8,m:5}));add(sph3(x,y-.4,z+1.6,1.8,bl,{n:6,m:4}));y+=3.6;z+=.6+Math.sin(w+i)*.3}
 add(sph3(0,y+1,z+1.6,3.8,c,{sz:1.4,n:10,m:6}));add(box3(-2.4,y-1.8,z+4,2.4,y+.4,z+9,c));add(box3(-2.2,y-3,z+4.4,2.2,y-1.8,z+8.6,shade(c,-30)));
 for(const d of[-1,1]){add(grp3({x:d*3.2,y:y+2,z:z+.6,rz:-d*.8},ext3([0,0,0,5,-3,6,-5,2],-.3,.3,S.fin||'#4ac8a8')));add(sph3(d*2.1,y+1.6,z+4.6,.8,S.eye||'#ffe040',{e:1,n:5,m:4}))}
 add(grp3({y:y+3,z:z-1},ext3([0,0,0,5,-5,3,-8,0],-.3,.3,S.fin||'#4ac8a8')));
 return grp3({k:S.h||1},F)}
/* the Web Queen: a woman's body on a great spider */
const drd3=(S,po)=>[].concat(spd3({h:S.h,c:S.c,lc:S.lc,mark:S.mark,eye:S.eye,gp:S.gp},po),grp3(S.gp&&mpt(S.gp,'body')?{k:S.h*.94,y:S.h*-2.6,z:S.h*2.6}:{k:S.h,y:9.6,z:3.2},hum3(Object.assign({},S.up,{noLegs:1,h:1,gp:S.gp&&S.gp+'u'}),{at:po.at})));
const NEMES=(HY,HR,c1,c2)=>[].concat(sph3(0,HY+1,-.6,HR*1.12,c1,{m:6}),...[0,1,2].map(i=>box3(-HR*1.16,HY+1.6-i*1.8,-HR*.9,HR*1.16,HY+2.4-i*1.8,HR*.4,c2)),...[-1,1].map(d=>box3(d*HR*.9-1.6,HY-7,-1,d*HR*.9+1.6,HY,2.4,c1)),box3(-.8,HY+HR*.8,HR*.6,.8,HY+HR*1.2+1.4,HR*1.05,'#e8c040'));
const FIRE3=(L,n,c)=>[].concat(...Array.from({length:n},(_,i)=>lat3((i-(n-1)/2)*2.4,L,-1-Math.abs(i-(n-1)/2)*.6,1.3,0,3+((i*7)%3)*1.4,4,c||'#ffa030',{e:1})));
Object.assign(MON3,{
 colossus:{h:2.1,bone:1,top:'#d8d4c0',bot:'#d8d4c0',boot:'#c8c4b0',arm:'#d8d4c0',head:'skull',skc:'#e8e4d0',eye:'#ff4030',eg:1,wp:'club',wc:'#e8e0c8'},
 brute:{h:2.15,th:1.55,head:'block',sk:'#3a2a24',top:'#3a2a24',bot:'#2a1a14',arm:'#4a3028',boot:'#2a1a14',eye:'#ffb030',eg:1,wp:'fist',hs:.85,
  body:(k,L,T0,T1)=>[box3(-5,T0+2,3*k,-3,T0+8,3*k+.4,'#ff6a10',1),box3(-2,T0+6,3*k,5,T0+7,3*k+.4,'#ff6a10',1),box3(2.6,T0+1,3*k,3.6,T0+6,3*k+.4,'#ff6a10',1),box3(-1,T1-3,3*k,1,T1,3*k+.4,'#ffb030',1)].flat(),
  extra:(k,L,T0,T1)=>grp3({y:T1-1,z:-2.4},FIRE3(0,5))},
 yeti:{h:2.05,th:1.5,sk:'#8ab0d0',top:'#eef2f6',bot:'#e8eef2',arm:'#eef2f6',boot:'#8ab0d0',eye:'#1a2a4a',hs:.95,belly:'#dfe8f0',wp:'fist',
  extra:(k,L,T0,T1,HY,HR)=>[sph3(0,HY+1.6,-1,HR*1.08,'#eef2f6',{m:6}),box3(-1.6,HY-3.6,HR*.84,-.8,HY-2.2,HR*.84+.6,'#f8f8f8'),box3(.8,HY-3.6,HR*.84,1.6,HY-2.2,HR*.84+.6,'#f8f8f8')].flat()},
 giantspider:{spider:1,h:1.55,c:'#2a1a1a',lc:'#1a1010',mark:'#c02020',ht:16},
 crabking:{crab:1,h:1.7,c:'#c84a2a',ht:14},
 sphinx:{quad:1,gh:[9.6,8],h:1.9,c:'#c8a868',lc:'#c8a868',leg:7,tail:12,ht:22,
  hd:L=>grp3({y:L+9,z:8},sph3(0,0,0,4.6,'#c89a6a'),NEMES(0,4.6,'#e8c040','#3a5ab0'),box3(-1.8,-.2,3.7,-.6,.8,4.4,'#202020'),box3(.6,-.2,3.7,1.8,.8,4.4,'#202020'),box3(-.7,-4.6,3.4,.7,-2.4,4.2,'#5a3a1a'))},
 darkhound:{quad:1,h:1.8,c:'#4a1a1a',lc:'#3a1010',paw:'#1a0808',leg:8,tail:12,ht:20,
  hd:L=>grp3({y:L+6,z:8.6},sph3(0,0,0,3.4,'#4a1a1a',{n:9,m:6}),box3(-1.8,-1.8,2,1.8,.6,7,'#3a1010'),box3(-1.4,-2.6,2.4,1.4,-1.8,6.6,'#1a0808'),sph3(-1.4,1,2.6,.7,'#ffb020',{e:1,n:5,m:4}),sph3(1.4,1,2.6,.7,'#ffb020',{e:1,n:5,m:4}),
   ...[-1,1].map(d=>grp3({x:d*2,y:2.2,z:-.6,rz:-d*.25},lat3(0,0,0,1.2,0,4,4,'#3a1010')))),ex:L=>grp3({y:L+7.6},FIRE3(0,5,'#ff8a20'))},
 rocgiant:{h:2.35,th:1.3,sk:'#e0d0c0',top:'#e8ecf4',bot:'#d0d8e4',arm:'#e8ecf4',boot:'#ffffff',belt:'#8a9ab8',beard:'#f8f8f8',hair:{s:3,c:'#f8f8f8'},eye:'#3a5a9a',wp:'fist',crown:0,
  extra:(k,L)=>[].concat(...[[-6,0,3],[0,-1,5],[6,0,3],[-3,0,-4],[4,0,-4],[0,1,0]].map(([x,y,z])=>sph3(x,y,z,4.2,'#f4f6fa',{n:8,m:5}))),hat:null},
 wyvern:{drg:1,two:1,h:1.6,c:'#5a7a2a',belly:'#c8d090',ws:13,ht:26},
 lich:{h:1.75,robe:'#3a1a5a',trim:'#a080d0',top:'#3a1a5a',arm:'#3a1a5a',head:'skull',skc:'#e8e4d0',eye:'#60f0ff',eg:1,crown:1,wp:'staff',orb:'#60f0ff',wc:'#2a1a3a',cape:'#2a0e40',
  off:(k,al)=>sph3(0,-al-1.6,1.4,1.6,'#a0ffb0',{e:1,n:7,m:5})},
 drake:{h:2,th:1.2,head:'drake',sk:'#b02a1a',top:'#5a1a10',bot:'#4a140c',arm:'#b02a1a',boot:'#2a0a06',horn:'#2a1a10',eye:'#ffd030',eg:1,wp:'bow',bowc:'#ffb040',
  body:(k,L,T0,T1)=>box3(-3.4,T0+2,3*k,3.4,T1-2,3*k+.4,'#e8a050'),extra:(k,L,T0,T1)=>[].concat(wing3('#7a1a10',T1+1,16,.3),tail3('#b02a1a',L,13))},
 frostq:{h:1.75,robe:'#6ab0e8',trim:'#f4fbff',top:'#8ac8f0',arm:'#8ac8f0',sk:'#d8ecf8',fem:1,hair:{s:3,c:'#f4f8ff'},eye:'#2a6ab0',wp:'staff',orb:'#e0f8ff',wc:'#c8e8ff',cape:'#a8d8f8',
  extra:(k,L,T0,T1,HY,HR)=>[].concat(...[-2,-1,0,1,2].map(i=>grp3({x:i*1.9,y:HY+HR*.6,z:-.4,rz:-i*.22},lat3(0,0,0,1.1,0,3.5+(2-Math.abs(i))*1.8,4,'#e0f8ff',{e:1})))),
  body:(k,L,T0,T1)=>lat3(0,T1-1.4,0,5.4,5.2,2,12,'#f4fbff')},
 webq:{drider:1,h:1.5,c:'#3a1a2a',lc:'#2a1020',mark:'#c03060',eye:'#ff40a0',ht:30,
  up:{sk:'#c8a0c8',top:'#5a1a3a',arm:'#5a1a3a',fem:1,hair:{s:3,c:'#1a0a14'},crown:1,eye:'#ff40a0',eg:1,wp:'bow',bowc:'#5a1a3a'}},
 serpent:{serp:1,h:2.1,c:'#1a7a6a',fin:'#4ac8a8',ht:36},
 pharaoh:{h:1.85,robe:'#f0e8d0',trim:'#e8c040',top:'#f0e8d0',arm:'#c89a6a',sk:'#c89a6a',eye:'#202020',wp:'staff',orb:'#40e0ff',wc:'#e8c040',
  body:(k,L,T0,T1)=>[lat3(0,T1-2,0,6,5.6,2.6,12,'#3a5ab0'),lat3(0,T1-.4,0,5.6,5.4,1,12,'#e8c040')].flat(),extra:(k,L,T0,T1,HY,HR)=>NEMES(HY,HR,'#e8c040','#3a5ab0'),hem:(k,L)=>box3(-1.2,1.4,5.6*k,1.2,L+4,6.8*k,'#e8c040')},
 dknight:{h:2.05,th:1.25,sk:'#2a2a3a',top:'#1a1a2a',bot:'#14141e',arm:'#22222e',boot:'#0a0a12',helm:{c:'#2a2a3a',boss:1,g:'#6a2aa0'},eye:'#c060ff',eg:1,wp:'gsword',wc:'#5a4a8a',gc:'#6a2aa0',cape:'#3a1060',
  off:(k,al)=>grp3({x:-2.4,y:-al+3,rz:Math.PI/2},lat3(0,0,0,6,6,1.3,10,'#22222e'),lat3(0,1.3,0,2.6,2,.8,8,'#6a2aa0')),body:(k,L,T0,T1)=>[box3(-7.4,T1-2.4,-3.6,-3,T1+1,3.6,'#2a2a3a'),box3(3,T1-2.4,-3.6,7.4,T1+1,3.6,'#2a2a3a')].flat()},
 stormg:{h:2.5,th:1.3,sk:'#8a9ac8',top:'#4a5a9a',bot:'#3a4a7a',arm:'#4a5a9a',boot:'#2a3a5a',belt:'#e8e040',beard:'#c8c8d0',hair:{s:3,c:'#c8c8d0'},eye:'#ffe840',eg:1,crown:1,wp:'bow',bowc:'#e8e8f0',cape:'#2a3a6a'},
 dragon:{drg:1,h:3.5,c:'#8a1010',belly:'#d8903a',ws:15,spikes:'#ffb030',sg:1,eye:'#ffe040',ht:30}});
/* the summoned spirits, in their FOLS order: warrior, archer, mage, guardian, cleric, beast */
const FOL3=[
 {h:.8,sk:'#dfe6f2',top:'#c8d0e0',bot:'#aab4c8',boot:'#8a92a8',arm:'#c8d0e0',eye:'#ffffff',eg:1,helm:{c:'#8a92a8'},wp:'sword',wc:'#e8f0ff',noNose:1},
 {h:.8,sk:'#d0f4c8',top:'#8ae080',bot:'#6ac060',boot:'#3a7a3a',arm:'#8ae080',eye:'#ffffff',eg:1,hood:'#3a7a3a',wp:'bow',bowc:'#e8d8a0',noNose:1},
 {h:.8,robe:'#8ab0ff',trim:'#cfe0ff',top:'#8ab0ff',arm:'#8ab0ff',sk:'#dce8ff',eye:'#ffffff',eg:1,hat:{c:'#3a4ab8'},wp:'staff',orb:'#cfe0ff',wc:'#8b5a2b',noNose:1},
 {h:.92,th:1.2,sk:'#f4e8c0',top:'#e0c060',bot:'#c0a040',boot:'#8a6a20',arm:'#e0c060',eye:'#ffffff',eg:1,helm:{c:'#b08a30',boss:1,g:'#f0d060'},wp:'sword',wc:'#fff4d0',noNose:1,
  off:(k,al)=>grp3({x:-2.4,y:-al+3,rz:Math.PI/2},lat3(0,0,0,5.6,5.6,1.2,10,'#b08a30'),lat3(0,1.2,0,2.4,1.8,.8,8,'#f0d060'))},
 {h:.82,robe:'#e8e0b0',trim:'#e8c040',top:'#f4f0c0',arm:'#f4f0c0',sk:'#fff8e0',eye:'#ffffff',eg:1,hair:{s:3,c:'#f8f0d0'},wp:null,noNose:1,
  body:(k,L,T0,T1)=>[box3(-.6,T0+2,3*k,.6,T1-1,3*k+.5,'#e8c040'),box3(-2.4,T1-4.6,3*k,2.4,T1-3.4,3*k+.5,'#e8c040')].flat(),extra:(k,L,T0,T1,HY,HR)=>lat3(0,HY+HR+2.4,0,4,4,.8,12,'#fff4a0',{e:1})},
 {quad:1,h:1.1,c:'#c06030',lc:'#7a3a18',leg:7,tail:9,
  hd:L=>grp3({y:L+6,z:8},sph3(0,0,0,3.2,'#c06030',{n:9,m:6}),box3(-1.5,-1.6,2,1.5,.4,6.4,'#c06030'),box3(-.6,-.4,6,.6,.6,6.8,'#2a1a10'),sph3(-1.3,1,2.4,.6,'#fff6a0',{e:1,n:5,m:4}),sph3(1.3,1,2.4,.6,'#fff6a0',{e:1,n:5,m:4}),
   ...[-1,1].map(d=>grp3({x:d*1.8,y:2.2,z:-.4,rz:-d*.2},lat3(0,0,0,1.1,0,3.6,4,'#c06030'))))}];
function drawFol3(f){const d=FOLS[f.k],S=FOL3[f.k];if(!S){drawFol(f);return}let tr=TR3['f'+f.id];if(!tr||Math.abs(tr.x-f.x)+Math.abs(tr.y-f.y)>80)tr=TR3['f'+f.id]={x:f.x,y:f.y,wk:0,mv:0,yw:0};
 const dx=f.x-tr.x,dy=f.y-tr.y,m=Math.hypot(dx,dy);tr.mv=m>.05?.25:Math.max(0,tr.mv-.016);tr.wk+=m*.22;tr.x=f.x;tr.y=f.y;
 if(f.sw>0)tr.yw=yaw3(Math.cos(f.sa),Math.sin(f.sa));else if(m>.05)tr.yw=yaw3(dx,dy);
 G3();ctx.globalAlpha=.16+.06*Math.sin(f.wob*.7);ctx.fillStyle=d.col;ctx.beginPath();ctx.arc(f.x,f.y,d.role==='tank'?20:16,0,7);ctx.fill();ctx.globalAlpha=1; /* its glow, on the ground */
 U3(f.x,f.y);sh3(f.x,f.y,7);ctx.globalAlpha=.9;const w=S.quad||S.mk?null:wpFig(S,wpM('f'+f.id,Math.max(0,d.cd-f.cd),f.cd,f.sw>-.6),fr3(tr.mv>0,tr.wk));const ma=S.mk?f.sw>0?4:Math.floor(f.wob*(S.rt||.45))%4:0;if(S.mk)nfAura(f,d);m3('fol:'+f.k+(w?w.k:'')+(S.mk?'m'+ma:''),w?po=>hum3(w.S,po):S.mk?()=>grp3({k:S.h},S.mk(ma)):po=>S.quad?qd3(S,po):hum3(S,po),f.x,f.y,tr.yw,w||S.mk?8:f.sw>0?9:fr3(tr.mv>0,tr.wk),f.flash>0);ctx.globalAlpha=1;
 if(f.hp<f.max){U1(f.x,f.y);ctx.fillStyle='#c00';ctx.fillRect(f.x-12,f.y-50,24,3);ctx.fillStyle='#40d0a0';ctx.fillRect(f.x-12,f.y-50,24*f.hp/f.max,3)}}
