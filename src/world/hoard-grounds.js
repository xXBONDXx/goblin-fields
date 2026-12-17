/* ===== the Sunken Hoard's grounds ===== (it2, 2026-12-17): a sea cave by Redtide Stronghold (places-bb.js), on dry land close to the water and clear
   of the palisade. Found once at load from the land itself (no randomness), then HDG / HDDX / HDDY (data/hoard-items.js) say where it is */
{const S=STL.find(q=>q.n==='Redtide Stronghold');if(S){let best=null;
 const dry=(x0,y0,x1,y1)=>{for(let x=x0;x<=x1;x+=30)for(let y=y0;y<=y1;y+=30)if(gSm(x,y,1)>.25||wildBlk(x,y)||stlBlk(x,y))return false;return true};
 for(const r of [560,640,720,820,940])for(let i=0;i<16;i++){const a=i*Math.PI/8,cx=Math.round(S.x+Math.cos(a)*r),cy=Math.round(S.y+Math.sin(a)*r*.9);
  if(Math.abs(cx-S.x)<420&&Math.abs(cy-S.y)<340)continue;if(!dry(cx-150,cy-90,cx+150,cy+230))continue;
  let w=0;for(let k=0;k<8;k++)if(gSm(cx+Math.cos(k*.785)*520,cy+Math.sin(k*.785)*520,1)>.6)w++; /* near the sea */
  const sc=w*1000-r;if(!best||sc>best.sc)best={sc,cx,cy}}
 if(best){const {cx,cy}=best;HDG={x0:cx-150,x1:cx+150,y0:cy-90,y1:cy+230,sx:cx,sy:cy,hw:96,hd:44};HDDX=cx;HDDY=cy+HDG.hd+30}}}
