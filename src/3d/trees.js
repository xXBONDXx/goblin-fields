/* ---- the choppable trees of every area in 3D (their ground comes from TGRZ) ---- */
/* a model stretched up (sy) and slimmed (sxz) */
const tall3=(F,sy,sxz)=>F.map(f=>({p:f.p.map(([x,y,z])=>[x*sxz,y*sy,z*sxz]),c:f.c,e:f.e}));
const crown3=(C,k,tr,tw,te)=>[].concat(lat3(0,0,0,2.6*k*(tw||1),2*k*(tw||1),12*k,7,tr||'#5a3d22',{e:te}),lat3(0,0,0,4*k*(tw||1),2.5*k*(tw||1),2.2*k,7,tr||'#5a3d22',{e:te}),sph3(0,22*k,0,11*k,C[2],{n:8,m:6}),sph3(-6*k,17*k,3*k,7*k,C[3],{n:7,m:5}),sph3(6*k,18*k,2*k,7.5*k,C[1],{n:7,m:5}),sph3(k,29*k,k,6.5*k,C[4],{n:7,m:5}));
const TSC=2.56; /* it2: trees out in the world are drawn this much bigger */
/* a tree in front of you goes see-through, so the big trees never hide you (drawing only) */
function tfade(wx,wy,h){if(!P||!WO[P.zn])return;if(evHides(wx,wy)){ctx.globalAlpha=.3;return} /* in front of a world event's things */const o=WO[P.zn],px=o[0]+P.x,py=o[1]+P.y;if(GT[1]*wx+GT[3]*wy<=GT[1]*px+GT[3]*py)return;
 const [tx_,ty_]=w2s(wx,wy),[sx,sy]=w2s(px,py);if(Math.abs(sx-tx_)<16*ZM*TSC&&sy<ty_+4&&sy>ty_-h*ZM*TSC)ctx.globalAlpha=.35}
const TREE3={oak:()=>tree3(1.1),tree:()=>pine3(1.25),
 acacia:()=>[].concat(grp3({rz:.1},lat3(0,0,0,2.4,1.5,40,6,'#6a4a2a')),grp3({x:2,y:26,rz:-.7},lat3(0,0,0,1.2,.8,12,5,'#6a4a2a')),sph3(5,41,0,19,'#5a7a24',{sy:.28,n:10,m:4}),sph3(-5,38,4,12,'#6a8a2c',{sy:.3,n:8,m:4}),sph3(12,34,-3,9,'#6a8a2c',{sy:.3,n:8,m:4})),
 willow:()=>{const C=['','#2a5018','#3a6a22','#4a802c','#5e9638'],F=[].concat(lat3(0,0,0,4.8,3,2.6,7,'#5a3d22'),lat3(0,0,0,3.2,2.5,23,7,'#5a3d22'),grp3({y:9},crown3(C,1.15).slice(18)));/* it2 (2026-12-15): "look like they are floating": the hanging leaves hid the trunk, so the crown sits higher */for(let i=0;i<10;i++){const a=i*Math.PI/5,b=17+(i*7)%4;F.push(...box3(Math.cos(a)*11-1,b,Math.sin(a)*11-1,Math.cos(a)*11+1,33,Math.sin(a)*11+1,i%2?'#5e9638':'#4a802c'))}return F},
 maple:()=>crown3(['','#7a2410','#a8381a','#c8541e','#e07830'],1.1),yew:()=>tall3(crown3(['','#10301a','#183e22','#204c2a','#2a5c32'],1.2,'#3a2414'),1.55,.92), /* it2 (2026-12-09): yews stand taller */
 magic:()=>{const F=crown3(['','#5a1ee0','#7a2cff','#9e4cff','#c27aff'],1.15,'#1e1226',1.15);
  /* it2: the tree cries: thin glowing streams run down the dark trunk and harden into deeper chunks at its foot */
  for(const [x,z,w] of [[-1.4,2.5,.3],[1.6,2.3,-.25],[3.2,.2,.2],[-3,1,-.2],[.2,2.7,.15]]){F.push(...box3(x-.22,6,z-.15,x+.22,13.5,z+.15,'#d0a0ff',{e:1}),...box3(x+w-.22,.6,z-.15,x+w+.22,6.2,z+.15,'#d0a0ff',{e:1}));
   F.push(...sph3(x*1.5+w,.7,z*1.6,1.3,'#4a12b0',{sy:.6,n:6,m:4}),...sph3(x*1.9,.5,z*1.9+.6,.8,'#30087a',{sy:.7,n:5,m:3}))}
  return F.concat(sph3(-4,30,6,1.4,'#ffffff',{e:1,n:5,m:3}),sph3(7,22,-4,1.4,'#ffffff',{e:1,n:5,m:3}),sph3(2,33,-3,1.1,'#ffffff',{e:1,n:5,m:3}))},
 silver:()=>{const F=crown3(['','#b8c4d8','#d4dcea','#e8eef8','#ffffff'],1.2,'#e8e4dc',1);for(const [x,y,z] of [[-6,24,6],[7,20,-5],[3,31,-3],[-8,16,-4]])F.push(...sph3(x,y,z,1.2,'#fffbe0',{e:1,n:5,m:3}));return F},
 glowb:()=>{const F=crown3(['','#1a6ac8','#2a8ae8','#4ab0ff','#8ad8ff'],1.15,'#1a2a3a',1.1);for(const [x,z] of [[-1.4,2.5],[1.6,2.3],[-3,1]])F.push(...box3(x-.22,1,z-.15,x+.22,12,z+.15,'#a8e8ff',{e:1}));for(const [x,y,z] of [[-5,28,6],[6,21,-4],[2,33,-2]])F.push(...sph3(x,y,z,1.3,'#e0f8ff',{e:1,n:5,m:3}));return F},
 elder:()=>crown3(['','#2a1a3a','#3a2450','#4a2e66','#5e3c80'],1.3,'#2a2030',1.6),
 palm:()=>palm3(),
 eyew:()=>crown3(['','#3a6a2a','#4a8a34','#5a9a3a','#c8b850'],1.25,'#8a6a3a',1.3),
 doak:()=>[].concat(crown3(['','#0f1c12','#152418','#1b2e1e','#223826'],1.35,'#2a1e14',2),[0,1,2,3,4].map(i=>grp3({ry:i*1.26,rz:.9},lat3(0,-1,0,2.2,0,9,5,'#2a1e14'))).flat())};
