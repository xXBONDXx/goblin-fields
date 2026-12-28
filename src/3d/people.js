/* the NPC Builder's detailed face (2026-12-12, the owner: "nose sliders for length, curve, hook, girth and positioning, all body
   parts the same way"). Only used when a look has one of these settings (FACEK), so every face without them stays as it was.
   Eyes: es size, ew spacing, eyy height, eh squint, er tilt, ewh whites (1 or a colour). Brows: brow colour, brt thickness,
   bra angle (+ cross, - worried), bry height, brl length. Nose: nsz size, nl length, nw girth, nh height, ny up/down, nc curve
   (+ roman, - scooped), nk hook (+ down, - up), nt tip. Mouth: mw width, mt thickness, my up/down, ms smile (- frown). Ears:
   ears kind, eas size, eay height, eaa angle. Jaw: jw width, chin (+ out, - in). Cheeks: blush colour */
const FACEK=['ew','eyy','eh','er','ewh','brt','bra','bry','brl','nl','nw','nh','ny','nc','nk','nt','mw','mt','my','ms','eas','eay','eaa','jw','chin','blush'];
function face3(S,HY,HR,hs,sk,ey,eg){const F=[],add=a=>{for(const f of a)F.push(f)},z=HR*.86,es=S.es||1;
 const ew=S.ew||1,eyy=S.eyy||0,eh=S.eh||1,er=S.er||0,hw=.75*hs*es,hh=.8*es*eh;
 for(const d of[-1,1]){const P=S.ewh?[box3(-hw*1.45,-hh*1.05,-.1,hw*1.45,hh*1.05,.45,S.ewh===1?'#f4f0e8':S.ewh),box3(-hw*.7,-hh,.45,hw*.7,hh,.85,ey,eg)]:[box3(-hw,-hh,0,hw,hh,.8,ey,eg)];
  add(grp3({x:d*1.85*hs*ew,y:HY+.2+eyy,z,rz:d*er},...P))}
 if(S.brow){const t=S.brt||1,a=S.bra||0,by=S.bry||0,bl=S.brl||1;for(const d of[-1,1])add(grp3({x:d*1.85*hs*ew,y:HY+1.9+.8*(es*eh-1)+eyy+by,z:z+.3,rz:d*a},box3(-.95*hs*bl,-.4*t,-.4,.95*hs*bl,.4*t,.4,S.brow)))}
 if(S.ears){const s=S.eas||1,yy=S.eay||0,aa=S.eaa||0;for(const d of[-1,1])add(S.ears==='elf'?grp3({x:d*HR*.9,y:HY-.2+yy,z:-.4,rz:-d*(1.05+aa)},lat3(0,0,0,1.5*hs*s,0,6.5*hs*s,4,sk,{sz:.45})):grp3({x:d*HR*.95,y:HY-.4+yy,z:-.3,rz:-d*aa},sph3(0,0,0,(S.ears==='big'?2.2:1.4)*hs*s,sk,{sx:.55,n:7,m:5})))}
 const jw=S.jw||1,ch=S.chin||0,jy=HY-HR*.55,jr=HR*.78,jz=ch*.9,jfr=y=>{const d=(y-jy)/(jr*.6);return S.jw||S.chin?jz+jr*Math.sqrt(Math.max(0,1-d*d)):0}; /* a rounded jaw: jw wider, chin juts */
 if(S.jw||S.chin)add(sph3(0,jy,jz,jr,sk,{sx:jw,sy:.6,n:10,m:6}));
 if(!S.noNose){const ns=S.nsz||1,nl=S.nl||1,nw=S.nw||1,nh=S.nh||1,ny=S.ny||0,nc=S.nc||0,nk=S.nk||0,nt=S.nt||0,c=shade(sk,-14);
  const y0=HY-.3+ny,z0=z+.15,y2=HY-.3-2.1*ns*nh+ny-nk*.5*ns,z2=z+.3+1.2*ns*nl-Math.abs(nk)*.2*ns,ym=(y0+y2)/2+nk*.25*ns,zm=(z0+z2)/2+nc*.7*ns,w=.7*ns*nw;
  const seg=(ya,za,yb,zb,w0)=>{const dy=yb-ya,dz=zb-za,Ln=Math.sqrt(dy*dy+dz*dz)||.01;return grp3({y:ya,z:za,rx:Math.atan2(-dz,-dy)},box3(-w0,-Ln-.2,-.45*ns,w0,.2,.45*ns,c))};
  add(seg(y0,z0,ym,zm,w*.72));add(seg(ym,zm,y2,z2,w));add(box3(-w*.95,y2-.3*ns,z+.1,w*.95,y2+.45*ns,z2-.15,c)); /* bridge, tip, and under the tip */
  if(nt>0)add(sph3(0,y2+.15*ns,z2-.15,.7*ns*nw*nt,c,{n:7,m:5}))}
 {const mw=S.mw||1,mt=S.mt||1,ms=S.ms||0,lc=S.lip||(S.fem?'#c0505a':shade(sk,-45)),cy=HY-3.5+(S.my||0),th=.3*mt,zo=Math.max(0,jfr(cy)-z+.25);
  if(!ms)add(box3(-1.6*mw,cy-th,z-.2+zo,1.6*mw,cy+th,z+.5+zo,lc));
  else{add(box3(-.6*mw,cy-th,z-.2+zo,.6*mw,cy+th,z+.5+zo,lc));for(const d of[-1,1])add(grp3({x:d*.55*mw,y:cy,rz:d*ms*.6},box3(d>0?0:-1.05*mw,-th,z-.2+zo,d>0?1.05*mw:0,th,z+.5+zo,lc)))}}
 if(S.blush)for(const d of[-1,1])add(box3(d*2.6*hs-.8,HY-2.1,HR*.76,d*2.6*hs+.8,HY-1.3,HR*.76+.5,S.blush));
 return F}
/* beards: bst 0 pointed, 1 full, 2 goatee, 3 mutton chops, 4 braided, 5 short; bl length, bdw width */
function beard3(S,HY,HR,hs){const c=S.beard,bl=S.bl||1,bw=S.bdw||1,st=S.bst||0;
 if(st===1)return [].concat(box3(-HR*.78*bw,HY-3.2-5*hs*bl,HR*.1,HR*.78*bw,HY-1.4,HR*.92,c),box3(-HR*.92*bw,HY-2.8,-HR*.35,HR*.92*bw,HY+.6,HR*.5,c));
 if(st===2)return grp3({y:HY-3.6,z:HR*.84,rx:Math.PI},lat3(0,0,0,1.5*hs*bw,0,4*hs*bl,6,c,{sz:.6}));
 if(st===3)return [].concat(...[-1,1].map(d=>box3(d*HR*.62-1.3*bw,HY-2.4-1.4*bl,HR*.25,d*HR*.62+1.3*bw,HY+.8,HR*.86,c)));
 if(st===4)return [].concat(grp3({y:HY-3,z:HR*.72,rx:Math.PI},lat3(0,0,0,3.6*hs*bw,0,5*hs*bl,8,c,{sz:.5})),...[-1,1].map(d=>box3(d*1.5-.55,HY-4-8*hs*bl,HR*.62,d*1.5+.55,HY-4,HR*.62+1.1,c)),...[-1,1].map(d=>box3(d*1.5-.8,HY-4-8*hs*bl-.6,HR*.6,d*1.5+.8,HY-4-8*hs*bl+.3,HR*.62+1.3,'#e8c040')));
 if(st===5)return box3(-HR*.55*bw,HY-3.4-1.4*bl,HR*.55,HR*.55*bw,HY-2.4,HR*.94,c);
 return grp3({y:HY-3,z:HR*.72,rx:Math.PI},lat3(0,0,0,3.6*hs*bw,0,7*hs*bl,8,c,{sz:.5}))}
/* ---- people: one builder for every two-legged figure. S: the look; po: the pose ----
   sizes are in world pixels for a figure of normal size (k scales it): legs to 12, body to 22, head at about 27 */
