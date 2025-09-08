import React from "react";
import { useNavigate } from "react-router-dom";
import { tours } from "./tours";
import TourList from "./TourList";

function ToursPage() {
  const navigate = useNavigate();

  // This function will be triggered when a "View Details" button is clicked
  const handleTourClick = (tour) => {
    // We navigate to a details page using the tour's unique 'slug'
    // This creates clean URLs like /tours/parasailing
    navigate(`/tours/${tour.slug}`);
  };

  return (
    <main className="min-h-screen w-full bg-gray-100">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mt-10">
                Our Adventure Tours
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
                Unforgettable experiences in the heart of the Caribbean.
            </p>
        </div>
        
        {/* We pass the tours data and the click handler to the list component */}
        <TourList tours={tours} onTourClick={handleTourClick} />
      </div>
    </main>
  );
}

export default ToursPage;