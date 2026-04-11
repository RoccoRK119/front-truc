import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock3,
  Compass,
  MapPinned,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Produits | TourDen",
  description:
    "Explore TourDen travel products and curated tourism packages for beaches, culture, adventure, and luxury escapes.",
};

type TravelProduct = {
  id: number;
  name: string;
  title: string;
  price: string;
  original: string;
  rating: number;
  reviews: number;
  nights: string;
  days: string;
  discount: string;
  img: string;
  category: string;
  location: string;
  blurb: string;
};

const PRODUCTS: TravelProduct[] = [
  {
    id: 1,
    name: "Maldives",
    title: "Maldives Luxury Escape",
    price: "$180",
    original: "$600",
    rating: 5.0,
    reviews: 325,
    nights: "8 Nights",
    days: "9 Days",
    discount: "10% OFF",
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80",
    category: "Luxury",
    location: "Indian Ocean",
    blurb: "Private beach moments, refined stays, and serene island energy for premium travelers.",
  },
  {
    id: 2,
    name: "Thailand",
    title: "Thailand Adventure Tour",
    price: "$290",
    original: "$900",
    rating: 5.0,
    reviews: 120,
    nights: "3 Nights",
    days: "4 Days",
    discount: "12% OFF",
    img: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1200&q=80",
    category: "Adventure",
    location: "Southeast Asia",
    blurb: "An energetic route with culture, food, island motion, and memorable city rhythm.",
  },
  {
    id: 3,
    name: "Canada",
    title: "Canada's Waterfall",
    price: "$100",
    original: "$900",
    rating: 5.0,
    reviews: 86,
    nights: "6 Nights",
    days: "6 Days",
    discount: "15% OFF",
    img: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=1200&q=80",
    category: "Nature",
    location: "North America",
    blurb: "Fresh air, scenic roads, and dramatic natural landscapes for relaxed explorers.",
  },
  {
    id: 4,
    name: "India",
    title: "India's Taj Mahal",
    price: "$100",
    original: "$860",
    rating: 5.0,
    reviews: 214,
    nights: "6 Nights",
    days: "7 Days",
    discount: "10% OFF",
    img: "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=80",
    category: "Culture",
    location: "South Asia",
    blurb: "A rich cultural journey full of architecture, heritage stories, and vivid local life.",
  },
  {
    id: 5,
    name: "Dubai",
    title: "Dubai City Tour",
    price: "$220",
    original: "$750",
    rating: 4.9,
    reviews: 198,
    nights: "4 Nights",
    days: "5 Days",
    discount: "10% OFF",
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80",
    category: "City",
    location: "Middle East",
    blurb: "Skyline glamour, desert contrast, shopping, and modern hospitality in one itinerary.",
  },
  {
    id: 6,
    name: "Switzerland",
    title: "Swiss Alps Retreat",
    price: "$350",
    original: "$1100",
    rating: 5.0,
    reviews: 162,
    nights: "5 Nights",
    days: "6 Days",
    discount: "12% OFF",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    category: "Nature",
    location: "Europe",
    blurb: "A calm, panoramic escape with alpine views, rail journeys, and fresh mountain air.",
  },
  {
    id: 7,
    name: "Japan",
    title: "Japan Cherry Blossom",
    price: "$280",
    original: "$950",
    rating: 5.0,
    reviews: 301,
    nights: "7 Nights",
    days: "8 Days",
    discount: "15% OFF",
    img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&q=80",
    category: "Seasonal",
    location: "East Asia",
    blurb: "Graceful temples, blossom season beauty, and a polished blend of tradition and motion.",
  },
  {
    id: 8,
    name: "Greece",
    title: "Santorini Sunset Tour",
    price: "$260",
    original: "$880",
    rating: 4.8,
    reviews: 144,
    nights: "5 Nights",
    days: "6 Days",
    discount: "10% OFF",
    img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&q=80",
    category: "Romance",
    location: "Mediterranean",
    blurb: "Whitewashed views, sea light, and sunset-focused travel for couples and dreamers.",
  },
];

const COLLECTIONS = [
  "Luxury Escapes",
  "Adventure Tours",
  "Cultural Journeys",
  "Beach Holidays",
];

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: "Carefully Curated Packages",
    text: "Every travel product is assembled for balance, comfort, and memorable destination moments.",
  },
  {
    icon: Clock3,
    title: "Smooth Itinerary Design",
    text: "We avoid overloaded schedules and build tourism routes that feel exciting but realistic.",
  },
  {
    icon: Users,
    title: "Flexible For Real Travelers",
    text: "Our tours adapt well to couples, families, and small groups with different pacing needs.",
  },
];

