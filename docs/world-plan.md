# The new world (it2, 2026-12-13): plan and progress

it2's request (Discord #development, 2026-12-13): make the world match their full map picture
(`tools/worldmap/ref.png`), at a scale where walking from the north-east of the desert to the south-west of the
elves on the main continent takes about 10 minutes. Countries are highlighted on the full map. Towns, villages,
forts and keeps as drawn, each in its country's style, each with a teleporter like the house one. A carriage at
each town; a boat at each pier. Take your time; detail matters; show pictures, including close views of the towns.

it2's answers: **1a** trace the picture (coasts, lakes, rivers, mountains, forests, desert, islands where they are);
**2b** monsters and content everywhere, not only scenery; **3a** countries glow on the full map with their names,
and a "Now entering ..." sign at a border; **4a** every pier is a boat stop (sail anywhere for a fee);
**5a** for this one update, anyone standing in the wild is moved to the town (normally you log back in where you
left).

## Scale

The picture is 1448 x 1086 px. One picture pixel = **64 world px**, so the world is 92,672 x 69,504 px.
NE desert (1400, 170) to SW elves (60, 700) is about 1,440 picture px = 92,000 world px = 595 s at the base walking
speed of 155 px/s: about 10 minutes. The old town's cluster is about the size the picture draws it at this scale.

World coordinates keep the town square where it is (zone 0 at 0,0); everything else is placed by the picture.

## How it's built

- `tools/worldmap/`: dev tools (not in the game) that read `ref.png` plus a hand-written vector file
  (`tools/worldmap/world.mjs`: region outlines, country outlines, rivers, roads, places) and write
  `src/world-terrain.js`, a compact terrain grid (one cell per picture pixel) that the build packs into the page.
- In the game: the grid is decoded at load. Walking (part of the online world) reads it with + - * / only.
  The ground (`wcol`), the trees (made per 512 px bucket as you come near), the maps and the region names all read it.
- Areas (zones) keep their own drawings and sizes; their offsets (`WO`) move to their places on the picture.
  The roads between them follow the picture's roads.

## Phases (each ends with pictures in #development)

1. **The land**: grid from the picture, new bounds, coasts, lakes, rivers, mountains, forests, biomes; walking;
   trees per bucket; ground tiles; minimap and full map; every zone moved to its place; roads; GF_SIM up; saves
   in the wild moved to town once.
2. **Countries and travel**: country outlines and glow on the full map, border signs, carriages at every town,
   boats at every pier, a teleporter in every town.
3. **Towns, villages, forts, keeps**: each in its country's style (Humans, Elves, Sand People, Dwarves, the
   Forgotten), with villagers, a trader stop and a teleport stone.
4. **Content everywhere**: hunting areas, monsters, resources and bosses for the new regions (Cinderwood, Ashen
   Cliffs, Sunspire Ruins, Windmere Plains, Emerald Reach, the isles ...).

## Progress

- 2026-12-13: plan written; picture studied (land/water from colour works; biomes need hand outlines).
- 2026-12-13: phase 1 the land (f5cb92b); countries, border signs, saved spot (1e670d0); towns, forts, keeps with pads, carriages, boats (05ffa24).
- 2026-12-13: phase 4 (it2's 2b): hunting areas 35-42 for Windmere Plains, the Sapphire Isles, the Tidewall Ruins, the Emerald Reach,
  Cinderwood, the Ashen Cliffs, the Stormreach and Frostgale Isles (`NRG`: monsters, roaming boss, camp, stone, chest lock, rocks, trees, dig sites, fishing).
