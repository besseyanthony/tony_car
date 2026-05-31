import type { Metadata } from "next";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Cancellation Policy",
  description: `Cancellation and refund policy for ${brand.name} car rentals.`,
};

export default function CancellationPolicyPage() {
  return (
    <main id="main-content" className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
      <h1 className="text-3xl font-bold text-navy">Cancellation Policy</h1>
      <p className="mt-2 text-sm text-slate-400">Last updated: May 31, 2026</p>

      <div className="mt-8 space-y-6 text-slate-600">
        <section>
          <h2 className="text-xl font-bold text-navy">Free Cancellation</h2>
          <p>
            Cancel your booking free of charge up to 24 hours before your scheduled pick-up
            time. A full refund will be processed to your original payment method within 5-7
            business days.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-navy">Late Cancellation</h2>
          <p>
            Cancellations made within 24 hours of pick-up may incur a one-day rental charge.
            No-shows will be charged the full rental amount.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-navy">Modifications</h2>
          <p>
            You may modify your booking dates, vehicle selection, or pick-up location at no
            additional charge, subject to availability. Price differences may apply for
            vehicle upgrades or date changes during peak periods.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-navy">Weather & Emergencies</h2>
          <p>
            In cases of severe weather or declared emergencies, {brand.name} may waive
            cancellation fees. Contact our 24/7 support line at {brand.phone} for assistance.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-navy">How to Cancel</h2>
          <p>
            Cancel online through your booking confirmation email, call {brand.phone}, or
            email {brand.email}. Please have your booking reference number ready.
          </p>
        </section>
      </div>
    </main>
  );
}
