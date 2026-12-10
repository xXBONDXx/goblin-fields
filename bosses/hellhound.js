/* Hellhound: the mini-boss of Shadow Keep. */
BOSS({
  t: "darkhound",  /* the monster code the game uses: never change it */
  name: "Hellhound",
  personality: "Snarling, hungry, all teeth and smoke",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "*GRRRRRR*",
      "*sniffs* Fear. Delicious.",
    ],
    hit: [  /* the first time someone hits them */
      "*yelp*",
    ],
    half: [  /* at half health */
      "*snarling*",
    ],
    quarter: [  /* at a quarter health */
      "*howls*",
    ],
    special: [  /* when they start a special attack */
      "*breathes fire*",
    ],
    kill: [  /* when they knock a player out */
      "*crunch*",
    ],
    death: [  /* when they die */
      "*whimpers into smoke*",
    ],
  },
});
