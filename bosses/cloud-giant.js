/* Cloud giant: the mini-boss of Storm Peaks. */
BOSS({
  t: "rocgiant",  /* the monster code the game uses: never change it */
  name: "Cloud giant",
  personality: "Dreamy and distracted, slow to anger",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "Oh. A visitor. How odd.",
      "You're very small up here.",
    ],
    hit: [  /* the first time someone hits them */
      "Ouch, that's not polite.",
    ],
    half: [  /* at half health */
      "Now I'm properly cross.",
    ],
    quarter: [  /* at a quarter health */
      "I think I'll float away now.",
    ],
    special: [  /* when they start a special attack */
      "GUST!",
    ],
    kill: [  /* when they knock a player out */
      "Blown away.",
    ],
    death: [  /* when they die */
      "Drifting... off...",
    ],
  },
});
