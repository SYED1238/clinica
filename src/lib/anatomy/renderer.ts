/**
 * Core Three.js anatomy renderer.
 *
 * Provides:
 * - Shared types (DepartmentResult / DepartmentFactory)
 * - Particle and line helper creators
 * - The main AnatomyRenderer class that manages WebGL lifecycle,
 *   animation, mouse/touch parallax, breathing, and ambient particles.
 */

import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  Points,
  BufferGeometry,
  Float32BufferAttribute,
  ShaderMaterial,
  AdditiveBlending,
  LineSegments,
  LineBasicMaterial,
  Group,
  Color,
} from 'three';

/* ─── Types ─── */

export interface DepartmentResult {
  group: Group;
  animate: (time: number) => void;
  dispose: () => void;
}

export type DepartmentFactory = () => DepartmentResult;

/* ─── Shaders ─── */

const VERT = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;

  uniform float uTime;
  uniform float uBreathScale;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = color;

    vec3 pos = position;
    // Breathing
    pos.xy *= uBreathScale;
    // Subtle float
    pos.x += sin(uTime * 0.5 + aPhase * 6.2832) * 0.004;
    pos.y += cos(uTime * 0.4 + aPhase * 4.17)   * 0.004;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * (16.0 / -mv.z);
    gl_Position  = projectionMatrix * mv;

    vAlpha = 0.65 + 0.35 * (0.5 + 0.5 * sin(uTime * 0.6 + aPhase * 6.2832));
  }
`;

const FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.15, d) * vAlpha;
    gl_FragColor = vec4(vColor, a);
  }
`;

/* ─── Helpers ─── */

/** Create a ShaderMaterial for point particles. */
export function createPointsMaterial(): ShaderMaterial {
  return new ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms: {
      uTime: { value: 0 },
      uBreathScale: { value: 1.0 },
    },
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
}

/**
 * Build a `Points` object from flat arrays.
 * @returns The Points mesh and its ShaderMaterial for later uniform updates.
 */
export function createParticles(
  positions: Float32Array,
  colors: Float32Array,
  sizes: Float32Array,
  phases: Float32Array,
): { points: Points; material: ShaderMaterial } {
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new Float32BufferAttribute(colors, 3));
  geo.setAttribute('aSize', new Float32BufferAttribute(sizes, 1));
  geo.setAttribute('aPhase', new Float32BufferAttribute(phases, 1));

  const mat = createPointsMaterial();
  return { points: new Points(geo, mat), material: mat };
}

/**
 * Build a `LineSegments` object from flat arrays.
 */
export function createLines(
  positions: Float32Array,
  colors: Float32Array,
  opacity = 0.25,
): { lines: LineSegments; material: LineBasicMaterial } {
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geo.setAttribute('color', new Float32BufferAttribute(colors, 3));

  const mat = new LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity,
    blending: AdditiveBlending,
    depthWrite: false,
  });
  return { lines: new LineSegments(geo, mat), material: mat };
}

/* ─── Ambient Particles ─── */

function createAmbientParticles(): { points: Points; material: ShaderMaterial } {
  const count = 25;
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const siz = new Float32Array(count);
  const pha = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 2.4;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 2.4;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 0.6;
    col[i * 3] = 0.3;
    col[i * 3 + 1] = 0.4;
    col[i * 3 + 2] = 0.52;
    siz[i] = 1.5 + Math.random() * 1.5;
    pha[i] = Math.random();
  }

  return createParticles(pos, col, siz, pha);
}

/* ─── Renderer Class ─── */

export class AnatomyRenderer {
  private renderer: WebGLRenderer;
  private scene: Scene;
  private camera: PerspectiveCamera;
  private animId: number | null = null;
  private dept: DepartmentResult | null = null;
  private ambient: { points: Points; material: ShaderMaterial };
  private startTime = 0;
  private targetRotX = 0;
  private targetRotY = 0;
  private currentRotX = 0;
  private currentRotY = 0;
  private _visible = false;
  private _reducedMotion: boolean;
  private _disposed = false;

  constructor(
    private canvas: HTMLCanvasElement,
    width: number,
    height: number,
    reducedMotion = false,
  ) {
    this._reducedMotion = reducedMotion;

    this.renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height, false);
    this.renderer.setClearColor(0x000000, 0);

    this.camera = new PerspectiveCamera(50, 1, 0.1, 100);
    this.camera.position.set(0, 0, 3);

    this.scene = new Scene();

    // Ambient floating particles
    this.ambient = createAmbientParticles();
    this.scene.add(this.ambient.points);

    this.startTime = performance.now() * 0.001;
  }

  /** Load a department visualization into the scene. */
  loadDepartment(factory: DepartmentFactory): void {
    // Dispose previous department
    if (this.dept) {
      this.scene.remove(this.dept.group);
      this.dept.dispose();
      this.dept = null;
    }

    this.dept = factory();
    this.scene.add(this.dept.group);

    // If reduced motion, render one static frame
    if (this._reducedMotion) {
      this.renderFrame(0);
    }
  }

  /** Start / resume the animation loop. */
  setVisible(visible: boolean): void {
    this._visible = visible;
    if (visible && !this._reducedMotion && this.animId === null) {
      this.tick();
    } else if (!visible && this.animId !== null) {
      cancelAnimationFrame(this.animId);
      this.animId = null;
    }
  }

  /** Called on mouse move or touch move — normalized to [-1, 1]. */
  onPointerMove(nx: number, ny: number): void {
    if (this._reducedMotion) return;
    const maxRad = 0.105; // ≈ 6°
    this.targetRotY = nx * maxRad;
    this.targetRotX = -ny * maxRad;
  }

  /** Update renderer and camera on resize. */
  resize(width: number, height: number): void {
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  /** Full cleanup. */
  dispose(): void {
    if (this._disposed) return;
    this._disposed = true;

    if (this.animId !== null) cancelAnimationFrame(this.animId);

    if (this.dept) {
      this.scene.remove(this.dept.group);
      this.dept.dispose();
    }

    this.ambient.points.geometry.dispose();
    this.ambient.material.dispose();
    this.scene.remove(this.ambient.points);

    this.renderer.dispose();
  }

  /* ─── Private ─── */

  private tick = (): void => {
    if (this._disposed || !this._visible) {
      this.animId = null;
      return;
    }
    this.animId = requestAnimationFrame(this.tick);
    const elapsed = performance.now() * 0.001 - this.startTime;
    this.renderFrame(elapsed);
  };

  private renderFrame(time: number): void {
    // Smooth parallax lerp
    this.currentRotX += (this.targetRotX - this.currentRotX) * 0.06;
    this.currentRotY += (this.targetRotY - this.currentRotY) * 0.06;

    // Slow camera drift
    const drift = this._reducedMotion ? 0 : Math.sin(time * 0.15) * 0.035;

    this.scene.rotation.x = this.currentRotX;
    this.scene.rotation.y = this.currentRotY + drift;

    // Update breathing
    const breath = this._reducedMotion ? 1.0 : 1.0 + Math.sin(time * 1.57) * 0.012;

    // Update ambient material
    this.ambient.material.uniforms.uTime.value = time;
    this.ambient.material.uniforms.uBreathScale.value = breath;

    // Department animate
    if (this.dept) {
      this.dept.animate(time);
    }

    this.renderer.render(this.scene, this.camera);
  }
}
