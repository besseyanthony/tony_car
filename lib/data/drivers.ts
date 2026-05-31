export const driverServices = [
  {
    id: "personal-chauffeur",
    title: "Personal Chauffeur",
    description: "Professional driver for your own vehicle — errands, meetings, or daily use.",
    priceFrom: 150,
    unit: "day",
  },
  {
    id: "corporate",
    title: "Corporate Driver",
    description: "Experienced drivers for business travel, client meetings, and office runs.",
    priceFrom: 200,
    unit: "day",
  },
  {
    id: "airport-transfer",
    title: "Airport Transfer",
    description: "Driver-only service to or from Kotoka International Airport in your car.",
    priceFrom: 80,
    unit: "trip",
  },
  {
    id: "event",
    title: "Event & Wedding",
    description: "Dedicated drivers for weddings, parties, and special occasions.",
    priceFrom: 250,
    unit: "day",
  },
  {
    id: "hourly",
    title: "Hourly Hire",
    description: "Flexible short-term driver hire — minimum 3 hours.",
    priceFrom: 45,
    unit: "hour",
  },
  {
    id: "daily",
    title: "Full-Day Hire",
    description: "Up to 10 hours with a vetted, professional driver for your vehicle.",
    priceFrom: 150,
    unit: "day",
  },
] as const;

export const driverBenefits = [
  "All drivers are licensed, vetted, and background-checked",
  "Available across Accra and surrounding areas",
  "Use your own car — no rental required",
  "Flexible hourly, daily, and multi-day bookings",
  "24/7 support and free cancellation up to 24 hours",
];

export function formatGhs(amount: number): string {
  return new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency: "GHS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateDriverRequestRef(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let ref = "DRV-";
  for (let i = 0; i < 6; i++) {
    ref += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return ref;
}
