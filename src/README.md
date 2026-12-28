# The game's code

The game is one page, but its code lives in these files. `npm run build` joins them (and the files in `npcs/`, `bosses/` and
`accessories/`) into `index.html`, the page you play and release.

- **Change something:** edit the file here, then `npm run build`, then `npm test`. Never edit `index.html` by hand.
- **Find something:** search all of `src/` for its name or for a section heading (`===== inventory`).
- **Add a file:** make it in one of these folders and add its line to the list in `src/game.html`. The build stops if a file
  is missing from the list, or listed but not there.
- **The order in that list matters.** The files are joined into one script, so they all share the same names. A `const` or `let`
  can only be used while the page loads by files further down the list. Functions can call each other from anywhere.
- **Two things can't have the same name,** even in different files: a second `function` with the same name silently replaces the first.
- **Working at the same time:** two people can now change the game without clashing, as long as they're in different files.
  `index.html` can still clash when you pull: don't fix it by hand, run `npm run build` again.

`src/game.html` is the page itself (canvas, styles) and the list. `src/world-terrain.js` is made by `tools/worldmap/make.mjs`.

In the order they're joined:

| File | What's in it |
| --- | --- |
| `core/setup.js` | canvas, sizes, global state |
| `data/items.js` | weapons, armour, food, artifacts, capes, boss drops |
| `data/spire-items.js` | the Silverbough Spire's uniques |
| `data/deepforge-items.js` | the Deepforge's uniques, monsters and grounds |
| `data/sunvault-items.js` | the Sunspire Vault's uniques and grounds |
| `data/realm-items.js` | the realm bosses' weapons and the three Forgotten sets |
| `data/forgotten-one-items.js` | what the Forgotten One drops: six broken things, and the whole gear they will become |
| `data/ores-bb.js` | the regions' ores, bars (each smelted only at its region's smelter, `sm`) and the sword and plate set of each metal (`ORG`) |
| `data/extra-weapons.js` | the four newer crafted weapons (`XWEP`, ids in `XWI`), their monster drops (`XDROP`, `xDrop`), and `CRAFTW`: every crafted weapon, with one stat-gem slot |
| `data/weapon-kinds.js` | the kinds of weapon in each metal: rapiers, falchions, spears, battleaxes, crossbows, wands, tomes, orbs, scythe staffs, sceptres, longbows, shortbows, throwing knives (`WKN`, ids in `WTI`), their uniques (`VSR`, `WUQ`), what only they do (`mFan`, `mSweep`, `farK`), their icons (`wtIcon`) |
| `data/high-gear.js` | ranged and magic gear for levels 74 to 90 (`HGR`): a bow, a staff, a drakeskin and a robe set for each of the four top metals, and their recipes |
| `data/farm-items.js` | crops and their seeds (`CROP`), and the meals cooked from several things (`MEALR`) |
| `data/guild-data.js` | the eight guilds (`GDL`): where their grounds are, their benches, trees, rocks, pond, herbs and trap posts, and what is solid there |
| `data/travel-data.js` | where the giant eagles' roosts (`EGL`) and the mine carts (`MCT`) are |
| `data/hollow-items.js` | the Hollow Throne's uniques, the Riftstone and the grounds |
| `data/hoard-items.js` | the Sunken Hoard's treasures, its cursed doubloon and the shape of its grounds |
| `data/sid-cousins.js` | Shifty Sid's three cousins in other towns and the artifacts only they sell (`dl`), the skilling-XP kind `sx` |
| `data/prayer-summoning-looks.js` | prayers, spirit followers, skin and hair choices |
| `data/monsters-dungeons.js` | monster types, the dungeons, slayer tasks |
| `save/save.js` | the save object G: new, fixed up, saved |
| `save/characters.js` | the character list and cloud saves |
| `save/move-character.js` | Move and Load a character on the title screen: a file to carry a character to another web address |
| `save/doorway.js` | on the arcade's address: sends players to it2's server (`DOORTO`) with copies of their characters; at the server: takes them in. Does nothing at any other address |
| `save/account.js` | on it2's server only: the log-in window, and characters joining or leaving this browser with an account (the server's `accounts.js`, `saves.js` and `kit.js` do the rest) |
| `core/sound.js` | music and sound effects |
| `core/particles.js` | particles, fireworks, delayed actions |
| `core/helpers.js` | levels and XP, messages, loot boxes, golden gear |
| `player/dev-fly.js` | dev mode's flying and far zoom |
| `player/inventory.js` | item names and prices, buying, using, eating, selling |
| `player/bank.js` | the storage screen's tabs and Sort, and bank notes (`N:` items) |
| `ui/skill-board.js` | XP past level 100 and the leaderboard's Skills page |
| `player/belt.js` | the utility belt: potion slots (keys 5-0) and tools; `bagT()` = your bag and the belt's tools |
| `player/shop-stock.js` | prices that move with the merchants' stock (`G.mkp`): selling lowers them, buying raises them, play time brings them back |
| `combat/fight.js` | the fight: kits, orders, starting a run |
| `combat/keep.js` | the old keep's maze |
| `combat/arena-shapes.js` | the shapes of Captain Garrick's dungeons, Boss Mayhem and every floor of the dungeons with floors (`ARS`: a line for each; `arF` > 0 is floor), what keeps everyone and every shot inside them, and their walls |
| `combat/waves-and-hits.js` | waves, bosses, damage, drops, shots, the fight's step |
| `player/walking.js` | click-to-walk, smooth online movement, steering |
| `combat/rewards.js` | the solo fight loop, winning, Mayhem rewards |
| `draw/floors.js` | dungeon floors |
| `draw/bosses-flat.js` | the flat pictures of bosses and monsters |
| `draw/hero-flat.js` | the flat picture of the player, follower pictures |
| `3d/engine.js` | the 3D camera, shapes and picture store |
| `3d/joints.js` | elbows, knees and waist: the poses (`S.J`) and each tool's move (`TLM`) |
| `3d/weapon-moves.js` | each weapon's move (`WPMV`), timed from its cooldown (`wpU`, `wpM`), and the drawn bow |
| `3d/gem-looks.js` | how each gem changes the weapon it's set in (`GEMFX`: one for every kind in `GMK`; a new gem needs one) |
| `3d/people.js` | the builder for every two-legged figure |
| `3d/building-kit.js` | the building kit: Godot-made roof and wall surfaces, windows, doors and so on (`kp`, `kPiece`) laid over the plain buildings by colour (`kSkin`, `kSty`); plain when detail is low (`KHI`). Its models have `o`, which turns on real depth in `bake3` |
| `3d/models.js` | the Godot models (`tools/godot-models`, packed from `assets/models` by `tools/models.mjs` into `MDLS`), read back as faces by `mdl`; `_lo` = low-poly copies (`mLo`) |
| `3d/arena-floors.js` | the dungeons' floors (`ARFL`: a line for each, `flMake` paints it from Godot models seen from above, with its light), walls (`wall3`, `ARW`) and props (`arP`); the old painted floors (`BGS`, `spBg`) are for low detail |
| `3d/effects.js` | what flies, burns, bursts and flows: a look for every shot (`FXV` weapons, `FXN` plain ones, `FXE` monsters), models (`fxP`), glows, sparks and dust, fires, hot plates, beams, shields, moving water (`fxWater`) and the waterfall. It replaces the older drawing only with high detail. **A new weapon shot (`vk`) needs an `FXV` line** (smoke test) |
| `3d/player-and-monsters.js` | the player and monster models |
| `3d/arenas.js` | the dungeon arenas' walls and props |
| `3d/town.js` | the town's 3D models, forge, workshop, Dark Oak Forest |
| `3d/buildings.js` | buildings you walk into |
| `3d/villagers.js` | villagers, and where the npcs/ and bosses/ files go in |
| `3d/wardrobe.js` | accessories for villagers |
| `3d/animals-and-pets.js` | the hunted animals and skill pets, the mine's way down |
| `3d/trees.js` | trees you can chop |
| `3d/keep.js` | the keep in 3D |
| `3d/monsters-drawing.js` | drawing monsters, claw swipes |
| `3d/shots.js` | shots, dropped coins and food, boss specials, and drawing the whole fight (drawGame) |
| `ui/hud.js` | boss taunts, the boss arrow, HP and prayer orbs |
| `draw/material-icons.js` | `MATI`: a picture for each material you gather or monsters drop (relics, scarabs, storm glass...) |
| `draw/item-icons.js` | a picture for every item |
| `draw/artifact-icons.js` | the artifacts' pictures, one each (`ARTI`, by name) |
| `ui/news.js` | Options > What's new: the newest entries of `CHANGELOG.md`, put in by the build |
| `ui/side-panel.js` | combat style buttons, tabs, options, tooltips |
| `ui/shops.js` | the shop screens |
| `town/house.js` | your house, build mode, storage chest |
| `town/town.js` | the NPC list and the town square's picture |
| `town/bank-square.js` | the bank square and Banker Ben |
| `town/villager-jobs.js` | jobs villagers do |
| `town/north-road-and-talking.js` | the north road, how villagers walk and talk, coming back to town (toTown) |
| `town/lakeside-and-gates.js` | lakeside, port, the ways between areas |
| `world/land.js` | the world's land, coast, rivers, regions, roads |
| `world/treetops.js` | the elven town up in the trees: its decks, bridges and stairs, where you can walk up there, and how it's drawn |
| `world/city.js` | the city's walls, houses and gardens |
| `world/redmesa.js` | Redmesa, the sand people's town: its hill, houses, kasbah, walls, market and ground |
| `world/abbey.js` | Moonshadow Abbey: the grand church (inside and out), its convent, gardens, walls and ground |
| `world/chapel.js` | the dwarven Chapel of the First Forge near Hammerhold, and the harder blessing's quest |
| `combat/new-summons.js` | the new summons with their own levels and points (elementals, undead, beasts), Elowen's quests for them, their page in the Summ tab, their looks |
| `world/blessing.js` | the prayer blessing: Elowen's quest (reliquary, holy flame, three shrines) and prayers outside dungeons |
| `world/places-bb.js` | places added to it2's map's list (WPLACE): the Forgotten's ruins, and later ones |
| `world/settlements.js` | villages, forts and outposts |
| `world/hoard-grounds.js` | finds the Sunken Hoard's sea cave by Redtide Stronghold at load |
| `world/carriages-and-bridges.js` | carriages, boats and bridges |
| `world/ground-art.js` | the ground in detail: kinds of ground (`GD`), their Godot patches (`GDP`), the painter (`grPaint`) for tiles, old areas (`grArea`) and the world map (`grMap`); low detail keeps the plain ground |
| `world/ground.js` | the ground's colours, wild trees, the world map's picture |
| `world/hills.js` | the hills you can walk up: where they are, how high, and how they're drawn |
| `world/clutter.js` | rocks, grass, flowers, leaves and so on, for each kind of land |
| `world/rivers.js` | wading through marsh, and the waterfall |
| `world/mountains.js` | the mountains in 3D |
| `world/draw-world.js` | the world in 3D, day and night |
| `world/trader.js` | the wandering trader |
| `world/stable.js` | the stable outside the east gate: Hollis's saddle quest, buying a horse, riding (the whistle key, `p.rd`) |
| `town/masters.js` | the skill masters' buildings' looks (IBS, IBDEC, IBM; the buildings are sm lines in 3d/buildings.js), stations moved out of the workshop (wstDraw, wstBlk) and Old Marlo's cooking range (RANGE), Aurelia's house, Marcus's open-fronted smithy (smithy3, its hearth FORGE2, walls SMTH / smBlk) |
| `world/wildlife.js` | show-only wildlife round you in the wild (rabbits, squirrels, foxes, deer that bolt) and flocks of birds |
| `world/travellers.js` | people walking the roads and the city streets (show only): kinds and what they say `TVR`, `tvStep`, `tvDraw` |
| `world/world-events.js` | world events (WEV, shared online): goblin raid, fallen star, treasure ship, golden stag, gold rush, blood moon; their sites, sleeping creatures, banner and map marker |
| `world/more-events.js` | the other eighteen world events: their entries, creatures, looks, prizes, the festival's finery and the smugglers' goods |
| `world/festival.js` | the elven festival: its archery, lantern hunt and foot race, tickets, prizes, songs (30 minute buffs) and the stall's screen |
| `world/quest-lines.js` | quest lines: jobs of several steps from villagers (`qlAdd`), their screen, marks and Quests tab entries; the belt's quest |
| `world/quest-stories.js` | three villagers' stories: Harrow's hidden smithy, the blight at Fernford, the bell at Gullhaven |
| `world/skill-quests.js` | the 20 hard gathering quests (four skills x five lands) that give the Worldwalker parts |
| `ui/map.js` | the minimap and the world map |
| `world/trails-and-walking.js` | the trails, and where you can stand |
| `world/scenery.js` | lakeside and trail scenery |
| `world/hunting.js` | hunting grounds: animals, monsters, traps |
| `world/animals-and-weather.js` | the sheep pen, animals' pictures, fog and wind |
| `world/inns-and-teleport-stones.js` | the inns and the teleport stones |
| `world/graves.js` | your gravestone when you fall in the world, the gravediggers, and the chest inside a dungeon's door |
| `world/cartographers.js` | the fog on the big map (lands you haven't mapped or walked), and the cartographers' map jobs |
| `world/dwarf-halls.js` | the dwarven halls under the ground (Stonedeep, Hammerhold, Emberdelve and the Ashen Cliffs camp): zones, gates, walking, drawing |
| `world/fortress-grounds.js` | the Last Fortress's ground plan (by the Ember Volcano, only in the Forgotten Realm): what is solid |
| `world/vampire-grounds.js` | Castle Draymoor's ground plan in the Mire: what is solid, where no trees grow |
| `world/vampire-castle.js` | Castle Draymoor: its creatures, Count Vesper Draymoor, how it looks |
| `world/draw-hunting.js` | drawing the hunting grounds, and the regions' trees, rocks and herbs |
| `skills/woodcutting.js` | woodcutting |
| `skills/panning.js` | gold panning by rivers (Mining XP), pay dirt, gold nuggets and the cosmetics Dorrin trades for them (`PCOS`, worn as `look.ac`) |
| `world/caverns.js` | the shape of every cave (`cvF`: open floor or stone, worked out from what stands in it), walking along its walls, and its stones, torches and mushrooms |
| `data/gloam-data.js` | the Gloamdeep's ground plan (zone `DPZ`): its mouth in the Elder Woods, the pockets, the side rooms and their chests, its rocks |
| `world/gloamdeep.js` | the Gloamdeep's creatures, the Gloam Mother, and the rooms' treasure chests |
| `world/stone-hall.js` | the Stoneheart's hall (zone `SKZ`): the open doors in the west wall of the mine's level 1, what's solid in there, and its look |
| `skills/skill-bosses.js` | the Stoneheart (its hall, mine it) and the Iron Colossus (forge, hammer bars into it): shared bosses like the Tidemaw (`SKB`, order `sb`) and their pets |
| `skills/mining.js` | mining, lanterns, the mine's monsters |
| `town/quarry.js` | the quarry |
| `skills/smithing.js` | smelting and the anvil |
| `skills/crafting.js` | crafting, gathering, the benches |
| `skills/flax.js` | the flax fields out in the meadows (`flxCell`), and how every flax patch looks |
| `skills/farming.js` | the two farms (`FRM`): the farmers' beds, your own plots (`G.farm`), picking and planting, cooking meals (`mealCook`), how crops and meals look |
| `skills/guild.js` | the guilds: level 60, +10% XP, each master's quest for the bank chest (`GUQ`, `G.guq`), contracts (`G.gc`: rush, mixed, golden), the marks shop (`G.gm`, `GUM`), how they look |
| `world/marlo-boats.js` | Old Marlo's boats to the Sapphire Isles, the Tidewall Ruins and the Frostgale Isles (`MBT` in `data/travel-data.js`): where you land, the boat back |
| `world/travel.js` | giant eagles and mine carts: their quests (`EGQ`, `G.trv`), the menu, the fare, the keepers' screen, the models, and the short ride (`RIDE`) |
| `town/workshop-and-forge.js` | the workshop and the forge |
| `world/mines.js` | the mines in 3D |
| `skills/cooking-and-fishing.js` | fires, cooking, fishing, the port's scenery |
| `town/draw-villagers.js` | drawing villagers, opening their screens |
| `skills/pharmacology.js` | potions: cauldron, distiller, barrel |
| `skills/smelters.js` | the regions' smelters (`SMLT`: cold forge, sun kiln, moonlit furnace, bellows forge, lava crucible), each in a smithy of its own (a walk-in building in `IB`, id `sm<key>`; the elves' on deck 7 of the treetops), their models, and where the regions' ores are mined |
| `combat/spire.js` | the Silverbough Spire, and the list of dungeons with floors |
| `combat/deepforge.js` | the Deepforge: its hot floor, bosses, pictures and grounds |
| `combat/sunvault.js` | the Sunspire Vault: its mirrors, sunbeam, sandstorm, bosses, pictures and grounds |
| `combat/hollow.js` | the Hollow Throne: your echoes, the marks and wards, its bosses, pictures and grounds |
| `combat/hoard.js` | the Sunken Hoard: gold piles, greed, the cursed keepers, coin storms, pictures and grounds |
| `intro/training.js` | the first 10 minutes: the training yard with Halden Brightward (state `intro`, object `IN`) |
| `intro/last-stand.js` | the cutscene after it (Brightward burns, Halden falls) and his statue |
| `ui/guide.js` | Orial and the Beginner's Guide |
| `ui/fenwick-extras.js` | Madame Fenwick's armour dyes and trims (`G.look.ad` / `at`, `DYEC`, `TRIMC`, read by `heroSpec`) and pet looks (`G.pcos`, kit `pc`, `petClean`, `petDeco`) |
| `ui/encyclopedia.js` | the encyclopedia (key I, `ENC`): every item by kind (`devItems`), its tooltip, recipes it comes from and goes into (`encRec`: SMR, CRR, BARS, COOKR, PHR) and the bosses that drop it, with search |
| `combat/weekly.js` | the weekly challenge (mode `week`): made from the week's number (`wkDef`), twists (`WKTW`), monsters fitted to your level (`wkFit`), its score and pay (`G.wk`), its page at Captain Garrick |
| `combat/hard-mode.js` | hard mode (mode `hard`): how much every monster is lifted (`HARDS`, `mLift`, `mFight`), what it pays, `G.hcl` |
| `ui/completion.js` | the completion log (`CLV`): sections `CLSEC`, percentages, the Cape of Completion at 100% (`BCAPE[CLCAPE]`, `G.cdn`). A new system with something to finish gets a section or lines here |
| `ui/costume-shop.js` | the costume shop (everyone can look, opened by Odette Plume `npcs/costumier.js` at the bank square; buying is dev mode only, with pretend money; its web page is made by `tools/packs-page/make.mjs` into `site/packs`, so run that after any change here): costumes and the Supporter Pack (`CSH`, in `PCOS` marked `sh`; their looks `CSFIT` + the finery `CSLUX`, effects `csFx`), the star by your name (`look.su`), the glow round whoever bought a pack (`csGlow`, `csHalo`) |
| `ui/achievements.js` | achievements (the cup in the side panel, `ACHV`): the list `ACH`, read from what the save records; done ones in `G.ach` (`achStep`). Add one with a new key at any place; never reuse a key |
| `player/durability.js` | uniques wear down, fragments, repair |
| `player/gems.js` | enhanced gems |
| `skills/magma-behemoth.js` | the Magma Behemoth |
| `world/realm-bosses.js` | the Forgotten Realm's bosses: who, where, their attacks and what those put on the ground (`RZ`), their drops and looks |
| `3d/final-boss.js` | the final boss's look, his sword and his moves for all three styles and for summoning (`fbDraw`) |
| `3d/hollow-gear.js` | the Hollow Throne's armour as players wear it (`htWear`), its pictures in the bag (`htIcon`) and its weapons in the hand (`htWpn`) |
| `3d/oblivion.js` | the Forgotten One's armour as players wear it: one look per style (`obWear`), the full set's embers (`obFx`) and its pictures in the bag (`obIcon`) |
| `combat/forgotten-one.js` | the fight with him (mode `fone`): his three styles, his parts, his spirits, the burning cracks, and the hall |
| `world/fortress.js` | the Last Fortress in the Forgotten Realm: its door, what each realm boss tells you, its lava and how it looks |
| `world/realm.js` | the Forgotten Realm: its creatures, the portal, the causeways, falling there, the Ambassador's screen, and the grey |
| `ui/title-and-overlays.js` | title, making a character, death and win screens, and draw() |
| `online/online.js` | online co-op |
| `online/market.js` | the market: players sell to each other in an online world (the auction house by the bank, the board in the town square) |
| `online/server-market.js` | the same market where the server keeps it (it2's own server): listings stay up while the seller is away |
| `online/buy-orders.js` | buy orders at the auction house: search an item, set how many and what you pay, or sell to someone else's order |
| `ui/villager-maker.js` | the villager maker |
| `input/input.js` | mouse and keys |
| `input/right-click.js` | right-click anything E can use (`rcThings`: a line for each kind of thing; add one for every new `[E]`), and finding where to stand |
| `input/phones.js` | touch controls |
| `ui/welcome.js` | the welcome splash, and the game loop (loop) |

## Two builds

`npm run build` writes `index.html`, one page with everything in it (the arcade; it warns from 20 of the arcade's 25 MB). `npm run build:server` writes `dist/server/`
(not committed): the same page with the Godot models beside it in `models/`, for it2's server. Test that one with `GF_PAGE=dist/server/index.html node tests/smoke.js`.
