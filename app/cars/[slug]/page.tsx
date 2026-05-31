import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getVehicleBySlug, vehicles } from "@/lib/data/vehicles";
import { VehicleDetailClient } from "@/components/vehicles/vehicle-detail-client";

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  return vehicles.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const vehicle = getVehicleBySlug(params.slug);
  if (!vehicle) return { title: "Vehicle Not Found" };

  return {
    title: `Rent ${vehicle.name}`,
    description: vehicle.description,
    openGraph: {
      title: `Rent ${vehicle.name}`,
      description: vehicle.description,
      images: [vehicle.images[0]],
    },
  };
}

function VehicleJsonLd({ slug }: { slug: string }) {
  const vehicle = getVehicleBySlug(slug);
  if (!vehicle) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: vehicle.name,
    description: vehicle.description,
    image: vehicle.images[0],
    offers: {
      "@type": "Offer",
      price: vehicle.pricePerDay,
      priceCurrency: "USD",
      availability: vehicle.available
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: vehicle.rating,
      reviewCount: vehicle.reviewCount,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function VehicleDetailPage({ params }: Props) {
  const vehicle = getVehicleBySlug(params.slug);
  if (!vehicle) notFound();

  return (
    <>
      <VehicleJsonLd slug={params.slug} />
      <Suspense fallback={<div className="p-12 text-center">Loading...</div>}>
        <VehicleDetailClient slug={params.slug} />
      </Suspense>
    </>
  );
}
