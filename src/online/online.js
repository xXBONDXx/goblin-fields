/* ================= online co-op =================
   Through the arcade's relay (docs/online-play.md in the arcade repo). One room = one match = one shared world: a town
   where everyone walks around, and fights the whole team goes into together. Every computer runs the same world from
   the same seed and the same turns of orders (one turn every 100 ms = 6 steps). Shops, the house and the storage chest
   stay on your own screen; your town character just stands there with "..." while you are inside.
   Servers (Official 1) are the arcade's drop-in rooms: always the same one, anyone comes and goes. Their world starts
   with nobody in it, and every player arrives as a `join` order (a newcomer mid-fight waits as a ghost); a leaver's
   place is freed by `left`. Private rooms (a code or an invite link) work the same way as before. */
const NET=(window.SideQuest&&window.SideQuest.net)||null; /* null outside the arcade: no Online button */
const TPT=6; /* steps per turn */
/* the world's version: bump it whenever the fight, the town, the kit or the world's data changes, so players on
   different versions of the page never share a world (they would drift apart) */
const GF_SIM=161; /* 161: the Hollow Throne's gear in white and gold (looks only) */ /* 160: Halden's statue in the town square is solid */ /* 159: the Forgotten One */ /* 157: easier Desert Tomb and Storm Peaks */ /* 156: ranged and magic gear for levels 74 to 90 (data/high-gear.js), so a kit may hold higher numbers */ /* 155: names of our own for items and the Bounty skill (ids are the same) */ /* 154: achievements (ui/achievements.js; nothing in the shared world) */ /* 153: more skin colours (SKINA), so the look in a kit may hold a higher number */ /* 152: going into a dwarven hall no longer depends on the open screen (dhAt); Old Marlo sails to the Sapphire Isles, the Tidewall Ruins and the Frostgale Isles (world/marlo-boats.js) */ /* 151: the Gloam Mother can't be pushed, doesn't give up while you're near, and throws webs, and closes in on whoever keeps away (gmStep, gmLand, gloamdeep.js); nobody is knocked into a cave's rock; the elven festival's best scores (WEV.fb, festival.js) */ /* 150: eagles and mine carts (world/travel.js); bank notes can be traded (player/bank.js); Castle Draymoor (world/vampire-castle.js); more kinds of weapon, melee, ranged and magic (data/weapon-kinds.js); bait in traps; the farms' clear ground and meals (skills/farming.js), the eight guilds' grounds, zone 0 all round them, no monsters in them (guild-data.js), the Dark Oak's teleport stone, the Gloamdeep (zone DPZ, gloam-data.js, gloamdeep.js) */ /* 149: eighteen more world events (world/more-events.js) */ /* 148: nine new summons with their own levels and points (combat/new-summons.js); 147: the Elder Dragon has a sixth of its health, its fireballs do ranged damage and it stomps (melee) */ /* 146: aiming and magic specials out in the open country north and west of town (applyOrder 'in', fireA) */ /* 145: the Stoneheart's hall (zone SKZ, skCross); the caves' shapes (world/caverns.js); longbows shoot 25% further (bowLife); Moonshadow Abbey (world/abbey.js: solid walls, safe ground, a pad, a carriage and a road); the blessing (kit bl: prayers outside dungeons, blStep) */ /* 144: cosmetics in the kit's look (look.ac, gold panning's nugget trade); the mining and smithing bosses (SKB, order sb); deep caves (aDk: tougher further in, a safe mouth); slower in the woods (brushMul); twice the wild country's animals (HUNT); the goblin camp moved near town (WOA 21); world events (WEV, order ev, their creatures in HUNT); the skill masters' buildings (IB), moved stations (wstBlk) and the Hollow Captain's spot */ /* was: */ const GF_SIM0=143; /* 143: horses: whistle (order hr), ride 60% faster in the open world (p.rd, p.rw, kit hr); 142: the elven weapons rebalanced (+17, the blade fast with a bleed, the bow and staff further with homing), four more crafted weapons */ /* 136: boats put everyone on the pier, 2026-12-16. */ /* 135: dev mode's tools work online (kit.dev), 2026-12-16. */ /* 134: the rivers and marshes it2 drew, with Redmesa, 2026-12-16. */ /* 133: Redmesa, the sand people's town, 2026-12-16. */ /* 131: fewer trees (and cactuses) on the new hills, 2026-12-15. */ /* 130: the elven villages are up in the trees, 2026-12-15. */ /* 129: the newest bosses each drop the full set in the style of their weapon, 2026-12-15. */ /* 128: weapons: slow and fast uniques, critical hits, homing shots, 2026-12-15. */ /* 127: the elven town is up in the trees, an area of its own (ELZ), 2026-12-15. */ /* 126: creatures with nobody near stand still everywhere (online lag), 2026-12-15. */ /* 125: the last five bosses of the Forgotten Realm, 2026-12-15. */ /* 124: five more (Blazing Desert to Cinderwood); realm bosses can't be pushed, 2026-12-15. */ /* 123: the next five bosses of the Forgotten Realm, 2026-12-15. */ /* 122: the first six bosses of the Forgotten Realm (RZ, their weapons and sets), 2026-12-15. */ /* 121: the Forgotten Realm (zone RLM, its creatures, the portal's order tp r), and the Vault's and the Throne's grounds always in zone 0, 2026-12-15. */ /* 120: the Hollow Throne (floors 15-19, its echoes HTP, its weapons) and its grounds south of Emberwatch Fort, 2026-12-15. */ /* 119: the Sunspire Vault (floors 10-14, its mirrors, beams and storm VTP, its weapons) and its grounds south of the Ruins, 2026-12-15. */ /* 118: the Deepforge (its floors follow the spire's in SPF, its plates DFP, its weapons) and its grounds in zone 40, 2026-12-15. */ /* 117: Madame Fenwick's shop moved to the bank road (zone 7), 2026-12-15. */ /* 116: walk-in shops and inns (IB, ibBlkW), the town's roads and trees round them, 2026-12-15. */ /* 115: enhanced gems (drops, weapon gems), 2026-12-15. */ /* 114: the Gemsetter's bench is solid; worn-out uniques, 2026-12-15. */ /* 113: the Magma Hollow (zone MGZ), its solid Behemoth, the Magma set, 2026-12-15. */ /* 112: the Dark Oak mine (zones DKM on, its hill DHILL, its monsters), 2026-12-15. */ /* 111: the inns (INNS, solid via innBlk; the kit's inn is where knockOut wakes you), 2026-12-14. */ /* 110: the magic specials: an arcane nova, and each unique staff its own (mSpec, MSP; p.wd the Lunar ward), 2026-12-14. */ /* 109: lava, cactus and being on fire hurt out in the world (p.onf, hazStep), half your pouch dropped when knocked out there (2026-12-14). */ /* 108: the Silverbough Spire (modes spire / sboss, its bosses' bullet hell, bouncing shots, kit su / sc, 2026-12-14). */ /* 107: the new world from it2's map picture (land grid, areas moved, roads, bridges, 2026-12-13). */ /* 106: Veylin's workshop east of the elven town is safe ground like the town (inElfT), pharmacology potions in the kit (it2, 2026-12-13). */ /* 105: teleport stones, order tp with s (it2, 2026-12-12). */ /* 104: Dawnwatch Keep and the south-west peninsula; monsters chase further and hurry home (it2). */ /* 103: the coast and Frostpeak's foot wander (it2, no straight lines). */ /* 102: the bank square, quarry, forge and workshop back next to Brightward (it2). */ /* 101: the world twice as big, the land between the areas doubled (it2, 2026-12-10). */ /* 100: the elven town (solid houses, a safe square, Sylwen heals) (it2, 2026-12-10). */ /* 99: the world is 9x bigger: new land all round, the old ridge has a pass and ends in the north (it2, 2026-12-10). */ /* 97: the dungeon exit opens in the middle of the arena; step off it first if you were standing there (it2, 2026-12-10). */ /* 96: solid fence round the dungeon, Olwen moved, the Air obelisk makes air runes only (it2, 2026-12-09). */ /* 95: prayers and the special work in solo dungeons; walk to the arena edges (2026-12-09). */ /* 93: dungeon arenas are 1.5x bigger each way, and far-off foes walk in faster (it2, 2026-12-09). */ /* 92: the extra weapons slot between the main tiers by level and max hit (it2, 2026-12-09). */ /* 91: pets in the keep stay near you and don't walk through walls (it2, 2026-12-09). */ /* 90: walking up and down the screen is as quick as left and right (it2, 2026-12-09). */ /* 89: the town's invisible wall at y 168 is gone: walk up to the wall, round the Weapons and Armour buildings (G, it2 2026-12-09). 88: shots fly on into the next area outside (it2, 2026-12-09). 87: the keep's way out on every floor (it2, 2026-12-08). 86: the magic special lands where you aim anywhere in the keep. 85: pet chances are 1 in 250 for bosses, 1 in 150 for mini-bosses (it2, 2026-12-08). 84: the keep is one corridor maze per floor (it2, 2026-12-08). 83: fights outside follow the dungeon rules (crits, burns, armour by attack type...; 82 computers would disagree). 82: the Iron sword (melee tier 11; kits from 81 don't know it). 81: the Entwood staff (magic tier 10; kits from 80 don't know it).  80: the Web Queen rolls for her cape (1 in 10) for every player. 79: boss armour sets for dungeons 7-9 (Pharaoh's Regalia, Shadowsteel, Stormcaller) and their specials. 78: prayers and prayer potions work outside the dungeons. 77: combat works everywhere outside the dungeons (it2). 76: walls fixed at the forge (Marcus's stall) and the workshop (under the halls' roofs) (it2); 75: out hunting, shots fly (PA) and animals drop bones (HD), prayers work, hits weaker below an animal's Hunter level, the Swiftsnare lures only foxes (it2); 74: the Elder Dragon waits, immune, through its 6 s entrance (e.intro); 3D: walking goes the way the screen shows, in finer steps (-8 to 8) (bb); 73: mini-bosses from the 2nd dungeon on have a special every 20 s (bb); 72 also: every regular monster has its own look (bb); 72: monster roles (tank, fast, heavy, quick) and levels on the combat scale (bb); 71: drops last twice as long, pets and summons pick them up (bb); 70: combat levels on the kit (cl) (bb); 69: tree ents in the Dark Oak Forest, thicker fog (bb); 68: the old keep's outer wall, a smaller bank (bb); 67: keep relic tasks from Sir Aldric, on his third task card (bb); 66: the keep's chests each in their own guarded room, doors never shut (bb); 65: the old keep is a maze of rooms over 5 floors (bb); 64: the old shaft is 3x bigger (bb); 63: the old keep, room by room (bb); 62: the old shaft (zn 19): big rocks, a gem rock and level 80 monsters (bb); 61: the Dark Oak Forest (zn 18): its map, walls, wolves and bears (bb); 60: steel bars, dark oaks, support beams and Dorrin's quest (bb); 59: the quarry's cliff is gone (bb); 58: the lake's new shape (bb); 57: the western mountains, the mine moved into them (bb); 56: no attacking with your weapon away (bb); 55: walk anywhere on the world map, roads 15% faster (bb); 54: the coast road is a whole chunk and the savanna's river is gone (bb); 53: the coast road (zn 17) and the port half a chunk south, fighting scares animals in the woods, a second click on your style puts your weapon away (bb); 52: the box trap needs Hunter 15 (bb); 51: traps wait 6 s and their spot tires (bb); 50: one world map: the areas above ground join up, and the south trail (zn 16) links the lakeside and the savanna (bb); 49: a gate into the sheep pen (bb); 48: golden food heals 1.5x, then +0.5 HP and prayer a second for 5 s (bb); 47: the sheep pen moves to the North woods, and its fence is solid (bb); 46: Crafting, the workshop (zn 15) east of the forge, the ammo slot (bb); 45: Smithing, and the forge (zn 14) south of the quarry (bb); 44: the kit carries Mayhem and Chaos bests (lb) for the leaderboards (bb); 43: master stock weapons 8-9, armour sets 17-22, artifacts 6-8 (bb); 42: boss special attacks from the 4th boss on, player slow / root (bb); 41: the spirit cleric heals other summons (bb); 40: dungeon drops land where you can walk (bb); 39: the Fury Surge prayer (bb); 38: attacks in the wilds and the mine work as in a dungeon, with the special (bb); */ /* 37: golden food heals double (eat order g); each boss weapon its own attack (bb); */ /* 36: better drop chances after 20 kills with no drop (bb); */ /* 35: followers hit 10% harder (bb); */ /* 34: Chaos mode (bb); */ /* 33: a trap's scare ring is 160 and works for any player; animals in it run (bb); */ /* 32: wider zone gates and dungeon exit (bb); sacks are items holding a mix (bb); */ /* 31: standing by your trap scares animals off; prayer refills when the exit opens (bb); 30: a dungeon's exit opens after the last boss (bb); 29: the Elder Dragon drops the Infernal cape (bb); 28: bats, vampires and werewolves in the mine (bb); 27: the quarry and the mine, zones 9-13 (bb); 26: a lion and a rhino on the isle (bb); 25: the sea monster isle, zone 8 (bb); 24: skilling sets (bb); 23: unique traps (bb); 22: trading, the house teleporter's 'tp' to the Lakeside (bb); 21: the Elder Dragon's bleed and fire weapons (bb); 20: the new mini-bosses drop pets (bb); 19: melee +25% and melee armour tk / hpb; guardian, cleric, beast followers (bb); 18: the special no longer waits for the attack cooldown (bb); 17: a team that won comes out in front of the keep (bb); 16: the dragon stays at the top; Mayhem pays by kills (mC) (bb); 15: boss slayer tasks raise drop and pet odds (bb); 14: Mayhem has no coin drops and counts its time, mE (bb); 13: the economy rework, smaller coin drops (bb); 12: seven more dungeons, the dragon's breath (bb); 11: no food drops (bb); 10: the bank square, zn 7 (bb); 9: home teleport order tp (bb); 8: parties (bb); 7: animals carry a slow-down (bb); 6: bb's north road and port zones on top of G's 5; 5: away time winds down instead of resetting (G); 4: hunting animals in the world (bb); 3 was the online fixes */
const MAXP=8,SRVMAX=10; /* players in a private server, and in Official 1 */
let ROOM=null,ONLINE=false,MSID='',NQ=[],curT=null,curTicks=0,WP='town',GO=null,AFT=0,inTurn=-9,lastSnap=0,fixFor=[],
 lobbyMsg='',codeTxt='',codeEdit=false,quiet=false,netConn=true,netDesyncs=0,SRV=null,svList=null,svAt=-1e9,
 WV=0,NMS={},netName='',netNameEdit=false,badCode='',leaveAsk=false,wantFix=false,pendLeave=null,busyAt=-99,faceX=1;
