/* Forgemother Brynja, at the anvil altar of the Chapel of the First Forge, east of Hammerhold's gate: she gives the harder prayer blessing, for the Forgotten Realm (src/world/chapel.js) (it2, 2026-12-23) */
NPC({
  id: "dwp",
  name: "Forgemother Brynja",
  role: "Priestess of the First Forge",
  named: 1,
  colour: "#6ad8ff",
  where: { zone: 0, x: 44056, y: -1716 },  /* zone 0 = plain world coordinates: the chapel (src/world/chapel.js) */
  shape: 0,
  title: "THE FORGEMOTHER",
  look: {top:'#7a2a22',arm:'#5a5a66',robe:'#7a2a22',trim:'#d08a48',cape:'#3a3a46',sk:SKIN[2],fem:1,h:.86,th:1.25,hair:{s:3,c:'#c8642a'},belt:'#d08a48',wp:'staff',orb:'#6ad8ff',wc:'#d08a48'},
  move: { type: 'stand' },
  accessories: ["circlet", "leather apron"],
  says: {
    greet: [
      "Mind the sparks, traveller.",
      "Come in. The first flame never went out.",
    ],
    idle: [
      "Every prayer is a hammer blow.",
      "Iron remembers who shaped it.",
      "The grey took my brother. It won't take my flame.",
    ],
    night: [
      "The forge is brightest at night.",
    ],
    lowHp: [
      "You're cracked, friend. Rest at the anvil.",
    ],
  },
  chat: [
    "I am Brynja, Forgemother of this chapel. The flame behind me was lit before there was a Hammerhold.",
    "Elowen and I write to each other. She says prayer is light. I say it's metal: it takes heat, and it takes hitting.",
    "In the Forgotten Realm nobody hears a prayer. I think I can forge one that carries. But I need ash from the grey itself.",
    "Go there well fed. Nothing answers you in that place, not until we're finished.",
  ],
});
