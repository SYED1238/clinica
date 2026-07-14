/**
 * Dermatology — Human body outline with highlighted skin layer.
 *
 * ~650 particles. Body silhouette with a visible "skin layer"
 * represented by a slightly offset outline that pulses.
 */

import { Group } from 'three';
import {
  type DepartmentResult,
  createParticles,
} from '../renderer';
import {
  COLORS,
  sampleEllipse,
  sampleArc,
  sampleLine,
  samplePath,
  makeColors,
  makeSizes,
  makePhases,
  concat,
  pointCount,
} from '../utils';

export function createDermatology(): DepartmentResult {
  const group = new Group();

  /* ── Body silhouette (inner layer) ── */
  const head = sampleEllipse(0, 0.78, 0.12, 0.15, 30, 0.018);
  const neck = sampleLine(0, 0.62, 0, 0.55, 6, 0.015);
  const shoulderL = sampleArc(-0.18, 0.52, 0.18, 0.06, Math.PI * 0.3, Math.PI * 0.9, 12, 0.018);
  const shoulderR = sampleArc(0.18, 0.52, 0.18, 0.06, Math.PI * 0.1, Math.PI * 0.7, 12, 0.018);
  const torsoL = sampleLine(-0.3, 0.48, -0.22, 0.05, 20, 0.018);
  const torsoR = sampleLine(0.3, 0.48, 0.22, 0.05, 20, 0.018);
  const hipL = sampleArc(-0.1, 0.02, 0.13, 0.06, Math.PI * 0.3, Math.PI * 0.9, 10, 0.015);
  const hipR = sampleArc(0.1, 0.02, 0.13, 0.06, Math.PI * 0.1, Math.PI * 0.7, 10, 0.015);
  const legL = sampleLine(-0.15, -0.02, -0.14, -0.55, 25, 0.018);
  const legR = sampleLine(0.15, -0.02, 0.14, -0.55, 25, 0.018);
  const shinL = sampleLine(-0.14, -0.55, -0.12, -0.9, 20, 0.018);
  const shinR = sampleLine(0.14, -0.55, 0.12, -0.9, 20, 0.018);
  const armL = sampleLine(-0.33, 0.48, -0.42, 0.1, 18, 0.018);
  const armR = sampleLine(0.33, 0.48, 0.42, 0.1, 18, 0.018);
  const forearmL = sampleLine(-0.42, 0.1, -0.46, -0.2, 15, 0.018);
  const forearmR = sampleLine(0.42, 0.1, 0.46, -0.2, 15, 0.018);

  const bodyPos = concat(
    head, neck, shoulderL, shoulderR,
    torsoL, torsoR, hipL, hipR,
    legL, legR, shinL, shinR,
    armL, armR, forearmL, forearmR,
  );
  const bodyCount = pointCount(bodyPos);

  /* ── Skin layer (outer highlight — slightly offset outline) ── */
  const skinOffset = 0.04;
  const skinHead = sampleEllipse(0, 0.78, 0.12 + skinOffset, 0.15 + skinOffset, 25, 0.02);
  const skinShoulderL = sampleArc(-0.18, 0.52, 0.18 + skinOffset, 0.06 + skinOffset, Math.PI * 0.3, Math.PI * 0.9, 10, 0.02);
  const skinShoulderR = sampleArc(0.18, 0.52, 0.18 + skinOffset, 0.06 + skinOffset, Math.PI * 0.1, Math.PI * 0.7, 10, 0.02);
  const skinTorsoL = sampleLine(-0.3 - skinOffset, 0.48, -0.22 - skinOffset, 0.05, 16, 0.02);
  const skinTorsoR = sampleLine(0.3 + skinOffset, 0.48, 0.22 + skinOffset, 0.05, 16, 0.02);
  const skinLegL = sampleLine(-0.15 - skinOffset * 0.5, -0.02, -0.14 - skinOffset * 0.5, -0.55, 20, 0.02);
  const skinLegR = sampleLine(0.15 + skinOffset * 0.5, -0.02, 0.14 + skinOffset * 0.5, -0.55, 20, 0.02);
  const skinArmL = sampleLine(-0.33 - skinOffset, 0.48, -0.42 - skinOffset, 0.1, 14, 0.02);
  const skinArmR = sampleLine(0.33 + skinOffset, 0.48, 0.42 + skinOffset, 0.1, 14, 0.02);

  const skinPos = concat(
    skinHead, skinShoulderL, skinShoulderR,
    skinTorsoL, skinTorsoR,
    skinLegL, skinLegR,
    skinArmL, skinArmR,
  );
  const skinCount = pointCount(skinPos);

  /* ── Combine ── */
  const allPos = concat(bodyPos, skinPos);
  const total = bodyCount + skinCount;

  const colors = concat(
    makeColors(bodyCount, COLORS.base),
    makeColors(skinCount, COLORS.softCyan),
  );
  const sizes = concat(
    makeSizes(bodyCount, 2.5, 0.3),
    makeSizes(skinCount, 3.5, 0.3),
  );
  const phases = makePhases(total);

  const { points, material } = createParticles(
    new Float32Array(allPos),
    new Float32Array(colors),
    new Float32Array(sizes),
    new Float32Array(phases),
  );
  group.add(points);

  /* ── Animate ── */
  const sizeAttr = points.geometry.getAttribute('aSize');
  const colorAttr = points.geometry.getAttribute('color');
  const baseSizes = new Float32Array(sizes);
  const baseColors = new Float32Array(colors);

  function animate(time: number): void {
    material.uniforms.uTime.value = time;
    material.uniforms.uBreathScale.value = 1.0 + Math.sin(time * 1.57) * 0.01;

    // Skin layer wave pulse
    const wave = Math.sin(time * 0.8) * 0.5 + 0.5; // 0-1
    for (let i = bodyCount; i < total; i++) {
      const localPhase = (i - bodyCount) / skinCount;
      const p = Math.sin(time * 1.2 + localPhase * Math.PI * 4) * 0.5 + 0.5;
      (sizeAttr.array as Float32Array)[i] = baseSizes[i] * (1.0 + p * 0.3);
      // Shift colour slightly toward cyan on pulse
      const ci = i * 3;
      (colorAttr.array as Float32Array)[ci] = baseColors[ci] * (1.0 - p * 0.3);
      (colorAttr.array as Float32Array)[ci + 1] = baseColors[ci + 1] + p * 0.15;
      (colorAttr.array as Float32Array)[ci + 2] = baseColors[ci + 2] + p * 0.1;
    }
    sizeAttr.needsUpdate = true;
    colorAttr.needsUpdate = true;
  }

  function dispose(): void {
    points.geometry.dispose();
    material.dispose();
  }

  return { group, animate, dispose };
}
