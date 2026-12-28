/* ===== unique durability =====
   (it2, 2026-12-15) Boss drops, region bosses' artifacts and boss capes (UNQ) wear down like the skilling uniques: G.dur[id], DURMAX uses, kept
   by item (not by copy). What you have on (the weapon in use, armour, cape, artifacts) loses 1 a fight and 1 every UQHN hits you land. At 0 it
   works like the plain tier below it (efW, efA; artifacts and capes give nothing) until repaired. URAR = its rarity by where it drops: 0 common,
   1 rare, 2 legendary. Breaking one down at the Gemsetter's bench (WST.gem) gives 3 + 2 x rarity fragments (F:frag0-2); a full repair takes 4 of
   its own kind, less if it is less worn, at the bench, Brom (weapons) or Elda (armour, capes). Skilling uniques take common ones, and can't be
   broken down (they can't be had again). Only this computer's save: the fight sees the kit */
const FRAGN=['Common','Rare','Legendary'],FRAGC=['#b8c0b0','#3a8ae8','#f0a020'],UQHN=50,UQFIX=4,UFIX={w:id=>id[0]==='w',a:id=>id[0]==='a'||id[0]==='d'};
const UCOM=['gking','lich','drake'],ULEG=['fone','dragon','spb5','dfb5','svb5','htb5','hdb5'];
function URAR(id){if(id[0]==='d'||foIsG(id))return 2;if(id[0]==='r'||ugUniq(id))return 0;const b=Object.keys(BOSSDROP).find(q=>BOSSDROP[q].includes(id));return ULEG.includes(b)||b&&b.startsWith('rb')?2:UCOM.includes(b)||!b?0:1}
const uqLess=id=>{const [t,a,b]=ip(id);return t==='w'?'works like a '+iName('w:'+a+':'+plW(a,+b)):t==='a'?'works like '+iName('a:'+plA(+a)+':'+b):'it gives nothing'};
const uqOn=all=>{const L=[];for(const s of ST)if(G.eq[s]>=0&&(all||s===P.style))L.push('w:'+s+':'+G.eq[s]);for(let j=0;j<3;j++)if(G.wr[j]>=0)L.push('a:'+G.wr[j]+':'+j);if(G.cape)L.push(G.cape);for(const i of G.ae)L.push('r:'+i);return L.filter(UNQ)};
let UQH=0;
function uqHit(){if(++UQH>=UQHN){UQH=0;uqWear()}}
function uqWear(){if(!P)return;for(const id of uqOn(false)){const n=dur(id);if(n<1)continue;G.dur[id]=n-1;
  if(n===1){fixHp();note('Your '+iName(id)+' is worn out! It '+uqLess(id).replace(/^it /,'')+' until you repair it, at the Gemsetter\'s bench in the workshop'+(id[0]==='w'?' or Brom\'s':id[0]==='r'?'':' or Elda\'s')+'.',5)}
  else if(n===51)note('Your '+iName(id)+' is wearing thin: 50 uses left.',4)}}
