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
    <main className="min-h-screen w-full bg-background-light">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
            <h1 className="text-4xl font-extrabold text-text-primary sm:text-5xl mt-10">
                Our Adventure Tours
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-text-secondary">
                Unforgettable experiences in the heart of the Caribbean.
            </p>
        </div>
        
        <TourList tours={tours} onTourClick={handleTourClick} />
      </div>
    </main>
  );
}

export default Tours;