const SERVERS=[{id:'official-1',n:'Official 1'}];
const svName=id=>(SERVERS.find(s=>s.id===id)||{n:'Server'}).n;
const errSeen={};
/* something from another computer broke a rule: dropped, and said once in the console */
function logOnce(what,e){if(errSeen[what])return;errSeen[what]=1;try{console.warn('[Goblin Fields] dropped a bad '+what+' from another player',e&&e.message||e)}catch(x){}}
function guard(what,fn){try{fn()}catch(e){logOnce(what,e)}}
/* which servers are running, with their player counts (a server that isn't listed has nobody on it) */
function svRefresh(){if(!NET||!NET.servers)return;svAt=performance.now();NET.servers().then(l=>{svList=l},()=>{})}
function netOpen(id){SRV=id;lobbyMsg='Joining '+svName(id)+'...';
 NET.open(id,{name:lobbyName(),maxPlayers:SRVMAX,turnMs:100,ordersPerTurn:8,orderBytes:1024}).then(enterRoom,e=>{SRV=null;netErr(e)})}
/* names shown for other players come only from the server: its list of the room's players, or the names in its own
   start and join messages. Never from a kit, an order or a world copy. */
function pn(p){if(!p)return 'Player';const r=ROOM&&ROOM.players.find(x=>x.slot===p.slot&&!x.left);return (r&&r.name)||NMS[p.slot]||'Player'}
/* a fresh character's kit, for a teammate until their own kit arrives */
function kit0(){const g=G;G=newG();const k=mkKit();G=g;return k}
function netSend(o){if(!ONLINE||!ROOM)return false;ROOM.send(o);if(SET.roll){PEND.push({s:JSON.stringify(o),o:JSON.parse(JSON.stringify(o)),t:pNow()});if(PEND.length>60)PEND.shift()}return true}
/* movement and aim go out at most once a turn */
function netReady(){if(!ONLINE)return true;if(ROOM.turn===inTurn)return false;inTurn=ROOM.turn;return true}
/* B: a change of keys (move, attack) goes out at once, up to 3 a turn (the room allows 8 orders a turn) */
let burstT=-9,burstN=0;
function netBurst(){if(!ONLINE)return true;if(ROOM.turn!==burstT){burstT=ROOM.turn;burstN=0}if(burstN>=3)return false;burstN++;inTurn=ROOM.turn;return true}
/* the name other players see: typed in the lobby (it starts as your character's name); the server checks it */
const lobbyName=()=>(netName||'').trim()||(G.look.name||'').trim()||NET.randomName();
function netErr(e){
 if(e&&e.code==='name_taken'&&e.suggest){netName=e.suggest;lobbyMsg='Someone here already has that name, so we picked "'+e.suggest+'". Change it above if you like, then join again.';return}
 lobbyMsg=(e&&e.msg)||'Something went wrong. Try again.';if(e&&e.code==='bad_name')lobbyMsg+=' Change your name above.'}
function openLobby(){state='lobby';menu=null;lobbyMsg='';codeEdit=false;netNameEdit=false;leaveAsk=false;
 if(!netName)netName=(G.look.name||'').slice(0,16);
 if(!NET)return;svRefresh();const l=NET.linkCode();if(l&&!codeTxt)codeTxt=l.replace('-','').toUpperCase()}
function netCreate(){lobbyMsg='Making a server...';NET.create({name:lobbyName(),maxPlayers:MAXP,turnMs:100,ordersPerTurn:8,orderBytes:1024}).then(enterRoom,netErr)}
function netJoin(){if(codeTxt.length<6){lobbyMsg='Type the 6-letter code first.';return}
 if(codeTxt===badCode){lobbyMsg=LATE;return} /* asking again would only count as another failed try */
 lobbyMsg='Joining...';
 NET.join(codeTxt,{name:lobbyName()}).then(enterRoom,e=>{netErr(e);if(e&&e.code==='locked'){badCode=codeTxt;lobbyMsg=LATE}if(e&&e.saved)lobbyMsg="You're already in that game: press Rejoin."})}
const LATE="That game has already started, and nobody new can join it once it has. Ask your friends to make a new private server, or play on Official 1.";
function netRejoin(){NET.rejoin({saved:true}).then(r=>r?enterRoom(r):lobbyMsg='Nothing to rejoin.',netErr)}
function enterRoom(room){
 ROOM=room;lobbyMsg='';codeEdit=false;netNameEdit=false;if(state==='title')state='lobby';
 lsSet('gf.online',{ch:CH}); /* a reload comes back into this game as this character */
 smEnter(room);room.on('start',s=>guard('start',()=>netBuild(s)));
 room.on('turn',t=>{NQ.push(t);pcHear(t);if(document.hidden&&ONLINE&&NQ.length>10)guard('turn',()=>netFrame(.1))}); /* it2, .bond567 (2026-12-15): a hidden tab draws nothing, but it keeps playing the turns as they come, so there is nothing to catch up on when you are back */
 /* a stored snapshot (a reload, or catching up): checked before use; it never pays anything (LIVE) */
 room.on('snapshot',s=>guard('snapshot',()=>{if(!loadWorld(s.text)){pendLeave="This game's world couldn't be loaded. Try joining again.";return}NQ=[];curTicks=0;PCK=PCNEW()}));
 /* a repair from the host: only in private servers, only after the server said we are the odd one out, and only for
   a turn near ours. Open servers never repair from anyone: a device that drifts rejoins and replays the turns */
 room.on('blob',b=>guard('blob',()=>{if(SRV||!wantFix||b.from!==hostSlot())return;let o;try{o=JSON.parse(b.text)}catch(e){return}
  if(!o||!o.fix||!isI(o.n,0,1e9)||Math.abs(o.n-(ROOM.turn|0))>600||!loadWorld(b.text,true))return;
  wantFix=false;NQ=[];curTicks=0;ROOM.sync(o.n+1)}));
 room.on('desync',d=>{netDesyncs++;if(d&&isI(d.n,0,1e12)&&room===ROOM)dgSend(room,d.n);
  if(d.odd){if(SRV){srvResync()}else{wantFix=true;note('Out of sync with the team: fixing it...',3)}}
  if(ROOM&&ROOM.host&&!SRV&&Array.isArray(d.slots))fixFor=d.slots.filter(s=>s!==ROOM.slot)});
 room.on('lost',()=>{pendLeave="This game can't be rejoined any more."});
 room.on('connection',c=>{netConn=c.connected;if(c.connected){lastIn='';lastKit=''}}); /* send our input and kit again */
 room.on('drop',d=>{if(d&&d.local){lastIn='';lastKit=''}});
 room.on('end',()=>{pendLeave='This game has ended.'});
 room.on('closed',c=>{if(room===ROOM)leaveOnline(c.msg)});room.on('notice',m=>guard('notice',()=>{if(room===ROOM)NOTICE={msg:String(m.msg||'').slice(0,200),end:pNow()+cl(+m.left||0,0,3600)}})); /* our own Leave already ran leaveOnline: never twice */
}
/* a server's out-of-sync page rejoins: the replay of the server's turns puts it back in step */
/* it2's server (2026-12-22): when it says we are out of step at turn n, send it our world's sections at n (simParts) so it can log
   which one differs. Kept for the last few fingerprints; fits the server's 8 KB message (details dropped first) */
const DGP=new Map();function dgKeep(n){if(!SRV)return;DGP.set(n,simParts());for(const k of DGP.keys())if(k<n-500)DGP.delete(k)}
function dgSend(room,n){const L=DGP.get(n);if(!L||typeof room.diag!=='function')return;let o=L;if(JSON.stringify(o).length>7000)o=L.map(q=>/^[PEt]|^fight|^keep|^F$|^A$|^TR/.test(q[0])?q:[q[0],q[1]]);while(o.length&&JSON.stringify(o).length>7000)o=o.slice(0,Math.floor(o.length*.8));try{room.diag(n,o)}catch(e){}}
function srvResync(){if(FHGONE)return;FHGONE=true;if(oldHere())OLDV=true;
 if(OLDV||!reloadOk()){pendLeave=OLDV?'Players here are on an older version of Goblin Fields: try again in a while.':'This server keeps going out of sync. Try again in a while.';return}
 note('Out of sync with the server: rejoining...',3);netReload()}
/* servers: the arcade only tells an odd page when 3 or more players vote, so 2 players (or a tie) that drift apart stayed
   apart (it2, 2026-12-06: a Frost Queen dead on one screen, still fighting on the other). Every page also sends its own
   fingerprint every 50 turns as an order ('fh'); 40 turns later it compares them. A page that isn't in a clear majority
   (2 players that disagree: both) twice running rejoins. Nothing here changes the world */
const FHN=new Map();let FHS=0,FHGONE=false,GOHIDE='';
function fhMine(n,h){FHN.set(n,{me:h,o:{}});for(const k of FHN.keys())if(k<n-400)FHN.delete(k)}
function fhHear(slot,o){if(!SRV||PRED||slot===ME||!isI(o.n,0,1e12)||typeof o.h!=='string'||o.h.length>16)return;const r=FHN.get(o.n);if(r)r.o[slot]=o.h}
function fhJudge(n){const r=FHN.get(n);if(!r)return;const c={};let k=0;
 for(const s in r.o){const q=PL[s];if(!q||q.left)continue;c[r.o[s]]=(c[r.o[s]]||0)+1;k++}
 if(!k)return;const me=(c[r.me]||0)+1,top=Math.max(0,...Object.keys(c).filter(h=>h!==r.me).map(h=>c[h]));
 if(!top||me>top){FHS=0;return}
 if(++FHS>=2)srvResync()}
