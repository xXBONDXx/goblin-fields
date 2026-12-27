/* ================= save data ================= */
function blankInv(list){const a=Array(INV).fill(null);(list||[]).forEach((v,i)=>{if(i<INV)a[i]=v||null});return a}
function newG(){return{v:3,cdn:0,hcl:[],wk:null,trv:{e:0,c:0,s:[]},farm:{},gc:null,gm:0,gct:{},dpc:[],xpo:{},ec1:1,mkp:{},cos:[],fes:{t:0,b:[0,0,0],bf:null},skbk:[0,0],hq:0,evc:0,stb:0,horse:-1,mapu:null,fog:'',cg:{},cgt:[],cgp:null,nf:{Q:[{s:0,n:0,k:0},{s:0,n:0,k:0},{s:0,n:0,k:0}],L:[]},bank:0,purse:0,mag:{p:0,h:0,n:0},inn:-1,tut:0,intro:0,rift:0,bls:{s:0,n:0,f:0,fl:0,r:0},belt:{t:0,p:[],l:[]},ql:{},rlw:0,amb:[],rbk:[],fok:0,at:null,atv:0,
 lv:{melee:1,ranged:1,magic:1,hp:1,pray:1,slay:1,summ:1,hunt:1,wc:1,cook:1,fish:1,mine:1,smith:1,craft:1,pharm:1},xp:{melee:0,ranged:0,magic:0,hp:0,pray:0,slay:0,summ:0,hunt:0,wc:0,cook:0,fish:0,mine:0,smith:0,craft:0,pharm:0},
 eq:{melee:0,ranged:0,magic:0},wr:[-1,-1,-1],eg:{melee:0,ranged:0,magic:0},wg:[0,0,0],ae:[],fsel:0,
 inv:blankInv(['f:trout','f:trout','f:trout','f:trout']),stor:[],claim:[],grv:[],grd:[],dch:{},mk:[],mo:null,lbx:[],trb:{v:-1,b:[]},log:{},kc:AREAS.map(()=>0),spc:[0,0,0,0,0],spk:[0,0,0,0,0],
 id:'',sd:{},hc:null,pp:0,best:0,mbest:0,mute:0,nt:null,style:'melee',prayer:'prot',q:null,un:0,clr:AREAS.map(()=>0),look:Object.assign({},LOOK0),styled:0,
 bait:0,pkf:'',house:{own:0,wall:0,floor:0,wo:[1,0,0,0],fo:[1,0,0,0],it:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],chest:0,cr:0,fr:[],fp:[],fl:0,flo:[1,0,0,0]},ward:[],pet:-1,pcos:{},pets:[],mj:{},iv:null,ug:{},tset:[],lch:0,lcp:[0,0,0],rch:{},rcp:{},tps:[],ph:{j:{},bf:[],bar:[],hk:{}},dur:{},gem:{},ugp:{},sb:{},sbp:{},rope:{},hs:{c:3,on:[]},cape:null,lamp:0,oq:0,kpc:0,lh:{},sl:{},kch:0,srep:0,slong:0,slon:0,sbs:0,sblk:[],sk2:1,sk:{},cbest:0,cbw:0,mbw:0,sq:{},smo:null,ammo:null,shu:{},shq:{},dev:null,ach:null}} /* sl: what each merchant has paid you this 10 minutes; kch: the keep chest unlocked */ /* lamp: seconds of oil in your lantern; lh: lanterns you've hung ('zone:hook') */ /* rope: the mine levels whose hole has your rope tied */
var MAXLV=100; /* every skill stops at level 100 (it2, 2026-12-05); var, as saves load before the helpers below */
/* the blessing quest's part of a save (world/blessing.js). Here, and with nothing from other files: old saves are converted while the page is still loading */
/* the new summons (combat/new-summons.js), checked; here because saves load early. Levels to 50, at most 20 points in each, no more points than levels */
function nfFix(o){const g={Q:[0,1,2].map(()=>({s:0,n:0,k:0})),L:[]},I=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;if(!o||typeof o!=='object')return g;
 if(Array.isArray(o.Q))g.Q.forEach((b,i)=>{const v=o.Q[i];if(v&&I(v.s,0,2)&&I(v.n,0,1000)&&I(v.k,0,1e9)){b.s=v.s;b.n=v.n;b.k=v.k}});
 if(Array.isArray(o.L))g.L=o.L.slice(0,40).map(v=>v&&I(v.l,1,50)&&Array.isArray(v.p)&&v.p.length===4&&v.p.every(q=>I(q,0,20))&&v.p[0]+v.p[1]+v.p[2]+v.p[3]<=v.l?{l:v.l,x:typeof v.x==='number'&&v.x>=0&&v.x<1e9?v.x:0,p:v.p.slice()}:null);
 return g}
