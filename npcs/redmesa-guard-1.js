/* Karim (Gate guard), outside the south gate of Redmesa */
NPC({
  id: "rg1",
  name: "Karim",
  role: "Gate guard",
  named: 1,  /* gives a quest (src/world/skill-quests.js, quest-stories.js) */
  colour: "#b83a2a",
  where: { zone: 0, x: 34066, y: -12264 },  /* zone 0 = plain world coordinates: Redmesa (src/world/redmesa.js) */
  shape: 2,
  title: "KARIM: GATE GUARD",
  look: {
    top:'#8a2a1a',
    arm:'#c8a868',
    bot:'#c8b088',
    boot:'#4a2e1a',
    sk:SKIN[4],
    beard:'#1e1410',
    belt:'#e8c050',
    cape:'#e8d8b0',
    wp:'spear',
  },
  move: { type: 'stand' },
  accessories: ["turban #e8d8b0"],
  says: {
    greet: [
      "The gate's open. Mind your manners.",
      "Welcome to Redmesa.",
    ],
    idle: [
      "No monster gets past these towers.",
      "Long shift. Hot helmet. No helmet, actually.",
      "The market's straight ahead, the kasbah straight up.",
    ],
    night: [
      "Quiet night. I like quiet.",
    ],
  },
  chat: [
    "Market's just inside: arms, bank, food, healer, in a row under the awnings. The inn's on your left.",
    "Follow the paved street up and you come to the kasbah. The Sheikh will pretend he wasn't watching you climb.",
    "The carriage waits by the east gate, and the pad's in the corner of the market.",
  ],
});
