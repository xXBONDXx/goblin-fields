/* the completion log (the 1.0 plan; it2 2026-12-24 "completion log with 100% cape", 2026-12-26 "start on 1-5"): everything there is to do, in sections,
   and how much of it you have done. CLSEC: k = section, n = its name, l() = its lines [name, done?, what's left / how]. Read from what the save already
   records, your own save and screen only. Opened from the cup's page (ui/achievements.js); the weekly challenge doesn't count, so 100% stays 100%.
   At 100% you can take the Cape of Completion (BCAPE[CLCAPE]); G.cdn = 1 from then on: the cape is yours for good, also if more is added later. */
BCAPE.push({n:'Cape of Completion',boss:null,done:1,col:'#f4e8b8',dmg:.14,dv:.1,hpb:.12,mv:.07,rg:3,pr:10,sm:7}); /* as good as the best cape there is */
const CLCAPE=BCAPE.length-1,CLCID='d:b:'+CLCAPE,CLPP=20;let CLV=null,CLN=null,CLT=0;
const clWho=id=>{for(const t in BOSSDROP)if(BOSSDROP[t].includes(id))return T[t]?T[t].nm:(ANI[t]||{}).n;const r=id[0]==='r'&&ARTS[+id.slice(2)];return r&&r.bd&&ANI[r.bd]?ANI[r.bd].n:''};
const CLSEC=[
 {k:'skill',n:'Skills',c:'#7ac0ff',l:()=>Object.keys(newG().lv).map(k=>[SK[k]+' level '+MAXLV,G.lv[k]>=MAXLV,'level '+G.lv[k]])},
 {k:'ach',n:'Achievements',c:'#ffd860',l:()=>ACH.map(q=>[q.n,achDone(q),q.d])},
 {k:'dun',n:'Dungeons',c:'#ff9a60',l:()=>AREAS.map((a,i)=>[a.n,!!G.clr[i],i>G.un?'locked':'not cleared']).concat([['The Old Keep',G.kpc>0,'not climbed']])},
 {k:'hard',n:'Hard dungeons',c:'#ff5a4a',l:()=>AREAS.map((a,i)=>[a.n+' on hard',!!(G.hcl||[])[i],G.clr[i]?'not cleared':'clear it first'])},
 {k:'floor',n:'Deep floors',c:'#c89aff',l:()=>SPF.map((f,i)=>[DGN[Math.floor(i/SPFN)].s+' '+(i%SPFN+1)+': '+f.n,!!(G.spc||[])[i],'not cleared'])},
 {k:'realm',n:'Realm bosses',c:'#b8b8c8',l:()=>RBS.map((r,i)=>[r[0],((G.rbk||[])[i]|0)>0,'level '+r[1]]).concat([['The Forgotten One',G.fok>0,'in the Last Fortress']])},
 {k:'quest',n:'Quests',c:'#8fe08f',l:()=>[['The Beginner\'s Guide',G.tut===2,'Sir Tutor Orial'],['Moonshadow Abbey\'s blessing',!!(G.bls&&G.bls.s===3),'Moonshadow Abbey']].concat(QLO.map(k=>[QLS[k].n,qlDone(k),'not finished']))},
 {k:'uniq',n:'Unique items',c:'#ff9a20',l:()=>{UNQ('x');return [...UNQS].filter(id=>id!==CLCID).map(id=>[iName(id),!!G.log[id],clWho(id)||'out in the world'])}},
 {k:'pet',n:'Pets',c:'#6a9aff',l:()=>PETS.map((p,i)=>[p.n,!!G.log['e:'+i],'not found'])},
 {k:'pot',n:'Potions',c:'#d0608a',l:()=>PHR.map(r=>[G.ph.j[r.k]?r.n:'Undiscovered potion',!!G.ph.j[r.k],'Pharmacology '+r.lv])},
 {k:'fish',n:'Fish',c:'#4ab0d0',l:()=>Object.keys(FISH).map(k=>[FISH[k].n,!!G.log['q:'+k],'Fishing '+FISH[k].lv])},
 {k:'stone',n:'Teleport stones',c:'#60e0d0',l:()=>TPS.filter(q=>q.id!=='town').map(q=>[q.n,tpsHas(q.id),'Magic '+q.lv])}];
