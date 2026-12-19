/* Rashid Saltmap (Cartographer), beside the teleport stone in Starfall Cove. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg9",
  name: "Rashid Saltmap",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 0, x: 36850, y: -24943 },  /* plain world coordinates */
  shape: 0,
  title: "RASHID SALTMAP: CARTOGRAPHER",
  look: {
    top:'#d8c8a0',
    arm:'#d8c8a0',
    bot:'#8a6a4a',
    boot:'#4a3020',
    sk:SKIN[4],
    hair:{s:1,c:'#1a1a1a'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["headscarf", "satchel #8a5a2a", "scroll", "spectacles"],
  says: {
    greet: ["The dunes move, my maps move with them.", "Water first, then maps."],
    idle: ["Stars by night, sun by day. That is all a map is.", "I have crossed the desert eleven times."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Rashid here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