function hum3(S,po){const F=[],sw=po.w==null?0:Math.sin(po.w)*.55,at=po.at?1:0,k=S.th||1,sk=S.sk||'#e8c0a0',top=S.top||'#8a5a34',bot=S.bot||top,bt=S.boot||'#3a2614',arm=S.arm||top;
 const L=12*(S.lg||1),T0=L-1,T1=L+10*(S.tl||1),hs=S.hs||1,HR=5.4*hs,HY=T1+4.4*hs+(S.neck||0),sx=S.fem?.92:1;
 const G=q=>S.gp?mpt(S.gp,q):null; /* a creature sculpted in Godot (S.gp): its parts instead of the shapes below (models.js) */
 /* the NPC Builder's body controls (2026-12-12): shoulders (shw), hips (hip), chest depth (dep), arm and leg thickness (ath, lth).
    All default to 1, so a look without them is drawn exactly as before */
 const shw=S.shw||1,hip=S.hip||1,dep=S.dep||1,ath=S.ath||1,lth=S.lth||1,hnd=S.hnd||1,ft=S.ft||1,fw=(1+ft)/2,stn=S.stn||1; /* hnd hands, ft feet, stn stance */
 const add=a=>{for(const f of a)F.push(f)},J=S.J||null,wk=po.w!=null&&!J,ph=po.w!=null?po.w:J&&J.wk!=null?J.wk:null; /* ph: where in their stride, also under a weapon's move */ /* J: a pose for every joint (joints.js) */
 /* each leg [hip, knee]: posed, walking (the knee bends as the leg comes through), or straight */
 const lgA=d=>J&&J.lg?J.lg[d<0?0:1]:wk?[-Math.sin(po.w)*d*.5,.12+.75*Math.max(0,Math.cos(po.w)*d)]:[0,0],lgY=S.noLegs||S.robe?0:Math.min(...[-1,1].map(d=>{const [h,n]=lgA(d);return L-L/2*(Math.cos(h)+Math.cos(h+n))}));
 /* legs, or a robe */
 if(S.noLegs){}
 else if(G('robe')){const s=ph==null?0:Math.sin(ph);add(G('robe').map(f=>({...f,p:f.p.map(([x,y,z])=>{const t=Math.max(0,1-y/(L+5)),g=Math.max(-1,Math.min(1,x/(4*k)))*s;return ph==null?[x,y,z]:[x*(1+.05*t*Math.abs(s)),y+2.3*t,z+t*(g*3.4*k+(z>0?.8:-.8)*Math.abs(s))]})})));
  if(ph!=null)for(const d of[-1,1]){const z=d*s*6.6*k,up=1.7*Math.max(0,Math.cos(ph)*d);add(box3(d*2.8*k-1.9*k,up,z-2.4*k,d*2.8*k+1.9*k,up+2.6,z+3.4*k,bt))}}
 else if(G('leg')){for(const d of[-1,1]){const [h,n]=lgA(d),j=mjt(S.gp,'leg',-L/2);add(grp3({x:d*(S.bone?2.3:2.5)*k*hip*stn,y:L,rx:h},bend3(d<0?mptL(S.gp,'leg'):G('leg'),-L/2,n,j[0],j[1])))}}
 else if(S.robe){const R0=[].concat(lat3(0,0,0,7.2*k*hip,4.4*k,L+5,12,S.robe),S.trim?lat3(0,0,0,7.35*k*hip,7.3*k*hip,1.4,12,S.trim):[],S.hem?S.hem(k,L):[]);
  if(ph==null)add(R0);else{const s=Math.sin(ph); /* it2 (2026-12-15): you can see the legs walk in a robe: each knee pushes its side of the skirt out, the hem lifts a little, and the boots step out under it */
   add(R0.map(f=>({...f,p:f.p.map(([x,y,z])=>{const t=Math.max(0,1-y/(L+5)),g=Math.max(-1,Math.min(1,x/(4*k)))*s;return [x*(1+.05*t*Math.abs(s)),y+2.3*t,z+t*(g*3.4*k+(z>0?.8:-.8)*Math.abs(s))]})})));
   for(const d of[-1,1]){const z=d*s*6.6*k,up=1.7*Math.max(0,Math.cos(ph)*d);add(box3(d*2.8*k-1.9*k,up,z-2.4*k,d*2.8*k+1.9*k,up+2.6,z+3.4*k,bt))}}}
 else if(S.bone){for(const d of[-1,1]){const [h,n]=lgA(d);add(grp3({x:d*2.3*k,y:L,rx:h},bend3([].concat(box3(-.65,-L+1.8,-.65,.65,0,.65,bot),sph3(0,-L/2,0,1.1,bot,{n:6,m:4}),box3(-1.3,-L,-1.4,1.3,-L+1.8,2.4,bt)),-L/2,n,1.1,bot)))}}
 else for(const d of[-1,1]){const [h,n]=lgA(d);add(grp3({x:d*2.5*k*hip*stn,y:L,rx:h},bend3([].concat(box3(-1.75*k*lth,-L+3,-1.9*k*lth,1.75*k*lth,0,1.9*k*lth,bot),box3(-2*k*lth*fw,-L,-2.3*k*lth,2*k*lth*fw,-L+3,3*k*lth*ft,bt),S.legx?S.legx(k,L,d):[]),-L/2,n,1.85*k*lth,bot)))}
 const FL=F.length; /* everything from here leans with hun (a hunch) */
 /* body */
 const gb=G('body');if(gb)add(gb);
 else if(S.bone){add(box3(-3.6,T0,-1.8,3.6,T0+2.4,1.8,top));add(box3(-.8,T0+2.4,-.8,.8,T1,.8,top));for(let i=0;i<4;i++)add(box3(-4.4+i*.2,T0+4+i*2.2,-2.1,4.4-i*.2,T0+5.1+i*2.2,2.1,top));add(box3(-5.2,T1-1.6,-1.4,5.2,T1,1.4,top))}
 else if(S.robe)add(lat3(0,L+4,0,4.6*k*hip,4.2*k*shw,T1-L-4,10,top));
 else{add(shw!==1||hip!==1?tap3(5.6*k*sx*hip,5.6*k*sx*shw,T0,T1,3*k*dep,top):box3(-5.6*k*sx,T0,-3*k*dep,5.6*k*sx,T1,3*k*dep,top));if(S.belly){const by=S.bys||1;add(sph3(0,T0+4,2.2*k*dep+(by-1)*2.4*k,4.2*k*by,S.belly,{sz:.6,n:8,m:5}))}}
 if(S.belt&&!gb)add(box3(-5.8*k*sx*hip,T0+.4,-3.2*k*dep,5.8*k*sx*hip,T0+2.6,3.2*k*dep,S.belt));
 if(S.body&&!gb)add(shw!==1||hip!==1||dep!==1?fitB(S.body(k,L,T0,T1),T0,T1,hip*sx,shw*sx,dep):S.body(k,L,T0,T1)); /* aprons, belts... follow the body's shape */
 /* arms: they swing as you walk; the weapon arm comes forward to attack */
 const al=9*(S.al||1),AX=(S.bone?5.6:6.9*k*sx*shw),aw=S.bone?.7:1.7*k*ath,hand=sph3(0,-al-1,0,S.bone?1.2:1.9*k*ath*hnd,S.bone?top:S.glove||sk,{n:8,m:5});
 const wp=S.wp,ranged=wp==='bow',staff=wp==='staff'||wp==='wand'||wp==='xbow'||wp==='tome'||wp==='globe'||wp==='scystaff'||wp==='sceptre';
 const pk=po.pk?1:0,lrx=pk?-.75:ranged?-1.35:S.lax!=null?S.lax:sw*.8,rrx=pk?-.75:at?(staff?-1.2:ranged?-1.35:-1.7):ranged?-1.35:staff?-.45:S.rax!=null?S.rax:-sw*.8;
 const gA=G('arm')&&[mptL(S.gp,'arm'),G('arm')],gj=gA&&mjt(S.gp,'arm',-al/2),armH=d=>gA?gA[d>0?1:0]:armB().concat(hand),gO=G('off'); /* armH: an arm and its hand */
 const armB=()=>S.wrx?[].concat(box3(-aw,-al,-aw,aw,0,aw,arm),S.wrx(al,aw)):S.cuff?[].concat(box3(-aw,-al,-aw,aw,0,aw,arm),box3(-aw*1.22,-al-.1,-aw*1.22,aw*1.22,-al+2,aw*1.22,S.cuff)):box3(-aw,-al,-aw,aw,0,aw,arm);
 const er=gj?gj[0]:(S.bone?1:1.75)*k*ath,ac=gj?gj[1]:arm,eb=wk?-.42:-.16; /* the elbow: a little bent, more when walking */
 if(J&&J.o){ /* both hands on a tool */
  const jy=J.s1?T1-21:0,jx=J.s1?AX/6.9:1,jz=J.s1?3*(k-1):0,jp=q=>[q[0]*jx,q[1]+jy,q[2]+jz],Jo=jp(J.o); /* s1: at this body's own shoulders (weapon-moves.js) */
  const ca=Math.cos(J.a),sa=Math.sin(J.a),D=[sa*Math.sin(J.b),ca,sa*Math.cos(J.b)],half=(al+1)/2;
  for(const d of[1,-1]){const gr=J.g[d>0?0:1],s=[d*AX,T1-1.2,0],h=Array.isArray(gr)?J.bow&&d<0?Jo:jp(gr):gr==null?[d*(AX+1),T1-al*.9,2]:Jo.map((v,i)=>v+D[i]*gr),R=reach3(s,h,half,d*.55);const pl=J.pole;if(pl)R.out=pole3(R,d*pl[0],pl[1],pl[2]);const F0=armH(d).map(f=>({...f,p:f.p.map(([x,y,z])=>[x,y*R.st,z])}));
   add(grp3({x:s[0],y:s[1],z:s[2],rx:R.p,ry:R.q},grp3({ry:R.out},grp3({rx:-R.e/2},bend3(F0,-half*R.st,R.e,er,ac,S.off&&d<0&&typeof gr!=='number'&&!J.bow?gO||S.off(k,al):[])))))}
  if(J.bow)add(grp3({x:Jo[0],y:Jo[1],z:Jo[2],rx:J.a,ry:J.b},bwK(S.gm?bowJ(S.bowc,J.bw[0],J.bw[1]).concat(gemFig(S)):bowJ(S.bowc||'#8a5a2a',J.bw[0],J.bw[1]),S.bz,1)));else if(wp)add(grp3({x:Jo[0],y:Jo[1],z:Jo[2],rx:J.a,ry:J.b},grp3({ry:J.r||0},wpn3(Object.assign({},S,{tr:0}),-1,0).concat(gemHand(Object.assign({},S,{tr:0}),-1,0)))))}
 else{
 add(grp3({x:-AX,y:T1-.5,rx:lrx,rz:-.12-(S.wide||0)},bend3(armH(-1),-al/2,ranged||S.off||pk?0:eb,er,ac,[].concat(S.off?gO||S.off(k,al):[],ranged?bwK(bow3(al,S.bowc||'#8a5a2a').concat(S.gm?grp3({y:-al-1,rx:Math.PI/2},gemFig(S)):[]),S.bz,2):[]))));
 add(S.ray!=null?grp3({x:AX,y:T1-.5,ry:S.ray},grp3({rx:rrx,rz:.12+(S.wide||0)},armH(1),wp&&!ranged?wpn3(S,al,at).concat(gemHand(S,al,at)):[])):grp3({x:AX,y:T1-.5,rx:rrx,rz:.12+(S.wide||0)},bend3(armH(1),-al/2,at||ranged||pk?0:eb,er,ac,wp&&!ranged?wpn3(S,al,at).concat(gemHand(S,al,at)):[])))} /* ray: the arm sweeps round (a melee swing) */
 /* head (from here to the crown it can be stretched: hw wider, hh taller) */
 const gh=G('head'),F0=F.length;if(gh)add(grp3({y:HY},gh));else{
 if(S.nkw)add(lat3(0,T1-.5,0,1.6*k*S.nkw,1.6*k*S.nkw,HY-HR*.55-T1+.5,8,sk)); /* a visible neck */
 const hd=S.head||'hum',ey=S.eye||'#2a1a10',eg=!!S.eg;
 const skc=S.skc||top;if(hd==='skull'){add(sph3(0,HY,.3,HR*.82,skc,{n:9,m:6}));add(box3(-2.4,HY-3.8,1,2.4,HY-2.2,3.9,skc));add(box3(-2.7,HY-.4,3.5,-.7,HY+1.6,4.5,'#101010'));add(box3(.7,HY-.4,3.5,2.7,HY+1.6,4.5,'#101010'));
  add(box3(-2.1,HY+.2,4.3,-1.3,HY+1,4.7,ey,eg));add(box3(1.3,HY+.2,4.3,2.1,HY+1,4.7,ey,eg));add(box3(-.5,HY-1.8,3.9,.5,HY-.8,4.5,'#202020'))}
 else if(hd==='void'){add(sph3(0,HY,0,HR*.92,S.face||'#0a0410',{n:9,m:6}));add(sph3(-1.7,HY+.4,HR*.78,.9,ey,{e:1,n:6,m:4}));add(sph3(1.7,HY+.4,HR*.78,.9,ey,{e:1,n:6,m:4}))}
 else if(hd==='block'){add(box3(-HR*.8,HY-HR*.7,-HR*.8,HR*.8,HY+HR*.7,HR*.8,sk));add(box3(-3,HY,HR*.8,-1,HY+1.4,HR*.8+.5,ey,eg));add(box3(1,HY,HR*.8,3,HY+1.4,HR*.8+.5,ey,eg))}
 else if(hd==='jackal'){add(sph3(0,HY,0,HR*.9,sk,{n:9,m:6}));add(grp3({y:HY-1.2,z:HR*.6,rx:Math.PI/2},lat3(0,0,0,2.2,1,6,6,sk)));for(const d of[-1,1])add(grp3({x:d*2.6,y:HY+HR*.6,z:-.5,rz:-d*.2},lat3(0,0,0,1.8,0,8,4,sk,{sz:.5})));
  add(box3(-2.4,HY+.6,HR*.75,-1,HY+1.4,HR*.75+.6,ey,eg));add(box3(1,HY+.6,HR*.75,2.4,HY+1.4,HR*.75+.6,ey,eg))}
 else if(hd==='pig'){add(sph3(0,HY,.3,HR,sk,{sy:.92,n:9,m:6}));const ze=HR*.78+2.6; /* it2 (2026-12-08): orcs have pig heads: a flat snout, tusks, small ears */
  add(grp3({y:HY-1.2,z:HR*.78,rx:Math.PI/2},lat3(0,0,0,2.5*hs,2.3*hs,2.6,8,S.snout||shade(sk,-12))));add(box3(-1.3*hs,HY-1.9,ze,-.5*hs,HY-.7,ze+.3,'#5a2a2a'));add(box3(.5*hs,HY-1.9,ze,1.3*hs,HY-.7,ze+.3,'#5a2a2a'));
  for(const d of[-1,1]){add(grp3({x:d*HR*.62,y:HY+HR*.72,z:.6,rx:.7,rz:-d*.45},lat3(0,0,0,1.7*hs,0,3.6*hs,4,sk,{sz:.45})));add(box3(d*2.6*hs-.35,HY-3.4,ze-1.6,d*2.6*hs+.35,HY-1.2,ze-1.1,'#f0ecd8'))}
  add(box3(-2.6*hs,HY+.9,HR*.8,-1.2*hs,HY+2,HR*.8+.8,ey,eg));add(box3(1.2*hs,HY+.9,HR*.8,2.6*hs,HY+2,HR*.8+.8,ey,eg))}
 else if(hd==='drake'){add(sph3(0,HY,0,HR*.9,sk,{n:9,m:6}));add(box3(-2.2,HY-2.6,HR*.5,2.2,HY+.2,HR*.5+4.2,sk));for(const d of[-1,1])add(grp3({x:d*2.6,y:HY+HR*.5,z:-1,rx:-.6,rz:-d*.3},lat3(0,0,0,1.3,0,6,5,S.horn||'#e8d0a0')));
  add(box3(-2.8,HY+.3,HR*.62,-1.2,HY+1.5,HR*.62+.8,ey,eg));add(box3(1.2,HY+.3,HR*.62,2.8,HY+1.5,HR*.62+.8,ey,eg))}
 else{const gob=hd==='gob';add(sph3(0,HY,gob?.5:0,HR,sk,{sy:gob?.9:1}));
  if(gob){for(const d of[-1,1])add(grp3({x:d*HR*.86,y:HY+1,rz:-d*1.35},lat3(0,0,0,1.9*hs,0,(S.earl||8)*hs,4,S.earc||sk,{sz:.45})));add(grp3({y:HY-.7,z:HR*.92,rx:Math.PI/2},lat3(0,0,0,1.1*hs,0,3.4*hs,5,S.nose||shade(sk,-20))));
   add(box3(-3*hs,HY+.5,HR*.8,-1*hs,HY+2.3,HR*.8+1,ey,eg));add(box3(1*hs,HY+.5,HR*.8,3*hs,HY+2.3,HR*.8+1,ey,eg));add(box3(-2.3*hs,HY+.7,HR*.8+.9,-1.6*hs,HY+1.9,HR*.8+1.2,'#201000'));add(box3(1.6*hs,HY+.7,HR*.8+.9,2.3*hs,HY+1.9,HR*.8+1.2,'#201000'));
   add(box3(-2.4*hs,HY-3.2,HR*.8,2.4*hs,HY-2.5,HR*.8+.7,'#2a1a10'));add(box3(-1.6*hs,HY-2.6,HR*.8+.2,-.9*hs,HY-1.7,HR*.8+.7,'#f0f0e0'));add(box3(.9*hs,HY-2.6,HR*.8+.2,1.6*hs,HY-1.7,HR*.8+.7,'#f0f0e0'))}
  else if(FACEK.some(q=>S[q]!=null))add(face3(S,HY,HR,hs,sk,ey,eg)); /* the detailed face (NPC Builder) */
  else{const z=HR*.86,es=S.es||1,ns=S.nsz||1;if(es===1){add(box3(-2.6*hs,HY-.6,z,-1.1*hs,HY+1,z+.8,ey,eg));add(box3(1.1*hs,HY-.6,z,2.6*hs,HY+1,z+.8,ey,eg))}
    else for(const d of[-1,1])add(box3(d*1.85*hs-.75*hs*es,HY+.2-.8*es,z,d*1.85*hs+.75*hs*es,HY+.2+.8*es,z+.8,ey,eg)); /* es: eye size */
   if(S.brow)for(const d of[-1,1])add(box3(d*1.85*hs-.95*hs,HY+1.5+.8*(es-1),z-.1,d*1.85*hs+.95*hs,HY+2.3+.8*(es-1),z+.7,S.brow)); /* eyebrows */
   if(S.ears)for(const d of[-1,1])add(S.ears==='elf'?grp3({x:d*HR*.9,y:HY-.2,z:-.4,rz:-d*1.05},lat3(0,0,0,1.5*hs,0,6.5*hs,4,sk,{sz:.45})):sph3(d*HR*.95,HY-.4,-.3,(S.ears==='big'?2.2:1.4)*hs,sk,{sx:.55,n:7,m:5})); /* ears: round, big or elf */
   if(!S.noNose)add(ns===1?box3(-.7,HY-2.4,z+.3,.7,HY-.4,z+1.4,shade(sk,-14)):box3(-.7*ns,HY-1.4-1*ns,z+.3,.7*ns,HY-1.4+1*ns,z+.3+1.1*ns,shade(sk,-14)));if(!S.noMouth)add(box3(-1.6,HY-3.8,z-.2,1.6,HY-3.2,z+.5,S.lip||(S.fem?'#c0505a':shade(sk,-45))))}}
 if(S.beard)add(S.bst!=null||S.bdw?beard3(S,HY,HR,hs):grp3({y:HY-3,z:HR*.72,rx:Math.PI},lat3(0,0,0,3.6*hs,0,7*hs*(S.bl||1),8,S.beard,{sz:.5})));
 if(S.hair){const a=F.length;add(hair3(S.hair,HY,HR,S.fem));if(S.hv&&S.hv!==1)for(let i=a;i<F.length;i++)F[i]={p:F[i].p.map(([x,y,z])=>[x*S.hv,HY+(y-HY)*S.hv,z*S.hv]),c:F[i].c,e:F[i].e}} /* hv: hair volume */
 if(S.hood)add(sph3(0,HY+.6,-.9,HR*1.08,S.hood,{m:6}));
 /* hats sit a little higher and bigger, and the head and hair end at the brim inside them, so nothing pokes through (it2, 2026-12-15) */
 const under=yb=>{for(let i=F.length-1;i>=F0;i--){const p=F[i].p;if(p.every(q=>q[1]>=yb(q[2])))F.splice(i,1);else if(p.some(q=>q[1]>yb(q[2])))F[i]={...F[i],p:p.map(([x,y,z])=>[x,Math.min(y,yb(z)),z])}}};
 if(S.hcut&&!gb){const y=HY+HR*CSBR+.35;under(()=>y)} /* a costume's hat (ui/costume-shop.js): head and hair end at its brim */
 if(S.ahat){const a=HR*1.1,y=HY+HR*(S.ahat.k==='robin'?.2:.1),yr=y+a*.2;under(S.ahat.k==='robin'?z=>yr+.3+.12*z:()=>y+a*.42);add(ahat3(S.ahat,y,a))} /* an archer's hat or helmet */
 if(S.helm){if(S.helm.vis){const r2=(HR*1.17-.05)*(HR*1.17-.05);for(let i=F.length-1;i>=0;i--)if(F[i].p.every(([x,y,z])=>y>HY-5.9&&y<HY+6&&x*x+z*z<r2))F.splice(i,1)} /* nothing of the head inside a melee helm: it can't poke through */add(helm3(S.helm,HY,HR))}
 if(S.hat){const y=HY+HR*.56;under(()=>y+.4);add(lat3(0,y,0,HR*1.85,HR*1.8,1,16,S.hat.b||shade(S.hat.c,-30)));add(grp3({y:y+.7,rx:-.2},lat3(0,0,0,HR*1.2,0,14.5*hs,12,S.hat.c),S.hat.band?lat3(0,0,0,HR*1.23,HR*1.1,1.8,12,S.hat.band):[]))}
 if(S.crown){add(lat3(0,HY+HR*.6,0,HR*1.02,HR*1.02,2.4,12,'#e8c040'));for(let i=0;i<6;i++)add(lat3(Math.cos(i*Math.PI/3)*HR*.85,HY+HR*.6+2.4,Math.sin(i*Math.PI/3)*HR*.85,1.3,0,3.4,4,'#f0d050'));add(sph3(0,HY+HR*.6+1.2,HR*1.02,1,'#e83030',{e:1,n:6,m:4}))}
 }
 const C0=F.length; /* the head ends here */
 if(G('cape'))add(grp3({y:T1+.4,z:-3.3*k,rx:(S.robe?.25:.1)+Math.abs(sw)*.3},G('cape')));
 else if(S.cape&&!gb){const cc=S.cape,cd=S.cft||shade(cc,-35),ln=T1-1.5,fl=.16+(S.cfb||0)+Math.abs(sw)*(.3+(S.cfl||0)); /* it2 (2026-12-10): a real cape: shoulders to ankles, flaring out behind, swinging as you walk */
  add(grp3({y:T1+.4,z:-3.3*k,rx:fl},box3(-5.6*k,-ln*.55,-.45,5.6*k,0,.45,cc),box3(-6.6*k,-ln,-.45,6.6*k,-ln*.55,.45,cc),box3(-6.7*k,-ln-.9,-.5,6.7*k,-ln,.5,cd),S.cft?[].concat(...[-1,1].map(d=>[box3(d*5.2*k-.5*k,-ln*.55,-.75,d*5.2*k+.5*k,0,-.4,cd),box3(d*6.2*k-.5*k,-ln,-.75,d*6.2*k+.5*k,-ln*.55,-.4,cd)]).flat(),grp3({y:-ln*.62,rz:Math.PI/4},box3(-2.2,-2.2,-.7,2.2,2.2,-.4,cd),box3(-1.4,-1.4,-1,1.4,1.4,-.6,S.cem,1))):[])); /* cft, cem: a costume's trimmed cape */
  add(box3(-6.6*k*sx,T1-.6,-3.9*k,6.6*k*sx,T1+1.2,-.6*k,cc)); /* over the shoulders */
  for(const d of[-1,1])add(box3(d*3.4*k-.8,T1-1.2,2.9*k,d*3.4*k+.8,T1+.4,3.5*k,'#e8c040'))} /* gold clasps at the front */
 const X0=F.length;if(G('wing')){const fl=.12+(ph==null?0:Math.sin(ph*2)*.28)+(at?.2:0);for(const d of[-1,1])add(grp3({x:d*2,y:T1-2,z:-3*k,ry:d*.45,rz:d*fl},d<0?mptL(S.gp,'wing'):G('wing')))}
 if(S.extra&&!gb)add(S.extra(k,L,T0,T1,HY,HR,po));
 /* the NPC Builder's head and posture settings (2026-12-12; all show only, and nothing changes without them):
    hw / hh a wider or taller head, htl tilt, hnod nod, hty turn; worn things above the shoulders (hats, glasses) go with the head. hun: a hunch */
 const hw=S.hw||1,hh=S.hh||1;if(hw!==1||hh!==1||S.htl||S.hnod||S.hty){const up=f=>{let y=0;for(const q of f.p)y+=q[1];return y/f.p.length>T1+1.2};
  const sq=f=>({p:f.p.map(([x,y,z])=>[x*hw,HY+(y-HY)*hh,z]),c:f.c,e:f.e});
  for(let i=F0;i<F.length;i++){if(i>=C0&&(i<X0||!up(F[i])))continue;if(hw!==1||hh!==1)F[i]=sq(F[i])}
  if(S.htl||S.hnod||S.hty){turnF(F,F0,C0,T1+.5,0,S.hnod||0,S.hty||0,S.htl||0);turnF(F,X0,F.length,T1+.5,0,S.hnod||0,S.hty||0,S.htl||0,up)}}
 if(J&&J.hy)turnF(F,F0,C0,T1+.5,0,0,J.hy,0);
 if(S.hun||J)turnF(F,FL,F.length,T0,0,(S.hun||0)+(J?J.ln||0:0),J?J.tw||0:0,0);
 return S.h&&S.h!==1||lgY>.01?grp3({k:S.h||1,y:-lgY*(S.h||1)},F):F} /* lgY: bent legs bring the body down, so a foot stays on the ground */
