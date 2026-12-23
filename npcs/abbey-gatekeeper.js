/* Sister Petra, just inside the south gate of Moonshadow Abbey */
NPC({
  id: "ab3",
  name: "Sister Petra",
  role: "Nun, gatekeeper",
  named: 1,  /* shows this name even with no shop (others are just "Villager") */
  colour: "#e0b83c",
  where: { zone: 0, x: -4058, y: -4910 },  /* zone 0 = plain world coordinates: Moonshadow Abbey (src/world/abbey.js) */
  shape: 0,
  title: "SISTER PETRA",
  look: {top:'#f4f1e8',arm:'#f4f1e8',robe:'#f4f1e8',trim:'#e0b83c',sk:SKIN[4],fem:1,hair:{s:0,c:'#1e1a18'},wp:'fist'},
  move: { type: 'stand' },
  accessories: ["nun's veil #2e4a86", "holy symbol", "lantern"],
  says: {
    greet: [
      "Welcome to Moonshadow Abbey.",
      "Wipe your boots, please. Marble.",
    ],
    idle: [
      "Everyone's welcome. Swords too, if they behave.",
      "The church is straight ahead.",
      "The lake path is through the west gate.",
    ],
  },
  chat: [
    "Welcome to Moonshadow Abbey. The church is straight ahead, the infirmary is behind it on the right, and supper is at dusk.",
    "The carriage stops just outside, and the teleport pad is by the wall. Walk up to it once and it will know you.",
    "There's a little temple out by the lake. Go at sunset, if you can.",
  ],
});
