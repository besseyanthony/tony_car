"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Car, Share2, Globe, Mail } from "lucide-react";
import { brand } from "@/lib/brand";
import { newsletterSchema } from "@/lib/validations/booking";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const footerLinks = {
  company: [
    { href: "/hire-driver", label: "Hire a Driver" },
    { href: "/locations", label: "Locations" },
    { href: "/deals", label: "Deals & Promotions" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact Us" },
  ],
  legal: [
    { href: "/terms", label: "Terms of Service" },
    { href: "/privacy", label: "Privacy Policy" },
    { href: "/cancellation-policy", label: "Cancellation Policy" },
  ],
};

export function Footer() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitSuccessful },
    reset,
  } = useForm<{ email: string }>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = () => {
    reset();
  };

  return (
    <footer className="border-t border-slate-100 bg-navy text-white">
      <div className="mx-auto max-w-container px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent">
                <Car className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold">{brand.name}</span>
            </Link>
            <p className="mt-4 text-sm text-slate-300">{brand.tagline}</p>
            <div className="mt-6 flex gap-3">
              <a href={brand.social.twitter} aria-label="Twitter" className="rounded-lg bg-white/10 p-2 hover:bg-white/20">
                <Share2 className="h-4 w-4" />
              </a>
              <a href={brand.social.facebook} aria-label="Facebook" className="rounded-lg bg-white/10 p-2 hover:bg-white/20">
                <Globe className="h-4 w-4" />
              </a>
              <a href={brand.social.instagram} aria-label="Instagram" className="rounded-lg bg-white/10 p-2 hover:bg-white/20">
                <Mail className="h-4 w-4" />
              </a>
              <a href={brand.social.linkedin} aria-label="LinkedIn" className="rounded-lg bg-white/10 p-2 hover:bg-white/20">
                <Share2 className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-300">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-300 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-300">
              Legal
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-300 hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-slate-300">
              Newsletter
            </h3>
            <p className="mb-4 text-sm text-slate-300">
              Get exclusive deals and travel tips. We&apos;ll never share your info.
            </p>
            <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2">
              <Input
                {...register("email")}
                type="email"
                placeholder="Your email"
                className="border-white/20 bg-white/10 text-white placeholder:text-slate-400"
                aria-label="Email for newsletter"
              />
              <Button type="submit" size="sm">
                Join
              </Button>
            </form>
            {errors.email && (
              <p className="mt-1 text-xs text-red-400" role="alert">
                {errors.email.message}
              </p>
            )}
            {isSubmitSuccessful && (
              <p className="mt-2 text-xs text-emerald-400">Thanks for subscribing!</p>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-slate-400">
          <p>&copy; {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