/* rejoin as a reload does: the page comes back into the same game and replays it from the server's turns */
function netReload(){setTimeout(()=>{try{location.reload()}catch(e){}},1200)}
/* OLDV: a player on an older version was heard here, so being the odd one out is that version's doing: a reload would
   bring back this same page and loop. reloadOk(): at most 2 rejoins in 3 minutes (kept for this tab only) */
let OLDV=false;
/* a live player in this room whose page is older than ours (from their own 'v' order, kept in the world): when we are
   the odd one out it's because they still outnumber us, so reloading would only bring us back here, again and again */
function oldHere(){return !!(ROOM&&ROOM.players.some(x=>x&&!x.left&&x.slot!==ME&&PL[x.slot]&&isI(PL[x.slot].v,1,1e6)&&PL[x.slot].v<GF_SIM))}
function reloadOk(){let r;try{r=JSON.parse(sessionStorage.getItem('gf.rejoin')||'[]')}catch(e){r=[]}
 const now=Date.now();r=(Array.isArray(r)?r:[]).filter(t=>typeof t==='number'&&now-t<180000);if(r.length>=2)return false;
 r.push(now);try{sessionStorage.setItem('gf.rejoin',JSON.stringify(r))}catch(e){}return true}
const hostSlot=()=>{const h=ROOM&&ROOM.players.find(p=>p.host);return h?h.slot:null};
function leaveOnline(msg){
 const r=ROOM,was=ONLINE;ROOM=null;ONLINE=false;SRV=null;ACP=new Set();MYGO=false;MYPTY=-1;CATCH=null;OLDV=false;NQ=[];curTicks=0;WV=0;NMS={};GO=null;leaveAsk=false;wantFix=false;pendLeave=null;
 if(r&&!r.closed)r.leave();svRefresh();
 RWD=LIVE=true;reset();lsDel('gf.online');
 /* left a game that had started: back to the title (D). Never got in: back to the lobby */
 if(was)leaveChar(msg||'');else{state='lobby';lobbyMsg=msg||''}
}
/* the match starts: everyone builds the same world from the start's seed and players */
function netBuild(s){
 ONLINE=true;MSID=(s.seed>>>0)+':'+s.s; /* tells one match from another without keeping the room's code */
 NQ=[];curTicks=0;PCK=PCNEW();MKT=[];MKN=0;WP='town';GO=null;MYGO=false;OLDV=false;FHN.clear();FHS=0;FHGONE=false;ACP=new Set();AFT=0;AWS=0;lastSnap=0;fixFor=[];WV=0;wantFix=false;pendLeave=null;RWD=LIVE=true;
 RS=s.seed|0;NID=1;OVER='';EXT=0;mode='run';cur=0;E=[];D=[];B=[];PB=[];F=[];RZ=[];DFP=VTP=HTP=HDP=FOP=null;
 wave=0;kills=0;timer=0;spawning=false;mS=mN=mK=0;mT=0;mE=0;mC=0;NP=1;MB=[];acc=0;MYPTY=ptyLoad(); /* a solo game before this left its own counters */A=mkAnimals();TR=[];TRN=1;PA=[];HD=[];SEA=newSea();SKB=newSkb();WEV=newWev();HV=[];SRV=s.open||null;
 NMS={};for(const pl of s.players||[])if(isI(pl.slot,0,15))NMS[pl.slot]=String(pl.name||'').slice(0,24);
 PL=[];if(!SRV)for(const pl of s.players||[])if(isI(pl.slot,0,15)){const p=mkPlayer(pl.slot,kit0());p.k0=true;PL[pl.slot]=p}
 for(let i=0;i<PL.length;i++)PL[i]=PL[i]||null;
 ME=s.you;menu=null;lastKit='';lastIn='';inTurn=-9;
 /* on a server we only exist once our own `join` turn has been played: until then the lobby says "Loading" */
 if(SRV){state='lobby';return}
 townSpots(PL.filter(p=>p));P=PL[ME];state='town';order({k:'v',v:GF_SIM});
 note(s.rejoined?'Back in the game!':'Welcome to town! Ask Captain Garrick to lead a team into a dungeon.',4);
}
const DOUT=[372,236]; /* where you come out of a dungeon: by its door, next to Captain Garrick (it2, 2026-12-11) */
function townSpots(L,out){L.forEach((p,i)=>{if(out&&mode==='keep'){p.x=KEEPG.x+(i-(L.length-1)/2)*26;p.y=KEEPG.y+40;p.zn=18}else if(out&&mode==='fone'){if(!i)foOut(L)}else if(out&&spOn()){const d=dgN();p.x=d.x+(i-(L.length-1)/2)*26;p.y=d.y+30;p.zn=d.z}else if(out){p.x=DOUT[0]+(i-(L.length-1)/2)*26;p.y=DOUT[1];p.zn=5}else{p.x=400+(i-(L.length-1)/2)*30;p.y=396;p.zn=0}})}
/* ---- trading (it2, 2026-12-06): right-click a player in town. Both offer items and coins, both Accept, then both Confirm.
   The trade state is kept by the two traders' computers only, rebuilt from the orders even in a replay; items only
   change hands when the turn's rewards count (RWD), so a reload never trades twice. Pets and the Elder Dragon's gear stay put */
const TRK=['xq','xa','xn','xo','xk','xc','xx'];
let TRD=null,TRQ=-1,TRO=-1; /* the open trade; who asked you; who you asked */
const noTrade=id=>id[0]==='N'?!noteOK(nOf(id)):id[0]==='e'||id===CLCID||/^a:12:/.test(id)||/^w:[a-z]+:7$/.test(id);
const okTrade=id=>{if(typeof id!=='string'||id.length>40||noTrade(id))return false;try{return !!iName(id)&&(!stk(id)||qty(id)<1e7)}catch(e){return false}};
const trOn=q=>q&&!q.left&&WP==='town'&&!q.tw;
/* right-click a villager: talk, their shop, and a merchant's job (it2, 2026-12-06) */
function npcGo(n,fn){if(Math.hypot(n.x-P.x,n.y-P.y)<75&&ibAt(P.zn,n.x,n.y)===ibMe())fn();else goWay(n.x,n.y+44,fn)} /* it2: every right-click walk finds its way round things */
function npcMenu(n){if(n.id==='lb'||n.id==='mk'||n.id==='mg')return openMenu(n.n,[[n.id==='lb'?'Look at the leaderboards':n.id==='mk'?'Buy and sell':'Feed it',()=>npcGo(n,()=>open(n))],['Cancel',()=>{}]]);if(n.id==='lc')return openMenu('Bank chest',[[lcOpen(n)?'Open the bank':'Unlock',()=>npcGo(n,()=>open(n))]]);if(n.id==='kc')return openMenu('Keep chest',[[G.kch?'Open the bank':'Look',()=>npcGo(n,()=>open(n))]]);const L=[['Talk',()=>npcGo(n,()=>{open(n);if(CHAT[n.id])chatI=R(0,CHAT[n.id].length-1)})],[n.id==='mo'?'Unique rods':n.r,()=>npcGo(n,()=>open(n))]];
 if(n.id==='tr'||n.id==='g')L.push([n.id==='tr'?'Unique traps':'Unique cookware',()=>npcGo(n,()=>{open(n);UGV=true})]);
 if(n.id==='mo')L.push(['Sail to an island...',()=>npcGo(n,()=>sailAsk())]);
 if(SACKS[n.id])L.push([n.id==='tr'?'Meat & fur sacks':SACK[SACKS[n.id][0]].n,()=>npcGo(n,()=>{open(n);UGV=2})]);
 if(MJN[n.id]){const j=G.mj[n.id];
  if(!j)L.push(['Take a job',()=>npcGo(n,()=>mjTake(n.id))]);
  else if(mjHave(j)>=0)L.push(['Hand in '+mjWhat(j)+' ('+mjPay(j).toLocaleString()+' gp)',()=>npcGo(n,()=>mjHand(n.id))]);
  else{L.push(['Job: '+mjWhat(j),()=>note(MJN[n.id]+': "Still waiting for '+mjWhat(j)+(j.k==='u'?'. The '+((QT[MJ[j.i][2]]&&QT[MJ[j.i][2]].p)||T[MJ[j.i][2]].nm.toLowerCase()+'s')+' of '+AREAS[MJ[j.i][3]].n+' have it':'')+'."',5)]);
   L.push(['Give up the job',()=>{G.mj[n.id]=null;save();note('You give up the job.',2)}])}}
 openMenu(n.n,L.concat([['Cancel',()=>{}]]))}
function tradeAsk(q){if(TRD)return;if(!trOn(q)||!trOn(P))return note('You can only trade in town.',2);TRO=q.slot;order({k:'xq',s:q.slot});note('You ask '+pn(q)+' to trade.',2.5)}
function trOpen(w){TRD={w,my:[],mc:0,th:[],tc:0,ok:[0,0],cf:[0,0],st:1};TRQ=TRO=-1;if(!quiet){menu=null;order({k:'busy',v:1});sfx('click')}}
function trClose(why){if(!TRD)return;TRD=null;if(!quiet){order({k:'busy',v:0});if(why)note(why,2.5)}}
function tradeOrder(slot,o){const me=slot===ME;
 if(o.k==='xq'){if(o.s===ME&&!me&&!TRD&&trOn(PL[slot]))TRQ=slot;return}
 if(o.k==='xn'){if(o.s===ME&&TRO===slot){TRO=-1;if(!quiet)note(pn(PL[slot])+' does not want to trade.',2.5)}if(me&&TRQ===o.s)TRQ=-1;return}
 if(o.k==='xa'){if(TRD)return;if(me&&TRQ===o.s&&trOn(PL[o.s]))trOpen(o.s);else if(o.s===ME&&TRO===slot&&trOn(PL[slot]))trOpen(slot);return}
 if(!TRD||!(me||slot===TRD.w))return;
 if(o.k==='xx'){trClose(me?null:pn(PL[slot])+' cancelled the trade.');return}
 if(o.k==='xo'){const it=Array.isArray(o.it)?o.it.slice(0,12):[],c=isI(o.c,0,1e9)?o.c:0;
  if(me)TRD.my=it.filter(e=>Array.isArray(e)&&isI(e[0],0,INV-1)&&okTrade(e[1]));else{TRD.th=it.map(e=>Array.isArray(e)?e[1]:null).filter(okTrade);TRD.tc=c}
  if(me)TRD.mc=c;TRD.ok=[0,0];TRD.cf=[0,0];TRD.st=1;return}
 if(o.k==='xk'){TRD.ok[me?0:1]=1;if(TRD.ok[0]&&TRD.ok[1])TRD.st=2;return}
 if(o.k==='xc'){if(TRD.st!==2)return;TRD.cf[me?0:1]=1;if(TRD.cf[0]&&TRD.cf[1]){const t=TRD;TRD=null;if(RWD)trDo(t);if(!quiet){order({k:'busy',v:0});note('Trade complete!',2.5);sfx('coin')}}}}
function trDo(t){for(const [i,id] of t.my)if(G.inv[i]===id)G.inv[i]=null;
 spend(Math.min(t.mc,cash()));G.purse=(G.purse||0)+t.tc;
 for(const id of t.th)if(!invAdd(id))G.claim.push(id); /* never needed: you can't accept without room. Only a safety net */
 save()}
/* your offer: the bag slots you put in, and coins */
/* room in your bag for their offer, once your own offer has gone (stackables join a stack you keep) */
function trRoom(t){const mine=new Set(t.my.map(e=>e[0]));let need=0;for(const id of t.th)if(!(stk(id)&&G.inv.some((v,i)=>v&&!mine.has(i)&&stk(v)&&sBase(v)===sBase(id))))need++;return invFree()+t.my.length>=need}
function trSend(my,c){order({k:'xo',it:my.map(e=>[e[0],e[1]]),c})}
function trAdd(i){const id=G.inv[i];if(!TRD||!id)return;if(noTrade(id))return note(id[0]==='e'?'Pets can\'t be traded.':'The Elder Dragon\'s gear can\'t be traded.',2.5);
 if(TRD.my.some(e=>e[0]===i))return;if(TRD.my.length>=12)return note('You can offer up to 12 things.',2);trSend(TRD.my.concat([[i,id]]),TRD.mc)}
