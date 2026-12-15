/* Tarek (Vault guard), walks the west wall. */
NPC({
  id: "sg3",
  name: "Tarek",
  role: "Vault guard",
  colour: "#e0a83a",
  where: { zone: 0, x: 42012, y: -14830 },  /* zone 0 = plain world coordinates: the Vault's grounds, south of the Sunspire Ruins */
  shape: 1,
  title: "TAREK",
  look: {
    top:'#d8b878',
    bot:'#8a6a42',
    sk:SKIN[3],
    hood:'#d8b878',
    belt:'#3a7a8a',
    wp:'spear',
  },
  move: { type: 'route', path: [[42012, -14830], [42012, -15190]], wait: 4 },
  accessories: [],
  says: {
    greet: [
      "Halt. This is sacred ground.",
      "See the Lightkeeper if you mean to go down.",
    ],
    idle: [
      "West wall, all clear.",
      "Is that a storm, or just sand?",
    ],
    night: [
      "Something sings in the Ruins at night.",
    ],
  },
  chat: [
    "Our first king is down there. He swallowed the last light of his day so it would never set.",
    "The Lightkeeper is by the door. She'll let you down.",
    "Keep water on you. The Ruins are kinder than the Vault, and they aren't kind.",
  ],
});
