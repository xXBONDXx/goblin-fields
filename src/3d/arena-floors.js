/* ---- the dungeons' floors, walls and props (list 15; it2, 2026-12-21) ----
   Modelled in Godot (tools/godot-models/arenas.gd): flr_* lie on the floor, arn_* stand. A floor is made once, when you come in: a
   repeating patch of stone (or ice, earth, boards), the pattern in its middle, what lies about, all painted from above and lit from the
   north-west, then the light of its braziers and crystals. One picture, so it costs nothing in the fight. Drawing only.
   With low detail, or no graphics card, the old painted floors and plain shapes (KHI).
   A new floor: a line in ARFL (same order as BGS and SPF). */
/* a standing model in the spot's own colours (cols: its slots; gl: which slot shines) */
const ARQ=new Map();
function arP(n,o){if(!KHI())return null;o=o||{};const F=mdl('arn_'+n);if(!F)return null;const K=n+'|'+(o.cols||'')+'|'+(o.ry||0);let R=ARQ.get(K);if(R)return R;
 R=F.map(f=>{if(!f.s)return f;const q={p:f.p,c:kTint((o.cols||[])[f.s-1]||'#8a8a8a',parseInt(f.c.slice(1,3),16)/191)};if(f.s===o.gl)q.e=1;return q});R[0]={...R[0],o:v3c(R[0].p)}; /* o: drawn with real depth (engine.js) */if(o.ry)R=grp3({ry:o.ry},R);if(ARQ.size>120)ARQ.clear();ARQ.set(K,R);return R}
/* the walls: kind -> [model, its second and third colour] ---- (elf, forge, sand, hollow and hoard are the dungeons with floors) */
const ARW={fence:c=>['#a89468'],stone:c=>[shade(c,-26)],rock:c=>[shade(c,-10)],ice:c=>[c,'#f0f8ff'],roots:c=>['#4e6e2e'],elf:c=>[shade(c,-34),'#d0a848'],forge:c=>[shade(c,-28),'#b8863a'],sand:c=>[shade(c,-34),'#2e6a92'],hollow:c=>[shade(c,-26),'#b070ff'],hoard:c=>[shade(c,-26)]};
{const old=wall3;wall3=function(kd,c){return ARW[kd]&&arP('w'+kd,{cols:[c,...ARW[kd](c)],gl:kd==='hollow'?3:0})||old(ARW[kd]&&!/^(fence|rock|ice|roots)$/.test(kd)?'stone':kd,c)}}
const arWall=A=>A.w==='stone'&&spOn()?['elf','forge','sand','hollow','hoard'][dgI()]||'stone':A.w;
for(const k of ['lrock','dtree','brz','spk','epil','ecrys','danv','dpil','dvat','vobl','hpil','hbrz','hdchest','hdgold','hdmast']){const old=PROP3[k];if(old)PROP3[k]=()=>arP(k)||old()}
/* what stands along the walls, and the corner posts: added to the fight's draw list by arena3 */
function arDress(A,L,x0,x1,y0,y1){if(!KHI())return;const kd=arWall(A),S=arSpec(),ai=arI();if(ai<0&&kd!=='fence'&&kd!=='rock'&&kd!=='ice'&&kd!=='roots')for(const x of [x0-15,x1+15])for(const y of [y0-16,y1+14])L.push({x,y,k:'apost'+A.c,mk:()=>arP('wpost',{cols:[A.c,shade(A.c,-26)]}),yw:CAMYAW});
 if(!S||!S.t)return;for(const [x,y,a] of ai>=0?arTor(ai,S.t):arTorch(S.t))L.push({x,y,k:'a'+S.t,mk:()=>arP(S.t),yw:CAMYAW+a})}