function drawTrade(){const t=TRD,q=PL[t.w];if(!q||q.left||!trOn(P)||state!=='town'){order({k:'xx'});trClose('The trade was cancelled.');return}
 const x0=110,y0=70,w=580,h=400;ctx.fillStyle='rgba(10,6,2,.6)';ctx.fillRect(-VX,0,VWD(),H);card(x0,y0,w,h);
 tx('TRADE WITH '+pn(q).toUpperCase(),W/2,y0+30,'#ff0',16,'center');
 tx(t.st===1?'Click items in your bag to offer them. Click your offer to take one back.':'Check the trade carefully, then Confirm.',W/2,y0+50,t.st===1?'#bbb':'#ffb040',11,'center');
 const grid=(gx,L,fn)=>{for(let k=0;k<12;k++)slot(gx+(k%4)*50,y0+92+Math.floor(k/4)*50,44,L[k]||null,L[k]?()=>fn(k):()=>{})};
 tx('YOUR OFFER',x0+125,y0+80,'#fd8',12,'center');grid(x0+27,t.my.map(e=>e[1]),k=>{if(t.st===1)trSend(t.my.filter((e,j)=>j!==k),t.mc)});
 tx('THEIR OFFER',x0+w-125,y0+80,'#9fe8ff',12,'center');grid(x0+w-223,t.th,()=>{});
 tx('Coins: '+t.mc.toLocaleString(),x0+125,y0+260,'#e8c020',12,'center');tx('Coins: '+t.tc.toLocaleString(),x0+w-125,y0+260,'#e8c020',12,'center');
 if(t.st===1){[[100,'+100'],[1000,'+1k'],[10000,'+10k'],[0,'Clear']].forEach(([n,l],k)=>btn(x0+22+k*52,y0+270,48,20,l,()=>trSend(t.my,n?Math.min(cash(),t.mc+n):0),null,n&&t.mc+n>cash()))}
 const st=(a,b)=>a&&b?'':a?'You '+(t.st===1?'accepted':'confirmed')+'. Waiting for '+pn(q)+'...':b?pn(q)+' has '+(t.st===1?'accepted':'confirmed')+'.':'';
 tx(t.st===1?st(t.ok[0],t.ok[1]):st(t.cf[0],t.cf[1]),W/2,y0+316,'#8f8',11,'center');
 if(t.st===1)btn(W/2-150,y0+336,140,38,'Accept',()=>{if(!trRoom(t))return note('Make room in your bag for their offer first.',2.5);if(!t.ok[0])order({k:'xk'})},'#3a6a30',!!t.ok[0]);
 else btn(W/2-150,y0+336,140,38,'Confirm',()=>{if(!trRoom(t))return note('Make room in your bag for their offer first.',2.5);if(!t.cf[0])order({k:'xc'})},'#3a6a30',!!t.cf[0]);
 btn(W/2+10,y0+336,140,38,'Cancel [Esc]',()=>{order({k:'xx'});trClose()},'#5a2a2a')}
function drawTradeAsk(){if(TRD||!isI(TRQ,0,15))return;const q=PL[TRQ];if(!trOn(q)){TRQ=-1;return}
 ctx.fillStyle='rgba(20,14,8,.88)';ctx.fillRect(W/2-180,214,360,58);frame(W/2-180,214,360,58);
 tx(pn(q)+' wants to trade with you',W/2,234,'#ffd860',12,'center');btn(W/2-110,244,100,22,'Trade',()=>order({k:'xa',s:TRQ}),'#3a6a30');btn(W/2+10,244,100,22,'No thanks',()=>{order({k:'xn',s:TRQ});TRQ=-1},'#5a2a2a')}
function presence(o){if(!o||typeof o!=='object'||!isI(o.slot,0,15))return;
 if(o.k==='join'){joinWorld(o.slot,String(o.name||'Player').slice(0,24),!!o.away);return}
 const p=PL[o.slot];if(!p)return;
 if(o.k==='away'){p.away=true;p.ix=p.iy=p.dn=0}
 else if(o.k==='back'){p.away=false;if(o.slot===ME){lastIn='';lastKit=''}}
 else if(o.k==='left'){p.left=true;mkGone(o.slot);F=F.filter(f=>f.o!==o.slot);goOut(o.slot);if(SRV&&!quiet&&p!==P)note(pn(p)+' left.',2)}}
/* someone arrives on a server: in town by the fountain (a fight that is on carries on without them) */
function joinWorld(slot,name,away){
 while(PL.length<slot)PL.push(null);
 mkGone(slot);const p=mkPlayer(slot,kit0());p.k0=true;p.away=away;NMS[slot]=name;
 p.x=355+(slot%4)*30;p.y=382+Math.floor(slot/4)*26;
 if(WP==='fight')p.tw=true;
 PL[slot]=p;F=F.filter(f=>f.o!==slot);goOut(slot);
 if(slot===ME){P=p;order({k:'v',v:GF_SIM});if(state==='lobby'){state='town';menu=null;note('Welcome to '+svName(SRV)+'!'+(WP==='fight'?' A team is in a dungeon: you can join the next one.':''),4)}}
 else if(!quiet)note(name+' joined.',2);
}
/* can this kit go into that dungeon? run: unlocked; boss: cleared; mayhem: the bosses it has beaten */
const kBeat=(k,i)=>!!(k.cb>>i&1||(k.kb|0)>>i&1);
/* MYPTY: the party this page itself joined or started, from our own orders (kept for this tab, for a reload). A copy
   of the world (a blob) can't put us in a party: loadWorld takes us out of one we didn't join */
var MYPTY=-1;
function ptyLoad(){try{const o=JSON.parse(sessionStorage.getItem('gf.pty')||'null');return o&&o.s===MSID&&isI(o.p,0,15)?o.p:-1}catch(e){return -1}}
function ptyMine(v){MYPTY=v;try{sessionStorage.setItem('gf.pty',JSON.stringify({s:MSID,p:v}))}catch(e){}}
const ptyOf=p=>p&&!p.left&&isI(p.pty,0,15)?p.pty:-1;
const party=p=>ptyOf(p)<0?[]:PL.filter(q=>q&&q!==p&&ptyOf(q)===ptyOf(p));
function leaveParty(p){const id=ptyOf(p);p.pty=-1;if(p.slot===ME&&!PRED)ptyMine(-1);if(id<0)return;const rest=PL.filter(q=>q&&ptyOf(q)===id);if(rest.length===1){rest[0].pty=-1;if(rest[0].slot===ME&&!PRED)ptyMine(-1)}}
function canGo(k,m,a,mb){return m==='fone'?a===FOA&&k.fo===1:m==='spire'?isI(a,0,SPF.length-1)&&spCan(k.sc|0,a):m==='sboss'?isI(a,0,SPF.length-1)&&!!((k.sc|0)>>a&1):m==='keep'?a===4:m==='run'?k.un>=a:m==='boss'||m==='hard'?!!(k.cb>>a&1):m==='week'?wkOK(a,mb)&&kBeat(k,0):mb.some(i=>kBeat(k,i))}
function goOut(slot){if(slot===ME)MYGO=false;if(!GO)return;GO.in=GO.in.filter(s=>s!==slot);if(!GO.in.length)GO=null}
function worldOrder(slot,o){const p=PL[slot];if(!p||p.left||!o||typeof o!=='object'||Array.isArray(o))return;
 /* the page's version: each page checks every sender against its own, so nobody can choose the room's version for
    everyone. A player on another version is out of this page's world; if this page is the odd one out it drifts, and a
    server reloads it into the newest page. A newer version heard here says so */
 if(o.k==='v'){if(!isI(o.v,1,1e6))return;WV=GF_SIM;p.v=o.v;
  if(o.v!==GF_SIM&&slot!==ME){p.left=true;mkGone(slot);F=F.filter(f=>f.o!==slot);goOut(slot);if(o.v<GF_SIM)OLDV=true;
   if(o.v>GF_SIM)note('Someone here has a newer version of Goblin Fields. If the game goes out of sync, reload the page.',4)}
  return}
 if(o.k==='fh'){fhHear(slot,o);return}
 if(o.k==='gold'){if(!PRED&&slot!==ME&&typeof o.t==='string'&&o.t.length<40&&isGold(o.t)&&inTown(p)&&atMe(p.zn)){let n='';try{n=iName(o.t)}catch(e){}if(typeof n==='string'&&n&&n.indexOf('undefined')<0)splat(p.x,p.y-80,pn(p)+': '+n.replace(/ raw /,' ').toUpperCase()+'!','#ffd84a')}return} /* a golden find: shown, never changes the world */ /* another page's fingerprint: compared, never changes the world */
 if(o.k==='busy'){p.busy=o.v?1:0;return}
 if(o.k==='eh'){if(healAt(p)){p.hp=p.max;p.pr=p.prMax}return} /* Sylwen heals (the elven town, it2 2026-12-10), and Yasmin in Redmesa */
 if(o.k==='ps'){if(WP==='town'||p.tw){const q=PRAY.find(x=>x.id===o.id);if(q&&p.kit.plv>=q.lv)p.prayer=o.id}return}
 /* parties: invite (pi), accept (pa), say no (pn), leave (pl). A party's id is the slot of whoever started it */
  /* Home teleport: back to Brightward; out of a fight you are in (kept out of it until it ends, like a player in town) */
 if(o.k==='tp'&&(o.r!=null?!rlMay(p):p.zn===RLM))return; /* the portal is the only way into the Forgotten Realm, and out */
 if(o.k==='tp'){if(WP==='fight'&&!p.tw){p.tw=true;p.ghost=false;p.pray=false;p.hp=p.max;F=F.filter(f=>f.o!==slot);if(p.pt)p.pt=null}
  if(o.r!=null)rlStep(p);else if(o.c!=null){const d=Object.prototype.hasOwnProperty.call(CTP,o.c)?CTP[o.c]:null;if(!d)return;p.zn=d[0];p.x=d[1]+(slot%4)*12-18;p.y=d[2]} /* a mastery cape */
  else if(o.s!=null){const t=typeof o.s==='string'?TPS.find(q=>q.id===o.s):null;if(!t)return;p.zn=t.z;p.x=t.x+(slot%4)*14-21;p.y=t.y+44} /* a teleport stone (it2, 2026-12-12) */
  else if(o.g!=null){if(typeof o.g==='string')trPut(p,o.g,slot)} /* an eagle or a mine cart (world/travel.js) */
  else if(o.v!=null){const t=typeof o.v==='string'?VSTOP.find(q=>q.id===o.v):null;if(!t)return;const q=WO[0];p.zn=0;p.x=t.wx-q[0]+(t.kind==='boat'?(slot%4)*4-6:(slot%4)*14-21);p.y=t.wy-q[1]} /* (a pier is narrow: close together, or you land in the water) a carriage or a boat (it2, 2026-12-13) */
  else if(o.z===8){if(p.zn!==6)return;p.zn=8;p.x=ISLE.lx+(slot%4)*16-24;p.y=ISLE.ly}else if(o.z===31){if(p.zn!==6)return;p.zn=31;p.x=SFL.x+(slot%4)*16-24;p.y=SFL.y}else if(MBT.some(b=>b.z===o.z)){if(p.zn!==6)return;mbPut(p,MBT.find(b=>b.z===o.z),slot)} /* the far islands (world/marlo-boats.js) */else if(o.z===6){if(p.zn!==8&&p.zn!==31&&!mbNear(p))return;p.zn=6;p.x=440+(slot%4)*20;p.y=250}
  else if((o.z===DPZ&&p.zn===24)||(o.z===24&&p.zn===DPZ)){const s=caveAt(o.z);p.zn=o.z;p.x=s[0]+(slot%4)*12-18;p.y=s[1]} /* the Gloamdeep */
  else if((o.z===34&&p.zn===28)||(o.z===28&&p.zn===34)){const s=caveAt(o.z);p.zn=o.z;p.x=s[0]+(slot%4)*12-18;p.y=s[1]} /* the essence mine (it2) */
  else if((o.z===19&&p.zn===18)||(o.z===18&&p.zn===19)){const s=caveAt(o.z);p.zn=o.z;p.x=s[0]+(slot%4)*12-18;p.y=s[1]} /* the old shaft (it2) */
  else if((o.z===MGZ&&p.zn===13)||(o.z===13&&p.zn===MGZ)){const s=caveAt(o.z,o.z<p.zn,p.zn);p.zn=o.z;p.x=s[0]+(slot%4)*12-18;p.y=s[1]} /* the Magma Hollow */
  else if(DKZ(o.z)||(o.z===18&&p.zn===DKM)){if(!(o.z===DKM&&p.zn===18||o.z===18||DKZ(p.zn)&&(o.z===p.zn+1||o.z===p.zn-1)))return;const s=caveAt(o.z,o.z<p.zn,p.zn);p.zn=o.z;p.x=s[0]+(slot%4)*12-18;p.y=s[1]} /* the Dark Oak mine, one floor at a time */
  else if(o.z>=9&&o.z<=13){if(!(p.zn>=9&&p.zn<=13&&(o.z===p.zn+1||o.z===p.zn-1)))return;const s=caveAt(o.z,o.z<p.zn);p.zn=o.z;p.x=s[0]+(slot%4)*12-18;p.y=s[1]} /* the quarry and the mine's levels, one step at a time */
  else if(o.h!=null){if(isI(o.h,0,DH.length-1))dhGo(p,o.h,slot)} /* a dwarven hall's gate (world/dwarf-halls.js) */
  else if(o.z===1){p.zn=1;p.x=150+(slot%4)*20;p.y=455}else{p.zn=0;p.x=400+(slot%4)*30-45;p.y=405}p.ix=p.iy=p.dn=0;
  if(slot===ME&&!PRED){if(state==='play'||state==='dead'||state==='won')state='town';P=PL[ME];CX=CY=0;GOTO=null;if(HOMEW){HOMEW=false;if(!quiet)goHome()}}
  return}
 if(TRK.includes(o.k)){if(!PRED)tradeOrder(slot,o);return}
 if(MKK.includes(o.k)){if(!PRED)mkOrder(slot,o);return} /* the market (online/market.js) */
 if(o.k==='pi'){const q=PL[o.s|0];if(!isI(o.s,0,15)||o.s===slot||!q||q.left||(ptyOf(p)>=0&&ptyOf(q)===ptyOf(p)))return;q.piv=slot;return}
 if(o.k==='pa'){const q=PL[p.piv];p.piv=-1;if(!q||q.left||q===p)return;if(ptyOf(q)<0){q.pty=q.slot;if(q.slot===ME&&!PRED)ptyMine(q.pty)}leaveParty(p);p.pty=q.pty;if(slot===ME&&!PRED)ptyMine(p.pty);return}
 if(o.k==='pn'){p.piv=-1;return}
 if(o.k==='pl'){leaveParty(p);return}
 /* a team leader asks Captain Garrick: a 10 s countdown, and only the players who join go in */
 if(o.k==='go'){
  if(WP!=='town'||GO||(p.zn===RLM)!==(o.m==='fone')||!isI(o.a,0,(o.m==='spire'||o.m==='sboss'?SPF:AREAS).length-1)||!MODES.includes(o.m))return;
  const mb=o.m==='week'?(wkOK(o.a,o.mb)?o.mb.slice():[]):Array.isArray(o.mb)?o.mb.filter(i=>isI(i,0,AREAS.length-1)&&kBeat(p.kit,i)).slice(0,AREAS.length):[];if((o.m==='mayhem'||o.m==='chaos'||o.m==='week')&&!mb.length)return;
  if(!canGo(p.kit,o.m,o.a,mb))return;
  GO={t:10*60,a:o.a,m:o.m,mb,by:slot,in:[slot]};
  /* your party comes with you: every member in town (not in a shop, their house or away) who may go there */
  if(ptyOf(p)>=0)for(const q of PL)if(q&&q!==p&&!q.left&&!q.busy&&!q.away&&!q.tw&&(q.zn===RLM)===(o.m==='fone')&&ptyOf(q)===ptyOf(p)&&canGo(q.kit,o.m,o.a,mb)){GO.in.push(q.slot);if(q.slot===ME&&!PRED)MYGO=true}
  return}
 if(o.k==='out'){fightOut(p);return}
 if(o.k==='gj'){if(WP!=='town'||!GO||p.busy)return;
  if(GO.in.includes(slot))goOut(slot);else if((p.zn===RLM)===(GO.m==='fone')&&canGo(p.kit,GO.m,GO.a,GO.mb))GO.in.push(slot);return}
 if(['sp','eat','dr','sm','pr'].includes(o.k)&&(WP!=='fight'||p.tw)&&!((o.k==='eat'||o.k==='sp'||o.k==='pr'||o.k==='dr')&&inTown(p)&&CBZ(p.zn)))return;
 /* it2: a player's special, eating or summoning somewhere else (the fight when you're in town, another area) shows no numbers or text here */
 const q0=quiet,me=PL[ME],at=q=>WP==='fight'&&inF(q)?'fight':'zone'+(q.zn||0),away=!me||me.left||at(p)!==at(me);
 quiet=q0||away;try{applyOrder(slot,o)}finally{quiet=q0}
}
/* a turn: its orders, then TPT steps. Rewards (coins, XP, drops) only count once on this computer, even when a
   reload replays the match from the start (G.nt remembers the last turn they were given for). Every order is checked;
   a bad one is dropped (the same on every computer) and can never stop the game */
