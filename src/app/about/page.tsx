import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Globe,
  HeartHandshake,
  MapPinned,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "About | TourDen",
  description:
    "Discover TourDen, your travel partner for curated tours, trusted guidance, and memorable tourism experiences.",
};

const STATS = [
  { value: "12+", label: "Years In Tourism" },
  { value: "48+", label: "Destinations Covered" },
  { value: "18K+", label: "Happy Travelers" },
  { value: "4.9/5", label: "Average Rating" },
];

const VALUES = [
  {
    icon: HeartHandshake,
    title: "Human-Centered Service",
    text: "We design every trip around comfort, confidence, and the little details travelers remember most.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Planning",
    text: "From airport pickup to local logistics, we favor dependable partners and transparent itineraries.",
  },
  {
    icon: Globe,
    title: "Authentic Discovery",
    text: "We combine iconic landmarks with meaningful local experiences to create richer journeys.",
  },
];

const EXPERIENCES = [
  {
    title: "Cultural Escapes",
    text: "Guided city stories, heritage landmarks, local markets, and immersive traditions.",
  },
  {
    title: "Nature Adventures",
    text: "Scenic hikes, island routes, wildlife moments, and unforgettable sunrise viewpoints.",
  },
  {
    title: "Luxury Getaways",
    text: "Refined stays, private transfers, curated dining, and elegant leisure experiences.",
  },
];

const STEPS = [
  {
    id: "01",
    title: "Listen First",
    text: "We start with your travel style, budget, group size, and dream destinations.",
  },
  {
    id: "02",
    title: "Curate The Route",
    text: "Our team shapes a smooth itinerary with the right balance of comfort and discovery.",
  },
  {
    id: "03",
    title: "Travel With Confidence",
    text: "You enjoy the journey while we stay available to support every step of the experience.",
  },
];

