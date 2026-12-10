/* Web Queen: the boss of Webwood Hollow. */
BOSS({
  t: "webq",  /* the monster code the game uses: never change it */
  name: "Web Queen",
  personality: "Patient, whispering and fond of her children",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "You've walked into my web, little fly.",
      "My children are hungry.",
    ],
    hit: [  /* the first time someone hits them */
      "Sssso you bite back.",
    ],
    half: [  /* at half health */
      "My children will avenge me!",
    ],
    quarter: [  /* at a quarter health */
      "Wrap them up! WRAP THEM!",
    ],
    special: [  /* when they start a special attack */
      "Ssssnared!",
      "Venom!",
    ],
    kill: [  /* when they knock a player out */
      "Wrapped up for later.",
    ],
    death: [  /* when they die */
      "My... web... unravels...",
    ],
  },
});
