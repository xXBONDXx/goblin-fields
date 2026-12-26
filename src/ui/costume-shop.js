/* ===== the costume shop, with PRETEND money (the 1.0 plan: "free + costumes + Supporter Pack"; it2, 2026-12-26: "do 8", "so you can see it") =====
   Only in dev mode (the Dev screen's Costume shop button) until it2 decides how it goes live: no real payment is made or asked for anywhere. Looks only: nothing here
   may ever change a fight. A costume is one entry in PCOS (sh = its number in CSH), so it's worn, saved and seen online the way Dorrin's cosmetics are, but on its own.
   CSH: n = name, p = price in cents, d = its line; its look is CSFIT, in the same order. CSH[0] is the Supporter Pack: it also puts a gold star by your name (look.su,
   in the kit's look). Pretend money: G.dev.pay (cents). It and everything bought go when you leave dev mode, like the rest of it.
   Add costumes at the END of CSH only: saves and the kit hold their numbers. */
const CSH=[
 {n:'Supporter Pack',p:999,d:'A white and gold coat, a sunlit halo, and a gold star by your name.',su:1},
 {n:'Pirate Captain',p:299,d:'Tricorn, eyepatch and a coat with gold trim.'},
 {n:'Hedge Witch',p:299,d:'A crooked hat, a mossy shawl and a glowing charm.'},
 {n:'Plague Doctor',p:299,d:'The beak, the black hat and a long robe.'},
 {n:'Royal Court',p:299,d:'A crown, an ermine collar and a purple robe.'},
 {n:'Outlaw',p:299,d:'Hood up, mask on, bandolier full.'},
 {n:'Explorer',p:299,d:'A sun hat, a full backpack and a bedroll.'},
 {n:'Winter Noble',p:299,d:'A fur hat, a fur collar and a monocle.'},
 {n:'Old Gentleman',p:299,d:'Top hat, monocle and a fine white moustache.'}];
CSH.forEach((c,k)=>{c.i=PCOS.push({n:c.n,a:'',sh:k})-1});
/* ---- the outfits. A costume is a whole outfit, shown in place of your armour (the armour still protects you), so nothing pokes through anything
   (it2, 2026-12-26: "their is alot of clipping"). The rules: a hat sets S.hcut, and the head and hair end at its brim; a hood or a full mask hides the hair; collars, sashes and
   packs stay inside the shoulders (x under 5.2), so the arms never go through them; everything on the chest lies on the chest. Checked in every body shape, hair style and pose. */
const CSBR=.52; /* a hat's brim: this much of the head's size above its middle, just over the eyes */
const loft3=(R,c)=>{const F=[],P=R.map(([y,x,z,q])=>[[x,z-q],[x-q,z],[-x+q,z],[-x,z-q],[-x,-z+q],[-x+q,-z],[x-q,-z],[x,-z+q]].map(([a,b])=>[a,y,b]));
 for(let i=0;i+1<P.length;i++)F.push(...out3(P[i].map((v,j)=>[v,P[i][(j+1)%8],P[i+1][(j+1)%8],P[i+1][j]]),[0,(R[i][0]+R[i+1][0])/2,0],c));
 const m=[0,(R[0][0]+R[R.length-1][0])/2,0];F.push(...out3([P[0]],m,c),...out3([P[P.length-1]],m,c));return F};
