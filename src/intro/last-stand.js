/* ================= the hero's last stand =================
   it2 (2026-12-27): "Fade to black, fades in to a cutscene of the town under attack, hero locked in an epic battle with the forgotten one where he
   manages to wound the forgotten one and then falls to his attacks", and then the town years later, rebuilt, with a statue of him.
   Played by intro/training.js (IN.cut) in the real town square: drawWorld3 draws the town at night, lsActors puts everybody in it, lsDraw adds the
   fires' light, the black bars and the words. LSB = the beats, one after the other. Show only, and only on this computer.
   A beat: d seconds, c the camera [x, y, zoom, turn] it moves to, w [who, words], f(k, t, dt): where everybody is, k 0-1 through it. */
const LSMSG={sk:SKIN[2],top:'#8a3a2a',bot:'#4a3a2a',boot:'#3a2614',hair:{s:2,c:'#5a3a1e'},cape:'#6a2a1e',belt:'#2a1a0e'};
const LSFOLK=[[300,300,'#5a8ab0',0],[520,280,'#b0803a',1],[250,240,'#7a9a4a',2],[590,340,'#a05a7a',0],[340,360,'#c8b070',1],[470,370,'#6a6ab0',2]];
const LSFIRE=[[150,96,1.5,70],[640,100,1.5,74],[200,190,1.2,46],[680,280,1.2,44],[330,500,1.4,60],[460,505,1.3,56],[90,200,.9,0],[560,200,.8,0],[738,182,1,8],[280,480,.8,0],[262,176,.9,6],[536,176,.9,6]];
const lsE=k=>k*k*(3-2*k),lsMv=(o,x0,y0,x1,y1,k,sp)=>{const e=lsE(cl(k,0,1)),x=x0+(x1-x0)*e,y=y0+(y1-y0)*e,d=Math.hypot(x-o.x,y-o.y);o.mv=d>.02;if(o.mv)o.wk+=d*(sp||.13);o.x=x;o.y=y};
const lsTo=(a,b)=>{a.a=Math.atan2(b.y-a.y,b.x-a.x)};
const lsHurt=(x,y,n,c)=>{burst(x,y-14,n||14,c||['#ff5a30','#ffd060','#ffffff'],150,.6,120);shake=Math.max(shake,7)};
function lsNew(){PRT=[];FX=[];const L={b:-1,t:0,at:{},h:{x:470,y:430,a:-Math.PI/2,wk:0,mv:false,p:null,lie:0,on:false},o:{x:400,y:-40,a:Math.PI/2,wk:0,mv:false,act:null,u:0,on:false,hurt:0},
  me:{x:330,y:440,a:-Math.PI/2,wk:0,mv:false},cam:[400,330,1.35,0],c0:[400,330,1.35,0],fl:0,red:1,x:[]};CAM3=null;sfx('boss');return L}
