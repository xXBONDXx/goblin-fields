/* Makes src/world-terrain.js from it2's picture (ref.png) and the tracing (world.mjs):  node tools/worldmap/make.mjs [preview.png]
   One grid cell = 2 x 2 picture px = 128 world px. Each cell gets a land kind, a tree amount (0..7), a region and a country.
   The picture is read in a headless browser (no image packages needed). */
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {chromium} from 'playwright';
import * as WD from './world.mjs';
const dir=path.dirname(fileURLToPath(import.meta.url)),ROOT=path.resolve(dir,'../..');
const b=await chromium.launch();const p=await b.newPage();
const d='data:image/png;base64,'+fs.readFileSync(path.join(dir,'ref.png')).toString('base64');await p.setContent('<canvas></canvas>');
const R=await p.evaluate(async([d,WD])=>{const img=new Image();img.src=d;await img.decode();const W=img.width,H=1050,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.drawImage(img,0,0);
 const a=g.getImageData(0,0,W,H).data,N=W*H,K=WD.KIND,KI=Object.fromEntries(K.map((k,i)=>[k,i]));
 const hsv=(r,g_,b_)=>{const mx=Math.max(r,g_,b_),mn=Math.min(r,g_,b_),dd=mx-mn;let h=0;if(dd){if(mx===r)h=((g_-b_)/dd)%6;else if(mx===g_)h=(b_-r)/dd+2;else h=(r-g_)/dd+4}h*=60;if(h<0)h+=360;return [h,mx?dd/mx:0,mx/255]};
 /* polygons rasterised to masks (picture px) */
 const poly=(L,v,M)=>{const q=document.createElement('canvas');q.width=W;q.height=H;const t=q.getContext('2d');t.fillStyle='#fff';t.beginPath();L.forEach((pt,k)=>k?t.lineTo(pt[0],pt[1]):t.moveTo(pt[0],pt[1]));t.closePath();t.fill();
  const D=t.getImageData(0,0,W,H).data;for(let i=0;i<N;i++)if(D[i*4]>127)M[i]=v};
 const REGM=new Uint8Array(N),CTYM=new Uint8Array(N),PKM=new Uint8Array(N);
 WD.REGION.forEach((r,i)=>poly(r.poly,i+1,REGM));WD.COUNTRY.forEach((c,i)=>poly(c.poly,i+1,CTYM));WD.PEAKS.forEach((q,i)=>poly(q.poly,KI[q.kind],PKM));
 /* the picture's labels: each box is filled from just outside it (the nearest pixel on a ring 3 px out), so writing becomes land or sea as round it */
 for(const [x0,y0,w,h] of WD.LABELS){const X0=Math.max(0,x0-7),Y0=Math.max(0,y0-7),X1=Math.min(W-1,x0+w+7),Y1=Math.min(H-1,y0+h+7),src=[];
  for(let x=X0;x<=X1;x++){src.push([x,Y0],[x,Y1])}for(let y=Y0;y<=Y1;y++){src.push([X0,y],[X1,y])}const col=src.map(([x,y])=>[x,y,a[(y*W+x)*4],a[(y*W+x)*4+1],a[(y*W+x)*4+2]]);
  for(let y=Y0+1;y<Y1;y++)for(let x=X0+1;x<X1;x++){let b_=null,bd=1e9;for(const q of col){const dd=(q[0]-x)*(q[0]-x)+(q[1]-y)*(q[1]-y);if(dd<bd){bd=dd;b_=q}}const i=(y*W+x)*4;a[i]=b_[2];a[i+1]=b_[3];a[i+2]=b_[4]}}
 /* water from colour (the frozen lakes in Icewind count as ice) */
 const WT=new Uint8Array(N);for(let i=0;i<N;i++){const [h,s,v]=hsv(a[i*4],a[i*4+1],a[i*4+2]);WT[i]=(h>185&&h<235&&s>.3&&v>.2&&v<.78&&a[i*4+2]-a[i*4]>60)?1:0} /* not the countries' bright glow, not the dwarves' purple shade */
 /* the picture's clouds over the northern sea are sea */
 for(let y=0;y<75;y++)for(let x=480;x<760;x++){const i=y*W+x;const l=(a[i*4]+a[i*4+1]+a[i*4+2])/3;if(l>150&&!REGM[i])WT[i]=1}
 /* speckles: a pixel takes the majority of its 5x5 box, twice */
 const maj=(M,r)=>{const o=new Uint8Array(N);for(let y=0;y<H;y++)for(let x=0;x<W;x++){let c=0,n=0;for(let j=-r;j<=r;j++)for(let k=-r;k<=r;k++){const X=x+k,Y=y+j;if(X<0||Y<0||X>=W||Y>=H)continue;n++;c+=M[Y*W+X]}o[y*W+x]=c*2>n?1:0}return o};
 let WM=maj(maj(WT,2),1);const WM0=WM.slice();
 /* thin lines of water (the countries' glow, stray strokes) go: keep what survives an opening of radius 3 (lakes, the sea), plus the water
    pixels next to it (so coasts keep their shape); real rivers are traced (RIVER) and added back below */
 {const er=(M,r)=>{const o=new Uint8Array(N);for(let y=0;y<H;y++)for(let x=0;x<W;x++){let ok=1;for(let j=-r;j<=r&&ok;j++)for(let k=-r;k<=r;k++){if(k*k+j*j>r*r)continue;const X=x+k,Y=y+j;if(X<0||Y<0||X>=W||Y>=H)continue;if(!M[Y*W+X]){ok=0;break}}o[y*W+x]=ok}return o};
  const di=(M,r)=>{const o=new Uint8Array(N);for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(!M[y*W+x])continue;for(let j=-r;j<=r;j++)for(let k=-r;k<=r;k++){if(k*k+j*j>r*r)continue;const X=x+k,Y=y+j;if(X<0||Y<0||X>=W||Y>=H)continue;o[Y*W+X]=1}}return o};
  const OP=di(er(WM,6),8);for(let i=0;i<N;i++){const core=a[i*4+2]>165&&a[i*4]<70&&a[i*4+1]>100; /* a real river's bright middle */WM[i]=WM[i]&&(OP[i]||core)?1:0}}
 const RIV=new Uint8Array(N);
 /* traced rivers: water a little wider than the line (most rivers are found from colour already) */
 {const q=document.createElement('canvas');q.width=W;q.height=H;const t=q.getContext('2d');t.strokeStyle='#fff';t.lineCap=t.lineJoin='round';
  t.lineWidth=26;for(const L of WD.DRY){t.beginPath();L.forEach((pt,k)=>k?t.lineTo(pt[0],pt[1]):t.moveTo(pt[0],pt[1]));t.stroke()}{const D=t.getImageData(0,0,W,H).data;for(let i=0;i<N;i++)if(D[i*4]>100)WM[i]=0}t.clearRect(0,0,W,H);
  for(const r of WD.RIVER){t.lineWidth=r.w/32;t.beginPath();r.pts.forEach((pt,k)=>k?t.lineTo(pt[0],pt[1]):t.moveTo(pt[0],pt[1]));t.stroke()}
  const D=t.getImageData(0,0,W,H).data;for(let i=0;i<N;i++)if(D[i*4]>100)WM[i]=1;
  /* RIV: the band round each river (water in it is river, not sea or lake) */
  t.clearRect(0,0,W,H);for(const r of WD.RIVER){t.lineWidth=r.w/32+6;t.beginPath();r.pts.forEach((pt,k)=>k?t.lineTo(pt[0],pt[1]):t.moveTo(pt[0],pt[1]));t.stroke()}
  const D2=t.getImageData(0,0,W,H).data;for(let i=0;i<N;i++)RIV[i]=D2[i*4]>100&&WM[i]&&!(WD.LAKES||[]).some(([x,y])=>(i%W-x)**2+(((i/W)|0)-y)**2<900)?1:0}
 /* sea = water reached from the picture's edge; the rest is lakes */
 const SEA=new Uint8Array(N);{const st=[];for(let x=0;x<W;x++){st.push(x,(H-1)*W+x)}for(let y=0;y<H;y++)st.push(y*W,y*W+W-1);while(st.length){const i=st.pop();if(SEA[i]||!WM[i]||RIV[i])continue;SEA[i]=1;const x=i%W,y=(i/W)|0;if(x>0)st.push(i-1);if(x<W-1)st.push(i+1);if(y>0)st.push(i-W);if(y<H-1)st.push(i+W)}}
 /* lakes: each piece of inland water; only the ones listed in LAKES (a point inside each) stay, the rest was the countries' glow */
 const LAKEINFO=[];{const seen=new Uint8Array(N);for(let i0=0;i0<N;i0++){if(!WM[i0]||SEA[i0]||RIV[i0]||seen[i0])continue;const st=[i0],L=[];seen[i0]=1;while(st.length){const i=st.pop();L.push(i);const x=i%W,y=(i/W)|0;for(const j of [x>0?i-1:-1,x<W-1?i+1:-1,y>0?i-W:-1,y<H-1?i+W:-1])if(j>=0&&WM[j]&&!SEA[j]&&!RIV[j]&&!seen[j]){seen[j]=1;st.push(j)}}
  let sx=0,sy=0;for(const i of L){sx+=i%W;sy+=(i/W)|0}const cx=Math.round(sx/L.length),cy=Math.round(sy/L.length);const keep=(WD.LAKES||[]).some(([x,y])=>L.includes(y*W+x))||REGM[L[0]]&&WD.REGION[REGM[L[0]]-1].b==='snow';
  LAKEINFO.push([cx,cy,L.length,keep?1:0]);if(!keep&&WD.LAKES)for(const i of L)WM[i]=0}}
 /* small lakes the opening ate (the oasis): the whole piece of first-pass water round each LAKES point comes back */
 for(const [x,y] of WD.LAKES||[]){const st=[y*W+x];while(st.length){const i=st.pop();if(WM[i]||!WM0[i])continue;WM[i]=1;const X=i%W,Y=(i/W)|0;if(X>0)st.push(i-1);if(X<W-1)st.push(i+1);if(Y>0)st.push(i-W);if(Y<H-1)st.push(i+W)}}
 for(const L of WD.LAKEPOLY||[]){const M=new Uint8Array(N);poly(L,1,M);for(let i=0;i<N;i++)if(M[i])WM[i]=1}
 /* the marshy rivers: land, so never over water */
 const MAR=new Uint8Array(N);{const q=document.createElement('canvas');q.width=W;q.height=H;const t=q.getContext('2d');t.strokeStyle='#fff';t.lineCap=t.lineJoin='round';for(const r of WD.MARSH){t.lineWidth=r.w/32;t.beginPath();r.pts.forEach((pt,k)=>k?t.lineTo(pt[0],pt[1]):t.moveTo(pt[0],pt[1]));t.stroke()}
  const D=t.getImageData(0,0,W,H).data;for(let i=0;i<N;i++)MAR[i]=D[i*4]>100&&!WM[i]?1:0}
 /* how wooded each pixel is: dark, green-ish pixels in a 7x7 box */
 const DK=new Uint8Array(N);for(let i=0;i<N;i++){const r=a[i*4],g_=a[i*4+1],b_=a[i*4+2],l=(r+g_+b_)/3;DK[i]=l<95&&g_>=r-12?1:0}
 const box=(M,x,y,r)=>{let c=0,n=0;for(let j=-r;j<=r;j++)for(let k=-r;k<=r;k++){const X=x+k,Y=y+j;if(X<0||Y<0||X>=W||Y>=H)continue;n++;c+=M[Y*W+X]}return c/n};
 /* how busy the picture is round a pixel (peaks are drawn with edges and shading; the plateaus are smooth) */
 const LUM=new Float32Array(N);for(let i=0;i<N;i++)LUM[i]=(a[i*4]+a[i*4+1]+a[i*4+2])/3;
 const tex=(x,y)=>{let s1=0,s2=0,n=0;for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++){const X=x+k,Y=y+j;if(X<0||Y<0||X>=W||Y>=H)continue;const v=LUM[Y*W+X];s1+=v;s2+=v*v;n++}return Math.sqrt(Math.max(0,s2/n-(s1/n)*(s1/n)))};
 /* each picture pixel's land kind */
 const PK=new Uint8Array(N),TR=new Uint8Array(N);
 /* region edges wander (a smooth noise moves where each pixel looks the region up, up to 9 px), so no straight lines show */
 const hs=(i,j,k)=>{let h=Math.imul(i,374761393)^Math.imul(j,668265263)^Math.imul(k,2147483647);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296};
 const vn=(x,y,k)=>{const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,sx=fx*fx*(3-2*fx),sy=fy*fy*(3-2*fy);return (hs(i,j,k)*(1-sx)+hs(i+1,j,k)*sx)*(1-sy)+(hs(i,j+1,k)*(1-sx)+hs(i+1,j+1,k)*sx)*sy};
 const RJ=new Uint8Array(N);for(let y=0;y<H;y++)for(let x=0;x<W;x++){const dx=Math.round((vn(x/22,y/22,1)-.5)*14+(vn(x/7,y/7,3)-.5)*5),dy=Math.round((vn(x/22,y/22,2)-.5)*14+(vn(x/7,y/7,4)-.5)*5),X=Math.min(W-1,Math.max(0,x+dx)),Y=Math.min(H-1,Math.max(0,y+dy));RJ[y*W+x]=REGM[Y*W+X]}
 const plat=new Set(WD.REGION.map((r,i)=>r.b==='plateau'?i+1:0).filter(Boolean));for(let i=0;i<N;i++)if(plat.has(REGM[i])||plat.has(RJ[i]))RJ[i]=REGM[i]; /* the plateaus keep their own edges */
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,r=a[i*4],g_=a[i*4+1],b_=a[i*4+2],[h,s,v]=hsv(r,g_,b_),l=(r+g_+b_)/3,reg=RJ[i]?WD.REGION[RJ[i]-1].b:null,cty=CTYM[i]?WD.COUNTRY[CTYM[i]-1].id:null;
  const wood=box(DK,x,y,3);TR[i]=Math.min(7,Math.round(wood*9));
  if(WM[i]){PK[i]=RIV[i]?KI.river:SEA[i]?KI.sea:(reg==='snow'?KI.ice:KI.lake);if(reg==='snow'&&!SEA[i])TR[i]=0;continue}
  if(reg==='plateau'){PK[i]=KI.snow;TR[i]=0;continue}
  let k=wood>.45?KI.forest:KI.meadow;
  if(reg==='peak'){k=(g_>r+8&&g_>b_)?(wood>.35?KI.pine:KI.meadow):KI.peak} /* Frostpeak: solid, but for its green foothills and the plateaus (their own outlines) */
  else if(reg==='snow')k=(h>185&&h<240&&s>.12)?KI.ice:l>170?KI.snow:wood>.3?KI.pine:KI.snow; /* the frozen lakes: walkable ice */
  else if(reg==='elder')k=wood>.3?KI.elder:KI.meadow;
  else if(reg==='desert')k=(h<25&&s>.35&&l<150)?KI.mesa:(g_>r-20&&g_>b_+10&&l<140)?KI.steppe:KI.sand;
  else if(reg==='mire')k=KI.mire;else if(reg==='grove')k=KI.grove;else if(reg==='ruins')k=KI.ruins;
  else if(reg==='volc')k=(r>200&&g_>80&&b_<90)?KI.lava:KI.ash;
  else if(reg==='cinder')k=wood>.35?KI.pine:KI.highland;
  else if(reg==='ashen')k=(l>95&&b_>r-30&&s<.45)?KI.crag:KI.highland;
  else if(reg==='farm')k=KI.farm;else if(reg==='isle')k=wood>.35?KI.isle:KI.meadow;
  else if(reg==='frost')k=l>150?KI.snow:KI.peak;else if(reg==='tidewall')k=KI.ruins;
  else if(cty==='dwarves')k=wood>.4?KI.pine:KI.highland;else if(cty==='sand')k=wood>.4?KI.forest:KI.steppe;
  if(PKM[i])k=PKM[i];if(MAR[i]){k=KI.marsh;TR[i]=0}
  PK[i]=k}
 /* down to cells of 2 x 2 picture px: the most common kind (water wins ties near the coast), the mean trees, the region and country at the centre */
 const GW=W/2,GH=H/2,CK=new Uint8Array(GW*GH),CT=new Uint8Array(GW*GH),CR=new Uint8Array(GW*GH),CC=new Uint8Array(GW*GH);
 for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const cnt={};let tr=0,wat=0;for(const [dx,dy] of [[0,0],[1,0],[0,1],[1,1]]){const i=(y*2+dy)*W+x*2+dx;cnt[PK[i]]=(cnt[PK[i]]||0)+1;tr+=TR[i];if(WM[i])wat++}
  let bk=0,bc=-1;for(const k in cnt)if(cnt[k]>bc){bc=cnt[k];bk=+k}if(wat>=2){const wk=[KI.sea,KI.lake,KI.river,KI.ice];let bw=-1;for(const k of wk)if((cnt[k]||0)>bw){bw=cnt[k]||0;bk=k}}else if((cnt[KI.marsh]||0)>=2)bk=KI.marsh;
  const j=y*GW+x,ci=(y*2+1)*W+x*2+1;CK[j]=bk;CT[j]=Math.round(tr/4);CR[j]=RJ[ci];CC[j]=CTYM[ci]&&!WM[ci]?CTYM[ci]:0}
 /* beaches: land next to the sea, outside the snow and the rocks */
 const SOL=new Set([KI.peak,KI.hill,KI.mesa,KI.crag,KI.lava,KI.cliff,KI.snow,KI.ice]);const CK2=CK.slice();
 for(let y=1;y<GH-1;y++)for(let x=1;x<GW-1;x++){const j=y*GW+x;if(CK[j]===KI.sea||CK[j]===KI.lake||CK[j]===KI.river||SOL.has(CK[j])||CK[j]===KI.marsh)continue;let sea=false;for(const q of [j-1,j+1,j-GW,j+GW])if(CK[q]===KI.sea)sea=true;if(sea){CK2[j]=KI.beach;CT[j]=0}}
 /* run-length code each plane: [value, run] pairs as bytes (runs over 255 split), then base64 */
 const rle=A=>{const o=[];for(let i=0;i<A.length;){let n=1;while(i+n<A.length&&A[i+n]===A[i]&&n<255)n++;o.push(A[i],n);i+=n}let s='';for(const v of o)s+=String.fromCharCode(v);return btoa(s)};
 const kt=new Uint8Array(GW*GH),rc=new Uint8Array(GW*GH);for(let j=0;j<GW*GH;j++){kt[j]=CK2[j]|(CT[j]<<5);rc[j]=CR[j]|(CC[j]<<5)}
 /* a preview: the cells in plain colours */
 const PC={sea:'#1f4f8a',lake:'#3a78b8',meadow:'#7aae4a',forest:'#3e7a2e',pine:'#2e5e36',elder:'#1e3a1e',snow:'#eef2f6',ice:'#b8dcf0',peak:'#8a8a92',hill:'#8a7458',sand:'#e8c080',mesa:'#a8583a',steppe:'#b8b468',
  ash:'#4a3a34',lava:'#ff6a1a',mire:'#4a5634',grove:'#2e9a7e',farm:'#d8c860',ruins:'#8a8090',crag:'#8a6aa8',highland:'#5a7a4a',beach:'#e8d498',isle:'#3a8a4a',cliff:'#6a5a50',river:'#4a90d0',marsh:'#c8c84a',road:'#b08050'};
 const pv=document.createElement('canvas');pv.width=GW*2;pv.height=GH*2;const pg=pv.getContext('2d');for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const j=y*GW+x;pg.fillStyle=PC[K[CK2[j]]];pg.fillRect(x*2,y*2,2,2);if(CT[j]>3&&!SOL.has(CK2[j])&&CK2[j]>1){pg.fillStyle='rgba(0,40,0,'+(CT[j]-3)*.08+')';pg.fillRect(x*2,y*2,2,2)}}
 return {GW,GH,kt:rle(kt),rc:rle(rc),png:pv.toDataURL(),LAKEINFO}},[d,{KIND:WD.KIND,COUNTRY:WD.COUNTRY,REGION:WD.REGION,PEAKS:WD.PEAKS,RIVER:WD.RIVER,MARSH:WD.MARSH,DRY:WD.DRY,LABELS:WD.LABELS,LAKES:WD.LAKES,LAKEPOLY:WD.LAKEPOLY}]);
