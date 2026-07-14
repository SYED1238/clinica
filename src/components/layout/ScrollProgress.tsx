"use client";

import { useScrollPosition } from "@/hooks/useScrollPosition";

export function ScrollProgress() {
  const { scrollProgress } = useScrollPosition();

  return (
    <div className="scroll-progress" role="progressbar" aria-valuenow={Math.round(scrollProgress * 100)} aria-valuemin={0} aria-valuemax={100} aria-label="Page scroll progress">
      <div
        className="scroll-progress-bar"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
    </div>
  );
}
