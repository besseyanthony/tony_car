"use client";

import type { InsuranceTier } from "@/types";
import { INSURANCE_DETAILS, INSURANCE_PRICES } from "@/lib/utils/pricing";
import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

const tiers: InsuranceTier[] = ["basic", "standard", "premium"];

interface InsuranceComparisonTableProps {
  selected: InsuranceTier;
  onSelect: (tier: InsuranceTier) => void;
  days?: number;
}

export function InsuranceComparisonTable({
  selected,
  onSelect,
  days = 1,
}: InsuranceComparisonTableProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {tiers.map((tier) => {
        const details = INSURANCE_DETAILS[tier];
        const price = INSURANCE_PRICES[tier] * days;
        const isSelected = selected === tier;

        return (
          <button
            key={tier}
            type="button"
            onClick={() => onSelect(tier)}
            className={cn(
              "rounded-2xl border-2 p-5 text-left transition-all",
              isSelected
                ? "border-accent bg-accent/5 shadow-md"
                : "border-slate-100 hover:border-slate-200"
            )}
            aria-pressed={isSelected}
          >
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-navy">{details.name}</h4>
              {isSelected && (
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent">
                  <Check className="h-3.5 w-3.5 text-white" />
                </div>
              )}
            </div>
            <p className="mt-1 text-2xl font-bold text-navy">
              {price === 0 ? "Included" : formatCurrency(price)}
            </p>
            <p className="text-xs text-slate-400">
              {price > 0 ? `${formatCurrency(INSURANCE_PRICES[tier])}/day` : "Base coverage"}
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Deductible: {details.deductible}
            </p>
            <ul className="mt-4 space-y-2">
              {details.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-xs text-slate-600">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />
                  {feature}
                </li>
              ))}
            </ul>
          </button>
        );
      })}
    </div>
  );
}
