/* it2 (2026-12-08): monsters stand up in 3D, so the mouse is usually over a body, not the feet. The ground under the mouse is then
   behind the monster and shots fly past it. With the mouse on a monster's body, aim at its feet (dungeons and outside alike) */
function aimSnap(){if(!P||!V3ON&&!(state==='town'&&w3z(P.zn))&&state!=='play')return null;const fight=state==='play',o=fight?[0,0]:(WO[P.zn]||[0,0]);
 const L=fight?E.map(e=>[e.x,e.y,T[e.t].r]):A.filter(a=>a.z===P.zn&&!(a.dead>0)).map(a=>[a.x,a.y,ANI[a.t].r]);let b=null,bd=1e9;const hl=!fight&&WO[P.zn]&&!elUp(P);
 for(const [x,y,r] of L){const [sx,sy0]=w2s0(x+o[0],y+o[1]),sy=sy0-(hl?hlAt(x+o[0],y+o[1])*CP3*ZM:0),h=(r*2.4+16)*ZM*CP3,w=Math.max(12,r*1.3)*ZM;
  if(Math.abs(mx-sx)>w||my<sy-h||my>sy+6*ZM)continue;const d=Math.abs(mx-sx)+Math.abs(my-(sy-h/2));if(d<bd){bd=d;b=[x,y]}}
 return b}
/* it2 (2026-12-09): with the mouse on or next to your character, the way to the aim point was a few pixels (and online
   it is rounded to 4 px), so shots flew any which way, often straight into a wall. Close aims are pushed out to 80 px, same way */
function aimFar(x,y,px,py){const dx=x-px,dy=y-py,l=Math.hypot(dx,dy);if(l>=80)return [x,y];if(l<.01){const a=P&&P.sa||0;return [px+Math.cos(a)*80,py+Math.sin(a)*80]}return [px+dx/l*80,py+dy/l*80]}
function aimW(){if(state==='intro')return inAim();if(TOUCH&&P&&(state==='play'||state==='town')){if(TAJ&&(TAJ.x||TAJ.y)){const [a,b,c,d]=GT,det=a*d-b*c||1,wx=(d*TAJ.x-c*TAJ.y)/det,wy=(-b*TAJ.x+a*TAJ.y)/det,l=Math.hypot(wx,wy)||1;TAL=[wx/l,wy/l];return [P.x+wx/l*160,P.y+wy/l*160]}if(TATK){const d=TAL||[faceX||1,0];return [P.x+d[0]*160,P.y+d[1]*160]}} /* it2: only where you drag (held still: the way you last aimed) */ /* phones: aim at the target */
 if(state==='town'&&P&&w3z(P.zn)){const a=CBZ(P.zn)&&aimSnap()||mwl();return aimFar(a[0],a[1],P.x,P.y)}if(state!=='play'||!P)return [mx,my];const [x,y]=aimFar(...(aimSnap()||s2w(mx,my)),P.x,P.y),dx=x-P.x,dy=y-P.y;let t=1;
 for(const [v,lo,hi,o] of [[dx,ab(0)-50,ab(1)+50,P.x],[dy,ab(2)-50,ab(3)+50,P.y]]) /* it2: the keep is bigger than an arena */{if(v>0)t=Math.min(t,(hi-o)/v);else if(v<0)t=Math.min(t,(lo-o)/v)}
 return [P.x+dx*Math.max(0,t),P.y+dy*Math.max(0,t)]}
