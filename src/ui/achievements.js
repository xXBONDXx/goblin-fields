/* achievements (the 1.0 plan, it2 2026-12-24: "acheivements ... are good work on that"). Each line of ACH: k = the key kept in the save (never rename or
   reuse one), t = its page (ACHT), n / d = name and what to do, s = 1-3 stars, v() = [how far, how much is needed], read from what the save already
   records. G.ach = {key: 1} once done, for good, or null for a save from before them: that one gets everything it has already done at once, with one
   message (achStep). Your own save and screen only: nothing here is in the online world, and they pay nothing. Opened with the cup left of COMBAT STYLE. */
const ACHT=[['fight','Fighting'],['skill','Skills'],['world','World'],['coll','Collecting'],['quest','Quests']],ACHPT=[0,5,10,25],ACHPP=8;let ACHV=null,ACHC=0;
const achSk=()=>Object.keys(G.lv),achMin=(l,n)=>[achSk().filter(k=>G.lv[k]>=l).length,n==null?achSk().length:n],achSum=a=>(a||[]).reduce((s,v)=>s+(+v||0),0),
 achLog=f=>{let n=0;for(const id in G.log)if(G.log[id]&&f(id))n++;return n},achYes=v=>[v?1:0,1];
const ACH=(()=>{const L=[],a=(t,k,s,n,d,v)=>L.push({t,k,s,n,d,v}),bosses=()=>achSum(G.kc)+achSum(G.spk)+achSum(G.rbk),rich=()=>(G.bank||0)+(G.purse||0),rb=()=>(G.rbk||[]).filter(v=>v>0).length;
 for(const [l,s,n] of [[10,1,'Getting the hang of it'],[25,1,'Seasoned fighter'],[50,2,'Feared fighter'],[75,2,'Champion'],[100,3,'Nothing left to fear']])a('fight','cmb'+l,s,n,'Reach combat level '+l,()=>[cmbLv(G),l]);
 a('fight','dg1',1,'The king is dead','Clear Goblin Fields',()=>achYes(G.clr[0]));
 for(const [n,s,t] of [[3,1,'Dungeon crawler'],[6,2,'Dungeon master']])a('fight','dg'+n,s,t,'Clear '+n+' different dungeons',()=>[G.clr.filter(Boolean).length,n]);
 a('fight','dgall',3,'No door left shut','Clear every one of Captain Garrick\'s dungeons',()=>[G.clr.filter(Boolean).length,AREAS.length]);
 a('fight','hard1',2,'The hard way','Clear a dungeon on hard',()=>[(G.hcl||[]).filter(Boolean).length,1]);a('fight','hardall',3,'Harder than the hard way','Clear every one of Captain Garrick\'s dungeons on hard',()=>[(G.hcl||[]).filter(Boolean).length,AREAS.length]);
 for(const [n,s,t] of [[10,1,'Boss hunter'],[100,2,'Boss slayer'],[500,3,'Bosses hide from you']])a('fight','boss'+n,s,t,'Beat '+n+' bosses in all',()=>[bosses(),n]);
 DGN.forEach((q,i)=>a('fight','fl'+q.id,3,'Bottom of the '+q.s,'Clear all '+SPFN+' floors: '+q.n,()=>[(G.spc||[]).slice(i*SPFN,i*SPFN+SPFN).filter(Boolean).length,SPFN]));
 a('fight','keep1',2,'All the way up','Climb every floor of the Old Keep',()=>achYes(G.kpc>0));a('fight','keep10',3,'The keep knows you','Climb the Old Keep 10 times',()=>[G.kpc|0,10]);
 a('fight','may5',1,'Mayhem','Beat 5 bosses in one run of Boss Mayhem',()=>[G.mbw|0,5]);a('fight','may15',3,'Pure mayhem','Beat 15 bosses in one run of Boss Mayhem',()=>[G.mbw|0,15]);
 a('fight','cha10',2,'Calm in the chaos','Reach wave 10 in Chaos',()=>[G.cbw|0,10]);
 a('fight','rb1',2,'Colour in the grey','Beat a boss of the Forgotten Realm',()=>[rb(),1]);a('fight','rb10',3,'The realm remembers you','Beat 10 different bosses of the Forgotten Realm',()=>[rb(),10]);
 a('fight','rball',3,'Ruler of nothing','Beat every boss of the Forgotten Realm',()=>[rb(),RBS.length]);a('fight','fone',3,'Remembered','Beat the Forgotten One',()=>achYes(G.fok>0));
 for(const [l,s,n] of [[25,1,'Promising'],[50,1,'Skilled'],[75,2,'Expert']])a('skill','any'+l,s,n,'Reach level '+l+' in any skill',()=>[Math.max(...achSk().map(k=>G.lv[k])),l]);
 a('skill','five50',2,'Many talents','Reach level 50 in 5 skills',()=>achMin(50,5));a('skill','all25',2,'A bit of everything','Reach level 25 in every skill',()=>achMin(25));a('skill','all50',3,'Good at everything','Reach level 50 in every skill',()=>achMin(50));
 for(const k in newG().lv)a('skill','m_'+k,3,'Master of '+SK[k],'Reach '+SK[k]+' level '+MAXLV,()=>[G.lv[k],MAXLV]);
 a('skill','allmax',3,'Master of all','Reach level '+MAXLV+' in every skill',()=>achMin(MAXLV));
 for(const [n,s,t] of [[3,1,'Stepping stones'],[10,2,'Well travelled']])a('world','tps'+n,s,t,'Find '+n+' teleport stones outside town',()=>[TPS.filter(q=>q.id!=='town'&&tpsHas(q.id)).length,n]);
 a('world','tpsall',3,'A stone\'s throw from anywhere','Find every teleport stone',()=>[TPS.filter(q=>q.id!=='town'&&tpsHas(q.id)).length,TPS.length-1]);
 for(const [n,s,t] of [[5,1,'Past the gate'],[20,2,'Explorer'],[45,3,'The world is yours']])a('world','fog'+n,s,t,'Uncover '+n+'% of the world map',()=>[achFog(),n]);
 a('world','horse',2,'Giddy up','Own a horse',()=>achYes(G.horse>=0));a('world','inn',1,'A bed for the night','Rent a room at an inn',()=>achYes(G.inn>=0));a('world','rift',3,'What did you wake up?','Repair the portal to the Forgotten Realm',()=>achYes(G.rift===1));
 for(const [n,s,t] of [[25,1,'Pack rat'],[100,2,'Collector'],[250,3,'Museum piece']])a('coll','log'+n,s,t,'Put '+n+' different items in your collection log',()=>[achLog(()=>true),n]);
 for(const [n,s,t] of [[1,1,'One of a kind'],[10,2,'Treasure hunter'],[40,3,'Hoarder of legends']])a('coll','uq'+n,s,t,n>1?'Find '+n+' different unique items':'Find a unique item',()=>[achLog(UNQ),n]);
 for(const [n,s,t] of [[1,1,'A new friend'],[5,2,'Full house']])a('coll','pet'+n,s,t,n>1?'Find '+n+' different pets':'Find a pet',()=>[achLog(id=>id.startsWith('e:')),n]);
 a('coll','ph5',1,'Bubbling over','Discover 5 potions',()=>[PHR.filter(r=>G.ph.j[r.k]).length,5]);a('coll','phall',3,'Every bottle on the shelf','Discover every potion',()=>[PHR.filter(r=>G.ph.j[r.k]).length,PHR.length]);
 for(const [n,s,t] of [[1e4,1,'Pocket money'],[1e5,1,'Comfortable'],[1e6,2,'Millionaire'],[1e7,3,'Marigold\'s favourite']])a('coll','rich'+n,s,t,'Have '+n.toLocaleString('en-US')+' coins at once',()=>[rich(),n]);
 a('quest','tut',1,'Read the book','Finish Sir Tutor Orial\'s quest',()=>achYes(G.tut===2));
 for(const [n,s,t] of [[1,1,'Somebody asked nicely'],[5,2,'Helping hand'],[15,3,'Friend of everybody']])a('quest','ql'+n,s,t,n>1?'Finish '+n+' quests':'Finish a quest',()=>[QLO.filter(qlDone).length,n]);
 a('quest','qlall',3,'Nothing left to ask','Finish every quest',()=>[QLO.filter(qlDone).length,QLO.length]);a('quest','bless',3,'Blessed','Finish the quest of Moonshadow Abbey',()=>achYes(G.bls&&G.bls.s===3));
 a('quest','house',2,'Home, sweet home','Own the house in town',()=>achYes(G.house.own));a('quest','craft',2,'A room of one\'s own','Build the crafting room',()=>achYes(G.house.cr));a('quest','vault',2,'Safe as houses','Build the biggest storage chest',()=>[G.house.chest|0,CHEST.length]);
 return L})();
