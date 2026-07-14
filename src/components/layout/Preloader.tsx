"use client";

import React, { useState, useEffect } from "react";

export function Preloader() {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [fadeout, setFadeout] = useState(false);
  const [logText, setLogText] = useState("System boot sequencing...");

  useEffect(() => {
    // Check if the preloader has already run in this session
    const hasLoaded = sessionStorage.getItem("clinica_loaded");
    if (hasLoaded === "true") {
      setLoading(false);
      return;
    }

    // Set loading active if it's the first time
    setLoading(true);

    // Progress counter (goes from 0 to 100 in 2000ms -> 20ms ticks)
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 1;
      setProgress(currentProgress);

      // Dynamically update terminal logs
      if (currentProgress < 25) {
        setLogText("SYSTEM BOOT SEQUENCING...");
      } else if (currentProgress >= 25 && currentProgress < 55) {
        setLogText("DIAGNOSTIC NODES: ACTIVE [16/16]");
      } else if (currentProgress >= 55 && currentProgress < 80) {
        setLogText("CLINICA AI HEALTH CORE: INTEGRATED");
      } else if (currentProgress >= 80 && currentProgress < 100) {
        setLogText("DATALINK SHIELD: SECURE & ENCRYPTED");
      } else if (currentProgress === 100) {
        setLogText("SYSTEM ACCESS: GRANTED");
      }

      if (currentProgress >= 100) {
        clearInterval(interval);
        
        // Trigger fadeout transition
        setTimeout(() => {
          setFadeout(true);
          sessionStorage.setItem("clinica_loaded", "true");
          
          // Unmount loader after the 700ms opacity transition completes
          setTimeout(() => {
            setLoading(false);
          }, 700);
        }, 300);
      }
    }, 20); // 20ms * 100 = 2000ms

    return () => clearInterval(interval);
  }, []);

  if (!loading) return null;

  return (
    <>
      <style jsx global>{`
        @keyframes preloaderLogoPulse {
          0%, 100% { transform: scale(1); opacity: 0.8; filter: drop-shadow(0 0 10px rgba(26,107,181,0.5)); }
          50% { transform: scale(1.1); opacity: 1; filter: drop-shadow(0 0 25px rgba(61,184,193,0.8)); }
        }
        @keyframes rotateOuterRing {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-preloader-logo { animation: preloaderLogoPulse 2s ease-in-out infinite; }
        .animate-preloader-ring { animation: rotateOuterRing 8s linear infinite; }
      `}</style>

      <div
        className={`fixed inset-0 z-[99999] bg-[#0f172a] flex flex-col items-center justify-center select-none text-white transition-all duration-700 ease-out ${
          fadeout ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
        }`}
      >
        <div className="flex flex-col items-center max-w-sm px-6 text-center space-y-6">
          
          {/* Logo Visualization */}
          <div className="relative w-24 h-24 flex items-center justify-center mb-2">
            {/* Outer rotating dashed ring */}
            <div className="absolute inset-0 rounded-full border border-dashed border-primary/45 animate-preloader-ring" />
            
            {/* Inner pulsing diagnostic core */}
            <div className="absolute inset-3 rounded-full border border-primary/20 bg-primary/5 flex items-center justify-center animate-preloader-logo">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                <path d="M12 4v16M4 12h16" />
              </svg>
            </div>
          </div>

          {/* Telemetry Title */}
          <div className="space-y-1">
            <h1 className="font-heading text-sm font-bold tracking-widest text-white uppercase">
              Clinica Health Core
            </h1>
            <p className="text-[9px] font-mono tracking-widest text-primary uppercase">
              Initializing Boot Protocol
            </p>
          </div>

          {/* Glowing Progress Bar */}
          <div className="w-56 h-1 bg-white/10 rounded-full overflow-hidden relative shadow-inner">
            <div
              className="bg-gradient-to-r from-primary via-secondary to-accent h-full rounded-full transition-all duration-75 ease-out shadow-[0_0_8px_rgba(61,184,193,0.6)]"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* System Boot Logs */}
          <div className="h-6 flex items-center justify-center">
            <span className="font-mono text-[9px] text-muted tracking-widest uppercase">
              {logText}
            </span>
          </div>

        </div>
      </div>
    </>
  );
}
