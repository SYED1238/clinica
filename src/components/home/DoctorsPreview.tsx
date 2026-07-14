"use client";

import Link from "next/link";
import { doctors } from "@/data/doctors";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { useState } from "react";

export function DoctorsPreview() {
  const [selectedDoctor, setSelectedDoctor] = useState<typeof doctors[0] | null>(null);
  const featured = doctors.slice(0, 4);

  return (
    <section className="section-padding" aria-labelledby="doctors-heading">
      <div className="container-custom">
        <SectionHeading
          badge="Our Doctors"
          title="Meet Our Expert Physicians"
          subtitle="Compassionate care from board-certified specialists with decades of combined experience."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {featured.map((doc, i) => (
            <ScrollReveal key={doc.id} delay={i * 0.08}>
              <div className="card-base card-interactive group text-center">
                {/* Avatar */}
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform overflow-hidden relative border border-border/20">
                  {doc.image ? (
                    <img 
                      src={doc.image} 
                      alt={doc.name} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-3xl font-heading font-bold text-primary/40">
                      {doc.name.split(" ").slice(1).map(w => w[0]).join("")}
                    </span>
                  )}
                </div>
                <h3 className="font-heading font-bold text-foreground">{doc.name}</h3>
                <p className="text-primary text-sm font-medium mt-1">{doc.specialization}</p>
                <p className="text-xs text-muted mt-1">{doc.qualification}</p>
                <div className="flex items-center justify-center gap-3 mt-3 text-xs text-muted">
                  <span>{doc.experience} yrs exp</span>
                  <span className="w-1 h-1 rounded-full bg-border" />
                  <span className="text-accent font-medium">● Available</span>
                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => setSelectedDoctor(doc)}
                    className="flex-1 px-3 py-2 text-xs font-medium text-primary border border-primary/20 rounded-lg hover:bg-primary-light transition-colors"
                  >
                    View Profile
                  </button>
                  <Link
                    href="/appointment"
                    className="flex-1 px-3 py-2 text-xs font-medium text-white bg-primary rounded-lg hover:bg-primary-dark transition-colors text-center"
                  >
                    Book
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/doctors" className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all">
            View All Doctors
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
          </Link>
        </div>
      </div>

      {/* Doctor Profile Modal */}
      {selectedDoctor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={() => setSelectedDoctor(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="doctor-modal-title"
        >
          <div
            className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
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
                    <span className="text-xl font-heading font-bold text-primary/50">
                      {selectedDoctor.name.split(" ").slice(1).map(w => w[0]).join("")}
                    </span>
                  )}
                </div>
                <div>
                  <h3 id="doctor-modal-title" className="font-heading font-bold text-lg text-foreground">{selectedDoctor.name}</h3>
                  <p className="text-primary text-sm font-medium">{selectedDoctor.specialization}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedDoctor(null)}
                className="w-8 h-8 rounded-lg hover:bg-muted-light flex items-center justify-center text-muted"
                aria-label="Close profile"
              >
                ✕
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <h4 className="text-xs uppercase tracking-wider text-muted font-semibold mb-2">About</h4>
                <p className="text-sm text-muted leading-relaxed">{selectedDoctor.about}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-muted font-semibold mb-2">Qualification</h4>
                  <p className="text-sm text-foreground">{selectedDoctor.qualification}</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-muted font-semibold mb-2">Experience</h4>
                  <p className="text-sm text-foreground">{selectedDoctor.experience} years</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-muted font-semibold mb-2">Department</h4>
                  <p className="text-sm text-foreground">{selectedDoctor.department}</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-muted font-semibold mb-2">Availability</h4>
                  <p className="text-sm text-foreground">{selectedDoctor.availability}</p>
                </div>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-wider text-muted font-semibold mb-2">Languages</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedDoctor.languages.map((lang) => (
                    <span key={lang} className="px-3 py-1 bg-muted-light rounded-full text-xs font-medium text-foreground">{lang}</span>
                  ))}
                </div>
              </div>
              {selectedDoctor.awards.length > 0 && (
                <div>
                  <h4 className="text-xs uppercase tracking-wider text-muted font-semibold mb-2">Awards</h4>
                  <ul className="space-y-1.5">
                    {selectedDoctor.awards.map((award) => (
                      <li key={award} className="flex items-center gap-2 text-sm text-foreground">
                        <span className="text-accent" aria-hidden="true">🏆</span> {award}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <Button href="/appointment" size="lg" className="w-full mt-4">
                Book Appointment with {selectedDoctor.name.split(" ")[0]}. {selectedDoctor.name.split(" ").pop()}
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
