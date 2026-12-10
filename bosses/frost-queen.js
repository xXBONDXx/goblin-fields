/* Frost Queen: the boss of Frozen Caverns. */
BOSS({
  t: "frostq",  /* the monster code the game uses: never change it */
  name: "Frost Queen",
  personality: "Icy, elegant and politely merciless",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "How warm you look. Let me fix that.",
      "Welcome to my frozen court.",
    ],
    hit: [  /* the first time someone hits them */
      "How very rude.",
    ],
    half: [  /* at half health */
      "The cold grows deeper.",
    ],
    quarter: [  /* at a quarter health */
      "You will NOT melt my reign!",
    ],
    special: [  /* when they start a special attack */
      "Freeze!",
      "Winter's kiss!",
    ],
    kill: [  /* when they knock a player out */
      "Another statue for my garden.",
    ],
    death: [  /* when they die */
      "Spring... comes... at last...",
    ],
  },
});
