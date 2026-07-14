export interface Doctor {
  id: string;
  name: string;
  slug: string;
  qualification: string;
  specialization: string;
  department: string;
  experience: number;
  languages: string[];
  availability: string;
  awards: string[];
  about: string;
  image?: string;
}

export const doctors: Doctor[] = [
  {
    id: "dr-1",
    name: "Dr. Aisha Sharma",
    slug: "dr-aisha-sharma",
    qualification: "MBBS, MD (Internal Medicine), FICP",
    specialization: "General Medicine & Diabetology",
    department: "General Medicine",
    experience: 18,
    languages: ["English", "Hindi", "Telugu"],
    availability: "Mon – Sat, 9 AM – 5 PM",
    awards: [
      "Best Physician Award 2022",
      "Excellence in Diabetology 2020",
    ],
    about:
      "Dr. Aisha Sharma is a highly experienced internist with expertise in managing complex multi-system disorders, diabetes, and preventive health. She is known for her patient-first approach and thorough diagnostic methods.",
    image: "/images/doctors/dr-aisha-sharma.png",
  },
  {
    id: "dr-2",
    name: "Dr. Rajesh Menon",
    slug: "dr-rajesh-menon",
    qualification: "BDS, MDS (Prosthodontics)",
    specialization: "Cosmetic & Restorative Dentistry",
    department: "Dental",
    experience: 14,
    languages: ["English", "Hindi", "Malayalam"],
    availability: "Mon – Fri, 10 AM – 6 PM",
    awards: ["Best Dental Surgeon 2021"],
    about:
      "Dr. Rajesh Menon specializes in smile design, dental implants, and full-mouth rehabilitation. His gentle approach makes even the most anxious patients feel comfortable.",
    image: "/images/doctors/dr-rajesh-menon.png",
  },
  {
    id: "dr-3",
    name: "Dr. Priya Nair",
    slug: "dr-priya-nair",
    qualification: "MBBS, MS (Ortho), DNB, Fellowship in Joint Replacement",
    specialization: "Joint Replacement & Sports Medicine",
    department: "Orthopedics",
    experience: 20,
    languages: ["English", "Hindi", "Kannada"],
    availability: "Mon – Sat, 8 AM – 4 PM",
    awards: [
      "Excellence in Joint Replacement 2023",
      "Top Orthopedic Surgeon – Health Magazine 2021",
    ],
    about:
      "Dr. Priya Nair is one of the region's most sought-after orthopedic surgeons, having performed over 3,000 joint replacements with a 99.2% success rate.",
    image: "/images/doctors/dr-priya-nair.png",
  },
  {
    id: "dr-4",
    name: "Dr. Vikram Patel",
    slug: "dr-vikram-patel",
    qualification: "MBBS, MD (Pediatrics), IAP Fellowship in Neonatology",
    specialization: "Pediatrics & Neonatology",
    department: "Pediatrics",
    experience: 12,
    languages: ["English", "Hindi", "Gujarati"],
    availability: "Mon – Sat, 9 AM – 6 PM",
    awards: ["Best Pediatrician – City Health Awards 2022"],
    about:
      "Dr. Vikram Patel is a compassionate pediatrician who believes in building a long-term relationship with families. He specializes in newborn care, childhood infections, and growth disorders.",
    image: "/images/doctors/dr-vikram-patel.png",
  },
  {
    id: "dr-5",
    name: "Dr. Sneha Reddy",
    slug: "dr-sneha-reddy",
    qualification: "MBBS, MS (OBG), DGO, Fellowship in Reproductive Medicine",
    specialization: "Obstetrics, Gynecology & Fertility",
    department: "Gynecology",
    experience: 16,
    languages: ["English", "Hindi", "Telugu"],
    availability: "Mon – Fri, 10 AM – 5 PM",
    awards: [
      "Women's Health Champion Award 2023",
      "Best Gynecologist – Healthcare Excellence 2021",
    ],
    about:
      "Dr. Sneha Reddy provides comprehensive women's healthcare from adolescence through menopause, with special expertise in high-risk pregnancies and fertility treatments.",
    image: "/images/doctors/dr-sneha-reddy.png",
  },
  {
    id: "dr-6",
    name: "Dr. Arjun Kapoor",
    slug: "dr-arjun-kapoor",
    qualification: "MBBS, DM (Cardiology), FACC",
    specialization: "Interventional Cardiology",
    department: "Cardiology",
    experience: 22,
    languages: ["English", "Hindi", "Punjabi"],
    availability: "Mon – Sat, 8 AM – 3 PM",
    awards: [
      "Lifetime Achievement in Cardiology 2022",
      "Best Interventional Cardiologist – National Award 2020",
    ],
    about:
      "Dr. Arjun Kapoor has performed over 5,000 coronary interventions and is a pioneer in minimally invasive cardiac procedures. He leads the cardiac catheterization lab at Clinica.",
    image: "/images/doctors/dr-arjun-kapoor.png",
  },
  {
    id: "dr-7",
    name: "Dr. Sarah Jenkins",
    slug: "dr-sarah-jenkins",
    qualification: "MD (Dermatology), Board Certified Dermatologist",
    specialization: "Clinical & Cosmetic Dermatology",
    department: "Dermatology",
    experience: 10,
    languages: ["English", "Spanish"],
    availability: "Mon – Fri, 11 AM – 7 PM",
    awards: ["Young Dermatologist Award 2023"],
    about:
      "Dr. Sarah Jenkins combines cutting-edge dermatological science with aesthetic medicine. She specializes in acne management, pigmentation disorders, and advanced skin rejuvenation treatments.",
    image: "/images/doctors/dr-sarah-jenkins.jpg",
  },
  {
    id: "dr-8",
    name: "Dr. David Carter",
    slug: "dr-david-carter",
    qualification: "MD, FACS (Otolaryngology), Fellowship in Cochlear Implants",
    specialization: "ENT & Cochlear Implant Surgery",
    department: "ENT",
    experience: 15,
    languages: ["English"],
    availability: "Tue – Sat, 9 AM – 5 PM",
    awards: ["Excellence in ENT Surgery 2021"],
    about:
      "Dr. David Carter is an expert in advanced ENT surgeries including endoscopic sinus surgery, cochlear implants, and micro-ear surgery. He has restored hearing in over 500 patients.",
    image: "/images/doctors/dr-david-carter.jpg",
  },
];

export const departments = [
  "All",
  "General Medicine",
  "Dental",
  "Orthopedics",
  "Pediatrics",
  "Gynecology",
  "Cardiology",
  "Dermatology",
  "ENT",
  "Neurology",
  "Diabetology",
  "Physiotherapy",
  "Eye Care",
  "Radiology",
  "Laboratory",
] as const;
