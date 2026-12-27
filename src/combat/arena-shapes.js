/* ---- the dungeons' shapes (it2, 2026-12-23: "the dungeon in town needs a similar rework to the caves, they don't look good as squares") ----
   Captain Garrick's ten dungeons and Boss Mayhem (index 10) each have an outline of their own instead of a box. arF(x, y) > 0 is floor, about how
   many px from the wall. Everyone and everything in a fight is kept inside by arKeep (at the end of the step's moves), so it is part of the
   lockstep fight: + - * / and sqrt only. Seen from the middle every outline is one ring (all its parts are joined to the middle), and nothing
   stands inside it, so foes never get stuck. The old keep is as it was.
   ARS: rx, ry = the middle's size, n = how ragged, p = bays [x, y, how wide], c = corners cut off (0-1), b = boxes, all from the middle (ARX, ARY) */
const ARX=AW/2,ARY=432,ARC=20,ARM=12;
const arPl=(c0,r0,c1,r1)=>{const w=(AX1-AX0)/12,h=(AY1-AY0)/8;return [AX0+w*c0-ARX,AY0+h*r0-ARY,AX0+w*(c1+1)-ARX,AY0+h*(r1+1)-ARY]}; /* the Deepforge's plates (12 x 8) from column c0, row r0 to c1, r1 */
const ARS=[
 {rx:470,ry:300,n:46,p:[[-400,-190,130],[390,-150,150],[-370,210,140],[330,240,120]]}, /* Goblin Fields: a clearing */
 {rx:400,ry:270,n:8,p:[[-400,-215,125],[400,-215,125],[-400,215,125],[400,215,125],[0,-250,110]]}, /* Haunted Crypt: a hall with four chapels and an apse */
 {rx:460,ry:290,n:56,p:[[-420,-120,140],[300,-230,130],[430,150,130],[-250,240,130]]}, /* Ashen Forge */
 {rx:440,ry:290,n:60,p:[[-350,-220,130],[420,-60,150],[-430,120,120],[180,250,130]]}, /* Frozen Caverns */
 {rx:450,ry:280,n:52,p:[[-440,-40,130],[-180,-240,130],[380,-200,130],[400,190,140],[-260,240,120]]}, /* Webwood Hollow */
 {rx:420,ry:290,n:8,p:[[-460,0,130],[460,0,130],[-230,-240,105],[230,-240,105],[-230,240,105],[230,240,105]]}, /* Sunken Temple: round, with six bays */
 {rx:560,ry:380,n:6,c:.72,p:[]}, /* Desert Tomb: eight sides */
 {rx:440,ry:250,n:6,p:[[-470,-200,110],[470,-200,110],[-470,200,110],[470,200,110],[0,-240,150],[0,240,150]]}, /* Shadow Keep */
 {rx:480,ry:300,n:64,p:[[-380,-210,140],[200,-240,120],[440,130,130],[-420,170,120]]}, /* Storm Peaks */
 {rx:490,ry:310,n:56,p:[[0,-255,190],[-430,-90,140],[430,-110,140],[300,230,140],[-340,220,130]]}, /* the Dragon's Lair: she sits in the bay at the top */
 {rx:535,ry:352,n:0,p:[]}, /* Boss Mayhem: an oval arena */
 /* the dungeons with floors, from 11 on, in SPF's order (it2, 2026-12-23: "5a", every floor its own shape). What a floor's fight needs stays clear
    of the walls: the Vault's mirrors, beams and spots, the Throne's marks (the smoke test checks). b = boxes, each with the middle in it */
 /* the Silverbough Spire: round the boss there is room to follow the gap */
 {rx:510,ry:345,n:40,p:[[-410,-230,140],[430,170,150],[-300,290,130]]},
 {rx:440,ry:315,n:6,p:[[-470,0,130],[470,0,130],[-240,-270,125],[240,-270,125],[-240,270,125],[240,270,125]]}, /* a flower with six petals */
 {rx:470,ry:330,n:58,p:[[-440,120,140],[400,-210,140],[120,290,140]]},
 {rx:440,ry:310,n:0,p:[[-530,0,80],[530,0,80],[0,-330,90],[0,330,90],[-420,-250,90],[420,-250,90],[-420,250,90],[420,250,90]]}, /* a star */
 {rx:574,ry:380,n:0,c:.7,p:[]}, /* the crown: eight sides */
 /* the Deepforge: along the edges of its plates */
 {n:0,b:[arPl(0,2,11,5),arPl(2,0,9,7)],p:[]},
 {n:0,b:[arPl(0,2,11,5),arPl(1,1,10,6),arPl(3,0,8,7)],p:[]}, /* the bellows */
 {n:0,b:[arPl(0,0,11,4),arPl(2,0,9,7)],p:[]}, /* the anvil */
 {rx:490,ry:384,n:0,p:[[-520,-60,95],[520,-60,95]]}, /* the crucible: a pot with two handles */
 {rx:470,ry:325,n:0,p:[[-510,0,100],[510,0,100],[0,-320,110],[0,320,110],[-370,-260,95],[370,-260,95],[-370,260,95],[370,260,95]]}, /* a cog */
 /* the Sunspire Vault: the beams come in at the end of an arm */
 {rx:505,ry:372,n:0,p:[[-560,0,110],[560,0,110]]},
 {rx:574,ry:380,n:0,c:.68,p:[]}, /* cut glass */
 {n:0,b:[[-375,-382,375,382],[-576,-115,576,115]],p:[]}, /* a cross: light from four sides */
 {n:0,b:[[-385,-382,385,382]],p:[[-470,-250,130],[470,-250,130],[-470,250,130],[470,250,130]]}, /* the hourglass */
 {rx:470,ry:340,n:0,p:[[-540,0,80],[540,0,80],[0,-350,95],[0,350,95],[-460,-250,95],[460,-250,95],[-540,236,75],[540,236,75],[-335,360,90],[335,360,90]]}, /* the sun and its rays */
 /* the Hollow Throne */
 {n:0,b:[[-576,-255,576,255],[-330,-382,330,382]],p:[]},
 {n:0,b:[[-500,-285,500,285]],p:[[-390,-290,85],[-130,-310,85],[130,-310,85],[390,-290,85],[-390,290,85],[-130,310,85],[130,310,85],[390,290,85]]}, /* eight alcoves */
 {n:0,b:[[-576,-150,576,150],[-430,-270,430,270],[-260,-382,260,382]],p:[]}, /* steps, the same both ways round: the Reflection stands across from you */
 {rx:570,ry:300,n:56,p:[[-220,280,140],[250,-280,140]]},
 {n:0,b:[[-430,-250,430,382]],p:[[0,-220,210],[-480,60,120],[480,60,120]]}, /* the throne in its apse */
 /* the Sunken Hoard */
 {rx:500,ry:310,n:46,p:[[-420,-200,140],[430,190,140],[60,300,140]]},
 {n:14,b:[[-576,-215,576,215]],p:[[-330,-280,105],[60,-290,105],[-90,290,105],[360,280,105]]},
 {rx:470,ry:290,n:8,b:[[-545,-190,120,190]],p:[[540,0,70]]}, /* the wreck: a square stern and a sharp bow */
 {rx:420,ry:290,n:50,p:[[-440,-60,130],[-270,-260,130],[60,-300,120],[360,-220,130],[450,60,130],[0,270,170]]}, /* a shell */
 {rx:530,ry:345,n:34,p:[[-420,-240,130],[420,-240,130],[0,300,190]]}];
