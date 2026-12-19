/* Bofri Rulestone (Cartographer), beside the teleport stone in Stonedeep. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg15",
  name: "Bofri Rulestone",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 0, x: 27993, y: -5849 },  /* plain world coordinates */
  shape: 0,
  title: "BOFRI RULESTONE: CARTOGRAPHER",
  look: {
    top:'#5a4a3a',
    arm:'#5a4a3a',
    bot:'#3a3a3a',
    boot:'#4a3020',
    sk:SKIN[2],
    hair:{s:0,c:'#6a3a1a'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["skullcap", "satchel #8a5a2a", "scroll", "spectacles"],
  says: {
    greet: ["Deep or wide, I'll chart it.", "Stone doesn't lie. People do."],
    idle: ["Every tunnel, every vein, on parchment.", "Measure twice, dig once."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Bofri here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
