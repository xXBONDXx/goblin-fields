/* ================= weapon moves =================
   it2 and .bond567 (2026-12-15): every weapon is swung, thrust, drawn or cast with the whole body, like the tools (joints.js, whose
   pose fields these use). For show only: the fight is in fire() / fireA(), and the pose follows the weapon's own cooldown.
   A move is a loop [u, pose, ease]: u = 0 is the moment the blow lands (the arrow leaves, the spell flies), then the follow-through, and from
   about WUP on the wind-up for the next one, which lands at u = 1. A slash and a punch come in two beats (there and back).
   Extra pose fields here: s1 shoulder-height positions (they follow a short or wide body), bw the bow: [how far drawn, arrow on it] */
const WUP=.42,WMQ=16,WMM=10; /* wind-up from; pictures a blow: players, monsters */
const WLG=[[-.3,.26],[.26,.2]],WLF=[[-.52,.5],[.38,.28]];
/* position p as it must be before the waist turns by tw, so that it ends up at p */
const unTw=(p,tw)=>{const c=Math.cos(tw),s=Math.sin(tw);return [p[0]*c-p[2]*s,p[1],p[0]*s+p[2]*c]};
const WPMV=(()=>{
 /* one hand on the hilt, the other arm out for balance */
 const s1=(x,y,z,a,b,tw,ln,left,lg)=>({o:[x,y,z],a,b,r:0,g:[0,left],tw,ln,hy:-tw*.8,lg:lg||WLG}),
 fTop=s1(9.6,20.5,-1.5,.62,2.3,-.5,-.04,[-6,15.5,7]),fHit=s1(4.6,16,8.6,1.5,.15,.06,.16,[-8.5,14,2.5],WLF),fEnd=s1(-2.6,13.6,7.4,1.75,-1.35,.5,.2,[-9.6,14,-2],WLF),
 bTop=s1(-3.6,19.6,5.4,1,-2,.5,.02,[-9,13.5,-1.5]),bHit=s1(4.4,16,8.6,1.5,-.1,.02,.16,[-9,14.5,1],WLF),bEnd=s1(9.8,15.2,3,1.62,1.45,-.42,.1,[-8,14.5,4.5],WLF);
 const slash=[[[0,fHit],[.17,fEnd,'out'],[.42,{...fEnd,o:[-3.4,15.4,6.8],a:1.4,b:-1.6}],[.8,bTop,'out'],[1,bHit,'in']],
  [[0,bHit],[.17,bEnd,'out'],[.42,{...bEnd,o:[10,16.6,1.6],a:1.3,b:1.75}],[.8,fTop,'out'],[1,fHit,'in']]];
 /* both hands, up over the shoulder and down: b hardly changes, so the weapon swings in one clean plane */
 const chop=(g1,g2,r,top,hit)=>{const p=(o,a,tw,ln,lg)=>({o,a,b:-.22,r,g:[g1,g2],tw,ln,hy:-tw*.7,lg}),H=p([1.6,14.6,7.6],hit,.2,.3,WLF);
  return [[[0,H],[.12,p([1.5,12.6,7.4],hit+.24,.28,.42,[[-.62,.7],[.4,.36]]),'out'],[.3,p([1.6,12.9,7.4],hit+.16,.24,.36,[[-.58,.62],[.4,.34]])],[.5,p([3.2,16.6,6.4],.9,-.04,.1,WLG)],[.82,p([4.6,24.6,2.2],top,-.36,-.16,[[-.34,.14],[.32,.08]]),'out'],[.88,p([4.6,24.9,1.8],top-.06,-.38,-.18,[[-.34,.14],[.32,.08]])],[1,H,'in']]]};
 /* a scythe or a halberd: a wide, flat sweep from the right to the left with both hands */
 const sweep=(()=>{const p=(x,y,z,a,b,tw,ln,lg)=>({o:[x,y,z],a,b,r:0,g:[-3,6],tw,ln,hy:-tw*.8,lg:lg||WLG}),H=p(3.6,14.6,5.6,1.62,-.1,0,.2,WLF);
  return [[[0,H],[.16,p(.4,13.6,6.4,1.7,-1.1,.6,.24,WLF),'out'],[.36,p(.8,14.4,6.2,1.6,-1,.5,.16)],[.6,p(4.6,17,4.4,1.1,.1,-.1,.04)],[.84,p(6.6,17,1,1.3,1.1,-.62,0),'out'],[1,H,'in']]]})();
 /* a spear: drawn back along the hip, then the whole right side goes in behind the point */
 const stab=(()=>{const p=(x,y,z,a,b,tw,ln,lg,g)=>({o:[x,y,z],a,b,r:0,g:[0,g],tw,ln,hy:-tw*.8,lg:lg||WLG}),H=p(5.4,16.6,8.4,1.5,-.5,.5,.28,[[-.7,.62],[.5,.2]],4);
  return [[[0,H],[.1,{...H,o:[5.4,16.6,8.8]},'out'],[.42,p(6.6,15.2,2,1.42,-.34,.2,.12,0,7.5)],[.84,p(7.8,15,-4.4,1.46,-.2,-.08,-.02,[[-.34,.2],[.36,.3]],10),'out'],[1,H,'in']]]})();
 /* a staff: raised back, then its orb is thrown forward at the foe */
 const staff=(()=>{const p=(o,a,tw,ln,lg)=>({o,a,b:-.12-tw,r:0,g:[2.5,-4.5],tw,ln,hy:-tw*.8,lg:lg||WLG}),H=p([3,18.6,8],1.12,.22,.24,WLF);
  return [[[0,H],[.12,p([3,18.4,8.4],1.2,.24,.27,WLF),'out'],[.42,p([3.4,17.6,6],.55,0,.06)],[.8,p([5,21.6,1.4],-.42,-.3,-.12,[[-.3,.14],[.3,.1]]),'out'],[1,H,'in']]]})();
 const wand=(()=>{const p=(x,y,z,a,b,tw,ln,lg)=>s1(x,y,z,a,b,tw,ln,[-7.8,15,4.6],lg),H=p(5,18.4,9,1.42,-.06,.14,.16,WLF);
  return [[[0,H],[.14,p(4.2,17.4,9,1.7,-.2,.2,.18,WLF),'out'],[.42,p(6,16.6,6.4,.9,-.1,0,.04)],[.8,p(8.2,22.6,0,-.2,-.2,-.3,-.06),'out'],[1,H,'in']]]})();
 /* a bow: side on, the left arm straight at the foe, the right hand from the quiver to the string and back to the cheek */
 const bow=(()=>{const TW=-.95,bp=(y,z)=>unTw([1.2,y,z],TW),p=(y,z,right,d,n,ln,lg)=>({o:bp(y,z),a:0,b:-TW,r:0,g:[right,[0,0,0]],bow:1,bw:[d,n],tw:TW,ln,hy:-TW*.9,lg:lg||[[-.3,.16],[.3,.14]]}),
   at=(d)=>unTw([1.2,18.6,11.4-3.2-d],TW); /* the hand on the string, d back */
  return [[[0,p(18.6,11.4,at(7.6),0,0,0)],[.1,p(18.2,11.6,unTw([5.4,18.8,-3.4],TW),0,0,-.02),'out'],[.34,p(16.2,10.8,[7.2,21.4,-5.2],0,0,.02)],[.52,p(16.4,10.8,unTw([1.2,16.4,7.2],TW),0,1,.06)],[.84,p(18.6,11.4,at(7.6),7.6,1,-.02),'out'],[1,p(18.6,11.4,at(8),8,1,-.03)]]]})();
 /* a rapier: side on, the arm shoots out straight and is drawn back to the hip (data/weapon-kinds.js) */
 const lunge=(()=>{const p=(x,y,z,a,tw,ln,left,lg)=>s1(x,y,z,a,-tw,tw,ln,left,lg),H=p(5,17.6,10.6,1.54,.5,.24,[-8.2,17.5,-5.4],[[-.72,.66],[.5,.18]]);
  return [[[0,H],[.14,p(5,17.6,10.2,1.54,.46,.22,[-8.2,17.5,-5.2],[[-.7,.62],[.5,.18]]),'out'],[.42,p(6.4,16.4,5.4,1.36,.16,.08,[-8.4,16.4,-3])],[.82,p(7.4,16.6,-.6,1.46,-.22,-.02,[-8,17,-1.4],[[-.34,.26],[.34,.28]]),'out'],[1,H,'in']]]})();
 /* a crossbow: at the shoulder with both hands; it kicks, is lowered to draw the string, and comes up again */
 const xbow=(()=>{const p=(x,y,z,a,g,ln,lg)=>s1(x,y,z,a,0,-.12,ln,g,lg),H=p(3.2,18.6,5.4,1.55,7,.06,WLF);
  return [[[0,H],[.07,p(3.2,19.2,3.6,1.36,7,-.05,WLF),'out'],[.2,p(3.2,18,4.6,1.5,7,.03)],[.42,p(3.2,15,7,2.3,8,.16)],[.62,p(3.2,14.4,6.6,2.35,3.5,.2)],[.86,p(3.2,18.4,5.2,1.52,6.5,.05,WLF),'out'],[1,H]]]})();
 /* bare fists: right, then left */
 const p1=(R,L,tw,ln,lg)=>({o:[0,30,0],a:0,b:0,r:0,g:[R,L],tw,ln,hy:-tw*.8,lg:lg||WLG}),gR=[4.6,17.6,6.6],gL=[-4.6,17.6,6.6],pR=p1([2.6,18.6,12],[-4.6,17.6,5],.5,.16,WLF),pL=p1([4.6,17.6,5],[-2.6,18.6,12],-.5,.16,WLF);
 const fist=[[[0,pR],[.12,pR],[.42,p1(gR,gL,0,.08)],[.8,p1([4.2,17.6,6.4],[-6.4,16.6,-1.6],.34,.02),'out'],[1,pL,'in']],[[0,pL],[.12,pL],[.42,p1(gR,gL,0,.08)],[.8,p1([6.4,16.6,-1.6],[-4.2,17.6,6.4],-.34,.02),'out'],[1,pR,'in']]];
 return {slash,chop:chop(1.2,-1.6,-1.57,-.8,1.5),maul:chop(6,0,-1.57,-.75,1.46),club:chop(2,-1.6,0,-.7,1.4),sweep,stab,staff,wand,bow,fist,lunge,xbow}})();
