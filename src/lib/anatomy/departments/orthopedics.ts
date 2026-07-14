/**
 * Orthopedics — Skeleton silhouette with highlighted joints and pulse.
 *
 * ~650 particles forming spine, ribs, pelvis, limbs, skull.
 * Joint positions pulse with cyan highlight.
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

export function createOrthopedics(): DepartmentResult {
  const group = new Group();

  /* ── Skull ── */
  const skull = sampleEllipse(0, 0.82, 0.14, 0.17, 40, 0.02);

  /* ── Spine ── */
  const spine = sampleLine(0, 0.62, 0, -0.15, 40, 0.015);

  /* ── Ribs (6 pairs) ── */
  const ribs: number[] = [];
  for (let i = 0; i < 6; i++) {
    const y = 0.55 - i * 0.1;
    const w = 0.22 + i * 0.03;
    ribs.push(
      ...sampleArc(0, y, w, 0.04, Math.PI * 0.1, Math.PI * 0.9, 10, 0.015),
      ...sampleArc(0, y, w, 0.04, -Math.PI * 0.9, -Math.PI * 0.1, 10, 0.015),
    );
  }

  /* ── Pelvis ── */
  const pelvis = sampleArc(0, -0.18, 0.25, 0.12, Math.PI * 0.15, Math.PI * 0.85, 25, 0.02);
  const pelvisLow = sampleArc(0, -0.22, 0.18, 0.08, -Math.PI * 0.8, -Math.PI * 0.2, 18, 0.02);

  /* ── Arms ── */
  const upperArmL = sampleLine(-0.32, 0.52, -0.42, 0.2, 18, 0.018);
  const upperArmR = sampleLine(0.32, 0.52, 0.42, 0.2, 18, 0.018);
  const forearmL = sampleLine(-0.42, 0.2, -0.5, -0.1, 16, 0.018);
  const forearmR = sampleLine(0.42, 0.2, 0.5, -0.1, 16, 0.018);

  /* ── Legs ── */
  const thighL = sampleLine(-0.15, -0.25, -0.18, -0.6, 22, 0.018);
  const thighR = sampleLine(0.15, -0.25, 0.18, -0.6, 22, 0.018);
  const shinL = sampleLine(-0.18, -0.6, -0.16, -0.92, 20, 0.018);
  const shinR = sampleLine(0.18, -0.6, 0.16, -0.92, 20, 0.018);

  /* ── Scapulae ── */
  const scapL = sampleArc(-0.18, 0.48, 0.1, 0.12, 0.5, 2.5, 12, 0.02);
  const scapR = sampleArc(0.18, 0.48, 0.1, 0.12, 0.6, 2.6, 12, 0.02);

  const bonePos = concat(
    skull, spine, ribs, pelvis, pelvisLow,
    upperArmL, upperArmR, forearmL, forearmR,
    thighL, thighR, shinL, shinR,
    scapL, scapR,
  );
  const boneCount = pointCount(bonePos);

  /* ── Joint highlights ── */
  const joints: [number, number][] = [
    [-0.32, 0.52], [0.32, 0.52],   // shoulders
    [-0.42, 0.2], [0.42, 0.2],     // elbows
    [-0.5, -0.1], [0.5, -0.1],     // wrists
    [-0.15, -0.25], [0.15, -0.25], // hips
    [-0.18, -0.6], [0.18, -0.6],   // knees
    [-0.16, -0.92], [0.16, -0.92], // ankles
  ];
  const jointPos: number[] = [];
  for (const [jx, jy] of joints) {
    jointPos.push(...fillEllipse(jx, jy, 0.03, 0.03, 6));
  }
  const jointCount = pointCount(jointPos);

  /* ── Combine ── */
  const allPos = concat(bonePos, jointPos);
  const total = boneCount + jointCount;

  const colors = concat(
    makeColors(boneCount, COLORS.white),
    makeColors(jointCount, COLORS.cyan),
  );
  const sizes = concat(
    makeSizes(boneCount, 2.5, 0.3),
    makeSizes(jointCount, 4.0, 0.2),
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
    material.uniforms.uBreathScale.value = 1.0 + Math.sin(time * 1.57) * 0.008;

    // Joint pulse — staggered
    for (let i = 0; i < jointCount; i++) {
      const jointIdx = Math.floor(i / 6); // which joint
      const phase = (time * 0.8 + jointIdx * 0.3) % (Math.PI * 2);
      const pulse = 1.0 + Math.sin(phase) * 0.35;
      (sizeAttr.array as Float32Array)[boneCount + i] = baseSizes[boneCount + i] * pulse;
    }
    sizeAttr.needsUpdate = true;
  }

  function dispose(): void {
    points.geometry.dispose();
    material.dispose();
  }

  return { group, animate, dispose };
}
