import Link from "next/link";
import Image from "next/image";
import { Star, Users, Briefcase, Fuel, Settings2 } from "lucide-react";
import type { Vehicle } from "@/types";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

interface VehicleCardProps {
  vehicle: Vehicle;
  days?: number;
  showUrgency?: boolean;
  searchParams?: string;
}

export function VehicleCard({
  vehicle,
  days = 1,
  showUrgency = false,
  searchParams = "",
}: VehicleCardProps) {
  const total = vehicle.pricePerDay * days;
  const bookHref = searchParams
    ? `/cars/${vehicle.slug}?${searchParams}`
    : `/cars/${vehicle.slug}`;

  return (
    <Card className="group overflow-hidden transition-shadow hover:shadow-soft">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={vehicle.images[0]}
          alt={vehicle.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <Badge
          className="absolute left-3 top-3 capitalize"
          variant="outline"
        >
          {vehicle.category}
        </Badge>
        {showUrgency && vehicle.urgency && (
          <Badge variant="warning" className="absolute right-3 top-3">
            Only {vehicle.urgency} left at this price
          </Badge>
        )}
      </div>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold text-navy">{vehicle.name}</h3>
            <div className="mt-1 flex items-center gap-1">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />
              <span className="text-sm font-medium">{vehicle.rating}</span>
              <span className="text-sm text-slate-400">
                ({vehicle.reviewCount} reviews)
              </span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-navy">
              {formatCurrency(vehicle.pricePerDay)}
            </p>
            <p className="text-xs text-slate-400">per day</p>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" aria-hidden />
            {vehicle.seats} seats
          </span>
          <span className="flex items-center gap-1">
            <Briefcase className="h-3.5 w-3.5" aria-hidden />
            {vehicle.bags} bags
          </span>
          <span className="flex items-center gap-1 capitalize">
            <Settings2 className="h-3.5 w-3.5" aria-hidden />
            {vehicle.transmission}
          </span>
          <span className="flex items-center gap-1 capitalize">
            <Fuel className="h-3.5 w-3.5" aria-hidden />
            {vehicle.fuel}
          </span>
        </div>

        {days > 1 && (
          <p className="mt-3 text-sm text-slate-600">
            Total: <span className="font-bold text-navy">{formatCurrency(total)}</span> for {days} days
          </p>
        )}

        <div className="mt-4 flex gap-2">
          <Button variant="outline" size="sm" className="flex-1" asChild>
            <Link href={bookHref}>View details</Link>
          </Button>
          <Button size="sm" className="flex-1" asChild>
            <Link href={`/book?vehicle=${vehicle.slug}${searchParams ? `&${searchParams}` : ""}`}>
              Book
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export function VehicleCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <div className="aspect-[16/10] animate-pulse bg-slate-100" />
      <CardContent className="space-y-3 p-5">
        <div className="h-5 w-2/3 animate-pulse rounded bg-slate-100" />
        <div className="h-4 w-1/3 animate-pulse rounded bg-slate-100" />
        <div className="flex gap-2">
          <div className="h-4 w-16 animate-pulse rounded bg-slate-100" />
          <div className="h-4 w-16 animate-pulse rounded bg-slate-100" />
        </div>
        <div className="flex gap-2 pt-2">
          <div className="h-9 flex-1 animate-pulse rounded-xl bg-slate-100" />
          <div className="h-9 flex-1 animate-pulse rounded-xl bg-slate-100" />
        </div>
      </CardContent>
    </Card>
  );
}
