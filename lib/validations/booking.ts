import { z } from "zod";

export const searchSchema = z.object({
  pickup: z.string().min(1, "Pick-up location is required"),
  dropoff: z.string().min(1, "Drop-off location is required"),
  pickupDate: z.string().min(1, "Pick-up date is required"),
  pickupTime: z.string().min(1, "Pick-up time is required"),
  returnDate: z.string().min(1, "Return date is required"),
  returnTime: z.string().min(1, "Return time is required"),
});

export const driverSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  age: z.number({ message: "Age is required" }).min(21, "Must be at least 21 years old").max(99),
  licenseNumber: z.string().min(5, "License number is required"),
  country: z.string().min(2, "Country is required"),
});

export const extrasSchema = z.object({
  gps: z.boolean().default(false),
  childSeat: z.boolean().default(false),
  additionalDriver: z.boolean().default(false),
  insurance: z.enum(["basic", "standard", "premium"]),
  promoCode: z.string().optional(),
});

export const paymentSchema = z.object({
  cardNumber: z
    .string()
    .min(16, "Card number must be 16 digits")
    .max(19, "Invalid card number"),
  cardName: z.string().min(2, "Name on card is required"),
  expiry: z.string().regex(/^\d{2}\/\d{2}$/, "Format: MM/YY"),
  cvv: z.string().min(3, "CVV is required").max(4),
});

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().optional(),
  subject: z.string().min(3, "Subject is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const newsletterSchema = z.object({
  email: z.string().email("Valid email is required"),
});

export const driverRequestSchema = z.object({
  name: z.string().min(2, "Full name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid phone number is required"),
  serviceType: z.enum([
    "personal-chauffeur",
    "corporate",
    "airport-transfer",
    "event",
    "hourly",
    "daily",
  ]),
  durationType: z.enum(["hourly", "daily", "multi-day"]),
  startDate: z.string().min(1, "Start date is required"),
  startTime: z.string().min(1, "Start time is required"),
  endDate: z.string().optional(),
  pickupLocation: z.string().min(3, "Pick-up location is required"),
  destination: z.string().optional(),
  ownVehicle: z.enum(["yes", "no"]),
  vehicleDetails: z.string().optional(),
  driverPreference: z.enum(["standard", "executive", "any"]),
  notes: z.string().optional(),
});

export type SearchFormData = z.infer<typeof searchSchema>;
export type DriverFormData = z.infer<typeof driverSchema>;
export type ExtrasFormData = z.infer<typeof extrasSchema>;
export type PaymentFormData = z.infer<typeof paymentSchema>;
export type ContactFormData = z.infer<typeof contactSchema>;
export type DriverRequestFormData = z.infer<typeof driverRequestSchema>;