/* the counts, worked out at most once a second: [done, all] for each section, and together */
function clCount(){const now=performance.now();if(CLN&&CLN.g===G&&now-CLT<1000)return CLN;CLT=now;const s=CLSEC.map(q=>{const L=q.l();return [L.filter(r=>r[1]).length,L.length]}),d=s.reduce((a,v)=>a+v[0],0),a=s.reduce((x,v)=>x+v[1],0);return CLN={g:G,s,d,a}}
const clPct=(d,a)=>d>=a?'100%':(Math.floor(d/a*1000)/10).toFixed(1)+'%',clOpen=()=>{ENC=null;ACHV=null;CLT=0;CLV={s:-1,pg:0,left:0};sfx('click')}; /* s: which section, -1 = the front page, -2 = the Supporter page (drawSup, costume-shop.js) */
function clTake(){const c=clCount();if(!G.cdn&&c.d<c.a)return;if(owned(CLCID)||G.cape===CLCID)return note('You already have your Cape of Completion.',2.5);if(!invAdd(CLCID))return note('Your inventory is full!',2.5);
 const first=!G.cdn;G.cdn=1;G.log[CLCID]=1;save();if(first){sfx('level');lvlFw();burst(P.x,P.y-40,60,['#ffd860','#fff2a0','#8fd8ff','#ff9ad8'],220,1.4,-30);note('You have done it all. The Cape of Completion is yours!',7)}else note('Here is your cape again.',2.5)}
function drawCl(){const [x,y,w,h]=CUIR,C=clCount();BT=BT.filter(b=>b.x>=W);if(inR(x,y,w,h))tip=null;ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(0,0,W,H);card(x,y,w,h);
 const bar=(bx,by,bw,bh,f,c)=>{ctx.fillStyle='#111';ctx.fillRect(bx,by,bw,bh);ctx.fillStyle=c;ctx.fillRect(bx+1,by+1,(bw-2)*Math.min(1,f),bh-2)};
 btn(x+w-38,y+8,26,24,'X',()=>{CLV=null},'#6a2a1a');
 if(CLV.s===-2&&csSup())drawSup(x,y,w,h);
 else if(CLV.s<0){tx('COMPLETION LOG',x+20,y+27,'#ffd860',16);if(csSup())btn(x+w-310,y+8,112,24,'★ Supporter',()=>{CLV={s:-2,pg:0,left:0};sfx('click')},'#6a5020');btn(x+w-190,y+8,142,24,'Achievements',()=>{CLV=null;achOpen()});
  tx(clPct(C.d,C.a),x+20,y+74,'#fff',30);tx(C.d.toLocaleString('en-US')+' of '+C.a.toLocaleString('en-US')+' things done',x+150,y+58,'#ddd',12);bar(x+150,y+66,w-370,12,C.d/C.a,'#c8a040');
  {const own=G.cdn||C.d>=C.a,has=owned(CLCID)||G.cape===CLCID,bx=x+w-206;inset(bx,y+40,192,50,own?'#3a3016':null);ctx.globalAlpha=own?1:.35;drawIcon(CLCID,bx+4,y+43,44);ctx.globalAlpha=1;
   if(own&&!has)btn(bx+56,y+51,128,28,'Take your cape',clTake,'#3a6a30');else{tx(own?'Yours for good':'Cape of Completion',bx+54,y+61,own?'#ffe080':'#ddd',11);tx(own?'Well done!':'at 100%',bx+54,y+77,'#aaa',10)}if(inR(bx,y+40,192,50))tip=iTip(CLCID)}
  CLSEC.forEach((s,i)=>{const bw=(w-48)/3,bx=x+14+(i%3)*(bw+10),by=y+102+Math.floor(i/3)*80,[d,a]=C.s[i],hv=inR(bx,by,bw,72),ok=d>=a;inset(bx,by,bw,72,ok?'#3a3016':hv?'#3a2c1c':null);if(ok||hv){ctx.strokeStyle=ok?'#c8a040':'#a8843c';ctx.lineWidth=1;ctx.strokeRect(bx+.5,by+.5,bw-1,71)}
   tx(s.n,bx+12,by+24,ok?'#ffe080':'#fff',14);tx(ok?'Done!':clPct(d,a),bx+bw-12,by+24,ok?'#8d8':'#ddd',13,'right');bar(bx+12,by+34,bw-24,10,d/a,s.c);tx(d+' of '+a,bx+12,by+61,'#bbb',11);tx('See what\'s left',bx+bw-12,by+61,hv?'#ffe080':'#8a7a5a',10,'right');
   BT.push({x:bx,y:by,w:bw,h:72,fn:()=>{CLV={s:i,pg:0,left:ok?0:1};sfx('click')}})})}
 else{const s=CLSEC[CLV.s],all=s.l(),d=all.filter(r=>r[1]).length,L=CLV.left?all.filter(r=>!r[1]):all,np=Math.max(1,Math.ceil(L.length/CLPP));CLV.pg=cl(CLV.pg,0,np-1);
  btn(x+14,y+8,70,24,'< Back',()=>{CLV={s:-1,pg:0,left:0}});tx(s.n.toUpperCase(),x+98,y+27,'#ffd860',16);tx(d+' of '+all.length+' done',x+w-206,y+26,'#ddd',12,'right');
  btn(x+w-196,y+8,148,24,CLV.left?'Showing what\'s left':'Showing everything',()=>{CLV.left=CLV.left?0:1;CLV.pg=0},CLV.left?'#7a5a2a':null);
  if(!L.length)tx('Nothing left here. All done!',x+w/2,y+h/2,'#8d8',16,'center');
  L.slice(CLV.pg*CLPP,CLV.pg*CLPP+CLPP).forEach(([n,ok,how],i)=>{const bw=(w-38)/2,bx=x+14+(i%2)*(bw+10),by=y+44+Math.floor(i/2)*34;inset(bx,by,bw,30,ok?'#2c3418':null);tx(ok?'✔':'·',bx+14,by+20,ok?'#8fe08f':'#887',14,'center');
   ctx.font='12px "Courier New",monospace';txFit(n,bx+28,by+20,ok?'#cfe8b8':'#fff',12,'left',ok?bw-36:Math.min(210,bw-36));if(!ok&&how)txFit(how,bx+bw-8,by+20,'#a89878',10,'right',bw-250+0)});
  btn(x+w-214,y+h-40,50,28,'<',()=>{CLV.pg--},null,CLV.pg<1);tx('Page '+(CLV.pg+1)+' of '+np,x+w-114,y+h-21,'#ddd',12,'center');btn(x+w-64,y+h-40,50,28,'>',()=>{CLV.pg++},null,CLV.pg>=np-1)}}