await b.close();
const out=`/* ===== the new world's land (it2, 2026-12-13): made by tools/worldmap/make.mjs from it2's map picture; do not edit by hand ===== */
const WGW=${R.GW},WGH=${R.GH},WCELL=128,WKIND=${JSON.stringify(WD.KIND)};
const WKT='${R.kt}';
const WRC='${R.rc}';
const WREGN=${JSON.stringify(WD.REGION.map(r=>[r.n,r.b,r.label]))},WCTY=${JSON.stringify(WD.COUNTRY.map(c=>[c.id,c.n,c.c,c.label]))};
/* in picture px (x 64 = world px from the picture's corner): roads, places [name, kind, country, at, pier] */
const WROADP=${JSON.stringify(WD.ROAD.map(r=>r.pts||r))},WROADV=${JSON.stringify(WD.ROAD.map(r=>(r.pave?1:r.old?2:r.ruin?3:0)+(r.nw?8:0)))}; /* WROADV: 0 dirt, 1 paved, 2 gone, 3 ruined; +8 new (2026-12-17) */
const WPLACE=${JSON.stringify(WD.PLACE.map(q=>q.nw?[q.n,q.k,q.c,q.at,q.pier||null,1]:[q.n,q.k,q.c,q.at,q.pier||null]))};
`;
fs.writeFileSync(path.join(ROOT,'src/world-terrain.js'),out);(await import('./borders.mjs')).borders(); /* the regions' and countries' real edges */
if(process.argv[2])fs.writeFileSync(process.argv[2],Buffer.from(R.png.split(',')[1],'base64'));
if(process.argv.includes('--lakes'))console.log(JSON.stringify(R.LAKEINFO.filter(q=>q[2]>30)));console.log('world-terrain.js:',Math.round(out.length/1024),'KB; grid',R.GW,'x',R.GH);
