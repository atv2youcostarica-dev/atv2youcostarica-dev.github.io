import { site } from "@/config/site";
import type { AtvModel } from "@/lib/fleet/types";

/**
 * LocalBusiness structured data. Only confirmed facts: no street address, hours or ratings
 * until they are confirmed (and reviews exist). Add them here when available.
 */
export function LocalBusinessJsonLd({ locale, models }: { locale: string; models: AtvModel[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "@id": `${site.url}/#business`,
    name: site.name,
    url: `${site.url}/${locale}`,
    telephone: site.whatsapp.display,
    email: site.email,
    sameAs: [site.instagram.url],
    areaServed: { "@type": "Place", name: "Nosara, Guanacaste, Costa Rica" },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    priceRange: "$$",
    makesOffer: models
      .filter((m) => m.rates.confirmed)
      .map((m) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Product", name: `${m.brand} ${m.model}` },
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: m.rates.dailyRate,
          priceCurrency: "USD",
          unitCode: "DAY",
        },
      })),
  };

  return (
    <script
      type="application/ld+json"
      // Static, server-generated JSON; "<" escaped to prevent breaking out of the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
