"use client";

import { useState } from "react";
import { faqData, faqCategories } from "@/data/faq";
import { Accordion } from "@/components/ui/Accordion";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function FAQPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = faqData.filter((faq) => {
    const matchesCat = category === "All" || faq.category === category;
    const matchesSearch = faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="pt-[var(--header-height)]">
      <section className="section-padding bg-gradient-to-br from-primary-light via-background to-secondary-light">
        <div className="container-custom text-center max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold tracking-wide uppercase mb-4">FAQ</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-muted leading-relaxed">Find quick answers to common questions about our services, appointments, insurance, and more.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          {/* Search */}
          <div className="mb-6">
            <input
              type="search"
              placeholder="Search FAQ..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-3 border border-border rounded-xl bg-white text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              aria-label="Search frequently asked questions"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-8">
            {faqCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  category === cat
                    ? "bg-primary text-white"
                    : "bg-white text-muted border border-border hover:border-primary hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* FAQ List */}
          <ScrollReveal>
            <Accordion
              items={filtered.map((faq) => ({
                id: faq.id,
                question: faq.question,
                answer: faq.answer,
              }))}
            />
          </ScrollReveal>

          {filtered.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted text-lg">No questions found matching your search.</p>
              <button onClick={() => { setCategory("All"); setSearch(""); }} className="text-primary font-medium mt-2">Clear filters</button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
