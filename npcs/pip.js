/* Pip (General store), Town square. */
NPC({
  id: "g",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Pip",
  role: "General store",
  colour: "#8a6a3a",  /* their stall / map colour */
  where: { zone: 0, x: 508, y: 238 },  /* zone 0 = Town square */
  shape: 4,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "PIP: GENERAL STORE",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#8a6a3a',
    bot:'#5a4426',
    sk:SKIN[2],
    hair:{s:1,c:'#c89050'},
    body:apron('#eee8d8'),
    extra:hatWide('#d0b070','#c8a860','#3a7ab0'),
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "I'll buy whatever you hunt, chop or catch. Raw meat, fish, hides, furs and logs.",
    "Need a rod, an axe, or a way home? I've got it.",
    "Home teleports are my best seller. Nobody likes the long walk back.",
    "Willow logs sell well these days. Very well.",
  ],
});
