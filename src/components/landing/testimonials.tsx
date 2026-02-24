import React from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Emily & Mark Thompson",
    location: "Austin, Texas",
    text: "Jungletic made our honeymoon absolutely magical. From the private waterfall hike to the sunset dinner on the beach, every detail was perfect. We didn't have to think about a single thing.",
    rating: 5,
    initials: "ET",
    trip: "Honeymoon Package",
  },
  {
    name: "David Chen",
    location: "Vancouver, Canada",
    text: "I've traveled all over Central America, and Jungletic is by far the best service I've used. Their local knowledge is unmatched. They took me to spots I never would have found on my own.",
    rating: 5,
    initials: "DC",
    trip: "Adventure Week",
  },
  {
    name: "Sophie Laurent",
    location: "Paris, France",
    text: "The 4x4 rental was in perfect condition and the GPS was a lifesaver on those mountain roads. When we got a flat tire, their support team was there in 30 minutes. Incredible service.",
    rating: 5,
    initials: "SL",
    trip: "Self-Drive Tour",
  },
  {
    name: "The Rodriguez Family",
    location: "Miami, Florida",
    text: "We brought our 3 kids (ages 5, 8, and 12) and Jungletic planned the perfect family trip. Every activity was age-appropriate and our guide was so patient with the little ones. Already planning our return!",
    rating: 5,
    initials: "RF",
    trip: "Family Adventure",
  },
];

export function Testimonials() {
  return (
    <section id="reviews" className="relative bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Stories from the jungle
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Don&apos;t just take our word for it. Here&apos;s what our adventurers have to say.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="relative rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all hover:shadow-md"
            >
              {/* Quote Icon */}
              <Quote className="absolute right-6 top-6 h-8 w-8 text-emerald-100" />

              {/* Stars */}
              <div className="flex gap-0.5">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Text */}
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-xs font-bold text-white">
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-500">
                    {t.location} · {t.trip}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
