/* Lays world.mjs over the picture, to check the tracing: node tools/worldmap/overlay.mjs out.png [x y w h scale] */
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {chromium} from 'playwright';
import * as Wd from './world.mjs';
const dir=path.dirname(fileURLToPath(import.meta.url));const [out,x=0,y=0,w=1448,h=1086,s=1]=process.argv.slice(2).map((v,i)=>i?+v:v);
const b=await chromium.launch();const p=await b.newPage({viewport:{width:Math.round(w*s),height:Math.round(h*s)}});
const d='data:image/png;base64,'+fs.readFileSync(path.join(dir,'ref.png')).toString('base64');await p.setContent(`<canvas id=c width=${Math.round(w*s)} height=${Math.round(h*s)}></canvas>`);
await p.evaluate(async([d,W_,x,y,w,h,s])=>{const i=new Image();i.src=d;await i.decode();const g=document.getElementById('c').getContext('2d');g.drawImage(i,x,y,w,h,0,0,w*s,h*s);
 const P=([a,b_])=>[(a-x)*s,(b_-y)*s],line=(L,c,lw,close,dash)=>{g.strokeStyle=c;g.lineWidth=lw;g.setLineDash(dash||[]);g.beginPath();L.forEach((q,k)=>{const [X,Y]=P(q);k?g.lineTo(X,Y):g.moveTo(X,Y)});if(close)g.closePath();g.stroke()};
 for(const c of W_.COUNTRY)line(c.poly,c.c,3,1,[6,4]);for(const r of W_.REGION){line(r.poly,'#fff',1.5,1);const [X,Y]=P(r.label);g.fillStyle='#fff';g.font='bold 11px monospace';g.fillText(r.b,X,Y+14)}
 for(const q of W_.PEAKS)line(q.poly,'#f0f',2,1);for(const r of W_.RIVER)line(r.pts,'#0ff',2);for(const r of W_.ROAD)line(r.pts||r,'#f00',2);
 for(const l of W_.LABELS){g.strokeStyle='#ff0';g.lineWidth=1;g.setLineDash([2,2]);const [X,Y]=P([l[0],l[1]]);g.strokeRect(X,Y,l[2]*s,l[3]*s)}
 for(const q of W_.PLACE){const [X,Y]=P(q.at);g.fillStyle='#ff0';g.fillRect(X-3,Y-3,6,6);if(q.pier){const [a,b_]=P(q.pier);g.fillStyle='#0f0';g.fillRect(a-3,b_-3,6,6)}}},[d,{COUNTRY:Wd.COUNTRY,REGION:Wd.REGION,PEAKS:Wd.PEAKS,RIVER:Wd.RIVER,ROAD:Wd.ROAD,PLACE:Wd.PLACE,LABELS:Wd.LABELS},x,y,w,h,s]);
await p.screenshot({path:out});await b.close();
