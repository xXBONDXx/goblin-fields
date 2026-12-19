/* Yusra al-Qadir (Cartographer), beside the teleport stone in Redmesa. Gives map missions (src/world/cartographers.js) */
NPC({
  id: "cg10",
  name: "Yusra al-Qadir",
  role: "Cartographer",
  colour: "#c8a050",
  where: { zone: 0, x: 34501, y: -12377 },  /* plain world coordinates */
  shape: 0,
  title: "YUSRA AL-QADIR: CARTOGRAPHER",
  look: {
    top:'#c87a4a',
    arm:'#c87a4a',
    bot:'#6a4a3a',
    boot:'#4a3020',
    sk:SKIN[4],
    hair:{s:2,c:'#2a1a12'},
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["headscarf", "satchel #8a5a2a", "scroll"],
  says: {
    greet: ["The dunes move, my maps move with them.", "Water first, then maps."],
    idle: ["Stars by night, sun by day. That is all a map is.", "I have crossed the desert eleven times."],
    night: ["Can't draw by moonlight. Well, I can, but badly."],
  },
  chat: [
    "Yusra here. I map this land, one step at a time.",
    "Help me with a job and I'll put what I know on your map.",
    "Out past the borders it's all blank parchment. Somebody has to walk it first.",
  ],
});
