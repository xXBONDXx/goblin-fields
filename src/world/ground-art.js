/* ---- the open world's ground in detail (list 14; it2, 2026-12-21) ----
   The land's colours and shapes are still worked out by wcol (ground.js), one spot per 4 world px. Here those spots become ground you can look
   at: each kind of ground (GD) gets its own smoothed colours, a repeating patch modelled in Godot (tools/godot-models/ground.gd, seen from
   above and lit from the north-west) and a soft edge, painted over each other into one picture per tile (t.h, one pixel per world px).
   The old areas' own pictures (town, lakeside, woods...) go through the same (grArea), so there's no seam between them and the wild.
   Drawing only. With low detail, or no graphics card, the old 4 px ground (KHI).
   A new kind of ground: a name in GD, a line in GDP, and say where it is (GKD in wcol, or GKK by kind of land). */
const GD={grass:0,woods:1,dry:2,crop:3,mud:4,dirt:5,sand:6,snow:7,ice:8,rock:9,flag:10,cobble:11,marsh:12,water:13,lava:14,keep:15};
let GKD=0; /* the kind of ground wcol just gave the colour of */
const GKK={sea:13,lake:13,river:13,meadow:0,forest:1,pine:1,elder:1,snow:7,ice:8,peak:9,hill:9,sand:6,mesa:9,steppe:2,ash:9,lava:14,mire:4,grove:0,farm:3,ruins:0,crag:9,highland:0,beach:6,isle:0,cliff:9,marsh:4};
/* each kind: [its patch, how wide the patch is, the greys of its slots, what shows between, how strongly it's marked]. Strength 0: the patch's own
   colours, not the land's (lava) */
const GDP=[['gnd_grass',224,[128,160,96],110,1.1],['gnd_woods',224,[128,158,102],100,1],['gnd_dry',224,[124,150,110],112,1],['gnd_crop',224,[134,158,112],92,1],['gnd_mud',224,[128,92,150],104,1],
 ['gnd_dirt',224,[128,104,152],110,1],['gnd_sand',224,[128,112,150],120,1],['gnd_snow',224,[128,120,170],120,.8],['flr_ice',192,[128,128,176],96,1],['gnd_rock',224,[128,112,144],96,1.1],
 ['flr_flag',144,[132,90,150],64,1],['gnd_cobble',224,[134,90,150],58,1],['gnd_water',224,[128,120,150],120,.55],['gnd_water',224,[128,120,176],116,.95],['gnd_lava',224,['','#4a231a','#a03a14'],'#ff7c1e',0]];
const GRM=8; /* spots made past each edge of a tile, so its smoothing meets the next tile's */
const GRPT=[];
/* a kind's patch as a picture whose average is mid grey (128 = leaves the land's colour alone) */
function grPatch(k){let q=GRPT[k];if(q)return q;const [n,w,gs,bt,am]=GDP[k],L=flFaces(n,gs.map(v=>typeof v==='string'?v:'#'+v.toString(16).padStart(2,'0').repeat(3)));if(!L.length)return null;const c=flCv(w,w),g=c.getContext('2d',{willReadFrequently:true}),b=flCv(w*2,w*2),h=b.getContext('2d');
 h.scale(2,2);h.fillStyle=am?'rgb('+bt+','+bt+','+bt+')':bt;h.fillRect(0,0,w,w);flDraw(h,L,0,0);g.imageSmoothingEnabled=true;g.drawImage(b,0,0,w,w);if(!am)return GRPT[k]=c;const I=g.getImageData(0,0,w,w),D=I.data;let s=0;for(let i=0;i<D.length;i+=4)s+=D[i];s/=D.length/4;
 for(let i=0;i<D.length;i+=4){const v=cl(128+(D[i]-s)*am,0,255);D[i]=D[i+1]=D[i+2]=v}g.putImageData(I,0,0);return GRPT[k]=c}
