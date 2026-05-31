import Link from "next/link";
import { ArrowRight, Tag } from "lucide-react";
import type { Promo } from "@/types";
import { Button } from "@/components/ui/button";

interface PromoBannerProps {
  promo?: Promo;
}

export function PromoBanner({ promo }: PromoBannerProps) {
  const discount = promo?.description ?? "15% off weekly rentals";
  const code = promo?.code ?? "WEEKLY15";

  return (
    <section className="bg-accent py-12 text-white">
      <div className="mx-auto flex max-w-container flex-col items-center gap-6 px-4 text-center lg:flex-row lg:justify-between lg:text-left lg:px-8">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20">
            <Tag className="h-7 w-7" aria-hidden />
          </div>
          <div>
            <h2 className="text-2xl font-bold lg:text-3xl">{discount}</h2>
            <p className="mt-1 text-blue-100">
              Use code <span className="font-bold text-white">{code}</span> at checkout
            </p>
          </div>
        </div>
        <Button
          variant="secondary"
          size="lg"
          className="bg-white text-accent hover:bg-blue-50"
          asChild
        >
          <Link href="/deals">
            View All Deals
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
