export interface Facility {
  id: string;
  name: string;
  description: string;
  icon: string;
  features: string[];
}

export const facilities: Facility[] = [
  {
    id: "fac-1",
    name: "Operation Theatre",
    description:
      "State-of-the-art modular operation theatres with laminar airflow, advanced anesthesia workstations, and real-time monitoring systems for safe, precise surgical outcomes.",
    icon: "🏥",
    features: [
      "Laminar airflow system",
      "HD surgical cameras",
      "Advanced anesthesia workstations",
      "Real-time patient monitoring",
    ],
  },
  {
    id: "fac-2",
    name: "Digital Laboratory",
    description:
      "Fully automated diagnostic laboratory with NABL-equivalent quality standards, delivering accurate results with rapid turnaround times.",
    icon: "🔬",
    features: [
      "Fully automated analyzers",
      "24-hour reporting",
      "Online report access",
      "Home sample collection",
    ],
  },
  {
    id: "fac-3",
    name: "Intensive Care Unit",
    description:
      "Multi-bed ICU equipped with ventilators, cardiac monitors, and round-the-clock intensivist coverage for critical care patients.",
    icon: "🫀",
    features: [
      "24/7 intensivist coverage",
      "Advanced ventilators",
      "Central monitoring station",
      "Isolation ICU beds",
    ],
  },
  {
    id: "fac-4",
    name: "Pharmacy",
    description:
      "In-house pharmacy stocked with a comprehensive range of medications, available round the clock for inpatient and outpatient needs.",
    icon: "💊",
    features: [
      "24/7 availability",
      "Wide medication range",
      "Generic alternatives",
      "Home delivery service",
    ],
  },
  {
    id: "fac-5",
    name: "Reception & Concierge",
    description:
      "Warm, welcoming reception area with dedicated patient coordinators, insurance desk, and multilingual support for a seamless arrival experience.",
    icon: "🛎️",
    features: [
      "Multilingual staff",
      "Insurance assistance",
      "Patient coordination",
      "Digital check-in kiosks",
    ],
  },
  {
    id: "fac-6",
    name: "Waiting Lounge",
    description:
      "Comfortable, spacious waiting areas with natural lighting, complimentary refreshments, free WiFi, and a children's play zone.",
    icon: "🛋️",
    features: [
      "Comfortable seating",
      "Free WiFi & charging",
      "Refreshment counter",
      "Children's play area",
    ],
  },
  {
    id: "fac-7",
    name: "Parking Facility",
    description:
      "Multi-level parking with over 150 spaces, valet service during peak hours, and dedicated spots for persons with disabilities.",
    icon: "🅿️",
    features: [
      "150+ parking spaces",
      "Valet parking",
      "Accessible parking",
      "Complimentary for patients",
    ],
  },
  {
    id: "fac-8",
    name: "Wheelchair Accessibility",
    description:
      "Fully accessible facility with ramps, elevators, wide corridors, accessible restrooms, and wheelchairs available at reception.",
    icon: "♿",
    features: [
      "Ramps at all entrances",
      "Elevators to all floors",
      "Accessible restrooms",
      "Wheelchairs on request",
    ],
  },
  {
    id: "fac-9",
    name: "Emergency Room",
    description:
      "24/7 emergency department with trauma bay, resuscitation suite, and rapid-response team for immediate life-saving care.",
    icon: "🚑",
    features: [
      "24/7 emergency physicians",
      "Trauma bay",
      "Cardiac life support",
      "Ambulance fleet",
    ],
  },
  {
    id: "fac-10",
    name: "Advanced Equipment",
    description:
      "Equipped with cutting-edge medical technology including 128-slice CT, 1.5T MRI, digital X-ray, and 4D ultrasound for precise diagnostics.",
    icon: "⚙️",
    features: [
      "128-slice CT scanner",
      "1.5 Tesla MRI",
      "4D Ultrasound",
      "Digital X-ray",
    ],
  },
];
