/* clutter on the open ground (it2, 2026-12-15: "the ground everywhere needs a bit more clutter ... could use some rocks"). Show only and never
   in your way. Two sorts, both made from a seed, so they're the same every time and for everybody: marks painted into the ground's tiles
   (clPaint, free once painted) and small things that stand up (clNear, in buckets like the trees) */
const CLDRY=['#c0ac54','#d0bc64','#a89444'],CLDK=['#42783a','#4e8a44','#366430'],CLSN=['#c8d4dc','#dce6ec','#a8b8c4'];
const CLR=(c,c2)=>({k:'rock',c,c2}),CLGY=CLR('#8a8a86','#74746e'),CLBR=CLR('#8a7a66','#746450'),CLMO=CLR('#6a7a5a','#6e6e66'),CLSA=CLR('#c89a5a','#b0844a'),CLRD=CLR('#a8684a','#8e543a'),CLBK=CLR('#4a4244','#3a3234'),CLSW=CLR('#b8c4cc','#8a949c'),CLPU=CLR('#7a6e88','#665a74');
const CLF=c=>({k:'flower',c}),CLGR=cs=>({k:'tuft',cs}),CLSHR=c=>({k:'shroom',c});
/* each kind of land: how many standing things in 512 x 512 px, and what (a thing twice = twice as often); then the marks: how many, and which */
const CLUT={meadow:[30,[CLGY,CLGY,CLBR,CLGR(),CLGR(),CLGR(),CLGR(),CLF('#e8e8f0'),CLF('#f0c030'),CLF('#d05070'),{k:'bush'}],66,['peb','peb','tuft','tuft','tuft','dirt','dots']],
 forest:[35,[CLGY,CLMO,CLMO,CLGR(CLDK),CLGR(),{k:'fern'},{k:'fern'},{k:'log'},{k:'stump'},CLSHR(),{k:'bush'}],78,['leaf','leaf','leaf','peb','tuft','twig','dirt']],
 pine:[35,[CLGY,CLGY,CLMO,CLGR(CLDK),{k:'fern'},{k:'log'},{k:'stump'},CLSHR('#a87848'),{k:'bush'}],78,['leaf','leaf','twig','twig','peb','peb','tuft','dirt']],
 elder:[42,[CLGY,CLMO,CLMO,CLPU,CLGR(CLDK),CLGR(CLDK),{k:'fern'},{k:'fern'},{k:'log'},{k:'stump'},CLSHR('#8a5ac8'),CLSHR(),{k:'bones'}],90,['leaf','leaf','leaf','twig','twig','peb','peb','tuft','dirt']],
 snow:[21,[CLSW,CLSW,CLSW,CLGY,CLGR(CLSN),{k:'ice'},{k:'stump'}],51,['drift','drift','drift','peb','crack']],
 ice:[12,[{k:'ice'},{k:'ice'},CLSW],39,['crack','crack','drift']],
 sand:[19,[CLSA,CLSA,CLRD,CLGR(CLDRY),{k:'bones'}],60,['rip','rip','rip','peb','peb','crack']],
 steppe:[28,[CLSA,CLBR,CLGR(CLDRY),CLGR(CLDRY),CLGR(CLDRY),CLGR(CLDRY),{k:'bones'}],69,['tuft','tuft','peb','peb','dirt','crack']],
 ash:[30,[CLBK,CLBK,CLBK,CLRD,{k:'bones'},{k:'log',c:1}],69,['peb','peb','crack','crack','ember','dirt']],
 mire:[35,[CLMO,CLGR(CLDK),{k:'reed'},{k:'reed'},{k:'reed'},CLSHR('#7a9a4a'),{k:'log'},{k:'bones'}],69,['pud','pud','tuft','twig','leaf','dirt']],
 marsh:[70,[{k:'reed'},{k:'reed'},{k:'reed'},{k:'reed'},CLGR(CLDK),CLGR(CLDK),CLMO],14,['tuft','leaf']],
 grove:[32,[CLMO,CLPU,CLGR(CLDK),{k:'fern',c:'#2aa08a'},{k:'fern',c:'#2aa08a'},CLF('#8ae0ff'),CLF('#c8a0ff'),CLSHR('#5ac8e0')],69,['leaf','tuft','tuft','dots','peb']],
 ruins:[37,[CLGY,CLGY,CLGY,{k:'slab'},{k:'slab'},{k:'slab'},CLGR(),CLGR(),{k:'bush'},{k:'bones'}],75,['peb','peb','peb','tuft','dirt','crack']],
 highland:[35,[CLGY,CLGY,CLGY,CLMO,CLGR(),CLGR(),CLF('#b070d0'),{k:'bush'}],75,['peb','peb','peb','tuft','tuft','dirt']],
 beach:[14,[CLSA,CLGY,CLGR(CLDRY),{k:'shell'},{k:'shell'}],51,['peb','peb','rip','rip']],
 isle:[32,[CLGY,CLMO,CLGR(),CLGR(),{k:'fern'},{k:'fern'},CLF('#f07050'),{k:'shell'}],69,['leaf','tuft','tuft','peb','dirt']],
 farm:[14,[CLGY,CLGR(CLDRY),CLGR(CLDRY),CLGR(),CLF('#e04040')],45,['tuft','peb','dirt']]};
