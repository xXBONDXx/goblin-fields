/* ===== Old Marlo's boats to the far islands (it2, 2026-12-24: nobody could reach the Sapphire Isles, the Tidewall Ruins or the Frostgale Isles) =====
   MBT (data/travel-data.js) = the islands and where his boat lies. You sail from Marlo at the port (sailAsk) and back from the boat, as with Seafarer Isle.
   Online it is the order 'tp' with z = the island's zone, or 6 for the way back */
/* the boat you're standing at */
const mbNear=(p=P)=>{if(!p||rlIn(p)||elUp(p))return null;const o=WO[p.zn];return o?MBT.find(b=>Math.hypot(b.x-o[0]-p.x,b.y+60-o[1]-p.y)<80)||null:null};
/* put someone ashore: the same on every computer */
function mbPut(p,b,slot){const x=b.x+(slot%4)*16-24,y=b.y+100,z=Math.max(0,zAt(x,y));p.ix=p.iy=p.dn=0;p.zn=z;p.x=x-WO[z][0];p.y=y-WO[z][1]}
/* from drawWorld3 (settlements.js) */
function mbDraw(px,py){if(rlIn(P)||RLD)return;const t=performance.now()/1000;for(const b of MBT)if(Math.abs(b.x-px)<1000*VFR&&Math.abs(b.y-py)<820*VFR)UP3.push({wx:b.x,wy:b.y,f:()=>{OX3=OY3=0;U3(b.x,b.y);ctx.translate(0,Math.sin(t*1.4)*1.5);m3('iboat',()=>boat3(54,'#e8e0d0'),b.x,b.y,CAMYAW,8,false,{st:1});U1(b.x,b.y);const n=mbNear()===b;tx(n?"[E] MARLO'S BOAT":"MARLO'S BOAT",b.x,b.y-44*ZM,n?'#ff0':'#f8e0a0',10,'center')}})}
