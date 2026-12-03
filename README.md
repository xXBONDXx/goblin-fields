# Goblin Fields: Wave Survival

A browser game in a single HTML file. Open `index.html` in any modern browser to play. Progress saves in your browser automatically. Saves from the older version carry over: your weapons, armour and artifacts are moved into your inventory.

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
| Right-click an inventory item | More options: sell (in shops), store (at your chest), drop |

## Features

- **Side panel**: the combat style buttons are always visible. Below them are tabs for Stats, Inventory, Gear and Prayer.
- **Inventory**: 28 slots in rows of 4. Weapons, armour and artifacts you buy go here, and you click them to wield or wear them. Food and prayer potions take one slot each.
- **Hardcore start**: new characters start with 10 HP. HP grows as Hitpoints levels up.
- **Prayer skill**: picking up bones gives Prayer XP (big bones from bosses give more). New prayers unlock at levels 1, 5, 10, 20, 30 and 40.
- **Boss rematches**: once you clear a dungeon, Captain Garrick can send you straight to its boss.
- **Boss drops**: each boss has a 1 in 20 chance per kill to drop a piece of its named armour set or its special weapon:
  - Goblin King: Goblin Warlord set + Warlord's Cleaver
  - Lich Lord: Gravewoven set + Gravecaller Staff
  - Drake Lord: Drakescale set + Dragonbreath Longbow
- **Boss slayer tasks**: Sir Aldric offers boss tasks at Slayer 8, 10, 15, 18 and 25.
- **House storage**: build a storage chest (20 slots), then upgrade it to a Large chest (40) and a Treasure vault (80) at the land agent.
- **Makeovers**: Madame Fenwick lets you change body type, skin tone, hair style and colour, outfit colours and your name. The first makeover is free; after that each one costs 1,000 coins.

## Working on it together

Make a branch for your change, commit to it, and open a pull request into `main`. The whole game is one file, so you'll get fewer merge conflicts if you each work on different features at the same time.
