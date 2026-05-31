import type { Metadata } from "next";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${brand.name} car rentals.`,
};

export default function TermsPage() {
  return (
    <main id="main-content" className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
      <h1 className="text-3xl font-bold text-navy">Terms of Service</h1>
      <p className="mt-2 text-sm text-slate-400">Last updated: May 31, 2026</p>

      <div className="prose prose-slate mt-8 max-w-none space-y-6 text-slate-600">
        <section>
          <h2 className="text-xl font-bold text-navy">1. Agreement to Terms</h2>
          <p>
            By accessing or using {brand.name}&apos;s car rental services, you agree to be bound by
            these Terms of Service. If you do not agree, please do not use our services.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-navy">2. Eligibility</h2>
          <p>
            Renters must be at least 21 years of age with a valid driver&apos;s license and a
            major credit card in their name. Additional requirements may apply for certain
            vehicle categories.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-navy">3. Rental Agreement</h2>
          <p>
            Each rental constitutes a separate agreement between you and {brand.name}. The rental
            agreement signed at pick-up supplements these terms and governs the specific rental
            transaction.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-navy">4. Payment & Fees</h2>
          <p>
            All quoted prices include applicable taxes and fees unless otherwise stated. A
            refundable security deposit may be required at pick-up. Late returns, fuel charges,
            and toll violations may incur additional fees.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-navy">5. Vehicle Use</h2>
          <p>
            Vehicles may only be operated by authorized drivers listed on the rental agreement.
            Prohibited uses include off-road driving, racing, and transport of hazardous materials.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-navy">6. Limitation of Liability</h2>
          <p>
            {brand.name} shall not be liable for indirect, incidental, or consequential damages
            arising from the use of our services, except where prohibited by law.
          </p>
        </section>
      </div>
    </main>
  );
}
