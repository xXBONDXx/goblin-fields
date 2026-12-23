/* ---- flax fields out in the world (it2, 2026-12-23: "there needs to be more flax in the world, and it needs to look more unique so players
   can instantly spot it") ----
   Every FLXC px square of meadow or farmland may hold one field of 3 to 5 patches, on open ground: off the roads, clear of trees, towns and
   water. A field is made the first time anyone looks at its square, always the same (ART.hash), and is on your own computer only, like
   every gathering spot (GSP, crafting.js). A patch is {k:'flax', x, y in plain world coordinates, n: picks left, dt: regrow, w: 1, a: the field's first} */
const FLXC=1000,FLXK=['meadow','farm'],FLXM=new Map(),FLXR=new Set(); /* FLXR: the ones growing back */
function flxOK(x,y){if(!FLXK.includes(WKIND[gK(x,y)])||!treeOK(x,y)||roadD(x,y)<44||!freeAt(x,y,x,y))return false;let ok=true;forNear(x,y,46,()=>{ok=false});return ok}
function flxCell(i,j){const K=i+','+j;let L=FLXM.get(K);if(L)return L;FLXM.set(K,L=[]);const H=(n)=>ART.hash(i*7+n,j*13-n,171+n);if(H(0)>.9)return L;
 for(let t=0;t<36&&!L.length;t++){const cx=(i+.12+.76*H(3+t*2%71))*FLXC,cy=(j+.12+.76*H(4+t*2%71))*FLXC;if(!flxOK(cx,cy))continue;
  const n=3+Math.floor(H(1)*3),a0=H(2)*6.28;for(let k=0;k<n;k++){const a=a0+k*6.28/(n-1),x=Math.round(cx+(k?Math.cos(a)*62:0)),y=Math.round(cy+(k?Math.sin(a)*50:0));if(!k||flxOK(x,y))L.push({k:'flax',x,y,t:0,n:3,dt:0,w:1,a:k?0:1})}
  if(L.length<3)L.length=0}
 return L}
const flxOut=()=>!!(P&&FOREST&&state==='town'&&WO[P.zn]&&!elUp(P)&&!rlIn(P)&&!CVZ(P.zn)&&!DHZ(P.zn));
function flxNear(R){const L=[];if(!flxOut())return L;const x=WO[P.zn][0]+P.x,y=WO[P.zn][1]+P.y;
 for(let j=Math.floor((y-R)/FLXC);j<=Math.floor((y+R)/FLXC);j++)for(let i=Math.floor((x-R)/FLXC);i<=Math.floor((x+R)/FLXC);i++)for(const g of flxCell(i,j))if(Math.abs(g.x-x)<R&&Math.abs(g.y-y)<R)L.push(g);return L}
/* the fields on the big map (it2, 2026-12-23: "where are fllax"), from FLXMZ zoomed in: only the part you see, only land you have on your map.
   Fields are made as they're needed, for at most 6 ms a picture, so the rest pop in while you look */
const FLXMZ=4;function flxMap(x0,y0,k){const L=[];if(MZ.z<FLXMZ||!FOREST||rlIn(P))return L;const V=mapView(),i0=Math.floor((WX0+(V.x-x0)/k)/FLXC),i1=Math.floor((WX0+(V.x+V.w-x0)/k)/FLXC),j0=Math.floor((WY0+(V.y-y0)/k)/FLXC),j1=Math.floor((WY0+(V.y+V.h-y0)/k)/FLXC),t=performance.now();
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){if(!FLXM.has(i+','+j)&&performance.now()-t>6)continue;const g=flxCell(i,j)[0];if(g&&!fogHid(g.x,g.y))L.push({t:'flax',n:'Flax field',x:g.x,y:g.y})}return L}
function flxTick(dt){for(const g of FLXR){g.dt=Math.max(0,g.dt-dt);if(!g.dt){g.n=3;FLXR.delete(g)}}}
/* the look, for every flax patch: a mound of dark earth, tall golden-green sheaves leaning outwards, and big sky-blue flowers with a gold eye */
function flax3(dn){const F=[...lat3(0,0,0,17,13,2.4,10,'#5a4028')];
 for(let i=0;i<11;i++){const a=i*2.4,r=i?3+(i%4)*2.6:0,x=Math.cos(a)*r,z=Math.sin(a)*r*.8,h=dn?3+(i%3):24+((i*5)%4)*4,ln=dn?0:.1+r*.018,st=i%2?'#8aa832':'#b4a83c',L=[];
  L.push(...box3(-.75,0,-.75,.75,h,.75,st));
  if(!dn){L.push(...box3(-2.6,h*.4,-.4,-.4,h*.4+1.4,.4,'#6e9a30'),...box3(.4,h*.6,-.4,2.6,h*.6+1.4,.4,'#6e9a30'));
   for(let p=0;p<5;p++){const b=p*1.2566+i;L.push(...sph3(Math.cos(b)*2.7,h+1,Math.sin(b)*2.7,2.1,p%2?'#4a8cff':'#78b0ff',{n:5,m:3,sy:.55}))}L.push(...sph3(0,h+1.9,0,1.5,'#ffd84a',{n:5,m:3,e:1}))}
  F.push(...grp3({x,z,y:1.6,rz:-Math.cos(a)*ln,rx:Math.sin(a)*ln},L))}
 return F}
/* one patch in the 3D world at x, y (OX3, OY3 set): a soft blue shine and drifting glints while there's flax to pick */
function flxOne(x,y,dn,lab){const t=performance.now()/1000;U3(x,y);
 if(!dn){const k=.5+.5*Math.sin(t*2+x*.05),r=30+k*5;ctx.globalAlpha=.3+.2*k;ctx.globalCompositeOperation='lighter';ctx.drawImage(halo3('#5a9cff'),x-r,y-r*SP3,r*2,r*2*SP3);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1}
 sh3(x,y,16);m3('flax'+(dn?1:0),()=>flax3(dn),x,y,CAMYAW,8,false,{st:1});if(dn)return;U1(x,y);
 for(let i=0;i<3;i++){const s=(t*.55+i/3+x*.013)%1,gx=x+Math.sin(i*2.1+x)*15*ZM,gy=y-(16+s*34)*ZM*CP3,a=Math.sin(s*Math.PI),z=2.2*ZM*a;ctx.globalAlpha=a;ctx.fillStyle='#eaf6ff';ctx.fillRect(gx-z/2,gy-z*1.5,z,z*3);ctx.fillRect(gx-z*1.5,gy-z/2,z*3,z)}ctx.globalAlpha=1;
 if(lab)tx('FLAX',x,y-52*ZM*CP3,'#a8d0ff',10,'center')}
function flxDraw(px,py){if(!flxOut()||RLD)return;for(const g of flxNear(900*VFR))UP3.push({wx:g.x,wy:g.y,f:()=>{OX3=OY3=0;flxOne(g.x,g.y,g.dt>0,g.a)}})}