ARS[90]={rx:520,ry:340,n:0,p:[[-540,0,105],[540,0,105],[0,-350,150],[-400,-270,90],[400,-270,90],[-400,270,90],[400,270,90]]}; /* the Forgotten One's hall: a great ring with six bays, his throne's at the top */
const arI=()=>mode==='keep'?-1:mode==='fone'?90:spOn()?(ARS[11+cur]?11+cur:-1):mode==='mayhem'?10:cur<10?cur:-1;
const ARG_={};
function arGrid(i){let q=ARG_[i];if(q)return q;const s=ARS[i],N=Math.ceil(AW/ARC)+1,M=Math.ceil(AH/ARC)+1,F=new Float64Array(N*M);
 for(let b=0;b<M;b++)for(let a=0;a<N;a++){const X=a*ARC,Y=b*ARC,x=X-ARX,y=Y-ARY,ax=x<0?-x:x,ay=y<0?-y:y;let f;
  if(s.c){f=Math.min(s.rx-ax,s.ry-ay);const d=((s.rx+s.ry)*s.c-ax-ay)*.7071;if(d<f)f=d}
  else{if(!s.rx)f=-1e4;else{const u=Math.sqrt(x*x/(s.rx*s.rx)+y*y/(s.ry*s.ry)),r=Math.sqrt(x*x+y*y);f=u>.001?(1-u)*r/u:s.ry; /* along the line to the middle */if(f>s.ry)f=s.ry}
   if(s.b)for(const [x0,y0,x1,y1] of s.b){const v=Math.min(x-x0,x1-x,y-y0,y1-y);if(v>f)f=v}
   for(const [px,py,w] of s.p){const l=px*px+py*py;let t=(x*px+y*py)/l;t=t<0?0:t>1?1:t;const dx=x-px*t,dy=y-py*t,v=w-Math.sqrt(dx*dx+dy*dy);if(v>f)f=v}}
  if(s.n)f+=(ART.vn(X/95,Y/95,120+i)-.5)*s.n+(ART.vn(X/38,Y/38,140+i)-.5)*s.n*.35;
  F[b*N+a]=Math.min(f,X-24,AW-24-X,Y-50,AH-26-Y)}
 return ARG_[i]={N,M,F}}
