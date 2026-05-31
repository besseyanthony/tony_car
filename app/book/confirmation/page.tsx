"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle, Download, Home } from "lucide-react";
import { brand } from "@/lib/brand";
import { useBooking } from "@/lib/context/booking-context";
import { getVehicleById } from "@/lib/data/vehicles";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { PriceBreakdown } from "@/components/booking/price-breakdown";
import { calculatePrice } from "@/lib/utils/pricing";

function ConfirmationContent() {
  const searchParams = useSearchParams();
  const ref = searchParams.get("ref");
  const { booking, search, vehicleId, driver, extras, insurance, promoCode, resetBooking } =
    useBooking();

  const vehicle = vehicleId ? getVehicleById(vehicleId) : null;
  const reference = ref ?? booking?.reference;

  if (!reference || !vehicle || !search || !driver) {
    return (
      <div className="mx-auto max-w-container px-4 py-16 text-center">
        <p className="text-lg font-semibold text-navy">Booking not found</p>
        <Button asChild className="mt-4">
          <Link href="/search">Start a New Booking</Link>
        </Button>
      </div>
    );
  }

  const breakdown = calculatePrice({
    pricePerDay: vehicle.pricePerDay,
    pickupDate: search.pickupDate,
    returnDate: search.returnDate,
    extras,
    insurance,
    promoCode,
  });

  const handleDownload = () => {
    const content = `
${brand.name} Booking Confirmation
Reference: ${reference}
Vehicle: ${vehicle.name}
Pick-up: ${search.pickup} - ${search.pickupDate} ${search.pickupTime}
Drop-off: ${search.dropoff} - ${search.returnDate} ${search.returnTime}
Driver: ${driver.firstName} ${driver.lastName}
Total: ${formatCurrency(breakdown.total)}
    `.trim();

    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `booking-${reference}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main id="main-content">
      <div className="mx-auto max-w-2xl px-4 py-16 lg:px-8">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
            <CheckCircle className="h-8 w-8 text-emerald-600" aria-hidden />
          </div>
          <h1 className="mt-6 text-3xl font-bold text-navy">Booking Confirmed!</h1>
          <p className="mt-2 text-slate-500">
            Your reservation has been confirmed. A confirmation email has been sent to{" "}
            {driver.email}.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-slate-100 bg-white p-8 shadow-card">
          <div className="text-center">
            <p className="text-sm text-slate-400">Booking Reference</p>
            <p className="mt-1 font-mono text-2xl font-bold text-accent">{reference}</p>
          </div>

          <div className="mt-8 space-y-4 text-sm">
            <div className="flex justify-between border-b border-slate-100 pb-3">
              <span className="text-slate-400">Vehicle</span>
              <span className="font-semibold text-navy">{vehicle.name}</span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-3">
              <span className="text-slate-400">Pick-up</span>
              <span className="text-right">
                {search.pickup}<br />
                {formatDate(search.pickupDate)} at {search.pickupTime}
              </span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-3">
              <span className="text-slate-400">Drop-off</span>
              <span className="text-right">
                {search.dropoff}<br />
                {formatDate(search.returnDate)} at {search.returnTime}
              </span>
            </div>
            <div className="flex justify-between border-b border-slate-100 pb-3">
              <span className="text-slate-400">Driver</span>
              <span>{driver.firstName} {driver.lastName}</span>
            </div>
          </div>

          <div className="mt-6">
            <PriceBreakdown breakdown={breakdown} compact />
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button onClick={handleDownload} variant="outline">
            <Download className="h-4 w-4" />
            Download Confirmation
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              resetBooking();
            }}
            asChild
          >
            <Link href="/">
              <Home className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </main>
  );
}

export default function ConfirmationPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Loading...</div>}>
      <ConfirmationContent />
    </Suspense>
  );
}