/* paint ground: src = its colours (a canvas, one pixel per spot), K = each spot's kind, N x M spots, (X, Y) the world spot of its corner */
let GRT=null;
function grPaint(src,K,N,M,X,Y){const w=N*4,h=M*4,out=flCv(w,h),g=out.getContext('2d'),n=new Array(256).fill(0);for(let i=0;i<K.length;i++)n[K[i]]++; /* (255: nothing there) */
 const T=GRT||(GRT=[0,1,2,3].map(()=>flCv(4,4))),size=(c,a,b)=>{if(c.width!==a||c.height!==b){c.width=a;c.height=b}const q=c.getContext('2d');q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-over';q.globalAlpha=1;q.clearRect(0,0,a,b);return q};
 let first=!n[255],big=0;for(let k=1;k<15;k++)if(n[k]>n[big])big=k;
 const order=[big,...[...Array(16).keys()].filter(k=>k!==big&&n[k])];
 for(const k of order){if(!n[k])continue;
  const mq=size(T[0],N,M),I=mq.createImageData(N,M),D=I.data;for(let i=0;i<K.length;i++)if(K[i]===k)D[i*4+3]=255;mq.putImageData(I,0,0); /* where it is */
  if(k===GD.keep){const q=size(T[1],N,M);q.drawImage(src,0,0,N,M);q.globalCompositeOperation='destination-in';q.drawImage(T[0],0,0);g.imageSmoothingEnabled=false;g.drawImage(T[1],0,0,w,h);continue}
  const pt=grPatch(k);if(!pt)return null;
  /* its colours, smoothed over 16 world px and spread a little past its edge */
  const q1=size(T[1],N,M);q1.drawImage(src,0,0,N,M);q1.globalCompositeOperation='destination-in';q1.drawImage(T[0],0,0);
  const a=Math.ceil(N/4),b=Math.ceil(M/4),q2=size(T[2],a,b);q2.imageSmoothingEnabled=true;q2.imageSmoothingQuality='high';q2.drawImage(T[1],0,0,N/4,M/4);
  if(first)for(let i=0;i<5;i++){q2.globalCompositeOperation='destination-over';const s=2<<i;q2.drawImage(T[2],-s/2,-s/2,a+s,b+s)}q2.globalCompositeOperation='source-over';
  const q3=size(T[3],w,h);q3.imageSmoothingEnabled=true;for(let i=0;i<7;i++)q3.drawImage(T[2],0,0,a*16,b*16);
  if(first){q3.globalCompositeOperation='destination-over';q3.fillStyle=grAvg(T[2],a,b);q3.fillRect(0,0,w,h)}
  q3.globalCompositeOperation=GDP[k][4]?'overlay':'source-over';const p=q3.createPattern(pt,'repeat'),W_=pt.width,mod=v=>-(((v%W_)+W_)%W_);p.setTransform(new DOMMatrix([1,0,0,1,mod(X),mod(Y)]));q3.fillStyle=p;q3.fillRect(0,0,w,h);
  if(!first){const q=q3;if(GDE[k]){const [ec,eo,ea]=GDE[k],e=size(T[1],N,M);e.drawImage(T[0],0,0);e.globalCompositeOperation='source-in';e.fillStyle=ec;e.fillRect(0,0,N,M);g.imageSmoothingEnabled=true;g.globalAlpha=ea;for(const [dx,dy] of [[eo,0],[-eo,0],[0,eo],[0,-eo]])g.drawImage(T[1],dx,dy,w,h);g.globalAlpha=1}
   q.globalCompositeOperation='destination-in';q.imageSmoothingEnabled=true;if(k===GD.flag||k===GD.cobble)q.drawImage(T[0],0,0,w,h);else{const N2=N>>1,M2=M>>1,e=size(T[2],N2,M2);e.imageSmoothingEnabled=true;e.drawImage(T[0],0,0,N2,M2);q.drawImage(T[2],0,0,w,h)}} /* (half as fine: no steps along a shore) */
  g.drawImage(T[3],0,0);first=false}
 return out}
/* an edge under a kind: [colour, how wide, how strong] */
const GDE={10:['#2a2620',2,.4],11:['#2e2a22',2.5,.5],13:['#e8f6f0',5,.3],14:['#1a0c08',6,.5],12:['#2c3a2c',3,.3]};
function grAvg(c,a,b){const t=flCv(1,1),g=t.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(c,0,0,a,b,0,0,1,1);const d=g.getImageData(0,0,1,1).data;return 'rgb('+d[0]+','+d[1]+','+d[2]+')'}
/* ---- a tile of the wild ---- its detailed picture, or null while it isn't there (then the plain one shows). Made in spare time, nearest first */
let GRQ=[],GRL=[];
function grTile(t,px,py){if(!KHI())return null;if(t.h){t.u=performance.now();return t.h}if(t.id||t.hq)return null;if(!t.raw){if(!t.M&&t.k===null){TILES.delete(t.i+','+t.j)}return null}
 const dx=Math.max(WX0+t.i*TL-px,0,px-WX0-(t.i+1)*TL),dy=Math.max(WY0+t.j*TL-py,0,py-WY0-(t.j+1)*TL);if(dx*dx+dy*dy>1500*1500)return null;t.hq=1;t.hd=dx*dx+dy*dy;GRQ.push(t);if(!TPUMP)TPUMP=idle(tilePump)||1;return null}
function grWork(){if(!GRQ.length)return;GRQ.sort((a,b)=>a.hd-b.hd);const t=GRQ.shift();t.hq=0;if(t.f){t.f();return}if(!t.raw)return;const N=TLPX+t.M*2,s=flCv(N,N);s.getContext('2d').putImageData(t.raw,0,0);
 const X=WX0+t.i*TL-t.M*4,Y=WY0+t.j*TL-t.M*4,c=grPaint(s,t.k,N,N,X,Y);if(!c)return;const h=flCv(TL+6,TL+6),g=h.getContext('2d');g.drawImage(c,3-t.M*4,3-t.M*4);g.translate(3,3); /* (3 px of the next tiles all round, so no gap shows between them) */t.hq=1;let L=null,n=0;const step=()=>{if(!t.raw){t.hq=0;return}if(!L){L=[];clEach(WX0+t.i*TL,WY0+t.j*TL,(...a)=>L.push(a));GRQ.push({hd:-1,f:step});return}const t0=performance.now();while(n<L.length&&performance.now()-t0<4)grMark(t,g,...L[n++]);if(n<L.length){GRQ.push({hd:-1,f:step});return}t.hq=0;t.h=h;t.u=performance.now();grKeep(t)};GRQ.push({hd:-1,f:step})} /* (what lies on it is painted a little at a time, so no frame waits for it) */
function grKeep(t){GRL.push(t);if(GRL.length>(VFR>1?40:26)){GRL.sort((a,b)=>a.u-b.u);const o=GRL.shift();o.h=null}}
/* the marks clPaint makes in the old tiles, as things lying on the ground: [model, sizes from, to, how strongly, light or dark versions of the ground's colour (or colours of their own)] */
const GRMK={peb:['flr_rubble',.35,.6,1,[1.12]],tuft:['prop_tuft',1,1.5,1,[1,1.18,.84]],leaf:['flr_leaves',.7,1,.95,['#8a5a2a','#a8742e','#6e4a24']],twig:['flr_root',.3,.45,.9,['#5a4630']],
 drift:['flr_drift',.5,1.1,.55,[1.1]],crack:['flr_crack',.5,.9,.7,[1.12,.66]],pud:['flr_water',.4,.7,.75,['#4a6a62','#2e3a30','#a8c4bc']],ember:['flr_vein',.25,.4,.9,['','','#f07a24']],dots:['',1,1,1,null]};
/* a small flower from above: five petals round a yellow middle */
function grFlow(c,v){const K='fl'+c+v;let q=GRSP.get(K);if(q)return q;const n=flCv(8,8),g=n.getContext('2d'),r=1.1+v%3*.25;g.fillStyle='rgba(20,40,14,.35)';g.beginPath();g.arc(4.4,4.7,r*1.7,0,7);g.fill();g.fillStyle=c;for(let i=0;i<5;i++){const a=i*1.257+v;g.beginPath();g.arc(4+Math.cos(a)*r,4+Math.sin(a)*r,r*.72,0,7);g.fill()}g.fillStyle='#f0c030';g.beginPath();g.arc(4,4,r*.6,0,7);g.fill();q=[n,4];GRSP.set(K,q);return q}
const GRSP=new Map(),GRFC=['#e8e4f0','#f0d048','#e08aa0','#a8b8f0'];
function grSprite(n,cs,k,v){if(!n)return grFlow(cs[0],v);const K=n+'|'+cs+'|'+k+'|'+v;let q=GRSP.get(K);if(q)return q;const L=flFaces(n,cs,{r:v*.785+.2,k});let R=1;for(const f of L)for(let i=1;i<7;i++)R=Math.max(R,Math.abs(f[i]));R=Math.ceil(R)+1;const c=flCv(R*2,R*2);flDraw(c.getContext('2d'),L,R,R);q=[c,R];if(GRSP.size>900)GRSP.clear();GRSP.set(K,q);return q}
function grMark(t,g,x,y,m,s0){const X0=WX0+t.i*TL,Y0=WY0+t.j*TL,D=t.raw.data,N=TLPX+t.M*2;const G=GRMK[m];if(!G)return;let s=s0;const r=()=>(s=(s*16807)%2147483647)/2147483647,a=cl(Math.floor((x-X0)/4)+t.M,0,N-1),b=cl(Math.floor((y-Y0)/4)+t.M,0,N-1),kd=t.k[b*N+a];if(kd>=10)return;
  const put=(dx,dy)=>{const k=Math.round((G[1]+r()*(G[2]-G[1]))*5)/5||.2,o=(b*N+a)*4,cs=G[4]?G[4].map(u=>typeof u==='string'?u:'#'+[0,1,2].map(j=>(cl(Math.round(D[o+j]*u/20)*20,0,255)).toString(16).padStart(2,'0')).join('')):[GRFC[Math.floor(r()*4)]],[c,R]=grSprite(G[0],cs,k,Math.floor(r()*8));g.globalAlpha=G[3];g.drawImage(c,Math.round(x-X0+dx-R),Math.round(y-Y0+dy-R));g.globalAlpha=1};
  const n=m==='tuft'?2+Math.floor(r()*3):m==='dots'?3+Math.floor(r()*4):1;for(let i=0;i<n;i++)put(i?(r()-.5)*36:0,i?(r()-.5)*26:0)}
/* ---- the old areas' own pictures ---- their ground is told from its colours; whatever isn't plainly ground (planks, tiles, lily pads) stays as it was painted */
const GRAR={};
function grArea(c,z,fn,then){if(!KHI()||c.width<8)return c;let q=GRAR[z];if(q&&q.src===c)return q.c||c;q=GRAR[z]={src:c,c:null};GRQ.push({hd:-1,f:()=>{q.c=grAreaMk(c,z,fn);if(then)then(q.c.getContext('2d'))}});if(!TPUMP)TPUMP=idle(tilePump)||1;return c}
function grAreaMk(c,z,fn){const N=Math.ceil(c.width/4),M=Math.ceil(c.height/4),s=flCv(N,M),g=s.getContext('2d',{willReadFrequently:true}),F=c.getContext('2d').getImageData(0,0,c.width,c.height).data,I=g.createImageData(N,M),D=I.data,K=new Uint8Array(N*M),o=WO[z]||[0,0];
 const G=z===18?GD.woods:GD.grass;for(let j=0;j<M;j++)for(let i=0;i<N;i++){let r=0,e=0,b=0,n=0,al=0;for(let y=j*4;y<Math.min(c.height,j*4+4);y++)for(let x=i*4;x<Math.min(c.width,i*4+4);x++){const p=(y*c.width+x)*4;const l=F[p+3]/255;al+=l;r+=F[p]*l;e+=F[p+1]*l;b+=F[p+2]*l;n++}const q=j*N+i;if(al<n*.45){K[q]=255;continue}r/=al;e/=al;b/=al;D[q*4]=r;D[q*4+1]=e;D[q*4+2]=b;D[q*4+3]=255;K[q]=fn?fn(r,e,b):grKind(r,e,b,z,G)}
 /* a small speck of something else in the middle of other ground is a thing (a flower, a pad): it stays */
 const K2=K.slice();for(let j=0;j<M;j++)for(let i=0;i<N;i++){const k=K[j*N+i];if(k===GD.keep||k===255)continue;let n=0,t=0;for(let y=Math.max(0,j-2);y<=Math.min(M-1,j+2);y++)for(let x=Math.max(0,i-2);x<=Math.min(N-1,i+2);x++){t++;if(K[y*N+x]===k)n++}if(n<t*.3)K2[j*N+i]=GD.keep}
 g.putImageData(I,0,0);const p=grPaint(s,K2,N,M,o[0],o[1]);if(!p)return c;
 if(K2.includes(GD.keep)){const m=flCv(N,M),mq=m.getContext('2d'),J=mq.createImageData(N,M);for(let i=0;i<K2.length;i++)if(K2[i]===GD.keep)J.data[i*4+3]=255;mq.putImageData(J,0,0);const t=flCv(c.width,c.height),q=t.getContext('2d');q.drawImage(c,0,0);q.globalCompositeOperation='destination-in';q.imageSmoothingEnabled=false;q.drawImage(m,0,0,N*4,M*4);p.getContext('2d').drawImage(t,0,0)}
 if(p.width===c.width&&p.height===c.height)return p;const t=flCv(c.width,c.height);t.getContext('2d').drawImage(p,0,0);return t}
function grKind(r,e,b,z,G){const lo=Math.min(r,e,b),hi=Math.max(r,e,b);if(b>r+15&&b>=e-6)return GD.water;if(e>r+10&&e>b+12||e>=r-6&&e>b+45&&r<200)return G;if(z===14||z===15)return hi-lo<50&&r>95?GD.flag:GD.keep;
 if(hi-lo<42&&r>95)return GD.cobble;if(r>195&&e>165&&b<190)return GD.sand;if(z===6)return GD.keep;if(r>=e&&e>=b)return GD.dirt;return GD.keep}
/* the city's streets, the grounds before a dungeon's door, the floors of the mines: the same, each with its own idea of what's what */
const grCity=(r,e,b)=>e>r+4?GD.keep:GD.cobble;
const grDoor=(r,e,b)=>{const hi=Math.max(r,e,b),lo=Math.min(r,e,b);return e>r+20&&e>b+20?GD.grass:hi-lo>95||b>r+30?GD.keep:GD.flag};
const grCave=(z,c)=>grArea(c,'cave'+z,(r,e,b)=>r>170&&r>b+90?GD.lava:r>b+38&&z===19?GD.keep:GD.rock,g=>{if(z===10||z===SKZ)skFloor(g,z);cvDark(g,z,CPAL[z][4]);g.font='bold 9px "Courier New",monospace';g.textAlign='center';g.fillStyle='#d8c8a0';if(CAVE[z].up)g.fillText(caveOut(z)?'OUT':'UP',120,140);if(CAVE[z].dn&&z!==13)g.fillText('DOWN',680,508)});
/* ---- the big world map ---- painted once, the first time it's opened: the small map (MMC) twice as fine and smoothed, waves on the water, and the
   woods and mountains standing on it as little Godot models. The minimap keeps the small one */
let GRMAP=null;
function grSym(n,cs,k){const F=mdl(n);if(!F)return null;const L=[];for(const f of F){const q=f.p.slice(0,3),u=q[1].map((v,i)=>v-q[0][i]),w=q[2].map((v,i)=>v-q[0][i]);let nx=u[1]*w[2]-u[2]*w[1],ny=u[2]*w[0]-u[0]*w[2],nz=u[0]*w[1]-u[1]*w[0];const d=Math.hypot(nx,ny,nz)||1;nx/=d;ny/=d;nz/=d;if(ny*.6+nz*.8<=0)continue;
  const l=cl(.62+.5*(-.55*nx+.7*ny+.25*nz),.35,1.15),c=f.s?rgb3((cs||[])[f.s-1]||'#888888').map(v=>v*parseInt(f.c.slice(1,3),16)/191):rgb3(f.c);L.push([q.reduce((s,p)=>s+p[2]*.8+p[1]*.6,0),f.p.map(p=>[p[0]*k,(p[2]*.5-p[1]*.9)*k]),'rgb('+c.map(v=>cl(Math.round(v*l),0,255)).join()+')'])}
 let X=1,Y=1,B=1;for(const f of L)for(const [x,y] of f[1]){X=Math.max(X,Math.abs(x));Y=Math.max(Y,-y);B=Math.max(B,y)}X=Math.ceil(X)+2;Y=Math.ceil(Y)+2;B=Math.ceil(B)+2;const c=flCv(X*2,Y+B),g=c.getContext('2d');L.sort((a,b)=>a[0]-b[0]);
 const all=()=>{for(const f of L){g.fillStyle=g.strokeStyle=f[2];g.beginPath();f[1].forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](X+x,Y+y));g.closePath();g.fill();g.stroke()}};g.lineWidth=.3;all();
 const o=flCv(X*2,Y+B),h=o.getContext('2d');for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]])h.drawImage(c,a*.7,b*.7);h.globalCompositeOperation='source-in';h.fillStyle='rgba(16,22,14,.8)';h.fillRect(0,0,X*2,Y+B);h.globalCompositeOperation='source-over';h.drawImage(c,0,0);return [o,X,Y]}
