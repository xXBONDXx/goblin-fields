/* ===== the Gloamdeep ===== its ground plan is data/gloam-data.js. Here: its creatures (levels 30 to 99, tougher the further in), the Gloam Mother, and
   the treasure chests: a chest opens once everything that lives in its room is dead, and fills again after DPWT minutes (G.dpc, each player's own).
   Guards stay dead for 3 minutes (dpGuard, part of the online world). Loaded before world/realm.js; no doubles in the Forgotten Realm (nrl) */
{const m=(t,n,cl,s,o)=>{ANI[t]=Object.assign({n:n+' (lvl '+cl+')',lv:1,xp:0,b:'semi',p:0,hide:'claw',mon:1,cl,rg:'gloam',nrl:1},s,o||{})};
 m('gcrawl','Cave crawler',30,{hp:290,d:15,sp:115,r:13,c:'#4a3a34'});m('gflit','Gloom bat',34,{hp:220,d:17,sp:140,r:10,c:'#4a3a5a'});
 m('grot','Deep ghoul',50,{hp:640,d:27,sp:95,r:14,c:'#5a7a70'});m('gspit','Web spitter',54,{hp:520,d:28,sp:85,r:13,c:'#6a6a4a',rng:185});
 m('gtroll','Gloom troll',70,{hp:1150,d:38,sp:75,r:20,c:'#4a5a6a'},{big:1});m('gshade','Cave shade',74,{hp:820,d:40,sp:100,r:13,c:'#4a6a8a',rng:195,mag:1});
 m('gcryst','Crystal golem',84,{hp:1600,d:47,sp:58,r:20,c:'#58b8e8'},{big:1});m('gstalk','Hollow stalker',88,{hp:1200,d:49,sp:130,r:16,c:'#3a3a4a'});
 m('gdelve','Lost delver',94,{hp:1500,d:53,sp:85,r:14,c:'#a8a890'});m('gcall','Gloam caller',97,{hp:1150,d:55,sp:90,r:13,c:'#6a4a9a',rng:205,mag:1});
 m('gmoth','The Gloam Mother',99,{hp:8200,d:50,sp:92,r:30,c:'#3a2a5a'},{b:'agg',mb:1,big:1,np:1})}
Object.assign(CAVE3,{
 gcrawl:{spider:1,h:.8,c:'#4a3a34',lc:'#33261f',mark:'#6ac8e8'},gflit:{bat:1,h:1},
 grot:{...CAVE3.ghoul,h:1.3,sk:'#5a7a70',arm:'#5a7a70',top:'#24302e',bot:'#1c2624',eye:'#6af0ff'},gspit:{spider:1,h:.95,c:'#6a6a4a',lc:'#4a4a34',eye:'#a0ff60',spin:1},
 gtroll:{...CAVE3.troll,sk:'#4a5a6a',top:'#3a3a44',bot:'#2a2c34',arm:'#4a5a6a',earc:'#4a5a6a',belly:'#6a7a8a',eye:'#6af0ff',eg:1},
 gshade:{...CAVE3.wraith,robe:'#24405a',top:'#2e5070',hood:'#1a2e44',eye:'#8ae8ff'},
 gcryst:{...MON3.golem,hum:1,h:1.7,sk:'#4a5a6e',top:'#4a5a6e',bot:'#364456',arm:'#58b8e8',boot:'#2a3644',eye:'#c8f4ff',eg:1},
 gstalk:{...CAVE3.werewolf,h:1.6,sk:'#3a3a4a',top:'#3a3a4a',bot:'#2a2a36',arm:'#3a3a4a',belly:'#565668',eye:'#6af0ff'},
 gdelve:{...MON3.bonearcher,hum:1,h:1.15,wp:'pick',wc:'#9aa0a8',helm:{c:'#c8a040'},eye:'#6af0ff',eg:1},
 gcall:{...MON3.wizard,hum:1,h:1.15,robe:'#2e1a4a',trim:'#6ac8e8',top:'#3a2260',arm:'#3a2260',sk:'#b8b0c8',orb:'#6ae8ff',hat:undefined,hood:'#1e1034'},
 gmoth:{spider:1,h:2.6,c:'#3a2a5a',lc:'#261a40',mark:'#6ae8ff',eye:'#a0f4ff'}});
const DPB0=HUNT.length;HUNT.push([DPZ,'gmoth',500,1130]); /* she comes first: DPB0 is her place in A */
for(const [t,L] of [['gcrawl',[[400,400],[500,290],[800,310]]],['gflit',[[700,200],[830,240]]], /* the way: the first caves */
 ['grot',[[1130,280],[1250,390],[1490,300],[520,770],[620,740]]],['gspit',[[1570,250],[560,800]]], /* the middle, and the Grotto */
 ['gtroll',[[1910,280],[2370,470],[1130,690]]],['gshade',[[2020,380],[2470,470],[1230,680],[1180,640]]], /* deeper, and the Web Pit */
 ['gcryst',[[2430,900],[2110,930],[1850,690]]],['gstalk',[[2530,820],[2010,1030],[1950,690],[1900,650]]],
 ['gdelve',[[1550,1070],[1210,1040],[2410,1340],[2530,1340]]],['gcall',[[1660,1100],[1160,960],[2470,1300],[640,1290]]]])for(const [x,y] of L)HUNT.push([DPZ,t,x,y]);
