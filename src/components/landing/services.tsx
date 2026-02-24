import React from "react";
import {
  Car,
  Mountain,
  Home,
  Ship,
  Camera,
  Utensils,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Car,
    title: "Vehicle Rentals",
    description:
      "4x4 SUVs, ATVs, and scooters ready for any terrain. GPS-equipped and fully insured for your peace of mind.",
    color: "from-emerald-500 to-teal-500",
    shadowColor: "shadow-emerald-500/20",
  },
  {
    icon: Mountain,
    title: "Adventure Tours",
    description:
      "Zip-lining through cloud forests, volcano hikes, white-water rafting, and more. Guided by certified local experts.",
    color: "from-amber-500 to-orange-500",
    shadowColor: "shadow-amber-500/20",
  },
  {
    icon: Home,
    title: "Vacation Rentals",
    description:
      "Handpicked jungle lodges, beachfront villas, and eco-cabins. From rustic charm to luxury retreats.",
    color: "from-violet-500 to-purple-500",
    shadowColor: "shadow-violet-500/20",
  },
  {
    icon: Ship,
    title: "Water Activities",
    description:
      "Surfing lessons, snorkeling trips, deep-sea fishing, and sunset catamaran cruises along the Pacific and Caribbean.",
    color: "from-cyan-500 to-blue-500",
    shadowColor: "shadow-cyan-500/20",
  },
  {
    icon: Camera,
    title: "Wildlife & Nature",
    description:
      "Guided birdwatching, night jungle walks, turtle nesting tours, and photography-focused wildlife expeditions.",
    color: "from-rose-500 to-pink-500",
    shadowColor: "shadow-rose-500/20",
  },
  {
    icon: Utensils,
    title: "Local Experiences",
    description:
      "Coffee farm tours, cooking classes with local chefs, chocolate making, and authentic Tico cultural immersions.",
    color: "from-lime-500 to-green-500",
    shadowColor: "shadow-lime-500/20",
  },
];

export function Services() {
  return (
    <section id="services" className="relative bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600">
            What We Offer
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Everything you need for an unforgettable trip
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            From the moment you arrive to the moment you leave, we handle every detail
            so you can focus on making memories.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${service.color} shadow-lg ${service.shadowColor}`}
              >
                <service.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-gray-900">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                {service.description}
              </p>
              <div className="mt-5">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600 transition-colors hover:text-emerald-700"
                >
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
