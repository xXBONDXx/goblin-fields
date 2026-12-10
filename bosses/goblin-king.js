/* Goblin King: the boss of Goblin Fields. */
BOSS({
  t: "gking",  /* the monster code the game uses: never change it */
  name: "Goblin King",
  personality: "Loud and vain; thinks he's much taller than he is",
  taunts: {  /* speech bubbles in the fight (only on your own screen), at least 6 s apart */
    spawn: [  /* when they arrive */
      "WHO DARES ENTER MY FIELDS?",
      "Bow before your king!",
    ],
    hit: [  /* the first time someone hits them */
      "That tickled! Guards, it tickled!",
    ],
    half: [  /* at half health */
      "You scratched my CROWN!",
    ],
    quarter: [  /* at a quarter health */
      "GUARDS! ...guards? Fine, I'll do it myself!",
    ],
    special: [  /* when they start a special attack */
      "Royal stomp!",
      "Feel the weight of the crown!",
    ],
    kill: [  /* when they knock a player out */
      "Another rug for the throne room.",
    ],
    death: [  /* when they die */
      "My... crown... is... yours...",
    ],
  },
});
