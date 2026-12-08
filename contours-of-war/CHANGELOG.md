# Development log
## 0.1 — 2026-12-07
- Initial dependency-free Canvas/ES module implementation; no build tooling.
- Fictional terrain with contour display, movement cost and elevation layers.
- 32 fixed units, selection, movement orders, pathfinding, simultaneous movement, basic AI, last-turn replay and local save.
- Engine assertions pass. Browser smoke test status recorded separately below.
- Next: real terrain provider, terrain consistency, improved map symbology, visibility and contact model (v0.2).
- Chromium smoke test timed out; browser rendering not verified.

## 0.1.1
- Keyboard movement and selection, targeting crosshair, direct right-button handling, planning guards.
- Engine tests passed; browser interaction not verified.

## 0.1.2
- Imported local MML raster crop and georeferencing metadata.
- Added independent map preview with pan, zoom and coordinate readout; simulation remains synthetic and cannot be advanced in preview.

## 0.2 – Real Terrain
- Default playable aligned MML map, 10 m elevation and terrain grid; fictional map remains selectable.
- Seven terrain classes, abstract movement costs, valid deployment and objective placement, separate map saves.
- Reusable DEM/GeoPackage import script and attribution; narrow streams simplified as marsh, unclassified land assumed forest.
- Faster heap-based routing, 20 m navigation nodes for real terrain, intermediate segment checks.
- Synthetic and real engine tests pass, including 16 Finnish and 16 AI movement orders in the real-map test.
- Fog of war, combat and visibility deferred. 
- Browser smoke test blocked by Chromium administrator policy (localhost navigation); UI not verified in browser.