/* turn faces F[i0..i1) about the point (0, cy, cz): rz first (a tilt), then rx (+ leans forward), then ry (a turn). keep: only the faces it likes */
function turnF(F,i0,i1,cy,cz,rx,ry,rz,keep){const ca=Math.cos(rx),sa=Math.sin(rx),cb=Math.cos(ry),sb=Math.sin(ry),cc=Math.cos(rz),sc=Math.sin(rz);
 for(let i=i0;i<i1;i++){const f=F[i];if(keep&&!keep(f))continue;F[i]={p:f.p.map(([x,y,z])=>{y-=cy;z-=cz;let a=x*cc-y*sc,b=x*sc+y*cc;x=a;y=b;a=y*ca-z*sa;b=y*sa+z*ca;y=a;z=b;a=x*cb+z*sb;b=-x*sb+z*cb;return[a,y+cy,b+cz]}),c:f.c,e:f.e}}}
/* things worn on the body follow its shape: x scaled from the hips (T0) to the shoulders (T1), z by the chest depth */
function fitB(A,T0,T1,hip,shw,dep){return A.map(f=>({p:f.p.map(([x,y,z])=>{const t=y<=T0?0:y>=T1?1:(y-T0)/(T1-T0);return[x*(hip+(shw-hip)*t),y,z*dep]}),c:f.c,e:f.e}))}
/* a hand weapon, in the hand's own space (the hand is at y = -al - 1) */
function wpn3(S,al,at){
 /* the Godot job tools (it2, 2026-12-22): the same frames as the shapes they replace, which stay for when the models are missing */
 const TMQ=(n,c)=>{const F=mdl('tool_'+n)&&mq('tool_'+n,c);return F?[F]:null};
const w=S.wp,c=S.wc||'#d8dce4',y=-al-1,R=S.tr!=null?S.tr:at?2.6:.85,gw=S.gp&&mpt(S.gp,'wpn');if(gw)return grp3({y,rx:w==='spear'?S.tr===0?0:at?2.6:1.1:w==='staff'||w==='wand'?S.tr===0?0:at?1.6:.45:R},gw); /* it2: blades point forward, the way the face looks (they used to lean backwards) */
 if(S.htw!=null){const F=htWpn(S,y,at);if(F)return F} /* the Hollow Throne's own (hollow-gear.js) */
 if(w==='fsword')return grp3({y,rx:R},S.fz?siz3(fbSword(0),S.fz):fbSword(FBX.n));if(w==='fxbow')return grp3({y,rx:S.fz?S.tr===0?0:at?2.77:1.15:R},S.fz?siz3(fbCross(1,1,1),S.fz):fbCross(...(FBX.xb||[1,1,1])));
 if(w==='sword'||w==='gsword')return grp3({y,rx:R},box3(-.7,-2.5,-.7,.7,2,.7,'#5a3a1a'),box3(-3,2,-.9,3,3.2,.9,S.gc||'#c8a040'),box3(-1,3.2,-.35,1,w==='gsword'?24:17,.35,c),lat3(0,w==='gsword'?24:17,0,1,0,2.4,4,c,{a0:Math.PI/4,sz:.35}));
 if(w==='dagger')return grp3({y,rx:R},box3(-.5,-1.5,-.5,.5,1.5,.5,'#4a2a10'),box3(-1.6,1.5,-.6,1.6,2.3,.6,'#7a7a80'),lat3(0,2.3,0,1.1,0,9,4,c,{a0:Math.PI/4,sz:.3}));
 if(w==='club')return grp3({y,rx:R},lat3(0,-3,0,1.4,3.6,22,8,S.wc||'#6a4424'),...[0,1,2,3,4].map(i=>grp3({x:Math.cos(i*1.26)*3.2,y:14+i*1.6,z:Math.sin(i*1.26)*3.2,rz:-Math.cos(i*1.26)*1.4,rx:Math.sin(i*1.26)*1.4},lat3(0,0,0,.8,0,2.4,4,'#c8c8d0'))));
 if(w==='spear'&&!at&&S.uw!=null)return grp3({y,rx:S.uw},lat3(0,-18,0,.6,.6,50,6,S.wc||'#7a5a3a'),lat3(0,32,0,1.4,0,6,4,S.tip||'#c8c8d0',{sz:.4})); /* a guard on watch: upright, the butt on the ground and the head above the helmet (it2) */
 if(w==='spear')return grp3({y,rx:S.tr===0?0:at?2.6:1.1},lat3(0,-10,0,.6,.6,34,6,S.wc||'#7a5a3a'),lat3(0,24,0,1.4,0,5,4,S.tip||'#c8c8d0',{sz:.4}));
 if(w==='staff'||w==='wand'){const L=w==='wand'?12:32,oc=S.orb||'#b080ff';return grp3({y,rx:S.tr===0?0:at?1.6:.45},lat3(0,w==='wand'?-2:-12,0,.7,.7,L,6,S.wc||'#5a3a1a'),sph3(0,L-12+(w==='wand'?10:0)+2.6,0,w==='wand'?1.8:2.6,oc,{e:1,n:8,m:6}),sph3(0,L-12+(w==='wand'?10:0)+2.6,0,w==='wand'?.9:1.3,'#ffffff',{e:1,n:6,m:4}))}
 /* more kinds of weapon (data/weapon-kinds.js): S.hd is the metal */
 if(w==='rapier')return grp3({y,rx:R},box3(-.45,-2,-.45,.45,2,.45,'#4a2a20'),sph3(0,-2.6,0,.9,'#e0b840',{n:6,m:4}),lat3(0,1.4,0,2.6,1.2,1.3,8,'#e0b840'),...[0,1,2,3].map(i=>box3(1.7+Math.sin(i*1.05)*.7,1.6-i*1.2,-.25,2.2+Math.sin(i*1.05)*.7,2.9-i*1.2,.25,'#e0b840')),lat3(0,2.6,0,.55,.4,14,4,S.hd||'#d8dce4',{a0:Math.PI/4}),lat3(0,16.6,0,.4,0,3,4,S.hd||'#d8dce4',{a0:Math.PI/4}));
 if(w==='falchion'){const q=S.hd||'#d8dce4',e=shade(q,28);return grp3({y,rx:R},box3(-.6,-2.5,-.6,.6,2,.6,'#5a3a1a'),box3(-.6,2,-2.4,.6,3,2.4,'#c8a040'),box3(-.35,3,-1,.35,8.5,1.2,q),box3(-.35,8.5,-1,.35,13.5,1.9,q),box3(-.35,13.5,-.7,.35,16.4,2.3,q),box3(-.3,16.4,.3,.3,18.2,1.7,q),box3(-.18,4,1.2,.18,8.5,1.6,e),box3(-.18,8.5,1.9,.18,13.5,2.3,e),box3(-.18,13.5,2.3,.18,16.2,2.7,e))}
 if(w==='waraxe'){const q=S.hd||'#c8ccd4',e=shade(q,30);return grp3({y,rx:R},lat3(0,-5,0,.75,.75,24,6,'#5a3a20'),lat3(0,-5.6,0,1.1,1.1,1,6,'#c8a040'),box3(-1,12.4,-1,1,17.6,1,shade(q,-25)),...[-1,1].flatMap(d=>[box3(-.4,13,d>0?1:-3.4,.4,17,d>0?3.4:-1,q),box3(-.38,12,d>0?3.4:-5,.38,18,d>0?5:-3.4,q),box3(-.3,11,d>0?5:-6,.3,19,d>0?6:-5,e)]),lat3(0,17.6,0,.7,0,2.6,4,q))}
 if(w==='xbow'){const q=S.hd||'#8a8a94';return grp3({y,rx:S.tr===0?0:at?2.77:1.15},box3(-.8,-5,-1.5,.8,1,.7,'#5a3a20'),box3(-.7,1,-.8,.7,13,.8,'#6b4423'),box3(-.2,-.4,.8,.2,1.6,2,'#8a8a94'),...[-1,1].flatMap(d=>[stk3([d*.5,12.2,0],[d*4.4,11.4,0],.65,q),stk3([d*4.4,11.4,0],[d*7.6,8.6,0],.5,shade(q,18)),stk3([d*7.6,8.6,0],[0,4.6,-.95],.13,'#f0ead8')]),box3(-1,11.6,-1,1,13,1,shade(q,-25)),box3(-.25,4.6,-1.25,.25,14,-.8,'#c8a070'),lat3(0,14,-1,.55,0,1.8,4,'#d8dce4'))}
 /* the kinds of 2026-12-23: a book, a ball of magic, a staff with a blade of light, a sceptre, a hand of knives */
 if(w==='tome'){const o=S.orb||'#8ab0ff',q=shade(o,-60);return grp3({y,rx:S.tr===0?0:at?1.6:.45},...[-1,1].map(d=>grp3({ry:d*.42},box3(d>0?0:-5.6,-1,-.35,d>0?5.6:0,8.6,.15,q),box3(d>0?.2:-5.2,-.5,.15,d>0?5.2:-.2,8.1,1.1,'#f4ead0'),box3(d>0?1.3:-4.2,2.2,1.1,d>0?4.2:-1.3,5.6,1.3,o,1))),box3(-.6,-1.1,-.6,.6,8.7,.1,'#c8a040'),sph3(0,4,3.4,1,o,{e:1,n:7,m:5}))}
 if(w==='globe'){const o=S.orb||'#8ab0ff';return grp3({y,rx:S.tr===0?0:at?1.6:.45},lat3(0,.6,0,1.9,1.3,1.1,8,'#c8a040'),...[0,1,2,3].map(i=>{const a=i*Math.PI/2+.78,c_=Math.cos(a),s_=Math.sin(a);return stk3([c_*1.4,1.4,s_*1.4],[c_*3.5,4.4,s_*3.5],.35,'#e0b840').concat(stk3([c_*3.5,4.4,s_*3.5],[c_*2.9,7.4,s_*2.9],.28,'#e0b840'))}),sph3(0,5.2,0,3.2,o,{e:1,n:12,m:8}),sph3(-.8,6.2,1.7,1.4,'#ffffff',{e:1,n:7,m:5}))}
 if(w==='scystaff'){const o=S.orb||'#8ab0ff',l=shade(o,45),bl=[[0,19,2.2],[2.6,20,2.2],[5.2,20.2,2],[7.8,19.4,1.7],[10.2,17.6,1.2],[12.2,15,.5]];return grp3({y,rx:S.tr===0?0:at?1.6:.45},lat3(0,-12,0,.7,.7,32,6,S.wc||'#5a3a1a'),lat3(0,17.4,0,1.2,1.2,1,8,'#c8a040'),sph3(0,20.4,-.3,1.9,o,{e:1,n:8,m:6}),...bl.slice(1).flatMap((b,i)=>{const a=bl[i];return [box3(-.35,Math.min(a[1],b[1])-a[2]*.5,a[0],.35,Math.max(a[1],b[1])+a[2]*.5,b[0]+.1,o,1),box3(-.18,Math.min(a[1],b[1])-a[2]*.5-.6,a[0],.18,Math.min(a[1],b[1])-a[2]*.5,b[0],l,1)]}))}
 if(w==='sceptre'){const o=S.orb||'#8ab0ff';return grp3({y,rx:S.tr===0?0:at?1.6:.45},lat3(0,-4,0,.65,.65,14,8,'#e0b840'),sph3(0,-4.4,0,1.1,'#c89a30',{n:7,m:5}),lat3(0,4.4,0,1.15,1.15,.8,8,'#c89a30'),lat3(0,9.4,0,.8,2,1.4,8,'#e0b840'),...[0,1,2,3].map(i=>{const a=i*Math.PI/2+.4,c_=Math.cos(a),s_=Math.sin(a);return stk3([c_*1.8,10.6,s_*1.8],[c_*2.9,13,s_*2.9],.4,'#e8c040').concat(stk3([c_*2.9,13,s_*2.9],[c_*1.5,16.4,s_*1.5],.3,'#e8c040'))}),sph3(0,13,0,2.1,o,{e:1,n:10,m:7}),sph3(0,13,0,1.1,'#ffffff',{e:1,n:6,m:4}))}
 if(w==='knife'){const q=S.hd||'#d8dce4';return grp3({y,rx:R},...[-.42,0,.42].map(a=>grp3({rx:a},box3(-.4,-2,-.5,.4,1.6,.5,'#4a2a20'),box3(-.5,1.6,-1.2,.5,2.2,1.2,'#c8a040'),box3(-.22,2.2,-.8,.22,6.6,.8,q),lat3(0,6.6,0,.9,0,2.6,4,q,{a0:Math.PI/4,sx:.25}))))}
 if(w==='maul')return grp3({y,rx:R},lat3(0,-4,0,.8,.8,24,6,'#4a3020'),box3(-5.6,16,-2.8,5.6,22,2.8,S.hd||'#4a4650'),box3(-6.2,17.4,-3.1,-4.6,20.6,3.1,c),box3(4.6,17.4,-3.1,6.2,20.6,3.1,c),box3(-1.2,17.6,2.8,1.2,20.4,3.2,c,1)); /* a dwarven maul: rune-lit */
 if(w==='hammer')return grp3({y,rx:R},...(TMQ('hammer',[])||[lat3(0,-2,0,.7,.7,13,6,'#6a4424'),box3(-3.2,10,-1.6,3.2,13.4,1.6,'#5a5a62')]));
 /* the Godot axes and pickaxes (it2, 2026-12-22): which one from the head's colour (AXEC / PICKC); villagers without one hold iron (4a) */
 if((w==='axe'||w==='pick')&&mdl('tool_'+w+'0')){const L=w==='axe'?AXEC:PICKC,i=S.hd?L.indexOf(S.hd):1,F=mq('tool_'+w+(i<0?1:tlM(w,i)),[i<0?S.hd:L[i]]);if(F)return grp3({y,rx:R},tlDye(w,F,i))}
 if(w==='axe')return grp3({y,rx:R},lat3(0,-2,0,.7,.7,16,6,'#7a5230'),box3(0,11,-.4,4.6,15.5,.4,S.hd||'#c8c8d0'),box3(4,10.4,-.45,5,16.2,.45,S.hd?shade(S.hd,25):'#e8e8f0'));
 if(w==='pick')return grp3({y,rx:R},lat3(0,-2,0,.7,.7,15,6,'#7a5230'),grp3({y:13.5},box3(-.6,-.6,-6,.6,.6,6,S.hd||'#8a8a94'),grp3({rx:Math.PI/2},lat3(0,-8,0,.6,0,2,4,S.hd||'#8a8a94')),grp3({rx:-Math.PI/2},lat3(0,-8,0,.6,0,2,4,S.hd||'#8a8a94'))));
 if(w==='rod')return grp3({y,rx:R},...((q=>{const F=TMQ('rod'+tlM('rod',q),[RODC[q]]);return F&&[tlDye('rod',F[0],q)]})(Math.max(0,RODC.indexOf(S.hd)))||[lat3(0,-4,0,.8,.8,6,6,'#c8a070'),lat3(0,2,0,.6,.25,30,5,'#6a4424'),grp3({y:3,z:1.4},box3(-1.2,-1.2,-.4,1.2,1.2,.8,'#5a5a62')),lat3(0,31,0,.3,.1,4,4,S.hd||'#e04040')])); /* it2 (2026-12-10): the fishing rod */
 if(w==='cleaver')return grp3({y,rx:R},...(TMQ('cleaver',['#d0d0d8','#4a2a10'])||[box3(-.5,-1.5,-.5,.5,2,.5,'#4a2a10'),box3(-.3,2,-.3,.3,10,4,'#d0d0d8')]));
 /* the NPC Builder's tools (2026-12-12): farm, trade, church and guard. S.wc is the handle colour, S.hd the head's */
 const wd=S.wc||'#7a5230',hd=S.hd||'#a8acb4',sh=(a,b)=>lat3(0,a,0,.5,.5,b-a,6,wd);
 if(w==='pitchfork')return grp3({y,rx:S.tr===0?0:at?2.4:1.05},...(TMQ('pitchfork',[hd,wd])||[sh(-10,22),box3(-2.4,21.5,-.3,2.4,22.5,.3,hd),...[-2,0,2].map(x=>lat3(x,22.5,0,.3,0,6,4,hd))]));
 if(w==='scythe')return grp3({y,rx:S.tr===0?0:at?2.2:.5},...(TMQ('scythe',[hd,wd])||[sh(-14,20),box3(-.5,-2,-.5,.5,-1,2.4,wd),grp3({y:19.5,rx:-.15},box3(-.15,-.9,0,.15,.6,13,hd),lat3(0,-.2,13,.6,0,2,4,hd,{sx:.25}))]));
 if(w==='hoe')return grp3({y,rx:S.tr===0?0:at?2.4:1},...(TMQ('hoe',[hd,wd])||[sh(-10,22),box3(-1.8,19.5,.3,1.8,21.5,3.8,hd)]));
 if(w==='rake')return grp3({y,rx:S.tr===0?0:at?2.4:1},...(TMQ('rake',[hd,wd])||[sh(-10,22),box3(-4,21,-.4,4,22,.4,wd),...[-3,-1.5,0,1.5,3].map(x=>box3(x-.2,20,.4,x+.2,21.4,2.6,hd))]));
 if(w==='shovel')return grp3({y,rx:S.tr===0?0:at?2.4:.5},...(TMQ('shovel',[hd,wd])||[sh(-4,16),box3(-1.8,-5,-.4,1.8,-4,.4,wd),box3(-2.2,16,-.3,2.2,21,.3,hd),lat3(0,21,0,2.2,0,1.4,4,hd,{a0:Math.PI/4,sz:.15})]));
 if(w==='sickle')return grp3({y,rx:R},...(TMQ('sickle',[hd,wd])||[lat3(0,-2,0,.6,.6,4.4,6,wd),...[0,1,2,3,4,5,6,7].map(i=>{const t=Math.PI-i*.53,x=2.6+Math.cos(t)*2.6,yy=2.4+Math.sin(t)*2.6;return box3(x-.45,yy-.45,-.15,x+.45,yy+.45,.15,hd)})]));
 if(w==='broom')return grp3({y,rx:S.tr===0?0:at?1.6:.4},...(TMQ('broom',[S.hd||'#c8a860',wd])||[sh(-26,6),lat3(0,-32,0,2.8,.8,6,8,S.hd||'#c8a860'),lat3(0,-27.5,0,.9,.9,1,8,'#8a5a2a')]));
 if(w==='crook'||w==='crozier'){const c=w==='crozier'?S.hd||'#e8c040':wd;return grp3({y,rx:S.tr===0?0:at?1.6:.4},lat3(0,-12,0,.6,.6,34,6,c),...[0,1,2,3,4,5,6].map(i=>{const a=i*.52;return grp3({z:3.2-Math.cos(a)*3.2,y:22+Math.sin(a)*3.2,rx:-a},box3(-.55,-.2,-.55,.55,1.8,.55,c))}),w==='crozier'?sph3(0,21,0,1.3,c,{n:8,m:5}):[])}
 if(w==='torch')return grp3({y,rx:S.tr===0?0:at?2:.8},...(TMQ('torch',[hd,wd])||[lat3(0,-2,0,.6,.9,11,6,wd),lat3(0,9,0,1.2,1.2,1.4,6,'#3a2a1a'),sph3(0,11.6,0,1.5,'#ff9020',{e:1,sy:1.4,n:7,m:5}),sph3(0,12.4,0,.9,'#ffe080',{e:1,sy:1.4,n:6,m:4})]));
 if(w==='walking stick')return grp3({y,rx:S.tr===0?0:at?2:.2},lat3(0,-14,0,.6,.45,20,6,wd),sph3(0,6,0,.9,shade(wd,-20),{n:6,m:4}));
 if(w==='brush')return grp3({y,rx:R},box3(-1.6,6,-1,1.6,8.4,1,'#7a5230'),box3(-1.8,4.6,-.4,1.8,6,.4,'#3a2a1e'),box3(-.5,8.4,-.6,.5,10.4,.6,'#5e4028')); /* a curry brush: Hollis the stablemaster's (it2, 2026-12-22) */
 if(w==='ladle')return grp3({y,rx:R},...(TMQ('ladle',[hd])||[lat3(0,-2,0,.35,.35,11,5,hd),sph3(0,10,1,1.6,hd,{sy:.6,n:8,m:4})]));
 if(w==='rolling pin')return grp3({y,rx:R},lat3(0,-1.8,0,.4,.4,1.8,6,wd),lat3(0,0,0,1.1,1.1,9,8,S.hd||'#d8b880'),lat3(0,9,0,.4,.4,1.8,6,wd));
 if(w==='tongs')return grp3({y,rx:R},...(TMQ('tongs',[])||[...[-1,1].map(d=>grp3({rz:d*.06},box3(d*.5-.25,-2,-.25,d*.5+.25,13,.25,'#3a3a40'))),box3(-1.2,12,-.5,1.2,13.4,.5,'#c04020',1)]));
 if(w==='saw')return grp3({y,rx:R},...(TMQ('saw',[hd,wd])||[box3(-.8,-2,-.6,.8,2,.6,wd),box3(-.1,2,0,.1,14,3.2,hd),...[0,1,2,3,4,5].map(i=>box3(-.1,3+i*2,3.2,.1,3.8+i*2,3.8,hd))]));
 if(w==='mace')return grp3({y,rx:R},lat3(0,-2,0,.6,.6,14,6,wd),sph3(0,13.5,0,2.4,hd,{n:8,m:5}),...[0,1,2,3,4,5].map(i=>grp3({y:13.5,ry:i*1.05,rz:1.57},lat3(0,2,0,.6,0,1.6,4,hd))));
 if(w==='halberd')return grp3({y,rx:S.tr===0?0:at?2.6:1.1},lat3(0,-12,0,.55,.55,38,6,wd),lat3(0,26,0,1,0,5,4,hd,{sz:.4}),box3(-.2,21,0,.2,25.5,4.2,hd),box3(-.2,22,-2.6,.2,23.4,0,hd));
 if(w==='fist')return [];
 return []}
