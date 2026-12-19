/* Durgan Lampwick (Cartographer), beside the teleport stone in Emberdelve. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg17",
  name: "Durgan Lampwick",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 0, x: 43766, y: 13643 },  /* plain world coordinates */
  shape: 0,
  title: "DURGAN LAMPWICK: CARTOGRAPHER",
  look: {
    top:'#6a3a2a',
    arm:'#6a3a2a',
    bot:'#3a2a2a',
    boot:'#4a3020',
    sk:SKIN[2],
    hair:{s:1,c:'#3a2a1a'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["flat cap", "satchel #8a5a2a", "scroll"],
  says: {
    greet: ["Deep or wide, I'll chart it.", "Stone doesn't lie. People do."],
    idle: ["Every tunnel, every vein, on parchment.", "Measure twice, dig once."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Durgan here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