/* the utility belt (player/belt.js) and the quest lines (world/quest-lines.js) */
function beltFix(b){const g={t:0,p:[],l:[]},I=(v,a,z)=>Number.isInteger(v)&&v>=a&&v<=z,S=v=>typeof v==='string'&&v.length<60;if(!b||typeof b!=='object'||!I(b.t,0,3))return g;g.t=b.t;const n=[0,2,4,6][g.t];for(let i=0;i<n;i++){const q=Array.isArray(b.p)&&b.p[i];g.p.push(Array.isArray(q)&&S(q[0])&&/^(p:pray$|O:[a-z])/.test(q[0])&&I(q[1],1,5)?[q[0],q[1]]:null)}if(Array.isArray(b.l))g.l=b.l.filter(v=>S(v)&&/^([xyotCHk]:\d+$|F:pan|F:tinder|i:3)/.test(v)).slice(0,[0,3,5,8][g.t]);return g}
function qlFix(o){const g={};if(o&&typeof o==='object'&&!Array.isArray(o))for(const k in o){const v=o[k];if(/^[a-z0-9]{1,16}$/.test(k)&&v&&Number.isInteger(v.s)&&v.s>=0&&v.s<99&&Number.isInteger(v.n)&&v.n>=0&&v.n<1e6)g[k]={s:v.s,n:v.n}}return g}
function blFix(b){const g={s:0,n:0,f:0,fl:0,r:0},I=(v,n)=>Number.isInteger(v)&&v>=0&&v<=n;if(b&&typeof b==='object'){if(I(b.s,3))g.s=b.s;if(I(b.n,100))g.n=b.n;if(I(b.f,7))g.f=b.f;if(g.s===2&&b.fl===1)g.fl=1;if(g.s===3&&b.r===1)g.r=1}return g}
function fixG(s){const sk2=s.sk2,ec1=s.ec1;const g=newG();for(const k in g)if(!(k in s))s[k]=g[k];
 if(!ec1){s.ec1=1;s.bank=Math.floor((+s.bank||0)/2);s.purse=Math.floor((+s.purse||0)/2)} /* it2 (2026-12-22, the economy check, 5b): every character's coins halved once */
 if(s.inn===2){s.inn=-1;s.bank=(+s.bank||0)+50000} /* Dawnwatch Keep's inn was taken down (it2, 2026-12-15): the room's price goes back to the bank */
 if(!sk2&&s.sb){s.sk2=1;for(const k in s.sb)if(s.sb[k]>0&&SACK[k]&&!(s.hs&&s.hs.on.includes(k))){const id='s:'+k;if(!(s.inv||[]).includes(id)&&!(s.stor||[]).includes(id)&&!(s.claim||[]).includes(id)){const j=(s.inv||[]).indexOf(null);if(j>=0)s.inv[j]=id;else s.claim.push(id)}}} /* sacks became items (2026-12-06) */
 for(const k of ['kc','clr']){if(!Array.isArray(s[k]))s[k]=[];while(s[k].length<AREAS.length)s[k].push(0)} /* more dungeons than the save knew */
 s.bls=blFix(s.bls);s.belt=beltFix(s.belt);s.ql=qlFix(s.ql);s.nf=nfFix(s.nf);
 for(const k of ['lv','xp','house','look'])s[k]=Object.assign(g[k],s[k]);
 if(!Array.isArray(s.house.it))s.house.it=[];while(s.house.it.length<24)s.house.it.push(0);if(!s.ph||typeof s.ph!=='object')s.ph={};for(const [k,v] of [['j',{}],['bf',[]],['bar',[]],['hk',{}]])if(!s.ph[k]||typeof s.ph[k]!=='object')s.ph[k]=v; /* pharmacology (2026-12-13) */if(!Array.isArray(s.house.fr))s.house.fr=[];if(!Array.isArray(s.ward))s.ward=[]; /* the wardrobe (2026-12-09) */if(!Array.isArray(s.house.flo))s.house.flo=[1,0,0,0]; /* the forge and anvil (2026-12-06) */
 for(const k in s.xp)if(typeof s.xp[k]!=='number'||!isFinite(s.xp[k]))s.xp[k]=0; /* bones in dungeons 4-9 gave NaN prayer xp (fixed 2026-12-06) */
 s.inv=blankInv(s.inv);if(!s.hs.on.length)s.inv=s.inv.map(v=>v==='z:1'?'z:0':v); /* the old 'loaded' stick: tie sacks on again */for(const k in s.lv)if(s.lv[k]>MAXLV){s.lv[k]=MAXLV;s.xp[k]=0}
 if(s.bait>0){const b=mkS('b:0',Math.floor(s.bait));if(!invAddTo(s,b))s.claim.push(b);s.bait=0}
 if(!sk2)for(const k of SKEYS)skPack(s,k); /* the stacks you carried go into their sacks (2026-12-06) */return s}
