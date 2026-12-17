/* Old Ukko (Camp elder), at Snowhollow Camp, the igloo camp in the Icewind Wilderness (it2, 2026-12-17) */
NPC({
  id: "ic1",
  name: "Old Ukko",
  role: "Camp elder",
  colour: "#6a8aa8",
  where: { zone: 0, x: 1274, y: -21828 },  /* zone 0 = plain world coordinates: Snowhollow Camp (src/world/places-bb.js) */
  shape: 0,
  title: "OLD UKKO: CAMP ELDER",
  look: {
    top:'#7a5a3a',
    arm:'#7a5a3a',
    bot:'#5a4230',
    boot:'#4a3424',
    sk:SKIN[1],
    hair:{s:2,c:'#e8e8e8'},
    wp:'staff',
  },
  move: { type: 'stand' },
  accessories: ["fur hat #e8e0d0", "fur mantle #d8ccb8"],
  says: {
    greet: [
      "Sit by the fire, stranger. The cold bites deep here.",
      "Mind the ice wraiths beyond the ridge.",
    ],
    idle: [
      "The fire never goes out. Not once in forty winters.",
      "Snow tells you who walked by, if you can read it.",
    ],
    night: [
      "The stars are sharp tonight. Good.",
    ],
  },
  chat: [
    "I am Ukko. My grandmother cut the first blocks of this camp.",
    "We came north for the fish and the quiet. The fish stayed. The quiet comes and goes.",
    "There is an inn of sorts. Warm beds, under snow. You'll sleep better than you think.",
  ],
});
