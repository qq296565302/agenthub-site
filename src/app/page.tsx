import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CoreFeatures from "@/components/CoreFeatures";
import Workflow from "@/components/Workflow";
import FeatureDetails from "@/components/FeatureDetails";
import TechArchitecture from "@/components/TechArchitecture";
import QuickStart from "@/components/QuickStart";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <CoreFeatures />
      <Workflow />
      <FeatureDetails />
      <TechArchitecture />
      <QuickStart />
      <FAQ />
      <Footer />
    </main>
  );
}
