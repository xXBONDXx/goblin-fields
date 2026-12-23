/* Novice Wren, sweeping in front of the grand church of Moonshadow Abbey */
NPC({
  id: "ab5",
  name: "Novice Wren",
  role: "Novice nun",
  named: 1,  /* shows this name even with no shop (others are just "Villager") */
  colour: "#e0b83c",
  where: { zone: 0, x: -4000, y: -5255 },  /* zone 0 = plain world coordinates: Moonshadow Abbey (src/world/abbey.js) */
  shape: 0,
  title: "NOVICE WREN",
  look: {top:'#c8d4e8',arm:'#c8d4e8',robe:'#c8d4e8',trim:'#e0b83c',sk:SKIN[1],fem:1,hair:{s:2,c:'#e0c068'},wp:'fist'},
  move: { type: 'stand', job: 'sweep' },
  accessories: ["headscarf #f4f1e8"],
  says: {
    greet: [
      "Oh! A real adventurer!",
      "I just swept there...",
    ],
    idle: [
      "Sweep, sweep, sweep.",
      "There are nine hundred and twelve tiles.",
      "One day I'll light the big candles.",
    ],
  },
  chat: [
    "I'm Wren! I'm only a novice, so I get the broom. Everybody starts with the broom.",
    "Have you seen a dragon? Don't tell Sister Petra I asked.",
    "High Priestess Elowen says the light is in everyone. Even goblins. I asked.",
  ],
});
