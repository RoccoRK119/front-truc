"use client";

import { motion, Variants } from "framer-motion";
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
    title: "Évasion de Luxe aux Maldives",
    price: "$180",
    original: "$600",
    rating: 5.0,
    reviews: 325,
    nights: "8 Nuits",
    days: "9 Jours",
    discount: "-10%",
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1200&q=80",
    category: "Luxe",
    location: "Océan Indien",
    blurb: "Plages privées, séjours raffinés et l'énergie sereine des îles pour voyageurs exigeants.",
  },
  {
    id: 2,
    name: "Thaïlande",
    title: "Aventure au Cœur de la Thaïlande",
    price: "$290",
    original: "$900",
    rating: 5.0,
    reviews: 120,
    nights: "3 Nuits",
    days: "4 Jours",
    discount: "-12%",
    img: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1200&q=80",
    category: "Aventure",
    location: "Asie du Sud-Est",
    blurb: "Un parcours dynamique entre culture, gastronomie, îles paradisiaques et rythme urbain.",
  },
  {
    id: 3,
    name: "Canada",
    title: "Splendeurs Naturelles du Canada",
    price: "$100",
    original: "$900",
    rating: 5.0,
    reviews: 86,
    nights: "6 Nuits",
    days: "6 Jours",
    discount: "-15%",
    img: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=1200&q=80",
    category: "Nature",
    location: "Amérique du Nord",
    blurb: "Grand air, routes panoramiques et paysages grandioses pour une exploration ressourçante.",
  },
  {
    id: 4,
    name: "Inde",
    title: "Le Taj Mahal et les Trésors de l'Inde",
    price: "$100",
    original: "$860",
    rating: 5.0,
    reviews: 214,
    nights: "6 Nuits",
    days: "7 Jours",
    discount: "-10%",
    img: "https://images.unsplash.com/photo-1548013146-72479768bada?w=1200&q=80",
    category: "Culture",
    location: "Asie du Sud",
    blurb: "Un voyage culturel riche : architecture ancestrale, récits historiques et vie locale vibrante.",
  },
  {
    id: 5,
    name: "Dubaï",
    title: "Escale Urbaine à Dubaï",
    price: "$220",
    original: "$750",
    rating: 4.9,
    reviews: 198,
    nights: "4 Nuits",
    days: "5 Jours",
    discount: "-10%",
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80",
    category: "Ville",
    location: "Moyen-Orient",
    blurb: "L'éclat des gratte-ciel, le contraste du désert et l'hospitalité moderne en un seul séjour.",
  },
  {
    id: 6,
    name: "Suisse",
    title: "Retraite dans les Alpes Suisses",
    price: "$350",
    original: "$1100",
    rating: 5.0,
    reviews: 162,
    nights: "5 Nuits",
    days: "6 Jours",
    discount: "-12%",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
    category: "Nature",
    location: "Europe",
    blurb: "Une évasion panoramique : sommets enneigés, voyages en train et air pur des montagnes.",
  },
  {
    id: 7,
    name: "Japon",
    title: "Le Japon au Temps des Cerisiers",
    price: "$280",
    original: "$950",
    rating: 5.0,
    reviews: 301,
    nights: "7 Nuits",
    days: "8 Jours",
    discount: "-15%",
    img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200&q=80",
    category: "Saisonnier",
    location: "Asie de l'Est",
    blurb: "Temples gracieux, poésie des cerisiers en fleurs et un mélange parfait entre tradition et futur.",
  },
  {
    id: 8,
    name: "Grèce",
    title: "Coucher de Soleil à Santorin",
    price: "$260",
    original: "$880",
    rating: 4.8,
    reviews: 144,
    nights: "5 Nuits",
    days: "6 Jours",
    discount: "-10%",
    img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=1200&q=80",
    category: "Romantique",
    location: "Méditerranée",
    blurb: "Villages blanchis à la chaux, lumière azur et couchers de soleil mythiques pour les rêveurs.",
  },
];

