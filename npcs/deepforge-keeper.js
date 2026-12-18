/* Forgewarden Bryndis (Deepforge keeper), at the door of the Deepforge, down in the Ashen Cliffs camp's hall. Talk to her to go in. */
NPC({
  id: "dk",
  name: "Forgewarden Bryndis",
  role: "Deepforge keeper",
  colour: "#b8863a",
  where: { zone: 104, x: 1960, y: 1070 },  /* zone 104 = the Ashen Cliffs camp's hall, underground: by the Deepforge's door */
  shape: 1,
  title: "FORGEWARDEN BRYNDIS",
  look: {
    top:'#7a6a4a',
    bot:'#3a2e26',
    sk:SKIN[2],
    fem:1,
    hair:{s:7,c:'#c8602a'},
    helm:{c:'#b8863a'},
    cape:'#6a2018',
    belt:'#b8863a',
    wp:'hammer',
    h:.86,
    lg:.72,
    shw:1.25,
    th:1.15,
    ath:1.25,
    dep:1.2,
  },
  move: { type: 'stand' },
  accessories: [],
  says: {
    greet: [
      "The Deepforge is open. Mind where you stand.",
      "Five halls, and the fire has the run of all of them.",
    ],
    idle: [
      "Iron remembers who struck it.",
      "When a plate glows, you have a breath and a half.",
      "They were our best smiths. Now they're the forge's.",
    ],
    night: [
      "You can see the glow on the cliffs tonight.",
    ],
  },
  chat: [
    "The floor down there is plate over fire. When a plate glows, move. When it's white, it's too late.",
    "Their armour is rune-forged: your blade will barely mark it. But let the forge catch them on a hot plate and the runes crack. That's when you hit them.",
    "Thrain was our king. He went down to wake the fire, and it woke him instead.",
  ],
});
