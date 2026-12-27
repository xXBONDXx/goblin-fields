/* hills you can walk up (it2, 2026-12-15: "changes in elevation in some places like hills you can walk up"). Show only: the world's walking,
   hits and speeds know nothing about them. A hill is one smooth mound: hlAt(x, y) is how high the ground is there. While the outside world is
   drawn (HLW) w2s and U3 lift whatever stands on one, so people, trees, monsters and lights climb it by themselves; anything painted flat on the
   ground has to be moved with hlOff. The slopes are never steeper than the lowest camera looks, so a hill never hides its own far side.
   At most one in each square of HLK px, always whole inside it, made the first time somebody looks (hlHill) */
const HLK=1024,HLMAP=new Map(),HLN=48;let HLNO=null,HLCV=[];
const HLDIR=[[1,0],[.7,.7],[0,1],[-.7,.7],[-1,0],[-.7,-.7],[0,-1],[.7,-.7],[.92,.38],[.38,.92],[-.38,.92],[-.92,.38],[-.92,-.38],[-.38,-.92],[.38,-.92],[.92,-.38]];
const HLKD={meadow:1,forest:.9,pine:1,elder:.9,snow:.9,sand:.6,steppe:.8,grove:.7,ruins:.7,highland:1.15,ash:.8,farm:.6,isle:.7};
/* spots that must stay flat: [x, y, how far]. Camps, dig sites, big bosses (they paint the ground), stones, villagers, stops */
function hlNo(){if(HLNO)return HLNO;const L=[],add=(z,x,y,r)=>{const o=WO[z];if(o)L.push([o[0]+x,o[1]+y,r])};
 for(const z in RCAMP)add(z,RCAMP[z].f[0],RCAMP[z].f[1],260);add(ELZ,RCAMP[ELZ].f[0],RCAMP[ELZ].f[1],260);
 for(const z in GSP)if(Array.isArray(GSP[z]))for(const g of GSP[z])add(z,g.x,g.y,70);for(const z in FSPOT)if(Array.isArray(FSPOT[z]))for(const g of FSPOT[z])add(z,g.x,g.y,80);
 for(const h of HUNT){const a=ANI[h[1]];if(a&&(a.rb||a.mb))add(h[0],h[2],h[3],a.rb?620:240)}
 for(const t of TPS)add(t.z,t.x,t.y,140);for(const n of NPCS)if(n.x!=null&&!n.uv)add(n.z||0,n.x,n.y,140);
 for(const v of VSTOP)L.push([v.wx,v.wy,260]);L.push([FOX,FOY+30,820]);if(INNS)for(const I of INNS)L.push([I.x,I.y,300]);return HLNO=L}
function hlHill(i,j){const k=i+','+j;let h=HLMAP.get(k);if(h!==undefined)return h;h=null;
 let sd=((Math.imul(i+311,83492791)^Math.imul(j+97,19349663))>>>0)%2147483646+1;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;for(let n=0;n<4;n++)r();
 for(let n=0;n<4&&!h;n++){const R=Math.round(190+r()*230-n*24),x=Math.round(i*HLK+R+30+r()*(HLK-2*R-60)),y=Math.round(j*HLK+R+30+r()*(HLK-2*R-60)),q=r();
  const kd=WKIND[gK(x,y)],hk=HLKD[kd];if(!hk||q>.8*Math.min(1,hk)||x<WX0+R||x>WX1-R||y<WY0+R||y>WY1-R)continue;
  if((x-RMH.x)*(x-RMH.x)+(y-RMH.y)*(y-RMH.y)<(R+RMH.R+60)*(R+RMH.R+60))continue; /* the hill Redmesa stands on */
  if(roadV(x,y)<R+50||nearOld(x,y,R+90)||STL.some(S=>Math.abs(S.x-x)<S.w/2+R+160&&Math.abs(S.y-y)<S.h/2+R+160))continue;
  if(hlNo().some(([a,b,c])=>(a-x)*(a-x)+(b-y)*(b-y)<(R+c)*(R+c)))continue;
  let ok=true;for(const m of [0,.5,.82,1])for(let a=0;a<(m>.6?16:m?8:1)&&ok;a++){const [u,v]=HLDIR[a],X=x+u*(R+40)*m,Y=y+v*(R+40)*m;if(!treeOK(X,Y)||wildBlk(X,Y)||!HLKD[WKIND[gK(X,Y)]])ok=false}
  if(ok)h={x,y,R,kd,hk,s:[r(),r(),r(),r(),r(),r()]}}
 HLMAP.set(k,h);return h}
