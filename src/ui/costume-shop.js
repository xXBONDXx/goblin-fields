/* ===== the costume shop, with PRETEND money (the 1.0 plan: "free + costumes + Supporter Pack"; it2, 2026-12-26: "do 8", "so you can see it") =====
   Buying works in dev mode only, until it2 decides how it goes live: no real payment is made or asked for anywhere. Odette Plume at the bank square (npcs/costumier.js, id csh; it2, 2026-12-27)
   opens the same screen for everyone: they can look at every pack and turn on or off what they own, and it says the shop isn't open yet. The web page about the packs: tools/packs-page. Looks only: nothing here
   may ever change a fight. A costume is one entry in PCOS (sh = its number in CSH), so it's worn, saved and seen online the way Dorrin's cosmetics are, but on its own.
   CSH: n = name, p = price in cents, d = its line; its look is CSFIT, in the same order. CSH[0] is the Supporter Pack: it also puts a gold star by your name (look.su,
   in the kit's look). Pretend money: G.dev.pay (cents). It and everything bought go when you leave dev mode, like the rest of it.
   Add costumes at the END of CSH only: saves and the kit hold their numbers. */
const CSH=[
 {n:'Supporter Pack',p:999,d:'Wings of light, a sunlit halo, golden sparkles, and a gold star by your name.',su:1},
 {n:'Pirate Captain',p:299,d:'A plumed tricorn, a parrot, and gold coins falling round you.'},
 {n:'Hedge Witch',p:299,d:'A starry hat, glowing runes, and wisps that circle you.'},
 {n:'Plague Doctor',p:299,d:'Brass and vials, a plumed hat, and green fumes at your feet.'},
 {n:'Royal Court',p:299,d:'A jewelled crown, an ermine cape, and royal sparkles.'},
 {n:'Outlaw',p:299,d:'Red eyes, throwing knives, and shadows at your feet.'},
 {n:'Explorer',p:299,d:'A feathered hat, a lit lantern, and fireflies all round.'},
 {n:'Winter Noble',p:299,d:'A crown of ice, fur and frost, and snow that follows you.'},
 {n:'Old Gentleman',p:299,d:'A jewelled top hat, a rose, and petals falling round you.'}];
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
/* ---- the finery (it2, 2026-12-26: "give the cosmetics a bit more flare", fancy). Laid over CSFIT, in the same order: body / extra are added to the outfit's own,
   the rest replaces it. oc = the costume's own cape [colour, trim, emblem], worn when you have none of your own; cuff = sleeve ends; legx = boot tops; hem = on the robe, moves with it.
   fx = what floats round you: m = how it moves (rise, fall, orbit, puff), s = its shape, n = how many, c = colours. Show only, the same for everyone who sees you */
