/* Aila (Fisher), at Snowhollow Camp, the igloo camp in the Icewind Wilderness (it2, 2026-12-17) */
NPC({
  id: "ic2",
  name: "Aila",
  role: "Fisher",
  colour: "#4a8ab8",
  where: { zone: 0, x: 1235, y: -21835 },  /* zone 0 = plain world coordinates: Snowhollow Camp (src/world/places-bb.js) */
  shape: 0,
  title: "AILA: FISHER",
  look: {
    top:'#3a6a8a',
    arm:'#3a6a8a',
    bot:'#4a3a2a',
    boot:'#3a2a1e',
    sk:SKIN[0],
    hair:{s:5,c:'#2a1a12'},
    wp:'fist',
  },
  move: { type: 'stand', job: 'stir' },
  accessories: ["hood #d8ccb8", "long scarf #c84a3a"],
  says: {
    greet: [
      "Fresh from the ice hole this morning.",
      "Don't touch the racks, they're nearly dry.",
    ],
    idle: [
      "Dry them right and they keep all winter.",
      "Cold wind's the best salt there is.",
    ],
    night: [
      "The fish sleep at night. So should you.",
    ],
  },
  chat: [
    "Aila. I cut holes in the ice and pull out supper.",
    "Hang a fish in the wind for a week and it'll keep a year.",
    "The lake fish are fine, but the ones by the ice shelf are fat as seals.",
  ],
});