const csBand=(k,T0,T1,x0,x1,w,z,c)=>{const s=(x1-x0)/(T1-T0),f=q=>q.map(g=>({...g,p:g.p.map(([x,y,z])=>[x+s*(y-T0),y,z])}));return f([].concat(box3(x0*k-w,T0,z,x0*k+w,T1,z+.4,c),box3(x0*k-w,T0,-z-.4,x0*k+w,T1,-z,c),box3(x0*k-w,T1,-z-.4,x0*k+w,T1+.35,z+.4,c)))}; /* a band over one shoulder, front and back, from x0 at the hip to x1 at the shoulder */
const csNeck=(k,T1,c)=>lat3(0,T1-.3,0,5.1*k,4.7,2.3,12,c); /* a scarf's ring */
const csBelt=(S,k,L,c)=>lat3(0,L+3.4,0,4.9*k,4.8*k,1.6,12,c).filter(f=>!S.cape||f.p.some(p=>p[2]>-3*k)); /* a robe's belt: not behind a cape, which lies closer */
const csHat=(HY,HR,c,br,h,t,band,bc)=>{const B=HY+HR*CSBR;return [].concat(lat3(0,B,0,HR*br,HR*(br-.06),.7,16,bc||c),lat3(0,B+.6,0,HR*1.1,HR*t,h*HR/5.4,14,c),band?lat3(0,B+.6,0,HR*1.13,HR*1.125,1.3,14,band):[])};
const csMono=(HY,HR)=>{const z=HR*.86+.9,u=HR/5.4;return [].concat(grp3({x:1.85*u,y:HY+.2*u,z,rx:Math.PI/2},lat3(0,0,0,1.75*u,1.75*u,.5,12,WGOLD),lat3(0,.45,0,1.25*u,1.25*u,.15,12,'#d8ecf4')),box3(3.3*u,HY-3.4*u,z-.5,3.6*u,HY-.2*u,z-.2,WGOLD))};
const csHood=(HY,HR,c)=>sph3(0,HY+.3,-.5,HR*1.2,c,{n:16,m:10}).filter(f=>{let x=0,y=0,z=0;for(const p of f.p){x+=p[0];y+=p[1];z+=p[2]}const n=f.p.length;return !(z/n>HR*.45&&Math.abs(x/n)<HR*.72&&y/n<HY+HR*.55)});
const CSFIT=[
 S=>({top:'#f0ece0',arm:'#f0ece0',bot:'#3a4a8a',boot:'#e8e0d0',belt:'#d8a820', /* the Supporter Pack */
  body:(k,L,T0,T1)=>[].concat(csBand(k*(S.fem?.92:1),T0+2.4,T1,3.6,-3.8,1.3,3*k,'#3a6ad0'),...[-1,1].map(d=>[box3(d*6.9*k-2.1*k,T1-.9,-2.4*k,d*6.9*k+2.1*k,T1+1.5,2.4*k,'#e8c020'),box3(d*8.4*k-.7*k,T1-2.6,-2.2*k,d*8.4*k+.7*k,T1-.9,2.2*k,'#c89a18')]).flat(),box3(-1,T0+.6,3.2*k,1,T0+2.4,3.2*k+.4,'#fff0b0')),
  extra:(k,L,T0,T1,HY,HR)=>grp3({y:HY+HR*1.95,rx:-.12},lat3(0,0,0,HR*.98,HR*.98,.6,18,'#ffd860',{e:1}),lat3(0,-.05,0,HR*.66,HR*.66,.7,18,'#fff4c0',{e:1}))}),
 S=>({top:'#6a1a22',arm:'#6a1a22',bot:'#2a2a3a',boot:'#1a1410',belt:'#d8a820',hcut:1, /* Pirate Captain */
  body:(k,L,T0,T1)=>[].concat(box3(-1.9*k,T0+2.6,3*k,1.9*k,T1,3*k+.25,'#efe6d0'),...[-1,1].map(d=>[box3(d*2.4*k-.5,T0+2.6,3*k,d*2.4*k+.5,T1,3*k+.5,WGOLD)]).flat(),box3(-5.9*k,T0+.2,-3.4*k,5.9*k,T0+2.9,3.4*k,'#c03030'),box3(2.6*k,T0-2.4,3.4*k,4.6*k,T0+2.4,3.4*k+.6,'#a02020')),
  extra:(k,L,T0,T1,HY,HR)=>{const B=HY+HR*CSBR,r=HR*1.13,h=r*1.732,u=HR/5.4,C='#24242a';return [].concat(lat3(0,B+.5,0,HR*1.08,HR*.95,3.6*u,14,C),sph3(0,B+.5+3.6*u,0,HR*.95,C,{sy:.3,n:14,m:6}),grp3({y:B},lat3(0,0,0,r*2,r*2,.7,3,C,{a0:Math.PI/6}),...[0,1,2].map(i=>grp3({ry:i*Math.PI*2/3},box3(-h+.5,0,r-.8,h-.5,3.2*u,r,C),box3(-h+.3,3.2*u,r-.95,h-.3,3.2*u+.7,r+.15,WGOLD)))),
   box3(-3.1*u,HY-1.3*u,HR*.8,-.7*u,HY+1.5*u,HR*.86+1.3,'#0a0a0a'),lat3(0,HY+.7*u,-HR*.1,HR*1.13,HR*1.13,.6,16,'#0a0a0a'))}}),
 S=>({top:'#3a2a4a',arm:'#3a2a4a',robe:'#3a2a4a',trim:'#4a6a3a',belt:null,boot:'#1a1410',hcut:1, /* Hedge Witch */
  body:(k,L,T0,T1)=>[].concat(loft3([[T1-4.6,4.4*k,4.8*k,1.6],[T1-3,5.1*k,5*k,1.6],[T1-.4,5.1*k,4.9*k,1.6],[T1+.4,4.7*k,4.6*k,1.5]],'#4a6a3a'),grp3({y:T1-4,z:4.7*k},lat3(0,-4,0,.3,2,4,4,'#4a6a3a',{sz:.3})),csBelt(S,k,L,'#6a4a2a'),sph3(0,T1-2,5.1*k,1,'#60d0a0',{e:1,n:7,m:5})),
  extra:(k,L,T0,T1,HY,HR)=>{const u=HR/5.4,y=HY+HR*CSBR+.6;return [].concat(csHat(HY,HR,'#2a2034',1.68,6,.62,'#7a40b0'),grp3({y:y+5.4*u,z:.2,rx:-.42},lat3(0,0,0,HR*.62,HR*.3,4.4*u,14,'#2a2034')),grp3({y:y+9.3*u,z:-1.7*u,rx:-.95},lat3(0,-.3,0,HR*.31,0,4.6*u,12,'#2a2034')))}}),
 S=>({top:'#22222a',arm:'#22222a',robe:'#22222a',belt:null,boot:'#141414',glove:'#3a2a1e',hair:null,noNose:1,noMouth:1, /* Plague Doctor */
  body:(k,L,T0,T1)=>[].concat(csNeck(k,T1,'#6a1a1a'),box3(-3,T1-8,4.3*k,-.9,T1+.4,4.3*k+.9,'#6a1a1a'),box3(-3,T1-8.7,4.3*k,-.9,T1-8,4.3*k+.9,'#c8b898'),csBelt(S,k,L,'#4a3220')),
  extra:(k,L,T0,T1,HY,HR)=>{const u=HR/5.4;return [].concat(sph3(0,HY,0,HR*1.1,'#3a2c20',{n:14,m:9}),grp3({y:HY-1.3*u,z:HR*.92,rx:Math.PI/2+.3},lat3(0,0,0,2.5*u,.4,8.5*u,10,'#d8c8a0'),lat3(0,1.4,0,2.35*u,2.25*u,.6,10,'#8a6a40')),...[-1,1].map(d=>grp3({x:d*2.2*u,y:HY+.5*u,z:HR*.93,rx:Math.PI/2,rz:0},lat3(0,0,0,1.6*u,1.6*u,1.1,12,'#8a6a30'),lat3(0,1,0,1.15*u,1.15*u,.25,12,'#c04030',{e:1}))),csHat(HY,HR,'#1c1c20',1.55,4.4,.98,'#6a1a1a'))}}),
 S=>({top:'#5a2a7a',arm:'#5a2a7a',robe:'#5a2a7a',trim:'#e8c040',belt:null,boot:'#3a1a4a', /* Royal Court */
  body:(k,L,T0,T1)=>[].concat(loft3([[T1-3.4,5.1*k,5*k,1.6],[T1-.4,5.1*k,4.9*k,1.6],[T1+.4,4.7*k,4.6*k,1.5]],'#f4f4f0'),...[[-3.1,-1.5],[0,-2.7],[3.1,-1.5],[-1.6,-1.1],[1.6,-1.1]].map(([x,y])=>[-1,1].map(d=>box3(x*k-.3,T1+y-.5,d*5*k-.12,x*k+.3,T1+y+.5,d*5*k+.12,'#181818'))).flat(2),csBelt(S,k,L,'#e8c040')),
  extra:(k,L,T0,T1,HY,HR)=>{const u=HR/5.4,b=!S.hair||S.hair.s===0||S.hair.s===5,r=b?HR*.86:HR*1.04,z=b?0:-.9*u,y=HY+3.1*u;return [].concat(lat3(0,y,z,r,r*.97,1.1*u,16,'#e8c040'),...[-2,-1,0,1,2].map(i=>{const a=i*.36;return grp3({x:Math.sin(a)*r*.97,y:y+1*u,z:z+Math.cos(a)*r*.97,ry:a},lat3(0,0,0,1.05*u,0,(3.6-Math.abs(i)*.8)*u,4,'#e8c040',{sz:.35}))}),sph3(0,y+.8*u,z+r+.1,.8*u,'#e02050',{e:1,n:7,m:5}))}}),
 S=>({top:'#4a4a34',arm:'#3a3a2a',bot:'#2e2a24',boot:'#1a1410',belt:'#2a1a0e',glove:'#2a1a0e',hair:null,noNose:1,noMouth:1, /* Outlaw */
  body:(k,L,T0,T1)=>{const q=k*(S.fem?.92:1),s=(4-(-3.6))/(T1-T0-2.4);return [].concat(csBand(q,T0+2.4,T1,-3.6,3.8,.9,3*k,'#6a4422'),...[0,1,2].map(i=>{const y=T0+3.6+i*2.1,x=(-3.6+s*(y-T0-2.4))*q;return box3(x-.55,y-.8,3*k+.4,x+.55,y+.8,3*k+1.1,['#c03030','#3a8ae0','#40b040'][i])}),lat3(0,T1-.3,-.3,5.1*k,5.1,2.4,12,'#33332a'),box3(-1,T0+.6,3.2*k,1,T0+2.4,3.2*k+.4,'#c8a040'))},
  extra:(k,L,T0,T1,HY,HR)=>[].concat(sph3(0,HY,0,HR*1.03,'#1e1e18',{n:12,m:8}).filter(f=>f.p.every(p=>p[2]<HR*.5||p[1]>HY+HR*.6)),csHood(HY,HR,'#33332a'),lat3(0,HY-HR*.86,0,HR*.9,HR*1.12,HR*.7,14,'#8a2020'))}),
 S=>({top:'#c8b088',arm:'#c8b088',bot:'#6a5434',boot:'#4a2e18',belt:'#5a3a1e',hcut:1,nc:1,noMouth:1, /* Explorer */
  body:(k,L,T0,T1)=>{const q=S.fem?.92:1;return [].concat(...[-1,1].map(d=>[box3(d*3.4*k*q-.7,T0+2.6,3*k,d*3.4*k*q+.7,T1,3*k+.4,'#6a4422'),box3(d*3.4*k*q-.7,T1,-3*k,d*3.4*k*q+.7,T1+.35,3*k+.4,'#6a4422')]).flat(),box3(-4*k,T0-1,-3*k-4.2,4*k,T1-4.4,-3*k,'#7a5a3a'),box3(-4.2*k,T1-6.6,-3*k-4.5,4.2*k,T1-4.2,-3*k,'#5a4028'),box3(-2,T0,-3*k-5.2,2,T0+3,-3*k-4.2,'#6a4c30'),grp3({x:0,y:T0-2,z:-3*k-2.3,rz:Math.PI/2},lat3(0,-5*k,0,1.5,1.5,10*k,10,'#5a7a3a')),csNeck(k,T1,'#c86a2a'),box3(.6,T1-4.6,3*k,2.4,T1+.6,3*k+.8,'#c86a2a'))},
  extra:(k,L,T0,T1,HY,HR)=>csHat(HY,HR,'#d0b070',1.62,4.2,.92,'#6a4422')}),
 S=>({top:'#2a4a7a',arm:'#2a4a7a',bot:'#d8dce4',boot:'#5a4030',belt:'#c8ccd8',glove:'#5a4030',hcut:1, /* Winter Noble */
  body:(k,L,T0,T1)=>[].concat(loft3([[T1-4,4.7*k,4.6*k,1.6],[T1-3,5.1*k,5.1*k,1.7],[T1-.3,5.1*k,5*k,1.7],[T1+.5,4.7*k,4.6*k,1.5]],'#b89a78'),box3(-.5,T0+2.6,3*k,.5,T1-4,3*k+.35,'#d8dce4'),box3(-1,T0+.6,3.2*k,1,T0+2.4,3.2*k+.4,'#8ab0e0')),
  extra:(k,L,T0,T1,HY,HR)=>{const B=HY+HR*CSBR,u=HR/5.4;return [].concat(lat3(0,B-.2,-.3,HR*1.22,HR*1.24,3.4*u,14,'#b89a78'),sph3(0,B+3*u,-.3,HR*1.1,'#2a4a7a',{sy:.62,n:14,m:6}),sph3(0,B+3*u+HR*.66,-.3,1.4*u,'#e8e8f0',{n:8,m:6}),csMono(HY,HR))}}),
 S=>({top:'#24242c',arm:'#24242c',bot:'#5a5a64',boot:'#141414',belt:null,glove:'#f0f0f0',hcut:1, /* Old Gentleman */
  body:(k,L,T0,T1)=>[].concat(box3(-2.2*k,T0+.4,3*k,2.2*k,T1,3*k+.25,'#f0f0ec'),box3(-2.2*k,T0+.4,3*k+.05,2.2*k,T0+5.4,3*k+.45,'#7a2a3a'),...[-1,1].map(d=>box3(d*2.7*k-.6,T0+.4,3*k,d*2.7*k+.6,T1,3*k+.6,'#30303a')),...[1.4,3.4].map(y=>box3(-.35,T0+y,3*k+.45,.35,T0+y+.7,3*k+.7,WGOLD)),box3(-1.8,T1-1.6,3*k+.25,1.8,T1-.2,3*k+1,'#a02030')),
  extra:(k,L,T0,T1,HY,HR)=>{const u=HR/5.4,z=HR*.86;return [].concat(csHat(HY,HR,'#1e1e24',1.45,8.2,1.12,'#8a2030'),box3(-2.7*u,HY-3.2*u,z-.6,2.7*u,HY-2.1*u,z+1.2,'#e0dcd4'),...[-1,1].map(d=>box3(d*3.1*u-.6*u,HY-2.7*u,z-1.2,d*3.1*u+.6*u,HY-1.4*u,z+.9,'#e0dcd4')),csMono(HY,HR))}})];
