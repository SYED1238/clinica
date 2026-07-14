"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";

const insurersList = [
  { name: "Star Health & Allied Insurance", type: "Cashless & Reimbursement", contact: "1800-425-2255" },
  { name: "HDFC Ergo General Insurance", type: "Cashless & Reimbursement", contact: "1800-2700-700" },
  { name: "ICICI Lombard General Insurance", type: "Cashless & Reimbursement", contact: "1800-2666" },
  { name: "Bajaj Allianz General Insurance", type: "Cashless & Reimbursement", contact: "1800-209-5858" },
  { name: "Niva Bupa Health Insurance", type: "Cashless & Reimbursement", contact: "1860-500-8888" },
  { name: "Care Health Insurance (Religare)", type: "Cashless & Reimbursement", contact: "1800-102-4488" },
  { name: "The New India Assurance Co.", type: "Cashless & Reimbursement", contact: "1800-209-1415" },
  { name: "United India Insurance Co.", type: "Cashless & Reimbursement", contact: "1800-425-8333" },
  { name: "The Oriental Insurance Co.", type: "Cashless & Reimbursement", contact: "1800-11-8484" },
  { name: "SBI General Insurance", type: "Cashless & Reimbursement", contact: "1800-102-1111" },
  { name: "Aditya Birla Health Insurance", type: "Cashless & Reimbursement", contact: "1800-270-7000" },
  { name: "Tata AIG General Insurance", type: "Cashless & Reimbursement", contact: "1800-266-7780" },
];

export default function InsurancePage() {
  const [search, setSearch] = useState("");

  const filtered = insurersList.filter((ins) =>
    ins.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="pt-[var(--header-height)]">
      {/* Hero */}
      <section className="section-padding bg-gradient-to-br from-primary-light via-background to-secondary-light">
        <div className="container-custom text-center max-w-3xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold tracking-wide uppercase mb-4">Insurance</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">Cashless Health Insurance</h1>
          <p className="text-lg text-muted leading-relaxed">We support cashless hospitalisation and direct claims with 30+ leading insurance and corporate health partners.</p>
        </div>
      </section>

      {/* Cashless Guide */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <SectionHeading
            badge="Process"
            title="How Cashless Claims Work"
            subtitle="Follow these simple steps for a hassle-free cashless treatment experience."
          />
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Show Card & ID",
                desc: "Present your health insurance e-card along with a valid government ID at our TPA/Insurance Desk.",
              },
              {
                step: "02",
                title: "Pre-Auth Form",
                desc: "Our desk will coordinate with the treating physician to fill out and submit the pre-authorisation form to your insurer.",
              },
              {
                step: "03",
                title: "Approval & Discharge",
                desc: "Once the insurer approves, cashless treatment proceeds. Pay only non-medical expenses at discharge.",
              },
            ].map((s, i) => (
              <ScrollReveal key={s.step} delay={i * 0.08} className="card-base text-center">
                <span className="text-3xl font-heading font-bold text-primary/30 block mb-2">{s.step}</span>
                <h3 className="font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Searchable Partners */}
      <section className="section-padding bg-muted-light/40">
        <div className="container-custom max-w-3xl">
          <SectionHeading
            badge="Partners"
            title="Accepted Insurance Providers"
            subtitle="Search our list of partner health insurance providers."
          />
          <div className="mb-8">
            <input
              type="search"
              placeholder="Search insurance provider..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-3 border border-border rounded-xl bg-white text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              aria-label="Search insurance providers"
            />
          </div>

          <div className="space-y-3">
            {filtered.map((ins, i) => (
              <ScrollReveal key={ins.name} delay={i * 0.02} className="card-base !p-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-foreground">{ins.name}</h3>
                  <p className="text-xs text-muted mt-0.5">Facility: {ins.type}</p>
                </div>
                <div className="text-right text-xs text-muted">
                  <span>Hotline: </span>
                  <a href={`tel:${ins.contact}`} className="font-semibold text-primary hover:underline">{ins.contact}</a>
                </div>
              </ScrollReveal>
            ))}
            {filtered.length === 0 && (
              <div className="text-center py-12 text-muted">No insurance partners found matching your search.</div>
            )}
          </div>
        </div>
      </section>

      {/* Corporate Plans */}
      <section className="section-padding text-center">
        <div className="container-custom max-w-2xl">
          <h2 className="font-heading text-3xl font-bold text-foreground mb-4">Corporate Health Programs</h2>
          <p className="text-muted leading-relaxed mb-6">We provide health checkups, corporate wellness webinars, and customized cashless health panels for companies. Partner with us for corporate employee health packages.</p>
          <Button href="/contact">Enquire About Corporate Panels</Button>
        </div>
      </section>
    </div>
  );
}
