/* Sera (Elven archer), Dawnwatch Keep on the south-west peninsula. */
NPC({
  id: "k2",
  name: "Sera",
  role: "Elven archer",
  colour: "#7ac080",
  where: { zone: 33, x: 330, y: 290 },  /* zone 33 = Dawnwatch Keep */
  shape: 2,
  title: "SERA",
  look: {
    top:'#2a6a3a',
    bot:'#4a3a22',
    sk:SKIN[0],
    fem:1,
    hair:{s:4,c:'#f0e0a0'},
    cape:'#3a8a4a',
    wp:'bow',
  },
  move: { type: 'route', path: [[330, 290], [770, 290], [770, 640], [330, 640]], wait: 4 },
  accessories: [],
  says: {
    greet: [
      "Quiet steps, friend.",
    ],
    idle: [
      "I can hit a gull from the north tower.",
      "Humans sleep so much.",
      "The sea air dulls my strings.",
    ],
    night: [
      "Elven eyes are made for nights like this.",
    ],
  },
  chat: [
    "I am Sera of the Grove. I walk the courtyard and keep my bow strung.",
    "We left the Grove when the Warden woke. The captain gave us walls; we give him our arrows.",
    "If you are going to the Grove, go carefully. The Warden does not care who you are.",
  ],
});
