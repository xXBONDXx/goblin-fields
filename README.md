# Goblin Fields: Wave Survival

A browser game in a single HTML file. Play it on the Side Quest arcade at https://sidequestarcade.games/games/goblin-fields/, or open `index.html` in any modern browser. Progress saves in your browser automatically. Saves from the older version carry over: your weapons, armour and artifacts are moved into your inventory.

## Controls

| Key / mouse | Action |
| --- | --- |
| WASD or arrows | Move |
| Hold left click | Attack with your current combat style |
| Click a style (top right) or 1 / 2 / 3 | Switch between Melee, Ranged and Magic |
| Space | Special attack (costs 50% spec) |
| F | Eat the best-fitting food in your inventory |
| E | Drink a prayer potion (in a fight). Talk / open in town and in your house |
| Q | Turn your selected prayer on or off |
| 4 / 5 / 6 | Summon a Spirit warrior / archer / mage (costs prayer points) |
| M | Sound on or off |
| N | World map |
| I | Encyclopedia: every item, what it's made from and what it's used for |
| Right-click an inventory item | More options: sell (to the merchant who sells that kind of item), store (at your chest), drop |

## Features

- **Side panel**: the combat style buttons are always visible. Below them are tabs for Stats, Inventory, Gear and Prayer.
- **Inventory**: 28 slots in rows of 4. Weapons, armour and artifacts you buy go here, and you click them to wield or wear them. Food and prayer potions take one slot each.
- **Hardcore start**: new characters start with 10 HP. HP grows as Hitpoints levels up.
- **Prayer skill**: picking up bones gives Prayer XP (big bones from bosses give more). New prayers unlock at levels 1, 5, 10, 20, 30 and 40.
- **Summoning skill**: spend prayer points to summon spirit followers that fight beside you until they die: a Spirit warrior at level 1, a Spirit archer at 15 and a Spirit mage at 30. You can have more at once at Summoning 10, 25 and 40. Their hits give Summoning XP.
- **Selling**: merchants buy back what they sell, for a third of the shop price. Use the **Sell items** button in their shop.
- **General store**: Pip's shop in the town square. The shelves are empty for now.
- **Sound and effects**: sound effects made in code (no audio files). Melee swings sweep the blade, and each special attack has its own effect: a spinning golden sword, glowing pink arrows, or magic fireworks.
- **Boss rematches**: once you clear a dungeon, Captain Garrick can send you straight to its boss.
- **Boss Mayhem**: once you've beaten a boss, Captain Garrick can send you to Boss Mayhem. Every boss you've beaten comes at you, one after another, faster and faster. Tougher bosses score more. Try to beat your best score.
- **Online co-op** (on the Side Quest arcade): press **Play online** and join the **Official 1** server, where players come and go, or make a private server and send friends the code or invite link. Up to 8 players share a town and fight dungeons, boss rematches and Boss Mayhem together. Coins and bones are shared evenly, everyone rolls for their own boss drops, fallen players come back next wave, and bosses get tougher with more players.
- **Boss drops**: each boss has a 1 in 20 chance per kill to drop a piece of its named armour set or its special weapon:
  - Goblin King: Goblin Warlord set + Warlord's Cleaver
  - Lich Lord: Gravewoven set + Gravecaller Staff
  - Drake Lord: Drakescale set + Dragonbreath Longbow
- **Boss slayer tasks**: Sir Aldric offers boss tasks at Slayer 8, 10, 15, 18 and 25.
- **House storage**: build a storage chest (20 slots), then upgrade it to a Large chest (40) and a Treasure vault (80) at the land agent.
- **Makeovers**: Madame Fenwick lets you change body type, skin tone, hair style and colour, outfit colours and your name. The first makeover is free; after that each one costs 1,000 coins.

## Testing

You need Node.js 18 or newer. Once: `npm install`, then `npx playwright install chromium webkit`. Then run `npm test` to play through the main systems in a headless browser, and `npm run test:sync` to check Chromium and WebKit (Safari) compute exactly the same online game.

## Working on it together

Make a branch for your change, commit to it, and open a pull request into `main`. The game's code is in `src/` (see `src/README.md`), with the villagers in `npcs/` and the bosses in `bosses/`. If you each work in different files you won't clash. After a pull, run `npm run build` so `index.html` matches. `CLAUDE.md` has the full notes for working on the game with Claude Code, including how releases reach the arcade.
