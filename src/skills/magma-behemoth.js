/* ===== the magma behemoth =====
   (it2, 2026-12-15) A skilling boss in the Magma Hollow (zone MGZ), through the fiery gap on the mine's last level. You feed it ore (1 point),
   bars (3) or anything smithed at an anvil (5 for every bar in it), each times its metal's rank (MGT). Every point also fills it up: at MGFULL it
   erupts, for Mining, Smithing and Crafting XP, bonus points and a 1 in 200 chance of the Magma pup. Points buy the Magma set from Forgekeeper
   Ignar (npcs/forgekeeper.js). All on your own computer, like mining; only the hollow's way in and the Behemoth being solid are the world's.
   G.mag = {p: points, h: how full, n: eruptions} */
const MGT={copper:1,tin:1,bronze:1,iron:2,coal:2,steel:3,gold:3,mithril:4,adamant:5,rune:6},MGFULL=600,MGXP=800,MGBON=60,MGPET=1/200,MGCOST=[2000,4000,3000];
let MGFX={chew:0,er:0},MGPG=0;
function magV(id){if(!id)return 0;const [t,a]=id.split(':');if(t==='n')return MGT[a]||0;if(t==='B')return 3*(MGT[a]||0);
 const r=SMR.find(q=>q.id===id);return r?r.need.reduce((s,[q,n])=>s+(q[0]==='B'?5*n*(MGT[q.slice(2)]||0):0),0):0}
function magList(){const S=new Set();for(const v of G.inv)if(v&&magV(sBase(v)))S.add(sBase(v));for(const k of ['ore','bar'])if(sackOn(G,k))for(const v of skL(G,k))if(v&&magV(sBase(v)))S.add(sBase(v));
 return [...S].map(id=>({id,n:hasN(id),v:magV(id)})).filter(o=>o.n>0).sort((a,b)=>a.v-b.v)}
function magFeed(id,n){const v=magV(id);n=Math.min(n,hasN(id));if(!v||n<1)return;takeId(id,n);const M=G.mag;M.p+=v*n;M.h+=v*n;MGFX.chew=performance.now();let k=0;while(M.h>=MGFULL){M.h-=MGFULL;k++}
 sfx('eat');burst(MGB[0],MGB[1]+40,10,['#ff7a20','#ffc040','#fff0a0'],120,.6,60);if(k)magErupt(k);else note('The Behemoth swallows '+n+' '+iName(id).toLowerCase()+'. +'+(v*n).toLocaleString()+' points.',2.5);save()}
function magErupt(k){const M=G.mag;M.n+=k;M.p+=MGBON*k;MGFX.er=performance.now();for(const s of MAGK){G.xp[s]+=sxp(s,MGXP*k);lvl(s)}
 shake=Math.max(shake||0,10);sfx('boss');for(let i=0;i<4;i++)burst(MGB[0]+(i-1.5)*26,MGB[1]-30,30,['#ff5a10','#ff9a30','#ffd860','#fff4c0'],300,1.3,260);
 note('The Magma Behemoth erupts'+(k>1?' '+k+' times':'')+'! +'+(MGXP*k).toLocaleString()+' Mining, Smithing and Crafting XP, +'+MGBON*k+' bonus points.',5);
 for(let i=0;i<k;i++)if(Math.random()<MGPET){magPup();break}
 if(state==='shop')toTown()} /* back out to the hollow, to see it */