const csEpl=(k,T1,c,c2)=>[-1,1].map(d=>[box3(d*6.9*k-2.1*k,T1-.9,-2.4*k,d*6.9*k+2.1*k,T1+1.5,2.4*k,c),...[-1.5,-.5,.5,1.5].map(z=>box3(d*8.8*k-.6*k,T1-2.8,z*1.15*k-.4*k,d*8.8*k+.6*k,T1-.9,z*1.15*k+.4*k,c2))]).flat(2);
const csBoot=c=>(k,L)=>box3(-2.2*k,-L+2.6,-2.45*k,2.2*k,-L+4,2.6*k,c),csGem=(x,y,z,r,c)=>[].concat(sph3(x,y,z,r*1.35,WGOLD,{sz:.5,n:8,m:5}),sph3(x,y,z+r*.45,r,c,{e:1,sz:.7,n:8,m:5}));
const csCone=(k,L,y)=>(7.2-2.8*y/(L+5))*k; /* how wide a robe is at height y */
const csPanel=(k,L,w,c,e)=>[].concat(...[-1,1].map(d=>box3(d*w-.35,1.5,0,d*w+.35,L+3.4,.55,e)).concat([box3(-w,1.5,0,w,L+3.4,.35,c)])).map(f=>({...f,p:f.p.map(([x,y,z])=>[x*k,y,z+csCone(k,L,y)*.99])}));
const csRunes=(k,L,c,y,n)=>[].concat(...Array.from({length:n},(_,i)=>{const a=(i+.5)*Math.PI*2/n;return grp3({ry:a},grp3({y,z:csCone(k,L,y)+.05,rz:Math.PI/4},box3(-.55,-.55,-.3,.55,.55,.25,c,1)))}));
/* a feather: overlapping flat tufts along a curve, up and back, with a pale quill */
const csPlume=(x,y,z,c,c2,u,d)=>[1.3,1.9,2.2,2.2,1.9,1.4,.9].map((r,i)=>{const a=i/6,X=x+d*a*1.6*u,Y=y+(a*9.5-a*a*4.2)*u,Z=z-(a*a*7.5)*u;return sph3(X,Y,Z,r*u,i>4?c2:c,{sx:.32,sy:1.05,n:8,m:6})}).flat();
const CSLUX=[
 S=>({cuff:'#e8c020',legx:csBoot('#e8c020'),nc:1,fx:{m:'rise',s:'star',n:12,c:['#fff4b0','#ffd860','#ffffff']}, /* the Supporter Pack: wings of light */
  body:(k,L,T0,T1)=>[].concat(box3(-1.5,T1-5,-5.5*k,1.5,T1-2,-3*k,'#e8c020'),...[-1,1].map(d=>[0,1,2,3,4,5].map(i=>{const n=18.5-i*2.1,g={x:d*1.4,y:T1-3-i*.35,z:-5.5*k-i*.16,rz:-d*(.42+i*.24),ry:d*.25};return [grp3(g,lat3(0,0,0,.7,1.75,n*.62,6,i%2?'#fff4cc':'#ffe8a0',{sz:.12,e:1}),lat3(0,n*.62,0,1.75,0,n*.38,6,i%2?'#fff4cc':'#ffe8a0',{sz:.12,e:1})),grp3({...g,z:g.z-.28},box3(-.18,1,-.08,.18,n*.8,.08,'#f0b030',1))]})).flat(2),csGem(0,T1-3.4,3*k+.5,1.5,'#60c8ff'))}),
 S=>({top:'#8a1a26',arm:'#8a1a26',cuff:'#e8c020',legx:csBoot('#e8c020'),oc:['#1c2440','#e8c020','#e8e0d0'],fx:{m:'fall',s:'coin',n:7,c:['#ffd840','#f0b020']}, /* Pirate Captain: a plume, a gold skull and a parrot */
  body:(k,L,T0,T1)=>[].concat(csEpl(k,T1,'#e8c020','#c89a18'),...[0,1,2].map(i=>[-1,1].map(d=>sph3(d*3.7*k,T0+4+i*2.2,3*k+.2,.55,WGOLD,{n:6,m:4}))).flat(2),csGem(0,T0+1.6,3.4*k+.2,1.2,'#40e080'),
   sph3(-7.2*k,T1+3.4,-.2,1.7,'#e03028',{sy:1.35,n:8,m:6}),sph3(-7.2*k,T1+6,.4,1.35,'#e84030',{n:8,m:6}),grp3({x:-7.2*k,y:T1+5.8,z:1.5,rx:1.9},lat3(0,0,0,.7,.1,1.5,6,'#f0c030')),box3(-7.2*k-1.95,T1+2,-1.2,-7.2*k-1.3,T1+4.6,.7,'#2a70e0'),box3(-7.2*k+1.3,T1+2,-1.2,-7.2*k+1.95,T1+4.6,.7,'#40b040'),grp3({x:-7.2*k,y:T1+2.4,z:-1.2,rx:.5},box3(-.7,-3.4,-.35,.7,0,.35,'#2a70e0')),...[-1,1].map(d=>box3(-7.2*k+d*.95-.25,T1+6.1,.9,-7.2*k+d*.95+.25,T1+6.7,1.5,'#101010'))),
  extra:(k,L,T0,T1,HY,HR)=>{const u=HR/5.4,B=HY+HR*CSBR,z=HR*1.13;return [].concat(csPlume(HR*.95,B+3*u,-1.5*u,'#ffffff','#ffd0d0',u,1),sph3(0,B+1.9*u,z+.05,1.25*u,'#ffe070',{sz:.5,n:8,m:5}),box3(-.75*u,B+.3*u,z-.1,.75*u,B+1.1*u,z+.5,'#ffe070'),...[-1,1].map(d=>box3(d*.5*u-.28*u,B+1.6*u,z+.45,d*.5*u+.28*u,B+2.2*u,z+.75,'#101010')))}}),
 S=>({cuff:'#7a40b0',trim:'#8a50d0',oc:['#241636','#8a50d0','#70ffb0'],fx:{m:'orbit',s:'wisp',n:5,c:['#70ffb0','#b070ff']}, /* Hedge Witch: runes and wisps */
  hem:(k,L)=>[].concat(csRunes(k,L,'#70ffb0',3.4,10),csPanel(k,L,1.5,'#50307a','#8a50d0')),
  body:(k,L,T0,T1)=>csGem(0,T1-2,5*k+.2,1.4,'#70ffb0'),
  extra:(k,L,T0,T1,HY,HR)=>{const u=HR/5.4,B=HY+HR*CSBR;return [].concat(box3(-1.5*u,B+.5*u,HR*1.1,1.5*u,B+2.7*u,HR*1.22,WGOLD),box3(-.8*u,B+1.1*u,HR*1.2,.8*u,B+2.1*u,HR*1.26,'#70ffb0',1),...[[-.7,3.6],[.8,4.4],[2.5,3.4],[4,4.6]].map(([a,y])=>grp3({ry:a},grp3({y:B+y*u,z:HR*(1.12-.07*y),rz:Math.PI/4},box3(-.5*u,-.5*u,-.4,.5*u,.5*u,.3,'#ffe070',1)))),lat3(0,B-.1,0,HR*1.72,HR*1.7,.5,16,'#8a50d0'))}}),
 S=>({cuff:'#c89a40',trim:'#c89a40',oc:['#16161c','#a02028','#60ff70'],fx:{m:'puff',s:'smoke',n:9,c:['#50c860','#80e070','#308848']}, /* Plague Doctor: brass, vials and green fumes */
  hem:(k,L)=>csPanel(k,L,1.7,'#2e2e3a','#c89a40'),
  body:(k,L,T0,T1)=>[].concat(csEpl(k,T1,'#2e2e3a','#c89a40'),...[-3.2,-1.1,1.1,3.2].map((x,i)=>[lat3(x*k,L+1.6,4.7*k,.75,.75,2.1,7,['#60ff70','#ff6050','#60d0ff','#ffd040'][i],{e:1}),lat3(x*k,L+3.7,4.7*k,.5,.5,.6,7,'#c8a060')]).flat(2)),
  extra:(k,L,T0,T1,HY,HR)=>{const u=HR/5.4,B=HY+HR*CSBR;return [].concat(box3(-1.4*u,B+.4*u,HR*1.1,1.4*u,B+2.5*u,HR*1.22,WGOLD),box3(-.7*u,B+1*u,HR*1.2,.7*u,B+1.9*u,HR*1.26,'#1c1c20'),lat3(0,B-.1,0,HR*1.59,HR*1.57,.45,16,'#c89a40'),csPlume(-HR*1,B+1.2*u,-1.2*u,'#30303c','#a02028',u*.95,-1))}}),
 S=>({top:'#6a2a9a',arm:'#6a2a9a',robe:'#6a2a9a',cuff:'#f4f4f0',oc:['#a01838','#f4f4f0','#ffd860'],fx:{m:'rise',s:'star',n:10,c:['#ffd860','#ff80c0','#ffffff']}, /* Royal Court: gold, gems and ermine */
  hem:(k,L)=>[].concat(csPanel(k,L,1.8,'#f0d060','#fff0a0'),...[3,7,11].map((y,i)=>csGem(0,y,csCone(k,L,y)+.45,1,['#e02050','#30a0ff','#30d070'][i])),csRunes(k,L,'#ffd860',4,8)),
  body:(k,L,T0,T1)=>[].concat(csEpl(k,T1,'#ffd860','#e0a820'),csGem(0,T1-1.4,5*k+.2,1.5,'#e02050')),
  extra:(k,L,T0,T1,HY,HR)=>{const u=HR/5.4,b=!S.hair||S.hair.s===0||S.hair.s===5,r=b?HR*.86:HR*1.04,z=b?0:-.9*u,y=HY+3.1*u;return [].concat(...[3,4,5,6,7].map(i=>{const a=i*.36+Math.PI-1.8;return grp3({x:Math.sin(a)*r*.97,y:y+u,z:z+Math.cos(a)*r*.97,ry:a},lat3(0,0,0,1.05*u,0,2.6*u,4,'#e8c040',{sz:.35}))}),...[-2,-1,0,1,2].map(i=>{const a=i*.36;return sph3(Math.sin(a)*r*.97,y+(2-Math.abs(i)*.2)*u,z+Math.cos(a)*r*.97+.5*u,.55*u,['#30a0ff','#30d070','#ff3060','#30d070','#30a0ff'][i+2],{e:1,n:6,m:4})}))}}),
 S=>({top:'#26262c',arm:'#2e2e36',bot:'#1e1e24',cuff:'#8a1a22',legx:csBoot('#8a1a22'),eye:'#ff4030',eg:1,oc:['#5a1018','#1a1a20','#ff5040'],fx:{m:'puff',s:'smoke',n:9,c:['#181420','#302838','#50202c']}, /* Outlaw: red eyes, throwing knives and shadow */
  body:(k,L,T0,T1)=>[].concat(csEpl(k,T1,'#3a3a44','#8a1a22'),...[0,1,2].map(i=>{const q=k*(S.fem?.92:1),y=T0+3.6+i*2.1,x=(-3.6+7.6/(T1-T0-2.4)*(y-T0-2.4))*q;return [box3(x-.4,y-1.6,3*k+1,x+.4,y+.3,3*k+1.4,'#d8e0ec'),box3(x-.7,y+.3,3*k+1,x+.7,y+.8,3*k+1.5,WGOLD)]}).flat(2)),
  extra:(k,L,T0,T1,HY,HR)=>{const u=HR/5.4;return [].concat(grp3({y:HY+HR*.95,z:HR*.1,rx:-1},lat3(0,-1,0,HR*.6,0,6.5*u,10,'#33332a')))}}),
 S=>({cuff:'#6a4422',legx:csBoot('#c8a050'),fx:{m:'orbit',s:'fly',n:7,c:['#ffe870','#c8ff70']}, /* Explorer: feather, compass, lantern and fireflies */
  body:(k,L,T0,T1)=>[].concat(csGem(-.2,T0+4.4,3*k+.55,1.6,'#50e0d0'),lat3(4.9*k,T0+.4,-3*k-3,1.3,1.3,2.6,8,'#ffd860',{e:1}),lat3(4.9*k,T0+3,-3*k-3,1.6,.5,1,8,'#5a4028'),lat3(4.9*k,T0-.2,-3*k-3,1.6,1.6,.6,8,'#5a4028'),grp3({x:-3.4*k,y:T0+2,z:-3*k-2.4,rz:.14},lat3(0,0,0,1,1,8.6,8,'#f0e4c0'),lat3(0,3.6,0,1.1,1.1,1,8,'#c03030'))),
  extra:(k,L,T0,T1,HY,HR)=>{const u=HR/5.4,B=HY+HR*CSBR;return [].concat(csPlume(HR*1.02,B+1.4*u,-1*u,'#30b0a0','#f08030',u*1.05,1),lat3(0,B-.1,0,HR*1.66,HR*1.64,.45,16,'#8a5a2a'),csGem(0,B+1.4*u,HR*1.12,.9*u,'#50e0d0'))}}),
 S=>({top:'#2a5aa0',arm:'#2a5aa0',cuff:'#f0f4fa',legx:csBoot('#f0f4fa'),glove:'#e0e8f4',oc:['#3a78c8','#f0f4fa','#a0f0ff'],fx:{m:'fall',s:'snow',n:14,c:['#ffffff','#c0e8ff']}, /* Winter Noble: ice and falling snow */
  body:(k,L,T0,T1)=>[].concat(csEpl(k,T1,'#f0f4fa','#a0d8f8'),...[-1,1].map(d=>[0,1,2].map(i=>grp3({x:d*(6+i*1.3)*k,y:T1+1.2,z:-.6+i*.5,rz:-d*(.1+i*.28)},lat3(0,0,0,.75,0,4.4-i*.8,5,'#a0f0ff',{e:1})))).flat(2),csGem(0,T1-1.8,5*k+.3,1.4,'#a0f0ff'),...[0,1].map(i=>[-1,1].map(d=>box3(d*2.4-.9,T0+3.4+i*1.7,3*k,d*2.4+.9,T0+4+i*1.7,3*k+.3,'#d8e8f8'))).flat(2)),
  extra:(k,L,T0,T1,HY,HR)=>{const u=HR/5.4,B=HY+HR*CSBR;return [].concat(...[-2,-1,0,1,2].map(i=>grp3({ry:i*.42},grp3({y:B+2.6*u,z:HR*1.1-.3,rx:.12},lat3(0,0,0,1*u,0,(5.4-Math.abs(i)*1.1)*u,5,'#a0f0ff',{e:1})))),csGem(0,B+1.5*u,HR*1.2-.3,1*u,'#60c0ff'))}}),
 S=>({cuff:'#f0f0f0',legx:csBoot('#e8c040'),bot:'#3a3a44',oc:['#1a1a22','#a02030','#ffd860'],fx:{m:'fall',s:'petal',n:9,c:['#e02848','#ff6080','#b01830']}, /* Old Gentleman: a rose, gold and falling petals */
  body:(k,L,T0,T1)=>[].concat(...[-1,1].map(d=>box3(d*3.6*k-.25,T0+.4,3*k,d*3.6*k+.25,T1,3*k+.7,WGOLD)),sph3(3.9*k,T1-3,3*k+.9,1.1,'#e02040',{n:7,m:5}),box3(3.9*k-.2,T1-5,3*k+.6,3.9*k+.2,T1-3.6,3*k+.9,'#30a040'),csGem(0,T1-.9,3*k+.9,.8,'#30d070'),box3(-2.2*k,T0+4,3*k+.45,.2,T0+4.4,3*k+.75,WGOLD)),
  extra:(k,L,T0,T1,HY,HR)=>{const u=HR/5.4,B=HY+HR*CSBR;return [].concat(lat3(0,B+1.8*u,0,HR*1.145,HR*1.145,.5*u,14,WGOLD),lat3(0,B-.1,0,HR*1.49,HR*1.47,.45,16,WGOLD),csGem(0,B+1.4*u,HR*1.14,1*u,'#ff3060'),csPlume(HR*1.02,B+1.4*u,-.8*u,'#a02030','#e02848',u*.85,1),lat3(0,B+.6+7.4*u,0,HR*1.145,HR*1.145,.5*u,14,WGOLD))}})];
