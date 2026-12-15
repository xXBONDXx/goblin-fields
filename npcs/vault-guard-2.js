/* Zahra (Vault guard), at the gate. */
NPC({
  id: "sg2",
  name: "Zahra",
  role: "Vault guard",
  colour: "#e0a83a",
  where: { zone: 0, x: 42338, y: -14822 },  /* zone 0 = plain world coordinates: the Vault's grounds, south of the Sunspire Ruins */
  shape: 1,
  title: "ZAHRA",
  look: {
    top:'#d8b878',
    bot:'#8a6a42',
    sk:SKIN[2],
    fem:1,
    hair:{s:7,c:'#2a1a12'},
    hood:'#b8542a',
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
      "Idris counts camels to stay awake.",
      "I saw the obelisk blink once.",
    ],
    night: [
      "So many stars tonight.",
    ],
  },
  chat: [
    "Our first king is down there. He swallowed the last light of his day so it would never set.",
    "The Lightkeeper is by the door. She'll let you down.",
    "Keep water on you. The Ruins are kinder than the Vault, and they aren't kind.",
  ],
});
