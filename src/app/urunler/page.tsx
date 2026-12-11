import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FlavorGrid } from "@/components/sections/FlavorGrid";
import { ServisGrid } from "@/components/sections/ServisGrid";
import { TechSection } from "@/components/sections/TechSection";
import { JsonLd } from "@/components/seo/JsonLd";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ürünler ve Tatlar | minimelts",
  description:
    "minimelts'in tüm lezzet çeşitleri ve servis seçeneklerini keşfedin. 11 farklı rengarenk tat, -197°C kriyojenik teknoloji ile üretilen, yapay koruyucu içermeyen dondurma deneyimi.",
  openGraph: {
    title: "Ürünler ve Tatlar | minimelts",
    description:
      "minimelts'in tüm lezzet çeşitleri ve servis seçeneklerini keşfedin. 11 farklı rengarenk tat, -197°C kriyojenik teknoloji ile üretilen, yapay koruyucu içermeyen dondurma deneyimi.",
    type: "website",
    url: "/urunler",
  },
  alternates: { canonical: "/urunler" },
};

export default function UrunlerPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <JsonLd
        breadcrumbs={[
          { name: "Anasayfa", url: "/" },
          { name: "Ürünler", url: "/urunler" },
        ]}
        pageType="ProductPage"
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
              <span className="text-white">Ürünler</span>
            </nav>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
              Ürünler ve Tatlar
            </h1>
            <p className="text-lg text-brand-mini-100 max-w-2xl mx-auto mb-8">
              minimelts'in tüm lezzet çeşitleri ve servis seçenekleri keşfedin.
              Her boncukta yeni bir deneyim sizi bekliyor.
            </p>
          </div>
        </section>

        <TechSection />
        <FlavorGrid />
        <ServisGrid />
      </main>
      <Footer />
    </div>
  );
}