/* what floats round a costumed player: back = the part behind them. (x, y) = their feet, s = how big; worked out from the clock, nothing is kept */
function csFx(k,x,y,s,back,F0){const F=F0||CSLUX[k]&&CSLUX[k]({}).fx;if(!F)return;const t=performance.now()/1000,h=(a,b)=>{const v=Math.sin(a*127.1+b*311.7+k*74.7)*43758.5453;return v-Math.floor(v)};ctx.save();
 for(let i=0;i<F.n;i++){const sp=F.m==='puff'?.38:F.m==='fall'?.3:.42,a=t*sp*(.8+.4*h(i,0))+i/F.n,cy=Math.floor(a),f=a-cy,r1=h(i,cy+1),r2=h(i+.5,cy+2);let px,py,al=Math.sin(Math.PI*f),bk=r2<.5,sz=1;
  if(F.m==='orbit'){const w=t*(F.s==='fly'?.7:1.2)*(i%2&&F.s==='fly'?-1:1)+i*Math.PI*2/F.n;px=Math.cos(w)*(19+3*Math.sin(t*1.3+i*2));py=-20+Math.sin(w)*6+Math.sin(t*2+i*1.7)*(F.s==='fly'?13:6);bk=Math.sin(w)<0;al=F.s==='fly'?.35+.65*Math.max(0,Math.sin(t*3+i*2.3)):.95}
  else{px=(r1-.5)*42;if(F.m==='rise')py=4-f*50;else if(F.m==='fall'){py=-50+f*54;px+=Math.sin(t*1.8+i*2)*4}else{px=(r1-.5)*34;py=4-f*17;sz=.6+f;al*=.5}}
  if(bk!==back)continue;const X=x+px*s,Y=y+py*s,c=F.c[i%F.c.length];ctx.globalAlpha=Math.max(0,Math.min(1,al));ctx.fillStyle=c;
  if(F.s==='star'){const q=(1.2+1.8*r2)*s*(.7+.3*Math.sin(t*9+i));ctx.beginPath();ctx.moveTo(X,Y-q*1.5);ctx.lineTo(X+q*.35,Y-q*.35);ctx.lineTo(X+q*1.5,Y);ctx.lineTo(X+q*.35,Y+q*.35);ctx.lineTo(X,Y+q*1.5);ctx.lineTo(X-q*.35,Y+q*.35);ctx.lineTo(X-q*1.5,Y);ctx.lineTo(X-q*.35,Y-q*.35);ctx.closePath();ctx.fill()}
  else if(F.s==='coin'){const w=Math.abs(Math.cos(t*4+i))*1.9+.3;ctx.beginPath();ctx.ellipse(X,Y,w*s,1.9*s,0,0,7);ctx.fill();ctx.strokeStyle='#8a5a10';ctx.lineWidth=.45*s;ctx.stroke()}
  else if(F.s==='snow'){const q=(1+1.3*r2)*s;ctx.strokeStyle=c;ctx.lineWidth=.55*s;ctx.beginPath();for(let j=0;j<3;j++){const g=j*Math.PI/3+t*.6+i;ctx.moveTo(X-Math.cos(g)*q,Y-Math.sin(g)*q);ctx.lineTo(X+Math.cos(g)*q,Y+Math.sin(g)*q)}ctx.stroke()}
  else if(F.s==='petal'){ctx.beginPath();ctx.ellipse(X,Y,1.9*s,1.05*s,t*1.6+i*1.3,0,7);ctx.fill()}
  else if(F.s==='ember'){const q=(.7+.8*r2)*s*(1-f*.5),g=ctx.globalAlpha;ctx.globalAlpha=g*.28;ctx.beginPath();ctx.arc(X,Y,q*2.6,0,7);ctx.fill();ctx.globalAlpha=g;ctx.fillRect(X-q,Y-q,q*2,q*2)}
  else if(F.s==='smoke'){ctx.beginPath();ctx.arc(X,Y,3.6*sz*s,0,7);ctx.fill()}
  else{const q=(F.s==='fly'?.9:1.7)*s,g=ctx.globalAlpha;ctx.globalAlpha=g*.3;ctx.beginPath();ctx.arc(X,Y,q*2.4,0,7);ctx.fill();ctx.globalAlpha=g;ctx.beginPath();ctx.arc(X,Y,q,0,7);ctx.fill();ctx.fillStyle='#ffffff';ctx.beginPath();ctx.arc(X,Y,q*.45,0,7);ctx.fill()}}
 ctx.restore()}
