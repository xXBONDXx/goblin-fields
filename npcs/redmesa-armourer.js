/* Zahra (Arms dealer), in the market of Redmesa, the sand people's town. Weapons and armour from Brom's and Elda's shelves, at their prices */
NPC({
  id: "rma",
  name: "Zahra",
  role: "Arms dealer",
  colour: "#b83a2a",
  where: { zone: 0, x: 33968, y: -12540 },  /* zone 0 = plain world coordinates: Redmesa (src/world/redmesa.js) */
  shape: 0,
  title: "ZAHRA: ARMS DEALER",
  look: {
    top:'#b83a2a',
    arm:'#b83a2a',
    bot:'#5a3a24',
    boot:'#4a2e1a',
    sk:SKIN[4],
    fem:1,
    hair:{s:4,c:'#2a1a12'},
    belt:'#e8c050',
    wp:'sword',
  },
  move: { type: 'stand' },
  accessories: ["headscarf #e8d8b0"],
  says: {
    greet: [
      "Steel, leather, silk. Try the edge.",
      "You'll want better than that out in the dunes.",
    ],
    idle: [
      "The scorpions out there blunt everything.",
      "Brom's work, carried all this way.",
      "A dull blade is a short story.",
      "Sand gets into every hinge.",
    ],
    night: [
      "I sell by lamplight too.",
    ],
  },
  chat: [
    "I'm Zahra. Everything here came over the road from Smithy Brom and Elda, and I ask what they ask. The walk's on me.",
    "Scorpions, mummies and sand priests: that's the Blazing Desert for you. Don't go out in leather caps.",
    "There's an old vault under the Sunspire Ruins. Folk go in with my swords. Some of them bring them back.",
  ],
  shop: {
    greet: "Good steel and good leather, at the price they ask in the town square.",
    sells: ['w:melee:1', 'w:melee:2', 'w:melee:3', 'a:1:1', 'w:ranged:1', 'w:ranged:2', 'w:ranged:3', 'a:4:1', 'w:magic:1', 'w:magic:2', 'w:magic:3', 'a:7:1', 'a:2:0', 'a:2:1', 'a:2:2', 'a:5:0', 'a:5:1', 'a:5:2', 'a:8:0', 'a:8:1', 'a:8:2'],
  },
});
