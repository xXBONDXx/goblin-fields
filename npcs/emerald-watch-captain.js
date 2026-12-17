/* Commander Isolde (Fort commander), at Emerald Watch, the fort town in Emerald Reach (it2, 2026-12-17) */
NPC({
  id: "ew3",
  name: "Commander Isolde",
  role: "Fort commander",
  colour: "#3aa85a",
  where: { zone: 0, x: 41702, y: 28362 },  /* zone 0 = plain world coordinates: Emerald Watch (src/world/places-bb.js) */
  shape: 0,
  title: "COMMANDER ISOLDE: FORT COMMANDER",
  look: {
    top:'#2a5a3a',
    arm:'#a8a8b0',
    bot:'#3a3a42',
    boot:'#2a1e14',
    sk:SKIN[1],
    hair:{s:2,c:'#c8a04a'},
    cape:'#e8c050',
    wp:'sword',
  },
  move: { type: 'stand' },
  accessories: ["circlet #e8c050"],
  says: {
    greet: [
      "Another sword arm. Good.",
      "Emerald Watch stands. As long as I do.",
    ],
    idle: [
      "The pirates grow bolder each tide.",
      "Every ship Redtide takes, the Reach grows poorer.",
    ],
    night: [
      "Rest while you can.",
    ],
  },
  chat: [
    "Isolde, commander of Emerald Watch.",
    "Captain Redtide and his crew hold the shore south-east of here. Their palisade is thick and their gunners are sharp.",
    "If you break them, the coast is ours again. I can't pay you, but they keep their plunder somewhere.",
  ],
});
