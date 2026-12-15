/* Idris (Vault guard), at the gate. */
NPC({
  id: "sg1",
  name: "Idris",
  role: "Vault guard",
  colour: "#e0a83a",
  where: { zone: 0, x: 42222, y: -14822 },  /* zone 0 = plain world coordinates: the Vault's grounds, south of the Sunspire Ruins */
  shape: 1,
  title: "IDRIS",
  look: {
    top:'#d8b878',
    bot:'#8a6a42',
    sk:SKIN[3],
    beard:'#2a1a12',
    hood:'#3a7a8a',
    belt:'#ffd24a',
    wp:'spear',
  },
  move: { type: 'stand' },
  accessories: [],
  says: {
    greet: [
      "Halt. This is sacred ground.",
      "See the Lightkeeper if you mean to go down.",
    ],
    idle: [
      "Sand in my sandals. Every day.",
      "Nobody tells you how heavy a spear gets by noon.",
    ],
    night: [
      "Nights are cold out here.",
    ],
  },
  chat: [
    "Our first king is down there. He swallowed the last light of his day so it would never set.",
    "The Lightkeeper is by the door. She'll let you down.",
    "Keep water on you. The Ruins are kinder than the Vault, and they aren't kind.",
  ],
});
