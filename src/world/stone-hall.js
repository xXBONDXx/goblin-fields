/* ---- the Stoneheart's hall (it2, 2026-12-23) ---- zone SKZ, a cave of its own like the mine's floors. Two big doors stand open in the middle of the
   west wall of the mine's level 1; you just walk through them (skCross, part of the online world: + - * / only), and out again by the hall's east side.
   Its boss is skills/skill-bosses.js; the rest here is for show, apart from what's solid (skOK). Drawn by drawCave (world/mines.js) through skHall */
const SKDY=300,SKDW=38,SKC=[360,290],SKPL=[[170,130],[550,130],[170,460],[550,460]]; /* the doorway's middle and half its width, where he stands, the pillars */
const skDoorZ=(z,x)=>z===10?x<100:z===SKZ&&x>700;
const skGap=(z,x,y)=>skDoorZ(z,x)&&Math.abs(y-SKDY)<70; /* no wall there */
const skOK=(x,y)=>{for(const [a,b] of SKPL)if((x-a)*(x-a)+(y-b)*(y-b)<30*30)return false;return (x-SKC[0])*(x-SKC[0])+(y-SKC[1])*(y-SKC[1])>=40*40};
/* past the last step in a doorway: you're in the other cave */
function skCross(p){if(p.zn===10&&p.x<4){p.zn=SKZ;p.x=zW(SKZ)-34}else if(p.zn===SKZ&&p.x>zW(SKZ)-4){p.zn=10;p.x=34}}
/* the floor: a paved way from the doors, a round of cut stone under him, and cracks of light running out from it */
function skFloor(g,z){const e=z===10?-1:1,X=x=>z===10?x:800-x; /* X: from the doorway inwards */
 const slab=(x,y,w,h,i)=>{g.fillStyle=['#77716a','#6c665f','#827b72'][i%3];g.fillRect(x+1,y+1,w-2,h-2);g.fillStyle='rgba(255,240,210,.12)';g.fillRect(x+1,y+1,w-2,2);g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x+1,y+h-3,w-2,2)};
 const way=(x0,x1)=>{g.fillStyle='rgba(20,16,12,.6)';g.fillRect(x0,SKDY-40,x1-x0,80);let i=0;for(let r=0;r<4;r++)for(let x=x0-(r%2)*17;x<x1;x+=34,i+=r+1){const a=Math.max(x0,x),b=Math.min(x1,x+34);if(b-a>5)slab(a,SKDY-40+r*20,b-a,20,i)}};
 if(z===10){way(0,92);g.font='bold 9px "Courier New",monospace';g.textAlign='left';g.fillStyle='#d8c8a0';g.fillText('STONE HALL',98,SKDY+3);return}
 way(500,800);const [cx,cy]=SKC;g.fillStyle='rgba(20,16,12,.6)';g.beginPath();g.arc(cx,cy,152,0,7);g.fill();
 for(const [r0,r1,n] of [[112,148,22],[74,110,16],[0,72,9]])for(let i=0;i<n;i++){const a=i/n*Math.PI*2,b=(i+1)/n*Math.PI*2-.02;g.fillStyle=['#77716a','#6c665f','#827b72','#726c64'][(i*3+n)%4];g.beginPath();g.arc(cx,cy,r1,a,b);g.arc(cx,cy,r0,b,a,true);g.closePath();g.fill()}
 for(let i=0;i<9;i++){let a=i*.7+.2,x=cx+Math.cos(a)*30,y=cy+Math.sin(a)*30;const P_=[[x,y]];for(let k=0;k<5+i%3;k++){a+=((i*7+k*3)%5-2)*.3;x+=Math.cos(a)*24;y+=Math.sin(a)*24;P_.push([x,y])}
  for(const [w,c] of [[9,'rgba(255,110,20,.22)'],[4,'#e8701c'],[1.6,'#ffd070']]){g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.beginPath();P_.forEach((q,j)=>j?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()}}}
