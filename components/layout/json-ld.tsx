import { brand } from "@/lib/brand";

export function LocalBusinessJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    name: brand.name,
    description: brand.tagline,
    telephone: brand.phone,
    email: brand.email,
    url: brand.website,
    priceRange: "$$",
    openingHours: "Mo-Su 00:00-24:00",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: 4.8,
      reviewCount: 12000,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