const csZ=F=>{F.z=1;return F}; /* drawn with true depth (cmp3, picZ in 3d/engine.js) */
const csOf=ac=>{for(const i of ac||[])if(PCOS[i]&&PCOS[i].sh!=null)return PCOS[i].sh;return -1};
/* a player's look in costume k, with their own weapon and cape */
function csFit(L,k,s,w){const S=heroSpec(L,[-1,-1,-1],s,w);Object.assign(S,CSFIT[k](S));if(S.nc)S.cape=null;if(S.hcut&&S.hair&&S.hair.s===5)S.hair=null;S.cfl=.3;return S} /* a mohawk is all under the hat; cfl: the cape swings clear of your heels */
const CSPAY=2000,csM=c=>'$'+(c/100).toFixed(2),csOwn=c=>cosOwn(c.i),csOn=c=>csOwn(c)&&cosOn(c.i);
let CSS=1,CSB=false,CSF=[]; /* the costume picked, asking to pay?, the little pictures */
const csOpen=()=>{if(!G||!G.dev)return;CSB=false;open({id:'csh'})};
function csBuy(c){if(!G.dev||csOwn(c))return false;const m=G.dev.pay==null?CSPAY:G.dev.pay;if(m<c.p){note('Not enough pretend money. Press + $20.',2.5);return false}
 G.dev.pay=m-c.p;G.cos=(G.cos||[]).concat(c.i);CSB=false;csWear(c);sfx('coin');note(c.n+' is yours! (pretend money)',3);return true}
