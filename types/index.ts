export type VehicleCategory =
  | "economy"
  | "compact"
  | "suv"
  | "luxury"
  | "van"
  | "electric";

export type Transmission = "automatic" | "manual";
export type FuelType = "gasoline" | "diesel" | "electric" | "hybrid";
export type LocationType = "airport" | "city";

export interface Vehicle {
  id: string;
  slug: string;
  name: string;
  category: VehicleCategory;
  images: string[];
  pricePerDay: number;
  seats: number;
  bags: number;
  transmission: Transmission;
  fuel: FuelType;
  features: string[];
  rating: number;
  reviewCount: number;
  available: boolean;
  description: string;
  included: string[];
  excluded: string[];
  popularity: number;
  urgency?: number;
}

export interface Location {
  id: string;
  name: string;
  city: string;
  address: string;
  type: LocationType;
  hours: string;
  phone: string;
  lat: number;
  lng: number;
}

export interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  text: string;
  vehicleCategory: VehicleCategory;
  date: string;
}

export interface Promo {
  code: string;
  discount: number;
  description: string;
  expiry: string;
  terms: string;
  type: "percentage" | "fixed";
}

export interface SearchParams {
  pickup: string;
  dropoff: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  sameDropoff?: boolean;
}

export interface DriverDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  age: number;
  licenseNumber: string;
  country: string;
}

export type InsuranceTier = "basic" | "standard" | "premium";

export interface BookingExtras {
  gps: boolean;
  childSeat: boolean;
  additionalDriver: boolean;
}

export interface Booking {
  id: string;
  reference: string;
  vehicleId: string;
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  driver: DriverDetails;
  extras: BookingExtras;
  insurance: InsuranceTier;
  promoCode?: string;
  total: number;
  status: "confirmed" | "pending" | "cancelled";
  createdAt: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface FilterState {
  categories: VehicleCategory[];
  priceMin: number;
  priceMax: number;
  transmission: Transmission[];
  seats: number[];
  fuel: FuelType[];
  features: string[];
}

export type SortOption = "price-asc" | "price-desc" | "popularity" | "rating";
