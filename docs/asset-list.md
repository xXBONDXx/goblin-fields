# Goblin Fields: every asset, by category

it2 asked (2026-12-20, #development) for a list of every asset to redo, in categories to work on one at a time. Every picture in the game is drawn by code (no image files): each category below says where it lives, and has a sheet in `docs/asset-sheets/` made with the game's own drawing.

Tick a category off here when it has been redone. "Redone" (it2, 2026-12-20) = made in Godot (`tools/godot-models`), with more detail where needed, packed into the page as 3D models (`src/3d/models.js`), with a low-poly copy of each.

## 1. Trees (16)

- [x] redone (2026-12-20): all 16 in Godot (`tools/godot-models/trees.gd`), high detail only for now (it2); about 610 KB in the page
- Sheet: `docs/asset-sheets/trees.png`
- Code: `TREE3` in `src/3d/trees.js`
- What: oak, pine, acacia, willow, maple, yew, magic, silver, glowing blue, elder, palm, elven yew, dark oak, spine, cactus, dead tree

## 2. Ground props (16)

- [x] redone (2026-12-20): all 20 (with the clutter) in Godot (`tools/godot-models/props.gd`), with colour slots for each spot's colours; about 96 KB
- Sheet: `docs/asset-sheets/ground-props.png`
- Code: `PRM` in `src/town/town.js`, `CLM` in `src/world/clutter.js`
- What: rock, flower, shroom, fern, grass, bush, reed, stump, log, mound, bones, pil, tomb, srock, crys, obl; clutter: tuft, ice, slab, shell

## 3. Town and camp scenery (73)

- [x] redone (2026-12-20): 27 remade by hand in Godot (`tools/godot-models/scenery.gd`); the other 45 (work stations, stalls, carts, your house, forge, keep, fountain, obelisks, elven houses) refined in Godot from the game's own shapes (`tools/export-faces.mjs` + `refine.gd`: finer faces, grain, baked ambient occlusion). Any of those can still be remade by hand. About 1 MB
- Sheet: `docs/asset-sheets/scenery.png`
- Code: `T3M` in `src/3d/town.js`
- What: bh, tower, barrel, crate, crates, sack, bench, lamp, bush, stump, sign, sign3, elfh, elfl, fount, stall, stallG, anvil, amph, cyp, eob, tps, tent, mstand, cart2, block, logs, rock, keep, stallX, cart, hall, hall2, hallf, hallend, dyev, dyevB, dyevR, wbask, skein, bolts, tbl, staves, qbarrel, jars, planter, spin, loom, wbench, sew, fletch, gem, jewel, wood, potter, kiln, obelisk, obl, forge, heap, ore, csack, fanvil, trough, rack, shield, mstall, fgrind, brazier, dryrack, cauldron, distill, phbarrel

## 4. Palisade, garrison and city pieces (9)

- [x] redone (2026-12-21): modelled in Godot (`tools/godot-models/city_pieces.gd`), same footprint and height; `palV` is `palH` turned by the game. About 0.25 MB in the page
- Sheet: `docs/asset-sheets/camp-and-city.png`
- Code: `CM3` in `src/world/trader.js`
- What: palH, palV, tower, tent, dummy, flag, rack, well, gpost

## 5. Shop and inn furniture (41)

- [x] redone (2026-12-21): modelled in Godot (`tools/godot-models/furniture.gd`, `smelters.gd`), same footprint and height; also the auctioneer's counter (`cntU`) and the world's bank chests (`CHEST3`). The shops' counters are one counter with each shop's goods on it; `bench` and the anvil itself are list 3's. About 1.1 MB in the page
- Sheet: `docs/asset-sheets/shop-furniture.png`
- Code: `IBM` in `src/3d/buildings.js`
- What: cnt, cntW, cntA, cntB, grind, bsw, crateX, anvil, rackR, mann, mannS, mannB, mannD, mannC, shStand, chest, chestO, coins, bags, plant, bench, cntS, cntG, cntF, cntL, cntV, cntI, tbl, appl, crateF, chairF, dress, globe, scrolls, herbp, potV, smf_cold, smf_sun, smf_crucible, smf_bell, smf_moon

## 6. Animals (8)

- [x] redone (2026-12-21): all 8 sculpted in Godot (`tools/godot-models/animals.gd`), as body, head, front leg, hind leg and tail; where the parts go is `ANG` in `src/3d/models.js`. About 0.3 MB in the page. Recoloured copies (elder wolf, jungle stalker ...) belong to list 8, the skill pets keep their own shapes
- Sheet: `docs/asset-sheets/animals.png`
- Code: `ANI3` in `src/3d/animals-and-pets.js`
- What: Rabbit, Fox, Deer, Boar, Wolf, Bear, Lion, Rhino

## 7. Villagers (112)

- [ ] redone
- Sheet: `docs/asset-sheets/villagers.png`
- Code: `npcs/*.js` (looks), drawn by `hum3`
- What: every villager in `npcs/`; their 141 accessories are in `ACC` / `WARD` (`src/3d/wardrobe.js`): wide hat, top hat, cap, sou'wester, headband, wizard hat, crown, bandana, flower, glasses, eyepatch, moustache, soot, flour, apron, scarf, necklace, tool belt, satchel, lantern, book, mug, straw hat, hood, pointed hood, coif, flat cap, feathered cap, jester hat, hennin, circlet, tiara, kettle helm, nasal helm, horned helm, mail coif, fur hat, nightcap, baker's hat, miner's helmet, tricorn, witch hat, kerchief, feather plume, flower crown, earrings, monk cowl, nun's veil, wimple, mitre, cardinal hat, skullcap, kippah, turban, headscarf, pilgrim hat, antler crown, halo, sun disc, holy symbol, cross pendant, prayer beads, stole, rope belt, templar tabard, prayer shawl, tabard, heraldic tabard, vest, bodice, fur mantle, ermine collar, ruff, collar, sash, shawl, smock, skirt, kilt, gambeson, chainmail, breastplate, pauldrons, leather apron, butcher's apron, half apron, braces, buttons, patches, belt pouch, coin purse, keyring, bandolier, long scarf, quiver, backpack, sword on back, shield on back, lute, firewood, sack, fishing net, hunting horn, scabbard, spectacles, monocle, freckles, scar, war paint, tattoo, beauty mark, nose ring, face veil, bandit mask, plague mask, eye mask, bucket, egg basket, chicken, wheat sheaf, milk pail, apple basket, piglet, carrots, scales, ledger, quill, scroll, coin bag, bread loaf, cheese wheel, fish, potion, goblet, tray of mugs, key, candle, hand bell, flowers, scripture, censer

## 8. Wild monsters (overworld regions) (113)

- [ ] redone
- Sheet: `docs/asset-sheets/wild-monsters.png`
- Code: `CAVE3` in `src/3d/animals-and-pets.js`
- What: Tree ent (lvl 30), Vampire, Ghoul (lvl 80), Werewolf, Wraith (lvl 80), Cave troll (lvl 80), Bat, Goblin (lvl 5), Goblin archer (lvl 10), Goblin ravager (lvl 20), Goblin warrior (lvl 10), Goblin raider (lvl 20), Orc (lvl 20), Orc archer (lvl 20), Orc warlord (lvl 45), Skeleton guard (lvl 18), Skeleton archer (lvl 22), Stone golem (lvl 28), The Forgotten King (lvl 35), Elder wolf (lvl 28), Treant (lvl 35), Dark elf archer (lvl 38), The Elder Treant (lvl 45), Ice wolf (lvl 38), Frost troll (lvl 45), Yeti (lvl 50), The Frost Troll King (lvl 55), Goblin brute (lvl 30), Werewolf (lvl 32), Will-o'-wisp (lvl 36), Lake serpent (lvl 42), The Moonshadow Wraith (lvl 50), Bog zombie (lvl 36), Swamp lurker (lvl 42), Giant leech (lvl 47), The Bog Hag (lvl 55), Elf ranger (lvl 48), Elf mage (lvl 52), Grove guardian (lvl 58), The Elven Warden (lvl 65), Giant scorpion (lvl 52), Mummy (lvl 58), Sand priest (lvl 62), The Sand Pharaoh (lvl 70), Fire imp (lvl 62), Magma golem (lvl 68), Fire drake (lvl 72), The Ember Drake (lvl 80), Pirate (lvl 72), Pirate gunner (lvl 76), Sea witch (lvl 80), Frost giant (lvl 88), Mountain troll (lvl 92), Ice wraith (lvl 95), The Frost Wyrm (lvl 99), Captain Blackbrine (lvl 88), Bandit (lvl 8), Bandit archer (lvl 12), Scarecrow (lvl 16), Mad bull (lvl 20), Varro the Brigand (lvl 28), Reef crab (lvl 40), Deep one (lvl 44), Siren (lvl 48), The Tide Queen (lvl 58), Drowned knight (lvl 56), Drowned archer (lvl 60), Coral golem (lvl 66), The Drowned Admiral (lvl 72), Lizardman (lvl 60), Jungle stalker (lvl 64), Lizard shaman (lvl 68), The Emerald Serpent (lvl 78), Ash wolf (lvl 66), Charred treant (lvl 74), Cinder sprite (lvl 70), The Cinder Ent (lvl 84), Harpy (lvl 76), Gargoyle (lvl 82), Ash wraith (lvl 86), The Gargoyle Lord (lvl 92), Storm imp (lvl 80), Sea giant (lvl 88), Thunder caller (lvl 92), The Storm Lord (lvl 97), Gale wolf (lvl 86), Frost harpy (lvl 90), Ice walrus (lvl 94), The Gale Wyrm (lvl 99), Redtide pirate (lvl 64), Redtide gunner (lvl 66), Captain Redtide (lvl 78), The Hollow Captain (lvl 210), The Goblin That Was (lvl 220), The Pale Reaper (lvl 228), The King Without a Name (lvl 235), Warlord of Ash (lvl 245), The Rootless (lvl 245), The Drowned Moon (lvl 250), The Frozen Scream (lvl 255), Mother Rot (lvl 255), The Empty Queen (lvl 258), The Withered Warden (lvl 265), The Sunless Pharaoh (lvl 270), The Admiral's Ghost (lvl 272), The Hollow Serpent (lvl 278), The Burnt Drake (lvl 280), The Cinder Widow (lvl 284), Captain No-One (lvl 288), The Faceless (lvl 292), The Silent Storm (lvl 297), The Last Wyrm (lvl 299), The Gale Unbound (lvl 299)

## 9. Dungeon monsters and bosses (50)

- [x] redone (2026-12-20): all 50 sculpted in Godot (`tools/godot-models/monsters.gd` with `sculpt.gd`), each as parts the game moves at the joints (`mpt` in `src/3d/models.js`); about 3.4 MB. Without a graphics card, or with Detail: Low, the old shapes. The bows are still the game's own (list 13)
- Sheet: `docs/asset-sheets/dungeon-monsters.png`
- Code: `MON3` in `src/3d/player-and-monsters.js`
- What: goblin, archer, wizard, giant, gking, zombie, bonearcher, necro, golem, imp, ember, frostling, icearcher, frostmage, spiderling, webshooter, broodwitch, merfolk, harpooner, seawitch, mummy, scorpio, sandpriest, shade, nightbow, voidcaller, stormimp, skyarcher, thunderer, drakeling, firebow, flamecaller, colossus, brute, yeti, giantspider, crabking, sphinx, darkhound, rocgiant, wyvern, lich, drake, frostq, webq, serpent, pharaoh, dknight, stormg, dragon

## 10. Spire, Deepforge, Vault, Hollow Throne and Hoard monsters (103)

- [x] redone (2026-12-20): the 75 foes and 26 bosses, sculpted in Godot (`tools/godot-models/towers.gd`). Each dungeon has one melee, ranged and magic figure, made once in key colours and given each floor's colours, crest and weapon in the page (`MREC` in `src/3d/models.js`); every boss is its own model. About 3.8 MB. The bows are still the game's own (list 13)
- Sheet: `docs/asset-sheets/tower-and-vault-monsters.png`
- Code: `MON3` (ids sp*, df*, sv*, ht*, hd*)
- What: 5 floors x (melee, ranged, magic foe + boss) for each of the 5 dungeons, plus spiderling and sphinx

## 11. Item icons (715)

- [ ] in progress (2026-12-22, it2: 1a 2a 3a 4a): skilling tools. Done: the 8 axes and 8 pickaxes in Godot (`tools/godot-models/tool_models.gd`; bronze to rune one shape with the metal as slot 1, the 3 uniques each their own), held in hand (`wpn3`) and as bag and shop pictures (`toolIco`); about 0.1 MB. Then (same day) the 4 fishing rods, the smithing hammer, chisel, needle and every job tool villagers hold (saw, hoe, rake, shovel, sickle, scythe, pitchfork, broom, ladle, tongs, torch, cleaver), with the villager files' colours as slots 1 (head) and 2 (handle); bag pictures for the chisel and needle (the rods keep their flat ones, which read better that small)
- [ ] redone
- Sheet: `docs/asset-sheets/item-icons.png`
- Code: `drawIcon` in `src/draw/item-icons.js`
- What: **Weapons** (91); **Armour** (165); **Food, fish and other goods** (37); **Other** (335); **Potions** (36); **Artifacts and jewellery** (39); **Tools** (4); **Summoning** (8)

## Not on a sheet (drawn where they stand)

These are built in place rather than as one model each, so they have no sheet yet. I can make sheets for any of them when we get there.

12. **Buildings** - [x] redone (2026-12-21) with a building kit modelled in Godot (`tools/godot-models/building_kit.gd`: 10 roof and wall surfaces, 11 pieces such as windows, doors, lanterns and chimney tops), laid over every building in its own colours by `src/3d/building-kit.js`; about 0.1 MB in the page. (Not yet: the treetops' decks, trunks and stairs; the carved story and houses' insides in the dwarven halls): your house, Brom's, Elda's, the bank, the small shops and the inns (`IB`, `src/3d/buildings.js`), city houses (`CHSE`), elven tree houses (`ELV`) and treetop decks, Redmesa's 8 house designs (`RMHS`), Dawnwatch Keep, the castle, the Silverbough Spire tower, the dungeon doors
13. **The player and their gear on the body**: the hero (`src/draw/hero-flat.js`, `hum3`), armour and weapons as worn (55 armour sets in `ARMS`, every weapon look in `WPK`)
14. **Ground and world** - [x] redone (2026-12-21): 14 repeating ground patches modelled in Godot (`tools/godot-models/ground.gd`), laid over the land's own colours by `src/world/ground-art.js`; the old areas, the city's streets, the mines' floors and the dungeons' courtyards go through the same; rocks, pines and texture on the mountains; the big world map with little trees and mountains. About 0.5 MB in the page. (Not yet: the waterfall and moving water: list 17): grass, roads, cobbles, water, lava, ice, marsh, the hills and the world map (`src/world/*`, painted tiles)
15. **Dungeon floors and arenas** - [x] redone (2026-12-21): the 10 dungeons, Boss Mayhem, the old keep's maze and all 25 floors of the dungeons with floors, modelled in Godot (`tools/godot-models/arenas.gd`: 31 floor pieces, 36 walls and props) and put together, with their light, by `src/3d/arena-floors.js`; about 0.7 MB in the page. (Not yet: the moving things on the floor, such as hot plates, light beams and the Hoard's gold piles: list 17): 25 floors (`ARN3S`, `spBg`, `src/draw/floors.js`)
16. **Realm creatures and bosses**: the grey Forgotten Realm copies (they share the overworld models) and its 21 bosses (`CAVE3.rb*`)
17. **Effects** - [x] redone (2026-12-21): 40 models from Godot (`tools/godot-models/effects.gd`: arrows, bolts, orbs, skulls, fires, gold, spikes, the realm bosses' things) and the light round them (`src/3d/effects.js`): trails, sparks, dust, shock rings, warnings, breath, hot plates, beams, storms, shields, moving water, foam, lava and the waterfall. About 0.25 MB in the page: shots, spells, special attacks, particles, hit numbers (`src/3d/shots.js`, `src/core/particles.js`)
18. **The UI**: side panel, shop screens, buttons, the book, the map (`src/ui/*`)
