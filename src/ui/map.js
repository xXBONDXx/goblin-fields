/* it2 (2026-12-11): where the minimap sits, SET.mmp: 0 top right, 1 top left (under the HP orbs), 2 bottom right, 3 bottom left (over the chat) */
const MMPN=['Top right','Top left','Bottom right','Bottom left'];
function mmPos(w,h){const p=SET.mmp|0,R=VWD()-VX,lf=p===1||p===3,bt=p>=2;return [lf?10:R-w-10,bt?H-h-(lf?128:40):lf?112:P.zn===0?40:10]}
let MSC=1;function drawMini(cx,cy){const sc=cl(+SET.mms||1,.6,1.6);MSC=sc;
 if(!SET.mm){const [bx,by]=mmPos(54,22);if(!TOUCH)btn(bx,by,54,22,'Map',()=>{MAPBIG=true});return}
 if(!mapReady()){mapNeed(3);if(!TPUMP)TPUMP=idle(tilePump)||1;return}const w=MMW*sc,[X,Y]=mmPos(w,MMH*sc);ctx.save();ctx.translate(X,Y);ctx.scale(sc,sc);const b0=BT.length;try{drawMini0(cx,cy)}finally{ctx.restore()}
 for(let i=b0;i<BT.length;i++){const b=BT[i];b.x=X+b.x*sc;b.y=Y+b.y*sc;b.w*=sc;b.h*=sc}
 if(inR(X,Y,w,MMH*sc))tip=['The world map','Click to see it big']}
const MMW=170,MMH=170; /* the minimap shows this much of the world map (it2, 2026-12-10: the world is 9x bigger) */
function drawMini0(cx,cy){const k=MAPK,mw=MMW,mh=MMH,sx=Math.round(cl((cx+W/2-WX0)*k-mw/2,0,MMC.width-mw)),sy=Math.round(cl((cy+H/2-WY0)*k-mh/2,0,MMC.height-mh)),x0=-sx,y0=-sy;
 ctx.fillStyle='rgba(16,10,4,.72)';ctx.fillRect(-3,-3,mw+6,mh+6);ctx.drawImage(MMC,sx,sy,mw,mh,0,0,mw,mh);if(rlIn(P))rlMap(0,0,mw,mh);else fogMini(sx,sy,mw,mh,k);ctx.strokeStyle='#a8843c';ctx.lineWidth=1;ctx.strokeRect(-.5,-.5,mw+1,mh+1);
 ctx.save();ctx.beginPath();ctx.rect(0,0,mw,mh);ctx.clip();
 ctx.strokeStyle='rgba(255,255,255,.7)';ctx.strokeRect(Math.round(x0+(cx-WX0)*k)+.5,Math.round(y0+(cy-WY0)*k)+.5,Math.round(W*k),Math.round(H*k));
 ctx.restore();
 {const r=13,qx=mw-r-4,qy=mh-r-4,[,,c,d]=GT,l=Math.hypot(c,d)||1,nx=-c/l,ny=-d/l; /* it2: a compass in the map's corner, N points to the world's north */
  ctx.fillStyle='rgba(16,10,4,.85)';ctx.beginPath();ctx.arc(qx,qy,r,0,7);ctx.fill();ctx.strokeStyle='#a8843c';ctx.lineWidth=1.5;ctx.stroke();
  ctx.fillStyle='#d83a2a';ctx.beginPath();ctx.moveTo(qx+nx*(r-3),qy+ny*(r-3));ctx.lineTo(qx-ny*3.5,qy+nx*3.5);ctx.lineTo(qx+ny*3.5,qy-nx*3.5);ctx.fill();
  ctx.fillStyle='#e8e0d0';ctx.beginPath();ctx.moveTo(qx-nx*(r-3),qy-ny*(r-3));ctx.lineTo(qx-ny*3.5,qy+nx*3.5);ctx.lineTo(qx+ny*3.5,qy-nx*3.5);ctx.fill();
  tx('N',qx+nx*(r+7),qy+ny*(r+7)+4,'#ffd860',10,'center')}
 ctx.save();ctx.beginPath();ctx.rect(0,0,mw,mh);ctx.clip();
 const dot=(p,c,s)=>{const q=WO[p.zn];if(!q)return;ctx.fillStyle=c;ctx.fillRect(Math.round(x0+(q[0]+p.x-WX0)*k)-1,Math.round(y0+(q[1]+p.y-WY0)*k)-1,s,s)};
 if(!rlIn(P)){if(!MICO)MICO=mapIcons();const V=[];for(const q of MICO)if((q.t==='town'||q.t==='dgn'&&(!q.dk||cgSeen(q.dk))||q.t==='mine'||q.t==='farm'||q.t==='guild'||q.t==='roost'||q.t==='camp'||q.t==='bank'&&MSC>=1.2)&&!fogHid(q.x,q.y)){const x=x0+(q.x-WX0)*k+(q.nx||0),y=y0+(q.y-WY0)*k;if(x>-8&&y>-8&&x<mw+8&&y<mh+8)V.push({q,x,y,p:MPRI[q.t]})}
  for(const g of flxNear(1700))if(g.a){const X=x0+(g.x-WX0)*k,Y=y0+(g.y-WY0)*k;if(X>-8&&Y>-8&&X<mw+8&&Y<mh+8)V.push({q:{t:'flax'},x:X,y:Y,p:MPRI.flax})}
  V.sort((a,b)=>a.p-b.p);for(const {q,x,y} of mapPlace(V,11))mIcon(q.t,x,y)} /* towns and camps on the minimap, never on top of each other (item 28) */
 if(!rlIn(P)){qlMark(x0,y0,k,4);evMark(x0,y0,k,3.5);blMark(x0,y0,k,3.5);gvMark(x0,y0,k,4)} /* a world event (world/world-events.js) */
 if(rlIn(P))rlDot(x0+(RPE[0]-WX0)*k,y0+(RPE[1]-WY0)*k,3.4);else if(G.rift===1)rlDot(x0+(WO[30][0]+RPT[0]-WX0)*k,y0+(WO[30][1]+RPT[1]-WY0)*k,3);
 if(!rlIn(P))for(const q of TR)if(q.o===(P.slot||0))dot({zn:q.z,x:q.x,y:q.y},q.c?'#60e060':'#ff9030',3); /* it2: your traps (green: something's caught) */
 if(ONLINE)for(const p of PL)if(p&&p!==P&&inTown(p)&&rlSame(p))mDot(x0+(WO[p.zn]?WO[p.zn][0]+p.x-WX0:-1e4)*k,y0+(WO[p.zn]?WO[p.zn][1]+p.y-WY0:-1e4)*k,pn(p),7); /* it2: other players, bigger, with their names */dot(P,'#fff',3);ctx.restore();
 BT.push({x:0,y:0,w:mw,h:mh,fn:()=>{MAPBIG=true}})}
