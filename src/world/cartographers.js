/* ---- cartographers and the fog on the big map (it2, 2026-12-19) ----
   The map is blacked out land by land; borders and names still show. A land ("unit") is a country's part (gCt 1-7), or outside
   the countries a named region (10 + its REG index); -1 (the sea, scraps of no one's land) is never fogged.
   You see a land once it is mapped (G.mapu): your home land from the start, older characters every land with a teleport stone they
   know. Walking clears the fog around you (G.fog: FOGS px squares, bits in base64). A cartographer (npcs/cartographer-*.js, ids cg0..)
   stands by every town's stone and gives two jobs, kill some of his land's monsters or bring some of its ore or logs: the first maps
   his land, the second marks the way to the nearest town in a land you haven't mapped (G.cgt: [his id, that cartographer's id]).
   G.cg[id] = {s: jobs done, on: 1 = the current one taken, n: kills so far}. All on your own screen: nothing here is in the shared world */
const FOGS=512,FOGW=Math.ceil((WX1-WX0)/FOGS),FOGH=Math.ceil((WY1-WY0)/FOGS),FOGR=2.3;
const fogUq=q=>{const c=WGC[q]>>5;if(c)return c;const r=(WGC[q]&31)-1;return r>=0?10+r:-1};
const fogU=(x,y)=>{const i=Math.floor((x-WGX0)/WCELL),j=Math.floor((y-WGY0)/WCELL);if(i<0||j<0||i>=WGW||j>=WGH)return -1;const q=j*WGW+i;return WGF[q]&1?-1:fogUq(q)};
const fogUN=u=>u===2?'The northern Human lands':u===4?'The southern Elven lands':u>0&&u<10?CTYN[u]:u>=10&&REG[u-10]?REG[u-10][0]:'the wild';
let FOGG=null,FOGB=new Uint8Array(FOGW*FOGH),MFOGC=null,FOGD=true,FOGT=0,FOGUN=null,FUE=null,FUB=null,CGLIST=null;
const fogB64=b=>{let s='';for(let i=0;i<b.length;i+=4096)s+=String.fromCharCode.apply(null,b.subarray(i,i+4096));return btoa(s)};
function fogSync(){if(!G||FOGG===G)return;FOGG=G;FOGD=true;FOGB=new Uint8Array(FOGW*FOGH);
 if(typeof G.fog==='string'&&G.fog){try{const s=atob(G.fog);for(let i=0;i<s.length&&i*8<FOGB.length;i++){const v=s.charCodeAt(i);for(let k=0;k<8;k++)if(v>>k&1)FOGB[i*8+k]=1}}catch(e){}}
 if(!Array.isArray(G.mapu)){const S_=new Set([fogU(WO[0][0]+340,WO[0][1]+250)]); /* the home land, and (it2, 4a) every land you know a teleport stone in */
  for(const t of TPS)if(tpsHas(t.id)&&WO[t.z])S_.add(fogU(WO[t.z][0]+t.x,WO[t.z][1]+t.y));S_.delete(-1);G.mapu=[...S_]}
 if(!G.cg||typeof G.cg!=='object')G.cg={};if(!Array.isArray(G.cgt))G.cgt=[]}
const fogMapped=u=>u<0||(G&&Array.isArray(G.mapu)&&G.mapu.includes(u));
const fogCell=(x,y)=>{const i=Math.floor((x-WX0)/FOGS),j=Math.floor((y-WY0)/FOGS);return i<0||j<0||i>=FOGW||j>=FOGH?-1:j*FOGW+i};
/* is this world spot still black on your map? */
function fogHid(x,y){if(!G||G.dev)return false; /* (dev mode shows the whole map, it2) */fogSync();const c=fogCell(x,y);if(c>=0&&FOGB[c])return false;return !fogMapped(fogU(x,y))}
function fogSave(){const b=new Uint8Array(Math.ceil(FOGB.length/8));for(let i=0;i<FOGB.length;i++)if(FOGB[i])b[i>>3]|=1<<(i&7);G.fog=fogB64(b)}
function fogOpen(x,y,r){let n=0;const ci=Math.floor((x-WX0)/FOGS),cj=Math.floor((y-WY0)/FOGS),R_=Math.ceil(r);for(let j=-R_;j<=R_;j++)for(let i=-R_;i<=R_;i++){if(i*i+j*j>r*r)continue;const a=ci+i,b=cj+j;if(a<0||b<0||a>=FOGW||b>=FOGH)continue;const q=b*FOGW+a;if(!FOGB[q]){FOGB[q]=1;n++}}
 if(n){FOGD=true;fogSave()}return n}
