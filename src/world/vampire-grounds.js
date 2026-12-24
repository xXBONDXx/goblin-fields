/* ===== Castle Draymoor's ground plan ===== (it2, 2026-12-23: "in the mire a dracula esque castle"). In the Mire's north-west corner, in zone 27's own
   units and wholly inside it (its creatures belong to zone 27, and a creature must stay inside its zone). What is solid is part of the online world:
   comparisons only. The castle itself, its creatures and the Count are world/vampire-castle.js */
const VHN='Castle Draymoor',VHB=[30,10,970,650],VHC=[500,640],VHH=[160,350,840],VHT=9; /* the outer box; the middle of the gate; the hall: its left wall, its front wall, its right wall; half a wall's thickness */
const VHGR=[[80,110],[120,110],[80,180],[120,180],[80,250],[120,250],[880,110],[920,110],[880,180],[920,180],[880,250],[920,250]]; /* the graves, in the yards either side of the hall */
const VHX=(()=>{const [x0,y0,x1,y1]=[40,20,960,640],t=VHT,L=[[x0-t,y0-t,x1+t,y0+t],[x0-t,y0,x0+t,y1],[x1-t,y0,x1+t,y1],[x0,y1-t,448,y1+t],[552,y1-t,x1,y1+t], /* the curtain wall, open at the gate */
  [VHH[0]-t,y0,VHH[0]+t,VHH[1]],[VHH[2]-t,y0,VHH[2]+t,VHH[1]],[VHH[0],VHH[1]-t,452,VHH[1]+t],[548,VHH[1]-t,VHH[2],VHH[1]+t]]; /* the hall, open at its door */
 const sq=(x,y,r)=>L.push([x-r,y-r,x+r,y+r]);for(const x of[x0,x1])for(const y of[y0,y1])sq(x,y,30);for(const x of[440,560])sq(x,y1,24);for(const x of[VHH[0],VHH[2]])sq(x,y0,36);
 L.push([466,20,534,74]); /* the throne on its steps */for(const x of[330,670])for(const y of[110,200,290])sq(x,y,10); /* columns */
 for(const x of[205,795])for(const y of[120,230])L.push([x-12,y-26,x+12,y+26]); /* coffins against the side walls */sq(500,480,30); /* the fountain */
 for(const [x,y] of VHGR)L.push([x-9,y-5,x+9,y+5]);for(const s of[-1,1])sq(500+s*92,412,11);return L})(); /* the graves; the gargoyles by the hall's door */
function vhBlk(x,y){const o=WO[27];if(!o)return false;const u=x-o[0],v=y-o[1];if(u<0||v<-20||u>1000||v>680)return false;for(const b of VHX)if(u>b[0]&&u<b[2]&&v>b[1]&&v<b[3])return true;return false}
/* inside the castle's box, or m px round it (world units) */
const vhIn=(x,y,m)=>{const o=WO[27];if(!o)return false;const u=x-o[0],v=y-o[1];return u>VHB[0]-m&&u<VHB[2]+m&&v>VHB[1]-m&&v<VHB[3]+m};
/* no trees in it, nor on the path from its gate to the road */
const vhClear=(x,y)=>{if(vhIn(x,y,75))return true;const o=WO[27];if(!o)return false;const u=x-o[0],v=y-o[1];return u>330&&u<800&&v>640&&v<900};
/* the dark forest round it: its own trees, close together */
const VHWD=[.24,.03,['doak']],vhWood=(x,y)=>vhIn(x,y,620);