function applyTurn(t){
 const n=isI(t&&t.n,0,1e12)?t.n:0;
 RWD=!(G.nt&&G.nt.s===MSID&&n<=G.nt.n);if(RWD)G.nt={s:MSID,n};
 quiet=!!t.backlog;
 const os=Array.isArray(t.orders)?t.orders.slice(0,96):[]; /* a flood of orders in one turn is cut, the same everywhere */
 for(const it of os){if(!Array.isArray(it))continue;const slot=it[0],o=it[1];
  try{if(slot===-1)presence(o);else if(isI(slot,0,15))worldOrder(slot,o)}catch(e){logOnce('order',e)}}
}
function worldStep(){LSTEP=pNow();if(P&&P===PL[ME])LP0={x:P.x,y:P.y,zn:P.zn};
 if(WP==='town'){townStep();if(GO&&--GO.t<=0)beginFight()}
 else if(WP==='fight'){
  /* sounds only from where you are: the fight's for those in it, the town's for those in town */
  const q0=quiet,me=PL[ME],inFt=!!me&&inF(me);
  quiet=q0||inFt;try{townStep()}finally{quiet=q0}
  quiet=q0||!inFt;try{if(!OVER)step()}finally{quiet=q0}
  if(OVER){try{fightEnd()}catch(e){logOnce('fight end',e)} /* this page's own rewards: a fault there must never stop the world going back to town */
  if(!AFT)AFT=6*60;if(--AFT===0)backToTown()}}
 /* never left on a fight screen the world has finished with (the world is back in town, or we aren't in its fight) */
 if(ONLINE&&!PRED&&(state==='play'||state==='won'||state==='dead')&&PL[ME]&&!PL[ME].left&&(WP!=='fight'||!inF(PL[ME]))){P=PL[ME];state='town';menu=null;sellMode=false;down=false}
}
/* the town: everyone who isn't in a fight, a shop or their house walks about */
function townStep(){
 for(const p of PL){if(!p||p.left||p.away||p.busy||(WP==='fight'&&!p.tw)){if(p)p.mv=false;continue}
  zoneMove(p,p.ix,p.iy,kMove(p),TK);p.mv=!!(p.ix||p.iy);if(p.mv)p.wk=(p.wk||0)+TK*11;
 }
 huntStep(TK);
}
/* the countdown is over: the players who joined go in (not anyone in a shop, their house, or away); the rest stay in town */
function beginFight(){const g=GO;GO=null;MYGO=false;
 const go=g.in.filter(s=>{const p=PL[s];return p&&!p.left&&!p.busy&&!p.away});
 if(!go.length)return;
 WP='fight';AFT=0;for(const p of PL)if(p)p.tw=!go.includes(p.slot);
 startFight(g.m,g.a,g.mb,(rnd()*4294967296)>>>0);if(inF(PL[ME]))sfx('boss')}
/* it2 (2026-12-22): OK on the end screen takes you out of the finished fight at once, instead of waiting for AFT with the others;
   when the last one in it leaves, the fight is over for everyone */
function fightOut(p){if(WP!=='fight'||!OVER||!inF(p))return;
 Object.assign(p,{hp:p.max,pr:p.prMax,spec:100,ghost:false,ex:false,pray:false,swing:0,dn:0,busy:0,cd:0,eat:0,gr:0,tw:true});townSpots([p],true);
 if(p.slot===ME&&!PRED){P=PL[ME];state='town';menu=null;sellMode=false;down=false}
 if(!PL.some(inF))backToTown()}
function retreat(){
 if(inF(PL[ME])&&state==='play')note('Everyone in the fight was away too long: the team retreated to town (no rewards).',5);
 backToTown()}
function backToTown(){
 const back=PL.filter(inF),wasIn=inF(PL[ME]),out=true; /* it2 (2026-12-11): a team always comes out by the dungeon's door (won or lost) */
 WP='town';OVER='';EXT=0;AFT=0;AWS=0;E=[];D=[];B=[];PB=[];F=[];LBX=[];
 for(const p of back)Object.assign(p,{hp:p.max,pr:p.prMax,spec:100,ghost:false,ex:false,pray:false,swing:0,dn:0,busy:0,cd:0,eat:0,gr:0});
 for(const p of PL)if(p)p.tw=false;
 if(wasIn&&PL[ME]&&(state==='won'||state==='dead')&&!quiet&&!CATCH){try{const c=document.createElement('canvas');c.width=Math.round(cv.width*W/CW);c.height=cv.height;c.getContext('2d').drawImage(cv,0,0);RESC=c}catch(e){}} /* it2: the end screen stays until you close it */
 townSpots(back,out);if(wasIn&&PL[ME]){P=PL[ME];state='town';menu=null;sellMode=false}
}
/* The world's clock (it2, 2026-12-21: "the online play jitteriness/lag"). Turns leave the server exactly every 100 ms but arrive unevenly, so
   they are not played the moment they come: PCK keeps just enough in reserve for this connection (j: how late turns have been lately, from
   the last 10 s; about 20 ms at home, 60 or so through the internet) and the world runs evenly on top of it.
   L: when each turn came less when it was due; b: the earliest of them; c: the world time we show; w: the world time played so far;
   dry: how long we have been waiting for a turn that is late. Only how this computer shows and paces the turns: never the turns themselves */
