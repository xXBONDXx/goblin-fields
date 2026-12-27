/* ---- the arenas: a wall round the edge and props where the old pictures had them ---- */
const pine3=k=>[].concat(lat3(0,0,0,3*k,2.1*k,2*k,6,'#5a3d22'),lat3(0,0,0,2.2*k,1.7*k,12*k,6,'#5a3d22'),lat3(0,10.5*k,0,10*k,0,14*k,8,'#2e5e2a'),lat3(0,18.5*k,0,8*k,0,12*k,8,'#367034'),lat3(0,26*k,0,5.5*k,0,10*k,8,'#3e7a3a')); /* it2 (2026-12-15): the trunk shows, or pines look like they float */
const tree3=k=>[].concat(lat3(0,0,0,2.6*k,2*k,12*k,7,'#5a3d22'),lat3(0,0,0,4*k,2.5*k,2.2*k,7,'#5a3d22'),sph3(0,22*k,0,11*k,'#3f7a2e',{n:8,m:6}),sph3(-6*k,17*k,3*k,7*k,'#4a8a34',{n:7,m:5}),sph3(6*k,18*k,2*k,7.5*k,'#376a28',{n:7,m:5}),sph3(k,29*k,k,6.5*k,'#56963c',{n:7,m:5}));
const dtree3=k=>[].concat(lat3(0,0,0,2.8*k,1.6*k,20*k,7,'#3a2a1a'),grp3({y:12*k,rz:.9},lat3(0,0,0,1.2*k,.4*k,9*k,5,'#3a2a1a')),grp3({y:16*k,rz:-.8,ry:.5},lat3(0,0,0,1*k,.3*k,8*k,5,'#3a2a1a')),grp3({y:19*k,rx:.7},lat3(0,0,0,.9*k,.3*k,7*k,5,'#3a2a1a')));
const rock3=(c,k)=>[].concat(sph3(0,2*k,0,6*k,c,{sy:.6,n:7,m:4}),sph3(3*k,1.5*k,2*k,4*k,shade(c,10),{sy:.6,n:6,m:4}));
const pil3=(c,h,cap)=>[].concat(box3(-6,0,-6,6,3,6,shade(c,-15)),lat3(0,3,0,4,3.6,h,8,c),box3(-5.6,3+h,-5.6,5.6,6+h,5.6,cap||shade(c,-15)));
const tomb3=c=>[].concat(box3(-7,0,-4,7,2,4,shade(c,-20)),box3(-5,2,-1.6,5,14,1.6,c),grp3({y:14,rx:Math.PI/2},lat3(0,-1.6,0,5,5,3.2,10,c)),box3(-.6,6,1.5,.6,12,1.9,shade(c,-30)),box3(-2.6,9.4,1.5,2.6,10.4,1.9,shade(c,-30)));
const cry3=(c,k)=>[].concat(...[[0,0,0,13],[-3,2,.3,9],[3,-2,-.35,10],[1,3,.25,7]].map(([x,z,r,h])=>grp3({x,z,rz:r,rx:-r*.5},lat3(0,0,0,2.4*k,0,h*k,6,c))));
const obl3=c=>[].concat(box3(-5,0,-5,5,3,5,shade(c,-20)),lat3(0,3,0,3.6,2.4,26,4,c,{a0:Math.PI/4}),lat3(0,29,0,2.4,0,4,4,'#e8c040',{a0:Math.PI/4}));
const brz3=()=>[].concat(lat3(0,0,0,1.6,1.2,14,6,'#2a2a30'),lat3(0,14,0,2,4.4,3,8,'#3a3a44'),...[[0,0],[1.6,1],[-1.6,.6],[.4,-1.6]].map(([x,z])=>lat3(x,16,z,1.6,0,4+Math.abs(x),4,'#ff9a30',{e:1})));
const spk3=c=>[].concat(...[[0,0,0,14],[-4,2,.4,9],[4,-1,-.4,10],[1,4,.2,7]].map(([x,z,r,h])=>grp3({x,z,rz:r},lat3(0,0,0,2.2,0,h,6,c))));
/* wall kinds: fence, stone (blocks), rock (rough), ice, roots */
function wall3(kd,c){const c2=shade(c,-22);if(kd==='fence')return [].concat(box3(-20,0,-1.2,-17.6,12,1.2,c2),box3(-20,5,-.7,20,6.6,.7,c),box3(-20,9.4,-.7,20,11,.7,c));
 if(kd==='rock')return [].concat(...[-14,-2,10].map((x,i)=>sph3(x,4,0,8+(i%2)*2,i%2?c:c2,{sy:.9,sz:.7,n:7,m:4})));
 if(kd==='ice')return [].concat(...[-14,-4,6,15].map((x,i)=>lat3(x,0,0,4,0,10+((i*5)%4)*3,5,i%2?c:shade(c,12))));
 if(kd==='roots')return [].concat(box3(-20,0,-3,20,6,3,c2),...[-12,2,14].map((x,i)=>grp3({x,y:5,rz:(i-1)*.5},lat3(0,0,0,1.6,.5,9,5,c))));
 return [].concat(box3(-20,0,-4,20,13,4,c),box3(-20.4,13,-4.4,20.4,15,4.4,shade(c,12)),box3(-20.1,4.4,4,20.1,5,4.2,c2),box3(-20.1,9,4,20.1,9.6,4.2,c2),box3(-.3,0,4,.3,4.4,4.2,c2),box3(9.7,4.4,4,10.3,9,4.2,c2),box3(-10.3,4.4,4,-9.7,9,4.2,c2))}
