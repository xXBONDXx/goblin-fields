/* the keep's rooms (two looks, by the room's number): flagstones, walls of grey stone, torches, banners and rubble */
const KEEPBG=[0,1].map(v=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),pick=a=>a[Math.floor(Math.random()*a.length)],px=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(Math.round(x),Math.round(y),w,h)};
 for(let y=0;y<H;y+=24)for(let x=-((y/24)%2)*18;x<W;x+=36){px(x+1,y+1,34,22,pick(v?['#4a4844','#46443f','#4e4c47','#42403c']:['#4a4640','#46423c','#4e4a43','#423e38']));px(x+1,y+1,34,1,'rgba(255,255,255,.06)');px(x+1,y+22,34,1,'rgba(0,0,0,.25)')}
 for(let i=0;i<40;i++)px(Math.random()*W,Math.random()*H,Math.random()<.5?8:4,3,pick(['rgba(0,0,0,.2)','#3a5a2a','rgba(90,70,40,.3)'])); /* cracks, moss, dirt */
 for(let x=0;x<W;x+=12)for(let y=0;y<BY0;y+=8)px(x-((y/8)%2)*6,y,11,7,pick(['#5a5a5e','#626266','#525256']));px(0,BY0-4,W,4,'#2a2a2e'); /* the north wall */
 for(let y=BY0;y<H;y+=8){px(0,y,BX0,7,pick(['#5a5a5e','#525256']));px(W-BX0,y,BX0,7,pick(['#5a5a5e','#525256']))}px(0,H-BY1+BY1-6,W,6,'#2a2a2e');
 for(const x of [120,280,520,680]){px(x-10,6,20,30,v?'#7a1a1a':'#1a3a6a');px(x-10,30,20,4,'#c8a040');g.fillStyle=v?'#7a1a1a':'#1a3a6a';g.beginPath();g.moveTo(x-10,34);g.lineTo(x,42);g.lineTo(x+10,34);g.fill()} /* banners, torn */
 for(let i=0;i<14;i++){const x=BX0+20+Math.random()*(W-80),y=BY1-30-Math.random()*30;if(Math.abs(x-W/2)<60)continue;px(x,y,10+Math.random()*10,6,pick(['#5a5a5e','#4a4a4e','#6a6a6e']))} /* rubble */
 for(const [x,y] of [[60,BY0+10],[W-60,BY0+10]]){px(x-3,y-14,6,14,'#4a3018');g.fillStyle='rgba(255,160,40,.18)';g.beginPath();g.arc(x,y-18,40,0,7);g.fill();px(x-3,y-22,6,8,'#ffb030');px(x-1,y-26,2,6,'#ffe070')} /* torches */
 return c});
/* the old keep (it2, 2026-12-09): KF floors, each ONE maze of corridors you walk through (the camera follows you), harder the higher you
   climb: floor 1 has dungeon 5's monsters (Webwood Hollow), floor 5 dungeon 10's (The Dragon's Lair), no bosses. The maze is a grid of
   KC px cells (KS[f-1] a side) with walls on the closed sides (g: open sides as bits, 1 N 2 E 4 S 8 W). You start in the bottom row; the
   stairs up are in the cell furthest from it. Every monster roams the maze and chases you when it sees you; each chest sits in a dead
   end with a mini-boss that never leaves it. Climb the stairs on the top floor to win. It's dark: you see near you and by the torches */
const KF=5,KS=[6,8,10,12,14],KC=220,KWT=12,keepD=f=>4+Math.round((f-1)*5/(KF-1));
const KDIR=[[0,-1,1],[1,0,2],[0,1,4],[-1,0,8]];
let KM=null; /* the floor: {f, n, g (open sides per cell), s0 (start), st (stairs), ch (chest cells), cn (chests left), v (cells visited), gl (guards alive)} */
const KG=()=>mode==='keep'&&!!KM&&!!KM.g,ab=i=>KG()?(i%2?KM.n*KC:0):(mode==='keep'?[BX0,BX1,BY0,BY1]:[AX0,AX1,AY0,AY1])[i]; /* ab: the fight's bounds (0 x0, 1 x1, 2 y0, 3 y1) */
const kSc=()=>1+(4+KM.f*1.2)*0.08,kPool=()=>{const w=Math.min(FINAL,3+KM.f*1.4);return AREAS[cur].pool.filter(p=>p[1]<=w)};
const kcell=(x,y)=>{const n=KM.n;let cx=Math.floor(x/KC),cy=Math.floor(y/KC);cx=cx<0?0:cx>=n?n-1:cx;cy=cy<0?0:cy>=n?n-1:cy;return cy*n+cx},kcx=c=>(c%KM.n+.5)*KC,kcy=c=>(Math.floor(c/KM.n)+.5)*KC;
function kDist(g,n,s){const d=new Array(n*n).fill(-1),q=[s];d[s]=0;for(let h=0;h<q.length;h++){const c=q[h],x=c%n,y=(c-x)/n;
 for(let k=0;k<4;k++)if(g[c]&KDIR[k][2]){const j=(y+KDIR[k][1])*n+x+KDIR[k][0];if(d[j]<0){d[j]=d[c]+1;q.push(j)}}}return d}
