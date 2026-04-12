"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Compass, Mail, Lock, User, Phone } from "lucide-react";

const smoothFadeIn: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09, delayChildren: 0.1 },
  },
};

export default function SignUpPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="min-h-screen flex bg-[#f6faf8]">

      {/* LEFT — FORM PANEL */}
      <div className="flex w-full lg:w-1/2 items-center justify-center px-6 py-12 sm:px-12 order-2 lg:order-1">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <motion.div variants={smoothFadeIn} className="mb-8 flex lg:hidden items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0f5a4f] text-white">
              <Compass className="h-5 w-5" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-gray-900">TourDen</span>
          </motion.div>

          <motion.div variants={smoothFadeIn}>
            <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Créez votre compte ✈️
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Déjà inscrit ?{" "}
              <Link href="/login" className="font-semibold text-[#0f5a4f] hover:underline">
                Se connecter
              </Link>
            </p>
          </motion.div>

          <motion.form
            variants={containerVariants}
            className="mt-8 space-y-4"
            onSubmit={(e) => e.preventDefault()}
          >
            {/* Name row */}
            <motion.div variants={smoothFadeIn} className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="firstname" className="mb-2 block text-sm font-semibold text-gray-800">
                  Prénom
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    id="firstname"
                    type="text"
                    placeholder="Jean"
                    className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#1a6b4a] focus:ring-2 focus:ring-[#1a6b4a]/10"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="lastname" className="mb-2 block text-sm font-semibold text-gray-800">
                  Nom
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    id="lastname"
                    type="text"
                    placeholder="Dupont"
                    className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#1a6b4a] focus:ring-2 focus:ring-[#1a6b4a]/10"
                  />
                </div>
              </div>
            </motion.div>

            {/* Email */}
            <motion.div variants={smoothFadeIn}>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-800">
                Adresse Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  id="email"
                  type="email"
                  placeholder="vous@exemple.com"
                  className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#1a6b4a] focus:ring-2 focus:ring-[#1a6b4a]/10"
                />
              </div>
            </motion.div>

            {/* Phone */}
            <motion.div variants={smoothFadeIn}>
              <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-gray-800">
                Téléphone <span className="text-gray-400 font-normal">(optionnel)</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  id="phone"
                  type="tel"
                  placeholder="+33 6 00 00 00 00"
                  className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#1a6b4a] focus:ring-2 focus:ring-[#1a6b4a]/10"
                />
              </div>
            </motion.div>

            {/* Password */}
            <motion.div variants={smoothFadeIn}>
              <label htmlFor="password" className="mb-2 block text-sm font-semibold text-gray-800">
                Mot de Passe
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Minimum 8 caractères"
                  className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-11 pr-12 text-sm outline-none transition focus:border-[#1a6b4a] focus:ring-2 focus:ring-[#1a6b4a]/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </motion.div>

            {/* Confirm Password */}
            <motion.div variants={smoothFadeIn}>
              <label htmlFor="confirm" className="mb-2 block text-sm font-semibold text-gray-800">
                Confirmer le Mot de Passe
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  id="confirm"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Retapez votre mot de passe"
                  className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-11 pr-12 text-sm outline-none transition focus:border-[#1a6b4a] focus:ring-2 focus:ring-[#1a6b4a]/10"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
                >
                  {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </motion.div>

            {/* Terms */}
            <motion.div variants={smoothFadeIn} className="flex items-start gap-3">
              <input
                id="terms"
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-[#1a6b4a]"
              />
              <label htmlFor="terms" className="text-sm text-gray-600 leading-6">
                J&apos;accepte les{" "}
                <Link href="#" className="font-semibold text-[#0f5a4f] hover:underline">
                  Conditions d&apos;utilisation
                </Link>{" "}
                et la{" "}
                <Link href="#" className="font-semibold text-[#0f5a4f] hover:underline">
                  Politique de confidentialité
                </Link>
              </label>
            </motion.div>

            {/* Submit */}
            <motion.div variants={smoothFadeIn}>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1a6b4a] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#155a3d] shadow-lg shadow-[#1a6b4a]/20"
              >
                Créer mon Compte
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </motion.div>

            {/* Divider */}
            <motion.div variants={smoothFadeIn} className="relative flex items-center gap-3 py-1">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs text-gray-400 font-medium">ou s&apos;inscrire avec</span>
              <div className="h-px flex-1 bg-gray-200" />
            </motion.div>

            {/* Social buttons */}
            <motion.div variants={smoothFadeIn} className="grid grid-cols-2 gap-3">
              <motion.button
                whileHover={{ y: -2, boxShadow: "0 8px 20px -4px rgb(0 0 0 / 0.08)" }}
                whileTap={{ scale: 0.97 }}
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:border-gray-300"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </motion.button>
              <motion.button
                whileHover={{ y: -2, boxShadow: "0 8px 20px -4px rgb(0 0 0 / 0.08)" }}
                whileTap={{ scale: 0.97 }}
                type="button"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:border-gray-300"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                Facebook
              </motion.button>
            </motion.div>
          </motion.form>
        </motion.div>
      </div>

      {/* RIGHT — IMAGE PANEL */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden order-1 lg:order-2">
        <Image
          src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1400&q=80"
          alt="Destination de voyage tropicale"
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#0d3e3599_0%,#155a3dcc_50%,#0d3e35bb_100%)]" />
        <div className="absolute top-[-3rem] right-[-3rem] h-72 w-72 rounded-full bg-[#9be5b5]/20 blur-3xl" />
        <div className="absolute bottom-[-4rem] left-[-4rem] h-64 w-64 rounded-full bg-white/10 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          <div className="flex justify-end">
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm border border-white/20">
                <Compass className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-extrabold tracking-tight">TourDen</span>
            </Link>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9be5b5] mb-5 backdrop-blur-sm">
              ✦ Rejoignez TourDen
            </div>
            <h2 className="text-4xl font-extrabold leading-tight max-w-sm">
              Un monde d&apos;aventures vous attend.
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/75 max-w-sm">
              Créez votre compte gratuitement et accédez à des itinéraires sur mesure, des offres exclusives et une équipe dédiée à chaque étape.
            </p>
            <div className="mt-8 space-y-3">
              {[
                "Accès à 48+ destinations exclusives",
                "Offres personnalisées selon votre profil",
                "Assistance voyage 7j/7",
              ].map((perk) => (
                <div key={perk} className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded-full bg-[#9be5b5]/30 border border-[#9be5b5]/50 flex items-center justify-center flex-shrink-0">
                    <div className="h-2 w-2 rounded-full bg-[#9be5b5]" />
                  </div>
                  <span className="text-sm text-white/80">{perk}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
