/* ================= joints and tool moves =================
   .bond567 and it2 (2026-12-16): people move like people. Arms and legs bend at the elbow and knee, the waist twists and leans, and
   a tool is held in both hands through its whole swing. For show only (never the fight), so sin and the rest are fine here.
   A look gets a pose in S.J (hum3 reads it):
     o   where the tool's handle is held at its end [x, y, z], in the body's own space (feet 0, hips 11, shoulders 21)
     a   the handle's tilt: 0 straight up, 1.57 pointing forward, 3.1 down;  b  turned to the side (+ = to the right)
     r   the tool rolled about its handle;  g [right hand, left hand] how far up the handle each hand holds (null: that arm is free; [x, y, z]: it reaches there)
     tw  waist twist (+ = to the left);  ln  lean forward;  lg [left leg, right leg], each [hip, knee]
     hy  head turned back against the twist, so the eyes stay on the work */
/* cut faces at height y: [above, below] */
function cut3(F,y){const U=[],D=[];for(const f of F){const hi=f.p.every(q=>q[1]>=y),lo=f.p.every(q=>q[1]<=y);if(hi){U.push(f);continue}if(lo){D.push(f);continue}
  const u=[],d=[],n=f.p.length;for(let i=0;i<n;i++){const p=f.p[i],q=f.p[(i+1)%n];(p[1]>=y?u:d).push(p);if((p[1]-y)*(q[1]-y)<0){const t=(y-p[1])/(q[1]-p[1]),m=[p[0]+(q[0]-p[0])*t,y,p[2]+(q[2]-p[2])*t];u.push(m);d.push(m)}}
  if(u.length>2)U.push({...f,p:u});if(d.length>2)D.push({...f,p:d})}return [U,D]}
/* bend a straight limb at height y by the angle e (+ back like a knee, - forward like an elbow); rigid parts move with the lower half */
function bend3(F,y,e,r,c,rigid){if(Math.abs(e)<.02)return F.concat(rigid||[]);const [U,D]=cut3(F,y);
 return U.concat(sph3(0,y,0,r,c,{n:8,m:5}),grp3({y,rx:e},grp3({y:-y},D,rigid||[])))}
/* an arm from the shoulder s to the hand h: how to turn it and bend its elbow. half: half the arm's length; out: the elbow's way out */
function reach3(s,h,half,out){let v=[h[0]-s[0],h[1]-s[1],h[2]-s[2]],d=Math.hypot(...v)||.01;const st=Math.max(1,Math.min(1.3,d/(half*1.98)));d=Math.min(d,half*1.98*st);const L=half*st,m=Math.hypot(...v),u=v.map(q=>q/m);
 const e=-(Math.PI-Math.acos(Math.max(-1,Math.min(1,1-d*d/(2*L*L)))));return {e,st,p:-Math.acos(Math.max(-1,Math.min(1,-u[1]))),q:Math.atan2(u[0],u[2]),out}}
