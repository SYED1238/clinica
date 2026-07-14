import type { Metadata } from "next";
import { CONTACT, WORKING_HOURS } from "@/lib/constants";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Clinica. Call, WhatsApp, email, or visit us. Find our location, working hours, and parking information.",
};

export default function ContactPage() {
  return (
    <div className="pt-[var(--header-height)]">
      <section className="section-padding bg-gradient-to-br from-primary-light via-background to-secondary-light">
        <div className="container-custom text-center max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold tracking-wide uppercase mb-4">Contact Us</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">We&apos;re Here to Help</h1>
          <p className="text-lg text-muted leading-relaxed">Have questions or need to schedule a visit? Reach out to us through any of the channels below.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Cards */}
            <div className="lg:col-span-1 space-y-5">
              <ScrollReveal>
                <a href={`tel:${CONTACT.phone}`} className="card-base card-interactive flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center shrink-0">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                    <p className="text-primary font-medium">{CONTACT.phone}</p>
                    <p className="text-xs text-muted mt-1">Mon – Sat, 8 AM – 9 PM</p>
                  </div>
                </a>
              </ScrollReveal>

              <ScrollReveal delay={0.05}>
                <a href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noopener noreferrer" className="card-base card-interactive flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#25D366]/10 flex items-center justify-center shrink-0">
                    <span className="text-xl">💬</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">WhatsApp</h3>
                    <p className="text-[#25D366] font-medium">Chat with us</p>
                    <p className="text-xs text-muted mt-1">Quick responses, 7 days a week</p>
                  </div>
                </a>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <a href={`mailto:${CONTACT.email}`} className="card-base card-interactive flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary-light flex items-center justify-center shrink-0">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--secondary)" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="M22 7l-10 6L2 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Email</h3>
                    <p className="text-secondary font-medium">{CONTACT.email}</p>
                    <p className="text-xs text-muted mt-1">We respond within 24 hours</p>
                  </div>
                </a>
              </ScrollReveal>

              <ScrollReveal delay={0.15}>
                <div className="card-base flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent-light flex items-center justify-center shrink-0">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Address</h3>
                    <p className="text-sm text-muted leading-relaxed">{CONTACT.address}</p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Working Hours */}
              <ScrollReveal delay={0.2}>
                <div className="card-base">
                  <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                    Working Hours
                  </h3>
                  <div className="space-y-2">
                    {WORKING_HOURS.map((wh) => (
                      <div key={wh.day} className="flex justify-between text-sm">
                        <span className="text-muted">{wh.day}</span>
                        <span className={wh.day === "Emergency" ? "text-emergency font-semibold" : "text-foreground font-medium"}>{wh.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Parking */}
              <ScrollReveal delay={0.25}>
                <div className="card-base bg-muted-light/50">
                  <h3 className="font-semibold text-foreground mb-2">🅿️ Parking</h3>
                  <p className="text-sm text-muted leading-relaxed">Free parking for patients with 150+ spaces. Valet service available during peak hours. Accessible parking spots near the entrance.</p>
                </div>
              </ScrollReveal>
            </div>

            {/* Map & Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Map */}
              <ScrollReveal direction="right">
                <div className="rounded-2xl overflow-hidden border border-border shadow-sm h-[350px]">
                  <iframe
                    src={CONTACT.mapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Clinica location map"
                  />
                </div>
              </ScrollReveal>

              {/* Contact Form */}
              <ScrollReveal direction="right" delay={0.1}>
                <div className="card-base">
                  <h2 className="font-heading text-xl font-bold text-foreground mb-2">Send Us a Message</h2>
                  <p className="text-sm text-muted mb-6">Fill out the form below and we&apos;ll get back to you as soon as possible.</p>
                  <ContactForm />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
