/* Sister Oda, hoeing the kitchen garden of Moonshadow Abbey */
NPC({
  id: "ab2",
  name: "Sister Oda",
  role: "Nun, gardener",
  named: 1,  /* shows this name even with no shop (others are just "Villager") */
  colour: "#e0b83c",
  where: { zone: 0, x: -4395, y: -5001 },  /* zone 0 = plain world coordinates: Moonshadow Abbey (src/world/abbey.js) */
  shape: 0,
  title: "SISTER ODA",
  look: {top:'#e8e2d2',arm:'#e8e2d2',robe:'#e8e2d2',trim:'#e0b83c',sk:SKIN[3],fem:1,hair:{s:0,c:'#6b4423'},wp:'fist'},
  move: { type: 'stand', job: 'hoe' },
  accessories: ["nun's veil #2e4a86", "holy symbol", "apron #6a8a5a"],
  says: {
    greet: [
      "Mind the seedlings!",
      "Bless you, not on the cabbages.",
    ],
    idle: [
      "Weeds don't keep holy days.",
      "Rain by evening, my knees say.",
      "Lavender for sleep, sage for sense.",
    ],
  },
  chat: [
    "Sister Oda. I pray with a hoe. Things grow better that way.",
    "The bees are Mother Superior out here. I only work for them.",
    "Those beds are herbs, those are supper, and the roses are just because.",
  ],
});
