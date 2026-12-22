/* Mabel (Street sweeper), the town square: sweeps the cobbles north of the fountain (laforge_gary, it2, 2026-12-22, item 26 of the #suggestions list: "a couple npcs to wander
   around town doing day to day tasks to make the town feel more alive") */
NPC({
  id: "ts1",
  name: "Mabel",
  role: "Street sweeper",
  colour: "#8a6a4a",
  where: { zone: 0, x: 180, y: 220 },  /* zone 0 = Town square */
  shape: 1,
  title: "MABEL: STREET SWEEPER",
  look: {
    top:'#7a5a8a',
    arm:'#7a5a8a',
    bot:'#4a3a2a',
    boot:'#3a2a1a',
    sk:SKIN[1],
    hair:{s:3,c:'#9a9aa0'},
    sex:1,
    wp:'fist',
  },
  move: { type: 'route', path: [[180, 220, 'sweep', 5], [330, 200], [520, 200, 'sweep', 5], [650, 230], [650, 370, 'sweep', 5], [560, 250]], wait: 1.5 },
  accessories: ["apron"],
  says: {
    greet: ["Mind your boots, dear.", "Lovely day for it."],
    idle: ["Every day the same leaves.", "Who keeps dropping bones here?", "The fountain splashes, I sweep.", "Goblin muck, again."],
    night: ["Nearly done. Nearly."],
  },
  chat: ["Mabel. I keep the square tidy, for all the thanks I get.", "Adventurers track mud from every corner of the map. Boots off at the fountain, I say.", "Barnaby's cottage? Pretty little place. Shame about the roof."],
});