/* stacks: hides and furs (h:<animal>:1), raw fish (q:<fish>) and fishing bait (b:0) share one slot, written '<id>:<count>' (no count means 1) */
const stk=id=>!!id&&(id[0]==='N'||id[0]==='O'||id[0]==='J'||id[0]==='i'||id[0]==='l'||id[0]==='h'||id[0]==='b'||id[0]==='q'||id[0]==='u'||id[0]==='f'||id[0]==='n'||id[0]==='c'||id[0]==='B'||id[0]==='F'||id[0]==='G'||id[0]==='K'||id[0]==='E'||id[0]==='A');
const bLen=id=>id[0]==='N'?2:id[0]==='O'?5:/^v:[wa]:/.test(id)?4:id[0]==='J'||id[0]==='i'||id[0]==='l'||id[0]==='b'||id[0]==='q'||id[0]==='u'||id[0]==='f'||id[0]==='n'||id[0]==='c'||id[0]==='B'||id[0]==='F'||id[0]==='G'||id[0]==='K'||id[0]==='E'||id[0]==='A'?2:3; /* parts in a stackable item's id before its count */
const sBase=id=>id.split(':').slice(0,bLen(id)).join(':'),qty=id=>{id=String(id);const n=+id.split(':')[bLen(id)];return n>1?n:1},mkS=(b,n)=>n>1?b+':'+n:b;
/* it2: raw fish (Old Marlo's fish sack), raw meat, furs and hides (Tobias's hunter sack) stack only with their sack, up to 100 */
const SBK=id=>id[0]==='l'?'log':id[0]==='q'?'fish':id[0]==='h'?(id.split(':')[2]==='0'?'meat':'fur'):id[0]==='f'?'cook':id[0]==='n'||id[0]==='G'?'ore':id[0]==='B'?'bar':id[0]==='F'||id[0]==='K'||id[0]==='E'?'craft':null,SCAP=100;
/* sack upgrades (it2): each adds 50 (to 500 at most); sack level t (1 = the first sack) holds 100+50(t-1) and needs level 10(t-1) in its skill to use */
const sackCap=t=>t>0?SCAP+50*(t-1):1,sackLv=t=>Math.max(1,10*(t-1)),SACKMAX=9;
const sackOn=(g,k)=>!!g.inv&&(g.inv.includes('s:'+k)||(!!g.hs&&g.hs.on.includes(k)&&hasStick(g))); /* it2: sacks are items (s:<kind>): they work in your bag or on the stick */
const sackUse=(g,k)=>{if(!sackOn(g,k))return 0;let t=g.sb&&g.sb[k]||0;while(t>1&&(g.lv?g.lv[SACK[k].sk]:1)<sackLv(t))t--;return t}; /* the biggest you have the level for */
/* the hobo stick (it2): carries 3 maxed sacks to start, +1 for each ironwood branch (a rare woodcutting find), 6 at most.
   A sack tied on holds 100 more, while the stick is in your bag. G.hs = {c: how many it carries, on: the sacks tied on} */
