/* the quarry (zn 9): south of the bank square. Dusty ground, a cliff with the mine's mouth, Jack's high-tier trees on the west */
const QTREE=[[300,132,'maple'],[196,92,'maple'],[150,312,'yew'],[206,232,'yew'],[84,414,'magic'],[206,392,'magic']];
CHOPT[9]=QTREE.map(([x,y,k])=>({x,y,k}));
const QBG=document.createElement('canvas');QBG.width=W;QBG.height=H;
(function(){const g=QBG.getContext('2d'),pick=a=>a[Math.floor(Math.random()*a.length)],px=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
 ART.ground(g,W,H,['#6e6048','#7a6a50','#857558','#8e7e5e','#988866','#a49470'],-800,560,90,9);
 /* it2: the quarry fades into the grass round it (north, east and south) instead of a dirt square: grass where it's far from the
    middle, with a ragged noisy edge, then a band of gravel and grass mixed */
 {const gc=document.createElement('canvas');gc.width=W;gc.height=H;const gq=gc.getContext('2d');ART.ground(gq,W,H,null,-800,560);const gd=gq.getImageData(0,0,W,H).data;
  for(let y=0;y<H;y+=4)for(let x=0;x<W;x+=4){const d=Math.min(y,W-x,H-y)/150+ (x<120?1:0),n=ART.fbm((x-800)/70,(y+560)/70,11),v=d+n*.7-.35+(Math.random()-.5)*.12;
   if(v<.45){const i=((y+2)*W+x+2)*4;px(x,y,4,4,'rgb('+gd[i]+','+gd[i+1]+','+gd[i+2]+')')}else if(v<.6&&Math.random()<.45)px(x,y,4,4,pick(['#5c8a3a','#6a7a48','#7a7458','#4e7c32']))}}
 for(let i=0;i<120;i++)px(Math.random()*W,Math.random()*H,4,4,pick(['#6e6048','#a09070','#9a8a6a']));
 /* the road in from the bank square, and the yard */
 cityPave(g,W,H,(q,ex)=>q.fillRect(376-ex,0,48+ex*2,300));
 g.fillStyle='#7d6444';g.beginPath();g.ellipse(430,330,170,70,0,0,7);g.fill();for(let i=0;i<200;i++){const a=Math.random()*7,r=Math.random();px(430+Math.cos(a)*165*r,330+Math.sin(a)*66*r,4,4,pick(['#836a48','#76603f','#8a7150']))}
 /* the cliff, in layers, with the mine's mouth */
 /* the road on south to the forge (it2) */
 cityPave(g,W,H,(q,ex)=>q.fillRect(376-ex,360,48+ex*2,H-360));
 {const c=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(QBG,0,0);TGRZ[9]=c} /* 3D: the quarry ground before its props */
 px(441,494,4,22,'#5e3e22');px(418,484,56,15,'#3a2414');px(419,485,54,13,'#7a5634');
 /* the old cliff (the mine's first home) is plain quarry ground now (it2) */
 px(612,290,56,26,'#4a3a2a');px(614,292,52,6,'#6a5a4a');for(const [ox,oy,c] of [[620,284,'#d07a3a'],[634,280,'#a85a40'],[648,284,'#c8c8c0'],[640,288,'#262626']])px(ox,oy,10,8,c);px(616,316,10,10,'#222');px(654,316,10,10,'#222');
 /* Jack's chopping block and log pile */
 px(258,326,26,16,'#6a4424');px(260,322,22,6,'#c89a60');for(const [ox,oy] of [[230,350],[246,350],[262,350],[238,340],[254,340]]){px(ox,oy,16,10,'#7a5634');px(ox+12,oy+1,4,8,'#e8d0a0')}
 /* the high-tier trees */
 tcap(g,9,QTREE);for(const [x,y,k] of [...QTREE].sort((a,b)=>a[1]-b[1]))ART.tree(g,x,y,k);
 /* boulders, and the sign back north */
 for(const [x,y,s] of [[720,260,14],[760,420,18],[540,470,12],[330,500,16],[620,520,10],[470,420,9]]){g.fillStyle='#5e5a56';g.beginPath();g.ellipse(x,y,s,s*.7,0,0,7);g.fill();g.fillStyle='#7a7670';g.beginPath();g.ellipse(x-s*.25,y-s*.25,s*.55,s*.35,0,0,7);g.fill()}
 px(445,40,4,22,'#5e3e22');px(422,30,56,15,'#3a2414');px(423,31,54,13,'#7a5634');g.fillStyle='#000';g.fillText('BANK ^',451,41);g.fillStyle='#f8e0a0';g.fillText('BANK ^',450,40);g.fillStyle='#000';g.fillText('FORGE v',447,495);g.fillStyle='#f8e0a0';g.fillText('FORGE v',446,494);
})();
function drawQuarry(){const t=performance.now()/1000;ctx.drawImage(bgz(QBG,9),0,0);drawFelled(9);drawGsp(9);if(V3W)quarry3();
 for(const [x,y,k] of QTREE)if(k==='magic')for(let i=0;i<3;i++){const a=t*1.5+i*2.1+x;ctx.fillStyle='rgba(200,190,255,'+(.5+.5*Math.sin(a*2))+')';ctx.fillRect(x+Math.cos(a)*18,y-10+Math.sin(a*1.3)*16,2,2)}
 const nr=near(),all=NPCS.filter(n=>n.z===9).map(n=>({y:n.y,f:()=>drawNpc(n,n===nr)}));
 if(ONLINE){for(const p of PL)if(inTown(p)&&p.zn===9){all.push({y:p.y,f:()=>{drawPlayer(p,true);if(p.busy&&p!==P)tx('...',p.x,p.y-46,'#fff',14,'center')}});if(!p.busy)petFollow(p,all)}}
 else if(P.zn===DZ){all.push({y:P.y,f:()=>drawPlayer(P,true)});petFollow(P,all)}
 drawHooks(9);all.sort((a,b)=>a.y-b.y).forEach(o=>o.f());if(!nr)drawChop();
 zt(()=>tx('THE QUARRY',230,20,'#f8e0a0',14,'center'));
 zt(()=>tx(nr?'[E] or click: talk to '+nr.n+' ('+nr.r+')':'The mine is in the rocky hill, west. The bank square is north, the forge south.',W/2,H-16,'#ff0',13,'center'))}
