import Link from "next/link";
import { services } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const SERVICE_THEMES: Record<string, { bg: string; text: string; borderHover: string; glow: string }> = {
  "general-medicine": { bg: "bg-blue-500/8", text: "text-blue-600", borderHover: "hover:border-blue-200/80 hover:shadow-lg hover:shadow-blue-500/5", glow: "from-blue-500/3 to-transparent" },
  "dental-care": { bg: "bg-teal-500/8", text: "text-teal-600", borderHover: "hover:border-teal-200/80 hover:shadow-lg hover:shadow-teal-500/5", glow: "from-teal-500/3 to-transparent" },
  "orthopedics": { bg: "bg-indigo-500/8", text: "text-indigo-600", borderHover: "hover:border-indigo-200/80 hover:shadow-lg hover:shadow-indigo-500/5", glow: "from-indigo-500/3 to-transparent" },
  "pediatrics": { bg: "bg-amber-500/8", text: "text-amber-600", borderHover: "hover:border-amber-200/80 hover:shadow-lg hover:shadow-amber-500/5", glow: "from-amber-500/3 to-transparent" },
  "gynecology": { bg: "bg-rose-500/8", text: "text-rose-600", borderHover: "hover:border-rose-200/80 hover:shadow-lg hover:shadow-rose-500/5", glow: "from-rose-500/3 to-transparent" },
  "dermatology": { bg: "bg-orange-500/8", text: "text-orange-600", borderHover: "hover:border-orange-200/80 hover:shadow-lg hover:shadow-orange-500/5", glow: "from-orange-500/3 to-transparent" },
  "cardiology": { bg: "bg-red-500/8", text: "text-red-600", borderHover: "hover:border-red-200/80 hover:shadow-lg hover:shadow-red-500/5", glow: "from-red-500/3 to-transparent" },
  "ent": { bg: "bg-cyan-500/8", text: "text-cyan-600", borderHover: "hover:border-cyan-200/80 hover:shadow-lg hover:shadow-cyan-500/5", glow: "from-cyan-500/3 to-transparent" },
  "neurology": { bg: "bg-purple-500/8", text: "text-purple-600", borderHover: "hover:border-purple-200/80 hover:shadow-lg hover:shadow-purple-500/5", glow: "from-purple-500/3 to-transparent" },
  "diabetology": { bg: "bg-emerald-500/8", text: "text-emerald-600", borderHover: "hover:border-emerald-200/80 hover:shadow-lg hover:shadow-emerald-500/5", glow: "from-emerald-500/3 to-transparent" },
  "physiotherapy": { bg: "bg-lime-500/8", text: "text-lime-600", borderHover: "hover:border-lime-200/80 hover:shadow-lg hover:shadow-lime-500/5", glow: "from-lime-500/3 to-transparent" },
  "eye-care": { bg: "bg-sky-500/8", text: "text-sky-600", borderHover: "hover:border-sky-200/80 hover:shadow-lg hover:shadow-sky-500/5", glow: "from-sky-500/3 to-transparent" },
  "radiology": { bg: "bg-violet-500/8", text: "text-violet-600", borderHover: "hover:border-violet-200/80 hover:shadow-lg hover:shadow-violet-500/5", glow: "from-violet-500/3 to-transparent" },
  "laboratory": { bg: "bg-fuchsia-500/8", text: "text-fuchsia-600", borderHover: "hover:border-fuchsia-200/80 hover:shadow-lg hover:shadow-fuchsia-500/5", glow: "from-fuchsia-500/3 to-transparent" },
  "vaccination": { bg: "bg-blue-500/8", text: "text-blue-600", borderHover: "hover:border-blue-200/80 hover:shadow-lg hover:shadow-blue-500/5", glow: "from-blue-500/3 to-transparent" },
  "health-checkups": { bg: "bg-emerald-500/8", text: "text-emerald-600", borderHover: "hover:border-emerald-200/80 hover:shadow-lg hover:shadow-emerald-500/5", glow: "from-emerald-500/3 to-transparent" },
};

const DEFAULT_THEME = {
  bg: "bg-primary/5",
  text: "text-primary",
  borderHover: "hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5",
  glow: "from-primary/3 to-transparent"
};

export function FeaturedServices() {
  const displayedServices = services.slice(0, 8);

  return (
    <section className="section-padding bg-gradient-to-b from-muted-light/10 via-background to-muted-light/35" aria-labelledby="services-heading">
      <div className="container-custom">
        <SectionHeading
          badge="Our Services"
          title="Comprehensive Healthcare Services"
          subtitle="From preventive care to advanced surgical procedures, our 16 departments cover every aspect of your health."
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {displayedServices.map((svc, i) => {
            const theme = SERVICE_THEMES[svc.slug] || DEFAULT_THEME;
            const responsiveClass = i >= 6 ? "hidden lg:block" : "";

            return (
              <ScrollReveal key={svc.id} delay={i * 0.02} className={responsiveClass}>
                <Link
                  href={`/services/${svc.slug}`}
                  className={`card-base card-interactive group h-full flex flex-col text-center transition-all duration-300 relative overflow-hidden border-border/80 ${theme.borderHover}`}
                >
                  {/* Subtle Background Glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${theme.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                  {/* Icon with colored ring container */}
                  <div className={`relative z-10 w-14 h-14 mx-auto rounded-2xl flex items-center justify-center text-2xl mb-4 transition-all duration-300 ease-out group-hover:scale-115 group-hover:rotate-3 will-change-transform ${theme.bg} ${theme.text}`} aria-hidden="true">
                    {svc.icon}
                  </div>

                  {/* Service Text details */}
                  <h3 className="relative z-10 font-semibold text-foreground text-sm mb-1.5 transition-colors duration-200">
                    {svc.name}
                  </h3>
                  <p className="relative z-10 text-xs text-muted leading-relaxed line-clamp-2">
                    {svc.shortDescription}
                  </p>

                  {/* Learn more prompt */}
                  <span className={`relative z-10 inline-flex items-center gap-1.5 mt-auto pt-4 text-xs font-semibold ${theme.text} transition-colors duration-300`}>
                    Learn more
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      className="transform transition-transform duration-300 ease-out group-hover:translate-x-1 will-change-transform"
                      aria-hidden="true"
                    >
                      <path d="M3 6h6M7 4l2 2-2 2" />
                    </svg>
                  </span>
                </Link>
              </ScrollReveal>
            );
          })}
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

