import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { BackToTop } from "@/components/layout/BackToTop";
import { AiAssistant } from "@/components/layout/AiAssistant";
import { Preloader } from "@/components/layout/Preloader";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Clinica — Premium Multi-Specialty Healthcare",
    template: "%s | Clinica",
  },
  description:
    "A premier multi-specialty healthcare center delivering world-class medical care with compassion, precision, and trust. Book your appointment today.",
  keywords: [
    "clinic",
    "healthcare",
    "multi-specialty",
    "hospital",
    "doctor",
    "appointment",
    "medical",
    "Hyderabad",
  ],
  authors: [{ name: "Clinica Healthcare" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://clinica.health",
    siteName: "Clinica",
    title: "Clinica — Premium Multi-Specialty Healthcare",
    description:
      "World-class medical care with compassion, precision, and trust.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Clinica Healthcare",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clinica — Premium Multi-Specialty Healthcare",
    description:
      "World-class medical care with compassion, precision, and trust.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "demo-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <Preloader />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ScrollProgress />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <BackToTop />
        <AiAssistant />
      </body>
    </html>
  );
}
