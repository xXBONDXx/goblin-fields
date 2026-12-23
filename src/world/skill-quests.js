/* ===== hard quests for the gathering skills ===== (it2, 2026-12-23: "nothing should only be obtainable here [Corwin's rare slot], we'll also have
   difficult quests that also have these as rewards, 1 for each skilling method for each area")
   Four skills x five lands = 20 quests. Each gives one part (F:pt<skill><land>); the five parts of a skill make its Worldwalker tool at the skill
   master (UGEAR, data/items.js). Corwin sometimes sells a part too (trRare, world/trader.js).
   A row of SKQ: [skill, land 1-5, who gives it (npc id), level, name, what they say, [what you gather], how many, where (gCt: the lands), what to beat, how many, 0, what to hand in, [a boss, how many]] */
const SKQL=['Human','Elven','Sand','Dwarven','Forgotten'],SKQC=[[1,2],[3,4],[5],[6],[7]];
const SKQ=[
 ['w',1,'ff2',70,'The oak that wouldn\'t fall','My grandfather broke three axes on the dark oaks. Fell enough of them and I\'ll give you the haft he never finished.',['l:6'],80,1,['ent'],12,0,[['l:6',15],['B:mithril',5]]],
 ['w',2,'e2',72,'The patient yews','An elven yew gives its wood to those who wait. Show me patience, then show me courage.',['l:8'],70,1,['gboss'],2,0,[['l:8',20]]],
 ['w',3,'rmw',60,'Rope from the desert','Palm fibre makes the strongest binding in the world. But the palms stand where the scorpions sleep.',['l:9'],90,1,['dscorp'],30,0,[['l:9',15],['K:ruby',2]]],
 ['w',4,'dh1s',75,'Charcoal for the first forge','An axe head wants dark oak charcoal, and the oaks of our land fight back. Bring me both.',['l:6'],80,1,['ctree'],25,0,[['l:6',15],['B:adamant',5]]],
 ['w',5,'tg2',85,'The frozen pines','High in Frostpeak the pines have never felt an axe. The things that walk there won\'t like the noise.',['l:10'],70,1,['iwraith'],20,0,[['l:10',15],['K:dragonstone',1]]],
 ['m',1,'mn',60,'Moonlight in the rock','Moonstone, by the lake. Pretty to look at, murder on a pick. Dig me a good pile and I\'ll part with a family piece.',['F:mstone'],50,1,['mboss'],2,0,[['K:diamond',2],['B:mithril',5]]],
 ['m',2,'el',70,'The singing crystal','Crystal sings when it\'s cut well. Cut a great deal of it, and past the guardians, and I\'ll know you can hear it.',['F:crysh'],50,1,['gguard'],25,0,[['K:diamond',3]]],
 ['m',3,'rmp',60,'Clay, sand and fire','Scorchite holds the desert\'s heat. I need so much of it that my camel refuses. You look stronger than my camel.',['n:scorch','F:sstone'],100,1,['dmummy'],25,0,[['n:scorch',15]]],
 ['m',4,'dh1m',80,'Thunder underground','Thunderite! Strike it wrong and it strikes you back. Nobody in this hall has brought up a full load in my lifetime.',['n:thund','n:rgold'],60,1,['rking'],2,0,[['n:thund',10],['B:rune',3]]],
 ['m',5,'tg3',90,'What the frost keeps','There is ore in the peak so cold it burns. The Wyrm sleeps on it. You see the difficulty.',['F:frore'],50,1,['fwyrm'],2,0,[['F:frore',15],['K:dragonstone',2]]],
 ['f',1,'gh2',55,'The harbourmaster\'s order','Three ships in and nothing in the ice house. Sharks and moonfish, a proper haul. Then we\'ll talk about that reel.',['q:shark','q:moonfish'],100,1,['iyeti'],15,0,[['q:moonfish',15]]],
 ['f',2,'e1',60,'Silver in the reeds','The silverfish of the old waters bite only for quiet hands. The mire around them is less quiet.',['q:silver','q:bogeel'],100,1,['mleech'],25,0,[['q:silver',15]]],
 ['f',3,'rmc',55,'Fish of the oasis','People laugh when I say there are fish in the desert. Bring me a hundred and let them laugh.',['q:sandfin'],100,1,['dpriest'],20,0,[['q:sandfin',15]]],
 ['f',4,'dh2e',75,'Supper for the hall','Ash cod and ember trout! I haven\'t tasted them since my beard was black. Mind the wolves on the way.',['q:ashcod','q:etrout'],100,1,['cwolf'],25,0,[['q:ashcod',15]]],
 ['f',5,'htk',85,'Eels from the fire','There are eels that swim in what the mountain bleeds. I burn their oil at the Throne. Bring me plenty.',['q:magmaeel','q:char'],90,1,['vdrake'],20,0,[['q:magmaeel',15]]],
 ['h',1,'ic3',50,'The lion\'s share','I\'ve hunted snow all my life. Lions, though! Take forty and I\'ll give you the spring out of my best trap.',0,0,1,['lion'],40,0,[['h:lion:1',12]]],
 ['h',2,'g2',55,'Claws under the leaves','The bears have grown bold since the witch came to the mire. Thin them out. Then deal with her.',0,0,1,['bear'],40,0,[['h:bear:1',12]],['mhag',2]],
 ['h',3,'rg1',60,'Horns at the gate','Rhinos charged our gate four times this month. I counted. Now you count.',0,0,1,['rhino'],50,0,[['h:rhino:1',12]],['dboss',2]],
 ['h',4,'dh0e',60,'The cinder hunt','Boar, wolf and bear, all driven down out of the Cinderwood. Something up there frightens them. Find out what.',0,0,1,['boar','wolf','bear'],80,0,[['h:wolf:1',12]],['cboss',2]],
 ['h',5,'tg1',75,'What hunts the hunters','The beasts near the Throne are half in the grey already. Hunt them, and the thing in the volcano that calls them.',0,0,1,['wolf','bear','deer','boar'],100,0,[['h:bear:1',15]],['vboss',2]]];