/* once in a beat, when k passes w */
const lsAt=(w,k,fn)=>{const L=IN.cut,q=L.b+':'+w;if(k>=w&&!L.at[q]){L.at[q]=1;fn()}};
const lsHit=(t,per,n)=>{const v=t/per;return [Math.floor(v)&1,v%1,n]};
/* the hero swings: m a move of weapon-moves, one blow every per seconds, landing on the Forgotten One */
function lsBlows(m,t,per,hit){const L=IN.cut,v=t/per+.42,n=Math.floor(v),u=v-n;L.h.p=[m,n&1,Math.min(.99,u)];if(n>0&&!L.at['bl'+L.b+':'+n]){L.at['bl'+L.b+':'+n]=1;sfx('swing');L.x.push({k:'arc',x:L.h.x,y:L.h.y,a:L.h.a,t:.28,t0:.28});if(hit){sfx('hit');lsHurt(L.o.x+(L.h.x-L.o.x)*.4,L.o.y+(L.h.y-L.o.y)*.4,8,['#e8f4ff','#ffffff','#ff7a50'])}}}
const lsFo=(act,k)=>{const o=IN.cut.o;o.act=act;o.u=cl(k,0,.999)};
const LSB=[
 {d:5,c:[400,300,1.55,.12],w:['','That night, the sky over the town turned red.'],f:()=>{}},
 {d:6,c:[400,78,1.75,0],w:['The Forgotten One','You forgot me. Now the world will forget you.'],f:(k,t)=>{const o=IN.cut.o;o.on=true;lsMv(o,400,-20,400,128,k/.75,.07);o.a=Math.PI/2;lsFo(o.mv?null:'summon',(k-.75)/.25*.4);lsAt(.2,k,()=>sfx('boss'))}},
 {d:4.5,c:[405,138,1.8,-.1],w:[HERO,'Not this town. Not while I still stand.'],f:(k,t)=>{const {h,o}=IN.cut;h.on=true;lsMv(h,480,420,412,226,k/.7,.16);if(k<.7)h.a=Math.atan2(-194,-68);else lsTo(h,o);lsFo(null,0);lsTo(o,h);lsAt(.72,k,()=>{sfx('level');IN.cut.x.push({k:'ring',x:412,y:226,t:.5,t0:.5,c:'#bfe0ff'})})}},
 {d:4,c:[405,120,1.95,.15],f:(k,t)=>{const {h,o}=IN.cut;lsFo('melee',k/.5);o.a=Math.PI/2;lsMv(h,412,226,k<.5?450:438,k<.5?214:182,k<.5?(k-.2)/.12:(k-.5)/.1,.14);lsTo(h,o);h.p=null;lsAt(.28,k,()=>{sfx('heavy');lsHurt(402,206,18);IN.cut.x.push({k:'crack',x:402,y:160,x1:402,y1:246,t:6,t0:6})});if(k>.58){lsFo(null,0);lsTo(o,h);lsBlows('slash',t-2.3,.5,1)}}},
 {d:4.2,c:[440,128,1.85,.25],w:['The Forgotten One','Quick. So were the others.'],f:(k,t)=>{const {h,o}=IN.cut;lsFo('ranged',k);lsMv(h,438,182,520,236,k/.3,.14);if(k>.25)lsTo(h,o);lsTo(o,h);h.p=k>.42&&k<.75?['slash',0,Math.min(.99,Math.max(0,(k-.5)*4+.4)%1)]:null;
  lsAt(.55,k,()=>{sfx('bow');IN.cut.x.push({k:'bolt',x:o.x,y:o.y,x1:h.x,y1:h.y,t:.16,t0:.16})});lsAt(.59,k,()=>{sfx('crit');lsHurt(h.x-12,h.y-6,22,['#ffffff','#bfe0ff','#ff5a30'])})}},
 {d:5,c:[415,128,1.85,.05],f:(k,t)=>{const {h,o}=IN.cut;lsFo('magic',k/.62);if(k<.62)lsMv(h,520,236,360,232,(k-.2)/.22,.14);else lsMv(h,360,232,372,172,(k-.62)/.08,.14);lsTo(h,o);lsTo(o,h);h.p=null;
  lsAt(.18,k,()=>{IN.cut.x.push({k:'mark',x:500,y:236,t:.85,t0:.85})});lsAt(.35,k,()=>{sfx('meteor');lsHurt(500,236,36);FX.push({x:500,y:236,r:80,t:.4,col:FBR})});if(k>.7){lsFo(null,0);lsBlows('chop',t-3.5,.55,1)}}},
 {d:4.4,c:[395,104,2.2,-.12],w:['The Forgotten One','You are only a man.'],f:(k,t)=>{const {h,o}=IN.cut;lsMv(h,372,172,400,186,k/.12,.14);lsTo(h,o);lsTo(o,h);lsFo('melee',.56*Math.min(1,k/.2));if(k>.2){o.eu=Math.min(.999,.56+(t-.88)*.6);o.tr=h.tr=.22}h.p=k<.2?['chop',0,.42+.57*k/.2]:['chop',1,.06];if(k>.2){if(Math.random()<.5)burst(400,158,2,['#ffffff','#ffd060','#ff5a30'],130,.4,160);shake=Math.max(shake,2)}lsAt(.2,k,()=>sfx('crit'))}},
 {d:3.6,c:[400,100,2.3,0],w:[HERO,'That has always been enough!'],f:(k,t)=>{const {h,o}=IN.cut;lsFo(k<.55?'melee':null,k<.55?.56+k*.55:0);o.eu=.999;h.gl=1;lsMv(h,400,186,400,k<.4?214:166,k<.4?k/.3:(k-.4)/.12,.14);h.a=-Math.PI/2;h.p=['lunge',0,k<.52?.42+k*1.05:Math.min(.4,(k-.52)*1.2)];lsAt(.38,k,()=>sfx('specm'));
  lsAt(.54,k,()=>{const L=IN.cut;L.fl=1;L.o.hurt=1;L.o.rc=.001;sfx('heavy');sfx('meteor');shake=14;lsHurt(400,136,60,['#ffffff','#bfe0ff','#ff2a1a','#ffd060']);L.x.push({k:'ring',x:400,y:140,t:.8,t0:.8,c:'#e8f4ff'})})}},
 {d:5,c:[400,80,2,.1],w:['The Forgotten One','You... cut me. In a thousand years, nobody has cut me.'],f:(k,t)=>{const {h,o}=IN.cut;h.gl=0;lsMv(o,400,128,400,92,k/.2,.07);o.a=Math.PI/2;lsFo(null,0);lsMv(h,400,166,402,190,k/.3,.12);h.a=-Math.PI/2;h.p=null;if(Math.random()<.25)burst(o.x+4,o.y-22,1,['#ff2a1a','#ff9a50'],40,.9,90);lsAt(.02,k,()=>sfx('boss'))}},
 {d:3.6,c:[400,112,2,-.08],f:(k,t)=>{const {h,o}=IN.cut;lsMv(o,400,92,400,136,k/.25,.09);o.a=Math.PI/2;lsFo('melee',k/.8);h.a=k<.5?-Math.PI/2:h.a;h.p=k<.44?['slash',0,.42+k*.8]:null;lsAt(.45,k,()=>{const L=IN.cut;L.fl=.8;sfx('heavy');sfx('die');shake=16;lsHurt(h.x,h.y,40,['#ff2a1a','#ff7a50','#ffffff'])});if(k>.45){lsMv(h,402,190,404,232,(k-.45)/.18,0);h.mv=false;h.lie=lsE(cl((k-.45)/.25,0,1))}}},
 {d:5.6,c:[400,90,1.7,0],w:['The Forgotten One','Heal, little town. I will remember this wound. And I will be back.'],f:(k,t)=>{const {o}=IN.cut;lsMv(o,400,136,400,-60,(k-.2)/.8,.07);o.a=k<.16?Math.PI/2:-Math.PI/2;lsFo(null,0);if(Math.random()<.3)burst(o.x,o.y-10,1,['#ff2a1a','#5a1010'],30,1.2,70);if(k>.97)o.on=false}},
 {d:5.4,c:[404,240,2.7,.12],w:[HERO,'He bleeds... You saw it. He can be beaten.'],f:(k,t)=>{const {me,h,o}=IN.cut;o.on=false;lsMv(me,470,420,430,250,k/.35,.16);if(k<.35)me.a=Math.atan2(-170,-40);else lsTo(me,h);me.on=true;me.kn=lsE(cl((k-.36)/.09,0,1))}},
 {d:5.4,c:[404,240,3,.12],w:[HERO,'Remember what I taught you... It has to be you now.'],f:()=>{}},
];
const LSLATE=5.5; /* black, with the years going by */
function lsUpdate(dt){const L=IN.cut;if(OPT)return;IN.fade=Math.max(0,IN.fade-dt*.7);L.t+=dt;L.dt=(L.dt||0)+dt;L.fl=Math.max(0,L.fl-dt*1.6);for(const e of L.x)e.t-=dt;L.x=L.x.filter(e=>e.t>0);
 if(L.b<0||L.b<LSB.length&&L.t>=LSB[L.b].d){L.b++;L.t=0;L.c0=L.cam.slice()}
 if(L.b>=LSB.length){if(!L.end){L.end=1;L.t=0}if(L.t>LSLATE)inEnd();return}
 const q=LSB[L.b],k=Math.min(1,L.t/q.d);L.o.eu=null;L.o.tr=L.h.tr=0;q.f(k,L.t,dt);const e=lsE(Math.min(1,L.t/Math.min(q.d,2.6)));L.cam=L.c0.map((v,i)=>v+(q.c[i]-v)*e);
 for(const f of LSFIRE)if(Math.random()<dt*2.2)PRT.push({x:f[0]+R(-14,14),y:f[1]-f[3]*.7,vx:R(-12,20),vy:-R(24,60),t:1.6,t0:1.8,col:['#ff9a30','#ffd060','#ff5a20'][R(0,2)],g:-10,sz:2})}
