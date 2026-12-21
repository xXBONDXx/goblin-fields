/* ---- the Godot models (it2, 2026-12-20: "lets make the assets in godot ... more detail and lighting") ----
   Made by tools/godot-models (one function per model), saved as assets/models/<name>.glb, and packed into the page by
   tools/models.mjs at the line below. Each comes back here as the game's own faces, so it is drawn like any other
   model (on the graphics card, at every camera angle, with its outline). <name>_lo would be a low-poly copy (used with
   Detail: Low, when Auto has lowered the detail, and without a graphics card: mLo); it2 (2026-12-20): "stick to the high detail
   models for now", so there are none yet. Drawing only. */
const MDLS={
/* @@MODELS@@ */
};
const MDLF=new Map();
function mdl(name){let F=MDLF.get(name);if(F!==undefined)return F;const s=MDLS[name];if(!s){MDLF.set(name,null);return null}
 const b=Uint8Array.from(atob(s),c=>c.charCodeAt(0)),d=new DataView(b.buffer),nv=d.getUint32(0,true),nt=d.getUint32(4,true),P=[];let o=8;
 for(let i=0;i<nv;i++){P.push([d.getInt16(o,true)/64,d.getInt16(o+2,true)/64,d.getInt16(o+4,true)/64]);o+=6}
 const h=v=>v.toString(16).padStart(2,'0');F=[];
 for(let i=0;i<nt;i++){const p=[P[d.getUint16(o,true)],P[d.getUint16(o+2,true)],P[d.getUint16(o+4,true)]],c='#'+h(b[o+6])+h(b[o+7])+h(b[o+8]);const fl=b[o+9];F.push(fl>>1?fl&1?{p,c,s:fl>>1,e:1}:{p,c,s:fl>>1}:fl&1?{p,c,e:1}:{p,c});o+=10}
 MDLF.set(name,F);return F}
/* ---- creatures (list 9): parts named mon_<who>.<part>; what each part is: tools/godot-models/monsters.gd ----
   mpt a part, mptL its mirror image (the left arm, leg or wing, unless it has its own), mjt a joint's plug: how thick the limb
   is at height y, and its colour there (bend3 puts a ball in the bend) */
/* without a graphics card, or with Detail: Low, creatures keep their old plain shapes: painting thousands of faces by hand took
   twice as long a frame. MONHI = 1 shows the sculpted ones anyway (the smoke test) */
let MONHI=0;
const mpt=(n,q)=>MONHI||gl3()&&SET.dq!==2?mdp(n,q):null,MPL=new Map(),MJT=new Map();
/* a part by name. The dungeons with floors (list 10): one figure for all five floors (MREC['mon_sp3m'] = {b its figure, x its floor's
   crest, w its weapon, c its six colours, wc the weapon's four}), made in shades that take the floor's colours here (128 = the colour itself) */
const MREC={};
function mdp(n,q){const R=MREC[n];if(!R)return mdl(n+'.'+q);const K=n+'.'+q;let F=MDLF.get(K);if(F!==undefined)return F;
 const num=c=>{if(c&&c[0]==='#')return parseInt(c.slice(1),16);const q=/(\d+)\D+(\d+)\D+(\d+)/.exec(c||'');return q?q[1]<<16|q[2]<<8|q[3]:0x808080},tint=(A,C)=>A&&A.map(f=>{if(!f.s)return f;const c=num(C[f.s-1]),g=parseInt(f.c.slice(1,3),16)/128,h=v=>Math.min(255,Math.round(v*g)).toString(16).padStart(2,'0'),o={p:f.p,c:'#'+h(c>>16)+h(c>>8&255)+h(c&255)};if(f.e)o.e=1;return o});
 F=q==='wpn'?R.w?tint(mdl('mon_w.'+R.w),R.wc):null:tint(mdl(R.b+'.'+q),R.c);if(q==='head'&&F&&R.x)F=F.concat(tint(mdl(R.x),R.c)||[]);MDLF.set(K,F||null);return F||null}
