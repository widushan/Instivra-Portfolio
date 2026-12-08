import HeroSection from "@/components/HeroSection";
import BentoFeatures from "@/components/BentoFeatures";
import RolesSection from "@/components/RolesSection";
import CommunicationSection from "@/components/CommunicationSection";
import DashboardPreview from "@/components/DashboardPreview";
import PricingSection from "@/components/PricingSection";
import HowItWorks from "@/components/HowItWorks";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import CtaBanner from "@/components/CtaBanner";
import HomeJsonLd from "@/components/HomeJsonLd";

export default function HomePage() {
  return (
    <>
      <HomeJsonLd />
      <HeroSection />
      <BentoFeatures />
      <RolesSection />
      <CommunicationSection />
      <DashboardPreview />
      <PricingSection />
      <HowItWorks />
      <TestimonialsSection />
      <FaqSection />
      <CtaBanner />
    </>
  );
}
