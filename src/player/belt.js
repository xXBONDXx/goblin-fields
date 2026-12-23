/* ---- the utility belt (it2, 2026-12-23: "a belt for potions and tools"; 1a: a quest gives the first, then you craft two better ones) ----
   G.belt = {t: 0 none, 1-3 which; p: potion slots, each null or [id, how many] (BLTP potions at most); l: the tools on it (ids)}. Your own save only.
   Potions on it are drunk with 5 to 0 or a click on the slots under the HP orb. Tools on it count as in your bag: everything that
   looks for a tool must look through bagT(), not G.inv. The belt stays on you when you fall, also in the realm. beltFix is in save/save.js */
const BLT=[null,{n:'Utility belt',p:2,l:3},{n:'Reinforced belt',p:4,l:5},{n:'Master\'s belt',p:6,l:8}],BLTP=5,BLTT='xyotCHk';
CRM.belt2={n:'Reinforced belt',p:4000,d:'Click it to wear it in place of your utility belt: 4 potion slots, 5 tools'};
CRM.belt3={n:'Master\'s belt',p:30000,d:'Click it to wear it in place of your reinforced belt: 6 potion slots, 8 tools'};
const bagT=()=>G.belt&&G.belt.l.length?G.inv.concat(G.belt.l):G.inv;
const beltTool=v=>{if(!v||isGold(v))return false;const b=sBase(v);return BLTT.includes(v[0])&&v[1]===':'&&qty(v)===1||b==='F:pan'||b==='F:tinder'||b==='i:3'},
 beltPot=v=>!!v&&!isGold(v)&&(sBase(v)==='p:pray'||v[0]==='O'&&!v.startsWith('O:kit')&&phM(sBase(v))!==9),
 beltCan=v=>!!(G.belt&&G.belt.t&&(beltTool(v)||beltPot(v)));
/* from bag slot i to the belt: a tool, or as many of a potion as fit in one slot */
function beltPut(i){const v=G.inv[i],B=G.belt,D=BLT[B&&B.t];if(!D||!v)return;const b=sBase(v);
 if(beltTool(v)){if(B.l.length>=D.l)return note('Your belt holds '+D.l+' tools. Take one off first (the tools button).',3);if(b==='F:pan'||b==='F:tinder'||b==='i:3'?B.l.some(q=>sBase(q)===b):B.l.includes(v))return note('There is already one on your belt.',2.5);
  if(qty(v)>1){takeN(G.inv,i,1);B.l.push(b)}else{B.l.push(v);G.inv[i]=null}sfx('click');note(iName(b)+': on your belt. It works from there.',2.5);return save()}
 if(!beltPot(v))return;let k=B.p.findIndex(q=>q&&q[0]===b&&q[1]<BLTP);if(k<0)for(k=0;k<D.p&&B.p[k];k++);if(k>=D.p)return note('No free potion slot on your belt.',2.5);
 const q=B.p[k]=B.p[k]||[b,0];for(let j=i,n=0;n<INV&&q[1]<BLTP;n++,j=(i+n)%INV)if(G.inv[j]&&sBase(G.inv[j])===b)q[1]+=takeN(G.inv,j,BLTP-q[1]);sfx('click');save()}
function beltOff(k){const q=G.belt.p[k];if(!q)return;while(q[1]>0){if(!invAdd(q[0])){note('Your inventory is full!',2);break}q[1]--}if(q[1]<=0)G.belt.p[k]=null;save()}
function beltToolOff(k){const v=G.belt.l[k];if(!v)return;if(!invAdd(v))return note('Your inventory is full!',2);G.belt.l.splice(k,1);sfx('click');save()}
/* one drunk from slot k */
function beltTake(k){const q=G.belt&&G.belt.p[k];if(!q)return;q[1]--;if(q[1]<=0)G.belt.p[k]=null}
function beltDrink(k){const B=G.belt,q=B&&B.t&&B.p[k];if(!q)return B&&B.t&&k<BLT[B.t].p?note('That slot on your belt is empty. Right-click a potion in your bag to put it there.',2.5):undefined;if(q[0]==='p:pray')return drinkSlot(100+k);phDrink(-1,k)}
function beltWear(i,n){const B=G.belt;if(!B||B.t!==n-1)return note(B&&B.t>=n?'You already wear one as good.':n===2?'You need the utility belt first: Tobias, by the lake, makes them.':'Wear the reinforced belt first.',3);takeN(G.inv,i,1);B.t=n;while(B.p.length<BLT[n].p)B.p.push(null);sfx('win');note('You put on the '+BLT[n].n.toLowerCase()+': '+BLT[n].p+' potion slots and room for '+BLT[n].l+' tools.',4);save()}
function beltTools(){const B=G.belt,D=BLT[B.t];openMenu('Tools on your belt ('+B.l.length+'/'+D.l+')',B.l.map((v,k)=>[iName(v)+': put in your bag',()=>beltToolOff(k)]).concat(B.l.length?[]:[['None: right-click a tool in your bag',()=>{}]],[['Close',()=>{}]]))}
/* the slots, down the left under the HP orb: in the world and in fights */
function beltHud(){const B=G&&G.belt,D=B&&BLT[B.t];if(!D||!P)return;const x=8,y0=122,s=32;
 for(let k=0;k<D.p;k++){const y=y0+k*(s+3),q=B.p[k],hov=inR(x,y,s,s);inset(x,y,s,s,hov?'#4a3820':'#1c140ccc');if(q){drawIcon(q[0],x+3,y+3,s-6);tx(String(q[1]),x+s-3,y+s-4,'#ffe060',10,'right')}tx(String((k+5)%10),x+3,y+10,q?'#fff':'#8a7a60',9);
  if(hov)tip=q?[iName(q[0]),q[1]+' of '+BLTP+' left','Press '+(k+5)%10+' or click: drink one','Right-click: take off']:['Belt slot','Right-click a potion in your bag','to put it here'];
  BT.push({x,y,w:s,h:s,fn:()=>beltDrink(k),rc:()=>{if(G.belt.p[k])openMenu(iName(G.belt.p[k][0]),[['Drink one',()=>beltDrink(k)],['Take off the belt',()=>beltOff(k)],['Cancel',()=>{}]])}})}
 const y=y0+D.p*(s+3),h=20,hov=inR(x,y,s,h);inset(x,y,s,h,hov?'#4a3820':'#1c140ccc');tx(B.l.length+'/'+D.l,x+s/2,y+14,'#e8d0a0',10,'center');if(hov)tip=['Tools on your belt'].concat(B.l.map(v=>iName(v)),B.l.length?['Click to take one off']:['Right-click a tool in your bag to add it']);BT.push({x,y,w:s,h,fn:beltTools,rc:beltTools})}
