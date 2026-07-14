import { Hero } from "@/components/home/Hero";
import { TrustIndicators } from "@/components/home/TrustIndicators";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FeaturedServices } from "@/components/home/FeaturedServices";
import { DoctorsPreview } from "@/components/home/DoctorsPreview";
import { PatientJourney } from "@/components/home/PatientJourney";
import { Testimonials } from "@/components/home/Testimonials";
import { HealthPackages } from "@/components/home/HealthPackages";
import { InsurancePartners } from "@/components/home/InsurancePartners";
import { Technology } from "@/components/home/Technology";
import { DigitalPortals } from "@/components/home/DigitalPortals";
import { EmergencyBanner } from "@/components/home/EmergencyBanner";
import { HealthArticles } from "@/components/home/HealthArticles";
import { FAQ } from "@/components/home/FAQ";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustIndicators />
      <AboutPreview />
      <FeaturedServices />
      <DigitalPortals />
      <DoctorsPreview />
      <PatientJourney />
      <Testimonials />
      <HealthPackages />
      <InsurancePartners />
      <Technology />
      <EmergencyBanner />
      <HealthArticles />
      <FAQ />
    </>
  );
}