/* models: a door leaf (hinge at x 0), a gatepost, the beam over the way, a pillar */
function skLeaf3(){const F=[box3(0,0,-2.4,46,66,2.4,'#5e3f20')];for(let i=1;i<5;i++)F.push(box3(i*9.2-.4,0,2.4,i*9.2+.4,66,2.7,'#3e2812'));
 for(const y of [7,31,55])F.push(box3(-1,y,-3.1,47,y+5,3.1,'#4c4e56'),...[5,16,27,38].map(x=>sph3(x,y+2.5,3.2,1.2,'#8a8c94',{n:5,m:3})));
 F.push(lat3(40,44,3,2.6,2.6,1.2,7,'#c8a040'),grp3({x:23,y:20.5,z:3},box3(-3.4,-3.4,-.3,3.4,3.4,.8,'#ff9a30',1)),grp3({x:23,y:20.5,z:3.4,rz:.785},box3(-3,-3,-.3,3,3,.8,'#ffd070',1)));return F.flat()}
const skPost3=()=>[].concat(box3(-13,0,-9,13,8,9,'#5c5852'),box3(-10,8,-7,10,72,7,'#77726a'),box3(-11,28,-7.8,11,33,7.8,'#625e57'),box3(-11,52,-7.8,11,57,7.8,'#625e57'),box3(-13,72,-9,13,80,9,'#86817a'),box3(-2,38,7,2,48,7.6,'#ff8a28',1));
const skBeam3=()=>[].concat(box3(-10,80,-66,10,95,66,'#6e6962'),box3(-12,95,-69,12,100,69,'#86817a'),box3(10,84,-5,11,92,5,'#ff9a30',1),box3(-11,84,-5,-10,92,5,'#ff9a30',1),crys3(0,100,-34,3,15,0,.2,'#58b8e8'),crys3(0,100,0,4,22,0,0,'#48a0d8'),crys3(0,100,34,3,15,0,-.2,'#58b8e8'));
const skPil3=()=>[].concat(crag3(0,5,0,21,'#5c5852',{sy:.42,n:9,m:5}),lat3(0,6,0,14,11.5,34,8,'#77726a'),lat3(0,40,0,12.6,12.6,5,8,'#625e57'),lat3(0,45,0,11.5,13.5,32,8,'#6e6962'),crag3(0,80,0,18,'#5c5852',{sy:.4,n:9,m:5}),crys3(15,2,8,2.6,15,-.4,.25,'#58b8e8'),crys3(-14,2,9,2.2,12,.4,.3,'#48a0d8'));
const SKCRY=[[60,240,1],[90,380,0],[300,60,1],[470,60,0],[330,520,1],[640,90,1],[660,505,0],[70,110,0]];
function skHall(z,t){if(z!==10&&z!==SKZ)return;const put=(k,mk,x,y,wy,yw)=>UP3.push({wx:x,wy,f:()=>{U3(x,y);m3(k,mk,x,y,CAMYAW+(yw||0),8,false,{st:1})}});
 const e=z===10?1:-1,x=z===10?10:zW(z)-10,A=.98; /* A: how wide the leaves stand open; the front one must not hide whoever walks in */
 put('skpost',skPost3,x,SKDY-60,SKDY-60);put('skpost',skPost3,x,SKDY+60,SKDY+60);put('skbeam',skBeam3,x,SKDY,SKDY+61);
 for(const d of [-1,1])put('skleaf'+e+d,()=>grp3({ry:e>0?-d*A:Math.PI+d*A},skLeaf3()),x+e*12,SKDY+d*50,SKDY+d*62);
 if(z===10)return;
 for(const [a,b] of SKPL)put('skpil',skPil3,a,b,b);
 for(const [a,b,c] of SKCRY){put('ecry'+c,()=>ecry3(c),a,b,b);UP3.push({wx:a,wy:b+1,f:()=>{U3(a,b);const q=.5+.5*Math.sin(t*1.3+a*.07),g=ctx.createRadialGradient(a,b-10,2,a,b-10,44);g.addColorStop(0,(c?'rgba(140,220,255,':'rgba(200,160,255,')+(.2+.15*q)+')');g.addColorStop(1,'rgba(0,0,0,0)');const o=ctx.globalCompositeOperation;ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(a-44,b-54,88,88);ctx.globalCompositeOperation=o}})}}
