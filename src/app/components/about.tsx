import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CircleArrowRight,
  MapPin,
  Sparkles,
  UserRound,
} from "lucide-react";

export default function AboutSection() {
  return (
    <section className="py-10 md:py-20 bg-[#f8fbfa]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 md:px-10 lg:px-20 max-w-7xl mx-auto">

        {/* ================= LEFT SIDE ================= */}
        <div className="space-y-6">
          {/* Title */}
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#143d38]">
              <Sparkles className="h-4 w-4" />
              About Us
            </div>

            <h1 className="font-serif text-3xl md:text-5xl leading-tight text-[#111]">
              Your Trusted Travel Partner For You
            </h1>

            <p className="mt-3 text-sm md:text-base text-[#8e9794]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
              tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>
          </div>

          {/* Image + Card */}
          <div className="relative">
            <div className="relative h-[220px] w-full overflow-hidden rounded-xl md:h-[350px]">
              <Image
                src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1300&q=80"
                alt="Travel"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <article className="absolute bottom-[-20px] left-1/2 -translate-x-1/2 w-[90%] md:w-[350px] bg-[#0a3b36] text-white p-4 rounded-xl shadow-xl">
              <p className="text-sm font-semibold">
                Your Trusted Travel Partner.
              </p>

              <p className="mt-2 text-xs text-[#c4d3d0]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>

              <div className="mt-3 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d6e9e5] text-[#0a3b36]">
                  <UserRound className="h-4 w-4" />
                </span>

                <div>
                  <p className="text-xs font-semibold">Sunny Melon</p>
                  <p className="text-[10px] text-[#c4d3d0]">
                    Travel Planner
                  </p>
                </div>

                <span className="ml-auto text-lg font-bold">99</span>
              </div>
            </article>
          </div>
        </div>

        {/* ================= RIGHT SIDE ================= */}
        <div className="space-y-4">

          {/* Images */}
          <div className="grid grid-cols-2 gap-3">
            <div className="relative h-[150px] overflow-hidden rounded-xl md:h-[220px]">
              <Image
                src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=900&q=80"
                alt="Traveler"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative h-[150px] overflow-hidden rounded-xl md:h-[220px]">
              <Image
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
                alt="Beach"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

            {/* Vision */}
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <div className="mb-2 inline-flex items-center gap-2 bg-[#0f5a4f] text-white px-3 py-1 rounded-full text-xs">
                <MapPin className="h-3 w-3" />
                Our Vision
              </div>
              <p className="text-xs text-gray-500">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <div className="mb-2 inline-flex items-center gap-2 bg-[#0f5a4f] text-white px-3 py-1 rounded-full text-xs">
                <MapPin className="h-3 w-3" />
                Our Mission
              </div>
              <p className="text-xs text-gray-500">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>
            </div>

            {/* Stats 1 */}
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0f5a4f] text-white">
                  <UserRound className="h-4 w-4" />
                </span>
                <p className="text-2xl font-bold">20+</p>
              </div>
              <p className="text-sm mt-1">Travel Experience</p>
            </div>

            {/* Stats 2 */}
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0f5a4f] text-white">
                  <MapPin className="h-4 w-4" />
                </span>
                <p className="text-2xl font-bold">50+</p>
              </div>
              <p className="text-sm mt-1">Destinations Covered</p>
            </div>
          </div>

          {/* Text */}
          <p className="text-sm text-gray-500">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis.
          </p>

          {/* Button */}
          <Link
            href="/about"
            className="inline-flex items-center gap-2 bg-[#0f5a4f] text-white px-5 py-2 rounded-full hover:bg-[#0c4a41] transition"
          >
            More About Us
            <span className="bg-white text-[#0f5a4f] rounded-full">
              <CircleArrowRight className="h-4 w-4" />
            </span>
          </Link>
        </div>

      </div>
    </section>
  );
}
