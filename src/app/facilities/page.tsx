import type { Metadata } from "next";
import { facilities } from "@/data/facilities";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Facilities",
  description: "Explore Clinica's world-class facilities including operation theatres, ICU, digital laboratory, and advanced diagnostic equipment.",
};

export default function FacilitiesPage() {
  return (
    <div className="pt-[var(--header-height)]">
      <section className="section-padding bg-gradient-to-br from-primary-light via-background to-secondary-light">
        <div className="container-custom text-center max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold tracking-wide uppercase mb-4">Our Facilities</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">World-Class Infrastructure</h1>
          <p className="text-lg text-muted leading-relaxed">Modern facilities designed for your comfort, safety, and the highest standards of medical care.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {facilities.map((fac, i) => (
              <ScrollReveal key={fac.id} delay={i * 0.05}>
                <div className="card-base card-interactive h-full">
                  <span className="text-4xl block mb-3" aria-hidden="true">{fac.icon}</span>
                  <h2 className="font-heading font-bold text-lg text-foreground mb-2">{fac.name}</h2>
                  <p className="text-sm text-muted leading-relaxed mb-4">{fac.description}</p>
                  <div className="space-y-1.5">
                    {fac.features.map((f) => (
                      <div key={f} className="flex items-center gap-2 text-sm text-muted">
                        <svg className="w-3.5 h-3.5 text-accent shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                        {f}
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
