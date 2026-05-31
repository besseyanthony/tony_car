import type { Metadata } from "next";
import { promos } from "@/lib/data/content";
import { DealCard } from "@/components/layout/deal-card";
import { BookingWidget } from "@/components/booking/booking-widget";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Deals & Promotions",
  description: `Save on your next car rental with exclusive ${brand.name} deals and promo codes.`,
};

export default function DealsPage() {
  return (
    <main id="main-content">
      <div className="border-b border-slate-100 bg-light py-12">
        <div className="mx-auto max-w-container px-4 text-center lg:px-8">
          <h1 className="text-3xl font-bold text-navy lg:text-4xl">Deals & Promotions</h1>
          <p className="mt-3 text-slate-500">
            Exclusive savings on your next rental. Apply codes at checkout.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-container px-4 py-12 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {promos.map((promo) => (
            <DealCard key={promo.code} promo={promo} />
          ))}
        </div>

        <div className="mt-16">
          <h2 className="text-center text-2xl font-bold text-navy">
            Ready to save? Start your search
          </h2>
          <div className="mx-auto mt-8 max-w-3xl">
            <BookingWidget variant="compact" />
          </div>
        </div>
      </div>
    </main>
  );
}
