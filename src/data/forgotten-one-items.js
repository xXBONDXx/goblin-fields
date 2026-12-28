/* ===== what the Forgotten One drops ===== (it2, 2026-12-27: "his sword and the crossbow best mele and magic and range wepons aswell as his armor.
   Everything he drops should be in broken form and you have to repair it I'll figure that out layter"). The best gear in the game, but he only ever drops
   it broken: F:fob0-5 (FOROLL: 1 in 100 a kill for a piece of armour, 1 in 150 for a weapon; it2, 2026-12-27), which does nothing and can't be sold. A repair (foMend, on
   the Repair screens; it2, 2026-12-28) takes the broken one and the piece of a Hollow Throne set for the same place (FOHOL), and gives FOFIX's in that set's style; a weapon takes a Hollow Throne weapon of its style.
   After every other weapon and armour list, so no saved item's number changes: a new one goes after these */
const FOWN=[
 ['melee',['Oblivion',99,76,1000000],'#ff3a26',wCr(1.62,.12,{sp:1,rg:78,ca:.1,ar:1.45,bu:1,d:'long, wide cuts that burn'}),'fsword'],
 ['ranged',['The Final Word',99,79,1000000],'#ff5a3a',wHv(1.66,{v:760,pc:4,xb:1,hg:1,d:'heavy bolts that curve towards foes and go through 4 of them'}),'fxbow'],
 ['magic',['The Dying Ember',99,78,1000000],'#ff4a2a',{sp:.95,dm:1.5,bu:1,hg:1,rad:106,v:460,vk:'rwidow',d:'a black flame that curves towards foes, bursts very wide and burns'},'globe']];
const FOWI=FOWN.map(([s,w,c,a,k])=>{ITEMS[s].push(w);TIERC[s].push(c);const n=s+':'+(ITEMS[s].length-1);WATK[n]=a;WKO[n]=k;if(s==='melee')WTL[n.slice(6)]=k;return 'w:'+n});
const FOA0=ARMS.length,FOCOL=['#2a272f','#2c2430','#322630'];
ARMS.push(
 {s:'melee',n:'Oblivion plate',req:99,cost:800000,dmg:.68,tk:.24,hpb:.3,mv:.09,rg:5,fb:.27,df:'ranged',dv:.65,d:'+27% melee damage',boss:'fone',col:FOCOL[0],r0:99},
 {s:'ranged',n:'Oblivion hide',req:99,cost:800000,dmg:.68,tk:.16,hpb:.22,mv:.14,rg:5.5,fb:.27,df:'magic',dv:.65,d:'+27% ranged damage',boss:'fone',col:FOCOL[1],r0:99},
 {s:'magic',n:'Oblivion weave',req:99,cost:800000,dmg:.72,tk:.12,hpb:.19,mv:.14,rg:6,fb:.28,df:'melee',dv:.56,d:'+28% magic damage',boss:'fone',col:FOCOL[2],r0:99});
PN.push(['Oblivion plate helm','Oblivion plate cuirass','Oblivion plate greaves'],['Oblivion hide hood','Oblivion hide vest','Oblivion hide leggings'],['Oblivion weave hood','Oblivion weave robe top','Oblivion weave robe bottom']);
const FOBRK=['fob0','fob1','fob2','fob3','fob4','fob5'],FOFIX=(k,st)=>k<3?FOWI[k]:'a:'+(FOA0+(st||0))+':'+(k-3),FOGEAR=new Set([0,1,2].flatMap(s=>[FOWI[s],...[3,4,5].map(k=>FOFIX(k,s))]));
[['Broken Oblivion','His black sword, snapped in two. The edge still glows'],['Broken Final Word','His crossbow. The bow is cracked and the string is gone'],['Broken Dying Ember','The fire he threw, split down the middle. It is going out'],
 ['Broken helm of the Forgotten One','One horn is missing, and the crown is bent'],['Broken cuirass of the Forgotten One','There is a hole where the heart was'],['Broken greaves of the Forgotten One','Two halves that no longer meet']]
 .forEach(([n,d],k)=>{CRM[FOBRK[k]]={n,p:0,d}});
const foBrk=id=>id&&id.startsWith('F:fob')?+id[5]:-1,foIsG=id=>FOGEAR.has(id);
BOSSDROP.fone=FOBRK.map(k=>'F:'+k);
const FOROLL=[[1/100,BOSSDROP.fone.slice(3)],[1/150,BOSSDROP.fone.slice(0,3)]]; /* [chance a kill, one of these]: each rolled by itself */
/* the lines under a broken one's name */
const foBTip=k=>[k<3?'Broken: the best '+FOWN[k][0]+' weapon there is, once it is whole':'Broken: part of the best armour there is, once it is whole','Repair it with '+(k<3?'a '+FOWN[k][0]+' weapon':['a helm or hood','a cuirass, vest or robe top','greaves, leggings or robe bottom'][k-3])+' from the Hollow Throne',k<3?'at the Gemsetter\'s bench or Smithy Brom':'at the Gemsetter\'s bench or Elda. Its style decides yours'];
/* what can go into broken one k: [[Hollow Throne item, what comes out]] */
const FOHOL=k=>k<3?Object.keys(HTWX).filter(q=>q.startsWith(FOWN[k][0]+':')).map(q=>['w:'+q,FOWI[k]]):[0,1,2].map(s=>['a:'+(HTA0+s)+':'+(k-3),FOFIX(k,s)]);
/* its picture: the whole thing cracked in two, the halves apart (in drawIcon's space, 44 wide round 0,0) */
function foBIcon(k){const Z=[[-3,-24],[4,-9],[-4,0],[5,10],[-1,24]],id=FOFIX(k,0);
 for(const d of[-1,1]){ctx.save();ctx.translate(d*2.6,d*2);ctx.rotate(d*.07);ctx.beginPath();ctx.moveTo(d*30,-30);ctx.lineTo(Z[0][0],-30);for(const [x,y] of Z)ctx.lineTo(x,y);ctx.lineTo(Z[4][0],30);ctx.lineTo(d*30,30);ctx.closePath();ctx.clip();obPlain(()=>drawIcon(id,-22,-22,44));ctx.restore()}
 ctx.strokeStyle='#ff6a3a';ctx.lineWidth=1.2;ctx.beginPath();Z.forEach(([x,y],i)=>i?ctx.lineTo(x,y*.8):ctx.moveTo(x,y*.8));ctx.stroke()}
