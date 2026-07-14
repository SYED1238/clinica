/**
 * Eye Care — Face silhouette focused on both eyes.
 *
 * ~500 particles. Face outline with detailed eye structures
 * (iris rings, pupils, eyelids) and gentle focus animation.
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
  fillEllipse,
  makeColors,
  makeSizes,
  makePhases,
  concat,
  pointCount,
} from '../utils';

export function createEyeCare(): DepartmentResult {
  const group = new Group();

  /* ── Face outline ── */
  const face = sampleEllipse(0, 0.05, 0.4, 0.52, 70, 0.02);

  /* ── Eyebrows ── */
  const browL = sampleArc(-0.15, 0.25, 0.12, 0.04, Math.PI * 0.15, Math.PI * 0.85, 12, 0.015);
  const browR = sampleArc(0.15, 0.25, 0.12, 0.04, Math.PI * 0.15, Math.PI * 0.85, 12, 0.015);

  /* ── Nose (simple) ── */
  const nose = sampleLine(0, 0.12, 0, -0.05, 8, 0.015);

  /* ── Mouth (simple) ── */
  const mouth = sampleArc(0, -0.18, 0.1, 0.035, Math.PI * 0.1, Math.PI * 0.9, 10, 0.012);

  const basePos = concat(face, browL, browR, nose, mouth);
  const baseCount = pointCount(basePos);

  /* ── Left eye (highlighted) ── */
  const eyeOutlineL = sampleEllipse(-0.15, 0.13, 0.1, 0.055, 22, 0.012);
  const irisL = sampleEllipse(-0.15, 0.13, 0.045, 0.045, 18, 0.008);
  const irisFillL = fillEllipse(-0.15, 0.13, 0.035, 0.035, 15);
  const pupilL = fillEllipse(-0.15, 0.13, 0.015, 0.015, 6);
  const upperLidL = sampleArc(-0.15, 0.13, 0.1, 0.06, Math.PI * 0.1, Math.PI * 0.9, 14, 0.01);
  const lowerLidL = sampleArc(-0.15, 0.13, 0.1, 0.05, -Math.PI * 0.85, -Math.PI * 0.15, 12, 0.01);

  /* ── Right eye (highlighted) ── */
  const eyeOutlineR = sampleEllipse(0.15, 0.13, 0.1, 0.055, 22, 0.012);
  const irisR = sampleEllipse(0.15, 0.13, 0.045, 0.045, 18, 0.008);
  const irisFillR = fillEllipse(0.15, 0.13, 0.035, 0.035, 15);
  const pupilR = fillEllipse(0.15, 0.13, 0.015, 0.015, 6);
  const upperLidR = sampleArc(0.15, 0.13, 0.1, 0.06, Math.PI * 0.1, Math.PI * 0.9, 14, 0.01);
  const lowerLidR = sampleArc(0.15, 0.13, 0.1, 0.05, -Math.PI * 0.85, -Math.PI * 0.15, 12, 0.01);

  const eyePos = concat(
    eyeOutlineL, irisL, irisFillL, pupilL, upperLidL, lowerLidL,
    eyeOutlineR, irisR, irisFillR, pupilR, upperLidR, lowerLidR,
  );
  const eyeCount = pointCount(eyePos);

  /* ── Combine ── */
  const allPos = concat(basePos, eyePos);
  const total = baseCount + eyeCount;

  // Iris gets cyan, pupil gets blue, rest of eyes get softCyan
  const irisCount = pointCount(irisL) + pointCount(irisFillL) + pointCount(irisR) + pointCount(irisFillR);
  const pupilCount = pointCount(pupilL) + pointCount(pupilR);
  const otherEyeCount = eyeCount - irisCount - pupilCount;

  const colors = concat(
    makeColors(baseCount, COLORS.base),
    makeColors(otherEyeCount, COLORS.softCyan),
    makeColors(irisCount, COLORS.cyan),
    makeColors(pupilCount, COLORS.blue),
  );

  // Recalculate — simpler approach: all eyes get cyan variant
  const simpleColors = concat(
    makeColors(baseCount, COLORS.base),
    makeColors(eyeCount, COLORS.cyan),
  );

  const sizes = concat(
    makeSizes(baseCount, 2.5, 0.3),
    makeSizes(eyeCount, 3.2, 0.25),
  );
  const phases = makePhases(total);

  const { points, material } = createParticles(
    new Float32Array(allPos),
    new Float32Array(simpleColors),
    new Float32Array(sizes),
    new Float32Array(phases),
  );
  group.add(points);

  /* ── Animate ── */
  const sizeAttr = points.geometry.getAttribute('aSize');
  const baseSizes = new Float32Array(sizes);

  function animate(time: number): void {
    material.uniforms.uTime.value = time;
    material.uniforms.uBreathScale.value = 1.0 + Math.sin(time * 1.57) * 0.008;

    // Eye focus pulse — gentle uniform grow/shrink
    const pulse = 1.0 + Math.sin(time * 1.2) * 0.2;
    for (let i = baseCount; i < total; i++) {
      (sizeAttr.array as Float32Array)[i] = baseSizes[i] * pulse;
    }
    sizeAttr.needsUpdate = true;
  }

  function dispose(): void {
    points.geometry.dispose();
    material.dispose();
  }

  return { group, animate, dispose };
}
