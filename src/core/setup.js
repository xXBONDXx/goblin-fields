/* ================= core setup ================= */
const cv=document.getElementById('c');let ctx=cv.getContext('2d'); /* let: ggIcon draws an icon into its own canvas for a moment */
const W=800,CW=1000,H=560,BX0=18,BX1=W-18,BY0=44,BY1=H-18,INV=28;
/* it2 (2026-12-09, "1a 2a"): dungeon fights (waves, boss rematches, Mayhem) are 1.5x bigger each way than the screen: AW x AH,
   bounds AX0-AX1 / AY0-AY1 (the keep keeps BX/BY). The camera follows you */
const AK=1.5,AW=W*AK,AH=H*AK,AX0=BX0,AX1=AW-18,AY0=BY0,AY1=AH-18;
/* phones with the panel closed (it2: fill the screen left and right): the canvas is FW wide, as wide as the screen, and everything is
   drawn VX further right so the 800-wide game sits in the middle with more of the world either side. On a computer FW=CW, VX=0 */
/* the first 10 minutes (intro/training.js), here because the world asks for them while it loads: IN = the intro, INJ = the tool in your hands there,
   TXHIDE = no labels in its cutscene, STATUE = where the hero's statue stands in Brightward (solid: stAt) */
let IN=null,INJ=null,TXHIDE=0;
const STATUE=[400,226],stAt=(x,y)=>{const dx=x-STATUE[0],dy=y-STATUE[1];return dx*dx+dy*dy<19*19};
let FW=CW,VX=0;const VWD=()=>VX||TXHIDE?FW:W; /* how wide a full-screen fill must be (from -VX) */
{const st=ctx.setTransform.bind(ctx);ctx.setTransform=function(a,b,c,d,e,f){if(typeof a!=='number')return st(a);return st(a,b,c,d,e+VX*SCL,f)};ctx.rawST=st}
let keys={},mx=0,my=0,down=false,BT=[],last=0;
let P,E=[],D=[],S=[],B=[],PB=[],FX=[],F=[],PRT=[],QD=[],wave,state='title',timer,kills,run,bannerTxt='',bannerT=0,shake=0,spawning;
let mode='run',runDrops=[],menu=null,CUI=null /* the crafting screen (drawCui) */,ptab='stats',tip=null,fullT=0,LK=null,nameEdit=false;
let mS=0,mN=0,mK=0,mT=0,mE=0,mC=0,MREW=0; /* Boss Mayhem: score, bosses spawned, bosses killed, next boss timer, seconds survived, coins earned by kills; MREW = the reward shown */
let sellMode=false;
let tab='w',cur=0,tmsg='',tmT=0,wonBonus=0,QO=null,QB=null;
const ST=['melee','ranged','magic'];
const SK={melee:'Attack',ranged:'Ranged',magic:'Magic',hp:'Hitpoints',pray:'Prayer',slay:'Bounty',summ:'Summoning',hunt:'Hunter',wc:'Woodcutting',cook:'Cooking',fish:'Fishing',mine:'Mining',smith:'Smithing',craft:'Crafting',pharm:'Pharmacology'};
const SNAME={melee:'Melee',ranged:'Ranged',magic:'Magic'};
const COL={melee:'#d04030',ranged:'#3aa040',magic:'#4a80ff',hp:'#c03030',pray:'#5ac8e8',slay:'#b070d0',summ:'#40d0a0',hunt:'#c08a4a',wc:'#7aa83a',cook:'#e07a30',fish:'#4ab0d0',mine:'#b09070',smith:'#8a9ab8',craft:'#b880c8',pharm:'#d0608a'};
const WEAK={melee:'magic',ranged:'melee',magic:'ranged'}; /* enemy style -> style it is weak to */
const CD={melee:.5,ranged:.6,magic:.9};

