"use client";

import { motion, Variants } from "framer-motion";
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

const SERVICES = [
  {
    icon: Compass,
    title: "Itinéraires sur Mesure",
    text: "Nous concevons vos parcours selon votre budget, votre style de voyage, la taille de votre groupe et votre rythme idéal.",
  },
  {
    icon: Hotel,
    title: "Réservation d'Hébergement",
    text: "Des hôtels de charme aux complexes haut de gamme, nous marions votre niveau de confort au caractère unique de chaque destination.",
  },
  {
    icon: CarFront,
    title: "Transferts Aéroport & Locaux",
    text: "Prise en charge fiable, transport privé et déplacements fluides pour profiter de chaque moment fort de votre séjour.",
  },
  {
    icon: Users,
    title: "Coordination de Groupes & Familles",
    text: "Nous simplifions la logistique pour les couples, les familles et les petits groupes aux besoins variés.",
  },
  {
    icon: MapPinned,
    title: "Expériences Guidées",
    text: "Visites locales, sites emblématiques et activités culturelles sélectionnés rigoureusement pour leur qualité et leur authenticité.",
  },
  {
    icon: Headphones,
    title: "Assistance Voyage",
    text: "Notre équipe reste à votre entière disposition avant le départ et tout au long de votre périple pour répondre à vos besoins.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Nous Écoutons Votre Projet",
    text: "Dites-nous où vous rêvez d'aller, avec qui vous voyagez et quel type d'expérience vous recherchez.",
  },
  {
    number: "02",
    title: "Nous Créons Votre Sélection",
    text: "Nous combinons transport, séjour, activités et assistance dans un plan de voyage parfaitement orchestré.",
  },
  {
    number: "03",
    title: "Voyagez en Toute Sérénité",
    text: "Une fois confirmé, nous gérons toute l'organisation et restons disponibles pour vous accompagner durant tout le trajet.",
  },
];

const HIGHLIGHTS = [
  "Une planification transparente avec des horaires réalistes et une structure de voyage claire.",
  "Des services adaptés à tous les styles : plage, ville, nature, luxe ou immersion culturelle.",
  "Une communication humaine et chaleureuse, loin des plateformes de réservation génériques.",
];

