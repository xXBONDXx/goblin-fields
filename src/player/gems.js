/* ===== enhanced gems =====
   (it2, 2026-12-15) Every boss unique (UNQ) has 3 gem slots: G.gem[id] = up to 3 kinds, kept by item like G.dur. Gems are items J:<kind>, an extra
   roll on top of the boss's own drop (GEMD: boss -> [kind, 1 in N]; every player rolls, egRoll), in a hot pink box (GEMC). They're set and taken out
   for free at the Gemsetter's bench; one item can't hold two of a kind. Stat gems add up over what you have on (gemSt; a weapon's count while you
   use its style); weapon gems (wp: where they go, st: the styles) change the attack and go to the fight as bits in the kit, wg[style] (GBIT, kG).
   gemBounce, gemSplit and gemFire are part of the fight: + - * / sqrt, dsin / dcos only */
const GMK={atk:{n:'Enhanced attack gem',s:'attack',c:'#e84a3a',v:.04,d:'+4% melee damage'},mag:{n:'Enhanced magic gem',s:'magic',c:'#4a8aff',v:.04,d:'+4% magic damage'},rng:{n:'Enhanced ranged gem',s:'ranged',c:'#4ac84a',v:.04,d:'+4% ranged damage'},
 def:{n:'Enhanced defence gem',s:'defence',c:'#b8c0c8',v:.03,d:'3% less damage taken from every style'},as:{n:'Enhanced attack speed gem',s:'attack speed',c:'#ffd040',v:.03,d:'+3% attack speed'},mv:{n:'Enhanced move speed gem',s:'move speed',c:'#40e0d0',v:.03,d:'+3% move speed'},
 bounce:{n:'Enhanced bounce gem',s:'bounce',c:'#b060ff',wp:'a unique bow or staff',st:['ranged','magic'],d:'Shots bounce on to a second foe'},arc:{n:'Enhanced wide arc gem',s:'wide arc',c:'#ff9a50',wp:'a unique melee weapon',st:['melee'],d:'Swings hit a much wider arc'},
 fire:{n:'Enhanced fire gem',s:'fire',c:'#ff5a10',wp:'any unique weapon',st:['melee','ranged','magic'],d:'Hits set foes on fire'},pierce:{n:'Enhanced pierce gem',s:'pierce',c:'#e8f0ff',wp:'a unique bow',st:['ranged'],d:'Arrows go through one more foe'},
 split:{n:'Enhanced split gem',s:'split',c:'#ff70e0',wp:'a unique staff',st:['magic'],d:'Spells split in two (65% damage each)'}};
const GBIT={bounce:1,arc:2,fire:4,pierce:8,split:16},GEMST={melee:'atk',ranged:'rng',magic:'mag'},GSPLD=.65;
const GEMD={gking:[['atk',50]],lich:[['mag',50]],drake:[['rng',50]],frostq:[['def',60]],webq:[['as',70]],serpent:[['mv',70]],pharaoh:[['mag',50],['fire',125]],dknight:[['atk',50],['arc',150]],stormg:[['rng',50],['pierce',150]],dragon:[['def',60],['fire',125]],
 spb1:[['rng',50]],spb2:[['mag',50]],spb3:[['as',70],['arc',150]],spb4:[['mv',70],['bounce',175]],spb5:[['def',60],['split',200]],
 dfb1:[['atk',50],['fire',125]],dfb2:[['rng',50],['pierce',150]],dfb3:[['as',70],['arc',150]],dfb4:[['mag',50],['split',200]],dfb5:[['def',60],['bounce',175]],
 svb1:[['atk',50],['fire',125]],svb2:[['rng',50],['split',200]],svb3:[['mag',50],['bounce',175]],svb4:[['mv',70],['arc',150]],svb5:[['def',60],['pierce',150]],
 hdb1:[['atk',50],['bounce',175]],hdb2:[['rng',50],['arc',150]],hdb3:[['mag',50],['pierce',150]],hdb4:[['as',70],['split',200]],hdb5:[['def',60],['fire',125]], /* the Sunken Hoard */
 htb1:[['atk',50],['arc',150]],htb2:[['mag',50],['split',200]],htb3:[['as',70],['bounce',175]],htb4:[['rng',50],['pierce',150]],htb5:[['def',60],['fire',125]],
 rb1:[['atk',50],['bounce',150]],rb2:[['rng',50],['fire',125]],rb3:[['mag',50],['arc',150]],rb4:[['def',60],['split',175]],rb5:[['atk',50],['as',70]],rb6:[['mv',70],['pierce',150]],rb7:[['mag',50],['split',175]],rb8:[['rng',50],['bounce',150]],rb9:[['def',60],['fire',125]],rb10:[['mag',50],['as',70]],rb11:[['rng',50],['pierce',150]],rb12:[['mag',50],['split',175]],rb13:[['rng',50],['bounce',150]],rb14:[['mv',70],['arc',150]],rb15:[['def',60],['fire',125]],rb16:[['as',70],['fire',125]],rb17:[['atk',50],['arc',150]],rb18:[['def',60],['arc',150]],rb19:[['mag',50],['bounce',150]],rb20:[['mag',50],['split',175]],rb21:[['rng',50],['pierce',150]]};