/* a fire on a roof: the camp fire's flames without its stones and logs */
function lsFlame(x,y,sz){const t=performance.now()/1000,f=Math.floor(t*10+x*.37)%6;m3('fx:flame'+f,()=>fxP('flame'+f)||[],x,y,CAMYAW,8,false,{st:1,sc:sz*1.15,ow:0});
 fxAdd();ctx.globalAlpha=.45;fxStamp(halo3('#ff8a30'),x,y-14,44*sz,50*sz);ctx.globalAlpha=1;fxOver()}
/* it2 (2026-12-27): the Forgotten One's sword snapped about in the fight. The game's figures are kept as pictures: 32 ways to face, 20-50 pictures a move,
   and one move simply replaces the other. The two in this fight are made anew every frame instead: they turn, walk and go from one move into the
   next without a jump. a.a = where they should look, a.sa where they do; a.J the pose, a.jf the one it comes from; a.wb how much they walk */
const LSGU={s1:1,o:[7.4,13.8,5.4],a:.72,b:.2,r:0,g:[0,[-7.6,13.6,3.6]],tw:-.12,ln:.04,hy:.08,lg:[[-.24,.22],[.24,.16]]}, /* the hero on guard, and fallen */
 LSDN={s1:1,o:[10,9.4,.6],a:Math.PI-.3,b:Math.PI/2,r:0,g:[0,[-10,10,.6]],tw:0,ln:0,hy:.25,lg:[[-.1,.2],[.16,.06]]};
