"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";

const galleryItems = [
  { id: 1, src: "/gallery/hospital-exterior.png", title: "Hospital Exterior", category: "Exterior", desc: "Our modern multi-specialty building with contemporary glass architecture and welcoming entrance." },
  { id: 2, src: "/gallery/reception-lobby.png", title: "Reception & Lobby", category: "Interior", desc: "Spacious reception with marble flooring, digital check-in kiosks, and comfortable waiting lounges." },
  { id: 3, src: "/gallery/operation-theatre.png", title: "Modular Operation Theatre", category: "Clinical", desc: "State-of-the-art modular OT with laminar airflow, advanced monitors, and surgical workstations." },
  { id: 4, src: "/gallery/patient-room.png", title: "Private Patient Room", category: "Rooms", desc: "Comfortable recovery rooms with adjustable beds, bedside monitors, and natural light." },
  { id: 5, src: "/gallery/laboratory.png", title: "Pathology Laboratory", category: "Clinical", desc: "NABL-equivalent automated analyzers for rapid and accurate diagnostic testing." },
  { id: 6, src: "/gallery/icu-ward.png", title: "ICU Critical Care", category: "Clinical", desc: "Ventilator-ready critical care beds with 24/7 surveillance and central nursing station." },
  { id: 7, src: "/gallery/elder-garden.png", title: "Healing Garden", category: "Outdoor", desc: "Serene garden with walking paths, benches, and gazebo — a peaceful retreat for patients and elders." },
  { id: 8, src: "/gallery/pharmacy.png", title: "In-House Pharmacy", category: "Interior", desc: "24/7 prescription pharmacy with organized dispensary and digital ordering system." },
  { id: 9, src: "/gallery/mri-scanner.png", title: "MRI Imaging Suite", category: "Clinical", desc: "High-field 1.5T MRI scanner with dedicated control room for advanced diagnostic imaging." },
  { id: 10, src: "/gallery/hospital-corridor.png", title: "Hospital Corridor", category: "Interior", desc: "Bright, accessible corridors with wayfinding signage, skylights, and greenery throughout." },
];

