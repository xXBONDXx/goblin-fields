/* Gerda (Armourer), in Crossway, the market town where the middle roads meet (it2's second drawing, 2026-12-17) */
NPC({
  id: "cw2",
  name: "Gerda",
  role: "Armourer",
  colour: "#7a7a8a",
  where: { zone: 0, x: 3256, y: -14611 },  /* zone 0 = plain world coordinates: Crossway (src/world/places-bb.js) */
  shape: 0,
  title: "GERDA: ARMOURER",
  look: {
    top:'#5a5a62',
    arm:'#a8a8b0',
    bot:'#3a3a42',
    boot:'#2a1e14',
    sk:SKIN[2],
    fem:1,
    hair:{s:2,c:'#2a1a12'},
    wp:'hammer',
  },
  move: { type: 'stand' },
  accessories: ["leather apron #6a4a2a"],
  says: {
    greet: [
      "Steel and leather, same prices as Brom and Elda.",
      "Need a blade? A bow? A staff?",
    ],
    idle: [
      "Clang. Clang. Clang.",
      "A good blade is worth its weight.",
    ],
    night: [
      "The forge is banked for the night.",
    ],
  },
  chat: [
    "Gerda. I trained under Brom in the town, then came out here where the roads meet.",
    "Travellers break things. I sell them new ones.",
    "If you want the rare stuff, you'll have to take it off a boss.",
  ],
  shop: {
    greet: "Good steel and good leather, at town prices.",
    sells: ['w:melee:1', 'w:melee:2', 'w:melee:3', 'w:ranged:1', 'w:ranged:2', 'w:ranged:3', 'w:magic:1', 'w:magic:2', 'w:magic:3', 'a:1:0', 'a:1:1', 'a:1:2', 'a:4:0', 'a:4:1', 'a:4:2', 'a:7:0', 'a:7:1', 'a:7:2'],
  },
});
