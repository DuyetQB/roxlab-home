import { CartDrawer } from "@/components/layout/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AudioQualitySection } from "@/components/sections/AudioQualitySection";
import { BeautifulVoicesSection } from "@/components/sections/BeautifulVoicesSection";
import { BilingualAISection } from "@/components/sections/BilingualAISection";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { EverydayExperiencesSection } from "@/components/sections/EverydayExperiencesSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PremiumDesignSection } from "@/components/sections/PremiumDesignSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { ProductShowcaseSection } from "@/components/sections/ProductShowcaseSection";
import { SmartHomeSection } from "@/components/sections/SmartHomeSection";
import { SpecificationsSection } from "@/components/sections/SpecificationsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { VietnameseFamiliesSection } from "@/components/sections/VietnameseFamiliesSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <PremiumDesignSection />
        <AudioQualitySection />
        <BeautifulVoicesSection />
        <BilingualAISection />
        <SmartHomeSection />
        <VietnameseFamiliesSection />
        <EverydayExperiencesSection />
        <ProductShowcaseSection />
        <ComparisonSection />
        <SpecificationsSection />
        <TestimonialsSection />
        <PricingSection />
        <FAQSection />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