function arF(x,y,i){const {N,M,F}=arGrid(i);let u=x/ARC,v=y/ARC;u=u<0?0:u>N-1.001?N-1.001:u;v=v<0?0:v>M-1.001?M-1.001:v;const a=Math.floor(u),b=Math.floor(v),p=u-a,q=v-b,k=b*N+a;
 return (F[k]*(1-p)+F[k+1]*p)*(1-q)+(F[k+N]*(1-p)+F[k+N+1]*p)*q}
/* put o (anything with x and y) back on the floor, m px from the wall: a slide along it, never a stop (and if that doesn't do it, straight towards the middle) */
function arKeep(o,m,i){if(i==null)i=arI();if(i<0)return;for(let k=0;k<24;k++){const f=arF(o.x,o.y,i);if(f>=m)return;const gx=(arF(o.x+6,o.y,i)-arF(o.x-6,o.y,i))/12,gy=(arF(o.x,o.y+6,i)-arF(o.x,o.y-6,i))/12,q=gx*gx+gy*gy;
  if(q>.05&&k<8){let s=(m+.5-f)/q;const l=Math.sqrt(q)*s;if(l>60)s*=60/l;o.x+=gx*s;o.y+=gy*s}
  else{const dx=ARX-o.x,dy=ARY-o.y,l=Math.sqrt(dx*dx+dy*dy)||1;o.x+=dx/l*30;o.y+=dy/l*30}}}
function arAll(){const i=arI();if(i<0)return;for(const p of PL){if(!p||!inF(p))continue;arKeep(p,ARM,i);if(p.pt)arKeep(p.pt,ARM,i)}
 for(const e of E)if(!T[e.t].fixed){arKeep(e,ARM,i);e.ia=1}for(const f of F)arKeep(f,ARM,i);for(const d of D)arKeep(d,ARM+6,i)}
const arOut=(b,m)=>{const i=arI();return i>=0&&arF(b.x,b.y,i)<-m}; /* a shot that has gone into the wall */
/* is a corner of the wall between a and b? */
function arBlk(a,b){const i=arI(),dx=b.x-a.x,dy=b.y-a.y;if(dx*dx+dy*dy<3600)return false;for(let k=1;k<10;k++)if(arF(a.x+dx*k/10,a.y+dy*k/10,i)<2)return true;return false}
/* a bouncing shot comes off the wall the way it leans there */
function arBounce(b){const i=arI();if(arF(b.x,b.y,i)>=0)return;let x=arF(b.x+6,b.y,i)-arF(b.x-6,b.y,i),y=arF(b.x,b.y+6,i)-arF(b.x,b.y-6,i);const l=Math.sqrt(x*x+y*y)||1;x/=l;y/=l;const v=b.vx*x+b.vy*y;if(v<0){b.vx-=2*v*x;b.vy-=2*v*y;b.hit=[]}arKeep(b,1,i)}
/* ---- looks (show only) ---- the outline as a ring of points: [x, y, which way the wall runs, how far from the middle] */
const ARR={};
function arRing(i,lv){const K=i+':'+lv;if(ARR[K])return ARR[K];const L=[];for(let k=0;k<1440;k++){const a=k/1440*Math.PI*2,c=Math.cos(a),s=Math.sin(a);let r=120;while(r<800&&arF(ARX+c*r,ARY+s*r,i)>lv)r+=3;L.push([ARX+c*r,ARY+s*r,0,r])}
 L.forEach((q,k)=>{const a=L[(k+1434)%1440],b=L[(k+6)%1440];q[2]=Math.atan2(b[1]-a[1],b[0]-a[0])});return ARR[K]=L}
