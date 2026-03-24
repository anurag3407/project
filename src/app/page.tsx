import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorks from "@/components/HowItWorks";
import DashboardPreview from "@/components/DashboardPreview";
import Footer from "@/components/Footer";
import GlassCursor from "@/components/GlassCursor";

export default function Home() {
  return (
    <>
      {/* Glassmorphic Cursor */}
      <GlassCursor />

      {/* Mesh Gradient Background */}
      <div className="mesh-gradient" />

      {/* Grid Pattern Overlay */}
      <div className="fixed inset-0 grid-pattern pointer-events-none z-0 opacity-50" />

      {/* Main Content */}
      <main className="relative z-10">
        <Navbar />
        <Hero />
        <FeaturesSection />
        <HowItWorks />
        <DashboardPreview />
      </main>

      <Footer />
    </>
  );
}
