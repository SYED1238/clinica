/**
 * Shared particle generation utilities for anatomical visualizations.
 * Pure math — no Three.js imports to keep tree-shaking clean.
 */

/* ─── Color Palette ─── */
export type ColorTuple = readonly [number, number, number];

export const COLORS = {
  /** Cool medical white-blue — base particle color */
  base: [0.78, 0.86, 0.94] as ColorTuple,
  /** Cyan accent — connections, highlights */
  cyan: [0.0, 0.78, 0.86] as ColorTuple,
  /** Soft cyan — less saturated variant */
  softCyan: [0.4, 0.8, 0.9] as ColorTuple,
  /** Medical blue — matches --primary */
  blue: [0.1, 0.42, 0.71] as ColorTuple,
  /** Soft red — active organ */
  red: [0.86, 0.29, 0.29] as ColorTuple,
  /** Warm peach — pediatrics */
  warm: [1.0, 0.78, 0.63] as ColorTuple,
  /** Near white */
  white: [0.9, 0.92, 0.95] as ColorTuple,
  /** Dim — background ambient particles */
  dim: [0.35, 0.45, 0.55] as ColorTuple,
} as const;

/* ─── Shape Samplers ─── */

/** Sample points along an ellipse outline. */
export function sampleEllipse(
  cx: number, cy: number, rx: number, ry: number,
  count: number, spread = 0.02,
): number[] {
  const pts: number[] = [];
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2;
    pts.push(
      cx + Math.cos(t) * rx + (Math.random() - 0.5) * spread,
      cy + Math.sin(t) * ry + (Math.random() - 0.5) * spread,
      (Math.random() - 0.5) * 0.05,
    );
  }
  return pts;
}

/** Sample points along an arc (partial ellipse). */
export function sampleArc(
  cx: number, cy: number, rx: number, ry: number,
  startAngle: number, endAngle: number,
  count: number, spread = 0.02,
): number[] {
  const pts: number[] = [];
  for (let i = 0; i < count; i++) {
    const t = startAngle + (endAngle - startAngle) * (i / Math.max(1, count - 1));
    pts.push(
      cx + Math.cos(t) * rx + (Math.random() - 0.5) * spread,
      cy + Math.sin(t) * ry + (Math.random() - 0.5) * spread,
      (Math.random() - 0.5) * 0.05,
    );
  }
  return pts;
}

/** Sample points along a straight line segment. */
export function sampleLine(
  x1: number, y1: number, x2: number, y2: number,
  count: number, spread = 0.02,
): number[] {
  const pts: number[] = [];
  for (let i = 0; i < count; i++) {
    const t = count > 1 ? i / (count - 1) : 0.5;
    pts.push(
      x1 + (x2 - x1) * t + (Math.random() - 0.5) * spread,
      y1 + (y2 - y1) * t + (Math.random() - 0.5) * spread,
      (Math.random() - 0.5) * 0.05,
    );
  }
  return pts;
}

/** Fill an elliptical region with uniformly distributed points. */
export function fillEllipse(
  cx: number, cy: number, rx: number, ry: number, count: number,
): number[] {
  const pts: number[] = [];
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random());
    pts.push(
      cx + Math.cos(angle) * rx * r,
      cy + Math.sin(angle) * ry * r,
      (Math.random() - 0.5) * 0.05,
    );
  }
  return pts;
}

/** Sample points along a cubic Bézier curve. */
export function sampleBezier(
  p0: [number, number], p1: [number, number],
  p2: [number, number], p3: [number, number],
  count: number, spread = 0.02,
): number[] {
  const pts: number[] = [];
  for (let i = 0; i < count; i++) {
    const t = i / Math.max(1, count - 1);
    const mt = 1 - t;
    const mt2 = mt * mt;
    const mt3 = mt2 * mt;
    const t2 = t * t;
    const t3 = t2 * t;
    const x = mt3 * p0[0] + 3 * mt2 * t * p1[0] + 3 * mt * t2 * p2[0] + t3 * p3[0];
    const y = mt3 * p0[1] + 3 * mt2 * t * p1[1] + 3 * mt * t2 * p2[1] + t3 * p3[1];
    pts.push(
      x + (Math.random() - 0.5) * spread,
      y + (Math.random() - 0.5) * spread,
      (Math.random() - 0.5) * 0.05,
    );
  }
  return pts;
}

