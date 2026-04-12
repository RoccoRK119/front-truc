"use client";
import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Plane } from "lucide-react";

const places = [
  {
    name: "Baobab Alley",
    text: "Découvrez l'Allée des Baobabs, magiques au coucher du soleil.",
    image: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b",
  },
  {
    name: "Nosy Be",
    text: "Paradis tropical aux plages turquoise et couchers de soleil inoubliables.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
  },
  {
    name: "Tsingy",
    text: "Un labyrinthe spectaculaire de pierres unique au monde.",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
  },
];

const STATS = [
  { value: "50+", label: "Destinations" },
  { value: "500K", label: "Voyageurs Heureux" },
  { value: "410K", label: "Circuits Privés" },
  { value: "300+", label: "Avis Clients" },
];

const THUMB_H = 224;
const GAP = 16;
const UNIT = THUMB_H + GAP;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [order, setOrder] = useState([0, 1, 2]);

  function selectThumb(idx: number) {
    if (order[0] === idx) return;
    setOrder([idx, ...order.filter((i) => i !== idx)]);
    setIndex(idx);
  }

  const active = places[index];

  return (
    <div className="w-full overflow-hidden flex flex-col bg-white">

      {/* ===================== MOBILE ===================== */}
      <div className="md:hidden flex flex-col min-h-screen">
        <div className="relative h-[62vh] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={active.image}
              src={active.image}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/85" />

          <div className="absolute bottom-0 left-0 right-0 px-5 pb-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex items-center gap-2 mb-3 w-fit px-2.5 py-1 rounded-lg border border-white/40 backdrop-blur-sm"
            >
              <Plane height={14} stroke="white" />
              <span className="text-white text-[10px] font-semibold tracking-widest uppercase">
                Bienvenue chez TourDen
              </span>
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.h1
                key={`title-${index}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="text-3xl font-extrabold text-white leading-tight mb-2"
              >
                {active.name}
                <br />
                <span className="text-[#4ade80]">L'aventure commence ici</span>
              </motion.h1>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.p
                key={`desc-${index}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="text-gray-300 text-xs leading-relaxed max-w-xs mb-4"
              >
                {active.text}
              </motion.p>
            </AnimatePresence>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-2.5 mb-5"
            >
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#1a6b4a] text-white font-semibold px-4 py-2.5 rounded-full flex items-center gap-2 hover:bg-[#155a3d] transition-colors text-xs shadow-lg"
              >
                Explorer nos destinations
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
              <motion.button 
                whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
                className="border border-white/50 text-white font-semibold px-4 py-2.5 rounded-full flex items-center gap-2 transition-colors text-xs"
              >
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Nous Appeler
              </motion.button>
            </motion.div>

            <div className="flex items-center gap-2">
              {places.map((_, i) => (
                <button
                  key={i}
                  onClick={() => selectThumb(i)}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: i === index ? 24 : 6,
                    height: 6,
                    background: i === index ? "#4ade80" : "rgba(255,255,255,0.45)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mx-5 mt-5 rounded-xl bg-[#1a6b4a]/10 border border-[#1a6b4a]/20 grid grid-cols-2">
          {STATS.map((stat, i) => (
            <div
              key={i}
              className={`py-4 px-4 text-center
                ${i % 2 === 0 ? "border-r border-[#1a6b4a]/20" : ""}
                ${i < 2 ? "border-b border-[#1a6b4a]/20" : ""}
              `}
            >
              <div className="text-xl text-[#1a6b4a] font-extrabold tracking-tight">{stat.value}</div>
              <div className="text-gray-500 text-[10px] mt-0.5 tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mx-5 mt-4 mb-8 bg-white rounded-xl border border-gray-100 shadow-sm p-4">
          <h2 className="text-base font-bold text-gray-800 mb-3">Votre Devis Gratuit</h2>
          <div className="flex flex-col gap-2.5">
            <input type="text" placeholder="Votre Nom" className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1a6b4a] transition-colors" />
            <input type="text" placeholder="Destination de rêve" className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1a6b4a] transition-colors" />
            <input type="date" className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1a6b4a] transition-colors text-gray-500" />
            <button className="bg-[#1a6b4a] text-white font-semibold px-6 py-3 rounded-2xl flex items-center justify-center gap-2 hover:bg-[#155a3d] transition-colors">
              Envoyer
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* ===================== DESKTOP ===================== */}
      <div className="hidden md:flex relative flex-1 overflow-hidden">
        <motion.img
          key={active.image}
          src={active.image}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute inset-0 w-full h-10/12 object-cover"
        />

        <div className="absolute inset-0 bottom-2/12 bg-linear-to-b from-black/20 via-black/30 to-black/65" />

        <div className="px-10 md:px-23 pt-27 w-full">
          <div className="relative grid grid-cols-100 grid-rows-3">
            {/* LEFT */}
            <div className="grid grid-cols-7 grid-rows-10 gap-14 col-span-70 row-span-3">
              <div className="col-span-7 row-span-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.2 }}
                  className="flex items-center gap-2 mb-4 backdrop-blur-xs w-fit px-2.5 py-1 rounded-lg border border-white/40"
                >
                  <Plane height={17} stroke="white" />
                  <span className="text-white text-xs font-semibold tracking-widest uppercase">
                    L'évasion commence ici
                  </span>
                </motion.div>

                <AnimatePresence mode="wait">
                  <motion.h1
                    key={`h1-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.45 }}
                    className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight mb-5"
                  >
                    {active.name}
                    <br />
                    <span className="text-[#4ade80]">Une expérience Tour Den</span>
                  </motion.h1>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={`p-${index}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.4, delay: 0.08 }}
                    className="text-gray-300 text-sm md:text-base mb-8 max-w-md leading-relaxed"
                  >
                    {active.text}
                  </motion.p>
                </AnimatePresence>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.65 }}
                  className="flex flex-wrap gap-4"
                >
                  <button className="bg-[#1a6b4a] text-white font-semibold px-6 py-3 rounded-full flex items-center gap-2 hover:bg-[#155a3d] transition-colors">
                    Découvrir nos offres
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                  <button className="border border-white/50 text-white font-semibold px-6 py-3 rounded-full flex items-center gap-2 hover:bg-white/10 transition-colors">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    Nous appeler : +1 (123) 567-8912
                  </button>
                </motion.div>
              </div>

              <div className="grid grid-rows-100 col-span-7 row-span-4 rounded-t-2xl">
                <div className="bg-[#1a6b4a]/20 border border-white/10 grid grid-cols-2 md:grid-cols-4 shrink-0 row-span-45 rounded-t-xl">
                  {STATS.map((stat, i) => (
                    <div
                      key={i}
                      className={`py-5 px-6 text-center ${
                        i < STATS.length - 1 ? "border-r border-white/10" : ""
                      } ${i >= 2 ? "border-t border-black/10 md:border-t-0" : ""}`}
                    >
                      <div className="text-2xl text-white font-extrabold tracking-tight">{stat.value}</div>
                      <div className="text-gray-500 text-xs mt-1 tracking-widests">{stat.label}</div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/10 grid grid-cols-2 md:grid-cols-4 shrink-0 row-span-55">
                  <section className="bg-[#1a6b4a]/10 shadow-md col-span-4 rounded-b-xl">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 relative top-6">
                      <h2 className="text-xl font-bold text-gray-800 mb-4">Demander un Devis Personnalisé</h2>
                      <div className="grid sm:grid-cols-4 gap-3">
                        <input type="text" placeholder="Votre Nom" className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1a6b4a] transition-colors" />
                        <input type="text" placeholder="Destination souhaitée" className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1a6b4a] transition-colors" />
                        <input type="date" className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1a6b4a] transition-colors text-gray-500" />
                        <button className="bg-[#1a6b4a] text-white font-semibold px-6 py-3 rounded-2xl flex items-center justify-center gap-2 hover:bg-[#155a3d] transition-colors">
                          Valider
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </section>
                </div>
              </div>
            </div>

            {/* RIGHT — thumbnails */}
            <div
              className="hidden md:block row-span-3"
              style={{ position: "relative", height: places.length * UNIT - GAP }}
            >
              {places.map((place, i) => {
                const slot = order.indexOf(i);
                const isActive = slot === 0;
                return (
                  <motion.div
                    key={i}
                    onClick={() => selectThumb(i)}
                    animate={{ top: slot * UNIT }}
                    initial={false}
                    transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                    style={{ position: "absolute", left: 20, width: 360, height: THUMB_H }}
                    className="cursor-pointer overflow-hidden rounded-lg"
                  >
                    <img
                      src={place.image}
                      alt={place.name}
                      className="absolute inset-0 w-full h-full object-cover transition-[filter] duration-300"
                      style={{ filter: `brightness(${isActive ? 0.6 : 0.35})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/10" />

                    <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
                      <span
                        className="text-white font-extrabold tracking-tight leading-none transition-all duration-300"
                        style={{ fontSize: isActive ? 28 : 22, opacity: isActive ? 1 : 0.7 }}
                      >
                        {place.name}
                      </span>
                      <motion.span
                        initial={false}
                        animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 6 }}
                        transition={{ duration: 0.35 }}
                        className="text-white/70 text-xs mt-2 leading-relaxed max-w-[220px]"
                      >
                        {place.text}
                      </motion.span>
                      {isActive && (
                        <motion.span
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 0.4, delay: 0.1 }}
                          className="block mt-3 h-[2px] w-10 bg-[#4ade80] rounded-full origin-left"
                        />
                      )}
                    </div>

                    {isActive && (
                      <div className="absolute inset-0 rounded-lg ring-2 ring-white/70 pointer-events-none" />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
