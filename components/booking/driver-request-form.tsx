"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Calendar, Clock, MapPin, User, Phone, Mail, Car } from "lucide-react";
import {
  driverRequestSchema,
  type DriverRequestFormData,
} from "@/lib/validations/booking";
import { generateDriverRequestRef } from "@/lib/data/drivers";
import { brand } from "@/lib/brand";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

interface DriverRequestFormProps {
  compact?: boolean;
  className?: string;
}

export function DriverRequestForm({ compact = false, className }: DriverRequestFormProps) {
  const [reference, setReference] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DriverRequestFormData>({
    resolver: zodResolver(driverRequestSchema),
    defaultValues: {
      serviceType: "personal-chauffeur",
      durationType: "daily",
      ownVehicle: "yes",
      driverPreference: "any",
      startTime: "08:00",
    },
  });

  const ownVehicle = watch("ownVehicle");
  const serviceType = watch("serviceType");
  const durationType = watch("durationType");

  const onSubmit = () => {
    setReference(generateDriverRequestRef());
    reset();
  };

  if (reference) {
    return (
      <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
          <User className="h-7 w-7 text-emerald-600" aria-hidden />
        </div>
        <h3 className="mt-4 text-xl font-bold text-navy">Request Submitted!</h3>
        <p className="mt-2 text-slate-600">
          We&apos;ll contact you within 2 hours to confirm your driver booking.
        </p>
        <p className="mt-4 font-mono text-lg font-bold text-accent">{reference}</p>
        <p className="mt-2 text-sm text-slate-500">
          Save this reference. Questions? Call{" "}
          <a href={brand.phoneHref} className="font-semibold text-accent">
            {brand.phone}
          </a>
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setReference(null)}
        >
          Submit Another Request
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={cn(
        "rounded-2xl border border-slate-100 bg-white shadow-card",
        compact ? "p-6" : "p-6 lg:p-8",
        className
      )}
      aria-label="Request a driver"
    >
      {!compact && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-navy">Request a Driver</h2>
          <p className="mt-1 text-sm text-slate-500">
            Need a professional driver without renting a car? Fill in the details below.
            We&apos;ll never share your info.
          </p>
        </div>
      )}

      <div className={cn("grid gap-4", compact ? "grid-cols-1" : "sm:grid-cols-2")}>
        <div className={cn(!compact && "sm:col-span-2")}>
          <Label htmlFor="serviceType">Service Type</Label>
          <Select
            value={serviceType}
            onValueChange={(v) =>
              setValue("serviceType", v as DriverRequestFormData["serviceType"])
            }
          >
            <SelectTrigger id="serviceType" aria-label="Service type">
              <SelectValue placeholder="Select service" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="personal-chauffeur">Personal Chauffeur</SelectItem>
              <SelectItem value="corporate">Corporate Driver</SelectItem>
              <SelectItem value="airport-transfer">Airport Transfer</SelectItem>
              <SelectItem value="event">Event & Wedding</SelectItem>
              <SelectItem value="hourly">Hourly Hire</SelectItem>
              <SelectItem value="daily">Full-Day Hire</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="dr-name">Full Name</Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input id="dr-name" className="pl-10" {...register("name")} />
          </div>
          {errors.name && (
            <p className="mt-1 text-xs text-red-500" role="alert">{errors.name.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="dr-phone">Phone</Label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input id="dr-phone" type="tel" className="pl-10" {...register("phone")} />
          </div>
          {errors.phone && (
            <p className="mt-1 text-xs text-red-500" role="alert">{errors.phone.message}</p>
          )}
        </div>

        <div className={cn(!compact && "sm:col-span-2")}>
          <Label htmlFor="dr-email">Email</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input id="dr-email" type="email" className="pl-10" {...register("email")} />
          </div>
          {errors.email && (
            <p className="mt-1 text-xs text-red-500" role="alert">{errors.email.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="durationType">Duration</Label>
          <Select
            value={durationType}
            onValueChange={(v) =>
              setValue("durationType", v as DriverRequestFormData["durationType"])
            }
          >
            <SelectTrigger id="durationType">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="hourly">Hourly</SelectItem>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="multi-day">Multi-day</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="ownVehicle">Using Your Own Vehicle?</Label>
          <Select
            value={ownVehicle}
            onValueChange={(v) =>
              setValue("ownVehicle", v as DriverRequestFormData["ownVehicle"])
            }
          >
            <SelectTrigger id="ownVehicle">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="yes">Yes, my car</SelectItem>
              <SelectItem value="no">No, driver only consultation</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {ownVehicle === "yes" && (
          <div className={cn(!compact && "sm:col-span-2")}>
            <Label htmlFor="vehicleDetails">Vehicle Details (make, model, plate)</Label>
            <div className="relative">
              <Car className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <Input
                id="vehicleDetails"
                className="pl-10"
                placeholder="e.g. Toyota Camry, GR-1234-20"
                {...register("vehicleDetails")}
              />
            </div>
          </div>
        )}

        <div>
          <Label htmlFor="startDate" className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-accent" aria-hidden />
            Start Date
          </Label>
          <Input id="startDate" type="date" {...register("startDate")} />
          {errors.startDate && (
            <p className="mt-1 text-xs text-red-500" role="alert">{errors.startDate.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="startTime" className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-accent" aria-hidden />
            Start Time
          </Label>
          <Input id="startTime" type="time" {...register("startTime")} />
        </div>

        {durationType === "multi-day" && (
          <div>
            <Label htmlFor="endDate">End Date</Label>
            <Input id="endDate" type="date" {...register("endDate")} />
          </div>
        )}

        <div className={cn(!compact && "sm:col-span-2")}>
          <Label htmlFor="pickupLocation" className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden />
            Pick-up Location
          </Label>
          <Input
            id="pickupLocation"
            placeholder="e.g. East Legon, Accra"
            {...register("pickupLocation")}
          />
          {errors.pickupLocation && (
            <p className="mt-1 text-xs text-red-500" role="alert">
              {errors.pickupLocation.message}
            </p>
          )}
        </div>

        <div className={cn(!compact && "sm:col-span-2")}>
          <Label htmlFor="destination">Destination (optional)</Label>
          <Input
            id="destination"
            placeholder="e.g. Kotoka International Airport"
            {...register("destination")}
          />
        </div>

        <div className={cn(!compact && "sm:col-span-2")}>
          <Label htmlFor="driverPreference">Driver Preference</Label>
          <Select
            defaultValue="any"
            onValueChange={(v) =>
              setValue("driverPreference", v as DriverRequestFormData["driverPreference"])
            }
          >
            <SelectTrigger id="driverPreference">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">No preference</SelectItem>
              <SelectItem value="standard">Standard</SelectItem>
              <SelectItem value="executive">Executive / VIP</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className={cn(!compact && "sm:col-span-2")}>
          <Label htmlFor="notes">Additional Notes (optional)</Label>
          <Textarea
            id="notes"
            placeholder="Special requirements, number of passengers, etc."
            {...register("notes")}
          />
        </div>
      </div>

      <Button type="submit" size="lg" className="mt-6 w-full" disabled={isSubmitting}>
        Submit Driver Request
      </Button>
      <p className="mt-3 text-center text-xs text-slate-400">
        Free cancellation up to 24 hours before service · No payment required now
      </p>
    </form>
  );
}
