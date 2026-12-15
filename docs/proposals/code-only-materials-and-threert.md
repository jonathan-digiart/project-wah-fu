# Code-only materials and enhanced rendering

Status: proposed. Defer implementation until the basic models are complete.

## Goal

Keep one code-only source of truth for geometry and materials. The existing Three.js browser viewer remains the public baseline. Evaluate ThreeRT's path-traced mode as an optional separate render target, not a replacement for the browser viewer.

## Material design

- Define reusable material IDs in code for plaster/concrete, painted and bare metal, fabric and glazing. Give them renderer-independent base colour, roughness and metalness; add optical properties such as transmission and thickness only where useful. Preserve approved colours, component overrides and proportions.
- Distinguish the viewer's existing opacity and tint settings from physical glass parameters; do not copy an opacity number directly into transmission. Preserve the browser look while calibrating the enhanced renderer.
- Keep weathering and fabric detail procedural. Adapt renderer-specific shading separately, including the dark recess and contact shading. Check that ray-traced lighting does not double the existing authored shadows. Do not add external texture or mesh dependencies to the project runtime.
- Keep the material definitions separate from geometry authoring. Target both renderers with small adapters rather than maintaining two building models.

## Pilot and acceptance checks

1. Pick one approved Wah Mei House bay with weathered concrete, metalwork, glazing and cloth. Use the same geometry, matching cameras and comparable lighting.
2. Run the existing browser renderer and a separate [ThreeRT](https://github.com/meshy-dev/ThreeRT) path-traced pilot. Check which standard materials carry over and which custom effects need a renderer-specific implementation.
3. Compare colour, reflections, transparency, cloth folds and the continuous dark recess. Record first-load cost and render time on named hardware; check that the default browser build gains no runtime dependency or performance regression.
4. Review the side-by-side results before expanding beyond the pilot.

This proposal has no runtime, preview or deployment changes.
