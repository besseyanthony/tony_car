import type { Metadata } from "next";
import Link from "next/link";
import { Check, User, Phone } from "lucide-react";
import { brand } from "@/lib/brand";
import { driverServices, driverBenefits, formatGhs } from "@/lib/data/drivers";
import { DriverRequestForm } from "@/components/booking/driver-request-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Hire a Driver",
  description: `Request a professional driver in Accra without renting a car. ${brand.name} offers chauffeur, corporate, and hourly driver services across Ghana.`,
};

export default function HireDriverPage() {
  return (
    <main id="main-content">
      <div className="border-b border-slate-100 bg-navy py-16 text-white lg:py-20">
        <div className="mx-auto max-w-container px-4 text-center lg:px-8">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent">
            <User className="h-7 w-7" aria-hidden />
          </div>
          <h1 className="text-3xl font-bold lg:text-4xl">Hire a Driver Only</h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Need a professional driver for your own vehicle? Request a vetted chauffeur
            for personal, corporate, airport, or event use across Accra and Ghana.
          </p>
          <a
            href={brand.phoneHref}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-accent"
          >
            <Phone className="h-4 w-4" />
            Or call {brand.phone}
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-container px-4 py-12 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <DriverRequestForm />
          </div>

          <aside className="lg:col-span-2">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-2xl bg-light p-6">
                <h2 className="font-bold text-navy">Why hire a driver?</h2>
                <ul className="mt-4 space-y-3">
                  {driverBenefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2 text-sm text-slate-600">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-card">
                <h2 className="font-bold text-navy">How it works</h2>
                <ol className="mt-4 space-y-4 text-sm text-slate-600">
                  <li>
                    <span className="font-bold text-accent">1.</span> Submit your request
                    with dates and location
                  </li>
                  <li>
                    <span className="font-bold text-accent">2.</span> We confirm availability
                    within 2 hours
                  </li>
                  <li>
                    <span className="font-bold text-accent">3.</span> Your assigned driver
                    arrives at pick-up
                  </li>
                </ol>
              </div>
            </div>
          </aside>
        </div>

        <section className="mt-16">
          <h2 className="text-center text-2xl font-bold text-navy">Driver Services & Rates</h2>
          <p className="mt-2 text-center text-slate-500">
            Transparent pricing — final quote confirmed before booking
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {driverServices.map((service) => (
              <Card key={service.id} className="transition-shadow hover:shadow-soft">
                <CardContent className="p-6">
                  <h3 className="font-bold text-navy">{service.title}</h3>
                  <p className="mt-2 text-sm text-slate-500">{service.description}</p>
                  <p className="mt-4 text-lg font-bold text-accent">
                    From {formatGhs(service.priceFrom)}
                    <span className="text-sm font-normal text-slate-400">/{service.unit}</span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <div className="mt-12 rounded-2xl bg-accent/5 p-8 text-center">
          <p className="text-slate-600">
            Also need a vehicle?{" "}
            <Button variant="link" className="p-0" asChild>
              <Link href="/search">Browse our rental fleet →</Link>
            </Button>
          </p>
        </div>
      </div>
    </main>
  );
}