const uqCost=id=>Math.ceil((DURMAX-dur(id))/DURMAX*UQFIX),uqFrag=id=>'F:frag'+URAR(id),uqGain=id=>3+2*URAR(id);
function uqFix(id){const c=uqCost(id),f=uqFrag(id);if(c<1)return;if(hasN(f)<c)return note('You need '+c+' '+iName(f).toLowerCase()+(c>1?'s':'')+'.',3);takeId(f,c);delete G.dur[id];fixHp();sfx('coin');note('Your '+iName(id)+' is as good as new.',3);save()}
const uqKeep=id=>id==='d:b:0'||foBrk(id)>=0; /* the Elder Dragon's mantle can't be broken down (it2, 2026-12-15): the Elder Dragon always drops one if you don't own it, so it would be endless legendary fragments */
function uqBreak(id){const i=G.inv.indexOf(id);if(i<0||!UNQ(id)||uqKeep(id))return;const f=uqFrag(id),n=uqGain(id);G.inv[i]=null;if(!invAdd(mkS(f,n)))G.claim.push(mkS(f,n));G.log[f]=1;if(!owned(id)){delete G.dur[id];for(const k of gemsOf(id))if(!invAdd('J:'+k))G.claim.push('J:'+k);delete G.gem[id]}sfx('drop');burst(W/2,250,24,[FRAGC[URAR(id)],'#ffffff'],180,.8,60);note('You break down the '+iName(id)+': '+n+' '+iName(f).toLowerCase()+'s.',3.5);save()}
/* the screen: your uniques on the left (worn ones first), the picked one on the right. f: which ones, bench: can break them down too */
let GSU=null,GSEL=null;
const uqList=f=>[...new Set(uqOn(true).concat(bagT().filter(v=>v&&foBrk(v)<0&&(UNQ(v)||ugUniq(v)))))].filter(id=>!f||f(id));
function gsOpen(){CUI=null;menu=null;GSU={};GSEL=null}
function drawGsu(){if(nearStation()!=='gem'){GSU=null;return}const [x,y,w,h]=CUIR;BT=BT.filter(b=>b.x>=W);if(inR(x,y,w,h))tip=null;card(x,y,w,h);tx('GEMSETTER\'S BENCH',x+16,y+26,'#ffd860',14);btn(x+w-84,y+8,72,26,'Close',()=>{GSU=null});drawFix(x+8,y+40,w-16,h-48,null,true)}
/* the bench also lists crafted extra weapons, for their one gem slot (it2, 2026-12-22): they don't wear down, so no repair or breaking down */
const crList=()=>[...new Set(ST.filter(s=>G.eq[s]>=0).map(s=>'w:'+s+':'+G.eq[s]).concat(G.inv.filter(v=>v)).map(gB))].filter(id=>CRAFTW.has(id));
/* broken things of the Forgotten One in your bag, and mending one with a Hollow Throne piece from your bag (its gems come back if it was your last) */
const foBrkL=f=>[...new Set(G.inv.filter(v=>v&&foBrk(v)>=0).map(gB))].filter(id=>!f||f(FOFIX(foBrk(id),0)));
function foMend(id,h){const k=foBrk(id),o=FOHOL(k).find(q=>q[0]===h),i=G.inv.indexOf(h);if(!o||i<0||hasN(id)<1)return;takeId(id,1);G.inv[i]=null;if(!owned(h)){delete G.dur[h];for(const g of gemsOf(h))if(!invAdd('J:'+g))G.claim.push('J:'+g);delete G.gem[h]}
 const n=o[1];if(!owned(n))delete G.dur[n];if(!invAdd(n))G.claim.push(n);G.log[n]=1;GSEL=n;sfx('rare');burst(W/2,250,60,['#ff4a2a','#ffe08a','#2a272f'],240,1.2,80);note('Whole again: '+iName(n)+'!',4.5);save()}
function drawMend(id,rx,y,rw){const k=foBrk(id),L=FOHOL(k);drawIcon(id,rx,y+14,64);tx(iName(id),rx+78,y+34,'#fff',14);tx('Repair it with one of these from the Hollow Throne:',rx+78,y+54,'#ffb090',10);
 L.forEach(([h,n],i)=>{const by=y+92+i*86,has=G.inv.includes(h),on=!has&&uqOn(true).includes(h);drawIcon(h,rx,by,46);tx('+',rx+56,by+30,'#ddd',14,'center');drawIcon(id,rx+64,by,46);tx('=',rx+120,by+30,'#ddd',14,'center');drawIcon(n,rx+130,by,46);tx(iName(h),rx+186,by+16,has?'#9d9':'#f88',10);tx('makes '+iName(n),rx+186,by+31,'#ddd',10);tx(has?'In your bag':on?'You have it on: take it off first':'Not in your bag',rx+186,by+46,has?'#9d9':'#999',9);
  for(const [q,dx] of[[h,0],[n,130]])if(inR(rx+dx,by,46,46))tip=iTip(q);btn(rx+rw-74,by+37,74,28,'Repair',()=>openMenu('Use up your '+iName(h)+' for good?',[['Yes: make the '+iName(n),()=>foMend(id,h)],['No, keep it',()=>{}]]),'#6a2a20',!has)})}
