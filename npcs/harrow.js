/* Harrow, the hidden blacksmith in the north-west of the Dark Oak Forest (it2 and .bond567, 2026-12-23: src/world/quest-stories.js). He sells once 'Smoke in the Dark Oak' is done */
NPC({
  id: "hs",
  name: "Harrow",
  role: "Hidden blacksmith",
  named: 1,
  colour: "#c86a2a",
  where: { zone: 18, x: 200, y: 130 },  /* zone 18 = The Dark Oak Forest: behind the counter of his smithy (IB 'hs', src/3d/buildings.js) */
  shape: 2,
  title: "HARROW: HIDDEN BLACKSMITH",
  look: {top:'#4a3a30',arm:'#b88a68',bot:'#2e2a28',boot:'#1e1814',sk:SKIN[3],beard:'#5a5048',bl:.8,hair:{s:1,c:'#5a5048'},belt:'#8a5a2a',wp:'hammer',th:1.15},
  move: { type: 'stand' },
  accessories: ["leather apron", "soot"],
  says: {
    greet: [
      "Were you followed?",
      "Shut the door. The light shows.",
    ],
    idle: [
      "Trees don't ask questions.",
      "Every sword I made, somebody carried.",
      "Horseshoes now. Hinges. Honest things.",
    ],
    night: [
      "Night's best. The smoke doesn't show.",
    ],
    lowHp: [
      "Sit down before you fall on my anvil.",
    ],
  },
  chat: [
    "I made blades for a war, once. Good blades. Then I saw what good blades do, and I walked until the trees closed behind me.",
    "Durrik knows I'm here. Jack knew there was smoke. That's two too many, and now there's you.",
    "I'll make you a hinge that never squeaks. Don't ask me for a sword.",
  ],
  shop: { greet: 'Keep your voice down, and keep the door shut.', sells: ['B:iron', 'B:steel', 'B:mithril', 'B:adamant', 'n:coal', 'H:0', 'F:string', 'y:3', 'x:3'], buys: 'nB', pays: { n: 1.5, B: 1.5 }, wallet: 40000, sellText: 'SELL: ore and bars, for 1.5x what Pip pays' },
});