/** Sample points along a parametric heart curve (cardioid). */
export function sampleHeart(
  cx: number, cy: number, scale: number,
  count: number, spread = 0.01,
): number[] {
  const pts: number[] = [];
  for (let i = 0; i < count; i++) {
    const t = (i / count) * Math.PI * 2;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    pts.push(
      cx + (x * scale) / 17 + (Math.random() - 0.5) * spread,
      cy + (y * scale) / 17 + (Math.random() - 0.5) * spread,
      (Math.random() - 0.5) * 0.04,
    );
  }
  return pts;
}

/** Fill a heart shape with uniform random interior points. */
export function fillHeart(
  cx: number, cy: number, scale: number, count: number,
): number[] {
  const pts: number[] = [];
  let placed = 0;
  while (placed < count) {
    const px = (Math.random() - 0.5) * 2;
    const py = (Math.random() - 0.5) * 2;
    // Test inside cardioid approximation
    const x2 = px * px;
    const y2 = (py - Math.sqrt(Math.abs(px))) * (py - Math.sqrt(Math.abs(px)));
    if (x2 + y2 < 1.2) {
      pts.push(
        cx + px * scale * 0.5,
        cy + py * scale * 0.35,
        (Math.random() - 0.5) * 0.04,
      );
      placed++;
    }
  }
  return pts;
}

/** Sample along a polyline path (array of [x,y] points). */
export function samplePath(
  path: [number, number][], count: number, spread = 0.02,
): number[] {
  // Calculate segment lengths
  const segLens: number[] = [];
  let totalLen = 0;
  for (let i = 1; i < path.length; i++) {
    const dx = path[i][0] - path[i - 1][0];
    const dy = path[i][1] - path[i - 1][1];
    const len = Math.sqrt(dx * dx + dy * dy);
    segLens.push(len);
    totalLen += len;
  }

  const pts: number[] = [];
  for (let i = 0; i < count; i++) {
    let d = (i / Math.max(1, count - 1)) * totalLen;
    let segIdx = 0;
    while (segIdx < segLens.length - 1 && d > segLens[segIdx]) {
      d -= segLens[segIdx];
      segIdx++;
    }
    const t = segLens[segIdx] > 0 ? d / segLens[segIdx] : 0;
    const p0 = path[segIdx];
    const p1 = path[segIdx + 1];
    pts.push(
      p0[0] + (p1[0] - p0[0]) * t + (Math.random() - 0.5) * spread,
      p0[1] + (p1[1] - p0[1]) * t + (Math.random() - 0.5) * spread,
      (Math.random() - 0.5) * 0.05,
    );
  }
  return pts;
}

/* ─── Attribute Generators ─── */

/** Generate flat color array for `count` particles. */
export function makeColors(count: number, color: ColorTuple): number[] {
  const c: number[] = [];
  for (let i = 0; i < count; i++) c.push(color[0], color[1], color[2]);
  return c;
}

/** Generate per-particle sizes with random variation. */
export function makeSizes(count: number, base: number, variation = 0.3): number[] {
  const s: number[] = [];
  for (let i = 0; i < count; i++) s.push(base * (1 + (Math.random() - 0.5) * variation));
  return s;
}

/** Generate random phase offsets [0, 1) for animation variety. */
export function makePhases(count: number): number[] {
  const p: number[] = [];
  for (let i = 0; i < count; i++) p.push(Math.random());
  return p;
}

/** Concatenate multiple number arrays. */
export function concat(...arrays: number[][]): number[] {
  let total = 0;
  for (const a of arrays) total += a.length;
  const result = new Array<number>(total);
  let offset = 0;
  for (const a of arrays) {
    for (let i = 0; i < a.length; i++) result[offset + i] = a[i];
    offset += a.length;
  }
  return result;
}

/** Count number of 3D points in a flat positions array. */
export function pointCount(positions: number[]): number {
  return Math.floor(positions.length / 3);
}