/* the glow round whoever bought something here (it2, 2026-12-26: "a little highlight" for any $2.99 pack, "a special one" for the Supporter Pack). It shows whatever you wear.
   0 none, 1 a pack: a soft pale rim; 2 the Supporter Pack: gold, wider, breathing, with a glint running up it. look.gx = switched off; others see look.gl, in the kit's look. Show only */
const csGlow=()=>{const L=G&&G.look;return !L||L.gx?0:csOwn(CSH[0])?2:CSH.some(csOwn)?1:0};
const csGlowSw=()=>{if(G.look.gx)delete G.look.gx;else G.look.gx=1;save();sfx('click')};
const CSGL=[null,{c:'#d8f0ff',r:[[3.4,.10],[2.2,.16],[1.2,.3]],a:.85},{c:'#ffc830',r:[[5.4,.09],[3.8,.14],[2.4,.22],[1.3,.45]],a:1}];
/* the rim of picture s (z = its pixels per unit), in its own small canvas: made once per picture and kept with it */
function csRim(s,gl,z){const q=s.rim||(s.rim=[]);if(q[gl])return q[gl];const D=CSGL[gl],f=Math.min(1,2.5/z),u=z*f,m=Math.ceil(D.r[0][0]*u*1.3)+2,w=Math.ceil(s.w*f)+2*m,h=Math.ceil(s.h*f)+2*m,mk=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;c.g=c.getContext('2d');return c};
 const t=mk(),o=mk();t.g.drawImage(s.cv,0,0,s.w,s.h,m,m,s.w*f,s.h*f);t.g.globalCompositeOperation='source-in';t.g.fillStyle=D.c;t.g.fillRect(0,0,w,h);
 for(const [r,a] of D.r){o.g.globalAlpha=a*.5;for(let i=0;i<12;i++)o.g.drawImage(t,Math.cos(i*Math.PI/6)*r*u,Math.sin(i*Math.PI/6)*r*u)}return q[gl]={cv:o,m,f}}
