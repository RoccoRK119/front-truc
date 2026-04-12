"use client"

import React, { useState } from 'react'
import Link from "next/link"
import { motion, useScroll, useMotionValueEvent } from 'motion/react'

const NAV_LINKS = [
  { label: "Accueil", href: "/" },
  { label: "À Propos", href: "/about" },
  { label: "Nos Séjours", href: "/produits" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  return (
    <>
      <motion.nav
        className="fixed top-0 w-full z-50"
        animate={{
          backgroundColor: scrolled ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0)",
          borderBottomColor: scrolled ? "rgba(0,0,0,0.06)" : "rgba(0,0,0,0)",
          boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.07)" : "0 0px 0px rgba(0,0,0,0)",
        }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          backdropFilter: scrolled ? "blur(16px)" : "blur(0px)",
          borderBottom: "1px solid transparent",
        }}
      >
        <motion.div
          className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between"
          animate={{
            height: scrolled ? "52px" : "64px",
          }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#1a6b4a] rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
            </div>
            <motion.span
              className="font-bold text-lg"
              animate={{ color: scrolled ? "#111111" : "#ffffff" }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              TourDen
            </motion.span>
          </div>

          {/* Nav links */}
          <motion.div
            className="hidden md:flex items-center gap-6"
            animate={{
              // Border disparaît au scroll, réapparaît sinon
              border: scrolled
                ? "1px solid rgba(0,0,0,0)"
                : "1px solid rgba(255,255,255,0.2)",
              backgroundColor: scrolled ? "rgba(0,0,0,0)" : "rgba(0,0,0,0)",
              paddingLeft: scrolled ? "0px" : "16px",
              paddingRight: scrolled ? "0px" : "16px",
              height: scrolled ? "36px" : "40px",
              borderRadius: "999px",
            }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {NAV_LINKS.map((link) => (
              <motion.span
                key={link.label}
                className="text-sm font-medium"
                animate={{ color: scrolled ? "#333333" : "rgba(255,255,255,0.9)" }}
                whileHover={{ opacity: 0.65 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link href={link.href}>{link.label}</Link>
              </motion.span>
            ))}
          </motion.div>

          {/* Book Now + burger */}
          <div className="flex items-center gap-3">
            <motion.div
              className="hidden md:block mr-2"
              animate={{ color: scrolled ? "#333333" : "#ffffff" }}
            >
              <div className="flex items-center gap-1 rounded-full border border-gray-200 bg-white p-1 shadow-sm">
                <Link
                  href="/login"
                  className="rounded-full px-4 py-1.5 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
                >
                  Connexion
                </Link>
                <Link
                  href="/register"
                  className="rounded-full bg-[#1a6b4a] px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-[#155a3d]"
                >
                  Inscription
                </Link>
              </div>
            </motion.div>
            <motion.button
              className="hidden md:flex items-center gap-1.5 bg-[#1a6b4a] text-white text-sm font-medium px-4 py-2 rounded-full"
              whileHover={{
                backgroundColor: "#155a3d",
                y: -1,
                boxShadow: "0 4px 12px rgba(26,107,74,0.4)",
              }}
              transition={{ duration: 0.2 }}
            >
              Réserver
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </motion.button>

            <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
              <motion.svg
                className="w-6 h-6"
                fill="none" viewBox="0 0 24 24" stroke="currentColor"
                animate={{ color: scrolled ? "#374151" : "#ffffff" }}
                transition={{ duration: 0.4 }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </motion.svg>
            </button>
          </div>
        </motion.div>

        {/* Mobile menu */}
        {menuOpen && (
          <motion.div
            className="md:hidden bg-white border-t border-gray-100 px-4 py-3 space-y-2"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {NAV_LINKS.map((link) => (
              <Link key={link.label} href={link.href} className="block text-sm text-gray-700 py-1 font-medium">
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </motion.nav>
    </>
  );
}
