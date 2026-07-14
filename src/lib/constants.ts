export const CLINIC_NAME = "Clinica";
export const CLINIC_TAGLINE = "Your Health, Our Priority";
export const CLINIC_DESCRIPTION =
  "A premier multi-specialty healthcare center delivering world-class medical care with compassion, precision, and trust.";

export const CONTACT = {
  phone: "+91-98765-43210",
  emergency: "+91-98765-43211",
  whatsapp: "+919876543210",
  email: "care@clinica.health",
  address: "123 Healthcare Avenue, Banjara Hills, Hyderabad, Telangana 500034",
  mapUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.0!2d78.45!3d17.42!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDI1JzEyLjAiTiA3OMKwMjcnMDAuMCJF!5e0!3m2!1sen!2sin!4v1",
  coordinates: { lat: 17.42, lng: 78.45 },
} as const;

export const WORKING_HOURS = [
  { day: "Monday – Friday", hours: "8:00 AM – 9:00 PM" },
  { day: "Saturday", hours: "8:00 AM – 6:00 PM" },
  { day: "Sunday", hours: "9:00 AM – 2:00 PM" },
  { day: "Emergency", hours: "24 / 7" },
] as const;

export const SOCIAL_LINKS = {
  facebook: "https://facebook.com/clinica",
  instagram: "https://instagram.com/clinica",
  twitter: "https://twitter.com/clinica",
  youtube: "https://youtube.com/clinica",
  linkedin: "https://linkedin.com/company/clinica",
} as const;

export const STATS = [
  { label: "Years of Experience", value: 15, suffix: "+" },
  { label: "Patients Served", value: 50000, suffix: "+" },
  { label: "Expert Doctors", value: 25, suffix: "+" },
  { label: "Patient Rating", value: 4.9, suffix: "★" },
  { label: "Emergency Support", value: 24, suffix: "/7" },
  { label: "Insurance Partners", value: 30, suffix: "+" },
] as const;
