import React from "react";
import { Clock, Users, Star, MapPin } from "lucide-react";

const experiences = [
  {
    title: "Arenal Volcano & Hot Springs",
    location: "La Fortuna",
    duration: "Full Day",
    groupSize: "2-12",
    rating: 4.9,
    price: "$149",
    tag: "Most Popular",
    tagColor: "bg-emerald-500",
    gradient: "from-orange-600/80 to-red-700/80",
    emoji: "🌋",
  },
  {
    title: "Monteverde Cloud Forest Trek",
    location: "Monteverde",
    duration: "6 hours",
    groupSize: "2-8",
    rating: 4.8,
    price: "$89",
    tag: "Eco Tour",
    tagColor: "bg-teal-500",
    gradient: "from-emerald-700/80 to-teal-800/80",
    emoji: "🌿",
  },
  {
    title: "Manuel Antonio Snorkeling",
    location: "Manuel Antonio",
    duration: "4 hours",
    groupSize: "2-6",
    rating: 4.9,
    price: "$79",
    tag: "Family Friendly",
    tagColor: "bg-blue-500",
    gradient: "from-cyan-600/80 to-blue-700/80",
    emoji: "🐠",
  },
  {
    title: "Tortuguero Canal Safari",
    location: "Tortuguero",
    duration: "2 Days",
    groupSize: "2-10",
    rating: 5.0,
    price: "$299",
    tag: "Wildlife",
    tagColor: "bg-amber-500",
    gradient: "from-green-700/80 to-emerald-800/80",
    emoji: "🐢",
  },
  {
    title: "Pacific Sunset Surf Lesson",
    location: "Tamarindo",
    duration: "3 hours",
    groupSize: "1-4",
    rating: 4.7,
    price: "$65",
    tag: "Adventure",
    tagColor: "bg-rose-500",
    gradient: "from-amber-500/80 to-orange-600/80",
    emoji: "🏄",
  },
  {
    title: "Coffee & Chocolate Farm Tour",
    location: "Central Valley",
    duration: "Half Day",
    groupSize: "2-15",
    rating: 4.8,
    price: "$55",
    tag: "Cultural",
    tagColor: "bg-violet-500",
    gradient: "from-amber-800/80 to-yellow-900/80",
    emoji: "☕",
  },
];

export function Experiences() {
  return (
    <section id="experiences" className="relative bg-gray-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600">
            Curated Adventures
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Featured experiences
          </h2>
          <p className="mt-4 text-lg text-gray-500">
            Hand-picked by our local team. Every experience comes with expert guides,
            transportation, and memories that last a lifetime.
          </p>
        </div>

        {/* Experience Cards */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {experiences.map((exp) => (
            <div
              key={exp.title}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              {/* Image area */}
              <div
                className={`relative flex h-48 items-center justify-center bg-gradient-to-br ${exp.gradient}`}
              >
                <span className="text-6xl">{exp.emoji}</span>

                {/* Tag */}
                <span
                  className={`absolute left-4 top-4 rounded-full ${exp.tagColor} px-3 py-1 text-xs font-semibold text-white shadow-sm`}
                >
                  {exp.tag}
                </span>

                {/* Price */}
                <div className="absolute bottom-4 right-4 rounded-lg bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur-sm">
                  <span className="text-lg font-bold text-gray-900">{exp.price}</span>
                  <span className="text-xs text-gray-500">/person</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-base font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors">
                  {exp.title}
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-gray-500">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {exp.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {exp.duration}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {exp.groupSize}
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-semibold text-gray-900">{exp.rating}</span>
                  </div>
                  <a
                    href="#contact"
                    className="rounded-lg bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-600 transition-colors hover:bg-emerald-100"
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
