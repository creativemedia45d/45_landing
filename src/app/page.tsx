import { AnimationProvider } from "@/components/AnimationProvider";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ServicesOverview, AudienceSection, WhyChooseSection } from "@/components/HomeSections";
import { ApproachSection } from "@/components/ApproachSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { InteractiveModals } from "@/components/InteractiveModals";
import { FaqJsonLd } from "@/components/StructuredData";

export default function Home() {
  return (
    <AnimationProvider>
      <FaqJsonLd />
      <div className="relative min-h-screen w-full overflow-x-clip">
        <Navbar />
        <main className="pt-20">
          {/* Each section has one job: positioning → offer → fit → difference → process → answers → enquiry */}
          <HeroSection />
          <ServicesOverview />
          <AudienceSection />
          <WhyChooseSection />
          <ApproachSection />
          <FaqSection />
          <ContactSection />
        </main>
        <Footer />
        <InteractiveModals />
      </div>
    </AnimationProvider>
  );
}
