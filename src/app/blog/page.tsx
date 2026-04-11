import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Compass,
  MapPinned,
  Newspaper,
  Sparkles,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Blog | TourDen",
  description:
    "Read TourDen travel stories, destination inspiration, tourism tips, and curated ideas for your next journey.",
};

type BlogPost = {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
};

const FEATURED_POST: BlogPost = {
  id: 1,
  title: "How To Plan A Tourism Journey That Feels Relaxed From Day One",
  excerpt:
    "The best trips are not only beautiful. They are paced well, supported well, and designed with enough space to actually enjoy the destination.",
  category: "Travel Planning",
  date: "April 11, 2026",
  readTime: "6 min read",
  image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1400&q=80",
};

const POSTS: BlogPost[] = [
  {
    id: 2,
    title: "5 Beach Destinations Perfect For A Calm Luxury Escape",
    excerpt: "A shortlist of refined coastal destinations for travelers who want beauty, comfort, and effortless rhythm.",
    category: "Luxury",
    date: "April 4, 2026",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
  },
  {
    id: 3,
    title: "Why Cultural Travel Creates Stronger Memories Than Fast Tourism",
    excerpt: "Slowing down for heritage, food, local rituals, and guided context often changes the entire quality of a trip.",
    category: "Culture",
    date: "March 28, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=80",
  },
  {
    id: 4,
    title: "What To Ask Before Booking A Family Tour Package",
    excerpt: "Smart questions about logistics, pacing, accommodations, and support can make family travel much smoother.",
    category: "Families",
    date: "March 17, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1200&q=80",
  },
  {
    id: 5,
    title: "Mountain Journeys Vs Coastal Escapes: Which Travel Mood Fits You?",
    excerpt: "Some travelers recharge with altitude and silence, others with sea light and relaxed movement. Here is how to choose.",
    category: "Destination Guide",
    date: "March 9, 2026",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
  },
  {
    id: 6,
    title: "The Value Of Airport Transfers In A Well-Planned Travel Experience",
    excerpt: "One small service can remove a surprising amount of friction from the first and last moments of a trip.",
    category: "Travel Tips",
    date: "February 26, 2026",
    readTime: "3 min read",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80",
  },
  {
    id: 7,
    title: "How To Balance Adventure And Comfort On The Same Itinerary",
    excerpt: "You do not need to choose between excitement and smooth logistics. The best routes often combine both.",
    category: "Adventure",
    date: "February 15, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80",
  },
];

const CATEGORIES = [
  "Travel Planning",
  "Destination Guide",
  "Luxury",
  "Culture",
  "Families",
  "Travel Tips",
];

function MetaRow({ date, readTime }: { date: string; readTime: string }) {
  return (
    <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em] text-gray-500">
      <span className="inline-flex items-center gap-2">
        <CalendarDays className="h-4 w-4 text-[#0f5a4f]" />
        {date}
      </span>
      <span className="inline-flex items-center gap-2">
        <Clock3 className="h-4 w-4 text-[#0f5a4f]" />
        {readTime}
      </span>
    </div>
  );
}

function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="overflow-hidden rounded-[1.8rem] border border-[#e3ede8] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-64">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <span className="inline-flex rounded-full bg-[#e7f5ef] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#0f5a4f]">
          {post.category}
        </span>
        <h2 className="mt-4 text-2xl font-extrabold leading-tight text-gray-900">{post.title}</h2>
        <p className="mt-3 text-sm leading-6 text-gray-600">{post.excerpt}</p>
        <div className="mt-5">
          <MetaRow date={post.date} readTime={post.readTime} />
        </div>
        <Link
          href="/contact"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0f5a4f] transition hover:text-[#155a3d]"
        >
          Discuss This Trip Idea
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

export default function BlogPage() {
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
                TourDen Blog
              </div>

              <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                Stories, Ideas, And Insights For Better Travel.
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                Discover destination inspiration, tourism advice, and practical travel ideas designed to help your next journey feel more meaningful.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/produits"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f5a4f] transition hover:bg-[#e9f7f1]"
                >
                  Explore Packages
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Contact Our Team
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                {CATEGORIES.map((category) => (
                  <span
                    key={category}
                    className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/85 backdrop-blur-sm"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative min-h-[520px]">
              <div className="absolute left-0 top-0 h-[70%] w-[72%] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=1200&q=80"
                  alt="Traveler writing notes for a tourism journey"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 h-[52%] w-[56%] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1000&q=80"
                  alt="Tourism coastline view"
                  fill
                  sizes="(max-width: 1024px) 75vw, 24vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-24 left-8 max-w-xs rounded-[1.5rem] border border-white/20 bg-[#082f2a]/85 p-6 shadow-xl backdrop-blur-md">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#9be5b5]">
                  <Newspaper className="h-4 w-4" />
                  Travel Editorials
                </div>
                <p className="mt-3 text-sm leading-6 text-white/78">
                  We publish ideas that help travelers choose better destinations, pacing, and experiences.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-[#e7f5ef] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f]">
              <Compass className="h-4 w-4" />
              Featured Story
            </div>

            <article className="grid overflow-hidden rounded-[2rem] border border-[#e3ede8] bg-[#f8fbfa] shadow-sm lg:grid-cols-[1.05fr_0.95fr]">
              <div className="relative min-h-[360px]">
                <Image
                  src={FEATURED_POST.image}
                  alt={FEATURED_POST.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-10">
                <span className="inline-flex w-fit rounded-full bg-[#0f5a4f] px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                  {FEATURED_POST.category}
                </span>
                <h2 className="mt-5 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
                  {FEATURED_POST.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">{FEATURED_POST.excerpt}</p>
                <div className="mt-6">
                  <MetaRow date={FEATURED_POST.date} readTime={FEATURED_POST.readTime} />
                </div>
                <Link
                  href="/contact"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#0f5a4f] transition hover:text-[#155a3d]"
                >
                  Build A Similar Journey
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </div>
        </section>

        <section className="bg-[#f6faf8] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f] shadow-sm">
                  <MapPinned className="h-4 w-4" />
                  Latest Articles
                </div>
                <h2 className="mt-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  Inspiration For Travelers Who Want More Than A Checklist.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-gray-600">
                Our blog mixes destination thinking, practical travel tips, and tourism insights that help you plan with more confidence.
              </p>
            </div>

            <div className="grid gap-6 xl:grid-cols-3 md:grid-cols-2">
              {POSTS.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[2.25rem] bg-[linear-gradient(135deg,#0c3b33_0%,#166347_100%)] px-8 py-12 text-center text-white shadow-2xl sm:px-12">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#9be5b5]">
                <Sparkles className="h-4 w-4" />
                Stay Inspired
              </div>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                Want Travel Ideas Tailored To Your Next Destination?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                Explore our packages or contact the team if one of these stories inspires a real journey you want to build.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/produits"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f5a4f] transition hover:bg-[#e9f7f1]"
                >
                  Browse Tour Packages
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Contact TourDen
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
