/* Borin (Smith), down in Stonedeep, the dwarven hall (it2's second drawing, 2026-12-17) */
NPC({
  id: "dh0s",
  name: "Borin",
  role: "Smith",
  colour: "#8a4a2a",
  where: { zone: 101, x: 1290, y: 272 },  /* zone 101 = Stonedeep's hall under the ground (src/world/dwarf-halls.js: DHZ0 + 0) */
  shape: 0,
  title: "BORIN: SMITH",
  look: {
    top:'#8a4a2a',
    arm:'#8a4a2a',
    bot:'#4a3a2a',
    boot:'#2a1e14',
    sk:SKIN[2],
    h:.82,
    th:1.25,
    beard:'#a83a1a',
    bl:1.6,
    hair:{s:1,c:'#a83a1a'},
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
    "Borin. I keep the forge in Stonedeep.",
    "Everything I sell is made right here, at town prices. I'm not a thief, whatever Brom says.",
    "Bring me your old gear and I'll buy it. A third, same as anyone.",
  ],
  shop: {
    greet: "Axes, swords and good plate. Dwarf-made, town prices.",
    sells: ['w:melee:1', 'w:melee:2', 'w:melee:3', 'a:1:0', 'a:1:1', 'a:1:2', 'a:2:0', 'a:2:1', 'a:2:2'],
    buys: 'wa',
    sellText: 'weapons and armour',
  },
});