function csWear(c){if(!csOwn(c))return;G.look.ac=[c.i];if(c.su)G.look.su=1;save()}
function csTake(){G.look.ac=[];save()}
/* back to the start: everything bought here is gone, and the money is back */
function csReset(){G.cos=(G.cos||[]).filter(i=>PCOS[i].sh==null);G.look.ac=(G.look.ac||[]).filter(i=>PCOS[i].sh==null);delete G.look.su;G.dev.pay=CSPAY;CSB=false;save();sfx('click')}
/* a costume's little picture: you in it, made one a frame and kept while your look stays the same */
function csPic(k){const L=G.look,key=JSON.stringify([L.sex,L.skin,L.hair,L.hc,L.shirt,L.legs,L.body|0,SCL]);if(CSF.key!==key){CSF=[];CSF.key=key}if(CSF[k]||CSF.t===FEN.t)return CSF[k];CSF.t=FEN.t;
 const F=csZ(hum3(csSpec(L,k),pose3(8))),c0=CP3,s0=SP3,l0=LT3.slice();CP3=Math.cos(FENP);SP3=Math.sin(FENP);FENL.forEach((v,i)=>LT3[i]=v);
 try{CSF[k]=pic3(F,-.3,1.8*SCL,(L.body|0)===3?3:2,false)}finally{CP3=c0;SP3=s0;l0.forEach((v,i)=>LT3[i]=v)}return CSF[k]}
