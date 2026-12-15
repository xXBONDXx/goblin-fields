/* ---- the lakeside: a second outdoor zone east of town (a player's zn: 0 town, 1 lakeside). Walking off the
   town's east path (y between GY0 and GY1) comes out on the lakeside's west edge, and back. Movement here runs in
   the lockstep sim online, so it only uses + - * / sqrt and fixed shapes. ---- */
const GY0=322,GY1=372,LY0=150,BKY0=186,BKY1=226; /* BKY: the west road's rows at the edge (town <-> the bank square, zn 7) */                           /* the path's rows at the edge; the lakeside's top limit */
const LAKE={x:500,y:292,rx:200,ry:118},JETTY=[486,300,28,128]; /* jetty: x, y, w, h, from the south shore into the lake */
/* it2 (2026-12-07): the lake is less round, and reaches out to the north-east: the main oval plus three more, overlapping.
   lakeD: 0 in the middle of the deepest oval, 1 at the shore (m widens every oval by m px) */
const LAKES=[[LAKE.x,LAKE.y,LAKE.rx,LAKE.ry],[664,206,122,74],[612,150,70,44],[334,272,74,56],[574,352,96,48]];
const lakeD=(x,y,m)=>{let d=9;for(const [cx,cy,rx,ry] of LAKES){const a=(x-cx)/(rx+(m||0)),b=(y-cy)/(ry+(m||0)),q=a*a+b*b;if(q<d)d=q}return d};
const inLake=(x,y)=>lakeD(x,y)<1;
const lakeBlock=(x,y)=>inLake(x,y+12)&&!(x>=JETTY[0]+4&&x<=JETTY[0]+JETTY[2]-4&&y+12>=JETTY[1]&&y<=JETTY[1]+JETTY[3]);
/* the gates between the outdoor zones: [from zone, to zone, side of `from`, lo, hi]. Side n/s: lo..hi is x; e/w: y */
const GM=24,GE=12; /* how far either side of a gate's path still lets you through, and how near the edge you cross */
const GATES=[[0,1,'e',GY0,GY1],[1,0,'w',GY0,GY1],[1,2,'n',190,230],[2,1,'s',190,230],[1,3,'e',478,518],[3,1,'w',478,518],[1,16,'s',610,650],[16,1,'n',610,650],[16,4,'s',610,650],[4,16,'n',610,650],[0,5,'n',380,420],[5,0,'s',380,420],[4,17,'s',284,316],[17,4,'n',284,316],[17,6,'s',284,316],[6,17,'n',284,316],[0,7,'w',BKY0,BKY1],[7,0,'e',BKY0,BKY1],[7,9,'s',380,420],[9,7,'n',380,420],[9,14,'s',380,420],[14,9,'n',380,420],[14,15,'e',380,420],[15,14,'w',380,420],[0,15,'s',560,600],[15,0,'e',380,420]]; /* one city (it2, 2026-12-11): the square's south side and the workshop's east side */
/* the port (zn 6): a sandy shore along the top, a big wooden dock, and three piers out into the sea */
const PDOCK=[70,110,660,300],PIERS=[[110,410,44,92],[378,410,44,92],[640,410,44,96]];
const inR_=(x,y,r)=>x>=r[0]&&x<=r[0]+r[2]&&y>=r[1]&&y<=r[1]+r[3];
const portOK=(x,y)=>y<=112||inR_(x,y,PDOCK)||PIERS.some(r=>inR_(x,y,r));
const quarryOK=(x,y)=>{const dx=x+WO[9][0]-MHILL[0],dy=y+WO[9][1]-MHILL[1];return dx*dx+dy*dy>=MHILL[2]*MHILL[2]}; /* the mine's hill (it2, 2026-12-10) */
/* the forge (zn 14), south of the quarry (it2): the portico with the furnace, Marcus's stall, the anvil and the trough are solid */
const FORGE={x:205,y:268},ANVIL={x:480,y:318};
const forgeOK=(x,y)=>!((x>56&&x<354&&y<246)||(x>606&&x<730&&y>194&&y<228)|| /* Marcus's stall (it was a wall over the whole east side) */(x>452&&x<508&&y>300&&y<328)||(x>520&&x<578&&y>312&&y<342));
const inHouse=(x,y)=>x>298&&x<502&&y>412&&y<522;
/* the house in town (feet), door at its front middle */
/* ---- one world (it2, 2026-12-07): every area above ground has a place on one map (WO: its top-left), the camera follows
   you across them, and walking out of an exit carries you straight on into the next area. The mine, the isle, your house
   and the dungeons stay their own screens. Each area is still drawn by its own function, in its own coordinates. ---- */