/* each weapon's move. A slow unique (hv) with a blade is swung over the shoulder, one that hits all round you (ci) sweeps */
const WPK={sword:'slash',dagger:'slash',cleaver:'slash',sickle:'slash',hammer:'slash',mace:'slash',torch:'slash',gsword:'chop',fsword:'chop',fxbow:'xbow',axe:'maul',pick:'maul',maul:'maul',club:'club',halberd:'sweep',scythe:'sweep',spear:'stab',pitchfork:'stab',rapier:'lunge',falchion:'slash',waraxe:'chop',xbow:'xbow',tome:'wand',globe:'wand',sceptre:'wand',scystaff:'sweep',knife:'wand',lbow:'bow',sbow:'bow',staff:'staff',crook:'staff',crozier:'staff',wand:'wand',bow:'bow',fist:'fist'};
const wpMv=(wp,at)=>at&&at.ci?'sweep':at&&at.qk&&wp==='gsword'?'slash':WPK[wp]||null;
/* the pose for move m, beat n, at u (0-1); wk: the walking frame (0-7) under it, or null */
/* it2 (2026-12-17): a melee blow crouched too much (most of all on a chibi body under a big hat): a third of the lean, and the knees bend less */
const WMEL={slash:1,chop:1,maul:1,club:1,sweep:1,stab:1,lunge:1,fist:1},WLN=1/3;
function wpPose(m,n,u,wk){const L=WPMV[m];if(!L)return null;const J={...kf3(L[((n%L.length)+L.length)%L.length],u),s1:1};if(WMEL[m]){J.ln=(J.ln||0)*WLN;if(J.lg)J.lg=J.lg.map(([h,k])=>[h*.7,k*.6])}
 if(wk!=null){const a=wk/8*Math.PI*2;J.wk=a;J.lg=[-1,1].map(d=>[-Math.sin(a)*d*.5,.12+.75*Math.max(0,Math.cos(a)*d)])}return J}