ARTS.push({n:'Gloamheart',cost:190000,d:'+27% damage, all styles',k:'dmg',v:.27,q:'',bd:'gmoth'}); /* last in ARTS, so nobody's artifacts change */
/* the Gloam Mother's webs (2026-12-23: a scripted player who walked in a circle was never touched, one who stood still always lost). In turn: webs that
   burst under everyone and where they're heading, and three strands thrown at whoever she's after. Quicker below half health. Part of the online world */
/* the pounce (it2, 2026-12-24: "make gloam mother harder"; a bow or a staff beat her just by walking in circles): keep further than GMFAR away and she
   runs faster (GMRUN), and in turn drops webs all round you with one gap (GMCAGE away) and leaps to where you're heading, with strands flying out from where
   she lands. Up close she never does either, so melee's fight is nearly as it was. Scripted level 99 players with 20 food: walking in circles loses,
   stepping off the marks wins most fights with about half the food left */
const GMHIT=[36,42,48],GMFAR=80,GMCAGE=100,GMRUN=1.3,GMLEAP=2; /* GMLEAP: the u of a spot (RZ kind 0) that she lands on */
function gmLand(a,z){if(a.rt)return;if(atMe(a.z)){burst(a.x,a.y,14,['#6ae8ff','#c8f4ff'],160,.4);if(HV.length<80)HV.push({x:a.x,y:a.y-14,tx:z.x,ty:z.y-14,t0:performance.now(),s:'magic',c:'#c8f4ff',en:1})}a.x=z.x;a.y=z.y;a.sk=0;a.cd=Math.max(a.cd,.5);for(let i=0;i<6;i++){const t=i*1.0472+.4;rz(1,z.x,z.y,z.x+dcos(t)*330,z.y+dsin(t)*330,20,.75,.5,GMHIT[1],a.id,.5)}if(atMe(a.z)){sfx('boss',60);shake=Math.max(shake,7)}}
function gmStep(a,tp,dt){RZZ=a.z;if(!tp||a.rt){a.bn=0;a.bq=0;return}
 if(!(a.bn>0)&&!(a.bq>0)){a.bq=2;if(tp===P&&!quiet)note('The Gloam Mother! Step off the marked ground before her webs burst. Keep far away and she pounces!',5)}
 a.bq-=dt;if(a.bq>0)return;a.bn=(a.bn|0)+1;const ra=a.hp<aMax(a)/2,id=a.id;const far=dist(tp.x,tp.y,a.x,a.y)>GMFAR;a.bq=far?ra?1.3:1.7:ra?1.9:2.6;
 if(far&&a.bn%2){const g0=Math.floor(SR(0,8));for(let i=0;i<8;i++)if(i!==g0&&i!==(g0+1)%8){const t=i*.7854;rz(0,tp.x+dcos(t)*GMCAGE,tp.y+dsin(t)*GMCAGE,0,0,42,.8,2,GMHIT[0],id)}return} /* webs all round you, with one gap */
 if(far){const [ux,uy]=tp.ix||tp.iy?unit(tp.ix,tp.iy):[0,0];let x=tp.x+ux*95,y=tp.y+uy*95;if(!cvOK(a.z,x,y)){x=tp.x;y=tp.y}rz(0,x,y,GMLEAP,0,76,.9,.3,GMHIT[2],id);if(atMe(a.z))sfx('boss',60);return}
 if(a.bn%3){for(const p of PL)if(rbP(p)&&dist(p.x,p.y,a.x,a.y)<700){const m=p.ix||p.iy?1:0,[ux,uy]=m?unit(p.ix,p.iy):[0,0];rz(0,p.x,p.y,0,0,50,1.1,1.2,GMHIT[0],id);if(m)rz(0,p.x+ux*150,p.y+uy*150,0,0,54,1.1,1.2,GMHIT[0],id);if(ra)rz(0,p.x+SR(-120,120),p.y+SR(-120,120),0,0,46,1.3,1.2,GMHIT[0],id)}}
 else{const [ux,uy]=unit(tp.x-a.x,tp.y-a.y);for(const g of[-.5,0,.5]){const c=dcos(g),s=dsin(g);rz(1,a.x,a.y,a.x+(ux*c-uy*s)*420,a.y+(ux*s+uy*c)*420,22,.95,.6,GMHIT[1],id,.6)}if(atMe(a.z))sfx('boss',60)}}
