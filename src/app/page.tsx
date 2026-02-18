import Navbar from "@/components/layout/Navbar";
import CapsuleScrollSequence from "@/components/CapsuleScrollSequence";
import WelcomeSection from "@/components/sections/WelcomeSection";
import IngredientsSection from "@/components/sections/IngredientsSection";
import AgendaSection from "@/components/sections/AgendaSection";
import MemorySection from "@/components/sections/MemorySection";

/* ===========================
   Capsule — Landing Page
   =========================== */
export default function Home() {
  return (
    <main>
      <Navbar />
      <CapsuleScrollSequence />



      {/* Welcome Message */}
      <WelcomeSection />

      {/* Ingredients */}
      <IngredientsSection />

      {/* Agenda */}
      <AgendaSection />

      {/* Memory */}
      <MemorySection />

      {/* Minimal Footer */}
      <footer className="py-16 text-center bg-[#D4D0CA]">
        <p className="text-xs tracking-[0.3em] uppercase text-black/25">
          © 2026 Capsule. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
