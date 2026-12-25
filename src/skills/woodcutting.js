/* ---- woodcutting: only on this computer (everyone has their own trees, and they never run out) ---- */
let CHP=null;
const bestAxe=()=>{let b=-1;for(const v of bagT())if(v&&v[0]==='x'&&works(v)){const i=+ip(v)[1];if(i>b&&bl('wc')>=AXES[i][1])b=i}return b};
function nearTree(){if(state!=='town'||!P)return null;let b=null,bd=46;for(const t of (CHOPT[P.zn]||[]).concat(guTr())){const d=Math.hypot(t.x-P.x,t.y+26-P.y);if(d<bd){bd=d;b=t}}
 const f=forTree();if(f&&Math.hypot(f.x-P.x,f.y+26-P.y)<bd)b=f;return b}
/* it2 (2026-12-12): every tree on the map can be chopped, the woods' trees (FOREST) too. Each gets a chop record (WFT) the first time
   you come up to it, in the same shape as an area's trees (x, y in your area's units, base at y+26). Broadleaf trees and pines are
   plain trees, acacias oaks, the grove's silver and glowing trees starwoods; cacti aren't trees */
const FCHK={0:'tree',1:'tree',acacia:'oak',silver:'magic',glowb:'magic'},WFT=new Map();
const fKind=pn=>pn in FCHK?FCHK[pn]:TREES[pn]?pn:null;
function forTree(){if(!FOREST||!P||rlIn(P)||P.zn===ELZ||!WO[P.zn])return null;const o=WO[P.zn],wx=o[0]+P.x,wy=o[1]+P.y;let b=null,bd=46;
 forNear(wx,wy,80,f=>{if(!fKind(f[2]))return;const d=Math.hypot(f[0]-wx,f[1]+20-wy);if(d<bd){bd=d;b=f}});if(!b)return null;
 return fProx(b)}
function fProx(b){const o=WO[P.zn];let t=WFT.get(b);if(!t){t={k:fKind(b[2]),dt:0,ft:0,f:b};WFT.set(b,t)}t.x=b[0]-o[0];t.y=b[1]-6-o[1];return t}
function forList(R){const L=[];if(!FOREST||!P||P.zn===ELZ||!WO[P.zn])return L;const o=WO[P.zn];forNear(o[0]+P.x,o[1]+P.y,R,f=>{if(fKind(f[2]))L.push(fProx(f))});return L} /* the woods' trees round you, for a right-click */
const aTree=k=>(k==='oak'?'an ':'a ')+TREES[k].n.toLowerCase();
function startChop(t){const k=TREES[t.k];CKP=FSH=MNP=null;
 if(t.gu&&!guOK('wc'))return guNo('wc');
 if(t.dt>0)return note('Only a stump is left. It will grow back soon.');
 if(bl('wc')<k.lv)return note('You need Woodcutting level '+k.lv+' to chop '+aTree(t.k)+'.');
 const a=bestAxe();if(a<0)return note(bagT().some(v=>v&&v[0]==='x')?'Your Woodcutting level is too low for that axe.':'You need an axe in your bag. Jack the lumberjack sells them (the quarry, south of the bank square).');
 if(k.ax&&a<k.ax)return note('Dark oak is too hard for your axe. Only a skysteel axe or one of Jack’s unique axes will bite.',3.5);
 if(!invFree()&&skRoom(G,'log')<1)return note('Your inventory is full!');
 CHP={t,a,w:0,one:!(t.n>0),x:0};note('You swing your axe at '+aTree(t.k)+'.',1.5)} /* one: a fresh tree, for the felled-in-one-go bonus (UNBR) */
function chopUpdate(dt){guTick(dt);for(const L of CHOPT)if(L)for(const t of L){if(t.ft>0)t.ft-=dt;if(t.dt>0)t.dt=Math.max(0,t.dt-dt)}for(const t of WFT.values()){if(t.ft>0)t.ft-=dt;if(t.dt>0)t.dt=Math.max(0,t.dt-dt)}if(!CHP)return;
 const mv=JMV()||keys.w||keys.a||keys.s||keys.d||keys.arrowup||keys.arrowdown||keys.arrowleft||keys.arrowright;
 if(mv||state!=='town'||!P||CHP.t.dt>0||Math.hypot(CHP.t.x-P.x,CHP.t.y+26-P.y)>60){CHP=null;return}
 CHP.w+=dt*gSpd();if(CHP.w<AXES[CHP.a][2]*(TREES[CHP.t.k].sl||1))return;CHP.w=0;sfx('hit',60);burst(CHP.t.x,CHP.t.y+14,5,['#c8a070','#8a6038','#e8d0a0'],70,.4,200);
 const k=TREES[CHP.t.k];
 if(Math.random()<Math.min(.9,.6+(bl('wc')-k.lv)*.02)){const id='l:'+k.log;if(!gotIt(id)){note('Your inventory is full!');CHP=null;return}
  let n=1;const d=AXES[CHP.a][4];if(d&&Math.random()<d&&invAdd(id))n=2;wear('x:'+CHP.a);
  if(hasStick(G)&&G.hs.c+ugCount('g:0')<HSMAX&&Math.random()<1/[250,200,160,120,90,60,70][k.log]){if(!invAdd('g:0'))G.claim.push('g:0');G.log['g:0']=1;sfx('drop');note('A rare find: an ironwood branch! It can strengthen your hobo stick.',4)} /* it2: 1 in 250 from trees, more often from better ones */
  G.log[id]=1;qlGet(id,n);{const x=sxp('wc',k.xp*n);G.xp.wc+=x;CHP.x+=x}lvl('wc');skPet('wc',k.lv);splat(P.x,P.y-48,'+'+n+' '+LOGS[k.log].n.toLowerCase(),'#e8c890');save();
  {const t=CHP.t;t.n=(t.n||0)+1;if(t.n>=(k.v||TVEIN)&&Math.random()<veinChT(k)){unbroken('wc',CHP,'Felled in one go!');t.dt=(TREG[k.log]||20)*dv('res');t.ft=TFT;t.n=0;CHP=null;if(t.f)forNear(t.f[0],t.f[1],40,F=>{if(F!==t.f&&fKind(F[2])&&Math.abs(F[0]-t.f[0])<9&&Math.abs(F[1]-t.f[1])<9){const q=fProx(F);q.dt=t.dt;q.ft=TFT}}); /* a few woods trees stand on the same spot (often a pine in a broadleaf): they fall together, or one stayed up (laforge_gary) */sfx('hit',60);note('Timber! The tree falls. It will grow back soon.',2);return}}
  if(!invFree()&&skRoom(G,'log')<1){note('Your inventory is full!');CHP=null}}}
