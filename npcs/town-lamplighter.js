/* Wick (Lamplighter), the town square: walks from lamp to lamp (laforge_gary, it2, 2026-12-22, item 26 of the #suggestions list: "a couple npcs to wander
   around town doing day to day tasks to make the town feel more alive") */
NPC({
  id: "ts3",
  name: "Wick",
  role: "Lamplighter",
  colour: "#c8a040",
  where: { zone: 0, x: 70, y: 330 },  /* zone 0 = Town square */
  shape: 1,
  title: "WICK: LAMPLIGHTER",
  look: {
    top:'#3a3a4a',
    arm:'#3a3a4a',
    bot:'#2a2a32',
    boot:'#1a1a1e',
    sk:SKIN[3],
    hair:{s:2,c:'#5a3a1a'},
    wp:'fist',
  },
  move: { type: 'route', path: [[70, 330], [70, 330, 'stir', 3], [60, 410], [60, 410, 'stir', 3], [180, 200], [700, 200], [740, 250], [740, 250, 'stir', 3], [710, 440], [710, 440, 'stir', 3], [640, 360], [180, 300]], wait: 1.5 },
  accessories: ["cap"],
  says: {
    greet: ["Evening, or nearly.", "Light's on its way."],
    idle: ["Wick, oil, flame. Wick, oil, flame.", "That one always goes out first.", "Who needs the sun?"],
    night: ["There. Now you can see where you're going."],
  },
  chat: ["Wick's my name, and my trade. Funny how that works.", "Four lamps in the square, sixty in the city. I do the square myself.", "The fountain looks best at night. Don't tell Mabel I said so, she thinks it's the cobbles."],
});
