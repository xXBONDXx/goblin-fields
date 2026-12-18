/* Hroth (Deepforge guard), at the gate. */
NPC({
  id: "dg1",
  name: "Hroth",
  role: "Deepforge guard",
  colour: "#b8863a",
  where: { zone: 104, x: 1694, y: 1286 },  /* zone 104 = the Ashen Cliffs camp's hall, underground: by the Deepforge's door */
  shape: 1,
  title: "HROTH",
  look: {
    top:'#6a646c',
    bot:'#3a343a',
    sk:SKIN[2],
    beard:'#8a4a22',
    helm:{c:'#8a8490'},
    belt:'#b8863a',
    wp:'axe',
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
      "Halt. Dwarven ground.",
      "Speak to the Forgewarden if you mean to go down.",
    ],
    idle: [
      "Gargoyles. Always gargoyles.",
      "Boots getting warm again.",
      "Quiet. I don't like quiet.",
    ],
    night: [
      "The chimneys never sleep, and neither do I.",
    ],
  },
  chat: [
    "Our own kin went down and never came up the same. We hold the fence so nothing follows.",
    "The Forgewarden's by the door. She keeps the way down.",
    "Their king had a helm of gold and a good heart. The fire took the heart and kept the helm.",
  ],
});