function mptL(n,q){const own=mpt(n,q+'L');if(own)return own;const K=n+'.'+q;let R=MPL.get(K);if(!R){R=(mdp(n,q)||[]).map(f=>({...f,p:f.p.map(([x,y,z])=>[-x,y,z]).reverse()}));MPL.set(K,R)}return R}
function mjt(n,q,y){const K=n+'.'+q+y;let R=MJT.get(K);if(R)return R;let r=0,m=0,c=null,b=1e9;for(const f of mpt(n,q))if(!f.e)for(const p of f.p){const d=Math.abs(p[1]-y);if(d<b){b=d;c=f.c}if(d<1.4){r+=Math.hypot(p[0],p[2]);m++}}
 R=[m?r/m*.96:1,c||'#808080'];MJT.set(K,R);return R}
/* unpack these monsters' parts a few at a time, before they walk on: all at once they made the first frame of a fight jump */
function mWarm(T){const L=Object.keys(MDLS).filter(k=>{const n=k.split('.')[0];return k[3]==='_'&&T.some(t=>n==='mon_'+t||n==='mon_'+t+'u')&&!MDLF.has(k)}).map(k=>()=>mdl(k)).concat(...T.filter(t=>MREC['mon_'+t]).map(t=>['head','body','robe','arm','leg','cape','wpn'].map(q=>()=>mdp('mon_'+t,q)))),f=()=>{const e=performance.now()+4;while(L.length&&performance.now()<e)L.shift()();if(L.length)setTimeout(f,12)};f()}
/* the low-poly copies? (they swap in at once: mLoCheck forgets the pictures made of the others) */
const mLo=()=>!gl3()||SET.dq===2||(!SET.dq&&DQA>0);
let MLOV=null;
function mLoCheck(){const v=mLo();if(v===MLOV)return;const was=MLOV;MLOV=v;if(was===null)return;F3.clear();F3N=0;S3.clear();S3B=0;M3L.clear()}
/* a model by name, the low-poly copy when asked for; or, if the page has none, the old one */
const mdlOr=(name,old)=>()=>(MLOV&&mdl(name+'_lo'))||mdl(name)||old();
/* the trees: model name -> the tree's key in TREE3 */
for(const [n,k] of [['oak','oak'],['maple','maple'],['willow','willow'],['magic','magic'],['pine','tree'],['palm','palm'],['acacia','acacia'],['yew','yew'],['silver','silver'],['glowb','glowb'],['elder','elder'],['eyew','eyew'],['doak','doak'],['spine','spine'],['cactus','cactus'],['rdead','rdead']])if(MDLS['tree_'+n]&&TREE3[k])TREE3[k]=mdlOr('tree_'+n,TREE3[k]);
PROP3.tree=TREE3.oak; /* the woods' plain trees */

/* ---- the ground props (list 2): a model with colour slots. A slot face's colour is a grey shade; mq gives it the spot's own
   colour (cols[slot-1]) times that shade, and leaves the face out when that colour is null (a bush without berries) ---- */