const KBFW=new WeakMap();function kBF(c){let M=KBFW.get(KM);if(!M){M={};KBFW.set(KM,M)}return M[c]||(M[c]=kDist(KM.g,KM.n,c))} /* the way to cell c from everywhere (worked out once per floor) */
/* moving from (ox, oy) to (x, y): walls on the closed sides of the cell you were in, and the posts at its corners, stop you (r: your size) */
function kClamp(ox,oy,x,y,r){const n=KM.n,m=KWT+r,c=kcell(ox,oy),w=KM.g[c],x0=(c%n)*KC,y0=Math.floor(c/n)*KC,x1=x0+KC,y1=y0+KC;
 if(!(w&8)&&x<x0+m)x=x0+m;if(!(w&2)&&x>x1-m)x=x1-m;if(!(w&1)&&y<y0+m)y=y0+m;if(!(w&4)&&y>y1-m)y=y1-m;
 for(const [px,py] of [[x0,y0],[x1,y0],[x0,y1],[x1,y1]]){const dx=x-px,dy=y-py,ax=dx<0?-dx:dx,ay=dy<0?-dy:dy;if(ax<m&&ay<m){if(ax>ay)x=px+(dx<0?-m:m);else y=py+(dy<0?-m:m)}}
 return [cl(x,m,n*KC-m),cl(y,m,n*KC-m)]}
/* a shot from (ox, oy) to (x, y) hits a wall */
function kHit(ox,oy,x,y){const n=KM.n;if(x<0||y<0||x>=n*KC||y>=n*KC)return true;let ax=Math.floor(ox/KC),ay=Math.floor(oy/KC);const bx=Math.floor(x/KC),by=Math.floor(y/KC);if(ax<0||ay<0||ax>=n||ay>=n)return true;
 if(bx!==ax){if(!(KM.g[ay*n+ax]&(bx>ax?2:8)))return true;ax=bx}if(by!==ay&&!(KM.g[ay*n+ax]&(by>ay?4:1)))return true;return false}
function keepFloor(f){revive();wave=f;cur=keepD(f);const n=KS[f-1],N=n*n,A=AREAS[cur],g=new Array(N).fill(0);
 /* the maze: a random walk that never crosses itself, then a few extra openings so there are loops */
 const sn=new Array(N).fill(false),stk=[SR(0,N-1)];sn[stk[0]]=true;
 while(stk.length){const c=stk[stk.length-1],x=c%n,y=(c-x)/n,o=[];
  for(let d=0;d<4;d++){const nx=x+KDIR[d][0],ny=y+KDIR[d][1];if(nx>=0&&ny>=0&&nx<n&&ny<n&&!sn[ny*n+nx])o.push(d)}
  if(!o.length){stk.pop();continue}const d=o[SR(0,o.length-1)],j=(y+KDIR[d][1])*n+x+KDIR[d][0];g[c]|=KDIR[d][2];g[j]|=KDIR[(d+2)%4][2];sn[j]=true;stk.push(j)}
 for(let k=0;k<Math.floor(N/10);k++){const c=SR(0,N-1),x=c%n,y=(c-x)/n,d=SR(0,3),nx=x+KDIR[d][0],ny=y+KDIR[d][1];if(nx>=0&&ny>=0&&nx<n&&ny<n){g[c]|=KDIR[d][2];g[ny*n+nx]|=KDIR[(d+2)%4][2]}}
 const s0=(n-1)*n+SR(0,n-1),dd=kDist(g,n,s0);let st=s0;for(let i=0;i<N;i++)if(dd[i]>dd[st])st=i;
 const pc=c=>(g[c]&1)+(g[c]>>1&1)+(g[c]>>2&1)+(g[c]>>3&1),de=[],de2=[];for(let i=0;i<N;i++)if(i!==s0&&i!==st&&pc(i)===1)(dd[i]>2?de:de2).push(i); /* dead ends: away from the start first */
 const ch=[];for(let j=0;j<1+f;j++){let c=-1;if(de.length)c=de.splice(SR(0,de.length-1),1)[0];else if(de2.length)c=de2.splice(SR(0,de2.length-1),1)[0];else for(let t=0;t<60;t++){const q=SR(0,N-1);if(q!==s0&&q!==st&&!ch.includes(q)&&dd[q]>2){c=q;break}}if(c>=0)ch.push(c)}
 KM={f,n,g,s0,st,ch,cn:ch.map(()=>1),v:new Array(N).fill(0),gl:ch.length};KM.v[s0]=1;
 E=[];D=[];B=[];PB=[];const L=PL.filter(inF),sx=kcx(s0),sy=kcy(s0);L.forEach((p,j)=>{p.x=sx+(j-(L.length-1)/2)*26;p.y=sy});
 const sc=kSc(),u=kPool(),nm=Math.min(60,Math.round(N*.35));
 for(let i=0;i<nm;i++){let c=SR(0,N-1);for(let t=0;t<20&&dd[c]<3;t++)c=SR(0,N-1);if(dd[c]<3)continue;const e=addEnemy(u[SR(0,u.length-1)][0],sc);e.x=e.kx=kcx(c)+SR(-50,50);e.y=e.ky=kcy(c)+SR(-50,50);e.rw=c}
 for(const c of ch){const e=addEnemy(A.mini,sc);e.x=e.kx=kcx(c);e.y=e.ky=kcy(c)-20;e.gd=c;D.push({id:NID++,x:kcx(c),y:kcy(c)+46,k:'chest',life:1e6,c})} /* each chest has its own guardian, who never leaves it */
 say(f===1?'THE OLD KEEP, floor 1 of '+KF+': find the stairs up!':'Floor '+f+' of '+KF+': a bigger maze, and '+A.n.replace(/^The /,'')+' creatures',3)}
