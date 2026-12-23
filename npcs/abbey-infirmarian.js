/* Sister Maren, by the infirmary of Moonshadow Abbey: heals HP and prayer for free, as Sylwen and Yasmin do */
NPC({
  id: "ab1",
  name: "Sister Maren",
  role: "Nun, healer",
  named: 1,  /* shows this name even with no shop (others are just "Villager") */
  colour: "#e0b83c",
  where: { zone: 0, x: -3820, y: -5790 },  /* zone 0 = plain world coordinates: Moonshadow Abbey (src/world/abbey.js) */
  shape: 0,
  title: "SISTER MAREN: HEALER",
  look: {top:'#f4f1e8',arm:'#f4f1e8',robe:'#f4f1e8',trim:'#e0b83c',sk:SKIN[2],fem:1,hair:{s:0,c:'#4a3020'},wp:'fist'},
  move: { type: 'stand' },
  accessories: ["nun's veil #2e4a86", "holy symbol", "satchel"],
  says: {
    greet: [
      "Sit. Let me look at that.",
      "Who bit you this time?",
    ],
    idle: [
      "Clean water, clean cloth, clean hands.",
      "We're low on willow bark.",
    ],
    lowHp: [
      "Oh, you're in a state. Here, quickly.",
    ],
  },
  chat: [
    "Sister Maren. I've stitched up farmers, soldiers and one very sorry orc.",
    "The herbs come from the kitchen garden. The patience comes from practice.",
    "The altar in the church will do the same for you. But I have biscuits.",
  ],
});