/* a longer or shorter bow (S.bz): stretched along its stave (i: which way that is) */
const siz3=(F,k)=>F.map(f=>({...f,p:f.p.map(q=>q.map(v=>v*k))})); /* the same shape, k times as big */
const bwK=(F,k,i)=>k&&k!==1?F.map(f=>({...f,p:f.p.map(q=>q.map((v,j)=>j===i?v*k:v))})):F;
/* a bow held out in front (in the bow hand's space): a curved stave and its string */
function bow3(al,c){const y=-al-1,P=[];for(let i=0;i<9;i++){const a=-1.05+i*.2625,R=9;P.push(grp3({y:y+(1-Math.cos(a))*R*.7,z:Math.sin(a)*R,rx:a},box3(-.6,-.6,-1.1,.6,.6,1.1,c)))}
 return [].concat(...P,box3(-.12,y+2.9,-8,.12,y+3.2,8,'#f0ead8'))}
/* hair styles (Madame Fenwick's): 0 bald, 1 short, 2 spiky, 3 long, 4 ponytail, 5 mohawk, 6 bun, 7 braids */
function hair3(H,HY,HR,fem){const c=H.c,s=H.s,F=[],add=a=>{for(const f of a)F.push(f)};if(s===0)return F;
 if(s===5){add(box3(-1.2,HY+1,-HR-.4,1.2,HY+HR+2.6,HR*.6,c));return F}
 add(sph3(0,HY+1.2,-.9,HR*1.04,c,{m:6}));add(box3(-HR*.98,HY-3.4,-HR,HR*.98,HY+1.6,-1.2,c));
 if(s===2)for(let i=0;i<5;i++)add(grp3({x:(i-2)*1.9,y:HY+HR-.3,z:-.6,rz:(i-2)*.32},lat3(0,0,0,1.5,0,4,4,c)));
 if(s===3||fem&&s===1)add(box3(-HR*1.02,HY-8,-HR*.95,HR*1.02,HY-1,-.4,c));
 if(s===4){add(sph3(0,HY+1,-HR-1.2,2,c,{n:7,m:5}));add(box3(-1,HY-7,-HR-2.4,1,HY,-HR-.8,c))}
 if(s===6)add(sph3(0,HY+HR+.6,-1.8,2.6,c,{n:8,m:6}));
 if(s===7)for(const d of[-1,1])add(box3(d*HR*.9-1,HY-9,-.6,d*HR*.9+1,HY-1,1.4,c));
 return F}
