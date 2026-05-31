import { Shield, Lock, Star, Award } from "lucide-react";

const badges = [
  { icon: Lock, label: "SSL Secure" },
  { icon: Shield, label: "Secure Booking" },
  { icon: Star, label: "Verified Reviews" },
  { icon: Award, label: "Industry Certified" },
];

export function TrustBadgeBar() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 py-4">
      {badges.map(({ icon: Icon, label }) => (
        <div key={label} className="flex items-center gap-2 text-sm text-slate-500">
          <Icon className="h-4 w-4 text-accent" aria-hidden />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

export function SocialProofBar() {
  return (
    <div className="border-y border-slate-100 bg-light py-4">
      <div className="mx-auto flex max-w-container flex-wrap items-center justify-center gap-4 px-4 text-sm text-slate-600 lg:gap-8">
        <span className="font-semibold text-navy">
          Trusted by 50,000+ drivers
        </span>
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="h-4 w-4 fill-amber-400 text-amber-400"
              aria-hidden
            />
          ))}
          <span className="ml-1 font-medium">4.8</span>
        </div>
        <span>12,000+ verified reviews</span>
      </div>
    </div>
  );
}
