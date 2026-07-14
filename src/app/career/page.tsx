"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";

const jobOpenings = [
  {
    id: "job-1",
    title: "Senior Resident Physician",
    dept: "General Medicine",
    type: "Full-Time",
    exp: "3+ Years MD",
    desc: "We are seeking a dedicated Senior Resident to oversee outpatient consults, handle patient admissions, and direct ward checkups.",
  },
  {
    id: "job-2",
    title: "Registered ICU Staff Nurse",
    dept: "Critical Care",
    type: "Shift-based",
    exp: "2+ Years Experience",
    desc: "Provide specialized monitoring and emergency care support in our modular multi-bed ICU ward.",
  },
  {
    id: "job-3",
    title: "Dental Technician",
    dept: "Dental",
    type: "Full-Time",
    exp: "1+ Years experience",
    desc: "Assist dentists during cosmetic prosthetic fittings, clean dental accessories, and support laboratory workflows.",
  },
  {
    id: "job-4",
    title: "Senior Medical Lab Technologist",
    dept: "Laboratory",
    type: "Full-Time",
    exp: "3+ Years Experience",
    desc: "Manage automated biochemistry analyzers, execute routine test batches, and verify reports to NABL standards.",
  },
];

export default function CareerPage() {
  const [selectedJob, setSelectedJob] = useState<typeof jobOpenings[0] | null>(null);
  const [applied, setApplied] = useState(false);

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApplied(true);
  };

  return (
    <div className="pt-[var(--header-height)]">
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-primary-light via-background to-secondary-light">
        <div className="container-custom text-center max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold tracking-wide uppercase mb-4">Careers</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">Join Our Care Team</h1>
          <p className="text-lg text-muted leading-relaxed">Build a meaningful career in healthcare. Grow, learn, and deliver world-class medical services with a team that values your growth.</p>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding">
        <div className="container-custom">
          <SectionHeading
            badge="Culture"
            title="Why Work at Clinica?"
            subtitle="We provide a supportive, modern workspace designed to help our staff thrive."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🩺", title: "Modern Technology", desc: "Access high-field imaging scanners, digital prescription registers, and automated lab systems." },
              { icon: "📚", title: "Continuous Learning", desc: "Support for CME certification courses, professional workshops, and mentorship training." },
              { icon: "🥗", title: "Wellness Support", desc: "Premium health insurance covers, annual medical wellness checkups, and flexible shift rosters." },
              { icon: "📈", title: "Clear Career Path", desc: "Transparent performance evaluations and fast promotion streams to leadership roles." },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.08} className="card-base text-center">
                <span className="text-4xl block mb-3" aria-hidden="true">{item.icon}</span>
                <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section-padding bg-muted-light/40">
        <div className="container-custom max-w-4xl">
          <SectionHeading
            badge="Openings"
            title="Explore Current Opportunities"
            subtitle="We are always looking for compassionate medical and support personnel."
          />
          <div className="space-y-4">
            {jobOpenings.map((job, i) => (
              <ScrollReveal key={job.id} delay={i * 0.06} className="card-base flex flex-wrap items-center justify-between gap-4">
                <div className="max-w-xl">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-primary-light text-primary text-[10px] uppercase font-bold tracking-wider mb-2">
                    {job.dept}
                  </span>
                  <h3 className="font-heading font-bold text-foreground text-lg mb-1">{job.title}</h3>
                  <p className="text-sm text-muted mb-2">{job.desc}</p>
                  <div className="flex flex-wrap gap-4 text-xs text-muted">
                    <span><strong>Term:</strong> {job.type}</span>
                    <span>•</span>
                    <span><strong>Req:</strong> {job.exp}</span>
                  </div>
                </div>
                <Button onClick={() => { setSelectedJob(job); setApplied(false); }}>
                  Apply Now
                </Button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Apply Modal */}
      {selectedJob && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={() => setSelectedJob(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded bg-primary-light text-primary text-[10px] uppercase font-bold tracking-wider mb-1">
                  {selectedJob.dept}
                </span>
                <h3 className="font-heading font-bold text-xl text-foreground">Apply for {selectedJob.title}</h3>
              </div>
              <button
                onClick={() => setSelectedJob(null)}
                className="w-8 h-8 rounded-lg hover:bg-muted-light flex items-center justify-center text-muted"
                aria-label="Close form"
              >
                ✕
              </button>
            </div>

            {!applied ? (
              <form onSubmit={handleApplySubmit} className="space-y-4">
                <div>
                  <label htmlFor="app-name" className="block text-sm font-medium text-foreground mb-1">Full Name *</label>
                  <input id="app-name" type="text" required className="w-full px-3 py-2 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white text-foreground" />
                </div>
                <div>
                  <label htmlFor="app-phone" className="block text-sm font-medium text-foreground mb-1">Phone Number *</label>
                  <input id="app-phone" type="tel" required className="w-full px-3 py-2 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white text-foreground" />
                </div>
                <div>
                  <label htmlFor="app-email" className="block text-sm font-medium text-foreground mb-1">Email Address *</label>
                  <input id="app-email" type="email" required className="w-full px-3 py-2 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white text-foreground" />
                </div>
                <div>
                  <label htmlFor="app-exp" className="block text-sm font-medium text-foreground mb-1">Years of Relevant Experience *</label>
                  <input id="app-exp" type="number" min="0" required className="w-full px-3 py-2 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary bg-white text-foreground" />
                </div>
                <div>
                  <label htmlFor="app-cover" className="block text-sm font-medium text-foreground mb-1">Brief Cover Pitch</label>
                  <textarea id="app-cover" rows={3} className="w-full px-3 py-2 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none bg-white text-foreground" placeholder="Tell us why you are a fit..." />
                </div>
                <div className="pt-2">
                  <Button type="submit" className="w-full">Submit Application</Button>
                </div>
              </form>
            ) : (
              <div className="text-center py-6">
                <div className="w-16 h-16 rounded-full bg-success-light flex items-center justify-center mx-auto mb-4">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2.5"><path d="M20 6L9 17l-5-5" /></svg>
                </div>
                <h4 className="font-heading font-bold text-lg text-foreground mb-2">Application Submitted!</h4>
                <p className="text-sm text-muted mb-6">Our human resources coordination unit will review your qualifications and contact you shortly.</p>
                <button
                  type="button"
                  onClick={() => setSelectedJob(null)}
                  className="px-6 py-2 border border-border hover:border-primary hover:text-primary transition-all rounded-xl text-sm font-semibold"
                >
                  Close Window
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