/* a helmet: a cap with a nose guard (boss sets get a crest) */
/* a melee helm (it2, 2026-12-13, with a picture: a Greek crested helm): a smooth dome on sides that come down past the chin and flare
   a little, so no part of the head pokes through; almond eye holes either side of a nose guard and a gap between the cheek guards; a
   raised brow band, a rim and a disc on each temple (gold on a boss helm), and a tall horsehair crest from the brow over the top and
   down the back of the neck. In the colour of its metal; boss helms keep theirs */
function mhelm3(H,HY,HR){const c=H.c,R=HR*1.17,y0=HY-5.9,yt=HY-.2,hl=shade(c,34),dk=shade(c,-28),tr=H.boss?(H.g||'#e8c040'):shade(c,30),
  cr=shade(c,H.boss?-22:-36),cr2=shade(cr,-18),hole='#0a0806',
  /* an eye hole: thin strips laid round the front of the helm, high and wide by the nose guard, tapering to a point at the outer
     corner; by the nose guard it runs down to the gap between the cheek guards (the T of a Greek helm). [x, top, bottom] */
  EYE=[[.6,1.45,-2.75],[.9,1.6,-2.75],[1.2,1.7,-1.5],[1.5,1.75,-1.05],[1.8,1.7,-.8],[2.1,1.6,-.6],[2.4,1.45,-.4],[2.7,1.25,-.2],[3,1,0],[3.25,.7,.2],[3.45,.4,.35]],
  /* filled in between the points every 0.12, so its edges are smooth */
  eye=d=>EYE.slice(1).flatMap(([x1,t1,b1],i)=>{const [x0,t0,b0]=EYE[i],L=[];for(let x=x0;x<x1-.01;x+=.12){const u=(x-x0)/(x1-x0);L.push(grp3({ry:d*Math.asin(x/R)},box3(-.1,HY+b0+(b1-b0)*u,R-.4,.1,HY+t0+(t1-t0)*u,R+.14,hole)))}return L.flat()}),
  F=[].concat(
  sph3(0,yt,0,R,c,{n:16,m:8,sy:.98}),lat3(0,y0,0,R*.95,R,yt-y0,16,c),lat3(0,y0-.35,0,R*.95+.3,R*.95+.25,1,16,tr),lat3(0,HY+1.9,0,R+.12,R+.05,.9,16,tr),
  eye(-1),eye(1),
  box3(-.62,HY-2.8,R-.3,.62,HY+1.9,R+.38,dk),box3(-.22,HY-2.6,R+.34,.22,HY+1.7,R+.46,hl),
  ext3([-.62,HY-2.7,.62,HY-2.7,1.25,y0+.1,-1.25,y0+.1],R*.95-.6,R*.95+.34,hole),
  ...[-1,1].map(d=>ext3([d*.62,HY-2.75,d*1.25,y0+.05,d*1.6,y0+.05,d*.94,HY-2.75],R*.95-.4,R*.95+.42,hl)),
  ...[-1,1].flatMap(d=>[[1.3,1.1],[1.42,1.7],[1.54,1.7],[1.66,1.1]].map(([a,h])=>grp3({ry:d*a},box3(-.3,y0-.4,R*.95-.4,.3,y0+h,R*.95+.35,hole)))), /* the notch under each ear */
  ...[-1,1].map(d=>grp3({x:d*(R-.05),y:HY+.4,z:-.9,rz:-d*Math.PI/2},lat3(0,0,0,1.45,1.45,.45,10,tr),lat3(0,.45,0,.75,0,.35,8,hl))));
 /* the crest: a fan of quads round an arc over the dome, from the brow over the top and down the back of the neck, each its own shade
    like strands of horsehair; tallest just behind the top, its tip flicking out at the back. Built in the side view (u = -z) */
 if(!H.horn){const Rc=R*.96,N=26,A0=.6,A1=-2.2,pt=(a,r)=>[-r*Math.sin(a),yt+r*Math.cos(a)],ht=u=>1.9+3.2*Math.sin(Math.min(1,u*1.2)*Math.PI*.8),fl=u=>u>.8?(u-.8)*1.4:0;
  for(let i=0;i<N;i++){const u0=i/N,u1=(i+1)/N,a0=A0+(A1-A0)*u0,a1=A0+(A1-A0)*u1,w=.78-.25*u0,
   [p0,p1]=[pt(a0,Rc-.5),pt(a1,Rc-.5)],[q0,q1]=[pt(a0-fl(u0),Rc+ht(u0)),pt(a1-fl(u1),Rc+ht(u1))];
   F.push(...grp3({ry:Math.PI/2},ext3([...p0,...p1,...q1,...q0],-w,w,i%2?cr:cr2)));
   F.push(...grp3({ry:Math.PI/2},ext3([...pt(a0,Rc-.6),...pt(a1,Rc-.6),...pt(a1,Rc+.35),...pt(a0,Rc+.35)],-w-.18,w+.18,tr)))}}
 else F.push(...[-1,1].map(d=>grp3({x:d*R*.82,y:yt+R*.35,rz:-d*.75},lat3(0,0,0,1.3,.2,6.5,6,'#e8dcc0'))).flat(),...lat3(0,yt+R-.6,0,1.1,0,3.4,6,dk)); /* Dragonbane keeps its horns and spike */
 return F}
