/* Runa (Smith), down in Emberdelve, the dwarven hall (it2's second drawing, 2026-12-17) */
NPC({
  id: "dh2s",
  name: "Runa",
  role: "Smith",
  colour: "#4a4a8a",
  where: { zone: 103, x: 1290, y: 272 },  /* zone 103 = Emberdelve's hall under the ground (src/world/dwarf-halls.js: DHZ0 + 2) */
  shape: 0,
  title: "RUNA: SMITH",
  look: {
    top:'#4a4a8a',
    arm:'#4a4a8a',
    bot:'#4a3a2a',
    boot:'#2a1e14',
    sk:SKIN[1],
    h:.82,
    th:1.25,
    beard:'#c8c0b0',
    bl:1.6,
    hair:{s:1,c:'#c8c0b0'},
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
    "Runa. I keep the forge in Emberdelve.",
    "Everything I sell is made right here, at town prices. I'm not a thief, whatever Brom says.",
    "Bring me your old gear and I'll buy it. A third, same as anyone.",
  ],
  shop: {
    greet: "Rune-cut staves and robes. Even dwarves need wizards.",
    sells: ['w:magic:1', 'w:magic:2', 'w:magic:3', 'a:7:0', 'a:7:1', 'a:7:2', 'a:8:0', 'a:8:1', 'a:8:2'],
    buys: 'wa',
    sellText: 'weapons and armour',
  },
});
