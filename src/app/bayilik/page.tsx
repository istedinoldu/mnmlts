import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BayilikSection } from "@/components/sections/BayilikSection";
import { PageHeader } from "@/components/sections/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Dünyada / Franchise Bayilik | minimelts",
  description:
    "minimelts franchise bayilik modelloğumu ile birlikte çalışın. Ankara ve Türkiye genelinde doyurucu, lezzetli ve yapay koruyucu içermeyen kriyojenik dondurma satış noktası açın.",
  openGraph: {
    title: "Dünyada / Franchise Bayilik | minimelts",
    description:
      "minimelts franchise bayilik modelloğumu ile birlikte çalışın. Ankara ve Türkiye genelinde doyurucu, lezzetli ve yapay koruyucu içermeyen kriyojenik dondurma satış noktası açın.",
    type: "website",
    url: "/bayilik",
  },
  alternates: { canonical: "/bayilik" },
};

export default function BayilikPage() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Navbar />
      <JsonLd
        breadcrumbs={[
          { name: "Anasayfa", url: "/" },
          { name: "Dünyada / Bayilik", url: "/bayilik" },
        ]}
        pageType="AboutPage"
      />
      <main id="main-content">
        <PageHeader
          title="Dünyada / Franchise Bayilik"
          breadcrumbs={[
            { name: "Anasayfa", href: "/" },
            { name: "Dünyada / Bayilik", href: "/bayilik" },
          ]}
        />
        <BayilikSection />
      </main>
      <Footer />
    </div>
  );
}