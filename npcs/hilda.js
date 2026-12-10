/* Hilda (Butcher), The Lakeside. */
NPC({
  id: "bu",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Hilda",
  role: "Butcher",
  colour: "#8a3a3a",  /* their stall / map colour */
  where: { zone: 1, x: 330, y: 505 },  /* zone 1 = The Lakeside */
  shape: 4,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "HILDA: BUTCHER",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#8a3a3a',
    bot:'#4a2a2a',
    sk:SKIN[2],
    fem:1,
    hair:{s:4,c:'#6a3a1a'},
    wp:'cleaver',
    body:(k,L,T0,T1)=>[].concat(box3(-4.6,T0-6,3,4.6,T1-1.5,3.5,'#f0f0f0'),box3(-2,T0,3.5,0,T0+2,3.7,'#c03030'),box3(1.4,T0+4,3.5,2.8,T0+5,3.7,'#c03030')),
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Fresh meat? I pay double what Pip does.",
    "Get a butchering knife from me at Hunter 20 and the bigger beasts give more meat.",
    "Cooked meat heals more than you'd think. Rhino steak is a whole meal.",
    "Hides go to Pip or Tobias, mind. I only want the meat.",
  ],
});