/* walking clears the fog around you, out in the world (not in dungeons, caves or the realm) */
function fogStep(dt){if(state!=='town'||!P||!G)return;fogSync();FOGT-=dt;if(FOGT>0)return;FOGT=.4;if(CVZ(P.zn)||rlIn(P))return;const q=WO[P.zn];if(!q)return;fogOpen(q[0]+P.x,q[1]+P.y,FOGR)}
let FOGDV=false;function fogCanvas(){const dev=!!G.dev;if(dev!==FOGDV){FOGDV=dev;FOGD=true}if(MFOGC&&!FOGD)return MFOGC;FOGD=false;if(!MFOGC){MFOGC=document.createElement('canvas');MFOGC.width=FOGW;MFOGC.height=FOGH}
 if(!FOGUN){FOGUN=new Int8Array(FOGW*FOGH);for(let j=0;j<FOGH;j++)for(let i=0;i<FOGW;i++)FOGUN[j*FOGW+i]=fogU(WX0+(i+.5)*FOGS,WY0+(j+.5)*FOGS)}
 const g=MFOGC.getContext('2d'),im=g.createImageData(FOGW,FOGH),d=im.data;
 for(let q=0;q<FOGW*FOGH;q++){const vis=dev||FOGB[q]||fogMapped(FOGUN[q]);d[q*4]=16;d[q*4+1]=12;d[q*4+2]=8;d[q*4+3]=vis?0:255}g.putImageData(im,0,0);return MFOGC}
/* the edges between lands, drawn over the fog so the borders always show */
function fogBorders(k){if(FUB&&FUB.k===k)return FUB.p;if(!FUE){FUE=[];const u=q=>WGF[q]&1?-1:fogUq(q);for(let j=0;j<WGH-1;j++)for(let i=0;i<WGW-1;i++){const q=j*WGW+i,a=u(q),r=u(q+1),d=u(q+WGW);if(a>=0&&r>=0&&a!==r)FUE.push(i,j,1);if(a>=0&&d>=0&&a!==d)FUE.push(i,j,0)}}
 const p=new Path2D(),c=WCELL*k,per=Math.max(4,Math.round(14/c));for(let n=0;n<FUE.length;n+=3){const i=FUE[n],j=FUE[n+1];if((i+j)%per>=per*.7)continue;if(FUE[n+2])p.rect((i+1)*c-1,j*c,2,Math.max(c,2));else p.rect(i*c,(j+1)*c-1,Math.max(c,2),2)}FUB={k,p};return p}
function fogDraw(x0,y0,k){if(!G)return;fogSync();const C=fogCanvas();ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(C,0,0,FOGW,FOGH,x0,y0,FOGW*FOGS*k,FOGH*FOGS*k);
 ctx.translate(x0+(WGX0-WX0)*k,y0+(WGY0-WY0)*k);ctx.fillStyle='rgba(232,192,112,.75)';ctx.fill(fogBorders(k));ctx.restore()}
/* the ways the cartographers marked (after mapDetail, which starts the hover list over) */
function fogRoutes(x0,y0,k){if(!G)return;fogSync();for(const [a,b] of G.cgt){const A_=cgOf(a),B_=cgOf(b);if(!A_||!B_)continue;const ax=x0+(A_.wx-WX0)*k,ay=y0+(A_.wy-WY0)*k,bx=x0+(B_.wx-WX0)*k,by=y0+(B_.wy-WY0)*k; /* the way a cartographer marked: a dotted line and a flag */
  ctx.save();ctx.setLineDash([5,5]);ctx.lineWidth=2.5;ctx.strokeStyle='rgba(20,10,4,.8)';ctx.beginPath();ctx.moveTo(ax,ay);ctx.lineTo(bx,by);ctx.stroke();ctx.lineWidth=1.5;ctx.strokeStyle='#ff5a3a';ctx.stroke();ctx.restore();
  ctx.fillStyle='#2a1a0a';ctx.fillRect(Math.round(bx)-1,Math.round(by)-12,2,12);ctx.fillStyle='#ff5a3a';ctx.beginPath();ctx.moveTo(bx+1,by-12);ctx.lineTo(bx+9,by-9);ctx.lineTo(bx+1,by-6);ctx.fill();
  MTIPS.push({x:bx,y:by,n:'Marked by '+A_.n+': '+B_.town+' ('+fogUN(B_.u)+')'})}}
/* the small map in the corner: the same fog */
function fogMini(sx,sy,mw,mh,k){if(!G)return;fogSync();const C=fogCanvas(),f=1/(FOGS*k);ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(C,sx*f,sy*f,mw*f,mh*f,0,0,mw,mh);ctx.restore()}

