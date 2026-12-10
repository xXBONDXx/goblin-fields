/* Old Marlo (Fisherman), The port. */
NPC({
  id: "mo",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Old Marlo",
  role: "Fisherman",
  colour: "#2a4a6a",  /* their stall / map colour */
  where: { zone: 6, x: 470, y: 196 },  /* zone 6 = The port */
  shape: 1,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "OLD MARLO: FISHERMAN",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#2a4a6a',
    bot:'#22384e',
    sk:SKIN[3],
    beard:'#e8e4dc',
    extra:souw,
    boot:'#1a1a1a',
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Sixty years I've fished these piers. Bring me a fine catch and I'll give you a rod worth having.",
    "Salmon off the jetty, swordfish further out, sharks in the deep. Each one earns you a better rod.",
    "A good rod bites faster and wastes less bait. Ask me about my rods.",
    "Tobias makes traps, Pip has pans. Me? Rods. The best in the land.",
  ],
});
