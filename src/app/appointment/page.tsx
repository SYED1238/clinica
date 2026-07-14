"use client";

import { useState } from "react";
import { services } from "@/data/services";
import { doctors } from "@/data/doctors";
import { Button } from "@/components/ui/Button";
import { generateTimeSlots } from "@/lib/utils";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

const steps = ["Department", "Doctor", "Date", "Time", "Information", "Confirmation"];
const timeSlots = generateTimeSlots(9, 18, 30);

export default function AppointmentPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    department: "",
    doctor: "",
    date: "",
    time: "",
    name: "",
    phone: "",
    email: "",
    notes: "",
  });
  const [confirmed, setConfirmed] = useState(false);

  const filteredDoctors = form.department
    ? doctors.filter((d) => d.department === form.department || services.find(s => s.name === form.department)?.doctorId === d.id)
    : doctors;

  const canProceed = () => {
    switch (step) {
      case 0: return form.department !== "";
      case 1: return form.doctor !== "";
      case 2: return form.date !== "";
      case 3: return form.time !== "";
      case 4: return form.name !== "" && form.phone !== "";
      default: return false;
    }
  };

  const handleConfirm = () => {
    setConfirmed(true);
    setStep(5);
  };

  // Generate next 14 days
  const dates = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return d;
  });

  return (
    <div className="pt-[var(--header-height)]">
      <section className="section-padding bg-gradient-to-br from-primary-light via-background to-secondary-light">
        <div className="container-custom text-center max-w-2xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary-light text-primary text-xs font-semibold tracking-wide uppercase mb-4">Book Appointment</span>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-foreground mb-4">Schedule Your Visit</h1>
          <p className="text-lg text-muted leading-relaxed">Book your appointment in just a few steps. Choose your department, doctor, preferred date and time.</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          {/* Progress Bar */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-3">
              {steps.map((s, i) => (
                <div key={s} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${
                    i <= step
                      ? "bg-primary text-white"
                      : "bg-muted-light text-muted"
                  }`}>
                    {i < step || confirmed ? (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
                    ) : (
                      i + 1
                    )}
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`hidden sm:block w-12 md:w-20 h-0.5 mx-1 transition-colors ${
                      i < step ? "bg-primary" : "bg-muted-light"
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-muted">
              {steps.map((s) => (
                <span key={s} className="hidden sm:block">{s}</span>
              ))}
            </div>
          </div>

          {/* Step Content */}
          <div className="card-base">
            {/* Step 0: Department */}
            {step === 0 && (
              <div>
                <h2 className="font-heading text-xl font-bold text-foreground mb-2">Choose Department</h2>
                <p className="text-sm text-muted mb-6">Select the department for your visit.</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {services.map((svc) => (
                    <button
                      key={svc.id}
                      onClick={() => setForm({ ...form, department: svc.name })}
                      className={`p-4 rounded-xl border text-center transition-all text-sm ${
                        form.department === svc.name
                          ? "border-primary bg-primary-light text-primary font-semibold"
                          : "border-border hover:border-primary/30 text-foreground"
                      }`}
                    >
                      <span className="text-2xl block mb-1" aria-hidden="true">{svc.icon}</span>
                      {svc.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 1: Doctor */}
            {step === 1 && (
              <div>
                <h2 className="font-heading text-xl font-bold text-foreground mb-2">Choose Doctor</h2>
                <p className="text-sm text-muted mb-6">Select your preferred doctor.</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {filteredDoctors.map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => setForm({ ...form, doctor: doc.name })}
                      className={`p-4 rounded-xl border text-left transition-all ${
                        form.doctor === doc.name
                          ? "border-primary bg-primary-light"
                          : "border-border hover:border-primary/30"
                      }`}
                    >
                      <div className="font-semibold text-foreground">{doc.name}</div>
                      <div className="text-sm text-primary">{doc.specialization}</div>
                      <div className="text-xs text-muted mt-1">{doc.experience} years exp • {doc.availability}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Date */}
            {step === 2 && (
              <div>
                <h2 className="font-heading text-xl font-bold text-foreground mb-2">Choose Date</h2>
                <p className="text-sm text-muted mb-6">Select your preferred appointment date.</p>
                <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-7 gap-2">
                  {dates.map((d) => {
                    const dateStr = d.toISOString().split("T")[0];
                    const isWeekend = d.getDay() === 0;
                    return (
                      <button
                        key={dateStr}
                        onClick={() => !isWeekend && setForm({ ...form, date: dateStr })}
                        disabled={isWeekend}
                        className={`p-3 rounded-xl border text-center transition-all ${
                          form.date === dateStr
                            ? "border-primary bg-primary-light text-primary font-semibold"
                            : isWeekend
                            ? "border-border/50 text-muted/30 cursor-not-allowed"
                            : "border-border hover:border-primary/30 text-foreground"
                        }`}
                      >
                        <div className="text-xs text-muted">{d.toLocaleDateString("en-IN", { weekday: "short" })}</div>
                        <div className="text-lg font-bold">{d.getDate()}</div>
                        <div className="text-xs text-muted">{d.toLocaleDateString("en-IN", { month: "short" })}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Time */}
            {step === 3 && (
              <div>
                <h2 className="font-heading text-xl font-bold text-foreground mb-2">Choose Time</h2>
                <p className="text-sm text-muted mb-6">Select your preferred time slot.</p>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setForm({ ...form, time: slot })}
                      className={`px-3 py-2.5 rounded-lg border text-sm text-center transition-all ${
                        form.time === slot
                          ? "border-primary bg-primary-light text-primary font-semibold"
                          : "border-border hover:border-primary/30 text-foreground"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Information */}
            {step === 4 && (
              <div>
                <h2 className="font-heading text-xl font-bold text-foreground mb-2">Your Information</h2>
                <p className="text-sm text-muted mb-6">Please provide your contact details.</p>
                <div className="space-y-4 max-w-md">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">Full Name *</label>
                    <input
                      id="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 border border-border rounded-xl bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">Phone Number *</label>
                    <input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-border rounded-xl bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1.5">Email (Optional)</label>
                    <input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 border border-border rounded-xl bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="notes" className="block text-sm font-medium text-foreground mb-1.5">Notes (Optional)</label>
                    <textarea
                      id="notes"
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-3 border border-border rounded-xl bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
                      placeholder="Any specific concerns or symptoms..."
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Confirmation */}
            {step === 5 && confirmed && (
              <div className="text-center py-8">
                <div className="w-20 h-20 mx-auto rounded-full bg-success-light flex items-center justify-center mb-6 animate-scale-in">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--success)" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <h2 className="font-heading text-2xl font-bold text-foreground mb-2">Appointment Confirmed!</h2>
                <p className="text-muted mb-8 max-w-md mx-auto">Your appointment has been booked successfully. You will receive a confirmation via SMS and email shortly.</p>
                <div className="card-base max-w-sm mx-auto text-left space-y-3 mb-8">
                  <div className="flex justify-between text-sm"><span className="text-muted">Department</span><span className="font-medium text-foreground">{form.department}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-muted">Doctor</span><span className="font-medium text-foreground">{form.doctor}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-muted">Date</span><span className="font-medium text-foreground">{new Date(form.date).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-muted">Time</span><span className="font-medium text-foreground">{form.time}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-muted">Patient</span><span className="font-medium text-foreground">{form.name}</span></div>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  <Button href="/" variant="outline">Back to Home</Button>
                  <Button onClick={() => { setStep(0); setConfirmed(false); setForm({ department: "", doctor: "", date: "", time: "", name: "", phone: "", email: "", notes: "" }); }}>Book Another</Button>
                </div>
              </div>
            )}

            {/* Navigation */}
            {!confirmed && (
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-border/50">
                <button
                  onClick={() => setStep(step - 1)}
                  disabled={step === 0}
                  className="px-4 py-2 text-sm font-medium text-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                >
                  ← Back
                </button>
                {step < 4 ? (
                  <Button
                    onClick={() => setStep(step + 1)}
                    disabled={!canProceed()}
                    size="md"
                  >
                    Continue →
                  </Button>
                ) : (
                  <Button
                    onClick={handleConfirm}
                    disabled={!canProceed()}
                    size="md"
                  >
                    Confirm Appointment ✓
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
