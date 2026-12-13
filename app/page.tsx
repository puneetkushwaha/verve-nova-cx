import { HeroSection } from "@/components/sections/hero-section";
import { AboutStrip } from "@/components/sections/about-strip";
import { SelectedWork } from "@/components/sections/selected-work";
import { CapabilitiesSection } from "@/components/sections/capabilities-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { OperationsAndFaq } from "@/components/sections/faq-and-stack";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutStrip />
      <SelectedWork limit={3} />
      <CapabilitiesSection />
      <PricingSection />
      <OperationsAndFaq />
    </>
  );
}
