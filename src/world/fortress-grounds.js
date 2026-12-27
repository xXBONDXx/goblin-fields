/* ================= the Last Fortress =================
   (it2, 2026-12-27: "at the volcano but inside the forgotten realm", "a grand evil fortress with lava flowing through it for light") Where the
   Forgotten One sits (combat/forgotten-one.js). It stands only in the Forgotten Realm (zone RLM), west of the Ember Volcano's crater, with its gate to
   the south. FOX, FOY = the middle of its yard in world coordinates; everything below is in units from there (y grows towards the gate).
   What is solid is part of the online world: comparisons only. Nothing hunts you in here (rlSafe asks foIn).
   Its ground plan only: how it looks, its door and what the bosses tell are world/fortress.js. Loaded early: the hills ask for it */
const FOX=30764,FOY=4012,FOBX=[-560,-380,560,440],FODR=[0,-84],FOLC='255,110,40'; /* the whole site; the spot before the hall's door; the colour of its light */
const FOKP=[-250,-330,250,-120],FOWL=[-470,-330,470,340],FOCH=[150,24],FOBR=[86,134],FOMT=[376,432,524]; /* the keep; the outer wall; the two lava streams: how far out, half as wide; the slabs over them (y from, to); the moat: y from, to, and how far out it turns north */
const FOXS=(()=>{const [x0,y0,x1,y1]=FOWL,t=11,L=[FOKP,[x0-t,y0,x0+t,y1],[x1-t,y0,x1+t,y1],[x0,y0-t,FOKP[0],y0+t],[FOKP[2],y0-t,x1,y0+t],[x0,y1-t,-58,y1+t],[58,y1-t,x1,y1+t]],sq=(x,y,r)=>L.push([x-r,y-r,x+r,y+r]);
 for(const s of[-1,1]){sq(s*x1,y0,38);sq(s*x1,y1,38);sq(s*84,y1,27);sq(s*FOKP[2],FOKP[3],34); /* towers */
  const c=s*FOCH[0],h=FOCH[1];L.push([c-h,FOKP[3],c+h,FOBR[0]],[c-h,FOBR[1],c+h,FOMT[0]+4]); /* the streams, open at their slabs */
  L.push(s<0?[-FOMT[2]-26,FOMT[0],-44,FOMT[1]]:[44,FOMT[0],FOMT[2]+26,FOMT[1]],[s*FOMT[2]-26,y0-30,s*FOMT[2]+26,FOMT[1]]); /* the moat, open at the causeway */
  for(const y of[-20,190,290])sq(s*96,y,10);sq(s*52,-104,8); /* the standing stones; the braziers by the door */
  for(const [x,y] of[[260,20],[350,-140],[380,120],[270,240],[395,265]])sq(s*x,y,17)} /* the spikes in the side yards */
 return L})();
const foSolid=(x,y)=>{const u=x-FOX,v=y-FOY;if(u<FOBX[0]||u>FOBX[2]||v<FOBX[1]||v>FOBX[3])return false;for(const b of FOXS)if(u>b[0]&&u<b[2]&&v>b[1]&&v<b[3])return true;return false};
const foIn=(x,y,m)=>x>FOX+FOBX[0]-m&&x<FOX+FOBX[2]+m&&y>FOY+FOBX[1]-m&&y<FOY+FOBX[3]+m;
/* nothing grows or lies there: the site, and the way up to its causeway */
const foBare=(x,y)=>foIn(x,y,22)||Math.abs(x-FOX)<95&&y>FOY&&y<FOY+640;
/* can you step from (ox, oy) to (x, y)? No step into a wall; whoever is somehow inside one may walk out */
const foStepOK=(x,y,ox,oy)=>!foSolid(x,y)||ox!==undefined&&(ox!==x||oy!==y)&&foSolid(ox,oy);
