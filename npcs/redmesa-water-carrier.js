/* Nadir (Water carrier), walks from the fountain in Redmesa's market up the street to the kasbah and back */
NPC({
  id: "rmc",
  name: "Nadir",
  role: "Water carrier",
  named: 1,  /* gives a quest (src/world/skill-quests.js, quest-stories.js) */
  colour: "#3a8ac8",
  where: { zone: 0, x: 34090, y: -12480 },  /* zone 0 = plain world coordinates: Redmesa (src/world/redmesa.js) */
  shape: 1,
  title: "NADIR: WATER CARRIER",
  look: {
    top:'#3a6a9a',
    arm:SKIN[4],
    bot:'#e8d8b0',
    boot:'#6a4426',
    sk:SKIN[4],
    hair:{s:2,c:'#1e1410'},
    wp:'fist',
  },
  move: { type: 'route', path: [[34084, -12458], [34120, -12554], [34120, -12650], [34250, -12650], [34250, -12746], [34120, -12746], [34120, -12842], [34120, -12746], [34250, -12746], [34250, -12650], [34120, -12650], [34120, -12554]], wait: 2 },
  accessories: ["bucket"],
  says: {
    greet: [
      "Mind the bucket!",
      "Up and down, up and down.",
    ],
    idle: [
      "Forty trips a day. I've counted.",
      "Why did they put the kasbah at the top?",
      "It's lighter going down.",
      "Spilled again.",
    ],
    night: [
      "One more load, then bed.",
    ],
  },
  chat: [
    "Nadir, water carrier. If it's wet and it's up the hill, I put it there.",
    "Fountain to kasbah, kasbah to fountain. The Sheikh likes his tea, and tea likes water.",
    "The street goes up, jogs right at the second row, and then straight to the top. You can't get lost. I've tried.",
  ],
});
