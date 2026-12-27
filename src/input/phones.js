/* ================= phones (it2, 2026-12-08: 1a 2a 3a 4a) =================
   Touch controls on top of the mouse and keys (desktop is unchanged; none of this shows until the screen is touched):
   a thumb joystick (bottom left, wherever your thumb lands), an Attack button that aims at the nearest foe by itself
   (tap a foe to pick it instead), buttons for the keys, a tap = a left click, press and hold = a right click,
   two fingers pinch to zoom and drag sideways to turn the camera. Sideways only: upright shows a "turn your phone" note.
   Drawing and input only: what you do still goes out as the same orders as keys and mouse */
/* the big panel (it2: 2a): a PANEL button slides the side panel in at 1.6x over the right of the game, so it can be read and tapped;
   slide a finger up and down on it to see the rest. Taps on it go to the panel's own buttons (bpPt turns its spots back) */
const BPK=1.6;let BIGP=null,TNP=false; /* TNP: the side panel is hidden (phones, in the game); the big panel then slides over the play area */ /* {oy: scrolled down (panel pixels), sl: 0..1 how far in} */
const bpX0=()=>FW-200*BPK*(BIGP?BIGP.sl:0),bpIn=(x,y)=>!!BIGP&&x>=bpX0(),bpPt=(x,y)=>[W+(x-bpX0())/BPK,y/BPK+BIGP.oy];
function tClient(x,y){const r=cv.getBoundingClientRect();return [r.left+cv.clientLeft+(x+VX)*(cv.clientWidth||FW)/FW,r.top+cv.clientTop+y*(cv.clientHeight||H)/H]}
let TAJ=null,TAL=null,TLE=false,TLD=null; /* TAL: the last aim (world); TLE: moving the phone buttons (Options), TLD: the one being dragged */ /* it2: ATTACK is an aiming stick too: drag from it to aim that way; held still, it aims at the target by itself */
let TOUCH=false,JOY=null,TATK=false,TGT=null,TPN=null,TCH={},TLP=null;
const tKey=(k,up)=>dispatchEvent(new KeyboardEvent(up?'keyup':'keydown',{key:k}));
const tMouse=(ty,x,y,b)=>cv.dispatchEvent(new MouseEvent(ty,{clientX:x,clientY:y,button:b,bubbles:true}));
const tWorld=()=>state==='play'||(state==='town'&&!!P&&w3z(P.zn)&&!TRD)||(state==='house'&&!BUILD)||(state==='intro'&&!!IN&&!IN.cut);
function tFoes(){if(!P)return [];if(state==='play')return E.filter(e=>!e.dead&&!(e.intro>0));if(state==='town'&&hunting())return A.filter(a=>a.z===P.zn&&!(a.dead>0)&&ANI[a.t]);return []}
function tTarget(){const L=tFoes();if(TGT&&L.includes(TGT)&&Math.hypot(TGT.x-P.x,TGT.y-P.y)<520)return TGT;TGT=null;let b=null,bd=420;
 for(const e of L){const d=Math.hypot(e.x-P.x,e.y-P.y),m=state==='play'||ANI[e.t].mon||ANI[e.t].b==='agg'?0:120;if(d+m<bd){bd=d+m;b=e}}return b} /* monsters before animals */
function tScr(x,y){if(state==='town'){const o=WO[P.zn]||[0,0];return w2s(o[0]+x,o[1]+y)}return w2s(x,y)}
/* the buttons on the play area, in canvas pixels: [label, x, y, radius, key or fn, show?] */
/* the phone buttons: where they sit by default (from the bottom right), and where the player has moved them (SET.tl: name -> [x, y] as parts
   of the screen's width and height). it2: "a layout option in the settings where people can place the buttons where they want" */
const TDEF={ATTACK:[-78,-86,46,'atk'],SPEC:[-158,-48,26,' '],EAT:[-170,-118,24,'f'],PRAY:[-122,-170,24,'q'],DRINK:[-46,-178,24,'e'],USE:[-70,-80,34,'e'],
 MAP:[-34,-236,20,()=>{MAPBIG=!MAPBIG}],PANEL:[-34,-286,20,()=>{BIGP={oy:0,sl:0}}],FULL:[-34,-336,20,()=>tFull()]};
