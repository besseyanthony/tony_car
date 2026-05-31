import type { Vehicle, FilterState, SortOption } from "@/types";

export const defaultFilters: FilterState = {
  categories: [],
  priceMin: 0,
  priceMax: 200,
  transmission: [],
  seats: [],
  fuel: [],
  features: [],
};

export function filterVehicles(
  vehicles: Vehicle[],
  filters: FilterState
): Vehicle[] {
  return vehicles.filter((v) => {
    if (filters.categories.length && !filters.categories.includes(v.category))
      return false;
    if (v.pricePerDay < filters.priceMin || v.pricePerDay > filters.priceMax)
      return false;
    if (
      filters.transmission.length &&
      !filters.transmission.includes(v.transmission)
    )
      return false;
    if (filters.fuel.length && !filters.fuel.includes(v.fuel)) return false;
    if (filters.seats.length && !filters.seats.includes(v.seats)) return false;
    if (
      filters.features.length &&
      !filters.features.every((f) => v.features.includes(f))
    )
      return false;
    return v.available;
  });
}

export function sortVehicles(
  vehicles: Vehicle[],
  sort: SortOption
): Vehicle[] {
  const sorted = [...vehicles];
  switch (sort) {
    case "price-asc":
      return sorted.sort((a, b) => a.pricePerDay - b.pricePerDay);
    case "price-desc":
      return sorted.sort((a, b) => b.pricePerDay - a.pricePerDay);
    case "popularity":
      return sorted.sort((a, b) => b.popularity - a.popularity);
    case "rating":
      return sorted.sort((a, b) => b.rating - a.rating);
    default:
      return sorted;
  }
}

export function parseSearchParams(params: URLSearchParams) {
  return {
    pickup: params.get("pickup") ?? "",
    dropoff: params.get("dropoff") ?? "",
    pickupDate: params.get("pickupDate") ?? "",
    pickupTime: params.get("pickupTime") ?? "10:00",
    returnDate: params.get("returnDate") ?? "",
    returnTime: params.get("returnTime") ?? "10:00",
  };
}
