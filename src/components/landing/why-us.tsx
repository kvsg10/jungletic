import React from "react";
import { Shield, Heart, Leaf, Headphones, Award, Sparkles } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "100% Safe & Insured",
    description: "Every rental and tour is fully insured. We partner with certified operators who meet international safety standards.",
  },
  {
    icon: Heart,
    title: "Local Expertise",
    description: "Our team lives here. We know the hidden waterfalls, the best casados in town, and the roads Google Maps hasn't found yet.",
  },
  {
    icon: Leaf,
    title: "Eco-Conscious",
    description: "We're committed to sustainable tourism. Carbon-offset trips, eco-lodges, and partnerships with conservation projects.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "WhatsApp, phone, or in person — we're always available. Flat tire at midnight? We've got you covered.",
  },
  {
    icon: Award,
    title: "Best Price Guarantee",
    description: "No middleman markup. We work directly with local operators to give you authentic experiences at fair prices.",
  },
  {
    icon: Sparkles,
    title: "Custom Itineraries",
    description: "Tell us your dream trip and we'll build it. Honeymoon, family adventure, solo exploration — we tailor everything.",
  },
];

export function WhyUs() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#0a1a0f] py-24">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute left-1/4 top-0 h-[400px] w-[400px] rounded-full bg-emerald-500/5 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-[300px] w-[300px] rounded-full bg-teal-500/5 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-400">
            Why Jungletic
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            We don&apos;t just plan trips.{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
              We create stories.
            </span>
          </h2>
          <p className="mt-4 text-lg text-white/50">
            Born in Costa Rica, built for travelers who want more than the tourist checklist.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="group rounded-2xl border border-white/5 bg-white/[0.03] p-7 backdrop-blur-sm transition-all duration-300 hover:border-emerald-500/20 hover:bg-white/[0.06]"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 transition-colors group-hover:bg-emerald-500/20">
                <reason.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-white">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/50">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 gap-8 rounded-2xl border border-white/5 bg-white/[0.02] p-8 backdrop-blur-sm sm:grid-cols-4">
          {[
            { value: "500+", label: "Happy Travelers" },
            { value: "50+", label: "Unique Experiences" },
            { value: "4.9★", label: "Average Rating" },
            { value: "7", label: "Provinces Covered" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-white/40">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
