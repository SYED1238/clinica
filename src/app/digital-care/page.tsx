"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";

// ─── Data ────────────────────────────────────────────────────────────────────

const patientJourney = [
  { icon: "👤", step: "Patient Registration", desc: "Create a secure profile in minutes with personal and insurance details." },
  { icon: "✅", step: "Account Verification", desc: "Identity verified securely through multi-factor authentication." },
  { icon: "📅", step: "Appointment Booking", desc: "Choose your doctor, department, date and time — all online." },
  { icon: "🩺", step: "Doctor Consultation", desc: "In-person or teleconsultation with your chosen specialist." },
  { icon: "💊", step: "Digital Prescription", desc: "Receive a signed digital prescription immediately after consultation." },
  { icon: "🧪", step: "Laboratory Tests", desc: "Lab requests sent digitally. Home collection or walk-in." },
  { icon: "📋", step: "Medical Reports", desc: "Results uploaded to your dashboard within hours." },
  { icon: "⏰", step: "Medicine Reminders", desc: "Smart automated reminders so you never miss a dose." },
  { icon: "🔄", step: "Follow-up Appointment", desc: "One-click rebooking based on your treatment plan." },
  { icon: "🗂️", step: "Health History Available Anytime", desc: "Your complete medical timeline, always accessible and secure." },
];

const patientCards = [
  { icon: "📅", title: "Upcoming Appointment", color: "from-blue-500/10 to-blue-600/5", border: "border-blue-100", iconBg: "bg-blue-50 text-blue-600", detail: "Tomorrow • 10:30 AM • Dr. Sarah Ahmed • Cardiology" },
  { icon: "📁", title: "Medical History", color: "from-violet-500/10 to-violet-600/5", border: "border-violet-100", iconBg: "bg-violet-50 text-violet-600", detail: "12 visits • 3 departments • Last visit: 2 days ago" },
  { icon: "💊", title: "Prescriptions", color: "from-emerald-500/10 to-emerald-600/5", border: "border-emerald-100", iconBg: "bg-emerald-50 text-emerald-600", detail: "2 active • 1 refill due • View all prescriptions" },
  { icon: "🧪", title: "Lab Reports", color: "from-amber-500/10 to-amber-600/5", border: "border-amber-100", iconBg: "bg-amber-50 text-amber-600", detail: "Latest: CBC Panel • 3 days ago • All normal" },
  { icon: "⏰", title: "Medicine Reminder", color: "from-rose-500/10 to-rose-600/5", border: "border-rose-100", iconBg: "bg-rose-50 text-rose-600", detail: "3 medications • Next: 8:00 PM tonight" },
  { icon: "💉", title: "Vaccination Records", color: "from-cyan-500/10 to-cyan-600/5", border: "border-cyan-100", iconBg: "bg-cyan-50 text-cyan-600", detail: "8 vaccines recorded • Next: Flu shot — Oct 2024" },
  { icon: "📈", title: "Health Timeline", color: "from-indigo-500/10 to-indigo-600/5", border: "border-indigo-100", iconBg: "bg-indigo-50 text-indigo-600", detail: "36-month history • Vitals trending well" },
  { icon: "💳", title: "Invoices", color: "from-slate-500/10 to-slate-600/5", border: "border-slate-100", iconBg: "bg-slate-50 text-slate-600", detail: "₹4,200 paid • 1 pending • Download PDF" },
  { icon: "🛡️", title: "Insurance", color: "from-teal-500/10 to-teal-600/5", border: "border-teal-100", iconBg: "bg-teal-50 text-teal-600", detail: "HDFC Ergo • Active • ₹5L coverage" },
  { icon: "🚨", title: "Emergency Contacts", color: "from-red-500/10 to-red-600/5", border: "border-red-100", iconBg: "bg-red-50 text-red-600", detail: "2 contacts saved • Family notified instantly" },
  { icon: "👤", title: "Profile", color: "from-orange-500/10 to-orange-600/5", border: "border-orange-100", iconBg: "bg-orange-50 text-orange-600", detail: "32 • Male • O+ • No allergies recorded" },
  { icon: "🔔", title: "Notifications", color: "from-yellow-500/10 to-yellow-600/5", border: "border-yellow-100", iconBg: "bg-yellow-50 text-yellow-600", detail: "3 unread • Appointment confirmed • Lab ready" },
];

const doctorCards = [
  { icon: "👥", title: "Today's Patients", detail: "14 patients scheduled" },
  { icon: "📋", title: "Appointment Queue", detail: "Next in 12 minutes" },
  { icon: "🗃️", title: "Patient Records", detail: "Instant EHR access" },
  { icon: "📝", title: "Consultation Notes", detail: "Voice-to-text enabled" },
  { icon: "💊", title: "Digital Prescription", detail: "One-tap prescribing" },
  { icon: "🧪", title: "Lab Requests", detail: "Direct lab dispatch" },
  { icon: "📁", title: "Medical History", detail: "Complete patient timeline" },
  { icon: "🔄", title: "Follow-up Schedule", detail: "Auto-plan follow-ups" },
  { icon: "🚨", title: "Emergency Alerts", detail: "Real-time escalation" },
];

