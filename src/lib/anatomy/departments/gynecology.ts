/**
 * Gynecology — Female silhouette with lower abdominal area highlighted respectfully.
 *
 * ~550 particles. Abstract, respectful representation with
 * lower abdominal region softly illuminated.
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

const SOFT_PINK: ColorTuple = [0.85, 0.55, 0.65];
const WARM_ROSE: ColorTuple = [0.75, 0.45, 0.55];

export function createGynecology(): DepartmentResult {
  const group = new Group();

  /* ── Female silhouette (abstract, graceful) ── */

  /* ── Head ── */
  const head = sampleEllipse(0, 0.8, 0.13, 0.16, 35, 0.02);

  /* ── Neck ── */
  const neck = sampleLine(0, 0.63, 0, 0.55, 6, 0.015);

  /* ── Shoulders (softer curve) ── */
  const shoulderL = sampleArc(-0.15, 0.52, 0.18, 0.06, Math.PI * 0.25, Math.PI * 0.85, 12, 0.018);
  const shoulderR = sampleArc(0.15, 0.52, 0.18, 0.06, Math.PI * 0.15, Math.PI * 0.75, 12, 0.018);

  /* ── Torso (feminine curve) ── */
  const torsoL = sampleLine(-0.28, 0.48, -0.23, 0.2, 14, 0.018);
  const torsoR = sampleLine(0.28, 0.48, 0.23, 0.2, 14, 0.018);
  const waistL = sampleLine(-0.23, 0.2, -0.2, 0.05, 10, 0.018);
  const waistR = sampleLine(0.23, 0.2, 0.2, 0.05, 10, 0.018);
  const hipCurveL = sampleArc(-0.1, 0.02, 0.14, 0.08, Math.PI * 0.2, Math.PI * 0.9, 12, 0.018);
  const hipCurveR = sampleArc(0.1, 0.02, 0.14, 0.08, Math.PI * 0.1, Math.PI * 0.8, 12, 0.018);

  /* ── Arms ── */
  const armL = sampleLine(-0.3, 0.48, -0.38, 0.15, 14, 0.018);
  const armR = sampleLine(0.3, 0.48, 0.38, 0.15, 14, 0.018);
  const forearmL = sampleLine(-0.38, 0.15, -0.4, -0.1, 12, 0.018);
  const forearmR = sampleLine(0.38, 0.15, 0.4, -0.1, 12, 0.018);

  /* ── Legs ── */
  const legL = sampleLine(-0.15, -0.05, -0.16, -0.45, 20, 0.018);
  const legR = sampleLine(0.15, -0.05, 0.16, -0.45, 20, 0.018);
  const shinL = sampleLine(-0.16, -0.45, -0.14, -0.82, 18, 0.018);
  const shinR = sampleLine(0.16, -0.45, 0.14, -0.82, 18, 0.018);

  const bodyPos = concat(
    head, neck, shoulderL, shoulderR,
    torsoL, torsoR, waistL, waistR, hipCurveL, hipCurveR,
    armL, armR, forearmL, forearmR,
    legL, legR, shinL, shinR,
  );
  const bodyCount = pointCount(bodyPos);

  /* ── Lower abdominal region (respectful, abstract glow) ── */
  const abdominalOutline = sampleEllipse(0, -0.02, 0.12, 0.1, 20, 0.015);
  const abdominalFill = fillEllipse(0, -0.02, 0.09, 0.07, 25);

  const highlightPos = concat(abdominalOutline, abdominalFill);
  const highlightCount = pointCount(highlightPos);

  /* ── Combine ── */
  const allPos = concat(bodyPos, highlightPos);
  const total = bodyCount + highlightCount;

  const colors = concat(
    makeColors(bodyCount, COLORS.base),
    makeColors(highlightCount, SOFT_PINK),
  );
  const sizes = concat(
    makeSizes(bodyCount, 2.5, 0.3),
    makeSizes(highlightCount, 3.5, 0.25),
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
  const baseSizes = new Float32Array(sizes);

  function animate(time: number): void {
    material.uniforms.uTime.value = time;
    material.uniforms.uBreathScale.value = 1.0 + Math.sin(time * 1.57) * 0.01;

    // Soft pulsing glow
    const pulse = 1.0 + Math.sin(time * 0.8) * 0.2;
    for (let i = bodyCount; i < total; i++) {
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
