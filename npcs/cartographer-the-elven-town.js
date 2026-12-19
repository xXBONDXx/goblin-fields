/* Aelthir Starquill (Cartographer), beside the teleport stone in The elven town. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg1",
  name: "Aelthir Starquill",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 28, x: 808, y: 1590 },  /* zone 28 units */
  shape: 0,
  title: "AELTHIR STARQUILL: CARTOGRAPHER",
  look: {
    top:'#3a6a4a',
    arm:'#3a6a4a',
    bot:'#2a4a3a',
    boot:'#4a3020',
    sk:SKIN[0],
    hair:{s:3,c:'#e8d8a0'},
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
    "Aelthir here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
