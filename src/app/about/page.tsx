import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { AnimationProvider } from "@/components/AnimationProvider";
import { Navbar } from "@/components/Navbar";
import { AboutSection } from "@/components/AboutSection";
import { AboutDetails } from "@/components/AboutDetails";
import { Footer } from "@/components/Footer";
import { InteractiveModals } from "@/components/InteractiveModals";

export const metadata: Metadata = pageMetadata(
  "/about",
  "About 45° — Creative Media & Technology Company",
  "The story, philosophy, values and working approach of 45°, a collaborative creative media and technology company operating across locations."
);

export default function AboutPage() {
  return (
    <AnimationProvider>
      <div className="relative min-h-screen w-full overflow-x-clip">
        <Navbar />
        <main className="pt-20">
          <AboutSection />
          <AboutDetails />
        </main>
        <Footer />
        <InteractiveModals />
      </div>
    </AnimationProvider>
  );
}
