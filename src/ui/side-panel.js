/* ================= side panel: combat style buttons + tabs ================= */
const SKH={fish:'Gain XP by fishing at the lake (a fishing rod in your bag, press E by the ripples)',cook:'Gain XP by cooking raw meat on a fire (the campfire in the garrison or by the lake, or light one from logs)',wc:'Gain XP by chopping trees at the Lakeside and in the North woods (press E by a tree)',hunt:'Gain XP by catching animals in traps (Tobias at the Lakeside sells them)',melee:'Gain XP by hitting foes with melee',ranged:'Gain XP by hitting foes with ranged',magic:'Gain XP by hitting foes with magic',hp:'Gain XP by dealing any damage',pray:'Gain XP by picking up bones',slay:'Gain XP from Sir Aldric\'s tasks',summ:'Gain XP by summoning followers and from the damage they deal'};
function slot(x,y,s,id,fn,rc,hl,iv){let sn=0;if(id&&String(id).includes('*')){sn=sq(id);id=sid(id)}
 const hov=inR(x,y,s,s);if(iv!=null&&DRAG&&DRAG.on&&DRAG.i===iv)id=null;
 inset(x,y,s,s,hl?'#4a3620':hov?'#33261a':'#1c140c');
 ctx.strokeStyle=hov?'#ffd860':hl?'#c8a050':'#3e2e1c';ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,s-1,s-1);
 if(id){drawIcon(id,x,y,s);if(id[0]==='s'&&SACK[id.slice(2)]){const t=String(skN(G,id.slice(2)));ctx.font='bold 10px "Courier New",monospace';ctx.textAlign='right';ctx.fillStyle='#000';ctx.fillText(t,x+s-2,y+s-3);ctx.fillStyle='#9fe8ff';ctx.fillText(t,x+s-3,y+s-4);ctx.textAlign='left'}if((sn||qty(id))>1){const t=String(sn||qty(id));ctx.font='bold 11px "Courier New",monospace';ctx.textAlign='left';ctx.fillStyle='#000';ctx.fillText(t,x+4,y+13);ctx.fillStyle='#ffe060';ctx.fillText(t,x+3,y+12)}if(hov)tip=iTip(id).concat((sn||qty(id))>1&&id[0]!=='b'?['x'+(sn||qty(id))+' in this stack']:[])}
 if(!rc&&id&&state!=='shop'&&insL(id).length){const q=id;rc=()=>inspect(q)} /* worn gear: right-click to inspect */
 BT.push({x,y,w:s,h:s,fn:fn||(()=>{}),rc,iv,iid:id&&insL(id).length?id:null});
}
/* the options menu (.bond567 and it2, 2026-12-06): settings, controls and the version. The game doesn't pause, also in solo */
const GF_DATE='2026-12-28'; /* the release this page is from: change it with GF_SIM */
const GF_PT=0,GF_VER=()=>GF_SIM+(GF_PT?'.'+GF_PT:''); /* it2: a release that keeps GF_SIM shows 76.1, 76.2...: add 1 to GF_PT; set it back to 0 when GF_SIM goes up */
let OPT=0,OPTT='set';
/* changeable keys (it2): SET.kb[action] is the key it's on (only when changed). A pressed key is turned into its action's
   default key before anything reads it, so the rest of the game still checks 'e', 'f', 'w' ... Arrows always walk; Esc stays Esc */
const KACT=[['up','w','Walk up'],['left','a','Walk left'],['down','s','Walk down'],['right','d','Walk right'],['s1','1','Melee style'],['s2','2','Ranged style'],['s3','3','Magic style'],['spec',' ','Special attack'],
 ['eat','f','Eat'],['use','e','Use / talk'],['pray','q','Prayer on/off'],['summ','4','Summon'],['emote','t','Emotes'],['mute','m','Sound on/off'],['join','j','Join team'],['r','r','Turn / retry'],['rotl','z','Turn camera left'],['rotr','x','Turn camera right'],['cam','c','Reset camera'],['map','n','World map'],['horse','h','Whistle for horse'],['ency','i','Encyclopedia']]; /* it2 (2026-12-22, item 32) */ /* it2 (2026-12-22): the horse's key, changeable like the rest */ /* it2 (2026-12-11): a key for the big map */
/* it2: C (or the Options button) puts the camera back: facing as at the start, normal zoom and tilt */
function camReset(){CAMT=0;ZMT=2;setPit(36);note('Camera reset  ['+kName(kOf('cam'))+']',1.5)}
const kOf=a=>SET.kb[a]||KACT.find(q=>q[0]===a)[1];
function kMap(k){const a=KACT.find(q=>kOf(q[0])===k);if(a)return a[1];return KACT.some(q=>q[1]===k)?'':k} /* a default key that's been moved does nothing */
const kName=k=>k===' '?'Space':k.length===1?k.toUpperCase():k[0].toUpperCase()+k.slice(1);
let KWAIT=null; /* the action waiting for its new key */
function kSet(a,k){const old=kOf(a),o=KACT.find(q=>q[0]!==a&&kOf(q[0])===k);const kb=Object.assign({},SET.kb);if(o)kb[o[0]]=old;kb[a]=k; /* taken: they swap */
 for(const q of KACT)if(kb[q[0]]===q[1])delete kb[q[0]];SET.kb=kb;saveSettings()}
/* the crosshair (it2, 2026-12-06): drawn by the game over the play area (the mouse pointer is hidden there), in Options > Crosshair */
const CHS=['Cross','Dot','Circle','Gap + dot','X'],CHZ=['Small','Medium','Large'];
const chCol=()=>'hsl('+(SET.chh|0)+',100%,'+(SET.chl==null?100:SET.chl)+'%)',chDark=()=>(SET.chl==null?100:SET.chl)<35; /* any colour: hue and lightness sliders */
let MIN=false,CHDR=0;
function crossAt(x,y,s,c,z){const k=[.7,1,1.4][z],o=chDark()?'rgba(255,255,255,.7)':'rgba(0,0,0,.75)',L=8*k,G_=4*k;
 const seg=(a,b,d,e)=>{for(const [col,w] of [[o,4],[c,2]]){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(d,e);ctx.stroke()}};
 const dot=r=>{ctx.fillStyle=o;ctx.beginPath();ctx.arc(x,y,r+1.2,0,7);ctx.fill();ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()};
 ctx.lineCap='square';
 if(s===0){seg(x-L,y,x+L,y);seg(x,y-L,x,y+L)}
 else if(s===1)dot(2.5*k);
 else if(s===2){for(const [col,w] of [[o,4],[c,2]]){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.arc(x,y,7*k,0,7);ctx.stroke()}dot(1)}
 else if(s===3){seg(x-L-G_,y,x-G_,y);seg(x+G_,y,x+L+G_,y);seg(x,y-L-G_,x,y-G_);seg(x,y+G_,x,y+L+G_);dot(1.3)}
 else{seg(x-L*.75,y-L*.75,x+L*.75,y+L*.75);seg(x-L*.75,y+L*.75,x+L*.75,y-L*.75)}
 ctx.lineCap='butt'}
