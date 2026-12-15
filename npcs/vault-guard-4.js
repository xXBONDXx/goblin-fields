/* Samira (Vault guard), walks the east wall. */
NPC({
  id: "sg4",
  name: "Samira",
  role: "Vault guard",
  colour: "#e0a83a",
  where: { zone: 0, x: 42548, y: -15190 },  /* zone 0 = plain world coordinates: the Vault's grounds, south of the Sunspire Ruins */
  shape: 1,
  title: "SAMIRA",
  look: {
    top:'#d8b878',
    bot:'#8a6a42',
    sk:SKIN[2],
    fem:1,
    hood:'#d8b878',
    belt:'#b8542a',
    wp:'spear',
  },
  move: { type: 'route', path: [[42548, -15190], [42548, -14830]], wait: 4 },
  accessories: [],
  says: {
    greet: [
      "Halt. This is sacred ground.",
      "See the Lightkeeper if you mean to go down.",
    ],
    idle: [
      "East wall, all clear.",
      "The wall's warm all night. Think about that.",
    ],
    night: [
      "I don't mind the dark. I mind what hums in it.",
    ],
  },
  chat: [
    "Our first king is down there. He swallowed the last light of his day so it would never set.",
    "The Lightkeeper is by the door. She'll let you down.",
    "Keep water on you. The Ruins are kinder than the Vault, and they aren't kind.",
  ],
});
