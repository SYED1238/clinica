import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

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
          {features.map((feat, i) => (
            <ScrollReveal key={feat.title} delay={i * 0.06}>
              <div className="card-base card-interactive h-full">
                <span className="text-3xl block mb-3" aria-hidden="true">{feat.icon}</span>
                <h3 className="font-semibold text-foreground mb-2">{feat.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{feat.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