/* the cape: cream and gold, every colour of the log's sections along its hem, and gold stars left behind you as you walk (show only) */
function doneIcon(){const ft=performance.now()/1000,g=ctx.createRadialGradient(0,4,2,0,4,25);g.addColorStop(0,'rgba(255,230,140,.5)');g.addColorStop(1,'rgba(255,230,140,0)');ctx.fillStyle=g;ctx.fillRect(-25,-21,50,46);
 const tr=(w,h,f)=>{ctx.fillStyle=f;ctx.beginPath();ctx.moveTo(-w,-18);ctx.lineTo(w,-18);ctx.lineTo(w+6,h);ctx.lineTo(-w-6,h);ctx.fill()},gr=ctx.createLinearGradient(0,-16,0,18);gr.addColorStop(0,'#c8b070');gr.addColorStop(1,'#fff8e0');tr(12,19,'#6a5020');tr(10,17,gr);
 CLSEC.forEach((s,i)=>{const w=29/CLSEC.length;ctx.fillStyle=s.c;ctx.fillRect(-14.5+i*w,12,w+.3,4)});ctx.fillStyle='#e8c040';ctx.fillRect(-11,-18,22,3);ctx.fillRect(-15,16,30,2);
 spStar(0,-1,7,ft*.4,'#e0a820');spStar(0,-1,4,-ft*.4,'#fff6c8')}
const CLTR=[];
function starTrail(p,on){const k=p.slot||0,L=CLTR[k]||(CLTR[k]=[]),now=performance.now()/1000;if(on){const q=L[L.length-1];if(!q||Math.hypot(q.x-p.x,q.y-p.y)>13)L.push({x:p.x+(Math.random()-.5)*12,y:p.y+10-Math.random()*14,t:now,s:1.6+Math.random()*2})}
 while(L.length&&now-L[0].t>1.1)L.shift();for(const q of L){const a=(now-q.t)/1.1;ctx.globalAlpha=1-a;spStar(q.x,q.y-a*10,q.s*(1-a*.4),a*3+q.s,'#ffe070')}ctx.globalAlpha=1}
