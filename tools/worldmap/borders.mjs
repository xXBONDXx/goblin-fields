/* Where the regions and the countries end (it2, 2026-12-15: "country borders should hug the terrain where applicable and each other, they should
   end at rivers and the coasts; the Frostpeak mountains should also be Forgotten territory").  node tools/worldmap/borders.mjs
   The outlines in world.mjs are only rough: the heart of each one is kept, and from there every country spreads over the land until it meets a
   neighbour. Spreading over the edge of a kind of land or of a region is slow, so borders come to rest along those; water stops it, so they end
   at rivers and coasts; and no land on the mainland is left over, so countries touch. Regions do the same, against the plain land round them.
   Rewrites WRC in src/world-terrain.js from WKT and world.mjs alone (run it as often as you like). make.mjs runs it too. */
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import * as WD from './world.mjs';
const FILE=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../src/world-terrain.js');
export function borders(){
 const src=fs.readFileSync(FILE,'utf8'),num=n=>+src.match(new RegExp('\\b'+n+'=(\\d+)'))[1],W=num('WGW'),H=num('WGH'),N=W*H,K=WD.KIND,KI=Object.fromEntries(K.map((k,i)=>[k,i]));
 const bin=Buffer.from(src.match(/const WKT='([^']*)'/)[1],'base64'),G=new Uint8Array(N);{let k=0;for(let i=0;i<bin.length;i+=2){G.fill(bin[i]&31,k,k+bin[i+1]);k+=bin[i+1]}}
 const nb=(i,f)=>{const x=i%W;if(x>0)f(i-1);if(x<W-1)f(i+1);if(i>=W)f(i-W);if(i<N-W)f(i+W)},wet=i=>G[i]===KI.sea||G[i]===KI.lake||G[i]===KI.river;
 /* the land in pieces (rivers cut it too) */
 const PC=new Int32Array(N).fill(-1);let np=0;const PS=[];for(let s=0;s<N;s++){if(wet(s)||PC[s]>=0)continue;const q=[s];PC[s]=np;PS[np]=0;while(q.length){PS[np]++;nb(q.pop(),j=>{if(!wet(j)&&PC[j]<0){PC[j]=np;q.push(j)}})}np++}
 /* a scrap of one label smaller than n cells goes to the neighbour it touches most (a whole island keeps its own) */
 const scraps=(A,n)=>{const S=new Uint8Array(N);for(let s=0;s<N;s++){if(wet(s)||S[s])continue;const q=[s],L=[],t={};S[s]=1;while(q.length){const i=q.pop();L.push(i);nb(i,j=>{if(wet(j)||PC[j]!==PC[i])return;if(A[j]===A[s]){if(!S[j]){S[j]=1;q.push(j)}}else t[A[j]]=(t[A[j]]||0)+1})}const k=Object.keys(t);if(L.length<n&&k.length){const v=+k.reduce((a,b)=>t[b]>t[a]?b:a);for(const i of L)A[i]=v}}return A};
 /* kinds in families, smoothed, so single trees or rocks make no edge */
 const FAM={meadow:1,forest:1,pine:1,highland:1,beach:1,isle:1,road:1,hill:1,crag:1,cliff:1,steppe:2,elder:3,snow:4,ice:4,peak:4,sand:5,mesa:5,ash:6,lava:6,mire:7,grove:8,farm:9,ruins:10};
 const major=(A,r,ok)=>{const o=A.slice();for(let i=0;i<N;i++){if(wet(i)||ok&&!ok(i))continue;const x=i%W,y=(i/W)|0,c={};let b=A[i],bn=0;for(let v=-r;v<=r;v++)for(let u=-r;u<=r;u++){const X=x+u,Y=y+v;if(X<0||Y<0||X>=W||Y>=H)continue;const j=Y*W+X;if(PC[j]!==PC[i])continue;const n=c[A[j]]=(c[A[j]]||0)+1;if(n>bn||n===bn&&A[j]===A[i]){bn=n;b=A[j]}}o[i]=b}return o};
 let F=new Uint8Array(N);for(let i=0;i<N;i++)F[i]=FAM[K[G[i]]]||0;F=major(major(F,2),2);
 const inside=L=>{const M=new Uint8Array(N);for(let y=0;y<H;y++){const py=y*2+1;for(let x=0;x<W;x++){const px=x*2+1;let c=false;for(let i=0,j=L.length-1;i<L.length;j=i++){const [ax,ay]=L[i],[bx,by]=L[j];if((ay>py)!==(by>py)&&px<(bx-ax)*(py-ay)/(by-ay)+ax)c=!c}if(c)M[y*W+x]=1}}return M};
 /* how deep inside an outline each cell is (in cells) */
 const deep=M=>{const D=new Int16Array(N).fill(-1);let q=[];for(let i=0;i<N;i++)if(!M[i]){D[i]=0;q.push(i)}for(let d=1;q.length;d++){const o=[];for(const i of q)nb(i,j=>{if(D[j]<0){D[j]=d;o.push(j)}});q=o}return D};
 /* spread from the seeds over the land: lab[i] = whose, cost(i, j) = to step from i to j */
 const spread=(lab,cost)=>{const D=new Float32Array(N).fill(1e9),B=[];const add=(i,d)=>{const k=Math.floor(d*2);(B[k]=B[k]||[]).push(i)};for(let i=0;i<N;i++)if(lab[i]>=0){D[i]=0;add(i,0)}
  for(let k=0;k<B.length;k++)for(let m=0;B[k]&&m<B[k].length;m++){const i=B[k][m];if(Math.floor(D[i]*2)!==k)continue;nb(i,j=>{if(wet(j)||PC[j]!==PC[i])return;const d=D[i]+cost(i,j);if(d<D[j]){D[j]=d;lab[j]=lab[i];add(j,d)}})}return lab};
 /* 1. the regions, and the plain land between them (0) */
 const RM=WD.REGION.map(r=>inside(r.poly)),RD=RM.map(deep),SOLE=new Set(['isle','emerald','storm','frost','tidewall']),OWN={peak:4,plateau:4,snow:4,elder:3,desert:5,mire:7,grove:8,ruins:10,volc:6,farm:9};
 const plat=WD.REGION.map((r,i)=>r.b==='plateau'?i:-1).filter(i=>i>=0),raw=new Int8Array(N);WD.REGION.forEach((r,n)=>{for(let i=0;i<N;i++)if(RM[n][i])raw[i]=n+1});
 let R=new Int16Array(N).fill(-1);{const any=new Uint8Array(N);for(let i=0;i<N;i++)any[i]=raw[i]?0:1;const out=deep(any);
  for(let i=0;i<N;i++){if(wet(i))continue;const n=raw[i]-1;if(n<0){if(out[i]>=9)R[i]=0;continue}const r=WD.REGION[n];if(plat.includes(n)){R[i]=n+1;continue}if(SOLE.has(r.b)){R[i]=0;continue}const mx=RD[n].m||(RD[n].m=RD[n].reduce((a,b)=>Math.max(a,b),0)),d=RD[n][i],own=OWN[r.b];
   if(d>=Math.min(9,mx*.45)&&(!own||F[i]===own))R[i]=n+1;else if(own&&F[i]!==own&&d<14&&(r.b==='peak'||r.b==='desert'))R[i]=F[i]===1||F[i]===2?0:-1}}
 R=spread(R,(i,j)=>F[i]===F[j]?1:16);for(let i=0;i<N;i++)if(R[i]<0)R[i]=wet(i)?0:raw[i];
 R=major(major(R,2,i=>!plat.includes(R[i]-1)),2,i=>!plat.includes(R[i]-1));R=scraps(R,500);
 /* the isles' regions: whole islands, if most of one is inside the outline */
 {const T={};for(let i=0;i<N;i++){const n=raw[i]-1;if(!wet(i)&&n>=0&&SOLE.has(WD.REGION[n].b)){const t=T[PC[i]]=T[PC[i]]||{};t[n]=(t[n]||0)+1}}for(let i=0;i<N;i++){const t=T[PC[i]];if(wet(i)||!t)continue;const n=+Object.keys(t).reduce((a,b)=>t[b]>t[a]?b:a);if(t[n]*2>PS[PC[i]])R[i]=n+1}}
 /* 2. the countries */
 const C=new Int16Array(N).fill(-1),own=new Map();WD.COUNTRY.forEach((c,k)=>{for(const n of c.regions||[])WD.REGION.forEach((r,i)=>{if(r.n===n)own.set(i+1,k+1)})});
 const CR=new Int8Array(N);WD.COUNTRY.forEach((c,k)=>{const M=inside(c.poly);for(let i=0;i<N;i++)if(M[i])CR[i]=k+1});WD.COUNTRY.forEach((c,k)=>{const D=deep(CR.map(v=>v===k+1?1:0));for(let i=0;i<N;i++)if(D[i]>=15&&!wet(i))C[i]=k+1});
 for(const q of WD.PLACE){const k=WD.COUNTRY.findIndex(c=>c.id===q.c);if(k<0||q.k==='pass'||q.k==='port')continue;const x=q.at[0]>>1,y=q.at[1]>>1;for(let v=-7;v<=7;v++)for(let u=-7;u<=7;u++){const i=(y+v)*W+x+u;if(u*u+v*v<=49&&i>=0&&i<N&&!wet(i)&&PC[i]===PC[y*W+x])C[i]=CR[i]||k+1}}
 for(let i=0;i<N;i++)if(own.has(R[i]))C[i]=own.get(R[i]);
 spread(C,(i,j)=>(F[i]===F[j]?1:8)+(R[i]===R[j]?0:10));
 {const T=[];for(let i=0;i<N;i++)if(!wet(i)&&C[i]<0){const t=T[PC[i]]=T[PC[i]]||{};t[CR[i]]=(t[CR[i]]||0)+1}for(let i=0;i<N;i++)if(!wet(i)&&C[i]<0){const t=T[PC[i]];C[i]=+Object.keys(t).reduce((a,b)=>t[b]>t[a]?b:a)}} /* small islands: the country they are drawn in, or none */
 let O=scraps(major(major(C,3,i=>!own.has(R[i])),2,i=>!own.has(R[i])),1200);
 /* an island in a lake, or a scrap of land between a river's arms: its nearest shore's */
 {const sea=new Set(),riv=new Set();for(let i=0;i<N;i++)if(!wet(i))nb(i,j=>{if(G[j]===KI.sea)sea.add(PC[i]);if(G[j]===KI.river)riv.add(PC[i])});for(const p of riv)sea.delete(p);const L=O.slice();let q=[];for(let i=0;i<N;i++)if(!wet(i)&&O[i]>0)q.push(i);for(let d=0;d<40&&q.length;d++){const o=[];for(const i of q)nb(i,j=>{if(L[j]>0||G[j]!==KI.lake&&G[j]!==KI.river&&(wet(j)||sea.has(PC[j])))return;L[j]=L[i];o.push(j)});q=o}for(let i=0;i<N;i++)if(!wet(i)&&!(O[i]>0)&&L[i]>0)O[i]=L[i]}
 /* the water by a shore counts as its country's too, so bridges and piers are in it */
 {let q=[];for(let i=0;i<N;i++){if(wet(i))O[i]=0;else if(O[i]>0)q.push(i)}for(let d=0;d<6;d++){const o=[];for(const i of q)nb(i,j=>{if(wet(j)&&!O[j]){O[j]=O[i];o.push(j)}});q=o}}
 const bytes=[];const A=new Uint8Array(N);for(let i=0;i<N;i++)A[i]=R[i]|(Math.max(0,O[i])<<5);for(let i=0;i<N;){let n=1;while(i+n<N&&A[i+n]===A[i]&&n<255)n++;bytes.push(A[i],n);i+=n}
 fs.writeFileSync(FILE,src.replace(/const WRC='[^']*'/,"const WRC='"+Buffer.from(bytes).toString('base64')+"'"));return {W,H,bytes:bytes.length}}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url))console.log('borders:',JSON.stringify(borders()));
