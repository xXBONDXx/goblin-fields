/* Marisol Waymaker (Cartographer), beside the teleport stone in Crossway. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg19",
  name: "Marisol Waymaker",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 0, x: 3418, y: -14403 },  /* plain world coordinates */
  shape: 0,
  title: "MARISOL WAYMAKER: CARTOGRAPHER",
  look: {
    top:'#8a5a7a',
    arm:'#8a5a7a',
    bot:'#4a3a4a',
    boot:'#4a3020',
    sk:SKIN[3],
    hair:{s:2,c:'#4a2a1a'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["wide hat", "satchel #8a5a2a", "scroll"],
  says: {
    greet: ["Mind the ink, it's still wet.", "Maps! Fresh maps!"],
    idle: ["Every road on this table, I walked myself.", "North is up. Usually.", "A good map is worth a sword. Two, on a bad day."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Marisol here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