const csSpec=(L,k)=>{const S=csFit(L,k,'none',-1);S.wp=null;return S};
function shopCos(){if(!G.dev)return;const c=CSH[CSS],own=csOwn(c),on=csOn(c),m=G.dev.pay==null?CSPAY:G.dev.pay;
 /* left: you in the costume you picked */
 card(12,88,262,406);fenStage(24,100,238,272,null,CSS);
 btn(28,340,36,26,'<',()=>fenTurn(-1));btn(222,340,36,26,'>',()=>fenTurn(1));tx('Shown in place of your armour.',143,384,'#bbb',10,'center');tx('The armour still protects you.',143,398,'#bbb',10,'center');
 txFit((c.su?'★ ':'')+c.n,143,424,c.su?'#ffd860':'#fff',14,'center',240);
 if(CSB&&!own){btn(28,446,140,36,'Pay '+csM(c.p),()=>csBuy(c),'#3a6a30');btn(176,446,82,36,'Cancel',()=>{CSB=false})}
 else if(!own)btn(58,446,170,36,'Buy · '+csM(c.p),()=>{CSB=true;sfx('click')},'#6a5a20');
 else btn(58,446,170,36,on?'Take off':'Wear',()=>{on?csTake():csWear(c);sfx('click')},on?null:'#3a6a30');
 /* right: the pretend purse, the Supporter Pack, the costumes */
 card(282,88,506,406);ctx.fillStyle='#5a1a4a';ctx.fillRect(292,98,486,22);tx('TEST SHOP: pretend money only. Nothing here costs real money.',535,113,'#ffc8f0',11,'center');
 tx('Pretend money: '+csM(m),296,142,'#8fe08f',13);btn(560,126,80,24,'+ $20',()=>{G.dev.pay=Math.min(99900,m+2000);save();sfx('coin')},'#2a5a30');btn(648,126,130,24,'Start over',csReset,'#5a2a2a');
 const cell=(k,x,y,w,h)=>{const q=CSH[k],sel=k===CSS;card(x,y,w,h,sel);const p=csPic(k),px=q.su?x+48:x+w/2,py=q.su?y+h-18:y+70;ctx.save();ctx.beginPath();ctx.rect(x+2,y+2,w-4,h-4);ctx.clip();if(p&&p.cv)ctx.drawImage(p.cv,px-p.ax/SCL,py-p.ay/SCL,p.w/SCL,p.h/SCL);ctx.restore();
  const st=csOn(q)?'Wearing':csOwn(q)?'Yours':csM(q.p),sc=csOwn(q)?'#9d9':'#e8c020';
  if(q.su){tx('★ SUPPORTER PACK',x+100,y+28,'#ffd860',14);wrap(q.d,50).forEach((l,i)=>tx(l,x+100,y+48+i*14,'#ddd',10));tx('Thank you for keeping the game free for everyone.',x+100,y+84,'#a89878',10);tx(st,x+w-14,y+28,sc,14,'right')}
  else{txFit(q.n,x+w/2,y+h-22,'#fff',11,'center',w-8);tx(st,x+w/2,y+h-7,sc,11,'center')}
  BT.push({x,y,w,h,fn:()=>{CSS=k;CSB=false;sfx('click')}})};
 cell(0,292,158,486,96);for(let k=1;k<CSH.length;k++){const j=(k-1)%4,r=(k-1)>>2;if(r<2)cell(k,292+j*123,260+r*106,117,100+(r?0:0))}
 txFit(c.d+(own?'':'  Looks only: no costume makes you stronger.'),535,484,'#bbb',10,'center',490)}
SHOPFN.csh=shopCos;NAME.csh='COSTUME SHOP';GREET.csh='Looks only. The whole game stays free.';