const clinicCards = [
  { icon: "🏥", title: "Reception", detail: "Digital front desk" },
  { icon: "👤", title: "Patient Registration", detail: "Paperless onboarding" },
  { icon: "📅", title: "Appointment Calendar", detail: "Live slot management" },
  { icon: "💳", title: "Billing", detail: "Automated invoicing" },
  { icon: "📄", title: "Invoices", detail: "GST-ready PDF export" },
  { icon: "🩺", title: "Doctor Scheduling", detail: "Shift & leave tracking" },
  { icon: "👥", title: "Staff Management", detail: "Roles & permissions" },
  { icon: "📦", title: "Inventory", detail: "Medicine stock alerts" },
  { icon: "📊", title: "Reports", detail: "Monthly snapshots" },
  { icon: "📈", title: "Analytics", detail: "Revenue & patient trends" },
];

const aiConversation = [
  { from: "patient", text: "When is my appointment?" },
  { from: "ai", text: "Your next appointment is **Tomorrow at 10:30 AM** with **Dr. Sarah Ahmed** (Cardiology). Would you like directions or a reminder?" },
  { from: "patient", text: "Show my latest blood test." },
  { from: "ai", text: "**CBC Panel Report** — Dated: July 11, 2024\n• Haemoglobin: 13.8 g/dL ✅\n• WBC: 6,200 /µL ✅\n• Platelets: 2.1 L /µL ✅\n\nAll values are within normal range. Full report available in Lab Reports." },
  { from: "patient", text: "Remind me to take my medicine." },
  { from: "ai", text: "✅ **Reminder created successfully.**\n\nMetformin 500mg — Every day at **8:00 AM & 8:00 PM**. You'll receive a push notification before each dose." },
];

const featureChips = [
  "Appointments", "Medical Records", "Prescriptions", "Lab Reports",
  "Doctor Chat", "Medicine Reminder", "Billing", "Insurance",
  "Emergency Contacts", "Vaccination", "Family Members", "Notifications",
  "Secure Login", "Mobile Access", "Health Timeline",
];

const comingSoon = [
  { icon: "🤖", title: "AI Symptom Checker", desc: "Describe how you feel, get intelligent guidance instantly." },
  { icon: "🎙️", title: "Voice Assistant", desc: "Ask questions and navigate your health data hands-free." },
  { icon: "💬", title: "Online Consultation", desc: "Chat with your doctor without leaving home." },
  { icon: "📹", title: "Video Appointments", desc: "HD video calls directly inside your patient portal." },
  { icon: "⌚", title: "Wearable Integration", desc: "Sync Apple Watch, Fitbit and more for real-time vitals." },
  { icon: "💯", title: "Health Score", desc: "A personalised daily health index based on your data." },
  { icon: "🔔", title: "Smart Medicine Reminder", desc: "AI-powered reminders that adapt to your routine." },
  { icon: "📊", title: "Health Insights", desc: "Trends, patterns and AI predictions from your records." },
  { icon: "📱", title: "QR Patient Check-in", desc: "Arrive, scan and check in — zero paperwork." },
  { icon: "👨‍👩‍👧", title: "Family Health Dashboard", desc: "Manage the health of every family member in one place." },
];