const SKEYS=['fish','meat','fur','cook','ore','log','bar','craft'],HSMAX=6,hasStick=g=>!!g.inv&&g.inv.some(v=>v&&v[0]==='z');
const onStick=(g,k)=>hasStick(g)&&!!g.hs&&g.hs.on.includes(k)&&!!g.sb&&(g.sb[k]||0)>=SACKMAX;
/* it2 (2026-12-11): foliage (herbs, flax, mire moss) stacks to FOLN in the bag */
const FOLN=10,FOLI=id=>!!id&&(id[0]==='E'||!!cropOf(sBase(id))||['F:flax','F:mmoss','F:gash'].includes(sBase(id)));
const sCap=(g,id)=>FOLI(id)?FOLN:SBK(id)?1:Infinity; /* in the bag itself these don't stack: they go in their sack */
/* it2 (2026-12-06): a sack holds a mix of its kind, up to its size in all (100 to start). G.sk[kind] = its stacks, e.g. ['q:trout:40','q:salmon:60'].
   While the sack is in your bag (or tied on the stick), what you get goes straight in, and selling, cooking, hand-ins and contracts take from it */
const skL=(g,k)=>{if(!g.sk)g.sk={};return g.sk[k]||(g.sk[k]=[])},skN=(g,k)=>skL(g,k).reduce((n,v)=>n+qty(v),0);
const skSize=(g,k)=>sackUse(g,k)?sackCap(sackUse(g,k))+(onStick(g,k)?100:0):0,skRoom=(g,k)=>Math.max(0,skSize(g,k)-skN(g,k));
function skPut(g,k,b,n){const L=skL(g,k),j=L.findIndex(v=>sBase(v)===b);if(j>=0)L[j]=mkS(b,qty(L[j])+n);else L.push(mkS(b,n))}
function skTake(g,k,j,n){const L=skL(g,k),v=L[j];if(!v)return 0;const q=qty(v),t=Math.min(n||q,q);if(q-t>0)L[j]=mkS(sBase(v),q-t);else L.splice(j,1);return t}
const isId=(v,id)=>!!v&&(v===id||(stk(v)&&sBase(v)===id));
/* how many of an item you carry, in the bag and in your sacks */
const hasN=id=>{let n=G.inv.reduce((t,v)=>t+(isId(v,id)?qty(v):0),0);const k=SBK(id);if(k&&SACK[k]&&sackOn(G,k))n+=skL(G,k).reduce((t,v)=>t+(isId(v,id)?qty(v):0),0);return n};
/* take up to n of an item (the bag first, then its sack); returns how many */
function takeId(id,n){let left=Math.max(0,n|0);for(let j=0;j<INV&&left>0;j++)if(isId(G.inv[j],id))left-=takeN(G.inv,j,left);
 const k=SBK(id);if(k&&SACK[k]&&sackOn(G,k)){const L=skL(G,k);for(let j=L.length-1;j>=0&&left>0;j--)if(isId(L[j],id))left-=skTake(G,k,j,left)}return Math.max(0,n|0)-left}
/* the sack's menu: what's in it, take some out */
function sackMenu(k){const S=SACK[k],L=skL(G,k);if(!L.length)return note('Your '+S.n.toLowerCase()+' is empty. '+S.what+' you get go straight in.',3);
 openMenu(S.n+': '+skN(G,k)+' / '+skSize(G,k)+(sackLock()?' (locked in a dungeon)':''),L.slice(0,14).map(v=>[(sackLock()?'':'Take out ')+iName(v)+' ('+qty(v)+')',()=>skOut(k,sBase(v))]).concat([['Close',()=>{}]]))}
