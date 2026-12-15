/* ===== the villager maker ===== (the owner, 2026-12-12): make villagers in the game itself. Options > Villagers, behind a
   password (only its SHA-256 is in the page, like dev mode). Your villagers are kept in this browser (SET.vil, inside
   gf.settings: no new storage key) and stand in the world at once, on your screen only (online too: nobody else sees them).
   Place them where you stand or by clicking the world map, then drag them about. "Send to the team" copies (and downloads)
   the villager as an npcs/ file: give it to G in #development and they go in the game for everyone.
   Show only: none of this touches the online world (Math.random is fine here). The outfits are the NPC Builder's KITS. */
const VILH='3e515f8a27ae53ea79988b0452d1f763c12e1a82a98930bf42d9730013c04515';
let VWALK=false,VPATHM=false,VILOK=false,VED=null,VPICK=false,VDRG=null,VTAB='who',VMV=0,VPN=null,VPC=null,VYAW=0,VMSG='',VTXT='',VQ='',VDEL=null;
const VZ=()=>[0,1,5,6,7,9,14,15,18,33].concat(Object.keys(RCAMP).map(Number)); /* the places that draw their villagers */
const VWP=['sword','gsword','dagger','club','spear','mace','halberd','staff','wand','bow','hammer','axe','pick','rod','cleaver','pitchfork','scythe','hoe','rake','shovel','sickle','broom','crook','crozier','torch','walking stick','ladle','rolling pin','tongs','saw'];
const VWPN={gsword:'greatsword',pick:'pickaxe',rod:'fishing rod'};
const VBP={Average:{},Burly:{shw:1.25,th:1.12,ath:1.3,lth:1.15,dep:1.15},Slim:{shw:.88,hip:.9,th:.9,ath:.8,lth:.85,dep:.85},Child:{h:.72,hs:1.15,lg:.85,hnd:.9},
 Elder:{h:.94,tl:.95,neck:-.6,shw:.92,hun:.16,hnod:.12},Giant:{h:1.35,shw:1.2,th:1.1,ath:1.2,lth:1.2},Dwarf:{h:.8,lg:.72,shw:1.25,th:1.15,ath:1.25,dep:1.2},
 'Round belly':{belly:'#8a5a34',hip:1.15,dep:1.15,bys:1.3},Hero:{h:1.1,shw:1.2,hip:.92,lg:1.08,ath:1.15},Lanky:{h:1.15,lg:1.2,th:.85,al:1.15,ath:.8,lth:.8,nkw:.9,neck:1.2},
 Strongman:{shw:1.45,hip:.9,dep:1.25,ath:1.6,hnd:1.3,lth:1.25,th:1.1},Hunched:{hun:.3,hnod:.2,neck:-.6},Stout:{h:.88,th:1.15,hip:1.25,dep:1.25,belly:'#8a5a34',bys:1.5,lg:.85}};
const VBK=['h','lg','tl','shw','hip','dep','th','al','ath','lth','wide','neck','belly','bys','hs','hnd','ft','stn','nkw','hun','htl','hnod','hty'];
const VNK=['nsz','nl','nw','nh','ny','nc','nk','nt','noNose'];
const VNOSE={Normal:{},Button:{nl:.6,nsz:.8,nk:-.3,nt:.6},Roman:{nl:1.4,nc:1,nh:1.2},Hooked:{nl:1.6,nk:1,nc:.5,nh:1.05},Snub:{nl:.7,nc:-.6,nk:-.5},Broad:{nw:1.9,nl:.9,nt:1},Bulb:{nt:1.4,nw:1.2},Pointy:{nl:2,nw:.6,nh:.9},'Boxer (flat)':{nl:.5,nw:1.8,nc:-.3}};
const VFK=VNK.concat(['es','ew','eyy','eh','er','ewh','brt','bra','bry','brl','mw','mt','my','ms','eas','eay','eaa','jw','chin','blush','lip','brow','eye','ears']);
const vNm=a=>String(a).split(' ').filter(x=>x[0]!=='#').join(' ');
/* how they move: stand, wander, or a path (route: points they walk round, the same as Captain Garrick's in his file) */
const vMove=m=>{m=m||{};if(m.type==='stand')return JOBS[m.job]?{type:'stand',job:m.job}:{type:'stand'};if(m.type==='route')return {type:'route',path:(Array.isArray(m.path)?m.path:[]).filter(q=>Array.isArray(q)&&isFinite(q[0])&&isFinite(q[1])).slice(0,24).map(q=>JOBS[q[2]]?[Math.round(q[0]),Math.round(q[1]),q[2],cl(Math.round(+q[3]||8),2,60)]:[Math.round(q[0]),Math.round(q[1])]),
 wait:m.wait==null?2:cl(+m.wait||0,0,20),speed:cl(Math.round(+m.speed||36),15,80)};return {type:'wander',radius:50}};
