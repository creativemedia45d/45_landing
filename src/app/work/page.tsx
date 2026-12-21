import type { Metadata } from "next";
import { AnimationProvider } from "@/components/AnimationProvider";
import { Navbar } from "@/components/Navbar";
import { SelectedWorkSection } from "@/components/SelectedWorkSection";
import { Footer } from "@/components/Footer";
import { InteractiveModals } from "@/components/InteractiveModals";

export const metadata: Metadata = {
  title: "Selected Work — 45° Studio",
  description: "A selection of 45° projects across creative media and technology.",
};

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
