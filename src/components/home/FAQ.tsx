import Link from "next/link";
import { faqData } from "@/data/faq";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function FAQ() {
  const topFaqs = faqData.slice(0, 5);

  return (
    <section className="section-padding bg-muted-light/40" aria-labelledby="faq-heading">
      <div className="container-custom max-w-3xl">
        <SectionHeading
          badge="FAQ"
          title="Frequently Asked Questions"
          subtitle="Quick answers to the most common questions from our patients."
        />
        <ScrollReveal>
          <Accordion
            items={topFaqs.map((faq) => ({
              id: faq.id,
              question: faq.question,
              answer: faq.answer,
            }))}
          />
        </ScrollReveal>
        <div className="text-center mt-10">
          <Link href="/faq" className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all">
            View All FAQs
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
