/* lakeside scenery, drawn once; water sparkle, fish and ducks animate in drawLakeFx */
const lakeBg=document.createElement('canvas');lakeBg.width=W;lakeBg.height=H;
const LPAD=[],LSHINE=[];
(function(){
 const g=lakeBg.getContext('2d'),pick=a=>a[Math.floor(Math.random()*a.length)];
 const px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 ART.ground(g,W,H,'bio',800,0); /* the new grass, lined up with the world */
 /* dirt path from the town gate down to the jetty, with a ragged edge */
 const PTS=[[-20,347],[110,352],[230,410],[360,452],[486,448],[500,436]];
 const pc=document.createElement('canvas');pc.width=W;pc.height=H;const pq=pc.getContext('2d');
 pq.strokeStyle='#000';pq.lineCap=pq.lineJoin='round';pq.lineWidth=36;pq.beginPath();PTS.forEach(([x,y],i)=>i?pq.lineTo(x,y):pq.moveTo(x,y));pq.stroke();
 /* the hunting trails: north to the woods, east to the plains, south to the savanna */
 pq.lineWidth=30;for(const L of [[[110,352],[160,280],[205,200],[210,150],[210,-20]],[[486,448],[600,478],[700,498],[830,498]],[[600,478],[630,520],[630,580]]]){pq.beginPath();L.forEach(([x,y],i)=>i?pq.lineTo(x,y):pq.moveTo(x,y));pq.stroke()}
 const pm=pq.getImageData(0,0,W,H).data,onPath=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&pm[((y|0)*W+(x|0))*4+3]>0;
 ART.path(g,W,H,onPath,null,800,0);
 /* the lake: a muddy, sandy shore, then water getting deeper toward the middle */
 for(let y=60;y<460;y+=4)for(let x=200;x<800;x+=4){
  const d=lakeD(x+2,y+2)+(ART.fbm(x/30,y/30,31)-.5)*.12;
  if(d<1)px(x,y,4,4,d>.8?pick(['#5a9ac8','#5494c4','#5e9ecb']):d>.45?pick(['#3a7ab4','#3c7cb6','#3876b0']):pick(['#2a62a0','#2c64a2','#285e9a']));
  else if(d<1.16&&(d<1.08||Math.random()<.6))px(x,y,4,4,pick(['#a89060','#9c8456','#b09a68','#8c7a50']))}
 for(let y=60;y<460;y+=4)for(let x=200;x<800;x+=4){const d=lakeD(x+2,y+2);if(d<1&&lakeD(x+2,y+6)>=1)px(x,y+1,4,2,'rgba(220,240,255,.5)')} /* a bright rim along the south-facing shore */
 /* lily pads (a few with pink flowers), kept off the jetty */
 for(let i=0;i<60&&LPAD.length<14;i++){const a=Math.random()*Math.PI*2,r=.35+Math.random()*.55,x=LAKE.x+Math.cos(a)*LAKE.rx*r,y=LAKE.y+Math.sin(a)*LAKE.ry*r;
  if(Math.abs(x-500)<40||LPAD.some(([u,v])=>Math.hypot(u-x,v-y)<26))continue;LPAD.push([x,y])}
 LPAD.forEach(([x,y],i)=>{g.fillStyle='#2e7a34';g.beginPath();g.ellipse(x,y,9,5,0,.4,Math.PI*2);g.lineTo(x,y);g.fill();g.fillStyle='#3e9a44';g.beginPath();g.ellipse(x-1,y-1,6,3,0,.5,Math.PI*2);g.lineTo(x-1,y-1);g.fill();
  if(i%3===0){px(x-2,y-4,5,3,'#f0a0c8');px(x-1,y-5,3,1,'#ffd0e8');px(x,y-4,1,1,'#ffe060')}});
 for(let i=0;i<16;i++){const a=Math.random()*Math.PI*2,r=.2+Math.random()*.6;LSHINE.push([LAKE.x+Math.cos(a)*LAKE.rx*r,LAKE.y+Math.sin(a)*LAKE.ry*r,Math.random()*6])}
 /* things on the grass: kept off the path, the lake and the trees */
 const TR=[],PN=[];
 for(let x=10;x<W;x+=34+Math.random()*16)(Math.random()<.5?TR:PN).push([x,60+Math.random()*60]);
 [[760,190],[778,250],[748,520],[784,446],[700,520],[620,536],[40,520],[120,540],[34,440],[60,200],[24,150],[150,150],[770,330]].forEach((q,i)=>(i%2?TR:PN).push(q));
 for(const L of [TR,PN])for(let i=L.length-1;i>=0;i--){const [x,y]=L[i];if([[0,0],[0,28],[-24,0],[24,0],[0,-24]].some(([u,v])=>onPath(x+u,y+v))||Math.hypot(x-CAMP.x,y+20-CAMP.y)<100)L.splice(i,1)} /* it2: no tree standing over the campfire */
 const bad=(x,y,r)=>onPath(x,y)||inLake(x,y-4)||lakeD(x,y,14+r)<1||
  TR.concat(PN).some(([u,v])=>Math.hypot(u-x,v-y)<24+r)||Math.hypot(x-CAMP.x,y-CAMP.y)<34+r||y<40||y>H-24||(x<40&&y>GY0-10&&y<GY1+10);
 const spot=(r,n,fn)=>{let k=0;for(let i=0;i<n*10&&k<n;i++){const x=8+Math.random()*(W-16),y=8+Math.random()*(H-16);if(!bad(x,y,r)){fn(Math.round(x),Math.round(y));k++}}};
 spot(2,260,(x,y)=>{const c=pick(['#3e7228','#6aa848','#5e9e40']);px(x,y,1,3,c);px(x+2,y-1,1,4,c);px(x+4,y+1,1,2,c)});
 {const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(lakeBg,0,0);TGRZ[1]=c} /* 3D: the ground before the props below */
 /* reeds and cattails in clumps along the shore */
 for(let k=0;k<22;k++){const a=Math.random()*Math.PI*2;if(Math.sin(a)>.75&&Math.abs(Math.cos(a))<.3)continue;const cx=LAKE.x+Math.cos(a)*(LAKE.rx-4),cy=LAKE.y+Math.sin(a)*(LAKE.ry-4);prop(1,'reed',cx,cy+3);
  for(let j=0;j<5;j++){const x=cx+Math.random()*14-7,y=cy+Math.random()*6,h=10+Math.random()*12;px(x,y-h,1,h,pick(['#3e7a2a','#4e8a32','#5a9638']));if(j%2===0){px(x-1,y-h-5,3,6,'#6a4024');px(x,y-h-7,1,2,'#3e7a2a')}}}
 spot(6,40,(x,y)=>{const c=pick(['#f0d040','#ffffff','#8ab0ff','#e070c0']);prop(1,'flower',x,y+5,{c});for(let k=0;k<4;k++){const fx=x+(k%2)*5-2,fy=y+Math.floor(k/2)*4-2;px(fx,fy,3,3,c);px(fx+1,fy+1,1,1,'#ffe060')}px(x,y+5,1,3,'#2e6a22')});
 spot(8,10,(x,y)=>{prop(1,'rock',x+6,y+4);px(x-2,y+6,16,3,'rgba(0,0,0,.25)');px(x,y,12,7,'#8a8a8a');px(x+2,y-2,8,3,'#9a9a9a');px(x+2,y-2,5,1,'#b8b8b8');px(x+8,y+3,3,3,'#6a6a6a');px(x+1,y+4,2,2,'#5e8a3a')});
 spot(10,5,(x,y)=>{prop(1,'stump',x+8,y+6);px(x-2,y+9,20,3,'rgba(0,0,0,.25)');px(x,y,16,10,'#6e4c2c');px(x,y,16,3,'#c8a070');px(x+3,y+1,10,1,'#a8804e');px(x+6,y,4,1,'#8a6038');px(x+2,y+4,2,6,'#5a3d22')});
 spot(10,4,(x,y)=>{prop(1,'log',x+14,y+5);px(x-1,y+9,30,3,'rgba(0,0,0,.25)');px(x,y,28,9,'#6e4c2c');px(x,y,28,2,'#8a6038');px(x+24,y,4,9,'#c8a070');px(x+25,y+2,2,4,'#a8804e');px(x+8,y-3,3,3,'#3e7a2a')});
 [[40,200],[90,500],[720,150],[650,520],[300,520],[200,200]].forEach(([x,y])=>{if(bad(x,y,8))return;
  prop(1,'bush',x,y+4,{b:'#4060d0'});ART.bush(g,x,y);px(x-2,y-1,2,2,'#4060d0');px(x+4,y+3,2,2,'#4060d0')});
 /* trees last, back to front: round oaks and tall pines */
 const oak=(x,y)=>ART.oak(g,x,y);
 const pine=(x,y)=>ART.pine(g,x,y);
 /* willows lean over the water here and there */
 const willow=(x,y)=>ART.tree(g,x,y,'willow');
 const WL=[];for(const [x,y] of [[256,226],[752,262],[284,446],[716,430],[400,150],[612,148]])if(!bad(x,y,20)&&!WL.some(([u,v])=>Math.hypot(u-x,v-y)<60))WL.push([x,y]);
 CHOPT[1]=TR.map(([x,y])=>({x,y,k:'oak'})).concat(PN.map(([x,y])=>({x,y,k:'tree'})),WL.map(([x,y])=>({x,y,k:'willow'})));
 tcap(g,1,TR);tcap(g,1,PN);tcap(g,1,WL);TR.map(q=>[q,oak]).concat(PN.map(q=>[q,pine]),WL.map(q=>[q,willow])).sort((a,b)=>a[0][1]-b[0][1]).forEach(([[x,y],f])=>f(x,y));
 /* after the 3D ground (TGRZ[1]): the jetty and signs stand up in 3D */
 /* the jetty: planks on posts, sticking out over the water */
 const [jx,jy,jw,jh]=JETTY;px(jx+jw,jy+4,5,jh-4,'rgba(0,0,0,.22)');
 for(let y=jy;y<jy+jh;y+=6){px(jx,y,jw,5,pick(['#9a7040','#a47a48','#8e6838']));px(jx,y+5,jw,1,'#4a3018');px(jx+2+Math.random()*20,y+1,3,1,'rgba(0,0,0,.2)')}
 px(jx,jy,2,jh,'#6e4c2c');px(jx+jw-2,jy,2,jh,'#6e4c2c');
 for(let y=jy;y<jy+jh;y+=32){px(jx-3,y,4,10,'#3e2a16');px(jx+jw-1,y,4,10,'#3e2a16')}
 px(jx+4,jy+8,8,6,'#7a5a30');px(jx+5,jy+7,6,1,'#9a7a48'); /* a little bait box */
 /* the way back: a signpost by the path */
 px(28,382,4,24,'#5e3e22');px(8,372,50,15,'#3a2414');px(9,373,48,13,'#7a5634');px(9,373,48,1,'#9a7650');
 g.font='bold 9px "Courier New",monospace';g.textAlign='center';g.fillStyle='#000';g.fillText('< TOWN',34,383);g.fillStyle='#f8e0a0';g.fillText('< TOWN',33,382);
 for(const [sx,sy,t] of [[238,150,'^ WOODS'],[712,452,'PLAINS >'],[662,520,'v SAVANNA']]){px(sx+26,sy+10,4,22,'#5e3e22');px(sx,sy,58,15,'#3a2414');px(sx+1,sy+1,56,13,'#7a5634');g.fillStyle='#000';g.fillText(t,sx+30,sy+11);g.fillStyle='#f8e0a0';g.fillText(t,sx+29,sy+10)}
})();
/* the moving parts of the lakeside: sparkles, jumping fish, ducks */
function drawLakeFx(){
 const t=performance.now()/1000;
 for(const [x,y,o] of LSHINE){const a=.5+.5*Math.sin(t*1.6+o);ctx.fillStyle='rgba(225,245,255,'+(.15+.5*a)+')';ctx.fillRect(Math.round(x+Math.sin(t*.4+o)*6),Math.round(y),5+Math.round(a*4),1)}
 for(const [x,y] of LPAD.slice(0,5)){const r=(t*5+x)%18;ctx.strokeStyle='rgba(210,235,255,'+(.35*(1-r/18))+')';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,y,10+r,5+r/2,0,0,7);ctx.stroke()}
 /* fish: each jumps out every few seconds, then leaves a ripple */
 const L3=V3W&&WO[1];[[400,250,0],[600,320,.37],[430,350,.71]].forEach(([x0,y0,o])=>{const p=(t/3.4+o)%1;
  if(p<.18&&L3){const q=p/.18,x=x0+q*18,hgt=Math.sin(q*Math.PI)*16,fr=Math.min(4,Math.floor(q*5)),O=WO[1];UP3.push({wx:O[0]+x,wy:O[1]+y0,f:()=>{OX3=O[0];OY3=O[1];U3(x,y0);ctx.translate(0,-hgt);
   m3('fish'+fr,()=>grp3({ry:-Math.PI/2},grp3({rz:(.8-fr*.4)},[].concat(sph3(0,0,0,4,'#c8d4dc',{sz:.45,sy:.55,n:8,m:5}),ext3([-3,0,-7,3,-7,-3],-.3,.3,'#a8b8c4'),ext3([0,1.8,2,4,-1,2.2],-.2,.2,'#8aa0b0'),sph3(2.6,.6,1,.45,'#111111',{e:1,n:4,m:3})))),x,y0,yaw3(1,0),8,false)}})}
  else if(p<.18){const q=p/.18,x=x0+q*18,y=y0-Math.sin(q*Math.PI)*16,up=q<.5?-1:1;
   ctx.fillStyle='#c8d4dc';ctx.fillRect(Math.round(x-4),Math.round(y-1),8,3);ctx.fillStyle='#8aa0b0';ctx.fillRect(Math.round(x-4),Math.round(y+1),8,1);
   ctx.fillStyle='#a8b8c4';ctx.fillRect(Math.round(x-7),Math.round(y-2+up),3,4);ctx.fillStyle='#111';ctx.fillRect(Math.round(x+2),Math.round(y-1),1,1)}
  else if(p<.42){const r=(p-.18)/.24;for(const ex of [x0,x0+18]){ctx.strokeStyle='rgba(220,240,255,'+(.7*(1-r))+')';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(ex,y0+2,3+r*14,1.5+r*6,0,0,7);ctx.stroke()}}});
 /* two ducks paddling slow loops, a little wake behind */
 for(let i=0;i<2;i++){const a=t*.12+i*3.1,x=LAKE.x+Math.cos(a)*LAKE.rx*.62,y=LAKE.y+Math.sin(a)*LAKE.ry*.55,f=-Math.sin(a)>=0?1:-1,bob=Math.round(Math.sin(t*3+i));
  if(L3){const O=WO[1],dx=-Math.sin(a)*LAKE.rx,dy=Math.cos(a)*LAKE.ry;ctx.strokeStyle='rgba(220,240,255,.4)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(x,y+2,10,10*SP3,0,0,7);ctx.stroke();
   UP3.push({wx:O[0]+x,wy:O[1]+y,f:()=>{OX3=O[0];OY3=O[1];U3(x,y);ctx.translate(0,bob*.5);m3('duck'+i,()=>[].concat(sph3(0,3,0,5,i?'#8a6a48':'#f0ece0',{sz:1.5,sy:.8,n:8,m:5}),box3(-2,3,-9,2,6,-5,i?'#6a4e34':'#d8d2c4'),sph3(0,9,6,2.8,i?'#2e6a3a':'#f0ece0',{n:7,m:5}),box3(-1,8,8.4,1,9,11,'#e8902a'),sph3(-1.6,9.8,7.6,.5,'#111111',{e:1,n:4,m:3}),sph3(1.6,9.8,7.6,.5,'#111111',{e:1,n:4,m:3})),x,y,yaw3(dx,dy),8,false)}});continue}
  ctx.strokeStyle='rgba(220,240,255,.4)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(x-f*8,y+3);ctx.lineTo(x-f*22,y-2);ctx.moveTo(x-f*8,y+5);ctx.lineTo(x-f*22,y+9);ctx.stroke();
  ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(x,y+5,10,3,0,0,7);ctx.fill();
  ctx.fillStyle=i?'#8a6a48':'#f0ece0';ctx.beginPath();ctx.ellipse(x,y+bob,9,5,0,0,7);ctx.fill();ctx.fillStyle=i?'#6a4e34':'#d8d2c4';ctx.fillRect(Math.round(x-f*6-2),y-2+bob,6,3);
  ctx.fillStyle=i?'#2e6a3a':'#f0ece0';ctx.fillRect(Math.round(x+f*5-3),y-9+bob,6,7);ctx.fillStyle='#e8902a';ctx.fillRect(Math.round(x+f*9-(f<0?3:0)),y-6+bob,4,2);ctx.fillStyle='#111';ctx.fillRect(Math.round(x+f*6),y-7+bob,1,1)}
}
function drawLake(){
 ctx.drawImage(bgz(lakeBg,1),0,0);drawFelled(1);drawGsp(1);if(V3W){const [jx,jy,jw,jh]=JETTY,cx=jx+jw/2,cy=jy+jh/2,o=WO[1];OX3=o[0];OY3=o[1];U3(cx,cy);m3('jetty',jetty3,cx,cy,CAMYAW,8,false,{st:1});OX3=OY3=0;G3();ctx.translate(o[0],o[1])};drawLakeFx();drawSpots();
 zt(()=>tx('THE LAKESIDE',W/2,20,'#f8e0a0',14,'center'));
 const nr=near(),all=fireList(1);for(const n of LNPC){if(n.id!=='lc')all.push({y:n.y-1,f:()=>n.id==='tr'?drawTent(n):drawStall(n)});all.push({y:n.y,f:()=>drawNpc(n,n===nr)})}
 if(ONLINE){for(const p of PL)if(p&&!p.left&&(WP!=='fight'||p.tw)&&p.zn===1){all.push({y:p.y,f:()=>{drawPlayer(p,true);if(p.busy&&p!==P)tx('...',p.x,p.y-46,'#fff',14,'center')}});if(!p.busy)petFollow(p,all)}}
 else if(P.zn===DZ){all.push({y:P.y,f:()=>drawPlayer(P,true)});petFollow(P,all)}
 all.sort((a,b)=>a.y-b.y).forEach(o=>o.f());
 drawChop();
 zt(()=>tx('Hunting trails lead north, east and south. Town is back west.',W/2,H-16,'#ff0',13,'center'));
}