/* ---- the rooms ---- */
const DPWT=30; /* minutes until a chest is full again */
const dpIn=(x,y)=>DPR.findIndex(r=>(x-r.x)*(x-r.x)+(y-r.y)*(y-r.y)<r.r*r.r);
const dpGuard=a=>a.z===DPZ&&dpIn(a.hx,a.hy)>=0;
const dpLeft=i=>A.reduce((n,a)=>n+(a.z===DPZ&&dpIn(a.hx,a.hy)===i&&!(a.dead>0)?1:0),0); /* guards still standing */
const dpWait=i=>Math.max(0,DPWT*6e4-(Date.now()-((G.dpc||[])[i]||0)));
const dpNear=()=>state==='town'&&P&&P.zn===DPZ?DPR.findIndex(r=>Math.hypot(r.c[0]-P.x,r.c[1]+14-P.y)<52):-1;
/* what's inside, by room: coins, then [item, how many, chance]; gems and enhanced gems on top */
const DPLT=[{c:[900,1600],g:3,L:[['F:frag0',1,.35]]},{c:[2200,3400],g:2,L:[['F:frag0',1,1],['F:frag1',1,.15]]},{c:[4200,6200],g:2,L:[['F:frag1',1,.5],['F:gshard',1,1]],e:1/60},
 {c:[7500,10500],g:3,L:[['F:frag1',1,1],['F:frag2',1,.15],['F:gshard',2,1]],e:1/35},{c:[14000,20000],g:4,L:[['F:frag2',1,.5],['F:gshard',4,1]],e:1/12}];
/* a cut-ready gem, whatever your Mining level: better kinds in better rooms, the good ones rarer */
function dpGem(q){const L=GEMK.filter(g=>GEMS[g].lv<=45+q*20);let s=0;for(const g of L)s+=1/GEMS[g].lv;let v=Math.random()*s;for(const g of L){v-=1/GEMS[g].lv;if(v<=0)return 'G:'+g}return 'G:'+L[0]}
function dpUse(){const i=dpNear();if(i<0)return;const n=dpLeft(i),w=dpWait(i),r=DPR[i];
 if(n)return note(n===1?'Something in this room still guards the chest.':n+' guards still stand between you and the chest.',2.5);
 if(w>0)return note('Empty. It will be full again in '+Math.ceil(w/6e4)+' minutes.',2.5);
 const T_=DPLT[r.q],got={},add=(id,k)=>{for(let j=0;j<k;j++)if(!invAdd(id))G.claim.push(id);G.log[id]=1;got[id]=(got[id]||0)+k};
 const c=Math.round((T_.c[0]+Math.random()*(T_.c[1]-T_.c[0]))*(1+P.kit.coin)*dv('gold'));G.purse=(G.purse||0)+c;
 for(let j=0;j<T_.g;j++)add(dpGem(r.q),1);for(const [id,k,p] of T_.L)if(Math.random()<p)add(id,k);
 if(T_.e&&Math.random()<T_.e){const K=Object.keys(GMK).filter(k=>GMK[k].s),id='J:'+K[Math.floor(Math.random()*K.length)];add(id,1);rarePop(id)}
 if(!Array.isArray(G.dpc))G.dpc=[];for(let j=0;j<DPR.length;j++)G.dpc[j]=G.dpc[j]||0;G.dpc[i]=Date.now();
 sfx('boss');burst(P.x,P.y-30,30,['#ffd84a','#6ae8ff'],180,1,60);note(r.n+': '+c.toLocaleString()+' coins, '+Object.keys(got).map(id=>got[id]+' x '+iName(id).toLowerCase()).join(', ')+'!',6);save()}
/* ---- how it looks ---- */
const gmChest3=o=>o?hdChest3():[].concat(box3(-14,0,-9,14,12,9,'#3a3448'),box3(-14.5,12,-9.5,14.5,16,9.5,'#4c4660'),box3(-15,4,-9.7,15,6,9.7,'#6ac8e8'),box3(-2.4,6,9.2,2.4,12,10,'#c8f4ff',1));
const GMCRY=[[470,660],[660,660],[500,820],[650,800],[1090,620],[1270,740],[1810,640],[1980,760],[2370,1420],[2580,1400],[330,1050],[700,1090],[380,1350],[680,1330],[520,990]];
function gmDraw(z,t){if(z!==DPZ)return;
 for(const [x,y] of GMCRY)UP3.push({wx:x,wy:y,f:()=>{U3(x,y);m3('ecry1',()=>ecry3(1),x,y,CAMYAW,8,false,{st:1});litW(x,y,12,60+8*Math.sin(t*1.3+x),'120,210,255')}});
 DPR.forEach((r,i)=>UP3.push({wx:r.c[0],wy:r.c[1],f:()=>{const [x,y]=r.c,n=dpLeft(i),w=dpWait(i),go=!n&&!w;U3(x,y);if(go)litW(x,y,20,110,'255,215,110');sh3(x,y,16);m3('gmch'+(go?1:0),()=>gmChest3(go),x,y,CAMYAW,8,false,{st:1});
  UIQ.push(()=>{const [a,b]=w2s(x,y);tx(r.n.toUpperCase(),a,b-58*ZM,'#c8f4ff',10,'center');tx(go?'Open!':n?n+(n===1?' guard left':' guards left'):'full again in '+Math.ceil(w/6e4)+' min',a,b-58*ZM+12,go?'#ffe070':n?'#ff9a80':'#aab',9,'center')})}}))}
