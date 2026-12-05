# Changelog

What's new in Goblin Fields, newest first. Each entry links to the change on GitHub.

## 2026-12-05

### Online fixes
- Leaving an online game takes you back to your character list as it should, and your progress keeps saving. Before, it could leave you in the lobby with nothing being saved after that.
- Nobody can lock everyone out of a server by pretending to have a different version of the game. Only that one player is turned away.
- If everyone in a dungeon fight switches tabs or loses connection, the fight waits 12 seconds and then the team retreats to town (no rewards). Before, one away player could block every other fight on the server.
- A world copy from the host can no longer pull you out of a shop or your house into a fight.

### Boss pets
- Every boss and mini-boss can now drop a pet: a mini version of itself. It's very rare, and rarer in the harder dungeons.
- Take one pet along with you (the new Pet slot in the Gear tab). It follows you around town and the Lakeside and fights beside you in dungeons. It can't be hurt, and its hits give Summoning XP.
- Some pets give a small bonus: Mini Goblin King +5% coins, Mini bone colossus +5% max HP, Mini Lich Lord +0.3 prayer per second, Mini Drake Lord +5% damage. Mini hill giant and Mini magma brute have no bonus yet.
- Got a pet you already have? It goes to the new pet house in your home (the kennel by the left wall).

### The Lakeside
- A new path leads east out of town (follow the LAKE sign) to the Lakeside: a quiet lake with a wooden jetty, lily pads, reeds, jumping fish, ducks and plenty of trees. Walk back west to return to town.
- Online, everyone shares it: you see your teammates there too.
- There's nothing to do there yet. It's where new skills like Fishing will go.

### Characters and safer online play are on the arcade
- The characters and online changes listed under 2026-12-04 below are now in the live game.