const gemsOf=id=>(G.gem&&G.gem[id]||[]).filter(k=>GMK[k]);
const gemIn=(id,k)=>works(id)&&gemsOf(id).includes(k);
function gemSt(k,s){if(!G.gem||!GMK[k])return 0;let n=0;s=s||G.style;if(G.eq[s]>=0&&gemIn('w:'+s+':'+G.eq[s],k))n++;for(let j=0;j<3;j++)if(G.wr[j]>=0&&gemIn('a:'+G.wr[j]+':'+j,k))n++;if(G.cape&&gemIn(G.cape,k))n++;for(const i of G.ae)if(gemIn('r:'+i,k))n++;return n*GMK[k].v}
function gemW(s){const id='w:'+s+':'+G.eq[s];let b=0;if(G.eq[s]>=0&&works(id))for(const k of gemsOf(id))if(GBIT[k]&&GMK[k].st.includes(s))b|=GBIT[k];return b}
function egRoll(q,e,m){for(const [k,n] of GEMD[e.t]||[]){if(rnd()>=m*taskUp(q,e)*kdv(q,'drop')/n)continue;const id='J:'+k;
  FX.push({x:e.x,y:e.y,r:130,t:.4,col:GEMC});burst(e.x,e.y,50,[GEMC,'#ffb0d8','#ffffff'],220,1.1,60);
  if(!mine(q)){if(q!==P){splat(e.x,e.y-76,pn(q)+': GEM DROP!',GEMC);rareLog(pn(q)+' got an enhanced gem!',id)}continue}
  runDrops.push(id);splat(e.x,e.y-76,'GEM DROP!',GEMC);lootAdd(id,cl(e.x+(GBIT[k]?-38:38),ab(0)+20,ab(1)-20),e.y);rareLog('An enhanced gem! Open the pink box to see which.',id);save()}}
const gemSplit=(p,vx,vy)=>{if(!kG(p,'magic',16))return [[vx,vy]];const c=dcos(.11),s=dsin(.11);return [[vx*c-vy*s,vx*s+vy*c],[vx*c+vy*s,vy*c-vx*s]]};
function gemFire(e,p,s){const b=Math.max(3,Math.round(p.kit.base[s]*.12)),on=(e.burn||0)>0;e.bd=on?Math.max(e.bd||0,b):b;if(!on)e.bk=0;e.burn=Math.max(e.burn||0,3);e.bo=p.slot}
/* the shot has struck e and would stop: on to the nearest other foe in reach, once */
function gemBounce(b,e,L){if(!(b.gb>0)||b.fol)return false;let t=null,td=200;for(const o of L){if(o===e||o.hp<=0||o.dead>0||b.hit.includes(o.id))continue;const d=dist(o.x,o.y,e.x,e.y);if(d<td){td=d;t=o}}
 if(!t)return false;const v=Math.sqrt(b.vx*b.vx+b.vy*b.vy),[ux,uy]=unit(t.x-e.x,t.y-e.y);b.x=e.x;b.y=e.y;b.vx=ux*v;b.vy=uy*v;b.life=Math.max(b.life,.7);b.gb--;b.hit.push(e.id);return true}
