import type { Metadata } from "next";
import { AnimationProvider } from "@/components/AnimationProvider";
import { Navbar } from "@/components/Navbar";
import { AboutSection } from "@/components/AboutSection";
import { Footer } from "@/components/Footer";
import { InteractiveModals } from "@/components/InteractiveModals";

export const metadata: Metadata = {
  title: "About 45° — Studio",
  description:
    "45° combines studied decisions, deliberate execution, visual storytelling, and software engineering.",
};

export default function AboutPage() {
  return (
    <AnimationProvider>
      <div className="relative min-h-screen w-full overflow-x-clip">
        <Navbar />
        <main className="pt-20">
          <AboutSection />
        </main>
        <Footer />
        <InteractiveModals />
      </div>
    </AnimationProvider>
  );
}
