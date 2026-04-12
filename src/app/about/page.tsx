"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Globe,
  HeartHandshake,
  MapPinned,
  ShieldCheck,
  Mountain,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const STATS = [
  { value: "12+", label: "Ans d'Expertise" },
  { value: "48+", label: "Destinations" },
  { value: "18K+", label: "Voyageurs Heureux" },
  { value: "4.9/5", label: "Note Moyenne" },
];

const VALUES = [
  {
    icon: HeartHandshake,
    title: "Service à Visage Humain",
    text: "Nous concevons chaque voyage autour du confort, de la confiance et des petits détails inoubliables.",
  },
  {
    icon: ShieldCheck,
    title: "Planification Fiable",
    text: "Du transfert aéroport à la logistique locale, nous privilégions des partenaires de confiance et des itinéraires clairs.",
  },
  {
    icon: Globe,
    title: "Découverte Authentique",
    text: "Nous marions sites emblématiques et expériences locales pour créer des voyages d'une richesse rare.",
  },
];

const EXPERIENCES = [
  {
    icon: Compass,
    title: "Escapades Culturelles",
    text: "Visites guidées, sites historiques, marchés locaux et immersion dans les traditions.",
  },
  {
    icon: Mountain,
    title: "Aventures en Nature",
    text: "Randonnées panoramiques, routes insulaires, faune sauvage et levers de soleil inoubliables.",
  },
  {
    icon: Sparkles,
    title: "Séjours de Luxe",
    text: "Hôtels raffinés, transferts privés, gastronomie et expériences de loisirs exclusives.",
  },
];

const STEPS = [
  {
    id: "01",
    title: "Écouter d'abord",
    text: "Nous partons de votre style de voyage, votre budget, votre groupe et vos destinations de rêve.",
  },
  {
    id: "02",
    title: "Tracer la Route",
    text: "Notre équipe dessine un itinéraire fluide, trouvant le juste équilibre entre confort et exploration.",
  },
  {
    id: "03",
    title: "Voyager Serein",
    text: "Vous profitez pleinement du périple pendant que nous restons disponibles à chaque instant.",
  },
];

const TESTIMONIALS = [
  {
    name: "Amina R.",
    role: "Voyage en Famille",
    quote:
      "Tout était calme et organisé dès le premier jour. Nous avons plus exploré et moins stressé.",
  },
  {
    name: "Daniel M.",
    role: "Aventurier",
    quote:
      "Le mélange entre expertise locale et logistique parfaite a rendu le voyage aussi excitant que fluide.",
  },
];

