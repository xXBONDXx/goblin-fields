/* ---- the doorway from the arcade to it2's server (it2 and .bond567, 2026-12-21) ----
   Goblin Fields now lives on it2's server. On the arcade's address this page collects your characters (the arcade's saves are synced first, so the
   ones in your account come too) and passes COPIES of them along in the link, after the #, which is never sent over the network. The arcade keeps its own.
   If the server doesn't answer, or the player would rather stay, the arcade's own copy of the game opens as always. An invite to a private room
   (#join=) stays on the arcade: that is where the room is.
   At the other end doorIn puts them on the list, checked like any character file (chFileRead). SET.moved (in gf.settings) = { first id: time of the copy that came },
   so nothing arrives twice; one that was played on the arcade since then comes as "<name> (arcade)", so neither progress is lost. */
const DOORH=['sidequestarcade.games','www.sidequestarcade.games'],DOORTO='https://games.tail0b7fff.ts.net/goblin-fields/',DOORMAX=9e5;
const b64u=b=>{let s='';for(let i=0;i<b.length;i+=4096)s+=String.fromCharCode.apply(null,b.subarray(i,i+4096));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},unb64u=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const zipTo=async(t,S)=>new Uint8Array(await new Response(new Blob([t]).stream().pipeThrough(S)).arrayBuffer());
async function doorPack(){const L=chIds().map(id=>({id,e:chEntry(id)})).filter(q=>q.e).map(q=>({at:q.e.at,f:chFileOut(q.id)}));if(!L.length)return '';const t=JSON.stringify(L);
 return typeof CompressionStream==='function'?'z'+b64u(await zipTo(t,new CompressionStream('deflate-raw'))):'t'+b64u(new TextEncoder().encode(t))}
/* unpacks no more than MVMAX x 3, however small the packed text was */
async function doorUnpack(s){const b=unb64u(s.slice(1));if(s[0]!=='z')return new TextDecoder().decode(b);const r=new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),P_=[];let n=0;
 for(;;){const {done,value}=await r.read();if(done)break;n+=value.length;if(n>MVMAX*3){r.cancel();throw new Error('too big')}P_.push(value)}return new TextDecoder().decode(await new Blob(P_).arrayBuffer())}
const doorUp=()=>new Promise(ok=>{const i=new Image(),t=setTimeout(()=>ok(false),7000);i.onload=()=>{clearTimeout(t);ok(true)};i.onerror=()=>{clearTimeout(t);ok(false)};i.src=DOORTO+'up.png?t='+Date.now()}); /* a picture: any page may ask for one, and it only loads if the server really is up */
let DOOR=null;
async function doorOut(){const E=(t,css,x)=>{const e=document.createElement(t);e.style.cssText=css;if(x)e.textContent=x;return e},d=E('div','position:fixed;inset:0;z-index:5;background:#14100c;color:#f0c040;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;font:16px "Courier New",monospace;text-align:center;padding:20px;box-sizing:border-box');
 const stay=E('button','margin-top:18px;background:#2a2018;color:#ddd;border:1px solid #5a4630;padding:10px 16px;font:13px "Courier New",monospace;cursor:pointer','Stay and play on the arcade');d.append(E('div','font-size:30px;font-weight:bold','GOBLIN FIELDS'),E('div','','Taking you to the game\'s own server...'),E('div','color:#bbb;font-size:13px;max-width:520px;line-height:1.5','Your characters come with you, and copies stay here on the arcade.'),stay);
 let on=true;const back=m=>{on=false;d.remove();DOOR=null;if(m)TMSG=m};DOOR=d;stay.onclick=()=>back('You\'re playing the arcade\'s own copy of the game.');document.body.appendChild(d);
 try{const up=doorUp();while(TSYNC&&on)await new Promise(r=>setTimeout(r,80));if(!await up)return on&&back('The game\'s own server isn\'t answering right now, so this is the arcade\'s copy. Your characters are here.');
  const p=await doorPack();if(!on||state!=='title')return;if(p.length>DOORMAX)return back('Your characters are too big to bring along by themselves. Use Move to save them to files.');
  location.replace(DOORTO+(p?'#gfmove='+p:''))}catch(e){if(on)back('Something went wrong on the way to the game\'s own server, so this is the arcade\'s copy.')}}
/* the characters in a link: on to the list */
async function doorIn(s){let L;try{L=JSON.parse(await doorUnpack(s))}catch(e){L=null}while(TSYNC)await new Promise(r=>setTimeout(r,80));if(!Array.isArray(L)){TMSG='Your characters couldn\'t be read from the link. They are still on the arcade.';return}
 let M=SET.moved;if(!M||typeof M!=='object'||Array.isArray(M))M={};const came=[],full=[];let bad=0;
 for(const q of L.slice(0,8)){const at=q&&q.at,r=q&&typeof at==='number'?chFileRead(q.f):{err:1};if(r.err||!r.mid){bad++;continue}const k='m'+r.mid;if(M[k]===at)continue;
  if(!Object.prototype.hasOwnProperty.call(M,k)&&chSame(r.mid)){M[k]=at;continue}const again=Object.prototype.hasOwnProperty.call(M,k);if(again&&at<M[k])continue;
  const m=chFileAdd(r,again,again?undefined:1);if(m){full.push(r.g.look.name);continue}M[k]=at;came.push(r.g.look.name)}
 SET.moved=M;saveSettings();if(state==='title'){titleList();const T_=[];if(came.length)T_.push(came.join(' and ')+(came.length>1?' have':' has')+' arrived from the arcade.');if(full.length)T_.push('No room for '+full.join(' and ')+': still safe on the arcade.');if(bad)T_.push('One character couldn\'t be read: still on the arcade.');if(T_.length)TMSG=T_.join(' ')}}
setTimeout(()=>{const at=DOORH.includes(location.hostname),h=location.hash||'';if(at){if(!/(^#|&)(join=|stay)/.test(h)&&!/[?&]join=/.test(location.search||''))doorOut();return}
 const m=/^#gfmove=([zt][\w-]+)$/.exec(h);if(m){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
 let from=!!m;try{from=from||DOORH.includes(new URL(document.referrer).hostname)}catch(e){}
 (async()=>{if(m&&m[1].length<=DOORMAX+10)await doorIn(m[1]);if(from)await acMoved()})()},0);