/* the elbow's way out so that it points along (x, y, z) whatever the arm does (a pose's pole: for a right arm, mirrored for the left) */
function pole3(R,x,y,z){const cq=Math.cos(R.q),sq=Math.sin(R.q),cp=Math.cos(R.p),sp=Math.sin(R.p),a=x*cq-z*sq,b=x*sq+z*cq;return Math.atan2(-a,-(b*cp-y*sp))}
/* keyframes [t, pose, ease]: the pose at q (0-1). ease: 'in' speeds up into the key (a blow), 'out' slows into it, else both */
function mixJ(a,b,t){if(typeof a==='number')return a+(b-a)*t;if(Array.isArray(a))return a.map((v,i)=>mixJ(v,b[i],t));if(a&&typeof a==='object'){const o={};for(const k in a)o[k]=mixJ(a[k],b[k]===undefined?a[k]:b[k],t);return o}return a}
function kf3(K,q){let i=0;while(i<K.length-2&&q>=K[i+1][0])i++;const A=K[i],B=K[i+1],t=Math.max(0,Math.min(1,(q-A[0])/(B[0]-A[0]||1))),z=B[2];return mixJ(A[1],B[1],z==='in'?t*t:z==='out'?1-(1-t)*(1-t):t*t*(3-2*t))}
/* the tools' moves. The blow lands at .75, where the sounds and chips already are */
const TLN=16; /* pictures in one swing */
const TLM={axe:(()=>{ /* b hardly changes: the axe swings in one clean plane and doesn't turn over at the top (it2) */
 const b=-.32,r=-1.57,
  rest={o:[2.8,12.5,6.2],a:.95,b,r,g:[7,0],tw:.06,ln:.08,hy:-.04,lg:[[-.28,.22],[.26,.18]]},
  back={o:[4.2,18.4,5.6],a:.1,b,r,g:[6,0],tw:-.2,ln:-.02,hy:.16,lg:[[-.3,.26],[.22,.22]]},
  top={o:[4.4,24.5,3.8],a:-.8,b,r,g:[4.5,0],tw:-.36,ln:-.14,hy:.3,lg:[[-.32,.16],[.3,.1]]},
  hit={o:[1.4,13.5,6.8],a:1.62,b,r,g:[2.6,0],tw:.3,ln:.34,hy:-.2,lg:[[-.5,.52],[.36,.3]]},
  bite={o:[1.3,12.9,6.8],a:1.7,b,r,g:[2.6,0],tw:.34,ln:.38,hy:-.24,lg:[[-.52,.56],[.36,.34]]};
 return [[0,rest],[.26,back],[.5,top,'out'],[.75,hit,'in'],[.83,bite,'out'],[1,rest]]})(),
 pick:(()=>{const lg=[[-.34,.24],[.3,.2]],
  rest={o:[2.6,12.5,6.2],a:1,b:-.3,r:0,g:[7,0],tw:-.08,ln:.1,hy:.05,lg},
  up={o:[4,24.5,4.4],a:-.75,b:-.3,r:0,g:[4,0],tw:-.25,ln:-.18,hy:.2,lg:[[-.34,.14],[.34,.08]]},
  hit={o:[1.6,13.2,7.4],a:1.85,b:-.3,r:0,g:[3,0],tw:.26,ln:.42,hy:-.1,lg:[[-.55,.6],[.36,.4]]},
  back={o:[1.8,14.4,7.2],a:1.5,b:-.3,r:0,g:[3.4,0],tw:.22,ln:.32,hy:-.06,lg:[[-.5,.5],[.36,.34]]}; /* the pick jumps back off the stone */
  return [[0,rest],[.48,up,'out'],[.75,hit,'in'],[.84,back,'out'],[1,rest]]})(),
 hammer:(()=>{const lg=[[-.2,.18],[.2,.14]],off=[-5.5,13,7],
  rest={o:[5.4,14,6.6],a:.95,b:-.1,r:1.57,g:[1,off],tw:-.06,ln:.14,hy:.06,lg},
  up={o:[7.6,22.5,2.6],a:-.4,b:-.2,r:1.57,g:[1,off],tw:-.3,ln:.02,hy:.28,lg},
  hit={o:[3.6,12.6,8.2],a:1.62,b:-.2,r:1.57,g:[1,off],tw:.16,ln:.26,hy:-.12,lg:[[-.28,.3],[.22,.24]]},
  back={o:[3.9,13.8,8],a:1.25,b:-.2,r:1.57,g:[1,off],tw:.12,ln:.22,hy:-.1,lg};
  return [[0,rest],[.5,up,'out'],[.75,hit,'in'],[.83,back,'out'],[1,rest]]})(),
 shovel:(()=>{const
  set={o:[2.6,19.4,2.6],a:2.5,b:-.1,r:0,g:[9,-4],tw:-.1,ln:.2,hy:.08,lg:[[-.3,.3],[.24,.2]]},
  push={o:[2.2,16.6,4],a:2.55,b:-.1,r:0,g:[9,-4],tw:-.05,ln:.36,hy:.04,lg:[[-.6,.7],[.3,.4]]},
  lift={o:[2.8,13.4,3.6],a:1.85,b:-.1,r:0,g:[9,-4],tw:-.1,ln:.26,hy:.05,lg:[[-.45,.6],[.3,.4]]},
  toss={o:[2.6,15.6,4.6],a:1.3,b:-.5,r:.7,g:[9,-4],tw:.6,ln:.1,hy:-.2,lg:[[-.3,.26],[.26,.2]]};
  return [[0,set],[.22,push,'in'],[.5,lift],[.75,toss,'out'],[1,set]]})(),
 hoe:(()=>{const lg=[[-.36,.3],[.28,.2]],
  near={o:[2.2,15.4,2.4],a:2.3,b:-.1,r:0,g:[7,-3],tw:-.05,ln:.22,hy:.04,lg},
  up={o:[3,19.5,5],a:.75,b:-.15,r:0,g:[7,-3],tw:-.18,ln:-.02,hy:.14,lg:[[-.36,.18],[.3,.1]]},
  hit={o:[1.8,14.6,6.4],a:2.22,b:-.08,r:0,g:[7,-3],tw:.1,ln:.36,hy:-.06,lg:[[-.5,.5],[.34,.36]]};
  return [[0,near],[.45,up,'out'],[.75,hit,'in'],[1,near]]})(),
 rake:(()=>{const far={o:[2,15,6.6],a:2.24,b:-.12,r:0,g:[7,-3],tw:.1,ln:.34,hy:-.06,lg:[[-.5,.46],[.34,.3]]},
  near={o:[2.8,15.6,-.4],a:2.36,b:-.1,r:0,g:[7,-3],tw:-.22,ln:.08,hy:.16,lg:[[-.3,.2],[.2,.24]]},
  lift={o:[2.6,17.4,3],a:2.02,b:-.1,r:0,g:[7,-3],tw:-.08,ln:.16,hy:.06,lg:[[-.36,.3],[.26,.24]]};
  return [[0,far],[.6,near],[.8,lift],[1,far]]})(),
 broom:(()=>{const at=(tw,x,z,ln)=>({o:[9,27.8,z],a:.5,b:2.3+x,r:-.75,g:[-7,-16],tw,ln,hy:-tw*.7,lg:[[-.22,.18],[.2,.14]]}),
  right=at(-.4,.12,-1.4,.06),left=at(.42,-.12,-.6,.12);return [[0,right],[.45,left,'in'],[1,right]]})(),
 sickle:(()=>{const p=(x,z,b,tw)=>({o:[x,10.5,z],a:1.75,b,r:0,g:[1,[-5,10,9.5]],tw,ln:.55,hy:-tw*.6,lg:[[-.8,.95],[-.1,.85]]}),
  out=p(8.5,6,.8,-.35),cut=p(0,9,-.7,.35);return [[0,out],[.3,cut,'in'],[.5,cut],[1,out]]})(),
 saw:(()=>{const p=(z,tw)=>({o:[4.4,13.4,z],a:1.72,b:-.12,r:0,g:[0,[-4,11.5,9]],tw,ln:.3,hy:-tw*.6,lg:[[-.45,.45],[.3,.3]]}),back=p(1.6,-.3),push=p(8,.16);return [[0,back],[.5,push],[1,back]]})(),
 ladle:(()=>{const p=(x,z)=>({o:[3.4+x,16.4,7+z],a:2.75,b:-.2,r:0,g:[0,[-6.5,12,4.5]],tw:x*.05,ln:.14,hy:0,lg:[[-.1,.08],[.1,.08]]});return [[0,p(0,-1.6)],[.25,p(1.8,0)],[.5,p(0,1.6)],[.75,p(-1.8,0)],[1,p(0,-1.6)]]})(),
 /* the rod: 0 = waiting for a bite (its tip where the line starts, RODTIP), 1 = drawn right back to cast */
 rod:[[0,{o:[3,12.6,4.4],a:1.27,b:-.02,r:0,g:[1.5,-3],tw:-.06,ln:.04,hy:.05,lg:[[-.16,.14],[.16,.1]]}],[1,{o:[6,24,1],a:-.7,b:-.35,r:0,g:[1.5,-3],tw:-.4,ln:-.1,hy:.35,lg:[[-.26,.1],[.26,.12]]}]]};
const rodQ=ra=>Math.max(0,Math.min(TLN,Math.round((-.5-ra)/2.1*TLN))); /* from the old arm angle (rodArm) to a picture */
const tlPose=(wp,q)=>TLM[wp]?kf3(TLM[wp],q):null;