function magPup(){const id='e:'+PETS.findIndex(q=>q.sk==='magma');G.log[id]=1;wLoot(id);note('Something small climbs out of the lava: a Magma pup wants to follow you! Press E to open the box.',6);splat(P.x,P.y-96,'PET DROP!','#9fe8ff');rareLog('You got a pet: Magma pup!',id)}
/* feeding it: what you carry that it eats */
function shopMagma(){const M=G.mag,L=magList(),x=W/2-372,w=744,per=10,pgs=Math.max(1,Math.ceil(L.length/per));MGPG=Math.max(0,Math.min(MGPG,pgs-1));
 card(x,92,w,66);tx('Hunger',x+16,114,'#ffb060',12);inset(x+80,102,w-300,16);const f=M.h/MGFULL,gr=ctx.createLinearGradient(x+81,0,x+80+w-300,0);gr.addColorStop(0,'#a82a0a');gr.addColorStop(1,'#ffb030');ctx.fillStyle=gr;ctx.fillRect(x+81,103,(w-302)*f,14);
 tx(M.h+' / '+MGFULL,x+80+(w-300)/2,114,'#fff',10,'center');tx('Points: '+M.p.toLocaleString(),x+w-16,114,'#ffd860',13,'right');
 tx('Ore 1 point, bars 3, smithed gear 5 for each bar in it; better metals are worth up to 6 times that.',x+16,136,'#c8b090',10);tx('When it is full it erupts: XP in three skills, bonus points and a chance of a pet.',x+16,151,'#c8b090',10);
 if(!L.length){card(x,166,w,120);tx('You have nothing it eats.',W/2,212,'#ddd',13,'center');tx('Bring ore, bars, or weapons, armour and tools you can smith at an anvil.',W/2,236,'#aaa',11,'center')}
 L.slice(MGPG*per,MGPG*per+per).forEach((o,i)=>{const cx=x+(i%2)*(w/2+4),cy=166+Math.floor(i/2)*52,cw=w/2-4;card(cx,cy,cw,46);drawIcon(mkS(o.id,1),cx+6,cy+5,36);tx(iName(o.id)+(o.n>1?' x'+o.n:''),cx+50,cy+20,'#fff',11);
  tx(o.v+' point'+(o.v>1?'s':'')+(o.n>1?' each, '+(o.v*o.n).toLocaleString()+' in all':''),cx+50,cy+36,'#ffb060',10);
  btn(cx+cw-132,cy+9,68,28,'Feed 1',()=>magFeed(o.id,1),'#5a2a14');btn(cx+cw-58,cy+9,50,28,'All',()=>magFeed(o.id,o.n),'#8a3010')});
 if(pgs>1){btn(W/2-90,430,60,26,'<',()=>{MGPG--},'#4a3018',MGPG<=0);tx((MGPG+1)+' / '+pgs,W/2,447,'#ccc',11,'center');btn(W/2+30,430,60,26,'>',()=>{MGPG++},'#4a3018',MGPG>=pgs-1)}}
SHOPFN.mg=shopMagma;
/* Forgekeeper Ignar: the set for points */
function magBuy(p){const M=G.mag,id='a:'+MAGSET+':'+p,c=MGCOST[p];if(M.p<c)return note('You need '+(c-M.p).toLocaleString()+' more points. Feed the Behemoth!',3);if(!invAdd(id))return note('Your inventory is full!');M.p-=c;G.log[id]=1;sfx('drop');note('You trade your points for the '+iName(id)+'.',3);save()}
function shopFk(){const M=G.mag,x=W/2-330;tx('Your points: '+M.p.toLocaleString()+'   ·   Eruptions: '+M.n,W/2,112,'#ffd860',13,'center');
 ['Visor','Forgeplate','Greaves'].forEach((l,p)=>{const id='a:'+MAGSET+':'+p,cx=x+p*224,own=owned(id);card(cx,128,212,190);drawIcon(id,cx+70,140,72);tx(iName(id),cx+106,232,'#ffb060',13,'center');tx(MGCOST[p].toLocaleString()+' points',cx+106,252,M.p>=MGCOST[p]?'#9d9':'#f88',12,'center');
  btn(cx+36,270,140,34,own?'Buy another':'Buy',()=>magBuy(p),'#6a2a10',M.p<MGCOST[p]);if(inR(cx+66,136,80,80))tip=iTip(id)});
 card(x,330,660,84);tx('The whole Magma set counts as the mining, smithing and crafting sets at once:',W/2,354,'#ddd',11,'center');tx('+15% XP and a 10% chance of twice the goods in all three, and +10% move speed.',W/2,372,'#ffd860',11,'center');
 const pi=PETS.findIndex(q=>q.sk==='magma');tx(owned('e:'+pi)||G.pet===pi?'You have the Magma pup. It likes you.':'Each eruption has a 1 in 200 chance of a Magma pup (+3% XP in all three).',W/2,396,'#9fe8ff',11,'center')}