const PCNEW=()=>({L:[],b:0,j:.03,c:null,w:0,dry:0,t:0});let PCK=PCNEW(),FRT=0;const TNS=TPT*TK;
const frNow=()=>{const n=pNow();return n-FRT>=0&&n-FRT<.25?FRT:n}; /* the time of this frame: even steps, however long the drawing took */
function pcHear(t){const m=PCK;if(t.backlog||CATCH||!isI(t.n,0,1e12))return;m.L.push(pNow()-t.n*TNS);if(m.L.length>100)m.L.shift();const s=m.L.slice().sort((a,b)=>a-b);m.b=s[0];const j=cl(s[Math.floor((s.length-1)*.98)]-s[0]+.012,.02,.25);m.j+=(j-m.j)*(j>m.j?.25:.03)}
const pcOK=()=>NQ.length<=2+Math.ceil(PCK.j/TNS); /* caught up: nothing waiting but the reserve */
const pcA=()=>PCK.c===null?1:cl((PCK.c-PCK.w)/TK,0,1); /* how far we are from the last step to the next */
/* run the turns that have arrived, on the world's clock (at full speed while catching up) */
var CATCH=null; /* {max}: the backlog we are replaying, for the progress bar */
function netFrame(dt){
 if(!ROOM||!ONLINE)return;
 if(PL[ME]&&PL[ME]===P)localInput();
 if(NQ.length>15){if(!CATCH)CATCH={max:NQ.length,t:pNow()};CATCH.max=Math.max(CATCH.max,NQ.length);CATCH.t=Math.max(CATCH.t,pNow()-.3)}
 const m=PCK,now=frNow(),fd=m.t?cl(now-m.t,0,.25):dt;m.t=now;
 if(m.L.length){const aim=now-m.b-m.j;if(m.c===null||Math.abs(aim-m.c)>.6)m.c=aim;else m.c+=fd*(1+cl((aim-m.c)*1.5,-.12,.3))}
 let ran=false;const wait=()=>m.c!==null&&NQ.length<=1+Math.ceil(m.j/TNS)&&m.w+TK>m.c; /* never while more is waiting than the reserve: a clock that is off can't hold the world up */
 const t0=performance.now(),budget=NQ.length>100?90:NQ.length>20?40:8; /* a long catch-up is behind a calm screen: it may use nearly all the time */let n=0;
 for(;;){
  if(curTicks===0){if(!NQ.length)break;m.w=NQ[0].n*TNS;if(wait())break;curT=NQ.shift();applyTurn(curT);curTicks=TPT}
  if(wait())break;
  if(n&&performance.now()-t0>budget)break;
  try{worldStep()}catch(e){logOnce('step',e)}STEPN++;
  curTicks--;n++;m.w+=TK;ran=true;
  if(curTicks===0)turnDone(curT.n);
  if(pendLeave!==null||!ROOM)break;
 }
 if(m.c!==null&&m.c>m.w+TK&&!curTicks&&!NQ.length){m.dry=Math.min(.3,m.dry+fd);m.c=m.w+TK}else if(ran)m.dry=0; /* the next turn is late: hold the clock (smoothOn lets things glide on for a moment) */
 quiet=false;
 /* catching up (joining or rejoining replays the game so far at speed): hide it behind a calm screen until we are live */
 if(CATCH&&pcOK()&&pNow()-CATCH.t>.6)CATCH=null; /* shown at least 0.6 s: no one-frame flicker */
 if(pendLeave!==null||!ROOM)return; /* update() leaves the game at the start of the next frame */
 /* back to the normal queue: tell the server we have caught up (it answers false while turns are still coming) */
 if(ROOM&&pcOK())ROOM.caughtUp();
}
function turnDone(n){
 const live=pcOK();
 /* fingerprints only for live turns: catching up a long backlog must not flood the server */
 if((n+1)%50===0){const h=simHash();dgKeep(n);if(NQ.length<=20)ROOM.hash(n,h);if(SRV){fhMine(n,h);if(live&&PL[ME]&&!PL[ME].left)order({k:'fh',n,h})}}
 if(SRV&&(n+1)%50===40&&live)fhJudge(n-40);
 /* the host's snapshots and repairs: private servers only, and only when caught up (never an old turn) */
 if(ROOM.host&&!SRV&&live){
  if(fixFor.length){const t=saveWorld(n,1);for(const s of fixFor)ROOM.blob(s,t);fixFor=[]}
  if(n-lastSnap>=1800){lastSnap=n;ROOM.blob('snap',saveWorld(n),n)} /* every 3 minutes: lets a reload skip ahead */
 }
}
const WKEYS=['WP','GO','AFT','RS','NID','OVER','NP','MB','mode','cur','wave','kills','timer','spawning','mS','mN','mK','mT','mE','mC','WV','AWS','PL','E','D','B','PB','F','A','TR','TRN'];
function saveWorld(n,fix){return JSON.stringify({n,fix,WP,GO,AFT,RS,NID,OVER,NP,MB,mode,cur,wave,kills,timer,spawning,mS,mN,mK,mT,mE,mC,WV,AWS,EXT,PL,E,D,B,PB,F,A:rlPack(A),AN:rlPack(A).length,TR,TRN,PA,HD,SEA,SKB,WEV,KM,DFP,VTP,HTP,HDP,FOP,RZ,MKT,MKN})}
/* a copy of the world from another computer: every field is checked for its type and range and rebuilt from the
   fields the game knows; anything else and the whole copy is refused */
const MODES=['fone','run','boss','mayhem','chaos','keep','spire','sboss','hard','week'],AI=AREAS.map((a,i)=>i),FI=FOLS.map((f,i)=>i); /* a dungeon, a follower kind */
const arrI=(n,a,b)=>v=>Array.isArray(v)&&v.length<=n&&v.every(x=>isI(x,a,b))?v.slice():undefined;
const PSCH={slot:'i',kit:v=>cleanKit(v)||undefined,x:'n',y:'n',hp:'n',max:'n',pr:'n',prMax:'n',spec:'n',cd:'n',swing:'n',sa:'n',eat:'n',flash:'n',
 pray:'b',ghost:'b',away:'b',ex:'b',left:'b',tw:'b',mv:'b',spec_:'b',k0:'b',prayer:PRAY.map(q=>q.id),style:ST,iv:IVS,ix:[-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8],iy:[-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8],dn:[0,1],
 tx:'n',ty:'n',qc:'i',wk:'n',swT:'n',arc:'n',rng:'n',busy:[0,1],v:'i',onf:'n',wd:'n',zn:ZONES.map((q,i)=>i),gr:'n',sh:[0,1],pty:'i',piv:'i',pt:v=>v===null?null:cobj(v,PTSCH)||undefined,sl:'n',rt:'n',rd:[0,1],rw:'n'};
const PTSCH={i:'i',x:'n',y:'n',cd:'n',sw:'n',sa:'n',wob:'n'}; /* a player's pet in a fight */
const TRSCH={id:'i',o:'i',z:[2,3,4,8,10,11,12,13,18,19,20,21,22,...RZL,...WZL,DKM,DKM+1,DKM+2,SKZ,DPZ],x:'n',y:'n',k:TRAPS.map((r,i)=>i),t:'n',n:'i',ag:'n',c:['',...Object.keys(ANI)],a:'i',b:[0,1,2,3,4,5].slice(0,BAITS.length+1)}; /* a trap */
const ASCH={id:'i',slow:'n',lure:'i',lc:'n',t:Object.keys(ANI),z:[2,3,4,8,10,11,12,13,18,19,20,21,22,...RZL,...WZL,DKM,DKM+1,DKM+2,DPZ,RLM],fz:[0,1],x:'n',y:'n',hx:'n',hy:'n',hp:'n',cd:'n',fl:'n',fx:'n',fy:'n',tg:'i',wt:'n',wx:'n',wy:'n',dead:'n',f:[1,-1],flash:'n',burn:'n',bt:'n',bo:'i',bd:'n',bk:'i',rt:'i',sk:'n',sd:'i',hl:'i',bq:'n',bs:'n',bn:'i'}; /* an animal (burn...: burning or bleeding; rt: going home) */
const ESCH={id:'i',ia:'i',t:Object.keys(T),x:'n',y:'n',hp:'n',max:'n',sc:'n',cd:'n',flash:'n',wob:'n',dir:[1,-1],ph:'i',im:'n',ga:'n',gv:[1,-1],sa:'n',rt:'n',at:'n',r2:'n',pt:'n',n:'i',ai:AI,sm:'n',slow:'n',intro:'n',burn:'n',bt:'n',bo:'i',bd:'n',bk:'i',bw:'n',bf:'n',bc:'n',bx:'n',by:'n',bh:'i',zk:'i',zw:'n',zt:'n',zx:'n',zy:'n',zc:'n',zh:'i',zq:'n',kx:'n',ky:'n',rw:'i',gd:'i',ck:'n',sx:'n',sy:'n',hw:'i'}; /* hw: blows left in a Hollow Ward */ /* sx sy: a Vault boss's spot */ /* ck: the Deepforge, armour cracked for this long. kx ky rw gd: the keep's maze (last spot, roam cell, guarded chest) */
const DSCH={id:'i',x:'n',y:'n',life:'n',k:['coin','bone','bbone','food','chest'],f:Object.keys(FOOD),c:'i'};
const BSCH={x:'n',y:'n',vx:'n',vy:'n',d:'n',s:ST,dead:'b',bh:'i'};
const HZS=ZONES.map((q,i)=>i), /* any outdoor area: shots fly everywhere now (it2) */HDSCH={id:'i',z:HZS,x:'n',y:'n',k:['bone','bbone'],life:'n',lv:'n'};
const PBSCH={id:'i',x:'n',y:'n',vx:'n',vy:'n',life:'n',fm:'n',s:ST,pierce:'i',blast:'b',sp:'b',fol:'b',nk:[...FOLS.keys()],o:'i',hit:arrI(256,-1e9,1e9),dm:'n',ch:'b',hm:'b',hg:'b',sl:'b',bm:'b',rad:'n',kb:'n',bn:'i',gb:'i',gh:'i',fr:'n',vk:['','kwand','ktome','kpois','korb','keye','kscep','kknife','flame','silk','bolt','skull','ice','beam','thorn','star','moon','starb','leaf','shell','glob','hbolt','prism','sand','sun','hymn','shade','hollow',...RBW.map(w=>w[3].vk).filter(Boolean)]};
const PASCH=Object.assign({z:HZS,oz:HZS},PBSCH);
const FSCH={id:'i',o:'i',k:FI,x:'n',y:'n',hp:'n',max:'n',cd:'n',flash:'n',wob:'n',sw:'n',sa:'n',mh:'n',sp:'n',rs:'i'};
const GSCH={t:'i',a:SPF.map((f,i)=>i),m:MODES,mb:arrI(AREAS.length,0,AREAS.length-1),by:'i',in:arrI(16,0,15)};
function cobj(s,sch){if(!s||typeof s!=='object'||Array.isArray(s))return null;const o={};
 for(const k in sch){const v=s[k],t=sch[k];if(v===undefined)continue;
  if(typeof t==='function'){const c=t(v);if(c===undefined)return null;o[k]=c;continue}
  if(t==='n'?!fin(v,-1e9,1e9):t==='i'?!isI(v,-1e9,1e9):t==='b'?!(v===true||v===false||v===0||v===1):!t.includes(v))return null;
  o[k]=v}
 return o}
function carr(a,n,sch,nulls){if(!Array.isArray(a)||a.length>n)return null;const out=[];
 for(const s of a){if(s===null&&nulls){out.push(null);continue}const c=cobj(s,sch);if(!c)return null;out.push(c)}return out}
/* the keep's floor in a world copy (null outside the keep) */
const isT=t=>typeof t==='string'&&Object.prototype.hasOwnProperty.call(T,t);
function cleanKM(k,m){if(k===null||k===undefined)return null;if(m!=='keep'||typeof k!=='object')return undefined;
 if(!isI(k.f,1,KF)||k.n!==KS[k.f-1])return undefined;const N=k.n*k.n;
 if(!isI(k.s0,0,N-1)||!isI(k.st,0,N-1)||!arrI(KF+1,0,N-1)(k.ch)||!arrI(KF+1,0,1)(k.cn)||k.ch.length!==k.cn.length||!isI(k.gl,0,KF+1)||!arrI(N,0,15)(k.g)||k.g.length!==N||!arrI(N,0,1)(k.v)||k.v.length!==N)return undefined;
 if(k.ex!==undefined&&k.ex!==1||k.et!==undefined&&!isI(k.et,0,60))return undefined;const o={f:k.f,n:k.n,g:k.g.slice(),s0:k.s0,st:k.st,ch:k.ch.slice(),cn:k.cn.slice(),v:k.v.slice(),gl:k.gl};if(k.ex)o.ex=1;if(k.et)o.et=k.et;return o}