/* draw it behind the picture, whose top left corner is at (x, y), z of its pixels to a unit there; big = how much bigger than in the world it's shown */
function csHalo(s,gl,x,y,z,big){if(!CSGL[gl]||!s||!s.cv)return;const R=csRim(s,gl,z*(big||1)),k=z*R.f,X=x-R.m/k,Y=y-R.m/k,w=R.cv.width/k,h=R.cv.height/k,t=performance.now()/1000,a=ctx.globalAlpha;
 ctx.globalAlpha=a*CSGL[gl].a*(gl===2?.82+.18*Math.sin(t*2.2):1);ctx.drawImage(R.cv,X,Y,w,h);
 if(gl===2){const p=t/2.6%1.6,H=R.cv.height;ctx.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const b=Math.max(0,Math.round((1.1-p*1.2+i*.05)*H)),e=Math.min(H,Math.round((1.15-p*1.2+i*.05)*H));if(e<=b)continue;ctx.globalAlpha=a*[.3,.65,1,.65,.3][i];ctx.drawImage(R.cv,0,b,R.cv.width,e-b,X,Y+b/k,w,(e-b)/k)}ctx.globalCompositeOperation='source-over'}
 ctx.globalAlpha=a}
const csZ=F=>{F.z=1;return F}; /* drawn with true depth (cmp3, picZ in 3d/engine.js) */
const csOf=ac=>{for(const i of ac||[])if(PCOS[i]&&PCOS[i].sh!=null)return PCOS[i].sh;return -1};
/* a player's look in costume k, with their own weapon and cape */
function csFit(L,k,s,w){const S=heroSpec(L,[-1,-1,-1],s,w);const A=CSFIT[k](S),B=CSLUX[k](S),two=n=>A[n]&&B[n]?(...a)=>A[n](...a).concat(B[n](...a)):B[n]||A[n];Object.assign(S,A,B,{body:two('body'),extra:two('extra')});
 if(S.nc)S.cape=null;else if(!L.cp&&S.oc){S.cape=S.oc[0];S.cft=S.oc[1];S.cem=S.oc[2]}if(S.hcut&&S.hair&&S.hair.s===5)S.hair=null;S.cfl=.3;S.cfb=S.robe?.16:0;return S} /* a mohawk is all under the hat; cfl, cfb: the cape swings clear of your heels and lies outside a robe */
