import { AnimationProvider } from "@/components/AnimationProvider";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ApproachSection } from "@/components/ApproachSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { InteractiveModals } from "@/components/InteractiveModals";

export default function Home() {
  return (
    <AnimationProvider>
      <div className="relative min-h-screen w-full overflow-x-clip">
        <Navbar />
        <main>
          <HeroSection />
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