SHOPFN.fk=shopFk;
/* ---- how it looks ---- */
function magFloor(g){for(const [x,y,r] of MGPOOL){for(const [k,c] of [[1.16,'#140806'],[1.06,'#5a1a08'],[1,'#c83a0a'],[.86,'#ff6a18'],[.62,'#ffa030']]){g.fillStyle=c;g.beginPath();for(let a=0;a<=24;a++){const t=a/24*Math.PI*2,q=r*k*(1+.07*Math.sin(t*5+x)+.05*Math.sin(t*3+y));a?g.lineTo(x+Math.cos(t)*q,y+Math.sin(t)*q):g.moveTo(x+Math.cos(t)*q,y+Math.sin(t)*q)}g.fill()}}
 for(let i=0;i<26;i++){let x=30+Math.random()*740,y=60+Math.random()*460;for(let k=0;k<7;k++){g.fillStyle=k%2?'#8a2a08':'#ff6a18';g.fillRect(Math.round(x),Math.round(y),4,3);x+=3+Math.random()*4;y+=(Math.random()-.5)*8}}}
const magGap3=()=>[].concat(sph3(-30,0,-12,24,'#3e3448',{sy:1.5,n:8,m:5}),sph3(30,0,-12,24,'#42384c',{sy:1.4,n:8,m:5}),sph3(0,44,-14,24,'#362c40',{sy:.7,n:8,m:5}),box3(-17,0,-8,17,44,-5,'#ff6a18',{e:1}),box3(-11,0,-5,11,36,-4,'#ffa030',{e:1}),box3(-5,0,-4,5,26,-3,'#ffe080',{e:1}));
function magEmb(x,y,n,w,h,t,s){const o=ctx.globalCompositeOperation;ctx.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const p=(t*(.22+(i%5)*.05)+i*.37)%1,a=(1-p)*.8;ctx.fillStyle=i%3?'rgba(255,130,40,'+a+')':'rgba(255,220,120,'+a+')';ctx.fillRect(x+Math.sin(i*7.3+t*.9)*w,y-p*h,s,s)}ctx.globalCompositeOperation=o}
function magGap(t){UP3.push({wx:680,wy:452,f:()=>{U3(680,452);m3('maggap',magGap3,680,452,0,8,false,{st:1});const b=.5+.5*Math.sin(t*3),g=ctx.createRadialGradient(680,434,4,680,434,60);g.addColorStop(0,'rgba(255,150,50,'+(.3+.2*b)+')');g.addColorStop(1,'rgba(255,80,20,0)');ctx.fillStyle=g;ctx.fillRect(620,374,120,120);magEmb(680,450,14,18,60,t,2)}})}
/* the Behemoth: a mountain of dark rock rising from its pool, molten cracks, burning eyes and a furnace of a mouth. o: how far its mouth is open (0-3) */
function behem3(o){const D='#2e2226',M_='#3c2c30',L_='#4c383c',H_='#ff7a20',Y='#ffd060',F=[],a=q=>{for(const f of q)F.push(f)},j=o*2.6;
 a(sph3(0,10,-8,50,D,{sy:.8,n:12,m:8}));a(sph3(-30,22,-4,28,M_,{n:9,m:6}));a(sph3(30,22,-4,28,M_,{n:9,m:6}));a(sph3(0,40,-6,34,M_,{sy:.9,n:11,m:7}));
 a(sph3(0,72,8,25,L_,{sy:.85,n:11,m:7})); /* head */
 a(box3(-16,57-j,20,16,63-j,36,D));for(let i=-2;i<=2;i++)a(lat3(i*6,63-j,33,1.8,0,5,5,'#e8d8b0')); /* the jaw and its teeth */
 a(box3(-14,62-j,18,14,66,32,H_,{e:1}));a(box3(-9,63-j,32,9,65,33,Y,{e:1})); /* the furnace */
 a(box3(-17,66,16,17,73,34,M_));for(const i of [-10,-3.5,3.5,10])a(grp3({x:i,y:66,z:32,rx:Math.PI},lat3(0,0,0,1.8,0,5,5,'#e8d8b0')));
 for(const d of [-1,1]){a(sph3(d*9,79,28,4,Y,{e:1,n:8,m:5}));a(sph3(d*9,79,31,1.6,'#2a0a04',{n:6,m:4}));a(grp3({x:d*9,y:84,z:28,rz:d*.35},box3(-6,-1,-4,6,2.5,5,D))); /* eyes, brows */
  a(grp3({x:d*17,y:88,z:0,rz:-d*.6},lat3(0,0,0,6,0,26,7,D)));a(grp3({x:d*17,y:88,z:0,rz:-d*.6},lat3(0,17,0,2.6,0,10,6,H_,{e:1}))); /* horns, hot at the tips */
  a(sph3(d*50,24,10,17,M_,{n:9,m:6}));a(sph3(d*58,10,28,14,L_,{n:8,m:5}));a(sph3(d*54,4,44,13,D,{sy:.8,n:8,m:5}));for(const q of [-7,0,7])a(sph3(d*54+q,3,54,5,L_,{n:6,m:4}))} /* arms and fists on the pool's edge */
 for(const [x,y,z,w,h] of [[-3,22,39,5,20],[-16,34,30,12,4],[6,40,30,13,4],[-22,18,32,4,14],[18,16,33,4,18],[-34,32,22,12,3],[24,34,22,12,3]])a(box3(x,y,z,x+w,y+h,z+3,H_,{e:1})); /* molten cracks */
 a(lat3(0,60,-18,14,9,26,9,D));a(lat3(0,86,-18,7,7,1.5,9,H_,{e:1})); /* the vent on its back */
 return F}