const security = [
  { icon: "🔐", title: "Encrypted Medical Records", desc: "AES-256 encryption at rest and in transit." },
  { icon: "🔑", title: "Secure Authentication", desc: "Multi-factor login with biometric support." },
  { icon: "👁️", title: "Role-Based Access", desc: "Patients, doctors and staff see only what they need." },
  { icon: "☁️", title: "Cloud Backup", desc: "Geo-redundant daily backups, zero data loss." },
  { icon: "🛡️", title: "Patient Privacy", desc: "Full HIPAA-equivalent data privacy standards." },
  { icon: "📡", title: "Secure Communication", desc: "End-to-end encrypted messaging and file sharing." },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${className}`}>
      {children}
    </span>
  );
}

function SectionLabel({ badge, title, subtitle, light = false, center = true }: {
  badge: string; title: string; subtitle?: string; light?: boolean; center?: boolean;
}) {
  return (
    <div className={`mb-12 ${center ? "text-center" : ""}`}>
      <Badge className={light ? "bg-white/20 text-white mb-4" : "bg-primary/10 text-primary mb-4"}>
        {badge}
      </Badge>
      <h2 className={`font-heading text-3xl sm:text-4xl font-bold tracking-tight mb-4 ${light ? "text-white" : "text-foreground"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base leading-relaxed max-w-2xl ${center ? "mx-auto" : ""} ${light ? "text-white/75" : "text-muted"}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

function UseScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, visible } = UseScrollReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

function DashboardCard({ icon, title, detail, color, border, iconBg }: {
  icon: string; title: string; detail: string; color?: string; border?: string; iconBg?: string;
}) {
  return (
    <div className={`relative group rounded-2xl border p-5 bg-gradient-to-br ${color ?? "from-primary/5 to-transparent"} ${border ?? "border-border/50"} hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 cursor-default`}>
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3 ${iconBg ?? "bg-primary/10 text-primary"}`}>
        {icon}
      </div>
      <div className="text-sm font-bold text-foreground mb-1">{title}</div>
      <div className="text-xs text-muted leading-relaxed">{detail}</div>
    </div>
  );
}

function AIMessage({ msg, delay }: { msg: { from: string; text: string }; delay: number }) {
  const { ref, visible } = UseScrollReveal();
  const isAI = msg.from === "ai";
  return (
    <div
      ref={ref}
      className={`flex ${isAI ? "justify-start" : "justify-end"}`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(16px)",
        transition: `opacity 0.5s ease ${delay}s, transform 0.5s ease ${delay}s`,
      }}
    >
      {isAI && (
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-[10px] font-bold mr-2 shrink-0 mt-1">AI</div>
      )}
      <div className={`max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
        isAI
          ? "bg-white border border-border/50 text-foreground shadow-sm rounded-tl-sm"
          : "bg-primary text-white rounded-tr-sm shadow-md"
      }`}
        dangerouslySetInnerHTML={{
          __html: msg.text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        }}
      />
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function DigitalCarePlatformPage() {
  const [patientView, setPatientView] = useState<"dashboard" | "guide">("dashboard");
  const [doctorView, setDoctorView] = useState<"dashboard" | "guide">("dashboard");
  const [clinicView, setClinicView] = useState<"dashboard" | "guide">("dashboard");
  const [activePortal, setActivePortal] = useState<"patient" | "doctor" | "clinic">("patient");

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash === "#patient-portal") {
        setActivePortal("patient");
      } else if (hash === "#doctor-dashboard") {
        setActivePortal("doctor");
      } else if (hash === "#clinic-management") {
        setActivePortal("clinic");
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  return (
    <>
      <style jsx global>{`
        @keyframes platform-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes platform-pulse-ring {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        @keyframes timeline-line {
          from { height: 0; }
          to { height: 100%; }
        }
        @keyframes chip-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .platform-float { animation: platform-float 6s ease-in-out infinite; }
        .pulse-ring::after {
          content: '';
          position: absolute;
          inset: -4px;
          border-radius: 50%;
          border: 2px solid var(--primary);
          animation: platform-pulse-ring 2s ease-out infinite;
        }
      `}</style>

      <div className="pt-[var(--header-height)] overflow-x-hidden">

        {/* ─── SECTION 1: HERO ─────────────────────────────────────────── */}
        <section className="relative min-h-[90vh] flex items-center section-padding bg-gradient-to-br from-primary-light via-background to-secondary-light overflow-hidden">
          {/* Background grid */}
          <div className="absolute inset-0 opacity-[0.025] bg-[linear-gradient(var(--foreground)_1px,transparent_1px),linear-gradient(90deg,var(--foreground)_1px,transparent_1px)] bg-[size:60px_60px]" aria-hidden="true" />
          {/* Gradient blobs */}
          <div className="absolute top-20 right-[10%] w-72 h-72 rounded-full bg-primary/8 blur-3xl" />
          <div className="absolute bottom-10 left-[5%] w-56 h-56 rounded-full bg-secondary/10 blur-3xl" />

          <div className="container-custom relative z-10">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <Reveal>
                  {/* Demo badges */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    <Badge className="bg-primary text-white shadow-sm">✦ Interactive Demo Experience</Badge>
                    <Badge className="bg-foreground/8 text-muted border border-border">For Demonstration Purposes Only</Badge>
                  </div>

                  <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1] mb-6">
                    Your Digital{" "}
                    <span className="relative">
                      <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Healthcare</span>
                    </span>{" "}
                    Platform
                  </h1>

                  <p className="text-lg text-muted leading-relaxed mb-8 max-w-lg">
                    Appointments, consultations, prescriptions, reports and follow-ups — all from one secure digital healthcare workspace.
                  </p>

                  <div className="space-y-4">
                    <div className="text-xs font-bold text-primary uppercase tracking-widest">Select Portal to Enter:</div>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href="#patient-portal"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold text-xs hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
                      >
                        👤 Patient Portal Login
                      </a>
                      <a
                        href="#doctor-dashboard"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-xs hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
                      >
                        🩺 Doctor Dashboard Login
                      </a>
                      <a
                        href="#clinic-management"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 text-white font-bold text-xs hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
                      >
                        🏥 Admin Portal Login
                      </a>
                    </div>
                    
                    <div className="pt-2 flex flex-wrap gap-4 items-center">
                      <a
                        href="#patient-journey"
                        className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-foreground font-semibold underline"
                      >
                        Explore Patient Journey ➔
                      </a>
                      <span className="text-muted/40">|</span>
                      <Link
                        href="/appointment"
                        className="inline-flex items-center gap-1.5 text-xs text-muted hover:text-foreground font-semibold underline"
                      >
                        Book Real Appointment ➔
                      </Link>
                    </div>
                  </div>
                </Reveal>
              </div>

              {/* Hero illustration — premium healthcare dashboard mockup */}
              <Reveal delay={0.15} className="hidden lg:block">
                <div className="platform-float relative">
                  <div className="relative rounded-3xl bg-white border border-border shadow-[0_32px_80px_rgba(0,0,0,0.12)] overflow-hidden">
                    {/* Mockup top bar */}
                    <div className="flex items-center gap-2 px-5 py-3 bg-foreground/3 border-b border-border">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                      <div className="flex-1 mx-4 bg-border/50 rounded-md h-5 flex items-center px-2">
                        <span className="text-[9px] text-muted">clinica.health/portal</span>
                      </div>
                    </div>
                    {/* Mockup content */}
                    <div className="p-5 space-y-3 bg-gradient-to-br from-primary-light/30 to-secondary-light/20">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <div className="text-xs font-bold text-foreground">Good Morning, Rahul 👋</div>
                          <div className="text-[10px] text-muted">Your health dashboard</div>
                        </div>
                        <div className="relative w-8 h-8 pulse-ring">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-[10px] font-bold">R</div>
                        </div>
                      </div>
                      {/* Stats row */}
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { label: "Next Visit", val: "Tomorrow", icon: "📅", col: "text-primary" },
                          { label: "Reports", val: "3 New", icon: "📋", col: "text-secondary" },
                          { label: "Medicines", val: "2 Due", icon: "💊", col: "text-accent" },
                        ].map(s => (
                          <div key={s.label} className="bg-white rounded-xl p-2.5 border border-border/50 shadow-sm">
                            <div className="text-base mb-1">{s.icon}</div>
                            <div className={`text-[10px] font-bold ${s.col}`}>{s.val}</div>
                            <div className="text-[8px] text-muted">{s.label}</div>
                          </div>
                        ))}
                      </div>
                      {/* Appointment card */}
                      <div className="bg-white rounded-xl p-3 border border-primary/20 shadow-sm">
                        <div className="flex items-center gap-2 mb-1">
                          <div className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center text-xs">📅</div>
                          <span className="text-[10px] font-bold text-foreground">Upcoming Appointment</span>
                          <span className="ml-auto text-[8px] bg-accent/10 text-accent px-2 py-0.5 rounded-full font-semibold">Confirmed</span>
                        </div>
                        <div className="text-[9px] text-muted pl-8">Tomorrow, 10:30 AM · Dr. Sarah Ahmed · Cardiology</div>
                      </div>
                      {/* Health chart placeholder */}
                      <div className="bg-white rounded-xl p-3 border border-border/50 shadow-sm">
                        <div className="text-[10px] font-bold text-foreground mb-2">Health Vitals Trend</div>
                        <div className="flex items-end gap-1 h-12">
                          {[40, 60, 45, 75, 55, 80, 65, 90, 70, 85, 72, 88].map((h, i) => (
                            <div key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-primary to-secondary opacity-70" style={{ height: `${h}%` }} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Workspace Portal Selector Tabs */}
        <div className="bg-white border-y border-border/60 sticky top-[var(--header-height)] z-40 backdrop-blur-md bg-white/95">
          <div className="container-custom max-w-4xl py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs font-bold text-muted uppercase tracking-wider flex items-center gap-1.5 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Active Portal Workspace:
            </span>
            <div className="flex bg-muted-light/60 p-1 rounded-2xl border border-border/50 gap-1 w-full sm:w-auto">
              {[
                { id: "patient", icon: "👤", label: "Patient Portal", hash: "#patient-portal" },
                { id: "doctor", icon: "🩺", label: "Doctor Dashboard", hash: "#doctor-dashboard" },
                { id: "clinic", icon: "🏥", label: "Clinic Control", hash: "#clinic-management" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActivePortal(tab.id as any);
                    window.location.hash = tab.hash;
                  }}
                  className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    activePortal === tab.id
                      ? tab.id === "patient"
                        ? "bg-primary text-white shadow-sm"
                        : tab.id === "doctor"
                        ? "bg-secondary text-white shadow-sm"
                        : "bg-purple-600 text-white shadow-sm"
                      : "text-muted hover:text-foreground"
                  }`}
                >
                  <span>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ─── SECTION 2: WHY THIS PLATFORM ───────────────────────────── */}
        <section className="section-padding">
          <div className="container-custom">
            <Reveal>
              <SectionLabel
                badge="Why Digital"
                title="Why Modern Clinics Need a Digital Platform"
                subtitle="Traditional healthcare often relies on paper files, phone calls, manual appointments and disconnected communication. A digital healthcare platform brings patients, doctors and clinic staff together in one secure ecosystem."
              />
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: "📄", title: "Eliminate Paperwork", desc: "All patient records, prescriptions and reports stored digitally — accessible instantly from anywhere.", color: "from-blue-50 to-blue-100/50 border-blue-100" },
                { icon: "⏱️", title: "Reduce Wait Times", desc: "Online booking, digital queues and pre-consultation forms slash waiting room time significantly.", color: "from-emerald-50 to-emerald-100/50 border-emerald-100" },
                { icon: "🔗", title: "Connected Ecosystem", desc: "Patients, doctors, labs and pharmacy in one integrated loop — no more lost faxes or missed calls.", color: "from-violet-50 to-violet-100/50 border-violet-100" },
                { icon: "📊", title: "Better Continuity of Care", desc: "Doctors see full patient history, previous prescriptions and lab results before every consultation.", color: "from-amber-50 to-amber-100/50 border-amber-100" },
                { icon: "📱", title: "Always Accessible", desc: "Patients access their health data 24/7 from any device — web, iOS or Android.", color: "from-cyan-50 to-cyan-100/50 border-cyan-100" },
                { icon: "💰", title: "Reduced Operational Costs", desc: "Automation of billing, scheduling and reminders reduces administrative overhead dramatically.", color: "from-rose-50 to-rose-100/50 border-rose-100" },
              ].map((item, i) => (
                <Reveal key={item.title} delay={i * 0.07}>
                  <div className={`h-full rounded-2xl border bg-gradient-to-br p-6 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 ${item.color}`}>
                    <div className="text-3xl mb-4">{item.icon}</div>
                    <h3 className="font-heading font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SECTION 3: PATIENT JOURNEY ──────────────────────────────── */}
        <section id="patient-journey" className="section-padding bg-muted-light/40">
          <div className="container-custom">
            <Reveal>
              <SectionLabel
                badge="Patient Journey"
                title="From Registration to Lifelong Care"
                subtitle="Every step of your healthcare journey — streamlined, connected and fully digital."
              />
            </Reveal>
            <div className="relative max-w-2xl mx-auto">
              {/* Vertical line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-accent opacity-20" />

              <div className="space-y-2">
                {patientJourney.map((item, i) => (
                  <Reveal key={item.step} delay={i * 0.06}>
                    <div className="relative flex gap-6 items-start group">
                      {/* Step node */}
                      <div className="relative z-10 w-12 h-12 rounded-full bg-white border-2 border-primary/20 group-hover:border-primary/60 flex items-center justify-center text-xl shadow-sm transition-all duration-300 shrink-0 group-hover:scale-110 group-hover:shadow-md">
                        {item.icon}
                      </div>
                      {/* Content */}
                      <div className="flex-1 bg-white rounded-2xl border border-border/60 px-5 py-4 shadow-sm group-hover:shadow-md transition-all duration-300 group-hover:-translate-y-0.5 mb-3">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-mono text-primary/60 font-bold">STEP {String(i + 1).padStart(2, "0")}</span>
                        </div>
                        <div className="font-bold text-foreground text-sm mb-1">{item.step}</div>
                        <div className="text-xs text-muted leading-relaxed">{item.desc}</div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ─── SECTION 4: PATIENT PORTAL ───────────────────────────────── */}
        {activePortal === "patient" && (
          <section id="patient-portal" className="section-padding">
            <div className="container-custom">
              <Reveal>
                <SectionLabel
                  badge="Patient Portal Preview"
                  title="Your Personal Health Dashboard"
                  subtitle="A concept preview of how your complete digital health hub looks and feels — everything you need in one elegant workspace."
                />
              </Reveal>

              {/* Mode Switcher */}
              <div className="flex justify-center gap-2 mb-8">
                <button
                  onClick={() => setPatientView("dashboard")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    patientView === "dashboard"
                      ? "bg-primary text-white shadow"
                      : "bg-muted-light text-muted hover:text-foreground"
                  }`}
                >
                  💻 Dashboard Preview
                </button>
                <button
                  onClick={() => setPatientView("guide")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    patientView === "guide"
                      ? "bg-primary text-white shadow"
                      : "bg-muted-light text-muted hover:text-foreground"
                  }`}
                >
                  📖 View Portal Guide
                </button>
              </div>

              {patientView === "dashboard" ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {patientCards.map((card, i) => (
                    <Reveal key={card.title} delay={i * 0.04}>
                      <DashboardCard {...card} />
                    </Reveal>
                  ))}
                </div>
              ) : (
                <Reveal>
                  <div className="bg-white rounded-3xl border border-border p-6 sm:p-8 shadow-sm grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h3 className="font-heading font-bold text-foreground text-base">📖 Patient Portal User Guide</h3>
                      <p className="text-xs text-muted leading-relaxed">
                        The Patient Portal serves as your personal health control center. It consolidates all clinical and scheduling tasks into a single paperless dashboard.
                      </p>
                      <ul className="space-y-2.5 text-xs text-muted">
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold">1.</span>
                          <span>**Upcoming Appointments**: Check date/time, doctor profiles, and launch secure teleconsultation links.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold">2.</span>
                          <span>**Health Reports**: Download fully signed PDF laboratory results, prescription sheets, and vaccination logs.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-primary font-bold">3.</span>
                          <span>**Medicine Tracker**: Log active prescriptions and receive push alerts at scheduled intervals.</span>
                        </li>
                      </ul>
                    </div>
                    <div className="bg-primary-light/35 rounded-2xl border border-primary/5 p-5 space-y-3 flex flex-col justify-center text-xs">
                      <div className="font-bold text-primary uppercase tracking-wider text-[10px]">Triage Assistance</div>
                      <p className="text-muted leading-relaxed">
                        If you have questions about your blood test report or need to recall dosage schedules, launch the **AI Core assistant** in the bottom-right corner. It parses your medical files to give instant, simple summaries.
                      </p>
                    </div>
                  </div>
                </Reveal>
              )}
            </div>
          </section>
        )}

        {/* ─── SECTION 5: DOCTOR DASHBOARD ─────────────────────────────── */}
        {activePortal === "doctor" && (
          <section id="doctor-dashboard" className="section-padding bg-gradient-to-br from-primary to-primary-dark text-white">
            <div className="container-custom">
              <Reveal>
                <SectionLabel
                  badge="Doctor Dashboard"
                  title="Built for Clinicians, Not Administrators"
                  subtitle="Every tool doctors need — from digital prescriptions to complete patient history — available in a clean, distraction-free interface designed for fast-paced clinical environments."
                  light
                />
              </Reveal>

              {/* Mode Switcher */}
              <div className="flex justify-center gap-2 mb-8">
                <button
                  onClick={() => setDoctorView("dashboard")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    doctorView === "dashboard"
                      ? "bg-white text-primary shadow"
                      : "bg-white/10 text-white/80 hover:bg-white/20"
                  }`}
                >
                  💻 Dashboard Preview
                </button>
                <button
                  onClick={() => setDoctorView("guide")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    doctorView === "guide"
                      ? "bg-white text-primary shadow"
                      : "bg-white/10 text-white/80 hover:bg-white/20"
                  }`}
                >
                  📖 View Portal Guide
                </button>
              </div>

              {doctorView === "dashboard" ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {doctorCards.map((card, i) => (
                    <Reveal key={card.title} delay={i * 0.06}>
                      <div className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-5 hover:bg-white/15 transition-all duration-300 hover:-translate-y-0.5">
                        <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-xl mb-3">{card.icon}</div>
                        <div className="font-bold text-white mb-1 text-sm">{card.title}</div>
                        <div className="text-xs text-white/65 leading-relaxed">{card.detail}</div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              ) : (
                <Reveal>
                  <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/10 p-6 sm:p-8 shadow-sm grid md:grid-cols-2 gap-8 text-white">
                    <div className="space-y-4">
                      <h3 className="font-heading font-bold text-white text-base">📖 Clinician Workflow Guide</h3>
                      <p className="text-xs text-white/70 leading-relaxed">
                        The Doctor Dashboard is optimized for fast, accurate electronic health record (EHR) management during patient visits.
                      </p>
                      <ul className="space-y-2.5 text-xs text-white/70">
                        <li className="flex items-start gap-2">
                          <span className="text-secondary font-bold">1.</span>
                          <span>**Daily Queue Manager**: View scheduled check-ins, medical intake charts, and patient vitals at a glance.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-secondary font-bold">2.</span>
                          <span>**Fast Prescribing**: Select from institutional drug formulations, click dosages, and authorize signed digital Rx.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-secondary font-bold">3.</span>
                          <span>**EHR Logs**: Record consultation summaries, request laboratory diagnostics, and add follow-up timelines.</span>
                        </li>
                      </ul>
                    </div>
                    <div className="bg-white/5 rounded-2xl border border-white/5 p-5 space-y-3 flex flex-col justify-center text-xs">
                      <div className="font-bold text-secondary uppercase tracking-wider text-[10px]">Speech Diagnostics</div>
                      <p className="text-white/70 leading-relaxed">
                        Doctors can use the speech-to-text integration during patient consultation to write EHR notes hands-free, keeping patient interaction primary and minimizing paperwork.
                      </p>
                    </div>
                  </div>
                </Reveal>
              )}
            </div>
          </section>
        )}

        {/* ─── SECTION 6: CLINIC MANAGEMENT ────────────────────────────── */}
        {activePortal === "clinic" && (
          <section id="clinic-management" className="section-padding">
            <div className="container-custom">
              <Reveal>
                <SectionLabel
                  badge="Clinic Management"
                  title="Reception, Billing and Beyond"
                  subtitle="From front desk operations to detailed analytics, the platform empowers every member of your administrative team to work faster and smarter."
                />
              </Reveal>

              {/* Mode Switcher */}
              <div className="flex justify-center gap-2 mb-8">
                <button
                  onClick={() => setClinicView("dashboard")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    clinicView === "dashboard"
                      ? "bg-primary text-white shadow"
                      : "bg-muted-light text-muted hover:text-foreground"
                  }`}
                >
                  💻 Dashboard Preview
                </button>
                <button
                  onClick={() => setClinicView("guide")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    clinicView === "guide"
                      ? "bg-primary text-white shadow"
                      : "bg-muted-light text-muted hover:text-foreground"
                  }`}
                >
                  📖 View Portal Guide
                </button>
              </div>

              {clinicView === "dashboard" ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                  {clinicCards.map((card, i) => (
                    <Reveal key={card.title} delay={i * 0.05}>
                      <div className="rounded-2xl border border-border/60 bg-white p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 text-center group">
                        <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">{card.icon}</div>
                        <div className="font-bold text-foreground text-sm mb-1">{card.title}</div>
                        <div className="text-[11px] text-muted">{card.detail}</div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              ) : (
                <Reveal>
                  <div className="bg-white rounded-3xl border border-border p-6 sm:p-8 shadow-sm grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <h3 className="font-heading font-bold text-foreground text-base">📖 Reception & Operations Guide</h3>
                      <p className="text-xs text-muted leading-relaxed">
                        The Clinic Management Portal handles scheduling, billing, invoicing, and facility analytics to keep operations running smoothly.
                      </p>
                      <ul className="space-y-2.5 text-xs text-muted">
                        <li className="flex items-start gap-2">
                          <span className="text-violet-600 font-bold">1.</span>
                          <span>**Front Desk Reception**: Check in patients, verify insurance eligibility, and allocate open slots to specialists.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-violet-600 font-bold">2.</span>
                          <span>**GST Billing Engine**: Generate automated cashless invoices and export PDF statements.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-violet-600 font-bold">3.</span>
                          <span>**Staff Calendars**: Plan doctor shifts, track leave statuses, and adjust clinic operating rosters.</span>
                        </li>
                      </ul>
                    </div>
                    <div className="bg-violet-50/50 rounded-2xl border border-purple-100 p-5 space-y-3 flex flex-col justify-center text-xs">
                      <div className="font-bold text-violet-700 uppercase tracking-wider text-[10px]">Admin Analytics</div>
                      <p className="text-muted leading-relaxed">
                        Administrators can export monthly financial worksheets and monitor occupancy trends to track performance and adjust staff levels accordingly.
                      </p>
                    </div>
                  </div>
                </Reveal>
              )}
            </div>
          </section>
        )}

        {/* ─── SECTION 7: AI HEALTH ASSISTANT ──────────────────────────── */}
        <section className="section-padding bg-gradient-to-br from-secondary-light via-background to-primary-light">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <Reveal>
                <SectionLabel
                  badge="AI Health Assistant"
                  title="Your 24/7 Intelligent Health Companion"
                  subtitle="Ask anything — from appointment times and lab results to medicine reminders. The AI assistant handles routine queries instantly, freeing your care team for what matters most."
                  center={false}
                />
                <div className="grid grid-cols-2 gap-3 mt-8">
                  {[
                    "Natural language queries",
                    "Appointment management",
                    "Lab result summaries",
                    "Medicine reminders",
                    "Doctor directory",
                    "Emergency escalation",
                  ].map(feat => (
                    <div key={feat} className="flex items-center gap-2 text-sm text-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      {feat}
                    </div>
                  ))}
                </div>
              </Reveal>

              {/* AI chat preview */}
              <Reveal delay={0.12}>
                <div className="rounded-3xl border border-border/60 bg-white shadow-[0_8px_40px_rgba(0,0,0,0.08)] overflow-hidden">
                  {/* Chat header */}
                  <div className="flex items-center gap-3 px-5 py-4 border-b border-border/50 bg-gradient-to-r from-primary to-primary-dark">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-[10px] font-bold">AI</div>
                    <div>
                      <div className="text-white text-xs font-bold">Clinica AI Assistant</div>
                      <div className="flex items-center gap-1 text-white/60 text-[9px]">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                        Online · Responds instantly
                      </div>
                    </div>
                  </div>
                  {/* Messages */}
                  <div className="p-5 space-y-4 bg-muted-light/20 min-h-[320px]">
                    {aiConversation.map((msg, i) => (
                      <AIMessage key={i} msg={msg} delay={i * 0.1} />
                    ))}
                  </div>
                  {/* Input */}
                  <div className="px-5 py-4 border-t border-border/50 bg-white flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Ask your health assistant..."
                      className="flex-1 text-xs px-3 py-2 rounded-lg border border-border bg-muted-light/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                      readOnly
                    />
                    <button className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white shrink-0">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <line x1="22" y1="2" x2="11" y2="13" />
                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                      </svg>
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ─── SECTION 8: EVERYTHING IN ONE PLACE ──────────────────────── */}
        <section className="section-padding bg-foreground text-white">
          <div className="container-custom text-center">
            <Reveal>
              <SectionLabel
                badge="All Features"
                title="Everything in One Place"
                subtitle="No more juggling between apps, phone calls and paper files. Your entire healthcare life — consolidated."
                light
              />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
                {featureChips.map((chip, i) => (
                  <span
                    key={chip}
                    className="px-4 py-2 rounded-full text-sm font-semibold border border-white/15 bg-white/8 hover:bg-white/15 hover:-translate-y-0.5 transition-all duration-300 cursor-default"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ─── SECTION 9: COMING SOON ───────────────────────────────────── */}
        <section className="section-padding">
          <div className="container-custom">
            <Reveal>
              <SectionLabel
                badge="Coming Soon"
                title="The Future of Digital Healthcare"
                subtitle="Our roadmap is packed with next-generation features that will redefine what patients and doctors expect from a healthcare platform."
              />
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {comingSoon.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.04}>
                  <div className="rounded-2xl border border-border/50 bg-white p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden group">
                    <div className="absolute top-3 right-3">
                      <span className="text-[8px] font-bold px-2 py-0.5 rounded-full bg-secondary-light text-secondary border border-secondary/20">SOON</span>
                    </div>
                    <div className="text-2xl mb-3 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                    <div className="font-bold text-foreground text-sm mb-1.5">{item.title}</div>
                    <div className="text-[11px] text-muted leading-relaxed">{item.desc}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SECTION 10: SECURITY ────────────────────────────────────── */}
        <section className="section-padding bg-gradient-to-br from-primary/5 via-background to-secondary/5">
          <div className="container-custom">
            <Reveal>
              <SectionLabel
                badge="Security & Privacy"
                title="Built with Enterprise-Grade Security"
                subtitle="Your medical data is among the most sensitive information that exists. We treat it accordingly — with the highest encryption, access controls and privacy standards."
              />
            </Reveal>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {security.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.07}>
                  <div className="flex gap-4 rounded-2xl border border-border/50 bg-white p-5 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
                    <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center text-xl shrink-0">{item.icon}</div>
                    <div>
                      <div className="font-bold text-foreground text-sm mb-1">{item.title}</div>
                      <div className="text-xs text-muted leading-relaxed">{item.desc}</div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── SECTION 11: DISCLAIMER ──────────────────────────────────── */}
        <section className="section-padding">
          <div className="container-custom max-w-3xl">
            <Reveal>
              <div className="relative rounded-3xl border border-border/50 bg-white/80 backdrop-blur-sm p-8 shadow-lg overflow-hidden">
                {/* Decorative corner */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-bl-3xl" />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-xl">ℹ️</div>
                    <h2 className="font-heading font-bold text-foreground text-xl">Concept Demonstration</h2>
                    <Badge className="bg-primary/10 text-primary ml-auto">Demo Only</Badge>
                  </div>
                  <div className="h-px bg-border mb-4" />
                  <p className="text-sm text-muted leading-relaxed">
                    This Digital Care Platform is presented as an <strong className="text-foreground">interactive concept</strong> to demonstrate how a modern healthcare ecosystem can function. Features, workflows and interface elements shown here are illustrative and may vary depending on implementation requirements.
                  </p>
                  <p className="text-sm text-muted leading-relaxed mt-3">
                    <strong className="text-foreground">This is NOT a real patient portal.</strong> No real medical data is being processed, stored or transmitted on this page. All information shown is fictional and for educational demonstration purposes only.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ─── SECTION 12: FINAL CTA ────────────────────────────────────── */}
        <section className="section-padding bg-gradient-to-r from-primary to-primary-dark text-white">
          <div className="container-custom text-center max-w-3xl">
            <Reveal>
              <Badge className="bg-white/20 text-white mb-6">Experience Digital Healthcare</Badge>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-5 text-white">
                Ready to Experience<br />Digital Healthcare?
              </h2>
              <p className="text-white/75 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
                The future of patient care is digital, connected and personal. Join Clinica today and discover what modern healthcare feels like.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link
                  href="/appointment"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-primary font-bold hover:bg-white/90 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                >
                  <span>📅</span> Book Appointment
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/10 text-white font-bold border border-white/20 hover:bg-white/20 transition-all duration-200 backdrop-blur-sm"
                >
                  <span>💬</span> Contact Clinic
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

      </div>
    </>
  );
}
