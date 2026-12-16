/* Brann (Gate guard), Dawnwatch Keep on the south-west peninsula. */
NPC({
  id: "k4",
  name: "Brann",
  role: "Gate guard",
  colour: "#c8a060",
  where: { zone: 33, x: 620, y: 690 },  /* zone 33 = Dawnwatch Keep */
  shape: 0,
  title: "BRANN",
  look: {
    top:'#5a5a64',
    bot:'#3a3028',
    sk:SKIN[3],
    hair:{s:2,c:'#8a5a2a'},
    beard:'#8a5a2a',
    helm:{c:'#9aa0b0'},
    wp:'spear',
  },
  move: { type: 'stand', job: 'train' },
  accessories: [],
  says: {
    greet: [
      "Halt! Oh, it's you. Go on.",
      "Mind the gate.",
    ],
    idle: [
      "I wasn't sleeping. I was resting my eyes.",
      "Elandor never blinks. It's unsettling.",
      "Is it supper yet?",
    ],
    night: [
      "Cold out. Colder on watch.",
    ],
  },
  chat: [
    "Brann, gate guard. I've stood this gate eleven years.",
    "The elf next to me has stood it three hundred. Makes me feel young.",
    "Martha does a fine stew. Ask her nicely and she might even share.",
  ],
});
