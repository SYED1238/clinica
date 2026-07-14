import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const portals = [
  {
    id: "patient",
    emoji: "👤",
    tag: "For Patients",
    title: "Patient Portal",
    desc: "Book appointments, view prescriptions, access lab reports, track medicine reminders and manage your entire health journey — from one secure dashboard.",
    color: "from-blue-500 to-indigo-600",
    lightBg: "from-blue-50/80 to-indigo-50/50",
    border: "border-blue-100 hover:border-blue-300",
    tagColor: "bg-blue-100 text-blue-700",
    features: ["Appointments", "Lab Reports", "Prescriptions", "Medicine Reminders", "Health Timeline", "Insurance"],
    cta: "Explore Patient Portal",
    mockup: [
      { icon: "📅", label: "Upcoming", val: "Tomorrow 10:30 AM", color: "text-blue-600" },
      { icon: "💊", label: "Medicines", val: "2 Due Tonight", color: "text-indigo-600" },
      { icon: "🧪", label: "Lab Report", val: "Ready — View Now", color: "text-emerald-600" },
    ],
  },
  {
    id: "doctor",
    emoji: "🩺",
    tag: "For Doctors",
    title: "Doctor Dashboard",
    desc: "A distraction-free clinical workspace. Access today's queue, patient history, digital prescriptions and lab requests — all optimised for fast-paced care.",
    color: "from-emerald-500 to-teal-600",
    lightBg: "from-emerald-50/80 to-teal-50/50",
    border: "border-emerald-100 hover:border-emerald-300",
    tagColor: "bg-emerald-100 text-emerald-700",
    features: ["Today's Queue", "Patient Records", "Digital Prescription", "Lab Requests", "Consultation Notes", "Follow-up Schedule"],
    cta: "Explore Doctor Dashboard",
    mockup: [
      { icon: "👥", label: "Today's Patients", val: "14 Scheduled", color: "text-emerald-600" },
      { icon: "📋", label: "Next Patient", val: "In 8 Minutes", color: "text-teal-600" },
      { icon: "🚨", label: "Alerts", val: "1 Emergency", color: "text-red-500" },
    ],
  },
  {
    id: "clinic",
    emoji: "🏥",
    tag: "For Management",
    title: "Clinic Management",
    desc: "A comprehensive back-office platform for reception, billing, scheduling and analytics. Run your clinic operations with clarity, speed and full control.",
    color: "from-violet-500 to-purple-600",
    lightBg: "from-violet-50/80 to-purple-50/50",
    border: "border-violet-100 hover:border-violet-300",
    tagColor: "bg-violet-100 text-violet-700",
    features: ["Appointment Calendar", "Billing & Invoices", "Doctor Scheduling", "Staff Management", "Inventory", "Analytics"],
    cta: "Explore Clinic Portal",
    mockup: [
      { icon: "📅", label: "Today's Bookings", val: "47 Appointments", color: "text-violet-600" },
      { icon: "💳", label: "Today's Revenue", val: "₹84,200", color: "text-purple-600" },
      { icon: "📊", label: "Occupancy", val: "92% Utilised", color: "text-indigo-600" },
    ],
  },
];

export function DigitalPortals() {
  return (
    <section className="section-padding bg-gradient-to-br from-muted-light/60 via-background to-primary-light/30" aria-labelledby="portals-heading">
      <div className="container-custom">
        <SectionHeading
          badge="Digital Portals"
          title="One Platform. Three Powerful Portals."
          subtitle="Whether you are a patient, doctor or administrator — every role has a dedicated, purpose-built digital workspace inside the Clinica ecosystem."
        />

        {/* Mobile Swipe Guide Indicator */}
        <div className="lg:hidden flex items-center justify-center gap-1.5 mb-5 text-[11px] font-bold tracking-wider text-primary/80 uppercase animate-pulse-soft">
          <span>Swipe to view all portals</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="animate-bounce-x">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </div>

        <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 -mx-4 px-4 lg:mx-0 lg:px-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0 clean-scrollbar">
          {portals.map((portal, i) => (
            <ScrollReveal 
              key={portal.id} 
              delay={i * 0.1}
              className="w-[285px] lg:w-auto shrink-0 snap-start h-auto flex flex-col"
            >
              <div className={`group relative flex flex-col h-full rounded-3xl border bg-gradient-to-br ${portal.lightBg} ${portal.border} overflow-hidden transition-all duration-400 hover:shadow-[0_16px_48px_rgba(0,0,0,0.1)] hover:-translate-y-1.5`}>

                {/* Gradient top accent bar */}
                <div className={`h-1 w-full bg-gradient-to-r ${portal.color}`} />

                <div className="flex flex-col flex-1 p-6 gap-5">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase mb-2 ${portal.tagColor}`}>
                        {portal.tag}
                      </span>
                      <h3 className="font-heading text-xl font-bold text-foreground flex items-center gap-2">
                        <span>{portal.emoji}</span> {portal.title}
                      </h3>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted leading-relaxed">{portal.desc}</p>

                  {/* Mini dashboard mockup */}
                  <div className="rounded-2xl bg-white/90 border border-white/80 shadow-sm p-3.5 space-y-2">
                    {portal.mockup.map((row) => (
                      <div key={row.label} className="flex items-center justify-between py-1.5 border-b border-border/30 last:border-0">
                        <div className="flex items-center gap-2 text-[11px] text-muted">
                          <span>{row.icon}</span>
                          <span>{row.label}</span>
                        </div>
                        <span className={`text-[11px] font-bold ${row.color}`}>{row.val}</span>
                      </div>
                    ))}
                  </div>

                  {/* Feature chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {portal.features.map((f) => (
                      <span
                        key={f}
                        className="px-2.5 py-1 rounded-full bg-white/80 border border-border/50 text-[10px] font-semibold text-muted"
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="mt-auto pt-2">
                    <Link
                      href="/digital-care"
                      className={`inline-flex w-full items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r ${portal.color} text-white text-sm font-bold shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300`}
                    >
                      {portal.cta}
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom strip */}
        <ScrollReveal delay={0.35}>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-border/50 bg-white/80 px-6 py-4 shadow-sm">
            <div className="flex items-center gap-3 text-sm text-muted">
              <span className="text-xl">🔐</span>
              <span>All portals are secured with multi-factor authentication and encrypted data storage.</span>
            </div>
            <Link
              href="/digital-care"
              className="shrink-0 text-sm font-bold text-primary hover:text-primary-dark flex items-center gap-1.5 transition-colors"
            >
              View Full Platform Overview
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