/* a monster in the maze: guards stay by their chest; the rest roam from cell to cell, and chase a player they can see (up to 2 cells
   away along the corridors), around the corners. Returns [target (null: don't attack), the point to walk to (or null), how (1 chase, 2 roam)] */
function kAI(e,tg,dd){const ec=kcell(e.x,e.y),n=KM.n;
 if(e.gd!=null){if(tg&&kcell(tg.x,tg.y)===e.gd)return [tg,null,0];const gx=kcx(e.gd),gy=kcy(e.gd)-20;return [null,dist(e.x,e.y,gx,gy)>8?[gx,gy]:null,2]}
 if(tg){const tc=kcell(tg.x,tg.y),bf=kBF(tc),q=bf[ec];
  if(q>=0&&q<=2&&dd<KC*2.4){if(tc===ec||(q===1&&dd<KC*.9))return [tg,null,0];
   const x=ec%n,y=(ec-x)/n;let b=-1;for(let k=0;k<4;k++)if(KM.g[ec]&KDIR[k][2]){const j=(y+KDIR[k][1])*n+x+KDIR[k][0];if(bf[j]===q-1){b=j;break}}
   if(b>=0)return [null,[kcx(b),kcy(b)],1]}}
 if(e.rw==null||(kcell(e.x,e.y)===e.rw&&dist(e.x,e.y,kcx(e.rw),kcy(e.rw))<30)){const x=ec%n,y=(ec-x)/n,o=[];for(let k=0;k<4;k++)if(KM.g[ec]&KDIR[k][2])o.push((y+KDIR[k][1])*n+x+KDIR[k][0]);e.rw=o.length?o[SR(0,o.length-1)]:ec}
 return [null,[kcx(e.rw),kcy(e.rw)],2]}
/* one step of the keep: the map, the guards, and the stairs */
function keepStep(dt){
 if(!KM||!KM.g){if(E.length===0){timer-=dt;if(timer<=0)keepFloor(1)}return}
 const go=PL.filter(p=>inF(p)&&!p.ghost&&!p.away);for(const p of go)KM.v[kcell(p.x,p.y)]=1;
 const gl=E.filter(e=>e.gd!=null).length;if(gl<KM.gl){for(const p of PL)if(inF(p)&&!p.ghost){p.hp=Math.min(p.max,p.hp+Math.ceil(p.max*0.1));p.pr=Math.min(p.prMax,p.pr+4)}say('The guardian is down! Loot the chest.',2);save()}KM.gl=gl;
 if(go.some(p=>dist(p.x,p.y,kcx(KM.st),kcy(KM.st))<34)){if(KM.f>=KF)OVER='won';else keepFloor(KM.f+1)}
 else if(go.some(p=>dist(p.x,p.y,kcx(KM.s0),kcy(KM.s0)+KOY)<28)){KM.et=(KM.et|0)+1;if(KM.et>=60){KM.ex=1;OVER='won'}}else KM.et=0} /* stand on it for 1 s, so nobody walks out by accident */ /* it2: the door (floor 1) or the stairs you came up (2+) take the team out of the keep, keeping the loot */
