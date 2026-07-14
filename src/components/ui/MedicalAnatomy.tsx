'use client';

/**
 * MedicalAnatomy — Lightweight interactive WebGL anatomical visualization.
 *
 * Usage:
 *   <MedicalAnatomy department="cardiology" />
 *
 * Features:
 * - Lazy loads Three.js canvas when section enters viewport
 * - Pauses animation when offscreen
 * - Respects prefers-reduced-motion
 * - Mouse/touch parallax (±6°)
 * - Responsive sizing (450/360/280 px)
 * - Cleans up all WebGL resources on unmount
 */

import React, { useRef, useEffect, useState, useCallback } from 'react';

interface MedicalAnatomyProps {
  department: string;
}

export function MedicalAnatomy({ department }: MedicalAnatomyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<import('@/lib/anatomy/renderer').AnatomyRenderer | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  /* ── Lazy load trigger: load Three.js when container nears viewport ── */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* ── Visibility tracking: pause/resume animation ── */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* ── Sync visibility with renderer ── */
  useEffect(() => {
    rendererRef.current?.setVisible(isVisible);
  }, [isVisible]);

  /* ── Initialize renderer once shouldLoad is true ── */
  useEffect(() => {
    if (!shouldLoad || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rect = container.getBoundingClientRect();
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);

    let renderer: import('@/lib/anatomy/renderer').AnatomyRenderer | null = null;

    // Dynamic import of Three.js renderer + department
    Promise.all([
      import('@/lib/anatomy/renderer'),
      import('@/lib/anatomy/departments'),
    ]).then(([{ AnatomyRenderer }, { getDepartmentFactory }]) => {
      if (!canvasRef.current) return; // unmounted

      renderer = new AnatomyRenderer(canvas, w, h, reducedMotion);
      rendererRef.current = renderer;

      const factory = getDepartmentFactory(department);
      renderer.loadDepartment(factory);
      renderer.setVisible(isVisible);
    });

    return () => {
      if (renderer) {
        renderer.dispose();
        rendererRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldLoad, department]);

  /* ── Mouse parallax ── */
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const r = rendererRef.current;
    if (!r) return;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    r.onPointerMove(nx, ny);
  }, []);

  const handleMouseLeave = useCallback(() => {
    rendererRef.current?.onPointerMove(0, 0);
  }, []);

  /* ── Touch drag ── */
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    const r = rendererRef.current;
    const start = touchStart.current;
    if (!r || !start) return;
    const t = e.touches[0];
    const dx = (t.clientX - start.x) / 150;
    const dy = (t.clientY - start.y) / 150;
    r.onPointerMove(
      Math.max(-1, Math.min(1, dx)),
      Math.max(-1, Math.min(1, dy)),
    );
  }, []);

  const handleTouchEnd = useCallback(() => {
    touchStart.current = null;
    rendererRef.current?.onPointerMove(0, 0);
  }, []);

  /* ── Resize observer ── */
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ro = new ResizeObserver(([entry]) => {
      const r = rendererRef.current;
      if (!r) return;
      const { width, height } = entry.contentRect;
      r.resize(Math.round(width), Math.round(height));
    });

    ro.observe(container);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="medical-anatomy-container"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      aria-hidden="true"
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: 'var(--anatomy-size, 280px)',
        aspectRatio: '1',
        margin: '0 auto',
        overflow: 'hidden',
        borderRadius: 'var(--radius-lg, 16px)',
        background: 'radial-gradient(circle at 50% 50%, #0d1e36 0%, #07101d 100%)',
        border: '1px solid rgba(61, 184, 193, 0.15)',
        boxShadow: '0 12px 40px rgba(5, 11, 20, 0.4), inset 0 0 20px rgba(26, 107, 181, 0.15)',
      }}
    >
      {/* Subtle radial medical glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          background:
            'radial-gradient(circle at 50% 45%, rgba(61, 184, 193, 0.12) 0%, rgba(26, 107, 181, 0.04) 50%, transparent 80%)',
          pointerEvents: 'none',
        }}
      />

      {shouldLoad && (
        <canvas
          ref={canvasRef}
          style={{
            display: 'block',
            width: '100%',
            height: '100%',
          }}
        />
      )}
    </div>
  );
}
