import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "News & Events",
  description: "Read the latest press releases, healthcare announcements, and community health camps organized by Clinica.",
};

const newsArticles = [
  {
    id: "news-1",
    date: "July 10, 2026",
    title: "Clinica Partners with Major Global Insurers for Cashless Corporate Panels",
    desc: "Clinica has expanded its cashless insurance network to include major corporate panel administrators, offering direct settlement across all 16 specialties.",
    badge: "Partnership",
  },
  {
    id: "news-2",
    date: "June 25, 2026",
    title: "Free Community Diabetes & Hypertension Screening Camp Next Sunday",
    desc: "Join our primary medicine doctors for free diagnostic testing, glucose monitoring, and clinical lifestyle consults at the clinic's reception lounge.",
    badge: "Community Event",
  },
  {
    id: "news-3",
    date: "May 18, 2026",
    title: "Clinica Integrates Advanced 4D Obstetric Ultrasound Scanning Equipment",
    desc: "Our gynecology and diagnostics departments have upgraded to high-definition obstetric scanners to provide unmatched prenatal monitoring clarity.",
    badge: "Equipment Update",
  },
  {
    id: "news-4",
    date: "April 05, 2026",
    title: "Dr. Arjun Kapoor Honored with Outstanding Cardiologist of the Year Award",
    desc: "Our senior interventional cardiologist was recognized by the National Medical Council for leading advanced keyhole cardiovascular surgeries.",
    badge: "Accolade",
  },
];

export default function NewsPage() {
  return (
    <div className="pt-[var(--header-height)]">
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-primary-light via-background to-secondary-light">
        <div className="container-custom text-center max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold tracking-wide uppercase mb-4">News & Press</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">Latest Press & Announcements</h1>
          <p className="text-lg text-muted leading-relaxed">Stay updated with Clinica&apos;s healthcare initiatives, new equipment deployments, and community campaigns.</p>
        </div>
      </section>

      {/* Main List */}
      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <div className="space-y-6">
            {newsArticles.map((article, i) => (
              <ScrollReveal key={article.id} delay={i * 0.08} className="card-base flex flex-col md:flex-row md:items-center gap-6">
                {/* Date Side */}
                <div className="md:w-1/4 shrink-0">
                  <span className="inline-block px-2.5 py-0.5 rounded bg-primary-light text-primary text-[10px] uppercase font-bold tracking-wider mb-2">
                    {article.badge}
                  </span>
                  <div className="text-xs text-muted font-semibold">{article.date}</div>
                </div>

                {/* Content Side */}
                <div className="flex-1 space-y-2">
                  <h2 className="font-heading font-bold text-foreground text-lg hover:text-primary transition-colors">
                    {article.title}
                  </h2>
                  <p className="text-sm text-muted leading-relaxed">
                    {article.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Media Contact banner */}
      <section className="section-padding bg-muted-light/40 text-center">
        <div className="container-custom max-w-xl">
          <h2 className="font-heading text-2xl font-bold text-foreground mb-3">Media & Press Inquiries</h2>
          <p className="text-sm text-muted mb-4">
            For press statements, community relations enquiries, or official corporate coordination, get in touch with our relations team.
          </p>
          <a href="mailto:media@clinica.health" className="text-primary font-semibold hover:underline text-sm">
            media@clinica.health
          </a>
        </div>
      </section>
    </div>
  );
}