function drawCross(){const over=MIN&&mx>=0&&mx<W&&my>=0&&my<H;cv.style.cursor=over?'none':'default';if(over)crossAt(mx,my,SET.chs|0,chCol(),SET.chz|0)}
function drawOpts(){BT=[];tip=null;ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(-VX,0,VWD(),H);const x=W/2-290,y=40,w=580,h=470;card(x,y,w,h);
 tx('OPTIONS',W/2,y+30,'#ffd860',20,'center');suggestBtn(x+w-140,y+10); /* it2: the Suggest button lives here now */
 [['set','Settings'],['ctl','Controls'],['ch','Crosshair'],['vil','Villagers'],['news','What\'s new'],['ver','Version']].forEach(([k,l],i)=>btn(x+17+i*92,y+44,87,32,l,()=>{OPTT=k},OPTT===k?'#6a5028':null));
 const L=x+50,y0=y+110;
 if(OPTT==='set'){const lab=(yy,l,sub,r)=>{txFit(l,L,yy+18,'#fff',13,'left',r-L-8);if(sub)txFit(sub,L,yy+33,'#999',9,'left',r-L-8)}; /* labels stop short of their buttons (it2, 2026-12-21) */
  const row=(i,l,v,fn,sub)=>{const yy=y0+i*31;lab(yy,l,sub,x+w-190);btn(x+w-190,yy+2,140,29,v,fn,'#3a5a30')};
  const vrow=(i,l,on,tg,get,set,sub)=>{const yy=y0+i*31;lab(yy,l,sub,x+w-330);btn(x+w-330,yy+2,110,29,on?'On':'Off',tg,'#3a5a30');
   btn(x+w-190,yy+2,40,29,'-',()=>{set(Math.max(0,get()-.1));saveSettings()});tx(Math.round(get()*100)+'%',x+w-120,yy+21,'#ffd860',13,'center');btn(x+w-90,yy+2,40,29,'+',()=>{set(Math.min(1,get()+.1));saveSettings();sfx('coin')})};
  vrow(0,'Sound',!SET.mute,()=>{SET.mute=SET.mute?0:1;saveSettings();MUSK=''},()=>SET.vol,v=>{SET.vol=v},'M turns all sound on or off');
  vrow(1,'Music',SET.mus,()=>{SET.mus=SET.mus?0:1;saveSettings();MUSK=''},()=>SET.mvol,v=>{SET.mvol=v},'New tunes for every area, faster in a fight');
  row(2,'Screen shake',SET.shake?'On':'Off',()=>{SET.shake=SET.shake?0:1;saveSettings()},'When you are hit, and when a heavy weapon lands');
  {const yy=y0+3*31;lab(yy,'Hit numbers, XP pop-ups','Damage you do; XP you gain',x+w-330);btn(x+w-330,yy+2,130,29,'Hits: '+(SET.nums?'On':'Off'),()=>{SET.nums=SET.nums?0:1;saveSettings()},'#3a5a30');
   btn(x+w-190,yy+2,140,29,'XP: '+(SET.xpp?'On':'Off'),()=>{SET.xpp=SET.xpp?0:1;XPP=[];saveSettings()},'#3a5a30')}
  row(4,'Rollback (smooth online movement)',SET.roll?'On':'Off',()=>{SET.roll=SET.roll?0:1;PEND=[];ROLLX='';saveSettings()},'Online: you, enemies and your shots react at once (test)');
  row(5,'Team join pop-ups',SET.gopop?'On':'Off',()=>{SET.gopop=SET.gopop?0:1;saveSettings()},'Online: the box when a team heads into a dungeon (J still joins)');
  row(6,'Quick camera turning',SET.lo?'On':'Off',()=>{SET.lo=SET.lo?0:1;saveSettings()},'Less detail while the camera turns, for slower computers');
  row(7,'Detail',['Auto','High','Low'][SET.dq|0]+(SET.dq?'':DQA?' (lower)':''),()=>{SET.dq=((SET.dq|0)+1)%3;DQA=0;saveSettings()},'Auto: less detail if it stutters');
  {const yy=y0+8*31;lab(yy,'Minimap','Corner, on/off, size',x+w-452);btn(x+w-452,yy+2,116,29,MMPN[SET.mmp|0],()=>{SET.mmp=((SET.mmp|0)+1)%4;saveSettings()},'#3a5a30');btn(x+w-330,yy+2,110,29,SET.mm?'On':'Off',()=>{SET.mm=SET.mm?0:1;saveSettings()},'#3a5a30');
   btn(x+w-190,yy+2,40,29,'-',()=>{SET.mms=Math.max(.6,Math.round(((+SET.mms||1)-.2)*10)/10);saveSettings()});tx(Math.round((+SET.mms||1)*100)+'%',x+w-120,yy+21,'#ffd860',13,'center');btn(x+w-90,yy+2,40,29,'+',()=>{SET.mms=Math.min(1.6,Math.round(((+SET.mms||1)+.2)*10)/10);saveSettings()})}
  row(9,'Speech bubbles',SET.bub?'On':'Off',()=>{SET.bub=SET.bub?0:1;saveSettings()},'What the villagers say as you pass')}
 else if(OPTT==='news')drawNews(x,y+84,w);
 else if(OPTT==='ch'){
  tx('STYLE',L,y0+4,'#ffd860',12);CHS.forEach((n,i)=>{const bx=L+i*98,by=y0+12;btn(bx,by,90,74,'',()=>{SET.chs=i;saveSettings()},SET.chs===i?'#6a5028':null);crossAt(bx+45,by+30,i,chCol(),SET.chz|0);tx(n,bx+45,by+66,'#ddd',10,'center')});
  tx('COLOUR',L,y0+112,'#ffd860',12);
  {const bw=380,bx=L+60,hy=y0+118,ly=y0+146,bh=18;tx('Hue',L,hy+14,'#ddd',11);tx('Light',L,ly+14,'#ddd',11);
   const gh=ctx.createLinearGradient(bx,0,bx+bw,0);for(let i=0;i<=6;i++)gh.addColorStop(i/6,'hsl('+i*60+',100%,50%)');ctx.fillStyle=gh;ctx.fillRect(bx,hy,bw,bh);
   const gl=ctx.createLinearGradient(bx,0,bx+bw,0);gl.addColorStop(0,'#000');gl.addColorStop(.5,'hsl('+(SET.chh|0)+',100%,50%)');gl.addColorStop(1,'#fff');ctx.fillStyle=gl;ctx.fillRect(bx,ly,bw,bh);
   for(const [yy,v] of [[hy,(SET.chh|0)/359],[ly,(SET.chl==null?100:SET.chl)/100]]){const kx=bx+v*bw;ctx.fillStyle='#fff';ctx.fillRect(kx-2,yy-3,4,bh+6);ctx.strokeStyle='#000';ctx.lineWidth=1;ctx.strokeRect(kx-2.5,yy-3.5,5,bh+7)}
   const setH=()=>{SET.chh=Math.round(cl((mx-bx)/bw,0,1)*359)},setL=()=>{SET.chl=Math.round(cl((mx-bx)/bw,0,1)*100)};
   if(down&&my>=hy-4&&my<=hy+bh+4&&mx>=bx-6&&mx<=bx+bw+6){setH();CHDR=1}else if(down&&my>=ly-4&&my<=ly+bh+4&&mx>=bx-6&&mx<=bx+bw+6){setL();CHDR=1}else if(!down&&CHDR){CHDR=0;saveSettings()}
   BT.push({x:bx-6,y:hy-4,w:bw+12,h:bh+8,fn:()=>{setH();saveSettings()}});BT.push({x:bx-6,y:ly-4,w:bw+12,h:bh+8,fn:()=>{setL();saveSettings()}});
   ctx.fillStyle=chCol();ctx.fillRect(bx+bw+14,hy,46,ly+bh-hy);ctx.strokeStyle='#000';ctx.strokeRect(bx+bw+14.5,hy+.5,45,ly+bh-hy-1)}
  tx('SIZE',L,y0+184,'#ffd860',12);CHZ.forEach((n,i)=>btn(L+i*110,y0+192,100,30,n,()=>{SET.chz=i;saveSettings()},SET.chz===i?'#6a5028':null));
  inset(x+w-170,y0+180,120,60);crossAt(x+w-110,y0+210,SET.chs|0,chCol(),SET.chz|0);tx('Preview',x+w-110,y0+256,'#999',9,'center');
  tx('Shown over the play area instead of the mouse pointer.',W/2,y+h-60,'#999',10,'center')}
 else if(OPTT==='ctl'){KACT.forEach(([a,,l],i)=>{const cx=x+24+Math.floor(i/8)*182,yy=y0-16+(i%8)*27; /* 8 rows a column since the 22nd key (2026-12-22) */tx(l,cx,yy+18,'#ddd',10);
   btn(cx+108,yy,66,24,KWAIT===a?'Press a key':kName(kOf(a)),()=>{KWAIT=KWAIT===a?null:a},KWAIT===a?'#8a6a20':SET.kb[a]?'#3a5a30':null)});
  tx(KWAIT?'Press the new key (Esc cancels). A key in use swaps over.':'Click a key to change it. Arrows always walk too.',W/2,y0+232,KWAIT?'#ffd860':'#aaa',10,'center');
  tx('Mouse: hold left click to attack · right-click for options · drag to move items',W/2,y0+250,'#999',10,'center');
  btn(W/2-245,y0+262,150,26,'Reset keys',()=>{SET.kb={};KWAIT=null;saveSettings()},null,!Object.keys(SET.kb).length);btn(W/2-75,y0+262,150,26,'Reset camera',camReset);
  btn(W/2+95,y0+262,150,26,'Phone buttons',()=>{if(!TOUCH)return note('Touch the screen on a phone or tablet to move its buttons.',3);OPT=0;TLE=true},'#3a4a6a')}
 else if(OPTT==='vil'){tx('THE VILLAGER MAKER',W/2,y0+24,'#ffd860',16,'center'); /* the owner (2026-12-12): see the villager maker section */
  ['Make your own villagers: looks, clothes, outfits, what they say.','Put them where you stand, or pick a spot on the world map.','They show in your world straight away (on this computer only).','Send one to G in #development and it goes in for everyone.'].forEach((s,i)=>tx(s,W/2,y0+64+i*22,'#ddd',12,'center'));
  btn(W/2-120,y0+170,240,36,VILOK?'Open the villager maker':'Open (needs the password)',vilOpen,'#2a6a3a');
  if((SET.vil||[]).length)tx('Your villagers: '+SET.vil.length,W/2,y0+232,'#9fe8ff',11,'center')}
 else{tx('Goblin Fields',W/2,y0+30,'#fff',18,'center');tx('Version '+GF_VER()+'  ·  '+GF_DATE,W/2,y0+60,'#ffd860',14,'center');
  tx('Every change is listed in #change-log on the Goblin Dev Discord.',W/2,y0+100,'#ddd',11,'center');tx(ONLINE?'Online: everyone in your world plays version '+GF_SIM+'.':'Playing solo.',W/2,y0+122,'#9fe8ff',11,'center');tx('The game keeps going while this menu is open.',W/2,y0+150,'#aaa',10,'center');
  if(G){if(G.dev){btn(W/2-170,y0+190,160,32,'Dev screen',devOpen,'#5a3a6a');btn(W/2+10,y0+190,160,32,'Leave dev mode',devOff,'#7a2a2a')}
   else if(devEdit){inset(W/2-150,y0+186,300,34);tx('Code: '+devTxt+(Math.floor(performance.now()/400)%2?'_':''),W/2,y0+208,'#ffd860',13,'center');tx('Type the dev code, then Enter (Esc cancels)',W/2,y0+236,'#aaa',10,'center')}
   else btn(W/2-70,y0+190,140,30,'Dev mode',()=>{devEdit=true;devTxt='';devMsg=''},'#3a3a4a');
   if(devMsg)tx(devMsg,W/2,y0+256,'#f88',11,'center')}
  {const yy=y0+272;if(ONLINE&&ROOM){const n=PL.filter(p=>p&&!p.left).length;tx('Server: '+(SRV?svName(SRV):'Private · '+NET.formatCode(ROOM.code)),L,yy+20,'#9fe8ff',13);tx(n+' player'+(n>1?'s':'')+' here',L,yy+36,'#999',9)}else{tx('Server',L,yy+20,'#fff',13);tx('Not online: you are playing solo',L,yy+36,'#999',9)}}}
 if(ONLINE&&ROOM){btn(W/2-190,y+h-38,180,30,'Close (Esc)',()=>{OPT=0;KWAIT=null});btn(W/2+10,y+h-38,180,30,'Leave game',()=>{OPT=0;leaveAsk=true},'#5a2a2a')} /* it2: at the bottom by Close, on every tab */
 else{if(state==='town'&&G&&CH)btn(x+10,y+h-38,84,30,'Intro',()=>{save();inStart('',true)},'#3a4a6a');btn(W/2-190,y+h-38,180,30,'Close (Esc)',()=>{OPT=0;KWAIT=null});btn(W/2+10,y+h-38,180,30,'Leave game',()=>{OPT=0;leaveChar()},'#5a2a2a')}} /* it2: solo too, in the same spot (back to your characters) */
