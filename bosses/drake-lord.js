/* Drake Lord: the boss of Ashen Forge. */
BOSS({
  t: "drake",  /* the monster code the game uses: never change it */
  name: "Drake Lord",
  personality: "Proud, fiery and contemptuous of anything without wings",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "You dare enter MY forge?",
      "Kneel, or burn.",
    ],
    hit: [  /* the first time someone hits them */
      "A spark against a furnace.",
    ],
    half: [  /* at half health */
      "Now you've made me ANGRY.",
    ],
    quarter: [  /* at a quarter health */
      "I am the FLAME! I do not fade!",
    ],
    special: [  /* when they start a special attack */
      "BURN!",
      "Taste dragonfire!",
    ],
    kill: [  /* when they knock a player out */
      "Ash to ash.",
    ],
    death: [  /* when they die */
      "The fire... goes... out...",
    ],
  },
});
