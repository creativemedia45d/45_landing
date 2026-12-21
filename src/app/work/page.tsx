import type { Metadata } from "next";
import { pageMetadata } from "@/lib/site";
import { AnimationProvider } from "@/components/AnimationProvider";
import { Navbar } from "@/components/Navbar";
import { SelectedWorkSection } from "@/components/SelectedWorkSection";
import { Footer } from "@/components/Footer";
import { InteractiveModals } from "@/components/InteractiveModals";

export const metadata: Metadata = pageMetadata(
  "/work",
  "Selected Work & Concept Projects — 45°",
  "Illustrative concept projects showing how 45° approaches brand films, websites and custom software."
);

export default function WorkPage() {
  return (
    <AnimationProvider>
      <div className="relative min-h-screen w-full overflow-x-clip">
        <Navbar />
        <main className="pt-20">
          <SelectedWorkSection />
        </main>
        <Footer />
        <InteractiveModals />
      </div>
    </AnimationProvider>
  );
}
