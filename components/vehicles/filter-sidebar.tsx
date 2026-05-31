"use client";

import type { FilterState, SortOption, VehicleCategory, Transmission, FuelType } from "@/types";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const categories: { value: VehicleCategory; label: string }[] = [
  { value: "economy", label: "Economy" },
  { value: "compact", label: "Compact" },
  { value: "suv", label: "SUV" },
  { value: "luxury", label: "Luxury" },
  { value: "van", label: "Van" },
  { value: "electric", label: "Electric" },
];

const transmissions: Transmission[] = ["automatic", "manual"];
const fuelTypes: FuelType[] = ["gasoline", "diesel", "electric", "hybrid"];
const featureOptions = ["Bluetooth", "GPS", "AWD", "Backup Camera"];

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onReset: () => void;
}

export function FilterSidebar({ filters, onChange, onReset }: FilterSidebarProps) {
  const toggleCategory = (cat: VehicleCategory) => {
    const categories = filters.categories.includes(cat)
      ? filters.categories.filter((c) => c !== cat)
      : [...filters.categories, cat];
    onChange({ ...filters, categories });
  };

  const toggleTransmission = (t: Transmission) => {
    const transmission = filters.transmission.includes(t)
      ? filters.transmission.filter((x) => x !== t)
      : [...filters.transmission, t];
    onChange({ ...filters, transmission });
  };

  const toggleFuel = (f: FuelType) => {
    const fuel = filters.fuel.includes(f)
      ? filters.fuel.filter((x) => x !== f)
      : [...filters.fuel, f];
    onChange({ ...filters, fuel });
  };

  const toggleFeature = (feat: string) => {
    const features = filters.features.includes(feat)
      ? filters.features.filter((x) => x !== feat)
      : [...filters.features, feat];
    onChange({ ...filters, features });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-400">
          Vehicle Type
        </h3>
        <div className="space-y-2">
          {categories.map(({ value, label }) => (
            <label key={value} className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={filters.categories.includes(value)}
                onCheckedChange={() => toggleCategory(value)}
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <Label className="mb-3 block text-sm font-bold uppercase tracking-wider text-slate-400">
          Price Range (per day)
        </Label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={filters.priceMin}
            onChange={(e) =>
              onChange({ ...filters, priceMin: Number(e.target.value) })
            }
            className="h-9 w-full rounded-lg border border-slate-200 px-3 text-sm"
            aria-label="Minimum price"
          />
          <span className="text-slate-400">–</span>
          <input
            type="number"
            value={filters.priceMax}
            onChange={(e) =>
              onChange({ ...filters, priceMax: Number(e.target.value) })
            }
            className="h-9 w-full rounded-lg border border-slate-200 px-3 text-sm"
            aria-label="Maximum price"
          />
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-400">
          Transmission
        </h3>
        <div className="space-y-2">
          {transmissions.map((t) => (
            <label key={t} className="flex items-center gap-2 text-sm capitalize">
              <Checkbox
                checked={filters.transmission.includes(t)}
                onCheckedChange={() => toggleTransmission(t)}
              />
              {t}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-400">
          Fuel Type
        </h3>
        <div className="space-y-2">
          {fuelTypes.map((f) => (
            <label key={f} className="flex items-center gap-2 text-sm capitalize">
              <Checkbox
                checked={filters.fuel.includes(f)}
                onCheckedChange={() => toggleFuel(f)}
              />
              {f}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-400">
          Features
        </h3>
        <div className="space-y-2">
          {featureOptions.map((feat) => (
            <label key={feat} className="flex items-center gap-2 text-sm">
              <Checkbox
                checked={filters.features.includes(feat)}
                onCheckedChange={() => toggleFeature(feat)}
              />
              {feat}
            </label>
          ))}
        </div>
      </div>

      <Button variant="outline" onClick={onReset} className="w-full">
        Reset Filters
      </Button>
    </div>
  );
}

interface SortDropdownProps {
  value: SortOption;
  onChange: (value: SortOption) => void;
}

export function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as SortOption)}>
      <SelectTrigger className="w-[200px]" aria-label="Sort results">
        <SelectValue placeholder="Sort by" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="price-asc">Price: Low to High</SelectItem>
        <SelectItem value="price-desc">Price: High to Low</SelectItem>
        <SelectItem value="popularity">Most Popular</SelectItem>
        <SelectItem value="rating">Highest Rated</SelectItem>
      </SelectContent>
    </Select>
  );
}
