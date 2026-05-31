import type { Metadata } from "next";
import { faqItems } from "@/lib/data/content";
import { FAQAccordion } from "@/components/layout/faq-accordion";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Find answers to common questions about car rentals, insurance, policies, and more at ${brand.name}.`,
};

export default function FAQPage() {
  return (
    <main id="main-content">
      <div className="border-b border-slate-100 bg-light py-12">
        <div className="mx-auto max-w-container px-4 text-center lg:px-8">
          <h1 className="text-3xl font-bold text-navy lg:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 text-slate-500">
            Everything you need to know about renting with {brand.name}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
        <div className="rounded-2xl bg-white p-6 shadow-card lg:p-8">
          <FAQAccordion items={faqItems} />
        </div>
      </div>
    </main>
  );
}