/* evenly along the ring, every sp px */
function arWalk(i,lv,sp){const R=arRing(i,lv),out=[R[0]];for(let k=1;k<R.length;k++){const q=out[out.length-1];if(Math.hypot(R[k][0]-q[0],R[k][1]-q[1])>=sp)out.push(R[k])}return out}
/* a spot meant for the box's edge, by the wall instead: d px in from it */
function arBy(x,y,d,i){const a=Math.atan2(y-ARY,x-ARX),q=arRing(i,0)[Math.round((a<0?a+Math.PI*2:a)/Math.PI/2*1440)%1440],r=Math.max(100,q[3]-d);return [ARX+Math.cos(a)*r,ARY+Math.sin(a)*r,q[2]]}
/* torches (or banners) along the wall: like arTorch, and where their light falls */
const arTor=(i,t)=>arWalk(i,-2,t==='banner'?300:250).map(([x,y,a])=>{const l=Math.hypot(ARX-x,ARY-y)||1;return [x,y,-a,(ARX-x)/l*24,(ARY-y)/l*24]});
/* the dark outside the walls, and the shade at their foot */
const ARK_={};
function arMask(i){if(ARK_[i])return ARK_[i];const K=5,c=flCv(AW/K,AH/K),g=c.getContext('2d'),I=g.createImageData(c.width,c.height),out=i===0||i===4||i===8||i===11; /* out in the open the ground goes on a little past the edge */
 for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){const f=arF(x*K+2,y*K+2,i),a=f>50?0:f>0?.4*(1-f/50)*(1-f/50):out?Math.min(1,.4-f/110):Math.min(1,.45-f/26),p=(y*c.width+x)*4;I.data[p]=14;I.data[p+1]=10;I.data[p+2]=7;I.data[p+3]=Math.round(a*255)}
 g.putImageData(I,0,0);return ARK_[i]=c}
/* the walls and what stands by them, for arena3's list */
function arWalls(A,L,WK,i){const q12=a=>((Math.round(a/(Math.PI/12))%12)+12)%12, /* which way a piece leans: twelve ways, made as models of their own (standing things only turn in quarters: engine.js) */
 nat=WK==='rock'||WK==='ice'||WK==='roots';
 for(const [x,y,a] of arWalk(i,-8,WK==='fence'?38:nat?34:36)){const q=q12(a);L.push({x,y,k:'wall:'+WK+A.c+':'+q,mk:()=>grp3({ry:-q*Math.PI/12},wall3(WK,A.c)),yw:CAMYAW})};
 /* behind the wall: boulders, or trees round a clearing; low or none on the near side, where they'd hide the fight */
 const H=ART.hash,far=(x,y)=>(y-ARY)/Math.hypot(x-ARX,y-ARY)<.35,col=WK==='fence'?'#5e5a50':WK==='roots'?'#3e3a2c':WK==='ice'?'#8ab4cc':shade(A.c,-22);
 for(const [lv,sp,s] of [[-30,40,1],[-62,56,1.4]])for(const [x,y] of arWalk(i,lv,sp)){const r=H(Math.round(x),Math.round(y),i+3),f=far(x,y);
  if((i===0||i===4)&&f&&lv<-40){L.push({x,y,k:'prop:'+(i?'dtree':'tree'),mk:PROP3[i?'dtree':'tree'],yw:CAMYAW,sh:i?5:12});continue}
  if(WK==='fence'&&r<.6)continue;const v=Math.floor(r*4);L.push({x,y,k:'arr:'+i+':'+v+':'+(f?1:0),mk:()=>cvRock3(v,col,f?1.5:.6),yw:CAMYAW})}}
