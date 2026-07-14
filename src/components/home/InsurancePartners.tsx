"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const insurers = [
  "Star Health", "HDFC Ergo", "ICICI Lombard", "Bajaj Allianz",
  "Max Bupa", "Religare", "New India", "United India",
  "Oriental Insurance", "SBI Health", "Aditya Birla", "Tata AIG",
];

export function InsurancePartners() {
  return (
    <section className="section-padding bg-muted-light/40" aria-labelledby="insurance-heading">
      <div className="container-custom">
        <SectionHeading
          badge="Insurance Partners"
          title="Cashless Treatment Available"
          subtitle="We work with 30+ insurance providers to make quality healthcare accessible and affordable."
        />
        <div className="relative overflow-hidden">
          <div className="flex animate-marquee">
            {[...insurers, ...insurers].map((name, i) => (
              <div
                key={`${name}-${i}`}
                className="shrink-0 mx-4"
              >
                <div className="card-base !p-4 !px-6 flex items-center justify-center min-w-[160px]">
                  <span className="font-semibold text-sm text-muted/60 whitespace-nowrap">{name}</span>
                </div>
              </div>
            ))}
          </div>
          {/* Fade edges */}
          <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-muted-light/40 to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-muted-light/40 to-transparent pointer-events-none" />
        </div>
        <ScrollReveal>
          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-accent-light rounded-full text-sm font-medium text-accent">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
              Cashless Treatment
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-light rounded-full text-sm font-medium text-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
              Corporate Health Plans
            </span>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-secondary-light rounded-full text-sm font-medium text-secondary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
              Quick Claims Processing
            </span>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
