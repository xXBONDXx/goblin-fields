/* Lorien Brookmark (Cartographer), beside the teleport stone in Riversend Village. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg8",
  name: "Lorien Brookmark",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 0, x: -22899, y: 24958 },  /* plain world coordinates */
  shape: 0,
  title: "LORIEN BROOKMARK: CARTOGRAPHER",
  look: {
    top:'#4a6a6a',
    arm:'#4a6a6a',
    bot:'#2a4a4a',
    boot:'#4a3020',
    sk:SKIN[2],
    hair:{s:1,c:'#b8a878'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["hood", "satchel #8a5a2a", "scroll"],
  says: {
    greet: ["The trees remember every path.", "Walk softly, traveller."],
    idle: ["We mark the old ways with silver ink.", "A map is a song you can fold.", "The grove shifts. I redraw it each spring."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Lorien here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
