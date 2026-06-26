import { ConsequencesSection } from "@/components/ConsequencesSection";
import { DiagnosisSection } from "@/components/DiagnosisSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PainSection } from "@/components/PainSection";
import { SolutionSection } from "@/components/SolutionSection";
import { TransformationSection } from "@/components/TransformationSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <PainSection />
        <ConsequencesSection />
        <SolutionSection />
        <TransformationSection />
        <DiagnosisSection />
      </main>
      <Footer />
    </>
  );
}
