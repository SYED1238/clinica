/**
 * Cardiology — Torso silhouette with heart, heartbeat pulse, and blood vessels.
 *
 * ~750 particles total. Heart highlighted in soft red with a 1.2 s pulse.
 * Thin animated vessel lines near the heart.
 */

import { Group } from 'three';
import {
  type DepartmentResult,
  createParticles,
  createLines,
} from '../renderer';
import {
  COLORS,
  sampleArc,
  sampleLine,
  sampleHeart,
  fillHeart,
  fillEllipse,
  makeColors,
  makeSizes,
  makePhases,
  concat,
  pointCount,
} from '../utils';

export function createCardiology(): DepartmentResult {
  const group = new Group();

  /* ── Torso outline ── */
  // Shoulders + sides + waist
  const shoulderL = sampleArc(-0.25, 0.55, 0.3, 0.12, Math.PI, Math.PI * 0.45, 40, 0.025);
  const shoulderR = sampleArc(0.25, 0.55, 0.3, 0.12, 0, Math.PI * 0.55, 40, 0.025);
  const neckL = sampleLine(-0.12, 0.7, -0.22, 0.6, 12, 0.02);
  const neckR = sampleLine(0.12, 0.7, 0.22, 0.6, 12, 0.02);
  const sideL = sampleLine(-0.48, 0.45, -0.35, -0.15, 35, 0.025);
  const sideR = sampleLine(0.48, 0.45, 0.35, -0.15, 35, 0.025);
  const waistL = sampleLine(-0.35, -0.15, -0.25, -0.45, 25, 0.025);
  const waistR = sampleLine(0.35, -0.15, 0.25, -0.45, 25, 0.025);
  const bottom = sampleArc(0, -0.45, 0.25, 0.06, Math.PI, Math.PI * 2, 20, 0.02);
  const collarbone = sampleLine(-0.35, 0.58, 0.35, 0.58, 25, 0.02);

  // Chest fill — sparse
  const chestFill = fillEllipse(0, 0.2, 0.35, 0.35, 80);

  const torsoPos = concat(
    shoulderL, shoulderR, neckL, neckR,
    sideL, sideR, waistL, waistR, bottom, collarbone,
    chestFill,
  );
  const torsoCount = pointCount(torsoPos);

  /* ── Heart (outline + fill) ── */
  const heartOutline = sampleHeart(-0.08, 0.18, 0.18, 50, 0.012);
  const heartFill = fillHeart(-0.08, 0.18, 0.18, 80);
  const heartPos = concat(heartOutline, heartFill);
  const heartCount = pointCount(heartPos);

  /* ── Combine all positions ── */
  const allPos = concat(torsoPos, heartPos);
  const totalCount = torsoCount + heartCount;

  const colors = concat(
    makeColors(torsoCount, COLORS.base),
    makeColors(heartCount, COLORS.red),
  );
  const sizes = concat(
    makeSizes(torsoCount, 3.0, 0.35),
    makeSizes(heartCount, 3.5, 0.25),
  );
  const phases = makePhases(totalCount);

  const { points, material } = createParticles(
    new Float32Array(allPos),
    new Float32Array(colors),
    new Float32Array(sizes),
    new Float32Array(phases),
  );
  group.add(points);

  // Store references for heartbeat animation
  const sizeAttr = points.geometry.getAttribute('aSize');
  const heartStartIdx = torsoCount;
  const baseSizes = new Float32Array(sizes);

  /* ── Blood vessel lines ── */
  const vesselPosArr: number[] = [];
  const vesselColArr: number[] = [];
  // Vessels radiating from heart center
  const hx = -0.08, hy = 0.18;
  const vesselEnds: [number, number][] = [
    [-0.25, 0.45], [0.15, 0.5], [-0.3, 0.1],
    [0.1, -0.05], [-0.2, -0.1], [0.25, 0.35],
    [-0.15, 0.55], [0.0, 0.55], [-0.35, 0.3],
    [0.2, 0.1],
  ];
  for (const [ex, ey] of vesselEnds) {
    vesselPosArr.push(hx, hy, 0.0, ex, ey, 0.0);
    vesselColArr.push(
      0.7, 0.2, 0.2,
      0.2, 0.15, 0.15,
    );
  }

  const { lines: vesselLines, material: vesselMat } = createLines(
    new Float32Array(vesselPosArr),
    new Float32Array(vesselColArr),
    0.15,
  );
  group.add(vesselLines);

  /* ── Animate ── */
  function animate(time: number): void {
    material.uniforms.uTime.value = time;
    material.uniforms.uBreathScale.value = 1.0 + Math.sin(time * 1.57) * 0.012;

    // Heartbeat pulse every 1.2s
    const beatPhase = (time % 1.2) / 1.2;
    const pulse = beatPhase < 0.15
      ? 1.0 + Math.sin(beatPhase / 0.15 * Math.PI) * 0.6
      : beatPhase < 0.3
        ? 1.0 + Math.sin((beatPhase - 0.15) / 0.15 * Math.PI) * 0.3
        : 1.0;

    for (let i = heartStartIdx; i < totalCount; i++) {
      (sizeAttr.array as Float32Array)[i] = baseSizes[i] * pulse;
    }
    sizeAttr.needsUpdate = true;

    // Vessel opacity pulse
    vesselMat.opacity = 0.08 + (pulse - 1.0) * 0.4;
  }

  function dispose(): void {
    points.geometry.dispose();
    material.dispose();
    vesselLines.geometry.dispose();
    vesselMat.dispose();
  }

  return { group, animate, dispose };
}
