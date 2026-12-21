import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { AnimationProvider } from "@/components/AnimationProvider";
import { Navbar } from "@/components/Navbar";
import { AboutSection } from "@/components/AboutSection";
import { Footer } from "@/components/Footer";
import { InteractiveModals } from "@/components/InteractiveModals";

export const metadata: Metadata = pageMetadata(
  "/about",
  "About 45° — Creative Media & Technology Studio",
  "Who 45° is and how our creative media and technology teams work together on films, websites and software."
);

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
