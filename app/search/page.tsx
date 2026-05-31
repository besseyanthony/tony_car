"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState, Suspense } from "react";
import { SlidersHorizontal } from "lucide-react";
import { vehicles } from "@/lib/data/vehicles";
import {
  filterVehicles,
  sortVehicles,
  defaultFilters,
  parseSearchParams,
} from "@/lib/utils/search";
import { calculateRentalDays } from "@/lib/utils/pricing";
import type { FilterState, SortOption } from "@/types";
import { VehicleCard, VehicleCardSkeleton } from "@/components/vehicles/vehicle-card";
import { FilterSidebar, SortDropdown } from "@/components/vehicles/filter-sidebar";
import { StickyMobileCTA } from "@/components/layout/sticky-mobile-cta";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { BookingWidget } from "@/components/booking/booking-widget";

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const params = parseSearchParams(searchParams);
  const queryString = searchParams.toString();

  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [sort, setSort] = useState<SortOption>("popularity");
  const [loading] = useState(false);

  const days = calculateRentalDays(params.pickupDate, params.returnDate);

  const results = useMemo(() => {
    const filtered = filterVehicles(vehicles, filters);
    return sortVehicles(filtered, sort);
  }, [filters, sort]);

  return (
    <main id="main-content" className="pb-24 lg:pb-12">
      <div className="border-b border-slate-100 bg-light py-8">
        <div className="mx-auto max-w-container px-4 lg:px-8">
          <h1 className="text-3xl font-bold text-navy">Available Vehicles</h1>
          {params.pickup && (
            <p className="mt-2 text-slate-500">
              {params.pickup} · {days} day{days > 1 ? "s" : ""} · {results.length} vehicles
            </p>
          )}
          <div className="mt-6">
            <BookingWidget variant="compact" defaultValues={params} />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-container px-4 py-8 lg:px-8">
        <div className="flex items-center justify-between">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="lg:hidden">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <FilterSidebar
                  filters={filters}
                  onChange={setFilters}
                  onReset={() => setFilters(defaultFilters)}
                />
              </div>
            </SheetContent>
          </Sheet>
          <SortDropdown value={sort} onChange={setSort} />
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-4">
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-slate-100 bg-white p-6">
              <h2 className="mb-4 font-bold text-navy">Filters</h2>
              <FilterSidebar
                filters={filters}
                onChange={setFilters}
                onReset={() => setFilters(defaultFilters)}
              />
            </div>
          </aside>

          <div className="lg:col-span-3">
            {loading ? (
              <div className="grid gap-6 sm:grid-cols-2">
                {[...Array(4)].map((_, i) => (
                  <VehicleCardSkeleton key={i} />
                ))}
              </div>
            ) : results.length === 0 ? (
              <div className="rounded-2xl border border-slate-100 bg-white p-12 text-center">
                <p className="text-lg font-semibold text-navy">No vehicles match your filters</p>
                <p className="mt-2 text-slate-500">
                  Try adjusting your filters or search dates
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => setFilters(defaultFilters)}
                >
                  Reset Filters
                </Button>
              </div>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2">
                {results.map((vehicle) => (
                  <VehicleCard
                    key={vehicle.id}
                    vehicle={vehicle}
                    days={days}
                    showUrgency
                    searchParams={queryString}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <StickyMobileCTA
        label="Modify Search"
        href="/search"
      />
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-container px-4 py-12">
          <div className="grid gap-6 sm:grid-cols-2">
            {[...Array(4)].map((_, i) => (
              <VehicleCardSkeleton key={i} />
            ))}
          </div>
        </div>
      }
    >
      <SearchResultsContent />
    </Suspense>
  );
}