/* setting and taking out */
/* how many gem slots: 3 on a boss unique, 1 on a crafted extra weapon (it2, 2026-12-22: stat gems only), none on anything else */
const gemCap=id=>foBrk(gB(id||''))>=0?0:UNQ(id)?3:CRAFTW.has(gB(id))?1:0;
function gemNo(id,k){const g=GMK[k],L=gemsOf(id),n=gemCap(id);if(!g||!n)return 'Only boss uniques and crafted weapons have gem slots.';if(n<3&&g.wp)return 'Crafted weapons take stat gems only.';if(L.includes(k))return 'It already has that gem. Each one can only hold one of a kind.';if(L.length>=n)return n>1?'All '+n+' slots are full: take one out first.':'Its slot is full: take the gem out first.';
 if(g.wp&&(id[0]!=='w'||!g.st.includes(ip(id)[1])))return 'That gem only goes in '+g.wp+'.';if(k==='bounce'&&id==='w:magic:6')return 'Its sunbeam already goes through every foe: nothing to bounce.';return null}
function gemSet(id,k){const no=gemNo(id,k);if(no)return note(no,3);if(hasN('J:'+k)<1)return;takeId('J:'+k,1);G.gem[id]=gemsOf(id).concat([k]);sfx('drop');burst(W/2+120,220,16,[GMK[k].c,GEMC],140,.6,40);note(GMK[k].n+' set. '+GMK[k].d+'.',3);save()}
function gemOut(id,i){const L=gemsOf(id),k=L[i];if(!k)return;if(!invAdd('J:'+k))return note('Your bag is full.',2.5);L.splice(i,1);if(L.length)G.gem[id]=L;else delete G.gem[id];sfx('click');save()}
function drawSockets(id,x,y,w){const L=gemsOf(id),cw=w/3;
 for(let i=0;i<gemCap(id);i++){const sx=x+i*cw,k=L[i],hov=inR(sx,y,42,42);inset(sx,y,42,42);ctx.strokeStyle=k?GEMC:'#5a4a5a';ctx.lineWidth=2;ctx.strokeRect(sx+1,y+1,40,40);
  if(k){drawIcon('J:'+k,sx+3,y+3,36);BT.push({x:sx,y,w:42,h:42,fn:()=>gemOut(id,i)});wrap(GMK[k].s,12).forEach((l,j)=>tx(l,sx+48,y+18+j*12,GMK[k].c,10));if(hov)tip=iTip('J:'+k).slice(0,2).concat(['Click to take it out'])}
  else{ctx.fillStyle='rgba(255,79,168,.12)';ctx.fillRect(sx+12,y+12,18,18);tx('empty',sx+48,y+24,'#777',10)}}
 const B=Object.keys(GMK).filter(k=>hasN('J:'+k)>0);tx(B.length?'Gems in your bag: click one to set it.':'No gems in your bag. Dungeon and spire bosses drop them.',x,y+62,'#ddd',10);
 B.forEach((k,i)=>{const gx=x+i*38,gy=y+70,no=gemNo(id,k),n=hasN('J:'+k);inset(gx,gy,36,36);ctx.globalAlpha=no?.35:1;drawIcon('J:'+k,gx+2,gy+2,32);ctx.globalAlpha=1;if(n>1)tx(String(n),gx+33,gy+33,'#ff0',9,'right');BT.push({x:gx,y:gy,w:36,h:36,fn:()=>gemSet(id,k)});if(inR(gx,gy,36,36))tip=iTip('J:'+k).slice(0,3).concat(no?[no]:['Click to set it'])})}
/* small pictures of the gems a boss drops, right-aligned at x */
function gemDrops(b,x,y){(GEMD[b]||[]).forEach(([k,n],i)=>{const gx=x-18-i*22;drawIcon('J:'+k,gx,y,18);if(inR(gx,y,18,18))tip=[GMK[k].n,GMK[k].d,'1 in '+n+' each kill']})}
function gemIcon(k){const c=(GMK[k]||{c:'#888'}).c,P6=(r,o)=>{ctx.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3+(o||0);ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.closePath();ctx.fill()};
 ctx.fillStyle='#2a0a1a';P6(18);ctx.fillStyle=GEMC;P6(16);ctx.fillStyle=shade(c,-45);P6(12.5);ctx.fillStyle=c;P6(10.5);ctx.fillStyle=shade(c,45);ctx.beginPath();ctx.moveTo(-5,-9);ctx.lineTo(5,-9);ctx.lineTo(0,-2);ctx.closePath();ctx.fill();
 ctx.fillStyle='rgba(255,255,255,.75)';ctx.fillRect(-6,-6,3,3);ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.moveTo(-5,9);ctx.lineTo(5,9);ctx.lineTo(0,3);ctx.closePath();ctx.fill()}