const MDLQ=new Map();
function mq(name,cols){const F=mdl(name);if(!F)return null;cols=cols||[];const K=name+'|'+cols.join(',');let R=MDLQ.get(K);if(R)return R;
 const mul=(c,g)=>{const a=parseInt(c.slice(1),16),b=parseInt(g.slice(1),16),h=v=>Math.min(255,Math.round(v)).toString(16).padStart(2,'0');return '#'+h((a>>16)*(b>>16)/255)+h((a>>8&255)*(b>>8&255)/255)+h((a&255)*(b&255)/255)};
 R=[];for(const f of F){if(!f.s){R.push(f);continue}const c=cols[f.s-1];if(c)R.push({p:f.p,c:typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c)?mul(c,f.c):c})}
 if(MDLQ.size>400)MDLQ.delete(MDLQ.keys().next().value);MDLQ.set(K,R);return R}
{const P=(o,k,f)=>{const old=o[k];if(old)o[k]=q=>{q=q||{};return f(q)||old(q)}},sk=(q,F)=>F&&q.s&&q.s!==1?grp3({k:q.s},F):F;
 P(PRM,'rock',q=>sk(q,mq('prop_rock',[q.c||'#8a8a8a',q.c2||'#767676'])));
 P(PRM,'flower',q=>mq('prop_flower',[q.c||'#e84848']));
 P(PRM,'shroom',q=>{const c=q.c||'#c83030';return mq('prop_shroom',[c,q.c&&q.c!=='#c83030'?c:'#ffffff'])});
 P(PRM,'fern',q=>mq('prop_fern',[q.c||'#2e7a2a']));
 P(PRM,'grass',q=>sk(q,mq('prop_grass',q.cs||['#4e8a32','#5ea040','#3e7a2a'])));
 P(PRM,'bush',q=>mq('prop_bush',[q.b||null]));
 for(const k of ['reed','stump','mound','bones'])P(PRM,k,()=>mq('prop_'+k));
 P(PRM,'log',q=>sk(q,mq('prop_log',['#6e4c2c'])));
 for(const k of ['pil','tomb','srock','crys','obl'])P(PROP3,k,()=>mq('prop_'+k)); /* the arenas' props too; PRM's ask PROP3 */
 P(CLM,'tuft',q=>mq('prop_tuft',q.cs||['#6aa83e','#7cbc4a','#5a9636']));
 for(const k of ['ice','slab','shell'])P(CLM,k,()=>mq('prop_'+k))}
/* ---- town and camp scenery (list 3) ---- */
for(const k of ['tower','barrel','crate','crates','sack','bench','lamp','bush','stump','sign','sign3','anvil','amph','cyp','tent','block','logs','rock','heap','ore','csack','trough','brazier','jars','planter','qbarrel','wbask']){const old=T3M[k];if(old&&MDLS['scen_'+k])T3M[k]=(...a)=>mdl('scen_'+k)||old(...a)}
/* the rest of T3M: the game's own models refined in Godot (tools/export-faces.mjs, then tools/godot-models/refine.gd: finer faces,
   grain, ambient occlusion baked by Godot's physics). One called with its own colours (wbench('#4a3a52'), dyev(c)) keeps the old */
for(const k of ['dyev','dyevB','dyevR','skein','bolts','tbl','staves','spin','loom','wbench','sew','fletch','gem','jewel','wood','potter','kiln','fgrind','fanvil','cauldron','distill','phbarrel','rack','shield','dryrack','mstand','cart2','cart','stall','stallG','stallX','mstall','hall','hall2','hallf','hallend','bh','elfh','elfl','fount','eob','tps','obelisk','keep','forge']){const old=T3M[k];if(old&&MDLS['scen_'+k])T3M[k]=(...a)=>typeof a[0]==='string'?old(...a):mdl('scen_'+k)||old(...a)}
/* ---- the dungeon monsters and bosses (list 9) ---- (looks copied from one of them, like the wild goblins, keep the old shapes till their own turn) */
for(const k in MON3)if(MDLS['mon_'+k+'.body'])MON3[k].gp='mon_'+k;
/* ---- the dungeons with floors (list 10) ---- the bosses are above; their foes: skin, cloth, metal, eyes, hair, dark cloth */
for(const k in MON3){const m=/^(sp|df|sv|ht|hd)([1-5])([mrg])$/.exec(k);if(!m||!MDLS['mon_'+m[1]+m[3]+'.body'])continue;const S=MON3[k],[,d,f,r]=m,B=MON3[d+f+'m'],mt=d==='hd'?B.belt:B.helm.c,cl=d==='sv'&&r==='m'?MON3[d+f+'r'].top:d==='df'&&r==='m'?MON3[d+f+'r'].top:S.top,hr=S.hair&&S.hair.c||S.beard||(d==='hd'?['#5a8a5a','#6a4a2a','#a8b8a0','#b8d8e0','#c8a860'][f-1]:B.hair&&B.hair.c||'#3a2c24');
 MREC['mon_'+k]={b:'mon_'+d+r,x:'mon_'+d+'x.f'+f,w:r==='r'?null:r==='g'?'staff'+{sp:'e',df:'d',sv:'s',ht:'h',hd:'p'}[d]:{sp:{spear:'speare',sword:'sworde',halberd:'halberd'}[S.wp],df:S.wp,sv:'spears',ht:'swordh',hd:'cutlass'}[d],
  c:[S.sk,cl,mt,d==='hd'?['#a0ffc0','#ffd070','#a0d0ff','#e0ffff','#ffe880'][f-1]:S.eye,hr,S.hood||shade(d==='sv'?B.belt:S.bot||cl,-6)],wc:[r==='g'&&S.wc||'#5a3e26',S.wc||S.hd||mt,mt,S.orb||S.eye]};S.gp='mon_'+k}
