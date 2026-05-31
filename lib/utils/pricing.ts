import type { InsuranceTier, BookingExtras } from "@/types";
import { getPromoByCode, isPromoValid } from "@/lib/data/content";

export const EXTRA_PRICES = {
  gps: 8,
  childSeat: 12,
  additionalDriver: 12,
} as const;

export const INSURANCE_PRICES: Record<InsuranceTier, number> = {
  basic: 0,
  standard: 18,
  premium: 32,
};

export const INSURANCE_DETAILS: Record<
  InsuranceTier,
  { name: string; features: string[]; deductible: string }
> = {
  basic: {
    name: "Basic",
    features: [
      "State minimum liability",
      "Roadside assistance",
      "No collision coverage",
    ],
    deductible: "Full vehicle value",
  },
  standard: {
    name: "Standard",
    features: [
      "Collision damage waiver",
      "$500 deductible",
      "Theft protection",
      "Roadside assistance",
    ],
    deductible: "$500",
  },
  premium: {
    name: "Premium",
    features: [
      "Zero deductible coverage",
      "Personal accident protection",
      "Personal effects coverage",
      "Premium roadside",
      "Glass & tire protection",
    ],
    deductible: "$0",
  },
};

export const TAX_RATE = 0.0875;
export const SERVICE_FEE = 15;

export function calculateRentalDays(
  pickupDate: string,
  returnDate: string
): number {
  if (!pickupDate || !returnDate) return 1;
  const start = new Date(pickupDate);
  const end = new Date(returnDate);
  const diff = Math.ceil(
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );
  return Math.max(1, diff);
}

export interface PriceBreakdown {
  basePrice: number;
  days: number;
  subtotal: number;
  extrasTotal: number;
  insuranceTotal: number;
  serviceFee: number;
  tax: number;
  discount: number;
  total: number;
}

export function calculatePrice(params: {
  pricePerDay: number;
  pickupDate: string;
  returnDate: string;
  extras?: BookingExtras;
  insurance?: InsuranceTier;
  promoCode?: string;
}): PriceBreakdown {
  const days = calculateRentalDays(params.pickupDate, params.returnDate);
  const subtotal = params.pricePerDay * days;

  const extras = params.extras ?? {
    gps: false,
    childSeat: false,
    additionalDriver: false,
  };
  const extrasTotal =
    (extras.gps ? EXTRA_PRICES.gps : 0) * days +
    (extras.childSeat ? EXTRA_PRICES.childSeat : 0) * days +
    (extras.additionalDriver ? EXTRA_PRICES.additionalDriver : 0) * days;

  const insurance = params.insurance ?? "basic";
  const insuranceTotal = INSURANCE_PRICES[insurance] * days;

  const beforeDiscount = subtotal + extrasTotal + insuranceTotal + SERVICE_FEE;
  let discount = 0;

  if (params.promoCode) {
    const promo = getPromoByCode(params.promoCode);
    if (promo && isPromoValid(promo)) {
      if (promo.type === "percentage") {
        discount = Math.round(beforeDiscount * (promo.discount / 100));
      } else {
        discount = promo.discount;
      }
    }
  }

  const taxable = beforeDiscount - discount;
  const tax = Math.round(taxable * TAX_RATE * 100) / 100;
  const total = taxable + tax;

  return {
    basePrice: params.pricePerDay,
    days,
    subtotal,
    extrasTotal,
    insuranceTotal,
    serviceFee: SERVICE_FEE,
    tax,
    discount,
    total,
  };
}

export function generateBookingReference(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let ref = "JCR-";
  for (let i = 0; i < 8; i++) {
    ref += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return ref;
}
