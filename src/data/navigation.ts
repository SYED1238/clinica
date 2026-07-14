export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
  },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "General Medicine", href: "/services/general-medicine" },
      { label: "Dental Care", href: "/services/dental-care" },
      { label: "Orthopedics", href: "/services/orthopedics" },
      { label: "Pediatrics", href: "/services/pediatrics" },
      { label: "Gynecology", href: "/services/gynecology" },
      { label: "Cardiology", href: "/services/cardiology" },
      { label: "Dermatology", href: "/services/dermatology" },
      { label: "ENT", href: "/services/ent" },
      { label: "View All Services", href: "/services" },
    ],
  },
  { label: "Doctors", href: "/doctors" },
  {
    label: "Patients",
    href: "#",
    children: [
      { label: "Book Appointment", href: "/appointment" },
      { label: "Digital Portals (Demo)", href: "/digital-care" },
      { label: "Health Packages", href: "/health-packages" },
      { label: "Facilities", href: "/facilities" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = {
  departments: [
    { label: "General Medicine", href: "/services/general-medicine" },
    { label: "Cardiology", href: "/services/cardiology" },
    { label: "Orthopedics", href: "/services/orthopedics" },
    { label: "Pediatrics", href: "/services/pediatrics" },
    { label: "Gynecology", href: "/services/gynecology" },
    { label: "Dermatology", href: "/services/dermatology" },
    { label: "Dental Care", href: "/services/dental-care" },
    { label: "ENT", href: "/services/ent" },
  ],
  quickLinks: [
    { label: "Book Appointment", href: "/appointment" },
    { label: "Our Doctors", href: "/doctors" },
    { label: "Health Packages", href: "/health-packages" },
    { label: "Facilities", href: "/facilities" },
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Career", href: "/contact" },
    { label: "Emergency", href: "/emergency" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};
