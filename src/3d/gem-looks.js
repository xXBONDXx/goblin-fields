/* ---- gems change how a weapon looks (it2, 2026-12-23: "the gems should change the look of the weapons after they are equipped") ----
   Every gem set in the weapon you hold shows on it, on your own figure, the Gear tab, the character list and to everyone online (the kit's gl): the cut
   gem itself in the grip, a touch of the first gem's colour in the metal, wood or orb, and a shape of its own (GEMFX, one for every kind in GMK).
   Show only. A weapon's space is wpn3's (the hand at 0, the weapon up along y), a bow's is bowJ's (the stave along y, the foe along +z).
   A place on it: {c: where the gems sit [x, y, z], E: points along the working edge [x, y, z, and which way is out], o: an orb's middle, b: a bow} */
const GEMLK=()=>Object.keys(GMK);
/* the gems on show in g's weapon for a style (g: a save), as numbers in GMK; none on a worn-out unique */
function gemLk(g,s){const t=g.eq&&g.eq[s],id='w:'+s+':'+t,L=g.gem&&g.gem[id];if(!(t>=0)||!Array.isArray(L)||g.dur&&g.dur[id]===0)return [];const K=GEMLK();return L.map(k=>K.indexOf(k)).filter(i=>i>=0).slice(0,3)}
const glClean=v=>Array.isArray(v)?v.filter((i,j)=>isI(i,0,GEMLK().length-1)&&v.indexOf(i)===j).slice(0,3):[];
const gmMix=(a,b,k)=>{const A=rgb3(a),B=rgb3(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*k).toString(16).padStart(2,'0')).join('')};
/* put them on a look */
function gemDress(S,L){if(!L||!L.length||!S.wp||S.wp==='fist')return S;const K=GEMLK();S.gm=L.map(i=>K[i]);const c=GMK[S.gm[0]].c,f=(k,q)=>{if(S[k])S[k]=gmMix(S[k],c,q)};
 if(S.wp==='bow')f('bowc',.4);else if(S.wp==='staff'||S.wp==='scystaff'||S.wp==='wand'||S.wp==='tome'||S.wp==='globe'||S.wp==='sceptre'){f('orb',.45);S.wc=gmMix('#5a3a1a',c,.25)}else if(S.wp==='sword'||S.wp==='gsword'||S.wp==='maul')f('wc',.38);else{f('hd',.38);f('tip',.38)}return S}
/* a spike or a leaf from p towards d */
const gmSpk=(p,d,r,l,c,o)=>{const m=Math.hypot(...d)||1;return grp3({x:p[0],y:p[1],z:p[2],rx:Math.acos(Math.max(-1,Math.min(1,d[1]/m))),ry:Math.atan2(d[0],d[2])},lat3(0,0,0,r,0,l,(o&&o.n)||4,c,o))};
function gmPlace(w){
 if(w==='bow'){const E=[];for(let i=0;i<=8;i++){if(i===4)continue;const a=-1.05+i*.2625;E.push([0,Math.sin(a)*9.2,-(1-Math.cos(a))*6.8+.8,0,Math.sin(a)*.8,Math.cos(a)])}return {b:1,c:[0,0,.6],E}}
 const orbs=(y,r,cy)=>{const E=[];for(let i=0;i<6;i++){const a=i*Math.PI/3;E.push([Math.cos(a)*r,y,Math.sin(a)*r,Math.cos(a),.75,Math.sin(a)])}return {o:[0,y,0,r],c:[0,cy,0],E}};
 if(w==='globe')return orbs(5.2,3.4,1);if(w==='sceptre')return orbs(13,2.6,7);if(w==='tome')return {c:[0,8.4,-.6],E:[-1,1].flatMap(d=>[1,4,7].map(y=>[d*4.9,y,1.6,d,.3,.3]))};
 if(w==='scystaff')return {c:[0,14.5,0],E:[0,1,2,3,4,5].map(i=>[0,21-i*i*.16,1+i*2,0,1,.25])};if(w==='knife')return {c:[0,1.9,0],E:[-1,0,1].map(d=>[0,8.4-Math.abs(d)*.7,d*3.3,0,1,d*.5])};
 if(w==='staff'||w==='wand'){const y=w==='wand'?12.6:22.6,r=w==='wand'?1.8:2.6,E=[];for(let i=0;i<6;i++){const a=i*Math.PI/3;E.push([Math.cos(a)*r,y,Math.sin(a)*r,Math.cos(a),.75,Math.sin(a)])}return {o:[0,y,0,r],c:[0,y-r-2.4,0],E}}
 const edge=(y0,y1,h,n)=>{const E=[];for(let i=0;i<n;i++){const y=y0+(y1-y0)*i/(n-1);for(const d of[-1,1])E.push([d*h,y,0,d,.45,0])}return E};
 if(w==='maul')return {c:[0,13.6,0],E:edge(16.8,21.4,6,2).concat([[-3,22,0,-.2,1,0],[0,22,0,0,1,0],[3,22,0,.2,1,0]])};
 if(w==='mace')return {c:[0,9.6,0],E:edge(12.4,15,2.2,2).concat([[0,15.8,0,0,1,0],[0,13.5,2.2,0,.45,1],[0,13.5,-2.2,0,.45,-1]])};
 if(w==='xbow')return {c:[0,3,-1],E:[-7,-4.4,-1.6,1.6,4.4,7].map(x=>[x,12.6-Math.abs(x)*.42,0,x*.05,1,0])};if(w==='waraxe')return {c:[0,10.6,0],E:[-1,1].flatMap(d=>[12.5,15,17.5].map(y=>[0,y,d*6,0,.2,d]))};
 if(w==='scythe')return {c:[0,16.5,0],E:[0,1,2,3,4,5].map(i=>[0,19.9+i*.35,1.5+i*2.1,0,1,.25])};
 if(w==='spear')return {c:[0,21.5,0],E:edge(23.6,27.6,1.2,3)};
 return {c:[0,2.6,0],E:edge(5,w==='gsword'?22.5:15.5,1,w==='gsword'?6:4)}}