function achFog(){let n=0;for(let i=0;i<FOGB.length;i++)n+=FOGB[i]?1:0;return Math.floor(n/FOGB.length*100)}
const achDone=q=>!!(G.ach&&G.ach[q.k]),achPts=L=>L.reduce((s,q)=>s+ACHPT[q.s],0);
/* about once a second, wherever you are. A fight's own news comes first: what you did there is told when you're back in town */
function achStep(dt){ACHC-=dt;if(ACHC>0||PRED||!G||!P||state==='play')return;ACHC=1.2;const old=!G.ach||typeof G.ach!=='object'||Array.isArray(G.ach);if(old)G.ach={};
 const N=ACH.filter(q=>{if(G.ach[q.k])return false;const [a,b]=q.v();return a>=b});if(!N.length)return;for(const q of N)G.ach[q.k]=1;save();
 if(old)return note('Achievements are here, and you had already done '+N.length+'! Click the cup at the top right.',5);
 sfx('level',300);burst(P.x,P.y-40,40,['#ffd860','#fff2a0','#e8a030'],190,1.1,-30);note(N.length>1?N.length+' achievements: '+N.map(q=>q.n).slice(0,2).join(', ')+(N.length>2?' and more':'')+'!':'Achievement: '+N[0].n+'! ('+N[0].d+')',4.5)}
