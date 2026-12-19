/* Sergeant Willa Crane (Cartographer), beside the teleport stone in Northwatch Fort. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg4",
  name: "Sergeant Willa Crane",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 0, x: -8393, y: -27665 },  /* plain world coordinates */
  shape: 0,
  title: "SERGEANT WILLA CRANE: CARTOGRAPHER",
  look: {
    top:'#6a2a2a',
    arm:'#6a2a2a',
    bot:'#3a3a3a',
    boot:'#4a3020',
    sk:SKIN[1],
    hair:{s:1,c:'#3a2a1a'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["cap", "satchel #8a5a2a", "scroll"],
  says: {
    greet: ["Mind the ink, it's still wet.", "Maps! Fresh maps!"],
    idle: ["Every road on this table, I walked myself.", "North is up. Usually.", "A good map is worth a sword. Two, on a bad day."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Crane here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
