import React from "react";
import { useNavigate } from "react-router-dom";
import { cars } from "./cars";
import CarList from "./CarList";

function Rent() {
  const navigate = useNavigate();

  const handleRentClick = (car) => {
    // Navigate to checkout with the carId
    navigate(`/checkout/${car.id}`);
  };

  return (
    <main className="min-h-fit flex flex-col items-center justify-center px-4 py-12 text-center w-screen mx-auto">
      <h2 className="text-4xl font-bold mb-12 text-white/80 mt-11">
        Available Cars for Rent
      </h2>

      {/* ✅ Cars Grid via CarList */}
      <CarList cars={cars} onRentClick={handleRentClick} />
    </main>
  );
}

export default Rent;
