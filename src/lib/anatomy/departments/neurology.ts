/**
 * Neurology — Brain silhouette with neural connections and travelling pulses.
 *
 * ~700 particles. Brain outlined with bumpy ellipse, internal folds,
 * and animated connection lines with colour pulses.
 */

import { Group } from 'three';
import {
  type DepartmentResult,
  createParticles,
  createLines,
} from '../renderer';
import {
  COLORS,
  sampleEllipse,
  sampleArc,
  fillEllipse,
  sampleLine,
  makeColors,
  makeSizes,
  makePhases,
  concat,
  pointCount,
} from '../utils';

export function createNeurology(): DepartmentResult {
  const group = new Group();

  /* ── Brain outline (bumpy ellipse) ── */
  const brainOutline: number[] = [];
  const outlineCount = 120;
  for (let i = 0; i < outlineCount; i++) {
    const t = (i / outlineCount) * Math.PI * 2;
    const bump = 1 + Math.sin(t * 6) * 0.06 + Math.sin(t * 10) * 0.03;
    const rx = 0.55 * bump;
    const ry = 0.48 * bump;
    brainOutline.push(
      Math.cos(t) * rx + (Math.random() - 0.5) * 0.02,
      0.05 + Math.sin(t) * ry + (Math.random() - 0.5) * 0.02,
      (Math.random() - 0.5) * 0.06,
    );
  }

  /* ── Brain midline (corpus callosum area) ── */
  const midline = sampleLine(0, 0.45, 0, -0.35, 25, 0.03);

  /* ── Internal folds (sulci) ── */
  const fold1 = sampleArc(-0.15, 0.15, 0.25, 0.2, 0.3, 2.5, 20, 0.025);
  const fold2 = sampleArc(0.15, 0.2, 0.22, 0.18, 0.8, 2.8, 18, 0.025);
  const fold3 = sampleArc(-0.1, -0.05, 0.2, 0.15, -0.5, 1.5, 15, 0.025);
  const fold4 = sampleArc(0.1, 0.0, 0.18, 0.12, -0.8, 1.2, 12, 0.025);

  /* ── Brain fill (sparse interior) ── */
  const fill = fillEllipse(0, 0.05, 0.42, 0.38, 120);

  /* ── Brain stem ── */
  const stem = sampleLine(0, -0.35, 0, -0.65, 20, 0.025);
  const stemBase = sampleEllipse(0, -0.65, 0.08, 0.04, 12, 0.02);

  /* ── Cerebellum (small bumpy area at back-bottom) ── */
  const cerebellum: number[] = [];
  for (let i = 0; i < 35; i++) {
    const t = (i / 35) * Math.PI + Math.PI;
    const bump = 1 + Math.sin(t * 8) * 0.08;
    cerebellum.push(
      Math.cos(t) * 0.18 * bump + (Math.random() - 0.5) * 0.02,
      -0.38 + Math.sin(t) * 0.12 * bump + (Math.random() - 0.5) * 0.02,
      (Math.random() - 0.5) * 0.04,
    );
  }

  /* ── Combine ── */
  const brainPos = concat(brainOutline, midline, fold1, fold2, fold3, fold4, fill, stem, stemBase, cerebellum);
  const brainCount = pointCount(brainPos);

  /* ── Highlight nodes (synapse points) ── */
  const synapsePositions: number[] = [];
  const synapseCount = 30;
  for (let i = 0; i < synapseCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * 0.4;
    synapsePositions.push(
      Math.cos(angle) * r,
      0.05 + Math.sin(angle) * r * 0.85,
      (Math.random() - 0.5) * 0.04,
    );
  }
  const synCount = pointCount(synapsePositions);

  const allPos = concat(brainPos, synapsePositions);
  const total = brainCount + synCount;

  const colors = concat(
    makeColors(brainCount, COLORS.base),
    makeColors(synCount, COLORS.cyan),
  );
  const sizes = concat(
    makeSizes(brainCount, 2.8, 0.3),
    makeSizes(synCount, 4.5, 0.3),
  );
  const phases = makePhases(total);

  const { points, material } = createParticles(
    new Float32Array(allPos),
    new Float32Array(colors),
    new Float32Array(sizes),
    new Float32Array(phases),
  );
  group.add(points);

  /* ── Neural connections (animated lines) ── */
  // Random connections between synapse points
  const linePairs: number[] = [];
  const lineColors: number[] = [];
  const connectionCount = 20;
  for (let i = 0; i < connectionCount; i++) {
    const a = Math.floor(Math.random() * synCount);
    const b = Math.floor(Math.random() * synCount);
    if (a === b) continue;
    const ai = brainCount * 3 + a * 3;
    const bi = brainCount * 3 + b * 3;
    const posArr = allPos;
    linePairs.push(
      posArr[ai], posArr[ai + 1], posArr[ai + 2],
      posArr[bi], posArr[bi + 1], posArr[bi + 2],
    );
    lineColors.push(
      0.0, 0.6, 0.7,
      0.0, 0.6, 0.7,
    );
  }

  let linesObj: ReturnType<typeof createLines> | null = null;
  if (linePairs.length > 0) {
    linesObj = createLines(
      new Float32Array(linePairs),
      new Float32Array(lineColors),
      0.15,
    );
    group.add(linesObj.lines);
  }

  /* ── Animate ── */
  const colorAttr = points.geometry.getAttribute('color');
  const baseColors = new Float32Array(colors);

  function animate(time: number): void {
    material.uniforms.uTime.value = time;
    material.uniforms.uBreathScale.value = 1.0 + Math.sin(time * 1.57) * 0.01;

    // Travelling pulse through synapse points
    const pulsePos = (time * 0.4) % 1.0;
    for (let i = 0; i < synCount; i++) {
      const phase = i / synCount;
      const dist = Math.abs(phase - pulsePos);
      const intensity = Math.max(0, 1.0 - dist * 6.0);
      const ci = (brainCount + i) * 3;
      (colorAttr.array as Float32Array)[ci] = baseColors[ci] + intensity * 0.5;
      (colorAttr.array as Float32Array)[ci + 1] = baseColors[ci + 1] + intensity * 0.3;
      (colorAttr.array as Float32Array)[ci + 2] = baseColors[ci + 2] + intensity * 0.2;
    }
    colorAttr.needsUpdate = true;

    // Line opacity pulse
    if (linesObj) {
      linesObj.material.opacity = 0.08 + Math.sin(time * 1.5) * 0.08;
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