const achOpen=()=>{ENC=null;CLV=null;ACHV={t:0,pg:0};sfx('click')};
function achCup(x,y,s,c){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.strokeStyle=c;ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(-4.2,-2.6,2.4,1.2,5);ctx.stroke();ctx.beginPath();ctx.arc(4.2,-2.6,2.4,-1.9,1.9);ctx.stroke();
 ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-4.4,-6);ctx.lineTo(4.4,-6);ctx.quadraticCurveTo(4.2,1.4,1,2.2);ctx.lineTo(1,4.4);ctx.lineTo(3.6,4.4);ctx.lineTo(3.6,6.4);ctx.lineTo(-3.6,6.4);ctx.lineTo(-3.6,4.4);ctx.lineTo(-1,4.4);ctx.lineTo(-1,2.2);ctx.quadraticCurveTo(-4.2,1.4,-4.4,-6);ctx.fill();ctx.restore()}
/* the button in the side panel's top row */
function achBtn(x){const bx=x+27,by=2,h=inR(bx,by,20,18),o=!!(ACHV||CLV);ctx.fillStyle=o?'#6a5028':h?'#4a3820':'#1a120a';ctx.fillRect(bx,by,20,18);ctx.strokeStyle='#a8843c';ctx.lineWidth=1;ctx.strokeRect(bx+.5,by+.5,19,17);achCup(bx+10,by+9,1,h||o?'#ffe080':'#d8b860');
 BT.push({x:bx,y:by,w:20,h:18,fn:()=>{if(ACHV||CLV)ACHV=CLV=null;else achOpen()}});if(h)tip=['Achievements and completion log','Achievements: '+ACH.filter(achDone).length+' of '+ACH.length,'Everything: '+(c=>clPct(c.d,c.a))(clCount())]}
function drawAch(){const [x,y,w,h]=CUIR;BT=BT.filter(b=>b.x>=W);if(inR(x,y,w,h))tip=null;ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(0,0,W,H);card(x,y,w,h);
 const D=ACH.filter(achDone);achCup(x+26,y+20,1.3,'#ffd860');tx('ACHIEVEMENTS',x+44,y+26,'#ffd860',16);tx(D.length+' of '+ACH.length+' done  ·  '+achPts(D)+' of '+achPts(ACH)+' points',x+w-206,y+25,'#ddd',12,'right');btn(x+w-38,y+8,26,24,'X',()=>{ACHV=null},'#6a2a1a');btn(x+w-196,y+8,148,24,'Completion log',clOpen);
 ACHT.forEach(([k,n],i)=>{const L=ACH.filter(q=>q.t===k);btn(x+14+i*150,y+42,144,28,n+'  '+L.filter(achDone).length+'/'+L.length,()=>{ACHV.t=i;ACHV.pg=0},ACHV.t===i?'#7a5a2a':null)});
 const L=ACH.filter(q=>q.t===ACHT[ACHV.t][0]),np=Math.ceil(L.length/ACHPP);ACHV.pg=cl(ACHV.pg,0,np-1);
 L.slice(ACHV.pg*ACHPP,ACHV.pg*ACHPP+ACHPP).forEach((q,i)=>{const bw=(w-38)/2,bx=x+14+(i%2)*(bw+10),by=y+80+Math.floor(i/2)*76,ok=achDone(q),[a,b]=q.v();inset(bx,by,bw,70,ok?'#3a3016':null);if(ok){ctx.strokeStyle='#c8a040';ctx.strokeRect(bx+.5,by+.5,bw-1,69)}
  achCup(bx+26,by+34,2.4,ok?'#ffd860':'#4a4034');txFit(q.n,bx+54,by+20,ok?'#ffe080':'#fff',14,'left',bw-54-50);tx('★'.repeat(q.s),bx+bw-8,by+20,ok?'#ffd860':'#8a7a5a',12,'right');txFit(q.d,bx+54,by+37,'#ccc',11,'left',bw-62);
  if(ok)tx('Done',bx+54,by+57,'#8d8',11);else if(b>1){const f=Math.min(1,a/b);ctx.fillStyle='#111';ctx.fillRect(bx+54,by+48,bw-54-126,9);ctx.fillStyle='#c8a040';ctx.fillRect(bx+54,by+48,(bw-54-126)*f,9);txFit(Math.min(a,b).toLocaleString('en-US')+' / '+b.toLocaleString('en-US'),bx+bw-8,by+57,'#ddd',11,'right',112)}else tx('Not yet',bx+54,by+57,'#998',11)});
 btn(x+w-214,y+h-40,50,28,'<',()=>{ACHV.pg--},null,ACHV.pg<1);tx('Page '+(ACHV.pg+1)+' of '+np,x+w-114,y+h-21,'#ddd',12,'center');btn(x+w-64,y+h-40,50,28,'>',()=>{ACHV.pg++},null,ACHV.pg>=np-1)}
