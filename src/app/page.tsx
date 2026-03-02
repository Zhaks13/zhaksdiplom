import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import FounderSection from "@/components/FounderSection";
import PhilosophySection from "@/components/PhilosophySection";
import ProductsSection from "@/components/ProductsSection";
import ProcessSection from "@/components/ProcessSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      {/* Основной контент / Main Content */}
      <main className="flex-1 flex flex-col w-full bg-background transition-colors duration-500 pt-20">
        <HeroSection />
        <FounderSection />
        <PhilosophySection />
        <ProductsSection />
        <ProcessSection />
        <FAQSection />
      </main>

      <Footer />
    </div>
  );
}
