/* Giant spider: the mini-boss of Webwood Hollow. */
BOSS({
  t: "giantspider",  /* the monster code the game uses: never change it */
  name: "Giant spider",
  personality: "Skittering, hissing, all legs",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "*hisssss*",
      "Fresh meat in the web!",
    ],
    hit: [  /* the first time someone hits them */
      "*skitter*",
    ],
    half: [  /* at half health */
      "*angry hissing*",
    ],
    quarter: [  /* at a quarter health */
      "*frantic skittering*",
    ],
    special: [  /* when they start a special attack */
      "*leaps*",
    ],
    kill: [  /* when they knock a player out */
      "*happy clicking*",
    ],
    death: [  /* when they die */
      "*curls up*",
    ],
  },
});
