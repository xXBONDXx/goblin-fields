/* Tarvo (Hunter), at Snowhollow Camp, the igloo camp in the Icewind Wilderness (it2, 2026-12-17) */
NPC({
  id: "ic3",
  name: "Tarvo",
  role: "Hunter",
  named: 1,  /* gives a quest (src/world/skill-quests.js, quest-stories.js) */
  colour: "#8a6a4a",
  where: { zone: 0, x: 1424, y: -21848 },  /* zone 0 = plain world coordinates: Snowhollow Camp (src/world/places-bb.js) */
  shape: 0,
  title: "TARVO: HUNTER",
  look: {
    top:'#8a6a4a',
    arm:'#8a6a4a',
    bot:'#5a4a3a',
    boot:'#3a2a1e',
    sk:SKIN[2],
    hair:{s:1,c:'#4a3020'},
    wp:'spear',
  },
  move: { type: 'wander', radius: 70 },
  accessories: ["fur hat #c8b8a0", "fur mantle #a89070"],
  says: {
    greet: [
      "Tracks this morning. Big ones.",
      "Keep your spear handy out there.",
    ],
    idle: [
      "Wolves to the east, wraiths to the west. Lovely.",
      "A good spear is worth more than a warm coat. Almost.",
    ],
    night: [
      "Night hunting is for fools and wolves.",
    ],
  },
  chat: [
    "Tarvo. I hunt, I trap, I come home. Mostly in that order.",
    "The snow trolls leave the camp alone. They know what a fire means.",
    "If you see a white shape that isn't snow, walk the other way.",
  ],
});