/* a hand given as so far up the weapon, as a place, so that it can be mixed with any other */
const lsHand=J=>{const D=[Math.sin(J.a)*Math.sin(J.b),Math.cos(J.a),Math.sin(J.a)*Math.cos(J.b)];return {...J,g:J.g.map(q=>typeof q==='number'?J.o.map((v,i)=>v+D[i]*q):q)}};
function lsMove(a,id,u,J,dt,turn){if(a.sa==null){a.sa=a.a;a.wb=0}a.sa+=Math.atan2(Math.sin(a.a-a.sa),Math.cos(a.a-a.sa))*(1-Math.exp(-dt*turn));a.wb+=((a.mv?1:0)-a.wb)*(1-Math.exp(-dt*10));
 if(a.J&&(id!==a.id||u<a.iu-.05||u>a.iu+.2)){a.jf=a.J;a.jt=0}a.id=id;a.iu=u;a.jt=(a.jt||0)+dt;const w=lsE(Math.min(1,a.jt/.3));J=a.jf&&w<1?mixJ(a.jf,J,w):J;a.J=J;
 const W=a.wk,b=a.wb,O=J.o.slice();if(a.tr){const t=performance.now()/1000;O[0]+=Math.sin(t*41)*a.tr;O[1]+=Math.sin(t*53)*a.tr}
 return {...J,o:O,wk:Math.asin(b*Math.sin(W)),lg:J.lg.map((q,i)=>{const d=i?1:-1;return [q[0]+(-Math.sin(W)*d*.46-q[0])*b,q[1]+(.1+.62*Math.max(0,Math.cos(W)*d)-q[1])*b]})}}
