/* Korrin (Deepforge guard), walks the west fence. */
NPC({
  id: "dg3",
  name: "Korrin",
  role: "Deepforge guard",
  colour: "#b8863a",
  where: { zone: 40, x: 1176, y: 420 },  /* zone 40 = Ashen Cliffs: the Deepforge's grounds */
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
  move: { type: 'route', path: [[1176, 420], [1176, 60]], wait: 4 },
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
