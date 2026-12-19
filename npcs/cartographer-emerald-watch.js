/* Captain Mira Venn (Cartographer), beside the teleport stone in Emerald Watch. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg14",
  name: "Captain Mira Venn",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 0, x: 41975, y: 28463 },  /* plain world coordinates */
  shape: 0,
  title: "CAPTAIN MIRA VENN: CARTOGRAPHER",
  look: {
    top:'#2a5a4a',
    arm:'#2a5a4a',
    bot:'#3a3a2a',
    boot:'#4a3020',
    sk:SKIN[3],
    hair:{s:1,c:'#5a3a1a'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["tricorn", "satchel #8a5a2a", "scroll"],
  says: {
    greet: ["Mind the ink, it's still wet.", "Maps! Fresh maps!"],
    idle: ["Every road on this table, I walked myself.", "North is up. Usually.", "A good map is worth a sword. Two, on a bad day."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Venn here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