/* take up to 5 of one item out of a sack, one per free bag slot (in the bag they don't stack) */
/* put what you carry of a sack's kind into it, as far as it fits */
function skPack(g,k){for(let j=0;j<g.inv.length;j++){const v=g.inv[j];if(!v||SBK(v)!==k||!stk(v))continue;const r=Math.min(qty(v),skRoom(g,k));if(r<1)break;skPut(g,k,sBase(v),r);g.inv[j]=qty(v)-r>0?mkS(sBase(v),qty(v)-r):null}}
/* it2 (2026-12-09): put a bag slot's items back into their sack (all: every one of that item in the bag), as far as it fits */
const skFor=id=>{const k=id&&SBK(id);return k&&SACK[k]&&sackOn(G,k)?k:null};
function skIn(i,all){const id=G.inv[i],k=skFor(id);if(!k)return;const b=sBase(id),S=SACK[k];let n=0;
 for(let j=0;j<INV;j++){if(j!==i&&!all)continue;const v=G.inv[j];if(!isId(v,b))continue;const r=Math.min(qty(v),skRoom(G,k));if(r<1)break;skPut(G,k,b,r);G.inv[j]=qty(v)-r>0?mkS(b,qty(v)-r):null;n+=r}
 note(n?'You put '+(n>1?n+'x ':'')+iName(b)+' in your '+S.n.toLowerCase()+'.':'Your '+S.n.toLowerCase()+' is full!',2);if(n){sfx('click');save()}}
const sackLock=()=>state==='play'||state==='dead'||state==='won'; /* it2: in a dungeon nothing comes out of a sack */
function skOut(k,b){if(sackLock())return note('Sacks stay shut in a dungeon: take food out before you go in.',3);const L=skL(G,k);let j=L.findIndex(v=>sBase(v)===b),n=0;if(FOLI(b)){let t=0;for(const v of G.inv)if(isId(v,b))t+=Math.max(0,FOLN-qty(v));t+=G.inv.filter(v=>v===null).length*FOLN;n=skTake(G,k,j,Math.min(t,FOLN*5));let m=n;for(let i=0;i<INV&&m>0;i++){const v=G.inv[i];if(v===null||isId(v,b)){const h=v?qty(v):0,a=Math.min(m,FOLN-h);if(a>0){G.inv[i]=mkS(b,h+a);m-=a}}}}else /* foliage comes out in stacks */
 while(j>=0&&n<5){const s=G.inv.indexOf(null);if(s<0)break;skTake(G,k,j,1);G.inv[s]=b;n++;j=L.findIndex(v=>sBase(v)===b)}
 note(n?'You take out '+(n>1?n+'x ':'')+iName(b)+'.':'Your inventory is full!',2);save()}
/* the upgrade to sack level t: a full sack (its current size) of the best catch you could have at its level */
function sackItem(k,t){const L=sackLv(t);
 if(k==='craft'){let b='F:flax';for(const [id,l] of [['F:string',5],['F:linen',8],['F:wcloth',25],['F:rcloth',55]])if(l<=L)b=id;return b}
 if(k==='bar'){let b='bronze';for(const o in BARS)if(BARS[o].lv<=L&&!BARS[o].sm)b=o;return 'B:'+b}
 if(k==='ore'){let b='copper';for(const o in ORES)if(ORES[o].lv<=L&&!ORES[o].rg)b=o;return 'n:'+b}
 if(k==='log'){let b=0;for(const r of Object.values(TREES))if(r.lv<=L)b=Math.max(b,r.log);return 'l:'+b}if(k==='fish'){let b='shrimp';for(const f in FISH)if(FISH[f].lv<=L&&FISH[f].at!=='isle')b=f;return 'q:'+b}
 if(k==='cook'){let b=null;for(const r of Object.values(COOKR))if(r.lv<=L&&(!b||r.lv>=b.lv))b=r;return b.o}let b='rabbit';for(const a of hAni())if(ANI[a].lv<=L)b=a;return 'h:'+b+(k==='meat'?':0':':1')}
function invAddTo(g,id){if(stk(id)&&SBK(id)){const b=sBase(id),c=sCap(g,id),k=SBK(id),r=SACK[k]&&!(k==='cook'&&g===G&&sackLock()&&g.inv.includes(null))?Math.min(qty(id),skRoom(g,k)):0; /* food picked up in a fight goes in the bag, to eat */let n=qty(id)-r,room=0;
  if(!n){skPut(g,k,b,r);return true}
  for(const v of g.inv)room+=v===null?c:stk(v)&&sBase(v)===b?Math.max(0,c-qty(v)):0;if(room<n)return false;if(r)skPut(g,k,b,r);
  for(let j=0;j<g.inv.length&&n>0;j++){const v=g.inv[j];if(v&&stk(v)&&sBase(v)===b&&qty(v)<c){const k=Math.min(n,c-qty(v));g.inv[j]=mkS(b,qty(v)+k);n-=k}}
  for(let j=0;j<g.inv.length&&n>0;j++)if(g.inv[j]===null){const k=Math.min(n,c);g.inv[j]=mkS(b,k);n-=k}return true}
 if(stk(id)){const b=sBase(id),j=g.inv.findIndex(v=>v&&stk(v)&&sBase(v)===b);if(j>=0){g.inv[j]=mkS(b,qty(g.inv[j])+qty(id));return true}}
 const i=g.inv.indexOf(null);if(i<0)return false;g.inv[i]=id;return true}