/* ---- the hunted animals (list 6): tools/godot-models/animals.gd ---- where each one's parts go: gh the head [up from the leg, forward], gl [the legs' half
   width, front, hind, the tail's root back], gty the tail's root up from the leg, gs how far the legs swing, up how high above the legs its name goes. (Beasts copied from them, like the elder wolf, keep the old shapes till list 8) */
const ANG={rabbit:{up:13,gs:.38,gh:[6,7.2],gl:[2.2,4.4,-3.6,-7.8],gty:3},fox:{up:13,gs:.42,gh:[8.4,9.8],gl:[2.2,5,-5.4,-8.4],gty:4.4},deer:{up:25,gs:.42,gh:[13.6,9.8],gl:[2.3,5,-5.6,-8.8],gty:5},boar:{up:10,gs:.34,gh:[3.6,10.4],gl:[2.9,4.6,-5.4,-8.6],gty:4},
 wolf:{up:13,gs:.42,gh:[8.6,10.4],gl:[2.5,5,-5.6,-8.8],gty:4.6},bear:{up:11,gs:.3,gh:[5.8,11.4],gl:[3.4,4.6,-5.4,-9]},lion:{up:12,gs:.38,gh:[7.6,10.4],gl:[2.6,4.8,-5.6,-9],gty:4.8},rhino:{up:11,gs:.27,gh:[4,11.6],gl:[3.3,4.4,-5.4,-9.2],gty:5.4}};
for(const k in ANG)if(MDLS['mon_'+k+'.body'])Object.assign(ANI3[k],ANG[k],{gp:'mon_'+k});
/* ---- the palisade, the garrison and the city's pieces (list 4): tools/godot-models/city_pieces.gd ---- (palV is palH turned) */
for(const k in CM3){const old=CM3[k];if(MDLS['city_'+k])CM3[k]=()=>mdl('city_'+k)||old()}
/* ---- shop and inn furniture, and the regions' smelters (list 5): tools/godot-models/furniture.gd and smelters.gd ---- a counter is the one
   counter (cnt) with its shop's goods on it; the rack, the shields and the anvil's coals are turned here as the old ones were */
{const G=(k,f)=>{const old=IBM[k];if(old)IBM[k]=()=>f()||old()},one=k=>mdl('furn_'+k),turn=(k,ry)=>{const F=one(k);return F&&grp3({ry},F)};
 for(const k of ['cnt','cntB','grind','bsw','crateX','mannS','mannB','mannD','mannC','chest','chestO','coins','bags','plant','tbl','appl','crateF','chairF','dress','globe','scrolls','herbp','potV'])G(k,()=>one(k));
 for(const k of 'WASGFLVIU')G('cnt'+k,()=>{const a=one('cnt'),b=one('goods'+k);return a&&b&&a.concat(b)});
 G('rackR',()=>turn('rackR',-Math.PI/2));G('shStand',()=>turn('shStand',-Math.PI/2));
 G('anvil',()=>{const b=one('hotbox');return b&&grp3({ry:Math.PI/2},T3M.anvil(),b)});
 for(const k in SMBK)G('smf_'+k,()=>{const F=one('smf_'+k);return F&&(SMBK[k]===1?F:grp3({k:SMBK[k]},F))})}
/* ---- buildings (list 12): made by the kit (building-kit.js) from their own plain shapes, so not from the refined copies ---- */
for(const k in KOLD){const low=T3M[k],S={keep:{any:'block',win:0,no:['#8a1a2a','#0c0a0e']}}[k];T3M[k]=()=>KHI()?S?kSkin(KOLD[k](),S):KOLD[k]():low()}