/* one point of the edge, pushed out by k */
const gmOut=(e,k)=>[e[0]+e[3]*k,e[1]+e[4]*k,e[2]+e[5]*k];
/* a strip along the edge, side by side points joined; the two sides of a blade each get their own */
function gmStrip(Q,f){const sides=Q.o?[Q.E.concat([Q.E[0]])]:Q.b?[Q.E]:Q.E.some(e=>e[0]<0)&&Q.E.some(e=>e[0]>0)?[Q.E.filter(e=>e[0]<0),Q.E.filter(e=>e[0]>0)]:[Q.E],F=[];for(const L of sides)for(let i=1;i<L.length;i++)F.push(...f(L[i-1],L[i],i));return F}
const GEMFX={
 /* red barbs along the edge */
 atk:(Q,c)=>Q.E.flatMap(e=>gmSpk(gmOut(e,-.3),[e[3],e[4]*.2,e[5]],.85,3.2,c,{e:1})),
 /* blue rings of magic round it */
 mag:(Q,c)=>{const F=[],[x,y,z]=Q.o||Q.c,ring=(yy,R,t)=>{for(let i=0;i<10;i++){const a=i*Math.PI/5;F.push(...grp3({x,y:yy,z,rx:t},grp3({ry:a},box3(-R*.24,-.28,R-.28,R*.24,.28,R+.28,i%2?c:'#a8d0ff',1))))}};
  if(Q.o){ring(y,4.6,.5);ring(y,4.6,-.5)}else if(Q.b){ring(-5,2.6,0);ring(5,2.6,0)}else{const t=Q.E[Q.E.length-1][1];ring(y+2.6,3.4,.25);ring((y+t)/2+1,3,-.25)}return F},
 /* green leaves */
 rng:(Q,c)=>Q.E.flatMap((e,i)=>gmSpk(e,[e[3],e[4]+.9,e[5]],1,3.6,i%2?c:'#8af07a',{e:1,sz:.35})),
 /* steel plates bolted round it */
 def:(Q,c)=>{const [x,y,z]=Q.c,F=[];for(const d of Q.b?[-3.4,3.4]:[-1.9,1.5]){F.push(...lat3(x,y+d-.7,z-(Q.b?.6:0),1.9,1.9,1.4,8,c));for(let i=0;i<4;i++){const a=i*Math.PI/2+.4;F.push(...sph3(x+Math.cos(a)*1.95,y+d,z-(Q.b?.6:0)+Math.sin(a)*1.95,.5,'#ffffff',{n:5,m:4}))}}
  return F.concat(Q.E.filter((e,i)=>i%2===0).flatMap(e=>gmSpk(gmOut(e,-.6),[e[3],e[4],e[5]],1.3,1.5,'#d8e0e8',{n:4})))},
 /* lightning running up it */
 as:(Q,c)=>gmStrip(Q,(a,b,i)=>{const p=gmOut(a,i%2?.4:2.6),q=gmOut(b,i%2?2.6:.4);return stk3(p,q,.42,i%2?c:'#fff6b0',1)}),
 /* a pair of feathered wings at the grip */
 mv:(Q,c)=>[-1,1].flatMap(d=>[0,1,2,3].flatMap(i=>gmSpk([Q.c[0]+d*.8,Q.c[1]+.4+i*.7,Q.c[2]-(Q.b?1:0)],[d,.15+i*.42,-.25],.8+.35,8.4-i*1.2,i%2?'#c8fff8':c,{e:1,sz:.45}))),
 /* purple orbs circling */
 bounce:(Q,c)=>{const [x,y,z,r]=Q.o||[0,0,.4,3],R=r+3.2,n=5,F=[];for(let i=0;i<n;i++){const a=i*Math.PI*2/n,p=Q.b?[Math.cos(a)*R*.7,Math.sin(a)*R,1]:[x+Math.cos(a)*R,y+Math.sin(a*2)*1.6,z+Math.sin(a)*R];F.push(...sph3(p[0],p[1],p[2],i%2?.8:1.25,i%2?'#e0b8ff':c,{e:1,n:7,m:5}))}return F},
 /* a wide glowing outer edge */
 arc:(Q,c)=>gmStrip(Q,(a,b)=>stk3(gmOut(a,3.6),gmOut(b,3.6),.85,c,1).concat(stk3(gmOut(a,2),gmOut(b,2),.45,'#fff0c8',1))),
 /* flames */
 fire:(Q,c)=>Q.E.flatMap((e,i)=>{const l=[4.6,3.2,5.4,3.8][i%4];return gmSpk(gmOut(e,-.2),[e[3]*.7,e[4]+1,e[5]*.7],1.35,l,c,{e:1,n:5}).concat(...(Q.o||Q.b?[[0,0]]:[[0,-.7],[0,.7]]).map(([u,z])=>{const p=gmOut(e,Q.o||Q.b?1:.1);return gmSpk([p[0]+u,p[1]+.2,p[2]+z],[e[3]*.5,e[4]+1,e[5]*.5],.8,l*.62,'#ffd84a',{e:1,n:4})}))}),
 /* long ice-white crystals pointing at the foe (a bow's) */
 pierce:(Q,c)=>[[0,1.6,1],[0,-1.6,1]].flatMap(p=>gmSpk(p,[0,p[1]*.12,1],.85,6.6,c,{e:1})).concat([Q.E[0],Q.E[Q.E.length-1]].flatMap(e=>gmSpk(e,[0,e[4]*2,1],.9,5,'#b8d8ff',{e:1}))),
 /* two small orbs on prongs beside the big one (a staff's) */
 split:(Q,c)=>{const [x,y,z,r]=Q.o||[0,20,0,2.6];return [-1,1].flatMap(d=>{const p=[x+d*(r+3.4),y+1.4,z];return stk3([x,y-r-2,z],p,.5,'#7a3a6a').concat(sph3(p[0],p[1]+.8,p[2],1.8,c,{e:1,n:8,m:6}),sph3(p[0],p[1]+.8,p[2],.95,'#ffffff',{e:1,n:6,m:4}))})}};
