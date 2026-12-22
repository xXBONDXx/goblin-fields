/* Old Tom (Gardener), the town square: tends the flowerbeds (laforge_gary, it2, 2026-12-22, item 26 of the #suggestions list: "a couple npcs to wander
   around town doing day to day tasks to make the town feel more alive") */
NPC({
  id: "ts2",
  name: "Old Tom",
  role: "Gardener",
  colour: "#5a7a3a",
  where: { zone: 0, x: 230, y: 215 },  /* zone 0 = Town square */
  shape: 1,
  title: "OLD TOM: GARDENER",
  look: {
    top:'#5a7a3a',
    arm:'#5a7a3a',
    bot:'#6a5a3a',
    boot:'#3a2a1a',
    sk:SKIN[2],
    hair:{s:1,c:'#c8c8c8'},
    beard:'#c8c8c8',
    wp:'fist',
  },
  move: { type: 'route', path: [[230, 215, 'rake', 6], [300, 240, 'gather', 3], [520, 225, 'rake', 6], [470, 250, 'gather', 3]], wait: 1.5 },
  accessories: ["straw hat"],
  says: {
    greet: ["Don't tread on the tulips.", "Morning."],
    idle: ["Weeds. Always weeds.", "These marigolds won't plant themselves.", "A bit of rain would help.", "Lovely colour on those this year."],
    night: ["Flowers sleep too, you know."],
  },
  chat: ["Tom. I've kept these beds forty years. The flowers are older than half this town.", "Yellow ones by the road, red ones by the stone. The stone likes red.", "If you find seeds out in the wild, I'll take a look. Can't promise anything."],
});
