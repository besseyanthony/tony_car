import type { Promo } from "@/types";
import { formatDate } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tag } from "lucide-react";

interface DealCardProps {
  promo: Promo;
}

export function DealCard({ promo }: DealCardProps) {
  const discountLabel =
    promo.type === "percentage"
      ? `${promo.discount}% OFF`
      : `$${promo.discount} OFF`;

  return (
    <Card className="overflow-hidden transition-shadow hover:shadow-soft">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10">
            <Tag className="h-6 w-6 text-accent" aria-hidden />
          </div>
          <Badge variant="success">{discountLabel}</Badge>
        </div>
        <h3 className="mt-4 text-lg font-bold text-navy">{promo.description}</h3>
        <p className="mt-2 font-mono text-sm font-bold text-accent">{promo.code}</p>
        <p className="mt-3 text-xs text-slate-400">
          Expires {formatDate(promo.expiry)}
        </p>
        <p className="mt-2 text-xs text-slate-500">{promo.terms}</p>
      </CardContent>
    </Card>
  );
}