const CSPAY=2000,csM=c=>'$'+(c/100).toFixed(2),csOwn=c=>cosOwn(c.i),csOn=c=>csOwn(c)&&cosOn(c.i);
let CSS=1,CSB=false,CSF=[]; /* the costume picked, asking to pay?, the little pictures */
const csOpen=()=>{if(!G)return;CSB=false;open({id:'csh'})};
const csSoon=()=>{note('The shop isn\'t open yet. Nothing can be bought for now.',3);sfx('click')};
function csBuy(c){if(!G.dev||csOwn(c))return false;const m=G.dev.pay==null?CSPAY:G.dev.pay;if(m<c.p){note('Not enough pretend money. Press + $20.',2.5);return false}
 G.dev.pay=m-c.p;G.cos=(G.cos||[]).concat(c.i);CSB=false;csWear(c);sfx('coin');note(c.n+' is yours! (pretend money)',3);return true}
function csWear(c){if(!csOwn(c))return;G.look.ac=[c.i];if(c.su)G.look.su=1;save()}
function csTake(){G.look.ac=[];save()}
/* back to the start: everything bought here is gone, and the money is back */
function csReset(){G.cos=(G.cos||[]).filter(i=>PCOS[i].sh==null);G.look.ac=(G.look.ac||[]).filter(i=>PCOS[i].sh==null);delete G.look.su;delete G.look.gx;G.dev.pay=CSPAY;CSB=false;save();sfx('click')}
/* a costume's little picture: you in it, made one a frame and kept while your look stays the same */
function csPic(k){const L=G.look,key=JSON.stringify([L.sex,L.skin,L.hair,L.hc,L.shirt,L.legs,L.body|0,SCL]);if(CSF.key!==key){CSF=[];CSF.key=key}if(CSF[k]||CSF.t===FEN.t)return CSF[k];CSF.t=FEN.t;
 const F=csZ(hum3(csSpec(L,k),pose3(8))),c0=CP3,s0=SP3,l0=LT3.slice();CP3=Math.cos(FENP);SP3=Math.sin(FENP);FENL.forEach((v,i)=>LT3[i]=v);
 try{CSF[k]=pic3(F,-.3,1.8*SCL,(L.body|0)===3?3:2,false)}finally{CP3=c0;SP3=s0;l0.forEach((v,i)=>LT3[i]=v)}return CSF[k]}