/* the big map's detail (it2, 2026-12-10): region borders, and icons for camps, banks, bosses and resources (hover one for its name) */
let MBRD=null,MICO=null,MTIPS=[];
/* it2 (2026-12-15): the mouse wheel zooms the big map at the pointer, and holding the button drags it. MZ: how far in, and the spot of the
   world in the middle; it starts at the whole world each time the map opens. mapView gives the frame (x, y, w, h) and where the map's own
   corner (x0, y0) and scale (k) are just now: everything on the map is placed with those */
const MZMAX=8;let MZ={z:1,x:0,y:0,at:0},BMDG=null;
function mapView(){const k0=Math.min(760/(WX1-WX0),500/(WY1-WY0)),w=Math.round((WX1-WX0)*k0),h=Math.round((WY1-WY0)*k0),x=Math.round((W-w)/2),y=34,k=k0*MZ.z,hw=w/2/k,hh=h/2/k;
 MZ.x=cl(MZ.x,WX0+hw,Math.max(WX0+hw,WX1-hw));MZ.y=cl(MZ.y,WY0+hh,Math.max(WY0+hh,WY1-hh));
 return {x,y,w,h,k,x0:Math.round(x+w/2-(MZ.x-WX0)*k),y0:Math.round(y+h/2-(MZ.y-WY0)*k),mw:Math.round((WX1-WX0)*k),mh:Math.round((WY1-WY0)*k)}}
function mapZoomAt(f,px,py){const V=mapView(),ax=cl(px,V.x,V.x+V.w),ay=cl(py,V.y,V.y+V.h),wx=WX0+(ax-V.x0)/V.k,wy=WY0+(ay-V.y0)/V.k,z=cl(MZ.z*f,1,MZMAX),k=V.k/MZ.z*z;MZ.z=z;MZ.x=wx-(ax-V.x-V.w/2)/k;MZ.y=wy-(ay-V.y-V.h/2)/k;mapView()}
function mapWheel(e){mapZoomAt(Math.exp(-cl(e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?300:1),-240,240)*.0022),mx,my)}
function mapDragTo(){if(!BMDG)return;if(!BMDG.on&&Math.abs(mx-BMDG.x)+Math.abs(my-BMDG.y)>5)BMDG.on=true;if(BMDG.on){const k=mapView().k;MZ.x=BMDG.wx-(mx-BMDG.x)/k;MZ.y=BMDG.wy-(my-BMDG.y)/k;mapView()}}
function mapDragEnd(){const d=BMDG;BMDG=null;if(d&&!d.on)MAPBIG=false} /* a click (no drag) still closes the map */
/* it2 (2026-12-10): a region's border shows only while the mouse is over it. Every region's edge is worked out once (which sides of
   which land squares), then made into dashes for the zoom it's seen at */
function mapBorders(){const E_={},n=WGW,at=(i,j)=>(WGC[j*n+i]&31)-1,put=(r,i,j,v)=>{if(r>=0)(E_[r]=E_[r]||[]).push([i,j,v])};
 for(let j=0;j<WGH-1;j++)for(let i=0;i<n-1;i++){const a=at(i,j),r=at(i+1,j),d=at(i,j+1);if(a!==r){put(a,i,j,1);put(r,i,j,1)}if(a!==d){put(a,i,j,0);put(d,i,j,0)}}return {E:E_,c:{}}}