### A longer grind
- Attack, Ranged, Magic, Hitpoints, Slayer and Summoning now take about 3 times as long to level. Prayer is unchanged.
- Coins come in about 3 times slower: coin drops, dungeon win bonuses and slayer task rewards are all a third of what they were.
- The better gear costs more: the level-10 weapons and armour cost twice as much, and the level-18 ones three times as much.
- Your current levels and coins stay as they are.
- Live on the arcade the same day.
- [bc8b1f3](https://github.com/xXBONDXx/goblin-fields/commit/bc8b1f3e921219b4ab35defc4e4a141bab5f8201)

## 2026-12-04

### Characters
- **Up to 3 characters.** The title screen now lists your characters with their level, style, coins and best wave. Press **Play** to go to town, or **Online** to take that character online.
- **Make a character** through Madame Fenwick's makeover screen: pick your look and name, then press Create character.
- **Delete** asks first, inside the game.
- Your progress so far becomes your first character automatically, so nothing is lost.
- On the Side Quest arcade, your characters will follow your account to any device you sign in on (once the arcade's cloud saves are switched on). Elsewhere they're saved in your browser, as before.
- The **Characters** button in town takes you back to the title screen. Leaving an online game does too.
- Sound on or off (M) is now one setting for all your characters.

### Safer, fairer online play
- **Fights are only for the players who want them.** Ask Captain Garrick and you lead a team: everyone in town sees a 10-second countdown and can press **Join them** (or J). Only the leader and the players who join go in; everyone else carries on in town, and nobody in a shop or their house is ever pulled in.
- **Pick your online name in the lobby**, for free. It starts as your character's name. If someone already has it, the lobby suggests another one you can change.
- Other players only ever see the name the server has checked. The name you choose at Madame Fenwick stays on your own screen.
- Nobody else's game can change your coins, items, levels or name, and a broken message from another player can't freeze your game.
- Coins, bones and rare-drop chances are shared only by players who are actually there (not ones whose tab is hidden), and bosses only get tougher for them.
- If everyone still standing in a fight has switched tabs or is reloading, the fight waits for them instead of being lost.
- After a reload you can move again straight away, instead of waiting about 15 seconds.
- Players on different versions of the game can't end up in the same world: the game tells you to reload instead.
- "Leave game" asks first, and you can now leave during a fight too. Late friends are told plainly that a private server can't be joined once it has started.
- In big Boss Mayhem fights, bosses stop calling more helpers while 40 or more enemies are on the field, so slower devices keep up.
- Joining Official 1 while a fight is on: you start in town and can go with the next team.

### Servers
- **Play online** now has a server list. Join **Official 1** at any time and leave whenever you like: no room codes needed. It shows how many players are on it.
- Joining while the others are in a fight? You wait as a ghost and come back with the team.
- Private servers for friends (a code or invite link) still work as before.

## 2026-12-03

### Online co-op
- Play with up to 8 friends: press **Play online** on the title screen, make a room and send the code or invite link.
- You share one town and see each other walking around. Ask Captain Garrick and the whole team goes into a dungeon, a boss rematch or Boss Mayhem together.
- Coins and bones are shared evenly, everyone rolls for their own boss drops, fallen players come back next wave if the team survives, and bosses get tougher with more players.
- Online play only appears on the Side Quest arcade once it's switched on there. Solo play is unchanged.
- [1926786](https://github.com/xXBONDXx/goblin-fields/commit/19267861ac66de032e464ccc51c0d4ae0bcc67fa)

### All of today's updates are on the arcade
- Summoning, Boss Mayhem, selling, the General store, the new sounds and effects, and the new look are now live at https://sidequestarcade.games/games/goblin-fields/.

### Livelier characters
- Your hero now walks properly, with legs and arms swinging (armour too), and breathes while standing still.
- Heroes, villagers and monsters have outlines and shading, so they stand out clearly from the ground.
- Dungeon floors have a new textured look.
- [4150894](https://github.com/xXBONDXx/goblin-fields/commit/415089437e0e69f95214e5a1c6cf5cecff93ee5e)

### A new look for menus and the side panel
- Every menu, shop and panel now uses dark wood with gold trim: bevelled buttons, sunken item slots, gilded health and prayer orbs, and framed shop screens.
- Nothing moved, so your buttons are all where you left them.
- [621c661](https://github.com/xXBONDXx/goblin-fields/commit/621c661de615e34efee3db4dda4618e1d9e12198)

### A brand-new town square
- The town has been rebuilt: cobbled streets, timber-framed shops with shingled roofs and lit windows, a stone dungeon keep with banners and torches, and a fountain at the centre.
- It feels lived in: flickering lanterns, smoking chimneys, splashing water, butterflies, flowers, barrels, benches, and villagers who breathe while they wait for you.
- Everything is where it was, so you'll still find every shopkeeper in the same spot.
- [046e08c](https://github.com/xXBONDXx/goblin-fields/commit/046e08c80b1387b5009c7729d6e84934ed574a6a)

### Sword swings, flashy specials and sound
- Melee attacks now swing the blade across the arc, with a slash trail, instead of flashing a white wedge.
- Special attacks look the part: melee spins a giant sword in a golden ring, ranged fires glowing pink arrows, and magic launches fireworks.
- The game has sound! Hits, swings, spells, coins, level-ups, rare drops and bosses all make noise. Press M to turn sound on or off.
- [987c63b](https://github.com/xXBONDXx/goblin-fields/commit/987c63b4af605b122be97ef1e24899ece41303c3)

### Selling and a new General store
- Each merchant now buys back what they sell: weapons at Smithy Brom, armour at Elda, food and potions at Olwen, artifacts at Shifty Sid. Click **Sell items** in their shop, then click what you want to sell.
- Merchants pay a third of the shop price. Free starter weapons can't be sold.
- Pip has opened a General store stall next to the town square. The shelves are empty for now.
- Shop messages no longer cover the shopkeeper's greeting.
- [be476fa](https://github.com/xXBONDXx/goblin-fields/commit/be476fa4c3e2be1bd715b654478e3cd2f5c4a741)

### New mode: Boss Mayhem
- Beat a boss, then ask Captain Garrick for Boss Mayhem: every boss you've beaten comes at you, one after another, and each one arrives sooner than the last.
- Tougher bosses are worth more points. Survive as long as you can and beat your best score.
- [a934f15](https://github.com/xXBONDXx/goblin-fields/commit/a934f1587d5aff61d857e8967df40379b6ad1be8)

### New skill: Summoning
- Spend prayer points to summon a spirit follower that fights beside you until it dies. Press 4, 5 or 6 in a fight, or click one in the new Summ tab.
- Spirit warrior at Summoning 1, Spirit archer at 15, Spirit mage at 30. You can have 2 followers at once at level 10, 3 at 25 and 4 at 40.
- Monsters attack whoever is closest, so followers can tank for you. Their hits train Summoning.
- [70e7c6b](https://github.com/xXBONDXx/goblin-fields/commit/70e7c6be329f52e803bed62014c6e37569db81e4)

## 2026-12-02

### Behind the scenes: new home for development
- Development of the game moved to Claude Code on the owner's PC, with the Goblin Dev Discord bot G helping out in #development. Every change is now posted in #change-log too.
- Added developer notes, a place to log notes from Discord, an automatic test that plays through the game's main systems, and this changelog.
- [f3867ed](https://github.com/xXBONDXx/goblin-fields/commit/f3867ed36af11ba4d71e26e3957e0dee05198aaf)

### Goblin Fields is on the Side Quest arcade
- You can now play the game at https://sidequestarcade.games/games/goblin-fields/ (marked as a playtest).

### The big update: inventory, prayer skill, boss drops, storage and makeovers
- **Always-visible combat styles:** click Melee, Ranged or Magic at the top of the side panel (or press 1 / 2 / 3).
- **New side panel tabs:** Stats, Inventory, Gear and Prayer.
- **28-slot inventory:** everything you buy goes into your bag. Click an item to wield, wear, eat or drink it. Food and prayer potions each take a slot. Right-click an item to sell it in a shop, store it at your chest, or drop it.
- **Hardcore start:** new characters begin with just 10 HP, so food and prayer matter from the first wave.
- **Prayer is now a skill:** pick up bones to train it (big bones from bosses and mini-bosses give more). Six prayers to unlock: Protect, Swift Feet, Rapid Heal, Battle Focus, Iron Skin and Wrath.
- **Rare boss drops:** each boss has a 1 in 20 chance to drop a piece of its named armour set or its special weapon (Goblin King: Goblin Warlord set and Warlord's Cleaver; Lich Lord: Gravewoven set and Gravecaller Staff; Drake Lord: Drakescale set and Dragonbreath Longbow). If your bag is full, Captain Garrick holds the drop for you.
- **Boss rematches:** once you've cleared a dungeon, Captain Garrick can send you straight to its boss.
- **Boss slayer tasks:** Sir Aldric hands out boss tasks at Slayer levels 8, 10, 15, 18 and 25.
- **House storage chest:** build one at Barnaby Deeds once you own the house, then upgrade it from 20 slots to 40 and then 80.
- **Makeovers:** Madame Fenwick can change your body type, skin tone, hair style and colour, outfit colours and name. Your first makeover is free; after that it's 1,000 coins.
- **Your old save carries over:** weapons, armour and artifacts you owned are moved into your inventory.
- [5262231](https://github.com/xXBONDXx/goblin-fields/commit/5262231bbcea8547348371020db5774510fcec1c)

### First version
- Goblin Fields: Wave Survival, a top-down wave survival game: fight 10 waves and a boss in three dungeons (Goblin Fields, Haunted Crypt, Ashen Forge), use the melee / ranged / magic combat triangle, level up your skills, buy weapon and armour upgrades in town, take slayer tasks, collect artifacts, and buy and decorate a house.
- [f72d8c1](https://github.com/xXBONDXx/goblin-fields/commit/f72d8c14b30729088fa36e6702bc7156b3ecee2d)
