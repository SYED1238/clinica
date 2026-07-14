/**
 * Pediatrics — Child silhouette with warm soft colours.
 *
 * ~500 particles. Proportionally shorter body with larger head
 * (child proportions), warm peach/white palette.
 */

import { Group } from 'three';
import {
  type DepartmentResult,
  createParticles,
} from '../renderer';
import {
  COLORS,
  type ColorTuple,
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

const WARM_WHITE: ColorTuple = [0.95, 0.9, 0.85];
const SOFT_PEACH: ColorTuple = [1.0, 0.75, 0.6];
const WARM_GLOW: ColorTuple = [1.0, 0.85, 0.7];

export function createPediatrics(): DepartmentResult {
  const group = new Group();

  /* ── Child proportions: large head (~1/4 of height) ── */

  /* ── Head ── */
  const head = sampleEllipse(0, 0.6, 0.2, 0.24, 45, 0.02);
  const headFill = fillEllipse(0, 0.6, 0.14, 0.18, 30);

  /* ── Face details ── */
  const eyeL = fillEllipse(-0.07, 0.64, 0.025, 0.02, 4);
  const eyeR = fillEllipse(0.07, 0.64, 0.025, 0.02, 4);
  const smile = sampleArc(0, 0.54, 0.06, 0.025, -Math.PI * 0.8, -Math.PI * 0.2, 8, 0.01);

  /* ── Body (shorter, wider proportions) ── */
  const neck = sampleLine(0, 0.35, 0, 0.28, 5, 0.015);
  const shoulderL = sampleArc(-0.12, 0.26, 0.14, 0.05, Math.PI * 0.3, Math.PI * 0.85, 10, 0.018);
  const shoulderR = sampleArc(0.12, 0.26, 0.14, 0.05, Math.PI * 0.15, Math.PI * 0.7, 10, 0.018);
  const torsoL = sampleLine(-0.22, 0.22, -0.18, -0.1, 16, 0.018);
  const torsoR = sampleLine(0.22, 0.22, 0.18, -0.1, 16, 0.018);
  const tummy = sampleArc(0, -0.1, 0.18, 0.06, -Math.PI * 0.85, -Math.PI * 0.15, 12, 0.015);

  /* ── Arms (short) ── */
  const armL = sampleLine(-0.24, 0.22, -0.32, 0.0, 12, 0.018);
  const armR = sampleLine(0.24, 0.22, 0.32, 0.0, 12, 0.018);
  const forearmL = sampleLine(-0.32, 0.0, -0.35, -0.15, 10, 0.018);
  const forearmR = sampleLine(0.32, 0.0, 0.35, -0.15, 10, 0.018);

  /* ── Legs (short) ── */
  const legL = sampleLine(-0.1, -0.13, -0.12, -0.45, 18, 0.018);
  const legR = sampleLine(0.1, -0.13, 0.12, -0.45, 18, 0.018);
  const shinL = sampleLine(-0.12, -0.45, -0.11, -0.7, 15, 0.018);
  const shinR = sampleLine(0.12, -0.45, 0.11, -0.7, 15, 0.018);

  /* ── Heart glow (warm spot in chest) ── */
  const heartGlow = fillEllipse(-0.03, 0.12, 0.06, 0.06, 15);

  const bodyPos = concat(
    head, headFill, eyeL, eyeR, smile,
    neck, shoulderL, shoulderR,
    torsoL, torsoR, tummy,
    armL, armR, forearmL, forearmR,
    legL, legR, shinL, shinR,
  );
  const bodyCount = pointCount(bodyPos);
  const heartPos = heartGlow;
  const heartCount = pointCount(heartPos);

  const allPos = concat(bodyPos, heartPos);
  const total = bodyCount + heartCount;

  const colors = concat(
    makeColors(bodyCount, WARM_WHITE),
    makeColors(heartCount, SOFT_PEACH),
  );
  const sizes = concat(
    makeSizes(bodyCount, 3.0, 0.3),
    makeSizes(heartCount, 4.0, 0.25),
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
  const colorAttr = points.geometry.getAttribute('color');
  const baseColors = new Float32Array(colors);

  function animate(time: number): void {
    material.uniforms.uTime.value = time;
    material.uniforms.uBreathScale.value = 1.0 + Math.sin(time * 1.8) * 0.015;

    // Gentle warm glow wave
    const wave = Math.sin(time * 0.6) * 0.5 + 0.5;
    for (let i = bodyCount; i < total; i++) {
      const ci = i * 3;
      (colorAttr.array as Float32Array)[ci] = baseColors[ci];
      (colorAttr.array as Float32Array)[ci + 1] = baseColors[ci + 1] * (0.85 + wave * 0.15);
      (colorAttr.array as Float32Array)[ci + 2] = baseColors[ci + 2] * (0.8 + wave * 0.2);
    }
    colorAttr.needsUpdate = true;
  }

  function dispose(): void {
    points.geometry.dispose();
    material.dispose();
  }

  return { group, animate, dispose };
}
