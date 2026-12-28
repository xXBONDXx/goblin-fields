/* ===== people on the roads and in the streets ===== (it2, 2026-12-23: "more npcs wandering cities and roads")
   Show only, on your own screen, like the wildlife (Math.random, never the online world): pedlars, farmers, guards on patrol, pilgrims, miners and
   hunters walk the roads near you, dressed for the country they're in, and townspeople stroll about the city. They go round what's in their way, step
   aside for nobody, turn to you when you stand close, and say something (often a tip). At night some carry a torch.
   TVR: a kind = [how often, what it adds to the country's look (folkSpec), what they say] */
const TVPK=(c,c2)=>(k,L,T0,T1)=>[].concat(box3(-4.4*k,T0+1,-7.4*k,4.4*k,T1+1,-3*k,c),box3(-4.8*k,T1+1,-7*k,4.8*k,T1+3.4,-3.4*k,c2),box3(-4*k,T0+1,2.9*k,-2.8*k,T1,3.3*k,c2),box3(2.8*k,T0+1,2.9*k,4*k,T1,3.3*k,c2)); /* a pack on the back, its straps in front */
const TVR={
 pedlar:[4,{body:TVPK('#8a5a30','#c8a868'),wp:'walking stick'},['Pots, pans, ribbons! All sold, I\'m afraid.','Corwin buys uniques at full price, you know. Lucky fellow.','The market in the bank square never sleeps.','My feet hurt. Is there a carriage near here?']],
 farmer:[4,{wp:'pitchfork',hat:{c:'#d8b860',b:'#a8843a'}},['Fine weather for the fields.','Mad bulls got loose on the Windmere Plains again.','A good meal beats a good sword, I always say.','Mind the flax, it\'s nearly ready.']],
 guard:[3,{wp:'spear',helm:{c:'#8a8a92'},cape:'#7a2626'},['Keep to the road and you\'ll be fine.','No trouble today. Let\'s keep it that way.','Magic for armour, blades for archers, arrows for mages. Remember it.','Lost your things in a fight? Look for your gravestone, or see the gravedigger.'],2],
 pilgrim:[2,{robe:'#c8b890',top:'#c8b890',arm:'#c8b890',trim:'#e8d8a8',wp:'crook'},['I walk to Moonshadow Abbey. The monks are kind.','May the dawn find you well.','They say a blessing keeps your prayers alight outside the dungeons.','I shall pray for your travels.']],
 miner:[2,{wp:'pick',hd:'#8a8a90',helm:{c:'#c8a040'}},['Skysteel? Only in the Dark Oak mine, friend.','A stone golem had a pickaxe that sniffs out gems. I ran.','Tie your own rope, trust nobody else\'s.','My back! Next time I mine copper.']],
 hunter:[2,{wp:'bow',hood:'#3e5a24',bowc:'#6a4a2a'},['Deer bolt if you walk straight at them.','Tobias at the Lakeside sells the best traps.','I heard howling from the Mire. I\'m not going back.','A spear keeps the wolves off. So does running.']],
 folk:[5,{},['Good day to you!','Have you seen the leaderboards by the dungeon?','Lovely evening for a walk. Or morning. Whatever it is.','They say a count lives in the Mire. A real one!','Is that armour heavy?']]};
