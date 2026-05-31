import type { Metadata } from "next";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${brand.name} car rentals.`,
};

export default function PrivacyPage() {
  return (
    <main id="main-content" className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
      <h1 className="text-3xl font-bold text-navy">Privacy Policy</h1>
      <p className="mt-2 text-sm text-slate-400">Last updated: May 31, 2026</p>

      <div className="mt-8 space-y-6 text-slate-600">
        <section>
          <h2 className="text-xl font-bold text-navy">Information We Collect</h2>
          <p>
            We collect personal information you provide during booking, including name, email,
            phone number, driver&apos;s license details, and payment information. We also collect
            usage data through cookies and analytics tools.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-navy">How We Use Your Information</h2>
          <p>
            Your information is used to process bookings, communicate about your rental, improve
            our services, and send promotional offers (with your consent). We never sell your
            personal data to third parties.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-navy">Data Security</h2>
          <p>
            We implement industry-standard security measures including SSL encryption, secure
            payment processing, and regular security audits to protect your data.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-navy">Your Rights</h2>
          <p>
            You may request access to, correction of, or deletion of your personal data by
            contacting us at {brand.email}, in accordance with Ghana&apos;s Data Protection Act.
          </p>
        </section>
        <section>
          <h2 className="text-xl font-bold text-navy">Contact</h2>
          <p>
            For privacy-related inquiries, contact our Data Protection Officer at{" "}
            {brand.email}.
          </p>
        </section>
      </div>
    </main>
  );
}
