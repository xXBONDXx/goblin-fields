/* Brother Anselm (Cartographer), beside the teleport stone in Dawnwatch Keep. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg2",
  name: "Brother Anselm",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 33, x: 385, y: 698 },  /* zone 33 units */
  shape: 0,
  title: "BROTHER ANSELM: CARTOGRAPHER",
  look: {
    top:'#6a5a4a',
    arm:'#6a5a4a',
    bot:'#4a3a2a',
    boot:'#4a3020',
    sk:SKIN[2],
    hair:{s:0,c:'#8a8a8a'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["skullcap", "satchel #8a5a2a", "scroll"],
  says: {
    greet: ["Mind the ink, it's still wet.", "Maps! Fresh maps!"],
    idle: ["Every road on this table, I walked myself.", "North is up. Usually.", "A good map is worth a sword. Two, on a bad day."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Anselm here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
