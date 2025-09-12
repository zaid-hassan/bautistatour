// src/pages/Tours/Tours.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { tours } from "./tours";
import TourList from "./TourList";

function Tours() {
  const navigate = useNavigate();

  const handleTourClick = (tour) => {
    navigate(`/tours/${tour.slug}`);
  };

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 px-4 py-16">
      <section className="w-full max-w-7xl">
        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#2c3e50] drop-shadow-sm">
            🌴 Our Adventure Tours
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg sm:text-xl text-[#34495e] leading-relaxed">
            Unforgettable experiences in the heart of the Caribbean — where every moment becomes a memory.
          </p>
        </div>

        {/* Tour List */}
        <TourList tours={tours} onTourClick={handleTourClick} />
      </section>
    </main>
  );
}

export default Tours;
