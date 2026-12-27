/* ---- boss taunts (.bond567's NPC files plan, 2026-12-10): the lines come from bosses/, one file each. For show only:
   every player sees their own (Math.random, never the fight's numbers), and nothing here changes the fight. ---- */
const BOSSAYS={};for(const o of BOSSREG)BOSSAYS[o.t]=o.taunts||{};
const BTK=new Map(),BDIE=[];let BKO=false;
const bPick=L=>L&&L.length?L[Math.floor(Math.random()*L.length)]:null;
function bossLine(e,k,now,force){const m=BTK.get(e),s=bPick((BOSSAYS[e.t]||{})[k]);if(!m||!s||(!force&&now<m.next))return;m.say=s;m.end=now+Math.max(3500,s.length*70);m.next=now+6000}
function bossDie(e){if(!BOSSAYS[e.t]||!SET.bub||state!=='play')return;const s=bPick(BOSSAYS[e.t].death);const m=BTK.get(e);if(s)BDIE.push({x:e.x,y:e.y,top:m&&m.top!=null?m.top:e.y-60,s,end:performance.now()+3500});BTK.delete(e)}
function bossTalk(){const now=performance.now();if(state!=='play'||!SET.bub){BTK.clear();BDIE.length=0;return}
 for(const e of E){if(!BOSSAYS[e.t])continue;let m=BTK.get(e);
  if(!m){m={next:0};BTK.set(e,m);bossLine(e,'spawn',now,1);continue}
  const f=e.hp/(e.max||1);
  if(!m.hit&&f<1){m.hit=1;bossLine(e,'hit',now)}
  if(!m.half&&f<=.5){m.half=1;bossLine(e,'half',now,1)}
  if(!m.q&&f<=.25){m.q=1;bossLine(e,'quarter',now,1)}
  const sp=e.zw>0||e.bw>0;if(sp&&!m.sp)bossLine(e,'special',now);m.sp=sp}
 for(const e of [...BTK.keys()])if(!E.includes(e))BTK.delete(e);
 const ko=!!(P&&(P.ghost||P.hp<=0));if(ko&&!BKO&&P){let b=null,bd=1e9;for(const e of BTK.keys()){const d=Math.hypot(e.x-P.x,e.y-P.y);if(d<bd){bd=d;b=e}}if(b)bossLine(b,'kill',now,1)}BKO=ko;
 let n=0;for(const [e,m] of BTK){m.show=!!(m.say&&now<m.end&&n<2);if(m.show)n++} /* drawn over each boss's level label, at most 2 at once */
 for(let i=BDIE.length-1;i>=0;i--){const b=BDIE[i];if(now>b.end){BDIE.splice(i,1);continue}if(n<2){n++;ctx.save();U1(b.x,b.y);sayBub(b.s,b.x,b.top-12);ctx.restore()}}}
/* it2 (2026-12-10): a red arrow at the edge of the play area points to a boss you can't see */
function bossArrows(){if(state!=='play')return;const now=performance.now(),L=30,Rr=W-30,Tp=64,Bt=H-40,cx=W/2,cy=(Tp+Bt)/2;
 for(const e of E){const d=T[e.t];if(!d||!d.boss)continue;const [sx,sy0]=V3ON?w2s(e.x+OX3,e.y+OY3):[e.x-CX,e.y-CY],sy=sy0-30;
  if(sx>-10&&sx<W+10&&sy>-10&&sy<H+10)continue;
  const dx=sx-cx,dy=sy-cy,k=Math.min(dx?(dx>0?Rr-cx:cx-L)/Math.abs(dx):1e9,dy?(dy>0?Bt-cy:cy-Tp)/Math.abs(dy):1e9),ax=cx+dx*k,ay=cy+dy*k,a=Math.atan2(dy,dx),s=1+.15*Math.sin(now/140);
  ctx.save();ctx.translate(ax,ay);ctx.rotate(a);ctx.scale(s,s);ctx.shadowColor='#ff2010';ctx.shadowBlur=12;
  ctx.fillStyle='#e01818';ctx.beginPath();ctx.moveTo(18,0);ctx.lineTo(-10,-13);ctx.lineTo(-4,0);ctx.lineTo(-10,13);ctx.closePath();ctx.fill();
  ctx.shadowBlur=0;ctx.strokeStyle='#3a0404';ctx.lineWidth=2;ctx.stroke();ctx.restore();
  tx('BOSS',ax-Math.cos(a)*26,ay-Math.sin(a)*26+4,'#ff8a7a',10,'center')}}