/* where in the loop somebody is. id: who; cd: seconds to their next attack, I: between two; on: they keep at it. [beat, u], or null: not fighting.
   A blow that came out of nowhere (the first click) has no wind-up behind it, so its swing is caught up in the first WCU seconds */
const WVS=new Map(),WCU=.07;
function wpU(id,k,cd,I,on){const now=performance.now()/1000;let v=WVS.get(id);if(!v||v.k!==k||now-v.s>1){v={k,cd,n:0,t:-9,w:-9,s:now};WVS.set(id,v);if(WVS.size>300)WVS.delete(WVS.keys().next().value)}
 if(cd>v.cd+.06&&cd>I*.6){v.n++;v.t=now;v.q=now-v.w>.2}v.cd=cd;v.s=now;if(cd>I*1.05)return null;
 const u=Math.max(0,Math.min(1,1-cd/I));if(v.q&&now-v.t<Math.min(WCU,I*.25))return [v.n-1,Math.min(.99,.82+.18*(now-v.t)/Math.min(WCU,I*.25))];
 if(u<WUP)return now-v.t>I*1.2?null:[v.n,u];if(!on)return null;v.w=now;return [v.n,cd<=0?.84:Math.min(.99,u)]}
const wpQ=(r,n)=>r&&[r[0]&1,Math.min(n-1,Math.floor(r[1]*n))]; /* as a picture's number */
/* a fighter drawn from its cooldown alone (monsters, followers): c seconds to the next blow, t since the last one (big: none), near: something to hit.
   Its wind-up and its follow-through take the same time however slow its attacks are */
