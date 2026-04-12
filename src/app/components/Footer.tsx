import React from 'react'
import Link from "next/link";
import { 
  Globe, 
  MessageCircle, 
  Briefcase, 
  Video, 
  Phone, 
  Mail, 
  MapPin,
  type LucideIcon
} from "lucide-react";

interface FooterLink {
  label: string;
  href: string;
  icon?: LucideIcon;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export default function Footer() {
  const footerColumns: FooterColumn[] = [
    {
      title: "Liens Utiles",
      links: [
        { label: "Accueil", href: "/" },
        { label: "À Propos", href: "/about" },
        { label: "Services", href: "/services" },
        { label: "Blog", href: "/blog" },
        { label: "Nos Circuits", href: "/produits" },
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
      title: "Nous Contacter",
      links: [
        { label: "+1 (123) 567-8912", href: "tel:+11235678912", icon: Phone },
        { label: "info@tourden.com", href: "mailto:info@tourden.com", icon: Mail },
        { label: "123 Rue du Voyage", href: "/contact", icon: MapPin },
        { label: "Paris, France", href: "/contact", icon: MapPin },
      ],
    },
  ];

  return (
    <>
         <footer className="bg-gray-900 text-gray-400 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center sm:text-left">
          <div className="flex flex-col items-center sm:items-start">
            <div className="flex items-center gap-2 mb-4 justify-center sm:justify-start">
              <div className="w-8 h-8 bg-[#1a6b4a] rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <span className="font-bold text-lg text-white">TourDen</span>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Votre expert voyage pour des aventures inoubliables et des expériences sur mesure aux quatre coins du globe.
            </p>
            <div className="flex gap-3 justify-center sm:justify-start">
              {[
                { Icon: Globe, href: "#" },
                { Icon: MessageCircle, href: "#" },
                { Icon: Briefcase, href: "#" },
                { Icon: Video, href: "#" },
              ].map(({ Icon, href }, idx) => (
                <a
                  key={idx}
                  href={href}
                  className="w-9 h-9 rounded-full border border-gray-700 flex items-center justify-center hover:border-[#1a6b4a] hover:text-[#4ade80] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="text-white font-bold text-sm mb-4">{col.title}</h4>
              <ul className="space-y-2">
                {col.links.map((link) => {
                  const LinkIcon = link.icon;
                  return (
                    <li key={link.label} className="flex items-center justify-center sm:justify-start gap-2">
                      {LinkIcon && <LinkIcon className="w-4 h-4 text-[#1a6b4a]" />}
                      <Link href={link.href} className="text-sm hover:text-[#4ade80] transition-colors">
                      {link.label}
                    </Link>
                  </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 border-t border-gray-800 mt-12 pt-6 text-center text-xs text-gray-600">
          © 2026 TourDen. Tous droits réservés. Créé avec passion pour les amoureux du monde.
        </div>
      </footer>
    </>
  )
}