/* a villager kept in SET.vil is the same shape as an npcs/ file (plain data only): cleaned on every load and change */
function vilClean(L){if(!Array.isArray(L))return [];const s=(v,n)=>String(v==null?'':v).replace(/[<\n\r]/g,'').slice(0,n),ls=(a,n)=>Array.isArray(a)?a.map(v=>s(v,140).trim()).filter(Boolean).slice(0,n):[];
 const out=[];for(const o of L.slice(0,40)){if(!o||typeof o!=='object'||!/^u[a-z0-9]{3,8}$/.test(o.id)||!o.where||out.some(q=>q.id===o.id))continue;const w=o.where,look={};
  for(const [k,v] of Object.entries(o.look||{}))if(!['extra','body','off','head'].includes(k)&&(typeof v==='number'&&isFinite(v)||typeof v==='string'&&v.length<40||v&&typeof v==='object'&&!Array.isArray(v)))look[k]=typeof v==='object'?JSON.parse(JSON.stringify(v)):v;
  if(look.sk&&!SKIN.includes(look.sk))look.sk=SKIN[0]; /* the owner's rule: pale to tan only */
  out.push({id:o.id,name:s(o.name,30)||'Villager',role:s(o.role,30),colour:/^#[0-9a-f]{3,8}$/i.test(o.colour)?o.colour:'#555',shape:cl(o.shape|0,0,BODY.length-1),
   where:{zone:w.zone|0,x:Math.round(+w.x||0),y:Math.round(+w.y||0)},look,accessories:ls(o.accessories,12).filter(a=>ACC[vNm(a)]),
   move:vMove(o.move),says:{greet:ls(o.says&&o.says.greet,12),idle:ls(o.says&&o.says.idle,20),night:ls(o.says&&o.says.night,12)},chat:ls(o.chat,20)})}
 return out}
/* put your villagers into the town lists (taken out and put back on every change) */
function vilSync(){ /* (the editor changes SET.vil's villagers in place: cleaned once, at load) */
 for(const L of [NPCS,LNPC])for(let i=L.length-1;i>=0;i--)if(L[i].uv)L.splice(i,1);
 for(const o of SET.vil){let S;try{S=accLook(o)}catch(e){continue}NPC3[o.id]=S;const n=npcObj(o);n.uv=1;n.mv=VMV;(o.where.zone===1?LNPC:NPCS).push(n);
  CHAT[o.id]=o.chat.length?o.chat:['Hello there.'];NPCSAYS[o.id]=o.says;NPCMOVE[o.id]=o.move.type==='stand'&&!o.move.job||o.id===VED&&!VWALK&&o.move.type!=='stand'||o.move.type==='route'&&!(o.move.path||[]).length?undefined:o.move;NAME[o.id]=o.name.toUpperCase()}}
