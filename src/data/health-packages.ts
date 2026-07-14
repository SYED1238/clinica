export interface HealthPackage {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice: number;
  tests: string[];
  includes: string[];
  recommended: string;
  popular: boolean;
  icon: string;
}

export const healthPackages: HealthPackage[] = [
  {
    id: "pkg-1",
    name: "Annual Health Check",
    slug: "annual-health-check",
    description:
      "A comprehensive yearly health evaluation covering all essential blood tests, cardiac screening, and specialist consultations.",
    price: 2999,
    originalPrice: 4500,
    tests: [
      "Complete Blood Count",
      "Lipid Profile",
      "Liver Function Tests",
      "Kidney Function Tests",
      "Thyroid Profile",
      "Blood Sugar (Fasting & PP)",
      "HbA1c",
      "Urine Routine",
      "Vitamin D & B12",
      "ECG",
      "Chest X-ray",
      "Ultrasound Abdomen",
    ],
    includes: [
      "Doctor consultation",
      "Detailed health report",
      "Diet counseling session",
      "Follow-up appointment",
    ],
    recommended: "Adults 25–50 years",
    popular: true,
    icon: "📋",
  },
  {
    id: "pkg-2",
    name: "Women's Wellness",
    slug: "womens-wellness",
    description:
      "Designed specifically for women, covering gynecological health, hormonal balance, bone health, and cancer screening markers.",
    price: 3999,
    originalPrice: 5500,
    tests: [
      "Complete Blood Count",
      "Thyroid Profile",
      "Hormonal Panel (FSH, LH, Estradiol)",
      "Vitamin D & Calcium",
      "Pap Smear",
      "Breast Examination",
      "Pelvic Ultrasound",
      "Bone Density Screening",
      "Iron Studies",
      "Lipid Profile",
      "Blood Sugar",
    ],
    includes: [
      "Gynecologist consultation",
      "Breast health assessment",
      "Nutrition counseling",
      "Personalized wellness plan",
    ],
    recommended: "Women 30+ years",
    popular: false,
    icon: "🌸",
  },
  {
    id: "pkg-3",
    name: "Senior Citizen Package",
    slug: "senior-citizen-package",
    description:
      "Comprehensive geriatric health assessment focused on heart health, diabetes management, bone health, and cognitive function.",
    price: 4999,
    originalPrice: 7000,
    tests: [
      "Complete Blood Count",
      "Comprehensive Metabolic Panel",
      "Lipid Profile",
      "HbA1c",
      "Thyroid Function",
      "PSA (for men) / CA-125 (for women)",
      "Bone Density (DEXA)",
      "ECG + Echo",
      "Chest X-ray",
      "Eye Examination",
      "Audiometry",
      "Pulmonary Function Test",
    ],
    includes: [
      "Multi-specialist review",
      "Cardiac evaluation",
      "Cognitive screening",
      "Physiotherapy assessment",
      "Detailed health report",
    ],
    recommended: "Adults 60+ years",
    popular: false,
    icon: "🏥",
  },
  {
    id: "pkg-4",
    name: "Executive Package",
    slug: "executive-package",
    description:
      "Premium health checkup for busy professionals covering stress markers, cardiac risk, liver health, and lifestyle disease screening.",
    price: 5999,
    originalPrice: 8500,
    tests: [
      "Complete Blood Count",
      "Lipid Profile",
      "Liver Function Tests",
      "Kidney Function Tests",
      "Thyroid Profile",
      "HbA1c",
      "Cortisol Levels",
      "Vitamin D, B12 & Folate",
      "Homocysteine",
      "hs-CRP",
      "TMT (Treadmill Test)",
      "Ultrasound Abdomen",
      "Eye Examination",
    ],
    includes: [
      "Cardiologist consultation",
      "Stress assessment",
      "Diet & lifestyle counseling",
      "Executive health report",
      "Priority scheduling",
    ],
    recommended: "Working professionals 35–55 years",
    popular: false,
    icon: "💼",
  },
  {
    id: "pkg-5",
    name: "Child Wellness",
    slug: "child-wellness",
    description:
      "Age-appropriate health assessment for children covering growth milestones, nutrition, vision, dental health, and immunization review.",
    price: 1999,
    originalPrice: 3000,
    tests: [
      "Complete Blood Count",
      "Blood Sugar",
      "Iron Studies",
      "Vitamin D & B12",
      "Urine Routine",
      "Vision Screening",
      "Dental Check",
      "Growth Assessment",
      "Developmental Screening",
    ],
    includes: [
      "Pediatrician consultation",
      "Vaccination review",
      "Nutritional assessment",
      "Growth chart analysis",
    ],
    recommended: "Children 2–14 years",
    popular: false,
    icon: "👶",
  },
  {
    id: "pkg-6",
    name: "Heart Checkup",
    slug: "heart-checkup",
    description:
      "Focused cardiac screening package for early detection of heart disease risk factors including stress testing and echocardiography.",
    price: 3499,
    originalPrice: 5000,
    tests: [
      "Lipid Profile",
      "hs-CRP",
      "Homocysteine",
      "Blood Sugar & HbA1c",
      "Kidney Function",
      "ECG",
      "2D Echocardiography",
      "Treadmill Test (TMT)",
      "Blood Pressure Monitoring",
    ],
    includes: [
      "Cardiologist consultation",
      "Cardiac risk assessment",
      "Exercise prescription",
      "Heart-healthy diet plan",
    ],
    recommended: "Adults 40+ years or with risk factors",
    popular: false,
    icon: "❤️",
  },
];
