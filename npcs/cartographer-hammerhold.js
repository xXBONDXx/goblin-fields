/* Gunna Chiselmap (Cartographer), beside the teleport stone in Hammerhold. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg16",
  name: "Gunna Chiselmap",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 0, x: 43617, y: -1751 },  /* plain world coordinates */
  shape: 0,
  title: "GUNNA CHISELMAP: CARTOGRAPHER",
  look: {
    top:'#7a5a3a',
    arm:'#7a5a3a',
    bot:'#4a3a2a',
    boot:'#4a3020',
    sk:SKIN[3],
    hair:{s:2,c:'#c8682a'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["fur hat", "satchel #8a5a2a", "scroll"],
  says: {
    greet: ["Deep or wide, I'll chart it.", "Stone doesn't lie. People do."],
    idle: ["Every tunnel, every vein, on parchment.", "Measure twice, dig once."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Gunna here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