function cleanWorld(o){
 if(!o||typeof o!=='object'||!['town','fight'].includes(o.WP)||!['','won','dead'].includes(o.OVER)||!MODES.includes(o.mode))return null;
 if(!isI(o.AFT,0,360)||!isI(o.RS,-2147483648,2147483647)||!isI(o.NID,1,1e9)||!isI(o.NP,1,16)||!isI(o.cur,0,(['spire','sboss'].includes(o.mode)?SPF:AREAS).length-1)||!isI(o.wave,0,o.mode==='chaos'||o.mode==='week'?1e5:FINAL)||
  !isI(o.kills,0,1e7)||!fin(o.timer,-100,100)||typeof o.spawning!=='boolean'||!isI(o.mS,0,1e9)||!isI(o.mN,0,1e5)||!isI(o.mK,0,1e5)||!fin(o.mT,-100,100)||(o.mE!==undefined&&!fin(o.mE,0,1e7))||(o.mC!==undefined&&!isI(o.mC,0,1e9))||!isI(o.WV,0,1e6)||(o.AWS!==undefined&&!isI(o.AWS,0,AWMAX))||(o.EXT!==undefined&&!fin(o.EXT,-1,EXTIME)))return null;
 const w={WP:o.WP,AFT:o.AFT,RS:o.RS,NID:o.NID,OVER:o.OVER,NP:o.NP,mode:o.mode,cur:o.cur,wave:o.wave,kills:o.kills,timer:o.timer,spawning:o.spawning,mS:o.mS,mN:o.mN,mK:o.mK,mT:o.mT,mE:o.mE||0,mC:o.mC||0,WV:o.WV,AWS:o.AWS|0,EXT:o.EXT||0};
 w.MB=arrI(AREAS.length,0,AREAS.length-1)(o.MB);w.GO=o.GO===null?null:cobj(o.GO,GSCH);
 w.PL=carr(o.PL,16,PSCH,true);w.E=carr(o.E,600,ESCH);w.D=carr(o.D,600,DSCH);w.B=carr(o.B,3000,BSCH);w.PB=carr(o.PB,3000,PBSCH);w.F=carr(o.F,64,FSCH);w.A=o.A===undefined?mkAnimals():rlUnpack(carr(o.A,5200,ASCH),o.AN); /* (256 until 2026-12-10: the new regions passed it) */w.TR=o.TR===undefined?[]:carr(o.TR,64,TRSCH);w.PA=o.PA===undefined?[]:carr(o.PA,600,PASCH);w.HD=o.HD===undefined?[]:carr(o.HD,600,HDSCH);w.TRN=isI(o.TRN,1,1e9)?o.TRN:1;
 {const q=o.SKB;w.SKB=q===undefined?newSkb():Array.isArray(q)&&q.length===SKBD.length&&q.every(s=>s&&[0,1].includes(s.on)&&fin(s.hp,-1e5,1e6)&&fin(s.max,0,1e6)&&fin(s.t,-100,1000)&&fin(s.cd,-100,100)&&isI(s.k,0,1e9))?q.map(s=>({on:s.on,hp:s.hp,max:s.max,t:s.t,cd:s.cd,k:s.k})):null;if(!w.SKB)return null}
 {const q=o.WEV;w.WEV=q===undefined?newWev():q&&isI(q.k,-1,EVK.length-1)&&isI(q.nk,-1,EVK.length-1)&&isI(q.pk,-1,EVK.length-1)&&isI(q.s,0,40)&&fin(q.t,-100,2000)&&fin(q.cd,-100,1e4)&&[0,1].includes(q.w)&&fin(q.hp,-1e5,1e6)&&fin(q.max,0,1e6)&&isI(q.n,0,1e9)?{k:q.k,nk:q.nk,s:q.s,t:q.t,cd:q.cd,w:q.w,hp:q.hp,max:q.max,n:q.n,pk:q.pk,fb:fesClean(q.fb)}:null;if(!w.WEV||w.WEV.fb===undefined)return null} /* the world event (world/world-events.js) */
 {const q=o.SEA;w.SEA=q===undefined?newSea():q&&[0,1].includes(q.on)&&fin(q.hp,-1e5,1e6)&&fin(q.max,0,1e6)&&fin(q.t,-100,1000)&&fin(q.cd,-100,100)&&isI(q.k,0,1e9)?{on:q.on,hp:q.hp,max:q.max,t:q.t,cd:q.cd,k:q.k}:null;if(!w.SEA)return null}
 if(o.mode==='week'&&!wkOK(o.cur,w.MB)||w.GO&&w.GO.m==='week'&&!wkOK(w.GO.a,w.GO.mb))return null;
 w.KM=cleanKM(o.KM,o.mode);w.DFP=dfClean(o.DFP,spOnW(o));w.VTP=vtClean(o.VTP,vtOnW(o),o.cur);w.HTP=htClean(o.HTP,htOnW(o));w.HDP=hdClean(o.HDP,hdOnW(o));w.FOP=foClean(o.FOP,o.mode==='fone');w.RZ=rzClean(o.RZ);
 if(w.KM===undefined||w.DFP===undefined||w.VTP===undefined||w.HTP===undefined||w.HDP===undefined||w.FOP===undefined||!w.RZ||!w.MB||w.GO===undefined||(o.GO!==null&&!w.GO)||!w.PL||!w.E||!w.D||!w.B||!w.PB||!w.F||!w.A||!w.TR||!w.PA||!w.HD)return null;
 if(w.GO&&(!isI(w.GO.t,0,600)||!w.GO.in||!w.GO.mb||!MODES.includes(w.GO.m)))return null;
 w.MKT=o.MKT===undefined?[]:mkClean(o.MKT);w.MKN=isI(o.MKN,0,1e9)?o.MKN:0;if(!w.MKT||w.MKT.some(e=>e.l>w.MKN))return null; /* the market */
 for(let i=0;i<w.PL.length;i++){const p=w.PL[i];if(p&&(p.slot!==i||!p.kit))return null}
 for(const e of w.E)if(!e.t||!(e.max>0))return null;
 for(const d of w.D)if(!d.k||(d.k==='food'&&!d.f))return null;
 if(w.A.length!==HUNT.length)return null;
 for(let i=0;i<w.A.length;i++){const a=w.A[i],h=HUNT[i],mx=aMax({t:h[1],z:h[0],hx:h[2],hy:h[3]}),num=v=>typeof v==='number'&&isFinite(v);
  if(a.id!==i||a.t!==h[1]||a.z!==h[0]||!['x','y','hx','hy','wx','wy','fx','fy','hp','dead','cd','fl','wt'].every(k=>num(a[k])))return null;
  if(a.x<0||a.x>zW(a.z)||a.y<0||a.y>zH(a.z)||a.hx!==h[2]||a.hy!==h[3]||a.hp>mx||a.dead<0||a.dead>(ANI[h[1]].rb||dpGuard(a)?190:ANI[h[1]].mb?125:35)||(a.dead===0&&a.hp<=0)||a.hp<-1e6||(a.tg!==undefined&&a.tg!==-1&&!isI(a.tg,0,15)))return null}
 return w}
function loadWorld(text,fix){let o;try{o=JSON.parse(text)}catch(e){return false}
 const w=cleanWorld(o);if(!w){logOnce('world copy','it failed the checks');return false}
 /* what this computer knows best: whether we are in a shop or our house. A copy that has us fighting while we are
    in one is wrong, so it is refused; a countdown in a copy keeps only players who aren't busy and may go there */
 const busy=['shop','house','stor','pets','ward'].includes(state),me=w.PL[ME];
 if(busy&&(!me||me.left)){logOnce('world copy','it has us gone while we are in a shop');return false}
 if(busy&&me&&!me.left&&w.WP==='fight'&&!me.tw){logOnce('world copy','it put us in a fight from a shop');return false}
 if(fix&&w.GO&&!MYGO)w.GO.in=w.GO.in.filter(s=>s!==ME); /* a repair can't sign us up for a team we didn't ask to join */
 /* nor put us in a party we didn't join: we leave it with an order of our own, so every page agrees */
 if(ONLINE&&me&&!me.left&&isI(me.pty,0,15)&&me.pty!==MYPTY){if(w.GO&&!MYGO&&!SRV)w.GO.in=w.GO.in.filter(s=>s!==ME);setTimeout(()=>{if(ONLINE&&P&&ptyOf(P)>=0&&ptyOf(P)!==MYPTY)order({k:'pl'})},0)}
 if(busy&&me&&!me.busy){me.busy=1;if(ONLINE)order({k:'busy',v:1})}
 /* (a server's own copy is kept as it is: while we were reloading it had us as away, so taking us out here left us in town while the server took us into the fight) */
 if(w.GO&&!SRV){w.GO.in=w.GO.in.filter(s=>{const q=w.PL[s];return q&&!q.left&&!q.busy&&!q.away&&canGo(q.kit,w.GO.m,w.GO.a,w.GO.mb)});if(!w.GO.in.length)w.GO=null}
 ({WP,GO,AFT,RS,NID,OVER,NP,MB,mode,cur,wave,kills,timer,spawning,mS,mN,mK,mT,mE,mC,WV,AWS,EXT,PL,E,D,B,PB,F,A,TR,TRN,PA,HD,SEA,SKB,WEV,KM,DFP,VTP,HTP,HDP,FOP,RZ,MKT,MKN}=w);
 ACP=new Set(SRV?[]:A.filter(a=>a.dead===0).map(a=>a.id));TCP=new Set(SRV?[]:TR.filter(q=>q.c).map(q=>q.id));
 LIVE=false; /* a fight that came from someone else's copy pays nothing here; the next fight that starts here does */
 menu=null;lastKit='';lastIn='';
 if(!PL[ME]||PL[ME].left){state='lobby';return true} /* a server's snapshot from before we joined: our `join` turn comes next */
 if(busy){if(state==='shop')P=PL[ME];return true} /* stay in the shop or the house (there P is our own copy) */
 P=PL[ME];
 if(WP==='fight'&&inF(P)){state=OVER==='won'?'won':OVER?'dead':'play';if(state==='play')note('You rejoined mid-fight: rewards count again from the next fight.',4)}
 else state='town';
 return true}
/* the lobby: a server to drop into, or a private server for friends */
function nameBox(y){
 tx('Your name online:',W/2-30,y+20,'#fff',13,'right');
 inset(W/2-20,y,170,30,netNameEdit?'#3a2a14':'#1c140c');ctx.strokeStyle=netNameEdit?'#ffd860':'#6a5030';ctx.lineWidth=1;ctx.strokeRect(W/2-19.5,y+.5,169,29);
 tx(netName+(netNameEdit&&Math.floor(performance.now()/500)%2?'_':''),W/2-12,y+20,netName?'#fff':'#777',14);if(!netName&&!netNameEdit)tx('click to type',W/2+65,y+20,'#777',11,'center');
 BT.push({x:W/2-20,y,w:170,h:30,fn:()=>{netNameEdit=true;codeEdit=false}});
 tx('Other players see this name. The server checks it.',W/2,y+44,'#aaa',10,'center')}