/* take up to n (default all) from slot i of a list; returns how many; storage lists close up their gaps */
function takeN(L,i,n){const v=L[i];if(!v)return 0;const q=qty(v),k=Math.min(n||q,q);if(q-k>0)L[i]=mkS(sBase(v),q-k);else if(L===G.stor)L.splice(i,1);else L[i]=null;return k}
/* it2: everything stacks in your storage; an item that doesn't stack in the bag is kept there as id*count */
const sid=v=>String(v).split('*')[0],sq=v=>{v=String(v);return v.includes('*')?+v.split('*')[1]:qty(v)};
function storAdd(id){if(id[0]==='N'){if(!atBank())return false;const b=nOf(id),n=qty(id);if(stk(b))return storAdd(mkS(b,n));const j=G.stor.findIndex(v=>v&&sid(v)===b),m=n+(j>=0?sq(G.stor[j]):0);if(j<0&&G.stor.length>=chestCap())return false;G.stor[j<0?G.stor.length:j]=m>1?b+'*'+m:b;return true} /* a note turns back into the thing, at a bank */
 if(!stk(id)){const j=G.stor.findIndex(v=>v&&sid(v)===id);if(j>=0){G.stor[j]=id+'*'+(sq(G.stor[j])+1);return true}}
 if(stk(id)){const b=sBase(id),j=G.stor.findIndex(v=>stk(v)&&sBase(v)===b);if(j>=0){G.stor[j]=mkS(b,qty(G.stor[j])+qty(id));return true}}
 if(G.stor.length>=chestCap())return false;G.stor.push(id);return true}
const baitN=()=>G.inv.reduce((n,v)=>n+(v&&v[0]==='b'?qty(v):0),0);
/* turns a save from the previous version of the game into the new inventory format */
function migrate(o){
 const g=newG(),items=[];
 g.bank=o.bank||0;g.pp=o.pp||0;g.best=o.best||0;g.style=o.style||'melee';g.q=o.q||null;g.un=o.un||0;g.clr=o.clr||AREAS.map(()=>0);
 for(const k of ['melee','ranged','magic','hp','slay']){if(o.lv&&o.lv[k])g.lv[k]=o.lv[k];if(o.xp&&o.xp[k])g.xp[k]=o.xp[k]}
 if(o.house)g.house=Object.assign(g.house,o.house);
 g.inv=blankInv([]);
 for(let i=0;i<3+(o.extra||0);i++)items.push('f:sword');
 ST.forEach(s=>{const own=(o.own&&o.own[s])||[1,0,0,0],e=o.eq&&o.eq[s]!=null?o.eq[s]:0;g.eq[s]=e;own.forEach((v,i)=>{if(v&&i!==e)items.push('w:'+s+':'+i)})});
 let ao=o.ao||[],wr=o.wr||[-1,-1,-1];
 if(typeof ao[0]==='number'){ao=ao.map(v=>v?[1,1,1]:[0,0,0]);if(o.arm>=0)wr=[o.arm,o.arm,o.arm]}
 g.wr=wr.slice(0,3);
 ao.forEach((p,i)=>p.forEach((v,j)=>{if(v&&g.wr[j]!==i)items.push('a:'+i+':'+j)}));
 g.ae=(o.ae||[]).slice(0,2);
 (o.art||[]).forEach((v,i)=>{if(v&&!g.ae.includes(i))items.push('r:'+i)});
 for(const id of items){g.log[id]=1;if(!invAddTo(g,id))g.claim.push(id)}
 return g}
let G=newG();