function arTorch(t){const L=[];for(let i=1;i<6;i++)L.push([AW*i/6,AY0-(t==='banner'?22:16),0]);if(t==='torch')for(let i=1;i<4;i++)L.push([AX0-14,AY0+(AY1-AY0)*i/4,Math.PI/2],[AX1+14,AY0+(AY1-AY0)*i/4,-Math.PI/2]);return L}
/* ---- painting a model from above ---- */
const ARL=[-.49,.76,-.43];
function flFaces(n,cols,o){o=o||{};const F=mdl(n);if(!F)return [];const a=o.r||0,k=o.k||1,c=Math.cos(a)*k,s=Math.sin(a)*k,m=o.fx?-1:1,L=[];
 for(const f of F){const P=f.p.map(([x,y,z])=>[x*m*c-z*s,y*k,x*m*s+z*c]);let A=P[0],B=P[1],C=P[2],ux=B[0]-A[0],uy=B[1]-A[1],uz=B[2]-A[2],vx=C[0]-A[0],vy=C[1]-A[1],vz=C[2]-A[2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;if(m<0){nx=-nx;ny=-ny;nz=-nz}
  const d=Math.hypot(nx,ny,nz);if(d<1e-6||ny/d<.02)continue;const l=f.e?1:Math.max(.42,.46+.54*(nx*ARL[0]+ny*ARL[1]+nz*ARL[2])/d/ARL[1]);let c0;
  if(f.s){const q=(cols||[])[f.s-1];if(!q)continue;const g=parseInt(f.c.slice(1,3),16)/191*l;c0=rgb3(q).map(v=>v*g)}else c0=rgb3(f.c).map(v=>v*l);
  L.push([(A[1]+B[1]+C[1])/3,A[0],A[2],B[0],B[2],C[0],C[2],'rgb('+c0.map(v=>Math.max(0,Math.min(255,Math.round(v)))).join()+')'])}
 return L.sort((p,q)=>p[0]-q[0])}
function flDraw(g,L,x,y){g.lineWidth=.35;g.lineJoin='round';for(const q of L){g.fillStyle=g.strokeStyle=q[7];g.beginPath();g.moveTo(x+q[1],y+q[2]);g.lineTo(x+q[3],y+q[4]);g.lineTo(x+q[5],y+q[6]);g.closePath();g.fill();g.stroke()}}
const flCv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
/* a repeating patch as a pattern for a canvas drawn at twice the size (sx, sy: stretched to these sizes) */
const FLW={flag:144,slab:192,ashlar:192,ice:192,plate:97};
function flPat(g,n,cols,base){const w=FLW[n]||160,c=flCv(w*2,w*2),q=c.getContext('2d');q.scale(2,2);q.fillStyle=base;q.fillRect(0,0,w,w);const L=flFaces('flr_'+n,cols);if(!L.length)return null;flDraw(q,L,0,0);const p=g.createPattern(c,'repeat');p.setTransform(new DOMMatrix([.5,0,0,.5,0,0]));return p}
/* ---- each floor ---- s: its patch, c: the patch's colours, b: what shows between; m: the pattern in the middle [model, colours, y, size]; d: what lies about
   [model, how many, colours, size from, to, how strongly, only near the walls]; p: fixed spots; l: light along the walls; t: torches or banners; v: patches of light and dark */
const GRN_=['#4a7a30','#5a8c3a','#3c6828'],BON=null;
const ARFL=[
 {s:'grass',c:['#41752f','#5c9a3e','#356628'],b:'#3a6a2a',ring:['dirt',['#b29a6a','#8a7850'],'#a8905f'],d:[['prop_tuft',46,['#5c9a3e','#6cac4a','#46802e'],1,1.6,1,1],['prop_flower',12,['#f0d050'],.9,1.2,1,1],['prop_flower',10,['#e8e8f8'],.9,1.2,1,1],['flr_rubble',5,['#8e8468'],.5,.8,1]]},
 {s:'flag',c:['#575762'],b:'#24242c',t:'torch',d:[['flr_crack',10,['#6e6e7a','#24242c'],.7,1.2,.8],['flr_moss',12,['#3e4e34','#48583a','#344230'],.6,1.2,.8],['prop_bones',9,BON,1.4,1.9,1],['flr_rubble',7,['#5e5e6a'],.6,1,1,1]],p:[...[[200,190],[600,190],[200,400],[600,400],[400,120],[400,470]].map(([x,y])=>['flr_grave',x,y,['#666672','#3a3a44']])]},
 {s:'facet',c:['#43302d'],b:'#1c1210',d:[['flr_lava',9,['','#201412'],.7,1.1,1],['flr_rubble',10,['#4e3a36'],.7,1.2,1],['flr_crack',8,['#58403a','#1c1210'],.7,1.1,.8]],p:[[100,130,1],[700,150,1.15],[120,460,1.08],[690,470,1]].map(([x,y,k])=>['flr_pool',x,y,['','#3a2824'],k,'#ff6a20'])},
 {s:'ice',c:['#8fb6cd','','#e4f4ff'],b:'#6a96b0',d:[['flr_drift',17,['#d2e4ef'],.6,1.5,.75],['flr_crack',12,['#c8e6f6','#5e8aa6'],.9,1.6,.75],['prop_ice',7,BON,.9,1.3,1,1]]},
 {s:'dirt',c:['#39452a','#2a341e'],b:'#262e1a',d:[['flr_moss',26,['#3e5a28','#4a682e','#324a22'],.8,1.7,.9],['flr_root',9,['#5a452c'],.8,1.25,1],['flr_leaves',20,['#6a5a2c','#7a4a26','#4c5a2a'],.8,1.2,.9],['prop_shroom',10,['#7a4a9a','#e8d8f0'],.8,1.3,1,1],['prop_bones',5,BON,1.3,1.7,1]],web:'#c8c8c0'},
 {s:'slab',c:['#456a68'],b:'#1c3232',d:[['flr_moss',18,['#3a7a52','#4a8a5a','#2e6644'],.7,1.4,.8],['flr_crack',9,['#5e8480','#1c3232'],.8,1.3,.8],['flr_rubble',7,['#5e7c78'],.6,1.1,1,1]],p:[[120,150,1.4,1],[680,420,1.6,1],[400,500,1.2,1]].map(([x,y,k])=>['flr_water',x,y,['#2a7898','#16506c','#c8f0ff'],k])},
 {s:'ashlar',c:['#cbaa6c'],b:'#8a6c3e',t:'torch',d:[['flr_drift',13,['#d8b878'],.8,1.7,.8],['flr_crack',9,['#dcc088','#8a6c3e'],.7,1.2,.7],['prop_bones',7,BON,1.4,1.8,1],['flr_rubble',8,['#b89860'],.6,1.1,1,1]],p:[[200,140],[600,140],[200,420],[600,420]].map(([x,y])=>['flr_glyph',x,y,['#c09c60','#7a5a34','#3a7aa0'],1.15])},
 {s:'flag',c:['#312f3b'],b:'#0e0c14',m:['flr_mrune',['#3c3948','#191722','#6d3aa6'],AH/2+10,1.75,0,.85],d:[['flr_crack',8,['#444152','#0e0c14'],.8,1.3,.9],['flr_vein',5,['','','#8a40d8'],.7,1,.7],['flr_rubble',6,['#3a3746'],.6,1,1,1]],glow:[[AW/2,AH/2+10,300,'#7a30d0',.16]]},
 {s:'facet',c:['#6c727a'],b:'#3a4048',d:[['flr_drift',20,['#c9d1da'],.7,1.7,.75],['flr_crack',9,['#868c94','#363c44'],.8,1.4,.85],['flr_rubble',12,['#747a82'],.7,1.2,1]],scorch:8},
 {s:'facet',c:['#44251d'],b:'#1a0c08',d:[['flr_lava',12,['','#1c0e0a'],.7,1.25,1],['prop_bones',9,BON,1.5,2.3,1],['flr_rubble',9,['#54322a'],.7,1.2,1]],p:[...[[100,110],[700,480]].flatMap(([x,y])=>[[0,0,1.6],[-36,14,1.1],[34,-10,1.2],[14,24,1]].map(([a,b,k])=>['flr_coins',x+a,y+b,BON,k]))],glow:[[150,165,150,'#ffc040',.12],[1050,720,150,'#ffc040',.12]]}];
const ARFF={s:'slab',c:['#322e3a'],b:'#0e0b12',m:['flr_mrune',['#3c3745','#17141c','#5c3038'],AH/2,1.9,0,.8],d:[['flr_crack',16,['#443f4e','#0e0b12'],.8,1.5,.9],['flr_vein',9,['','','#ff5a20'],.7,1.1,.7],['flr_rubble',10,['#3a3643'],.6,1.2,1,1],['prop_bones',8,BON,1.2,1.7,1]],glow:[[AW/2,AH/2,300,'#d03010',.14],[AW/2,130,220,'#ff5a20',.16]]};
const ARFM={s:'flag',c:['#45303c'],b:'#1c1016',t:'banner',m:['flr_mring',['#5a3c48','#281620','#a08c86'],AH/2+10,1.45,0,.85],d:[['flr_crack',9,['#5a4250','#1c1016'],.8,1.3,.8],['prop_bones',6,BON,.9,1.3,1,1]]};
/* the Silverbough Spire, floors 1-5 */
{const F=[['#66855a','#33472a','#a8d870',[['flr_moss',26,GRN_,.8,1.6,.85],['flr_leaves',12,['#8ab04a','#b8c860','#5a8a3a'],.8,1.2,1],['prop_tuft',14,GRN_,.9,1.3,1,1]]],['#7a849e','#3c4460','#d8e4ff',[['flr_star',22,['','','#dfe8ff'],.6,1.2,.8],['flr_leaves',7,['#c8d0e8','#a8b4d8','#8a98c0'],.8,1.1,1]]],
  ['#5c6c66','#2a3834','#9ae8c8',[['flr_moss',20,['#3e6e5a','#4a7e66','#345e4c'],.8,1.5,.85],['prop_shroom',12,['#4ac0a0','#d8fff0'],.8,1.3,1,1],['flr_root',6,['#4e4a38'],.8,1.2,1],['flr_crack',7,['#768680','#2a3834'],.8,1.2,.8]]],['#424a76','#1c2244','#b8c8ff',[['flr_star',40,['','','#c8d4ff'],.5,1.3,.9],['flr_vein',5,['','','#6a86e8'],.7,1,.6]]],['#aaa28a','#5e5640','#ffe08a',[['flr_star',18,['','','#e8c050'],.8,1.3,.9],['flr_leaves',10,['#e8c860','#f0dc90','#c8a040'],.8,1.2,1]]]];
 ARFL.sp=F.map(([a,b,c,d],i)=>({s:'flag',c:[a],b,m:['flr_mleaf',[shade(a,10),b,c],SPBY,1,0,.72],d,glow:[[AW/2,SPBY,250,c,.12]]}));
 /* the Deepforge: plates (each one can heat up, so each is a plate of its own) */
 ARFL.df=[['#4c464a','#1a1214','#7a6860'],['#504c46','#1c1612','#a88c4c'],['#484a50','#181a1e','#9a9aa8'],['#4c3c38','#1c100e','#b8683a'],['#40323a','#180c10','#d0943c']].map(([a,b,c])=>({s:'plate',c:[a,b,c],b,t:'torch',d:[]}));
 /* the Sunspire Vault: the mirrors' stands and the bosses' spots are where they were */
 ARFL.sv=[['#c8a868','#7a5a34','#ecca78'],['#98b0a8','#4a6a6a','#c8f0f0'],['#b08a5a','#5a3a24','#dcb474'],['#9a8aa0','#4a3a5a','#ccb4e4'],['#c89440','#6a3a14','#ffd868']].map(([a,b,c],i)=>({s:'ashlar',c:[a],b,m:['flr_msun',[shade(a,8),b,c],AH/2,1,0,.8],d:[['flr_drift',6,[shade(a,14)],.8,1.5,.6],['flr_crack',6,[shade(a,22),b],.7,1.1,.6],['flr_rubble',6,[shade(a,-8)],.6,1,1,1]],q:[...VTS[i].map(([x,y])=>['flr_ring',x,y,['',b],1,null,.8]),...VTM[i].map(([x,y])=>['flr_pad',x,y,['',b,c]])]}));
 /* the Hollow Throne */
 ARFL.ht=[['#5a5666','#2a2834','#9a94b4'],['#54486a','#261e36','#a888d8'],['#7a8698','#3a4454','#d0e0f4'],['#33304a','#16142a','#7a6cc0'],['#4a3560','#1e1230','#b070f0']].map(([a,b,c],i)=>({s:'slab',c:[a],b,m:['flr_mrune',[shade(a,8),b,c],AH/2,1.02,0,.75],d:[['flr_crack',15,[shade(a,20),b],.8,1.5,.85],['flr_vein',i===4?7:i===1?4:2,['','',c],.6,1,.55],['flr_rubble',9,[shade(a,6)],.6,1.1,1,1]],glow:[[AW/2,AH/2,230,c,.1]]}));
 /* the Sunken Hoard: 1 wet steps, 2 and 3 ship's boards, 4 drowned stone, 5 the hoard */
 ARFL.hd=[['#74745e','#3a3a2a','#c8b070','flag'],['#6e5a42','#2a2014','#c8a860','planks'],['#5c5040','#241e14','#b89a58','planks'],['#768686','#34403e','#a8d8d8','slab'],['#826c42','#3a2e14','#f0cc58','flag']].map(([a,b,c,s],i)=>({s,c:[a,b],b,m:['flr_mcomp',[shade(a,12),b,c],AH/2,1,0,.6],d:[['flr_water',s==='planks'?5:8,[['#3f8080','#3a6e70','#346468','#58b0c0','#3f8080'][i],shade(b,6),'#c8f0f0'],.7,1.5,.72],['flr_moss',12,['#3e6a4e','#4a7a58','#345a42'],.6,1.2,.8],['flr_coins',[5,5,7,6,16][i],BON,.5,[.8,.8,.9,.8,1.3][i],1,1],['prop_shell',7,BON,.8,1.2,1]]}))}
const arSpec=()=>mode==='mayhem'?ARFM:mode==='fone'?ARFF:mode==='keep'?null:spOn()?[ARFL.sp,ARFL.df,ARFL.sv,ARFL.ht,ARFL.hd][dgI()][cur%SPFN]:ARFL[cur];
/* the light each standing thing throws on the floor: [colour, how far, how strong] */
const ARGL={brz:['#ff9a40',150,.3],hbrz:['#9a50ff',160,.34],epil:['#c8ecff',120,.2],ecrys:['#b8a0ff',120,.26],lrock:['#ff6a20',110,.26],dpil:['#ff8a30',110,.24],vobl:['#ffd870',140,.2],crys:['#d0f0ff',110,.22],hpil:['#9a50ff',110,.24],torch:['#ff9a40',150,.26],hdgold:['#ffc848',100,.16],hdchest:['#ffc848',100,.16]};
function flGlow(g,x,y,r,c,a){const q=rgb3(c).join(),G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,'rgba('+q+','+a+')');G.addColorStop(.45,'rgba('+q+','+a*.42+')');G.addColorStop(1,'rgba('+q+',0)');g.fillStyle=G;g.fillRect(x-r,y-r,r*2,r*2)}
let FLRC=[],FLGR=null;
/* the floor you're on, made the first time it's asked for; the last two are kept */
function arFloor(){if(!KHI())return null;const S=arSpec();if(!S)return null;let q=FLRC.find(q=>q[0]===S);if(q)return q[1];const c=flMake(S);if(!c)return null;FLRC.push([S,c]);if(FLRC.length>2)FLRC.shift();return c}
function flMake(S){const ai=arI();let sd=7+S.s.length*31+S.c[0].charCodeAt(2)*7+S.c[0].charCodeAt(4)*13;const rn=()=>{sd=(sd*16807)%2147483647;return (sd&65535)/65536},c=flCv(AW*2,AH*2),g=c.getContext('2d');g.scale(2,2);
 const memo=new Map(),put=(n,x,y,cols,k,a,v,fx)=>{const r=v==null?0:v*Math.PI/4+.2,K=n+'|'+(cols||'')+'|'+Math.round((k||1)*5)+'|'+v+'|'+fx;let L=memo.get(K);if(!L)memo.set(K,L=flFaces(n,cols,{r,k:Math.round((k||1)*5)/5,fx}));if(a!=null&&a<1){ /* a see-through thing: painted aside first, so its faces don't show each other */
   let R=0;for(const q of L)for(let i=1;i<7;i++)R=Math.max(R,Math.abs(q[i]));R=Math.ceil(R)+1;const t=flCv(R*4,R*4),h=t.getContext('2d');h.scale(2,2);flDraw(h,L,R,R);g.globalAlpha=a;g.drawImage(t,x-R,y-R,R*2,R*2);g.globalAlpha=1}else flDraw(g,L,x,y)};
 g.fillStyle=S.b;g.fillRect(0,0,AW,AH);
 if(S.s==='plate'){const L=flFaces('flr_plate',S.c);if(!L.length)return null;const t=flCv(194,194),h=t.getContext('2d');h.scale(2,2);h.fillStyle=S.b;h.fillRect(0,0,97,97);flDraw(h,L,0,0);for(let i=0;i<DFC*DFR;i++){const [x,y]=dfMid(i);g.drawImage(t,x-DFPW/2+.8,y-DFPH/2+.8,DFPW-1.6,DFPH-1.6);g.fillStyle=(i*7+Math.floor(i/DFC)*5)%4<2?'rgba(0,0,0,.09)':'rgba(255,230,200,.03)';g.fillRect(x-DFPW/2,y-DFPH/2,DFPW,DFPH)}}
 else{const p=flPat(g,S.s,S.c,S.b);if(!p)return null;g.fillStyle=p;g.fillRect(0,0,AW,AH)}
 /* broad patches of lighter and darker ground, so the repeat doesn't show */
 for(let i=0;i<26;i++)flGlow(g,rn()*AW,rn()*AH,90+rn()*150,i%2?'#000000':'#fff0d8',i%2?.13:.06);
 if(S.ring){const [n,cs,b]=S.ring,p=flPat(g,n,cs,b),cx=AW/2,cy=AH/2+10,E=[];for(let i=0;i<90;i++){const a=i/90*6.2832,w=1+.035*Math.sin(a*5+1)+.025*Math.sin(a*11)+.02*(rn()-.5);E.push([cx+Math.cos(a)*262*AK*w,cy+Math.sin(a)*172*AK*w])}
  const path=k=>{g.beginPath();E.forEach(([x,y])=>g.lineTo(cx+(x-cx)*k,cy+(y-cy)*k));g.closePath()};g.fillStyle='rgba(30,40,14,.35)';path(1.02);g.fill();g.fillStyle=p;path(1);g.fill();flGlow(g,cx,cy,250*AK,'#5a4628',.2);
  E.forEach(([x,y],i)=>{put('flr_moss',x+rn()*16-8,y+rn()*12-6,GRN_,.4+(i%3)*.2,1,i%5);if(i%2)put('prop_tuft',x+rn()*20-10,y+rn()*16-8,['#5c9a3e','#6cac4a','#46802e'],1.2,1,i%5)})}
 /* what lies about: nothing sits on the middle pattern, or half in a wall */
 const M=S.m,mr=M?{flr_mleaf:178,flr_msun:155,flr_mrune:124,flr_mring:194,flr_mcomp:124}[M[0]]*M[3]:0,my=M?M[2]:0;
 for(const [n,N,cs,k0,k1,a,edge] of S.d||[])for(let i=0,t=0;i<N&&t<N*12;t++){const k=k0+rn()*(k1-k0),x=AX0+24+rn()*(AX1-AX0-48),y=AY0+20+rn()*(AY1-AY0-40);if(M&&Math.hypot(x-AW/2,y-my)<mr+(n==='flr_star'?6:24)*k)continue;{const w=ai>=0?arF(x,y,ai):Math.min(x-AX0,AX1-x,y-AY0,AY1-y);if(ai>=0&&w<16||edge&&w>(S.ring?90:75))continue}i++;put(n,x,y,cs,k,a,Math.floor(rn()*8),rn()<.5)}
 for(const [n,x,y,cs,k,gl,a] of (S.p||[]).map(q=>[q[0],q[1]*AK,q[2]*AK,...q.slice(3)]).concat(S.q||[])){put(n,x,y,cs,k,a);if(gl){g.globalCompositeOperation='lighter';flGlow(g,x,y,130*(k||1),gl,.3);g.globalCompositeOperation='source-over'}}
 if(M){const big=flFaces(M[0],M[1],{k:M[3]}),paint=h=>flDraw(h,big,AW/2,my);if(M[5]){const t=flCv(AW*2,AH*2),h=t.getContext('2d');h.scale(2,2);paint(h);g.globalAlpha=M[5];g.drawImage(t,0,0,AW,AH);g.globalAlpha=1}else paint(g)}
 if(S.p&&S.m)0;for(const q of S.q||[])if(M)put(q[0],q[1],q[2],q[3],q[4],q[6]); /* the Vault's stands lie over its sun */
 if(S.web)for(const [x,y,a] of [[AX0,AY0,0],[AX1,AY0,2],[AX1,AY1,4],[AX0,AY1,6]]){const L=flFaces('flr_web',['','',S.web],{r:a*Math.PI/4,k:1.25}),[u,v]=ai>=0?arBy(x,y,4,ai):[x,y];g.globalAlpha=.6;flDraw(g,L,u,v);g.globalAlpha=1}
 for(let i=0;i<(S.scorch||0);i++){const x=90+rn()*(AW-180),y=100+rn()*(AH-180),r=26+rn()*20;flGlow(g,x,y,r,'#0a0a12',.75);const L=flFaces('flr_vein',['','','#e8e27a'],{r:rn()*6,k:.45+rn()*.2});g.globalAlpha=.55;flDraw(g,L,x,y);g.globalAlpha=1}
 /* shade under the walls, then the light of what stands here */
 const w=70;if(ai<0)for(const [x0,y0,x1,y1,X,Y,Wd,Hd] of [[0,AY0-8,0,AY0+w,0,0,AW,AY0+w],[0,AY1+8,0,AY1-w,0,AY1-w,AW,AH-AY1+w],[AX0-8,0,AX0+w,0,0,0,AX0+w,AH],[AX1+8,0,AX1-w,0,AX1-w,0,AW-AX1+w,AH]]){const G=g.createLinearGradient(x0,y0,x1,y1);G.addColorStop(0,'rgba(0,0,0,.42)');G.addColorStop(.35,'rgba(0,0,0,.16)');G.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=G;g.fillRect(X,Y,Wd,Hd)}
 g.globalCompositeOperation='lighter';const A=mode==='mayhem'?ARN3M:mode==='fone'?ARN3F:(spOn()?ARN3S[cur]:ARN3[cur]);
 if(A)for(const [k,x0,y0] of A.p)if(ARGL[k]){const [x,y]=ai>=0?arBy(x0*AK,y0*AK,40,ai):[x0*AK,y0*AK];flGlow(g,x,y,ARGL[k][1]*1.25,ARGL[k][0],ARGL[k][2])}
 if(S.t==='torch')for(const [x,y,a,ix,iy] of ai>=0?arTor(ai,'torch'):arTorch('torch'))flGlow(g,x+(ix!=null?ix:a?Math.sign(a)*20:0),y+(iy!=null?iy:a?0:24),ARGL.torch[1],ARGL.torch[0],ARGL.torch[2]);
 for(const [x,y,r,cl,a] of S.glow||[])flGlow(g,x,y,r,cl,a);g.globalCompositeOperation='source-over';
 if(!FLGR){FLGR=flCv(256,256);const h=FLGR.getContext('2d');for(let y=0;y<256;y+=4)for(let x=0;x<256;x+=4){const v=Math.random();h.fillStyle=v<.5?'rgba(0,0,0,'+v*.12+')':'rgba(255,255,255,'+(v-.5)*.09+')';h.fillRect(x,y,4,4)}}
 g.fillStyle=g.createPattern(FLGR,'repeat');g.fillRect(0,0,AW,AH); /* the game's own fine grain */
 return c}