const TESTIMONIALS = [
  {
    name: "Amina R.",
    role: "Family Traveler",
    quote:
      "Everything felt calm and organized from day one. We explored more and worried less.",
  },
  {
    name: "Daniel M.",
    role: "Adventure Guest",
    quote:
      "The mix of local guidance and polished logistics made the trip feel both exciting and effortless.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f6faf8] text-gray-900">
      <Navbar />

      <main>
        <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0d3e35_0%,#155a3d_55%,#1c7b55_100%)] pt-28 text-white">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute left-[-6rem] top-10 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute right-[-4rem] top-24 h-72 w-72 rounded-full bg-[#9be5b5]/30 blur-3xl" />
            <div className="absolute bottom-[-5rem] left-1/3 h-64 w-64 rounded-full bg-black/20 blur-3xl" />
          </div>

          <div className="relative mx-auto grid max-w-7xl gap-14 px-4 pb-18 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em]">
                <Sparkles className="h-4 w-4" />
                About TourDen
              </div>
              <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                We Build Journeys That Feel Effortless And Memorable.
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/78 sm:text-base">
                TourDen was created for travelers who want more than transport and hotel bookings. We create
                tourism experiences with personality, local insight, and dependable support from planning to return.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f5a4f] transition hover:bg-[#e9f7f1]"
                >
                  Explore Home
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#story"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Our Story
                </a>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {STATS.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-white/15 bg-white/10 px-4 py-5 backdrop-blur-sm">
                    <div className="text-2xl font-extrabold">{stat.value}</div>
                    <div className="mt-1 text-xs uppercase tracking-[0.22em] text-white/65">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative min-h-[520px]">
              <div className="absolute left-0 top-0 h-[68%] w-[72%] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=1200&q=80"
                  alt="Travelers discovering a scenic destination"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 h-[50%] w-[55%] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1000&q=80"
                  alt="Traveler enjoying a coastal tourism experience"
                  fill
                  sizes="(max-width: 1024px) 75vw, 24vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-24 left-8 max-w-xs rounded-[1.5rem] border border-white/20 bg-[#082f2a]/85 p-6 shadow-xl backdrop-blur-md">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#9be5b5]">
                  <Compass className="h-4 w-4" />
                  Travel With Meaning
                </div>
                <p className="mt-3 text-sm leading-6 text-white/78">
                  We mix destination expertise, flexible planning, and warm hospitality so every itinerary feels tailored.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="story" className="bg-white py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#e7f5ef] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f]">
                <MapPinned className="h-4 w-4" />
                Our Story
              </div>
              <h2 className="max-w-lg text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
                Built For Travelers Who Want Beauty, Clarity, And Confidence.
              </h2>
              <p className="text-sm leading-7 text-gray-600 sm:text-base">
                TourDen started from a simple idea: memorable tourism should feel inspiring, not stressful. We saw too
                many journeys that looked beautiful online but lacked structure, support, or local depth once travelers arrived.
              </p>
              <p className="text-sm leading-7 text-gray-600 sm:text-base">
                Our team now works with trusted guides, transport partners, and hospitality providers to turn destination dreams
                into smooth, well-paced itineraries for couples, families, and small groups.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {VALUES.map(({ icon: Icon, title, text }) => (
                <article
                  key={title}
                  className="rounded-[1.75rem] border border-[#e6efeb] bg-[#f8fbfa] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0f5a4f] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-gray-900">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f6faf8] py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="relative min-h-[340px] overflow-hidden rounded-[2rem]">
                <Image
                  src="https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1100&q=80"
                  alt="Mountain tourism destination with scenic road"
                  fill
                  sizes="(max-width: 1024px) 100vw, 28vw"
                  className="object-cover"
                />
              </div>
              <div className="space-y-4">
                <div className="rounded-[2rem] bg-[#0f5a4f] p-7 text-white shadow-lg">
                  <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#9be5b5]">
                    <Star className="h-4 w-4 fill-current" />
                    Why Travelers Choose Us
                  </div>
                  <p className="mt-4 text-sm leading-7 text-white/80">
                    We focus on warm communication, realistic scheduling, and destination curation that feels premium without becoming complicated.
                  </p>
                </div>
                <div className="rounded-[2rem] border border-[#e3ede8] bg-white p-7 shadow-sm">
                  <div className="text-3xl font-extrabold text-[#0f5a4f]">95%</div>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    of our guests say they would book another journey with us or recommend TourDen to a friend.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f] shadow-sm">
                <Users className="h-4 w-4" />
                What We Offer
              </div>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
                Tourism Experiences Designed Around Real Travelers.
              </h2>
              <div className="mt-8 space-y-4">
                {EXPERIENCES.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-[1.5rem] border border-[#e3ede8] bg-white p-6 shadow-sm transition hover:shadow-md"
                  >
                    <div className="flex items-start gap-4">
                      <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#e7f5ef] text-[#0f5a4f]">
                        <Compass className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                        <p className="mt-2 text-sm leading-6 text-gray-600">{item.text}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 text-center">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-[#e7f5ef] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f]">
                <Sparkles className="h-4 w-4" />
                How We Work
              </div>
              <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                A Simple Process That Keeps Travel Exciting And Clear.
              </h2>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {STEPS.map((step) => (
                <article
                  key={step.id}
                  className="rounded-[1.75rem] border border-[#e6efeb] bg-[#f8fbfa] p-7 shadow-sm"
                >
                  <div className="text-sm font-extrabold tracking-[0.25em] text-[#1a6b4a]">{step.id}</div>
                  <h3 className="mt-4 text-xl font-bold text-gray-900">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600">{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f6faf8] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
              <div className="rounded-[2rem] bg-[#0f5a4f] p-8 text-white shadow-xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9be5b5]">
                  <Star className="h-4 w-4 fill-current" />
                  Guest Voices
                </div>
                <h2 className="mt-5 text-3xl font-extrabold leading-tight">
                  The Best Trips Feel Smooth From The First Message.
                </h2>
                <p className="mt-4 text-sm leading-7 text-white/80">
                  Our travelers value the blend of responsive planning, beautiful destinations, and supportive guidance on the ground.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {TESTIMONIALS.map((item) => (
                  <article key={item.name} className="rounded-[2rem] border border-[#e3ede8] bg-white p-7 shadow-sm">
                    <div className="flex gap-1 text-[#1a6b4a]">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star key={index} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="mt-5 text-sm leading-7 text-gray-600">&ldquo;{item.quote}&rdquo;</p>
                    <div className="mt-6 border-t border-[#edf3f0] pt-4">
                      <div className="font-bold text-gray-900">{item.name}</div>
                      <div className="text-sm text-gray-500">{item.role}</div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[2.25rem] bg-[linear-gradient(135deg,#0c3b33_0%,#166347_100%)] px-8 py-12 text-center text-white shadow-2xl sm:px-12">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#9be5b5]">
                <Compass className="h-4 w-4" />
                Start Your Journey
              </div>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                Ready To Travel With A Team That Understands Tourism?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/78 sm:text-base">
                Whether you want a romantic getaway, a family escape, or a destination adventure, TourDen can help shape the experience.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f5a4f] transition hover:bg-[#e9f7f1]"
                >
                  Return Home
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Contact Us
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
