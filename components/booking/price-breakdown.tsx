import type { PriceBreakdown as PriceBreakdownType } from "@/lib/utils/pricing";
import { formatCurrency } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

interface PriceBreakdownProps {
  breakdown: PriceBreakdownType;
  compact?: boolean;
}

export function PriceBreakdown({ breakdown, compact = false }: PriceBreakdownProps) {
  return (
    <div className={compact ? "space-y-2 text-sm" : "space-y-3"}>
      <div className="flex justify-between">
        <span className="text-slate-500">
          {formatCurrency(breakdown.basePrice)} × {breakdown.days} day
          {breakdown.days > 1 ? "s" : ""}
        </span>
        <span className="font-medium">{formatCurrency(breakdown.subtotal)}</span>
      </div>
      {breakdown.extrasTotal > 0 && (
        <div className="flex justify-between">
          <span className="text-slate-500">Extras</span>
          <span className="font-medium">{formatCurrency(breakdown.extrasTotal)}</span>
        </div>
      )}
      {breakdown.insuranceTotal > 0 && (
        <div className="flex justify-between">
          <span className="text-slate-500">Insurance</span>
          <span className="font-medium">{formatCurrency(breakdown.insuranceTotal)}</span>
        </div>
      )}
      <div className="flex justify-between">
        <span className="text-slate-500">Service fee</span>
        <span className="font-medium">{formatCurrency(breakdown.serviceFee)}</span>
      </div>
      {breakdown.discount > 0 && (
        <div className="flex justify-between text-emerald-600">
          <span>Promo discount</span>
          <span className="font-medium">-{formatCurrency(breakdown.discount)}</span>
        </div>
      )}
      <div className="flex justify-between">
        <span className="text-slate-500">Taxes & fees</span>
        <span className="font-medium">{formatCurrency(breakdown.tax)}</span>
      </div>
      <Separator />
      <div className="flex justify-between text-lg font-bold text-navy">
        <span>Total</span>
        <span>{formatCurrency(breakdown.total)}</span>
      </div>
      {!compact && (
        <p className="text-xs text-slate-400">
          All prices shown upfront. No surprise fees at checkout.
        </p>
      )}
    </div>
  );
}
