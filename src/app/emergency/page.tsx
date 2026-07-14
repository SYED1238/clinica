import type { Metadata } from "next";
import { CONTACT } from "@/lib/constants";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Emergency Services",
  description: "24/7 emergency medical services at Clinica. Trauma care, cardiac emergencies, ambulance service, and life-saving care available round the clock.",
};

export default function EmergencyPage() {
  return (
    <div className="pt-[var(--header-height)]">
      {/* Alert Banner */}
      <section className="bg-emergency text-white">
        <div className="container-custom py-16 md:py-20 text-center">
          <ScrollReveal>
            <div className="text-5xl mb-4">🚨</div>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">Medical Emergency?</h1>
            <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">Our emergency department is open 24 hours a day, 7 days a week, 365 days a year. Do not wait — call now.</p>
            <a
              href={`tel:${CONTACT.emergency}`}
              className="inline-flex items-center gap-3 px-10 py-5 bg-white text-emergency font-bold text-xl rounded-2xl hover:bg-white/90 transition-colors shadow-xl"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              {CONTACT.emergency}
            </a>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            <ScrollReveal>
              <div className="card-base h-full">
                <h2 className="font-heading text-xl font-bold text-foreground mb-3 flex items-center gap-2">🏥 Emergency Department</h2>
                <p className="text-muted leading-relaxed mb-4">Fully equipped emergency room with trained emergency physicians, trauma bay, and resuscitation suite available round the clock.</p>
                <ul className="space-y-2 text-sm text-muted">
                  <li className="flex items-center gap-2"><span className="text-accent" aria-hidden="true">✓</span> 24/7 emergency physicians</li>
                  <li className="flex items-center gap-2"><span className="text-accent" aria-hidden="true">✓</span> Advanced cardiac life support</li>
                  <li className="flex items-center gap-2"><span className="text-accent" aria-hidden="true">✓</span> Trauma management</li>
                  <li className="flex items-center gap-2"><span className="text-accent" aria-hidden="true">✓</span> Pediatric emergencies</li>
                  <li className="flex items-center gap-2"><span className="text-accent" aria-hidden="true">✓</span> Poisoning & overdose care</li>
                </ul>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="card-base h-full">
                <h2 className="font-heading text-xl font-bold text-foreground mb-3 flex items-center gap-2">🚑 Ambulance Service</h2>
                <p className="text-muted leading-relaxed mb-4">Our ambulance fleet is equipped with advanced life support equipment and staffed by trained paramedics.</p>
                <ul className="space-y-2 text-sm text-muted">
                  <li className="flex items-center gap-2"><span className="text-accent" aria-hidden="true">✓</span> GPS-tracked ambulances</li>
                  <li className="flex items-center gap-2"><span className="text-accent" aria-hidden="true">✓</span> ALS-equipped vehicles</li>
                  <li className="flex items-center gap-2"><span className="text-accent" aria-hidden="true">✓</span> Trained paramedic staff</li>
                  <li className="flex items-center gap-2"><span className="text-accent" aria-hidden="true">✓</span> Average response time: 15 min</li>
                  <li className="flex items-center gap-2"><span className="text-accent" aria-hidden="true">✓</span> Coverage within 25 km radius</li>
                </ul>
              </div>
            </ScrollReveal>
          </div>

          {/* Directions */}
          <ScrollReveal>
            <div className="card-base">
              <h2 className="font-heading text-xl font-bold text-foreground mb-3">📍 How to Reach Us</h2>
              <p className="text-muted mb-4">{CONTACT.address}</p>
              <div className="rounded-xl overflow-hidden border border-border h-[300px] mb-4">
                <iframe
                  src={CONTACT.mapUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Emergency directions map"
                />
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${CONTACT.coordinates.lat},${CONTACT.coordinates.lng}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white font-medium rounded-xl hover:bg-primary-dark transition-colors text-sm">
                  Get Directions →
                </a>
                <a href={`tel:${CONTACT.emergency}`} className="inline-flex items-center gap-2 px-5 py-2.5 bg-emergency text-white font-medium rounded-xl hover:bg-emergency/90 transition-colors text-sm">
                  Call Emergency
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
