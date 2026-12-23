/* Madame Fenwick's armour dyes and pet looks (it2's list, item 34, 2026-12-22: "add these as options in the cosmetic lady's store as well as armour
   customization options, colours, trims and such"). Two screens beside her Capes (UGV 'dye' and 'pet'). Show only: nothing here changes a fight.
   Armour: a dye for the helm, body and legs (G.look.ad, -1 = the armour's own colour) and one trim colour for all the gold details (G.look.at);
   heroSpec reads them, they travel in the kit's look (cleanKit). Pets: a name, the colour of the ring under it and a sparkle (G.pcos[pet index],
   kit.pc, petClean); drawn by petDeco. */
const DYEC=['#b83a32','#d0702a','#d8b03a','#4a8a3a','#2f7a6a','#3a6ab8','#6a4ab0','#a04a8a','#e8e0d0','#8a8a92','#6a4426','#3a4250'];
const TRIMC=['#e8c040','#d8dce4','#c08040','#c83a4a','#3ab060','#4a7ae0','#f0ece0'],TRIMN=['Gold','Silver','Bronze','Ruby','Emerald','Sapphire','Pearl'];
const PRING=['#9fe8ff','#ffd860','#ff8aa8','#8aff9a','#c89aff','#ff9a4a','#ffffff','#ff5a5a'],PSPK=['None','Sparkles','Hearts','Embers','Snowflakes','Bubbles'];
const DYEP=2000,TRIMP=3000,FPNP=500,PRP=500,PSP=1500; /* coins per change: a piece's dye, the trim, a pet's name, ring, sparkle */
let DYK=null,FPCK=null,petEdit=false;
const dyeOf=(L,j)=>L&&Array.isArray(L.ad)&&isI(L.ad[j],0,DYEC.length-1)?DYEC[L.ad[j]]:null;
const trimOf=L=>TRIMC[L&&isI(L.at,0,TRIMC.length-1)?L.at:0];
function petClean(c){if(!c||typeof c!=='object')return null;const n=typeof c.n==='string'?c.n.replace(/[^A-Za-z0-9 '\-.]/g,'').slice(0,12).trim():'';
 return {n,r:isI(c.r,0,PRING.length-1)?c.r:0,s:isI(c.s,0,PSPK.length-1)?c.s:0}}
const pcOf=p=>p===P?petClean((G.pcos||{})[G.pet]):p&&p.kit?p.kit.pc||null:null;
/* a pet's name over it and its sparkle, in screen space round (x, y) on the ground */
function petDeco(x,y,c,sc){if(!c||(!c.n&&!c.s))return;ctx.save();if(sc==null){U1(x,y);sc=ZM}const t=performance.now()/1000;
 if(c.s){for(let k=0;k<6;k++){const a=t*1.3+k*1.047,u=(t*.6+k/6)%1,px=x+Math.cos(a)*15*sc,py=y-(8+u*26)*sc+Math.sin(a)*4*sc,al=Math.sin(u*Math.PI);ctx.globalAlpha=al*.9;
  if(c.s===1){ctx.fillStyle='#fff6c0';ctx.beginPath();ctx.moveTo(px,py-3*sc);ctx.lineTo(px+1*sc,py);ctx.lineTo(px,py+3*sc);ctx.lineTo(px-1*sc,py);ctx.fill();ctx.fillRect(px-3*sc,py-.5*sc,6*sc,sc)}
  else if(c.s===2){ctx.fillStyle='#ff6a8a';const r=1.6*sc;ctx.beginPath();ctx.arc(px-r,py,r,0,7);ctx.arc(px+r,py,r,0,7);ctx.moveTo(px-2*r,py+.4*r);ctx.lineTo(px,py+2.6*r);ctx.lineTo(px+2*r,py+.4*r);ctx.fill()}
  else if(c.s===3){ctx.fillStyle=k%2?'#ffb040':'#ff6a20';ctx.fillRect(px-1.2*sc,py-1.2*sc,2.4*sc,2.4*sc)}
  else if(c.s===4){ctx.strokeStyle='#eef6ff';ctx.lineWidth=Math.max(1,.7*sc);for(let j=0;j<3;j++){const b=j*1.047;ctx.beginPath();ctx.moveTo(px-Math.cos(b)*3*sc,py-Math.sin(b)*3*sc);ctx.lineTo(px+Math.cos(b)*3*sc,py+Math.sin(b)*3*sc);ctx.stroke()}}
  else{ctx.strokeStyle='#bfe8ff';ctx.lineWidth=Math.max(1,.6*sc);ctx.beginPath();ctx.arc(px,py,2.2*sc,0,7);ctx.stroke()}}ctx.globalAlpha=1}
 if(c.n)tx(c.n,x,y-36*sc,PRING[c.r|0],10,'center');ctx.restore()}
/* a row of colour boxes; -1 (if 'none' is given) is a crossed box for the armour's own colour */
function dyeRow(x,y,cols,sel,fn,none){let cx=x;const box=(v,c)=>{const on=sel===v;ctx.fillStyle=c||'#2a1f14';ctx.fillRect(cx,y,24,24);ctx.strokeStyle=on?'#ffd860':'#5a4428';ctx.lineWidth=on?2:1;ctx.strokeRect(cx+.5,y+.5,23,23);
  if(!c){ctx.strokeStyle='#a89878';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(cx+5,y+19);ctx.lineTo(cx+19,y+5);ctx.stroke()}const X=cx;BT.push({x:X,y,w:24,h:24,fn:()=>fn(v)});if(inR(X,y,24,24)&&!c)tip=[none];cx+=27};
 if(none)box(-1,null);cols.forEach((c,i)=>box(i,c))}
function shopDye(){const L0=G.look;if(!DYK)DYK={ad:[0,1,2].map(j=>Array.isArray(L0.ad)&&isI(L0.ad[j],-1,DYEC.length-1)?L0.ad[j]:-1),at:isI(L0.at,0,TRIMC.length-1)?L0.at:0};
 card(16,88,268,400);inset(30,100,240,26,'#1a120a');tx('YOUR ARMOUR',150,118,'#ffd860',14,'center');
 const lk0=LK;LK=Object.assign({},L0,{ad:DYK.ad,at:DYK.at});try{fenStage(30,132,240,300,G.wr)}finally{LK=lk0}
 btn(30,442,44,30,'<',()=>fenTurn(-1));btn(226,442,44,30,'>',()=>fenTurn(1));tx('turn',150,461,'#a89878',10,'center');
 card(296,88,488,400);const X=312,C=410;let y=100;
 tx('ARMOUR DYES AND TRIMS',540,y+18,'#ffd860',13,'center');y+=34;
 ['Helm','Body','Legs'].forEach((n,j)=>{tx(n,X,y+17,G.wr[j]>=0?'#ff0':'#998',12);dyeRow(C,y,DYEC,DYK.ad[j],v=>{DYK.ad[j]=v},'The armour\'s own colour');y+=34});
 ctx.fillStyle='rgba(168,132,60,.4)';ctx.fillRect(X,y+2,456,1);y+=12;
 tx('Trim',X,y+17,'#ff0',12);dyeRow(C,y,TRIMC,DYK.at,v=>{DYK.at=v});tx(TRIMN[DYK.at],C+TRIMC.length*27+8,y+17,'#ddd',11);y+=40;
 wrap('A dye colours that piece of whatever armour you wear there; the trim colours the gold details on all of it (buckles, robe hems, boss marks). Take the armour off and they wait for the next piece. The Magma set keeps its glow.',66).forEach((l,i)=>tx(l,X,y+i*14,'#bba',10));y+=64;
 const old=[0,1,2].map(j=>Array.isArray(L0.ad)&&isI(L0.ad[j],0,DYEC.length-1)?L0.ad[j]:-1),n=[0,1,2].filter(j=>old[j]!==DYK.ad[j]).length,tc=DYK.at!==(isI(L0.at,0,TRIMC.length-1)?L0.at:0),cost=n*DYEP+(tc?TRIMP:0);
 btn(C,y,220,36,cost?'Dye it ('+cost.toLocaleString()+' gp)':'Nothing changed',()=>{spend(cost);G.look=Object.assign({},G.look,{ad:DYK.ad.slice(),at:DYK.at});save();sfx('coin');note('Fresh colours! You look splendid.',3)},'#3a6a30',!cost||cash()<cost);
 btn(C+230,y,120,36,'Undo',()=>{DYK=null});
 tx(DYEP.toLocaleString()+' coins a piece, '+TRIMP.toLocaleString()+' for the trim. Leaving without paying is free.',540,y+54,'#aaa',10,'center')}
function shopPetC(){card(16,88,268,400);card(296,88,488,400);const X=312,C=410;let y=100;
 if(!(G.pet>=0&&PETS[G.pet])){petEdit=false;tx('PET LOOKS',540,y+18,'#ffd860',13,'center');wrap('Bring a pet with you and I will make it the talk of the town: a name of its own, a coloured ring and a little sparkle. Click a pet in your bag to have it follow you.',60).forEach((l,i)=>tx(l,540,y+60+i*16,'#ddd',11,'center'));return}
 const i=G.pet,c0=petClean((G.pcos||{})[i])||{n:'',r:0,s:0};if(!FPCK||FPCK.i!==i)FPCK=Object.assign({i},c0);
 /* the preview: the pet on a little stage, with its ring, name and sparkle */
 inset(30,100,240,26,'#1a120a');tx(PETS[i].n,150,118,'#ffd860',12,'center');inset(30,132,240,300,'#140a0c');const cx=150,cy=330;
 ctx.strokeStyle=PRING[FPCK.r];ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(cx,cy+28,50,18,0,0,7);ctx.stroke();ctx.save();ctx.translate(cx,cy);try{petIcon(i,3.2)}catch(e){}ctx.restore();petDeco(cx,cy+28,FPCK,2.4);
 tx('PET LOOKS',540,y+18,'#ffd860',13,'center');y+=34;
 tx('Name',X,y+20,'#ff0',12);ctx.fillStyle=petEdit?'#1a140c':'#2a1f14';ctx.fillRect(C,y,220,30);ctx.strokeStyle=petEdit?'#ff0':'#8a6a3a';ctx.lineWidth=2;ctx.strokeRect(C,y,220,30);
 tx(FPCK.n+(petEdit&&Math.floor(Date.now()/400)%2?'_':''),C+10,y+20,'#fff',13);if(!petEdit)tx(FPCK.n?'click to change':'click to type',C+210,y+20,'#777',9,'right');BT.push({x:C,y,w:220,h:30,fn:()=>{petEdit=true}});
 btn(C+230,y,120,30,'No name',()=>{FPCK.n='';petEdit=false});y+=44;
 tx('Ring',X,y+17,'#ff0',12);dyeRow(C,y,PRING,FPCK.r,v=>{FPCK.r=v});y+=38;
 tx('Sparkle',X,y+20,'#ff0',12);picker(C,y,PSPK[FPCK.s],d=>{FPCK.s=(FPCK.s+d+PSPK.length)%PSPK.length});y+=48;
 wrap('Other players see its name, ring and sparkle too. Each pet keeps its own look.',66).forEach((l,k)=>tx(l,X,y+k*14,'#bba',10));y+=40;
 const nm=FPCK.n.trim(),cost=(nm!==c0.n?FPNP:0)+(FPCK.r!==c0.r?PRP:0)+(FPCK.s!==c0.s?PSP:0);
 btn(C,y,220,36,cost?'Pamper it ('+cost.toLocaleString()+' gp)':'Nothing changed',()=>{spend(cost);if(!G.pcos)G.pcos={};G.pcos[i]={n:nm,r:FPCK.r,s:FPCK.s};FPCK=null;petEdit=false;save();sfx('coin');note(nm?nm+' looks adorable!':'Your pet looks adorable!',3)},'#3a6a30',!cost||cash()<cost);
 btn(C+230,y,120,36,'Undo',()=>{FPCK=null;petEdit=false});
 tx('A name '+FPNP+', a ring '+PRP+', a sparkle '+PSP.toLocaleString()+' coins.',540,y+54,'#aaa',10,'center')}
