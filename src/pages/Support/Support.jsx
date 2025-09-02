// src/pages/Support/Support.jsx
import React from "react";

function Support() {
  return (
    <main className="flex-grow flex items-center justify-center px-4 text-center h-screen">
      <section className="max-w-2xl bg-white/80 backdrop-blur-md border border-[#3498db33] rounded-2xl shadow-lg p-6 md:p-10">
        <h1 className="text-4xl sm:text-5xl font-montserrat font-black text-[#2c3e50] mb-4 drop-shadow-md">
          Support
        </h1>
        <h2 className="text-xl sm:text-2xl font-pacifico text-[#3498db] mb-6">
          We’re here to help!
        </h2>
        <p className="text-base sm:text-lg font-lato text-[#34495e] leading-relaxed">
          Have questions or need assistance? We're dedicated to making your journey with us easy,
          enjoyable, and unforgettable. Whether it's booking help, itinerary updates, or general
          info — we’ve got you covered.
        </p>
        <p className="mt-4 text-base sm:text-lg font-lato font-bold text-[#2c3e50]">
          📧 Reach us anytime at:{" "}
          <a
            href="mailto:rentals@easyrentpuntacana.com"
            className="text-[#2980b9] underline hover:text-[#1abc9c] transition-colors"
          >
            rentals@easyrentpuntacana.com
          </a>
        </p>
        <p className="mt-6 text-sm font-lato font-light text-[#2c3838]">
          We usually respond within 24 hours (Mon–Sat).
        </p>
      </section>
    </main>
  );
}

export default Support;
