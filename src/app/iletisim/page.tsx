import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ContactForm } from "@/components/sections/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";
import Link from "next/link";

export const metadata: Metadata = {
  title: "İletişim | minimelts",
  description:
    "minimelts ile iletişime geçin. Ankara Ümitköy adresimiz, telefon numaralarımız ve e-posta ile bize ulaşabilirsiniz. Franchise başvurularınız için de buradayız.",
  openGraph: {
    title: "İletişim | minimelts",
    description:
      "minimelts ile iletişime geçin. Ankara Ümitköy adresimiz, telefon numaralarımız ve e-posta ile bize ulaşabilirsiniz. Franchise başvurularınız için de buradayız.",
    type: "website",
    url: "/iletisim",
  },
  alternates: { canonical: "/iletisim" },
};

export default function IletisimPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <JsonLd
        breadcrumbs={[
          { name: "Anasayfa", url: "/" },
          { name: "İletişim", url: "/iletisim" },
        ]}
        pageType="ContactPage"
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
              <span className="text-white">İletişim</span>
            </nav>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-3">
              İletişim
            </h1>
          </div>
        </section>

        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}