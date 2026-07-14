export interface Testimonial {
  id: string;
  name: string;
  age: number;
  department: string;
  rating: number;
  review: string;
  date: string;
  verified: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: "t-1",
    name: "Ananya Krishnan",
    age: 34,
    department: "Gynecology",
    rating: 5,
    review:
      "Dr. Sneha Reddy made my entire pregnancy journey stress-free. The prenatal care was exceptional, and the team was always available for my concerns. I felt truly cared for at every visit. Highly recommend Clinica for expectant mothers.",
    date: "2024-11-15",
    verified: true,
  },
  {
    id: "t-2",
    name: "Mohammed Farhan",
    age: 52,
    department: "Cardiology",
    rating: 5,
    review:
      "After my angioplasty with Dr. Arjun Kapoor, I feel like a new person. The cardiac rehabilitation program was thorough and well-structured. The nursing staff was incredibly supportive during my recovery. World-class cardiac care.",
    date: "2024-10-22",
    verified: true,
  },
  {
    id: "t-3",
    name: "Lakshmi Devi",
    age: 67,
    department: "Orthopedics",
    rating: 5,
    review:
      "My knee replacement surgery by Dr. Priya Nair gave me my life back. I can walk, climb stairs, and even do light gardening now. The physiotherapy team ensured a smooth recovery. I'm grateful to the entire orthopedic team.",
    date: "2024-09-18",
    verified: true,
  },
  {
    id: "t-4",
    name: "Rahul Mehra",
    age: 28,
    department: "Dermatology",
    rating: 4,
    review:
      "Dr. Meera Iyer's treatment for my chronic acne has been transformative. After years of struggling, my skin is finally clear. Her approach combines medication with lifestyle changes, which made all the difference.",
    date: "2024-12-01",
    verified: true,
  },
  {
    id: "t-5",
    name: "Preethi Sundar",
    age: 31,
    department: "Dental",
    rating: 5,
    review:
      "I was terrified of dentists until I visited Dr. Rajesh Menon. His gentle approach and modern equipment made my dental implant procedure completely painless. My smile has never looked better!",
    date: "2024-08-14",
    verified: true,
  },
  {
    id: "t-6",
    name: "Suresh Kumar",
    age: 45,
    department: "General Medicine",
    rating: 5,
    review:
      "Dr. Aisha Sharma diagnosed my thyroid condition when other doctors had missed it for years. Her thoroughness and genuine concern for patients is remarkable. The clinic's facilities are top-notch and very well maintained.",
    date: "2024-11-30",
    verified: true,
  },
  {
    id: "t-7",
    name: "Deepa Nambiar",
    age: 38,
    department: "Pediatrics",
    rating: 5,
    review:
      "Both my children have been under Dr. Vikram Patel's care since birth. He's not just a great doctor but a wonderful communicator with kids. The pediatric wing is colorful and welcoming — my kids actually look forward to their checkups!",
    date: "2024-10-05",
    verified: true,
  },
  {
    id: "t-8",
    name: "Arvind Rao",
    age: 55,
    department: "ENT",
    rating: 5,
    review:
      "Dr. Sanjay Verma's cochlear implant surgery restored my hearing after 10 years of progressive loss. The follow-up care and auditory rehabilitation have been outstanding. I can hear my grandchildren clearly now.",
    date: "2024-07-20",
    verified: true,
  },
];