const ARN3=[{w:'fence',c:'#8a6444',p:[['tree',60,140],['tree',740,170],['tree',90,490],['tree',720,500],['tree',400,540],['tree',250,110]]},
 {w:'stone',c:'#6a6a78',p:[['tomb',60,130],['tomb',740,130],['tomb',60,480],['tomb',740,480]]},
 {w:'rock',c:'#3a2a26',p:[['lrock',60,300],['lrock',740,300],['lrock',400,62],['lrock',260,540]]},
 {w:'ice',c:'#a8d8f0',p:[['crys',70,125],['crys',730,135],['crys',80,485],['crys',720,495]]},
 {w:'roots',c:'#4a3a22',p:[['dtree',40,70],['dtree',760,70],['dtree',40,530],['dtree',760,530]]},
 {w:'stone',c:'#5a7a78',p:[['pil',60,100],['pil',740,100],['pil',60,490],['pil',740,310]]},
 {w:'stone',c:'#c8a868',p:[['obl',80,110],['obl',720,120],['obl',90,490],['obl',710,480]]},
 {w:'stone',c:'#2a2a34',p:[['brz',60,100],['brz',740,100],['brz',60,500],['brz',740,500]]},
 {w:'rock',c:'#6a7078',p:[['srock',50,110],['srock',750,120],['srock',60,490],['srock',740,480]]},
 {w:'rock',c:'#4a1a14',p:[['spk',100,120],['spk',700,490],['spk',700,110],['spk',100,490]]}];
const ARN3M={w:'stone',c:'#4a2a3a',p:[['brz',60,100],['brz',740,100],['brz',60,500],['brz',740,500]]},ARN3F={w:'stone',c:'#2a2630',p:[['dpil',70,110],['dpil',730,110],['dpil',70,490],['dpil',730,490],['dpil',300,50],['dpil',500,50],['dpil',250,560],['dpil',550,560]]},ARN3K={w:'stone',c:'#4a4a52',p:[]};
const PINE3=()=>pine3(1.25);
const PROP3={tree:()=>tree3(1.1),tomb:()=>tomb3('#8a8a98'),lrock:()=>[].concat(rock3('#2a1a16',1.6),box3(-3,2.5,3.2,3,3.1,3.8,'#ff7a20',1),box3(2,1.2,4.4,4,1.8,5,'#ffb030',1)),crys:()=>cry3('#c8ecff',1.3),dtree:()=>dtree3(1.2),
 pil:()=>pil3('#8a9a90',24),obl:()=>obl3('#d8b878'),brz:()=>brz3(),srock:()=>[].concat(rock3('#5a6068',1.7),sph3(0,5,0,6,'#f4f8fc',{sy:.35,n:7,m:3})),spk:()=>spk3('#e8dcc8')};
