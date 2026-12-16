/* Tariq (General trader), in the market of Redmesa: food, potions and tools at the usual prices, and buys anything with a price (a third, like Pip) */
NPC({
  id: "rmt",
  name: "Tariq",
  role: "General trader",
  colour: "#c8902a",
  where: { zone: 0, x: 34192, y: -12540 },  /* zone 0 = plain world coordinates: Redmesa (src/world/redmesa.js) */
  shape: 0,
  title: "TARIQ: GENERAL TRADER",
  look: {
    top:'#c8902a',
    arm:'#c8902a',
    bot:'#e8d8b0',
    boot:'#6a4426',
    sk:SKIN[4],
    beard:'#2a1a12',
    hair:{s:1,c:'#2a1a12'},
    belt:'#b83a2a',
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: ["turban #b83a2a"],
  says: {
    greet: [
      "Everything! I have everything! Nearly.",
      "Friend! Sit, look, buy.",
    ],
    idle: [
      "Dates, bread, rope. What else is there?",
      "I buy anything. Anything with a price.",
      "My cousin sells this for double.",
      "Smell that? Cumin.",
    ],
    night: [
      "One last bargain before bed?",
    ],
  },
  chat: [
    "Tariq buys and Tariq sells. Food for the dunes, a net, an axe, a tinderbox, and I'll take whatever is weighing you down.",
    "Pip in the town square gives a third of the price. So do I. But I smile.",
    "Take more food than you think. The Pharaoh has been dead four thousand years and he is in no hurry.",
  ],
  shop: {
    greet: "Food for the road, tools for the work. And I buy anything with a price.",
    sells: ['f:bread', 'f:trout', 'f:sword', 'p:pray', 't:0', 'o:0', 'b:0', 'u:0', 'c:0'],
    buys: 'warpfqlnBFGKEhioxytjHCAsbkcugzemdOJ',
    sellText: 'anything with a price',
  },
});
