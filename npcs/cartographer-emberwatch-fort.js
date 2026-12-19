/* Varn Ashcourse (Cartographer), beside the teleport stone in Emberwatch Fort. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg11",
  name: "Varn Ashcourse",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 0, x: 27410, y: 11172 },  /* plain world coordinates */
  shape: 0,
  title: "VARN ASHCOURSE: CARTOGRAPHER",
  look: {
    top:'#4a3a3a',
    arm:'#4a3a3a',
    bot:'#2a2a2a',
    boot:'#4a3020',
    sk:SKIN[2],
    hair:{s:0,c:'#2a2a2a'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["hood", "satchel #8a5a2a", "scroll"],
  says: {
    greet: ["Few come this far.", "The ash hides old roads."],
    idle: ["Fires redraw this land every year.", "I chart what the flames leave."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Varn here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