/* archers' headgear (it2, 2026-12-14): shop sets wear a Robin Hood hat in their colour; each boss set a real archer's helmet from
   history with a touch of its boss: the Drake Lord's a Mongol archer's helmet (13th century) with dragon scales, spines and horns;
   Sylvara's an English longbowman's kettle hat (15th century) wound with briars and a rose; the Storm Giant's a samurai kabuto (16th
   century) with a lightning crest; Astraea's an Ottoman chichak (17th century) with a star on top and stars round the bowl */
const ARCHK={11:'mongol',27:'kabuto',28:'kettle',31:'chichak'},archK=i=>ARCHK[i]||'robin';
/* both sides of every face (thin brims and flaps are seen from above and below) */
const dbl3=F=>F.concat(F.map(f=>({p:f.p.slice().reverse(),c:f.c,e:f.e})));
/* a dome: radius r at y0, rising h to a point (or flat at the top with tip=false); m rings */
function dome3(y0,r,h,c,n,m,o){o=o||{};const F=[];n=n||12;m=m||4;for(let j=0;j<m;j++){const a0=j/m*Math.PI/2,a1=(j+1)/m*Math.PI/2,r1=j===m-1?0:r*Math.cos(a1);
  F.push(...lat3(0,y0+h*Math.sin(a0),0,r*Math.cos(a0),r1,h*(Math.sin(a1)-Math.sin(a0)),n,c,o))}return F}
