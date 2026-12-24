/* ===== the Skilling Guild's grounds (it2's suggestions list, 11 and 15, 2026-12-23) =====
   North of the city wall. Everything here is in the grounds' own units; its top left corner is GUG.x, GUG.y in the world. Here so the ground can ask
   (treeOK, wildBlk) while it's being made; how it works is skills/guild.js. A yard: [skill, name, x0, y0, x1, y1] */
const GUG={x:-760,y:-740,w:1000,h:600},GUL=60; /* GUL: the level a yard asks for */
const GUY=[['wc','THE GROVE',10,20,335,275],['mine','THE ROCK YARD',345,20,655,275],['fish','THE POND',665,20,990,290],['cook','THE KITCHEN',10,330,215,580],['smith','THE SMITHY',225,330,395,580],['craft','THE WORKSHOP',625,330,990,580]];
const GUP=[828,160,125,72]; /* the pond: middle, and how far it reaches */
const GUS=[{k:'range',x:110,y:445},{k:'forge',x:285,y:425},{k:'anvil',x:345,y:510},...['spin','loom','sew','gem','potter','kiln','wood','fletch'].map((k,i)=>({k,x:675+(i%4)*90,y:425+(i>>2)*95}))];
const guIn=(x,y,m)=>x>GUG.x-m&&x<GUG.x+GUG.w+m&&y>GUG.y-m&&y<GUG.y+GUG.h+m;
/* solid (the online world: only + - * < >): the pond, the benches */
function guBlk(wx,wy){const x=wx-GUG.x,y=wy-GUG.y;if(x<0||y<0||x>GUG.w||y>GUG.h)return false;const dx=(x-GUP[0])/GUP[2],dy=(y-GUP[1])/GUP[3];if(dx*dx+dy*dy<1)return true;
 for(const s of GUS){const w=s.k==='forge'?26:s.k==='range'?14:30;if(x>s.x-w&&x<s.x+w&&y>s.y-(s.k==='forge'?26:20)&&y<s.y+8)return true}return false}
