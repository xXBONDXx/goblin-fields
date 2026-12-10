/* Tobias (Trapper), The Lakeside. */
NPC({
  id: "tr",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Tobias",
  role: "Trapper",
  colour: "#5a6a2a",  /* their stall / map colour */
  where: { zone: 1, x: 126, y: 262 },  /* zone 1 = The Lakeside */
  shape: 0,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "TOBIAS: TRAPPER",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#5a6a2a',
    bot:'#4a3a24',
    sk:SKIN[3],
    beard:'#6a4a2a',
    cape:'#6a4a2a',
    wp:'spear',
    extra:(k,L,T0,T1,HY,HR)=>[].concat(lat3(0,HY+HR*.3,0,HR*1.1,HR*1,5,10,'#7a5a3a'),lat3(0,HY+HR*.3+5,0,HR*1,HR*1,.8,10,'#5a3a1e')),
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Traps catch what blades can't. Set one, step back, and let the animal come to you.",
    "I've got contracts if you want them: bring me hides and furs, and I pay double what Pip would.",
    "The bigger the beast, the bigger the trap. Wolves need a net, lions need a pit.",
    "A better hunter loses fewer catches. Practice makes perfect.",
  ],
});
