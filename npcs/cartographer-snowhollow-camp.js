/* Eskil Frostmarch (Cartographer), beside the teleport stone in Snowhollow Camp. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg13",
  name: "Eskil Frostmarch",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 0, x: 1166, y: -21797 },  /* plain world coordinates */
  shape: 0,
  title: "ESKIL FROSTMARCH: CARTOGRAPHER",
  look: {
    top:'#5a6a7a',
    arm:'#5a6a7a',
    bot:'#3a4a5a',
    boot:'#4a3020',
    sk:SKIN[0],
    hair:{s:1,c:'#e8e8d8'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["fur hat", "satchel #8a5a2a", "scroll"],
  says: {
    greet: ["Mind the ink, it's still wet.", "Maps! Fresh maps!"],
    idle: ["Every road on this table, I walked myself.", "North is up. Usually.", "A good map is worth a sword. Two, on a bad day."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Eskil here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