function mapBorder(ri,k){if(!MBRD)MBRD=mapBorders();const q=MBRD.c[ri];if(q&&q.k===k)return q.p;const p=new Path2D(),c=WCELL*k,per=Math.max(4,Math.round(12/c));
 for(const [i,j,v] of MBRD.E[ri]||[])if((i+j)%per<per*.75){if(v)p.rect((i+1)*c-1,j*c,2.4,Math.max(c,2.4));else p.rect(i*c,(j+1)*c-1,Math.max(c,2.4),2.4)}MBRD.c[ri]={k,p};return p}
function mapIcons(){const L=[],grp={};const add=(t,z,x,y,n)=>{const q=WO[z];if(!q)return;const key=t+':'+z;(grp[key]=grp[key]||{t,z,xs:0,ys:0,c:0,n:new Set()});const g=grp[key];g.xs+=q[0]+x;g.ys+=q[1]+y;g.c++;g.n.add(n)};
 for(const z in RCAMP){const q=RCAMP[z],o=WO[z];if(o)L.push({t:'camp',x:o[0]+q.f[0],y:o[1]+q.f[1]-40,n:(+z===28?'The elven town':ZONES[z]+' camp')})}
 for(const n of NPCS)if((n.id==='lc'||n.id==='bk'||n.id==='rmb'||0)&&WO[n.z||0])L.push({t:'bank',x:WO[n.z||0][0]+n.x+22,y:WO[n.z||0][1]+n.y,n:n.id==='bk'?'The bank':n.id==='rmb'?'The bank in Redmesa':'Bank chest'});
 for(const n of LNPC)if(n.id==='lc'&&WO[1])L.push({t:'bank',x:WO[1][0]+n.x,y:WO[1][1]+n.y,n:'Bank chest'});
 HUNT.forEach((h,i)=>{if(ANI[h[1]].mb&&WO[h[0]]&&h[0]!==RLM)L.push({t:'boss',x:WO[h[0]][0]+h[2],y:WO[h[0]][1]+h[3],n:ANI[h[1]].n,a:i})});
 for(const z in ROCKS)if(Array.isArray(ROCKS[z]))for(const r of ROCKS[z])add('rock',z,r.x,r.y,(rockO(r)||{}).n||'Rocks');
 for(const z in CHOPT)if(Array.isArray(CHOPT[z]))for(const t of CHOPT[z])add('tree',z,t.x,t.y,(TREES[t.k]||{}).n||'Trees');
 for(const f of FSPOT)add('fish',f.z,f.x,f.y,'Fishing ('+(/^r\d/.test(f.at)?spotFish(f).map(k=>FISH[k].n).join(', '):f.at)+')');
 for(const z in GSP)if(Array.isArray(GSP[z]))for(const g of GSP[z])add(g.k==='herb'?'herb':'dig',z,g.x,g.y,g.k==='herb'?(HERBS[g.t]||{}).n||'Herbs':g.k==='relic'?(g.tr?'Treasure dig site':'Relic dig site'):GSPN[g.k]||g.k);
 L.push({t:'mine',x:WO[9][0]+MHILL[0]+800,y:WO[9][1]+MHILL[1]-560,n:'The mine: copper down to mithril'});L.push({t:'mine',x:DHILL[0],y:DHILL[1],n:'The Dark Oak mine: adamantite and runite'});{const h=GMHILL();L.push({t:'mine',x:h[0],y:h[1],n:'The Gloamdeep: levels 30 to 99, with treasure rooms'})}
 /* it2 (2026-12-23): "their should be map markers showing the keep and old mine in the dark oak are": always there. The dungeons with floors (dk) show once Osric in the town square has marked them, or you've been there */
 L.push({t:'dgn',x:WO[18][0]+KEEPG.x,y:WO[18][1]+KEEPG.y,n:'The old keep'},{t:'mine',x:WO[18][0]+SHAFT.x,y:WO[18][1]+SHAFT.y,nx:-6,n:'The old mine shaft (Durrik)'},{t:'dgn',x:WO[27][0]+VHC[0],y:WO[27][1]+VHC[1]-260,n:VHN+' (level 60 to 75)'}); /* nx: drawn a few px to the side, so both fit on the whole map */for(const d of cgPl_())L.push({t:'dgn',x:d.x,y:d.y,n:d.n+d.w,dk:d.k});
 L.push({t:'dgn',x:WO[5][0]+DOUT[0],y:WO[5][1]+DOUT[1]-40,n:"Captain Garrick's dungeons"});
 L.push({t:'church',x:DC.x,y:DC.y,n:'The Chapel of the First Forge'});
 for(const f of FRM)L.push({t:'farm',x:f.x+FRMW/2,y:f.y+FRMH/2,n:f.n+': crops for cooking'});
 for(const b of MBT)L.push({t:'boat',x:b.x,y:b.y,n:'Marlo\'s boat: back to the port'});L.push({t:'boat',x:WO[6][0]+440,y:WO[6][1]+250,n:'Old Marlo at the port: sails to Seafarer Isle, '+MBT.map(b=>b.n).join(', ')});
 for(const s of TRS)if(s.k==='e')L.push({t:'roost',x:s.x,y:s.y,n:'Giant eagles: '+s.n});
 for(const g of GDL)L.push({t:'guild',x:g.x+GDW/2,y:g.y+GLH/2-40,n:g.n+' ('+SK[g.k]+' '+GUL+')'});
 L.push({t:'spring',x:WO[32][0]+HSPR[0],y:WO[32][1]+HSPR[1],n:'Hot spring: heals you'});
 for(const t of TPS)if(WO[t.z])L.push({t:'tps',x:WO[t.z][0]+t.x,y:WO[t.z][1]+t.y,n:'Teleport stone: '+t.n+(t.lv>1?' (Magic '+t.lv+')':''),id:t.id});
 for(const g of Object.values(grp)){const n=[...g.n].slice(0,4).join(', ')+(g.n.size>4?'...':'');L.push({t:g.t,x:g.xs/g.c,y:g.ys/g.c,n})}
 /* towns, and the shops in them once you zoom in (laforge_gary, it2, 2026-12-22, item 28 of the #suggestions list: "icons on minimap to show towns and shops within towns"; it2: "make it so they dont interfear and overlap maby only pop up at a certian zoom level") */
 L.push({t:'town',x:WO[0][0]+400,y:WO[0][1]+280,n:'The town'});for(const S of STL)if(MTOWN.has(S.k))L.push({t:'town',x:S.x,y:S.y,n:S.n});
 for(const n of NPCS){const o=WO[n.z||0];if(!o||!(SHOPFN[n.id]||SHOPD[n.id])||n.id==='bk'||n.id==='lc'||n.id==='hs' /* hidden */||n.uv)continue;L.push({t:'shop',x:o[0]+n.x,y:o[1]+n.y,n:n.n+(n.r?': '+n.r:''),zm:MSHOPZ})}
 return L}