const AUDIENCES = [
  {
    title: "Pour les Couples",
    text: "Escapades romantiques au rythme élégant, avec des séjours pittoresques et des moments inoubliables.",
  },
  {
    title: "Pour les Familles",
    text: "Itinéraires équilibrés alliant confort, logistique pratique et activités adaptées à tous les âges.",
  },
  {
    title: "Pour les Petits Groupes",
    text: "Organisation fluide pour les amis, les séminaires d'entreprise et les voyages thématiques.",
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
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

export default function ServicesPage() {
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
                L&apos;Excellence TourDen
              </div>

              <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                Des Services Touristiques Pensés pour un Voyage Serein.
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                Nous faisons bien plus que vendre des destinations. Nous aidons les voyageurs à planifier, coordonner, réserver et savourer chaque instant avec sérénité.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f5a4f] transition hover:bg-[#e9f7f1]"
                  >
                    Discuter avec l&apos;Équipe
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ backgroundColor: "rgba(255,255,255,0.12)" }} className="rounded-full">
                  <Link
                    href="/produits"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Explorer nos Offres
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
                  { label: "Services Clés", value: "6+" },
                  { label: "Assistance", value: "7 Jours" },
                  { label: "Styles de Voyage", value: "Sur Mesure" },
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

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative min-h-[520px]"
            >
              <div className="absolute left-0 top-0 h-[70%] w-[72%] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80"
                  alt="Voyageur avec bagages dans un cadre touristique"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 h-[52%] w-[56%] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80"
                  alt="Vue d'un road trip dans une destination de voyage"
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
                  <BriefcaseBusiness className="h-4 w-4" />
                  Pratique & Premium
                </div>
                <p className="mt-3 text-sm leading-6 text-white/80">
                  Nos services reposent sur une logistique réelle, des expériences magnifiques et une communication fiable.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* GRILLE SERVICES */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={smoothFadeIn}
              className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
            >
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-[#e7f5ef] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f]">
                  <CalendarCheck2 className="h-4 w-4" />
                  Nos Services Clés
                </div>
                <h2 className="mt-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  Tout le Nécessaire Autour du Voyage, pas seulement la Destination.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-gray-600">
                Nous fusionnons planification, réservations, coordination locale et assistance voyage en une expérience client fluide et transparente.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
            >
              {SERVICES.map(({ icon: Icon, title, text }) => (
                <motion.article
                  variants={smoothFadeIn}
                  whileHover={{ y: -10, boxShadow: "0 25px 50px -12px rgb(0 0 0 / 0.08)" }}
                  key={title}
                  className="rounded-[1.8rem] border border-[#e3ede8] bg-[#f8fbfa] p-7 shadow-sm transition-shadow"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0f5a4f] text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-gray-900">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-600">{text}</p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* HIGHLIGHTS + STEPS */}
        <section className="bg-[#f6faf8] py-20">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={smoothFadeIn}
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f] shadow-sm">
                <ShieldCheck className="h-4 w-4" />
                Pourquoi ça marche
              </div>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl">
                Des Services Conçus pour la Clarté, le Rythme et Votre Confort.
              </h2>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="mt-8 space-y-4"
              >
                {HIGHLIGHTS.map((highlight) => (
                  <motion.div
                    variants={smoothFadeIn}
                    whileHover={{ x: 5 }}
                    key={highlight}
                    className="flex items-start gap-3 rounded-2xl border border-[#e3ede8] bg-white px-5 py-4 shadow-sm transition-transform"
                  >
                    <span className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-[#e7f5ef] text-[#0f5a4f]">
                      <ShieldCheck className="h-4 w-4" />
                    </span>
                    <p className="text-sm leading-6 text-gray-600">{highlight}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              className="grid gap-5 md:grid-cols-3"
            >
              {STEPS.map((step) => (
                <motion.article
                  variants={smoothFadeIn}
                  whileHover={{ y: -8, boxShadow: "0 20px 40px -10px rgb(0 0 0 / 0.07)" }}
                  key={step.number}
                  className="rounded-[1.75rem] border border-[#e3ede8] bg-white p-7 shadow-sm transition-shadow"
                >
                  <div className="text-sm font-extrabold tracking-[0.25em] text-[#1a6b4a]">{step.number}</div>
                  <h3 className="mt-4 text-xl font-bold text-gray-900">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600">{step.text}</p>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* AUDIENCES */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={smoothFadeIn}
              className="mb-10 text-center"
            >
              <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-[#e7f5ef] px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f]">
                <Users className="h-4 w-4" />
                À Qui Nous Nous Adressons
              </div>
              <h2 className="mt-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                Des Services Flexibles pour Tous les Profils de Voyageurs.
              </h2>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              className="grid gap-5 md:grid-cols-3"
            >
              {AUDIENCES.map((item) => (
                <motion.article
                  variants={smoothFadeIn}
                  whileHover={{ y: -8, boxShadow: "0 20px 40px -10px rgb(0 0 0 / 0.07)" }}
                  key={item.title}
                  className="rounded-[1.8rem] border border-[#e3ede8] bg-[#f8fbfa] p-7 shadow-sm transition-shadow"
                >
                  <h3 className="text-xl font-bold text-gray-900">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-600">{item.text}</p>
                </motion.article>
              ))}
            </motion.div>
          </div>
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
                <Sparkles className="h-4 w-4" />
                Prêt à partir avec nous ?
              </div>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                Construisons Ensemble l&apos;Organisation Parfaite pour Votre Prochain Voyage.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                Dites-nous ce dont vous avez besoin, et nous combinerons planification, réservations, assistance et expériences en une proposition claire et irrésistible.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f5a4f] transition hover:bg-[#e9f7f1]"
                  >
                    Contacter nos Conseillers
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ backgroundColor: "rgba(255,255,255,0.12)" }} className="rounded-full">
                  <Link
                    href="/produits"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Voir nos Forfaits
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
