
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
    title: "Maldives Luxury Escape",
    price: "$180",
    original: "$600",
    rating: 5.0,
    reviews: 325,
    nights: "8 Nights",
    days: "9 Days",
    discount: "10% OFF",
    img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&q=80",
  },
  {
    id: 2,
    name: "Thailand",
    title: "Thailand Adventure Tour",
    price: "$290",
    original: "$900",
    rating: 5.0,
    reviews: 120,
    nights: "3 Nights",
    days: "4 Days",
    discount: "12% OFF",
    img: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80",
  },
  {
    id: 3,
    name: "Canada",
    title: "Canada's Waterfall",
    price: "$100",
    original: "$900",
    rating: 5.0,
    reviews: 86,
    nights: "6 Nights",
    days: "6 Days",
    discount: "15% OFF",
    img: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=600&q=80",
  },
  {
    id: 4,
    name: "India",
    title: "India's Taj Mahal",
    price: "$100",
    original: "$860",
    rating: 5.0,
    reviews: 214,
    nights: "6 Nights",
    days: "7 Days",
    discount: "10% OFF",
    img: "https://images.unsplash.com/photo-1548013146-72479768bada?w=600&q=80",
  },
  {
    id: 5,
    name: "Dubai",
    title: "Dubai City Tour",
    price: "$220",
    original: "$750",
    rating: 4.9,
    reviews: 198,
    nights: "4 Nights",
    days: "5 Days",
    discount: "10% OFF",
    img: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80",
  },
  {
    id: 6,
    name: "Switzerland",
    title: "Swiss Alps Retreat",
    price: "$350",
    original: "$1100",
    rating: 5.0,
    reviews: 162,
    nights: "5 Nights",
    days: "6 Days",
    discount: "12% OFF",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
  },
  {
    id: 7,
    name: "Japan",
    title: "Japan Cherry Blossom",
    price: "$280",
    original: "$950",
    rating: 5.0,
    reviews: 301,
    nights: "7 Nights",
    days: "8 Days",
    discount: "15% OFF",
    img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&q=80",
  },
  {
    id: 8,
    name: "Greece",
    title: "Santorini Sunset Tour",
    price: "$260",
    original: "$880",
    rating: 4.8,
    reviews: 144,
    nights: "5 Nights",
    days: "6 Days",
    discount: "10% OFF",
    img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=600&q=80",
  },
];


function StarIcon() {
  return (
    <svg className="w-3 h-3 fill-amber-400 text-amber-400" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function PackageCard({ pkg }: { pkg: TravelPackage }) {
  return (
    <div className="rounded-2xl overflow-hidden relative h-80 shadow-md hover:shadow-xl transition-shadow duration-300 group">
      {/* IMAGE BACKGROUND */}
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
            <div className="text-sm font-bold text-[#4ade80]">From {pkg.price} USD</div>
          </div>
          <button className="bg-[#1a6b4a] text-white text-xs px-3 py-1.5 rounded-full hover:bg-[#155a3d] transition-colors">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
 
  return (
    <div className="font-sans bg-gray-50 min-h-screen scroll-smooth">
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
                <span className="text-[#1a6b4a] text-xs font-semibold tracking-widest uppercase">Packages</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 leading-tight">Featured Tour Packages</h2>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-gray-500 text-sm max-w-xs hidden sm:block">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
              </p>
              <Link href="/produits" className="bg-[#1a6b4a] text-white font-semibold px-5 py-2.5 rounded-full text-sm hover:bg-[#155a3d] transition-colors whitespace-nowrap flex items-center gap-2">
                See All Packages
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {PACKAGES.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-5 h-0.5 bg-[#1a6b4a]"></div>
            <span className="text-[#1a6b4a] text-xs font-semibold tracking-widest uppercase">Why Choose Us</span>
            <div className="w-5 h-0.5 bg-[#1a6b4a]"></div>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-3">We Provide Best Services</h2>
          <p className="text-gray-500 text-sm max-w-lg mx-auto mb-12">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🗺️", title: "Expert Guides", desc: "Our guides are local experts who know every hidden gem in your destination." },
              { icon: "💰", title: "Best Price Guarantee", desc: "We match any lower price you find on identical travel packages." },
              { icon: "🛡️", title: "Safe & Secure", desc: "Travel with confidence knowing our safety protocols keep you protected." },
              { icon: "🕐", title: "24/7 Support", desc: "Our team is always available to assist you whenever you need help." },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow text-left">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-base font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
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
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">Get Special Offers & Deals</h2>
          <p className="text-gray-300 text-sm mb-8">
            Subscribe to our newsletter and never miss the latest travel deals and destination news.
          </p>
          <div className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email..."
              className="flex-1 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a6b4a]"
            />
            <button className="bg-[#1a6b4a] text-white font-semibold px-6 py-3 rounded-full hover:bg-[#155a3d] transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
        <Footer/>
    </div>
  );
}
