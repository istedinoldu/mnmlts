"use client";

import { SITE } from "@/lib/site";

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface JsonLdProps {
  breadcrumbs?: BreadcrumbItem[];
  pageType?: "HomePage" | "AboutPage" | "ContactPage" | "ProductPage" | "FAQPage";
}

export function JsonLd({ breadcrumbs, pageType }: JsonLdProps) {
  const org = {
    "@type": "LocalBusiness",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    legalName: "minimelts Gıda",
    url: SITE.url,
    logo: `${SITE.url}${SITE.logo}`,
    image: `${SITE.url}${SITE.ogImage}`,
    telephone: SITE.contact.phone1,
    email: SITE.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Ümit Mah. 2483.cd",
      addressLocality: "Çankaya",
      addressRegion: "ANKARA",
      addressCountry: "TR",
    },
    priceRange: "₺",
    servesCuisine: "Dondurma",
    areaServed: {
      "@type": "City",
      name: "Ankara",
    },
    sameAs: Object.values(SITE.social),
  };

  const webSite = {
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.name,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE.url}/urunler?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  const crumbs = breadcrumbs ?? [];
  const breadcrumbList =
    crumbs.length > 0
      ? {
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((b, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: b.name,
            item: b.url.startsWith("http") ? b.url : `${SITE.url}${b.url}`,
          })),
        }
      : undefined;

  const graphs = [org, webSite, breadcrumbList].filter(Boolean);

  return (
    <>
      {graphs.map((graph, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
        />
      ))}
    </>
  );
}
