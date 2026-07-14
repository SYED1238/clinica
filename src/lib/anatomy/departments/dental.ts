/**
 * Dental — Head silhouette focused on teeth and jaw.
 *
 * ~550 particles. Head outline with dental arch (upper/lower teeth rows),
 * jaw shape, and gentle pulse animation.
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

export function createDental(): DepartmentResult {
  const group = new Group();

  /* ── Head outline ── */
  const head = sampleEllipse(0, 0.25, 0.38, 0.48, 70, 0.02);

  /* ── Eyes (simple dots) ── */
  const eyeL = fillEllipse(-0.13, 0.35, 0.03, 0.02, 5);
  const eyeR = fillEllipse(0.13, 0.35, 0.03, 0.02, 5);

  /* ── Nose ── */
  const nose = sampleLine(0, 0.28, 0, 0.15, 6, 0.012);

  /* ── Neck ── */
  const neckL = sampleLine(-0.1, -0.2, -0.1, -0.42, 12, 0.015);
  const neckR = sampleLine(0.1, -0.2, 0.1, -0.42, 12, 0.015);

  const basePos = concat(head, eyeL, eyeR, nose, neckL, neckR);
  const baseCount = pointCount(basePos);

  /* ── Jaw outline (highlighted) ── */
  const jawLine = sampleArc(0, 0.05, 0.28, 0.22, -Math.PI * 0.85, -Math.PI * 0.15, 30, 0.02);
  const jawSideL = sampleLine(-0.28, 0.22, -0.26, 0.05, 10, 0.015);
  const jawSideR = sampleLine(0.28, 0.22, 0.26, 0.05, 10, 0.015);

  /* ── Upper teeth arc ── */
  const upperTeeth: number[] = [];
  const upperCount = 14;
  for (let i = 0; i < upperCount; i++) {
    const t = Math.PI * 0.2 + (Math.PI * 0.6) * (i / (upperCount - 1));
    const rx = 0.18;
    const ry = 0.08;
    upperTeeth.push(
      Math.cos(t) * rx + (Math.random() - 0.5) * 0.01,
      0.06 + Math.sin(t) * ry + (Math.random() - 0.5) * 0.01,
      (Math.random() - 0.5) * 0.03,
    );
    // Tooth body (small box approximation)
    upperTeeth.push(
      Math.cos(t) * rx + (Math.random() - 0.5) * 0.008,
      0.06 + Math.sin(t) * ry + 0.025 + (Math.random() - 0.5) * 0.008,
      (Math.random() - 0.5) * 0.02,
    );
  }

  /* ── Lower teeth arc ── */
  const lowerTeeth: number[] = [];
  const lowerCount = 14;
  for (let i = 0; i < lowerCount; i++) {
    const t = -Math.PI * 0.2 - (Math.PI * 0.6) * (i / (lowerCount - 1));
    const rx = 0.16;
    const ry = 0.07;
    lowerTeeth.push(
      Math.cos(t) * rx + (Math.random() - 0.5) * 0.01,
      0.0 + Math.sin(t) * ry + (Math.random() - 0.5) * 0.01,
      (Math.random() - 0.5) * 0.03,
    );
    lowerTeeth.push(
      Math.cos(t) * rx + (Math.random() - 0.5) * 0.008,
      0.0 + Math.sin(t) * ry - 0.025 + (Math.random() - 0.5) * 0.008,
      (Math.random() - 0.5) * 0.02,
    );
  }

  /* ── Gum line ── */
  const gumUpper = sampleArc(0, 0.06, 0.2, 0.1, Math.PI * 0.15, Math.PI * 0.85, 15, 0.015);
  const gumLower = sampleArc(0, 0.0, 0.18, 0.08, -Math.PI * 0.8, -Math.PI * 0.2, 12, 0.015);

  const jawPos = concat(jawLine, jawSideL, jawSideR);
  const teethPos = concat(upperTeeth, lowerTeeth, gumUpper, gumLower);
  const jawCount = pointCount(jawPos);
  const teethCount = pointCount(teethPos);

  /* ── Combine ── */
  const allPos = concat(basePos, jawPos, teethPos);
  const total = baseCount + jawCount + teethCount;

  const colors = concat(
    makeColors(baseCount, COLORS.base),
    makeColors(jawCount, COLORS.softCyan),
    makeColors(teethCount, COLORS.white),
  );
  const sizes = concat(
    makeSizes(baseCount, 2.5, 0.3),
    makeSizes(jawCount, 3.0, 0.25),
    makeSizes(teethCount, 3.5, 0.2),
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

    // Teeth shimmer
    const pulse = 1.0 + Math.sin(time * 1.0) * 0.15;
    for (let i = baseCount + jawCount; i < total; i++) {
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