function wpM(id,t,c,near){let v=WVS.get(id);if(!v){v={n:0,w:-9,t:9};WVS.set(id,v);if(WVS.size>300)WVS.delete(WVS.keys().next().value)}const now=performance.now()/1000;
 if(t<v.t-.01&&t<.3){v.n++;v.q=now-v.w>.2}v.t=t;if(t<WCU&&v.q)return [v.n-1,.82+.17*t/WCU];if(t<.42)return [v.n,WUP*t/.42];
 if(near&&c<.4){v.w=now;return [v.n,c<=0?.84:Math.min(.99,WUP+(1-WUP)*(1-c/.4))]}return null}
/* a bow held upright (its grip at 0, the foe along +z): the string drawn d back, an arrow on it or not */
const stk3=(p,q,r,c,e)=>{const d=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=Math.hypot(...d)||.01;return grp3({x:p[0],y:p[1],z:p[2],rx:Math.acos(Math.max(-1,Math.min(1,d[1]/l))),ry:Math.atan2(d[0],d[2])},lat3(0,0,0,r,r,l,5,c,e))};
function bowJ(c,d,n){const R=9,f=1+d*.03,P=i=>{const a=(-1.05+i*.2625)*f;return [0,Math.sin(a)*R*(1.02-d*.008),-(1-Math.cos(a))*R*.75]},F=[],nk=[0,0,-3.4-d];
 for(let i=0;i<8;i++)F.push(...stk3(P(i),P(i+1),i===3||i===4?.95:.75,i===3||i===4?shade(c,-25):c));
 F.push(...stk3(P(0),nk,.14,'#f0ead8'),...stk3(nk,P(8),.14,'#f0ead8'));
 if(n)F.push(...stk3(nk,[0,0,nk[2]+12.5],.3,'#b88a50'),...stk3([0,0,nk[2]+12.5],[0,0,nk[2]+14.6],.6,'#d8dce4'),...box3(-.1,-.9,nk[2]+.6,.1,.9,nk[2]+3,'#e84030'));
 return F}
/* the air a melee blow cuts, in front of (x, y) at height h: a pale arc that fades. q 0-1; hv: a heavy one, wider and golden */
function wpArc(x,y,a,w,r,h,q,hv){if(q<0||q>=1)return;const ox=OX3,oy=OY3;if(HLW){const [u,v]=hlOff(OX3+x,OY3+y);OX3+=u;OY3+=v}G3(); /* on a hill the arc is lifted with you, and you stay lifted after it (laforge_gary: "fighting on hills looks buggy") */const m=ctx.getTransform();ctx.setTransform(m.a,m.b,m.c,m.d,m.e,m.f-h*ZM*CP3*SCL);const al=(1-q)*(1-q),e=w*Math.min(1,.35+q*2.2);ctx.lineCap='round';
 for(const [d,lw,o] of hv?[[0,15,.2],[2,7,.34],[4,2.2,.85]]:[[0,9,.14],[2,2,.5]]){ctx.strokeStyle='rgba('+(hv?'255,236,180,':'255,255,255,')+o*al+')';ctx.lineWidth=lw;ctx.beginPath();ctx.arc(x,y,r+d,a-e,a+e);ctx.stroke()}ctx.lineCap='butt';ctx.setTransform(m);OX3=ox;OY3=oy;U3(x,y)}