const TVC=['humans','humans','humans','elves','elves','sand','dwarves','forgotten'],TVMAX=6,TVCITY=8,TVSPD=44;
let TVL=[],TVT=0,TVB=0,TVN=0;
const tvHere=()=>state==='town'&&P&&WO[P.zn]&&!rlIn(P)&&P.zn!==ELZ&&!CVZ(P.zn);
const tvInC=(x,y,m)=>x>CITY[0]-m&&x<CITY[2]+m&&y>CITY[1]-m&&y<CITY[3]+m;
const tvOk=(x,y)=>freeAt(x,y)&&freeAt(x,y+12)&&!ibBoxW(x,y,8)&&!ibBoxW(x,y+10,8);
const tvSeg=(ax,ay,bx,by)=>{const n=Math.max(1,Math.ceil(Math.hypot(bx-ax,by-ay)/14));for(let k=1;k<=n;k++)if(!tvOk(ax+(bx-ax)*k/n,ay+(by-ay)*k/n))return false;return true};
const tvPick=()=>{let s=0;for(const k in TVR)s+=TVR[k][0];let r=Math.random()*s;for(const k in TVR){r-=TVR[k][0];if(r<=0)return k}return 'folk'};
/* a look: the country's clothes, with what the kind carries. i: one of 5 people, so few pictures are kept */
function tvSpec(k,c,i,lit){const S=folkSpec(c,900+i*13+k.length*7);Object.assign(S,TVR[k][1]);if(k!=='folk'&&(S.hat||S.helm&&k==='guard'))delete S.hood;if(S.hood)delete S.helm;if(lit)S.wp='torch';return S}
/* the next point of the road after node n, coming from node f: straight on if it can, never one it can't walk to */
function tvNext(G_,n,f){const [x,y]=G_.N[n],p=f>=0?G_.N[f]:null,L=G_.E[n].filter(([j,d])=>j!==f&&d>8&&d<150&&tvSeg(x,y,...G_.N[j]));if(!L.length)return f;
 if(!p)return L[Math.floor(Math.random()*L.length)][0];const dx=x-p[0],dy=y-p[1],sc=j=>{const q=G_.N[j],a=q[0]-x,b=q[1]-y;return (a*dx+b*dy)/(Math.hypot(a,b)*Math.hypot(dx,dy)||1)+Math.random()*.5};return L.map(q=>[q[0],sc(q[0])]).sort((a,b)=>b[1]-a[1])[0][0]}
