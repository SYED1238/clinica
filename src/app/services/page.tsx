"use client";

import { useState } from "react";
import Link from "next/link";
import { services } from "@/data/services";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function ServicesPage() {
  const [search, setSearch] = useState("");

  const filtered = services.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.shortDescription.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="pt-[var(--header-height)]">
      <section className="section-padding bg-gradient-to-br from-primary-light via-background to-secondary-light">
        <div className="container-custom text-center max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold tracking-wide uppercase mb-4">Our Services</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">Comprehensive Healthcare Services</h1>
          <p className="text-lg text-muted leading-relaxed">From preventive screenings to advanced surgical care — 16 departments, one trusted destination.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-md mx-auto mb-10">
            <input
              type="search"
              placeholder="Search services..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-3 border border-border rounded-xl bg-white text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              aria-label="Search services"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
            {filtered.map((svc, i) => (
              <ScrollReveal key={svc.id} delay={i * 0.03}>
                <Link href={`/services/${svc.slug}`} className="card-base card-interactive group h-full flex flex-col text-center">
                  <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform duration-300" aria-hidden="true">{svc.icon}</span>
                  <h2 className="font-heading font-bold text-foreground mb-2">{svc.name}</h2>
                  <p className="text-sm text-muted leading-relaxed flex-1 mb-4">{svc.shortDescription}</p>
                  <span className="inline-flex items-center gap-1 text-xs text-primary font-medium">
                    Learn more
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M3 6h6M7 4l2 2-2 2" /></svg>
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted text-lg">No services found matching your search.</p>
              <button onClick={() => setSearch("")} className="text-primary font-medium mt-2">Clear search</button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
