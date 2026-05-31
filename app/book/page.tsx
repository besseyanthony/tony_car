"use client";

import { useEffect, useMemo, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { getVehicleBySlug } from "@/lib/data/vehicles";
import { useBooking } from "@/lib/context/booking-context";
import { calculatePrice } from "@/lib/utils/pricing";
import { parseSearchParams } from "@/lib/utils/search";
import {
  driverSchema,
  paymentSchema,
  type DriverFormData,
  type PaymentFormData,
} from "@/lib/validations/booking";
import { StepProgress } from "@/components/booking/step-progress";
import { BookingSummary } from "@/components/booking/booking-summary";
import { InsuranceComparisonTable } from "@/components/booking/insurance-comparison";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { formatCurrency } from "@/lib/utils";
import { EXTRA_PRICES } from "@/lib/utils/pricing";
import type { InsuranceTier } from "@/types";

function BookingFlowContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = parseSearchParams(searchParams);
  const vehicleSlug = searchParams.get("vehicle") ?? "";

  const {
    step,
    setStep,
    setSearch,
    setVehicleId,
    setDriver,
    setExtras,
    setInsurance,
    setPromoCode,
    confirmBooking,
    search,
    vehicleId,
    driver,
    extras,
    insurance,
    promoCode,
  } = useBooking();

  const vehicle = getVehicleBySlug(vehicleSlug) ?? (vehicleId ? getVehicleBySlug(vehicleSlug) : null);

  useEffect(() => {
    if (step === 0) setStep(1);
    if (params.pickup) {
      setSearch({
        pickup: params.pickup,
        dropoff: params.dropoff || params.pickup,
        pickupDate: params.pickupDate,
        pickupTime: params.pickupTime,
        returnDate: params.returnDate,
        returnTime: params.returnTime,
      });
    }
    const v = getVehicleBySlug(vehicleSlug);
    if (v) setVehicleId(v.id);
  }, [params, vehicleSlug, setSearch, setVehicleId, step, setStep]);

  const activeVehicle = vehicle ?? (vehicleId ? getVehicleBySlug(vehicleSlug) : null);
  const activeSearch = useMemo(
    () =>
      search ?? {
        pickup: params.pickup,
        dropoff: params.dropoff,
        pickupDate: params.pickupDate,
        pickupTime: params.pickupTime,
        returnDate: params.returnDate,
        returnTime: params.returnTime,
      },
    [search, params]
  );

  const breakdown = useMemo(() => {
    if (!activeVehicle) return null;
    return calculatePrice({
      pricePerDay: activeVehicle.pricePerDay,
      pickupDate: activeSearch.pickupDate,
      returnDate: activeSearch.returnDate,
      extras,
      insurance,
      promoCode,
    });
  }, [activeVehicle, activeSearch, extras, insurance, promoCode]);

  const driverForm = useForm<DriverFormData>({
    resolver: zodResolver(driverSchema),
    defaultValues: driver ?? {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      age: 25,
      licenseNumber: "",
      country: "Ghana",
    },
  });

  const paymentForm = useForm<PaymentFormData>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      cardNumber: "",
      cardName: "",
      expiry: "",
      cvv: "",
    },
  });

  if (!activeVehicle || !breakdown) {
    return (
      <div className="mx-auto max-w-container px-4 py-16 text-center">
        <p className="text-lg font-semibold text-navy">No vehicle selected</p>
        <Button asChild className="mt-4">
          <Link href="/search">Browse Vehicles</Link>
        </Button>
      </div>
    );
  }

  const handleConfirm = () => {
    const booking = confirmBooking(breakdown.total);
    router.push(`/book/confirmation?ref=${booking.reference}`);
  };

  return (
    <main id="main-content" className="pb-24 lg:pb-12">
      <div className="mx-auto max-w-container px-4 py-8 lg:px-8">
        <StepProgress currentStep={step} />

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {step === 1 && (
              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
                <h2 className="text-xl font-bold text-navy">Review Your Trip</h2>
                <div className="mt-6 space-y-4 text-sm">
                  <div>
                    <p className="text-slate-400">Vehicle</p>
                    <p className="font-semibold text-navy">{activeVehicle.name}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Pick-up</p>
                    <p className="font-semibold">{activeSearch.pickup}</p>
                    <p>{activeSearch.pickupDate} at {activeSearch.pickupTime}</p>
                  </div>
                  <div>
                    <p className="text-slate-400">Drop-off</p>
                    <p className="font-semibold">{activeSearch.dropoff}</p>
                    <p>{activeSearch.returnDate} at {activeSearch.returnTime}</p>
                  </div>
                </div>
                <Button className="mt-8" onClick={() => setStep(2)}>
                  Continue to Driver Details
                </Button>
              </div>
            )}

            {step === 2 && (
              <form
                onSubmit={driverForm.handleSubmit((data) => {
                  setDriver(data);
                  setStep(3);
                })}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card"
              >
                <h2 className="text-xl font-bold text-navy">Driver Details</h2>
                <p className="mt-1 text-sm text-slate-500">
                  We&apos;ll never share your info with third parties.
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" {...driverForm.register("firstName")} />
                    {driverForm.formState.errors.firstName && (
                      <p className="mt-1 text-xs text-red-500" role="alert">
                        {driverForm.formState.errors.firstName.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" {...driverForm.register("lastName")} />
                    {driverForm.formState.errors.lastName && (
                      <p className="mt-1 text-xs text-red-500" role="alert">
                        {driverForm.formState.errors.lastName.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" {...driverForm.register("email")} />
                    {driverForm.formState.errors.email && (
                      <p className="mt-1 text-xs text-red-500" role="alert">
                        {driverForm.formState.errors.email.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone</Label>
                    <Input id="phone" type="tel" {...driverForm.register("phone")} />
                    {driverForm.formState.errors.phone && (
                      <p className="mt-1 text-xs text-red-500" role="alert">
                        {driverForm.formState.errors.phone.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="age">Age</Label>
                    <Input id="age" type="number" {...driverForm.register("age", { valueAsNumber: true })} />
                    {driverForm.formState.errors.age && (
                      <p className="mt-1 text-xs text-red-500" role="alert">
                        {driverForm.formState.errors.age.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="licenseNumber">License Number</Label>
                    <Input id="licenseNumber" {...driverForm.register("licenseNumber")} />
                    {driverForm.formState.errors.licenseNumber && (
                      <p className="mt-1 text-xs text-red-500" role="alert">
                        {driverForm.formState.errors.licenseNumber.message}
                      </p>
                    )}
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="country">Country</Label>
                    <Input id="country" {...driverForm.register("country")} />
                  </div>
                </div>
                <div className="mt-8 flex gap-3">
                  <Button type="button" variant="outline" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <Button type="submit">Continue</Button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
                  <h2 className="text-xl font-bold text-navy">Extras</h2>
                  <div className="mt-4 space-y-3">
                    {(
                      [
                        ["gps", "GPS Navigation", EXTRA_PRICES.gps],
                        ["childSeat", "Child Seat", EXTRA_PRICES.childSeat],
                        ["additionalDriver", "Additional Driver", EXTRA_PRICES.additionalDriver],
                      ] as const
                    ).map(([key, label, price]) => (
                      <label
                        key={key}
                        className="flex items-center justify-between rounded-xl border border-slate-100 p-4"
                      >
                        <div className="flex items-center gap-3">
                          <Checkbox
                            checked={extras[key]}
                            onCheckedChange={(checked) =>
                              setExtras({ ...extras, [key]: !!checked })
                            }
                          />
                          <span className="text-sm font-medium">{label}</span>
                        </div>
                        <span className="text-sm text-slate-500">
                          {formatCurrency(price)}/day
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
                  <h2 className="text-xl font-bold text-navy">Insurance Coverage</h2>
                  <div className="mt-4">
                    <InsuranceComparisonTable
                      selected={insurance}
                      onSelect={(tier: InsuranceTier) => setInsurance(tier)}
                      days={breakdown.days}
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
                  <Label htmlFor="promoCode">Promo Code</Label>
                  <div className="mt-2 flex gap-2">
                    <Input
                      id="promoCode"
                      placeholder="Enter code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(2)}>
                    Back
                  </Button>
                  <Button onClick={() => setStep(4)}>Continue to Payment</Button>
                </div>
              </div>
            )}

            {step === 4 && (
              <form
                onSubmit={paymentForm.handleSubmit(handleConfirm)}
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card"
              >
                <h2 className="text-xl font-bold text-navy">Payment</h2>
                <p className="mt-1 text-sm text-slate-500">
                  This is a demo — no real payment will be processed.
                </p>
                <div className="mt-6 space-y-4">
                  <div>
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <Input
                      id="cardNumber"
                      placeholder="4242 4242 4242 4242"
                      {...paymentForm.register("cardNumber")}
                    />
                    {paymentForm.formState.errors.cardNumber && (
                      <p className="mt-1 text-xs text-red-500" role="alert">
                        {paymentForm.formState.errors.cardNumber.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="cardName">Name on Card</Label>
                    <Input id="cardName" {...paymentForm.register("cardName")} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="expiry">Expiry</Label>
                      <Input id="expiry" placeholder="MM/YY" {...paymentForm.register("expiry")} />
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input id="cvv" placeholder="123" {...paymentForm.register("cvv")} />
                    </div>
                  </div>
                </div>
                <div className="mt-8 flex gap-3">
                  <Button type="button" variant="outline" onClick={() => setStep(3)}>
                    Back
                  </Button>
                  <Button type="submit">
                    Confirm Booking — {formatCurrency(breakdown.total)}
                  </Button>
                </div>
              </form>
            )}
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <BookingSummary
                vehicle={activeVehicle}
                search={activeSearch}
                breakdown={breakdown}
              />
            </div>
          </aside>
        </div>
      </div>

      {step === 4 && breakdown && (
        <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-100 bg-white p-4 shadow-lg lg:hidden">
          <Button
            className="w-full"
            size="lg"
            onClick={paymentForm.handleSubmit(handleConfirm)}
          >
            Confirm Booking — {formatCurrency(breakdown.total)}
          </Button>
        </div>
      )}
    </main>
  );
}

export default function BookPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center">Loading booking...</div>}>
      <BookingFlowContent />
    </Suspense>
  );
}
