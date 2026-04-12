
"use client";
import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import Hero from "./components/HeroSection"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer";
import AboutSection from "./components/about";

type TravelPackage = {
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
};

const PACKAGES: TravelPackage[] = [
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
    discount: "10% DE RÉDUCTION",
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&q=80",
  },
  {
    id: 2,
    name: "Thailand",
    title: "Aventure au Cœur de la Thaïlande",
    price: "$290",
    original: "$900",
    rating: 5.0,
    reviews: 120,
    nights: "3 Nuits",
    days: "4 Jours",
    discount: "12% DE RÉDUCTION",
    img: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80",
  },
  {
    id: 3,
    name: "Canada",
    title: "Les Chutes Spectaculaires du Canada",
    price: "$100",
    original: "$900",
    rating: 5.0,
    reviews: 86,
    nights: "6 Nuits",
    days: "6 Jours",
    discount: "15% DE RÉDUCTION",
    img: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=600&q=80",
  },
  {
    id: 4,
    name: "India",
    title: "Le Taj Mahal et les Trésors de l'Inde",
    price: "$100",
    original: "$860",
    rating: 5.0,
    reviews: 214,
    nights: "6 Nuits",
    days: "7 Jours",
    discount: "10% DE RÉDUCTION",
    img: "https://images.unsplash.com/photo-1548013146-72479768bada?w=600&q=80",
  },
  {
    id: 5,
    name: "Dubai",
    title: "Découverte de Dubaï : Cité du Futur",
    price: "$220",
    original: "$750",
    rating: 4.9,
    reviews: 198,
    nights: "4 Nuits",
    days: "5 Jours",
    discount: "10% DE RÉDUCTION",
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80",
  },
  {
    id: 6,
    name: "Switzerland",
    title: "Retraite Paisible dans les Alpes Suisses",
    price: "$350",
    original: "$1100",
    rating: 5.0,
    reviews: 162,
    nights: "5 Nuits",
    days: "6 Jours",
    discount: "12% DE RÉDUCTION",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
  },
  {
    id: 7,
    name: "Japan",
    title: "Le Japon et ses Cerisiers en Fleurs",
    price: "$280",
    original: "$950",
    rating: 5.0,
    reviews: 301,
    nights: "7 Nuits",
    days: "8 Jours",
    discount: "15% DE RÉDUCTION",
    img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80",
  },
  {
    id: 8,
    name: "Greece",
    title: "Coucher de Soleil Magique à Santorin",
    price: "$260",
    original: "$880",
    rating: 4.8,
    reviews: 144,
    nights: "5 Nuits",
    days: "6 Jours",
    discount: "10% DE RÉDUCTION",
    img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80",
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

function StarIcon() {
  return (
    <svg className="w-3 h-3 fill-amber-400 text-amber-400" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function PackageCard({ pkg }: { pkg: TravelPackage }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="rounded-2xl overflow-hidden relative h-80 shadow-md transition-all duration-300 group cursor-pointer"
    >
      {/* IMAGE BACKGROUND - Parent de l'image produit */}
      <Image
        src={pkg.img}
        alt={pkg.name}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />

      {/* DISCOUNT BADGE */}
      <span className="absolute top-3 left-3 bg-[#1a6b4a] text-white text-xs font-semibold px-2 py-1 rounded-full z-10">
        {pkg.discount}
      </span>

      {/* CONTENT — collé en bas */}
      <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
        <h3 className="font-bold text-white text-sm">{pkg.name}</h3>
        <p className="text-white/60 text-xs mb-2">{pkg.title}</p>
        <div className="flex items-center gap-1 mb-3">
          <StarIcon />
          <span className="text-xs font-semibold text-white">{pkg.rating}</span>
          <span className="text-xs text-white/50">({pkg.reviews})</span>
          <span className="ml-auto text-xs text-white/50">{pkg.nights} · {pkg.days}</span>
        </div>
        <div className="flex items-center justify-between border-t border-white/20 pt-3">
          <div>
            <span className="text-xs text-white/40 line-through">{pkg.original} USD</span>
            <div className="text-sm font-bold text-[#4ade80]">Dès {pkg.price} USD</div>
          </div>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="bg-[#1a6b4a] text-white text-xs px-3 py-1.5 rounded-full hover:bg-[#155a3d] transition-colors"
          >
            Réserver
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Home() {
 
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="font-sans bg-gray-50 min-h-screen scroll-smooth"
    >
      <Navbar/>
      <Hero/>
      {/* NAVBAR */}
      <AboutSection/>

      {/* FEATURED PACKAGES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-5 h-0.5 bg-[#1a6b4a]"></div>
                <span className="text-[#1a6b4a] text-xs font-semibold tracking-widest uppercase">Nos Séjours</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 leading-tight">Coups de Cœur de nos Voyageurs</h2>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-gray-500 text-sm max-w-xs hidden sm:block">
                Découvrez des destinations de rêve et vivez des expériences inoubliables avec nos circuits exclusifs.
              </p>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/produits" className="bg-[#1a6b4a] text-white font-semibold px-5 py-2.5 rounded-full text-sm hover:bg-[#155a3d] transition-colors whitespace-nowrap flex items-center gap-2">
                Voir toutes les offres
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                </Link>
              </motion.div>
            </div>
          </div>
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, staggerChildren: 0.1 }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5"
          >
            {PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-5 h-0.5 bg-[#1a6b4a]"></div>
            <span className="text-[#1a6b4a] text-xs font-semibold tracking-widest uppercase">Pourquoi Nous Choisir ?</span>
            <div className="w-5 h-0.5 bg-[#1a6b4a]"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-3">Le Meilleur du Voyage pour Vous</h2>
          <p className="text-gray-500 text-sm max-w-lg mx-auto mb-12">
            Notre expertise et notre passion pour l'exploration nous permettent de vous proposer des séjours uniques et sécurisés.
          </p>
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: "🗺️", title: "Guides Experts", desc: "Nos guides locaux passionnés vous feront découvrir les secrets les mieux gardés de chaque destination." },
              { icon: "💰", title: "Meilleur Prix Garanti", desc: "Nous nous alignons sur tout prix inférieur trouvé ailleurs pour un séjour identique." },
              { icon: "🛡️", title: "Sécurité Maximale", desc: "Voyagez l'esprit tranquille grâce à nos protocoles de sécurité rigoureux." },
              { icon: "🕐", title: "Assistance 24h/24", desc: "Notre équipe est à votre entière disposition à tout moment pour répondre à vos besoins." },
            ].map((item) => (
              <motion.div 
                variants={smoothFadeIn}
                whileHover={{ y: -5, boxShadow: "0 10px 30px -5px rgba(0,0,0,0.1)" }}
                key={item.title} 
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-left transition-all"
              >
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-base font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* NEWSLETTER CTA */}
      <section
        className="py-20 bg-cover bg-center relative"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1451440063999-77a8b2960d2b?w=1400&q=80')",
        }}
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">Recevez Nos Offres Exclusives</h2>
          <p className="text-gray-300 text-sm mb-8">
            Inscrivez-vous à notre newsletter et ne manquez aucune de nos promotions et nouveautés.
          </p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Entrez votre adresse e-mail..."
              className="flex-1 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a6b4a]"
            />
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#1a6b4a] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#155a3d] transition-colors whitespace-nowrap"
          >
              S'abonner
          </motion.button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
        <Footer/>
    </motion.div>
  );
}