function tvAdd(k,x,y,o){const c=TVC[gCt(x,y)]||'humans',f=Object.assign({k,c,i:Math.floor(Math.random()*5),x,y,tx:x,ty:y,w:0,wk:0,a:Math.PI/2,lit:Math.random()<.5,say:null,end:0,next:0,met:0,n:-1,f:-1},o);TVL.push(f);return f}
function tvStep(dt){if(!tvHere()){TVL=[];TVT=0;return}const now=performance.now()/1000,o=WO[P.zn],px=o[0]+P.x,py=o[1]+P.y,G_=trGraph(),fresh=TVN<1;
 TVL=TVL.filter(f=>Math.hypot(f.x-px,f.y-py)<1500);TVT-=dt;if(TVL.length&&Math.hypot(px-TVB[0],py-TVB[1])>1500)TVN=0;
 if(TVT<=0){TVT=.5;TVB=[px,py];const near=Math.max(220,fresh?220:620); /* just arrived: they may be in sight already; later they come from out of sight */
  if(TVL.filter(f=>f.n>=0&&!f.ld).length<TVMAX){const L=[];for(let i=0;i<G_.N.length;i++){const d=Math.hypot(G_.N[i][0]-px,G_.N[i][1]-py);if(d>near&&d<1200)L.push(i)}
   if(L.length){const n=L[Math.floor(Math.random()*L.length)],[x,y]=G_.N[n],c=TVC[gCt(x,y)]||'humans';if(tvOk(x,y)&&!(c==='forgotten'&&Math.random()<.7)){const m=tvNext(G_,n,-1);if(m>=0){const k=tvPick(),l=tvAdd(k,x,y,{n:m,f:n,sd:(Math.random()<.5?-1:1)*(8+Math.random()*10)});for(let j=1;j<(TVR[k][3]||1);j++)tvAdd(k,x,tvOk(x,y+18)?y+18:y,{n:m,ld:l,sd:0})}}}}
  if(tvInC(px,py,250)&&TVL.filter(f=>f.n<0).length<TVCITY){const [lx,ly]=CLAMP[Math.floor(Math.random()*CLAMP.length)],x=lx+Math.random()*160-80,y=ly+Math.random()*160-80,d=Math.hypot(x-px,y-py);if(d>(fresh?120:560)&&d<1300&&tvOk(x,y)&&tvInC(x,y,-30))tvAdd(Math.random()<.7?'folk':tvPick(),x,y)}
  TVN+=.1}
 let on=TVL.filter(f=>f.say&&now<f.end).length;
 for(const f of TVL){const dp=Math.hypot(f.x-px,f.y-py);f.mv=false;if(f.say&&now>f.end)f.say=null;if(dp>260)f.met=0;
  if(dp<105&&!f.met&&!on&&now>f.next&&SET.bub){f.met=1;f.next=now+45;const L=TVR[f.k][2];f.say=L[Math.floor(Math.random()*L.length)];f.end=now+Math.max(4,f.say.length*.07);on++}
  if(dp<44){f.a=Math.atan2(py-f.y,px-f.x);continue} /* you're in their way: they stop and look at you */
  if(f.w>0){f.w-=dt;continue}
  if(f.ld){const l=f.ld;if(!TVL.includes(l)){f.ld=null;f.n=-1;f.tx=f.x;f.ty=f.y;continue}f.tx=l.x-Math.cos(l.a)*26;f.ty=l.y-Math.sin(l.a)*26;if(Math.hypot(f.tx-f.x,f.ty-f.y)<8)continue}
  const dx=f.tx-f.x,dy=f.ty-f.y,d=Math.hypot(dx,dy);
  if(d<5){if(f.n>=0){const q=f.n,m=tvNext(G_,q,f.f),[ax,ay]=G_.N[q],[bx,by]=G_.N[m>=0?m:q],l=Math.hypot(bx-ax,by-ay)||1,ox=-(by-ay)/l*f.sd,oy=(bx-ax)/l*f.sd;f.f=q;f.n=m>=0?m:q;[f.tx,f.ty]=tvSeg(f.x,f.y,bx+ox,by+oy)?[bx+ox,by+oy]:[bx,by];if(Math.random()<.03)f.w=2+Math.random()*4}
   else{f.w=1+Math.random()*6;for(let t=0;t<8;t++){const [lx,ly]=t<5?CLAMP[Math.floor(Math.random()*CLAMP.length)]:[f.x,f.y],x=lx+Math.random()*180-90,y=ly+Math.random()*180-90;if(tvInC(x,y,-30)&&Math.hypot(x-f.x,y-f.y)<620&&tvOk(x,y)&&tvSeg(f.x,f.y,x,y)){f.tx=x;f.ty=y;break}}}
   continue}
  const st=Math.min(d,(f.ld?TVSPD*1.25:TVSPD)*dt),nx=f.x+dx/d*st,ny=f.y+dy/d*st;
  if(tvOk(nx,ny)){f.x=nx;f.y=ny;f.a=Math.atan2(dy,dx);f.wk+=st*.18;f.mv=true}else if(f.n>=0&&!f.ld){const b=f.f;f.f=f.n;f.n=b>=0?b:f.n;[f.tx,f.ty]=G_.N[f.n];f.w=.6;if(++f.bk>4)f.x=1e9}else{f.w=1;f.tx=f.x;f.ty=f.y}}}
function tvDraw(){if(!tvHere()||!TVL.length)return;const o=WO[P.zn],px=o[0]+P.x,py=o[1]+P.y,nt=isNight(),now=performance.now()/1000;
 for(const f of TVL){if(Math.abs(f.x-px)>1000*VFR||Math.abs(f.y-py)>820*VFR)continue;const x=f.x,y=f.y,lit=nt&&f.lit&&f.k!=='guard',fr=fr3(f.mv,f.wk);
  UP3.push({wx:x,wy:y,f:()=>{OX3=OY3=0;U3(x,y);const up=brLift(x,y)*CP3;sh3(x,y-up,8);m3('tv:'+f.k+':'+f.c+':'+f.i+(lit?'t':''),po=>hum3(tvSpec(f.k,f.c,f.i,lit),po),x,y,yaw3(Math.cos(f.a),Math.sin(f.a)),fr,false,{dy:-up});if(lit)litW(x,y,34,120,'255,180,90');
   if(f.say&&now<f.end){U1(x,y);sayBub(f.say,x,y-58*ZM-up)}}})}}
