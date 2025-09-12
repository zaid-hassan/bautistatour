// src/pages/Support/Support.jsx
import React from "react";

const whatsappLink = `https://wa.me/+18299696036?text=${encodeURIComponent(
  "Hello! I need assistance with my booking."
)}`;

function Support() {
  return (
    <main className="flex-grow">
      {/* Hero Banner */}
      <section className="relative h-[50vh] flex items-center justify-center text-center overflow-hidden">
        <img
          src="/support-hero.jpg"
          alt="Support background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background-dark" />
        <div className="relative z-10 px-6 max-w-3xl">
          <h1 className="text-4xl sm:text-5xl font-montserrat font-black text-text-on-dark drop-shadow-md">
            Need <span className="text-accent">Help?</span>
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-text-on-dark/80 font-lato">
            We’re here to make your experience seamless.
          </p>
        </div>
      </section>

      {/* Support Content */}
      <section className="py-20 px-6 md:px-12 lg:px-20 bg-background-light">
        <div className="max-w-3xl mx-auto bg-background-card border border-neutral-light rounded-2xl shadow-lg p-8 md:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-montserrat font-bold text-text-primary mb-6">
            How Can We Assist You?
          </h2>
          <p className="text-base sm:text-lg font-lato text-text-secondary leading-relaxed mb-6">
            Have questions about bookings, itineraries, or general info? Our
            dedicated team is here to support you every step of the way.
          </p>
          <p className="text-lg font-lato font-semibold text-text-primary">
            📧 Email us anytime at:{" "}
            <a
              href="mailto:rentals@easyrentpuntacana.com"
              className="text-accent underline hover:text-primary transition-colors"
            >
              rentals@easyrentpuntacana.com
            </a>
          </p>
          <p className="mt-6 text-sm font-lato text-text-secondary">
            We typically respond within 24 hours (Mon–Sat).
          </p>

          {/* Quick Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-success hover:brightness-95 text-text-on-dark font-bold py-3 px-8 rounded-lg shadow-lg transition-transform duration-300 hover:scale-105"
            >
              <img src="/whatsapp.svg" alt="WhatsApp" className="w-5 h-5" />
              Chat on WhatsApp
            </a>
            <a
              href="mailto:rentals@easyrentpuntacana.com"
              className="bg-primary text-text-on-dark font-bold px-8 py-3 rounded-lg shadow-lg transition-transform duration-300 hover:scale-105"
            >
              Send Email
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Support;