const MTOWN=new Set(['village','fort','cove','keep','outpost','camp','rkeep','rfort','dgate','dcamp','abbey']),MSHOPZ=5; /* shops show from 5x zoom in */
/* the order icons win a spot in when they'd overlap (lower first); you and other players are drawn over them all */
const MPRI={flax:9,church:1.5,farm:1.7,guild:1.4,roost:1.45,boat:1.6,town:0,dgn:.5,mine:.6,camp:1,bank:2,tps:3,boss:4,shop:5,spring:6};
/* place icons without overlaps: `L` = [{x,y,..}] on the map, sorted by MPRI, `g` = how close two may be (px). Returns the ones that fit */
function mapPlace(L,g){const out=[],cell=new Map(),k=(i,j)=>i+','+j;for(const q of L){const i=Math.floor(q.x/g),j=Math.floor(q.y/g);let hit=false;
  for(let a=i-1;a<=i+1&&!hit;a++)for(let b=j-1;b<=j+1&&!hit;b++)for(const r of cell.get(k(a,b))||[])if((r.x-q.x)*(r.x-q.x)+(r.y-q.y)*(r.y-q.y)<g*g){hit=true;break}
  if(hit)continue;out.push(q);const c=k(i,j);if(!cell.has(c))cell.set(c,[]);cell.get(c).push(q)}return out}