/* what stands on each kind of land on the map: [models, their colours, size, one per this many cells] */
const GRMS={peak:['#8a8a92','#f2f6fa',1],hill:['#8a7458','#86925a',.62],mesa:['#a8583a','#c07a4a',.7],crag:['#7e6e8e','#9a8aac',.8],cliff:['#6a5a50','#8a7a6a',.6]};
function grMap(){if(!KHI()||!MMC)return MMC;if(GRMAP&&GRMAP.src===MMC)return GRMAP.c;const Q=2,w=MMC.width,h=MMC.height,c=flCv(w*Q,h*Q),g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(MMC,0,0,w*Q,h*Q);
 const T={},S=(k,n,cs,s)=>T[k]||(T[k]=grSym(n,cs,s)),at=(x,y)=>[(x-WX0)*MAPK*Q,(y-WY0)*MAPK*Q],put=(s,x,y)=>{if(s)g.drawImage(s[0],Math.round(x-s[1]),Math.round(y-s[2]))};
 for(let j=0;j<WGH;j+=2)for(let i=0;i<WGW;i+=2){const kd=WKIND[WGK[j*WGW+i]&31],a=ART.hash(i,j,41),b=ART.hash(i,j,43),x=WGX0+(i+.5+a*1.6)*WCELL,y=WGY0+(j+.5+b*1.6)*WCELL,[mx_,my_]=at(x,y);
  if(kd==='sea'||kd==='lake'){if(a<.035){g.strokeStyle='rgba(210,236,250,.45)';g.lineWidth=1;g.beginPath();g.moveTo(mx_-6,my_);g.quadraticCurveTo(mx_-3,my_-3,mx_,my_);g.quadraticCurveTo(mx_+3,my_-3,mx_+6,my_);g.stroke()}continue}
  if(GKK[kd]===GD.rock&&GRMS[kd]){const M=GRMS[kd];if(WGD[j*WGW+i]>1.2&&a<.2)put(S(kd+(b*3|0),'gnd_peak',M,(.62+.2*(b*3|0))*M[2]),mx_,my_);continue}
  const L=LTREE[kd];if(!L||WGF[j*WGW+i]&3)continue;const tr=gTr(x,y);if(a>=(L[0]+L[1]*tr)*1.05||roadV(x,y)<190||nearOld(x,y,60)||inCity(x,y))continue;const p=L[2][Math.floor(b*L[2].length)],n=GRMT[p];if(n)put(S('t'+p,...n),mx_,my_)}
 GRMAP={src:MMC,c};return c}
const GRMT={0:['gnd_round',['#4c9434'],.5],1:['gnd_pine',['#2c6a30'],.42],spine:['gnd_pine',['#6a9484'],.42],doak:['gnd_round',['#2c5630'],.55],magic:['gnd_round',['#8a5ce0'],.5],silver:['gnd_round',['#d4dce4'],.5],glowb:['gnd_round',['#58a8e8'],.5],maple:['gnd_round',['#e0782a'],.5],willow:['gnd_round',['#6aa04a'],.5],acacia:['gnd_round',['#a0b040'],.46],palm:['gnd_round',['#3a9450'],.44],cactus:['gnd_pine',['#4a8a3a'],.3]};
/* while the title shows: the patches and the home town's ground, so they aren't made on your first steps */
function grWarm(){for(let k=0;k<15;k++)GRQ.push({hd:-3,f:()=>grPatch(k)});if(TGR0)grArea(TGR0,0);grArea(cityGround(),'city',grCity);for(const z of [7,14,15,9,5,1])if(TGRZ[z])grArea(TGRZ[z],z)}