const smoothFadeIn: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#f6faf8] text-gray-900">
      <Navbar />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 1 } }}
      >
        {/* ✅ SECTION HERO */}
        <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0d3e35_0%,#155a3d_55%,#1c7b55_100%)] pt-28 text-white">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute left-[-6rem] top-10 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute right-[-4rem] top-24 h-72 w-72 rounded-full bg-[#9be5b5]/30 blur-3xl" />
            <div className="absolute bottom-[-5rem] left-1/3 h-64 w-64 rounded-full bg-black/20 blur-3xl" />
          </div>

          <div className="relative mx-auto grid max-w-7xl gap-14 px-4 pb-18 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
            {/* ✅ CORRECTION 1 : suppression du className dupliqué */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={smoothFadeIn}
              className="max-w-2xl"
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em]">
                <Sparkles className="h-4 w-4" />
                L&apos;Univers TourDen
              </div>
              <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                Nous créons des voyages fluides et mémorables.
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                TourDen est né pour les voyageurs qui cherchent plus que de simples réservations. Nous créons des expériences avec une âme, une expertise locale et un soutien sans faille.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {/* ✅ CORRECTION 2 : Link dupliqué supprimé */}
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f5a4f] transition hover:bg-[#e9f7f1]"
                  >
                    Explore Home
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>

                {/* ✅ CORRECTION 3 : motion.div mal imbriqué corrigé */}
                <motion.div whileHover={{ backgroundColor: "rgba(255,255,255,0.15)" }} className="rounded-full">
                  <a
                    href="#story"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Our Story
                  </a>
                </motion.div>
              </div>

              <motion.div variants={containerVariants} initial="hidden" animate="visible" className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {STATS.map((stat) => (
                  <motion.div
                    variants={smoothFadeIn}
                    whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.15)" }}
                    key={stat.label}
                    className="rounded-2xl border border-white/15 bg-white/10 px-4 py-5 backdrop-blur-sm transition-colors"
                  >
                    <div className="text-2xl font-extrabold">{stat.value}</div>
                    <div className="mt-1 text-xs uppercase tracking-[0.22em] text-white/65">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative min-h-[520px] hidden lg:block" // Parent de l'image Hero
            >
              <div className="absolute left-0 top-0 h-[68%] w-[72%] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=1200&q=80"
                  alt="Voyageurs découvrant une destination panoramique"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 h-[50%] w-[55%] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1000&q=80"
                  alt="Voyageur profitant d'une vue côtière"
                  fill
                  sizes="(max-width: 1024px) 75vw, 24vw"
                  className="object-cover"
                />
              </div>
              <motion.div whileHover={{ scale: 1.02 }} className="absolute bottom-24 left-8 max-w-xs rounded-[1.5rem] border border-white/20 bg-[#082f2a]/85 p-6 shadow-xl backdrop-blur-md">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#9be5b5]">
                  <Compass className="h-4 w-4" />
                  Donner du sens au Voyage
                </div>
                <p className="mt-3 text-sm leading-6 text-white/80">
                  Nous mêlons expertise locale, planification flexible et hospitalité pour que chaque itinéraire soit unique.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section id="story" className="bg-white py-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={smoothFadeIn}
            className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8"
          >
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

            <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid gap-4 sm:grid-cols-3">
              {VALUES.map(({ icon: Icon, title, text }) => (
                <motion.article
                  variants={smoothFadeIn}
                  whileHover={{ y: -10, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.05)" }}
                  key={title}
                  className="rounded-[1.75rem] border border-[#e6efeb] bg-[#f8fbfa] p-6 shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0f5a4f] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-gray-900">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-600">{text}</p>
                </motion.article>
              ))}
            </motion.div>
          </motion.div>
        </section>

        <section className="bg-[#f6faf8] py-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={smoothFadeIn}
            className="mx-auto max-w-7xl gap-10 px-4 sm:px-6 lg:px-8"
          >
            <div className="grid gap-4 sm:grid-cols-2"> {/* Parent de l'image Mountain */}
              <div className="relative min-h-[340px] overflow-hidden rounded-[2rem]">
                <Image
                  src="https://images.unsplash.com/photo-1488085061387-422e29b40080?auto=format&fit=crop&w=1100&q=80"
                  alt="Destination de montagne avec route panoramique"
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

            <div className="mt-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f] shadow-sm">
                <Users className="h-4 w-4" />
                What We Offer
              </div>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
                Tourism Experiences Designed Around Real Travelers.
              </h2>
              <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-8 space-y-4">
                {EXPERIENCES.map(({ icon: Icon, title, text }) => (
                  <motion.article
                    variants={smoothFadeIn}
                    whileHover={{ x: 10 }}
                    key={title}
                    className="rounded-[1.5rem] border border-[#e3ede8] bg-white p-6 shadow-sm"
                  >
                    <div className="flex items-start gap-4">
                      <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#e7f5ef] text-[#0f5a4f]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
                        <p className="mt-2 text-sm leading-6 text-gray-600">{text}</p>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 text-center">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-[#e7f5ef] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f]">
                <Sparkles className="h-4 w-4" />
                Notre Méthode
              </div>
              <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                Un processus simple pour un voyage excitant et sans stress.
              </h2>
            </div>

            <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="mt-12 grid gap-5 lg:grid-cols-3">
              {STEPS.map((step) => (
                <motion.article
                  variants={smoothFadeIn}
                  whileHover={{ y: -5 }}
                  key={step.id}
                  className="rounded-[1.75rem] border border-[#e6efeb] bg-[#f8fbfa] p-7 shadow-sm"
                >
                  <div className="text-sm font-extrabold tracking-[0.25em] text-[#1a6b4a]">{step.id}</div>
                  <h3 className="mt-4 text-xl font-bold text-gray-900">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600">{step.text}</p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ✅ CORRECTION 4 : structure de la section témoignages corrigée */}
        <section className="bg-[#f6faf8] py-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={smoothFadeIn}
            className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
          >
            <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] items-center">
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
                  <motion.article
                    whileHover={{ y: -5 }}
                    key={item.name}
                    className="rounded-[2rem] border border-[#e3ede8] bg-white p-7 shadow-sm"
                  >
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
                  </motion.article>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        <section className="bg-white py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-[2.25rem] bg-[linear-gradient(135deg,#0c3b33_0%,#166347_100%)] px-8 py-12 text-center text-white shadow-2xl sm:px-12">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#9be5b5]">
                <Compass className="h-4 w-4" />
                Lancez votre Projet
              </div>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                Prêt à partir avec une équipe qui vit le tourisme ?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                Que vous souhaitiez une escapade romantique, un départ en famille ou une aventure lointaine, TourDen vous aide à dessiner votre expérience.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f5a4f] transition hover:bg-[#e9f7f1]"
                >
                  Retourner à l&apos;Accueil
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Nous Contacter
                </Link>
              </div>
            </div>
          </div>
        </section>
      </motion.main>

      <Footer />
    </div>
  );
}
