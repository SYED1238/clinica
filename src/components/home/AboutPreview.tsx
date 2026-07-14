import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import Link from "next/link";

const highlights = [
  {
    icon: "🎯",
    title: "Patient-First Philosophy",
    description: "Every decision we make starts with what's best for our patients. Your comfort, safety, and outcomes guide everything we do.",
  },
  {
    icon: "🏆",
    title: "15+ Years of Excellence",
    description: "With over a decade of trusted healthcare service, we've built lasting relationships with families across the community.",
  },
  {
    icon: "🔬",
    title: "Advanced Technology",
    description: "From 128-slice CT to 4D ultrasound, we invest in cutting-edge equipment to ensure precise diagnostics and better outcomes.",
  },
  {
    icon: "👨‍⚕️",
    title: "Expert Specialists",
    description: "Our team of 25+ specialists brings expertise from leading medical institutions, ensuring you receive the highest standard of care.",
  },
];

export function AboutPreview() {
  return (
    <section className="section-padding" aria-labelledby="about-heading">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text */}
          <div>
            <SectionHeading
              badge="About Clinica"
              title="Where Compassion Meets Excellence"
              subtitle="For over 15 years, Clinica has been a trusted name in multi-specialty healthcare, serving over 50,000 patients with dedication, advanced technology, and genuine care."
              center={false}
            />
            <div className="grid sm:grid-cols-2 gap-5">
              {highlights.map((item, i) => (
                <ScrollReveal key={item.title} delay={i * 0.08}>
                  <div className="flex gap-3">
                    <span className="text-2xl shrink-0 mt-0.5" aria-hidden="true">{item.icon}</span>
                    <div>
                      <h3 className="font-semibold text-foreground text-sm mb-1">{item.title}</h3>
                      <p className="text-sm text-muted leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
            <ScrollReveal delay={0.3}>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 mt-8 text-primary font-semibold text-sm hover:gap-3 transition-all"
              >
                Learn more about us
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </Link>
            </ScrollReveal>
          </div>

          {/* Visual */}
          <ScrollReveal direction="right">
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5 border border-border/50 overflow-hidden flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-6xl mb-4">🏥</div>
                  <p className="font-heading text-xl font-bold text-foreground">Clinica Healthcare</p>
                  <p className="text-muted text-sm mt-2">Multi-Specialty Center of Excellence</p>
                  <div className="flex items-center justify-center gap-4 mt-6 text-sm text-muted">
                    <span className="flex items-center gap-1">✅ NABH Ready</span>
                    <span className="flex items-center gap-1">✅ ISO Certified</span>
                  </div>
                </div>
              </div>
              {/* Accent corner */}
              <div className="absolute -bottom-3 -right-3 w-24 h-24 rounded-2xl bg-accent/10 -z-10" />
              <div className="absolute -top-3 -left-3 w-16 h-16 rounded-2xl bg-primary/10 -z-10" />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