const csSpec=(L,k)=>{const S=csFit(L,k,'none',-1);S.wp=null;return S};
function shopCos(){const dev=!!G.dev,any=CSH.some(csOwn),c=CSH[CSS],own=csOwn(c),on=csOn(c),m=!dev||G.dev.pay==null?CSPAY:G.dev.pay;
 /* left: you in the costume you picked */
 card(12,88,262,406);fenStage(24,100,238,272,null,CSS); /* its effect is drawn in fenStage */
 btn(28,340,36,26,'<',()=>fenTurn(-1));btn(222,340,36,26,'>',()=>fenTurn(1));tx('Shown in place of your armour.',143,384,'#bbb',10,'center');tx('The armour still protects you.',143,398,'#bbb',10,'center');
 txFit((c.su?'★ ':'')+c.n,143,424,c.su?'#ffd860':'#fff',14,'center',240);
 if(CSB&&!own&&dev){btn(28,446,140,36,'Pay '+csM(c.p),()=>csBuy(c),'#3a6a30');btn(176,446,82,36,'Cancel',()=>{CSB=false})}
 else if(!own)btn(58,446,170,36,dev?'Buy · '+csM(c.p):csM(c.p)+' · coming soon',dev?()=>{CSB=true;sfx('click')}:csSoon,dev?'#6a5a20':'#4a4030');
 else btn(58,446,170,36,on?'Take off':'Wear',()=>{on?csTake():csWear(c);sfx('click')},on?null:'#3a6a30');
 /* right: the pretend purse, the Supporter Pack, the costumes */
 card(282,88,506,406);ctx.fillStyle=dev?'#5a1a4a':'#4a3a14';ctx.fillRect(292,98,486,22);tx(dev?'TEST SHOP: pretend money only. Nothing here costs real money.':'NOT OPEN YET: have a look round. Nothing can be bought for now.',535,113,dev?'#ffc8f0':'#ffe8a0',11,'center');
 if(dev){txFit('Pretend: '+csM(m),296,142,'#8fe08f',12,'left',106);btn(576,126,64,24,'+ $20',()=>{G.dev.pay=Math.min(99900,m+2000);save();sfx('coin')},'#2a5a30');btn(646,126,132,24,'Start over',csReset,'#5a2a2a')}else txFit(any?'Yours to turn on or off:':'Looks only, no extra power.',296,142,'#ddd',11,'left',190);
 btn(dev?408:646,126,dev?84:132,24,dev?'My packs':'My packs: on/off',()=>{CLV={s:-2,pg:0,left:0};sfx('click')},'#6a5020');if(any)btn(dev?498:560,126,dev?72:80,24,G.look.gx?'Glow: off':'Glow: on',csGlowSw,G.look.gx?null:'#3a6a30');
 const cell=(k,x,y,w,h)=>{const q=CSH[k],sel=k===CSS;card(x,y,w,h,sel);const p=csPic(k),px=q.su?x+48:x+w/2,py=q.su?y+h-18:y+70;ctx.save();ctx.beginPath();ctx.rect(x+2,y+2,w-4,h-4);ctx.clip();if(p&&p.cv){csHalo(p,q.su?2:1,px-p.ax/SCL,py-p.ay/SCL,SCL,1.8);ctx.drawImage(p.cv,px-p.ax/SCL,py-p.ay/SCL,p.w/SCL,p.h/SCL)}ctx.restore();
  const st=csOn(q)?'Wearing':csOwn(q)?'Yours':csM(q.p),sc=csOwn(q)?'#9d9':'#e8c020';
  if(q.su){tx('★ SUPPORTER PACK',x+100,y+28,'#ffd860',14);wrap(q.d,50).forEach((l,i)=>tx(l,x+100,y+48+i*14,'#ddd',10));tx('Thank you for keeping the game free for everyone.',x+100,y+84,'#a89878',10);tx(st,x+w-14,y+28,sc,14,'right')}
  else{txFit(q.n,x+w/2,y+h-22,'#fff',11,'center',w-8);tx(st,x+w/2,y+h-7,sc,11,'center')}
  BT.push({x,y,w,h,fn:()=>{CSS=k;CSB=false;sfx('click')}})};
 cell(0,292,158,486,96);for(let k=1;k<CSH.length;k++){const j=(k-1)%4,r=(k-1)>>2;if(r<2)cell(k,292+j*123,260+r*106,117,100+(r?0:0))}
 txFit(c.d,535,484,'#bbb',10,'center',490)}
