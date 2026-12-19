/* Old Tobin Gull (Cartographer), beside the teleport stone in Gullhaven. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg18",
  name: "Old Tobin Gull",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 0, x: -6758, y: -29711 },  /* plain world coordinates */
  shape: 0,
  title: "OLD TOBIN GULL: CARTOGRAPHER",
  look: {
    top:'#5a7a8a',
    arm:'#5a7a8a',
    bot:'#3a4a5a',
    boot:'#4a3020',
    sk:SKIN[1],
    hair:{s:0,c:'#c8c8c8'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["flat cap", "satchel #8a5a2a", "scroll", "spectacles"],
  says: {
    greet: ["Mind the ink, it's still wet.", "Maps! Fresh maps!"],
    idle: ["Every road on this table, I walked myself.", "North is up. Usually.", "A good map is worth a sword. Two, on a bad day."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Gull here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
