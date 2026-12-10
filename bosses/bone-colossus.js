/* Bone colossus: the mini-boss of Haunted Crypt. */
BOSS({
  t: "colossus",  /* the monster code the game uses: never change it */
  name: "Bone colossus",
  personality: "A rattling heap of bones held together by spite",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "*rattle* FRESH BONES!",
      "Your skeleton will join mine.",
    ],
    hit: [  /* the first time someone hits them */
      "*clatter*",
    ],
    half: [  /* at half health */
      "I've lost a rib. I have spares.",
    ],
    quarter: [  /* at a quarter health */
      "Falling... to pieces...",
    ],
    special: [  /* when they start a special attack */
      "BONE STORM!",
    ],
    kill: [  /* when they knock a player out */
      "Another bone for the pile.",
    ],
    death: [  /* when they die */
      "*collapses into a heap*",
    ],
  },
});