function StarRow({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <div className="flex items-center gap-1.5 text-sm">
      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
      <span className="font-semibold text-white">{rating}</span>
      <span className="text-white/60">({reviews})</span>
    </div>
  );
}

function ProductCard({ product }: { product: TravelProduct }) {
  return (
    <article className="overflow-hidden rounded-[1.9rem] border border-[#dfe9e4] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-80">
        <Image
          src={product.img}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/5" />
        <div className="absolute left-5 top-5 flex flex-wrap gap-2">
          <span className="rounded-full bg-[#1a6b4a] px-3 py-1 text-xs font-semibold text-white">
            {product.discount}
          </span>
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            {product.category}
          </span>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/70">
            <MapPinned className="h-4 w-4" />
            {product.location}
          </div>
          <h2 className="mt-3 text-2xl font-extrabold">{product.title}</h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-white/75">{product.blurb}</p>
          <div className="mt-4 flex items-center justify-between gap-4">
            <StarRow rating={product.rating} reviews={product.reviews} />
            <div className="text-xs text-white/65">
              {product.nights} • {product.days}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 p-5">
        <div>
          <div className="text-xs text-gray-400 line-through">{product.original} USD</div>
          <div className="text-lg font-extrabold text-[#0f5a4f]">From {product.price} USD</div>
        </div>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-[#1a6b4a] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#155a3d]"
        >
          Book This Tour
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

export default function ProduitsPage() {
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
                TourDen Products
              </div>

              <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                Travel Products Built For Discovery, Comfort, And Story.
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                Browse our tourism packages for beaches, nature, city energy, culture, and luxury.
                Each tour is shaped to feel beautiful, practical, and easy to book.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f5a4f] transition hover:bg-[#e9f7f1]"
                >
                  Request Custom Offer
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Why Travel With Us
                </Link>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  { label: "Available Tours", value: "8+" },
                  { label: "Top Rating", value: "4.9/5" },
                  { label: "Travel Styles", value: "6" },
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
                  src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80"
                  alt="Traveler looking over a mountain tourism destination"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 h-[52%] w-[56%] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1468413253725-0d5181091126?auto=format&fit=crop&w=1000&q=80"
                  alt="Beach tourism experience with clear water"
                  fill
                  sizes="(max-width: 1024px) 75vw, 24vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-24 left-8 max-w-xs rounded-[1.5rem] border border-white/20 bg-[#082f2a]/85 p-6 shadow-xl backdrop-blur-md">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#9be5b5]">
                  <Compass className="h-4 w-4" />
                  Curated For Real Travelers
                </div>
                <p className="mt-3 text-sm leading-6 text-white/78">
                  From short escapes to longer journeys, our products are designed to feel premium without becoming complicated.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-5 rounded-[2rem] border border-[#e3ede8] bg-[#f8fbfa] p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f]">Collections</div>
                <h2 className="mt-2 text-2xl font-extrabold text-gray-900">Explore Our Main Product Families</h2>
              </div>
              <div className="flex flex-wrap gap-3">
                {COLLECTIONS.map((collection) => (
                  <span
                    key={collection}
                    className="rounded-full border border-[#d7e6df] bg-white px-4 py-2 text-sm font-semibold text-[#0f5a4f]"
                  >
                    {collection}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#f6faf8] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f] shadow-sm">
                  <MapPinned className="h-4 w-4" />
                  Featured Packages
                </div>
                <h2 className="mt-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  Discover The Tours Our Travelers Love Most.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-gray-600">
                These tourism products blend visual beauty, dependable logistics, and clear value for travelers who want a polished experience.
              </p>
            </div>

            <div className="grid gap-6 xl:grid-cols-2">
              {PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-5 lg:grid-cols-3">
              {BENEFITS.map(({ icon: Icon, title, text }) => (
                <article
                  key={title}
                  className="rounded-[1.75rem] border border-[#e3ede8] bg-[#f8fbfa] p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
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
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[2.25rem] bg-[linear-gradient(135deg,#0c3b33_0%,#166347_100%)] px-8 py-12 text-center text-white shadow-2xl sm:px-12">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#9be5b5]">
                <Sparkles className="h-4 w-4" />
                Need Something Custom?
              </div>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                We Can Turn A Product Page Into Your Perfect Itinerary.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                If you like one of these tours but want to adjust dates, hotels, pace, or activities, our team can tailor it for you.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f5a4f] transition hover:bg-[#e9f7f1]"
                >
                  Contact Our Team
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Learn More About TourDen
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