/* ---- the cartographers ---- */
function cgList(){if(CGLIST)return CGLIST;CGLIST=NPCREG.filter(o=>/^cg\d+$/.test(o.id)).map(o=>{const z=o.where.zone||0,q=WO[z]||[0,0],wx=q[0]+o.where.x,wy=q[1]+o.where.y;
  let t=null,bd=1e9;for(const s of TPS){if(s.z!==z)continue;const d=Math.hypot(s.x-o.where.x,s.y-o.where.y);if(d<bd){bd=d;t=s}}
  return {id:o.id,n:o.name,town:t?t.n.replace(/^The /,'the '):'his town',wx,wy,u:fogU(wx,wy),k:+o.id.slice(2)}});return CGLIST}
const cgOf=id=>cgList().find(c=>c.id===id);
/* what can be killed, and what dug or chopped, in a land: the easiest first */
function cgFoes(u){const L=[],seen=new Set();for(const h of HUNT){if(h[0]===RLM||!WO[h[0]]||CVZ(h[0]))continue;const d=ANI[h[1]];if(!d||d.mb||d.rb||seen.has(h[1]))continue;
  if(fogU(WO[h[0]][0]+h[2],WO[h[0]][1]+h[3])!==u)continue;seen.add(h[1]);L.push({t:h[1],lv:(d.mon?0:1000)+(d.cl||d.lv||1)})}return L.sort((a,b)=>a.lv-b.lv)}
function cgGoods(u){const L=[],seen=new Set(),add=(id,lv)=>{if(seen.has(id))return;seen.add(id);L.push({id,lv})};
 for(const z in ROCKS){if(!Array.isArray(ROCKS[z])||!WO[z]||CVZ(+z))continue;for(const r of ROCKS[z]){if(r.k==='gem'||!rockO(r))continue;if(fogU(WO[z][0]+r.x,WO[z][1]+r.y)===u)add(rockId(r),rockO(r).lv||1)}}
 for(const z in CHOPT){if(!Array.isArray(CHOPT[z])||!WO[z]||CVZ(+z))continue;for(const t of CHOPT[z]){const T_=TREES[t.k];if(T_&&fogU(WO[z][0]+t.x,WO[z][1]+t.y)===u)add('l:'+T_.log,T_.lv||1)}}
 return L.sort((a,b)=>a.lv-b.lv)}
/* his two jobs: kill 3, or bring 5; which comes first goes by his number. Nothing to do in his land = no job, just talk */
function cgJobs(c){if(c.jobs)return c.jobs;const F=cgFoes(c.u),D=cgGoods(c.u),J=[];for(let s=0;s<2;s++){const kill=(c.k+s)%2===0;
  if(kill&&F.length||!D.length&&F.length){const f=F[Math.min(s,F.length-1)];J.push({k:'kill',t:f.t,need:3})}else if(D.length){const d=D[Math.min(s,D.length-1)];J.push({k:'bring',id:d.id,need:5})}else J.push({k:'talk'})}
 return c.jobs=J}
const cgSt=c=>{fogSync();const g=G.cg[c.id]||{s:0};return g.s===0&&fogMapped(c.u)?Math.max(1,g.s):g.s};
/* the nearest cartographer in a land you haven't mapped (and nobody has pointed you to) */
function cgNext(c){let b=null,bd=1e18;for(const o of cgList()){if(o===c||o.u<0||fogMapped(o.u)||G.cgt.some(q=>cgOf(q[1])&&cgOf(q[1]).u===o.u))continue;const d=(o.wx-c.wx)**2+(o.wy-c.wy)**2;if(d<bd){bd=d;b=o}}return b}
const cgPl=n=>/man$/.test(n)?n.replace(/man$/,'men'):/f$/.test(n)?n.replace(/f$/,'ves'):/(s|x|ch|sh)$/.test(n)?n+'es':/[^aeiou]y$/.test(n)?n.slice(0,-1)+'ies':n+'s';
const cgIn=u=>fogUN(u).replace(/^The /,'the ');
const cgJobTxt=j=>j.k==='kill'?'Kill '+j.need+' '+cgPl(ANI[j.t].n.replace(/ \(lvl \d+\)/,'').toLowerCase()):j.k==='bring'?'Bring me '+j.need+' '+iName(j.id).toLowerCase():'Just hear me out';
/* a monster brought down: counts for any cartographer's kill job you have taken, in his land */
function cgKill(a){if(!G||!G.cg)return;const q=WO[a.z];if(!q)return;const u=fogU(q[0]+a.x,q[1]+a.y);
 for(const id in G.cg){const g=G.cg[id],c=cgOf(id);if(!g||!g.on||!c||c.u!==u)continue;const j=cgJobs(c)[cgSt(c)];if(!j||j.k!=='kill'||j.t!==a.t||g.n>=j.need)continue;g.n=(g.n||0)+1;
  note(g.n>=j.need?'That\'s enough for '+c.n+'. Go back and tell them!':c.n+'\'s job: '+g.n+' / '+j.need,2.5)}}
