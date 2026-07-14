"use client";

import { useState } from "react";
import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StarRating } from "@/components/ui/StarRating";
import { departments } from "@/data/doctors";

export default function TestimonialsPage() {
  const [filter, setFilter] = useState("All");

  const filtered = testimonials.filter(
    (t) => filter === "All" || t.department === filter
  );

  return (
    <div className="pt-[var(--header-height)]">
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-primary-light via-background to-secondary-light">
        <div className="container-custom text-center max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold tracking-wide uppercase mb-4">Testimonials</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">Patient Experiences & Reviews</h1>
          <p className="text-lg text-muted leading-relaxed">Read stories from patients who restored their mobility, recovered from chronic diseases, and received care at Clinica.</p>
        </div>
      </section>

      {/* Grid */}
      <section className="section-padding">
        <div className="container-custom">
          {/* Department Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {departments.slice(0, 8).map((dept) => (
              <button
                key={dept}
                onClick={() => setFilter(dept)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === dept
                    ? "bg-primary text-white shadow-sm"
                    : "bg-white text-muted border border-border hover:border-primary hover:text-primary"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((t, i) => (
              <ScrollReveal key={t.id} delay={i * 0.05}>
                <div className="card-base h-full flex flex-col justify-between">
                  <div>
                    <StarRating rating={t.rating} className="mb-3" />
                    <p className="text-sm text-muted leading-relaxed mb-6 italic">
                      &ldquo;{t.review}&rdquo;
                    </p>
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center font-bold text-xs text-primary/60">
                      {t.name.split(" ").map(w => w[0]).join("")}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-foreground">{t.name}</h3>
                      <p className="text-xs text-muted">Dept: {t.department} • {new Date(t.date).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</p>
                    </div>
                    {t.verified && (
                      <span className="ml-auto flex items-center gap-0.5 text-[10px] text-accent font-semibold bg-accent-light px-2 py-0.5 rounded-full">
                        Verified
                      </span>
                    )}
                  </div>
                </div>
              </ScrollReveal>
            ))}
            {filtered.length === 0 && (
              <div className="col-span-full text-center py-12 text-muted">
                No testimonials found for the selected department.
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