const COLLECTIONS = [
  "Évasions de Luxe",
  "Tours d'Aventure",
  "Voyages Culturels",
  "Vacances à la Plage",
];

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: "Forfaits Sélectionnés avec Soin",
    text: "Chaque voyage est conçu pour l'équilibre, le confort et des moments inoubliables.",
  },
  {
    icon: Clock3,
    title: "Itinéraires Fluides",
    text: "Nous évitons les programmes surchargés pour créer des parcours stimulants mais réalistes.",
  },
  {
    icon: Users,
    title: "Flexibilité Totale",
    text: "Nos circuits s'adaptent aux couples, familles et petits groupes selon leur propre rythme.",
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

function StarRow({ rating, reviews }: { rating: number; reviews: number }) {
  return (
    <div className="flex items-center gap-1.5 text-sm">
      <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
      <span className="font-semibold text-white">{rating}</span>
      <span className="text-white/60">({reviews})</span>
    </div>
  );
}

function ProductCard({ product, index }: { product: TravelProduct; index: number }) {
  return (
    <motion.article
      variants={smoothFadeIn}
      custom={index}
      whileHover={{ y: -12, boxShadow: "0 30px 60px -15px rgb(0 0 0 / 0.12)" }}
      className="overflow-hidden rounded-[1.9rem] border border-[#dfe9e4] bg-white shadow-sm transition-shadow"
    >
      <div className="relative h-80 overflow-hidden"> {/* Parent de l'image produit */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full w-full"
        >
          <Image
            src={product.img}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover"
          />
        </motion.div>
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
          <div className="text-lg font-extrabold text-[#0f5a4f]">Dès {product.price} USD</div>
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#1a6b4a] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#155a3d]"
          >
            Réserver ce Voyage
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </motion.article>
  );
}

export default function ProduitsPage() {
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
                Nos Destinations
              </div>

              <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                Des Voyages Conçus pour la Découverte, le Confort et l&apos;Émotion.
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
                Découvrez nos forfaits pour la plage, la nature, la ville, la culture ou le luxe.
                Chaque circuit est pensé pour être magnifique, pratique et facile à réserver.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f5a4f] transition hover:bg-[#e9f7f1]"
                  >
                    Demander une Offre sur Mesure
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ backgroundColor: "rgba(255,255,255,0.12)" }} className="rounded-full">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    Pourquoi nous choisir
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
                  { label: "Circuits Disponibles", value: "8+" },
                  { label: "Note Clients", value: "4.9/5" },
                  { label: "Styles de Voyages", value: "6" },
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
                  src="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80"
                  alt="Voyageur contemplant une destination de montagne"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 h-[52%] w-[56%] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1468413253725-0d5181091126?auto=format&fit=crop&w=1000&q=80"
                  alt="Expérience balnéaire avec eau cristalline"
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
                  <Compass className="h-4 w-4" />
                  Sélectionné pour vous
                </div>
                <p className="mt-3 text-sm leading-6 text-white/80">
                  Des escapades courtes aux longs périples, nos offres sont conçues pour être haut de gamme et sans tracas.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* COLLECTIONS */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={smoothFadeIn}
              className="flex flex-col gap-5 rounded-[2rem] border border-[#e3ede8] bg-[#f8fbfa] p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between"
            >
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[#0f5a4f]">Nos Collections</div>
                <h2 className="mt-2 text-2xl font-extrabold text-gray-900">Explorez nos types de séjours</h2>
              </div>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-3"
              >
                {COLLECTIONS.map((collection) => (
                  <motion.span
                    variants={smoothFadeIn}
                    whileHover={{ scale: 1.06, backgroundColor: "#e7f5ef" }}
                    key={collection}
                    className="cursor-default rounded-full border border-[#d7e6df] bg-white px-4 py-2 text-sm font-semibold text-[#0f5a4f] transition-colors"
                  >
                    {collection}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* GRILLE PRODUITS */}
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
                  Offres Vedettes
                </div>
                <h2 className="mt-4 text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  Découvrez les Voyages Préférés de nos Clients.
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-gray-600">
                Ces séjours allient beauté visuelle, logistique irréprochable et un excellent rapport qualité-prix pour une expérience parfaite.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              className="grid gap-6 xl:grid-cols-2"
            >
              {PRODUCTS.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </motion.div>
          </div>
        </section>

        {/* BENEFITS */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={containerVariants}
              className="grid gap-5 lg:grid-cols-3"
            >
              {BENEFITS.map(({ icon: Icon, title, text }) => (
                <motion.article
                  variants={smoothFadeIn}
                  whileHover={{ y: -8, boxShadow: "0 20px 40px -10px rgb(0 0 0 / 0.07)" }}
                  key={title}
                  className="rounded-[1.75rem] border border-[#e3ede8] bg-[#f8fbfa] p-7 shadow-sm transition-shadow"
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
                Besoin d&apos;un voyage unique ?
              </div>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                Nous transformons nos offres en votre itinéraire idéal.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                Si vous aimez l&apos;un de ces circuits mais souhaitez ajuster les dates, les hôtels ou le rythme, notre équipe le personnalisera pour vous.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0f5a4f] transition hover:bg-[#e9f7f1]"
                  >
                    Contacter l&apos;Équipe
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </motion.div>
                <motion.div whileHover={{ backgroundColor: "rgba(255,255,255,0.12)" }} className="rounded-full">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    En savoir plus sur TourDen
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
