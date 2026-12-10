/* Yeti: the mini-boss of Frozen Caverns. */
BOSS({
  t: "yeti",  /* the monster code the game uses: never change it */
  name: "Yeti",
  personality: "Wild, hungry and grumpy about the noise",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "ROOOAAR!",
      "Snack walk into cave!",
    ],
    hit: [  /* the first time someone hits them */
      "GRAH!",
    ],
    half: [  /* at half health */
      "Yeti HUNGRY!",
    ],
    quarter: [  /* at a quarter health */
      "Yeti... cold... now...",
    ],
    special: [  /* when they start a special attack */
      "AVALANCHE!",
    ],
    kill: [  /* when they knock a player out */
      "Yum.",
    ],
    death: [  /* when they die */
      "*whimper*",
    ],
  },
});
