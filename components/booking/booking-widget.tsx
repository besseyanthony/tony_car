"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { MapPin, Calendar, Clock, Search } from "lucide-react";
import { searchSchema, type SearchFormData } from "@/lib/validations/booking";
import { useBooking } from "@/lib/context/booking-context";
import { locations } from "@/lib/data/locations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

interface BookingWidgetProps {
  variant?: "hero" | "compact";
  className?: string;
  defaultValues?: Partial<SearchFormData>;
}

function getDefaultDates() {
  const pickup = new Date();
  pickup.setDate(pickup.getDate() + 1);
  const ret = new Date(pickup);
  ret.setDate(ret.getDate() + 3);
  return {
    pickupDate: pickup.toISOString().split("T")[0],
    returnDate: ret.toISOString().split("T")[0],
  };
}

export function BookingWidget({
  variant = "hero",
  className,
  defaultValues,
}: BookingWidgetProps) {
  const router = useRouter();
  const { setSearch } = useBooking();
  const dates = getDefaultDates();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<SearchFormData>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      pickup: defaultValues?.pickup ?? locations[0].name,
      dropoff: defaultValues?.dropoff ?? locations[0].name,
      pickupDate: defaultValues?.pickupDate ?? dates.pickupDate,
      pickupTime: defaultValues?.pickupTime ?? "10:00",
      returnDate: defaultValues?.returnDate ?? dates.returnDate,
      returnTime: defaultValues?.returnTime ?? "10:00",
    },
  });

  const [sameDropoff, setSameDropoff] = useState(true);
  const pickup = watch("pickup");

  const onSubmit = (data: SearchFormData) => {
    const final = sameDropoff ? { ...data, dropoff: data.pickup } : data;
    setSearch(final);
    const params = new URLSearchParams({
      pickup: final.pickup,
      dropoff: final.dropoff,
      pickupDate: final.pickupDate,
      pickupTime: final.pickupTime,
      returnDate: final.returnDate,
      returnTime: final.returnTime,
    });
    router.push(`/search?${params.toString()}`);
  };

  const isHero = variant === "hero";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn(
        "rounded-2xl bg-white shadow-soft",
        isHero ? "p-6 lg:p-8" : "p-4",
        className
      )}
      aria-label="Search available cars"
    >
      <div
        className={cn(
          "grid gap-4",
          isHero ? "md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
        )}
      >
        <div className="space-y-2">
          <Label htmlFor="pickup" className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-accent" aria-hidden />
            Pick-up location
          </Label>
          <Input
            id="pickup"
            list="locations-list"
            {...register("pickup")}
            aria-invalid={!!errors.pickup}
            aria-describedby={errors.pickup ? "pickup-error" : undefined}
          />
          {errors.pickup && (
            <p id="pickup-error" className="text-xs text-red-500" role="alert">
              {errors.pickup.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="dropoff" className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-accent" aria-hidden />
              Drop-off location
            </Label>
            <label className="flex items-center gap-2 text-xs text-slate-500">
              <Checkbox
                checked={sameDropoff}
                onCheckedChange={(checked) => {
                  setSameDropoff(!!checked);
                  if (checked) setValue("dropoff", pickup);
                }}
                aria-label="Same as pick-up location"
              />
              Same as pick-up
            </label>
          </div>
          <Input
            id="dropoff"
            list="locations-list"
            {...register("dropoff")}
            disabled={sameDropoff}
            onChange={(e) => {
              register("dropoff").onChange(e);
              setSameDropoff(false);
            }}
            aria-invalid={!!errors.dropoff}
          />
          {errors.dropoff && (
            <p className="text-xs text-red-500" role="alert">
              {errors.dropoff.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="pickupDate" className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-accent" aria-hidden />
            Pick-up date
          </Label>
          <Input id="pickupDate" type="date" {...register("pickupDate")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="pickupTime" className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-accent" aria-hidden />
            Pick-up time
          </Label>
          <Input id="pickupTime" type="time" {...register("pickupTime")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="returnDate" className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-accent" aria-hidden />
            Return date
          </Label>
          <Input id="returnDate" type="date" {...register("returnDate")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="returnTime" className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-accent" aria-hidden />
            Return time
          </Label>
          <Input id="returnTime" type="time" {...register("returnTime")} />
        </div>
      </div>

      <datalist id="locations-list">
        {locations.map((loc) => (
          <option key={loc.id} value={loc.name} />
        ))}
      </datalist>

      <div className={cn("mt-6", isHero ? "flex flex-col items-center gap-3 sm:flex-row sm:justify-between" : "")}>
        {isHero && (
          <p className="text-sm text-slate-500">
            Free cancellation · No hidden fees · 24/7 support
          </p>
        )}
        <Button type="submit" size={isHero ? "lg" : "default"} className={cn(!isHero && "w-full")}>
          <Search className="h-4 w-4" />
          Search Available Cars
        </Button>
      </div>
    </form>
  );
}
