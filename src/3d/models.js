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
 for(let i=0;i<nt;i++){const p=[P[d.getUint16(o,true)],P[d.getUint16(o+2,true)],P[d.getUint16(o+4,true)]],c='#'+h(b[o+6])+h(b[o+7])+h(b[o+8]);F.push(b[o+9]&1?{p,c,e:1}:{p,c});o+=10}
 MDLF.set(name,F);return F}
/* the low-poly copies? (they swap in at once: mLoCheck forgets the pictures made of the others) */
const mLo=()=>!gl3()||SET.dq===2||(!SET.dq&&DQA>0);
let MLOV=null;
function mLoCheck(){const v=mLo();if(v===MLOV)return;const was=MLOV;MLOV=v;if(was===null)return;F3.clear();F3N=0;S3.clear();S3B=0;M3L.clear()}
/* a model by name, the low-poly copy when asked for; or, if the page has none, the old one */
const mdlOr=(name,old)=>()=>(MLOV&&mdl(name+'_lo'))||mdl(name)||old();
/* the trees: model name -> the tree's key in TREE3 */
for(const [n,k] of [['oak','oak'],['maple','maple'],['willow','willow'],['magic','magic'],['pine','tree'],['palm','palm'],['acacia','acacia'],['yew','yew'],['silver','silver'],['glowb','glowb'],['elder','elder'],['eyew','eyew'],['doak','doak'],['spine','spine'],['cactus','cactus'],['rdead','rdead']])if(MDLS['tree_'+n]&&TREE3[k])TREE3[k]=mdlOr('tree_'+n,TREE3[k]);
PROP3.tree=TREE3.oak; /* the woods' plain trees */