/* looks that aren't on the town's prop list: a wide tuft of grass, an ice shard, a fallen stone block, a shell */
const CLM={
 tuft:q=>{const C=q.cs||['#6aa83e','#7cbc4a','#5a9636'],r=[];for(let k=0;k<11;k++){const a=k*2.4,d=1+(k%4)*1.1,h=5+(k*31)%5;r.push(...grp3({x:Math.cos(a)*d*1.5,z:Math.sin(a)*d,ry:-a,rz:-.16-d*.1},lat3(0,0,0,1,.15,h,4,C[k%3])))}return r},ice:()=>[].concat(lat3(0,0,0,3.4,0,11,5,'#bfe4f4'),grp3({x:4,z:1,rz:-.35},lat3(0,0,0,2.2,0,7,5,'#a6d4ea')),grp3({x:-3.4,z:2,rz:.4},lat3(0,0,0,1.9,0,5.5,5,'#d6f0fa'))),
 slab:()=>[].concat(grp3({ry:.3,rz:.12},box3(-8,0,-4,6,4.4,4,'#9a9a90')),grp3({x:9,z:4,ry:1.1},box3(-3.4,0,-3,3.4,3.4,3,'#86867c'))),
 shell:()=>[].concat(sph3(0,1,0,2.6,'#f0d8c8',{n:7,m:4,sy:.6}),sph3(2.2,.8,.6,1.4,'#e0b0a0',{n:5,m:3,sy:.6}))};