/* a model made for this one frame (m3 keeps its pictures, and there would be thousands) */
function lsFig(F,x,y,yaw){const q=Math.max(1,Math.min(3,Math.round(SCL*2)/2))*(gl3()?1:.5),z=ZM*q,s=pnt3(F,yaw,z,Math.max(.6,1.1*q));if(s)ctx.drawImage(s.cv,x-s.ax/z,y-s.ay/z,s.w/z,s.h/z)}
function lsBoss(o,dt){const act=o.act,u=act?o.u:(performance.now()/2000)%1,J=lsMove(o,act||'idle',act?u:0,fbPose(act,u,null),dt,5),b=act==='ranged'&&fbXon(u),n=performance.now()/1000*2.4;
 if(o.rc){o.rc+=dt;const r=Math.min(1,o.rc/.1)*Math.exp(-o.rc*1.7);J.ln-=.42*r;J.tw+=.3*r} /* the blow that hurts him throws him back */
 FBX={xb:b?[J.cs==null?1:J.cs,u<FBHIT?1:0,u<FBHIT&&u>.3?1:0]:null,hy:J.hy,n,cw:act&&u>FBHIT-.1&&u<.85?.16*Math.sin(cl((u-FBHIT+.1)/(.95-FBHIT),0,1)*Math.PI):0};let F=hum3(Object.assign({},FB3,{J},b?{wp:'fxbow'}:null),{w:J.wk});FBX={};
 if(b)F=F.concat(fbStuck(n));return csZ(act==='ranged'&&u>.05&&u<.97?cut3(F,.4)[0]:F)}
