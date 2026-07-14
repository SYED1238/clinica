import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const TECH_THEMES: Record<string, { bg: string; text: string; borderHover: string; glow: string }> = {
  "Digital Health Records": { bg: "bg-blue-500/8", text: "text-blue-600", borderHover: "hover:border-blue-200/80 hover:shadow-lg hover:shadow-blue-500/5", glow: "from-blue-500/3 to-transparent" },
  "Online Consultations": { bg: "bg-teal-500/8", text: "text-teal-600", borderHover: "hover:border-teal-200/80 hover:shadow-lg hover:shadow-teal-500/5", glow: "from-teal-500/3 to-transparent" },
  "Digital Prescriptions": { bg: "bg-purple-500/8", text: "text-purple-600", borderHover: "hover:border-purple-200/80 hover:shadow-lg hover:shadow-purple-500/5", glow: "from-purple-500/3 to-transparent" },
  "Online Lab Reports": { bg: "bg-emerald-500/8", text: "text-emerald-600", borderHover: "hover:border-emerald-200/80 hover:shadow-lg hover:shadow-emerald-500/5", glow: "from-emerald-500/3 to-transparent" },
  "Smart Reminders": { bg: "bg-amber-500/8", text: "text-amber-600", borderHover: "hover:border-amber-200/80 hover:shadow-lg hover:shadow-amber-500/5", glow: "from-amber-500/3 to-transparent" },
  "Patient Portal": { bg: "bg-indigo-500/8", text: "text-indigo-600", borderHover: "hover:border-indigo-200/80 hover:shadow-lg hover:shadow-indigo-500/5", glow: "from-indigo-500/3 to-transparent" },
};

const DEFAULT_THEME = {
  bg: "bg-primary/5",
  text: "text-primary",
  borderHover: "hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5",
  glow: "from-primary/3 to-transparent"
};

const features = [
  {
    icon: "📱",
    title: "Digital Health Records",
    description: "Access your complete medical history, prescriptions, and test reports securely online, anytime, anywhere.",
  },
  {
    icon: "🖥️",
    title: "Online Consultations",
    description: "Connect with our specialists through secure video consultations from the comfort of your home.",
  },
  {
    icon: "📄",
    title: "Digital Prescriptions",
    description: "Receive digital prescriptions directly on your phone. No more illegible handwriting or lost papers.",
  },
  {
    icon: "📊",
    title: "Online Lab Reports",
    description: "Get notified when your lab results are ready and view them instantly on our patient portal.",
  },
  {
    icon: "🔔",
    title: "Smart Reminders",
    description: "Automatic appointment reminders, medication alerts, and follow-up notifications via SMS and email.",
  },
  {
    icon: "🔐",
    title: "Patient Portal",
    description: "A secure, personal dashboard to manage appointments, view history, and communicate with your care team.",
  },
];

export function Technology() {
  return (
    <section className="section-padding" aria-labelledby="tech-heading">
      <div className="container-custom">
        <SectionHeading
          badge="Technology"
          title="Healthcare, Digitally Enhanced"
          subtitle="We combine clinical expertise with modern technology for a seamless healthcare experience."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {features.map((feat, i) => {
            const theme = TECH_THEMES[feat.title] || DEFAULT_THEME;
            return (
              <ScrollReveal key={feat.title} delay={i * 0.06}>
                <div className={`card-base card-interactive group h-full flex flex-col transition-all duration-300 relative overflow-hidden border-border/80 ${theme.borderHover}`}>
                  {/* Subtle Background Glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${theme.glow} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                  {/* Icon with colored container */}
                  <div className={`relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4 transition-all duration-300 ease-out group-hover:scale-115 group-hover:rotate-3 will-change-transform ${theme.bg} ${theme.text}`} aria-hidden="true">
                    {feat.icon}
                  </div>

                  {/* Feature text details */}
                  <h3 className="relative z-10 font-semibold text-foreground text-base mb-2">
                    {feat.title}
                  </h3>
                  <p className="relative z-10 text-sm text-muted leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

