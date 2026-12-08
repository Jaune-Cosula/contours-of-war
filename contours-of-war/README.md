# Contours of War — 0.2 Real Terrain

Start with `python3 -m http.server 8000` in this directory, then open http://localhost:8000. No npm or API key needed. The MML battlefield is the default. Choose Fictional battlefield to start a new synthetic exercise; switching maps restarts the exercise, so save first. Each map has a separate local save slot.

## Controls
Tab / Shift+Tab selects and centers next/previous friendly unit. M opens a destination crosshair; arrows move it 50 m (Shift+arrows 200 m), Enter confirms, Escape cancels. Outside targeting mode arrows pan. H holds, Space centers, +/- zoom, Ctrl+Enter ends turn. Right mouse button directly issues a move order, not a menu. Native input/select controls retain keyboard behavior. Select Topographic Map, Elevation or Movement in the layer menu. Hover over the map for terrain and height. Both factions are visible deliberately in this exercise. Skip completes replay.

## Real terrain
National Land Survey of Finland (Maanmittauslaitos), topographic raster L4414L, elevation model L4414 (10 m), and Topographic Database supplied 2026-12-07. Derived/cropped data, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). EPSG:3067 bounds E 434000–438000, N 6731000–6735000. Local x increases east, y south. The raster has 1 m pixels; terrain samples are 10 m; pathfinding uses 20 m nodes with intermediate passability sampling. Unclassified land is assumed forest; narrow streams count as slow marsh rather than impassable barriers; buildings, rock, roads, fields, wetlands and polygonal water are simplified. Road crossings and land cover are not validated against ground truth. Costs are fictional game parameters. Modern map is not a historical reconstruction.

## Architecture and tests
- `data/`: scenario and unit statistics.
- `maps/`: aligned map image, metadata and compact grid.
- `src/terrain.mjs`: selected terrain provider, costs and pathfinding.
- `src/engine.mjs`: state, orders, turns and snapshots.
- `src/ai.mjs`: simple objective-directed movement.
- `src/ui.mjs`: Canvas and controls.
- `tools/import_terrain.py`: reusable DEM and GeoPackage conversion (requires Python numpy, rasterio, fiona; separate matching map image needed). Example: `python tools/import_terrain.py L4414.tif maastotietokanta_kaikki.gpkg maps/real-terrain.json`.
- Run `node tests/engine.test.mjs` and `node tests/real-terrain.test.mjs`.

## Limitations
Fixed 4 km maps, fixed forces, no combat, fog, purchase, artillery effects, objective scoring, multiplayer or full battle report. The 36-turn cap ends the exercise without scoring. AI is simple. Some nearby destinations may be unreachable because of coarse navigation nodes. Save/Load uses local storage and is not compatible with v0.1 saves. Replay displays positions, not historical unit panel state. No collision/formation model. Terrain provider is currently shared within one browser instance; independent simultaneous simulations would need separate providers. See DESIGN.md for the original specification.