function lsHero(h,dt){const p=h.p,l=h.lie,J=lsMove(h,l?'down':p?p[0]+p[1]:'',p?p[2]:0,l?LSDN:p?lsHand(wpPose(p[0],p[1],p[2],null)):LSGU,dt,14),F=hum3(l?Object.assign({},HERO3,{cape:null,J}):Object.assign({},HERO3,{J}),{w:J.wk});return l?grp3({y:4*l,rx:-Math.PI/2*l},F):F}
/* everybody and every fire, put among the town's own things (drawTown0 calls this instead of its villagers) */
function lsActors(){const L=IN.cut,{h,o,me}=L,t=performance.now()/1000,push=(x,y,f)=>UP3.push({wx:x,wy:y,f:()=>{OX3=OY3=0;f()}});
 for(const [x,y,s,hh] of LSFIRE)push(x,y+6,()=>{litW(x,y,hh*.6+10,230*s,'255,120,40');U3(x,y);ctx.save();ctx.translate(0,-hh*CP3);for(let i=0;i<(hh>20?3:1);i++)lsFlame(x+(hh>20?(i-1)*22*s:0),y-(i===1?5:0),s*(1.15+(i===1?.35:0)));ctx.restore();smoke3(x,y,hh+20,s*1.3)});
 if(L.b<4)LSFOLK.forEach(([x,y,c,hr],i)=>{const T=(L.b<0?0:LSB.slice(0,Math.max(0,L.b)).reduce((s,q)=>s+q.d,0)+L.t)-i*.35,d=Math.max(0,T)*92,x1=x+(x<400?-1:1)*Math.min(70,d*.4),y1=y+d;if(y1>620)return;push(x1,y1,()=>{U3(x1,y1);sh3(x1,y1,7);inFig('lsf'+i,{sk:SKIN[i%5],top:c,bot:'#4a3a2a',fem:i%2===1,hair:{s:1+hr,c:['#3a2614','#8a5a2a','#c8a050'][hr]},boot:'#2a1a0e'},x1,y1,Math.PI/2+(x<400?.35:-.35),d>0,T*11+i)})});
 const HF=h.on?lsHero(h,L.dt):null;if(HF)push(h.x,h.y,()=>{litW(h.x,h.y,14,190,'255,226,190');U3(h.x,h.y);sh3(h.x,h.y,h.lie>.5?16:10);if(h.gl){ctx.globalCompositeOperation='lighter';ctx.drawImage(halo3('#9fd0ff'),h.x-50,h.y-66,100,100);ctx.globalCompositeOperation='source-over'}lsFig(HF,h.x,h.y,yaw3(Math.cos(h.sa),Math.sin(h.sa)))});
 if(me.on)push(me.x,me.y,()=>{litW(me.x,me.y,14,150,'255,216,170');const S=heroSpec(myLook(),G.wr,'melee','fist');U3(me.x,me.y);sh3(me.x,me.y,8);const n=Math.round((me.kn||0)*8)/8;m3('lsme'+n,po=>hum3(n?Object.assign({},S,{wp:null,J:{lg:[[-1.35*n,1.5*n],[.05*n,1.5*n]],tw:0,ln:.32*n}}):Object.assign({},S,{wp:null}),po),me.x,me.y,yaw3(Math.cos(me.a),Math.sin(me.a)),n?8:fr3(me.mv,me.wk),false,n?{dy:6*n}:undefined)});
 if(o.on){const F=lsBoss(o,L.dt),dx=Math.cos(o.sa),dy=Math.sin(o.sa),eu=o.eu==null?o.u:o.eu;push(o.x,o.y,()=>{fbGround(o.x,o.y,o.act,eu,dx,dy);U3(o.x,o.y);sh3(o.x,o.y,26);lsFig(F,o.x,o.y,yaw3(dx,dy));fbAir(o.x,o.y,o.act,eu,dx,dy,120);litW(o.x,o.y,30,200,'255,50,30');if(o.hurt){U3(o.x,o.y);ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.55+.25*Math.sin(t*7);ctx.drawImage(halo3('#ffd0a0'),o.x-9,o.y-41,26,26);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}})}
 L.dt=0;
 for(const e of L.x)if(e.k==='crack'||e.k==='mark'){G3();const a=Math.min(1,e.t);if(e.k==='mark'){const v=1-e.t/e.t0;ctx.strokeStyle=FBR;ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.x,e.y,46,0,7);ctx.stroke();ctx.fillStyle='rgba(255,42,26,'+.35*v+')';ctx.beginPath();ctx.arc(e.x,e.y,46*v,0,7);ctx.fill()}
  else{ctx.lineCap='round';for(const [c,w] of [['rgba(255,42,26,'+.5*a+')',9],['rgba(255,190,110,'+a+')',2.5]]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(e.x,e.y);for(let i=1;i<6;i++)ctx.lineTo(e.x+(i%2?7:-6),e.y+(e.y1-e.y)*i/5);ctx.stroke()}}}}
