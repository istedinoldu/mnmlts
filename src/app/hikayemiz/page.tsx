import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StorySection } from "@/components/sections/StorySection";
import { PageHeader } from "@/components/sections/PageHeader";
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
    <div className="min-h-dvh bg-background text-foreground">
      <Navbar />
      <JsonLd
        breadcrumbs={[
          { name: "Anasayfa", url: "/" },
          { name: "Hikayemiz", url: "/hikayemiz" },
        ]}
        pageType="AboutPage"
      />
      <main id="main-content">
        <PageHeader
          title="Hikayemiz"
          breadcrumbs={[
            { name: "Anasayfa", href: "/" },
            { name: "Hikayemiz", href: "/hikayemiz" },
          ]}
        />
        <StorySection />
      </main>
      <Footer />
    </div>
  );
}