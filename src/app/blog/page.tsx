"use client";

import { motion, Variants } from "framer-motion";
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
  title: "Comment Planifier un Voyage Serein dès le Premier Jour",
  excerpt:
    "Les meilleurs voyages ne sont pas seulement beaux. Ils sont bien rythmés, accompagnés et conçus pour laisser place à l'émerveillement.",
  category: "Planification",
  date: "11 Avril 2026",
  readTime: "6 min de lecture",
  image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1400&q=80",
};

const POSTS: BlogPost[] = [
  {
    id: 2,
    title: "5 Destinations Balnéaires pour une Évasion de Luxe",
    excerpt: "Une sélection de côtes raffinées pour les voyageurs en quête de beauté, de confort et de calme.",
    category: "Luxe",
    date: "4 Avril 2026",
    readTime: "4 min de lecture",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
  },
  {
    id: 3,
    title: "Pourquoi le Voyage Culturel laisse des Souvenirs plus Durables",
    excerpt: "Prendre le temps de découvrir le patrimoine, la gastronomie et les rituels locaux change la nature même du séjour.",
    category: "Culture",
    date: "28 Mars 2026",
    readTime: "5 min de lecture",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=80",
  },
  {
    id: 4,
    title: "Les questions à poser avant de réserver un séjour en famille",
    excerpt: "Logistique, rythme, hébergement... Des détails simples qui font toute la différence pour voyager avec des enfants.",
    category: "Familles",
    date: "17 Mars 2026",
    readTime: "5 min de lecture",
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1200&q=80",
  },
  {
    id: 5,
    title: "Montagne ou Mer : Quelle ambiance pour vos prochaines vacances ?",
    excerpt: "Certains se ressourcent avec l'altitude et le silence, d'autres par la lumière marine. Voici comment choisir.",
    category: "Inspiration",
    date: "9 Mars 2026",
    readTime: "4 min de lecture",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
  },
  {
    id: 6,
    title: "L'Importance des Transferts dans une Expérience Sans Stress",
    excerpt: "Un petit service qui élimine beaucoup de frictions dès les premiers et derniers instants du voyage.",
    category: "Conseils",
    date: "26 Février 2026",
    readTime: "3 min de lecture",
    image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80",
  },
  {
    id: 7,
    title: "Concilier Aventure et Confort sur un même Itinéraire",
    excerpt: "Plus besoin de choisir entre adrénaline et logistique fluide. Les meilleurs parcours marient les deux.",
    category: "Adventure",
    date: "15 Février 2026",
    readTime: "5 min de lecture",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200&q=80",
  },
];

const CATEGORIES = [
  "Planification",
  "Inspiration",
  "Luxe",
  "Culture",
  "Familles",
  "Conseils",
];

const smoothFadeIn: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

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

function BlogCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <motion.article
      variants={smoothFadeIn}
      custom={index}
      whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgb(0 0 0 / 0.10)" }}
      className="overflow-hidden rounded-[1.8rem] border border-[#e3ede8] bg-white shadow-sm transition-shadow"
    >
      <div className="relative h-64 overflow-hidden">
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full w-full"
        >
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover"
          />
        </motion.div>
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
          Discuter de cette Idée
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </motion.article>
  );
}

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[#f6faf8] text-gray-900">
      <Navbar />

      <motion.main initial="hidden" animate="visible" variants={containerVariants}>

        {/* HERO */}
        <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0d3e35_0%,#155a3d_58%,#1d7c56_100%)] pt-28 text-white">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute left-[-5rem] top-10 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute right-[-4rem] top-20 h-72 w-72 rounded-full bg-[#9be5b5]/30 blur-3xl" />
            <div className="absolute bottom-[-4rem] left-1/3 h-64 w-64 rounded-full bg-black/20 blur-3xl" />
          </div>

          <div className="relative mx-auto grid max-w-7xl gap-14 px-4 pb-18 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
            <motion.div variants={smoothFadeIn} className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em]">
                <Sparkles className="h-4 w-4" />
                Le Blog TourDen
              </div>

              <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                Récits, Inspirations et Conseils pour Voyager Mieux.
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                Découvrez des idées de destinations et des conseils pratiques conçus pour donner plus de sens à votre prochain périple.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/produits"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f5a4f] transition hover:bg-[#e9f7f1]"
                  >
                    Explorer nos Offres
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ backgroundColor: "rgba(255,255,255,0.12)" }} className="rounded-full">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Contacter l&apos;Équipe
                  </Link>
                </motion.div>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="mt-10 flex flex-wrap gap-3"
              >
                {CATEGORIES.map((category) => (
                  <motion.span
                    variants={smoothFadeIn}
                    whileHover={{ scale: 1.08, backgroundColor: "rgba(255,255,255,0.18)" }}
                    key={category}
                    className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/85 backdrop-blur-sm cursor-default transition-colors"
                  >
                    {category}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative min-h-[520px]"
            >
              <div className="absolute left-0 top-0 h-[70%] w-[72%] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=1200&q=80"
                  alt="Voyageur prenant des notes pendant son périple"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 h-[52%] w-[56%] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1000&q=80"
                  alt="Vue d'un littoral magnifique"
                  fill
                  sizes="(max-width: 1024px) 75vw, 24vw"
                  className="object-cover"
                />
              </div>
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.4 }}
                className="absolute bottom-24 left-8 max-w-xs rounded-[1.5rem] border border-white/20 bg-[#082f2a]/85 p-6 shadow-xl backdrop-blur-md"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-[#9be5b5]">
                  <Newspaper className="h-4 w-4" />
                  Éditos Voyage
                </div>
                <p className="mt-3 text-sm leading-6 text-white/80">
                  Nous partageons des idées pour vous aider à mieux choisir vos destinations, votre rythme et vos expériences.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ARTICLE À LA UNE */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={smoothFadeIn}
              className="mb-8 inline-flex items-center gap-2 rounded-full bg-[#e7f5ef] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f]"
            >
              <Compass className="h-4 w-4" />
              À la Une
            </motion.div>

            <motion.article
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={smoothFadeIn}
              whileHover={{ boxShadow: "0 30px 60px -15px rgb(0 0 0 / 0.10)" }}
              className="grid overflow-hidden rounded-[2rem] border border-[#e3ede8] bg-[#f8fbfa] shadow-sm lg:grid-cols-[1.05fr_0.95fr]"
            >
              <div className="relative min-h-[360px] overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.04 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={FEATURED_POST.image}
                    alt={FEATURED_POST.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </motion.div>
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
                  Créer un Voyage Similaire
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.article>
          </div>
        </section>

        {/* GRILLE D'ARTICLES */}
        <section className="bg-[#f6faf8] py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={smoothFadeIn}
              className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f] shadow-sm">
                  <MapPinned className="h-4 w-4" />
                  Derniers Articles
                </div>
                <h2 className="mt-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  L&apos;inspiration pour ceux qui veulent plus qu&apos;une simple liste.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-gray-600">
                Notre blog mêle réflexion sur les destinations, conseils pratiques et analyses pour vous aider à partir en toute confiance.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
            >
              {POSTS.map((post, index) => (
                <BlogCard key={post.id} post={post} index={index} />
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={smoothFadeIn}
              className="rounded-[2.25rem] bg-[linear-gradient(135deg,#0c3b33_0%,#166347_100%)] px-8 py-12 text-center text-white shadow-2xl sm:px-12"
            >
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#9be5b5]">
                <Sparkles className="h-4 w-4" />
                Restez Inspiré
              </div>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                Besoin d&apos;idées personnalisées pour votre prochain départ ?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                Explorez nos forfaits ou contactez notre équipe si l&apos;un de ces récits vous inspire un voyage réel à construire.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/produits"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f5a4f] transition hover:bg-[#e9f7f1]"
                  >
                    Parcourir nos Forfaits
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ backgroundColor: "rgba(255,255,255,0.12)" }} className="rounded-full">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Contacter TourDen
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      </motion.main>

      <Footer />
    </div>
  );
}
