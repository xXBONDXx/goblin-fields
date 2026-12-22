/* Shady Sadie (Artifacts), Northwatch Fort: Shifty Sid's cousin (it2, 2026-12-22, item 11 of the #suggestions list). Sells three artifacts found nowhere
   else (data/sid-cousins.js, dl 's2'), and buys artifacts. */
NPC({
  id: "s2",  /* short code the game uses for them: never change it, saves and shops use it */
  name: "Shady Sadie",
  role: "Artifacts",
  colour: "#3a4a6a",  /* their stall / map colour */
  where: { zone: 0, x: -8599, y: -27689 },  /* zone 0 = the open world: Northwatch Fort */
  shape: 1,
  title: "SHADY SADIE: NORTHERN CURIOS",
  look: {
    top:'#4a5a7a',
    bot:'#2a3242',
    sk:SKIN[0],
    hair:{s:3,c:'#c8c8d0'},hood:'#2a3448',
    wp:'dagger',
  },
  move: { type: 'stand' },
  accessories: ["fur mantle", "eyepatch"],
  says: {
    greet: ["Cold out. Warm trinkets in here.", "You look like someone who pays in full."],
    idle: ["Sid? Cousin. The less said the better.", "Found these in the snow. Finders keepers.", "The fort guards don't ask. I don't tell."],
    night: ["Best deals happen after dark."],
    levelUp: ["Look at you. Ready for the good stuff now."],
  },
  chat: ["Sid sells the cheap stuff. I sell the rest.", "Everything here came down the mountain one way or another.", "No refunds. The cold keeps them fresh."],
});
