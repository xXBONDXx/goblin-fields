/* Crooked Cormac (Artifacts), Starfall Cove: Shifty Sid's cousin (it2, 2026-12-22, item 11 of the #suggestions list). Sells three artifacts found nowhere
   else (data/sid-cousins.js, dl 's3'), and buys artifacts. */
NPC({
  id: "s3",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Crooked Cormac",
  role: "Artifacts",
  colour: "#2a5a6a",  /* their stall / map colour */
  where: { zone: 0, x: 37146, y: -25088 },  /* zone 0 = the open world: Starfall Cove */
  shape: 1,
  title: "CROOKED CORMAC: SEA TREASURES",
  look: {
    top:'#3a6a7a',
    bot:'#2a3a3a',
    sk:SKIN[1],
    hair:{s:1,c:'#6a4a2a'},beard:'#6a4a2a',
    wp:'dagger',
  },
  move: { type: 'stand' },
  accessories: ["bandana #a83030", "earrings"],
  says: {
    greet: ["Ahoy. Treasure, fresh from the deep.", "Sid's cousin, at your service. For a price."],
    idle: ["The sea gives up all sorts if you ask nicely.", "Half of these were in a shipwreck. The other half were in two.", "Mind the drip. It's only seawater."],
    night: ["Best deals happen after dark."],
    levelUp: ["Look at you. Ready for the good stuff now."],
  },
  chat: ["Sid says I'm crooked. I say I'm flexible.", "Every piece here was at the bottom of the sea once.", "Wear two at most. The third one sinks you."],
});
