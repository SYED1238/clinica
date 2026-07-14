"use client";

import React, { useState, useEffect, useRef } from "react";

interface Action {
  label: string;
  onClick: () => void;
  href?: string;
}

export function AiAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [inputValue, setInputValue] = useState("");

  // Terminal Dashboard States
  const [activeQuery, setActiveQuery] = useState<string>("");
  const [activeResponse, setActiveResponse] = useState<string>("");
  const [activeActions, setActiveActions] = useState<Action[]>([]);
  const [activeIsAlert, setActiveIsAlert] = useState<boolean>(false);

  // Dashboard Sub-navigation
  const [currentProtocolMenu, setCurrentProtocolMenu] = useState<"main" | "symptoms" | "doctors">("main");

  const [isThinking, setIsThinking] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const readoutEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowTooltip(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    readoutEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeResponse, isThinking, isScanning]);

  const handleOpenToggle = () => {
    setIsOpen(!isOpen);
    setShowTooltip(false);
    if (!isOpen && !activeQuery) triggerWelcome();
  };

  const triggerWelcome = () => {
    setActiveQuery("SYSTEM BOOT PROTOCOL");
    sendAiResponse(
      "⚡ **Clinica AI Health Core Initialized**\n\nAI Diagnostic Agent is online and fully mapped to Clinica's 16 specialist parameters. \n\nSelect a diagnostic protocol below or input a custom telemetry query."
    );
  };

  const resetCoreConsole = () => {
    setActiveQuery("");
    setActiveResponse("");
    setActiveActions([]);
    setActiveIsAlert(false);
    setCurrentProtocolMenu("main");
  };

  const sendAiResponse = (fullText: string, actions?: Action[], isAlert = false, delayMs = 800) => {
    setIsThinking(true);
    setActiveResponse("");
    setActiveActions([]);
    setActiveIsAlert(isAlert);

    setTimeout(() => {
      setIsThinking(false);
      if (actions) setActiveActions(actions);

      let currentIdx = 0;
      const interval = setInterval(() => {
        if (currentIdx < fullText.length) {
          setActiveResponse(fullText.substring(0, currentIdx + 1));
          currentIdx += 4;
        } else {
          clearInterval(interval);
        }
      }, 10);
    }, delayMs);
  };

  const callGeminiApi = async (userPrompt: string, historyText: string) => {
    const apiKey = "AQ.Ab8RN6IfTJ7FmeBK5YGlWbDeGzvbw4aqNGv-yGZfz8FLg_I7Rw";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${apiKey}`;

    const systemPrompt = "You are Clinica AI, an advanced, elite AI Health Guide for Clinica Healthcare. " +
      "You help users analyze symptoms, query doctor nodes (Cardiology, Neurology, Pediatrics, Orthopedics), explain clinic hours, and route bookings. " +
      "Keep responses structured, professional, clear, and warm. Format key points, alerts, and department recommendations with bold markdown (**). " +
      "If users ask about symptoms, guide them professionally, identify potential department matches, and always include a clear disclaimer to seek in-person professional care or dial the Emergency line (+91 40 5555 9111) for severe symptoms.";

    const contents = [
      {
        role: "user",
        parts: [{ text: `System context: The user is interacting with an AI diagnostic dashboard. Previous state: ${historyText}. Current query: ${userPrompt}` }]
      }
    ];

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents,
          systemInstruction: { parts: [{ text: systemPrompt }] }
        }),
      });

      if (!response.ok) throw new Error(`API Error: ${response.status}`);
      const data = await response.json();
      const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!replyText) throw new Error("Empty candidate parts");
      return replyText;
    } catch (error) {
      console.error("Gemini API error, falling back to local diagnostic triage.", error);
      return null;
    }
  };

  const processQueryLocal = (query: string) => {
    const q = query.toLowerCase().trim();

    if (q === "hello" || q === "hi" || q === "greetings" || q === "hey") {
      setActiveQuery("GREETING PROTOCOL");
      sendAiResponse(
        "✨ **Clinica AI Core Online**\n\nGreetings! I am the Clinica AI Health Core, your advanced medical companion. I am ready to evaluate symptoms, navigate specialist directories, or arrange bookings. How can I guide you today?",
        [
          { label: "Check Symptoms 🤒", onClick: () => setCurrentProtocolMenu("symptoms") },
          { label: "Find a Doctor 🩺", onClick: () => setCurrentProtocolMenu("doctors") },
        ]
      );
      return;
    }

    if (q.includes("how are you") || q.includes("how is it going")) {
      setActiveQuery("SYSTEM TELEMETRY CHECK");
      sendAiResponse(
        "🌐 **System Telemetry: Nominal**\n\nAll cognitive memory arrays and connection ports are fully optimized. Thank you for checking! How can I assist you with your health query today?"
      );
      return;
    }

    if (q.includes("who are you") || q.includes("what is your name") || q.includes("what are you")) {
      setActiveQuery("SYSTEM IDENTIFICATION");
      sendAiResponse(
        "🤖 **Clinica AI Health Guide**\n\nI am the Clinica AI Health Core, a dedicated medical intelligence system. I can analyze symptoms across multiple nodes, search our specialist registry, and direct appointment configurations."
      );
      return;
    }

    if (q.includes("thank") || q.includes("thanks") || q.includes("perfect") || q.includes("awesome") || q.includes("cool")) {
      setActiveQuery("LOG PROTOCOL: COMPLETED");
      sendAiResponse(
        "👍 **Command Log: Successful**\n\nYou are welcome! It is my duty to assist. Please let me know if you require further biometric checks or directory scheduling."
      );
      return;
    }

    if (q.includes("cough") || q.includes("cold") || q.includes("flu") || q.includes("throat") || q.includes("sneez") || q.includes("infect")) {
      setActiveQuery("AUTO-TRIAGE: RESPIRATORY");
      sendAiResponse(
        "🌡️ **Triage Analysis: Systemic/Respiratory Node**\n\nRespiratory symptoms like persistent coughs, sore throat, or congestion are typical of viral or bacterial infections.\n\n* **Recommendation**: Rest, stay hydrated, and consult a physician if fever persists.\n* **Referral Node**: General Medicine Department.",
        [{ label: "📅 Book General Medicine Consult", onClick: () => {}, href: "/appointment" }]
      );
      return;
    }

    if (q.includes("knee") || q.includes("back") || q.includes("joint") || q.includes("bone") || q.includes("fracture") || q.includes("sprain") || q.includes("shoulder") || q.includes("muscle")) {
      setActiveQuery("AUTO-TRIAGE: ORTHOPEDIC");
      sendAiResponse(
        "🦴 **Triage Analysis: Musculoskeletal Node**\n\nJoint, back, or bone pains can suggest muscle strains, arthritis, ligament injuries, or fractures.\n\n* **Recommendation**: Rest the affected joint, apply cold compression, and avoid heavy loading.\n* **Referral Node**: Orthopedics Department.",
        [{ label: "📅 Book Orthopedics Appointment", onClick: () => {}, href: "/appointment" }]
      );
      return;
    }

    if (q.includes("child") || q.includes("baby") || q.includes("kid") || q.includes("infant") || q.includes("pediatric")) {
      setActiveQuery("AUTO-TRIAGE: PEDIATRIC");
      sendAiResponse(
        "👶 **Triage Analysis: Pediatric Node**\n\nChildhood wellness and symptoms require specialized care and child-centered diagnostics.\n\n* **Recommendation**: Track symptoms closely (temperature, hydration, sleep) for infants.\n* **Referral Node**: Pediatrics Department.",
        [{ label: "📅 Book Pediatrics Appointment", onClick: () => {}, href: "/appointment" }]
      );
      return;
    }

    if (q.includes("migraine") || q.includes("dizzy") || q.includes("numb") || q.includes("seiz") || q.includes("paraly") || q.includes("brain")) {
      setActiveQuery("AUTO-TRIAGE: NEUROLOGY");
      sendAiResponse(
        "🧠 **Triage Analysis: Neurological Node**\n\nNeurological symptoms like severe migraines, dizziness, numbness, or tingling require clinical nerve analysis.\n\n* **Recommendation**: If symptoms include sudden speech slur or leg weakness, seek emergency services immediately.\n* **Referral Node**: Neurology Department.",
        [{ label: "📅 Book Neurology Appointment", onClick: () => {}, href: "/appointment" }]
      );
      return;
    }

    if (q.includes("heart") || q.includes("cardio") || q.includes("beat") || q.includes("pulse")) {
      setActiveQuery("AUTO-TRIAGE: CARDIOVASCULAR");
      sendAiResponse(
        "❤️ **Triage Analysis: Cardiovascular Node**\n\nCardio markers or palpitations require rapid cardiology assessment.\n\n* **Recommendation**: Seek immediate ER support for sudden chest pain, shortness of breath, or left arm discomfort.\n* **Referral Node**: Cardiology Department.",
        [
          { label: "🚨 EMERGENCY CALL: +91 40 5555 9111", onClick: () => window.open("tel:+914055559111") },
          { label: "📅 Book Cardiology Appointment", onClick: () => {}, href: "/appointment" },
        ]
      );
      return;
    }

    if (q.includes("acid") || q.includes("digest") || q.includes("nausea") || q.includes("stomach") || q.includes("vomit") || q.includes("diarrhea")) {
      setActiveQuery("AUTO-TRIAGE: GASTROENTEROLOGY");
      sendAiResponse(
        "🤢 **Triage Analysis: Gastrointestinal Node**\n\nPersistent abdominal pain, heartburn, or nausea is related to digestive inflammation or infection.\n\n* **Recommendation**: Stick to light meals, keep hydrated.\n* **Referral Node**: Gastroenterology Department.",
        [{ label: "📅 Book Gastroenterology Consult", onClick: () => {}, href: "/appointment" }]
      );
      return;
    }

    if (q.includes("symptom") || q.includes("pain") || q.includes("fever") || q.includes("sick") || q.includes("hurt") || q.includes("analyze")) {
      setCurrentProtocolMenu("symptoms");
      setActiveQuery("PROTOCOL: SYMPTOM SELECTOR");
      setActiveResponse("Select a clinical symptom category from the dashboard menu below to trigger a biometrics scan.");
      return;
    }

    if (q.includes("doctor") || q.includes("specialist") || q.includes("physician") || q.includes("schedule")) {
      setCurrentProtocolMenu("doctors");
      setActiveQuery("PROTOCOL: DIRECTORY GATEWAY");
      setActiveResponse("Select a medical specialty from the dashboard menu below to load physician schedules.");
      return;
    }

    if (q.includes("book") || q.includes("appointment") || q.includes("schedule") || q.includes("reserve") || q.includes("visit")) {
      setActiveQuery("ACTION: APPOINTMENT ROUTE");
      sendAiResponse(
        "📅 **Book an Appointment**\n\nYou can book your appointment online in under 2 minutes. Click the button below, or call our desk directly at 📞 +91 40 5555 0199.",
        [{ label: "Book Appointment Online ➔", onClick: () => {}, href: "/appointment" }]
      );
      return;
    }

    if (q.includes("hour") || q.includes("time") || q.includes("open") || q.includes("when")) {
      setActiveQuery("TELEMETRY: CLINIC HOURS");
      sendAiResponse(
        "🏥 **Clinica Operating Hours**:\n\n* **Outpatient Consultations**: Monday – Saturday [08:00 AM - 08:00 PM]\n* **Emergency Center & Diagnostics**: 24/7 [Always Open]\n* **Emergency Hotline**: +91 40 5555 9111"
      );
      return;
    }

    if (q.includes("contact") || q.includes("phone") || q.includes("call") || q.includes("address") || q.includes("location")) {
      setActiveQuery("TELEMETRY: LOCATION & CHANNELS");
      sendAiResponse(
        "📍 **Clinica Contact Details**:\n\n* **Address**: 12, Cyber Hills, Gachibowli, Hyderabad, TS\n* **Phone Desk**: +91 40 5555 0199\n* **Emergency Line**: +91 40 5555 9111\n* **Email**: care@clinica.health"
      );
      return;
    }

    setActiveQuery(`COM: "${query.length > 20 ? query.substring(0, 20) + '...' : query}"`);
    sendAiResponse(
      "⚡ **Clinica Diagnostics Report**\n\nBiometric analysis successfully compiled. I am ready to route clinical inquiries. Select a diagnostic protocol from the menu, or tell me where it hurts to map to a node.",
      [
        { label: "Triage Symptoms 🤒", onClick: () => setCurrentProtocolMenu("symptoms") },
        { label: "Find a Doctor 🩺", onClick: () => setCurrentProtocolMenu("doctors") },
        { label: "Reset Core Console", onClick: resetCoreConsole },
      ]
    );
  };

  const handleSymptomSelect = (symptom: string) => {
    setActiveQuery(`BIO-SCAN MARKER: "${symptom}"`);
    setIsScanning(true);

    setTimeout(() => {
      setIsScanning(false);

      if (symptom === "Chest Pain") {
        sendAiResponse(
          "⚠️ **Cardiology Triage Evaluation** (98% Match)\n\nChest pain can indicate a serious cardiovascular event. Please take this seriously:\n\n* **Action**: Please seek emergency medical care immediately.\n* **Priority Channel**: Our Cardiology Department has top specialists on call. Click below to contact our emergency hotline.",
          [
            { label: "🚨 Call Emergency Hotline (+91 40 5555 9111)", onClick: () => window.open("tel:+914055559111") },
            { label: "📅 Cardiology Priority Booking", onClick: () => {}, href: "/appointment" },
          ],
          true
        );
      } else if (symptom === "High Fever") {
        sendAiResponse(
          "🌡️ **Systemic Triage Evaluation** (95% Match)\n\nA high fever is generally an immune response. If it exceeds 103°F (39.4°C) or is accompanied by severe chills or rash, consult a doctor promptly.\n\n* **Recommendation**: Rest, stay hydrated, and consult a physician.\n* **Specialist Node**: General Medicine Department.",
          [{ label: "📅 Book General Medicine Consult", onClick: () => {}, href: "/appointment" }]
        );
      } else if (symptom === "Severe Headache") {
        sendAiResponse(
          "🧠 **Neurology Triage Evaluation** (97% Match)\n\nSudden, severe headaches should be professionally evaluated, especially if accompanied by a stiff neck, fever, or visual changes.\n\n* **Recommendation**: Seek evaluation for chronic headaches or migraines.\n* **Specialist Node**: Neurology Department.",
          [{ label: "📅 Book Neurology Appointment", onClick: () => {}, href: "/appointment" }]
        );
      } else if (symptom === "Stomach Pain") {
        sendAiResponse(
          "🤢 **Gastric Triage Evaluation** (94% Match)\n\nPersistent or sharp abdominal pain can be linked to digestive tract issues (appendicitis, ulcers, or food intolerance).\n\n* **Recommendation**: Monitor discomfort patterns, keep meals light.\n* **Specialist Node**: Gastroenterology Department.",
          [{ label: "📅 Book Gastroenterology Consult", onClick: () => {}, href: "/appointment" }]
        );
      }
    }, 2400);
  };

  const handleDoctorSelect = (dept: string) => {
    setActiveQuery(`DIRECTORY MARKER: "${dept}"`);
    setIsScanning(true);

    setTimeout(() => {
      setIsScanning(false);

      if (dept === "Cardiology") {
        sendAiResponse(
          "❤️ **Cardiology Department Specialists**:\n\n1. **Dr. Sarah Rahman** (MD, FACC)\n   - *Specialty*: Interventional Cardiology\n   - *Experience*: 16+ Years\n\n2. **Dr. Rajiv Mehta** (MD, DM)\n   - *Specialty*: Electrophysiology & Arrhythmia\n   - *Experience*: 12+ Years",
          [{ label: "📅 Book Cardiology Appointment", onClick: () => {}, href: "/appointment" }]
        );
      } else if (dept === "Neurology") {
        sendAiResponse(
          "🧠 **Neurology Department Specialists**:\n\n1. **Dr. Rajesh Verma** (MD, DM)\n   - *Specialty*: Stroke Care & Spine Disorders\n   - *Experience*: 18+ Years\n\n2. **Dr. Neha Sen** (MD, DNB)\n   - *Specialty*: Migraine Therapies & Neurophysiology\n   - *Experience*: 10+ Years",
          [{ label: "📅 Book Neurology Appointment", onClick: () => {}, href: "/appointment" }]
        );
      } else if (dept === "Pediatrics") {
        sendAiResponse(
          "👶 **Pediatrics Department Specialists**:\n\n1. **Dr. Amit Patel** (MD, DCH)\n   - *Specialty*: Neonatology & Immunization\n   - *Experience*: 14+ Years\n\n2. **Dr. Priya Das** (MD)\n   - *Specialty*: Adolescent Health & Childhood Wellness\n   - *Experience*: 9+ Years",
          [{ label: "📅 Book Pediatrics Appointment", onClick: () => {}, href: "/appointment" }]
        );
      } else if (dept === "Orthopedics") {
        sendAiResponse(
          "🦴 **Orthopedics Department Specialists**:\n\n1. **Dr. Vikram Malhotra** (MS, MCh)\n   - *Specialty*: Joint Replacement & Joint Trauma\n   - *Experience*: 20+ Years\n\n2. **Dr. Sanjay Lal** (MS)\n   - *Specialty*: Spine Realignment & Ortho-Trauma\n   - *Experience*: 11+ Years",
          [{ label: "📅 Book Orthopedics Appointment", onClick: () => {}, href: "/appointment" }]
        );
      }
    }, 1500);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userText = inputValue;
    setActiveQuery(`INPUT COMMAND: "${userText}"`);
    setInputValue("");
    setIsThinking(true);
    setActiveResponse("");
    setActiveActions([]);
    setActiveIsAlert(false);

    const apiReply = await callGeminiApi(userText, activeResponse);
    setIsThinking(false);

    if (apiReply) {
      const isCardioAlert = apiReply.toLowerCase().includes("cardiology") && apiReply.toLowerCase().includes("emergency");
      const actions: Action[] = [];

      if (apiReply.toLowerCase().includes("emergency") || apiReply.toLowerCase().includes("9111")) {
        actions.push({ label: "🚨 Call Emergency Hotline (+91 40 5555 9111)", onClick: () => window.open("tel:+914055559111") });
      }
      if (apiReply.toLowerCase().includes("appointment") || apiReply.toLowerCase().includes("book")) {
        actions.push({ label: "📅 Book Appointment Online", onClick: () => {}, href: "/appointment" });
      } else if (apiReply.toLowerCase().includes("doctor") || apiReply.toLowerCase().includes("specialist")) {
        actions.push({ label: "🩺 View Specialists", onClick: () => {}, href: "/doctors" });
      }

      sendAiResponse(apiReply, actions.length > 0 ? actions : undefined, isCardioAlert);
    } else {
      processQueryLocal(userText);
    }
  };

  const isActive = isThinking || isScanning;

  return (
    <>
      <style jsx global>{`
        @keyframes ai-breathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.06); }
        }
        @keyframes ai-ring-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes ai-glow-pulse {
          0%, 100% { box-shadow: 0 0 20px rgba(26,107,181,0.3), 0 0 60px rgba(61,184,193,0.15); }
          50% { box-shadow: 0 0 30px rgba(26,107,181,0.5), 0 0 80px rgba(61,184,193,0.3); }
        }
        @keyframes ai-scan-line {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        @keyframes ai-dot-float-1 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.4; }
          50% { transform: translate(12px, -18px) scale(1.4); opacity: 0.8; }
        }
        @keyframes ai-dot-float-2 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.3; }
          50% { transform: translate(-15px, -10px) scale(1.6); opacity: 0.7; }
        }
        @keyframes ai-dot-float-3 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.5; }
          50% { transform: translate(8px, 14px) scale(1.3); opacity: 0.9; }
        }
        @keyframes ai-wave-bar {
          0%, 100% { transform: scaleY(0.3); }
          50% { transform: scaleY(1); }
        }
        @keyframes ai-tooltip-enter {
          from { opacity: 0; transform: translateX(8px) scale(0.95); }
          to { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes ai-panel-enter {
          from { opacity: 0; transform: translateY(16px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes ai-message-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .ai-chat-scroll::-webkit-scrollbar { width: 4px; }
        .ai-chat-scroll::-webkit-scrollbar-track { background: transparent; }
        .ai-chat-scroll::-webkit-scrollbar-thumb {
          background: rgba(26,107,181,0.15);
          border-radius: 99px;
        }
        .ai-chat-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(26,107,181,0.3);
        }
      `}</style>

      {/* ─── Floating AI Trigger Button ─── */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3">
        {/* Tooltip */}
        {showTooltip && !isOpen && (
          <div
            className="absolute right-16 mr-2 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl shadow-xl select-none"
            style={{
              background: "linear-gradient(135deg, #0f2847 0%, #133a6b 100%)",
              border: "1px solid rgba(61,184,193,0.25)",
              animation: "ai-tooltip-enter 0.4s ease-out both",
            }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3db8c1] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3db8c1]" />
            </span>
            <span className="text-xs font-semibold text-white/90 whitespace-nowrap">Ask Clinica AI</span>
            <button
              onClick={(e) => { e.stopPropagation(); setShowTooltip(false); }}
              className="ml-1 text-white/40 hover:text-white/80 transition cursor-pointer text-sm leading-none"
            >
              ×
            </button>
          </div>
        )}

        {/* FAB */}
        <button
          onClick={handleOpenToggle}
          className="relative w-14 h-14 rounded-full flex items-center justify-center cursor-pointer select-none group"
          style={{
            background: "linear-gradient(135deg, #1a6bb5 0%, #3db8c1 50%, #2da85e 100%)",
            animation: "ai-breathe 4s ease-in-out infinite, ai-glow-pulse 3s ease-in-out infinite",
            border: "2px solid rgba(255,255,255,0.2)",
          }}
          aria-label="Toggle Clinica AI Health Core"
        >
          {/* Spinning ring */}
          <div
            className="absolute inset-0.5 rounded-full pointer-events-none"
            style={{
              border: "1.5px dashed rgba(255,255,255,0.25)",
              animation: "ai-ring-spin 20s linear infinite",
            }}
          />

          {/* Floating particles */}
          <span className="absolute w-1.5 h-1.5 rounded-full bg-white/60" style={{ top: "6px", right: "10px", animation: "ai-dot-float-1 3s ease-in-out infinite" }} />
          <span className="absolute w-1 h-1 rounded-full bg-white/50" style={{ bottom: "8px", left: "8px", animation: "ai-dot-float-2 4s ease-in-out infinite 0.5s" }} />
          <span className="absolute w-1 h-1 rounded-full bg-white/40" style={{ top: "50%", left: "5px", animation: "ai-dot-float-3 3.5s ease-in-out infinite 1s" }} />

          {isOpen ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" className="z-10 transition-transform duration-300 rotate-0 group-hover:rotate-90">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <div className="z-10 w-7 h-7 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center">
              <span className="text-white text-[10px] font-bold font-mono tracking-wider">AI</span>
            </div>
          )}

          {/* Notification badge */}
          {!isOpen && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2da85e] opacity-75" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-[#2da85e] text-[8px] text-white font-bold items-center justify-center shadow-lg">1</span>
            </span>
          )}
        </button>
      </div>

      {/* ─── Chat Panel ─── */}
      <div
        className={`fixed bottom-24 right-6 z-50 w-[400px] max-w-[calc(100vw-32px)] h-[620px] max-h-[calc(100vh-140px)] rounded-3xl overflow-hidden flex flex-col transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] select-none ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-8 scale-95 pointer-events-none"
        }`}
        style={{
          background: "linear-gradient(180deg, #0b1e3d 0%, #0f2847 40%, #112d50 100%)",
          boxShadow: "0 25px 80px rgba(0,0,0,0.4), 0 0 40px rgba(26,107,181,0.15), inset 0 1px 0 rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.08)",
          ...(isOpen ? { animation: "ai-panel-enter 0.5s ease-out" } : {}),
        }}
      >
        {/* Scan overlay */}
        {isScanning && (
          <div className="absolute inset-0 z-30 pointer-events-none overflow-hidden">
            <div
              className="absolute left-0 right-0 h-px"
              style={{
                background: "linear-gradient(90deg, transparent, rgba(61,184,193,0.8), transparent)",
                boxShadow: "0 0 20px rgba(61,184,193,0.6), 0 0 60px rgba(61,184,193,0.3)",
                animation: "ai-scan-line 2s ease-in-out infinite",
              }}
            />
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: "linear-gradient(rgba(61,184,193,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(61,184,193,0.05) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            />
          </div>
        )}

        {/* Subtle background pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* ─── Header ─── */}
        <div className="relative px-5 py-4 flex items-center justify-between z-10" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          {/* Gradient glow behind header */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "linear-gradient(180deg, rgba(26,107,181,0.12) 0%, transparent 100%)",
            }}
          />

          <div className="relative flex items-center gap-3">
            {/* Status dot */}
            <div className="relative flex w-2.5 h-2.5 items-center justify-center">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: "#2da85e" }} />
              <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "#2da85e" }} />
            </div>
            <div>
              <h2 className="text-[13px] font-bold tracking-wide text-white/95">Clinica AI</h2>
              <p className="text-[9px] text-white/40 mt-0.5 leading-none font-mono">Health Core • Online</p>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="relative w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-200 cursor-pointer hover:bg-white/10"
            style={{ border: "1px solid rgba(255,255,255,0.08)" }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* ─── Body ─── */}
        <div className="flex-1 overflow-hidden relative z-10 flex flex-col">
          <div className="flex-1 overflow-y-auto p-5 ai-chat-scroll flex flex-col gap-4">

            {/* ─── Idle: Orb + Protocol Menu ─── */}
            {!activeQuery && (
              <>
                {/* Animated Core Orb */}
                <div className="flex flex-col items-center pt-4 pb-2">
                  <div className="relative w-24 h-24 rounded-full flex items-center justify-center" style={{ animation: "ai-breathe 4s ease-in-out infinite" }}>
                    {/* Outer ring */}
                    <div
                      className="absolute inset-0 rounded-full"
                      style={{
                        border: "1px dashed rgba(61,184,193,0.25)",
                        animation: "ai-ring-spin 25s linear infinite",
                      }}
                    />
                    {/* Inner glow orb */}
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{
                        background: "linear-gradient(135deg, #1a6bb5 0%, #3db8c1 60%, #2da85e 100%)",
                        boxShadow: "0 0 30px rgba(61,184,193,0.3), 0 0 60px rgba(26,107,181,0.2), inset 0 2px 8px rgba(255,255,255,0.15)",
                      }}
                    >
                      <div className="w-6 h-6 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center">
                        <span className="text-white text-[9px] font-bold font-mono">AI</span>
                      </div>
                    </div>

                    {/* Orbiting particles */}
                    <span className="absolute w-1.5 h-1.5 rounded-full" style={{ background: "#3db8c1", top: "2px", left: "50%", animation: "ai-dot-float-1 3s ease-in-out infinite" }} />
                    <span className="absolute w-1 h-1 rounded-full" style={{ background: "#2da85e", bottom: "4px", right: "8px", animation: "ai-dot-float-2 3.5s ease-in-out infinite 0.3s" }} />
                    <span className="absolute w-1 h-1 rounded-full" style={{ background: "#1a6bb5", bottom: "10px", left: "4px", animation: "ai-dot-float-3 4s ease-in-out infinite 0.7s" }} />
                  </div>

                  {/* Waveform bars */}
                  <div className="flex items-end gap-[3px] h-5 mt-4 px-3 py-1 rounded-full" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                    {[0.2, 0.5, 0.8, 0.3, 0.7, 0.4, 0.6].map((d, i) => (
                      <span
                        key={i}
                        className="w-[3px] rounded-full origin-bottom"
                        style={{
                          background: `linear-gradient(to top, #1a6bb5, #3db8c1)`,
                          height: isActive ? "100%" : `${d * 100}%`,
                          animation: isActive ? `ai-wave-bar ${0.6 + i * 0.1}s ease-in-out infinite ${i * 0.08}s` : "none",
                          transition: "height 0.4s ease",
                        }}
                      />
                    ))}
                  </div>

                  <p className="text-[10px] text-white/30 mt-3 text-center max-w-[240px] leading-relaxed">
                    AI Health Core ready. Select a protocol or type your query below.
                  </p>
                </div>

                {/* Protocol Menu */}
                <div className="space-y-3">
                  {currentProtocolMenu === "main" && (
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        { icon: "🤒", label: "Symptoms", sub: "Triage analysis", action: () => setCurrentProtocolMenu("symptoms") },
                        { icon: "🩺", label: "Doctors", sub: "Specialist directory", action: () => setCurrentProtocolMenu("doctors") },
                        { icon: "📅", label: "Book Visit", sub: "Schedule appointment", action: () => processQueryLocal("book") },
                        { icon: "🏥", label: "Clinic Info", sub: "Hours & contact", action: () => processQueryLocal("hours") },
                      ].map((item) => (
                        <button
                          key={item.label}
                          onClick={item.action}
                          className="group flex flex-col items-center justify-center p-4 rounded-2xl cursor-pointer transition-all duration-300 hover:-translate-y-0.5"
                          style={{
                            background: "rgba(255,255,255,0.03)",
                            border: "1px solid rgba(255,255,255,0.06)",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = "rgba(26,107,181,0.12)";
                            e.currentTarget.style.borderColor = "rgba(26,107,181,0.25)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                            e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                          }}
                        >
                          <span className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">{item.icon}</span>
                          <span className="text-[11px] font-semibold text-white/80">{item.label}</span>
                          <span className="text-[9px] text-white/30 mt-0.5">{item.sub}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {currentProtocolMenu === "symptoms" && (
                    <div className="space-y-3" style={{ animation: "ai-message-in 0.3s ease-out" }}>
                      <div className="flex justify-between items-center px-1">
                        <span className="text-[10px] font-semibold text-[#3db8c1]">Select Symptom</span>
                        <button onClick={() => setCurrentProtocolMenu("main")} className="text-[10px] text-white/40 hover:text-white/70 font-semibold cursor-pointer transition">← Back</button>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { icon: "❤️", label: "Chest Pain", symptom: "Chest Pain" },
                          { icon: "🌡️", label: "High Fever", symptom: "High Fever" },
                          { icon: "🧠", label: "Severe Headache", symptom: "Severe Headache" },
                          { icon: "🤢", label: "Stomach Pain", symptom: "Stomach Pain" },
                        ].map((s) => (
                          <button
                            key={s.symptom}
                            onClick={() => handleSymptomSelect(s.symptom)}
                            className="flex items-center gap-2 px-3 py-3 rounded-xl text-[11px] font-medium text-white/70 hover:text-white cursor-pointer transition-all duration-200 hover:-translate-y-0.5"
                            style={{
                              background: "rgba(255,255,255,0.04)",
                              border: "1px solid rgba(255,255,255,0.06)",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = "rgba(26,107,181,0.15)";
                              e.currentTarget.style.borderColor = "rgba(26,107,181,0.3)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                              e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                            }}
                          >
                            <span>{s.icon}</span>
                            <span>{s.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {currentProtocolMenu === "doctors" && (
                    <div className="space-y-3" style={{ animation: "ai-message-in 0.3s ease-out" }}>
                      <div className="flex justify-between items-center px-1">
                        <span className="text-[10px] font-semibold text-[#3db8c1]">Select Department</span>
                        <button onClick={() => setCurrentProtocolMenu("main")} className="text-[10px] text-white/40 hover:text-white/70 font-semibold cursor-pointer transition">← Back</button>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {["Cardiology", "Neurology", "Pediatrics", "Orthopedics"].map((dept) => (
                          <button
                            key={dept}
                            onClick={() => handleDoctorSelect(dept)}
                            className="px-3 py-3 rounded-xl text-[11px] font-medium text-white/70 hover:text-white cursor-pointer transition-all duration-200 hover:-translate-y-0.5 text-left"
                            style={{
                              background: "rgba(255,255,255,0.04)",
                              border: "1px solid rgba(255,255,255,0.06)",
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = "rgba(26,107,181,0.15)";
                              e.currentTarget.style.borderColor = "rgba(26,107,181,0.3)";
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                              e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
                            }}
                          >
                            {dept}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* ─── Active Query: Mini-orb + Readout ─── */}
            {activeQuery && (
              <div className="flex-1 flex flex-col gap-3 min-h-0" style={{ animation: "ai-message-in 0.3s ease-out" }}>

                {/* Mini header strip */}
                <div
                  className="flex items-center gap-3 px-3.5 py-2.5 rounded-2xl"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      background: "linear-gradient(135deg, #1a6bb5, #3db8c1)",
                      boxShadow: "0 0 12px rgba(61,184,193,0.3)",
                      transition: "transform 0.5s ease",
                      transform: isActive ? "scale(1.15)" : "scale(1)",
                    }}
                  >
                    <span className="text-white text-[8px] font-bold font-mono">AI</span>
                  </div>

                  {/* Mini waveform */}
                  <div className="flex items-end gap-[2px] h-3.5">
                    {[0.3, 0.6, 0.4, 0.8, 0.5].map((d, i) => (
                      <span
                        key={i}
                        className="w-[2px] rounded-full origin-bottom"
                        style={{
                          background: "linear-gradient(to top, #1a6bb5, #3db8c1)",
                          height: isActive ? "100%" : `${d * 100}%`,
                          animation: isActive ? `ai-wave-bar ${0.5 + i * 0.1}s ease-in-out infinite ${i * 0.06}s` : "none",
                          transition: "height 0.3s ease",
                        }}
                      />
                    ))}
                  </div>

                  <span className="flex-1 text-[9px] font-mono text-white/30 uppercase truncate tracking-wider">
                    {activeQuery}
                  </span>

                  <button
                    onClick={resetCoreConsole}
                    className="text-[9px] font-semibold text-white/30 hover:text-[#3db8c1] transition cursor-pointer whitespace-nowrap"
                  >
                    Reset
                  </button>
                </div>

                {/* Bio scan readout */}
                {isScanning && (
                  <div
                    className="p-4 rounded-2xl space-y-3"
                    style={{
                      background: "rgba(61,184,193,0.06)",
                      border: "1px solid rgba(61,184,193,0.12)",
                      animation: "ai-message-in 0.3s ease-out",
                    }}
                  >
                    <div className="flex justify-between text-[10px] font-mono tracking-wider">
                      <span className="text-[#3db8c1]/80">[SCANNING]</span>
                      <span className="text-[#3db8c1] animate-pulse">ANALYSING...</span>
                    </div>
                    <div className="text-[10px] text-white/30 space-y-1 font-mono">
                      <div>• Cardio markers: CHECKING...</div>
                      <div>• Systemic markers: NOMINAL</div>
                      <div>• Neural markers: COMPILING...</div>
                    </div>
                    <div className="w-full h-1 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.05)" }}>
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: "65%",
                          background: "linear-gradient(90deg, #1a6bb5, #3db8c1)",
                          boxShadow: "0 0 8px rgba(61,184,193,0.4)",
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Response readout card */}
                {!isScanning && (
                  <div
                    className={`flex-1 overflow-y-auto px-4 py-4 rounded-2xl text-[12.5px] leading-relaxed ai-chat-scroll transition-all duration-300 ${
                      activeIsAlert ? "" : ""
                    }`}
                    style={{
                      background: activeIsAlert ? "rgba(220,74,74,0.08)" : "rgba(255,255,255,0.03)",
                      border: activeIsAlert ? "1px solid rgba(220,74,74,0.2)" : "1px solid rgba(255,255,255,0.05)",
                      color: "rgba(255,255,255,0.8)",
                    }}
                  >
                    {activeResponse.split("\n\n").map((para, i) => (
                      <p key={i} className={i > 0 ? "mt-3" : ""}>
                        {para.split("\n").map((line, j) => (
                          <span key={j} className="block">
                            {line.split("**").map((part, k) => (
                              k % 2 === 1 ? <strong key={k} style={{ color: activeIsAlert ? "#ff8a8a" : "#5cc8d0", fontWeight: 600 }}>{part}</strong> : part
                            ))}
                          </span>
                        ))}
                      </p>
                    ))}

                    {/* Thinking dots */}
                    {isThinking && (
                      <span className="inline-flex items-center gap-1.5 mt-3">
                        {[0, 1, 2].map((i) => (
                          <span
                            key={i}
                            className="w-1.5 h-1.5 rounded-full animate-bounce"
                            style={{
                              background: ["#1a6bb5", "#3db8c1", "#2da85e"][i],
                              animationDelay: `${i * 150}ms`,
                            }}
                          />
                        ))}
                      </span>
                    )}

                    {/* Action buttons */}
                    {activeActions.length > 0 && (
                      <div className="flex flex-col gap-2 mt-4">
                        {activeActions.map((act, index) =>
                          act.href ? (
                            <a
                              key={index}
                              href={act.href}
                              className="w-full text-center px-4 py-2.5 text-[11px] font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5"
                              style={{
                                background: "rgba(26,107,181,0.12)",
                                border: "1px solid rgba(26,107,181,0.25)",
                                color: "#5cc8d0",
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = "rgba(26,107,181,0.25)";
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = "rgba(26,107,181,0.12)";
                              }}
                            >
                              {act.label}
                            </a>
                          ) : (
                            <button
                              key={index}
                              onClick={act.onClick}
                              className="w-full text-left px-4 py-2.5 text-[11px] font-medium rounded-xl transition-all duration-200 cursor-pointer hover:-translate-y-0.5"
                              style={{
                                background: "rgba(255,255,255,0.03)",
                                border: "1px solid rgba(255,255,255,0.08)",
                                color: "rgba(255,255,255,0.7)",
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                                e.currentTarget.style.color = "rgba(255,255,255,0.95)";
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                                e.currentTarget.style.color = "rgba(255,255,255,0.7)";
                              }}
                            >
                              {act.label}
                            </button>
                          )
                        )}
                      </div>
                    )}

                    <div ref={readoutEndRef} />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* ─── Input Bar ─── */}
        <form
          onSubmit={handleFormSubmit}
          className="relative z-10 px-4 py-3.5 flex items-center gap-2.5"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isThinking || isScanning}
            placeholder="Ask about symptoms, doctors, appointments..."
            className="flex-1 px-4 py-2.5 rounded-xl text-xs focus:outline-none disabled:opacity-40 transition-all duration-200 placeholder:text-white/20"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              color: "rgba(255,255,255,0.9)",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "rgba(61,184,193,0.3)";
              e.currentTarget.style.background = "rgba(255,255,255,0.07)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
              e.currentTarget.style.background = "rgba(255,255,255,0.05)";
            }}
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isThinking || isScanning}
            className="w-9 h-9 rounded-xl flex items-center justify-center disabled:opacity-20 transition-all duration-200 cursor-pointer select-none hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(135deg, #1a6bb5, #3db8c1)",
              boxShadow: inputValue.trim() ? "0 4px 16px rgba(26,107,181,0.3)" : "none",
            }}
            aria-label="Submit command"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </form>
      </div>
    </>
  );
}
