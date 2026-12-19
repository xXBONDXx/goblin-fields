/* Pell Greenleaf (Cartographer), beside the teleport stone in Fernford. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg20",
  name: "Pell Greenleaf",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 0, x: -3386, y: 8564 },  /* plain world coordinates */
  shape: 0,
  title: "PELL GREENLEAF: CARTOGRAPHER",
  look: {
    top:'#5a7a4a',
    arm:'#5a7a4a',
    bot:'#4a4a2a',
    boot:'#4a3020',
    sk:SKIN[1],
    hair:{s:1,c:'#7a5a2a'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["straw hat", "satchel #8a5a2a", "scroll"],
  says: {
    greet: ["Mind the ink, it's still wet.", "Maps! Fresh maps!"],
    idle: ["Every road on this table, I walked myself.", "North is up. Usually.", "A good map is worth a sword. Two, on a bad day."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Pell here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
