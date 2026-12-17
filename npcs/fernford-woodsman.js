/* Aldo (Woodsman), in Fernford, the village by the ford, east of the elven grove (it2's second drawing, 2026-12-17) */
NPC({
  id: "ff2",
  name: "Aldo",
  role: "Woodsman",
  colour: "#6a4a2a",
  where: { zone: 0, x: -3602, y: 8199 },  /* zone 0 = plain world coordinates: Fernford (src/world/places-bb.js) */
  shape: 0,
  title: "ALDO: WOODSMAN",
  look: {
    top:'#7a3a2a',
    arm:'#7a3a2a',
    bot:'#3a3a2a',
    boot:'#3a2414',
    sk:SKIN[3],
    beard:'#3a2a1a',
    hair:{s:1,c:'#3a2a1a'},
    wp:'axe',
  },
  move: { type: 'stand' },
  accessories: ["firewood"],
  says: {
    greet: [
      "Axes, rope, a tinderbox. Everything for the woods.",
      "The grove's trees are the elves'. Ours are fair game.",
    ],
    idle: [
      "Timber!",
      "A sharp axe is a safe axe.",
    ],
    night: [
      "Fire's going. Sit a while.",
    ],
  },
  chat: [
    "Aldo. I cut wood and sell what you need to cut your own.",
    "The ford's shallow in summer. In spring it'll take your boots.",
    "I'll buy logs off you. Good ones.",
  ],
  shop: {
    greet: "Tools for the woods. And I buy logs.",
    sells: ['t:0', 'x:0', 'x:1', 'c:0', 'f:bread'],
    buys: 'lxtc',
    sellText: 'logs and tools',
  },
});
