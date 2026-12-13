/* Storm Giant: the boss of Storm Peaks. */
BOSS({
  t: "stormg",  /* the monster code the game uses: never change it */
  name: "Storm Giant",
  personality: "Booming, boastful and loves the sound of thunder",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "HEAR THE THUNDER!",
      "Who climbs MY mountain?",
    ],
    hit: [  /* the first time someone hits them */
      "A drop of rain on a storm!",
    ],
    half: [  /* at half health */
      "Now the REAL storm begins!",
    ],
    quarter: [  /* at a quarter health */
      "THE SKY ITSELF FIGHTS FOR ME!",
    ],
    special: [  /* when they start a special attack */
      "LIGHTNING!",
      "THUNDER!",
    ],
    kill: [  /* when they knock a player out */
      "Struck down!",
    ],
    death: [  /* when they die */
      "The storm... passes...",
    ],
  },
});
