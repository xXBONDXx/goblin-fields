/* Korrin (Deepforge guard), walks the west fence. */
NPC({
  id: "dg3",
  name: "Korrin",
  role: "Deepforge guard",
  colour: "#b8863a",
  where: { zone: 104, x: 1486, y: 1278 },  /* zone 104 = the Ashen Cliffs camp's hall, underground: by the Deepforge's door */
  shape: 1,
  title: "KORRIN",
  look: {
    top:'#6a646c',
    bot:'#3a343a',
    sk:SKIN[2],
    beard:'#c8a050',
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
  move: { type: 'route', path: [[1486, 1278], [1486, 918]], wait: 4 },
  accessories: [],
  says: {
    greet: [
      "Halt. Dwarven ground.",
      "Speak to the Forgewarden if you mean to go down.",
    ],
    idle: [
      "Fence is sound.",
      "Ash in my beard. Again.",
      "A thousand and one, a thousand and two...",
    ],
    night: [
      "Something's walking out on the cliffs.",
    ],
  },
  chat: [
    "Our own kin went down and never came up the same. We hold the fence so nothing follows.",
    "The Forgewarden's by the door. She keeps the way down.",
    "Their king had a helm of gold and a good heart. The fire took the heart and kept the helm.",
  ],
});