let PCV=null,PBT=[],PTAP=false; /* PBT: the panel's own buttons; PTAP: a tap on the big panel is being played (only they count) */
function panel(){if(!(typeof TNP!=='undefined'&&TNP))return panel0();if(!BIGP)return; /* phones: the panel is drawn into PCV for the big view */
 if(!PCV)PCV=document.createElement('canvas');const w=Math.round(CW*SCL),h=Math.round(H*SCL);if(PCV.width!==w||PCV.height!==h){PCV.width=w;PCV.height=h}
 const c0=ctx,v=VX;ctx=PCV.getContext('2d');VX=0;try{ctx.setTransform(SCL,0,0,SCL,0,0);ctx.imageSmoothingEnabled=false;ctx.clearRect(W,0,200,H);const n0=BT.length;panel0();PBT=BT.slice(n0);if(menu&&menu.pn)drawMenu()}finally{ctx=c0;VX=v}}
function panel0(){
 const x=W;
 ctx.drawImage(UI.panel,x,0);frame(x,0,200,H);studs(x,0,200,H);
 ctx.fillStyle='#1a120a';ctx.fillRect(x+50,4,100,15);ctx.strokeStyle='#a8843c';ctx.lineWidth=1;ctx.strokeRect(x+50.5,4.5,99,14);
 tx('COMBAT STYLE',x+100,15,'#ff0',11,'center');
 {const bx=x+176,by=2,h=inR(bx,by,20,18);ctx.fillStyle=OPT?'#6a5028':h?'#4a3820':'#1a120a';ctx.fillRect(bx,by,20,18);ctx.strokeStyle='#a8843c';ctx.strokeRect(bx+.5,by+.5,19,17);
  ctx.fillStyle=h||OPT?'#ffe080':'#d8b860';ctx.save();ctx.translate(bx+10,by+9);for(let k=0;k<8;k++){ctx.rotate(Math.PI/4);ctx.fillRect(-1.5,-7,3,4)}ctx.beginPath();ctx.arc(0,0,5,0,7);ctx.fill();ctx.fillStyle='#1a120a';ctx.beginPath();ctx.arc(0,0,2,0,7);ctx.fill();ctx.restore();
  BT.push({x:bx,y:by,w:20,h:18,fn:()=>{OPT=OPT?0:1}});if(h)tip=['Options, controls and version','Esc opens it too']}
 /* the encyclopedia (it2, 2026-12-22, item 32): a book with a lens, left of Options */
 {const bx=x+154,by=2,h=inR(bx,by,20,18),o=!!ENC;ctx.fillStyle=o?'#6a5028':h?'#4a3820':'#1a120a';ctx.fillRect(bx,by,20,18);ctx.strokeStyle='#a8843c';ctx.strokeRect(bx+.5,by+.5,19,17);
  ctx.fillStyle='#2a4a6a';ctx.fillRect(bx+3,by+3,11,13);ctx.fillStyle='#e8dcb8';ctx.fillRect(bx+12,by+4,2,11);ctx.fillStyle='#c8a050';ctx.fillRect(bx+5,by+6,6,1.2);ctx.fillRect(bx+5,by+9,5,1.2);
  ctx.strokeStyle=h||o?'#fff6d8':'#e8dcb8';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(bx+13,by+10,3.4,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(bx+15.4,by+12.4);ctx.lineTo(bx+18,by+15.4);ctx.stroke();ctx.lineWidth=1;
  BT.push({x:bx,y:by,w:20,h:18,fn:()=>{if(ENC)ENC=null;else encOpen()}});if(h)tip=['Encyclopedia: every item, how it is made','and what it is used for  ['+kName(kOf('ency'))+']']}
 /* it2 (2026-12-15): Orial's book, on the left, once his quest is done */
 if(tutDone()){const bx=x+4,by=2,h=inR(bx,by,20,18),o=!!BOOK;ctx.fillStyle=o?'#6a5028':h?'#4a3820':'#1a120a';ctx.fillRect(bx,by,20,18);ctx.strokeStyle='#a8843c';ctx.strokeRect(bx+.5,by+.5,19,17);
  ctx.fillStyle='#6a2a1a';ctx.fillRect(bx+2,by+4,16,11);ctx.fillStyle=h||o?'#fff6d8':'#e8dcb8';ctx.beginPath();ctx.moveTo(bx+10,by+5);ctx.quadraticCurveTo(bx+6,by+2,bx+3,by+4);ctx.lineTo(bx+3,by+13);ctx.quadraticCurveTo(bx+6,by+11,bx+10,by+14);ctx.quadraticCurveTo(bx+14,by+11,bx+17,by+13);ctx.lineTo(bx+17,by+4);ctx.quadraticCurveTo(bx+14,by+2,bx+10,by+5);ctx.fill();
  ctx.fillStyle='#8a6a3a';ctx.fillRect(bx+9.5,by+5,1,9);for(let k=0;k<3;k++){ctx.fillRect(bx+4.5,by+6+k*2,3.5,.8);ctx.fillRect(bx+12,by+6+k*2,3.5,.8)}
  BT.push({x:bx,y:by,w:20,h:18,fn:()=>{if(BOOK)BOOK=null;else bookOpen()}});if(h)tip=["Orial's Beginner's Guide",'Click to read it']}
 achBtn(x); /* the cup: achievements */
 const cs=curStyle();
 ST.forEach((s,i)=>{const bx=x+6+i*47,by=21,bw=44,bh=50,act=cs===s,hov=inR(bx,by,bw,bh);
  inset(bx,by,bw,bh,act?'#5a4228':hov?'#33261a':'#1c140c');
  ctx.fillStyle=COL[s];ctx.fillRect(bx,by,bw,4);ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(bx,by,bw,1);
  if(G.eq[s]>=0)drawIcon((gdW(s)?'v:':'')+'w:'+s+':'+G.eq[s],bx+1,by+5,22);
  tx(String(i+1),bx+bw-4,by+16,'#aaa',10,'right');
  tx(SNAME[s],bx+bw/2,by+37,act?'#ff0':'#ddd',10,'center');
  tx('max '+mh(s),bx+bw/2,by+47,'#9d9',9,'center');
  ctx.strokeStyle=act?'#ffd860':hov?'#a8843c':'#3e2e1c';ctx.lineWidth=act?2:1;ctx.strokeRect(bx+.5,by+.5,bw-1,bh-1)
  BT.push({x:bx,y:by,w:bw,h:bh,fn:()=>setStyle(s,1)});
  if(hov)tip=[SNAME[s]+': '+wName(s),'Max hit '+mh(s)+'  ('+SK[s]+' level '+G.lv[s]+')','Strong against '+SNAME[s==='melee'?'ranged':s==='ranged'?'magic':'melee']+' foes','Click or press '+(i+1)+' to use'];
 });
 {const f=FOLS[G.fsel]||FOLS[0],bx=x+6+3*47,by=21,bw=44,bh=50,ns=f.nw?G.nf.L[G.fsel-NF0]:null,lock=f.nw?!ns:sLv()<f.lv,cost=ns?nfSt(G.fsel,[ns.l].concat(ns.p)).cost:f.cost,hov=inR(bx,by,bw,bh),can=state==='play'&&!lock;
  inset(bx,by,bw,bh,hov&&can?'#33261a':'#1c140c');ctx.fillStyle='#40d0a0';ctx.fillRect(bx,by,bw,4);ctx.fillStyle='rgba(255,255,255,.3)';ctx.fillRect(bx,by,bw,1);
  ctx.fillStyle=COL[f.s];ctx.beginPath();ctx.arc(bx+13,by+16,7,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.6)';ctx.beginPath();ctx.arc(bx+11,by+14,2.5,0,7);ctx.fill();
  tx('4',bx+bw-4,by+16,'#aaa',10,'right');tx('Summon',bx+bw/2,by+37,lock?'#777':can?'#40d0a0':'#ddd',10,'center');
  tx(lock?'locked':cost+' pp',bx+bw/2,by+47,lock?'#f88':'#5ac8e8',9,'center');
  ctx.strokeStyle=hov?'#a8843c':'#3e2e1c';ctx.lineWidth=1;ctx.strokeRect(bx+.5,by+.5,bw-1,bh-1);
  BT.push({x:bx,y:by,w:bw,h:bh,fn:()=>summonKey(G.fsel)});
  if(hov)tip=['Summon: '+f.n,lock?(f.nw?'A quest from Elowen, at Moonshadow Abbey':'Unlocks at Summoning level '+f.lv):'Click or press 4 in a fight. Costs '+cost+' prayer points','Pick a different follower in the Summoning tab']}
 {const TB=[['stats','Stats'],['inv','Inv'],['gear','Gear'],['pray','Pray'],['summ','Summ'],['quest','Quest']].concat(tutDone()?[['book','Book']]:[]),tw=Math.floor(186/TB.length);if(ptab==='book'&&!tutDone())ptab='stats'; /* the Book tab: Orial's quest */
 TB.forEach(([k,l],i)=>{const bx=x+7+i*tw,by=77,bw=tw-1,bh=22,on=ptab===k,hov=inR(bx,by,bw,bh);
  const gr=ctx.createLinearGradient(0,by,0,by+bh);gr.addColorStop(0,on?'#7a5a32':hov?'#4e3a24':'#3a2a1a');gr.addColorStop(1,on?'#5a4024':hov?'#3a2a1a':'#24180e');
  ctx.fillStyle=gr;ctx.fillRect(bx,by,bw,bh);ctx.strokeStyle='#120a04';ctx.lineWidth=1;ctx.strokeRect(bx+.5,by+.5,bw-1,bh-1);ctx.strokeStyle=on?'#ffd860':'#6a5030';ctx.strokeRect(bx+1.5,by+1.5,bw-3,bh-3);
  tx(l,bx+bw/2,by+15,on?'#ff0':'#ddd',TB.length>6?8:9,'center');BT.push({x:bx,y:by,w:bw,h:bh,fn:()=>{ptab=k}})})}
 ({stats:pStats,inv:pInv,gear:pGear,pray:pPray,summ:pSumm,quest:pQuest,book:pBook})[ptab](x);
}
/* combat level (it2, 2026-12-07): all three styles count the same (the combat triangle): (Attack + Ranged + Magic) / 6, plus a quarter of Hitpoints + half Prayer
   + half Summoning. 1 for a new character, 99 with all six at 99 */
/* a dungeon's recommended combat level: a player with every style and Hitpoints at its old recommended level, Prayer and Summoning at 45% of it */
const recCmb=r=>cmbLv({lv:{melee:r,ranged:r,magic:r,hp:r,pray:Math.round(r*.45),summ:Math.round(r*.45)}});
const cmbLv=g=>Math.max(1,Math.floor((g.lv.melee+g.lv.ranged+g.lv.magic)/6+(g.lv.hp+g.lv.pray/2+g.lv.summ/2)/4));
function pStats(x){
 tx(G.look.name+'  ·  combat '+cmbLv(G),x+100,117,'#fff',11,'center');
 /* every skill in a two-column grid: name, level and progress; hover for the details */
 const SKL=['melee','ranged','magic','hp','pray','slay','summ','hunt','wc','cook','fish','mine','smith','craft','pharm'];
 SKL.forEach((k,i)=>{
  const cx=x+7+(i%2)*94,y=122+Math.floor(i/2)*(226/Math.ceil(SKL.length/2)|0),ch=(226/Math.ceil(SKL.length/2)|0)-3,nd=need(G.lv[k],k); /* (226: clear of WEAKNESSES below) */
  inset(cx,y,92,ch);
  ctx.fillStyle=COL[k];ctx.fillRect(cx+4,y+5,6,6);
  {ctx.font='bold 13px "Courier New",monospace';const lw=ctx.measureText(String(G.lv[k])).width;ctx.font='bold 9px "Courier New",monospace';const nw=ctx.measureText(SK[k]).width,room=92-13-4;tx(SK[k],cx+13,y+12,'#fff',nw>room?Math.max(6,Math.floor(9*room/nw)):9);tx(String(G.lv[k]),cx+88,y+ch-3,'#ff0',lw>30?11:13,'right')} /* the name on top, the level under it at the right: never on top of each other (it2, 2026-12-21) */
  ctx.fillStyle='#111';ctx.fillRect(cx+4,y+ch-9,58,4);ctx.fillStyle=COL[k];ctx.fillRect(cx+4,y+ch-9,G.lv[k]>=MAXLV?58:58*Math.min(1,G.xp[k]/nd),4);
  const info=k==='pharm'?'Potions found: '+PHR.filter(r=>G.ph.j[r.k]).length+' of '+PHR.length:k==='hp'?'Max HP '+maxHp():k==='pray'?'Prayer points '+prMaxF():k==='slay'?'+'+G.lv.slay+'% dmg vs task':k==='summ'?'Up to '+maxFol()+' follower'+(maxFol()>1?'s':''):k==='cook'?'Cooks up to '+FOOD[ip(Object.values(COOKR).filter(r=>r.lv<=bl('cook')).pop().o)[1]].n.toLowerCase():k==='fish'?'Can catch '+Object.values(FISH).filter(f=>f.lv<=bl('fish')).map(f=>f.n.toLowerCase()).join(', '):k==='craft'?'Can make up to '+iName(CRR.filter(r=>r.lv<=bl('craft')).sort((a,b)=>b.lv-a.lv)[0].id).toLowerCase():k==='smith'?'Can smelt '+Object.values(BARS).filter(o=>o.lv<=bl('smith')).map(o=>o.n.toLowerCase()+'s').join(', '):k==='mine'?'Can mine '+Object.values(ORES).filter(o=>o.lv<=bl('mine')).map(o=>o.n.toLowerCase()).join(', '):k==='wc'?'Can chop '+Object.values(TREES).filter(t=>t.lv<=bl('wc')).map(t=>t.n.toLowerCase()+'s').join(', '):k==='hunt'?'Can hunt up to '+Object.values(ANI).filter(a=>a.lv<=bl('hunt')).pop().n.toLowerCase()+'s':'Max hit '+mh(k);
  BT.push({x:cx,y,w:92,h:ch,fn:()=>{skInfo=skInfo===k?null:k}});if(skInfo===k){ctx.strokeStyle='#ffd860';ctx.lineWidth=1;ctx.strokeRect(cx+.5,y+.5,91,ch-1)}
  if(inR(cx,y,92,ch))tip=[SK[k]+' level '+G.lv[k],G.lv[k]>=MAXLV?xpTot(G,k).toLocaleString()+' xp in all':Math.floor(G.xp[k])+' / '+nd+' xp to next level',info,'Click for everything it unlocks'];
 });
 tx('WEAKNESSES (x1.5 dmg)',x+100,358,'#ff0',10,'center');
 ST.forEach((s,i)=>{const y=366+i*15;ctx.fillStyle=COL[s];ctx.fillRect(x+12,y,8,8);tx(SNAME[s]+' foes: use '+SNAME[WEAK[s]],x+26,y+8,'#ddd',10);ctx.fillStyle=COL[WEAK[s]];ctx.fillRect(x+180,y,8,8)});
 tx('Bank '+G.bank.toLocaleString()+'  Pouch '+(G.purse||0).toLocaleString(),x+100,428,'#e8c020',11,'center');
 tx('Best wave '+G.best+'  ·  Boss kills '+G.kc.reduce((a,b)=>a+b,0),x+100,444,'#ddd',9,'center');
 const wc=G.wr.filter(i=>i>=0).length;
 tx('Armour: '+(full()?full().n+' set':wc?wc+'/3 pieces':'none'),x+100,462,'#fa4',10,'center');
 if(wc)wrap(abonus(curStyle()),34).forEach((l,i)=>tx(l,x+100,476+i*12,'#9d9',9,'center'));
 tx('Artifacts worn '+G.ae.length+'/2',x+100,508,'#b070d0',10,'center');
 tx('Task: '+(G.q?qShort(G.q):'none'),x+100,524,'#b070d0',10,'center');
 tx('Prayer: '+curPray().n+(P&&P.pray?' (on)':''),x+100,540,'#5ac8e8',10,'center');
}
function pInv(x){
 for(let i=0;i<INV;i++)slot(x+8+(i%4)*46,106+Math.floor(i/4)*46,44,G.inv[i],()=>invClick(i),()=>invMenu(i),false,i);
 const fr=invFree();
 tx('Free slots '+fr+'/'+INV,x+100,446,fr?'#ddd':'#f66',11,'center');
 tx('Food '+(invCount('f')+G.inv.filter(v=>v&&v.startsWith('v:f:')).length)+'  ·  Prayer potions '+invCount('p'),x+100,462,'#9d9',9,'center');
 (state==='stor'?['Click: store in chest','Right-click: more options']:state==='ward'?['Click a set piece: hang it up','Right-click: more options']:state==='pets'?['Click a pet: put it in the pet house','Right-click: more options']:state==='shop'&&sellMode?['Click: sell  Shift: 5  Ctrl: 10','Right-click: more options']:state==='shop'&&BUYS[tab]?['Click: use or wear','Right-click: sell or drop']:['Click: eat, drink or wear','Right-click: more options']).forEach((l,i)=>tx(l,x+100,484+i*14,'#aaa',9,'center'));
 if(G.claim.length)tx(G.claim.length+' item(s) held by Captain Garrick',x+100,530,'#ffd84a',9,'center');
}
function pGear(x){
 inset(x+7,106,64,100);
 gearFig(x+39,194); /* it2: the Gear tab shows your 3D model, not the old 2D sprite */
 /* every slot says what it is, inside it (it2): the name in the middle when empty, small along the bottom when worn */
 const lab=(sx,sy,l,id,col)=>{if(!id)tx(l,sx+22,sy+26,col||'#777',l.length>6?8:10,'center');else{ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(sx+2,sy+33,40,9);tx(l,sx+22,sy+41,col||'#ccc',7,'center')}};
 [['Hat',0],['Body',1],['Legs',2]].forEach(([l,j],k)=>{const sy=106+k*50,id=G.wr[j]>=0?(gdA(j)?'v:':'')+'a:'+G.wr[j]+':'+j:null;slot(x+80,sy,44,id,()=>unequip('a',j));lab(x+80,sy,l,id)});
 {const id=G.ammo;slot(x+17,210,44,id,()=>unequip('A'));lab(x+17,210,'Ammo',id,'#e8c020')}
 {const id=G.cape;slot(x+140,106,44,id,()=>{if(id&&ip(id)[1]==='m'){const k=ip(id)[2];openMenu(iName(id),[['Teleport to '+CTP[k][3],()=>capeTp(k)],['Take it off',()=>unequip('d')]])}else unequip('d')});lab(x+140,106,'Cape',id)}
 [0,1].forEach(k=>{const sy=156+k*50,id=G.ae[k]!=null?'r:'+G.ae[k]:null;slot(x+140,sy,44,id,()=>unequip('r',k));lab(x+140,sy,'Artifact',id,'#b070d0')});
 tx('WEAPONS AND PET',x+100,270,'#ff0',10,'center');
 ST.forEach((s,i)=>{const sx=x+6+i*48,id=G.eq[s]>=0?(gdW(s)?'v:':'')+'w:'+s+':'+G.eq[s]:null;slot(sx,278,44,id,()=>unequip('w',s),null,curStyle()===s);lab(sx,278,SNAME[s],id,COL[s])});
 {const id=G.pet>=0?'e:'+G.pet:null;slot(x+150,278,44,id,()=>unequip('e'));lab(x+150,278,'Pet',id,'#9fe8ff')}
 const f=full();let y=346;
 tx(f?f.n+' set bonus:':'Set bonus',x+100,y,'#fa4',10,'center');y+=14;
 wrap(f?f.d:'Wear all 3 pieces of one set to unlock its special.',34).forEach(l=>{tx(l,x+100,y,'#ddd',9,'center');y+=12});
 if(gSet()){tx('(g) set: +'+Math.round(GSETB*100)+'% dmg, -'+Math.round(GSETB*100)+'% dmg taken',x+100,y,'#ffd84a',9,'center');y+=12}
 y+=6;tx('Armour bonuses ('+SNAME[curStyle()]+')',x+100,y,'#fa4',10,'center');y+=14;
 wrap(abonus(curStyle()),34).forEach(l=>{tx(l,x+100,y,'#9d9',9,'center');y+=12});
 tx('Click a worn item to take it off.',x+100,532,'#aaa',9,'center');tx('Wear items from the Inv tab.',x+100,546,'#aaa',9,'center');
}
function pPray(x){
 tx('Prayer '+G.lv.pray+'  ·  '+(P?Math.ceil(P.pr)+'/'+P.prMax:prMaxF())+' points',x+100,118,'#5ac8e8',11,'center');
 PRAY.forEach((p,i)=>{const y=126+i*50,lock=G.lv.pray<p.lv,sel=G.prayer===p.id,on=sel&&P&&P.pray,hov=inR(x+7,y,186,48);
  inset(x+7,y,186,48,on?'#1e4652':sel?'#4a3620':hov&&!lock?'#33261a':'#1c140c');
  if(sel){ctx.strokeStyle=on?'#4cf':'#ff0';ctx.lineWidth=2;ctx.strokeRect(x+8,y+1,184,46)}
  tx(p.n,x+14,y+16,lock?'#777':'#fff',12);tx('Lv '+p.lv,x+186,y+16,lock?'#f88':'#9d9',10,'right');
  tx(p.d,x+14,y+30,lock?'#666':'#ddd',9);
  tx(lock?'Locked':'Drains '+p.dr+'/s'+(on?'  - ACTIVE':sel?'  - selected':''),x+14,y+43,lock?'#666':on?'#4cf':'#aaa',9);
  BT.push({x:x+7,y,w:186,h:48,fn:()=>selPrayer(p)});
 });
 ['Click a prayer to select it.','Q turns it on and off in a fight.','Bones give Prayer XP.'].forEach((l,i)=>tx(l,x+100,488+i*14,'#aaa',9,'center'));
}
/* it2: the Quests tab lists everything you are working on: the bounty task, Durrik's quest, merchant jobs, skill jobs and master orders */
const npcNm=m=>(NAME[m]||m).split(':')[0].toLowerCase().replace(/(^| )\w/g,c=>c.toUpperCase());
function questList(){const L=[];
 if((G.tut|0)===1){const pp=hasN('F:paper'),d=pp>=TUTN;L.push({h:'Paper for the book (Orial)',l:[Math.min(hasN('l:0'),TUTL)+'/'+TUTL+' logs (any ordinary tree)',Math.min(pp,TUTN)+'/'+TUTN+' paper (woodworking bench by Jack\'s lodge, quarry)'],d,s:d?'Done: take it to Orial':null})}
 if(G.q){const d=G.q.k>=G.q.n;L.push({h:'Bounty task (Sir Aldric)',l:[qShort(G.q)].concat(G.q.rl&&!d?['The old keep: Dark Oak Forest, north of the North woods']:[]),d,s:d?'Done: report to Sir Aldric':null})}
 if(G.oq===1){const d=OQNEED.every(([id,n])=>hasN(id)>=n);L.push({h:'The old shaft (Durrik)',l:OQNEED.map(([id,n])=>Math.min(n,hasN(id))+'/'+n+' '+iName(id).toLowerCase()),d,s:d?'Done: take them to Durrik':null})}
 for(const m in G.mj||{}){const j=G.mj[m];if(!j)continue;const d=mjHave(j)>=0;L.push({h:'Job for '+MJN[m],l:['Bring '+mjWhat(j)],d,s:d?'Done: you have it':null})}
 for(const m in G.sq||{}){const q=G.sq[m];if(!q)continue;const h=Math.min(hasC(q.id),q.n),d=h>=q.n;L.push({h:'Job for '+npcNm(m),l:[h+'/'+q.n+' '+iName(q.id).toLowerCase()],d,s:d?'Done: hand them in':null})}
 if(G.gc){const c=G.gc,d=guHave(c);L.push({h:'Guild contract: '+GUK[c.k].n.toLowerCase(),l:c.L.map(([id,n])=>Math.min(guHas(id),n)+'/'+n+' '+guNm(id).toLowerCase()).concat(c.end?[c.late?'Late: half pay':'Time left: '+guLeft(c)]:[]),d,s:d?'Done: take it to '+guGm(c.g)+' ('+GLK[c.g].t+')':null})}
 L.push(...trQuests());
 for(const k in GUQ){const q=guQs(k);if(q){const L_=GUQ[k].map(([id,n],i)=>[Math.min(n,(q.g[i]||0)+guHas(id)),n,id]),d=L_.every(o=>o[0]>=o[1]);L.push({h:GLK[k].n+': the bank chest',l:L_.map(([a,n,id])=>a+'/'+n+' '+guNm(id).toLowerCase()),d,s:d?'Done: take them to '+guGm(k)+' ('+GLK[k].t+')':null})}}
 for(const m in G.shq||{}){const q=G.shq[m];if(!q||!SHQ[m])continue;const g=SHQ[m].filter(([id,n],i)=>q.g[i]>=n).length,d=g>=SHQ[m].length&&q.k>=SHQK;
  L.push({h:'Master order ('+MJN[m]+')',l:['Goods handed in '+g+'/'+SHQ[m].length,SHQN[m]+'s '+Math.min(q.k,SHQK)+'/'+SHQK],d,s:d?'Done: hand it in':null})}
 {const q=blQuest();if(q)L.push(q)}{const q=cgpQuest();if(q)L.push(q)}L.push(...nfQuests(),...qlQuests());
 return L}
function pQuest(x){const L=questList();tx('Quests ('+L.length+')',x+100,118,'#ffd860',11,'center');
 if(!L.length){wrap('No active quests. Sir Aldric gives bounty tasks, and the merchants and skill masters have jobs.',30).forEach((l,i)=>tx(l,x+100,150+i*14,'#bbb',10,'center'));return}
 let y=128,more=0;for(const q of L){const lines=q.l.flatMap(t=>wrap(t,30)).concat(q.s?[q.s]:[]),h=20+lines.length*13;if(y+h>548){more++;continue}
  inset(x+7,y,186,h,q.d?'#16220e':null);tx(q.h,x+13,y+14,q.d?'#8f8':'#ffd860',10);lines.forEach((t,i)=>tx(t,x+13,y+27+i*13,q.s&&i===lines.length-1?'#8f8':'#ddd',9));y+=h+5}
 if(more)tx('+'+more+' more',x+100,552,'#bbb',9,'center')}
function pSumm(x){
 const inF=state==='play';
 tx('Summoning '+G.lv.summ+' · followers '+(inF?F.length:0)+'/'+maxFol(),x+100,118,'#40d0a0',10,'center');
 nfTabs(x);if(PSPG)return nfPage(x,PSPG-1);
 const what=f=>f.role==='tank'?'Foes go for it first':f.role==='heal'?'Heals you & near summons '+Math.round(f.hl+f.hll*G.lv.summ)+' HP':f.role==='beast'?'A big hitter':f.s==='magic'?'Bolts splash nearby foes':f.s==='ranged'?'Shoots from a distance':'Charges the nearest foe';
 FOLS.slice(0,NF0).forEach((f,i)=>{const y=145+i*50,lock=sLv()<f.lv,hov=inR(x+7,y,186,47);
  const sel=G.fsel===i;inset(x+7,y,186,47,sel?'#4a3620':hov&&!lock?'#33261a':'#1c140c');ctx.fillStyle=f.role==='heal'?'#7fe07f':COL[f.s];ctx.fillRect(x+7,y,4,47);if(sel){ctx.strokeStyle='#ffd860';ctx.lineWidth=2;ctx.strokeRect(x+8,y+1,184,45)}
  tx((sel?'► ':'')+f.n,x+16,y+14,lock?'#777':sel?'#ffd860':'#fff',11);tx('Lv '+f.lv,x+188,y+14,lock?'#f88':'#9d9',10,'right');
  tx('HP '+folHp(f)+(f.role==='heal'?'':' · max hit '+folMh(f))+' · '+f.cost+' pp',x+16,y+28,lock?'#666':'#ddd',9);
  tx(what(f),x+16,y+41,lock?'#666':'#aaa',9);
  BT.push({x:x+7,y,w:186,h:47,fn:()=>{if(lock)return note('You need Summoning level '+f.lv+' for the '+f.n+'.');G.fsel=i;save()}});
  if(hov)tip=[f.n,lock?'Unlocks at Summoning level '+f.lv:sel?'Chosen: press 4 in a fight to summon it':'Click to choose it, then press 4 in a fight to summon','Costs '+f.cost+' prayer points. Stays until it dies.'];
 });
 ['Click one, then press 4 in a fight.','More at once at Summoning 10, 25, 40.'].forEach((l,i)=>tx(l,x+100,456+i*13,'#aaa',9,'center'));
}
function drawTip(){
 if(!tip||menu)return;const L=[];tip.forEach((l,i)=>wrap(l,i?36:30).forEach(w=>L.push([w,i])));
 const w=Math.max(...L.map(([l,i])=>l.length*(i?6:7.2)))+16,h=L.length*14+10;
 let x=mx+16,y=my+16;if(x+w>CW-2)x=mx-w-8;if(y+h>H-2)y=Math.max(2,my-h-8);if(x<2)x=2;
 ctx.fillStyle='rgba(20,14,8,.95)';ctx.fillRect(x,y,w,h);frame(x,y,w,h);
 L.forEach(([l,i],k)=>tx(l,x+8,y+18+k*14,i?'#ddd':'#ff0',i?10:12));
}
function drawMenu(){if(menu&&menu.pn&&TNP&&ctx===cv.getContext('2d'))return;
 if(!menu)return;const m=menu;
 ctx.fillStyle='rgba(20,14,8,.97)';ctx.fillRect(m.x,m.y,m.w,m.h);frame(m.x,m.y,m.w,m.h);
 tx(m.title,m.x+8,m.y+16,'#ff0',11);
 m.opts.forEach((o,i)=>{const y=m.y+22+i*20;if(inR(m.x,y,m.w,20)){ctx.fillStyle='#5a4630';ctx.fillRect(m.x+2,y,m.w-4,20)}tx(o[0],m.x+10,y+14,'#fff',11)});
}
/* XP pop-ups (it2, 2026-12-20; Options > Settings, SET.xpp): '+12 Mining' at the right edge, in the skill's colour. Every gain of XP ends in lvl(k), which
   calls xpGot(k): what the skill has now less what it had (XPS, put right every frame, so loading a character or dev mode never pops up).
   Gains in one skill add up in its pop-up while it's fresh, and less than 1 XP (prayer draining) waits until it's a whole one. Your own screen only */
var XPS={},XPSG=null,XPP=[],XPF={};
function xpGot(k){if(XPSG!==G)return;const d=G.xp[k]-XPS[k];if(!SET.xpp||!(d>0))return;const n=(XPF[k]||0)+d,now=performance.now(),o=XPP.find(q=>q.k===k&&now-q.at<900);
 if(o){o.n+=n;XPF[k]=0;o.hit=now}else if(n<1)XPF[k]=n;else{XPF[k]=0;XPP.push({k,n,at:now,hit:now});if(XPP.length>6)XPP.shift()}}
function drawXpp(){if(XPSG!==G){XPSG=G;XPP=[];XPF={}}for(const k in G.xp)XPS[k]=G.xp[k];const now=performance.now();XPP=XPP.filter(q=>now-q.at<2200);if(!SET.xpp||OPT)return;
 XPP.forEach((q,i)=>{const a=(now-q.at)/2200,t='+'+Math.floor(q.n+1e-6).toLocaleString()+' '+SK[q.k],w=t.length*7.3+26,x=W-10-w,y=H/2+20-(XPP.length-1-i)*22-a*26,big=now-q.hit<120;
  ctx.globalAlpha=Math.min(1,(1-a)*3);ctx.fillStyle='rgba(20,12,6,.78)';ctx.fillRect(x,y-14,w,19);ctx.fillStyle=COL[q.k];ctx.fillRect(x+6,y-9,9,9);tx(t,x+20,y,big?'#fff':'#ffe9a8',12)});ctx.globalAlpha=1}
function drawToast(){
 if(tmT<=0)return;const sh=state==='shop',L=wrap(tmsg,94),n=L.length,lh=17,y1=state==='play'?168+(bannerT>0?wrap(bannerTxt,56).length-1:0)*26:sh?74:state==='stor'||state==='pets'||state==='ward'?H-86:H-42,y=y1>H/2?y1-(n-1)*lh:y1, /* it2: a long message carries on onto the next line */
  w=sh?W-24:Math.min(W-20,Math.max(...L.map(l=>l.length))*7.9+24);
 ctx.globalAlpha=Math.min(1,tmT*2);ctx.fillStyle=sh?'#241a10':'rgba(20,12,6,.88)';ctx.fillRect(W/2-w/2,y-16,w,23+(n-1)*lh);L.forEach((l,i)=>tx(l,W/2,y+i*lh,'#ffc0a8',13,'center'));ctx.globalAlpha=1;
}

