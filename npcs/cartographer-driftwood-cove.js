/* Maelis Tidewright (Cartographer), beside the teleport stone in Driftwood Cove. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg6",
  name: "Maelis Tidewright",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 0, x: -31235, y: 7394 },  /* plain world coordinates */
  shape: 0,
  title: "MAELIS TIDEWRIGHT: CARTOGRAPHER",
  look: {
    top:'#3a5a7a',
    arm:'#3a5a7a',
    bot:'#2a3a4a',
    boot:'#4a3020',
    sk:SKIN[1],
    hair:{s:2,c:'#d8c890'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["wide hat", "satchel #8a5a2a", "scroll", "spectacles"],
  says: {
    greet: ["The trees remember every path.", "Walk softly, traveller."],
    idle: ["We mark the old ways with silver ink.", "A map is a song you can fold.", "The grove shifts. I redraw it each spring."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Maelis here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