const SKQS={w:['wc','Woodcutting'],m:['mine','Mining'],f:['fish','Fishing'],h:['hunt','Hunter']};
/* the monsters' own names: a boss "The Bog Hag beaten", others "ash wolves" */
const skqPl=t=>{const n=ANI[t].n.toLowerCase();return /wolf$/.test(n)?n.replace(/wolf$/,'wolves'):/mummy$/.test(n)?'mummies':/deer$/.test(n)?n:n+'s'};
const skqK=(T_,n,ct)=>{const b=ANI[T_[0]].mb,N=b?ANI[T_[0]].n:T_.map(skqPl).join(', ').replace(/, ([^,]*)$/,' and $1');return [b?'Beat '+N.replace(/^The /,'the ')+' '+(n===2?'twice':n+' times'):(ct?'Hunt ':'Beat ')+n+' '+N,{t:T_,n,m:b?N+' beaten':N+(ct?' caught or beaten':' beaten'),ct}]};
for(const [s,l,g,lv,n,say,ga,gn,,kt,kn,,nd,k2] of SKQ){const c=SKQC[l-1],sk=SKQS[s][0],w=qlNm(g),L=SKQL[l-1]+' lands',st=[],go=(T_,k,ct,s_)=>{const [t,kill]=skqK(T_,k,ct);st.push({t:t+(ct?' in the '+L:''),s:s_,w:g,kill})};
 if(ga)st.push({t:'Gather '+gn+' '+ga.map(q=>iName(q).replace(/^Raw /,'').toLowerCase()).join(' or ')+' in the '+L,s:say,w:g,gath:{id:ga,n:gn,m:'gathered in the '+L,ct:c}});
 go(kt,kn,ga?null:c,ga?'That\'s real work, that is. Now the part I couldn\'t ask of just anyone.':say);if(k2)go([k2[0]],k2[1],null,'They\'ll think twice now. There\'s one thing left that won\'t.');
 st.push({t:'Bring '+w+' what is needed for the last piece',s:'I hardly believe it. Bring me these, and the piece is yours.',w:g,need:nd});
 qlAdd('sk'+s+l,{n,g,lv:{[sk]:lv},s:say,c:lv*600,x:{[sk]:lv*500},r:[['F:pt'+s+l,1]],st})}
/* ===== end of the skill quests ===== */
