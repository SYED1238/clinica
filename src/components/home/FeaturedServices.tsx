import Link from "next/link";
import { services } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function FeaturedServices() {
  return (
    <section className="section-padding bg-muted-light/40" aria-labelledby="services-heading">
      <div className="container-custom">
        <SectionHeading
          badge="Our Services"
          title="Comprehensive Healthcare Services"
          subtitle="From preventive care to advanced surgical procedures, our 16 departments cover every aspect of your health."
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {services.map((svc, i) => (
            <ScrollReveal key={svc.id} delay={i * 0.03}>
              <Link
                href={`/services/${svc.slug}`}
                className="card-base card-interactive group h-full flex flex-col text-center"
              >
                <span className="text-3xl block mb-3 group-hover:scale-110 transition-transform duration-300" aria-hidden="true">
                  {svc.icon}
                </span>
                <h3 className="font-semibold text-foreground text-sm mb-1.5">
                  {svc.name}
                </h3>
                <p className="text-xs text-muted leading-relaxed line-clamp-2">
                  {svc.shortDescription}
                </p>
                <span className="inline-flex items-center gap-1 mt-3 text-xs text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M3 6h6M7 4l2 2-2 2" /></svg>
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link href="/services" className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all">
            View All Services
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
