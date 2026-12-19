/* Thora Deepline (Cartographer), beside the teleport stone in Southshore Village. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg12",
  name: "Thora Deepline",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 0, x: 39677, y: 18976 },  /* plain world coordinates */
  shape: 0,
  title: "THORA DEEPLINE: CARTOGRAPHER",
  look: {
    top:'#6a5a3a',
    arm:'#6a5a3a',
    bot:'#4a3a2a',
    boot:'#4a3020',
    sk:SKIN[3],
    hair:{s:2,c:'#a8482a'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["fur hat", "satchel #8a5a2a", "scroll", "spectacles"],
  says: {
    greet: ["Deep or wide, I'll chart it.", "Stone doesn't lie. People do."],
    idle: ["Every tunnel, every vein, on parchment.", "Measure twice, dig once."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Thora here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