const categories = ["All", "Exterior", "Interior", "Clinical", "Rooms", "Outdoor"];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<typeof galleryItems[0] | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);

  const filtered = galleryItems.filter(
    (item) => filter === "All" || item.category === filter
  );

  // Reset index when filter changes
  useEffect(() => {
    setActiveIndex(0);
  }, [filter]);

  // Center the active card
  useEffect(() => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    const gap = 20;
    const inactiveWidth = 320;
    const scrollTarget = activeIndex * (inactiveWidth + gap);
    track.scrollTo({ left: scrollTarget, behavior: "smooth" });
  }, [activeIndex, filtered.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => Math.min(prev + 1, filtered.length - 1));
  }, [filtered.length]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxItem) {
        if (e.key === "Escape") setLightboxItem(null);
        return;
      }
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxItem, goNext, goPrev]);

  // Drag to scroll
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
    <div className="pt-[var(--header-height)]">
      <style jsx global>{`
        @keyframes gallery-fade-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes gallery-scale-in {
          from { opacity: 0; transform: scale(0.92); }
          to { opacity: 1; transform: scale(1); }
        }
        .gallery-card-enter {
          animation: gallery-fade-up 0.5s ease-out both;
        }
        .gallery-lightbox-enter {
          animation: gallery-scale-in 0.35s ease-out both;
        }
        .gallery-track::-webkit-scrollbar { display: none; }
        .gallery-track { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {/* Hero */}
      <section className="relative section-padding overflow-hidden" style={{ background: "linear-gradient(135deg, #0b1e3d 0%, #112d50 50%, #0f2847 100%)" }}>
        {/* Dot pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        {/* Gradient orbs */}
        <div className="absolute top-10 right-[15%] w-64 h-64 rounded-full blur-3xl" style={{ background: "rgba(26,107,181,0.15)" }} />
        <div className="absolute bottom-10 left-[10%] w-48 h-48 rounded-full blur-3xl" style={{ background: "rgba(61,184,193,0.1)" }} />

        <div className="container-custom text-center max-w-3xl relative z-10">
          <span
            className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-5"
            style={{ background: "rgba(61,184,193,0.12)", color: "#5cc8d0", border: "1px solid rgba(61,184,193,0.2)" }}
          >
            Gallery
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-5 leading-[1.1]">
            Inside{" "}
            <span style={{ background: "linear-gradient(135deg, #3db8c1, #2da85e)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Clinica
            </span>
          </h1>
          <p className="text-lg leading-relaxed max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.55)" }}>
            Explore our world-class facilities — from advanced operation theatres and diagnostic suites to peaceful healing gardens and prayer rooms.
          </p>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <section className="sticky top-[var(--header-height)] z-30 border-b" style={{ background: "rgba(245,243,240,0.95)", backdropFilter: "blur(12px)", borderColor: "var(--border)" }}>
        <div className="container-custom py-4">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer"
                style={{
                  background: filter === cat ? "linear-gradient(135deg, #1a6bb5, #3db8c1)" : "transparent",
                  color: filter === cat ? "white" : "var(--muted)",
                  border: filter === cat ? "1px solid transparent" : "1px solid var(--border)",
                  boxShadow: filter === cat ? "0 4px 16px rgba(26,107,181,0.25)" : "none",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 3D Carousel Section ─── */}
      <section className="section-padding overflow-hidden" style={{ background: "var(--background)" }}>
        <div className="container-custom mb-8">
          <div className="text-center">
            <p className="text-sm text-muted">
              Showing <strong className="text-foreground">{filtered.length}</strong> of {galleryItems.length} photos
              {filter !== "All" && <> in <strong className="text-foreground">{filter}</strong></>}
            </p>
          </div>
        </div>

        {/* Carousel Track */}
        <div className="relative">
          {/* Edge fades */}
          <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-40 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, var(--background), transparent)" }} />
          <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-40 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, var(--background), transparent)" }} />

          <div
            ref={trackRef}
            className="gallery-track flex gap-5 px-[calc(50vw-190px)] py-8 overflow-x-auto cursor-grab active:cursor-grabbing"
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
                  className="shrink-0 gallery-card-enter"
                  style={{
                    width: isActive ? "380px" : "320px",
                    height: isActive ? "460px" : "400px",
                    transition: "all 0.5s cubic-bezier(0.34,1.56,0.64,1)",
                    transform: `scale(${isActive ? 1 : 0.88}) translateY(${isActive ? 0 : 16}px)`,
                    opacity: distance > 2 ? 0.4 : distance > 1 ? 0.6 : distance > 0 ? 0.85 : 1,
                    zIndex: isActive ? 10 : 5 - distance,
                    animationDelay: `${i * 0.06}s`,
                  }}
                >
                  <div
                    className="relative w-full h-full rounded-3xl overflow-hidden cursor-pointer group"
                    onClick={() => {
                      if (isActive) setLightboxItem(item);
                      else setActiveIndex(i);
                    }}
                    style={{
                      boxShadow: isActive
                        ? "0 24px 64px rgba(0,0,0,0.2), 0 8px 24px rgba(0,0,0,0.1)"
                        : "0 8px 32px rgba(0,0,0,0.08)",
                      border: isActive ? "2px solid rgba(26,107,181,0.3)" : "1px solid var(--border)",
                    }}
                  >
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 320px, 400px"
                    />

                    {/* Gradient overlay */}
                    <div
                      className="absolute inset-0 transition-opacity duration-500"
                      style={{
                        background: isActive
                          ? "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.75) 100%)"
                          : "linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.5) 100%)",
                      }}
                    />

                    {/* Category badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span
                        className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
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

                    {/* View button on active */}
                    {isActive && (
                      <div className="absolute top-4 right-4 z-10">
                        <div
                          className="w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                          style={{
                            background: "rgba(255,255,255,0.2)",
                            backdropFilter: "blur(8px)",
                            border: "1px solid rgba(255,255,255,0.3)",
                          }}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                          </svg>
                        </div>
                      </div>
                    )}

                    {/* Title overlay */}
                    <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                      <h3 className="font-heading font-bold text-white text-base mb-1 leading-tight">{item.title}</h3>
                      {isActive && (
                        <p className="text-white/60 text-xs leading-relaxed line-clamp-2">{item.desc}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-center gap-6 mt-4">
          <button
            onClick={goPrev}
            disabled={activeIndex === 0}
            className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:cursor-default hover:-translate-y-0.5"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              boxShadow: "var(--shadow-sm)",
            }}
            aria-label="Previous image"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--foreground)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Dot indicators */}
          <div className="flex items-center gap-1.5">
            {filtered.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className="transition-all duration-300 cursor-pointer rounded-full"
                style={{
                  width: i === activeIndex ? "24px" : "8px",
                  height: "8px",
                  background: i === activeIndex ? "linear-gradient(90deg, #1a6bb5, #3db8c1)" : "var(--border)",
                  boxShadow: i === activeIndex ? "0 2px 8px rgba(26,107,181,0.3)" : "none",
                }}
                aria-label={`Go to image ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={goNext}
            disabled={activeIndex === filtered.length - 1}
            className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:cursor-default hover:-translate-y-0.5"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              boxShadow: "var(--shadow-sm)",
            }}
            aria-label="Next image"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--foreground)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </section>

      {/* ─── Full Grid View ─── */}
      <section className="section-padding" style={{ background: "var(--muted-light)" }}>
        <div className="container-custom">
          <div className="text-center mb-12">
            <span
              className="inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4"
              style={{ background: "rgba(26,107,181,0.08)", color: "#1a6bb5" }}
            >
              Complete Gallery
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-3">
              Every Corner, Every Detail
            </h2>
            <p className="text-muted text-base max-w-xl mx-auto leading-relaxed">
              Browse our complete collection of facility photographs.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {galleryItems.map((item, i) => (
              <div
                key={item.id}
                className="gallery-card-enter group relative rounded-2xl overflow-hidden cursor-pointer"
                onClick={() => setLightboxItem(item)}
                style={{
                  animationDelay: `${i * 0.06}s`,
                  height: i === 0 || i === 5 ? "400px" : "300px",
                  gridRow: i === 0 || i === 5 ? "span 1" : undefined,
                }}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div
                  className="absolute inset-0 transition-all duration-500 group-hover:opacity-100 opacity-0"
                  style={{ background: "linear-gradient(180deg, transparent 30%, rgba(11,30,61,0.85) 100%)" }}
                />
                {/* Always-visible bottom gradient */}
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.4) 100%)" }}
                />

                {/* Hover info */}
                <div className="absolute bottom-0 left-0 right-0 p-5 z-10 transition-all duration-500 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
                  <span
                    className="inline-block px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider mb-2"
                    style={{ background: "rgba(61,184,193,0.2)", color: "#5cc8d0", border: "1px solid rgba(61,184,193,0.3)" }}
                  >
                    {item.category}
                  </span>
                  <h3 className="font-heading font-bold text-white text-sm mb-1">{item.title}</h3>
                  <p className="text-white/50 text-xs leading-relaxed line-clamp-2">{item.desc}</p>
                </div>

                {/* Title always visible */}
                <div className="absolute bottom-4 left-4 z-10 group-hover:opacity-0 transition-opacity duration-300">
                  <h3 className="font-heading font-semibold text-white text-sm drop-shadow-lg">{item.title}</h3>
                </div>

                {/* Expand icon */}
                <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.25)" }}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
                      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Lightbox Modal ─── */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300"
          onClick={() => setLightboxItem(null)}
          role="dialog"
          aria-modal="true"
          style={{ background: "rgba(11,30,61,0.92)", backdropFilter: "blur(20px)" }}
        >
          <div
            className="gallery-lightbox-enter relative max-w-4xl w-full max-h-[85vh] flex flex-col sm:flex-row rounded-3xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#0f2847",
              boxShadow: "0 32px 80px rgba(0,0,0,0.5), 0 0 40px rgba(26,107,181,0.1)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            {/* Image */}
            <div className="relative w-full sm:w-[60%] h-[300px] sm:h-auto sm:min-h-[500px]">
              <Image
                src={lightboxItem.src}
                alt={lightboxItem.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 60vw"
                priority
              />
            </div>

            {/* Info panel */}
            <div className="flex-1 p-6 sm:p-8 flex flex-col justify-center" style={{ color: "rgba(255,255,255,0.85)" }}>
              <span
                className="inline-block self-start px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-4"
                style={{ background: "rgba(61,184,193,0.12)", color: "#5cc8d0", border: "1px solid rgba(61,184,193,0.2)" }}
              >
                {lightboxItem.category}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-4 leading-tight">{lightboxItem.title}</h2>
              <p className="text-sm leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.5)" }}>{lightboxItem.desc}</p>
              <button
                onClick={() => setLightboxItem(null)}
                className="self-start px-6 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 cursor-pointer hover:-translate-y-0.5"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "rgba(255,255,255,0.7)",
                }}
              >
                ← Back to Gallery
              </button>
            </div>

            {/* Close button */}
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer z-20 hover:scale-110"
              style={{
                background: "rgba(255,255,255,0.1)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
              aria-label="Close lightbox"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
