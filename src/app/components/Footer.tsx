import React from 'react'
import Link from "next/link";

export default function Footer() {
  const footerColumns = [
    {
      title: "Quick Links",
      links: [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about" },
        { label: "Services", href: "/services" },
        { label: "Blog", href: "/blog" },
        { label: "Tour Packages", href: "/produits" },
      ],
    },
    {
      title: "Destinations",
      links: [
        { label: "Maldives", href: "#" },
        { label: "Thailand", href: "#" },
        { label: "Canada", href: "#" },
        { label: "India", href: "#" },
        { label: "Switzerland", href: "#" },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: "+1 (123) 567-8912", href: "tel:+11235678912" },
        { label: "info@tourden.com", href: "mailto:info@tourden.com" },
        { label: "123 Travel Street", href: "/contact" },
        { label: "New York, USA", href: "/contact" },
      ],
    },
  ];

  return (
    <>
         <footer className="bg-gray-900 text-gray-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#1a6b4a] rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <span className="font-bold text-lg text-white">TourDen</span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Your trusted travel partner for unforgettable journeys and seamless travel experiences worldwide.
            </p>
            <div className="flex gap-3">
              {["f", "t", "in", "yt"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center text-xs hover:border-[#1a6b4a] hover:text-[#4ade80] transition-colors uppercase font-bold"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-bold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm hover:text-[#4ade80] transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 border-t border-gray-800 mt-12 pt-6 text-center text-xs text-gray-600">
          © 2026 TourDen. All rights reserved. Designed with care for explorers.
        </div>
      </footer>
    </>
  )
}
