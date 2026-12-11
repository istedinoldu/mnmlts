import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StorySection } from "@/components/sections/StorySection";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Hikayemiz | minimelts",
  description:
    "minimelts'in kuruluş hikâsesi, -197°C kriyojenik dondurma teknolojisi ve doğal, yapay koruyucu içermeyen lezzet anlayışı. Her boncukta yeni bir deneyim.",
  openGraph: {
    title: "Hikayemiz | minimelts",
    description:
      "minimelts'in kuruluş hikâsesi, -197°C kriyojenik dondurma teknolojisi ve doğal, yapay koruyucu içermeyen lezzet anlayışı. Her boncukta yeni bir deneyim.",
    type: "website",
    url: "/hikayemiz",
  },
  alternates: { canonical: "/hikayemiz" },
};

export default function HikayemizPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <JsonLd
        breadcrumbs={[
          { name: "Anasayfa", url: "/" },
          { name: "Hikayemiz", url: "/hikayemiz" },
        ]}
        pageType="AboutPage"
      />
      <main>
        <section className="py-12 px-6 relative overflow-hidden bg-gradient-to-b from-brand-mini-600 via-brand-mini-700 to-brand-melts-700 text-white">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-brand-mini-400 blob-shape opacity-20 blur-[100px]" />
            <div className="absolute bottom-[-10%] right-[-5%] w-[700px] h-[700px] bg-brand-melts-500 blob-shape-2 opacity-20 blur-[120px]" />
          </div>
          <div className="relative z-10 max-w-7xl mx-auto text-center">
            <nav className="flex items-center gap-2 justify-center text-sm text-white/90 mb-4">
              <Link href="/" className="hover:text-brand-mini-200">
                Anasayfa
              </Link>
              <span>/</span>
              <span className="text-white">Hikayemiz</span>
            </nav>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
              Hikayemiz
            </h1>
          </div>
        </section>

        <StorySection />
      </main>
      <Footer />
    </div>
  );
}