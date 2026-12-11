/* Elandor (Elven warrior), Dawnwatch Keep on the south-west peninsula. */
NPC({
  id: "k3",
  name: "Elandor",
  role: "Elven warrior",
  colour: "#a0c8a0",
  where: { zone: 33, x: 480, y: 690 },  /* zone 33 = Dawnwatch Keep */
  shape: 2,
  title: "ELANDOR",
  look: {
    top:'#c8d8c0',
    bot:'#3a5a3a',
    sk:SKIN[1],
    hair:{s:3,c:'#e8e0c8'},
    helm:{c:'#d8b030'},
    cape:'#2a5a3a',
    wp:'spear',
  },
  move: { type: 'stand' },
  accessories: [],
  says: {
    greet: [
      "Pass, friend of Dawnwatch.",
    ],
    idle: [
      "The gate is mine to hold.",
      "Three hundred years I have carried this spear.",
      "Brann snores on watch. Do not tell the captain.",
    ],
    night: [
      "The night is long. So am I patient.",
    ],
  },
  chat: [
    "I am Elandor. I guard the gate, beside Brann of the town.",
    "Elven spears and human shields: together we have never lost this wall.",
    "Once the Grove's lanterns could be seen from here. On clear nights, they still can.",
  ],
});