const clMk=q=>CLM[q.k]?CLM[q.k](q):q.k==='log'&&q.c?(mdl('prop_log')?grp3({k:.82},mq('prop_log',['#2e2624'])):grp3({rz:Math.PI/2,y:2.6},lat3(0,-9,0,2.6,2.2,18,7,'#2e2624'))):PRM[q.k](q);
/* may something lie at (x, y)? Open, dry ground with nothing built on it */
const clOK=(x,y)=>(gK(x,y)===WKI.marsh?roadV(x,y)>40&&gSm(x,y,1)<.3:treeOK(x,y))&&!nearOld(x,y,24)&&!cityBlk(x,y)&&!wildBlk(x,y)&&!VSTOP.some(v=>v.old&&v.kind==='cart'&&Math.abs(x-v.wx+36)<84&&Math.abs(y-v.wy)<50); /* nothing growing through a carriage */
const CLB=new Map();
function clGen(bi,bj){const L=[];let sd=((Math.imul(bi+53,49979693)^Math.imul(bj+29,86028121))>>>0)%2147483646+1;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;r();r();
 for(let n=0;n<46;n++){let x=(bi+r())*FBK,y=(bj+r())*FBK;const a=r(),b=r(),c=r(),d=r(),C=CLUT[WKIND[gK(x,y)]];if(!C||n>=C[0]||!clOK(x,y))continue;const q=C[1][Math.floor(a*C[1].length)],v=Math.floor(b*4),s=q.k==='rock'?[.6,.85,1.15,1.6][Math.floor(c*c*4)]:q.k==='tuft'?[.8,1,1.25][Math.floor(c*3)]:q.k==='log'?.8:1;
  L.push({x:Math.round(x),y:Math.round(y),q,v,s});
  if((q.k==='rock'&&d<.5)||(q.k==='flower')||(q.k==='tuft'&&d<.5))for(let m=0;m<(q.k==='flower'?2:1);m++){const X=Math.round(x+(d*2-1+m*.9)*16+(m?-18:9)),Y=Math.round(y+(b-.5)*16+(m?9:-7));if(clOK(X,Y))L.push({x:X,y:Y,q,v:(v+1+m)%4,s:q.k==='rock'?.6:.8})}}
 return L}
function clNear(px,py,R){const L=[];for(let j=Math.floor((py-R)/FBK);j<=Math.floor((py+R)/FBK);j++)for(let i=Math.floor((px-R)/FBK);i<=Math.floor((px+R)/FBK);i++){const k=i+','+j;let B=CLB.get(k);if(!B){B=clGen(i,j);if(CLB.size>400)CLB.clear();CLB.set(k,B)}for(const t of B)if(Math.abs(t.x-px)<R&&Math.abs(t.y-py)<R)L.push(t)}return L}
const CLSHD={rock:7,bush:8,log:9,stump:5,ice:5,slab:9};
function clDraw(px,py,RL){if(ZM<.8)return;/* (too small to see) */const R=ZM<1.4?760:620;for(const t of clNear(px,py,R)){const {x,y,q,v,s}=t;if(RL&&(q.k==='flower'||q.k==='shroom'||foBare(x,y)))continue;UP3.push({wx:x,wy:y,f:()=>{OX3=OY3=0;U3(x,y);const h=CLSHD[q.k];if(h)sh3(x,y,h*s);
  m3('cl:'+q.k+':'+(q.c||'')+':'+(q.cs?q.cs[0]:''),()=>clMk(q),x,y,CAMYAW+v*Math.PI/2,8,false,{st:1,sc:s,ow:q.k==='tuft'?.5:1})}})}}
