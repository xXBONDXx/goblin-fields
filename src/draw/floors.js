/* ================= drawing ================= */
/* pixel-textured floor: 4 px blocks mixing two colours with light and dark specks */
const AKP=([x,y,...r])=>[x*AK,y*AK,...r],AKN=n=>Math.round(n*AK*AK); /* the arena floors: fixed spots move out with the walls, scattered things fill the bigger floor */
function texFloor(g,c1,c2){const L=[c1,c2,c1,c2,shade(c1,-10),shade(c2,10)];for(let y=0;y<AH;y+=4)for(let x=0;x<AW;x+=4){g.fillStyle=L[Math.random()*L.length|0];g.fillRect(x,y,4,4)}}
function bgGF(){const bg=document.createElement('canvas');bg.width=AW;bg.height=AH;
 const g=bg.getContext('2d');
 texFloor(g,'#3f7a2c','#448030');
 for(let i=0;i<AKN(220);i++){g.fillStyle=Math.random()<.5?'#356b25':'#559a3c';g.fillRect(R(0,AW),R(0,AH),2,4)}
 g.fillStyle='#b8a070';g.beginPath();g.ellipse(AW/2,AH/2+10,260*AK,170*AK,0,0,7);g.fill();
 g.fillStyle='#a8905f';for(let i=0;i<AKN(260);i++){const a=Math.random()*7,r=Math.sqrt(Math.random());g.fillRect(AW/2+Math.cos(a)*r*255*AK,AH/2+10+Math.sin(a)*r*165*AK,3,3)}
 g.fillStyle='#5a4630';g.fillRect(0,28,AW,6);
 for(let x=10;x<AW;x+=40){g.fillStyle='#6e5638';g.fillRect(x,16,6,22)}
 [[60,120],[740,150],[90,470],[720,480],[400,520],[250,90]].map(AKP).forEach(([x,y])=>{
  g.fillStyle='#5a3d22';g.fillRect(x-5,y,10,26);g.fillStyle='#2b6a22';g.beginPath();g.arc(x,y-4,24,0,7);g.fill();
  g.fillStyle='#348029';g.beginPath();g.arc(x-6,y-10,14,0,7);g.fill()});
return bg}
function mkBg(c1,c2,top,deco){const c=document.createElement('canvas');c.width=AW;c.height=AH;const g=c.getContext('2d');texFloor(g,c1,c2);g.fillStyle=top;g.fillRect(0,0,AW,30);deco(g);return c}
/* made the first time each is drawn (low detail, or no graphics card: otherwise 3d/arena-floors.js) */
const BGS=[];[bgGF,
 ()=>mkBg('#4a4a56','#42424e','#22222c',g=>{for(let i=0;i<AKN(50);i++){g.fillStyle='#ddd';g.fillRect(R(30,AW-30),R(60,AH-30),6,2)}for(let i=0;i<AKN(14);i++){g.fillStyle='#34343e';g.fillRect(R(0,AW),R(30,AH),R(10,40),1)}[[60,120],[740,120],[60,470],[740,470]].map(AKP).forEach(([x,y])=>{g.fillStyle='#6a6a78';g.fillRect(x-10,y-30,20,60);g.fillStyle='#6f6';g.beginPath();g.arc(x,y-34,6,0,7);g.fill()})}),
 ()=>mkBg('#3a2a2a','#322222','#1a1010',g=>{[[100,130,50,25],[700,150,60,30],[120,460,55,28],[690,470,50,26]].map(AKP).forEach(([x,y,a,b])=>{g.fillStyle='#e8601a';g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill();g.fillStyle='#ffb040';g.beginPath();g.ellipse(x,y,a*.55,b*.5,0,0,7);g.fill()});g.strokeStyle='#c8501a';g.lineWidth=2;for(let i=0;i<AKN(12);i++){g.beginPath();const x=R(40,AW-40),y=R(50,AH-40);g.moveTo(x,y);g.lineTo(x+R(-40,40),y+R(-30,30));g.stroke()}}),
 /* Frozen Caverns: blue ice, snow drifts, icicle clusters */
 ()=>mkBg('#8ab0c8','#94bad2','#2a4a6a',g=>{for(let i=0;i<AKN(40);i++){g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.ellipse(R(20,AW-20),R(50,AH-20),R(14,40),R(5,12),0,0,7);g.fill()}
  for(let i=0;i<AKN(20);i++){g.strokeStyle='rgba(60,100,140,.5)';g.lineWidth=1;g.beginPath();const x=R(0,AW),y=R(40,AH);g.moveTo(x,y);g.lineTo(x+R(-40,40),y+R(-20,20));g.stroke()}
  [[70,110],[730,120],[80,470],[720,480]].map(AKP).forEach(([x,y])=>{for(let k=0;k<4;k++){g.fillStyle=k%2?'#d8f0ff':'#a8d8f0';g.beginPath();g.moveTo(x-18+k*10,y+20);g.lineTo(x-12+k*10,y-30+k%2*14);g.lineTo(x-6+k*10,y+20);g.fill()}})}),
 /* Webwood Hollow: dark forest floor, roots, webs in the corners */
 ()=>mkBg('#2e3a22','#34401f','#141a0c',g=>{for(let i=0;i<AKN(30);i++){g.strokeStyle='#4a3a22';g.lineWidth=3;g.beginPath();const x=R(0,AW),y=R(40,AH);g.moveTo(x,y);g.quadraticCurveTo(x+R(-30,30),y+R(-30,30),x+R(-60,60),y+R(-20,20));g.stroke()}
  g.strokeStyle='rgba(230,230,230,.45)';g.lineWidth=1;[[0,30,1,1],[AW,30,-1,1],[0,AH,1,-1],[AW,AH,-1,-1]].forEach(([x,y,sx,sy])=>{for(let k=0;k<6;k++){g.beginPath();g.moveTo(x,y);g.lineTo(x+sx*130*Math.cos(k*.3),y+sy*130*Math.sin(k*.3));g.stroke()}for(let r=25;r<130;r+=22){g.beginPath();g.arc(x,y,r,sx>0?(sy>0?0:-1.6):(sy>0?1.6:3.1),sx>0?(sy>0?1.6:0):(sy>0?3.1:4.7));g.stroke()}});
  for(let i=0;i<AKN(12);i++){g.fillStyle='#e8e0d0';g.beginPath();g.ellipse(R(40,AW-40),R(60,AH-40),6,4,0,0,7);g.fill()}}),
 /* Sunken Temple: wet stone tiles, pools and broken pillars */
 ()=>mkBg('#3a5a5a','#345252','#122828',g=>{g.strokeStyle='rgba(10,30,30,.5)';g.lineWidth=2;for(let x=0;x<AW;x+=48){g.beginPath();g.moveTo(x,30);g.lineTo(x,AH);g.stroke()}for(let y=30;y<AH;y+=48){g.beginPath();g.moveTo(0,y);g.lineTo(AW,y);g.stroke()}
  [[120,150,70,30],[680,420,80,34],[400,500,60,20]].map(AKP).forEach(([x,y,a,b])=>{g.fillStyle='#1a5a7a';g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill();g.fillStyle='rgba(140,220,240,.35)';g.beginPath();g.ellipse(x-a*.2,y-b*.2,a*.5,b*.4,0,0,7);g.fill()});
  [[60,90],[740,90],[60,480],[740,300]].map(AKP).forEach(([x,y])=>{g.fillStyle='#8a9a90';g.fillRect(x-14,y-10,28,46);g.fillStyle='#6a7a70';g.fillRect(x-18,y+30,36,10);g.fillStyle='#2a8a5a';g.fillRect(x-14,y+10,6,14)})}),
 /* Desert Tomb: sand, sandstone slabs, scattered bones and urns */
 ()=>mkBg('#c8a868','#d0b070','#5a4020',g=>{for(let i=0;i<AKN(60);i++){g.fillStyle='rgba(160,120,60,.4)';g.fillRect(R(0,AW),R(40,AH),R(20,60),2)}
  g.fillStyle='#a8885a';[[200,140],[600,140],[200,420],[600,420]].map(AKP).forEach(([x,y])=>{g.fillRect(x-30,y-30,60,60);g.fillStyle='#8a6a40';g.fillRect(x-26,y-2,52,4);g.fillStyle='#a8885a'});
  [[80,100],[720,110],[90,480],[710,470]].map(AKP).forEach(([x,y])=>{g.fillStyle='#b05a2a';g.beginPath();g.ellipse(x,y,14,18,0,0,7);g.fill();g.fillStyle='#7a3a1a';g.fillRect(x-7,y-22,14,6)});
  for(let i=0;i<AKN(14);i++){g.fillStyle='#eee8d8';g.fillRect(R(40,AW-40),R(60,AH-40),10,3)}}),
 /* Shadow Keep: black flagstones, purple runes, braziers */
 ()=>mkBg('#26242e','#2c2a34','#0c0a12',g=>{g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=2;for(let y=30;y<AH;y+=40)for(let x=(y/40%2)*30;x<AW;x+=60){g.strokeRect(x,y,60,40)}
  g.strokeStyle='rgba(160,80,220,.5)';g.lineWidth=3;g.beginPath();g.arc(AW/2,AH/2+10,150*AK,0,7);g.stroke();for(let k=0;k<8;k++){const a=k*.785;g.fillStyle='rgba(180,100,240,.6)';g.fillRect(AW/2+Math.cos(a)*150*AK-5,AH/2+10+Math.sin(a)*150*AK-5,10,10)}
  [[60,90],[740,90],[60,490],[740,490]].map(AKP).forEach(([x,y])=>{g.fillStyle='#3a3a44';g.fillRect(x-12,y,24,24);g.fillStyle='#8a4ae0';g.beginPath();g.arc(x,y-4,12,0,7);g.fill();g.fillStyle='#d8b0ff';g.beginPath();g.arc(x,y-6,5,0,7);g.fill()})}),
 /* Storm Peaks: grey rock, snow, cracks and lightning scorch marks */
 ()=>mkBg('#6a7078','#727880','#2a3038',g=>{for(let i=0;i<AKN(30);i++){g.fillStyle='rgba(240,244,250,.55)';g.beginPath();g.ellipse(R(0,AW),R(40,AH),R(20,50),R(6,14),0,0,7);g.fill()}
  for(let i=0;i<AKN(8);i++){const x=R(60,AW-60),y=R(70,AH-40);g.fillStyle='rgba(20,20,30,.45)';g.beginPath();g.arc(x,y,R(14,26),0,7);g.fill();g.strokeStyle='rgba(240,230,120,.6)';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+R(-20,20),y+R(-20,20));g.lineTo(x+R(-30,30),y+R(-30,30));g.stroke()}
  [[50,100],[750,110],[60,480],[740,470]].map(AKP).forEach(([x,y])=>{g.fillStyle='#4a5058';g.beginPath();g.moveTo(x-30,y+30);g.lineTo(x,y-30);g.lineTo(x+30,y+30);g.fill();g.fillStyle='#e8eef4';g.beginPath();g.moveTo(x-10,y-10);g.lineTo(x,y-30);g.lineTo(x+10,y-10);g.fill()})}),
 /* The Dragon's Lair: scorched rock, lava cracks and a hoard of gold */
 ()=>mkBg('#3a1e18','#42221a','#140806',g=>{for(let i=0;i<AKN(18);i++){g.strokeStyle='#e8601a';g.lineWidth=3;g.beginPath();let x=R(0,AW),y=R(40,AH);g.moveTo(x,y);for(let k=0;k<4;k++){x+=R(-40,40);y+=R(-30,30);g.lineTo(x,y)}g.stroke();g.strokeStyle='rgba(255,200,80,.6)';g.lineWidth=1;g.stroke()}
  [[100,110],[700,480]].map(AKP).forEach(([x,y])=>{for(let i=0;i<AKN(90);i++){const a=Math.random()*7,r=Math.sqrt(Math.random())*55;g.fillStyle=Math.random()<.7?'#e8c040':'#fff0a0';g.fillRect(x+Math.cos(a)*r,y+Math.sin(a)*r*.6,4,3)}});
  for(let i=0;i<AKN(10);i++){g.fillStyle='#e8e0cc';g.fillRect(R(40,AW-40),R(60,AH-40),14,3);g.fillRect(R(40,AW-40),R(60,AH-40),3,10)}})
].forEach((f,i)=>{let c=null;Object.defineProperty(BGS,i,{enumerable:true,get:()=>c||(c=f())})});
let MBGC=null;const MBG=()=>MBGC||(MBGC=mkBg('#3a2630','#33212a','#1a0c14',g=>{
 g.strokeStyle='#5a3040';g.lineWidth=3;g.beginPath();g.ellipse(AW/2,AH/2+10,300*AK,190*AK,0,0,7);g.stroke();g.beginPath();g.ellipse(AW/2,AH/2+10,180*AK,110*AK,0,0,7);g.stroke();
 for(let i=0;i<AKN(40);i++){g.fillStyle='#2a1820';g.fillRect(R(0,AW),R(40,AH),R(8,30),2)}
 [[60,90],[740,90],[60,500],[740,500]].map(AKP).forEach(([x,y])=>{g.fillStyle='#4a4048';g.fillRect(x-12,y-6,24,26);g.fillStyle='#e8601a';g.beginPath();g.arc(x,y-8,10,0,7);g.fill();g.fillStyle='#ffc040';g.beginPath();g.arc(x,y-10,5,0,7);g.fill()});
 for(let x=150;x<AW-100;x+=125){g.fillStyle='#8a1a2a';g.fillRect(x,30,26,40);g.beginPath();g.moveTo(x,70);g.lineTo(x+13,80);g.lineTo(x+26,70);g.fill();g.fillStyle='#e8c040';g.fillRect(x+10,42,6,6)}
}));
let WNAME=null; /* out in the wilds, the title at the top names the region, not the area you came from */
function tx(s,x,y,col,sz,al){if(TXHIDE)return;if(WNAME&&y===20&&(sz||14)===14&&al==='center'&&col==='#f8e0a0'){s=WNAME;x=W/2}if(SET.kb.use&&typeof s==='string'&&s.indexOf('[E]')>=0)s=s.split('[E]').join('['+kName(SET.kb.use)+']');if(!col||col==='#ff0')col='#ffd860';ctx.font='bold '+(sz||14)+'px "Courier New",monospace';ctx.textAlign=al||'left';if(!TXF){ctx.fillStyle='#000';ctx.fillText(s,x+1.5,y+1.5)}ctx.fillStyle=col||'#ff0';ctx.fillText(s,x,y)}
var TXF=0; /* 1: text without its black shadow (dark ink on parchment: the Beginner's Guide, the brewer's journal) */
/* ---- UI theme: dark wood, stone insets, gold trim ---- */
const UI={};
(function(){
 const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 const wood=(w,h,base,pw)=>{const c=mk(w,h),g=c.getContext('2d');g.fillStyle=base;g.fillRect(0,0,w,h);
  for(let x=0;x<w;x+=pw){g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x,0,1,h);g.fillStyle='rgba(255,220,160,.05)';g.fillRect(x+1,0,1,h);
   for(let i=0;i<h/5;i++){g.fillStyle=Math.random()<.5?'rgba(0,0,0,.09)':'rgba(255,220,160,.04)';g.fillRect(x+2+Math.random()*(pw-4),Math.random()*h,1,8+Math.random()*30)}
   for(let k=0;k<h/180;k++){const ky=Math.random()*h;g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(x+pw/2,ky,2.5,5,0,0,7);g.fill()}}
  return c};
 UI.panel=wood(200,H,'#33251a',25);
 UI.shop=wood(W,H,'#271b10',40);
 const g=UI.shop.getContext('2d'),vg=g.createRadialGradient(W/2,H/2,H*.3,W/2,H/2,W*.65);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=vg;g.fillRect(-VX,0,VWD(),H);
})();
/* lighten (+) or darken (-) a #rgb / #rrggbb colour */
function shade(c,a){if(c[0]==='r'){const m=c.match(/\d+/g);c='#'+((1<<24)|(m[0]<<16)|(m[1]<<8)|(+m[2])).toString(16).slice(1)} /* shade of a shade */
 if(c.length===4)c='#'+c[1]+c[1]+c[2]+c[2]+c[3]+c[3];const n=parseInt(c.slice(1),16),f=v=>Math.max(0,Math.min(255,v+a));return 'rgb('+f(n>>16)+','+f((n>>8)&255)+','+f(n&255)+')'}
