import Footer from "@/components/Footer";
import Hero from "@/components/Home/01-Hero";
import SpecsBar from "@/components/Home/02-SpecsBar";
import CoreEngine from "@/components/Home/03-CoreEngine";
import EndpointCoverage from "@/components/Home/04-EndpointCoverage";
import UsageExamples from "@/components/Home/05-UsageExamples";
import ComparisonSection from "@/components/Home/06-ComparisonSection";
import RuntimeCompatibility from "@/components/Home/07-RuntimeCompatibility";
import Sponsors from "@/components/Home/09-Sponsors";
import TechnicalFAQ from "@/components/Home/10-TechnicalFAQ";
import CTA from "@/components/Home/11-CTA";
import SafiSpotlight from "@/components/Home/12-SafiSpotlight";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/30 selection:text-foreground">
      <main className="relative overflow-hidden">
        <Hero />
        <SpecsBar />
        <CoreEngine />
        <EndpointCoverage />
        <UsageExamples />
        <ComparisonSection />
        <RuntimeCompatibility />
        <Sponsors />
        <TechnicalFAQ />
        <SafiSpotlight />
        <CTA />
      </main>

      <Footer />
    </div>
  );
}
