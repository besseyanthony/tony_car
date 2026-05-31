"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { locations } from "@/lib/data/locations";
import { LocationCard } from "@/components/layout/location-card";
import { Input } from "@/components/ui/input";

export default function LocationsPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    if (!q) return locations;
    return locations.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.city.toLowerCase().includes(q) ||
        l.type.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <main id="main-content">
      <div className="border-b border-slate-100 bg-light py-12">
        <div className="mx-auto max-w-container px-4 text-center lg:px-8">
          <h1 className="text-3xl font-bold text-navy lg:text-4xl">Our Locations</h1>
          <p className="mt-3 text-slate-500">
            Pick up and drop off at Kotoka Airport and locations across Accra, Ghana
          </p>
          <div className="relative mx-auto mt-8 max-w-md">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              placeholder="Search by city or airport..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10"
              aria-label="Search locations"
            />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-container px-4 py-12 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((loc) => (
            <LocationCard key={loc.id} location={loc} />
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-slate-500">No locations match your search.</p>
        )}
      </div>
    </main>
  );
}
