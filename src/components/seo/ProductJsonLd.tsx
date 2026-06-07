import { PRODUCT, PRODUCT_IMAGE } from "@/lib/constants";

export function ProductJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: PRODUCT.name,
    description: PRODUCT.description,
    image: `https://roxlab.home${PRODUCT_IMAGE}`,
    brand: {
      "@type": "Brand",
      name: "RoxLab",
    },
    category: "Vietnamese Smart Speaker",
    offers: {
      "@type": "Offer",
      price: PRODUCT.price,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: "https://roxlab.home/#pricing",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: "1247",
    },
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Vietnamese Voice Assistant",
        value: "Native support with multiple voice personalities",
      },
      {
        "@type": "PropertyValue",
        name: "English Voice Assistant",
        value: "Full English support with bilingual conversations",
      },
      {
        "@type": "PropertyValue",
        name: "Smart Home Control",
        value: "Matter, Thread, Apple Home, Google Home",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
