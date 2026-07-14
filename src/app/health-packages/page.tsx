import type { Metadata } from "next";
import { healthPackages } from "@/data/health-packages";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Health Packages",
  description: "Comprehensive preventive health checkup packages at Clinica. Annual health check, women's wellness, senior citizen, executive, child wellness, and heart checkup packages.",
};

export default function HealthPackagesPage() {
  return (
    <div className="pt-[var(--header-height)]">
      <section className="section-padding bg-gradient-to-br from-primary-light via-background to-secondary-light">
        <div className="container-custom text-center max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold tracking-wide uppercase mb-4">Health Packages</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">Preventive Health Checkup Packages</h1>
          <p className="text-lg text-muted leading-relaxed">Early detection saves lives. Our comprehensive screening packages are designed for every age group and lifestyle.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {healthPackages.map((pkg, i) => (
              <ScrollReveal key={pkg.id} delay={i * 0.06}>
                <div className={`card-base h-full flex flex-col relative ${pkg.popular ? "!border-primary !shadow-lg ring-1 ring-primary/20" : ""}`}>
                  {pkg.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-xs font-semibold rounded-full">Most Popular</span>
                  )}
                  <div className="text-4xl mb-3" aria-hidden="true">{pkg.icon}</div>
                  <h2 className="font-heading font-bold text-xl text-foreground mb-1">{pkg.name}</h2>
                  <p className="text-sm text-muted leading-relaxed mb-4">{pkg.description}</p>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-3xl font-bold text-foreground font-heading">₹{pkg.price.toLocaleString("en-IN")}</span>
                    <span className="text-sm text-muted line-through">₹{pkg.originalPrice.toLocaleString("en-IN")}</span>
                    <span className="text-xs text-accent font-semibold">{Math.round((1 - pkg.price / pkg.originalPrice) * 100)}% off</span>
                  </div>

                  <h3 className="text-xs uppercase tracking-wider text-muted font-semibold mb-3">Tests Included</h3>
                  <div className="space-y-2 mb-4 flex-1">
                    {pkg.tests.map((test) => (
                      <div key={test} className="flex items-center gap-2 text-sm text-muted">
                        <svg className="w-3.5 h-3.5 text-accent shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                        {test}
                      </div>
                    ))}
                  </div>

                  <h3 className="text-xs uppercase tracking-wider text-muted font-semibold mb-3">Also Includes</h3>
                  <div className="space-y-2 mb-6">
                    {pkg.includes.map((inc) => (
                      <div key={inc} className="flex items-center gap-2 text-sm text-primary">
                        <span aria-hidden="true">✦</span>
                        {inc}
                      </div>
                    ))}
                  </div>

                  <div className="text-xs text-muted mb-4">Recommended for: <span className="font-medium text-foreground">{pkg.recommended}</span></div>
                  <Button href="/appointment" size="lg" className="w-full" variant={pkg.popular ? "primary" : "outline"}>
                    Book This Package
                  </Button>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