const hlNear=(x,y)=>rmHill(x,y)?RMH:hlHill(Math.floor(x/HLK),Math.floor(y/HLK));
/* the trees on a hill are thinner, so you can see it (this is part of the online world, cactuses sting: + - * / only) */
const hlOn=(x,y)=>{const h=hlNear(x,y);if(!h)return false;const dx=x-h.x,dy=y-h.y;return dx*dx+dy*dy<h.R*h.R*.7};
/* its shape: how far out its foot is in each direction (a ragged oval), and its height */
function hlShape(h){if(h.w)return h;const [a,b,c,d,e,f]=h.s,w=h.w=[],el=h.kd==='sand'?.5:.28;let lo=9;
 for(let n=0;n<HLN;n++){const t=n/HLN*Math.PI*2,v=(1-el*b*(.5-.5*Math.cos(2*(t-a*Math.PI))))*(1+.05*Math.sin(3*t+c*6.3)+.035*Math.sin(5*t+d*6.3))/1.085;w.push(v);lo=Math.min(lo,v)}
 w.push(w[0]);h.t0=.04+e*.3;h.H=Math.round((.34+.14*f)*Math.min(1.1,h.hk)*lo*h.R*(1-h.t0)/1.5);return h}
/* how high the ground is at world (x, y) */
function hlAt(x,y){const h=hlNear(x,y);if(!h)return 0;const dx=x-h.x,dy=y-h.y,q=dx*dx+dy*dy;if(q>=h.R*h.R)return 0;hlShape(h);let t=Math.atan2(dy,dx)/(Math.PI*2);if(t<0)t+=1;t*=HLN;const n=Math.min(HLN-1,Math.floor(t)),w=h.w[n]+(h.w[n+1]-h.w[n])*(t-n),u=(1-Math.sqrt(q)/(h.R*w))/(1-h.t0);
 return u<=0?0:u>=1?h.H:h.H*u*u*(3-2*u)}
