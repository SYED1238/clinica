/**
 * ENT — Head silhouette with highlighted ears, nose, and throat.
 *
 * ~550 particles. Head outline with ears, nose triangle, and throat region.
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
  fillEllipse,
  makeColors,
  makeSizes,
  makePhases,
  concat,
  pointCount,
} from '../utils';

export function createENT(): DepartmentResult {
  const group = new Group();

  /* ── Head outline ── */
  const head = sampleEllipse(0, 0.3, 0.35, 0.42, 80, 0.02);

  /* ── Neck ── */
  const neckL = sampleLine(-0.14, -0.1, -0.12, -0.45, 18, 0.02);
  const neckR = sampleLine(0.14, -0.1, 0.12, -0.45, 18, 0.02);

  /* ── Shoulder hint ── */
  const shoulderL = sampleArc(-0.3, -0.48, 0.25, 0.08, Math.PI * 0.2, Math.PI * 0.8, 15, 0.02);
  const shoulderR = sampleArc(0.3, -0.48, 0.25, 0.08, Math.PI * 0.2, Math.PI * 0.8, 15, 0.02);

  /* ── Eyes (simple) ── */
  const eyeL = sampleEllipse(-0.13, 0.38, 0.06, 0.035, 12, 0.012);
  const eyeR = sampleEllipse(0.13, 0.38, 0.06, 0.035, 12, 0.012);

  /* ── Mouth line ── */
  const mouth = sampleArc(0, 0.15, 0.1, 0.04, Math.PI * 0.1, Math.PI * 0.9, 10, 0.015);

  const basePos = concat(head, neckL, neckR, shoulderL, shoulderR, eyeL, eyeR, mouth);
  const baseCount = pointCount(basePos);

  /* ── Ears (highlighted) ── */
  const earL = sampleArc(-0.38, 0.3, 0.07, 0.12, Math.PI * 0.5, Math.PI * 1.5, 18, 0.015);
  const earLInner = sampleArc(-0.36, 0.3, 0.04, 0.08, Math.PI * 0.6, Math.PI * 1.4, 10, 0.012);
  const earR = sampleArc(0.38, 0.3, 0.07, 0.12, -Math.PI * 0.5, Math.PI * 0.5, 18, 0.015);
  const earRInner = sampleArc(0.36, 0.3, 0.04, 0.08, -Math.PI * 0.4, Math.PI * 0.4, 10, 0.012);

  /* ── Nose (highlighted) ── */
  const noseBridge = sampleLine(0, 0.4, 0, 0.22, 12, 0.015);
  const noseL = sampleLine(0, 0.22, -0.05, 0.18, 6, 0.012);
  const noseR = sampleLine(0, 0.22, 0.05, 0.18, 6, 0.012);
  const nostrilL = sampleArc(-0.03, 0.18, 0.025, 0.015, Math.PI * 0.3, Math.PI * 1.2, 6, 0.01);
  const nostrilR = sampleArc(0.03, 0.18, 0.025, 0.015, -Math.PI * 0.2, Math.PI * 0.7, 6, 0.01);

  /* ── Throat (highlighted — internal area below chin) ── */
  const throat = fillEllipse(0, -0.15, 0.08, 0.15, 35);
  const throatOutline = sampleEllipse(0, -0.15, 0.08, 0.15, 20, 0.015);

  const earPos = concat(earL, earLInner, earR, earRInner);
  const nosePos = concat(noseBridge, noseL, noseR, nostrilL, nostrilR);
  const throatPos = concat(throat, throatOutline);

  const earCount = pointCount(earPos);
  const noseCount = pointCount(nosePos);
  const throatCount = pointCount(throatPos);

  const allPos = concat(basePos, earPos, nosePos, throatPos);
  const total = baseCount + earCount + noseCount + throatCount;

  const colors = concat(
    makeColors(baseCount, COLORS.base),
    makeColors(earCount, COLORS.cyan),
    makeColors(noseCount, COLORS.softCyan),
    makeColors(throatCount, COLORS.blue),
  );
  const sizes = concat(
    makeSizes(baseCount, 2.8, 0.3),
    makeSizes(earCount, 3.5, 0.25),
    makeSizes(noseCount, 3.2, 0.25),
    makeSizes(throatCount, 3.0, 0.3),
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

    // Cycle highlight pulse between ears → nose → throat
    const cycle = time * 0.3;
    const earPulse = 1.0 + Math.max(0, Math.sin(cycle * Math.PI * 2)) * 0.3;
    const nosePulse = 1.0 + Math.max(0, Math.sin((cycle - 0.33) * Math.PI * 2)) * 0.3;
    const throatPulse = 1.0 + Math.max(0, Math.sin((cycle - 0.66) * Math.PI * 2)) * 0.3;

    for (let i = baseCount; i < baseCount + earCount; i++) {
      (sizeAttr.array as Float32Array)[i] = baseSizes[i] * earPulse;
    }
    for (let i = baseCount + earCount; i < baseCount + earCount + noseCount; i++) {
      (sizeAttr.array as Float32Array)[i] = baseSizes[i] * nosePulse;
    }
    for (let i = baseCount + earCount + noseCount; i < total; i++) {
      (sizeAttr.array as Float32Array)[i] = baseSizes[i] * throatPulse;
    }
    sizeAttr.needsUpdate = true;
  }

  function dispose(): void {
    points.geometry.dispose();
    material.dispose();
  }

  return { group, animate, dispose };
}