const canFull=()=>{try{return !!document.fullscreenEnabled&&!document.fullscreenElement}catch(e){return false}}; /* FULL shows until the game is full screen */
function tB(n){const d=TDEF[n],c=SET.tl&&SET.tl[n];return [n,c?c[0]*FW:FW+d[0],c?c[1]*H:H+d[1],d[2],d[3]]}
function tButtons(all){if(all)return Object.keys(TDEF).map(tB);const fight=state==='play'||(state==='town'&&hunting()),L=[];if(state==='intro'&&(!IN||IN.cut))return L;
 if(!BIGP&&!OPT&&!MAPBIG&&state!=='title'&&state!=='make'){L.push(tB('PANEL'));if(canFull())L.push(tB('FULL'))}if(!tWorld()||BIGP)return L;
 if(fight)L.push(tB('ATTACK'),tB('SPEC'),tB('EAT'),tB('PRAY'),tB('DRINK'));else L.push(tB('USE'));
 if(state==='intro')L.push(tB('ATTACK'),tB('SPEC'),tB('EAT'),tB('PRAY'));if(state==='town')L.push(tB('MAP'));return L}
const tPanelBtn=()=>BIGP?null:tB('PANEL');
/* moving the buttons: every button shows; drag one to move it; DONE and RESET at the top */
const TLB=()=>[[FW/2-130,14,120,34,'DONE',()=>{TLE=false;saveSettings()}],[FW/2+10,14,120,34,'RESET',()=>{SET.tl={};saveSettings()}]];
function tLayoutStart(t,x,y){const b=TLB().find(b=>x>=b[0]&&x<=b[0]+b[2]&&y>=b[1]&&y<=b[1]+b[3]);if(b){b[5]();return}
 const q=tButtons(true).find(b=>Math.hypot(x-b[1],y-b[2])<b[3]+8);if(q)TLD={id:t.identifier,n:q[0],dx:q[1]-x,dy:q[2]-y}}
function tLayoutMove(t,x,y){if(!TLD||TLD.id!==t.identifier)return;const r=TDEF[TLD.n][2];if(!SET.tl||typeof SET.tl!=='object')SET.tl={};
 SET.tl[TLD.n]=[cl(x+TLD.dx,r,FW-r)/FW,cl(y+TLD.dy,r,H-r)/H]}
function drawLayout(){ctx.fillStyle='rgba(10,8,6,.55)';ctx.fillRect(0,0,FW,H);tx('Drag the buttons where you want them. The joystick appears wherever your left thumb lands.',FW/2,70,'#ffd84a',13,'center');
 for(const b of TLB()){ctx.fillStyle=b[4]==='DONE'?'#3a5a30':'#5a2a2a';ctx.fillRect(b[0],b[1],b[2],b[3]);ctx.strokeStyle='#e8c070';ctx.lineWidth=2;ctx.strokeRect(b[0],b[1],b[2],b[3]);tx(b[4],b[0]+b[2]/2,b[1]+22,'#fff3d0',13,'center')}
 for(const b of tButtons(true)){const on=TLD&&TLD.n===b[0];ctx.fillStyle=on?'rgba(255,200,90,.6)':'rgba(30,22,14,.7)';ctx.strokeStyle='#e8c070';ctx.lineWidth=2;ctx.beginPath();ctx.arc(b[1],b[2],b[3],0,7);ctx.fill();ctx.stroke();tx(b[0],b[1],b[2]+4,'#fff3d0',b[3]>40?14:10,'center')}}
