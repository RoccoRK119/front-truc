"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  MessageSquareText,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const CONTACT_CARDS = [
  {
    icon: Phone,
    title: "Bureau des Voyages",
    value: "+1 (123) 567-8912",
    text: "Discutez avec notre équipe pour des conseils d'itinéraires, des idées de destinations et une aide à la réservation.",
  },
  {
    icon: Mail,
    title: "Écrivez-nous",
    value: "hello@tourden.com",
    text: "Envoyez-nous vos dates, la taille de votre groupe et vos destinations de rêve pour une réponse personnalisée.",
  },
  {
    icon: MapPin,
    title: "Nos Bureaux",
    value: "123 Travel Street, New York, USA",
    text: "Rencontrez nos conseillers en personne et construisez votre prochaine évasion avec des experts locaux.",
  },
];

const BENEFITS = [
  "Réponses rapides pour vos devis de circuits, voyages en famille et itinéraires sur mesure.",
  "Une assistance de confiance avant le départ et tout au long de votre voyage.",
  "Des conseillers chaleureux qui maîtrisent l'organisation touristique de A à Z.",
];

const FAQS = [
  {
    question: "Sous quel délai répondez-vous aux demandes ?",
    answer: "La plupart des demandes de devis reçoivent une première réponse sous 24 heures (jours ouvrés).",
  },
  {
    question: "Pouvez-vous créer des itinéraires 100% sur mesure ?",
    answer: "Absolument. Nous adaptons les destinations, le rythme, le budget, le style d'hôtel et les activités selon vos envies.",
  },
  {
    question: "Gérez-vous les voyages de groupe ou de famille ?",
    answer: "Oui, nous coordonnons régulièrement des vacances en famille, des lunes de miel et des aventures en petits groupes.",
  },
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
    transition: { staggerChildren: 0.15 },
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#f6faf8] text-gray-900">
      <Navbar />

      <motion.main initial="hidden" animate="visible" variants={containerVariants}>

        {/* HERO */}
        <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0d3e35_0%,#155a3d_58%,#1d7c56_100%)] pt-28 text-white">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute left-[-5rem] top-12 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute right-[-3rem] top-24 h-72 w-72 rounded-full bg-[#9be5b5]/30 blur-3xl" />
            <div className="absolute bottom-[-4rem] left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-black/20 blur-3xl" />
          </div>

          <div className="relative mx-auto grid max-w-7xl gap-14 px-4 pb-18 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
            <motion.div variants={smoothFadeIn} className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em]">
                <Sparkles className="h-4 w-4" />
                Contactez TourDen
              </div>

              <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                Planifions Ensemble un Voyage Inoubliable.
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                Contactez-nous pour un devis, des conseils ou de l&apos;aide pour organiser votre prochain départ.
                Nous rendons la planification simple, humaine et fluide dès le premier message.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <a
                    href="#contact-form"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f5a4f] transition hover:bg-[#e9f7f1]"
                  >
                    Demander un Devis
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </motion.div>
                <motion.div whileHover={{ backgroundColor: "rgba(255,255,255,0.12)" }} className="rounded-full">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Qui sommes-nous ?
                  </Link>
                </motion.div>
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="mt-10 grid gap-4 sm:grid-cols-3"
              >
                {[
                  { label: "Support Voyage", value: "7 Jours" },
                  { label: "Rép. Moyenne", value: "< 24h" },
                  { label: "Destinations", value: "48+" },
                ].map((item) => (
                  <motion.div
                    variants={smoothFadeIn}
                    whileHover={{ y: -6, backgroundColor: "rgba(255,255,255,0.18)" }}
                    key={item.label}
                    className="rounded-2xl border border-white/15 bg-white/10 px-4 py-5 backdrop-blur-sm transition-colors"
                  >
                    <div className="text-2xl font-extrabold">{item.value}</div>
                    <div className="mt-1 text-xs uppercase tracking-[0.22em] text-white/65">{item.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div // Parent de l'image Hero
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative min-h-[500px]"
            >
              <div className="absolute inset-x-0 top-0 h-[74%] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
                  alt="Paysage panoramique avec route et montagnes"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
                className="absolute bottom-0 right-0 w-[88%] rounded-[1.75rem] border border-white/20 bg-[#082f2a]/88 p-6 shadow-xl backdrop-blur-md sm:p-7"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-[#9be5b5]">
                  <ShieldCheck className="h-4 w-4" />
                  Une Assistance Fiable
                </div>
                <p className="mt-3 text-sm leading-6 text-white/80">
                  Partagez votre destination et votre budget. Notre équipe vous aidera à créer un itinéraire à la fois beau et réaliste.
                </p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/10 px-4 py-3">
                    <div className="text-xs uppercase tracking-[0.2em] text-white/55">Idéal pour</div>
                    <div className="mt-1 text-sm font-semibold text-white">Familles, Couples, Groupes</div>
                  </div>
                  <div className="rounded-2xl bg-white/10 px-4 py-3">
                    <div className="text-xs uppercase tracking-[0.2em] text-white/55">Types de Séjours</div>
                    <div className="mt-1 text-sm font-semibold text-white">Culture, Nature, Luxe</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* CARTES CONTACT */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              className="grid gap-5 lg:grid-cols-3"
            >
              {CONTACT_CARDS.map(({ icon: Icon, title, value, text }) => (
                <motion.article
                  variants={smoothFadeIn}
                  whileHover={{ y: -12, boxShadow: "0 25px 50px -12px rgb(0 0 0 / 0.08)" }}
                  key={title}
                  className="rounded-[1.75rem] border border-[#e3ede8] bg-[#f8fbfa] p-7 shadow-sm transition-shadow"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0f5a4f] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 text-xl font-bold text-gray-900">{title}</h2>
                  <p className="mt-2 text-sm font-semibold text-[#0f5a4f]">{value}</p>
                  <p className="mt-3 text-sm leading-6 text-gray-600">{text}</p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* FORMULAIRE */}
        <section id="contact-form" className="bg-[#f6faf8] py-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8"
          >
            <motion.div variants={smoothFadeIn}>
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f] shadow-sm">
                <MessageSquareText className="h-4 w-4" />
                Request Planning Help
              </div>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
                Tell Us About Your Dream Trip.
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
                The more context you share, the more accurately we can shape the right tourism experience for you.
              </p>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mt-8 space-y-4"
              >
                {BENEFITS.map((benefit) => (
                  <motion.div
                    variants={smoothFadeIn}
                    key={benefit}
                    className="flex items-start gap-3 rounded-2xl border border-[#e3ede8] bg-white px-5 py-4 shadow-sm"
                  >
                    <span className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#e7f5ef] text-[#0f5a4f]">
                      <ShieldCheck className="h-4 w-4" />
                    </span>
                    <p className="text-sm leading-6 text-gray-600">{benefit}</p>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="mt-8 rounded-[1.75rem] bg-[#0f5a4f] p-6 text-white shadow-lg"
              >
                <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.22em] text-[#9be5b5]">
                  <Clock3 className="h-4 w-4" />
                  Office Hours
                </div>
                <div className="mt-4 space-y-2 text-sm text-white/80">
                  <p>Monday - Friday: 8:30 AM to 6:30 PM</p>
                  <p>Saturday: 9:00 AM to 3:00 PM</p>
                  <p>Sunday: Online requests only</p>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              variants={smoothFadeIn}
              className="rounded-[2rem] border border-[#e3ede8] bg-white p-6 shadow-xl sm:p-8"
            >
              <form className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="full-name" className="mb-2 block text-sm font-semibold text-gray-800">
                    Nom Complet
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    placeholder="Votre nom"
                    className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#1a6b4a]"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-800">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#1a6b4a]"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-gray-800">
                    Numéro de Téléphone
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+33 6 00 00 00 00"
                    className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#1a6b4a]"
                  />
                </div>

                <div>
                  <label htmlFor="destination" className="mb-2 block text-sm font-semibold text-gray-800">
                    Destination
                  </label>
                  <input
                    id="destination"
                    type="text"
                    placeholder="Maldives, Kenya, Thailand..."
                    className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#1a6b4a]"
                  />
                </div>

                <div>
                  <label htmlFor="departure" className="mb-2 block text-sm font-semibold text-gray-800">
                    Date de Départ
                  </label>
                  <input
                    id="departure"
                    type="date"
                    className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#1a6b4a]"
                  />
                </div>

                <div>
                  <label htmlFor="travelers" className="mb-2 block text-sm font-semibold text-gray-800">
                    Nombre de Voyageurs
                  </label>
                  <select
                    id="travelers"
                    className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#1a6b4a]"
                    defaultValue=""
                  >
                    <option value="" disabled>Taille du groupe</option>
                    <option>1 - 2 Voyageurs</option>
                    <option>3 - 5 Voyageurs</option>
                    <option>6 - 10 Voyageurs</option>
                    <option>10+ Voyageurs</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-2 block text-sm font-semibold text-gray-800">
                    Votre Projet de Voyage
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    placeholder="Décrivez votre style de voyage, votre budget et vos demandes particulières."
                    className="w-full rounded-[1.5rem] border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#1a6b4a]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1a6b4a] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#155a3d]"
                  >
                    Envoyer mon Projet
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        </section>

        {/* FAQ */}
        <section className="bg-white py-20">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8"
          >
            <motion.div variants={smoothFadeIn} className="relative min-h-[420px] overflow-hidden rounded-[2rem] shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1200&q=80"
                alt="Destination tropicale avec eau cristalline"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10" />
              <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9be5b5]">
                  <MapPin className="h-4 w-4" />
                  Le Voyage Personnalisé
                </div>
                <h2 className="mt-4 text-3xl font-extrabold leading-tight">
                  Toute grande destination commence par une bonne conversation.
                </h2>
              </div>
            </motion.div>

            <motion.div variants={smoothFadeIn}>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#e7f5ef] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f]">
                <Sparkles className="h-4 w-4" />
                Questions Fréquentes
              </div>

              <h2 className="mt-5 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
                Ce que nos voyageurs nous demandent souvent.
              </h2>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mt-8 space-y-4"
              >
                {FAQS.map((faq) => (
                  <motion.article
                    variants={smoothFadeIn}
                    whileHover={{ x: 6, boxShadow: "0 8px 24px -6px rgb(0 0 0 / 0.07)" }}
                    key={faq.question}
                    className="rounded-[1.5rem] border border-[#e3ede8] bg-[#f8fbfa] p-6 shadow-sm transition-shadow"
                  >
                    <h3 className="text-lg font-bold text-gray-900">{faq.question}</h3>
                    <p className="mt-3 text-sm leading-6 text-gray-600">{faq.answer}</p>
                  </motion.article>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* CTA FINAL */}
        <section className="bg-[#f6faf8] py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={smoothFadeIn}
              className="rounded-[2.25rem] bg-[linear-gradient(135deg,#0c3b33_0%,#166347_100%)] px-8 py-12 text-center text-white shadow-2xl sm:px-12"
            >
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#9be5b5]">
                <MessageSquareText className="h-4 w-4" />
                Ready To Talk Travel?
              </div>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                We&apos;re Here To Turn Ideas Into A Real Itinerary.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                Send us your plans today and let our team build a trip that fits your timing, style, and destination goals.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <a
                    href="#contact-form"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f5a4f] transition hover:bg-[#e9f7f1]"
                  >
                    Start Your Request
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </motion.div>
                <motion.div whileHover={{ backgroundColor: "rgba(255,255,255,0.12)" }} className="rounded-full">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Discover TourDen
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
