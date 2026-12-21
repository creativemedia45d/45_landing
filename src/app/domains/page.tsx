import type { Metadata } from "next";
import { AnimationProvider } from "@/components/AnimationProvider";
import { Navbar } from "@/components/Navbar";
import { DomainSection } from "@/components/DomainSection";
import { IntersectionSection } from "@/components/IntersectionSection";
import { Footer } from "@/components/Footer";
import { InteractiveModals } from "@/components/InteractiveModals";

export const metadata: Metadata = {
  title: "Domains — 45° Studio",
  description:
    "Creative media production and custom technology solutions, and where the two meet at 45°.",
};

export default function DomainsPage() {
  return (
    <AnimationProvider>
      <div className="relative min-h-screen w-full overflow-x-clip">
        <Navbar />
        <main className="pt-20">
          <DomainSection />
          <IntersectionSection />
        </main>
        <Footer />
        <InteractiveModals />
      </div>
    </AnimationProvider>
  );
}
