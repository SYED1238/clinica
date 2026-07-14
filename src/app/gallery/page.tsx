"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const galleryItems = [
  { id: 1, title: "Modern Operation Theatre", category: "OT", icon: "🏥", desc: "Modular OT with laminar airflow and advanced workstations." },
  { id: 2, title: "Fully Automated Lab Analyzer", category: "Laboratory", icon: "🔬", desc: "NABL-equivalent biochemical analyzer for rapid testing." },
  { id: 3, title: "Patient Recovery Room", category: "Rooms", icon: "🛋️", desc: "Comfortable, sterile recovery rooms with bedside care support." },
  { id: 4, title: "Cardiology Diagnostic Suite", category: "Equipment", icon: "❤️", desc: "Treadmill test and digital ECG integration panels." },
  { id: 5, title: "Main Reception & Lobby", category: "OPD", icon: "🛎️", desc: "Spacious waiting lounge with digital check-in desks." },
  { id: 6, title: "High-field 1.5T MRI Scanner", category: "Equipment", icon: "⚙️", desc: "High-resolution structural imaging suite." },
  { id: 7, title: "Advanced ICU Resuscitation Bed", category: "Rooms", icon: "🫀", desc: "Ventilator-ready critical care beds under constant surveillance." },
  { id: 8, title: "Pharmacy Dispensation Counter", category: "OPD", icon: "💊", desc: "24/7 in-house prescription pharmacy storage." },
];

const categories = ["All", "Rooms", "Laboratory", "Equipment", "OT", "OPD"];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [activeItem, setActiveItem] = useState<typeof galleryItems[0] | null>(null);

  const filtered = galleryItems.filter(
    (item) => filter === "All" || item.category === filter
  );

  return (
    <div className="pt-[var(--header-height)]">
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-primary-light via-background to-secondary-light">
        <div className="container-custom text-center max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold tracking-wide uppercase mb-4">Gallery</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">Virtual Tour & Gallery</h1>
          <p className="text-lg text-muted leading-relaxed">Take a look inside Clinica. View our modern modular operating suites, laboratory, patient wards, and medical infrastructure.</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding">
        <div className="container-custom">
          {/* Category Selector */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === cat
                    ? "bg-primary text-white shadow-sm"
                    : "bg-white text-muted border border-border hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((item, i) => (
              <ScrollReveal key={item.id} delay={i * 0.05}>
                <div
                  onClick={() => setActiveItem(item)}
                  className="card-base card-interactive cursor-pointer group flex flex-col justify-between h-[280px]"
                >
                  <div className="flex-1 flex flex-col items-center justify-center p-4">
                    <span className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span className="inline-block px-2.5 py-0.5 rounded bg-muted-light text-muted text-[10px] uppercase font-bold tracking-wider mb-2">
                      {item.category}
                    </span>
                    <h3 className="font-heading font-bold text-foreground text-center text-sm line-clamp-1">{item.title}</h3>
                  </div>
                  <div className="pt-2 border-t border-border/50 text-center text-xs text-muted leading-relaxed">
                    View Details
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-all duration-300"
          onClick={() => setActiveItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-xl w-full p-6 sm:p-8 animate-scale-in text-center relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-lg hover:bg-muted-light flex items-center justify-center text-muted text-lg font-bold"
              aria-label="Close details"
            >
              ✕
            </button>
            <div className="w-24 h-24 mx-auto rounded-2xl bg-primary-light flex items-center justify-center text-5xl mb-6">
              {activeItem.icon}
            </div>
            <span className="inline-block px-3 py-1 rounded bg-primary-light text-primary text-xs font-bold uppercase tracking-wider mb-2">
              {activeItem.category}
            </span>
            <h2 className="font-heading text-2xl font-bold text-foreground mb-4">{activeItem.title}</h2>
            <p className="text-muted leading-relaxed mb-6">{activeItem.desc}</p>
            <button
              onClick={() => setActiveItem(null)}
              className="px-6 py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-dark transition-colors"
            >
              Back to Gallery
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
