/* Captain Garrick (Dungeons & bosses), The north road. */
NPC({
  id: "d",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Captain Garrick",
  role: "Dungeons & bosses",
  colour: "#a03030",  /* their stall / map colour */
  where: { zone: 5, x: 400, y: 185 },  /* zone 5 = The north road */
  shape: 2,  /* body shape: 0 Classic, 1 Chibi, 2 Tall heroic, 3 Bold cartoon, 4 Retro micro */
  title: "CAPTAIN GARRICK: DUNGEONS",  /* the heading of their screen */
  look: {  /* how they look in 3D (the same parts as the player: top, bot(tom), sk(in), hair, beard, helm, hood, cape, wp = what they hold ...) */
    top:'#a03030',
    bot:'#5a2020',
    sk:SKIN[3],
    helm:{c:'#9aa0b0'},
    cape:'#7a2020',
    belt:'#3a2614',
    wp:'sword',
    wc:'#d8dce8',
  },
  chat: [  /* what they say when you click Chat, one line at a time */
    "Ten dungeons, each harder than the last. Beat the boss to open the next.",
    "The first time you clear a dungeon, the Crown pays you well. After that, you fight for the loot.",
    "They say the Elder Dragon's breath can melt a castle wall. Watch for the red glow and get out of the way!",
    "Boss Mayhem? Madness. Glorious madness. The longer you last, the more you earn.",
  ],
});
