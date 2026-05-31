"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { Review } from "@/types";
import { cn } from "@/lib/utils";

interface TestimonialCarouselProps {
  reviews: Review[];
}

export function TestimonialCarousel({ reviews }: TestimonialCarouselProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const review = reviews[current];

  return (
    <div className="relative mx-auto max-w-3xl">
      <div className="rounded-2xl bg-white p-8 shadow-soft lg:p-10">
        <Quote className="mb-4 h-8 w-8 text-accent/30" aria-hidden />
        <blockquote className="text-lg text-navy lg:text-xl">
          &ldquo;{review.text}&rdquo;
        </blockquote>
        <div className="mt-6 flex items-center gap-4">
          <Image
            src={review.avatar}
            alt={review.author}
            width={48}
            height={48}
            className="rounded-full object-cover"
          />
          <div>
            <p className="font-semibold text-navy">{review.author}</p>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-3.5 w-3.5",
                    i < review.rating
                      ? "fill-amber-400 text-amber-400"
                      : "text-slate-200"
                  )}
                  aria-hidden
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          onClick={() => setCurrent((c) => (c - 1 + reviews.length) % reviews.length)}
          className="rounded-full border border-slate-200 p-2 hover:bg-slate-50"
          aria-label="Previous review"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-2" role="tablist" aria-label="Review navigation">
          {reviews.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === current}
              aria-label={`Review ${i + 1}`}
              onClick={() => setCurrent(i)}
              className={cn(
                "h-2 rounded-full transition-all",
                i === current ? "w-6 bg-accent" : "w-2 bg-slate-200"
              )}
            />
          ))}
        </div>
        <button
          onClick={() => setCurrent((c) => (c + 1) % reviews.length)}
          className="rounded-full border border-slate-200 p-2 hover:bg-slate-50"
          aria-label="Next review"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