/* the marks: g draws in the tile's own pixels (4 world px each), b = the ground's colour there */
const CLP={peb:(g,x,y,r,S)=>{for(let n=0;n<2+r()*4;n++){const a=x+Math.floor((r()-.5)*9),b=y+Math.floor((r()-.5)*7),w=r()<.35?2:1;S(a,b+1,w,1,.62);S(a,b,w,1,1.34)}},
 tuft:(g,x,y,r,S)=>{for(let n=0;n<3+r()*3;n++){const a=x+Math.floor((r()-.5)*8),b=y+Math.floor((r()-.5)*5);S(a,b,1,2,.74);S(a+1,b-1,1,2,1.22)}},
 dirt:(g,x,y,r,S)=>{const w=4+Math.floor(r()*6);for(let n=0;n<w*2;n++)S(x+Math.floor((r()+r()-1)*w),y+Math.floor((r()+r()-1)*w*.6),1+Math.floor(r()*2),1,.8+r()*.08)},
 leaf:(g,x,y,r)=>{const C=['#8a5a2a','#a8742e','#6e4a24','#7a6a2a'];for(let n=0;n<4+r()*6;n++){g.fillStyle=C[Math.floor(r()*4)];g.fillRect(x+Math.floor((r()-.5)*14),y+Math.floor((r()-.5)*11),1,1)}},
 twig:(g,x,y,r,S)=>{const a=r()<.5?1:-1;for(let n=0;n<4+r()*3;n++)S(x+n,y+Math.floor(n*a*.5),1,1,.56);S(x+2,y+a+(a>0?1:-1),1,1,.56)},
 dots:(g,x,y,r)=>{g.fillStyle=['#e8e4f0','#f0d048','#e08aa0','#a8b8f0'][Math.floor(r()*4)];for(let n=0;n<3+r()*4;n++)g.fillRect(x+Math.floor((r()-.5)*11),y+Math.floor((r()-.5)*9),1,1)},
 drift:(g,x,y,r,S)=>{const w=5+Math.floor(r()*9);for(let n=0;n<w;n++){const b=y+Math.round(Math.sin(n/w*3.1)*-2);S(x+n,b,1,1,1.12);S(x+n,b+1,1,1,.9)}},
 crack:(g,x,y,r,S)=>{let a=x,b=y;const u=r()<.5?1:-1;for(let n=0;n<6+r()*8;n++){S(a,b,1,1,.72);if(r()<.7)a+=u;if(r()<.6)b+=1}},
 rip:(g,x,y,r,S)=>{const w=7+Math.floor(r()*12);for(let n=0;n<w;n++){const b=y+Math.round(Math.sin(n*.5+x)*1.2);S(x+n,b,1,1,1.09);S(x+n,b+1,1,1,.87)}},
 pud:(g,x,y,r)=>{const w=4+r()*6,h=2+r()*2.5;g.fillStyle='#2e3a30';g.beginPath();g.ellipse(x,y,w,h,0,0,7);g.fill();g.fillStyle='#5a7468';g.fillRect(Math.round(x-w*.4),Math.round(y-h*.4),Math.round(w*.6),1)},
 ember:(g,x,y,r)=>{g.fillStyle='#2a201e';g.fillRect(x-1,y,4,1);g.fillRect(x,y+1,2,1);g.fillStyle=r()<.5?'#e8601a':'#f0a030';g.fillRect(x,y,2,1)}};
/* f(x, y, which mark, its seed) for every mark in or near the tile whose corner is (X0, Y0) */
function clEach(X0,Y0,f){
 for(let bj=Math.floor((Y0-80)/FBK);bj<=Math.floor((Y0+TL+80)/FBK);bj++)for(let bi=Math.floor((X0-80)/FBK);bi<=Math.floor((X0+TL+80)/FBK);bi++){let sd=((Math.imul(bi+17,15485863)^Math.imul(bj+71,32452843))>>>0)%2147483646+1;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;r();r();
  for(let n=0;n<92;n++){const x=(bi+r())*FBK,y=(bj+r())*FBK,a=r(),s2=Math.floor(r()*2e9)+1,C=CLUT[WKIND[gK(x,y)]];if(!C||n>=C[2]||x<X0-80||x>X0+TL+80||y<Y0-80||y>Y0+TL+80||roadV(x,y)<34||gSm(x,y,1)>.3||gSm(x,y,2)>.5||stlAt(x,y)||inCity(x,y))continue;
   f(x,y,C[3][Math.floor(a*C[3].length)],s2)}}}
function clPaint(t){const g=t.g,D=t.px,X0=WX0+t.i*TL,Y0=WY0+t.j*TL,S=(x,y,w,h,k)=>{const a=cl(x,0,TLPX-1),b=cl(y,0,TLPX-1),o=(b*TLPX+a)*4;g.fillStyle='rgb('+Math.min(255,D[o]*k|0)+','+Math.min(255,D[o+1]*k|0)+','+Math.min(255,D[o+2]*k|0)+')';g.fillRect(x,y,w,h)};
 clEach(X0,Y0,(x,y,m,s2)=>{let s=s2;CLP[m](g,Math.floor((x-X0)/4),Math.floor((y-Y0)/4),()=>(s=(s*16807)%2147483647)/2147483647,S)})}
