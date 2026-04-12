"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Compass, Mail, Lock } from "lucide-react";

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
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex bg-[#f6faf8]">

      {/* LEFT — IMAGE PANEL */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80"
          alt="Destination de voyage"
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#0d3e35cc_0%,#155a3d99_50%,#0d3e3566_100%)]" />
        <div className="absolute top-[-4rem] left-[-4rem] h-72 w-72 rounded-full bg-[#9be5b5]/20 blur-3xl" />
        <div className="absolute bottom-[-3rem] right-[-3rem] h-64 w-64 rounded-full bg-white/10 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm border border-white/20">
              <Compass className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight">TourDen</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9be5b5] mb-5 backdrop-blur-sm">
              ✦ Bienvenue sur TourDen
            </div>
            <h2 className="text-4xl font-extrabold leading-tight max-w-sm">
              Le voyage commence ici.
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/75 max-w-sm">
              Connectez-vous pour accéder à vos itinéraires, suivre vos réservations et découvrir nos offres exclusives.
            </p>
            <div className="mt-8 flex gap-6">
              {[
                { value: "18K+", label: "Voyageurs" },
                { value: "48+", label: "Destinations" },
                { value: "4.9/5", label: "Note" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-extrabold">{s.value}</div>
                  <div className="text-xs uppercase tracking-[0.2em] text-white/55 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* RIGHT — FORM PANEL */}
      <div className="flex w-full lg:w-1/2 items-center justify-center px-6 py-12 sm:px-12">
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
              Bon retour ! 👋
            </h1>
            <p className="mt-2 text-sm text-gray-500">
              Pas encore de compte ?{" "}
              <Link href="/signup" className="font-semibold text-[#0f5a4f] hover:underline">
                Créer un compte
              </Link>
            </p>
          </motion.div>

          <motion.form
            variants={containerVariants}
            className="mt-8 space-y-5"
            onSubmit={(e) => e.preventDefault()}
          >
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vous@exemple.com"
                  className="w-full rounded-2xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#1a6b4a] focus:ring-2 focus:ring-[#1a6b4a]/10"
                />
              </div>
            </motion.div>

            {/* Password */}
            <motion.div variants={smoothFadeIn}>
              <div className="mb-2 flex items-center justify-between">
                <label htmlFor="password" className="text-sm font-semibold text-gray-800">
                  Mot de Passe
                </label>
                <Link href="#" className="text-xs font-semibold text-[#0f5a4f] hover:underline">
                  Mot de passe oublié ?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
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

            {/* Remember me */}
            <motion.div variants={smoothFadeIn} className="flex items-center gap-3">
              <input
                id="remember"
                type="checkbox"
                className="h-4 w-4 rounded border-gray-300 accent-[#1a6b4a]"
              />
              <label htmlFor="remember" className="text-sm text-gray-600">
                Se souvenir de moi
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
                Se Connecter
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </motion.div>

            {/* Divider */}
            <motion.div variants={smoothFadeIn} className="relative flex items-center gap-3 py-2">
              <div className="h-px flex-1 bg-gray-200" />
              <span className="text-xs text-gray-400 font-medium">ou continuer avec</span>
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

          <motion.p
            variants={smoothFadeIn}
            initial="hidden"
            animate="visible"
            className="mt-8 text-center text-xs text-gray-400"
          >
            En vous connectant, vous acceptez nos{" "}
            <Link href="#" className="underline hover:text-gray-600">Conditions d&apos;utilisation</Link>
            {" "}et notre{" "}
            <Link href="#" className="underline hover:text-gray-600">Politique de confidentialité</Link>.
          </motion.p>
        </motion.div>
      </div>
    </div>
  );
}
