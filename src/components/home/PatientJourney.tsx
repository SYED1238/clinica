"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { useInView } from "@/hooks/useInView";

const steps = [
  { icon: "📅", label: "Appointment", desc: "Book online or call" },
  { icon: "🛎️", label: "Reception", desc: "Quick check-in" },
  { icon: "👨‍⚕️", label: "Consultation", desc: "Meet your doctor" },
  { icon: "🔍", label: "Diagnosis", desc: "Thorough assessment" },
  { icon: "🧪", label: "Tests", desc: "Lab & imaging" },
  { icon: "💊", label: "Treatment", desc: "Personalized care" },
  { icon: "📝", label: "Prescription", desc: "Digital prescriptions" },
  { icon: "💳", label: "Payment", desc: "Cashless options" },
  { icon: "🔄", label: "Follow-up", desc: "Continued care" },
  { icon: "✅", label: "Recovery", desc: "Back to health" },
];

export function PatientJourney() {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <section className="section-padding overflow-hidden" aria-labelledby="journey-heading">
      <div className="container-custom">
        <SectionHeading
          badge="Patient Journey"
          title="Your Path to Better Health"
          subtitle="A seamless, transparent experience from booking to recovery."
        />
        <div ref={ref} className="relative">
          {/* Horizontal scroll container */}
          <div className="flex gap-0 overflow-x-auto pb-4 scrollbar-hide -mx-4 px-4 snap-x snap-mandatory">
            {steps.map((step, i) => (
              <div
                key={step.label}
                className="flex items-center shrink-0 snap-start"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateY(0)" : "translateY(20px)",
                  transition: `all 0.4s ease-out ${i * 0.08}s`,
                }}
              >
                <div className="flex flex-col items-center text-center w-28 sm:w-32">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-2 transition-colors duration-500 ${
                    inView ? "bg-primary-light" : "bg-muted-light"
                  }`}>
                    {step.icon}
                  </div>
                  <span className="text-sm font-semibold text-foreground">{step.label}</span>
                  <span className="text-xs text-muted mt-0.5">{step.desc}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className="w-8 sm:w-12 flex items-center justify-center shrink-0 -mt-8">
                    <div
                      className="h-0.5 w-full bg-gradient-to-r from-primary/30 to-primary/10 rounded"
                      style={{
                        transform: inView ? "scaleX(1)" : "scaleX(0)",
                        transition: `transform 0.5s ease-out ${i * 0.08 + 0.2}s`,
                        transformOrigin: "left",
                      }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
