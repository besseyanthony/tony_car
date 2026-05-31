"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import type {
  Booking,
  BookingExtras,
  DriverDetails,
  InsuranceTier,
  SearchParams,
} from "@/types";
import { generateBookingReference } from "@/lib/utils/pricing";

interface BookingState {
  search: SearchParams | null;
  vehicleId: string | null;
  driver: DriverDetails | null;
  extras: BookingExtras;
  insurance: InsuranceTier;
  promoCode: string;
  step: number;
  booking: Booking | null;
}

interface BookingContextValue extends BookingState {
  setSearch: (search: SearchParams) => void;
  setVehicleId: (id: string) => void;
  setDriver: (driver: DriverDetails) => void;
  setExtras: (extras: BookingExtras) => void;
  setInsurance: (insurance: InsuranceTier) => void;
  setPromoCode: (code: string) => void;
  setStep: (step: number) => void;
  confirmBooking: (total: number) => Booking;
  resetBooking: () => void;
}

const defaultExtras: BookingExtras = {
  gps: false,
  childSeat: false,
  additionalDriver: false,
};

const initialState: BookingState = {
  search: null,
  vehicleId: null,
  driver: null,
  extras: defaultExtras,
  insurance: "basic",
  promoCode: "",
  step: 1,
  booking: null,
};

const BookingContext = createContext<BookingContextValue | null>(null);

const STORAGE_KEY = "jupiter-booking";

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<BookingState>(initialState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      if (stored) {
        setState(JSON.parse(stored));
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state, hydrated]);

  const setSearch = useCallback((search: SearchParams) => {
    setState((s) => ({ ...s, search }));
  }, []);

  const setVehicleId = useCallback((vehicleId: string) => {
    setState((s) => ({ ...s, vehicleId }));
  }, []);

  const setDriver = useCallback((driver: DriverDetails) => {
    setState((s) => ({ ...s, driver }));
  }, []);

  const setExtras = useCallback((extras: BookingExtras) => {
    setState((s) => ({ ...s, extras }));
  }, []);

  const setInsurance = useCallback((insurance: InsuranceTier) => {
    setState((s) => ({ ...s, insurance }));
  }, []);

  const setPromoCode = useCallback((promoCode: string) => {
    setState((s) => ({ ...s, promoCode }));
  }, []);

  const setStep = useCallback((step: number) => {
    setState((s) => ({ ...s, step }));
  }, []);

  const confirmBooking = useCallback(
    (total: number): Booking => {
      const booking: Booking = {
        id: crypto.randomUUID(),
        reference: generateBookingReference(),
        vehicleId: state.vehicleId!,
        pickupLocation: state.search!.pickup,
        dropoffLocation: state.search!.dropoff,
        pickupDate: state.search!.pickupDate,
        pickupTime: state.search!.pickupTime,
        returnDate: state.search!.returnDate,
        returnTime: state.search!.returnTime,
        driver: state.driver!,
        extras: state.extras,
        insurance: state.insurance,
        promoCode: state.promoCode || undefined,
        total,
        status: "confirmed",
        createdAt: new Date().toISOString(),
      };
      setState((s) => ({ ...s, booking, step: 5 }));
      return booking;
    },
    [state]
  );

  const resetBooking = useCallback(() => {
    setState(initialState);
    sessionStorage.removeItem(STORAGE_KEY);
  }, []);

  return (
    <BookingContext.Provider
      value={{
        ...state,
        setSearch,
        setVehicleId,
        setDriver,
        setExtras,
        setInsurance,
        setPromoCode,
        setStep,
        confirmBooking,
        resetBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
}