const KOY=78; /* the way out: against the start cell's outer wall */
/* the map of the floor, top right: the corridors you've been in and the ones you've seen, you, the stairs and the chests */
function keepMap(){if(!KG())return;const n=KM.n,s=Math.floor(Math.min(14,112/n)),x0=W-16-n*s,y0=G.q?122:104,me=P?kcell(P.x,P.y):-1; /* under the kills and the bounty task */
 ctx.fillStyle='rgba(10,6,4,.72)';ctx.fillRect(x0-4,y0-4,n*s+8,n*s+8);ctx.strokeStyle='#6a5030';ctx.lineWidth=1;ctx.strokeRect(x0-3.5,y0-3.5,n*s+7,n*s+7);
 const seen=i=>{if(KM.v[i])return 2;const x=i%n,y=(i-x)/n;for(let k=0;k<4;k++)if(KM.g[i]&KDIR[k][2]&&KM.v[(y+KDIR[k][1])*n+x+KDIR[k][0]])return 1;return 0};
 for(let i=0;i<n*n;i++){const sv=seen(i);if(!sv)continue;const x=x0+(i%n)*s,y=y0+Math.floor(i/n)*s,w=KM.g[i],col=sv>1?'#9a8a62':'#4a4030',a=Math.max(1,Math.floor(s/4));
  ctx.fillStyle=i===me?'#ffd860':col;ctx.fillRect(x+a,y+a,s-2*a,s-2*a);ctx.fillStyle=col;
  if(w&2)ctx.fillRect(x+s-a,y+a,a,s-2*a);if(w&4)ctx.fillRect(x+a,y+s-a,s-2*a,a);if(w&1)ctx.fillRect(x+a,y,s-2*a,a);if(w&8)ctx.fillRect(x,y+a,a,s-2*a);
  if(i===KM.st){ctx.fillStyle='#6cf';ctx.fillRect(x+s/2-2,y+s/2-2,4,4)}if(i===KM.s0){ctx.fillStyle='#ffb070';ctx.fillRect(x+s/2-2,y+s-5,4,3)}const j=KM.ch.indexOf(i);if(j>=0&&KM.cn[j]){ctx.fillStyle='#e87020';ctx.fillRect(x+s/2-2,y+s/2-2,4,4)}}}
function spawnWave(){
 if(mode==='chaos')return spawnChaos();if(wkOn())return spawnWeek();
 if(mode==='fone')return foSpawn();if(spOn())return spSpawn();
 const A=AREAS[cur];
 if(mode==='boss'){wave=FINAL;const sc=1+FINAL*0.08;addEnemy(A.boss,sc);addEnemy(A.pool[0][0],sc);addEnemy(A.pool[0][0],sc);sfx('boss');say('BOSS FIGHT: '+T[A.boss].nm+'!',2.5);return}
 revive();
 wave++;const n=wave===FINAL?6:3+wave*2,sc=1+wave*0.08;
 for(let i=0;i<n;i++)addEnemy(pick(A),sc);
 if(wave===FINAL){addEnemy(A.boss,sc);sfx('boss')}else if(hdOnM()?HARDW.includes(wave):wave%5===0)addEnemy(A.mini,sc);
 say(wave===FINAL?'FINAL WAVE: '+T[A.boss].nm+' arrives!':(hdOnM()?HARDW.includes(wave):wave%5===0)?'Wave '+wave+': '+T[A.mini].nm+' approaches!':'Wave '+wave,2.5);
}
/* bosses get 75% more health for each extra player */
const FIXX=AW/2,FIXY=175;
function addEnemy(t,sc){
 const side=SR(0,3),d=T[t],inside=d.s!=='melee',o=inside?0:22;
 let x,y;
 if(side===0){x=SR(ab(0),ab(1));y=inside?ab(2):-o}else if(side===1){x=SR(ab(0),ab(1));y=inside?ab(3):ab(3)+18+o}
 else if(side===2){x=inside?ab(0):-o;y=SR(ab(2),ab(3))}else{x=inside?ab(1):ab(1)+18+o;y=SR(ab(2),ab(3))}
 if(d.fixed){x=FIXX;y=FIXY}else if(arI()>=0){const o={x,y};arKeep(o,ARM);x=o.x;y=o.y} /* by the wall of the dungeon's own shape */
 let hp=mHp(t,Math.ceil(d.hp*sc*wdv('diff')));if(d.boss)hp=Math.ceil(hp*(1+.75*(NP-1)));
 const e={id:NID++,t,x,y,hp,max:hp,sc,cd:SR(8,20)/10,flash:0,wob:R(0,6),dir:rnd()<.5?1:-1};if(t==='dragon')e.intro=DRCT;E.push(e);return e; /* it2: the dragon does nothing and can't be hurt during its entrance */
}