/* the Supporter page of the completion log (it2, 2026-12-26: "a supporter section in the collection", "a way to turn them on and off"): the packs you own, each on or off, and the glow.
   Not part of the 100%: nothing you'd have to pay for counts. Everyone has the page (it2, 2026-12-27: "players should be able to enable or disable the glow as well as the costumes") */
const csSup=()=>!!G;
function drawSup(x,y,w,h){const n=CSH.filter(csOwn).length,g=csGlow();btn(x+14,y+8,70,24,'< Back',()=>{CLV={s:-1,pg:0,left:0};sfx('click')});tx('SUPPORTER',x+98,y+27,'#ffd860',16);tx(n+' of '+CSH.length+' packs yours',x+w-54,y+26,'#ddd',12,'right');
 inset(x+14,y+42,w-28,44,n&&!G.look.gx?'#3a3016':null);tx(n?(csOwn(CSH[0])?'Golden Supporter glow':'Soft pack glow'):'Any pack gives you a glow, the Supporter Pack a golden one',x+28,y+61,n?'#ffe080':'#ddd',13);tx(n?(g?'On: everyone sees it round you.':'Off: nobody sees it.'):'Looks only. The whole game stays free.',x+28,y+77,'#aaa',10);
 if(n)btn(x+w-150,y+50,124,28,g?'Glow: on':'Glow: off',csGlowSw,g?'#3a6a30':'#5a2a2a');
 const cw=(w-28-4*8)/5,ch=Math.floor((h-94-14-8)/2);CSF.t=-1;CSH.forEach((c,k)=>{const own=csOwn(c),on=csOn(c),bx=x+14+(k%5)*(cw+8),by=y+94+Math.floor(k/5)*(ch+8),p=csPic(k),cx=bx+cw/2,fy=by+ch-62;inset(bx,by,cw,ch,on?'#2c3418':own?'#3a3016':null);
  if(on||c.su&&own){ctx.strokeStyle=on?'#8fe08f':'#c8a040';ctx.lineWidth=1;ctx.strokeRect(bx+.5,by+.5,cw-1,ch-1)}
  if(p&&p.cv){ctx.globalAlpha=own?1:.3;if(own&&!G.look.gx)csHalo(p,c.su?2:1,cx-p.ax/SCL,fy-p.ay/SCL,SCL,1.8);ctx.drawImage(p.cv,cx-p.ax/SCL,fy-p.ay/SCL,p.w/SCL,p.h/SCL);ctx.globalAlpha=1}
  txFit((c.su?'★ ':'')+c.n,cx,by+ch-42,own?c.su?'#ffd860':'#fff':'#998',12,'center',cw-10);
  if(own)btn(bx+14,by+ch-34,cw-28,26,on?'On':'Off',()=>{on?csTake():csWear(c);sfx('click')},on?'#3a6a30':'#5a2a2a');else tx('Not yours yet',cx,by+ch-17,'#887',10,'center')});
 {const bx=x+14+4*(cw+8),by=y+94+ch+8;btn(bx+14,by+ch/2-28,cw-28,30,'See the shop',()=>{CLV=null;if(state!=='shop')csOpen()});tx('One costume',bx+cw/2,by+ch/2+24,'#aaa',10,'center');tx('at a time',bx+cw/2,by+ch/2+38,'#aaa',10,'center')}}
SHOPFN.csh=shopCos;NAME.csh='COSTUME SHOP';GREET.csh='Looks only. The whole game stays free. Every pack adds a glow round you.';
/* Odette Plume's show at the bank square: two stands with a figure each, trying on the costumes in turn. Show only, nothing solid */
const CSPOD=[[534,252,0],[592,258,4]],CSPL=[{sex:1,skin:1,hair:2,hc:3,shirt:0,legs:5,body:0},{sex:0,skin:2,hair:1,hc:1,shirt:0,legs:5,body:0}];
const POD3=()=>[].concat(lat3(0,0,0,15,14,3,18,'#5a3a1e'),lat3(0,3,0,13,13,2,18,'#7a2a5a'),lat3(0,5,0,13.4,13.4,.7,18,'#e8c040'));
function drawCsPod(i){const [x,y,o]=CSPOD[i],k=(Math.floor(Date.now()/8000)+o)%CSH.length,at=WO[DZ]||[0,0],z=DZ,f=()=>{const d=DZ;DZ=z;U3(x,y);sh3(x,y,15);m3('cspod',POD3,x,y,CAMYAW,8,false,{st:1});U1(x,y);const fy=y-5.7*CP3;csFx(k,x,fy,1,true);U3(x,y);
  m3('cspod:'+i+':'+k,po=>csZ(hum3(csSpec(CSPL[i],k),po)),x,y,yaw3(0,1),8,false,{gl:CSH[k].su?2:1,dy:-5.7*CP3});U1(x,y);csFx(k,x,fy,1,false);DZ=d};
 if(V3W)UP3.push({wx:at[0]+x,wy:at[1]+y,f:()=>{OX3=at[0];OY3=at[1];f()}})}