/* the same lift as a step along the ground (for what is painted flat): up the screen, whichever way the camera looks */
function hlOff(x,y){const h=hlAt(x,y);if(!h)return [0,0];const k=h*CP3/SP3;return [Math.sin(CAMYAW)*k,-Math.cos(CAMYAW)*k]}
const hlMv=(L,ox,oy)=>L.map(b=>{const [a,c]=hlOff(b.x+ox,b.y+oy);return a||c?Object.assign(Object.create(Object.getPrototypeOf(b)),b,{x:b.x+a,y:b.y+c}):b});
/* light from the north-west: the ground's brightness there (1 = flat) */
function hlSh(x,y){const h=hlNear(x,y);if(!h)return 1;const dx=x-h.x,dy=y-h.y;if(dx*dx+dy*dy>h.R*h.R)return 1;const z=hlAt(x,y);return 1+cl(-(hlAt(x-7,y)-hlAt(x+7,y))/14*.5-(hlAt(x,y-7)-hlAt(x,y+7))/14*.85,-.4,.34)+.07*z/(h.H||1)}
/* draw the hills near (px, py): the ground's own picture again, ring by ring from the foot up, each ring a little higher up the screen */
function hlDraw(px,py){const V=1000*VFR;for(let j=Math.floor((py-V)/HLK);j<=Math.floor((py+V)/HLK);j++)for(let i=Math.floor((px-V)/HLK);i<=Math.floor((px+V)/HLK);i++){const h=hlHill(i,j);if(h)hlDraw1(h)}hlDraw1(RMH)}
function hlDraw1(h){hlShape(h);
  {const [sx,sy]=w2s0(h.x,h.y),r=h.R*ZM;if(sx<-r-VX||sx>VWD()-VX+r||sy<-r||sy>H+r+h.H*ZM)return}
  const p=hlPic(h);if(!p)return;const st=Math.max(1.1,(SET.lo?3:1.7)/(CP3*ZM)),n=Math.max(4,Math.ceil(h.H/st));if(!h.L||h.Ln!==n){h.Ln=n;h.L=[];const D=k=>{let a=0,b=1;const v=k/n;for(let q=0;q<14;q++){const m=(a+b)/2;if(m*m*(3-2*m)<v)a=m;else b=m}return 1-a*(1-h.t0)},path=(P2,k)=>{const d=D(k);for(let q=0;q<HLN;q++){const t=q/HLN*Math.PI*2,R=h.R*h.w[q]*d;P2[q?'lineTo':'moveTo'](h.x+Math.cos(t)*R,h.y+Math.sin(t)*R)}P2.closePath()};
   for(let k=1;k<=n;k++){const P2=new Path2D();path(P2,k-.5);if(k+4<n)path(P2,k+4);h.L.push(P2)}}
  const kx=Math.sin(CAMYAW)*CP3/SP3,ky=-Math.cos(CAMYAW)*CP3/SP3,rings=(g,q)=>{g.fillStyle=p;for(let k=q;k<=n;k+=q){const z=h.H*k/n;g.save();g.translate(kx*z,ky*z);g.fill(h.L[k-1],'evenodd');g.restore()}};OX3=OY3=0;
  /* while the camera keeps still, one picture of the whole hill is kept and drawn (the rings are only drawn again when it turns or zooms) */
  const cam=[CAMYAW,ZM,PITD,SCL,n].join(),s=SCL,[cx_,cy_]=w2s0(h.x,h.y),w=h.R*ZM+4,u=h.R*ZM*SP3+h.H*CP3*ZM+4,d=h.R*ZM*SP3+4;
  if(h.cam!==cam||h.cp!==p){const still=h.seen===cam&&h.cp===p;h.seen=cam;h.cp=p;if(!still){h.cv=null;h.cam='';G3();rings(ctx,n>12?2:1);return}
   const c=document.createElement('canvas');c.width=Math.ceil(w*2*s);c.height=Math.ceil((u+d)*s);const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.setTransform(s,0,0,s,0,0);g.transform(GT[0],GT[1],GT[2],GT[3],GT[4]-cx_+w,GT[5]-cy_+u);rings(g,1);h.cv=c;h.cam=cam;HLCV=HLCV.filter(a=>a!==h);HLCV.push(h);while(HLCV.length>(VFR>1?40:6)){const a=HLCV.shift();a.cv=null;a.cam=a.seen=''}}
  ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(h.cv,Math.round((cx_-w)*s),Math.round((cy_-u)*s))}
/* a hill's ground, cut out of the ground's tiles once they're painted */
function hlPic(h){if(h.p)return h.p;const R=h.R+8,x0=Math.floor((h.x-R-WX0)/4)*4+WX0,y0=Math.floor((h.y-R-WY0)/4)*4+WY0,n=Math.ceil(R*2/4)+2,i0=Math.floor((x0-WX0)/TL),i1=Math.floor((x0+n*4-WX0)/TL),j0=Math.floor((y0-WY0)/TL),j1=Math.floor((y0+n*4-WY0)/TL),T=[];
 for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const t=TILES.get(i+','+j);if(!t)return h.p0||null;T.push(t);if(KHI())grTile(t,h.x,h.y)}const dn=T.filter(t=>!t.id).length+(KHI()?T.filter(t=>t.h).length:0),done=dn===T.length*(KHI()?2:1);if(!done&&h.p0&&h.pn===dn)return h.p0;h.pn=dn;const hi=T.every(t=>t.h),q=hi?4:1,c=document.createElement('canvas');c.width=c.height=n*q;const g=c.getContext('2d');
 for(const t of T)hi?g.drawImage(t.h,WX0+t.i*TL-x0-3,WY0+t.j*TL-y0-3):g.drawImage(t.c,(WX0+t.i*TL-x0)/4,(WY0+t.j*TL-y0)/4);const p=ctx.createPattern(c,'no-repeat');p.setTransform(new DOMMatrix([4/q,0,0,4/q,x0,y0]));if(done){h.p=p;h.p0=null}else h.p0=p;return p}