/* a monster in 3D: it walks when it moves and faces the nearest player */
const TR3={};
function drawMon3(e){const d=T[e.t];let tr=TR3[e.id];if(!tr||Math.abs(tr.x-e.x)+Math.abs(tr.y-e.y)>80)tr=TR3[e.id]={x:e.x,y:e.y,wk:0,mv:0,yw:0};
 const dx=e.x-tr.x,dy=e.y-tr.y,m=Math.hypot(dx,dy);tr.mv=m>.05?.25:Math.max(0,tr.mv-.016);tr.wk+=m*.22;tr.x=e.x;tr.y=e.y;
 let t=null,td=1e9;for(const p of PL){if(!inF(p)||p.ghost)continue;const q=Math.hypot(p.x-e.x,p.y-e.y);if(q<td){td=q;t=p}}
 const at=mAtk(e),x=e.x+(at?at.ox:0),y=e.y+(at?at.oy:0); /* a melee attack: lunge at the target and face it */
 const ty=at?yaw3(at.ux,at.uy):t?yaw3(t.x-e.x,t.y-e.y):tr.yw;tr.yw=ty;const S=MON3[e.t];
 let key='mon:'+e.t,mk=po=>mon3(e.t,po),fr=fr3(tr.mv>0,tr.wk),sw=0;
 if(at){const hum=!(S.spider||S.scorp||S.quad||S.drg||S.crab||S.serp||S.drider);
  if(hum)sw=S.wp==='fist'?1:2; /* armed: a faint trail; fists: an arm swipe */
  else{const n=Math.round(at.k*3);if(n){key+='|ln'+n;mk=po=>grp3({rx:n*(S.serp?.05:.09)},mon3(e.t,po))}sw=1}} /* beasts: lean (bite) forward */
 /* human-shaped: the weapon's own move, its wind-up before the blow and its follow-through after (weapon-moves.js) */
 if(!(S.spider||S.scorp||S.quad||S.drg||S.crab||S.serp||S.drider||S.mk)){const rg=T[e.t].s!=='melee',since=rg?monSince(tr,e.cd):at?at.t:9,w=wpFig(S,wpM('m'+e.id,since,e.cd,!!t&&td<(rg?440:T[e.t].r+34)&&!(e.intro>0)&&!T[e.t].bh),fr);if(w){key+=w.k;fr=8;mk=po=>hum3(w.S,po)}}
 if(key!=='mon:'+e.t&&performance.now()>M3T&&!M3L.has(key+'|'+fr+'|'+(e.flash>0?1:0))){key='mon:'+e.t;mk=po=>mon3(e.t,po);fr=fr3(tr.mv>0,tr.wk)} /* out of picture time this frame: the plain pose (it still lunges) */
 U3(x,y);sh3(x,y,9*(S.h||1)*(S.th||1));m3(key,mk,x,y,ty,fr,e.flash>0);
 if(sw)mSwipe(e,x,y,at,S.ht?S.ht*(S.h||1)*.6:(S.spider?7:18)*(S.h||1),sw===2)}
/* a look S in the pose r of its weapon's move ([beat, u] from wpM): the posed look and its picture key, or null */
function wpFig(S,r,wk){wk=wk==null||wk>7?null:wk&6; /* wk: the walking frame under it (every second one, to save pictures) */ const m=r&&wpMv(S.wp);if(!m)return null;const n=((r[0]%WPMV[m].length)+WPMV[m].length)%WPMV[m].length,q=Math.min(WMM-1,Math.floor(r[1]*WMM));return {k:'|w'+n+'_'+q+(wk==null?'':'l'+wk),S:Object.assign({},S,{J:wpPose(m,n,(q+.5*(q>0))/WMM,wk)})}}
/* how long ago something last shot: its cooldown jumped up */
function monSince(tr,cd){const now=performance.now()/1000;if(tr.pc!=null&&cd>tr.pc+.25)tr.ft=now;tr.pc=cd;return tr.ft?now-tr.ft:9}
/* the melee attack's timing (drawing only): MLT s long; out to the target in 0.1 s, back in the rest. k: how far out (0-1) */
const MLT=.32;
function mAtk(e){const a=MLG.get(e);if(!a)return null;const t=(performance.now()-a.t)/1000;if(t<0||t>MLT)return null;
 const [ux,uy]=unit(a.g.x-e.x,a.g.y-e.y),L=Math.min(18,4+T[e.t].r*.4),q=Math.max(0,(t-.1)/(MLT-.1)),k=t<.1?Math.sin(t/.1*Math.PI/2):1-q*q*(3-2*q);
 return {t,ux,uy,k,ox:ux*L*k,oy:uy*L*k}}
/* a claw swipe: white arcs sweeping across in front of the foe at height h, then fading (soft: a weapon's faint trail) */
function mSwipe(e,x,y,at,h,soft){const p=Math.min(1,at.t/.15),al=at.t<.15?1:Math.max(0,1-(at.t-.15)/(MLT-.15));if(al<=0)return;
 G3();const m=ctx.getTransform();ctx.setTransform(m.a,m.b,m.c,m.d,m.e,m.f-h*ZM*CP3*SCL);
 const a=Math.atan2(at.uy,at.ux),r=T[e.t].r*.8+10,a0=a-1.1,a1=a-1.1+2.2*p;ctx.lineCap='round';
 for(const [dr,w,o] of soft?[[0,7,.14],[0,2,.5]]:[[0,8,.25],[-5,2,.9],[0,2.6,1],[5,2,.9]]){ctx.strokeStyle='rgba(255,255,255,'+o*al+')';ctx.lineWidth=w;ctx.beginPath();ctx.arc(x,y,r+dr,a0,a1);ctx.stroke()}
 ctx.lineCap='butt';ctx.setTransform(m)}
