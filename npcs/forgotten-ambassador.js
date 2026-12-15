/* The Forgotten Ambassador, beside the portal south-west of the Ember Volcano. They hold what you lost in the Forgotten Realm, for a fee. */
NPC({
  id: "amb",
  name: "The Forgotten Ambassador",
  role: "Lost things",
  colour: "#8a70c0",
  where: { zone: 30, x: 318, y: 1972 },  /* beside the ring (RPT in src/data/items.js) */
  shape: 1,
  title: "THE FORGOTTEN AMBASSADOR",
  look: {
    robe:'#2e2a3a',
    trim:'#b8a0e0',
    top:'#2e2a3a',
    arm:'#2e2a3a',
    sk:SKIN[0],
    hood:'#221e2c',
    belt:'#b8a0e0',
    wp:'fist',
  },
  move: { type: 'stand' },
  accessories: [],
  says: {
    greet: [
      "Nothing is ever lost. It is only held.",
      "You have the look of someone who still has their things.",
    ],
    idle: [
      "The ring remembers more than I do.",
      "They were people once. So was I, I believe.",
      "Keep your coins on this side.",
    ],
    night: [
      "It is always this hour, over there.",
    ],
  },
  chat: [
    "Beyond the ring is your own world, as we remember it. We remember it badly.",
    "Fall there and your coins are gone, and most of what you carry. What matters, I bring back here. The fee is a tenth of what it's worth, and never under a thousand.",
    "What you wear, you keep. Nobody has ever managed to forget their own boots.",
    "The closer to the town's heart, the weaker they are. The far corners are for people with nothing left to learn.",
  ],
});
