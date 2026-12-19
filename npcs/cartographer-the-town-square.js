/* Osric Penmark (Cartographer), beside the teleport stone in The town square. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg0",
  name: "Osric Penmark",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 0, x: 423, y: 285 },  /* plain world coordinates */
  shape: 0,
  title: "OSRIC PENMARK: CARTOGRAPHER",
  look: {
    top:'#4a6a8a',
    arm:'#4a6a8a',
    bot:'#4a3a2a',
    boot:'#4a3020',
    sk:SKIN[1],
    hair:{s:1,c:'#6a4a2a'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["feathered cap", "satchel #8a5a2a", "scroll", "spectacles"],
  says: {
    greet: ["Mind the ink, it's still wet.", "Maps! Fresh maps!"],
    idle: ["Every road on this table, I walked myself.", "North is up. Usually.", "A good map is worth a sword. Two, on a bad day."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Osric here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
