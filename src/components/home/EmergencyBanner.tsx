import { Button } from "@/components/ui/Button";
import { CONTACT } from "@/lib/constants";

export function EmergencyBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-emergency to-[#b91c1c] text-white" aria-label="Emergency services">
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/10 translate-y-1/2 -translate-x-1/2" />
      </div>
      <div className="container-custom py-12 md:py-16 relative">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-semibold tracking-wide uppercase mb-4">
              24/7 Emergency Services
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-3">
              Medical Emergency?
            </h2>
            <p className="text-white/80 max-w-md leading-relaxed">
              Our emergency department is open round the clock with trained
              physicians, fully equipped resuscitation facilities, and a rapid
              response ambulance fleet.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a
              href={`tel:${CONTACT.emergency}`}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-emergency font-bold text-lg rounded-xl hover:bg-white/90 transition-colors shadow-lg"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              {CONTACT.emergency}
            </a>
            <Button href="/emergency" variant="ghost" size="lg" className="!text-white border border-white/30 hover:!bg-white/10">
              Get Directions
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
