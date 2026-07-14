'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useInView } from '@/hooks/useInView';

export function PremiumMedicalIllustration() {
  const [inViewRef, inView] = useInView<HTMLDivElement>({ threshold: 0.05 });

  // Refs for each layer to apply CSS transforms directly for peak 60fps performance
  const doctorRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const clipboardRef = useRef<HTMLDivElement>(null);
  const bubbleRef = useRef<HTMLDivElement>(null);
  const shieldRef = useRef<HTMLDivElement>(null);
  const crossRef = useRef<HTMLDivElement>(null);
  const pillsRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);

  // Smooth mouse interpolation coordinates (LERP)
  const mouseCoords = useRef({ x: 0, y: 0 });
  const targetMouseCoords = useRef({ x: 0, y: 0 });
  const scrollYRef = useRef(0);

  // Responsiveness and preferences states
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Environmental detection
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touch = window.matchMedia('(hover: none)').matches;
    const mobile = window.innerWidth < 768;

    const timer = setTimeout(() => {
      setPrefersReducedMotion(reduced);
      setIsTouchDevice(touch);
      setIsMobile(mobile);
    }, 0);

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    // Disable parallax if reduced motion is requested
    if (prefersReducedMotion) return;

    // Track page scroll
    const handleScroll = () => {
      scrollYRef.current = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Track mouse coordinates normalized between -1 and 1
    const handleMouseMove = (e: MouseEvent) => {
      if (isTouchDevice) return;
      const { innerWidth, innerHeight } = window;
      targetMouseCoords.current = {
        x: (e.clientX / innerWidth) * 2 - 1,
        y: (e.clientY / innerHeight) * 2 - 1,
      };
    };

    if (!isTouchDevice) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    // Animation frame update loop
    let animId: number;
    const updateTransforms = () => {
      // Lerp coefficient for smooth easing
      mouseCoords.current.x += (targetMouseCoords.current.x - mouseCoords.current.x) * 0.08;
      mouseCoords.current.y += (targetMouseCoords.current.y - mouseCoords.current.y) * 0.08;

      const mx = mouseCoords.current.x;
      const my = mouseCoords.current.y;
      const sy = scrollYRef.current;

      // Amplitude reduction on mobile / tablets
      const mult = isMobile ? 0.4 : 1.0;

      // Apply GPU-accelerated translate3d transforms
      if (doctorRef.current) {
        const dx = mx * 4 * mult;
        const dy = my * 4 * mult;
        const scrollOffset = sy * -0.05; // 0.1x of standard scroll parallax
        doctorRef.current.style.transform = `translate3d(${dx}px, ${dy + scrollOffset}px, 0)`;
      }

      if (bodyRef.current) {
        const bx = mx * 6 * mult;
        const by = my * 6 * mult;
        const scrollOffset = sy * -0.08;
        bodyRef.current.style.transform = `translate3d(${bx}px, ${by + scrollOffset}px, 0)`;
      }

      if (clipboardRef.current) {
        const cx = mx * 16 * mult;
        const cy = my * 16 * mult;
        const rot = mx * 3 * mult;
        const scrollOffset = sy * -0.12;
        clipboardRef.current.style.transform = `translate3d(${cx}px, ${cy + scrollOffset}px, 0) rotate(${rot}deg)`;
      }

      if (bubbleRef.current) {
        const bx = mx * 18 * mult;
        const by = my * 18 * mult;
        const scrollOffset = sy * -0.15;
        bubbleRef.current.style.transform = `translate3d(${bx}px, ${by + scrollOffset}px, 0)`;
      }

      if (shieldRef.current) {
        const sx = mx * 12 * mult;
        const syVal = my * 12 * mult;
        const scrollOffset = sy * -0.25; // 0.25x scroll speed
        shieldRef.current.style.transform = `translate3d(${sx}px, ${syVal + scrollOffset}px, 0)`;
      }

      if (crossRef.current) {
        const cx = mx * 14 * mult;
        const cy = my * 14 * mult;
        const scrollOffset = sy * -0.1;
        crossRef.current.style.transform = `translate3d(${cx}px, ${cy + scrollOffset}px, 0)`;
      }

      if (pillsRef.current) {
        const px = mx * 20 * mult;
        const py = my * 20 * mult;
        const scrollOffset = sy * -0.18;
        pillsRef.current.style.transform = `translate3d(${px}px, ${py + scrollOffset}px, 0)`;
      }

      if (dotsRef.current) {
        const dx = mx * 8 * mult;
        const dy = my * 8 * mult;
        const scrollOffset = sy * -0.06;
        dotsRef.current.style.transform = `translate3d(${dx}px, ${dy + scrollOffset}px, 0)`;
      }

      animId = requestAnimationFrame(updateTransforms);
    };

    animId = requestAnimationFrame(updateTransforms);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('scroll', handleScroll);
      if (!isTouchDevice) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, [isTouchDevice, prefersReducedMotion, isMobile]);

  return (
    <div
      ref={inViewRef}
      className={`relative w-full aspect-[4/3] max-w-[420px] sm:max-w-[450px] min-h-[320px] sm:min-h-[400px] mx-auto overflow-visible select-none transition-all duration-1000 cubic-bezier(0.16, 1, 0.3, 1) ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[25px]'
      }`}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
    >
      {/* Inline styles for keyframe floating animations to keep it completely modular */}
      <style jsx global>{`
        @keyframes premiumFloatUp {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes premiumFloatDown {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(8px); }
        }
        @keyframes premiumRotateShield {
          0% { transform: rotate(-3deg); }
          100% { transform: rotate(3deg); }
        }
        @keyframes premiumPulseDot {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.2); }
        }
        @keyframes premiumDriftCross {
          0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
          50% { transform: translate(4px, -6px) rotate(5deg); }
        }
        @keyframes pillFloatOne {
          0%, 100% { transform: translateY(0px) rotate(-30deg); }
          50% { transform: translateY(-12px) rotate(-26deg); }
        }
        @keyframes pillFloatTwo {
          0%, 100% { transform: translateY(0px) rotate(45deg); }
          50% { transform: translateY(8px) rotate(52deg); }
        }
        .animate-float-bubble {
          animation: premiumFloatUp 5s ease-in-out infinite;
        }
        .animate-rotate-shield {
          animation: premiumRotateShield 8s ease-in-out infinite alternate;
        }
        .animate-float-cross {
          animation: premiumDriftCross 6s ease-in-out infinite;
        }
        .animate-pulse-dot {
          animation: premiumPulseDot 4s ease-in-out infinite;
        }
        .animate-pill-one {
          animation: pillFloatOne 7s ease-in-out infinite;
        }
        .animate-pill-two {
          animation: pillFloatTwo 5.5s ease-in-out infinite;
        }
      `}</style>

      {/* Background Soft Medical Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-secondary/5 to-transparent blur-3xl rounded-full -z-10 pointer-events-none scale-90" />

      {/* Layer 0: Floating Medical Dots (Base decoration) */}
      <div
        ref={dotsRef}
        className="absolute inset-0 pointer-events-none will-change-transform z-0"
      >
        <svg width="100%" height="100%" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="30" cy="40" r="3" fill="var(--secondary)" className="animate-pulse-dot" style={{ animationDelay: '0s' }} />
          <circle cx="170" cy="30" r="2" fill="var(--primary)" className="animate-pulse-dot" style={{ animationDelay: '1.2s' }} />
          <circle cx="160" cy="160" r="4" fill="var(--accent)" className="animate-pulse-dot" style={{ animationDelay: '2.5s' }} />
          <circle cx="20" cy="150" r="2.5" fill="var(--secondary)" className="animate-pulse-dot" style={{ animationDelay: '0.8s' }} />
          <circle cx="90" cy="15" r="1.5" fill="var(--primary)" className="animate-pulse-dot" style={{ animationDelay: '1.8s' }} />
          
          {/* Small star crosses in the background */}
          <path d="M120,95 L120,105 M115,100 L125,100" stroke="var(--primary)" strokeWidth="1" strokeLinecap="round" opacity="0.4" />
          <path d="M45,115 L45,123 M41,119 L49,119" stroke="var(--accent)" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
        </svg>
      </div>

      {/* Layer 1: Anatomical Body Wireframe (Deep background) */}
      <div
        ref={bodyRef}
        className="absolute left-[5%] top-[10%] w-[65%] h-[80%] pointer-events-none will-change-transform z-10"
      >
        <svg width="100%" height="100%" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bodyOutlineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--secondary)" stopOpacity="0.35" />
              <stop offset="50%" stopColor="var(--primary)" stopOpacity="0.15" />
              <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.02" />
            </linearGradient>
            <radialGradient id="heartGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--emergency)" stopOpacity="0.8" />
              <stop offset="100%" stopColor="var(--emergency)" stopOpacity="0" />
            </radialGradient>
          </defs>
          
          {/* Human anatomical grid silhouette */}
          <path
            d="M100,30 C108,30 115,37 115,45 C115,53 108,60 100,60 C92,60 85,53 85,45 C85,37 92,30 100,30 Z"
            stroke="url(#bodyOutlineGrad)"
            strokeWidth="1.5"
            fill="none"
          />
          <path
            d="M75,75 C75,65 125,65 125,75 L130,120 L118,120 L114,230 L102,230 L100,150 L98,230 L86,230 L82,120 L70,120 Z"
            stroke="url(#bodyOutlineGrad)"
            strokeWidth="1.5"
            fill="none"
          />

          {/* Highlighted connection nodes (representing vital organs) */}
          {/* Brain Node */}
          <circle cx="100" cy="45" r="3" fill="var(--secondary)" />
          {/* Heart Node (with pulse style glow) */}
          <circle cx="98" cy="92" r="12" fill="url(#heartGlow)" className="animate-pulse-dot" />
          <circle cx="98" cy="92" r="3.5" fill="var(--emergency)" />
          {/* Abdominal Node */}
          <circle cx="100" cy="125" r="2.5" fill="var(--accent)" />
          {/* Joint Nodes */}
          <circle cx="83" cy="78" r="2" fill="var(--primary)" opacity="0.6" />
          <circle cx="117" cy="78" r="2" fill="var(--primary)" opacity="0.6" />

          {/* Medical grid mapping lines */}
          <line x1="100" y1="45" x2="98" y2="92" stroke="var(--secondary)" strokeWidth="0.75" strokeDasharray="3,3" opacity="0.4" />
          <line x1="98" y1="92" x2="100" y2="125" stroke="var(--secondary)" strokeWidth="0.75" strokeDasharray="3,3" opacity="0.4" />
        </svg>
      </div>

      {/* Layer 2: Doctor Illustration (Base Foreground) */}
      <div
        ref={doctorRef}
        className="absolute left-[12%] top-[10%] w-[76%] h-[80%] pointer-events-none will-change-transform z-20 flex items-center justify-center"
      >
        <img
          src="/doctor-3d.png"
          alt="3D Doctor Illustration"
          className="w-full h-full object-contain filter drop-shadow-[0_20px_50px_rgba(0,112,243,0.22)]"
        />
      </div>

      {/* Layer 3: Heart Monitor Bubble (Floating overlay - Top Left) */}
      <div
        ref={bubbleRef}
        className="absolute left-[5%] top-[10%] w-[22%] aspect-square will-change-transform z-30"
      >
        <div className="animate-float-bubble w-full h-full">
          <svg width="100%" height="100%" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="bubbleBorder" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
                <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
              </linearGradient>
            </defs>
            {/* Bubble background glassmorphic effect */}
            <circle
              cx="45"
              cy="45"
              r="40"
              fill="rgba(255, 255, 255, 0.07)"
              stroke="url(#bubbleBorder)"
              strokeWidth="1.5"
              style={{
                backdropFilter: 'blur(8px)',
              }}
            />
            {/* ECG wave path */}
            <path
              d="M18,45 L30,45 L35,22 L41,68 L47,32 L53,50 L58,45 L72,45"
              stroke="var(--secondary)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="41" cy="68" r="3" fill="var(--secondary)" />
          </svg>
        </div>
      </div>

      {/* Layer 4: Clipboard (Interactive overlay - Bottom Left) */}
      <div
        ref={clipboardRef}
        className="absolute left-[8%] bottom-[12%] w-[20%] aspect-[8/9] will-change-transform z-30"
      >
        <div className="animate-float-bubble w-full h-full" style={{ animationDelay: '1.5s' }}>
          <svg width="100%" height="100%" viewBox="0 0 80 90" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Clipboard board */}
            <rect
              x="12"
              y="18"
              width="56"
              height="64"
              rx="8"
              fill="rgba(255, 255, 255, 0.05)"
              stroke="var(--primary)"
              strokeWidth="2.5"
              style={{ backdropFilter: 'blur(4px)' }}
            />
            {/* Metal holder clip */}
            <rect x="28" y="10" width="24" height="14" rx="4" fill="var(--primary-dark)" stroke="var(--primary)" strokeWidth="1.5" />
            
            {/* Lines of text */}
            <line x1="22" y1="38" x2="58" y2="38" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
            <line x1="22" y1="50" x2="48" y2="50" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
            <line x1="22" y1="62" x2="58" y2="62" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
            
            {/* Success Checkbox */}
            <circle cx="22" cy="74" r="3.5" fill="var(--accent)" />
            <line x1="30" y1="74" x2="52" y2="74" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
          </svg>
        </div>
      </div>

      {/* Layer 5: Shield of Protection (Floating overlay - Top Right) */}
      <div
        ref={shieldRef}
        className="absolute right-[8%] top-[12%] w-[22%] aspect-[9/10] will-change-transform z-30"
      >
        <div className="animate-rotate-shield w-full h-full">
          <svg width="100%" height="100%" viewBox="0 0 90 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="shieldBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--accent)" />
                <stop offset="100%" stopColor="var(--primary)" />
              </linearGradient>
            </defs>
            {/* Shield Outline */}
            <path
              d="M45,15 C60,15 75,10 75,10 C75,48 65,78 45,88 C25,78 15,48 15,10 C15,10 30,15 45,15 Z"
              fill="rgba(255, 255, 255, 0.05)"
              stroke="url(#shieldBorderGrad)"
              strokeWidth="2.5"
              style={{ backdropFilter: 'blur(4px)' }}
            />
            {/* Central Protection Cross */}
            <path
              d="M45,30 L45,58 M31,44 L59,44"
              stroke="url(#shieldBorderGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      {/* Layer 6: Medical Cross (Floating overlay - Middle Right) */}
      <div
        ref={crossRef}
        className="absolute right-[4%] top-[45%] w-[18%] aspect-square will-change-transform z-30"
      >
        <div className="animate-float-cross w-full h-full">
          <svg width="100%" height="100%" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="crossShadow">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="rgba(61,184,193,0.3)" />
              </filter>
            </defs>
            {/* Glowing bold medical cross */}
            <path
              d="M35,16 L35,54 M16,35 L54,35"
              stroke="var(--secondary)"
              strokeWidth="15"
              strokeLinecap="round"
              filter="url(#crossShadow)"
            />
          </svg>
        </div>
      </div>

      {/* Layer 7: Floating Medicine Pills (Interactive overlay - Bottom Right) */}
      <div
        ref={pillsRef}
        className="absolute right-[12%] bottom-[12%] w-[24%] aspect-square will-change-transform z-30"
      >
        <div className="relative w-full h-full">
          {/* Pill 1 (Active capsule) */}
          <div className="absolute inset-0 animate-pill-one origin-center">
            <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g transform="translate(15,15)">
                {/* Emerald medical capsule */}
                <rect x="0" y="0" width="13" height="32" rx="6.5" fill="var(--accent)" />
                <rect x="0" y="16" width="13" height="16" rx="0" fill="white" opacity="0.9" />
              </g>
            </svg>
          </div>

          {/* Pill 2 (Secondary capsule) */}
          <div className="absolute inset-0 animate-pill-two origin-center">
            <svg width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g transform="translate(55,45)">
                {/* Crimson emergency capsule */}
                <rect x="0" y="0" width="10" height="24" rx="5" fill="var(--emergency)" />
                <rect x="0" y="12" width="10" height="12" rx="0" fill="white" opacity="0.95" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
