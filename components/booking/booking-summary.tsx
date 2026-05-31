import Image from "next/image";
import type { Vehicle } from "@/types";
import type { SearchParams } from "@/types";
import { formatDate } from "@/lib/utils";
import { PriceBreakdown } from "./price-breakdown";
import type { PriceBreakdown as PriceBreakdownType } from "@/lib/utils/pricing";

interface BookingSummaryProps {
  vehicle: Vehicle;
  search: SearchParams;
  breakdown: PriceBreakdownType;
}

export function BookingSummary({ vehicle, search, breakdown }: BookingSummaryProps) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
      <h3 className="mb-4 text-lg font-bold text-navy">Booking Summary</h3>

      <div className="flex gap-4">
        <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl">
          <Image
            src={vehicle.images[0]}
            alt={vehicle.name}
            fill
            className="object-cover"
            sizes="112px"
          />
        </div>
        <div>
          <p className="font-bold text-navy">{vehicle.name}</p>
          <p className="text-sm capitalize text-slate-500">{vehicle.category}</p>
        </div>
      </div>

      <div className="mt-4 space-y-2 text-sm">
        <div>
          <p className="text-slate-400">Pick-up</p>
          <p className="font-medium text-navy">{search.pickup}</p>
          <p className="text-slate-500">
            {formatDate(search.pickupDate)} at {search.pickupTime}
          </p>
        </div>
        <div>
          <p className="text-slate-400">Drop-off</p>
          <p className="font-medium text-navy">{search.dropoff}</p>
          <p className="text-slate-500">
            {formatDate(search.returnDate)} at {search.returnTime}
          </p>
        </div>
      </div>

      <div className="mt-6">
        <PriceBreakdown breakdown={breakdown} compact />
      </div>
    </div>
  );
}