function cgTake(c){const g=G.cg[c.id]=G.cg[c.id]||{s:0};g.s=cgSt(c);g.on=1;g.n=0;save()}
function cgDone(c){const s=cgSt(c),j=cgJobs(c)[s],g=G.cg[c.id]=G.cg[c.id]||{s:0};g.s=s;
 if(j.k==='bring'){if(hasN(j.id)<j.need)return note('You need '+j.need+' '+iName(j.id).toLowerCase()+'.',2.5);takeId(j.id,j.need)}else if(j.k==='kill'&&(g.n||0)<j.need)return;
 g.on=0;g.n=0;g.s=s+1;sfx('coin');
 if(s===0){if(!G.mapu.includes(c.u))G.mapu.push(c.u);FOGD=true;MICO=null;note(c.n+' marks '+cgIn(c.u)+' on your map. Press N to see it.',4)}
 else{const o=cgNext(c);if(o){G.cgt.push([c.id,o.id]);fogOpen(o.wx,o.wy,2.5);note(c.n+' marks the way to '+o.town+' on your map. Press N to see it.',4)}else note('"You\'ve seen more of the world than I have!" '+c.n+' has nothing more to mark.',4)}
 save()}
/* the screen: the jobs, one after the other */
function shopCarto(){const c=cgOf(tab);if(!c)return shopVil();fogSync();const s=cgSt(c),g=G.cg[c.id]||{},x=W/2-290,w=580,L=[],y0=104;card(x,y0,w,300);
 const nm=fogUN(c.u),mapped=G.mapu.filter(u=>u>=0).length;let hd,bt=null;
 if(s>=2){const t=G.cgt.find(q=>q[0]===c.id),o=t&&cgOf(t[1]);hd=o?'"The way to '+o.town+' is on your map."':'"I\'ve nothing more to mark for you."';
  L.push(o?'Look for the red flag on your map (N). '+o.n+' the cartographer there':'',o?'can map '+cgIn(o.u)+' for you.':'You know more of the world than I do!')}
 else{const j=cgJobs(c)[s];hd=s===0?'"'+nm+' is blank on your map. Help me and I\'ll fill it in."':'"Help me once more and I\'ll show you the way to new lands."';
  L.push(s===0?'Do this job and '+c.n.split(' ')[0]+' draws '+nm+' on your map:':'Do this job and '+c.n.split(' ')[0]+' marks the way to the nearest town','');if(s===1)L[1]='in a land you haven\'t mapped yet:';
  L.push('',cgJobTxt(j)+(j.k==='kill'?' in '+cgIn(c.u)+'.':j.k==='bring'?' (from '+cgIn(c.u)+').':'.'));
  if(j.k==='talk')bt=['Tell me',()=>{G.cg[c.id]={s,on:1,n:0};cgDone(c)}];
  else if(!g.on)bt=['I\'ll do it',()=>cgTake(c)];
  else if(j.k==='kill'){L.push('Killed so far: '+(g.n||0)+' / '+j.need);if((g.n||0)>=j.need)bt=['Report back',()=>cgDone(c)]}
  else{const h=hasN(j.id);L.push('You have '+Math.min(h,j.need)+' / '+j.need);if(h>=j.need)bt=['Hand them over',()=>cgDone(c)]}}
 txFit(hd,W/2,y0+32,'#ffe8a8',13,'center',w-24);L.forEach((l,i)=>txFit(l,W/2,y0+64+i*17,i===3&&s<2?'#fff':'#ddd',i===3&&s<2?13:11,'center',w-24)); /* long land names: smaller, not past the card */
 if(bt)btn(W/2-100,y0+190,200,38,bt[0],bt[1],'#3a6a30');
 tx('Lands on your map: '+mapped+' of '+cgLands().length+'.  Walking clears the fog around you, too.',W/2,y0+272,'#b8a880',10,'center')}
let CGL=null;const cgLands=()=>CGL||(CGL=(()=>{const S_=new Set();for(let q=0;q<WGW*WGH;q+=7)if(!(WGF[q]&1)){const u=fogUq(q);if(u>=0)S_.add(u)}return [...S_]})());
