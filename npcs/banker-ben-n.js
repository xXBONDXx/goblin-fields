/* Banker Ben N (Bank), The bank square. */
NPC({
  id: "bk",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Yosef Abramowitz - Banker",
  role: "Bank",
  colour: "#2a4a7a",  /* their stall / map colour */
  where: { zone: 7, x: 400, y: 82 },  /* zone 7 = The bank square */
  shape: 4,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "BANKER YOSEF: BANK",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#2a4a7a',
    bot:'#1e2a44',
    sk:SKIN[1],
    hair:{s:1,c:'#3a2414'},
    body:(k,L,T0,T1)=>[].concat(box3(-3.4,T0+1,3,3.4,T1-.5,3.5,'#c8a030'),box3(-.6,T0+3,3.5,.6,T1-1,3.8,'#ffffff')),
    off:(k,al)=>grp3({y:-al-1,z:2},box3(-3,-4,0,3,4,1.4,'#6a2a1a')),
    extra:(k,L,T0,T1,HY,HR)=>{const F=[grp3({y:HY+1.2,z:-.9,rx:-.35},sph3(0,HR*.9,0,HR*.72,'#1e2a5a',{sy:.42,n:10,m:5}),lat3(0,HR*.9-.4,0,HR*.73,HR*.73,.7,12,'#c8a030'))]; /* Ben N: a navy kippah with a gold rim (his nose is the usual one) */
      for(const d of[-1,1]){for(let i=0;i<4;i++)F.push(sph3(d*(HR*.95+(i%2?.35:-.35)),HY-1-i*2.2,.4+i*.3,1.35,i%2?'#3a2414':'#4a2e1a',{n:6,m:4})); /* two short plaited braids */
      F.push(box3(d*HR*.95-1,HY-9.2,1.2,d*HR*.95+1,HY-8,2.4,'#c8a030'),sph3(d*HR*.95,HY-10.2,1.8,1,'#3a2414',{n:6,m:4}));
      for(const zz of[3.3,-3.3])for(let j=0;j<3;j++){const xx=d*(3.6+j*.6); /* tzitzit: white fringes at the four corners, one blue thread each */
      F.push(box3(xx-.2,T0-6.5+j*.8,zz-.2,xx+.2,T0+1,zz+.2,j===1?'#3a5ab0':'#f4f2ea'))}}
      return [].concat(...F)},
  },
  move: { type: 'stand' },  /* stand (stays put), wander (radius: how far), or route (path: [[x, y], ...], wait: seconds at each point) */
  accessories: ["glasses #c8a030"],  /* extras from the library: hats, glasses, scarf, soot... (ACC in src/3d/villagers.js); a colour after the name changes it */
  says: {                 /* speech bubbles (only on your own screen) */
    every: [8, 14],        /* seconds between random lines (normally 20-40) */
    greet: [  /* when you walk up to them */
      "Welcome to the bank!",
      "Deposits on the left, worries on the right.",
    ],
    idle: [  /* a random line every 20-40 s while you are near */
      "Coins in the vault are safe with me",
      "Every coin counts.",
      "PENNY",
      "Shiny!",
      "Interest is calculated by the hour",
      "Into the vault you go.",
      "Business is good today.",
    ],
    night: [  /* instead of a random line at night */
      "The vault is locked tight at night. Mostly.",
    ],
    levelUp: [  /* after you level up */
      "Congratulations! A fine time to save.",
    ],
    lowHp: [  /* when you are low on health */
      "Deposit before you faint, please.",
    ],
    taskDone: [  /* when your slayer task is finished */
      "A task done means coins. Bring them to me!",
    ],
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Fall in a dungeon and you lose half your pouch. Coins in my vault are safe for ever.",
    "Deposit before every dungeon, that's my advice.",
    "Your storage chest is linked to my vault, if you own a house.",
    "I count every coin twice. Then once more, for luck.",
  ],
});
