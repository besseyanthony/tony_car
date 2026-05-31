"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Shield,
  RefreshCw,
  Gauge,
  Headphones,
  Search,
  Car,
  Key,
  User,
  Check,
} from "lucide-react";
import { brand } from "@/lib/brand";
import { getFeaturedVehicles } from "@/lib/data/vehicles";
import { getTopLocations } from "@/lib/data/locations";
import { reviews, faqItems, promos } from "@/lib/data/content";
import { driverBenefits, formatGhs } from "@/lib/data/drivers";
import { BookingWidget } from "@/components/booking/booking-widget";
import { DriverRequestForm } from "@/components/booking/driver-request-form";
import { VehicleCard } from "@/components/vehicles/vehicle-card";
import { SocialProofBar, TrustBadgeBar } from "@/components/layout/trust-badges";
import { TestimonialCarousel } from "@/components/layout/testimonial-carousel";
import { FAQAccordion } from "@/components/layout/faq-accordion";
import { PromoBanner } from "@/components/layout/promo-banner";
import { LocationCard } from "@/components/layout/location-card";
import { Button } from "@/components/ui/button";

const whyChooseUs = [
  {
    icon: Shield,
    title: "Best Price Guarantee",
    description: "Find a lower price? We'll match it and give you 10% off.",
  },
  {
    icon: RefreshCw,
    title: "Flexible Cancellation",
    description: "Free cancellation up to 24 hours before pick-up.",
  },
  {
    icon: Gauge,
    title: "Unlimited Mileage",
    description: "Drive as far as you want with no extra mileage charges.",
  },
  {
    icon: Headphones,
    title: "24/7 Roadside Assistance",
    description: "Help is always a phone call away, anywhere in Accra and Ghana.",
  },
];

const howItWorks = [
  {
    icon: Search,
    step: 1,
    title: "Search",
    description: "Enter your dates and location to see available vehicles.",
  },
  {
    icon: Car,
    step: 2,
    title: "Choose",
    description: "Compare options and pick the perfect car for your trip.",
  },
  {
    icon: Key,
    step: 3,
    title: "Drive",
    description: "Pick up your keys and hit the road. It's that simple.",
  },
];

import { LocalBusinessJsonLd } from "@/components/layout/json-ld";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.5 },
};

export default function HomePage() {
  const featured = getFeaturedVehicles();
  const topLocations = getTopLocations(6);

  return (
    <>
      <LocalBusinessJsonLd />
      <main id="main-content">
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1920&q=80"
            alt=""
            fill
            className="object-cover opacity-30"
            priority
            sizes="100vw"
          />
        </div>
        <div className="relative mx-auto max-w-container px-4 py-16 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-bold leading-tight text-white lg:text-5xl xl:text-6xl">
              Your journey starts with the{" "}
              <span className="text-accent">perfect ride</span>
            </h1>
            <p className="mt-4 text-lg text-slate-300 lg:text-xl">
              Premium car rentals at unbeatable prices. Book in minutes, drive with confidence.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-10 lg:mt-0"
          >
            <BookingWidget variant="hero" />
          </motion.div>
        </div>
      </section>

      <SocialProofBar />

      {/* Featured Vehicles */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-container px-4 lg:px-8">
          <motion.div {...fadeUp} className="text-center">
            <h2 className="text-3xl font-bold text-navy lg:text-4xl">
              Featured Vehicles
            </h2>
            <p className="mt-3 text-slate-500">
              From economy to luxury — find the right car for every journey
            </p>
          </motion.div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((vehicle, i) => (
              <motion.div
                key={vehicle.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <VehicleCard vehicle={vehicle} />
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button variant="outline" size="lg" asChild>
              <Link href="/search">View Full Fleet</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-light py-16 lg:py-24">
        <div className="mx-auto max-w-container px-4 lg:px-8">
          <motion.div {...fadeUp} className="text-center">
            <h2 className="text-3xl font-bold text-navy">Why Choose {brand.name}</h2>
          </motion.div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={item.title}
                {...fadeUp}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="rounded-2xl bg-white p-6 shadow-card"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                  <item.icon className="h-6 w-6 text-accent" aria-hidden />
                </div>
                <h3 className="mt-4 font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-container px-4 lg:px-8">
          <motion.div {...fadeUp} className="text-center">
            <h2 className="text-3xl font-bold text-navy">How It Works</h2>
            <p className="mt-3 text-slate-500">Three simple steps to your next adventure</p>
          </motion.div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {howItWorks.map((item, i) => (
              <motion.div
                key={item.step}
                {...fadeUp}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent text-2xl font-bold text-white">
                  {item.step}
                </div>
                <h3 className="mt-4 text-xl font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hire a Driver */}
      <section className="border-y border-slate-100 bg-navy py-16 lg:py-24">
        <div className="mx-auto max-w-container px-4 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <motion.div {...fadeUp}>
              <div className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-4 py-1.5 text-sm font-semibold text-accent">
                <User className="h-4 w-4" aria-hidden />
                Driver-Only Service
              </div>
              <h2 className="mt-4 text-3xl font-bold text-white lg:text-4xl">
                Need a Driver? Skip the Rental.
              </h2>
              <p className="mt-4 text-slate-300">
                Request a professional, vetted driver for your own vehicle — perfect for
                corporate travel, airport runs, events, or daily errands across Accra.
              </p>
              <ul className="mt-6 space-y-3">
                {driverBenefits.slice(0, 4).map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2 text-sm text-slate-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                    {benefit}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-lg font-bold text-white">
                From {formatGhs(45)}
                <span className="text-base font-normal text-slate-400">/hour</span>
              </p>
              <Button variant="secondary" size="lg" className="mt-6" asChild>
                <Link href="/hire-driver">View All Driver Services</Link>
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
            >
              <DriverRequestForm compact />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="bg-light py-16 lg:py-24">
        <div className="mx-auto max-w-container px-4 lg:px-8">
          <motion.div {...fadeUp} className="text-center">
            <h2 className="text-3xl font-bold text-navy">Pick Up Anywhere</h2>
            <p className="mt-3 text-slate-500">
              Airports and city locations across Accra, Ghana
            </p>
          </motion.div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {topLocations.map((loc) => (
              <LocationCard key={loc.id} location={loc} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button variant="outline" asChild>
              <Link href="/locations">View All Locations</Link>
            </Button>
          </div>
        </div>
      </section>

      <PromoBanner promo={promos[1]} />

      {/* Testimonials */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-container px-4 lg:px-8">
          <motion.div {...fadeUp} className="text-center">
            <h2 className="text-3xl font-bold text-navy">What Our Customers Say</h2>
          </motion.div>
          <div className="mt-10">
            <TestimonialCarousel reviews={reviews.slice(0, 5)} />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-light py-16 lg:py-24">
        <div className="mx-auto max-w-container px-4 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <motion.div {...fadeUp} className="text-center">
              <h2 className="text-3xl font-bold text-navy">Frequently Asked Questions</h2>
            </motion.div>
            <div className="mt-10 rounded-2xl bg-white p-6 shadow-card lg:p-8">
              <FAQAccordion items={faqItems.slice(0, 8)} />
            </div>
            <div className="mt-6 text-center">
              <Button variant="ghost" asChild>
                <Link href="/faq">View All FAQs →</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <TrustBadgeBar />
    </main>
    </>
  );
}
