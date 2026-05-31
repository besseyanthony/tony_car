"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Phone, X, Car } from "lucide-react";
import { brand } from "@/lib/brand";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/search", label: "Fleet" },
  { href: "/hire-driver", label: "Hire a Driver" },
  { href: "/locations", label: "Locations" },
  { href: "/deals", label: "Deals" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <div className="mx-auto flex h-16 max-w-container items-center justify-between px-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2" aria-label={`${brand.name} home`}>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent">
            <Car className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold text-navy">{brand.name}</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={brand.phoneHref}
            className="flex items-center gap-2 text-sm font-medium text-navy"
          >
            <Phone className="h-4 w-4 text-accent" />
            {brand.phone}
          </a>
          <Button asChild>
            <Link href="/search">Book Now</Link>
          </Button>
        </div>

        <button
          className="rounded-lg p-2 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div
        className={cn(
          "border-t border-slate-100 bg-white lg:hidden",
          mobileOpen ? "block" : "hidden"
        )}
      >
        <nav className="flex flex-col px-4 py-4" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-3 text-sm font-medium text-navy hover:bg-slate-50"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={brand.phoneHref}
            className="flex items-center gap-2 px-3 py-3 text-sm font-medium text-navy"
          >
            <Phone className="h-4 w-4 text-accent" />
            {brand.phone}
          </a>
          <Button asChild className="mt-2">
            <Link href="/search" onClick={() => setMobileOpen(false)}>
              Book Now
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
