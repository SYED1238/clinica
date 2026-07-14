/**
 * Fallback — DNA double helix for departments without a specific visualization.
 *
 * ~400 particles forming a rotating double helix with
 * connection rungs between the strands.
 */

import { Group } from 'three';
import {
  type DepartmentResult,
  createParticles,
  createLines,
} from '../renderer';
import {
  COLORS,
  makeColors,
  makeSizes,
  makePhases,
  concat,
  pointCount,
} from '../utils';

export function createFallback(): DepartmentResult {
  const group = new Group();

  const strandCount = 80;
  const helixHeight = 1.8;
  const radius = 0.25;
  const turns = 2.5;

  /* ── Strand A ── */
  const strandA: number[] = [];
  for (let i = 0; i < strandCount; i++) {
    const t = i / (strandCount - 1);
    const angle = t * Math.PI * 2 * turns;
    strandA.push(
      Math.cos(angle) * radius + (Math.random() - 0.5) * 0.015,
      (t - 0.5) * helixHeight + (Math.random() - 0.5) * 0.015,
      Math.sin(angle) * radius + (Math.random() - 0.5) * 0.015,
    );
  }

  /* ── Strand B (offset by PI) ── */
  const strandB: number[] = [];
  for (let i = 0; i < strandCount; i++) {
    const t = i / (strandCount - 1);
    const angle = t * Math.PI * 2 * turns + Math.PI;
    strandB.push(
      Math.cos(angle) * radius + (Math.random() - 0.5) * 0.015,
      (t - 0.5) * helixHeight + (Math.random() - 0.5) * 0.015,
      Math.sin(angle) * radius + (Math.random() - 0.5) * 0.015,
    );
  }

  /* ── Base pair rungs (every 4th point) ── */
  const rungPoints: number[] = [];
  const rungLinePos: number[] = [];
  const rungLineCol: number[] = [];
  for (let i = 0; i < strandCount; i += 4) {
    const ai = i * 3;
    const bi = i * 3;
    // Midpoint particle
    const mx = (strandA[ai] + strandB[bi]) * 0.5;
    const my = (strandA[ai + 1] + strandB[bi + 1]) * 0.5;
    const mz = (strandA[ai + 2] + strandB[bi + 2]) * 0.5;
    rungPoints.push(mx, my, mz);

    // Line segments
    rungLinePos.push(
      strandA[ai], strandA[ai + 1], strandA[ai + 2],
      strandB[bi], strandB[bi + 1], strandB[bi + 2],
    );
    rungLineCol.push(
      0.1, 0.42, 0.71,
      0.1, 0.42, 0.71,
    );
  }

  const rungCount = pointCount(rungPoints);

  /* ── Combine ── */
  const allPos = concat(strandA, strandB, rungPoints);
  const total = strandCount + strandCount + rungCount;

  const colors = concat(
    makeColors(strandCount, COLORS.cyan),
    makeColors(strandCount, COLORS.softCyan),
    makeColors(rungCount, COLORS.blue),
  );
  const sizes = concat(
    makeSizes(strandCount, 3.5, 0.25),
    makeSizes(strandCount, 3.5, 0.25),
    makeSizes(rungCount, 2.5, 0.3),
  );
  const phases = makePhases(total);

  const { points, material } = createParticles(
    new Float32Array(allPos),
    new Float32Array(colors),
    new Float32Array(sizes),
    new Float32Array(phases),
  );
  group.add(points);

  // Rungs
  let linesObj: ReturnType<typeof createLines> | null = null;
  if (rungLinePos.length > 0) {
    linesObj = createLines(
      new Float32Array(rungLinePos),
      new Float32Array(rungLineCol),
      0.12,
    );
    group.add(linesObj.lines);
  }

  /* ── Animate ── */
  function animate(time: number): void {
    material.uniforms.uTime.value = time;
    material.uniforms.uBreathScale.value = 1.0;

    // Slow rotation around Y
    group.rotation.y = time * 0.15;

    // Subtle line opacity pulse
    if (linesObj) {
      linesObj.material.opacity = 0.08 + Math.sin(time * 1.0) * 0.06;
    }
  }

  function dispose(): void {
    points.geometry.dispose();
    material.dispose();
    if (linesObj) {
      linesObj.lines.geometry.dispose();
      linesObj.material.dispose();
    }
  }

  return { group, animate, dispose };
}