function magDraw(t){const now=performance.now(),er=now-MGFX.er<4000&&MGFX.er,ch=now-MGFX.chew<900&&MGFX.chew,[x,y]=MGB;
 UP3.push({wx:x,wy:y+30,f:()=>{U3(x,y);const o=er?3:ch?Math.abs(Math.round(Math.sin((now-MGFX.chew)/110)*3)):Math.round(.6+.6*Math.sin(t*1.1)),full=G.mag.h/MGFULL;ctx.translate(0,Math.sin(t*1.1)*1.5+(er?Math.sin(t*50)*2:0));m3('behem:'+o,()=>behem3(o),x,y,0,8,false,{st:1});
  const b=.5+.5*Math.sin(t*1.6),g=ctx.createRadialGradient(x,y-40,10,x,y-40,120),c=ctx.globalCompositeOperation;g.addColorStop(0,'rgba(255,120,30,'+(.1+.18*full+.08*b+(er?.35:0))+')');g.addColorStop(1,'rgba(255,60,10,0)');ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(x-120,y-160,240,240);ctx.globalCompositeOperation=c;magEmb(x,y-70,er?60:10+Math.round(20*full),er?70:40,er?190:90,er?t*3:t,er?4:2)}});
 for(const [px_,py_,r] of MGPOOL.slice(1))UP3.push({wx:px_,wy:py_-r,f:()=>{U3(px_,py_);magEmb(px_,py_,8,r*.7,50,t+px_,2)}});
 zt(()=>{const s=w2s(x,y+96),w=130;ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(s[0]-w/2-1,s[1]-5,w+2,10);ctx.fillStyle='#ff8a28';ctx.fillRect(s[0]-w/2,s[1]-4,w*G.mag.h/MGFULL,8);tx('MAGMA BEHEMOTH',s[0],s[1]-10,'#ffb060',11,'center')})}