/* what a player's weapon looks like (heroSpec's wp), without building the whole look */
const heroWp=p=>{const s=p.style,t=(p===P?G.eq:p.kit.eq)[s];return s==='ranged'?WKO['ranged:'+t]||'bow':s==='magic'?WKO['magic:'+t]||'staff':t<0?'fist':WHL[t]||(dfW(s,t)?'maul':rbW(s,t)?RBW[rbWF(s,t)][4]:bossW(t)?'gsword':'sword')};
/* the player in a fight, in 3D: rings and the sword's sweep on the ground, then the figure */
function drawPlayer3(p,name){const me=p===P,look=me?myLook():p.kit.look,fl=p.flash>0;
 G3();
 if(p.sl>0||p.rt>0){ctx.strokeStyle=p.rt>0?'rgba(240,235,250,.85)':'rgba(140,210,255,.85)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(p.x,p.y,16,0,7);ctx.stroke()}
 if(p.pray){ctx.strokeStyle='rgba(120,220,255,.8)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(p.x,p.y,20,0,7);ctx.stroke()}
 const mel=p.swing>0&&p.style==='melee',sw=p.swT||.18,pr=mel?1-Math.max(0,p.swing)/sw:0,arc=p.arc||Math.PI/3;
 let wa;const fight=state==='play'||state==='intro'||CBZ(p.zn);
 /* it2 (2026-12-22, item 30): you face the way you walk; only while attacking (the button held, or a swing) do you face your aim. Standing still keeps the last way you faced */
 let tr=TR3['pl'+(p.slot||0)];if(!tr||Math.abs(tr.x-p.x)+Math.abs(tr.y-p.y)>80)tr=TR3['pl'+(p.slot||0)]={x:p.x,y:p.y,a:Math.PI/2};const dx=p.x-tr.x,dy=p.y-tr.y;tr.x=p.x;tr.y=p.y;
 if(fight&&p.swing>0)tr.a=wa=p.sa;else if(fight&&p.dn&&!p.ghost){if(me){const [x,y]=aimW();tr.a=Math.atan2(y-p.y,x-p.x)}else tr.a=Math.atan2(p.ty-p.y,p.tx-p.x);wa=tr.a}
 else{if(Math.abs(dx)+Math.abs(dy)>.3)tr.a=Math.atan2(dy,dx);wa=tr.a}
 let face=wa,tl=null;if(mel)wa=p.spec_?p.sa+pr*Math.PI*2:p.sa-arc+pr*arc*2;
 /* it2: chopping, mining and hammering: you stand still facing your work and swing a 3D tool until you stop */
 if(me&&state!=='play'&&!mel){const job=INJ?INJ.wp?INJ:null:CHP?{t:CHP.t,k:CHP.w/AXES[CHP.a][2],wp:'axe',hd:AXEC[CHP.a]}:MNP?{t:MNP.r,k:MNP.w/PICKS[MNP.a][2],wp:'pick',hd:PICKC[MNP.a]}:SMP&&SMP.k==='a'?{t:state==='house'?{x:fRect(8)[0]+35,y:fRect(8)[1]+30}:ANVIL,k:Math.min(1,SMP.w/smT()),wp:'hammer',hd:null}:FSH?{t:FSH.f,k:0,wp:'rod',hd:RODC[bestOf('o')|0]||RODC[0]}:SKBP?{t:SKBD[SKBP.i],k:SKBP.w/SKBP.iv,wp:SKBP.i?'hammer':'pick',hd:SKBP.i?null:PICKC[Math.max(0,bestPick())]}:null;
  if(job){const q=Math.floor(((job.k*2)%1)*8)/8,ra=job.wp==='rod'?rodArm():q<.75?-.4-q/.75*2.4:-2.8+(q-.75)/.25*2;tl={wp:job.wp,hd:job.hd,ra:Math.round(ra*10)/10};if(TLM[job.wp]){tl.ra=0;tl.jq=job.wp==='rod'?rodQ(ra):Math.floor((job.k*2)%1*TLN)%TLN}face=Math.atan2(job.t.y-p.y,job.t.x-p.x);if(TR3['pl'+(p.slot||0)])TR3['pl'+(p.slot||0)].a=face}}
 if(mel&&p.spec_){const a0=p.spec_?p.sa:p.sa-arc,r=p.spec_?46:27,al=Math.min(1,p.swing/sw*2),bl_=!p.spec_&&p.kit&&p.kit.w.melee==='bleed';
  ctx.save();ctx.translate(p.x,p.y);ctx.lineCap='round';
  ctx.strokeStyle=p.spec_?'rgba(255,215,80,'+.45*al+')':bl_?'rgba(200,20,20,'+.55*al+')':'rgba(255,255,255,'+.4*al+')';ctx.lineWidth=p.spec_?18:bl_?14:11;ctx.beginPath();ctx.arc(0,0,r,a0,wa);ctx.stroke();
  ctx.strokeStyle=p.spec_?'rgba(255,248,210,'+.9*al+')':bl_?'rgba(255,120,90,'+.9*al+')':'rgba(255,255,255,'+.7*al+')';ctx.lineWidth=p.spec_?3:2;ctx.beginPath();ctx.arc(0,0,r+(p.spec_?9:6),Math.max(a0,wa-1.1),wa);ctx.stroke();ctx.restore()}
 U3(p.x,p.y);if(p===P){const q=w2s(p.x+OX3,p.y+OY3);PSX=q[0];PSY=q[1]}if(look.cp===200&&!p.ghost)fireTrail(p,!!p.mv);if(p.ghost)ctx.globalAlpha=.4;
 /* the weapon's own move, from its cooldown (weapon-moves.js). The special, and a weapon that hits all round you, spin you round */
 let wm=null;if(!p.sh&&!p.ghost&&!tl&&fight){const at=WATK[p.style+':'+(me?efW(p.style):p.kit.eq[p.style])],wp=heroWp(p),mv=wpMv(wp,at),I=CD[p.style]/kAtk(p,p.style);
  if(mel&&p.spec_){face=wa;wm=['sweep',0,0]}
  else if(mv){const r=wpU('p'+(p.slot||0),p.style+(p.kit.eq[p.style]),p.cd||0,I,!!p.dn&&!(p.eat>.4)),w=wpQ(r,WMQ);if(w){wm=[mv,w[0]%WPMV[mv].length,w[1]];face=at&&at.ci&&r[1]<.4?p.sa-Math.PI*2*r[1]/.4:face;
   const q=(I-p.cd)/(at&&at.hv?.26:.16);if(at&&at.swp&&q>=0&&q<1)wpArc(p.x,p.y,p.sa,at.ar,at.swp*.72,14,q,1);if(p.style==='melee'&&q>=0&&q<1)wpArc(p.x,p.y,p.sa,Math.min(Math.PI,arc),Math.max(26,Math.min(46,(p.rng||62)*.6)),mv==='maul'||mv==='chop'?10:16,q,at&&at.hv)}}}
 const csk=p.ghost?-1:csOf(look.ac),csy=csk<0?0:p.y-(state==='play'?0:(brLift(p.x+OX3,p.y+OY3)+flyH(p)+rideH(p))*CP3);const obw=csk<0&&!p.ghost?me?G.wr:p.kit.wr:null,oby=p.y-(state==='play'?0:(brLift(p.x+OX3,p.y+OY3)+flyH(p)+rideH(p))*CP3);if(obw)obFx(obw,p.x,oby,1,true);if(csk>=0)csFx(csk,p.x,csy,1,true); /* a costume's effect: the far half first */
 wadeDraw(p);rideDraw(p,face);sh3(p.x,p.y-(state==='play'?0:brLift(p.x+OX3,p.y+OY3)*CP3),8);hero3(p,tl||wm||p.rd?8:p.swing>0||p.cd>0&&p.dn?9:fr3(p.mv,p.wk),yaw3(Math.cos(face),Math.sin(face)),fl,tl,wm,face);if(p.onf>0&&state!=='play'){const ga=ctx.globalAlpha;ctx.globalAlpha=1;onFire(p);ctx.globalAlpha=ga}if(p.wd>0&&!p.ghost){const t=performance.now()/1000,b=state==='play'?0:brLift(p.x+OX3,p.y+OY3)*CP3,ga=ctx.globalAlpha;ctx.globalAlpha=.25+.12*Math.sin(t*5);ctx.fillStyle='#c8d8ff';ctx.beginPath();ctx.ellipse(p.x,p.y-b-18,20,26,0,0,7);ctx.fill();ctx.globalAlpha=.8;ctx.strokeStyle='#e8f0ff';ctx.lineWidth=1.2;ctx.stroke();ctx.globalAlpha=ga} /* the Lunar ward's moon shield */
 if(obw)obFx(obw,p.x,oby,1,false);if(csk>=0)csFx(csk,p.x,csy,1,false);if(me&&FSH&&state==='town')fishLine3(p);drawEmo(p);
 if(name){U1(p.x,p.y);{const f=flyH(p)+rideH(p);if(f)ctx.translate(0,-f*CP3*ZM)}tx(((me&&G?G.look.su:p.kit&&p.kit.look.su)?'★ ':'')+(me?look.name:pn(p))+' (lvl '+(me&&G?cmbLv(G):p.kit&&p.kit.cl||1)+')',p.x,p.y-62,me?'#fff':'#9fe8ff',10,'center')}
 ctx.globalAlpha=1}
