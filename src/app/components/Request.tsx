import React from "react";

export default function Request() {
  return (
    <>
      {/* QUOTE REQUEST FORM */}
      <section className="bg-white py-8 shadow-md w-7/12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Votre Devis Gratuit en 24h
          </h2>
          <div className="grid sm:grid-cols-4 gap-3">
            <input
              type="text"
              placeholder="Votre Nom"
              className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1a6b4a] transition-colors"
            />
            <input
              type="text"
              placeholder="Destination"
              className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1a6b4a] transition-colors"
            />
            <input
              type="date"
              className="border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-[#1a6b4a] transition-colors text-gray-500"
            />
            <button className="bg-[#1a6b4a] text-white font-semibold px-6 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-[#155a3d] transition-colors">
              Envoyer
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}