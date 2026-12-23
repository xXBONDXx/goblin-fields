/* High Priestess Elowen, at the altar of the grand church in Moonshadow Abbey: she will give the prayer blessing (it2, 2026-12-22) */
NPC({
  id: "abp",
  name: "High Priestess Elowen",
  role: "Keeper of the Dawn",
  colour: "#e0b83c",
  where: { zone: 0, x: -4120, y: -5712 },  /* zone 0 = plain world coordinates: Moonshadow Abbey (src/world/abbey.js) */
  shape: 2,
  title: "THE HIGH PRIESTESS",
  look: {top:'#fbf8f0',arm:'#fbf8f0',robe:'#fbf8f0',trim:'#e0b83c',cape:'#2e4a86',sk:SKIN[1],fem:1,hair:{s:3,c:'#f2f2f2'},wp:'staff',orb:'#fff0b0',wc:'#e0b83c'},
  move: { type: 'stand' },
  accessories: ["circlet", "halo", "holy symbol"],
  says: {
    greet: [
      "The light found you.",
      "Come in. The doors are never shut.",
    ],
    idle: [
      "Dawn comes to everyone.",
      "Listen. You can hear the lake.",
      "One candle for each lost traveller.",
    ],
    night: [
      "The night only borrows the sky.",
    ],
    lowHp: [
      "You're hurt. Kneel at the altar.",
    ],
  },
  chat: [
    "I am Elowen. I keep the dawn's light in this house, and my sisters keep me.",
    "You have felt it, haven't you? Down in the dungeons your prayers are answered. Out here, under the open sky, nobody hears them.",
    "There is a blessing that changes that. The rite is an old one, and my sisters are still making it ready. Come back to me soon.",
    "Until then, pray at the altar whenever you're worn thin. It asks for nothing.",
  ],
});