/* the cut gems and their shapes, in the weapon's own space */
function gemFig(S){const Q=gmPlace(S.wp),F=[];S.gm.forEach((k,i)=>{const c=GMK[k].c,n=S.gm.length,o=Q.b?(i-(n-1)/2)*2.2:0,d=Q.b?0:(i-(n-1)/2)*2;if(GEMFX[k])F.push(...GEMFX[k](Q,c));
  for(const s of[-1,1]){const p=Q.b?[s*1.1,o,.2]:[d,Q.c[1],s*1.15];F.push(...sph3(p[0],p[1],p[2],1.05,c,{e:1,n:6,m:4}),...sph3(p[0]+(Q.b?s*.6:-.25),p[1]+.3,p[2]+(Q.b?0:s*.6),.4,'#ffffff',{e:1,n:4,m:3}))}});return F}
/* how far wpn3 tips each weapon in a hand that isn't posed */
const gmTip=(S,at)=>{const w=S.wp;if(w==='spear')return S.tr===0?0:at?2.6:1.1;if(w==='staff'||w==='wand'||w==='tome'||w==='globe'||w==='sceptre'||w==='scystaff')return S.tr===0?0:at?1.6:.45;if(w==='scythe')return S.tr===0?0:at?2.2:.5;return S.tr!=null?S.tr:at?2.6:.85};
const gemHand=(S,al,at)=>S.gm?grp3({y:-al-1,rx:gmTip(S,at)},gemFig(S)):[];
