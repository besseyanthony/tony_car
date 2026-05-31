"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

interface StickyMobileCTAProps {
  label?: string;
  href: string;
  price?: number;
}

export function StickyMobileCTA({
  label = "Book Now",
  href,
  price,
}: StickyMobileCTAProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-100 bg-white p-4 shadow-lg lg:hidden">
      <div className="flex items-center justify-between gap-4">
        {price !== undefined && (
          <div>
            <p className="text-xs text-slate-400">Total</p>
            <p className="text-xl font-bold text-navy">{formatCurrency(price)}</p>
          </div>
        )}
        <Button asChild className="flex-1" size="lg">
          <Link href={href}>{label}</Link>
        </Button>
      </div>
    </div>
  );
}
