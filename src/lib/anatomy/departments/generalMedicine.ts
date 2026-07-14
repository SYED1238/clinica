/**
 * General Medicine — Full body silhouette with multiple softly glowing organs.
 *
 * ~700 particles. Body outline with heart, lungs, liver, kidneys, brain
 * highlighted and cycling through gentle glow animations.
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

export function createGeneralMedicine(): DepartmentResult {
  const group = new Group();

  /* ── Full body outline ── */
  const head = sampleEllipse(0, 0.82, 0.12, 0.15, 30, 0.018);
  const neck = sampleLine(0, 0.66, 0, 0.58, 5, 0.015);
  const shoulderL = sampleArc(-0.15, 0.55, 0.2, 0.06, Math.PI * 0.25, Math.PI * 0.85, 12, 0.018);
  const shoulderR = sampleArc(0.15, 0.55, 0.2, 0.06, Math.PI * 0.15, Math.PI * 0.75, 12, 0.018);
  const torsoL = sampleLine(-0.3, 0.5, -0.22, 0.05, 22, 0.018);
  const torsoR = sampleLine(0.3, 0.5, 0.22, 0.05, 22, 0.018);
  const hipL = sampleArc(-0.1, 0.02, 0.14, 0.06, Math.PI * 0.3, Math.PI * 0.85, 10, 0.018);
  const hipR = sampleArc(0.1, 0.02, 0.14, 0.06, Math.PI * 0.15, Math.PI * 0.7, 10, 0.018);
  const legL = sampleLine(-0.16, -0.02, -0.15, -0.48, 22, 0.018);
  const legR = sampleLine(0.16, -0.02, 0.15, -0.48, 22, 0.018);
  const shinL = sampleLine(-0.15, -0.48, -0.13, -0.85, 18, 0.018);
  const shinR = sampleLine(0.15, -0.48, 0.13, -0.85, 18, 0.018);
  const armL = sampleLine(-0.32, 0.5, -0.4, 0.15, 16, 0.018);
  const armR = sampleLine(0.32, 0.5, 0.4, 0.15, 16, 0.018);
  const forearmL = sampleLine(-0.4, 0.15, -0.44, -0.12, 14, 0.018);
  const forearmR = sampleLine(0.4, 0.15, 0.44, -0.12, 14, 0.018);

  const bodyPos = concat(
    head, neck, shoulderL, shoulderR,
    torsoL, torsoR, hipL, hipR,
    legL, legR, shinL, shinR,
    armL, armR, forearmL, forearmR,
  );
  const bodyCount = pointCount(bodyPos);

  /* ── Organs ── */
  // Brain
  const brain = fillEllipse(0, 0.82, 0.08, 0.1, 18);
  const brainCount = pointCount(brain);

  // Lungs
  const lungL = fillEllipse(-0.12, 0.38, 0.08, 0.1, 16);
  const lungR = fillEllipse(0.12, 0.38, 0.08, 0.1, 16);
  const lungCount = pointCount(lungL) + pointCount(lungR);

  // Heart
  const heart = fillEllipse(-0.04, 0.3, 0.05, 0.06, 14);
  const heartCount = pointCount(heart);

  // Liver
  const liver = fillEllipse(0.1, 0.2, 0.08, 0.05, 12);
  const liverCount = pointCount(liver);

  // Kidneys
  const kidneyL = fillEllipse(-0.12, 0.15, 0.035, 0.05, 8);
  const kidneyR = fillEllipse(0.12, 0.15, 0.035, 0.05, 8);
  const kidneyCount = pointCount(kidneyL) + pointCount(kidneyR);

  // Stomach
  const stomach = fillEllipse(-0.02, 0.18, 0.06, 0.05, 10);
  const stomachCount = pointCount(stomach);

  const organPos = concat(brain, lungL, lungR, heart, liver, kidneyL, kidneyR, stomach);
  const organCounts = [brainCount, lungCount, heartCount, liverCount, kidneyCount, stomachCount];
  const totalOrganCount = organCounts.reduce((a, b) => a + b, 0);

  /* ── Combine ── */
  const allPos = concat(bodyPos, organPos);
  const total = bodyCount + totalOrganCount;

  // Organs get different subtle colours
  const organColors = concat(
    makeColors(brainCount, COLORS.softCyan),
    makeColors(lungCount, COLORS.blue),
    makeColors(heartCount, COLORS.red),
    makeColors(liverCount, COLORS.warm),
    makeColors(kidneyCount, COLORS.cyan),
    makeColors(stomachCount, COLORS.softCyan),
  );

  const colors = concat(
    makeColors(bodyCount, COLORS.base),
    organColors,
  );
  const sizes = concat(
    makeSizes(bodyCount, 2.5, 0.3),
    makeSizes(totalOrganCount, 3.8, 0.25),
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

    // Cycle through organs with staggered glow
    let offset = bodyCount;
    for (let g = 0; g < organCounts.length; g++) {
      const count = organCounts[g];
      const phase = (time * 0.4 + g * 0.6) % (Math.PI * 2);
      const pulse = 1.0 + Math.max(0, Math.sin(phase)) * 0.35;
      for (let i = 0; i < count; i++) {
        (sizeAttr.array as Float32Array)[offset + i] = baseSizes[offset + i] * pulse;
      }
      offset += count;
    }
    sizeAttr.needsUpdate = true;
  }

  function dispose(): void {
    points.geometry.dispose();
    material.dispose();
  }

  return { group, animate, dispose };
}
