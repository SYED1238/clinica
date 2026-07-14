import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { StarRating } from "@/components/ui/StarRating";

export function Testimonials() {
  return (
    <section className="section-padding bg-muted-light/40" aria-labelledby="testimonials-heading">
      <div className="container-custom">
        <SectionHeading
          badge="Patient Stories"
          title="What Our Patients Say"
          subtitle="Real experiences from real patients. Your trust is our greatest reward."
        />
        {/* Mobile Swipe Guide Indicator */}
        <div className="sm:hidden flex items-center justify-center gap-1.5 mb-5 text-[11px] font-bold tracking-wider text-primary/80 uppercase animate-pulse-soft">
          <span>Swipe to view all stories</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="animate-bounce-x">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-6 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:overflow-visible sm:pb-0 clean-scrollbar">
          {testimonials.slice(0, 6).map((t, i) => (
            <ScrollReveal 
              key={t.id} 
              delay={i * 0.06}
              className="w-[285px] sm:w-auto shrink-0 snap-start h-auto flex flex-col"
            >
              <div className="card-base h-full flex flex-col">
                <StarRating rating={t.rating} className="mb-3" />
                <p className="text-sm text-muted leading-relaxed flex-1 mb-4">
                  &ldquo;{t.review}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                    <span className="text-xs font-bold text-primary/60">
                      {t.name.split(" ").map(w => w[0]).join("")}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{t.name}</div>
                    <div className="text-xs text-muted">{t.department} • {new Date(t.date).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}</div>
                  </div>
                  {t.verified && (
                    <span className="ml-auto text-xs text-accent font-medium flex items-center gap-1">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--accent)" aria-hidden="true"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                      Verified
                    </span>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
