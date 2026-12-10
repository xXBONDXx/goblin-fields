/* Jack (Lumberjack), The quarry. */
NPC({
  id: "lj",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Jack",
  role: "Lumberjack",
  colour: "#8a2a2a",  /* their stall / map colour */
  where: { zone: 9, x: 330, y: 300 },  /* zone 9 = The quarry */
  shape: 4,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "JACK: LUMBERJACK",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#8a2a2a',
    bot:'#3a4a6a',
    sk:SKIN[3],
    beard:'#5a3a1e',
    hair:{s:1,c:'#5a3a1e'},
    wp:'axe',
    body:(k,L,T0,T1)=>[0,1,2,3].map(i=>box3(-5.8,T0+1+i*3,-3.2,5.8,T0+1.8+i*3,3.2,'#2a1a1a')).flat(),
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Maples, yews, and a couple of magic trees. Don't ask me how they glow. I just chop 'em.",
    "A sharper axe means fewer swings. Fewer swings means more logs. More logs means more coins.",
    "Bring me a full log sack and I'll stitch you a bigger one.",
    "Mind the yew. It bites back. Not really. But it feels like it does.",
  ],
});
