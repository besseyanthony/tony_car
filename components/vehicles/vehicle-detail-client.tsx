"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, useSearchParams } from "next/navigation";
import {
  Star,
  Users,
  Briefcase,
  Fuel,
  Settings2,
  Check,
  X,
} from "lucide-react";
import { getVehicleBySlug, getRelatedVehicles } from "@/lib/data/vehicles";
import { calculatePrice, calculateRentalDays, EXTRA_PRICES } from "@/lib/utils/pricing";
import { parseSearchParams } from "@/lib/utils/search";
import { formatCurrency } from "@/lib/utils";
import { VehicleCard } from "@/components/vehicles/vehicle-card";
import { PriceBreakdown } from "@/components/booking/price-breakdown";
import { StickyMobileCTA } from "@/components/layout/sticky-mobile-cta";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
interface VehicleDetailClientProps {
  slug: string;
}

export function VehicleDetailClient({ slug }: VehicleDetailClientProps) {
  const vehicle = getVehicleBySlug(slug);
  const searchParams = useSearchParams();
  const params = parseSearchParams(searchParams);
  const queryString = searchParams.toString();

  const [selectedImage, setSelectedImage] = useState(0);
  const [extras, setExtras] = useState({
    gps: false,
    childSeat: false,
    additionalDriver: false,
  });

  if (!vehicle) notFound();

  const days = calculateRentalDays(
    params.pickupDate || new Date().toISOString().split("T")[0],
    params.returnDate ||
      new Date(Date.now() + 3 * 86400000).toISOString().split("T")[0]
  );

  const breakdown = calculatePrice({
    pricePerDay: vehicle.pricePerDay,
    pickupDate: params.pickupDate || new Date().toISOString().split("T")[0],
    returnDate:
      params.returnDate ||
      new Date(Date.now() + 3 * 86400000).toISOString().split("T")[0],
    extras,
  });

  const related = getRelatedVehicles(vehicle);
  const bookHref = `/book?vehicle=${vehicle.slug}${queryString ? `&${queryString}` : ""}`;

  return (
    <main id="main-content" className="pb-24 lg:pb-12">
      <div className="mx-auto max-w-container px-4 py-8 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
              <Image
                src={vehicle.images[selectedImage]}
                alt={vehicle.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
            </div>
            {vehicle.images.length > 1 && (
              <div className="mt-4 flex gap-3">
                {vehicle.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative h-20 w-28 overflow-hidden rounded-xl border-2 ${
                      i === selectedImage ? "border-accent" : "border-transparent"
                    }`}
                    aria-label={`View image ${i + 1}`}
                  >
                    <Image src={img} alt="" fill className="object-cover" sizes="112px" />
                  </button>
                ))}
              </div>
            )}

            <div className="mt-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <Badge className="mb-2 capitalize">{vehicle.category}</Badge>
                  <h1 className="text-3xl font-bold text-navy">{vehicle.name}</h1>
                  <div className="mt-2 flex items-center gap-1">
                    <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                    <span className="font-medium">{vehicle.rating}</span>
                    <span className="text-slate-400">
                      ({vehicle.reviewCount} reviews)
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-navy">
                    {formatCurrency(vehicle.pricePerDay)}
                  </p>
                  <p className="text-sm text-slate-400">per day</p>
                </div>
              </div>

              <p className="mt-6 text-slate-600">{vehicle.description}</p>

              <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-600">
                <span className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-accent" /> {vehicle.seats} seats
                </span>
                <span className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-accent" /> {vehicle.bags} bags
                </span>
                <span className="flex items-center gap-2 capitalize">
                  <Settings2 className="h-4 w-4 text-accent" /> {vehicle.transmission}
                </span>
                <span className="flex items-center gap-2 capitalize">
                  <Fuel className="h-4 w-4 text-accent" /> {vehicle.fuel}
                </span>
              </div>

              <div className="mt-8">
                <h2 className="text-xl font-bold text-navy">Features</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {vehicle.features.map((f) => (
                    <Badge key={f} variant="outline">
                      {f}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <div>
                  <h2 className="text-xl font-bold text-navy">Included</h2>
                  <ul className="mt-4 space-y-2">
                    {vehicle.included.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                        <Check className="h-4 w-4 text-emerald-500" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-navy">Not Included</h2>
                  <ul className="mt-4 space-y-2">
                    {vehicle.excluded.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-slate-600">
                        <X className="h-4 w-4 text-slate-400" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 lg:hidden">
                <h2 className="text-xl font-bold text-navy">Add Extras</h2>
                <div className="mt-4 space-y-3">
                  {(
                    [
                      ["gps", "GPS Navigation", EXTRA_PRICES.gps],
                      ["childSeat", "Child Seat", EXTRA_PRICES.childSeat],
                      ["additionalDriver", "Additional Driver", EXTRA_PRICES.additionalDriver],
                    ] as const
                  ).map(([key, label, price]) => (
                    <label key={key} className="flex items-center justify-between rounded-xl border border-slate-100 p-4">
                      <div className="flex items-center gap-3">
                        <Checkbox
                          checked={extras[key]}
                          onCheckedChange={(checked) =>
                            setExtras((e) => ({ ...e, [key]: !!checked }))
                          }
                        />
                        <span className="text-sm font-medium">{label}</span>
                      </div>
                      <span className="text-sm text-slate-500">
                        {formatCurrency(price)}/day
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
              <h2 className="text-lg font-bold text-navy">Price Calculator</h2>
              <p className="text-sm text-slate-500">{days} day rental</p>

              <div className="space-y-3">
                {(
                  [
                    ["gps", "GPS Navigation", EXTRA_PRICES.gps],
                    ["childSeat", "Child Seat", EXTRA_PRICES.childSeat],
                    ["additionalDriver", "Additional Driver", EXTRA_PRICES.additionalDriver],
                  ] as const
                ).map(([key, label, price]) => (
                  <label key={key} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        checked={extras[key]}
                        onCheckedChange={(checked) =>
                          setExtras((e) => ({ ...e, [key]: !!checked }))
                        }
                      />
                      {label}
                    </div>
                    <span className="text-slate-500">{formatCurrency(price)}/day</span>
                  </label>
                ))}
              </div>

              <PriceBreakdown breakdown={breakdown} compact />
              <Button size="lg" className="w-full" asChild>
                <Link href={bookHref}>Book This Car</Link>
              </Button>
              <p className="text-center text-xs text-slate-400">
                Free cancellation · No hidden fees
              </p>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-navy">Similar Vehicles</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((v) => (
                <VehicleCard key={v.id} vehicle={v} days={days} searchParams={queryString} />
              ))}
            </div>
          </section>
        )}
      </div>

      <StickyMobileCTA label="Book This Car" href={bookHref} price={breakdown.total} />
    </main>
  );
}