function vilChange(save){VMV++;for(const k of [...M3L.keys()])if(k.slice(0,5)==='npc:u')M3L.delete(k);vilSync();if(save)saveSettings();vilPrev()}
const vilCur=()=>VED&&(SET.vil||[]).find(o=>o.id===VED);
async function vilPw(t){try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('gf-vil:'+t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')===VILH}catch(e){return null}}
/* the panel: a few page elements over the game (typing in them doesn't reach the game) */
const vPut=(el,...k)=>{for(const c of k.flat(9))if(c!=null&&c!==false)el.append(c.nodeType?c:String(c))}; /* append, skipping the rows that are off (null) */
function vilEl(t,a,...k){const e=document.createElement(t);for(const [x,v] of Object.entries(a||{})){if(x.slice(0,2)==='on'||x==='value'||x==='checked'||x==='selected'||x==='maxLength'||x==='disabled')e[x]=v;else if(x==='style')e.style.cssText=v;else e.setAttribute(x,v)}
 for(const c of k.flat(9))if(c!=null&&c!==false)e.append(c.nodeType?c:String(c));return e}
const VCSS='#vil{position:fixed;left:8px;top:56px;width:350px;max-height:calc(100vh - 64px);overflow:auto;z-index:60;background:#2a1d12f4;border:2px solid #c8a028;border-radius:6px;color:#f0e0c0;font:12px "Courier New",monospace;padding:8px;box-shadow:0 4px 20px #000a}'
 +'#vil h2{margin:0 0 6px;color:#ffd860;font-size:15px;display:flex;justify-content:space-between;align-items:center}#vil h3{margin:10px 0 4px;color:#ffd860;font-size:12px;border-bottom:1px solid #5a4020}'
 +'#vil button{font:inherit;background:#5a3c1e;color:#fff;border:1px solid #c8a028;border-radius:3px;padding:3px 7px;cursor:pointer;margin:2px}#vil button:hover{background:#7a5428}#vil button.on{background:#8a6a20}#vil button.go{background:#2a6a3a}#vil button.bad{background:#6a2a2a}'
 +'#vil input[type=text],#vil input[type=password],#vil textarea,#vil select{font:inherit;background:#1a120a;color:#fff;border:1px solid #7a5a30;box-sizing:border-box;padding:3px}#vil input[type=text],#vil input[type=password],#vil textarea{width:100%}#vil textarea{height:64px;resize:vertical}'
 +'#vil .row{display:flex;align-items:center;flex-wrap:wrap;gap:4px;margin:3px 0}#vil .row>span:first-child{width:92px;flex:none;color:#ddd}#vil .row input[type=range]{flex:1;min-width:120px}#vil .val{width:34px;text-align:right;color:#ffd860}'
 +'#vil .sw{width:17px;height:17px;border:1px solid #000;display:inline-block;cursor:pointer}#vil .sw.on{outline:2px solid #ffd860}#vil .chips span{display:inline-block;background:#3a2a16;border:1px solid #7a5a30;border-radius:9px;padding:1px 7px;margin:2px;cursor:pointer}'
 +'#vil .chips span.on{background:#6a5020;border-color:#ffd860}#vil .hint{color:#aaa;font-size:11px;margin:3px 0}#vil .msg{color:#9fe8ff;margin:4px 0}#vil canvas{display:block;margin:0 auto;width:150px!important;height:160px!important;aspect-ratio:auto;background:#3d5a2a;border:1px solid #7a5a30;cursor:default;touch-action:auto}#vil .tabs button{padding:2px 5px;margin:1px}';
function vilOpen(){OPT=0;if(!VPN){const st=document.createElement('style');st.textContent=VCSS;document.head.append(st);VPN=vilEl('div',{id:'vil'});
  for(const ev of ['keydown','keyup','keypress','mousedown','mouseup','wheel','paste','touchstart','touchend','contextmenu'])VPN.addEventListener(ev,e=>e.stopPropagation());document.body.append(VPN)}
 VPN.style.display='';VPN.style.visibility='';vilRender()}
function vilClose(){if(VPN)VPN.style.display='none';VED=null;VWALK=false;VPATHM=false;VPICK=false;VDRG=null;vilSync()}
function vilRender(){if(!VPN)return;VPN.innerHTML='';const E=vilEl;VPC=null;
 vPut(VPN,E('h2',null,E('span',null,'VILLAGER MAKER'),E('button',{onclick:vilClose,title:'Close'},'✕')));
 if(!VILOK){const pw=E('input',{type:'password',placeholder:'Password'}),go=async()=>{const r=await vilPw(pw.value);if(r){VILOK=true;VMSG=''}else VMSG=r===null?'The villager maker needs a secure page (https).':'That password is not right.';vilRender()};
  pw.onkeydown=e=>{if(e.key==='Enter')go()};
  vPut(VPN,E('div',{class:'hint'},'Make your own villagers and put them in the world. Enter the password to start.'),pw,E('button',{class:'go',onclick:go},'Unlock'),E('div',{class:'msg'},VMSG));setTimeout(()=>pw.focus(),0);return}
 const o=vilCur();if(o)vilEdit(o);else vilList()}
function vilList(){const E=vilEl,L=SET.vil||[];
 vPut(VPN,E('div',{class:'hint'},'Your villagers stand in the world on this computer only. "Send to the team" gives one to G, who adds them for everyone.'));
 if(!L.length)vPut(VPN,E('div',{class:'hint'},'No villagers yet.'));
 for(const o of L)vPut(VPN,E('div',{class:'row',style:'border-bottom:1px solid #3a2a16;padding:3px 0'},E('span',{style:'flex:1;width:auto'},o.name,E('br'),E('small',{style:'color:#aaa'},(o.role?o.role+', ':'')+ZONES[o.where.zone])),
  E('button',{onclick:()=>{VED=o.id;VTAB='who';VMSG='';VTXT='';VDEL=null;vilSync();vilRender()}},'Edit')));
 vPut(VPN,E('div',null,E('button',{class:'go',onclick:vilNew},'+ New villager'),E('button',{onclick:()=>{VILOK=false;vilRender()}},'Lock')),E('div',{class:'msg'},VMSG));VMSG=''}
function vilNew(){const L=SET.vil=SET.vil||[];if(L.length>=40){VMSG='40 villagers is the most.';return vilRender()}
 let id;do id='u'+Math.random().toString(36).slice(2,6);while(id.length<5||NPCREG.some(q=>q.id===id)||L.some(q=>q.id===id)||SHOPFN[id]);
 const r=a=>a[Math.floor(Math.random()*a.length)],here=state==='town'&&P&&VZ().includes(P.zn);
 L.push({id,name:'New villager',role:'Villager',colour:'#555',shape:0,where:here?{zone:P.zn,x:Math.round(P.x+28),y:Math.round(P.y)}:{zone:0,x:440,y:420},
  look:{top:r(OCOL),bot:r(OCOL),sk:r(SKIN),hair:{s:1+Math.floor(Math.random()*7),c:r(HCOL)}},accessories:[],move:{type:'wander',radius:50},
  says:{greet:['Hello there!'],idle:['Lovely day for it.'],night:[]},chat:['Welcome, traveller.','I have lived here all my life.','Mind how you go.']});
 VED=id;VTAB='who';VTXT='';VDEL=null;vilChange(true);VMSG=here?'They are standing next to you.':'They are in the town square: use Place here or Pick on the map to move them.';vilRender()}
/* ---- the editor ---- */
function vSet(o,k,v,save){if(v===undefined||v===null||v==='')delete o.look[k];else o.look[k]=v;vilChange(save)}
function vSl(o,label,k,min,max,step,def=1){const v=o.look[k]!=null?o.look[k]:def,out=vilEl('span',{class:'val'},Math.round(v*100)/100);
 return vilEl('div',{class:'row'},vilEl('span',null,label),vilEl('input',{type:'range',min,max,step,value:v,oninput:e=>{out.textContent=Math.round(e.target.value*100)/100;vSet(o,k,+e.target.value)},onchange:()=>saveSettings()}),out,
  vilEl('button',{title:'Back to normal',onclick:()=>{vSet(o,k,undefined,true);vilRender()}},'↺'))}
function vSw(o,label,k,list,op){op=op||{};const cur=op.sub?(o.look[k]||{})[op.sub]:o.look[k],row=vilEl('div',{class:'row'},vilEl('span',null,label));
 const set=v=>{if(op.sub){const q=Object.assign({},o.look[k]||{});q[op.sub]=v;o.look[k]=q;vilChange(true)}else vSet(o,k,v,true);vilRender()};
 if(op.none)row.append(vilEl('button',{class:cur?'':'on',onclick:()=>set(undefined)},op.none));
 for(const c of list)row.append(vilEl('span',{class:'sw'+(cur===c?' on':''),style:'background:'+c,title:c,onclick:()=>set(c)}));
 if(!op.noPick)row.append(vilEl('input',{type:'color',value:/^#[0-9a-f]{6}$/i.test(cur||'')?cur:'#888888',title:'Any colour',onchange:e=>set(e.target.value),style:'width:26px;height:20px;padding:0;border:0;background:none'}));
 return row}
const vChk=(o,label,k,on)=>vilEl('label',{class:'row',style:'cursor:pointer'},vilEl('input',{type:'checkbox',checked:!!o.look[k],onchange:e=>{vSet(o,k,e.target.checked?on||1:undefined,true);vilRender()}}),' '+label);
const vSel=(o,label,k,opts,none)=>vilEl('div',{class:'row'},vilEl('span',null,label),vilEl('select',{onchange:e=>{const v=e.target.value;vSet(o,k,v===''?undefined:isNaN(+v)?v:+v,true);vilRender()}},
 none?vilEl('option',{value:''},none):null,opts.map(([v,l])=>vilEl('option',{value:v,selected:o.look[k]===v},l))));
const VCL=()=>OCOL.concat(['#e8e0d0','#8a7a50','#5a4a30','#6a2a2a','#2a3a5a']);
const VFN={
 who(o,B){const E=vilEl,txt=(l,k)=>E('div',{class:'row'},E('span',null,l),E('input',{type:'text',maxLength:30,value:o[k],style:'flex:1;width:auto',oninput:e=>{o[k]=e.target.value.replace(/</g,'');vilSync()},onchange:()=>{if(!o.name.trim())o.name='Villager';vilChange(true)}}));
  vPut(B,txt('Name','name'),txt('Job','role'),
   E('div',{class:'row'},E('span',null,'Figure'),E('select',{onchange:e=>{o.shape=+e.target.value;vilChange(true)}},BODY.map((b,i)=>E('option',{value:i,selected:o.shape===i},b)))),
   E('div',{class:'row'},E('span',null,'Moves'),E('select',{onchange:e=>{const t=e.target.value;o.move=Object.assign({},o.move,{type:t});if(t==='route'){o.move.path=o.move.path||[];if(o.move.wait==null)o.move.wait=2;if(!o.move.speed)o.move.speed=36}else VPATHM=false;vilChange(true);vilRender()}},
    [['wander','Wanders about'],['stand','Stands still'],['route','Walks a path']].map(([v,l])=>E('option',{value:v,selected:o.move.type===v},l)))),o.move.type==='route'?vilPathUI(o):null,
   o.move.type==='stand'?E('div',{class:'row'},E('span',null,'Job'),vJobSel(o.move.job,v=>{if(v)o.move.job=v;else delete o.move.job;vilChange(true);vilRender()})):null,
   o.move.type==='stand'?E('div',{class:'hint'},'Put them by a tree, rock, water or the forge\'s anvil and they face it and work. Other jobs work anywhere.'):null,
   vChk(o,'Female frame (narrower, longer hair)','fem'),vSw(o,'Skin','sk',SKIN,{noPick:true}),E('div',{class:'hint'},'They stand still while you edit them.'))},
 outfit(o,B){const E=vilEl,keep=E('input',{type:'checkbox'}),gr={};
  vPut(B,E('div',{class:'hint'},'One click dresses them: clothes, extras and what they hold. Body, face and hair stay.'),E('label',{class:'row',style:'cursor:pointer'},keep,' Keep what they already wear'));
  for(const q of KITS)(gr[q[0]]=gr[q[0]]||[]).push(q);
  for(const [g,L] of Object.entries(gr))vPut(B,E('h3',null,g),E('div',{class:'chips'},L.map(([,name,look,acc])=>E('span',{title:acc.join(', '),onclick:()=>{
   if(!keep.checked)for(const k of KIT_KEYS)delete o.look[k];Object.assign(o.look,JSON.parse(JSON.stringify(look)));
   let now=(keep.checked?o.accessories:[]).concat(acc.filter(a=>ACC[vNm(a)]));const held=now.filter(a=>ACCOFF.includes(vNm(a)));if(held.length>1)now=now.filter(a=>!held.slice(0,-1).includes(a));
   o.accessories=now.filter((a,i)=>now.findIndex(b=>vNm(b)===vNm(a))===i).slice(0,12);VMSG='Dressed as '+name.toLowerCase()+'.';vilChange(true);vilRender()}},name))))},
 clothes(o,B){const E=vilEl;
  vPut(B,E('h3',null,'Body'),vSw(o,'Shirt','top',VCL()),vSw(o,'Sleeves','arm',VCL(),{none:'Shirt'}),vSw(o,'Trousers','bot',VCL(),{none:'Shirt'}),vSw(o,'Boots','boot',['#3a2614','#1a1a1a','#5a3a1e','#7a5a3a','#4a4a58'],{none:'Default'}),
   vSw(o,'Belt','belt',['#3a2614','#5a3a1e','#1a1a1a','#c8a030'],{none:'None'}),vSw(o,'Gloves','glove',['#3a2614','#eeeeee','#9aa0b0','#1a1a1a'],{none:'Bare'}),
   E('h3',null,'Robe, cape and hood'),vSw(o,'Robe','robe',VCL(),{none:'None'}),o.look.robe?vSw(o,'Hem trim','trim',['#e8c040','#eeeeee','#1a1a1a','#c03030'],{none:'None'}):null,vSw(o,'Cape','cape',VCL(),{none:'None'}),vSw(o,'Hood','hood',VCL(),{none:'None'}),
   E('h3',null,'In their hand'),vSel(o,'Holding','wp',VWP.map(w=>[w,VWPN[w]||w]),'Nothing'),o.look.wp?vSw(o,'Handle','wc',['#7a5230','#4a2e18','#c8a060','#1a1a1a'],{none:'Wood'}):null,
   E('h3',null,'On the head'),vChk(o,'A gold crown','crown'),E('div',{class:'hint'},'Hats, hoods, aprons, bags and more are on Extras.'))},
 body(o,B){const E=vilEl;
  vPut(B,E('div',{class:'chips'},Object.keys(VBP).map(n=>E('span',{onclick:()=>{for(const k of VBK)delete o.look[k];Object.assign(o.look,VBP[n]);vilChange(true);vilRender()}},n))),
   E('h3',null,'Frame'),vSl(o,'Height','h',.6,1.6,.02),vSl(o,'Leg length','lg',.5,1.6,.02),vSl(o,'Torso','tl',.6,1.5,.02),vSl(o,'Neck','neck',-2,4,.1,0),vSl(o,'Bulk','th',.7,1.5,.02),vSl(o,'Head size','hs',.6,1.8,.02),
   E('h3',null,'Width'),vSl(o,'Shoulders','shw',.6,1.7,.02),vSl(o,'Hips','hip',.6,1.7,.02),vSl(o,'Chest depth','dep',.6,1.7,.02),vChk(o,'Round belly','belly','#8a5a34'),o.look.belly?vSl(o,'Belly size','bys',.5,2.2,.02):null,
   E('h3',null,'Arms and legs'),vSl(o,'Arm length','al',.6,1.5,.02),vSl(o,'Arm thickness','ath',.5,2,.02),vSl(o,'Leg thickness','lth',.5,2,.02),vSl(o,'Arms out','wide',0,.7,.02,0),
   E('h3',null,'Hands, feet and neck'),vSl(o,'Hands','hnd',.5,2,.02),vSl(o,'Feet','ft',.5,2,.02),vSl(o,'Stance','stn',.5,1.8,.02),vSl(o,'Neck width','nkw',0,2.4,.05,0),
   E('h3',null,'Posture'),vSl(o,'Hunch','hun',-.3,.6,.01,0),vSl(o,'Head nod','hnod',-.6,.6,.01,0),vSl(o,'Head tilt','htl',-.6,.6,.01,0),vSl(o,'Head turn','hty',-1.2,1.2,.02,0))},
 face(o,B){const E=vilEl;
  vPut(B,E('h3',null,'Eyes'),vSw(o,'Colour','eye',['#2a1a10','#3a6ad0','#3a9a40','#8a5a2a','#808890'],{none:'Default'}),vSl(o,'Size','es',.5,2,.05),vSl(o,'Spacing','ew',.6,1.5,.02),vSl(o,'Height','eyy',-1.5,1.5,.05,0),vSl(o,'Openness','eh',.3,1.8,.05),vSl(o,'Tilt','er',-.6,.6,.02,0),
   E('h3',null,'Eyebrows'),vSw(o,'Colour','brow',HCOL,{none:'None'}),o.look.brow?[vSl(o,'Thickness','brt',.4,2.5,.05),vSl(o,'Angle','bra',-.7,.7,.02,0),vSl(o,'Height','bry',-1,1.5,.05,0),vSl(o,'Length','brl',.5,1.6,.02)]:null,
   E('h3',null,'Nose'),E('div',{class:'chips'},Object.keys(VNOSE).map(n=>E('span',{onclick:()=>{for(const k of VNK)delete o.look[k];Object.assign(o.look,VNOSE[n]);vilChange(true);vilRender()}},n))),
   vSl(o,'Size','nsz',.4,2.2,.05),vSl(o,'Length','nl',.3,3,.05),vSl(o,'Girth','nw',.4,2.5,.05),vSl(o,'Height','nh',.5,1.8,.05),vSl(o,'Position','ny',-1.5,1.5,.05,0),vSl(o,'Curve','nc',-1,1.5,.05,0),vSl(o,'Hook','nk',-1,1.5,.05,0),vSl(o,'Tip','nt',0,1.6,.05,0),
   E('h3',null,'Mouth'),vSw(o,'Lips','lip',['#c0505a','#a04048','#8a5a4a','#d07080'],{none:'Auto'}),vSl(o,'Width','mw',.4,1.8,.02),vSl(o,'Thickness','mt',.5,3,.05),vSl(o,'Position','my',-1,1.2,.05,0),vSl(o,'Smile','ms',-1,1,.02,0),
   E('h3',null,'Ears, jaw and cheeks'),vSel(o,'Ears','ears',[['round','Round'],['big','Big'],['elf','Pointed (elf)']],'Hidden'),o.look.ears?[vSl(o,'Ear size','eas',.5,2.2,.05),vSl(o,'Ear height','eay',-1.5,1.5,.05,0),vSl(o,'Ear angle','eaa',-.6,.8,.02,0)]:null,
   vSl(o,'Jaw width','jw',.6,1.5,.02),vSl(o,'Chin','chin',-1,1.5,.05,0),vSw(o,'Cheeks','blush',['#e08080','#d07070','#f0a0a0'],{none:'None'}),
   E('button',{style:'margin-top:8px',onclick:()=>{for(const k of VFK)delete o.look[k];vilChange(true);vilRender()}},'Reset the whole face'))},
 hair(o,B){const E=vilEl,hr=o.look.hair;
  vPut(B,E('div',{class:'row'},E('span',null,'Style'),E('select',{onchange:e=>{const s=e.target.value;if(s==='')delete o.look.hair;else o.look.hair={s:+s,c:(hr||{}).c||HCOL[2]};vilChange(true);vilRender()}},
    E('option',{value:''},'None'),HAIR.map((n,i)=>E('option',{value:i,selected:!!hr&&hr.s===i},n)))),
   hr?vSw(o,'Colour','hair',HCOL,{sub:'c'}):null,hr&&hr.s?vSl(o,'Volume','hv',.7,1.5,.02):null,
   E('h3',null,'Beard'),vSw(o,'Beard','beard',HCOL,{none:'None'}),
   o.look.beard?[vSel(o,'Style','bst',[[1,'Full'],[2,'Goatee'],[3,'Mutton chops'],[4,'Braided'],[5,'Stubble']],'Pointed'),vSl(o,'Length','bl',.4,2.2,.05),vSl(o,'Width','bdw',.5,1.8,.02)]:null)},
 extra(o,B){const E=vilEl,has=n=>o.accessories.some(a=>vNm(a)===n),box=E('div');
  vPut(B,E('div',{class:'hint'},'Click to wear or take off (12 at most). ✋ = held in the other hand, one at a time.'),E('input',{type:'text',placeholder:'Search: hat, apron, beads...',value:VQ,oninput:e=>{VQ=e.target.value;draw()}}),box);
  function draw(){box.innerHTML='';const gr={};for(const n of Object.keys(ACC).sort()){if(VQ&&!n.includes(VQ.toLowerCase().trim()))continue;const g=ACCGRP[n]||'Other';(gr[g]=gr[g]||[]).push(n)}
   for(const [g,L] of Object.entries(gr))vPut(box,E('h3',null,g),E('div',{class:'chips'},L.map(n=>E('span',{class:has(n)?'on':'',onclick:()=>{
    if(has(n))o.accessories=o.accessories.filter(a=>vNm(a)!==n);else{if(ACCOFF.includes(n))o.accessories=o.accessories.filter(a=>!ACCOFF.includes(vNm(a)));if(o.accessories.length>=12){VMSG='12 extras is the most.';return vilRender()}o.accessories.push(n)}
    vilChange(true);draw()}},(ACCOFF.includes(n)?'✋ ':'')+n))));if(!box.children.length)vPut(box,E('div',{class:'hint'},'Nothing called that.'))}
  draw()},
 words(o,B){const E=vilEl,ta=(label,hint,get,set)=>[E('h3',null,label),E('div',{class:'hint'},hint),
   E('textarea',{value:get().join('\n'),onchange:e=>{set(e.target.value.split('\n').map(s=>s.replace(/</g,'').trim().slice(0,140)).filter(Boolean).slice(0,20));vilChange(true)}})];
  vPut(B,E('div',{class:'hint'},'One line each. Bubbles show over their head as you pass; Chat is what they say when you click them.'),
   ...ta('Hello','when you walk up to them',()=>o.says.greet,v=>{o.says.greet=v.slice(0,12)}),...ta('Now and then','a random line every 20-40 s while you are near',()=>o.says.idle,v=>{o.says.idle=v}),
   ...ta('At night','instead of a random line',()=>o.says.night,v=>{o.says.night=v.slice(0,12)}),...ta('Chat','one line at a time when you click Chat (3 or more)',()=>o.chat,v=>{o.chat=v}))}};
function vSlM(o,label,k,min,max,step,def,u){const v=o.move[k]!=null?o.move[k]:def,out=vilEl('span',{class:'val'},v+u);
 return vilEl('div',{class:'row'},vilEl('span',null,label),vilEl('input',{type:'range',min,max,step,value:v,oninput:e=>{o.move[k]=+e.target.value;out.textContent=e.target.value+u;vilSync()},onchange:()=>saveSettings()}),out)}
function vilPathUI(o){const E=vilEl,m=o.move,L=m.path,here=state==='town'&&P&&P.zn===o.where.zone,zn=ZONES[o.where.zone];
 return E('div',{style:'border:1px solid #5a4020;padding:4px;margin:4px 0'},
  E('div',{class:'hint'},L.length?L.length+' point'+(L.length>1?'s':'')+' (the dotted line in the world): they walk from one to the next, then back to the first.':'No points yet.'+(here?' Add some below.':' Go to '+zn+' to add them.')),
  E('div',null,E('button',{onclick:()=>{if(!here){VMSG='Go to '+zn+' first: the path is round their home.';return vilRender()}vilAddPt(o,P.x,P.y)}},'Add a point where I stand'),
   E('button',{class:VPATHM?'on':'',onclick:()=>{VPATHM=!VPATHM;VMSG=VPATHM?(here?'Click on the ground to add points (on them to drag them). Click the button again to stop.':'Go to '+zn+', then click on the ground to add points.'):'';vilRender()}},VPATHM?'Clicking adds points: ON':'Click to add points'),
   E('button',{disabled:!L.length,onclick:()=>{L.pop();vilChange(true);vilRender()}},'Undo point'),E('button',{class:'bad',disabled:!L.length,onclick:()=>{m.path=[];vilChange(true);vilRender()}},'Clear')),
  L.length?vilEl('div',{style:'max-height:170px;overflow:auto;margin:3px 0'},L.map((q,i)=>E('div',{class:'row',style:'flex-wrap:nowrap'},E('span',{style:'width:58px'},'Point '+(i+1)),
   vJobSel(q[2],v=>{if(v){q[2]=v;q[3]=q[3]||8}else q.length=2;vilChange(true);vilRender()}),
   q[2]?E('input',{type:'number',min:2,max:60,value:q[3]||8,title:'seconds they work here',style:'width:40px;flex:none',onchange:e=>{q[3]=cl(Math.round(+e.target.value||8),2,60);vilChange(true)}}):null,q[2]?E('span',{style:'flex:none'},'s'):null))):null,
  vSlM(o,'Wait at points','wait',0,10,.5,2,' s'),vSlM(o,'Speed','speed',15,80,1,36,''),
  E('label',{class:'row',style:'cursor:pointer'},E('input',{type:'checkbox',checked:VWALK,onchange:e=>{VWALK=e.target.checked;vilSync()}}),' Walk it now, while I edit'),
  E('div',{class:'hint'},'A point by a tree, rock, water, the forge\'s anvil or the bank\'s coins gets that job by itself. Pick a job in the list for any point: they work there for its seconds, then walk on.'))}
function vilAddPt(o,x,y){const L=o.move.path;if(L.length>=24){VMSG='24 points is the most.';return vilRender()}
 const g=jobGuess(o.where.zone,x,y); /* by a tree, rock, water, the anvil or coins: that job, standing beside it */
 L.push(g?[Math.round(g.x),Math.round(g.y),g.k,g.k==='coins'?4:8]:[Math.round(x),Math.round(y)]);VMSG='Point '+L.length+(g?': '+JOBS[g.k].n.toLowerCase()+' here (change it in the list).':'.');vilChange(true);vilRender()}
function vJobSel(v,f){return vilEl('select',{style:'flex:1;min-width:0',onchange:e=>f(e.target.value)},[['','Nothing']].concat(Object.entries(JOBS).map(([k,j])=>[k,j.n])).map(([k,l])=>vilEl('option',{value:k,selected:(v||'')===k},l)))}
/* the path on the ground (the ground's transform is on: called from npc3 for the villager you edit) */
function vilPath3(){const o=vilCur();if(!o||o.move.type!=='route'||!o.move.path.length)return;const L=o.move.path;
 ctx.lineWidth=2;ctx.setLineDash([6,5]);ctx.strokeStyle='rgba(255,216,96,.9)';ctx.beginPath();ctx.moveTo(o.where.x,o.where.y+10);for(const [x,y] of L)ctx.lineTo(x,y+10);if(L.length>1)ctx.lineTo(L[0][0],L[0][1]+10);ctx.stroke();ctx.setLineDash([]);
 L.forEach(([x,y,k],i)=>{ctx.fillStyle=!i?'#60e060':k?'#ff9040':'#ffd860';ctx.strokeStyle='#000';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(x,y+10,5,5,0,0,7);ctx.fill();ctx.stroke()})}
function vilEdit(o){const E=vilEl,inZ=state==='town'&&P&&o.where.zone===P.zn;VPC=E('canvas',{width:150,height:160});
 vPut(VPN,E('div',{class:'row'},E('button',{onclick:()=>{VED=null;VMSG='';VWALK=false;VPATHM=false;vilSync();vilRender()}},'◀ All'),E('b',{style:'color:#ffd860'},o.name)),VPC,
  E('div',{class:'hint',style:'text-align:center'},'Lives in '+ZONES[o.where.zone]+(inZ?': drag them in the world to move them':'')));
 vPut(VPN,E('div',{class:'tabs'},[['who','Who'],['outfit','Outfits'],['clothes','Clothes'],['body','Body'],['face','Face'],['hair','Hair'],['extra','Extras'],['words','Words']].map(([k,l])=>E('button',{class:VTAB===k?'on':'',onclick:()=>{VTAB=k;vilRender()}},l))));
 const B=E('div');vPut(VPN,B);VFN[VTAB](o,B);
 vPut(VPN,E('h3',null,'Where they live'),E('div',null,E('button',{onclick:vilHere},'Place here'),E('button',{onclick:()=>{if(state!=='town'){VMSG='Go out into the world first.';return vilRender()}VPICK=true;MAPBIG=true;VPN.style.visibility='hidden'}},'Pick on the map')),
  E('h3',null,'Finished?'),E('div',null,E('button',{class:'go',onclick:()=>vilSend(o)},'Send to the team'),
   E('button',{class:'bad',onclick:()=>{if(VDEL!==o.id){VDEL=o.id;VMSG='Click Delete again to delete '+o.name+' for good.';return vilRender()}SET.vil=SET.vil.filter(q=>q.id!==o.id);VED=null;VDEL=null;VMSG=o.name+' is gone.';vilChange(true);vilRender()}},VDEL===o.id?'Really delete?':'Delete')),
  E('div',{class:'msg'},VMSG),VTXT?E('textarea',{value:VTXT,readOnly:true,style:'height:90px;font-size:10px',onfocus:e=>e.target.select()}):null);VMSG='';vilPrev()}
function vilPrev(){const o=vilCur();if(!VPC||!o||!VPC.isConnected)return;const g=VPC.getContext('2d');g.fillStyle='#3d5a2a';g.fillRect(0,0,150,160);
 try{const p=pic3(hum3(shapeSpec(o.shape,accLook(o)),pose3(8)),VYAW,2.4,2,false);if(p&&p.cv){g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(75,142,18,18*.59,0,0,7);g.fill();g.drawImage(p.cv,75-p.ax,142-p.ay)}}
 catch(e){g.fillStyle='#f88';g.font='11px monospace';g.fillText('Can\'t draw that',30,80)}}
setInterval(()=>{if(VPN&&VPN.style.display!=='none'&&VPC){VYAW+=.07;vilPrev()}},90); /* the preview turns slowly */
/* where they live: where you stand, a click on the world map (N), then drag them in the world */
function vilHere(){const o=vilCur();if(!o)return;if(state!=='town'||!P){VMSG='Go out into the world first.';return vilRender()}
 if(!VZ().includes(P.zn)){VMSG='Villagers live in towns, villages and camps, not in '+ZONES[P.zn]+'.';return vilRender()}
 o.where={zone:P.zn,x:Math.round(P.x+28),y:Math.round(P.y)};vilChange(true);VMSG='Placed next to you. Drag them to fine-tune.';vilRender()}
function vilPlace(z,x,y){const o=vilCur();if(!o)return;o.where={zone:z,x:Math.round(x),y:Math.round(y)};vilChange(true);VMSG='Placed in '+ZONES[z]+'.'+(state==='town'&&P&&P.zn===z?' Drag them to fine-tune.':' Go there to see them.');vilRender()}
function vilPickUI(x0,y0,k,mw,mh){const inM=mx>=x0&&mx<x0+mw&&my>=y0&&my<y0+mh,wx=WX0+(mx-x0)/k,wy=WY0+(my-y0)/k,z=inM?zAt(wx,wy):-1,ok=z>=0&&VZ().includes(z),o=vilCur(),nm=o?o.name:'they';
 const s=!inM?'Click on the map where '+nm+' should live (click outside to cancel)':ok?'Put '+nm+' here, in '+ZONES[z]:z>=0?ZONES[z]+': villagers live in towns, villages and camps':'Not out in the wilds: pick a town, village or camp',w=s.length*6.6+20;
 ctx.fillStyle='rgba(20,14,6,.94)';ctx.fillRect(W/2-w/2,y0+4,w,22);ctx.strokeStyle='#a8843c';ctx.strokeRect(W/2-w/2+.5,y0+4.5,w-1,21);tx(s,W/2,y0+19,ok?'#9fe8a0':'#ffe8a8',11,'center');
 if(inM){ctx.strokeStyle='#000';ctx.lineWidth=4;ctx.beginPath();ctx.arc(mx,my,6,0,7);ctx.stroke();ctx.strokeStyle=ok?'#60ff60':'#ff6060';ctx.lineWidth=2;ctx.stroke()}
 BT.push({x:0,y:0,w:W,h:H,fn:()=>{if(!inM){VPICK=false;MAPBIG=false;return}if(!ok)return;VPICK=false;MAPBIG=false;vilPlace(z,wx-WO[z][0],wy-WO[z][1])}})}
function vilDown(){const o=vilCur();if(!o||state!=='town'||!P||mx>=W||o.where.zone!==P.zn)return false;const [wx,wy]=mwl();
 if(Math.hypot(o.where.x-wx,o.where.y-10-wy)<=30){VDRG={dx:o.where.x-wx,dy:o.where.y-wy};return true}
 if(VPATHM&&o.move.type==='route'){vilAddPt(o,wx,wy-10);return true}return false}
function vilUI(){if(VPICK&&!MAPBIG)VPICK=false;if(VPN&&!VPICK&&VPN.style.visibility)VPN.style.visibility='';
 if(!VDRG)return;const o=vilCur();if(!o||!mHeld||!P||o.where.zone!==P.zn){VDRG=null;if(o){vilChange(true);vilRender()}return}
 const [wx,wy]=mwl();o.where.x=Math.round(wx+VDRG.dx);o.where.y=Math.round(wy+VDRG.dy);for(const n of NPCS.concat(LNPC))if(n.id===o.id){n.x=o.where.x;n.y=o.where.y}}
/* "Send to the team": the villager as an npcs/ file, laid out like the others */
function vilFile(o){const q=v=>JSON.stringify(v),key=k=>/^[a-z_$][\w$]*$/i.test(k)?k:q(k),obj=O=>'{ '+Object.entries(O).map(([k,v])=>key(k)+': '+q(v)).join(', ')+' }',
  arr=(L,ind)=>'[\n'+L.map(s=>ind+'  '+q(s)+',\n').join('')+ind+']',z=ZONES[o.where.zone]||'zone '+o.where.zone,cm=s=>String(s).replace(/\*\//g,'* /');
 const chat=o.chat.concat(['Welcome, traveller.','I have lived here all my life.','Mind how you go.']).slice(0,Math.max(3,o.chat.length)),says=['greet','night','idle'].filter(k=>o.says[k].length);
 return ['/* '+cm(o.name)+(o.role?' ('+cm(o.role)+')':'')+', '+z+'. Made in the game\'s villager maker. */','NPC({','  id: '+q(o.id)+',','  name: '+q(o.name)+',','  role: '+q(o.role)+',','  colour: '+q(o.colour)+',',
  '  where: { zone: '+o.where.zone+', x: '+o.where.x+', y: '+o.where.y+' },  /* zone '+o.where.zone+' = '+cm(z)+' */','  shape: '+o.shape+',','  title: '+q(o.name.toUpperCase())+',',
  '  look: {',...Object.entries(o.look).map(([k,v])=>'    '+key(k)+': '+(v&&typeof v==='object'?obj(v):q(v))+','),'  },',
  "  move: { type: '"+o.move.type+"'"+(o.move.type==='stand'&&o.move.job?", job: '"+o.move.job+"'":'')+(o.move.type==='wander'?', radius: 50':o.move.type==='route'?', path: '+JSON.stringify(o.move.path).replace(/,/g,', ')+', wait: '+o.move.wait+(o.move.speed!==36?', speed: '+o.move.speed:''):'')+' },','  accessories: '+q(o.accessories)+',',
  ...(says.length?['  says: {',...says.map(k=>'    '+k+': '+arr(o.says[k],'    ')+','),'  },']:[]),'  chat: '+arr(chat,'  ')+',','});',''].join('\n')}
function vilSend(o){const txt=vilFile(o),fn=(o.name.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||o.id)+'.js';VTXT=txt;
 try{navigator.clipboard&&navigator.clipboard.writeText(txt).catch(()=>{})}catch(e){}
 try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/javascript'}));a.download=fn;document.body.appendChild(a);a.click();a.remove()}catch(e){}
 VMSG='Copied, and saved as '+fn+'. Give it to G in #development (paste it, or attach the file) and G adds '+o.name+' to the game for everyone.';vilRender()}
SET.vil=vilClean(SET.vil);vilSync();
