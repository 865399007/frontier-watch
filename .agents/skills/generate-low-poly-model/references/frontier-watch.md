# Frontier Watch art and integration

## Ground the model in the current game
- Main town: compare against `src/town.ts` (houses, roofs, gate), `src/art.ts` (geometry helpers, batching and daylight), and `src/armory-town.jpg` (in-game reference). Start from slate blue-green roofs, warm timber, beige masonry and muted vermilion accents. Keep the stylized toy-like scale and simple matte surfaces; avoid neon trim, noisy textures and ornate detail lost at gameplay size.
- Block the base, primary mass and signature feature before adding trim. Compare scale and silhouette beside an existing model under the same orthographic camera and lighting. An orbit or rear view supplements, but does not replace, the gameplay view.
- Towers: only the garrison normally needs a roof. Keep the mechanism visible on crossbow, fire and catapult towers. Make upgrade tiers and the two tier-IV branches recognizable by different silhouettes or mechanical assemblies, not only color or a taller base.
- Props: favor a few distinct silhouette variants and repeatable seeded placement where needed. Share materials and geometry; for repeated static props, compare batching or instancing against the existing approach. Retain independently moving pieces.

## Integrate without breaking assets
- Start with small shapes or clean `BufferGeometry` with intentional normals; naming and pivots should reflect the object's actual parts. Use Y-up, a bottom-center root and consistent units. Check floor contact, overall dimensions and the actual contact patch.
- The tower loader `src/tower-models.ts` maps towers to `src/mozi/models/{crossbow,garrison,fire,catapult}/` and normalizes them on load. Keep `lv1`, `lv2`, `lv3`, `lv4a`, and `lv4b` naming for replacements. Review the matching animation module and original GLB before modifying named nodes, animation clips, rig pivots, or extras. The fire tower's `tower` node affects bounds; test existing attachments and effects rather than assuming the preview matches combat.
- Use built-in Three.js materials for export; verify faceted normals survive a GLB round trip. If exporting repeats, confirm which representation the current loader supports. Reopen in the actual game, not just in a standalone viewer.
- Check mobile readability and compare triangles, draw calls and asset bytes against the neighboring asset on the same camera/view; avoid inventing an absolute budget. Run `npm test` and `npm run build` when changing runtime assets or code. Keep battle assets out of the town's critical loading path.
