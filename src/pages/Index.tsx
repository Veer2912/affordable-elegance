import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import PrinciplesSection from "@/components/PrinciplesSection";
import StrategiesSection from "@/components/StrategiesSection";
import BudgetSection from "@/components/BudgetSection";
import GallerySection from "@/components/GallerySection";
import GuideSection from "@/components/GuideSection";
import CTASection from "@/components/CTASection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <AboutSection />
      <PrinciplesSection />
      <StrategiesSection />
      <BudgetSection />
      <GallerySection />
      <GuideSection />
      <CTASection />
      <ContactSection />
    </div>
  );
};

export default Index;