/* it2 (2026-12-09): every tree has one of 3 looks, picked from its spot, so a forest isn't copy-pasted (drawing only):
   s: size, sx / sy: wider and lower or narrower and taller, ry: turned, t: leaves a little darker or sunnier */
const TVAR=[{s:1,sx:1,sy:1,ry:0,t:0},{s:.9,sx:1.12,sy:.88,ry:2.2,t:-.14},{s:1.1,sx:.9,sy:1.12,ry:4.1,t:.12}];
const tvOf=(x,y)=>((Math.floor(x)*7+Math.floor(y)*13)%3+3)%3;
function shade3(c,t){if(!t||typeof c!=='string'||!/^#[0-9a-f]{6}$/i.test(c))return c;const n=parseInt(c.slice(1),16),T=t>0?[236,222,120]:[0,16,0],a=Math.abs(t);
 return '#'+[n>>16,n>>8&255,n&255].map((v,i)=>Math.round(v+(T[i]-v)*a).toString(16).padStart(2,'0')).join('')}
const TVM=new Map();
function tvMk(key,mk,v){if(!v)return mk;const K=key+':v'+v;let f=TVM.get(K);
 if(!f){const V=TVAR[v],c=Math.cos(V.ry),sn=Math.sin(V.ry);f=a=>mk(a).map(q=>({p:q.p.map(([x,y,z])=>[(x*c-z*sn)*V.sx,y*V.sy,(x*sn+z*c)*V.sx]),c:q.e?q.c:shade3(q.c,V.t),e:q.e}));TVM.set(K,f)}return f}
/* draw a tree model in one of its looks (sc: its usual size) */
function mTree(key,mk,x,y,sc,v){m3(key+(v?':v'+v:''),tvMk(key,mk,v),x,y,CAMYAW,8,false,{st:1,sc:sc*TVAR[v].s})}
/* it2: the magic tree's leaves breathe with light (drawing only) */
function mglow(x,y,sd){U3(x,y);const b=.5+.5*Math.sin(performance.now()/1000*1.4+sd*.05),cy=y-26*TSC,r=(17+3*b)*TSC,g=ctx.createRadialGradient(x,cy,2,x,cy,r);
 g.addColorStop(0,'rgba(235,210,255,'+(.45+.45*b)+')');g.addColorStop(.55,'rgba(180,110,255,'+(.25+.3*b)+')');g.addColorStop(1,'rgba(150,100,255,0)');
 const o=ctx.globalCompositeOperation;ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(x-r,cy-r,r*2,r*2);ctx.globalCompositeOperation=o}
function trees3(z){const o=WO[z];if(!o)return;for(const t of CHOPT[z]){const x=t.x,y=t.y+26,k=t.dt>0?'stump':t.m||(z===4&&t.k==='tree')?t.m||'acacia':TREE3[t.k]?t.k:'oak';
 UP3.push({wx:o[0]+x,wy:o[1]+y,f:()=>{OX3=o[0];OY3=o[1];U3(x,y);const v=tvOf(t.x,t.y);if(k!=='stump')sh3(x,y,(k==='acacia'?16:12)*TSC*TVAR[v].s);if(k!=='stump')tfade(o[0]+x,o[1]+y,38);if(k==='stump')m3('tr3:stump',T3M.stump,x,y,CAMYAW,8,false,{st:1,sc:1.3});else mTree('tr3:'+k,TREE3[k],x,y,TSC,v);if(k==='magic')mglow(x,y,t.x);ctx.globalAlpha=1}})}}
