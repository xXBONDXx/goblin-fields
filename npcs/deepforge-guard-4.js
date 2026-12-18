/* Thyra (Deepforge guard), walks the east fence. */
NPC({
  id: "dg4",
  name: "Thyra",
  role: "Deepforge guard",
  colour: "#b8863a",
  where: { zone: 104, x: 2014, y: 918 },  /* zone 104 = the Ashen Cliffs camp's hall, underground: by the Deepforge's door */
  shape: 1,
  title: "THYRA",
  look: {
    top:'#6a646c',
    bot:'#3a343a',
    sk:SKIN[2],
    fem:1,
    hair:{s:6,c:'#a8a8b0'},
    helm:{c:'#8a8490'},
    belt:'#b8863a',
    wp:'spear',
    h:.86,
    lg:.72,
    shw:1.25,
    th:1.15,
    ath:1.25,
    dep:1.2,
  },
  move: { type: 'route', path: [[2014, 918], [2014, 1278]], wait: 4 },
  accessories: [],
  says: {
    greet: [
      "Halt. Dwarven ground.",
      "Speak to the Forgewarden if you mean to go down.",
    ],
    idle: [
      "All quiet on the east side.",
      "My mother laid these stones.",
      "Watch for harpies.",
    ],
    night: [
      "The ash glows if you know where to look.",
    ],
  },
  chat: [
    "Our own kin went down and never came up the same. We hold the fence so nothing follows.",
    "The Forgewarden's by the door. She keeps the way down.",
    "Their king had a helm of gold and a good heart. The fire took the heart and kept the helm.",
  ],
});
