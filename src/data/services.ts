export interface Service {
  id: string;
  name: string;
  slug: string;
  icon: string;
  shortDescription: string;
  description: string;
  symptoms: string[];
  duration: string;
  procedure: string;
  benefits: string[];
  equipment: string[];
  doctorId: string;
  image?: string;
}

export const services: Service[] = [
  {
    id: "svc-1",
    name: "General Medicine",
    slug: "general-medicine",
    icon: "🩺",
    shortDescription:
      "Comprehensive primary care for adults including diagnosis, treatment, and preventive health management.",
    description:
      "Our General Medicine department provides holistic healthcare for adults, managing acute illnesses, chronic diseases, and preventive health screenings. Our physicians take the time to understand your complete medical history and lifestyle to deliver personalized care plans.",
    symptoms: [
      "Fever & infections",
      "Chronic fatigue",
      "Hypertension",
      "Thyroid disorders",
      "Respiratory issues",
      "Digestive problems",
    ],
    duration: "30 – 45 minutes per consultation",
    procedure:
      "Initial assessment includes comprehensive history, physical examination, relevant lab work, and diagnostic imaging if required. Follow-up consultations focus on treatment progress and medication management.",
    benefits: [
      "Holistic approach to healthcare",
      "Chronic disease management",
      "Preventive health screenings",
      "Personalized treatment plans",
      "Coordination with specialists",
    ],
    equipment: [
      "Digital ECG",
      "Pulse oximeter",
      "Spirometer",
      "Point-of-care blood testing",
    ],
    doctorId: "dr-1",
  },
  {
    id: "svc-2",
    name: "Dental Care",
    slug: "dental-care",
    icon: "🦷",
    shortDescription:
      "Advanced dental services from routine cleanings to cosmetic dentistry and dental implants.",
    description:
      "Our state-of-the-art dental clinic offers everything from preventive care and routine cleanings to advanced cosmetic procedures, orthodontics, and dental implant surgery. Every treatment is performed with precision using the latest digital imaging technology.",
    symptoms: [
      "Tooth pain or sensitivity",
      "Bleeding gums",
      "Missing teeth",
      "Misaligned bite",
      "Discolored teeth",
      "Bad breath",
    ],
    duration: "20 – 90 minutes depending on procedure",
    procedure:
      "Begins with a digital dental scan and X-ray for precise diagnosis. Treatment plans range from preventive scaling to advanced implant placement, all performed in a comfortable, anxiety-free environment.",
    benefits: [
      "Pain-free procedures with modern anesthesia",
      "Digital smile design",
      "Same-day crowns and veneers",
      "Long-lasting dental implants",
      "Comprehensive oral health planning",
    ],
    equipment: [
      "Digital dental X-ray",
      "Intraoral camera",
      "Dental laser",
      "CAD/CAM milling system",
      "Implant motor system",
    ],
    doctorId: "dr-2",
  },
  {
    id: "svc-3",
    name: "Orthopedics",
    slug: "orthopedics",
    icon: "🦴",
    shortDescription:
      "Expert musculoskeletal care including joint replacement, sports medicine, and trauma surgery.",
    description:
      "Our Orthopedics department specializes in the diagnosis and treatment of disorders of the bones, joints, ligaments, tendons, and muscles. From fracture management to complex joint replacement surgeries, our team delivers outcomes that restore mobility and quality of life.",
    symptoms: [
      "Joint pain and stiffness",
      "Back and neck pain",
      "Sports injuries",
      "Fractures",
      "Arthritis",
      "Carpal tunnel syndrome",
    ],
    duration: "30 – 60 minutes consultation; surgeries vary",
    procedure:
      "Comprehensive musculoskeletal evaluation using clinical examination and advanced imaging (X-ray, MRI, CT). Treatment options include physiotherapy, minimally invasive arthroscopy, and computer-assisted joint replacement.",
    benefits: [
      "Minimally invasive surgical techniques",
      "Computer-navigated joint replacement",
      "Rapid recovery protocols",
      "Integrated physiotherapy",
      "Sports injury rehabilitation",
    ],
    equipment: [
      "MRI scanner",
      "Arthroscopy system",
      "Computer navigation for joint replacement",
      "C-arm fluoroscopy",
    ],
    doctorId: "dr-3",
  },
  {
    id: "svc-4",
    name: "Pediatrics",
    slug: "pediatrics",
    icon: "👶",
    shortDescription:
      "Complete child healthcare from newborn care to adolescent medicine with a gentle, family-first approach.",
    description:
      "Our Pediatrics department provides compassionate, evidence-based medical care for children from birth through adolescence. We focus on preventive health, developmental milestones, vaccinations, and managing childhood illnesses in a child-friendly environment.",
    symptoms: [
      "Childhood fever and infections",
      "Growth and development concerns",
      "Allergies and asthma",
      "Nutritional deficiencies",
      "Behavioral issues",
      "Vaccination needs",
    ],
    duration: "20 – 40 minutes per visit",
    procedure:
      "Age-appropriate assessment including growth charting, developmental screening, nutritional evaluation, and immunization tracking. Our child-friendly clinic rooms make visits comfortable for both children and parents.",
    benefits: [
      "Child-friendly clinic environment",
      "Comprehensive vaccination programs",
      "Growth and developmental monitoring",
      "Newborn and neonatal care",
      "Parent counseling and education",
    ],
    equipment: [
      "Neonatal monitors",
      "Pediatric pulse oximeter",
      "Growth assessment tools",
      "Nebulizer",
    ],
    doctorId: "dr-4",
  },
  {
    id: "svc-5",
    name: "Gynecology",
    slug: "gynecology",
    icon: "🌸",
    shortDescription:
      "Comprehensive women's health services covering pregnancy care, fertility, and gynecological conditions.",
    description:
      "Our Gynecology and Obstetrics department offers end-to-end women's healthcare including prenatal and postnatal care, high-risk pregnancy management, fertility treatments, minimally invasive gynecological surgeries, and menopause care.",
    symptoms: [
      "Irregular periods",
      "Pelvic pain",
      "Pregnancy care needs",
      "Fertility concerns",
      "Menopausal symptoms",
      "PCOS / endometriosis",
    ],
    duration: "30 – 45 minutes consultation",
    procedure:
      "Initial consultation includes detailed history, pelvic examination, and ultrasound imaging. Treatment plans are tailored to each woman's unique needs, from medication management to advanced laparoscopic surgery.",
    benefits: [
      "High-risk pregnancy management",
      "Minimally invasive surgeries",
      "Fertility treatment support",
      "Comprehensive prenatal packages",
      "Sensitive, confidential care",
    ],
    equipment: [
      "4D ultrasound",
      "Fetal Doppler",
      "Colposcope",
      "Laparoscopic system",
    ],
    doctorId: "dr-5",
  },
  {
    id: "svc-6",
    name: "Dermatology",
    slug: "dermatology",
    icon: "✨",
    shortDescription:
      "Clinical and cosmetic skin care including acne treatment, pigmentation, and skin rejuvenation.",
    description:
      "Our Dermatology department combines medical expertise with aesthetic innovation. We treat conditions ranging from common skin disorders to complex autoimmune conditions, and offer advanced cosmetic procedures for skin rejuvenation.",
    symptoms: [
      "Acne and scarring",
      "Pigmentation and dark spots",
      "Eczema and psoriasis",
      "Hair loss",
      "Fungal infections",
      "Aging skin concerns",
    ],
    duration: "20 – 30 minutes consultation",
    procedure:
      "Comprehensive skin assessment using dermoscopy and skin analysis systems. Treatment ranges from topical medications to advanced procedures like chemical peels, laser therapy, and PRP treatments.",
    benefits: [
      "Advanced laser treatments",
      "Chemical peels and microdermabrasion",
      "Hair restoration therapies",
      "Scar reduction treatments",
      "Customized skincare plans",
    ],
    equipment: [
      "Dermatoscope",
      "Skin analysis system",
      "Laser therapy machine",
      "Cryotherapy unit",
    ],
    doctorId: "dr-7",
  },
  {
    id: "svc-7",
    name: "Cardiology",
    slug: "cardiology",
    icon: "❤️",
    shortDescription:
      "Advanced heart care from preventive screenings to interventional procedures and cardiac rehabilitation.",
    description:
      "Our Cardiology department provides comprehensive cardiac care including preventive heart health screenings, non-invasive diagnostics, interventional cardiology, and post-procedure rehabilitation. We use the latest technology to detect and treat heart conditions early.",
    symptoms: [
      "Chest pain or discomfort",
      "Shortness of breath",
      "Palpitations",
      "High blood pressure",
      "Dizziness or fainting",
      "Swelling in legs",
    ],
    duration: "30 – 45 minutes consultation",
    procedure:
      "Cardiac workup includes ECG, echocardiography, stress testing, and if needed, coronary angiography. Our cardiac catheterization lab is equipped for angioplasty, stenting, and pacemaker implantation.",
    benefits: [
      "Non-invasive cardiac diagnostics",
      "24-hour Holter monitoring",
      "Coronary angioplasty and stenting",
      "Pacemaker implantation",
      "Cardiac rehabilitation program",
    ],
    equipment: [
      "Digital ECG",
      "2D Echocardiography",
      "Treadmill stress test",
      "Cardiac catheterization lab",
      "Holter monitor",
    ],
    doctorId: "dr-6",
  },
  {
    id: "svc-8",
    name: "ENT",
    slug: "ent",
    icon: "👂",
    shortDescription:
      "Ear, nose, and throat care including hearing restoration, sinus surgery, and voice disorders.",
    description:
      "Our ENT department offers advanced diagnostic and surgical care for disorders of the ear, nose, throat, head, and neck. From hearing loss assessment to complex cochlear implant surgeries, we provide comprehensive solutions.",
    symptoms: [
      "Hearing loss or tinnitus",
      "Chronic sinusitis",
      "Sore throat or voice changes",
      "Vertigo and dizziness",
      "Nasal obstruction",
      "Snoring and sleep apnea",
    ],
    duration: "20 – 40 minutes consultation",
    procedure:
      "Diagnostic evaluation using endoscopy, audiometry, and imaging studies. Treatments include medical management, endoscopic sinus surgery, tympanoplasty, and cochlear implantation.",
    benefits: [
      "Endoscopic sinus surgery",
      "Cochlear implant expertise",
      "Hearing aid fitting",
      "Voice therapy",
      "Sleep apnea treatment",
    ],
    equipment: [
      "Video endoscope",
      "Audiometer",
      "Tympanometer",
      "Operating microscope",
      "Cochlear implant system",
    ],
    doctorId: "dr-8",
  },
  {
    id: "svc-9",
    name: "Neurology",
    slug: "neurology",
    icon: "🧠",
    shortDescription:
      "Expert diagnosis and treatment of brain, spine, and nervous system disorders.",
    description:
      "Our Neurology department provides advanced care for complex neurological conditions including stroke, epilepsy, Parkinson's disease, multiple sclerosis, and headache disorders. We combine cutting-edge diagnostics with compassionate long-term management.",
    symptoms: [
      "Chronic headaches or migraines",
      "Seizures",
      "Numbness or tingling",
      "Memory problems",
      "Movement disorders",
      "Balance issues",
    ],
    duration: "30 – 60 minutes consultation",
    procedure:
      "Neurological assessment includes detailed neurological examination, EEG, nerve conduction studies, and advanced brain imaging. Treatment plans integrate medication, therapy, and lifestyle modifications.",
    benefits: [
      "Advanced EEG monitoring",
      "Stroke prevention and management",
      "Epilepsy management",
      "Headache clinic",
      "Cognitive assessment",
    ],
    equipment: [
      "EEG machine",
      "EMG/NCV system",
      "MRI (coordinated with Radiology)",
      "Video EEG monitoring",
    ],
    doctorId: "dr-1",
  },
  {
    id: "svc-10",
    name: "Diabetology",
    slug: "diabetology",
    icon: "💉",
    shortDescription:
      "Specialized diabetes management including insulin therapy, diet planning, and complication prevention.",
    description:
      "Our dedicated Diabetology clinic provides comprehensive diabetes care including early detection, personalized treatment plans, insulin pump therapy, continuous glucose monitoring, and prevention of diabetic complications affecting eyes, kidneys, and nerves.",
    symptoms: [
      "Frequent urination and thirst",
      "Unexplained weight changes",
      "Fatigue",
      "Slow wound healing",
      "Blurred vision",
      "Numbness in feet",
    ],
    duration: "30 – 45 minutes consultation",
    procedure:
      "Complete metabolic evaluation including HbA1c, lipid profile, kidney function, and diabetic foot assessment. Personalized management plans include medication, diet counseling, exercise guidance, and complication screening.",
    benefits: [
      "Continuous glucose monitoring",
      "Insulin pump therapy",
      "Diabetic foot care clinic",
      "Diet and nutrition counseling",
      "Complication prevention programs",
    ],
    equipment: [
      "HbA1c analyzer",
      "Continuous glucose monitor",
      "Insulin pump systems",
      "Doppler for peripheral vascular assessment",
    ],
    doctorId: "dr-1",
  },
  {
    id: "svc-11",
    name: "Physiotherapy",
    slug: "physiotherapy",
    icon: "🏃",
    shortDescription:
      "Rehabilitation and physical therapy for post-surgery recovery, sports injuries, and chronic pain.",
    description:
      "Our Physiotherapy department provides evidence-based rehabilitation services for musculoskeletal, neurological, and post-surgical conditions. Our licensed therapists create individualized recovery programs to help you regain strength, mobility, and independence.",
    symptoms: [
      "Post-surgery stiffness",
      "Sports injuries",
      "Chronic back pain",
      "Neck pain",
      "Frozen shoulder",
      "Knee rehabilitation",
    ],
    duration: "45 – 60 minutes per session",
    procedure:
      "Initial functional assessment followed by a customized rehabilitation program including manual therapy, exercise therapy, electrotherapy, and home exercise programs. Progress is tracked through regular reassessments.",
    benefits: [
      "Post-surgical rehabilitation",
      "Sports injury recovery",
      "Chronic pain management",
      "Balance and gait training",
      "Ergonomic counseling",
    ],
    equipment: [
      "Ultrasound therapy unit",
      "TENS machine",
      "Traction unit",
      "Exercise equipment",
      "Hydrotherapy pool",
    ],
    doctorId: "dr-3",
  },
  {
    id: "svc-12",
    name: "Eye Care",
    slug: "eye-care",
    icon: "👁️",
    shortDescription:
      "Comprehensive ophthalmology services including vision correction, cataract surgery, and retinal care.",
    description:
      "Our Eye Care department provides complete ophthalmic services from routine eye exams and prescription glasses to advanced surgical procedures including cataract surgery, LASIK, glaucoma management, and retinal treatments.",
    symptoms: [
      "Blurred or declining vision",
      "Eye pain or redness",
      "Floaters or flashes",
      "Dry eyes",
      "Night vision problems",
      "Eye strain from screens",
    ],
    duration: "20 – 40 minutes consultation",
    procedure:
      "Comprehensive eye examination including visual acuity, slit-lamp examination, fundoscopy, and intraocular pressure measurement. Advanced diagnostics include OCT scanning and visual field testing.",
    benefits: [
      "Advanced cataract surgery",
      "Glaucoma screening and treatment",
      "Diabetic retinopathy management",
      "Digital eye strain solutions",
      "Pediatric ophthalmology",
    ],
    equipment: [
      "Slit lamp",
      "Auto refractometer",
      "OCT scanner",
      "Visual field analyzer",
      "Phacoemulsification system",
    ],
    doctorId: "dr-1",
  },
  {
    id: "svc-13",
    name: "Radiology",
    slug: "radiology",
    icon: "📡",
    shortDescription:
      "Advanced diagnostic imaging including digital X-ray, ultrasound, CT scan, and MRI.",
    description:
      "Our Radiology department is equipped with the latest digital imaging technology for precise, fast, and comfortable diagnostic studies. Our experienced radiologists provide detailed reports that help your treating doctor make informed decisions.",
    symptoms: [
      "Diagnostic imaging referral",
      "Follow-up scan requirements",
      "Screening studies",
      "Injury assessment",
      "Pre-surgical planning",
      "Monitoring treatment progress",
    ],
    duration: "15 – 60 minutes depending on study",
    procedure:
      "All imaging studies are performed by trained technologists and reported by specialist radiologists. Digital reports are available within hours and are shared electronically with your treating physician.",
    benefits: [
      "Digital X-ray with low radiation",
      "High-resolution ultrasound",
      "128-slice CT scanner",
      "1.5T MRI scanner",
      "Same-day reporting",
    ],
    equipment: [
      "Digital X-ray",
      "4D ultrasound",
      "128-slice CT scanner",
      "1.5 Tesla MRI",
      "Mammography unit",
    ],
    doctorId: "dr-1",
  },
  {
    id: "svc-14",
    name: "Laboratory",
    slug: "laboratory",
    icon: "🔬",
    shortDescription:
      "Fully automated diagnostic laboratory with NABL-quality testing and rapid reporting.",
    description:
      "Our in-house diagnostic laboratory offers a comprehensive range of clinical tests including hematology, biochemistry, microbiology, histopathology, and molecular diagnostics. Fully automated analyzers ensure accuracy and rapid turnaround times.",
    symptoms: [
      "Blood test requirements",
      "Health screening",
      "Infection markers",
      "Hormone levels",
      "Allergy testing",
      "Genetic screening",
    ],
    duration: "5 – 15 minutes for sample collection",
    procedure:
      "Comfortable sample collection in dedicated phlebotomy rooms. Samples are processed on fully automated analyzers with quality controls. Reports are available online within 4-24 hours depending on the test.",
    benefits: [
      "Fully automated analyzers",
      "NABL-equivalent quality standards",
      "Online report access",
      "Home sample collection",
      "Rapid turnaround times",
    ],
    equipment: [
      "Automated hematology analyzer",
      "Clinical chemistry autoanalyzer",
      "Immunoassay analyzer",
      "Blood gas analyzer",
      "Coagulation analyzer",
    ],
    doctorId: "dr-1",
  },
  {
    id: "svc-15",
    name: "Vaccination",
    slug: "vaccination",
    icon: "💊",
    shortDescription:
      "Complete immunization services for children, adults, and travelers with WHO-recommended vaccines.",
    description:
      "Our Vaccination clinic provides a full range of immunizations following national and international guidelines. From childhood vaccination schedules to adult boosters and travel vaccines, we ensure you and your family stay protected.",
    symptoms: [
      "Childhood immunization schedule",
      "Adult booster doses",
      "Travel vaccination needs",
      "Flu season protection",
      "HPV vaccination",
      "Pregnancy-related vaccines",
    ],
    duration: "10 – 20 minutes per visit",
    procedure:
      "Pre-vaccination assessment, vaccine administration by trained nurses, 15-minute post-vaccination observation, and digital vaccination record maintenance. Reminders for upcoming doses are sent automatically.",
    benefits: [
      "Complete vaccination schedule tracking",
      "Digital immunization records",
      "Travel vaccine advisory",
      "Flu vaccination drives",
      "Automatic dose reminders",
    ],
    equipment: [
      "Vaccine refrigerator with temperature monitoring",
      "Auto-disable syringes",
      "Emergency anaphylaxis kit",
    ],
    doctorId: "dr-4",
  },
  {
    id: "svc-16",
    name: "Health Checkups",
    slug: "health-checkups",
    icon: "📋",
    shortDescription:
      "Comprehensive preventive health screening packages tailored for every age group and lifestyle.",
    description:
      "Our preventive health checkup programs are designed to detect potential health issues early, when they are most treatable. We offer customized packages for different age groups, genders, and risk profiles, ensuring you get the right tests at the right time.",
    symptoms: [
      "Annual health screening",
      "Corporate health checks",
      "Pre-employment medicals",
      "Lifestyle risk assessment",
      "Age-specific screening",
      "Family health planning",
    ],
    duration: "2 – 4 hours for complete checkup",
    procedure:
      "Single-visit comprehensive health assessment including clinical examination, blood tests, imaging studies, cardiac evaluation, and specialist consultations. Detailed health report with personalized recommendations is provided within 48 hours.",
    benefits: [
      "Single-visit comprehensive assessment",
      "Personalized health report",
      "Risk factor identification",
      "Early disease detection",
      "Follow-up action plan",
    ],
    equipment: [
      "All in-house laboratory and imaging equipment",
      "Treadmill test",
      "Lung function test",
      "Body composition analyzer",
    ],
    doctorId: "dr-1",
  },
];