/* it2 (2026-12-10): on the surface and in the mine, the same HP and prayer orbs and spec bar as in a dungeon, always top left */
function hudOrbs(){orb(38,70,P.hp,P.max,P.hp/P.max<0.3?'#d02020':'#2a9a2a','HP');
 orb(100,70,P.pr,P.prMax,P.pray?'#4cf':'#3a7ab0','[Q] '+curPray().n);const sp=P.spec||0;
 ctx.fillStyle='#1a120a';ctx.fillRect(140,58,110,22);frame(140,58,110,22);ctx.fillStyle='#0c0a08';ctx.fillRect(143,61,104,16);
 ctx.fillStyle=sp>=50?'#e8c020':'#806810';ctx.fillRect(143,61,104*sp/100,16);ctx.fillStyle='#000';ctx.fillRect(195,61,2,16);
 tx('SPEC [SPACE] '+Math.floor(sp)+'%',195,94,'#ddd',10,'center');phHud();fesBuffHud();beltHud()}
function hud(){
 hudOrbs();
 tx('Followers '+F.filter(f=>f.o===ME).length+'/'+maxFol()+'  ·  4 summon',143,110,'#40d0a0',9);
 bossArrows();bossTalk();E.filter(e=>T[e.t].boss).slice(0,mode==='mayhem'?1:2).forEach((bo,i)=>{const y=36+i*21,ar=(T[bo.t].df||T[bo.t].sv||T[bo.t].ht)&&!(bo.ck>0);ctx.fillStyle='#1a120a';ctx.fillRect(W/2-170,y,340,18);frame(W/2-170,y,340,18);ctx.fillStyle=ar?'#5a6a7a':T[bo.t].df?'#e86a10':'#c02020';ctx.fillRect(W/2-168,y+2,336*bo.hp/bo.max,14);tx(T[bo.t].nm+'  (level '+mLv(bo.t)+')'+(ar?T[bo.t].ht?'  WARDED':T[bo.t].sv?'  SHIELDED':'  ARMOURED':'')+(bo.t==='fone'?'  ·  weak to '+SNAME[WEAK[foSt()]]:''),W/2,y+14,'#fff',11,'center')})
 if(mode==='mayhem'){tx('MAYHEM',W-14,70,'#f8a',18,'right');tx('Score '+mS.toLocaleString()+'  (best '+(G.mbest||0).toLocaleString()+')',W-14,52,'#ccc',11,'right');
  tx('Bosses slain '+mK+'   Next boss '+Math.max(0,Math.ceil(mT))+'s',W-14,90,'#fff',12,'right')}
 else if(wkOn()){tx('WEEKLY  wave '+wave,W-14,70,'#ffb060',18,'right');tx('Score '+mS.toLocaleString()+'  (best '+wkMine().s.toLocaleString()+')',W-14,52,'#ccc',11,'right');
  tx('Kills '+kills+'   '+WKTW[MB[3]].n+' + '+WKTW[MB[4]].n,W-14,90,'#fff',12,'right')}
 else if(mode==='chaos'){tx('CHAOS  wave '+wave,W-14,70,'#f86',18,'right');tx('Score '+mS.toLocaleString()+'  (best '+(G.cbest||0).toLocaleString()+')',W-14,52,'#ccc',11,'right');
  tx('Kills '+kills+'   Run coins '+run.toLocaleString(),W-14,90,'#fff',12,'right')}
 else{if(mode==='keep')keepMap();tx(mode==='keep'?'Floor '+wave+'/'+KF:mode==='boss'||mode==='sboss'||mode==='fone'?'BOSS FIGHT':mode==='spire'?(wave>SPWV?'FLOOR BOSS':'Wave '+wave+'/'+SPWV):'Wave '+wave+'/'+FINAL,W-14,70,'#ff0',18,'right');tx(mode==='keep'?'The old keep':spOn()?dgN().s+' floor '+(cur%SPFN+1)+': '+SPF[cur].n:mode==='fone'?FOAR.n:(hdOnM()?'HARD: ':'')+AREAS[cur].n,W-14,52,'#ccc',11,'right');
  tx('Kills '+kills+'   Run coins '+run.toLocaleString(),W-14,90,'#fff',12,'right')}if(G.q)tx('Task: '+qShort(G.q),W-14,108,'#b070d0',12,'right');
 tx(SNAME[P.style].toUpperCase()+': '+wName(P.style),14,H-12,COL[P.style],13);
 const nf=invCount('f'),np=invCount('p'),bx=W/2-82;
 card(bx,H-60,164,44);
 drawIcon('f:sword',bx+3,H-57,36);tx('x'+nf,bx+40,H-36,nf?'#ff0':'#f66',15);tx('[F] eat',bx+40,H-22,'#ddd',9);
 drawIcon('p:pray',bx+84,H-57,36);tx('x'+np,bx+120,H-36,np?'#ff0':'#f66',15);tx('[E] drink',bx+118,H-22,'#ddd',9);
 if(bannerT>0&&state==='play'){ctx.globalAlpha=Math.min(1,bannerT);wrap(bannerTxt,56).forEach((l,i)=>tx(l,W/2,136+i*26,'#ff0',22,'center'));ctx.globalAlpha=1}
}
