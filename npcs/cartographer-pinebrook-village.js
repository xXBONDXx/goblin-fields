/* Hetty Fairway (Cartographer), beside the teleport stone in Pinebrook Village. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg3",
  name: "Hetty Fairway",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 0, x: 13509, y: -25117 },  /* plain world coordinates */
  shape: 0,
  title: "HETTY FAIRWAY: CARTOGRAPHER",
  look: {
    top:'#7a6a3a',
    arm:'#7a6a3a',
    bot:'#4a3a2a',
    boot:'#4a3020',
    sk:SKIN[3],
    hair:{s:2,c:'#a85a2a'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["straw hat", "satchel #8a5a2a", "scroll", "spectacles"],
  says: {
    greet: ["Mind the ink, it's still wet.", "Maps! Fresh maps!"],
    idle: ["Every road on this table, I walked myself.", "North is up. Usually.", "A good map is worth a sword. Two, on a bad day."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Hetty here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
