"use client";

import { useState } from "react";
import Link from "next/link";
import { healthPackages } from "@/data/health-packages";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";

export function HealthPackages() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section className="section-padding" aria-labelledby="packages-heading">
      <div className="container-custom">
        <SectionHeading
          badge="Health Packages"
          title="Preventive Health Checkup Packages"
          subtitle="Detect potential health issues early with our comprehensive screening packages, tailored for every age and lifestyle."
        />
        {/* Mobile Swipe Guide Indicator */}
        <div className="sm:hidden flex items-center justify-center gap-1.5 mb-5 text-[11px] font-bold tracking-wider text-primary/80 uppercase animate-pulse-soft">
          <span>Swipe to view all packages</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="animate-bounce-x">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-6 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:overflow-visible sm:pb-0 clean-scrollbar">
          {healthPackages.map((pkg, i) => {
            const responsiveClass = (!isExpanded && i >= 3) ? "sm:hidden" : "";
            
            return (
              <ScrollReveal 
                key={pkg.id} 
                delay={i * 0.06}
                className={`w-[285px] sm:w-auto shrink-0 snap-start h-auto flex flex-col ${responsiveClass}`}
              >
                <div className={`card-base card-interactive h-full flex flex-col relative ${
                  pkg.popular ? "!border-primary !shadow-md ring-1 ring-primary/20" : ""
                }`}>
                  {pkg.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-xs font-semibold rounded-full">
                      Most Popular
                    </span>
                  )}
                  <div className="text-3xl mb-3" aria-hidden="true">{pkg.icon}</div>
                  <h3 className="font-heading font-bold text-lg text-foreground mb-1">{pkg.name}</h3>
                  <p className="text-sm text-muted leading-relaxed mb-4 flex-1">{pkg.description}</p>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-3xl font-bold text-foreground font-heading">₹{pkg.price.toLocaleString("en-IN")}</span>
                    <span className="text-sm text-muted line-through">₹{pkg.originalPrice.toLocaleString("en-IN")}</span>
                    <span className="text-xs text-accent font-semibold">
                      {Math.round((1 - pkg.price / pkg.originalPrice) * 100)}% off
                    </span>
                  </div>
                  <div className="space-y-1.5 mb-5">
                    {pkg.tests.slice(0, 5).map((test) => (
                      <div key={test} className="flex items-center gap-2 text-sm text-muted">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                        {test}
                      </div>
                    ))}
                    {pkg.tests.length > 5 && (
                      <div className="text-xs text-primary font-medium">+ {pkg.tests.length - 5} more tests</div>
                    )}
                  </div>
                  <div className="text-xs text-muted mb-4">Recommended for: {pkg.recommended}</div>
                  <Button href="/appointment" size="md" className="w-full mt-auto" variant={pkg.popular ? "primary" : "outline"}>
                    Book Package
                  </Button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
        <div className="hidden sm:block text-center mt-10">
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all cursor-pointer"
          >
            {isExpanded ? "Show Less Packages" : "View All Packages"}
            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className={`transform transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