function drawFix(x,y,w,h,f,bench){const L=foBrkL(f).concat(bench?uqList(f).concat(crList()):uqList(f));card(x,y,296,h);card(x+304,y,w-304,h);
 tx(bench?'Your uniques and crafted weapons':'Your uniques',x+12,y+20,'#ddd',11);
 if(!L.includes(GSEL))GSEL=L[0]||null;
 L.slice(0,36).forEach((id,i)=>{const sx=x+10+(i%6)*47,sy=y+30+Math.floor(i/6)*47;slot(sx,sy,42,id,()=>{GSEL=id},null,id===GSEL);if(!G.inv.includes(id))tx('on',sx+39,sy+12,'#9fe8ff',8,'right')});
 [0,1,2].forEach(r=>{const fx=x+12+r*94,fy=y+h-40;drawIcon('F:frag'+r,fx,fy,30);tx('x'+hasN('F:frag'+r),fx+34,fy+14,FRAGC[r],12);tx(FRAGN[r],fx+34,fy+26,'#999',8);if(inR(fx,fy,90,32))tip=iTip('F:frag'+r)});
 const cx=x+304+(w-304)/2,rx=x+304+16,rw=w-304-32;
 if(!GSEL){tx('No uniques '+(bench?'on you or in your bag.':'I can mend on you or in your bag.'),cx,y+90,'#ddd',12,'center');tx('Bosses drop them, and they wear down as you fight.',cx,y+112,'#999',10,'center');return}
 if(foBrk(GSEL)>=0){drawMend(GSEL,rx,y,rw);return}
 if(bench&&CRAFTW.has(GSEL)){const id=GSEL,on=!G.inv.includes(id);drawIcon(id,rx,y+14,64);tx(iName(id),rx+78,y+34,'#fff',14);tx('Crafted weapon'+(on?', you have it on':', in your bag'),rx+78,y+52,'#c8e070',11);
  tx('One gem slot, for a stat gem. It doesn\'t wear down.',rx+78,y+70,'#aaa',10);drawSockets(id,rx,y+104,rw);return}
 const id=GSEL,r=URAR(id),d=dur(id),c=uqCost(id),fr=uqFrag(id),have=hasN(fr),on=!G.inv.includes(id),sk=ugUniq(id);
 drawIcon(id,rx,y+14,64);tx(iName(id),rx+78,y+34,'#fff',14);tx(FRAGN[r]+' unique'+(on?', you have it on':', in your bag'),rx+78,y+52,FRAGC[r],11);
 inset(rx+78,y+60,rw-78,14);ctx.fillStyle=d/DURMAX>.5?'#4ab84a':d/DURMAX>.2?'#d8b020':'#d04828';ctx.fillRect(rx+79,y+61,(rw-80)*d/DURMAX,12);tx(d+' / '+DURMAX,rx+78+(rw-78)/2,y+71,'#fff',10,'center');
 if(d<1)tx('Worn out: '+(sk?'it does nothing':uqLess(id))+' until repaired.',rx,y+94,'#ff8a6a',10);
 if(bench&&sk)tx('Skilling uniques have no gem slots.',rx,y+124,'#aaa',11);
 if(bench&&!sk)drawSockets(id,rx,y+104,rw);
 const ry=y+h-(bench?112:150);
 tx(c?'Repair: '+c+' '+iName(fr).toLowerCase()+(c>1?'s':'')+' (you have '+have+')':'In perfect shape',rx,ry+22,c?have>=c?'#9d9':'#f88':'#9d9',11);btn(rx+rw-120,ry+4,120,30,'Repair',()=>uqFix(id),'#3a5a30',!c||have<c);
 if(bench){tx(sk?'Skilling uniques can\'t be broken down.':uqKeep(id)?'The '+iName(id)+' can\'t be broken down.':'Break down: gives '+uqGain(id)+' '+iName(fr).toLowerCase()+'s',rx,ry+64,'#ddd',11);
  if(!sk&&!uqKeep(id)){btn(rx+rw-120,ry+46,120,30,on?'Take it off':'Break down',()=>openMenu('Break down your '+iName(id)+' for good?',[['Yes: get '+uqGain(id)+' '+iName(fr).toLowerCase()+'s',()=>uqBreak(id)],['No, keep it',()=>{}]]),'#6a2a20',on)}}
 else{tx('Fragments come from breaking down uniques you don\'t need,',rx,ry+64,'#aaa',10);tx('at the Gemsetter\'s bench in the workshop.',rx,ry+80,'#aaa',10)}}
