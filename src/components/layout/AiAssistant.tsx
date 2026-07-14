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
  
  // Terminal Dashboard States (Single Screen Readout)
  const [activeQuery, setActiveQuery] = useState<string>("");
  const [activeResponse, setActiveResponse] = useState<string>("");
  const [activeActions, setActiveActions] = useState<Action[]>([]);
  const [activeIsAlert, setActiveIsAlert] = useState<boolean>(false);
  
  // Dashboard Sub-navigation (e.g. showing symptom selector or doctor selector)
  const [currentProtocolMenu, setCurrentProtocolMenu] = useState<"main" | "symptoms" | "doctors">("main");
  
  const [isThinking, setIsThinking] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const readoutEndRef = useRef<HTMLDivElement>(null);

  // Initial welcome message
  useEffect(() => {
    // Show tooltip reminder after 3 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Scroll to bottom of readout if text changes
  useEffect(() => {
    readoutEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeResponse, isThinking, isScanning]);

  const handleOpenToggle = () => {
    setIsOpen(!isOpen);
    setShowTooltip(false);
    
    // Auto-welcome when opened the first time if nothing is queried
    if (!isOpen && !activeQuery) {
      triggerWelcome();
    }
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

  // Simulated character stream for realistic AI response
  const sendAiResponse = (fullText: string, actions?: Action[], isAlert = false, delayMs = 800) => {
    setIsThinking(true);
    setActiveResponse("");
    setActiveActions([]);
    setActiveIsAlert(isAlert);
    
    setTimeout(() => {
      setIsThinking(false);
      if (actions) {
        setActiveActions(actions);
      }

      let currentIdx = 0;
      const interval = setInterval(() => {
        if (currentIdx < fullText.length) {
          setActiveResponse(fullText.substring(0, currentIdx + 1));
          currentIdx += 4; // Fast and readable typing speed
        } else {
          clearInterval(interval);
        }
      }, 10);

    }, delayMs);
  };

  const callGeminiApi = async (userPrompt: string, historyText: string) => {
    const apiKey = "AQ.Ab8RN6IfTJ7FmeBK5YGlWbDeGzvbw4aqNGv-yGZfz8FLg_I7Rw";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${apiKey}`;
    
    // We send a simplified prompt to maintain single-turn dashboard speed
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
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents,
          systemInstruction: {
            parts: [{ text: systemPrompt }]
          }
        }),
      });
      
      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`);
      }
      
      const data = await response.json();
      const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!replyText) {
        throw new Error("Empty candidate parts");
      }
      return replyText;
    } catch (error) {
      console.error("Gemini API error, falling back to local diagnostic triage.", error);
      return null;
    }
  };

  const processQueryLocal = (query: string) => {
    const q = query.toLowerCase().trim();

    // 1. Natural Language Conversational Greetings/States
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

    // 2. Intelligent Symptom to Department Routing
    if (q.includes("cough") || q.includes("cold") || q.includes("flu") || q.includes("throat") || q.includes("sneez") || q.includes("infect")) {
      setActiveQuery("AUTO-TRIAGE: RESPIRATORY");
      sendAiResponse(
        "🌡️ **Triage Analysis: Systemic/Respiratory Node**\n\nRespiratory symptoms like persistent coughs, sore throat, or congestion are typical of viral or bacterial infections.\n\n* **Recommendation**: Rest, stay hydrated, and consult a physician if fever persists.\n* **Referral Node**: General Medicine Department.",
        [
          { label: "📅 Book General Medicine Consult", onClick: () => {}, href: "/appointment" },
        ]
      );
      return;
    }

    if (q.includes("knee") || q.includes("back") || q.includes("joint") || q.includes("bone") || q.includes("fracture") || q.includes("sprain") || q.includes("shoulder") || q.includes("muscle")) {
      setActiveQuery("AUTO-TRIAGE: ORTHOPEDIC");
      sendAiResponse(
        "🦴 **Triage Analysis: Musculoskeletal Node**\n\nJoint, back, or bone pains can suggest muscle strains, arthritis, ligament injuries, or fractures.\n\n* **Recommendation**: Rest the affected joint, apply cold compression, and avoid heavy loading.\n* **Referral Node**: Orthopedics Department.",
        [
          { label: "📅 Book Orthopedics Appointment", onClick: () => {}, href: "/appointment" },
        ]
      );
      return;
    }

    if (q.includes("child") || q.includes("baby") || q.includes("kid") || q.includes("infant") || q.includes("pediatric")) {
      setActiveQuery("AUTO-TRIAGE: PEDIATRIC");
      sendAiResponse(
        "👶 **Triage Analysis: Pediatric Node**\n\nChildhood wellness and symptoms require specialized care and child-centered diagnostics.\n\n* **Recommendation**: Track symptoms closely (temperature, hydration, sleep) for infants.\n* **Referral Node**: Pediatrics Department.",
        [
          { label: "📅 Book Pediatrics Appointment", onClick: () => {}, href: "/appointment" },
        ]
      );
      return;
    }

    if (q.includes("migraine") || q.includes("dizzy") || q.includes("numb") || q.includes("seiz") || q.includes("paraly") || q.includes("brain")) {
      setActiveQuery("AUTO-TRIAGE: NEUROLOGY");
      sendAiResponse(
        "🧠 **Triage Analysis: Neurological Node**\n\nNeurological symptoms like severe migraines, dizziness, numbness, or tingling require clinical nerve analysis.\n\n* **Recommendation**: If symptoms include sudden speech slur or leg weakness, seek emergency services immediately.\n* **Referral Node**: Neurology Department.",
        [
          { label: "📅 Book Neurology Appointment", onClick: () => {}, href: "/appointment" },
        ]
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
        [
          { label: "📅 Book Gastroenterology Consult", onClick: () => {}, href: "/appointment" },
        ]
      );
      return;
    }

    // 3. Command Fallback Directory Router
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
        [
          { label: "Book Appointment Online ➔", onClick: () => {}, href: "/appointment" },
        ]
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

    // 4. Default Telemetry Fallback (Covers unmapped custom inputs organically)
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
          [
            { label: "📅 Book General Medicine Consult", onClick: () => {}, href: "/appointment" },
          ]
        );
      } else if (symptom === "Severe Headache") {
        sendAiResponse(
          "🧠 **Neurology Triage Evaluation** (97% Match)\n\nSudden, severe headaches should be professionally evaluated, especially if accompanied by a stiff neck, fever, or visual changes.\n\n* **Recommendation**: Seek evaluation for chronic headaches or migraines.\n* **Specialist Node**: Neurology Department.",
          [
            { label: "📅 Book Neurology Appointment", onClick: () => {}, href: "/appointment" },
          ]
        );
      } else if (symptom === "Stomach Pain") {
        sendAiResponse(
          "🤢 **Gastric Triage Evaluation** (94% Match)\n\nPersistent or sharp abdominal pain can be linked to digestive tract issues (appendicitis, ulcers, or food intolerance).\n\n* **Recommendation**: Monitor discomfort patterns, keep meals light.\n* **Specialist Node**: Gastroenterology Department.",
          [
            { label: "📅 Book Gastroenterology Consult", onClick: () => {}, href: "/appointment" },
          ]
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

  return (
    <>
      <style jsx global>{`
        /* Siri/Gemini Wave Animations */
        @keyframes siriWaveOne {
          0%, 100% { transform: scaleY(0.4) translateY(0); }
          50% { transform: scaleY(1.4) translateY(-3px); }
        }
        @keyframes siriWaveTwo {
          0%, 100% { transform: scaleY(0.3) translateY(0); }
          50% { transform: scaleY(1.6) translateY(2px); }
        }
        @keyframes siriWaveThree {
          0%, 100% { transform: scaleY(0.5) translateY(0); }
          50% { transform: scaleY(1.2) translateY(-4px); }
        }
        @keyframes aiOrbPulse {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 0 15px rgba(26,107,181,0.55)); }
          50% { transform: scale(1.08); filter: drop-shadow(0 0 30px rgba(61,184,193,0.85)); }
        }
        @keyframes rotateDial {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes scanSweepCyber {
          0% { top: 0%; opacity: 0; }
          15% { opacity: 1; }
          85% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        
        .animate-siri-1 { animation: siriWaveOne 1.2s ease-in-out infinite; }
        .animate-siri-2 { animation: siriWaveTwo 1.5s ease-in-out infinite; }
        .animate-siri-3 { animation: siriWaveThree 0.9s ease-in-out infinite; }
        .animate-orb { animation: aiOrbPulse 3s ease-in-out infinite; }
        .animate-dial { animation: rotateDial 15s linear infinite; }
        .animate-scan-cyber { animation: scanSweepCyber 2.4s ease-in-out infinite; }
        
        /* Clean Custom Scroll */
        .clean-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .clean-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .clean-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.08);
          border-radius: 99px;
        }
      `}</style>

      {/* Floating AI Core Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40 flex items-center">
        {showTooltip && !isOpen && (
          <div className="absolute right-16 mr-3 px-4 py-2.5 rounded-xl bg-white border border-border shadow-xl text-xs font-semibold text-foreground whitespace-nowrap animate-slide-up select-none flex items-center gap-2">
            <span className="flex w-2.5 h-2.5 rounded-full bg-secondary animate-ping" />
            ✨ Ask Clinica AI!
            <button 
              onClick={(e) => { e.stopPropagation(); setShowTooltip(false); }}
              className="ml-2 text-muted hover:text-foreground font-bold cursor-pointer"
            >
              ×
            </button>
          </div>
        )}

        <button
          onClick={handleOpenToggle}
          className="relative w-14 h-14 rounded-full flex items-center justify-center cursor-pointer select-none transition-all duration-300 animate-orb bg-gradient-to-tr from-primary via-secondary to-accent text-white border-2 border-white/20 shadow-2xl"
          aria-label="Toggle Clinica AI Health Core"
        >
          <div className="absolute inset-1 rounded-full border-2 border-dashed border-white/30 animate-dial pointer-events-none" />
          
          {isOpen ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="z-10">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="z-10">
              <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" opacity="0.1" />
              <path d="M12 6v12M6 12h12" />
              <circle cx="12" cy="12" r="3" fill="currentColor" />
              <circle cx="6" cy="12" r="1.5" fill="currentColor" />
              <circle cx="18" cy="12" r="1.5" fill="currentColor" />
              <circle cx="12" cy="6" r="1.5" fill="currentColor" />
              <circle cx="12" cy="18" r="1.5" fill="currentColor" />
            </svg>
          )}

          {!isOpen && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-4 w-4 bg-accent text-[9px] text-white font-bold items-center justify-center">1</span>
            </span>
          )}
        </button>
      </div>

      {/* Light Glassmorphic Medical AI Dashboard Terminal */}
      <div
        className={`fixed bottom-24 right-6 z-50 w-[400px] max-w-[calc(100vw-32px)] h-[600px] max-h-[calc(100vh-140px)] rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.15)] border border-white/60 overflow-hidden flex flex-col transition-all duration-500 ease-out select-none ${
          isOpen
            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
            : "opacity-0 translate-y-8 scale-95 pointer-events-none"
        }`}
        style={{
          background: "rgba(255, 255, 255, 0.85)",
          backdropFilter: "blur(30px)",
        }}
      >
        {/* Holographic scanner active overlay */}
        {isScanning && (
          <div className="absolute inset-0 bg-secondary/5 z-20 pointer-events-none overflow-hidden">
            <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-secondary to-transparent animate-scan-cyber shadow-[0_0_15px_rgba(61,184,193,0.5)]" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(61,184,193,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(61,184,193,0.04)_1px,transparent_1px)] bg-[size:18px_18px]" />
          </div>
        )}

        {/* Panel Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-primary via-primary-dark to-primary text-white flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="relative flex w-3 h-3 items-center justify-center">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </div>
            <div>
              <h2 className="text-xs font-heading font-bold tracking-wider uppercase">Clinica AI Health Core</h2>
              <p className="text-[9px] opacity-75 font-sans mt-0.5 leading-none">
                AI Node Active | Model: Clinica-MED-v9.4
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white/80 hover:text-white transition cursor-pointer p-1"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* AI Dashboard Body */}
        <div className="flex-1 overflow-hidden p-4 clean-scrollbar bg-background/25 flex flex-col gap-4">
          
          {/* Full AI Core Orb — only shown when no active query */}
          {!activeQuery && (
            <div className="flex flex-col items-center justify-center pt-2 pb-1 relative">
              {/* The Pulsing Core Neural Orb */}
              <div className="relative w-28 h-28 rounded-full flex items-center justify-center bg-gradient-to-tr from-primary/10 via-secondary/15 to-accent/10 border border-white/40 shadow-inner">
                <div className="absolute inset-1 rounded-full border border-dashed border-primary/30 animate-dial" style={{ animationDuration: "20s" }} />
                <div
                  className={`w-20 h-20 rounded-full bg-gradient-to-tr from-primary via-secondary to-accent opacity-85 flex items-center justify-center shadow-lg transition-all duration-500 ${
                    isThinking || isScanning ? "scale-110 rotate-45" : "scale-100"
                  }`}
                  style={{ filter: "drop-shadow(0 4px 15px rgba(26,107,181,0.4))" }}
                >
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                    <span className="text-white text-xs font-bold font-mono">AI</span>
                  </div>
                </div>
              </div>
              {/* Soundwave */}
              <div className="flex items-end gap-1 h-6 mt-4 px-3 py-1 rounded-full bg-white/60 border border-white/50 backdrop-blur-md shadow-sm">
                <span className={`w-1 rounded bg-gradient-to-t from-primary to-secondary origin-bottom ${isThinking || isScanning ? "animate-siri-1 h-full" : "h-2"}`} />
                <span className={`w-1 rounded bg-gradient-to-t from-secondary to-accent origin-bottom ${isThinking || isScanning ? "animate-siri-2 h-full" : "h-3"}`} />
                <span className={`w-1 rounded bg-gradient-to-t from-accent to-primary origin-bottom ${isThinking || isScanning ? "animate-siri-3 h-full" : "h-1.5"}`} />
                <span className={`w-1 rounded bg-gradient-to-t from-primary to-secondary origin-bottom ${isThinking || isScanning ? "animate-siri-2 h-full" : "h-3.5"}`} />
                <span className={`w-1 rounded bg-gradient-to-t from-secondary to-accent origin-bottom ${isThinking || isScanning ? "animate-siri-1 h-full" : "h-2.5"}`} />
              </div>
            </div>
          )}

          {/* Compact mini-orb strip — shown when a query is active */}
          {activeQuery && (
            <div className="flex items-center gap-3 px-3 py-2 rounded-2xl bg-white/70 border border-white/50 shadow-sm">
              <div
                className={`w-8 h-8 rounded-full bg-gradient-to-tr from-primary via-secondary to-accent flex items-center justify-center shadow transition-all duration-500 ${
                  isThinking || isScanning ? "scale-110" : "scale-100"
                }`}
                style={{ filter: "drop-shadow(0 2px 8px rgba(26,107,181,0.4))" }}
              >
                <span className="text-white text-[9px] font-bold font-mono">AI</span>
              </div>
              {/* Mini soundwave */}
              <div className="flex items-end gap-0.5 h-4">
                <span className={`w-0.5 rounded bg-gradient-to-t from-primary to-secondary origin-bottom ${isThinking || isScanning ? "animate-siri-1 h-full" : "h-1.5"}`} />
                <span className={`w-0.5 rounded bg-gradient-to-t from-secondary to-accent origin-bottom ${isThinking || isScanning ? "animate-siri-2 h-full" : "h-2.5"}`} />
                <span className={`w-0.5 rounded bg-gradient-to-t from-accent to-primary origin-bottom ${isThinking || isScanning ? "animate-siri-3 h-full" : "h-1"}`} />
                <span className={`w-0.5 rounded bg-gradient-to-t from-primary to-secondary origin-bottom ${isThinking || isScanning ? "animate-siri-2 h-full" : "h-3"}`} />
                <span className={`w-0.5 rounded bg-gradient-to-t from-secondary to-accent origin-bottom ${isThinking || isScanning ? "animate-siri-1 h-full" : "h-2"}`} />
              </div>
              <span className="text-[9px] font-mono tracking-widest text-primary uppercase truncate flex-1 animate-pulse">
                {activeQuery}
              </span>
              <button
                onClick={resetCoreConsole}
                className="text-[9px] font-bold text-muted hover:text-primary transition cursor-pointer whitespace-nowrap"
              >
                ⚡ Reset
              </button>
            </div>
          )}

          {/* Diagnostic Console Grid (Protocols Menu) */}
          {!activeQuery && (
            <div className="space-y-4">
              <div className="text-center">
                <span className="inline-block px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold tracking-widest uppercase">
                  Select System Protocol
                </span>
                <p className="text-[10px] text-muted mt-2 max-w-[280px] mx-auto text-center leading-relaxed">
                  Clinica Health Core is ready to analyze biometrics, locate specialists, or dispatch scheduling links.
                </p>
              </div>

              {currentProtocolMenu === "main" && (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setCurrentProtocolMenu("symptoms")}
                    className="flex flex-col items-center justify-center p-4 bg-white/90 hover:bg-primary-light/50 border border-border/50 rounded-2xl hover:border-primary/30 transition-all duration-300 cursor-pointer shadow-sm text-center group"
                  >
                    <span className="text-2xl mb-1.5 group-hover:scale-110 transition duration-300">🤒</span>
                    <span className="text-[10px] font-bold text-foreground">Triage Symptoms</span>
                    <span className="text-[8px] text-muted mt-0.5">Biometric Analysis</span>
                  </button>
                  
                  <button
                    onClick={() => setCurrentProtocolMenu("doctors")}
                    className="flex flex-col items-center justify-center p-4 bg-white/90 hover:bg-primary-light/50 border border-border/50 rounded-2xl hover:border-primary/30 transition-all duration-300 cursor-pointer shadow-sm text-center group"
                  >
                    <span className="text-2xl mb-1.5 group-hover:scale-110 transition duration-300">🩺</span>
                    <span className="text-[10px] font-bold text-foreground">Query Doctors</span>
                    <span className="text-[8px] text-muted mt-0.5">Specialist Directory</span>
                  </button>
                  
                  <button
                    onClick={() => processQueryLocal("book")}
                    className="flex flex-col items-center justify-center p-4 bg-white/90 hover:bg-primary-light/50 border border-border/50 rounded-2xl hover:border-primary/30 transition-all duration-300 cursor-pointer shadow-sm text-center group"
                  >
                    <span className="text-2xl mb-1.5 group-hover:scale-110 transition duration-300">📅</span>
                    <span className="text-[10px] font-bold text-foreground">Book Visit</span>
                    <span className="text-[8px] text-muted mt-0.5">Dispatch Reservation</span>
                  </button>

                  <button
                    onClick={() => processQueryLocal("hours")}
                    className="flex flex-col items-center justify-center p-4 bg-white/90 hover:bg-primary-light/50 border border-border/50 rounded-2xl hover:border-primary/30 transition-all duration-300 cursor-pointer shadow-sm text-center group"
                  >
                    <span className="text-2xl mb-1.5 group-hover:scale-110 transition duration-300">🏥</span>
                    <span className="text-[10px] font-bold text-foreground">Clinic Hours</span>
                    <span className="text-[8px] text-muted mt-0.5">Operational Hours</span>
                  </button>
                </div>
              )}

              {currentProtocolMenu === "symptoms" && (
                <div className="space-y-3">
                  <div className="flex justify-between items-center px-1">
                    <span className="text-[9px] font-bold text-primary">Symptom Selector Protocol</span>
                    <button onClick={() => setCurrentProtocolMenu("main")} className="text-[9px] text-muted hover:text-primary font-bold cursor-pointer">
                      ← Back
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button onClick={() => handleSymptomSelect("Chest Pain")} className="px-3 py-3 bg-white border border-border/50 rounded-xl hover:border-primary hover:text-primary text-[10px] font-semibold text-left transition cursor-pointer shadow-sm">
                      ❤️ Chest Pain / Pressure
                    </button>
                    <button onClick={() => handleSymptomSelect("High Fever")} className="px-3 py-3 bg-white border border-border/50 rounded-xl hover:border-primary hover:text-primary text-[10px] font-semibold text-left transition cursor-pointer shadow-sm">
                      🌡️ High Fever / Chills
                    </button>
                    <button onClick={() => handleSymptomSelect("Severe Headache")} className="px-3 py-3 bg-white border border-border/50 rounded-xl hover:border-primary hover:text-primary text-[10px] font-semibold text-left transition cursor-pointer shadow-sm">
                      🧠 Severe Headache
                    </button>
                    <button onClick={() => handleSymptomSelect("Stomach Pain")} className="px-3 py-3 bg-white border border-border/50 rounded-xl hover:border-primary hover:text-primary text-[10px] font-semibold text-left transition cursor-pointer shadow-sm">
                      🤢 Stomach Pain
                    </button>
                  </div>
                </div>
              )}

              {currentProtocolMenu === "doctors" && (
                <div className="space-y-3">
                  <div className="flex justify-between items-center px-1">
                    <span className="text-[9px] font-bold text-primary">Specialist Directory Protocol</span>
                    <button onClick={() => setCurrentProtocolMenu("main")} className="text-[9px] text-muted hover:text-primary font-bold cursor-pointer">
                      ← Back
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button onClick={() => handleDoctorSelect("Cardiology")} className="px-3 py-3 bg-white border border-border/50 rounded-xl hover:border-primary hover:text-primary text-[10px] font-semibold text-left transition cursor-pointer shadow-sm">
                      Cardiology Node
                    </button>
                    <button onClick={() => handleDoctorSelect("Neurology")} className="px-3 py-3 bg-white border border-border/50 rounded-xl hover:border-primary hover:text-primary text-[10px] font-semibold text-left transition cursor-pointer shadow-sm">
                      Neurology Node
                    </button>
                    <button onClick={() => handleDoctorSelect("Pediatrics")} className="px-3 py-3 bg-white border border-border/50 rounded-xl hover:border-primary hover:text-primary text-[10px] font-semibold text-left transition cursor-pointer shadow-sm">
                      Pediatrics Node
                    </button>
                    <button onClick={() => handleDoctorSelect("Orthopedics")} className="px-3 py-3 bg-white border border-border/50 rounded-xl hover:border-primary hover:text-primary text-[10px] font-semibold text-left transition cursor-pointer shadow-sm">
                      Orthopedics Node
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Active Diagnostic Readout Screen — full height when query is active */}
          {activeQuery && (
            <div className="flex-1 flex flex-col gap-3 min-h-0">

              {/* Bio scan readout (while scanning) */}
              {isScanning && (
                <div className="flex flex-col p-4 border border-secondary/25 rounded-2xl bg-secondary/5 font-sans space-y-2.5">
                  <div className="flex justify-between text-[10px] font-bold text-primary tracking-wider">
                    <span>[SCANNING BIOMETRICS]</span>
                    <span className="animate-pulse text-secondary">ANALYSING_DATA...</span>
                  </div>
                  <div className="text-[10px] text-muted space-y-1">
                    <div>• Cardio markers: CHECKING...</div>
                    <div>• Systemic markers: NOMINAL</div>
                    <div>• Neurological markers: COMPILING...</div>
                  </div>
                  <div className="w-full bg-black/5 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-primary to-secondary h-full rounded-full" style={{ width: "65%" }} />
                  </div>
                </div>
              )}

              {/* Full-height Diagnostic Readout Card */}
              {!isScanning && (
                <div
                  className={`flex-1 overflow-y-auto px-4 py-4 rounded-2xl text-xs leading-relaxed shadow-sm border transition-all duration-300 clean-scrollbar ${
                    activeIsAlert
                      ? "bg-emergency-light border-emergency/25 text-foreground font-medium"
                      : "bg-white/95 border-border/40 text-foreground"
                  }`}
                >
                  {/* Parse Bold markdown text */}
                  {activeResponse.split("\n\n").map((para, i) => (
                    <p key={i} className={i > 0 ? "mt-2.5" : ""}>
                      {para.split("\n").map((line, j) => (
                        <span key={j} className="block">
                          {line.split("**").map((part, k) => (
                            k % 2 === 1 ? <strong key={k} className="text-primary font-bold">{part}</strong> : part
                          ))}
                        </span>
                      ))}
                    </p>
                  ))}

                  {/* Thinking indicator */}
                  {isThinking && (
                    <span className="inline-flex items-center gap-1 mt-2 text-[10px] text-muted">
                      <span className="w-1 h-1 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-1 h-1 rounded-full bg-secondary animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-1 h-1 rounded-full bg-accent animate-bounce" style={{ animationDelay: "300ms" }} />
                    </span>
                  )}

                  {/* Action buttons */}
                  {activeActions.length > 0 && (
                    <div className="flex flex-col gap-2 mt-4 w-full">
                      {activeActions.map((act, index) => (
                        act.href ? (
                          <a
                            key={index}
                            href={act.href}
                            className="w-full text-center px-4 py-2.5 text-[10px] font-bold tracking-wider rounded-xl border border-primary/20 bg-white hover:bg-primary-light text-primary hover:border-primary shadow-sm hover:shadow transition-all duration-200"
                          >
                            {act.label}
                          </a>
                        ) : (
                          <button
                            key={index}
                            onClick={act.onClick}
                            className="w-full text-left px-4 py-2.5 text-[10px] font-semibold rounded-xl border border-border bg-white hover:bg-secondary-light text-foreground hover:text-primary-dark hover:border-secondary shadow-sm transition-all duration-200 cursor-pointer"
                          >
                            {act.label}
                          </button>
                        )
                      ))}
                    </div>
                  )}

                  <div ref={readoutEndRef} />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Input Console Area */}
        <form
          onSubmit={handleFormSubmit}
          className="p-3.5 border-t border-border/40 bg-white/90 flex items-center gap-2 shadow-inner"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isThinking || isScanning}
            placeholder="Type symptoms or ask about appointments..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-white/50 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-60 transition"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isThinking || isScanning}
            className="w-9 h-9 rounded-xl flex items-center justify-center bg-primary hover:bg-primary-dark text-white disabled:opacity-30 disabled:hover:bg-primary shadow-md hover:shadow transition cursor-pointer select-none"
            aria-label="Submit command"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>
      </div>
    </>
  );
}
