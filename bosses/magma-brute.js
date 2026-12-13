/* Magma brute: the mini-boss of Ashen Forge. */
BOSS({
  t: "brute",  /* the monster code the game uses: never change it */
  name: "Magma brute",
  personality: "Molten, hot-headed and very literal",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "HOT HOT HOT!",
      "Brute melt you!",
    ],
    hit: [  /* the first time someone hits them */
      "Grrr. Hot and angry.",
    ],
    half: [  /* at half health */
      "Brute boiling now!",
    ],
    quarter: [  /* at a quarter health */
      "Brute... cooling... no!",
    ],
    special: [  /* when they start a special attack */
      "ERUPT!",
    ],
    kill: [  /* when they knock a player out */
      "Melted.",
    ],
    death: [  /* when they die */
      "Brute... turn... to rock...",
    ],
  },
});
