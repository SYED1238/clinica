"use client";

import { useState } from "react";
import Link from "next/link";
import { doctors, departments } from "@/data/doctors";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";

export default function DoctorsPage() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState<typeof doctors[0] | null>(null);

  const filtered = doctors.filter((d) => {
    const matchesDept = filter === "All" || d.department === filter;
    const matchesSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.specialization.toLowerCase().includes(search.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <div className="pt-[var(--header-height)]">
      <section className="section-padding bg-gradient-to-br from-primary-light via-background to-secondary-light">
        <div className="container-custom text-center max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold tracking-wide uppercase mb-4">Our Doctors</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">Meet Our Expert Physicians</h1>
          <p className="text-lg text-muted leading-relaxed">Board-certified specialists delivering compassionate, personalized care across 16 departments.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          {/* Search & Filters */}
          <div className="mb-10 space-y-4">
            <div className="max-w-md mx-auto">
              <input
                type="search"
                placeholder="Search doctors by name or specialty..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-4 py-3 border border-border rounded-xl bg-white text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                aria-label="Search doctors"
              />
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              {departments.map((dept) => (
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
          </div>

          {/* Doctor Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
            {filtered.map((doc, i) => (
              <ScrollReveal key={doc.id} delay={i * 0.04}>
                <div className="card-base card-interactive text-center h-full flex flex-col">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-4 overflow-hidden relative border border-border/20">
                    {doc.image ? (
                      <img 
                        src={doc.image} 
                        alt={doc.name} 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-2xl font-heading font-bold text-primary/40">
                        {doc.name.split(" ").slice(1).map(w => w[0]).join("")}
                      </span>
                    )}
                  </div>
                  <h2 className="font-heading font-bold text-foreground">{doc.name}</h2>
                  <p className="text-primary text-sm font-medium mt-1">{doc.specialization}</p>
                  <p className="text-xs text-muted mt-1">{doc.qualification}</p>
                  <div className="flex items-center justify-center gap-3 mt-2 text-xs text-muted">
                    <span>{doc.experience} yrs</span>
                    <span className="w-1 h-1 rounded-full bg-border" />
                    <span className="text-accent font-medium">● Available</span>
                  </div>
                  <div className="flex flex-wrap justify-center gap-1.5 mt-3">
                    {doc.languages.map((l) => (
                      <span key={l} className="px-2 py-0.5 bg-muted-light rounded text-[10px] text-muted">{l}</span>
                    ))}
                  </div>
                  <div className="flex gap-2 mt-auto pt-4">
                    <button
                      onClick={() => setSelectedDoctor(doc)}
                      className="flex-1 px-3 py-2 text-xs font-medium text-primary border border-primary/20 rounded-lg hover:bg-primary-light transition-colors"
                    >
                      View Profile
                    </button>
                    <Link href="/appointment" className="flex-1 px-3 py-2 text-xs font-medium text-white bg-primary rounded-lg hover:bg-primary-dark transition-colors text-center">
                      Book
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted text-lg">No doctors found matching your search.</p>
              <button onClick={() => { setFilter("All"); setSearch(""); }} className="text-primary font-medium mt-2">Clear filters</button>
            </div>
          )}
        </div>
      </section>

      {/* Profile Modal */}
      {selectedDoctor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={() => setSelectedDoctor(null)} role="dialog" aria-modal="true">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center shrink-0 overflow-hidden relative border border-border/20">
                  {selectedDoctor.image ? (
                    <img 
                      src={selectedDoctor.image} 
                      alt={selectedDoctor.name} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-xl font-heading font-bold text-primary/50">{selectedDoctor.name.split(" ").slice(1).map(w => w[0]).join("")}</span>
                  )}
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg text-foreground">{selectedDoctor.name}</h3>
                  <p className="text-primary text-sm font-medium">{selectedDoctor.specialization}</p>
                </div>
              </div>
              <button onClick={() => setSelectedDoctor(null)} className="w-8 h-8 rounded-lg hover:bg-muted-light flex items-center justify-center text-muted" aria-label="Close profile">✕</button>
            </div>
            <div className="space-y-5">
              <div>
                <h4 className="text-xs uppercase tracking-wider text-muted font-semibold mb-2">About</h4>
                <p className="text-sm text-muted leading-relaxed">{selectedDoctor.about}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><h4 className="text-xs uppercase tracking-wider text-muted font-semibold mb-1">Qualification</h4><p className="text-sm text-foreground">{selectedDoctor.qualification}</p></div>
                <div><h4 className="text-xs uppercase tracking-wider text-muted font-semibold mb-1">Experience</h4><p className="text-sm text-foreground">{selectedDoctor.experience} years</p></div>
                <div><h4 className="text-xs uppercase tracking-wider text-muted font-semibold mb-1">Department</h4><p className="text-sm text-foreground">{selectedDoctor.department}</p></div>
                <div><h4 className="text-xs uppercase tracking-wider text-muted font-semibold mb-1">Availability</h4><p className="text-sm text-foreground">{selectedDoctor.availability}</p></div>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-wider text-muted font-semibold mb-2">Languages</h4>
                <div className="flex flex-wrap gap-2">{selectedDoctor.languages.map((l) => (<span key={l} className="px-3 py-1 bg-muted-light rounded-full text-xs font-medium text-foreground">{l}</span>))}</div>
              </div>
              {selectedDoctor.awards.length > 0 && (
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-muted font-semibold mb-2">Awards</h4>
                  <ul className="space-y-1.5">{selectedDoctor.awards.map((a) => (<li key={a} className="flex items-center gap-2 text-sm text-foreground"><span className="text-accent" aria-hidden="true">🏆</span> {a}</li>))}</ul>
                </div>
              )}
              <Button href="/appointment" size="lg" className="w-full mt-2">Book Appointment</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
