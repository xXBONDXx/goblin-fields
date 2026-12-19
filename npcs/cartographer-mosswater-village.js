/* Faerwen Mossline (Cartographer), beside the teleport stone in Mosswater Village. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg7",
  name: "Faerwen Mossline",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 0, x: -24757, y: 8360 },  /* plain world coordinates */
  shape: 0,
  title: "FAERWEN MOSSLINE: CARTOGRAPHER",
  look: {
    top:'#5a7a3a',
    arm:'#5a7a3a',
    bot:'#3a5a2a',
    boot:'#4a3020',
    sk:SKIN[0],
    hair:{s:3,c:'#e0d0a8'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["pointed hood", "satchel #8a5a2a", "scroll"],
  says: {
    greet: ["The trees remember every path.", "Walk softly, traveller."],
    idle: ["We mark the old ways with silver ink.", "A map is a song you can fold.", "The grove shifts. I redraw it each spring."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Faerwen here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
