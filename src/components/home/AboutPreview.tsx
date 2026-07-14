"use client";

// Trigger Vercel rebuild for centering fix

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

const galleryItems = [
  { id: 1, src: "/gallery/hospital-exterior.png", title: "Hospital Exterior", category: "Exterior" },
  { id: 2, src: "/gallery/reception-lobby.png", title: "Reception & Lobby", category: "Interior" },
  { id: 3, src: "/gallery/operation-theatre.png", title: "Operation Theatre", category: "Clinical" },
  { id: 4, src: "/gallery/patient-room.png", title: "Patient Room", category: "Rooms" },
  { id: 5, src: "/gallery/laboratory.png", title: "Pathology Lab", category: "Clinical" },
  { id: 6, src: "/gallery/icu-ward.png", title: "ICU Critical Care", category: "Clinical" },
  { id: 7, src: "/gallery/elder-garden.png", title: "Healing Garden", category: "Outdoor" },
  { id: 8, src: "/gallery/pharmacy.png", title: "In-House Pharmacy", category: "Interior" },
  { id: 9, src: "/gallery/mri-scanner.png", title: "MRI Imaging Suite", category: "Clinical" },
  { id: 10, src: "/gallery/hospital-corridor.png", title: "Hospital Corridor", category: "Interior" },
];

const categories = ["All", "Exterior", "Interior", "Clinical", "Rooms", "Outdoor"];

export function AboutPreview() {
  const [filter, setFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);

  const filtered = galleryItems.filter(
    (item) => filter === "All" || item.category === filter
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [filter]);

  // Center the active card
  useEffect(() => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    const isMobile = window.innerWidth < 640;
    const gap = isMobile ? 16 : 20;
    const inactiveWidth = 280;
    const scrollTarget = activeIndex * (inactiveWidth + gap);
    track.scrollTo({ left: scrollTarget, behavior: "smooth" });
  }, [activeIndex, filtered.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => Math.min(prev + 1, filtered.length - 1));
  }, [filtered.length]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goNext, goPrev]);

  // Auto-play
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev >= filtered.length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(timer);
  }, [filtered.length]);

  const handleDragStart = (e: React.MouseEvent) => {
    if (!trackRef.current) return;
    setIsDragging(true);
    dragStartX.current = e.pageX - trackRef.current.offsetLeft;
    dragScrollLeft.current = trackRef.current.scrollLeft;
  };

  const handleDragMove = (e: React.MouseEvent) => {
    if (!isDragging || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - dragStartX.current) * 1.5;
    trackRef.current.scrollLeft = dragScrollLeft.current - walk;
  };

  const handleDragEnd = () => setIsDragging(false);

  return (
    <>
      <style jsx global>{`
        .gallery-track-home::-webkit-scrollbar { display: none; }
        .gallery-track-home { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <section className="section-padding overflow-hidden" aria-labelledby="gallery-heading">
        <div className="container-custom">
          {/* Header */}
          <div className="text-center mb-8">
            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold tracking-widest uppercase mb-4">
              Gallery
            </span>
            <h2 id="gallery-heading" className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
              Inside Clinica
            </h2>
            <p className="text-muted text-base max-w-xl mx-auto leading-relaxed">
              Explore our world-class facilities through photos of our interiors, clinical suites, and healing spaces.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 cursor-pointer ${
                  filter === cat
                    ? "bg-foreground text-white shadow-sm"
                    : "bg-transparent text-muted border border-border hover:border-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Carousel */}
        <div className="relative">
          {/* Edge fades */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 lg:w-48 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, var(--background), transparent)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 lg:w-48 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, var(--background), transparent)" }} />

          <div
            ref={trackRef}
            className="gallery-track-home flex gap-4 sm:gap-5 px-[calc(50vw-180px)] py-6 overflow-x-auto cursor-grab active:cursor-grabbing"
            onMouseDown={handleDragStart}
            onMouseMove={handleDragMove}
            onMouseUp={handleDragEnd}
            onMouseLeave={handleDragEnd}
          >
            {filtered.map((item, i) => {
              const isActive = i === activeIndex;
              const distance = Math.abs(i - activeIndex);

              return (
                <div
                  key={item.id}
                  className="shrink-0"
                  style={{
                    width: isActive ? "360px" : "280px",
                    height: isActive ? "440px" : "360px",
                    transition: "all 0.6s cubic-bezier(0.34,1.56,0.64,1)",
                    transform: `scale(${isActive ? 1 : 0.9}) translateY(${isActive ? 0 : 20}px)`,
                    opacity: distance > 2 ? 0.35 : distance > 1 ? 0.55 : distance > 0 ? 0.8 : 1,
                    zIndex: isActive ? 10 : 5 - distance,
                  }}
                >
                  <div
                    className="relative w-full h-full rounded-3xl overflow-hidden cursor-pointer group"
                    onClick={() => {
                      if (!isActive) setActiveIndex(i);
                    }}
                    style={{
                      boxShadow: isActive
                        ? "0 28px 70px rgba(0,0,0,0.18), 0 8px 24px rgba(0,0,0,0.08)"
                        : "0 8px 28px rgba(0,0,0,0.06)",
                      border: isActive ? "2px solid rgba(26,107,181,0.2)" : "1px solid var(--border)",
                    }}
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 300px, 380px"
                    />

                    {/* Gradient overlay */}
                    <div
                      className="absolute inset-0 transition-opacity duration-500"
                      style={{
                        background: isActive
                          ? "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.7) 100%)"
                          : "linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.45) 100%)",
                      }}
                    />

                    {/* Category badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span
                        className="px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider"
                        style={{
                          background: "rgba(255,255,255,0.15)",
                          backdropFilter: "blur(8px)",
                          color: "white",
                          border: "1px solid rgba(255,255,255,0.2)",
                        }}
                      >
                        {item.category}
                      </span>
                    </div>

                    {/* Title */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                      <h3 className="font-heading font-bold text-white text-base leading-tight">{item.title}</h3>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-5 mt-2 mb-2">
          <button
            onClick={goPrev}
            disabled={activeIndex === 0}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer disabled:opacity-25 disabled:cursor-default hover:-translate-y-0.5"
            style={{ background: "var(--card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
            aria-label="Previous"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--foreground)" strokeWidth="2.5" strokeLinecap="round"><path d="M15 18l-6-6 6-6" /></svg>
          </button>

          <div className="flex items-center gap-1.5">
            {filtered.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className="transition-all duration-300 cursor-pointer rounded-full"
                style={{
                  width: i === activeIndex ? "20px" : "7px",
                  height: "7px",
                  background: i === activeIndex ? "var(--foreground)" : "var(--border)",
                }}
                aria-label={`Image ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={goNext}
            disabled={activeIndex === filtered.length - 1}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer disabled:opacity-25 disabled:cursor-default hover:-translate-y-0.5"
            style={{ background: "var(--card)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
            aria-label="Next"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--foreground)" strokeWidth="2.5" strokeLinecap="round"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>

        {/* View More link */}
        <div className="text-center mt-4">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold text-foreground hover:text-primary transition-all"
            style={{ border: "1px solid var(--border)" }}
          >
            View More →
          </Link>
        </div>
      </section>
    </>
  );
}