function drawLobby(){
 ctx.drawImage(UI.shop,0,0);
 const tw=300;card(W/2-tw/2,7,tw,30);tx('PLAY ONLINE',W/2,30,'#ff0',22,'center');
 tx('A shared town, and dungeons you fight together.',W/2,62,'#ddd',12,'center');
 if(!NET){tx('Online play works on the Side Quest arcade.',W/2,200,'#f88',14,'center');btn(W/2-100,H-54,200,38,'Back',()=>{state='title'});return}
 const r=ROOM;
 if(!r){
  if(performance.now()-svAt>10000)svRefresh();
  card(150,80,500,410);
  nameBox(92);
  tx('SERVERS',W/2,166,'#ffd860',13,'center');
  SERVERS.forEach((sv,i)=>{const y=176+i*46,l=svList&&svList.find(x=>x.server===sv.id),n=l?l.players:0,mx=l?l.max:SRVMAX;
   inset(W/2-220,y,440,40);tx(sv.n,W/2-205,y+25,'#fff',15);
   tx(svList?n+'/'+mx+' players':'...',W/2+40,y+25,n?'#9f9':'#aaa',12,'center');
   if(n>=mx)tx('Full',W/2+165,y+25,'#f88',13,'center');else btn(W/2+120,y+5,90,30,'Join',()=>netOpen(sv.id),'#3a5a30')});
  const py=176+SERVERS.length*46+22;
  tx('Private server for friends: make one, or type their code',W/2,py,'#ddd',12,'center');
  tx('Everyone joins before the host presses Start: nobody can join after that.',W/2,py+14,'#aaa',10,'center');
  btn(W/2-220,py+22,130,36,'Make one',netCreate);
  const shown=codeTxt.length>3?codeTxt.slice(0,3)+'-'+codeTxt.slice(3):codeTxt;
  inset(W/2-70,py+22,140,36,codeEdit?'#3a2a14':'#1c140c');ctx.strokeStyle=codeEdit?'#ffd860':'#6a5030';ctx.lineWidth=1;ctx.strokeRect(W/2-69.5,py+22.5,139,35);
  tx(shown+(codeEdit&&Math.floor(performance.now()/500)%2?'_':''),W/2,py+46,shown?'#fff':'#777',18,'center');if(!shown&&!codeEdit)tx('click to type',W/2,py+46,'#777',11,'center');
  BT.push({x:W/2-70,y:py+22,w:140,h:36,fn:()=>{codeEdit=true;netNameEdit=false}});
  btn(W/2+80,py+22,70,36,'Join',netJoin,null,codeTxt===badCode);
  const sv=NET.saved();if(sv)btn(W/2-150,py+66,300,30,'Rejoin '+NET.formatCode(sv.code),netRejoin,'#5a4a20');
  if(lobbyMsg)wrap(lobbyMsg,64).forEach((l,i)=>tx(l,W/2,py+114+i*15,'#fc8',12,'center'));
  btn(W/2-100,H-54,200,38,'Back',leaveLobby);return}
 if(SRV){card(150,150,500,170);tx(svName(SRV),W/2,196,'#ffd860',22,'center');
  tx(ONLINE?'Loading the world...':'Joining...',W/2,240,'#ddd',14,'center');
  if(lobbyMsg)tx(lobbyMsg,W/2,280,'#fc8',11,'center');
  btn(W/2-100,H-54,200,38,'Leave',()=>leaveOnline(''));return}
 card(150,90,500,380);
 tx('Private server code: '+NET.formatCode(r.code),W/2,124,'#ffd860',20,'center');
 btn(W/2-110,138,220,30,'Copy invite link',()=>{try{navigator.clipboard.writeText(r.link).then(()=>{lobbyMsg='Invite link copied! Send it to your friends.'},()=>{lobbyMsg='Send your friends this code: '+NET.formatCode(r.code)})}catch(e){lobbyMsg='Send your friends this code: '+NET.formatCode(r.code)}});
 tx('Players ('+r.players.filter(p=>!p.left).length+'/'+MAXP+')',W/2,196,'#fff',13,'center');
 r.players.filter(p=>!p.left).forEach((p,i)=>tx((p.host?'★ ':'')+p.name+(p.you?' (you)':'')+(p.on?'':' (away)'),W/2,220+i*18,p.you?'#9fe8ff':'#ddd',12,'center'));
 if(r.phase==='setup'){tx('Wait until all your friends are in: nobody can join after Start.',W/2,366,'#aaa',10,'center');
  if(r.host)btn(W/2-90,376,180,40,'Start',()=>r.start().then(x=>{if(!x.ok)lobbyMsg=x.msg}),'#3a5a30');else tx('Waiting for the host to start...',W/2,398,'#ddd',13,'center')}
 else tx('Starting...',W/2,398,'#ddd',13,'center');
 if(lobbyMsg)tx(lobbyMsg,W/2,440,'#fc8',11,'center');
 btn(W/2-100,H-54,200,38,'Leave',()=>leaveOnline(''));
}
function leaveLobby(){netNameEdit=false;codeEdit=false;leaveChar('')}
/* on top of the town and fights while online: the server, the countdown into a fight, connection trouble */
function drawParty(){if(!ONLINE||!P)return;
 /* in a shop, the house or storage: a small list of your party at the top right (no buttons, so nothing to misclick) */
 if(['shop','house','stor','pets','ward'].includes(state)){const L=party(PL[ME]||P);if(!L.length)return;const n=Math.min(L.length,4),x=W-158,y0=6;
  ctx.fillStyle='rgba(20,14,8,.75)';ctx.fillRect(x,y0,150,16+n*15);tx('Party',x+6,y0+12,'#9fe8ff',10);
  L.slice(0,n).forEach((q,i)=>{const y=y0+16+i*15,f=q.max>0?Math.max(0,q.hp)/q.max:0;tx(pn(q).slice(0,12),x+6,y+9,q.ghost?'#888':'#fff',9);
   ctx.fillStyle='#300';ctx.fillRect(x+84,y+3,60,5);ctx.fillStyle=q.ghost?'#666':f>.5?'#4c4':f>.25?'#dc4':'#d44';ctx.fillRect(x+84,y+3,Math.round(60*f),5)});
  if(L.length>4)tx('+'+(L.length-4)+' more',x+144,y0+12,'#aaa',8,'right');return}
 if(!(state==='town'||state==='play'))return;
 if(isI(P.piv,0,15)&&PL[P.piv]&&!PL[P.piv].left){const q=PL[P.piv];ctx.fillStyle='rgba(20,14,8,.88)';ctx.fillRect(W/2-180,150,360,58);frame(W/2-180,150,360,58);
  tx(pn(q)+' invites you to a party',W/2,170,'#ffd860',12,'center');btn(W/2-110,180,100,22,'Join',()=>order({k:'pa'}),'#3a6a30');btn(W/2+10,180,100,22,'No thanks',()=>order({k:'pn'}),'#5a2a2a')}
 const L=party(P);if(!L.length)return;const x=12,y0=state==='play'?122:HZ(P.zn)?92:60;
 ctx.fillStyle='rgba(20,14,8,.7)';ctx.fillRect(x,y0,150,20+L.length*20);tx('Party',x+6,y0+14,'#9fe8ff',11);btn(x+96,y0+2,50,16,'Leave',()=>order({k:'pl'}),'#5a2a2a');
 L.forEach((q,i)=>{const y=y0+22+i*20,f=q.max>0?Math.max(0,q.hp)/q.max:0;tx(pn(q),x+6,y+8,q.ghost?'#888':'#fff',9);
  ctx.fillStyle='#300';ctx.fillRect(x+6,y+11,138,5);ctx.fillStyle=q.ghost?'#666':f>.5?'#4c4':f>.25?'#dc4':'#d44';ctx.fillRect(x+6,y+11,Math.round(138*f),5);
  tx(q.ghost?'down':Math.ceil(Math.max(0,q.hp))+'/'+q.max,x+144,y+8,'#ccc',8,'right')})}
let RESC=null; /* a picture of the fight's end screen, shown over the town until you click OK */
function drawNet(){
 if(!ONLINE||!ROOM)return;drawParty();
 const fight=state==='play'||state==='won'||state==='dead';
 /* the server, Leave game and Rollback are on the Settings page now (it2, 2026-12-07) */
 if(!GO||WP!=='town')GOHIDE=''; /* a closed countdown box shows again for the next countdown */
 if(GO&&WP==='town'&&(SET.gopop||GO.in.includes(ME))&&GOHIDE!==GO.by+':'+GO.a+':'+GO.m){const g=GO,s=Math.ceil(g.t/60),inn=g.in.includes(ME),where=g.m==='mayhem'?'Boss Mayhem':g.m==='chaos'?'Chaos':g.m==='week'?'the weekly challenge':spName(g.m,g.a)||AREAS[g.a].n+(g.m==='boss'?' (boss fight)':g.m==='hard'?' (HARD)':'');
  const txt=(g.by===ME?'You lead':pn(PL[g.by])+' leads')+' a team into '+where+' in '+s+'...  ('+g.in.length+' going)';
  ctx.fillStyle='rgba(20,14,8,.85)';ctx.fillRect(W/2-270,92,540,state==='town'?62:34);frame(W/2-270,92,540,state==='town'?62:34);tx(txt,W/2,114,'#ffd860',txt.length>64?11:13,'center');
  if(state==='town'&&P&&!P.busy&&rlIn(P)===(g.m==='fone'))btn(W/2-80,124,160,24,inn?'Stay in town  [J]':'Join them  [J]',()=>order({k:'gj'}),inn?'#5a2a2a':'#3a5a30');
  btn(W/2+170,state==='town'?124:98,90,24,'Close',()=>{GOHIDE=g.by+':'+g.a+':'+g.m},'#4a3a2a')} /* it2: close the box (J still joins); a new countdown shows again */
 if(WP==='fight'&&state==='town'){const g=PL.filter(inF).length;tx('A team of '+g+' is in '+(mode==='mayhem'?'Boss Mayhem':mode==='chaos'?'Chaos':mode==='week'?'the weekly challenge':spName(mode,cur)||(hdOnM()?'Hard ':'')+AREAS[cur].n)+'. You can go with the next team.',W/2,104,'#ffd860',12,'center')}
 if(state==='play'&&P&&P.ghost&&!OVER){tx('You are down! You come back '+(mode==='mayhem'?'with the next boss':'next wave')+' if your team survives.',W/2,170,'#ddd',14,'center')}
 if((state==='won'||state==='dead')&&AFT>0)tx('Back to town in '+Math.ceil(AFT/60)+'...',W/2,state==='won'?458:460,'#ddd',13,'center');
 if(RESC&&state==='town'){BT=BT.filter(b=>b.x>=W);ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(-VX,0,VWD(),H);ctx.save();ctx.setTransform(1,0,0,1,0,0);const k=cv.width/CW;ctx.drawImage(RESC,128*k,78*k,544*k,394*k,128*k,78*k,544*k,394*k);ctx.restore();ctx.fillStyle='#3a2a18';ctx.fillRect(W/2-150,440,300,28);
  btn(W/2-60,441,120,26,'OK',()=>{RESC=null},'#3a5a30')} /* just the card, over the town */else if(state!=='town')RESC=null;
 if(!netConn)tx('Reconnecting...',W/2,H/2,'#f88',18,'center');
 if(leaveAsk){BT.length=0; /* only this card's buttons take clicks */
  ctx.fillStyle='rgba(20,12,6,.7)';ctx.fillRect(-VX,0,VWD(),H);card(W/2-200,H/2-90,400,180);
  tx('Leave this game?',W/2,H/2-56,'#ff0',18,'center');
  (SRV?['You can come back to '+svName(SRV)+' any time.']:["You can't come back into this private server once","you leave. (Closing the tab or reloading keeps your place.)"]).forEach((l,i)=>tx(l,W/2,H/2-26+i*16,'#ddd',11,'center'));
  btn(W/2-150,H/2+30,130,36,'Leave',()=>leaveOnline(''),'#5a2a2a');btn(W/2+20,H/2+30,130,36,'Stay',()=>{leaveAsk=false},'#3a5a30')}
}
/* the leader's request at Captain Garrick: the team leaves in 10 seconds, with whoever joins */
function netGo(m,a){
 if(WP!=='town'||GO){note(GO?'A team is getting ready: press Join (J) to go with them.':'A team is in a dungeon right now. You can lead the next one when they are back.',3.5);return}
 const wq=m==='week'?wkDef(wkNow()):null;order({k:'go',a:wq?wq.a:a|0,m,mb:wq?wq.mb:m==='mayhem'||m==='chaos'?beaten():[]});toTown();note('You lead a team! It leaves in 10 seconds: anyone in town can join.',3.5)}

/* an announcement from the server to everyone in it, with a countdown (it2, 2026-12-21: a 60 s warning before a restart).
   Sent by the game server's restart-notice.sh; the arcade's kit never sends one. Show only */
let NOTICE=null;
function noticeDraw(){if(!NOTICE)return;if(!ONLINE||pNow()>NOTICE.end+15){NOTICE=null;return}const left=Math.ceil(NOTICE.end-pNow());
 ctx.font='bold 12px "Courier New",monospace';const L=[],w=480;let ln='';for(const wd of NOTICE.msg.split(/\s+/)){const t=ln?ln+' '+wd:wd;if(ln&&ctx.measureText(t).width>w-24){L.push(ln);ln=wd}else ln=t}if(ln)L.push(ln);L.length=Math.min(L.length,4);
 const h=30+L.length*16,x=W/2-w/2,y=52,fl=left<=10&&left>0&&Math.floor(pNow()*2)%2;inset(x,y,w,h,'rgba(28,20,12,.94)');frame(x,y,w,h,fl);
 L.forEach((t,i)=>tx(t,W/2,y+18+i*16,'#f8e0a0',12,'center'));tx(left>0?'Restarting in '+left+' s':'Restarting now...',W/2,y+h-9,left<=10?'#ff9a6a':'#ffd860',12,'center')}
