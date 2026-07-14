"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CONTACT } from "@/lib/constants";
import { PremiumMedicalIllustration } from "@/components/ui/PremiumMedicalIllustration";


export function Hero() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"patient" | "doctor" | "admin">("patient");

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
                <Button onClick={() => setIsLoginOpen(true)} variant="secondary" size="lg" icon={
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

      {/* Interactive Portal Login Simulator Modal */}
      {isLoginOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-fade-in">
          {/* Modal Card */}
          <div className="bg-white rounded-3xl border border-border shadow-2xl max-w-lg w-full overflow-hidden flex flex-col animate-scale-in">
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-border bg-gradient-to-r from-primary/5 via-secondary/5 to-transparent">
              <div className="flex items-center gap-2">
                <span className="text-xl">🔐</span>
                <div>
                  <h2 className="font-heading font-bold text-foreground text-sm">Clinica Portal Selector</h2>
                  <p className="text-[10px] text-muted uppercase tracking-wider">Concept Login Simulation</p>
                </div>
              </div>
              <button 
                onClick={() => setIsLoginOpen(false)}
                className="w-8 h-8 rounded-full bg-muted-light hover:bg-muted/10 text-muted hover:text-foreground flex items-center justify-center transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Portal Tab Buttons */}
            <div className="grid grid-cols-3 border-b border-border p-2 bg-muted-light/30 gap-1">
              {[
                { id: "patient", icon: "👤", label: "Patient" },
                { id: "doctor", icon: "🩺", label: "Doctor" },
                { id: "admin", icon: "🏥", label: "Admin" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`py-2.5 px-2 rounded-xl text-xs font-bold transition-all flex flex-col sm:flex-row items-center justify-center gap-1.5 cursor-pointer ${
                    activeTab === tab.id
                      ? tab.id === "patient"
                        ? "bg-primary text-white shadow"
                        : tab.id === "doctor"
                        ? "bg-secondary text-white shadow"
                        : "bg-purple-600 text-white shadow"
                      : "text-muted hover:text-foreground hover:bg-white/50"
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Dynamic Specific Info Content */}
            <div className="p-6 flex-1 space-y-4">
              {activeTab === "patient" && (
                <div className="space-y-4 animate-fade-in">
                  <div className="space-y-1">
                    <h3 className="font-bold text-foreground text-sm">👤 Patient Portal Access</h3>
                    <p className="text-xs text-muted leading-relaxed">
                      Secure patient center to book appointment slots, view dynamic laboratory panels, download digital prescriptions, and check medicine reminders.
                    </p>
                  </div>
                  
                  {/* Specific Features List */}
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-muted bg-primary-light/35 p-3 rounded-2xl border border-primary/5">
                    <div>• Book Consultations</div>
                    <div>• Live Lab Results</div>
                    <div>• Signed Prescriptions</div>
                    <div>• Pill Reminders</div>
                  </div>

                  {/* Pre-populated credentials */}
                  <div className="space-y-2.5">
                    <div>
                      <label className="block text-[10px] font-bold text-muted uppercase mb-1">Demo Email</label>
                      <input 
                        type="text" 
                        value="rahul.patient@clinica.health" 
                        readOnly 
                        className="w-full px-3 py-2 text-xs border border-border rounded-xl bg-muted-light text-foreground focus:outline-none" 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-muted uppercase mb-1">Password</label>
                      <input 
                        type="password" 
                        value="••••••••" 
                        readOnly 
                        className="w-full px-3 py-2 text-xs border border-border rounded-xl bg-muted-light text-foreground focus:outline-none" 
                      />
                    </div>
                  </div>

                  <Link
                    href="/digital-care#patient-portal"
                    onClick={() => setIsLoginOpen(false)}
                    className="w-full inline-flex justify-center items-center gap-2 px-5 py-3 rounded-xl bg-primary text-white font-bold text-xs hover:bg-primary-dark transition shadow cursor-pointer"
                  >
                    <span>Login to Patient Portal (Demo)</span>
                    <span>➔</span>
                  </Link>
                </div>
              )}

              {activeTab === "doctor" && (
                <div className="space-y-4 animate-fade-in">
                  <div className="space-y-1">
                    <h3 className="font-bold text-foreground text-sm">🩺 Doctor Dashboard Access</h3>
                    <p className="text-xs text-muted leading-relaxed">
                      Clinical assistant for medical practitioners. Access today's schedule, view complete patient EHR history, type consultation reports and dispatch pharmacy requests.
                    </p>
                  </div>
                  
                  {/* Specific Features List */}
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-muted bg-secondary-light/35 p-3 rounded-2xl border border-secondary/5">
                    <div>• Daily Queue Manager</div>
                    <div>• EHR Access</div>
                    <div>• Fast Rx Dispensation</div>
                    <div>• Referral Management</div>
                  </div>

                  {/* Pre-populated credentials */}
                  <div className="space-y-2.5">
                    <div>
                      <label className="block text-[10px] font-bold text-muted uppercase mb-1">Demo Doctor ID</label>
                      <input 
                        type="text" 
                        value="dr.sarah.ahmed@clinica.health" 
                        readOnly 
                        className="w-full px-3 py-2 text-xs border border-border rounded-xl bg-muted-light text-foreground focus:outline-none" 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-muted uppercase mb-1">Access PIN</label>
                      <input 
                        type="password" 
                        value="••••••••" 
                        readOnly 
                        className="w-full px-3 py-2 text-xs border border-border rounded-xl bg-muted-light text-foreground focus:outline-none" 
                      />
                    </div>
                  </div>

                  <Link
                    href="/digital-care#doctor-dashboard"
                    onClick={() => setIsLoginOpen(false)}
                    className="w-full inline-flex justify-center items-center gap-2 px-5 py-3 rounded-xl bg-secondary text-white font-bold text-xs hover:bg-secondary/90 transition shadow cursor-pointer"
                  >
                    <span>Login to Doctor Dashboard (Demo)</span>
                    <span>➔</span>
                  </Link>
                </div>
              )}

              {activeTab === "admin" && (
                <div className="space-y-4 animate-fade-in">
                  <div className="space-y-1">
                    <h3 className="font-bold text-foreground text-sm">🏥 Admin & Clinic Control</h3>
                    <p className="text-xs text-muted leading-relaxed">
                      Operational panel for receptionists and clinic administrators. Handle check-ins, process billing and GST-ready invoices, manage doctor shifts and monitor reports.
                    </p>
                  </div>
                  
                  {/* Specific Features List */}
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-muted bg-purple-50/50 p-3 rounded-2xl border border-purple-100">
                    <div>• Reception Front Desk</div>
                    <div>• GST Billing & Invoice</div>
                    <div>• Shift Roster Scheduler</div>
                    <div>• Operational Analytics</div>
                  </div>

                  {/* Pre-populated credentials */}
                  <div className="space-y-2.5">
                    <div>
                      <label className="block text-[10px] font-bold text-muted uppercase mb-1">Demo Admin Username</label>
                      <input 
                        type="text" 
                        value="admin.reception@clinica.health" 
                        readOnly 
                        className="w-full px-3 py-2 text-xs border border-border rounded-xl bg-muted-light text-foreground focus:outline-none" 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-muted uppercase mb-1">Security Key</label>
                      <input 
                        type="password" 
                        value="••••••••" 
                        readOnly 
                        className="w-full px-3 py-2 text-xs border border-border rounded-xl bg-muted-light text-foreground focus:outline-none" 
                      />
                    </div>
                  </div>

                  <Link
                    href="/digital-care#clinic-management"
                    onClick={() => setIsLoginOpen(false)}
                    className="w-full inline-flex justify-center items-center gap-2 px-5 py-3 rounded-xl bg-purple-600 text-white font-bold text-xs hover:bg-purple-700 transition shadow cursor-pointer"
                  >
                    <span>Login to Control Panel (Demo)</span>
                    <span>➔</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Note */}
            <div className="px-6 py-4 bg-muted-light border-t border-border flex items-center gap-2">
              <span className="text-[10px] text-muted">⚠️</span>
              <span className="text-[9px] text-muted leading-tight">
                This is a concept simulator. Entering the portal will redirect you to the custom interactive mockups.
              </span>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