/* part of a ring band from (y0, r0) to (y1, r1), only between angles a0 and a1 (the front, +z, is PI/2), both sides */
function arc3(y0,r0,y1,r1,a0,a1,n,c,o){o=o||{};const F=[],P=(r,y,a)=>[r*Math.cos(a)*(o.sx||1),y,r*Math.sin(a)*(o.sz||1)+(o.z||0)];
 for(let i=0;i<n;i++){const u=a0+(a1-a0)*i/n,v=a0+(a1-a0)*(i+1)/n;F.push({p:[P(r0,y0,u),P(r0,y0,v),P(r1,y1,v),P(r1,y1,u)],c})}return dbl3(F)}
function star3(r,t,c){const L=[];for(let i=0;i<10;i++){const a=Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;L.push(Math.cos(a)*q,Math.sin(a)*q)}return ext3(L,-t,t,c,1)}
function ahat3(A,HY,HR){const c=A.c,R=HR*1.08,F=[],a=L=>{for(const f of L)F.push(f)},dk=shade(c,-40),hl=shade(c,35),k=A.k,BK=Math.PI/2; /* BK: the front */
 if(k==='robin'){const y=HY+HR*.2,[cr,cg]=rgb3(c),fc=cr>cg*1.6?'#f4ecd8':'#c8302a'; /* a red feather (a pale one on a red hat) */
  a(grp3({y,z:-.3,rx:-.12},lat3(0,0,0,R*1.04,R*.3,HR*.95,12,c,{sz:1.35}),lat3(0,-.2,0,R*1.07,R*1.03,1.3,12,dk,{sz:1.35}),
   grp3({y:HR*.9,z:-.2,rx:-.5},lat3(0,0,0,R*.32,0,HR*.55,8,c,{sz:1.5})))); /* a low crown, long front to back, peaked at the top */
  a(grp3({y:y+.3,rx:-.12},dbl3(grp3({rx:-Math.PI/2},ext3([-R*1.15,.8,R*1.15,.8,R*.7,-R*1.15,0,-R*1.7,-R*.7,-R*1.15],-.35,.35,shade(c,-12)))))); /* the pointed bill at the front */
  a(grp3({y:y-.4,z:-R*1.18,rx:-.55},dbl3(ext3([-R*1.15,0,R*1.15,0,R*.85,R*.95,0,R*1.05,-R*.85,R*.95],-.35,.35,shade(c,-18))))); /* the back turned up */
  for(const d of[-1,1])a(grp3({x:d*R*1.2,y:y-.4,z:-.4,ry:d*BK,rx:-.5},dbl3(ext3([-R*.95,0,R*.6,0,R*.35,R*.55,-R*.8,R*.75],-.3,.3,shade(c,-18))))); /* and its sides */
  a(grp3({x:R*1.02,y:y+1,z:-.8,rx:-1.1,rz:-.35},lat3(0,0,0,.3,.05,HR*2.7,4,'#f0e8d0'),dbl3(ext3([0,0,1.3,HR*.7,1.25,HR*1.9,.2,HR*2.7,-.5,HR*1.3],-.12,.12,fc)))); /* the feather */
  return F}
 const steel=A.st||'#8a9098',gold='#e8c040';
 if(k==='kettle'){const y=HY+HR*.15,vn='#2e5a22',th='#9ab860';
  a(dome3(y,R*1.04,HR*1.3,steel,14,5));a(lat3(0,y+HR*1.15,0,.9,.4,1.6,6,shade(steel,-20))); /* the bowl and its little peak */
  a(dbl3(lat3(0,y-HR*.45,0,R*1.7,R*1.04,HR*.48,16,steel)));a(lat3(0,y-HR*.5,0,R*1.72,R*1.72,.7,16,shade(steel,-25))); /* the wide brim, sloping down */
  a(lat3(0,y-.1,0,R*1.08,R*1.07,1.2,14,c)); /* a cloth band in the set's colour */
  for(let i=0;i<14;i++){const t=i/14*Math.PI*2,r=R*1.08+.3,x=Math.cos(t)*r,z=Math.sin(t)*r,yy=y+.6+Math.sin(t*3)*1.1;a(sph3(x,yy,z,.75,vn,{n:5,m:3}));
   a(grp3({x,y:yy,z,ry:-t,rz:.9},lat3(0,0,0,.35,0,1.6,4,th)))} /* briars wound round, with thorns */
  for(let i=0;i<5;i++){const t=.25+i*.9;a(grp3({x:Math.cos(t)*R*1.3,y:y-HR*.18,z:Math.sin(t)*R*1.35,ry:-t,rz:-.5},lat3(0,0,0,.3,0,1.8,4,th)))}
  a(sph3(R*.55,y+1.4,R*.92,1.5,'#d8304a',{n:7,m:5}),sph3(R*.55,y+2,R*.98,.8,'#ff7090',{n:6,m:4}),sph3(R*.3,y+1,R*1.05,.9,vn,{n:5,m:3,sy:.4})); /* a rose at the front */
  return F}
 if(k==='mongol'){const y=HY+HR*.25,sc='#b02a1a',sc2='#701810';
  a(lat3(0,y,0,R*1.03,R*.3,HR*1.35,12,steel),lat3(0,y+HR*1.35,0,R*.3,.4,HR*.35,8,steel)); /* a tall pointed bowl */
  a(lat3(0,y+HR*1.68,0,.55,.4,2.6,6,gold),sph3(0,y+HR*1.68+3.4,0,1.3,sc,{n:6,m:4,sy:1.5})); /* the plume tube and a red tassel */
  a(lat3(0,y-.7,0,R*1.07,R*1.06,1.6,12,gold)); /* the brow band */
  for(const d of[-1,1])a(grp3({x:d*2.2,y:y+.2,z:R*1.04},box3(-1.8,-.4,0,1.8,.4,.5,gold))); /* eyebrow plates */
  for(let j=0;j<4;j++){const y0=y-.4-j*2.4,y1=y0-2.6,r0=R*1.05+j*.35,r1=r0+.6;a(arc3(y0,r0,y1,r1,BK+.85,BK+2*Math.PI-.85,14,j%2?sc2:sc))} /* the dragon-scale neck guard, row on row */
  for(let i=0;i<5;i++){const u=i/4,yy=y+HR*(.2+u*.95),zz=-(R*1.03-(R*.73)*u)-.2;a(grp3({y:yy,z:zz,rx:-.9},lat3(0,0,0,.7,0,2.4-u,4,sc)))} /* spines down the back */
  for(const d of[-1,1])a(grp3({x:d*R*.8,y:y+HR*.45,z:.3,rz:-d*.9},lat3(0,0,0,.8,0,3.6,6,'#e8dcc0'))); /* little horns */
  return F}
 if(k==='kabuto'){const y=HY+HR*.35,lq=c,ld=shade(c,-35);
  a(dome3(y,R*1.04,HR*.8,lq,16,5));for(let i=0;i<12;i++)a(grp3({ry:i/12*Math.PI*2},grp3({y,z:0},arc3(0,R*1.05,HR*.76,1,BK-.03,BK+.03,1,ld)))); /* the ribbed bowl */
  a(lat3(0,y+HR*.78,0,1.4,1.1,.8,8,gold)); /* the top ring */
  a(dbl3(lat3(0,y-.6,0,R*1.35,R*1.06,.9,16,ld))); /* a short peak all round */
  for(let j=0;j<3;j++){const y0=y-.8-j*2.2,y1=y0-2.4,r0=R*1.12+j*1.6,r1=r0+2.4;a(arc3(y0,r0,y1,r1,BK+.95,BK+2*Math.PI-.95,16,j%2?ld:lq));a(arc3(y1+.3,r1-.05,y1,r1,BK+.95,BK+2*Math.PI-.95,16,gold))} /* the flared neck guard, in tiers with gold laces */
  for(const d of[-1,1])a(grp3({x:d*R*1.2,y:y-1.4,z:R*.7,ry:d*.7},dbl3(ext3([0,0,2.8,.6,2.4,-3.6,0,-3],-.3,.3,lq)))); /* the turned-back flaps */
  a(grp3({y:y+1,z:R*1.06},ext3([-.6,0,2.4,4.4,.6,4.6,3.2,9,0,5.6,1.6,5.4,-.8,1.6],-.35,.35,gold,1))); /* the lightning crest */
  a(grp3({y:y+.4,z:R*1.04},sph3(0,0,0,.9,'#9ad8ff',{n:6,m:4,e:1})));
  return F}
 if(k==='chichak'){const y=HY+HR*.2,bl=c;
  a(dome3(y,R*1.04,HR*1.05,bl,14,4));a(lat3(0,y+HR*.95,0,R*.35,0,HR*.75,10,bl)); /* an onion-pointed bowl */
  a(lat3(0,y-.3,0,R*1.07,R*1.06,1.3,14,gold));for(let i=0;i<8;i++){const t=i/8*Math.PI*2;a(grp3({x:Math.cos(t)*R*.98,y:y+HR*.55,z:Math.sin(t)*R*.98,ry:-t+BK},star3(1.1,.2,gold)))} /* the gold band and stars round the bowl */
  a(grp3({y:y-.2,z:R*.9,rx:.25},dbl3(grp3({rx:-Math.PI/2},ext3([-R*.9,0,R*.9,0,R*.6,-R*.55,0,-R*.75,-R*.6,-R*.55],-.3,.3,shade(bl,-20)))))); /* the peak over the eyes */
  a(box3(-.45,HY-3.2,R*1.04,.45,y+1,R*1.04+.6,gold)); /* the nasal bar */
  for(const d of[-1,1])a(grp3({x:d*R*1.06,y:y-.6,z:R*.25,ry:d*BK},dbl3(ext3([-R*.55,0,R*.45,0,R*.3,-HR*.95,-R*.3,-HR*1.05],-.3,.3,bl)))); /* cheek pieces */
  a(arc3(y-.6,R*1.07,y-HR*.95,R*1.25,BK+1.25,BK+2*Math.PI-1.25,14,shade(bl,-15))); /* the neck guard */
  a(grp3({y:y+HR*1.95},star3(2.4,.45,'#ffe890'),sph3(0,0,0,.9,'#fff6d0',{n:6,m:4,e:1}))); /* a star on top */
  return F}
 return F}
function helm3(H,HY,HR){if(H.vis)return mhelm3(H,HY,HR);const c=H.c;return [].concat(sph3(0,HY+.9,-.3,HR*1.1,c,{m:6}),box3(-HR*1.1,HY-1,-HR*1.05,HR*1.1,HY+1.4,-HR*.2,c),box3(-.6,HY-2.6,HR*.95,.6,HY+1.2,HR*1.2,shade(c,-25)),
 box3(-HR*1.12,HY+.6,-HR*.4,HR*1.12,HY+1.6,HR*.95,shade(c,25)),H.vis?[].concat(box3(-HR*.95,HY-.6,HR*.92,HR*.95,HY+.5,HR*1.16,'#0a0806'),box3(-.5,HY+HR*.5,-HR*.9,.5,HY+HR*1.22,HR*.85,shade(c,-50))):[],
 H.horn?[].concat(...[-1,1].map(d=>grp3({x:d*HR*.8,y:HY+HR*.6,rz:-d*.7},lat3(0,0,0,1.3,.2,6,6,'#e8dcc0')))):[],H.boss&&!H.horn?box3(-.8,HY+HR*.9,-HR,.8,HY+HR*1.5+2,HR*.5,H.g||'#e8c040'):[])}

