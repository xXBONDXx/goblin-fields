/* Kili (Smith), down in Hammerhold, the dwarven hall (it2's second drawing, 2026-12-17) */
NPC({
  id: "dh1s",
  name: "Kili",
  role: "Smith",
  named: 1,  /* gives a quest (src/world/skill-quests.js, quest-stories.js) */
  colour: "#4a6a3a",
  where: { zone: 102, x: 1290, y: 272 },  /* zone 102 = Hammerhold's hall under the ground (src/world/dwarf-halls.js: DHZ0 + 1) */
  shape: 0,
  title: "KILI: SMITH",
  look: {
    top:'#4a6a3a',
    arm:'#4a6a3a',
    bot:'#4a3a2a',
    boot:'#2a1e14',
    sk:SKIN[3],
    h:.82,
    th:1.25,
    beard:'#3a2a1a',
    bl:1.6,
    hair:{s:1,c:'#3a2a1a'},
    belt:'#b8863a',
    wp:'hammer',
  },
  move: { type: 'stand', job: 'smith' },
  accessories: ["leather apron #5a3a22"],
  says: {
    greet: [
      "The forge is hot. What do you need?",
      "Dwarf steel. Nothing better under the mountain.",
    ],
    idle: [
      "Clang. Clang.",
      "Hotter... hotter...",
      "My grandfather's hammer. Still true.",
    ],
    night: [
      "Forge stays lit all night. Always has.",
    ],
  },
  chat: [
    "Kili. I keep the forge in Hammerhold.",
    "Everything I sell is made right here, at town prices. I'm not a thief, whatever Brom says.",
    "Bring me your old gear and I'll buy it. A third, same as anyone.",
  ],
  shop: {
    greet: "Crossbows, bows and stout leather. Town prices.",
    sells: ['w:ranged:1', 'w:ranged:2', 'w:ranged:3', 'a:4:0', 'a:4:1', 'a:4:2', 'a:5:0', 'a:5:1', 'a:5:2'],
    buys: 'wa',
    sellText: 'weapons and armour',
  },
});