function lsDraw(){const L=IN.cut,end=L.b>=LSB.length;
 if(!end&&L.b>=0){const [x,y,z,yw]=L.cam,p=[P.x,P.y,P.zn];keys.z=keys.x=false;ZM=ZMT=z;CAMT=yw;P.x=x;P.y=y;P.zn=0;CAM3={x,y};DNX=.79;TXHIDE=1;const sl=SET.lo;
  try{drawWorld3()}finally{TXHIDE=0;[P.x,P.y,P.zn]=p;DNX=null}
  V3ON=true;OX3=OY3=0;for(const e of L.x){if(e.k==='arc')wpArc(e.x,e.y,e.a,1.1,38,16,1-e.t/e.t0,1);else if(e.k==='ring'){G3();fxBlast(e.x,e.y,90,.3*e.t/e.t0,e.c)}else if(e.k==='bolt'){G3();const m=ctx.getTransform(),v=1-e.t/e.t0,bx=e.x+(e.x1-e.x)*v,by=e.y+(e.y1-e.y)*v,l=Math.hypot(e.x1-e.x,e.y1-e.y);ctx.setTransform(m.a,m.b,m.c,m.d,m.e,m.f-20*ZM*CP3*SCL);ctx.strokeStyle='#ff6a40';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(bx,by);ctx.lineTo(bx-(e.x1-e.x)/l*34,by-(e.y1-e.y)/l*34);ctx.stroke()}}
  G3();fxRings();fxParts();S3S();V3ON=false;OX3=OY3=0;LIT.length=0;
  const F=VX?FW:CW,x0=-VX;ctx.fillStyle='rgba(120,20,0,.16)';ctx.fillRect(x0,0,F,H);
  if(L.fl>0){ctx.fillStyle='rgba(255,255,255,'+Math.min(1,L.fl)+')';ctx.fillRect(x0,0,F,H)}}
 else{ctx.fillStyle='#000';ctx.fillRect(-VX,0,VX?FW:CW,H)}
 const F=VX?FW:CW,x0=-VX,mid=x0+F/2;
 if(end){const a=Math.min(1,L.t/1.2)*Math.min(1,Math.max(0,(LSLATE-L.t)/1));ctx.globalAlpha=a;tx('He had saved the town.',mid,H/2-34,'#d8d0c0',16,'center');if(L.t>1.4){ctx.globalAlpha=a*Math.min(1,L.t-1.4);tx('SOME TIME LATER',mid,H/2+10,'#ffe8a0',26,'center')}ctx.globalAlpha=1}
 else{ctx.fillStyle='#000';ctx.fillRect(x0,0,F,52);ctx.fillRect(x0,H-84,F,84);const q=LSB[Math.max(0,L.b)];
  if(q.w){const a=Math.min(1,L.t*2.2)*Math.min(1,Math.max(0,(q.d-L.t)*2.5)),fo=q.w[0]==='The Forgotten One';ctx.globalAlpha=a;if(q.w[0])tx(q.w[0].toUpperCase(),mid,H-56,fo?'#ff5a40':'#9fd0ff',12,'center');tx(q.w[1],mid,H-32,'#f4ead0',15,'center');ctx.globalAlpha=1}
  const f=Math.max(IN.fade,L.b===LSB.length-1?cl((L.t-q.d+1.4)/1.3,0,1):0);if(f>0){ctx.fillStyle='rgba(0,0,0,'+f+')';ctx.fillRect(x0,0,F,H)}}
 btn(mid+F/2-112,12,100,26,'Skip',()=>inSkip(),'#3a2a20')}
/* ---- his statue in the town square, where he fell: grey stone, a sword point down before him, a plaque ---- */
let STAT3=null;
function statue3(){if(STAT3)return STAT3;const J={s1:1,o:[.4,17.4,8],a:Math.PI,b:.1,r:0,g:[.8,-1.8],tw:0,ln:0,hy:0,lg:[[-.14,.05],[.14,.05]]},gy=f=>{const [r,g,b]=rgb3(f.c),v=Math.round((r*.3+g*.55+b*.15)*.42+92),w=n=>Math.min(255,n).toString(16).padStart(2,'0');return Object.assign({},f,{c:'#'+w(v)+w(v+2)+w(v+6),e:0})};
 const F=hum3(Object.assign({},HERO3,{J,wc:'#ffffff'}),{}).map(gy);
 return STAT3=[].concat(box3(-20,0,-16,20,5,16,'#6e6e74'),box3(-17,5,-13,17,9,13,'#85858c'),box3(-14,9,-10,14,24,10,'#77777e'),box3(-16,24,-12,16,28,12,'#909098'),box3(-9,12,10,9,21,10.8,'#c8a040'),box3(-7,17.6,10.8,7,18.4,11,'#6a4a10'),box3(-7,15,10.8,7,15.8,11,'#6a4a10'),
  ...[[-17,9],[15,11],[-12,14],[12,15]].map(([x,z],i)=>sph3(x,6.5,z,2,['#e0505a','#f0d050','#e8e8f8','#b070d0'][i],{n:6,m:4})),grp3({y:28,k:1.18},F))}
