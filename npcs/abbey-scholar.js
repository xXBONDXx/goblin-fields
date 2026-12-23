/* Sister Linnea, walking round the cloister of Moonshadow Abbey */
NPC({
  id: "ab4",
  name: "Sister Linnea",
  role: "Nun, scribe",
  named: 1,  /* shows this name even with no shop (others are just "Villager") */
  colour: "#e0b83c",
  where: { zone: 0, x: -4450, y: -5500 },  /* zone 0 = plain world coordinates: Moonshadow Abbey (src/world/abbey.js) */
  shape: 0,
  title: "SISTER LINNEA",
  look: {top:'#f4f1e8',arm:'#f4f1e8',robe:'#f4f1e8',trim:'#e0b83c',sk:SKIN[0],fem:1,hair:{s:0,c:'#c8641e'},wp:'fist'},
  move: { type: 'route', path: [[-4566, -5500], [-4566, -5731], [-4334, -5731], [-4334, -5500]], wait: 4 },
  accessories: ["nun's veil #2e4a86", "holy symbol", "scripture"],
  says: {
    greet: [
      "Hm? Oh! Hello.",
      "Shh. Well, quietly, anyway.",
    ],
    idle: [
      "Four sides, forty steps each.",
      "...and on the third day, it rained.",
      "I think best walking.",
    ],
  },
  chat: [
    "Sister Linnea. I copy the old books, and I walk round this garden when my hand cramps.",
    "This abbey is older than the town. The first sisters rowed the marble across the lake, one block at a time.",
    "If you find any old books out there, don't let them get wet. That's all I ask.",
  ],
});
