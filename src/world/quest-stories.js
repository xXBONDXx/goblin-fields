/* ===== the villagers' stories ===== three quest lines of four steps (it2, 2026-12-23, 4a; the first is .bond567's idea: "woodcutter -> hidden blacksmith
   shop in the dark forest -> miner"). The engine is world/quest-lines.js. Harrow's smithy (IB 'hs', npcs/harrow.js) stands in the north-west of the
   Dark Oak Forest and isn't on the map; he only sells to those who finished 'smoke' */
qlAdd('smoke',{n:'Smoke in the Dark Oak',g:'lj',lv:{wc:20},c:10000,x:{wc:2000,smith:2000,mine:1000},r:[['B:adamant',4]],rt:['Harrow\'s hidden shop'],
 s:'You see that? A thread of smoke, over the Dark Oak Forest. Nobody lives there. Nobody sane. I\'d look myself, but, well, trees fall on people.',
 st:[{t:'Find where the smoke in the Dark Oak Forest comes from',s:'North-west part of the forest, I\'d say, a good way off the track. Look for the light of a fire.',go:{x:WO[18][0]+200,y:WO[18][1]+230,r:120,m:'the smoke',hx:WO[18][0]+470,hy:WO[18][1]+300,s:'A smithy, hidden among the oaks!'}},
  {t:'Bring the hidden blacksmith 12 willow logs and 5 iron bars',s:'So Jack sent you. Name\'s Harrow. I left the war with one hammer and no wish to be found. Prove you\'re a friend: good willow for charcoal, and iron.',w:'hs',need:[['l:2',12],['B:iron',5]]},
  {t:'Ask Durrik, by the old shaft, for his ore. Beat 5 ents on the path for him',s:'Harrow? Alive? Ha! He made the pick I still carry. I have ore put by for him, but the ents have the path. Clear five of them.',w:'mb',kill:{t:['ent'],n:5,m:'ents beaten'}},
  {t:'Take Durrik\'s ore to Harrow, with 10 coal',s:'He kept it all these years? The old fool. Give it here. Coal too. Then come in, sit down, and see what a proper smith sells.',w:'hs',need:[['n:coal',10]]}]});
qlAdd('blight',{n:'The blight at Fernford',g:'ff3',c:6000,x:{pharm:1200,wc:800,hunt:400},r:[['f:trout',10]],
 s:'It started at the north fence. Black leaves, then black stalks. And now the rabbits have eaten it and they\'re not right either. Please, can you help?',
 st:[{t:'Drive off 12 rabbits or foxes from the fields',s:'Rabbits first, before they carry it to the next farm. Foxes too, if you can catch them.',w:'ff3',kill:{t:['rabbit','fox'],n:12,m:'rabbits and foxes'}},
  {t:'Bring Brynn, the herbalist, what she needs for a cure',s:'Black leaves? I\'ve seen that once before. I can brew something, but I\'ll need moonleaf, and a jug to put it in.',w:'ff1',need:[['E:0',6],['F:jug',1]]},
  {t:'Bring Aldo 15 oak logs, to burn the bad crop',s:'Brynn\'s cure is for the soil. What\'s already black has to burn, and burn hot. Oak. A good stack of it.',w:'ff2',need:[['l:1',15]]},
  {t:'Tell Mabel that the field is clean',s:'I saw the smoke, and then green! Green under the ash! You\'ve saved more than one farm today.',w:'ff3'}]});
qlAdd('bell',{n:'The bell under the water',g:'gh3',lv:{fish:15},c:12000,x:{fish:2500,pray:1500,craft:800},r:[['q:shark',8],['K:diamond',1]],
 s:'Every net I mend tears on the same thing, out past the pier. Last night I heard it ring. A bell, under the water. Say something, or I\'ll think I\'m mad.',
 st:[{t:'Bring Tamsin 8 bowstrings and 10 trout, to mend and bait one strong net',s:'One strong net, then, and we pull up whatever it is. Good string, and trout for bait.',w:'gh3',need:[['F:string',8],['q:trout',10]]},
  {t:'Beat 12 bandits for Captain Holt',s:'So that\'s the bell of the old Dawn ferry. Bandits have been asking about it since morning. I\'d like them to stop asking.',w:'gh2',kill:{t:['wband','wbarch'],n:12,m:'bandits beaten'}},
  {t:'Take a rubbing of the bell to Sister Linnea at Moonshadow Abbey, with 2 sheets of paper',s:'Let me see... "For those who come home late." It\'s one of ours! It hung on the ferry to the abbey. Bring paper, I\'ll write to them properly.',w:'ab4',need:[['F:paper',2]]},
  {t:'Bring Sister Linnea\'s letter to Tamsin in Gullhaven',s:'She says to hang it on the pier and ring it in fog. I will. Every time. Thank you for not saying I was mad.',w:'gh3'}]});
function shopHarrow(){if(qlDone('smoke'))return shopData();card(W/2-220,150,440,110);tx('A hidden smithy',W/2,182,'#ffc080',15,'center');wrap(qlOn('smoke')?'Friends of Jack, is it? We\'ll see. Do what I asked and I\'ll open the shop.':'I don\'t sell to strangers. How did you even find this place? Ask Jack the lumberjack about the smoke.',54).forEach((l,i)=>tx(l,W/2,208+i*16,'#ddd',12,'center'))}
/* ===== end of the stories ===== */
