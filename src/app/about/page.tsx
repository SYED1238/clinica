import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Clinica's mission, vision, values, and 15+ years of excellence in multi-specialty healthcare.",
};

const values = [
  { icon: "🎯", title: "Patient-First", desc: "Every decision starts with what's best for our patients." },
  { icon: "💡", title: "Innovation", desc: "We invest in cutting-edge technology for better outcomes." },
  { icon: "🤝", title: "Compassion", desc: "We treat every patient with warmth, dignity, and respect." },
  { icon: "🏆", title: "Excellence", desc: "We uphold the highest standards in clinical care and service." },
  { icon: "🔒", title: "Integrity", desc: "We maintain transparency, honesty, and ethical practices." },
  { icon: "👥", title: "Teamwork", desc: "Our specialists collaborate for comprehensive, coordinated care." },
];

const milestones = [
  { year: "2009", event: "Clinica founded with 3 departments and 5 doctors" },
  { year: "2012", event: "Expanded to 10 departments; digital laboratory inaugurated" },
  { year: "2015", event: "Crossed 10,000 patients served; added MRI & CT scanning" },
  { year: "2018", event: "Launched online consultation and digital health records" },
  { year: "2020", event: "24/7 emergency services and ICU facility established" },
  { year: "2022", event: "Achieved 40,000+ patients; recognized for healthcare excellence" },
  { year: "2024", event: "25+ specialists across 16 departments; 50,000+ patients served" },
];

export default function AboutPage() {
  return (
    <div className="pt-[var(--header-height)]">
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-primary-light via-background to-secondary-light">
        <div className="container-custom text-center max-w-3xl">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold tracking-wide uppercase mb-4">About Clinica</span>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">Where Compassion Meets Excellence</h1>
            <p className="text-lg text-muted leading-relaxed">For over 15 years, Clinica has been a trusted partner in healthcare for thousands of families, combining advanced medical technology with genuine, human care.</p>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <ScrollReveal>
              <div className="card-base h-full">
                <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center mb-4">
                  <span className="text-2xl">🎯</span>
                </div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-3">Our Mission</h2>
                <p className="text-muted leading-relaxed">To deliver world-class, patient-centered healthcare that is accessible, affordable, and compassionate. We are committed to clinical excellence, continuous innovation, and building lasting relationships with the families we serve.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="card-base h-full">
                <div className="w-12 h-12 rounded-xl bg-secondary-light flex items-center justify-center mb-4">
                  <span className="text-2xl">🔭</span>
                </div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-3">Our Vision</h2>
                <p className="text-muted leading-relaxed">To be the most trusted healthcare destination in the region, recognized for exceptional clinical outcomes, innovative technology, and an unwavering commitment to patient well-being and community health.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-muted-light/40">
        <div className="container-custom">
          <SectionHeading badge="Our Values" title="What Guides Us Every Day" subtitle="These core principles shape every decision, every interaction, and every outcome at Clinica." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 0.06}>
                <div className="card-base h-full">
                  <span className="text-3xl block mb-3" aria-hidden="true">{v.icon}</span>
                  <h3 className="font-semibold text-foreground mb-1">{v.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <div className="container-custom max-w-2xl">
          <SectionHeading badge="Our Journey" title="15+ Years of Trusted Care" subtitle="Key milestones in our journey of serving the community." />
          <div className="space-y-0">
            {milestones.map((m, i) => (
              <ScrollReveal key={m.year} delay={i * 0.06}>
                <div className="flex gap-6 pb-8 last:pb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-primary-light flex items-center justify-center text-sm font-bold text-primary shrink-0">{m.year.slice(2)}</div>
                    {i < milestones.length - 1 && <div className="w-px flex-1 bg-border mt-2" />}
                  </div>
                  <div className="pt-1.5">
                    <div className="text-sm font-bold text-foreground">{m.year}</div>
                    <p className="text-sm text-muted mt-1 leading-relaxed">{m.event}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="container-custom text-center max-w-3xl">
          <SectionHeading badge="Why Clinica" title="Why Families Choose Us" light />
          <div className="grid sm:grid-cols-2 gap-6 text-left">
            {[
              "25+ board-certified specialists",
              "16 comprehensive departments",
              "State-of-the-art diagnostic equipment",
              "24/7 emergency care",
              "30+ insurance partners with cashless treatment",
              "Digital health records and online consultations",
              "Comfortable, modern facilities",
              "4.9★ patient rating from 50,000+ patients",
            ].map((item, i) => (
              <ScrollReveal key={item} delay={i * 0.04}>
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-accent shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                  <span className="text-white/90 text-sm leading-relaxed">{item}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={0.3}>
            <Button href="/appointment" size="lg" className="mt-10 !bg-white !text-primary hover:!bg-white/90">
              Book an Appointment
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
