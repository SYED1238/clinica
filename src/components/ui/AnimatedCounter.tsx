"use client";

import { useInView } from "@/hooks/useInView";
import { useEffect, useState, useRef, useCallback } from "react";

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  end,
  suffix = "",
  duration = 2000,
  className = "",
}: AnimatedCounterProps) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const [count, setCount] = useState(0);
  const hasAnimated = useRef(false);

  const animate = useCallback(() => {
    if (hasAnimated.current) return;
    hasAnimated.current = true;

    const startTime = performance.now();
    const isDecimal = end % 1 !== 0;

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * end;
      setCount(isDecimal ? Math.round(current * 10) / 10 : Math.round(current));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [end, duration]);

  useEffect(() => {
    if (inView) animate();
  }, [inView, animate]);

  return (
    <span ref={ref} className={className}>
      {end % 1 !== 0 ? count.toFixed(1) : count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}
