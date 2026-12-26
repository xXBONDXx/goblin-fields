/* ===== the costume shop, with PRETEND money (the 1.0 plan: "free + costumes + Supporter Pack"; it2, 2026-12-26: "do 8", "so you can see it") =====
   Only in dev mode (the Dev screen's Costume shop button) until it2 decides how it goes live: no real payment is made or asked for anywhere. Looks only: nothing here
   may ever change a fight. A costume is a set of cosmetics from PCOS (up to PCOSMAX pieces, marked sh), so it's worn, saved and seen online the way Dorrin's are.
   CSH: n = name, p = price in cents, d = its line, a = its pieces (accessories from ACC). CSH[0] is the Supporter Pack: it also puts a gold star by your name (look.su,
   in the kit's look). Pretend money: G.dev.pay (cents). It and everything bought go when you leave dev mode, like the rest of it.
   Add costumes at the END of CSH only: saves and the kit hold the pieces' numbers. */
const CSH=[
 {n:'Supporter Pack',p:999,d:'A sunlit halo, golden pauldrons and sash, and a gold star by your name.',a:['halo #ffd860','pauldrons #e8c020','sash #e8c020'],su:1},
 {n:'Pirate Captain',p:299,d:'Tricorn, eyepatch and a red sash.',a:['tricorn','eyepatch','sash #c03030']},
 {n:'Hedge Witch',p:299,d:'A crooked hat, a mossy shawl and charms.',a:['witch hat','shawl #4a6a3a','necklace #60d0a0']},
 {n:'Plague Doctor',p:299,d:'The beak, the black hat and a long scarf.',a:['wide hat #1a1a1a','plague mask','long scarf #5a1a1a']},
 {n:'Royal Court',p:299,d:'Tiara, ermine collar and a ruby necklace.',a:['tiara','ermine collar','necklace #c02040']},
 {n:'Outlaw',p:299,d:'Hood up, mask on, bandolier full.',a:['hood #3a3a2a','bandit mask','bandolier']},
 {n:'Explorer',p:299,d:'A sun hat, a full backpack and a scarf.',a:['wide hat #c8a868','backpack','scarf #c86a2a']},
 {n:'Winter Noble',p:299,d:'Fur hat, fur mantle and a monocle.',a:['fur hat','fur mantle','monocle']},
 {n:'Old Gentleman',p:299,d:'Top hat, monocle and a fine moustache.',a:['top hat','monocle','moustache']}];
const CSH0=PCOS.length;for(const c of CSH){c.i=c.a.map((a,j)=>PCOS.push({n:c.n+' '+(j+1),a,sh:1})-1)}
/* a costume's hat is worn instead of your helmet's look (two hats on one head poke through each other); your helmet still counts */
const CSHAT=new Set(['tricorn','witch hat','wide hat','hood','fur hat','top hat']),csHat=a=>CSHAT.has(a.replace(/ #\w+$/,'')),cosWr=(ac,wr)=>ac&&ac.some(i=>PCOS[i]&&PCOS[i].sh&&csHat(PCOS[i].a))?[-1,wr[1],wr[2]]:wr;
const CSPAY=2000,csM=c=>'$'+(c/100).toFixed(2),csOwn=c=>c.i.every(cosOwn),csOn=c=>csOwn(c)&&c.i.length===(G.look.ac||[]).length&&c.i.every(cosOn);
let CSS=1,CSA=false,CSB=false,CSF=[]; /* the costume picked, with your armour?, asking to pay?, the little pictures */
const csOpen=()=>{if(!G||!G.dev)return;CSB=false;open({id:'csh'})};
function csBuy(c){if(!G.dev||csOwn(c))return false;const m=G.dev.pay==null?CSPAY:G.dev.pay;if(m<c.p){note('Not enough pretend money. Press + $20.',2.5);return false}
 G.dev.pay=m-c.p;G.cos=(G.cos||[]).concat(c.i.filter(i=>!cosOwn(i)));CSB=false;csWear(c);sfx('coin');note(c.n+' is yours! (pretend money)',3);return true}
function csWear(c){if(!csOwn(c))return;G.look.ac=c.i.slice(0,PCOSMAX);if(c.su)G.look.su=1;save()}
function csTake(){G.look.ac=[];save()}
/* back to the start: everything bought here is gone, and the money is back */
function csReset(){G.cos=(G.cos||[]).filter(i=>!PCOS[i].sh);G.look.ac=(G.look.ac||[]).filter(i=>!PCOS[i].sh);delete G.look.su;G.dev.pay=CSPAY;CSB=false;save();sfx('click')}
/* a costume's little picture: you in it, made one a frame and kept while your look stays the same */
function csPic(k){const L=G.look,key=JSON.stringify([L.sex,L.skin,L.hair,L.hc,L.shirt,L.legs,L.body|0,SCL]);if(CSF.key!==key){CSF=[];CSF.key=key}if(CSF[k]||CSF.t===FEN.t)return CSF[k];CSF.t=FEN.t;
 const F=hum3(csSpec(L,CSH[k],null),pose3(8)),c0=CP3,s0=SP3,l0=LT3.slice();CP3=Math.cos(FENP);SP3=Math.sin(FENP);FENL.forEach((v,i)=>LT3[i]=v);
 try{CSF[k]=pic3(F,-.3,2*SCL,(L.body|0)===3?3:2,false)}finally{CP3=c0;SP3=s0;l0.forEach((v,i)=>LT3[i]=v)}return CSF[k]}
const csSpec=(L,c,wr)=>{const S=accLook({name:'costume',look:heroSpec(L,wr||[-1,-1,-1],'none',-1),accessories:c.a});S.wp=null;return S};
function shopCos(){if(!G.dev)return;const c=CSH[CSS],own=csOwn(c),on=csOn(c),m=G.dev.pay==null?CSPAY:G.dev.pay;
 /* left: you in the costume you picked */
 card(12,88,262,406);fenStage(24,100,238,272,CSA?cosWr(c.i,G.wr):null,c.a);
 btn(28,340,36,26,'<',()=>fenTurn(-1));btn(222,340,36,26,'>',()=>fenTurn(1));btn(63,378,160,24,CSA?'With your armour':'Without armour',()=>{CSA=!CSA},CSA?'#3a6a30':null);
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
