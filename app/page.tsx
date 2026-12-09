import { Navbar } from "@/components/Navbar";
import { GeminiAtmosphere } from "@/components/GeminiAtmosphere";
import { HeroSection } from "@/components/HeroSection";
import { EnginePillars } from "@/components/EnginePillars";
import { DemoEmbedSection } from "@/components/DemoEmbedSection";
import { SplitShowcases } from "@/components/SplitShowcases";
import { SecurityBento } from "@/components/SecurityBento";
import { InstallAndMetrics } from "@/components/InstallAndMetrics";
import { ContactSection } from "@/components/ContactSection";
import { LaunchBanner } from "@/components/LaunchBanner";
import { Footer } from "@/components/Footer";
import { DownloadModal } from "@/components/DownloadModal";
import { ContactModal } from "@/components/ContactModal";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-transparent text-[#0B1120] dark:text-[#F8FAFC]">
      <GeminiAtmosphere />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <EnginePillars />
          <DemoEmbedSection />
          <SplitShowcases />
          <SecurityBento />
          <InstallAndMetrics />
          <ContactSection />
          <LaunchBanner />
        </main>
        <Footer />
      </div>
      <DownloadModal />
      <ContactModal />
    </div>
  );
}
