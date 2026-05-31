import Link from "next/link";
import { MapPin, Phone, Clock, Plane } from "lucide-react";
import type { Location } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface LocationCardProps {
  location: Location;
}

export function LocationCard({ location }: LocationCardProps) {
  const searchHref = `/search?pickup=${encodeURIComponent(location.name)}&dropoff=${encodeURIComponent(location.name)}`;

  return (
    <Card className="transition-shadow hover:shadow-soft">
      <CardContent className="p-6">
        <div className="mb-3 flex items-start justify-between">
          <Badge variant={location.type === "airport" ? "default" : "outline"}>
            {location.type === "airport" ? (
              <span className="flex items-center gap-1">
                <Plane className="h-3 w-3" aria-hidden />
                Airport
              </span>
            ) : (
              "City"
            )}
          </Badge>
        </div>
        <h3 className="text-lg font-bold text-navy">{location.name}</h3>
        <p className="mt-1 text-sm text-slate-500">{location.city}</p>
        <div className="mt-4 space-y-2 text-sm text-slate-600">
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
            {location.address}
          </p>
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-accent" aria-hidden />
            {location.hours}
          </p>
          <p className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-accent" aria-hidden />
            {location.phone}
          </p>
        </div>
        <Link
          href={searchHref}
          className="mt-4 inline-block text-sm font-semibold text-accent hover:underline"
        >
          Search cars at this location →
        </Link>
      </CardContent>
    </Card>
  );
}
