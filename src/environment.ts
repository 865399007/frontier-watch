import * as T from "three";
import { batch } from "./art";

export function forestWind(trees: T.Group) {
  const forest = batch(trees);
  const mesh = forest.children[0] as T.Mesh;
  const geometry = mesh.geometry;
  const positions = geometry.getAttribute("position");
  // Two relative shapes carry a travelling gust through one batched forest.
  geometry.morphTargetsRelative = true;
  geometry.morphAttributes.position = [Math.sin, Math.cos].map((wave) => {
    const offsets = new Float32Array(positions.count * 3);
    for (let i = 0; i < positions.count; i++) {
      const height = Math.max(0, positions.getY(i) - 0.48);
      const phase = positions.getX(i) * 0.42 + positions.getZ(i) * 0.31;
      const bend = 0.049 * height * height * wave(phase);
      offsets[i * 3] = bend * 0.42;
      offsets[i * 3 + 2] = bend;
    }
    return new T.BufferAttribute(offsets, 3);
  });
  mesh.updateMorphTargets();
  const weights = mesh.morphTargetInfluences!;
  return {
    model: forest,
    update(time: number) {
      const phase = time * 1.85,
        strength = 0.8 + 0.2 * Math.sin(time * 0.7);
      weights[0] = Math.cos(phase) * strength;
      weights[1] = Math.sin(phase) * strength;
    },
  };
}
