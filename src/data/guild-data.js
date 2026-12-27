/* ===== the guilds' grounds (it2, 2026-12-23: "the guild should be split up into guilds for each skill with things relevant to that skill and a bank chest in each") =====
   Eight guilds, spread over the human lands, two in the elven lands: GDL. x, y = the top left corner of its grounds in the world (GDW x GLH), sm = how far round it you already count
   as in zone 0 (zoneMove1), t = where it is, c = its colour, sp = trees, rocks, fishing spots, herb patches and trap posts, b = benches [kind, x, y], all in the grounds' own units.
   Here so the ground can ask (treeOK, wildBlk) while it's being made; how the guilds work is skills/guild.js */
const GDW=600,GLH=440,GUL=60, /* GUL: the level a guild asks for */
 GLP={hall:[300,290],npc:[325,338],desk:[245,346],chest:[405,340],pond:[300,108,190,75]};
const GDL=[
 {k:'wc',n:"The Woodcutters' Guild",t:'Pinebrook Village',x:12904,y:-24808,sm:200,c:'#3a7a3a',b:[['wood',70,340],['fletch',170,340]],sp:['willow','maple','maple','yew','yew','magic','willow','maple','yew','yew','magic','magic'].map((t,i)=>['tree',t,55+(i%6)*98,30+(i>5?100:0)])},
 {k:'mine',n:"The Miners' Guild",t:'the Dark Oak mine',x:15700,y:-5200,sm:120,c:'#8a6a3a',b:[],sp:['coal','iron','gold','mithril','gem','coal','coal','mithril','coal','gold','mithril','iron','gem','coal'].map((t,i)=>['rock',t,54+(i%7)*82,60+(i>6?100:0)])},
 {k:'fish',n:"The Fishers' Guild",t:'Gullhaven',x:-7847,y:-30572,sm:200,c:'#2a6a9a',b:[],pond:1,sp:[[-165,31],[-82,58],[0,67],[82,58],[165,31]].map(([a,b])=>['fish','',300+a,108+b])},
 {k:'smith',n:"The Smiths' Guild",t:'Crossway',x:2900,y:-14028,sm:200,c:'#8a3a2a',b:[['forge',130,130],['anvil',245,160],['anvil',355,160],['forge',470,130]],sp:[]},
 {k:'cook',n:"The Cooks' Guild",t:'Fernford',x:-3747,y:7483,sm:200,c:'#c8803a',b:[['range',120,130],['range',240,130],['range',360,130],['range',480,130]],sp:[]},
 {k:'craft',n:"The Crafters' Guild",t:'Brightward',x:-560,y:-660,sm:60,c:'#6a4a9a',b:['spin','loom','sew','gem','jewel','potter','kiln','wood','fletch'].map((k,i)=>[k,i<5?60+i*120:[60,180,420,540][i-5],i<5?90:200]),sp:[]},
 {k:'pharm',n:"The Apothecaries' Guild",t:'the elven town',x:-15475,y:10315,sm:120,c:'#a04a7a',b:[['cauldron',130,120],['distill',300,120],['barrel',470,120]],sp:[0,1,2,3,4,5].map(i=>['herb',i,(i<3?45:425)+(i%3)*65,225])},
 {k:'hunt',n:"The Hunters' Guild",t:'The Mire camp',x:-14356,y:912,sm:120,c:'#5a6a2a',b:[],sp:['boar','wolf','bear','lion','lion','bear','rhino','rhino'].map((a,i)=>['trap',a,90+(i%4)*140,70+(i>3?110:0)])}];
/* the guild whose grounds (and m px round them) this spot is in */
const guAtW=(x,y,m)=>GDL.find(g=>x>g.x-m&&x<g.x+GDW+m&&y>g.y-m&&y<g.y+GLH+m)||null,guIn=(x,y,m)=>!!guAtW(x,y,m),guNear0=(x,y)=>GDL.some(g=>x>g.x-g.sm&&x<g.x+GDW+g.sm&&y>g.y-g.sm&&y<g.y+GLH+g.sm);
/* solid (the online world: only + - * < >): the pond, the benches, the hall and the desk */
function guBlk(wx,wy){const g=guAtW(wx,wy,0);if(!g)return false;const x=wx-g.x,y=wy-g.y;if(g.pond){const p=GLP.pond,dx=(x-p[0])/p[2],dy=(y-p[1])/p[3];if(dx*dx+dy*dy<1)return true}
 if(x>222&&x<378&&y>277&&y<305||x>209&&x<281&&y>335&&y<355)return true;
 for(const [k,a,b] of g.b){const w=k==='forge'||k==='range'?26:30;if(x>a-w&&x<a+w&&y>b-(k==='forge'||k==='range'?26:20)&&y<b+8)return true}return false}
