import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarCheck2,
  CarFront,
  Compass,
  Headphones,
  Hotel,
  MapPinned,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Services | TourDen",
  description:
    "Discover TourDen tourism services including custom itinerary planning, bookings, transfers, travel support, and guided experiences.",
};

const SERVICES = [
  {
    icon: Compass,
    title: "Custom Itinerary Design",
    text: "We shape destination routes around your budget, travel style, group size, and desired pace.",
  },
  {
    icon: Hotel,
    title: "Accommodation Booking",
    text: "From boutique stays to premium resorts, we match comfort level with destination character.",
  },
  {
    icon: CarFront,
    title: "Airport & Local Transfers",
    text: "Reliable pickup, private transport, and smooth movement between key tourism moments.",
  },
  {
    icon: Users,
    title: "Group & Family Coordination",
    text: "We simplify logistics for couples, families, and small groups with different travel needs.",
  },
  {
    icon: MapPinned,
    title: "Guided Experiences",
    text: "Local tours, signature landmarks, and cultural activities selected for quality and authenticity.",
  },
  {
    icon: Headphones,
    title: "Travel Support",
    text: "Our team stays available before departure and during the trip when questions or changes appear.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "We Understand Your Plan",
    text: "You tell us where you want to go, who is traveling, and what kind of experience you want.",
  },
  {
    number: "02",
    title: "We Build The Service Mix",
    text: "We combine transport, stays, activities, and support into one polished tourism plan.",
  },
  {
    number: "03",
    title: "You Travel With Confidence",
    text: "Once confirmed, we keep the trip organized and remain available to support the journey.",
  },
];

const HIGHLIGHTS = [
  "Transparent planning with realistic timing and clear trip structure.",
  "Tourism services adapted to beach, city, nature, luxury, and cultural travel.",
  "Warm, human communication instead of generic one-size-fits-all booking support.",
];

const AUDIENCES = [
  {
    title: "For Couples",
    text: "Romantic escapes with elegant pacing, scenic stays, and memorable destination moments.",
  },
  {
    title: "For Families",
    text: "Balanced itineraries with comfort, practical logistics, and activities that suit mixed ages.",
  },
  {
    title: "For Small Groups",
    text: "Smooth organization for friends, corporate retreats, and special-interest tourism journeys.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#f6faf8] text-gray-900">
      <Navbar />

      <main>
        <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0d3e35_0%,#155a3d_58%,#1d7c56_100%)] pt-28 text-white">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute left-[-5rem] top-10 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute right-[-4rem] top-20 h-72 w-72 rounded-full bg-[#9be5b5]/30 blur-3xl" />
            <div className="absolute bottom-[-4rem] left-1/3 h-64 w-64 rounded-full bg-black/20 blur-3xl" />
          </div>

          <div className="relative mx-auto grid max-w-7xl gap-14 px-4 pb-18 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em]">
                <Sparkles className="h-4 w-4" />
                TourDen Services
              </div>

              <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                Tourism Services Designed To Make Travel Feel Smooth.
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                We do more than sell destinations. We help travelers plan, coordinate, book, and enjoy the full experience with confidence.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f5a4f] transition hover:bg-[#e9f7f1]"
                >
                  Talk To Our Team
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/produits"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Packages
                </Link>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  { label: "Core Services", value: "6+" },
                  { label: "Support Window", value: "7 Days" },
                  { label: "Trip Styles", value: "Flexible" },
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl border border-white/15 bg-white/10 px-4 py-5 backdrop-blur-sm">
                    <div className="text-2xl font-extrabold">{item.value}</div>
                    <div className="mt-1 text-xs uppercase tracking-[0.22em] text-white/65">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative min-h-[520px]">
              <div className="absolute left-0 top-0 h-[70%] w-[72%] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80"
                  alt="Traveler with luggage in a tourism setting"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 h-[52%] w-[56%] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80"
                  alt="Road trip view in a travel destination"
                  fill
                  sizes="(max-width: 1024px) 75vw, 24vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-24 left-8 max-w-xs rounded-[1.5rem] border border-white/20 bg-[#082f2a]/85 p-6 shadow-xl backdrop-blur-md">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#9be5b5]">
                  <BriefcaseBusiness className="h-4 w-4" />
                  Practical And Premium
                </div>
                <p className="mt-3 text-sm leading-6 text-white/78">
                  Our services are built around real logistics, beautiful experiences, and dependable communication.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#e7f5ef] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f]">
                  <CalendarCheck2 className="h-4 w-4" />
                  Our Core Services
                </div>
                <h2 className="mt-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  Everything You Need Around The Trip, Not Just The Destination.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-gray-600">
                We combine tourism planning, bookings, local coordination, and travel support into one clear service experience.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {SERVICES.map(({ icon: Icon, title, text }) => (
                <article
                  key={title}
                  className="rounded-[1.8rem] border border-[#e3ede8] bg-[#f8fbfa] p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0f5a4f] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-gray-900">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f6faf8] py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f] shadow-sm">
                <ShieldCheck className="h-4 w-4" />
                Why It Works
              </div>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
                Services Built Around Clarity, Timing, And Traveler Comfort.
              </h2>

              <div className="mt-8 space-y-4">
                {HIGHLIGHTS.map((highlight) => (
                  <div key={highlight} className="flex items-start gap-3 rounded-2xl border border-[#e3ede8] bg-white px-5 py-4 shadow-sm">
                    <span className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#e7f5ef] text-[#0f5a4f]">
                      <ShieldCheck className="h-4 w-4" />
                    </span>
                    <p className="text-sm leading-6 text-gray-600">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {STEPS.map((step) => (
                <article
                  key={step.number}
                  className="rounded-[1.75rem] border border-[#e3ede8] bg-white p-7 shadow-sm"
                >
                  <div className="text-sm font-extrabold tracking-[0.25em] text-[#1a6b4a]">{step.number}</div>
                  <h3 className="mt-4 text-xl font-bold text-gray-900">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600">{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-[#e7f5ef] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f]">
                <Users className="h-4 w-4" />
                Who We Serve
              </div>
              <h2 className="mt-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                Flexible Services For Different Kinds Of Travelers.
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {AUDIENCES.map((item) => (
                <article
                  key={item.title}
                  className="rounded-[1.8rem] border border-[#e3ede8] bg-[#f8fbfa] p-7 shadow-sm transition hover:shadow-md"
                >
                  <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-600">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f6faf8] py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[2.25rem] bg-[linear-gradient(135deg,#0c3b33_0%,#166347_100%)] px-8 py-12 text-center text-white shadow-2xl sm:px-12">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#9be5b5]">
                <Sparkles className="h-4 w-4" />
                Ready To Use Our Services?
              </div>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                Let&apos;s Build The Right Travel Setup For Your Next Journey.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                Tell us what you need, and we&apos;ll help combine planning, bookings, support, and tourism experiences into one clear proposal.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f5a4f] transition hover:bg-[#e9f7f1]"
                >
                  Contact Our Advisors
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/produits"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  View Our Packages
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