function mIcon(t,x,y,dim){x=Math.round(x);y=Math.round(y);if(t==='flax'){ctx.fillStyle='#d8e070';ctx.fillRect(x,y+1,1,5);ctx.fillRect(x+1,y+3,2,1);ctx.fillStyle='#5a9cff';ctx.fillRect(x-1,y-6,3,7);ctx.fillRect(x-3,y-4,7,3);ctx.fillStyle='#a8d0ff';ctx.fillRect(x-1,y-6,3,1);ctx.fillRect(x-3,y-4,1,3);ctx.fillStyle='#ffd84a';ctx.fillRect(x-1,y-4,3,3);return} /* a blue flower (small map only: it2, 2026-12-23) */ctx.globalAlpha=dim?.45:1;ctx.lineWidth=1;ctx.strokeStyle='#000';
 if(t==='camp'){ctx.fillStyle='#c89050';ctx.beginPath();ctx.moveTo(x,y-5);ctx.lineTo(x+5,y+4);ctx.lineTo(x-5,y+4);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#4a2a10';ctx.fillRect(x-1,y,2,4)}
 else if(t==='bank'){ctx.fillStyle='#e8c020';ctx.fillRect(x-4,y-3,8,7);ctx.strokeRect(x-4.5,y-3.5,9,8);ctx.fillStyle='#6a4a10';ctx.fillRect(x-4,y-1,8,1)}
 else if(t==='boss'){ctx.fillStyle=dim?'#888':'#d02020';ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#fff';ctx.fillRect(x-3,y-2,2,2);ctx.fillRect(x+1,y-2,2,2);ctx.fillRect(x-2,y+2,4,1)}
 else if(t==='rock'){ctx.fillStyle='#a8a8b0';ctx.beginPath();ctx.moveTo(x,y-4);ctx.lineTo(x+4,y);ctx.lineTo(x,y+4);ctx.lineTo(x-4,y);ctx.closePath();ctx.fill();ctx.stroke()}
 else if(t==='tree'){ctx.fillStyle='#3a9a3a';ctx.beginPath();ctx.moveTo(x,y-5);ctx.lineTo(x+4,y+2);ctx.lineTo(x-4,y+2);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#6a4a2a';ctx.fillRect(x-1,y+2,2,3)}
 else if(t==='fish'){ctx.fillStyle='#40a0e8';ctx.beginPath();ctx.ellipse(x,y,4.5,3,0,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(x+4,y);ctx.lineTo(x+7,y-3);ctx.lineTo(x+7,y+3);ctx.closePath();ctx.fill()}
 else if(t==='dig'){ctx.strokeStyle='#e8c890';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-3,y-3);ctx.lineTo(x+3,y+3);ctx.moveTo(x+3,y-3);ctx.lineTo(x-3,y+3);ctx.stroke()}
 else if(t==='herb'){ctx.fillStyle='#90e060';ctx.beginPath();ctx.arc(x-1.5,y,2.5,0,7);ctx.arc(x+1.5,y-1,2.5,0,7);ctx.fill()}
 else if(t==='tps'){ctx.fillStyle='#b080ff';ctx.beginPath();ctx.moveTo(x,y-6);ctx.lineTo(x+3,y+4);ctx.lineTo(x-3,y+4);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#fff';ctx.fillRect(x-.5,y-2,1,3)}
 else if(t==='farm'){ctx.fillStyle='#4a9a30';ctx.beginPath();ctx.moveTo(x-1,y-2);ctx.lineTo(x-5,y-7);ctx.lineTo(x,y-5);ctx.lineTo(x+5,y-7);ctx.lineTo(x+1,y-2);ctx.fill();ctx.fillStyle='#f08a2a';ctx.beginPath();ctx.moveTo(x-3.5,y-3);ctx.lineTo(x+3.5,y-3);ctx.lineTo(x,y+7);ctx.closePath();ctx.fill();ctx.stroke()}
 else if(t==='guild'){ctx.fillStyle='#2a4a8a';ctx.fillRect(x-5,y-6,10,8);ctx.beginPath();ctx.moveTo(x-5,y+2);ctx.lineTo(x,y+7);ctx.lineTo(x+5,y+2);ctx.fill();ctx.strokeRect(x-5.5,y-6.5,11,8.5);ctx.fillStyle='#ffd860';ctx.fillRect(x-3,y-3,6,2);ctx.fillRect(x-1,y-3,2,7)}
 else if(t==='boat'){ctx.fillStyle='#8a5a2a';ctx.beginPath();ctx.moveTo(x-7,y+1);ctx.lineTo(x+7,y+1);ctx.lineTo(x+4,y+5);ctx.lineTo(x-4,y+5);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#f4ecd8';ctx.beginPath();ctx.moveTo(x,y-7);ctx.lineTo(x+6,y-1);ctx.lineTo(x,y-1);ctx.closePath();ctx.fill();ctx.stroke()}
 else if(t==='roost'){ctx.fillStyle='#8a5a2a';ctx.beginPath();ctx.moveTo(x,y+4);ctx.quadraticCurveTo(x-3,y-3,x-8,y-4);ctx.quadraticCurveTo(x-4,y-8,x,y-2);ctx.quadraticCurveTo(x+4,y-8,x+8,y-4);ctx.quadraticCurveTo(x+3,y-3,x,y+4);ctx.fill();ctx.stroke();ctx.fillStyle='#f4ecd8';ctx.fillRect(x-1.5,y-4,3,3)}
 else if(t==='church'){ctx.fillStyle='#74747e';ctx.fillRect(x-5,y,10,5);ctx.strokeRect(x-5.5,y-.5,11,6);ctx.fillStyle='#8e8e98';ctx.fillRect(x-3,y-3,6,3);ctx.fillStyle='#6ad8ff';ctx.beginPath();ctx.moveTo(x-2.5,y-3);ctx.lineTo(x,y-9);ctx.lineTo(x+2.5,y-3);ctx.fill();ctx.fillStyle='#1a1418';ctx.fillRect(x-1,y+1,3,4)}
 else if(t==='spring'){ctx.fillStyle='#60d8f0';ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill();ctx.stroke();ctx.fillStyle='#fff';ctx.fillRect(x-1,y-7,2,3)}
 else if(t==='you')youDot(x,y,false)
 else if(t==='pl'){ctx.fillStyle='#4a8aff';ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill()}
 else if(t==='town'){ctx.fillStyle='#e8d8b0';ctx.fillRect(x-4,y-1,8,6);ctx.strokeRect(x-4.5,y-1.5,9,7);ctx.fillStyle='#c84a2a';ctx.beginPath();ctx.moveTo(x-6,y-1);ctx.lineTo(x,y-6);ctx.lineTo(x+6,y-1);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#5a3a1a';ctx.fillRect(x-1,y+1,2,4)}
 else if(t==='dgn'){ctx.fillStyle='#8a8a98';ctx.fillRect(x-4,y-3,8,8);ctx.strokeRect(x-4.5,y-3.5,9,9);for(const a of [-5,-1,3]){ctx.fillStyle='#000';ctx.fillRect(x+a-1,y-7,4,4);ctx.fillStyle='#b0b0bc';ctx.fillRect(x+a,y-6,2,4)}ctx.fillStyle='#1a1018';ctx.fillRect(x-1.5,y,3,5)} /* a dungeon: a grey tower with a dark door */
 else if(t==='mine'){ctx.fillStyle='#7a6a58';ctx.beginPath();ctx.moveTo(x-6,y+5);ctx.lineTo(x-3,y-4);ctx.lineTo(x+2,y-6);ctx.lineTo(x+6,y+5);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#0e0a08';ctx.fillRect(x-2.5,y-1,5,6);ctx.fillStyle='#c89050';ctx.fillRect(x-3.5,y-2,7,1.5)} /* a mine: a dark mouth in a hill, with its beam */
 else if(t==='shop'){ctx.fillStyle='#f0e8d8';ctx.fillRect(x-4,y-2,8,6);ctx.strokeRect(x-4.5,y-2.5,9,7);ctx.fillStyle='#3a7ad8';ctx.fillRect(x-5,y-5,10,3);ctx.fillStyle='#fff';ctx.fillRect(x-3,y-5,2,3);ctx.fillRect(x+1,y-5,2,3)}
 ctx.globalAlpha=1}
/* you on the big map (it2, 2026-12-17: easier to see): a white dot ringed in black and red, and a red ring pulsing out round it */
function youDot(x,y,pulse){x=Math.round(x);y=Math.round(y);if(pulse){const t=(performance.now()/1000)%1.2/1.2;ctx.strokeStyle='rgba(255,60,40,'+(1-t)+')';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(x,y,7+t*14,0,7);ctx.stroke()}
 ctx.fillStyle='#000';ctx.beginPath();ctx.arc(x,y,7,0,7);ctx.fill();ctx.fillStyle='#ff3a2a';ctx.beginPath();ctx.arc(x,y,5.5,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,3,0,7);ctx.fill()}
function mapDetail(x0,y0,k,hov){ /* (the old yellow outline of the region under the mouse is gone: it2 2026-12-17, the countries' glow stays) */if(!MICO)MICO=mapIcons();MTIPS=[];
 {const V=[];for(const q of MICO){if(q.zm&&MZ.z<q.zm||q.dk&&!cgSeen(q.dk)||fogHid(q.x,q.y))continue;V.push({q,x:x0+(q.x-WX0)*k+(q.nx||0),y:y0+(q.y-WY0)*k,p:MPRI[q.t]??7})}V.sort((a,b)=>a.p-b.p);
  for(const {q,x,y} of mapPlace(V,10)){const dim=q.t==='boss'&&A[q.a]&&A[q.a].dead>0||q.t==='tps'&&!tpsHas(q.id);mIcon(q.t,x,y,dim);MTIPS.push({x,y,n:q.n+(dim?(q.t==='tps'?' (not attuned yet)':' (back soon)'):'')})}}
 MTIPS.push(...gvMark(x0,y0,k,7),...blMark(x0,y0,k,7),...qlMark(x0,y0,k,6));{const e=evMark(x0,y0,k,7);if(e)MTIPS.push(e)} /* a world event */
 if(TRA&&!fogHid(TRA.x,TRA.y)){const x=Math.round(x0+(TRA.x-WX0)*k),y=Math.round(y0+(TRA.y-WY0)*k);ctx.fillStyle='#000';ctx.beginPath();ctx.arc(x,y,6,0,7);ctx.fill();ctx.fillStyle='#ffb040';ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.fill();ctx.fillStyle='#5a3000';ctx.fillRect(x-1,y-3,2,6); /* the wandering trader */
  MTIPS.push({x,y,n:'Corwin, the wandering trader: '+(TRA.st>=0?'in '+TRSTOP[TRA.st][0]+' for '+Math.ceil(TRA.left/60)+' more min':'on the road to '+TRSTOP[TRA.to][0])})}}
function mapLegend(x0,y,mw){const L=[['you','You'],['pl','Players'],['town','Towns'],['dgn','Dungeon'],['shop','Shops'],['camp','Camp'],['bank','Bank'],['boss','Boss'],['mine','Mine'],['rock','Rocks'],['tree','Trees'],['fish','Fish'],['dig','Dig'],['herb','Herbs'],['tps','Stone']];
 let x=x0+4;for(const [t,n] of L){mIcon(t,x+4,y-3);tx(n,x+12,y,'#ddd',9);x+=14+n.length*5.6}tx(TOUCH?'Pinch, drag':'Wheel, drag',x0+mw-2,y,'#ffe8a8',9,'right')}
function mapTip(V){let b=null,bd=64;if(inR(V.x,V.y,V.w,V.h)&&!(BMDG&&BMDG.on))for(const q of MTIPS){const d=(q.x-mx)*(q.x-mx)+(q.y-my)*(q.y-my);if(d<bd){bd=d;b=q}}if(!b)return;const w=b.n.length*6.2+12,x=Math.min(W-w-4,Math.max(4,b.x-w/2)),y=b.y-26;
 ctx.fillStyle='rgba(20,14,6,.92)';ctx.fillRect(x,y,w,17);ctx.strokeStyle='#a8843c';ctx.strokeRect(x+.5,y+.5,w-1,16);tx(b.n,x+w/2,y+12,'#ffe8a8',10,'center')}
/* it2 (2026-12-13): a scale on the world map, in walking time (no speed boosts, off the roads) */
function mapScale(x0,y0,k){const sp=155,L=20000/MZ.z,bw=L*k,x=x0+2,y=y0-17, /* in the frame's title row, clear of the map's names (it2's map fills the frame) */secs=s=>s<60?Math.round(s)+' s':Math.floor(s/60)+' min '+String(Math.round(s%60)).padStart(2,'0')+' s';
 for(let i=0;i<4;i++){ctx.fillStyle=i%2?'#f0e0b0':'#2a1c10';ctx.fillRect(Math.round(x+i*bw/4),y,Math.ceil(bw/4),5)}ctx.strokeStyle='#f0e0b0';ctx.strokeRect(x-.5,y-.5,Math.round(bw)+1,6);
 tx('= '+secs(L/sp)+' on foot',x+bw+6,y+6,'#ffe8a8',10);tx('Across '+secs((WX1-WX0)/sp)+'  ·  top to bottom '+secs((WY1-WY0)/sp),x0+mw0(k/MZ.z)-2,y+6,'#e8d8b0',10,'right')}
const mw0=k=>Math.round((WX1-WX0)*k);
/* a country's glow on the big map: a tint over its land and a soft line of its colour along its border. It shows only while the mouse is over
   that country (it2, 2026-12-15), and is made the first time it's needed */
const CTYG={},ctyOne=n=>n===2?1:n===4?3:n; /* a country's two parts are one */
function ctyGlow(n){n=ctyOne(n);if(CTYG[n])return CTYG[n];const ct=(i,j)=>i<0||j<0||i>=WGW||j>=WGH||(WGF[j*WGW+i]&1)?0:ctyOne(WGC[j*WGW+i]>>5);let a=WGW,b=WGH,c=0,d=0;
 for(let j=0;j<WGH;j++)for(let i=0;i<WGW;i++)if(ct(i,j)===n){a=Math.min(a,i);b=Math.min(b,j);c=Math.max(c,i);d=Math.max(d,j)}
 a-=3;b-=3;c+=4;d+=4;const w=Math.max(1,c-a),h=Math.max(1,d-b),cv1=document.createElement('canvas');cv1.width=w*2;cv1.height=h*2;const g=cv1.getContext('2d'),I=g.createImageData(w*2,h*2),D=I.data,C=C3(WCTY[n-1][2]);
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){if(ct(a+i,b+j)!==n)continue;let e=0;for(const [p,q] of [[1,0],[-1,0],[0,1],[0,-1],[2,0],[-2,0],[0,2],[0,-2]])if(ct(a+i+p,b+j+q)!==n)e=Math.max(e,Math.abs(p)+Math.abs(q)===1?1:.5);
  const al=e?Math.round(150*e):34;for(let y=0;y<2;y++)for(let x=0;x<2;x++){const o=((j*2+y)*w*2+i*2+x)*4;D[o]=C[0];D[o+1]=C[1];D[o+2]=C[2];D[o+3]=al}}
 g.putImageData(I,0,0);const c2=document.createElement('canvas');c2.width=w*2;c2.height=h*2;const g2=c2.getContext('2d');g2.filter='blur(1.5px)';g2.drawImage(cv1,0,0);g2.filter='none';g2.globalAlpha=.6;g2.drawImage(cv1,0,0);return CTYG[n]={c:c2,a,b,w,h}}
function drawBigMap(){BT=BT.filter(b=>b.x>=W);{const t=performance.now();if(t-MZ.at>400){MZ.z=1;BMDG=null}MZ.at=t} /* just opened: the whole world */
 const V=mapView(),{x0,y0,k,mw,mh}=V,hov=inR(V.x,V.y,V.w,V.h)?[WX0+(mx-x0)/k,WY0+(my-y0)/k]:null,rdy=mapReady()||(mapNeed(12),mapReady());if(!rdy&&!TPUMP)TPUMP=idle(tilePump)||1;MMB=rdy?grMap():MMC;
 ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(-VX,0,VWD(),H);card(V.x-10,V.y-28,V.w+20,V.h+48);const RL=rlIn(P);tx(RL?'THE REALM':'THE WORLD',W/2,V.y-10,RL?'#d8c0ff':'#ffd860',14,'center');
 ctx.save();ctx.beginPath();ctx.rect(V.x,V.y,V.w,V.h);ctx.clip(); /* the map itself, inside its frame */
 if(rdy)ctx.drawImage(MMB,x0,y0,mw,mh);else{ctx.fillStyle='#1a2a16';ctx.fillRect(V.x,V.y,V.w,V.h);tx('Drawing the map... '+Math.round(100*(MAPR?MAPR.row/MAPR.c.height:0))+'%',W/2,V.y+V.h/2,'#e8d8b0',12,'center')}
 const cty=rdy&&hov?ctyOne(gCt(...hov)):0;if(cty){const g=ctyGlow(cty),c=WCELL*k;ctx.drawImage(g.c,x0+g.a*c,y0+g.b*c,g.w*c,g.h*c)}
 if(!RL&&rdy)fogDraw(x0,y0,k); /* the black where you haven't been (world/cartographers.js) */
 if(RL){if(rdy)rlMap(x0,y0,mw,mh);MTIPS=[];rbMap(x0,y0,k)}else{mapDetail(x0,y0,k,hov);fogRoutes(x0,y0,k);cgWays(x0,y0,k)}
 for(const [id,n,col,L_] of WCTY.concat([['','FORGOTTEN',WCTY[6][2],[262,352]]])){ /* the Forgotten hold Frostpeak too (it2, 2026-12-15) */ if(id==='humans2'||id==='elves2'&&false)continue;const q=PW(L_[0],L_[1]),x=x0+(q[0]-WX0)*k,y=y0+(q[1]-WY0)*k;ctx.save();ctx.font='bold 17px Georgia,serif';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='rgba(20,14,8,.85)';ctx.strokeText(n,x,y);ctx.fillStyle=col;ctx.globalAlpha=.95;ctx.fillText(n,x,y);ctx.restore()}
 for(let i=0;i<REG.length;i++){const R_=REG[i];if(R_[5]==='plateau')continue;const L_=REGL[i]||[R_[1],R_[2]],n=R_[0],x=x0+(L_[0]-WX0)*k,y=y0+(L_[1]-WY0)*k,w=n.length*7+8;ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(Math.round(x-w/2),Math.round(y-10),w,15);tx(n,x,y+1,'#ffe8a8',11,'center')}
 if(!RL)for(const z in WO){if(z==='5'||z==='7'||RGZ(+z))continue;if(fogHid(WO[z][0]+zW(+z)/2,WO[z][1]+zH(+z)/2))continue;const q=WO[z],n=ZONES[z].replace(/^The (.)/,(m,c)=>c.toUpperCase());const x=x0+(q[0]+zW(+z)/2-WX0)*k,y=y0+(q[1]+zH(+z)/2-WY0)*k-(z==='18'?15:0); /* (the Dark Oak's name sits above the old keep's marker) */ctx.fillStyle='rgba(0,0,0,.55)';const f=Math.min(11,Math.round(7*Math.sqrt(MZ.z))),w=n.length*f*.6+4;ctx.fillRect(Math.round(x-w/2),Math.round(y-f+1),w,f+2);tx(n,x,y,'#f8e0a0',f,'center')}
 /* smaller labels for places inside an area (it2): the old keep, the old shaft and the mine */
 for(const [z,px,py,n] of []){if(!WO[z])continue;const x=x0+(WO[z][0]+px-WX0)*k,y=y0+(WO[z][1]+py-WY0)*k,w=n.length*5+6;ctx.fillStyle='rgba(0,0,0,.5)';ctx.fillRect(Math.round(x-w/2),Math.round(y-7),w,10);tx(n,x,y+1,'#e8d8b0',8,'center')}
  if(RL||G.rift===1){const [a,b]=RL?RPE:[WO[30][0]+RPT[0],WO[30][1]+RPT[1]],x=x0+(a-WX0)*k,y=y0+(b-WY0)*k;rlDot(x,y,5);if(RL)tx('The way home',x,y-9,'#e8d8ff',10,'center')}
  if(!RL)for(const n of NPCS){const q=WO[n.z||0];if(!q||n.id==='hd'||n.id==='lc'||n.id==='bk'||n.id==='rmb'||fogHid(q[0]+n.x,q[1]+n.y))continue;ctx.fillStyle='#ffd040';ctx.fillRect(Math.round(x0+(q[0]+n.x-WX0)*k)-1,Math.round(y0+(q[1]+n.y-WY0)*k)-1,3,3)}
 const me=(p,c)=>{const q=WO[p.zn];if(!q)return;const x=Math.round(x0+(q[0]+p.x-WX0)*k),y=Math.round(y0+(q[1]+p.y-WY0)*k);ctx.fillStyle='#000';ctx.fillRect(x-3,y-3,7,7);ctx.fillStyle=c;ctx.fillRect(x-2,y-2,5,5)};
 if(!RL)for(const q of TR){if(q.o!==(P.slot||0)||!WO[q.z])continue;const x=Math.round(x0+(WO[q.z][0]+q.x-WX0)*k),y=Math.round(y0+(WO[q.z][1]+q.y-WY0)*k);ctx.fillStyle='#000';ctx.beginPath();ctx.moveTo(x,y-5);ctx.lineTo(x+5,y);ctx.lineTo(x,y+5);ctx.lineTo(x-5,y);ctx.fill();ctx.fillStyle=q.c?'#60e060':'#ff9030';ctx.beginPath();ctx.moveTo(x,y-3.5);ctx.lineTo(x+3.5,y);ctx.lineTo(x,y+3.5);ctx.lineTo(x-3.5,y);ctx.fill()}
 if(ONLINE)for(const p of PL)if(p&&p!==P&&inTown(p)&&WO[p.zn]&&rlSame(p))mDot(x0+(WO[p.zn][0]+p.x-WX0)*k,y0+(WO[p.zn][1]+p.y-WY0)*k,pn(p),10,1);{const q=WO[P.zn];if(q||RL)youDot(x0+((q?q[0]:0)+P.x-WX0)*k,y0+((q?q[1]:0)+P.y-WY0)*k,true)}
 ctx.restore();ctx.strokeStyle='#a8843c';ctx.lineWidth=1;ctx.strokeRect(V.x-.5,V.y-.5,V.w+1,V.h+1);mapScale(V.x,V.y,k);mapLegend(V.x,V.y+V.h+13,V.w);mapTip(V);
 if(VPICK)vilPickUI(V,hov);else BT.push({x:0,y:0,w:W,h:H,fn:()=>{BMDG={x:mx,y:my,wx:MZ.x,wy:MZ.y,on:false}}})}
