/* Lightkeeper Safiya (Vault keeper), at the door of the Sunspire Vault, south of the Sunspire Ruins. Talk to her to go in. */
NPC({
  id: "svk",
  name: "Lightkeeper Safiya",
  role: "Vault keeper",
  colour: "#e0a83a",
  where: { zone: 0, x: 42352, y: -15026 },  /* zone 0 = plain world coordinates: the Vault's grounds, south of the Sunspire Ruins */
  shape: 1,
  title: "LIGHTKEEPER SAFIYA",
  look: {
    robe:'#e8d8a8',
    trim:'#3a7a8a',
    top:'#e8d8a8',
    arm:'#e8d8a8',
    sk:SKIN[3],
    fem:1,
    hood:'#b8542a',
    belt:'#ffd24a',
    wp:'staff',
    orb:'#ffe060',
  },
  move: { type: 'stand' },
  accessories: [],
  says: {
    greet: [
      "The Vault is open. Take the light down with you.",
      "Five halls under the sand, and it's dark in all of them but for one sunbeam.",
    ],
    idle: [
      "A mirror doesn't care who turns it.",
      "The sand down there has a mind of its own.",
      "My grandmother polished those mirrors. You can still see her thumbprint.",
    ],
    night: [
      "The beam never goes out down there. I don't ask why.",
    ],
  },
  chat: [
    "Walk into a mirror and it turns a quarter. Follow the light with your eyes before you touch anything.",
    "Nothing gets through their sand shields. Not steel, not spells. But put the sunbeam on them and the shield falls for a few breaths.",
    "Don't dawdle. The storm creeps in from the walls the whole time, and it only backs off when the light finds its mark.",
  ],
});
