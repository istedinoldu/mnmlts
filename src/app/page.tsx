import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { FlavorGrid } from "@/components/sections/FlavorGrid";
import { TechSection } from "@/components/sections/TechSection";
import { ServisGrid } from "@/components/sections/ServisGrid";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <TechSection />
        <FlavorGrid />
        <ServisGrid />
      </main>
      <Footer />
    </div>
  );
}
