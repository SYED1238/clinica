"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CONTACT } from "@/lib/constants";
import { PremiumMedicalIllustration } from "@/components/ui/PremiumMedicalIllustration";


export function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-var(--header-height))] flex items-center overflow-hidden pt-[var(--header-height)]">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-light via-background to-secondary-light" />
        <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-1/4 -left-20 w-[400px] h-[400px] rounded-full bg-secondary/5 blur-3xl" />
      </div>

      {/* Floating Medical Icons */}
      <div className="absolute inset-0 -z-5 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-[15%] right-[10%] text-4xl opacity-10 animate-float" style={{ animationDelay: "0s" }}>🩺</div>
        <div className="absolute top-[60%] right-[25%] text-3xl opacity-10 animate-float" style={{ animationDelay: "1s" }}>❤️</div>
        <div className="absolute top-[30%] left-[5%] text-3xl opacity-10 animate-float" style={{ animationDelay: "2s" }}>🛡️</div>
        <div className="absolute bottom-[20%] left-[15%] text-2xl opacity-10 animate-float" style={{ animationDelay: "3s" }}>💊</div>
        <div className="absolute top-[45%] right-[5%] text-2xl opacity-10 animate-float" style={{ animationDelay: "4s" }}>🔬</div>
      </div>

      <div className="container-custom w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="max-w-xl">
            <ScrollReveal>
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold tracking-wide uppercase mb-6">
                Multi-Specialty Healthcare Center
              </span>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-foreground mb-6">
                Your Health,{" "}
                <span className="gradient-text">Our Priority</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="text-lg text-muted leading-relaxed mb-8 max-w-md">
                Experience world-class healthcare with compassion. Our team of
                25+ specialists delivers personalized care across 16
                departments, available when you need us most.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <div className="flex flex-wrap gap-3">
                <Button href="/appointment" size="lg" icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                }>
                  Book Appointment
                </Button>
                <Button href="/digital-care" variant="secondary" size="lg" icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                    <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3" />
                  </svg>
                }>
                  Login Portal (Demo)
                </Button>
                <Button href={`tel:${CONTACT.phone}`} variant="outline" size="lg" icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                }>
                  Call Now
                </Button>
                <Button href="/emergency" variant="emergency" size="lg">
                  🚨 Emergency
                </Button>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.4}>
              <div className="flex items-center gap-6 mt-8 pt-8 border-t border-border/50">
                <div>
                  <div className="text-2xl font-bold text-foreground">4.9★</div>
                  <div className="text-xs text-muted">Patient Rating</div>
                </div>
                <div className="w-px h-10 bg-border/50" />
                <div>
                  <div className="text-2xl font-bold text-foreground">50K+</div>
                  <div className="text-xs text-muted">Patients Served</div>
                </div>
                <div className="w-px h-10 bg-border/50" />
                <div>
                  <div className="text-2xl font-bold text-foreground">24/7</div>
                  <div className="text-xs text-muted">Emergency Care</div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Image / Visual */}
          <ScrollReveal delay={0.2} direction="right" className="hidden lg:flex justify-center items-center">
            <PremiumMedicalIllustration />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
