/* ================= particles ================= */
const FWC=['#ff5ce0','#ffd84a','#5cf0ff','#7dff6a','#ff7a3a','#ffffff'];
function burst(x,y,n,cols,spd,life,g){if(quiet)return;for(let i=0;i<n;i++){const a=Math.random()*7,v=spd*(.35+Math.random()*.65);PRT.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:life*(.7+Math.random()*.5),t0:life*1.2,col:cols[R(0,cols.length-1)],g:g||0,sz:R(3,4)})}}
const later=(t,fn)=>{if(!quiet)QD.push({t,fn})}; /* an effect for later: none from another place (quiet) */
/* magic special: a rocket streak to the target, then three firework bursts */
function fireworks(x0,y0,x,y){
 for(let i=0;i<14;i++){const k=i/14;PRT.push({x:x0+(x-x0)*k+R(-3,3),y:y0+(y-y0)*k+R(-3,3),vx:R(-20,20),vy:R(-20,20),t:.25+k*.2,t0:.45,col:'#fff2a0',g:0,sz:2})}
 [[0,0,.12],[-34,-22,.28],[30,-14,.42]].forEach(([dx,dy,dl])=>later(dl,()=>{const c=[FWC[R(0,5)],FWC[R(0,5)],'#ffffff'];burst(x+dx,y+dy,34,c,230,1,150);FX.push({x:x+dx,y:y+dy,r:46,t:.3,col:c[0]})}));
 sfx('firework');
}

/* fireworks over your head when you level up (it2, 2026-12-14): a few bursts every level, a bigger show at 50 and a huge one at 99. Drawn
   upright over wherever you stand (PSX, PSY: your feet on the screen, kept by the hero's drawing), in town, out in the world or in a fight.
   For show only */
let LFW=[],PSX=null,PSY=null;
function lfwBurst(x,y,n,c,v,life){for(let i=0;i<n;i++){const a=Math.random()*7,s_=v*(.35+Math.random()*.65);LFW.push({x,y,vx:Math.cos(a)*s_,vy:Math.sin(a)*s_,t:life*(.7+Math.random()*.5),t0:life*1.2,col:c[i%c.length],g:60,sz:2+Math.random()*2})}}
function lvlFw(lv){if(!P||quiet)return;const big=lv>=99?3:lv===50?2:1,n=big===3?24:big===2?8:3,T_=big===3?4:big===2?1.6:.5;
 for(let i=0;i<n;i++){const d=i*T_/n+(i?Math.random()*.15:0),dx=(i%2?1:-1)*Math.random()*(big===3?190:big===2?100:45),dy=-70-Math.random()*(big===3?150:big===2?80:35);
  later(d,()=>{const c=[FWC[R(0,5)],FWC[R(0,5)],'#ffffff'];for(let k=0;k<10;k++)LFW.push({x:dx*k/10,y:-20+(dy+20)*k/10,vx:0,vy:0,t:.12+k*.025,t0:.4,col:'#fff2a0',g:0,sz:2}); /* the rocket going up */
   later(.25,()=>{lfwBurst(dx,dy,big===3?50:32,c,big===1?110:150,1.1);LFW.push({x:dx,y:dy,ring:big===1?30:46,t:.3,t0:.3,col:c[0]});if(big>1&&i%2===0)sfx('firework',150)})})}
 if(big===3){later(.2,()=>sfx('win'));later(T_+.3,()=>{for(let k=0;k<7;k++)lfwBurst((k-3)*60,-200-(k%2)*40,40,FWC,190,1.5)})}}
function lfwStep(dt){for(const p of LFW){p.t-=dt;if(p.vx!=null){p.vy+=p.g*dt;p.vx*=.98;p.vy*=.98;p.x+=p.vx*dt;p.y+=p.vy*dt}}LFW=LFW.filter(p=>p.t>0)}
function lfwDraw(){if(!LFW.length||PSX==null)return;ctx.save();ctx.setTransform(SCL,0,0,SCL,SCL*PSX,SCL*PSY);const z=Math.min(1.6,Math.max(.8,ZM*.7));ctx.scale(z,z);
 for(const p of LFW){const a=Math.max(0,Math.min(1,p.t/p.t0*1.4));ctx.globalAlpha=a;if(p.ring){ctx.strokeStyle=p.col;ctx.lineWidth=2;ctx.beginPath();ctx.arc(p.x,p.y,p.ring*(1-p.t/p.t0*.6),0,7);ctx.stroke();continue}
  ctx.strokeStyle=p.col;ctx.lineWidth=p.sz*.6;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.vx*.05,p.y-p.vy*.05);ctx.stroke();ctx.fillStyle=p.col;ctx.fillRect(p.x-p.sz/2,p.y-p.sz/2,p.sz,p.sz)}
 ctx.restore()}

