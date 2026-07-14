import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { services } from "@/data/services";
import { doctors } from "@/data/doctors";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const doctor = doctors.find((d) => d.id === service.doctorId);
  const related = services.filter((s) => s.id !== service.id).slice(0, 4);

  return (
    <div className="pt-[var(--header-height)]">
      {/* Breadcrumb */}
      <div className="bg-muted-light/50 border-b border-border/50">
        <div className="container-custom py-3">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-foreground transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/services" className="hover:text-foreground transition-colors">Services</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground font-medium">{service.name}</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Header */}
      <section className="section-padding bg-gradient-to-br from-primary-light/50 via-background to-background">
        <div className="container-custom">
          <ScrollReveal className="max-w-3xl">
            <div>
              <span className="text-5xl block mb-4" aria-hidden="true">{service.icon}</span>
              <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">{service.name}</h1>
              <p className="text-lg text-muted leading-relaxed mb-6">{service.description}</p>
              <div className="flex flex-wrap gap-3">
                <Button href="/appointment" size="lg">Book Appointment</Button>
                <Button href={`tel:+919876543210`} variant="outline" size="lg">Call to Enquire</Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Details */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Symptoms */}
              <ScrollReveal>
                <div className="card-base">
                  <h2 className="font-heading text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-emergency-light flex items-center justify-center text-sm">🔍</span>
                    Conditions & Symptoms We Treat
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {service.symptoms.map((s) => (
                      <div key={s} className="flex items-center gap-2 text-sm text-muted">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {s}
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Procedure */}
              <ScrollReveal>
                <div className="card-base">
                  <h2 className="font-heading text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary-light flex items-center justify-center text-sm">📋</span>
                    What to Expect
                  </h2>
                  <p className="text-muted leading-relaxed">{service.procedure}</p>
                  <div className="mt-4 flex items-center gap-2 text-sm text-primary font-medium">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                    Duration: {service.duration}
                  </div>
                </div>
              </ScrollReveal>

              {/* Benefits */}
              <ScrollReveal>
                <div className="card-base">
                  <h2 className="font-heading text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-accent-light flex items-center justify-center text-sm">✅</span>
                    Benefits
                  </h2>
                  <div className="space-y-2.5">
                    {service.benefits.map((b) => (
                      <div key={b} className="flex items-start gap-2.5 text-sm text-muted">
                        <svg className="w-4 h-4 text-accent shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                        {b}
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Equipment */}
              <ScrollReveal>
                <div className="card-base">
                  <h2 className="font-heading text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-secondary-light flex items-center justify-center text-sm">⚙️</span>
                    Equipment & Technology
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {service.equipment.map((e) => (
                      <span key={e} className="px-3 py-1.5 bg-muted-light rounded-lg text-sm text-foreground font-medium">{e}</span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Doctor Card */}
              {doctor && (
                <ScrollReveal direction="right">
                  <div className="card-base text-center">
                    <h3 className="text-xs uppercase tracking-wider text-muted font-semibold mb-4">Your Doctor</h3>
                    <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center mb-3">
                      <span className="text-2xl font-heading font-bold text-primary/40">{doctor.name.split(" ").slice(1).map(w => w[0]).join("")}</span>
                    </div>
                    <h4 className="font-heading font-bold text-foreground">{doctor.name}</h4>
                    <p className="text-primary text-sm font-medium mt-1">{doctor.specialization}</p>
                    <p className="text-xs text-muted mt-1">{doctor.qualification}</p>
                    <p className="text-xs text-muted mt-1">{doctor.experience} years experience</p>
                    <Button href="/appointment" size="md" className="w-full mt-4">Book with {doctor.name.split(" ")[0]}. {doctor.name.split(" ").pop()}</Button>
                  </div>
                </ScrollReveal>
              )}

              {/* Quick Contact */}
              <ScrollReveal direction="right" delay={0.1}>
                <div className="card-base bg-primary-light/50">
                  <h3 className="font-semibold text-foreground mb-3">Need Help?</h3>
                  <p className="text-sm text-muted mb-4">Call us for any queries about this service or to schedule a consultation.</p>
                  <a href="tel:+919876543210" className="inline-flex items-center gap-2 text-primary font-semibold text-sm">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                    </svg>
                    +91-98765-43210
                  </a>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="section-padding bg-muted-light/40">
        <div className="container-custom">
          <h2 className="font-heading text-2xl font-bold text-foreground mb-6">Other Services You May Need</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map((s) => (
              <Link key={s.id} href={`/services/${s.slug}`} className="card-base card-interactive flex flex-col text-center group">
                <span className="text-2xl block mb-2 group-hover:scale-110 transition-transform" aria-hidden="true">{s.icon}</span>
                <h3 className="font-semibold text-foreground text-sm">{s.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