function tCanvas(t){const r=cv.getBoundingClientRect();return [(t.clientX-r.left-cv.clientLeft)*FW/(cv.clientWidth||FW),(t.clientY-r.top-cv.clientTop)*H/(cv.clientHeight||H)]}
cv.addEventListener('touchstart',e=>{e.preventDefault();if(!TOUCH){TOUCH=true;document.body.classList.add('touch');tFull();setTimeout(()=>{try{fitCanvas()}catch(e){}},50)}audioOn();
 for(const t of e.changedTouches){const [x,y]=tCanvas(t);if(TLE){TCH[t.identifier]={x0:t.clientX,y0:t.clientY,x:t.clientX,y:t.clientY,lay:1};tLayoutStart(t,x,y);continue}TCH[t.identifier]={x0:t.clientX,y0:t.clientY,x:t.clientX,y:t.clientY,t0:performance.now()};
  const n=Object.keys(TCH).length;
  if(n===2&&!JOY&&tWorld()){const [a,b]=Object.values(TCH);BMDG=null;if(!a.dn)a.m=0;if(!b.dn)b.m=0; /* fingers that pinched aren't a tap (it closed the map) */TPN={d:Math.hypot(a.x-b.x,a.y-b.y),mx:(a.x+b.x)/2,z:ZMT};TLP=null;continue}
  if(BIGP){if(bpIn(x,y)){TCH[t.identifier].bp=1;TCH[t.identifier].m=1;TLP={id:t.identifier,at:performance.now()+450,x:t.clientX,y:t.clientY};continue}BIGP=null;if(menu&&menu.pn)menu=null;TCH[t.identifier].gone=1;continue}
  const bt=tButtons().find(b=>Math.hypot(x-b[1],y-b[2])<b[3]+8);
  if(bt){TCH[t.identifier].b=bt;if(bt[4]==='atk'){TATK=true;down=true;TAJ={id:t.identifier,cx:bt[1],cy:bt[2],x:0,y:0}}else if(typeof bt[4]==='function')bt[4]();else tKey(bt[4]);continue}
  if(tWorld()&&!JOY&&x<FW*.4&&y>H*.38&&!BT.some(b=>x-VX>=b.x&&x-VX<=b.x+b.w&&y>=b.y&&y<=b.y+b.h)&&!menu){JOY={id:t.identifier,cx:x,cy:y,x:0,y:0};continue}
  if(state==='play'&&!BT.some(b=>x-VX>=b.x&&x-VX<=b.x+b.w&&y>=b.y&&y<=b.y+b.h)&&!menu){TCH[t.identifier].gone=1;continue} /* it2: in a fight you aim only with the ATTACK stick, so a tap on the ground does nothing */
  TCH[t.identifier].m=1;TLP={id:t.identifier,at:performance.now()+450,x:t.clientX,y:t.clientY};}
},{passive:false});
cv.addEventListener('touchmove',e=>{e.preventDefault();
 for(const t of e.changedTouches){const p=TCH[t.identifier];if(!p)continue;p.x=t.clientX;p.y=t.clientY;if(p.lay){const [x,y]=tCanvas(t);tLayoutMove(t,x,y);continue}
  if(TLP&&TLP.id===t.identifier&&Math.hypot(p.x-p.x0,p.y-p.y0)>12)TLP=null;
  if(p.bp&&BIGP){if(Math.abs(p.y-p.y0)>12)p.scr=1;if(p.scr){const k=H/(cv.clientHeight||H);BIGP.oy=cl(BIGP.oy-(p.y-(p.ly==null?p.y0:p.ly))*k/BPK,0,H-H/BPK)}p.ly=p.y;continue}
  if(TAJ&&TAJ.id===t.identifier){const [x,y]=tCanvas(t),dx=x-TAJ.cx,dy=y-TAJ.cy,l=Math.hypot(dx,dy);TAJ.x=l>14?dx/Math.max(l,46):0;TAJ.y=l>14?dy/Math.max(l,46):0;continue}
  if(JOY&&JOY.id===t.identifier){const [x,y]=tCanvas(t),dx=x-JOY.cx,dy=y-JOY.cy,l=Math.hypot(dx,dy),R=56;JOY.x=l>10?dx/Math.max(l,R):0;JOY.y=l>10?dy/Math.max(l,R):0;if(l>R*1.6){JOY.cx=x-dx/l*R*1.6;JOY.cy=y-dy/l*R*1.6}}
  else if(p.m&&!TPN){const [x,y]=tCanvas(t);mx=x-VX;my=y;if(BMDG)mapDragTo();if(p.dn){if(DRAG&&!DRAG.on&&Math.abs(mx-DRAG.x)+Math.abs(my-DRAG.y)>6)DRAG.on=true;if(BUILD&&BUILD.drag)buildMove()}}}
 if(TPN){const v=Object.values(TCH);if(v.length>=2){const [a,b]=v,d=Math.hypot(a.x-b.x,a.y-b.y),m=(a.x+b.x)/2;if(MAPBIG&&state==='town'){const [px,py]=tCanvas({clientX:m,clientY:(a.y+b.y)/2});mapZoomAt(d/Math.max(20,TPN.d),px-VX,py);TPN.d=d;return}ZMT=Math.max(ZMINP(),Math.min(ZMAX,TPN.z*d/Math.max(20,TPN.d)));
  CAMT=((CAMT+(m-TPN.mx)*.01+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;TPN.mx=m}}
},{passive:false});
function tEnd(e){e.preventDefault();
 for(const t of e.changedTouches){const p=TCH[t.identifier];delete TCH[t.identifier];if(!p)continue;if(p.lay){if(TLD&&TLD.id===t.identifier){TLD=null;saveSettings()}continue}
  if(JOY&&JOY.id===t.identifier){JOY=null;continue}
  if(p.b){if(p.b[4]==='atk'){TATK=false;down=false;TAJ=null}else if(typeof p.b[4]!=='function')tKey(p.b[4],true);continue}
  if(TLP&&TLP.id===t.identifier)TLP=null;
  if(p.bp){if(!p.scr&&!p.rc&&BIGP){const [cx,cy]=tCanvas({clientX:p.x0,clientY:p.y0}),[px,py]=bpPt(cx,cy),[ux,uy]=tClient(px,py);PTAP=true;try{tMouse('mousedown',ux,uy,0);tMouse('mouseup',ux,uy,0)}finally{PTAP=false}}continue}
  if(p.gone)continue;
  if(p.m&&!TPN&&!p.rc){if(!p.dn)tMouse('mousedown',p.x,p.y,0);tMouse('mouseup',p.x,p.y,0);tKeyboard()}} /* still in the tap: phones only open the keyboard then */
 if(Object.keys(TCH).length<2)TPN=null}
cv.addEventListener('touchend',tEnd,{passive:false});cv.addEventListener('touchcancel',tEnd,{passive:false});
/* a held finger: a drag in the bag or build mode starts as a mouse press; held still for a moment, it's a right click */
/* typing on a phone (a name, a room code): a hidden text box brings up the phone's keyboard, and each letter goes in as a key press */
let TKB=null;
function tKeyboard(){const want=nameEdit||codeEdit||netNameEdit||devEdit||mkEdit||!!mwTy;
 if(want&&!TKB){TKB=document.createElement('input');TKB.setAttribute('autocapitalize','off');TKB.setAttribute('autocomplete','off');TKB.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;font-size:16px';document.body.appendChild(TKB);
  TKB.addEventListener('input',e=>{const v=TKB.value;TKB.value='';if(e.inputType==='deleteContentBackward')tKey('Backspace');else for(const ch of v)tKey(ch)});
  TKB.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'||e.key==='Backspace'&&!TKB.value){e.preventDefault();tKey(e.key)}});TKB.addEventListener('keyup',e=>e.stopPropagation());TKB.focus()}
 else if(!want&&TKB){TKB.blur();TKB.remove();TKB=null}}
function touchTick(){if(!TOUCH)return;tKeyboard();
 if(BIGP)BIGP.sl=Math.min(1,BIGP.sl+.2);
 for(const id in TCH){const p=TCH[id];if(p.m&&!p.bp&&!p.dn&&!p.rc&&!TPN&&Math.hypot(p.x-p.x0,p.y-p.y0)>12){p.dn=1;tMouse('mousedown',p.x0,p.y0,0)}}
 if(TLP&&performance.now()>TLP.at){const p=TCH[TLP.id];if(p&&!p.dn&&!p.scr){p.rc=1;let [ux,uy]=[TLP.x,TLP.y];if(p.bp&&BIGP){const [cx,cy]=tCanvas({clientX:ux,clientY:uy});[ux,uy]=tClient(...bpPt(cx,cy))}PTAP=!!p.bp;try{tMouse('mousedown',ux,uy,2);tMouse('mouseup',ux,uy,2)}finally{PTAP=false}if(navigator.vibrate)try{navigator.vibrate(15)}catch(e){}}TLP=null}}
/* it2: no address bar: the first touch asks the browser for full screen (and sideways); browsers that can't just carry on */
function tFull(){try{const d=document.documentElement;if(document.fullscreenElement||!d.requestFullscreen)return;d.requestFullscreen({navigationUI:'hide'}).then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}catch(e){}}
function drawTouch(){if(!TOUCH){BIGP=null;return}const ST=()=>ctx.rawST(SCL,0,0,SCL,0,0);
 {const np=['town','intro','play','house','shop','stor','ward','dead','won'].includes(state);if(np!==TNP){TNP=np;document.body.classList.toggle('nopanel',np);BIGP=null}}
 ST();
 if(BIGP&&(state==='title'||state==='make'||OPT))BIGP=null;
 if(BIGP){const x0=bpX0();ctx.save();ctx.imageSmoothingEnabled=true;ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(0,0,x0,H);
  ctx.drawImage(TNP&&PCV?PCV:cv,W*SCL,BIGP.oy*SCL,200*SCL,(H/BPK)*SCL,x0,0,200*BPK,H);ctx.fillStyle='#3a2a18';ctx.fillRect(x0-4,0,4,H);
  ctx.fillStyle='rgba(255,220,140,.5)';ctx.fillRect(x0+200*BPK-5,BIGP.oy,4,H/BPK); /* where you are in the panel */
  ctx.fillStyle='rgba(30,22,14,.8)';ctx.beginPath();ctx.arc(x0-26,H/2,20,0,7);ctx.fill();ctx.strokeStyle='#e8c070';ctx.lineWidth=2;ctx.stroke();tx('>',x0-26,H/2+6,'#fff3d0',16,'center');ctx.restore()}
 if(innerHeight>innerWidth*1.05){ctx.fillStyle='rgba(10,8,6,.94)';ctx.fillRect(0,0,FW,H);tx('Turn your phone sideways',FW/2,H/2-10,'#ffd84a',26,'center');tx('Goblin Fields plays in landscape.',FW/2,H/2+24,'#e8dcc0',16,'center');return}
 if(TLE){if(state==='title'||state==='make')TLE=false;else{drawLayout();return}}
 ctx.save();ctx.globalAlpha=.85;
 if(JOY){ctx.fillStyle='rgba(20,14,8,.35)';ctx.strokeStyle='rgba(255,220,140,.5)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(JOY.cx,JOY.cy,56,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(255,220,140,.6)';ctx.beginPath();ctx.arc(JOY.cx+JOY.x*56,JOY.cy+JOY.y*56,24,0,7);ctx.fill()}
 else if(tWorld()){ctx.globalAlpha=.35;ctx.strokeStyle='#ffdc8c';ctx.lineWidth=2;ctx.beginPath();ctx.arc(110,H-110,56,0,7);ctx.stroke();ctx.globalAlpha=.85}
 for(const b of tButtons()){const on=Object.values(TCH).some(p=>p.b&&p.b[0]===b[0]),atk=b[4]==='atk';
  ctx.fillStyle=on?'rgba(255,200,90,.55)':atk?'rgba(120,30,20,.55)':'rgba(30,22,14,.55)';ctx.strokeStyle=atk?'#ffb070':'#e8c070';ctx.lineWidth=2;ctx.beginPath();ctx.arc(b[1],b[2],b[3],0,7);ctx.fill();ctx.stroke();
  if(atk&&TAJ&&(TAJ.x||TAJ.y)){ctx.fillStyle='rgba(255,220,140,.75)';ctx.beginPath();ctx.arc(b[1]+TAJ.x*b[3],b[2]+TAJ.y*b[3],18,0,7);ctx.fill()}
  tx(b[0],b[1],b[2]+4,'#fff3d0',atk?14:10,'center')}

 ctx.restore()}