/* gold-trimmed frame around a box */
function frame(x,y,w,h,hl){ctx.strokeStyle='#120a04';ctx.lineWidth=2;ctx.strokeRect(x,y,w,h);ctx.strokeStyle=hl?'#ffd860':'#a8843c';ctx.lineWidth=1;ctx.strokeRect(x+1.5,y+1.5,w-3,h-3);ctx.strokeStyle='rgba(0,0,0,.5)';ctx.strokeRect(x+2.5,y+2.5,w-5,h-5)}
function studs(x,y,w,h){ctx.fillStyle='#d8b060';for(const [cx,cy] of [[x+5,y+5],[x+w-5,y+5],[x+5,y+h-5],[x+w-5,y+h-5]]){ctx.fillRect(cx-1.5,cy-1.5,3,3);ctx.fillStyle='#fff0b0';ctx.fillRect(cx-1.5,cy-1.5,1,1);ctx.fillStyle='#d8b060'}}
/* sunken stone-dark box for rows and slots */
function inset(x,y,w,h,col){if(SHON&&y<H-60)SHM=Math.max(SHM,y+h);ctx.fillStyle=col||'#1c140c';ctx.fillRect(x,y,w,h);ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(x,y,w,2);ctx.fillRect(x,y,2,h);ctx.fillStyle='rgba(255,220,160,.07)';ctx.fillRect(x,y+h-1,w,1);ctx.fillRect(x+w-1,y,1,h)}
/* tx, with the font made smaller (to 6 px at least) when the text is wider than mw */
function txFit(s,x,y,col,sz,al,mw){sz=sz||14;ctx.font='bold '+sz+'px "Courier New",monospace';const w=ctx.measureText(s).width;tx(s,x,y,col,w>mw?Math.max(6,Math.floor(sz*mw/w)):sz,al)}
function btn(x,y,w,h,l,fn,col,off){if(SHON&&y<H-60)SHM=Math.max(SHM,y+h); /* a shop page's height, for its scrolling (shScroll) */
 const hov=!off&&inR(x,y,w,h),fs=h<24?11:13,base=off?'#2c2a28':col||'#5a3e22';
 const gr=ctx.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,shade(base,hov?45:22));gr.addColorStop(1,shade(base,hov?5:-18));
 ctx.fillStyle=gr;ctx.fillRect(x,y,w,h);ctx.fillStyle='rgba(255,240,200,.14)';ctx.fillRect(x+3,y+3,w-6,1);
 ctx.strokeStyle='#120a04';ctx.lineWidth=2;ctx.strokeRect(x,y,w,h);ctx.strokeStyle=off?'#46423c':hov?'#ffe080':'#a8843c';ctx.lineWidth=1;ctx.strokeRect(x+1.5,y+1.5,w-3,h-3);
 tx(l,x+w/2,y+h/2+fs*.36,off?'#8a8478':hov?'#fff2c0':'#f8d860',fs,'center');
 if(!off)BT.push({x,y,w,h,fn});
}
function card(x,y,w,h,hl,dim){if(SHON)SHM=Math.max(SHM,y+h);
 const gr=ctx.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,dim?'#2c2a28':hl?'#5e4628':'#3e2e1c');gr.addColorStop(1,dim?'#1e1d1c':hl?'#44321c':'#2a1e12');
 ctx.fillStyle=gr;ctx.fillRect(x,y,w,h);frame(x,y,w,h,hl);if(!dim)studs(x,y,w,h);
}