/* the old keep's floor, as a repeating pattern */
let KFLP=null;
function kFloorP(){if(!KHI())return ctx.createPattern(kFloor(),'repeat');if(KFLP)return KFLP;const n=432,c=flCv(n*2,n*2),g=c.getContext('2d');g.scale(2,2);const p=flPat(g,'flag',['#46464e'],'#18181c');if(!p)return ctx.createPattern(kFloor(),'repeat');g.fillStyle=p;g.fillRect(0,0,n,n);
 for(const [m,x,y,k,r,cs,a] of [['flr_crack',90,120,1.2,.4,['#5a5a64','#18181c']],['flr_crack',310,300,1,2,['#5a5a64','#18181c']],['flr_moss',250,90,1.3,0,['#36462a','#425434','#2c3a24']],['flr_moss',80,330,1.1,2,['#36462a','#425434','#2c3a24']],['flr_rubble',350,170,1,1,['#54545e']],['flr_rubble',190,250,.8,3,['#54545e']],['prop_bones',150,390,1.2,1],['flr_leaves',330,390,.9,0,['#4e4630','#5a4a2c','#40402a']]])flDraw(g,flFaces(m,cs,{r,k}),x,y);
 KFLP=ctx.createPattern(c,'repeat');KFLP.setTransform(new DOMMatrix([.5,0,0,.5,0,0]));return KFLP}
