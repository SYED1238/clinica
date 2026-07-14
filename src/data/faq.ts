export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const faqCategories = [
  "All",
  "General",
  "Appointments",
  "Insurance",
  "Emergency",
  "Services",
] as const;

export const faqData: FAQItem[] = [
  {
    id: "faq-1",
    question: "What are the clinic's working hours?",
    answer:
      "Clinica is open Monday to Friday from 8:00 AM to 9:00 PM, Saturday from 8:00 AM to 6:00 PM, and Sunday from 9:00 AM to 2:00 PM. Our emergency department operates 24 hours a day, 7 days a week.",
    category: "General",
  },
  {
    id: "faq-2",
    question: "How do I book an appointment?",
    answer:
      "You can book an appointment through our website's online booking system, by calling us at +91-98765-43210, or by sending a WhatsApp message. Walk-in appointments are also available but subject to doctor availability.",
    category: "Appointments",
  },
  {
    id: "faq-3",
    question: "Can I reschedule or cancel my appointment?",
    answer:
      "Yes, you can reschedule or cancel your appointment up to 2 hours before the scheduled time through our website, by calling us, or via WhatsApp. There are no cancellation charges.",
    category: "Appointments",
  },
  {
    id: "faq-4",
    question: "Do you accept health insurance?",
    answer:
      "Yes, we accept over 30 major insurance providers and offer cashless treatment for most policies. Please carry your insurance card and a valid ID during your visit. Our insurance desk can help verify your coverage before the consultation.",
    category: "Insurance",
  },
  {
    id: "faq-5",
    question: "What should I do in a medical emergency?",
    answer:
      "Call our emergency helpline at +91-98765-43211 immediately. Our emergency department is open 24/7 with trained emergency physicians and fully equipped resuscitation facilities. You can also request an ambulance through our emergency line.",
    category: "Emergency",
  },
  {
    id: "faq-6",
    question: "Is parking available at the clinic?",
    answer:
      "Yes, we have a dedicated multi-level parking facility with over 100 car spaces and 50 two-wheeler spaces. Valet parking is available during peak hours. Parking is complimentary for patients.",
    category: "General",
  },
  {
    id: "faq-7",
    question: "Do you offer online or video consultations?",
    answer:
      "Yes, we offer tele-consultation services through video calls for follow-up appointments and non-emergency consultations. You can book a video consultation through our website or app. Digital prescriptions and lab report reviews are also available online.",
    category: "Services",
  },
  {
    id: "faq-8",
    question: "What health checkup packages do you offer?",
    answer:
      "We offer several comprehensive health checkup packages including Annual Health Check, Women's Wellness, Senior Citizen Package, Executive Package, Child Wellness, Diabetes Screening, and Heart Checkup. Each package is customized for specific age groups and health needs.",
    category: "Services",
  },
  {
    id: "faq-9",
    question: "How do I access my lab reports online?",
    answer:
      "Lab reports are available through our patient portal within 4-24 hours of sample collection. You'll receive an SMS/email notification when your report is ready. You can also collect printed reports from our laboratory reception.",
    category: "Services",
  },
  {
    id: "faq-10",
    question: "Is the clinic wheelchair accessible?",
    answer:
      "Yes, Clinica is fully wheelchair accessible with ramps at all entrances, elevators to all floors, accessible restrooms, and wide corridors. Wheelchairs are available at the reception for patients who need them.",
    category: "General",
  },
  {
    id: "faq-11",
    question: "Do you offer corporate health programs?",
    answer:
      "Yes, we offer customized corporate health programs including annual health screenings, on-site health camps, wellness workshops, and dedicated corporate health plans. Contact our corporate health desk for tailored packages.",
    category: "Insurance",
  },
  {
    id: "faq-12",
    question: "What documents should I bring for my first visit?",
    answer:
      "Please bring a valid photo ID, your insurance card (if applicable), any previous medical records or reports, a list of current medications, and your referral letter (if any). This helps our doctors provide the most informed care possible.",
    category: "Appointments",
  },
  {
    id: "faq-13",
    question: "Do you offer home sample collection?",
    answer:
      "Yes, we offer home sample collection for lab tests within a 15 km radius of the clinic. You can request home collection while booking your tests online or by calling our laboratory. A trained phlebotomist will visit your home at the scheduled time.",
    category: "Services",
  },
  {
    id: "faq-14",
    question: "What payment methods do you accept?",
    answer:
      "We accept cash, all major credit and debit cards, UPI payments (Google Pay, PhonePe, Paytm), net banking, and cheques. For insured patients, cashless processing is available with supported insurance providers.",
    category: "General",
  },
  {
    id: "faq-15",
    question: "Can I get a second opinion from your doctors?",
    answer:
      "Absolutely. We encourage patients to seek second opinions for important medical decisions. You can book a second-opinion consultation with any of our specialists. Please bring all relevant medical records and reports for a thorough review.",
    category: "Services",
  },
];
