import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { doctors } from "@/data/doctors";
import { services } from "@/data/services";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const doctor = doctors.find((d) => d.slug === slug);
  if (!doctor) return {};
  return {
    title: `${doctor.name} - ${doctor.specialization}`,
    description: doctor.about,
  };
}

export default async function DoctorDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const doctor = doctors.find((d) => d.slug === slug);
  if (!doctor) notFound();

  // Find the primary service managed by this doctor
  const service = services.find((s) => s.doctorId === doctor.id);

  return (
    <div className="pt-[var(--header-height)]">
      {/* Breadcrumb */}
      <div className="bg-muted-light/50 border-b border-border/50">
        <div className="container-custom py-3">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <ol className="flex items-center gap-2">
              <li><Link href="/" className="hover:text-foreground transition-colors">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/doctors" className="hover:text-foreground transition-colors">Doctors</Link></li>
              <li aria-hidden="true">/</li>
              <li className="text-foreground font-medium">{doctor.name}</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Profile Header */}
      <section className="section-padding bg-gradient-to-br from-primary-light/50 via-background to-background">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12 items-center">
            {/* Left/Avatar */}
            <div className="md:col-span-1 flex justify-center">
              <ScrollReveal>
                <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 border-4 border-white shadow-xl flex items-center justify-center">
                  <span className="text-6xl font-heading font-bold text-primary/30">
                    {doctor.name.split(" ").slice(1).map(w => w[0]).join("")}
                  </span>
                </div>
              </ScrollReveal>
            </div>

            {/* Right/Info */}
            <div className="md:col-span-2 space-y-4 text-center md:text-left">
              <ScrollReveal delay={0.1}>
                <span className="inline-block px-3.5 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold uppercase tracking-wide">
                  {doctor.department}
                </span>
                <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-2">{doctor.name}</h1>
                <p className="text-lg text-primary font-medium mt-1">{doctor.specialization}</p>
                <p className="text-muted text-sm">{doctor.qualification}</p>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <div className="flex flex-wrap justify-center md:justify-start gap-6 text-sm text-muted pt-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-lg" aria-hidden="true">💼</span>
                    <span><strong>{doctor.experience}+ Years</strong> Experience</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-lg" aria-hidden="true">🗣️</span>
                    <span>{doctor.languages.join(", ")}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-lg" aria-hidden="true">🟢</span>
                    <span className="text-accent font-semibold">Available</span>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.3} className="pt-2">
                <div className="flex flex-wrap justify-center md:justify-start gap-3">
                  <Button href="/appointment" size="lg">Book Appointment</Button>
                  {service && (
                    <Button href={`/services/${service.slug}`} variant="outline" size="lg">
                      View Department Services
                    </Button>
                  )}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Sections */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main Info */}
            <div className="lg:col-span-2 space-y-8">
              {/* About */}
              <ScrollReveal>
                <div className="card-base">
                  <h2 className="font-heading text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-primary-light flex items-center justify-center text-sm">👤</span>
                    Professional Biography
                  </h2>
                  <p className="text-muted leading-relaxed">{doctor.about}</p>
                </div>
              </ScrollReveal>

              {/* Awards & Honors */}
              {doctor.awards.length > 0 && (
                <ScrollReveal>
                  <div className="card-base">
                    <h2 className="font-heading text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                      <span className="w-8 h-8 rounded-lg bg-accent-light flex items-center justify-center text-sm">🏆</span>
                      Awards & Recognition
                    </h2>
                    <ul className="space-y-3">
                      {doctor.awards.map((award, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-foreground">
                          <span className="text-accent shrink-0 mt-0.5" aria-hidden="true">★</span>
                          <span>{award}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              )}
            </div>

            {/* Sidebar Details */}
            <div className="space-y-6">
              {/* Availability Box */}
              <ScrollReveal direction="right">
                <div className="card-base">
                  <h3 className="font-heading text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                    <span className="w-7 h-7 rounded-lg bg-secondary-light flex items-center justify-center text-sm">📅</span>
                    Consulting Schedule
                  </h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between py-2 border-b border-border/50">
                      <span className="text-muted">Days</span>
                      <span className="font-semibold text-foreground">{doctor.availability.split(", ")[0] || "Mon - Sat"}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border/50">
                      <span className="text-muted">Timings</span>
                      <span className="font-semibold text-foreground">{doctor.availability.split(", ")[1] || "9 AM - 5 PM"}</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-muted">Type</span>
                      <span className="font-semibold text-accent">In-Person & Video</span>
                    </div>
                  </div>
                  <Button href="/appointment" size="md" className="w-full mt-5">
                    Request Appointment Slot
                  </Button>
                </div>
              </ScrollReveal>

              {/* Emergency reminder */}
              <ScrollReveal direction="right" delay={0.1}>
                <div className="card-base bg-emergency-light/50 border-emergency/10">
                  <h3 className="font-semibold text-emergency mb-2">Emergency Cases</h3>
                  <p className="text-xs text-muted leading-relaxed mb-3">
                    If this is an acute emergency, please contact the 24/7 emergency unit directly.
                  </p>
                  <a href="tel:+919876543211" className="text-xs font-bold text-emergency hover:underline">
                    🚨 Emergency: +91-98765-43211
                  </a>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
