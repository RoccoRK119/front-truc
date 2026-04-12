"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import {
  CircleArrowRight,
  MapPin,
  Sparkles,
  UserRound,
} from "lucide-react";

const smoothFadeIn: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function AboutSection() {
  return (
    <section className="py-10 md:py-20 bg-[#f8fbfa] overflow-hidden">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4 md:px-10 lg:px-20 max-w-7xl mx-auto"
      >

        {/* ================= LEFT SIDE ================= */}
        <motion.div variants={smoothFadeIn} className="space-y-6">
          {/* Title */}
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#143d38]">
              <Sparkles className="h-4 w-4" />
              Qui sommes-nous
            </div>

            <h1 className="font-serif text-3xl md:text-5xl leading-tight text-[#111]">
              Votre Partenaire Voyage de Confiance
            </h1>

            <p className="mt-3 text-sm md:text-base text-[#8e9794]">
              Depuis plus de 20 ans, nous concevons des voyages qui vous ressemblent. 
              Notre mission est de transformer vos rêves d'évasion en souvenirs impérissables.
            </p>
          </div>

          {/* Image + Card */}
          <div className="relative">
            <motion.div whileHover={{ scale: 1.02 }} className="relative h-[220px] w-full overflow-hidden rounded-xl md:h-[350px] shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1300&q=80"
                alt="Travel"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>

            <motion.article 
              initial={{ x: "-50%", y: 40, opacity: 0 }}
              whileInView={{ x: "-50%", y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute bottom-[-20px] left-1/2 w-[90%] md:w-[350px] bg-[#0a3b36] text-white p-4 rounded-xl shadow-2xl"
            >
              <p className="text-sm font-semibold">
                Expertise et Sérénité.
              </p>

              <p className="mt-2 text-xs text-[#c4d3d0]">
                Nous gérons chaque détail pour que vous profitiez de l'essentiel.
              </p>

              <div className="mt-3 flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#d6e9e5] text-[#0a3b36]">
                  <UserRound className="h-4 w-4" />
                </span>

                <div>
                  <p className="text-xs font-semibold">Marc Durand</p>
                  <p className="text-[10px] text-[#c4d3d0]">
                    Concepteur de Voyages
                  </p>
                </div>

                <span className="ml-auto text-lg font-bold">99</span>
              </div>
            </motion.article>
          </div>
        </motion.div>

        {/* ================= RIGHT SIDE ================= */}
        <motion.div variants={smoothFadeIn} className="space-y-4">

          {/* Images */}
          <div className="grid grid-cols-2 gap-3">
            <motion.div whileHover={{ y: -5 }} className="relative h-[150px] overflow-hidden rounded-xl md:h-[220px] shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=900&q=80"
                alt="Traveler"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </motion.div>
            <motion.div whileHover={{ y: -5 }} className="relative h-[150px] overflow-hidden rounded-xl md:h-[220px] shadow-md">
              <Image
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
                alt="Beach"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </motion.div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

            {/* Vision */}
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <div className="mb-2 inline-flex items-center gap-2 bg-[#0f5a4f] text-white px-3 py-1 rounded-full text-xs">
                <MapPin className="h-3 w-3" />
                Notre Vision
              </div>
              <p className="text-xs text-gray-500">
                Rendre le luxe et l'aventure accessibles à tous les passionnés.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <div className="mb-2 inline-flex items-center gap-2 bg-[#0f5a4f] text-white px-3 py-1 rounded-full text-xs">
                <MapPin className="h-3 w-3" />
                Notre Mission
              </div>
              <p className="text-xs text-gray-500">
                Proposer des circuits responsables et respectueux des cultures locales.
              </p>
            </div>

            {/* Stats 1 */}
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0f5a4f] text-white">
                  <UserRound className="h-4 w-4" />
                </span>
                <p className="text-2xl font-bold">20+</p>
              </div>
              <p className="text-sm mt-1">Ans d'Expérience</p>
            </div>

            {/* Stats 2 */}
            <div className="bg-white p-4 rounded-xl shadow-sm">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0f5a4f] text-white">
                  <MapPin className="h-4 w-4" />
                </span>
                <p className="text-2xl font-bold">50+</p>
              </div>
              <p className="text-sm mt-1">Destinations Uniques</p>
            </div>
          </div>

          {/* Text */}
          <p className="text-sm text-gray-500">
            Rejoignez des milliers de voyageurs qui nous font confiance pour leurs moments les plus précieux.
          </p>

          {/* Button */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-[#0f5a4f] text-white px-5 py-2 rounded-full hover:bg-[#0c4a41] transition shadow-md"
            >
              Découvrir notre histoire
              <span className="bg-white text-[#0f5a4f] rounded-full">
                <CircleArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </motion.div>
        </motion.div>

      </motion.div>
    </section>
  );
}
